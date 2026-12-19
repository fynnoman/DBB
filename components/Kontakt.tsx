"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export default function Kontakt() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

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
            <form
              className="rounded-[22px] border border-line bg-white/60 p-7 md:p-8 h-full"
              onSubmit={(e) => {
                e.preventDefault();
                setStatus("sending");
                setTimeout(() => setStatus("sent"), 800);
              }}
            >
              <h3 className="font-display text-[26px] mt-0 mb-5">
                Kontaktformular
              </h3>

              <Field label="Name *" name="name" type="text" required />
              <Field label="E‑Mail *" name="email" type="email" required />
              <Field label="Telefon *" name="phone" type="tel" required />

              <label className="block text-[13px] text-muted mt-3 mb-1.5">
                Ihre Nachricht *
              </label>
              <textarea
                name="message"
                required
                aria-required="true"
                className="w-full border border-line rounded-[12px] px-3.5 py-3.5 min-h-[130px] bg-white focus:border-gold focus:outline-none transition-colors"
              />
              <p className="text-[12px] text-muted mt-2">
                * Pflichtfeld
              </p>

              <button
                type="submit"
                disabled={status !== "idle"}
                className="mt-5 min-h-[48px] px-6 rounded-full inline-flex items-center justify-center text-[13px] font-extrabold tracking-[0.05em] bg-gold text-white border border-gold hover:bg-gold-600 hover:shadow-cardHover transition-all duration-500 ease-editorial disabled:opacity-70"
              >
                {status === "idle"
                  ? "NACHRICHT SENDEN"
                  : status === "sending"
                    ? "WIRD GESENDET…"
                    : "NACHRICHT ERHALTEN"}
              </button>
              {status === "sent" && (
                <p className="text-forest mt-3 text-[14px]">
                  Vielen Dank, wir melden uns bei Ihnen.
                </p>
              )}
              <p className="mt-5 text-[13px] md:text-[13.5px] leading-[1.6] text-ink/70">
                Das Kontaktformular dient ausschließlich organisatorischen
                Anliegen. Eine medizinische Beratung erfolgt hierüber nicht. Bei
                lebensbedrohlichen Notfällen wählen Sie bitte die{" "}
                <a
                  href="tel:112"
                  className="font-semibold underline-offset-4 hover:underline"
                >
                  112
                </a>
                .
              </p>
            </form>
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

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <>
      <label className="block text-[13px] text-muted mt-3 mb-1.5">
        {label}
      </label>
      <input
        {...props}
        className="w-full border border-line rounded-[12px] px-3.5 py-3.5 bg-white focus:border-gold focus:outline-none transition-colors"
      />
    </>
  );
}
