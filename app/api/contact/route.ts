import { site } from "@/lib/site";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const limit = 12000;
const emailPattern = /^[^\s@<>(),;:\\]+@[^\s@<>(),;:\\]+\.[^\s@<>(),;:\\]+$/;
const senderPattern = /^[A-Za-z0-9._+-]+@(?:[A-Za-z0-9-]+\.)*kardiopraxis-saarlouis\.de$/i;

function config() {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM?.trim();
  if (!key || !from || !senderPattern.test(from)) return null;
  return { key, from };
}
function json(body: object, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export function GET() {
  return json({ available: Boolean(config()) && process.env.CONTACT_FORM_ENABLED === "true" });
}

export async function POST(request: Request) {
  const settings = config();
  if (!settings || process.env.CONTACT_FORM_ENABLED !== "true") {
    return json({ ok: false, error: "Das Formular ist derzeit nicht verfügbar." }, 503);
  }
  const origin = request.headers.get("origin");
  const allowedOrigins = ["https://www.kardiopraxis-saarlouis.de", "https://kardiopraxis-saarlouis.de"];
  if (!origin || !allowedOrigins.includes(origin)) return json({ ok: false }, 403);
  if (!request.headers.get("content-type")?.startsWith("application/json") ||
      Number(request.headers.get("content-length") || 0) > limit) {
    return json({ ok: false, error: "Ungültige Anfrage." }, 400);
  }
  let raw: string;
  try { raw = await request.text(); } catch { return json({ ok: false }, 400); }
  if (new TextEncoder().encode(raw).length > limit) return json({ ok: false }, 413);
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json({ ok: false }, 400);
    body = parsed as Record<string, unknown>;
  } catch { return json({ ok: false }, 400); }

  const field = (name: string) => typeof body[name] === "string" ? (body[name] as string).trim() : "";
  const name = field("name"), email = field("email"), phone = field("phone"), message = field("message");
  const requestId = field("requestId");
  if (field("website") || body.organizationalOnly !== true ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId) ||
      !name || name.length > 120 || email.length > 254 || !emailPattern.test(email) ||
      phone.length > 60 || !message || message.length > 1500) {
    return json({ ok: false, error: "Bitte überprüfen Sie Ihre Eingaben und bestätigen Sie den Hinweis." }, 400);
  }

  // Send only to the practice address configured in the website. Do not log request content.
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${settings.key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `dbb-contact-${requestId}`,
      },
      body: JSON.stringify({
        from: `Praxis-Website <${settings.from}>`,
        to: [site.email],
        reply_to: email,
        subject: "Organisatorische Anfrage über die Praxis-Website",
        text: `Name: ${name}\nE-Mail: ${email}\nTelefon: ${phone || "Nicht angegeben"}\n\nNachricht:\n${message}`,
        tags: [{ name: "source", value: "dbb-contact" }],
      }),
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    });
    const data: unknown = await response.json().catch(() => null);
    if (!response.ok || !data || typeof data !== "object" || !("id" in data) || typeof data.id !== "string") {
      console.warn("DBB contact: provider rejected request", response.status);
      return json({ ok: false, error: "Die Übermittlung konnte nicht bestätigt werden. Bitte kontaktieren Sie die Praxis direkt." }, 502);
    }
    // A provider acceptance is not confirmation of delivery to the mailbox.
    console.info("DBB contact: accepted", data.id);
    return json({ ok: true });
  } catch {
    console.warn("DBB contact: provider request failed");
    return json({ ok: false, error: "Die Übermittlung konnte nicht bestätigt werden. Bitte kontaktieren Sie die Praxis direkt." }, 502);
  }
}
