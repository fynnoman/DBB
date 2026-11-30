import { Stagger, StaggerItem } from "@/components/Reveal";

const placeholders = [
  { label: "Praxisraum" },
  { label: "Praxisraum" },
];

export default function Praxis() {
  return (
    <section id="praxis" className="relative cv-auto">
      <div className="container-shell max-w-[1440px] py-[72px] md:py-[96px] px-4">
        <div className="max-w-[900px] mb-9 md:mb-10">
          <h2 className="text-[clamp(24px,3.2vw,40px)] tracking-[0.08em] uppercase font-extrabold text-gold leading-[1.1]">
            Praxisräume
          </h2>
        </div>

        <Stagger className="grid md:grid-cols-2 gap-5 md:gap-6">
          {placeholders.map((room, i) => (
            <StaggerItem key={i}>
              <figure className="group relative rounded-[22px] border border-line overflow-hidden bg-white/40 card-lift">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-gold-50/60 via-white/70 to-white">
                  <div
                    aria-hidden
                    className="absolute inset-[10px] rounded-[16px] pointer-events-none"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(183,154,98,0.22)" }}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <span className="kicker text-gold">{room.label}</span>
                    <p className="mt-3 font-display text-[22px] md:text-[26px] text-ink/80 leading-[1.2]">
                      Bilder folgen
                    </p>
                    <span
                      aria-hidden
                      className="mt-5 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent"
                    />
                  </div>
                </div>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
