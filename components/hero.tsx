import { RaftelTownCanvas } from "./raftel-town-canvas";

export function Hero() {
  return (
    <section
      id="top"
      className="relative px-4 pt-18 pb-12 sm:px-8 sm:pt-20 lg:px-10 lg:pt-6 lg:pb-16"
    >
      <div className="mx-auto max-w-5xl">
        {/* Top Studio Intro Strip */}
        <div id="about" className="mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2.5">
              <span className="raftel-frame-wood inline-flex px-1 py-0.5">
                <span className="raftel-wood-plate font-pixel px-2 py-0.5 text-[8px] sm:text-[9px]">
                  INDEPENDENT ENGINEERING STUDIO
                </span>
              </span>
              <span className="font-mono text-xs font-medium text-[#5c5042]">
                Cagayan de Oro, PH
              </span>
            </div>

            <h1 className="display text-[1.7rem] text-[#1c1917] sm:text-[2.25rem]">
              Web apps, agentic systems, and automation
              <span className="text-[#2e7d47]"> — engineered to ship.</span>
            </h1>

            <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-[#4f4438]">
              Welcome to <strong className="text-[#1c1917]">Raftel Town</strong> — my
              interactive studio overworld. Walk around to inspect what I build,
              or scroll below for the full engineering dossier.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="raftel-btn bg-[#f0c048] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#242028] hover:bg-[#f7cf68]"
            >
              Start a project
            </a>
            <a
              href="#work"
              className="raftel-btn bg-[#f5efe0] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#242028] hover:bg-white"
            >
              Client Hall ↓
            </a>
          </div>
        </div>

        {/* Playable Raftel Town GBA Overworld */}
        <RaftelTownCanvas />
      </div>
    </section>
  );
}
