import { socials } from "@/lib/data";
import { SectionHead } from "./section-head";
import { SectionReveal } from "./section-reveal";

export function Contact() {
  return (
    <section id="contact" className="px-4 py-16 sm:px-8 sm:py-24 lg:px-10">
      <SectionReveal className="mx-auto max-w-5xl">
        <SectionHead
          label="Raftel Post · Contact"
          title="Start a project."
          lead="Have a product to build or a system to automate? Send a courier message and we'll take it from there."
          sprite="dragonite"
        />

        {/* GBA Dialogue + Parchment Post Card */}
        <div className="raftel-frame-dialogue mt-10 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b-2 border-dashed border-[#6888a8]/40 pb-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <img
                src="/raftel/sprites/dragonite.png"
                alt="Dragonite Mail Courier"
                width={58}
                height={48}
                className="pixelated sprite-float hidden shrink-0 sm:block"
              />
              <div>
                <p className="font-pixel text-[9px] text-[#3058a0] sm:text-[10px]">
                  DIRECT COURIER DISPATCH
                </p>
                <a
                  href={`mailto:${socials.email}?subject=Project%20Inquiry`}
                  className="display mt-2 block break-all text-[1.25rem] font-bold text-[#1c1917] underline decoration-[#f0c048] decoration-4 underline-offset-4 transition-colors hover:text-[#b71c1c] sm:text-[1.75rem]"
                >
                  {socials.email}
                </a>
              </div>
            </div>

            <a
              href={`mailto:${socials.email}?subject=Project%20Inquiry`}
              className="raftel-btn shrink-0 bg-[#f0c048] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-[#242028] hover:bg-[#f7cf68]"
            >
              Send Inquiry ✉
            </a>
          </div>

          <div className="mt-7 grid gap-6 sm:grid-cols-3">
            <div className="rounded border-2 border-[#d8e0e8] bg-white p-4">
              <p className="font-pixel text-[8px] text-[#6888a8]">BASE CAMP</p>
              <p className="mt-2 font-mono text-sm font-medium text-[#1c1917]">
                Cagayan de Oro, Philippines
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#6b5e4c]">
                Philippine Time (UTC+8)
              </p>
            </div>

            <div className="rounded border-2 border-[#d8e0e8] bg-white p-4">
              <p className="font-pixel text-[8px] text-[#6888a8]">COVERAGE</p>
              <p className="mt-2 font-mono text-sm font-medium text-[#1c1917]">
                Teams worldwide, remote
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#6b5e4c]">
                Async-first · US / APAC friendly
              </p>
            </div>

            <div className="rounded border-2 border-[#d8e0e8] bg-white p-4">
              <p className="font-pixel text-[8px] text-[#6888a8]">LINK CABLE</p>
              <div className="mt-2 flex flex-wrap gap-3">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="raftel-btn bg-[#f5efe0] px-3 py-1 font-mono text-xs font-semibold text-[#1c1917] hover:bg-[#f0c048]"
                >
                  GitHub ↗
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="raftel-btn bg-[#f5efe0] px-3 py-1 font-mono text-xs font-semibold text-[#1c1917] hover:bg-[#f0c048]"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
