import { services } from "@/lib/data";
import { PROJECT_COLORS } from "@/lib/raftel-tokens";
import { SectionHead } from "./section-head";
import { SectionReveal } from "./section-reveal";

const SERVICE_THEMES = [
  { sprite: "sceptile", badge: "WEB APPS", color: PROJECT_COLORS.JL },
  { sprite: "rotom-dex", badge: "AGENTS", color: PROJECT_COLORS.AI },
  { sprite: "pikachu", badge: "AUTOMATION", color: PROJECT_COLORS.TWR },
] as const;

export function Services() {
  return (
    <section id="services" className="px-4 py-16 sm:px-8 sm:py-24 lg:px-10">
      <SectionReveal className="mx-auto max-w-5xl">
        <SectionHead
          label="Workshop · Services"
          title="What we build."
          lead="jujulabs is an independent engineering studio working with startups and teams who need production software built right — and shipped fast."
          sprite="sceptile"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const theme = SERVICE_THEMES[index] ?? SERVICE_THEMES[0];
            return (
              <article
                key={service.title}
                className="raftel-frame-parchment raftel-lift flex flex-col overflow-hidden"
              >
                {/* Colored GBA Ribbon Header */}
                <div
                  className="flex items-center justify-between border-b-2 border-[#3b2d1f] px-4 py-2.5"
                  style={{ backgroundColor: theme.color }}
                >
                  <span className="font-pixel text-[9px] tracking-wider text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.45)]">
                    {theme.badge}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-white/90">
                    LV. 99
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="display text-[1.25rem] font-bold text-[#1c1917]">
                      {service.title}
                    </h3>
                    <img
                      src={`/raftel/sprites/${theme.sprite}.png`}
                      alt=""
                      width={46}
                      height={38}
                      className="pixelated shrink-0"
                    />
                  </div>

                  <p className="mt-3 text-[0.9rem] leading-relaxed text-[#4f4438]">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t-2 border-dashed border-[#3b2d1f]/20 pt-4">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-start gap-2.5 font-mono text-xs text-[#2c251e]"
                      >
                        <span
                          aria-hidden
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-none border border-[#242028]"
                          style={{ backgroundColor: theme.color }}
                        />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </SectionReveal>
    </section>
  );
}
