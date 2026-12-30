"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export default function Kontakt() {
  const [available, setAvailable] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  useEffect(() => {
    let active = true;
    fetch("/api/contact", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (active) setAvailable(data?.available === true); })
      .catch(() => { if (active) setAvailable(false); });
    return () => { active = false; };
  }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      message: String(data.get("message") || ""),
      website: String(data.get("website") || ""),
      organizationalOnly: data.get("organizationalOnly") === "on",
    };
    const signature = JSON.stringify(payload);
    if (!attempt.current || attempt.current.payload !== signature) {
      attempt.current = { payload: signature, id: crypto.randomUUID() };
    }
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, requestId: attempt.current.id }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.ok !== true) {
        setError(result?.error || "Die Übermittlung wurde nicht bestätigt. Bitte kontaktieren Sie die Praxis direkt.");
        setStatus("error");
        return;
      }
      form.reset();
      attempt.current = null;
      setStatus("sent");
    } catch {
      setError("Die Übermittlung wurde nicht bestätigt. Bitte kontaktieren Sie die Praxis direkt.");
      setStatus("error");
    }
  }

  return (
    <section id="kontakt" className="relative cv-auto">
      <div className="container-shell max-w-[1440px] py-[72px] md:py-[100px] px-4">
        <Reveal>
          <div className="mb-9 md:mb-10 max-w-[900px]">
            <h2 className="text-[clamp(26px,4.4vw,52px)] tracking-[0.08em] uppercase font-extrabold text-gold leading-[1.1]">
              Kontakt und Termin
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-[.9fr_1.1fr] gap-5">
          <Reveal>
            <div className="rounded-[22px] border border-line bg-white/60 p-7 md:p-8 h-full">
              <ContactRow label="Adresse">
                {site.address.street}
                <br />
                {site.address.zipCity}
              </ContactRow>
              <ContactRow label="Telefon">{site.phone}</ContactRow>
              <ContactRow label="E‑Mail"><a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">{site.email}</a></ContactRow>
              <div className="mt-6 rounded-[16px] border-l-4 border-gold bg-gold-50/80 p-5">
                <div className="text-[13px] tracking-[0.14em] font-extrabold uppercase text-gold-700 mb-1.5">
                  Terminabsage
                </div>
                <p className="text-[15px] leading-[1.6] text-ink m-0 font-medium">
                  Sollten Sie den Termin nicht wahrnehmen können, bitten wir um
                  eine Absage spätestens 24 Stunden vorher.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {available ? (
              <form className="rounded-[22px] border border-line bg-white/60 p-7 md:p-8 h-full" onSubmit={submit}>
                <h3 className="font-display text-[26px] mt-0 mb-5">Kontaktformular</h3>
                <p className="text-[14px] leading-[1.6] text-ink/70">
                  Ausschließlich für organisatorische Anliegen. Bitte keine medizinischen Befunde,
                  Diagnosen oder anderen sensiblen Gesundheitsdaten mitteilen.
                </p>
                <Field label="Name *" name="name" type="text" autoComplete="name" maxLength={120} required />
                <Field label="E-Mail *" name="email" type="email" autoComplete="email" maxLength={254} required />
                <Field label="Telefon (optional)" name="phone" type="tel" autoComplete="tel" maxLength={60} />
                <label htmlFor="contact-message" className="block text-[13px] text-muted mt-3 mb-1.5">Ihre organisatorische Nachricht *</label>
                <textarea id="contact-message" name="message" maxLength={1500} required
                  className="w-full border border-line rounded-[12px] px-3.5 py-3.5 min-h-[130px] bg-white focus:border-gold focus:outline-none transition-colors" />
                <div className="hidden" aria-hidden="true">
                  <input name="website" tabIndex={-1} autoComplete="off" />
                </div>
                <label className="flex items-start gap-2 text-[13px] leading-[1.5] text-ink mt-3">
                  <input type="checkbox" name="organizationalOnly" required className="mt-1" />
                  <span>Ich habe den Hinweis gelesen und übermittle ausschließlich organisatorische Angaben, keine Gesundheitsdaten.</span>
                </label>
                <button type="submit" disabled={status === "sending" || status === "sent"}
                  className="mt-5 min-h-[48px] px-6 rounded-full inline-flex items-center justify-center text-[13px] font-extrabold tracking-[0.05em] bg-gold text-white border border-gold hover:bg-gold-600 transition-all disabled:opacity-70">
                  {status === "sending" ? "WIRD ÜBERMITTELT…" : status === "sent" ? "ÜBERMITTELT" : "NACHRICHT SENDEN"}
                </button>
                <div aria-live="polite">
                  {status === "sent" && <p className="text-forest mt-3 text-[14px]">Ihre Nachricht wurde zur Zustellung angenommen. Vielen Dank.</p>}
                  {status === "error" && <p role="alert" className="text-red-700 mt-3 text-[14px]">{error}</p>}
                </div>
                <p className="mt-5 text-[13px] leading-[1.6] text-ink/70">
                  Alternativ: <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
                  Keine medizinische Beratung. Bei lebensbedrohlichen Notfällen:{" "}
                  <a href="tel:112" className="font-semibold underline">112</a>.
                </p>
              </form>
            ) : (
            <div className="rounded-[22px] border border-line bg-white/60 p-7 md:p-8 h-full">
              <h3 className="font-display text-[26px] mt-0 mb-5">
                Kontakt per E-Mail
              </h3>
              <p className="text-[15px] leading-[1.7] text-ink">
                Für organisatorische Anfragen erreichen Sie unsere Praxis direkt per E-Mail.
                Das Online-Kontaktformular steht vorübergehend nicht zur Verfügung.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-5 min-h-[48px] px-6 rounded-full inline-flex items-center justify-center text-[13px] font-extrabold tracking-[0.05em] bg-gold text-white border border-gold hover:bg-gold-600 hover:shadow-cardHover transition-all duration-500 ease-editorial"
              >
                E-MAIL VERFASSEN
              </a>
              <p className="mt-3 text-[14px] text-muted break-words">
                <a href={`mailto:${site.email}`} className="hover:text-gold transition-colors">{site.email}</a>
              </p>
              <p className="mt-5 text-[13px] md:text-[13.5px] leading-[1.6] text-ink/70">
                Der Link öffnet Ihr E-Mail-Programm. Bitte senden Sie Ihre Nachricht
                dort selbst ab. Bitte übermitteln Sie per E-Mail keine medizinischen
                Befunde oder sensiblen Gesundheitsdaten. Eine medizinische Beratung
                erfolgt hierüber nicht. Bei lebensbedrohlichen Notfällen wählen Sie
                bitte die{" "}
                <a href="tel:112" className="font-semibold underline-offset-4 hover:underline">112</a>.
              </p>
            </div>
            )}
          </Reveal>
        </div>

        <Reveal>
          <div className="mt-10 md:mt-12 overflow-hidden rounded-[22px] border border-line bg-white/70">
            <div className="px-6 pt-6 md:px-8 md:pt-8">
              <div className="kicker mb-2">Anfahrt</div>
              <p className="text-muted text-[15px] md:text-[16px] leading-[1.7] mt-2 max-w-[560px]">
                {site.address.street}, {site.address.zipCity}. Praxis im
                Stadtteil {site.address.district}.
              </p>
            </div>
            <div className="mt-6">
              <div className="relative aspect-[16/9] w-full">
                <iframe
                  src={site.mapsEmbed}
                  title="Karte zur Praxis"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0"
                  allowFullScreen
                />
              </div>
            </div>
            <div className="flex items-center justify-end px-6 pb-6 md:px-8 md:pb-8 pt-4">
              <a
                href={site.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] px-5 rounded-full items-center justify-center text-[12px] font-extrabold tracking-[0.1em] uppercase border border-line text-ink hover:border-gold transition-colors"
              >
                In Google Maps öffnen
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-3 border-b border-line last:border-b-0 text-[15px] leading-[1.6]">
      <div className="text-[13px] tracking-[0.10em] font-extrabold uppercase text-ink mb-1">
        {label}
      </div>
      <div className="text-muted">{children}</div>
    </div>
  );
}


function Field({ label, name, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string }) {
  const id = `contact-${name}`;
  return (
    <>
      <label htmlFor={id} className="block text-[13px] text-muted mt-3 mb-1.5">{label}</label>
      <input {...props} id={id} name={name}
        className="w-full border border-line rounded-[12px] px-3.5 py-3.5 bg-white focus:border-gold focus:outline-none transition-colors" />
    </>
  );
}
