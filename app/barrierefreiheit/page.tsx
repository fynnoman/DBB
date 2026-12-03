import { site } from "@/lib/site";

export const metadata = {
  title: "Barrierefreiheit · DBB Kardio",
};

export default function BarrierefreiheitPage() {
  return (
    <section className="container-shell max-w-3xl py-24 md:py-32">
      <p className="kicker mb-3">Barrierefreiheit</p>

      <div className="mt-10 space-y-8 text-muted leading-[1.75] text-[16px]">
        <p>
          Wir legen großen Wert darauf, dass die Leistungen und
          Informationen der Praxis für alle Menschen zugänglich sind.
        </p>
        <p>
          Diese Website wurde nach den aktuellen Standards der
          Barrierefreiheit gestaltet. Wir orientieren uns an den
          Richtlinien der Web Content Accessibility Guidelines (WCAG) und
          dem Barrierefreiheitsstärkungsgesetz (BFSG), um sicherzustellen,
          dass die Inhalte für alle Nutzerinnen und Nutzer zugänglich sind.
        </p>

        <div className="space-y-2">
          <p className="kicker mb-1">Geltungsbereich</p>
          <p>
            Diese Erklärung zur Barrierefreiheit gilt für die Website der
            kardiologischen Privatpraxis {site.fullName} in {site.city}.
          </p>
        </div>

        <div className="space-y-2">
          <p className="kicker mb-1">
            Stand der Vereinbarkeit mit den Anforderungen
          </p>
          <p>
            Die Anforderungen des Barrierefreiheitsstärkungsgesetzes (BFSG)
            und der BITV 2.0 sind noch nicht vollständig erfüllt. Einzelne
            Inhalte sind noch nicht vollständig barrierefrei.
          </p>
          <p>
            Zum Beispiel: Downloads, die vor 2025 eingestellt wurden. Später
            eingestellte PDF-Dateien werden vermehrt in barrierefreier
            Version erstellt bzw. schnellstmöglich durch eine solche
            ersetzt.
          </p>
        </div>

        <div className="space-y-2">
          <p className="kicker mb-1">Kontinuierliche Verbesserung</p>
          <p>
            Wir arbeiten kontinuierlich daran, die Barrierefreiheit dieser
            Website zu verbessern. Sollten Sie auf Barrieren stoßen oder
            Verbesserungsvorschläge haben, freuen wir uns über Ihre
            Rückmeldung.
          </p>
        </div>

        <div className="space-y-2">
          <p className="kicker mb-1">Physische Barrierefreiheit</p>
          <p>
            Die Praxis ist barrierefrei über den Hinterhof erreichbar.
          </p>
        </div>

        <div className="space-y-2">
          <p className="kicker mb-1">Erstellung dieser Erklärung</p>
          <p>
            Diese Erklärung wurde im November 2026 erstellt und zuletzt am
            23. November 2026 überprüft.
          </p>
        </div>
      </div>
    </section>
  );
}
