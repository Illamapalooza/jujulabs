import Image from "next/image";
import Link from "next/link";
import { activeProducts, clients } from "@/lib/data";
import { PROJECT_COLORS } from "@/lib/raftel-tokens";
import { SectionHead } from "./section-head";
import { SectionReveal } from "./section-reveal";

const CLIENT_THEMES = [
  {
    code: "FTE",
    color: PROJECT_COLORS.FTE,
    sprite: "charizard",
    logoBg: "bg-[#1e2736]",
  },
  {
    code: "NYL",
    color: PROJECT_COLORS.NYL,
    sprite: "sylveon",
    logoBg: "bg-[#1e2736]",
  },
  {
    code: "ZETA",
    color: PROJECT_COLORS.AI,
    sprite: "lucario",
    logoBg: "bg-white",
  },
  {
    code: "KENNKO",
    color: "#0055ff",
    sprite: "eevee",
    logoBg: "bg-[#0055ff]",
  },
] as const;

export function Work() {
  return (
    <section id="work" className="px-4 py-16 sm:px-8 sm:py-24 lg:px-10">
      <SectionReveal className="mx-auto max-w-5xl">
        <SectionHead
          label="Client Hall · Work"
          title="Who we work with."
          lead="Platforms in daily production use, architected and led end to end."
          sprite="charizard"
        />

        <div className="mt-10 space-y-7">
          {clients.map((client, index) => {
            const theme = CLIENT_THEMES[index] ?? CLIENT_THEMES[0];
            return (
              <article
                key={client.name}
                className="raftel-frame-parchment raftel-lift overflow-hidden"
              >
                {/* Devon Corp / Client Hall Project Header */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#3b2d1f] px-5 py-2.5"
                  style={{ backgroundColor: theme.color }}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-pixel text-[9px] text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.45)] sm:text-[10px]">
                      {theme.code} · ACTIVE ENGAGEMENT
                    </span>
                  </div>
                  <span className="rounded border border-[#242028] bg-[#fdfaf2] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1c1917]">
                    {client.role}
                  </span>
                </div>

                <div className="grid gap-7 p-6 sm:grid-cols-12 sm:gap-8 sm:p-8">
                  <div className="flex flex-col justify-between sm:col-span-4">
                    <div>
                      <div
                        className={`inline-flex items-center rounded border-2 border-[#3b2d1f] px-4 py-3 ${theme.logoBg}`}
                      >
                        <Image
                          src={client.logo}
                          alt={client.logoAlt}
                          width={240}
                          height={56}
                          unoptimized
                          className={`w-auto max-w-[170px] ${client.logoClassName}`}
                        />
                      </div>

                      <div className="mt-5 flex items-center gap-2.5">
                        <h3 className="display text-[1.45rem] font-bold text-[#1c1917]">
                          {client.name}
                        </h3>
                      </div>

                      <div className="mt-3 flex items-center gap-2">
                        <img
                          src={`/raftel/sprites/${theme.sprite}.png`}
                          alt=""
                          width={44}
                          height={36}
                          className="pixelated"
                        />
                        {client.url && (
                          <a
                            href={client.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="raftel-btn bg-[#f0c048] px-3 py-1.5 font-mono text-xs font-semibold text-[#242028] hover:bg-[#f7cf68]"
                          >
                            Visit site ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-8">
                    <p className="text-[0.94rem] leading-relaxed text-[#3d342a]">
                      {client.description}
                    </p>

                    <ul className="mt-5 grid gap-x-6 gap-y-3 border-t-2 border-dashed border-[#3b2d1f]/20 pt-5 sm:grid-cols-2">
                      {client.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <span
                            aria-hidden
                            className="mt-1.5 h-2 w-2 shrink-0 border border-[#242028]"
                            style={{ backgroundColor: theme.color }}
                          />
                          <span className="text-[0.86rem] leading-relaxed text-[#241e18]">
                            {highlight}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {client.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-[#3b2d1f]/40 bg-[#efe6d2] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3b2d1f]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Active Products & Services */}
        <div className="mt-14">
          <div className="mb-6 flex items-center gap-4">
            <span className="raftel-frame-wood inline-flex px-1 py-0.5">
              <span className="raftel-wood-plate font-pixel px-2 py-0.5 text-[8px]">
                ACTIVE PRODUCTS &amp; SERVICES
              </span>
            </span>
            <span className="h-0.5 flex-1 bg-[#3b2d1f]/20" aria-hidden />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {activeProducts.map((product) => (
              <div
                key={product.name}
                className="raftel-frame-parchment raftel-lift flex flex-col overflow-hidden"
              >
                <div
                  className="flex items-center justify-between border-b-2 border-[#3b2d1f] px-4 py-2"
                  style={{ backgroundColor: product.accent }}
                >
                  <span className="font-pixel text-[8px] text-white drop-shadow-[1px_1px_0_rgba(0,0,0,0.4)]">
                    {product.badge.toUpperCase()}
                  </span>
                  <span className="h-2 w-2 rounded-full border border-[#242028] bg-[#a8f070]" aria-hidden />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="display text-[1.2rem] font-bold text-[#1c1917]">
                        {product.name}
                      </h4>
                      <img
                        src={`/raftel/sprites/${product.sprite}.png`}
                        alt=""
                        width={38}
                        height={31}
                        className="pixelated shrink-0"
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4f4438]">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 border-t border-dashed border-[#3b2d1f]/20 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {product.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#ebe1cb] px-2 py-0.5 font-mono text-[10px] font-medium text-[#3b2d1f]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {product.href && (
                      <Link
                        href={product.href}
                        className="raftel-btn inline-flex bg-[#f0c048] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#242028] hover:bg-[#f7cf68]"
                      >
                        {product.ctaLabel ?? "Learn more →"}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
