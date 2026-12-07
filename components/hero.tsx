import { RaftelTownCanvas } from "./raftel-town-canvas";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col justify-center px-3 pt-16 pb-6 sm:px-6 lg:px-8 lg:py-5"
    >
      <div id="about" className="mx-auto w-full max-w-5xl">
        <RaftelTownCanvas />

        {/* Subtle bottom scroll cue into the structured dossier */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="font-mono text-[11px] text-[#5c5042]">
            <strong className="text-[#1c1917]">jujulabs</strong> · Web apps, agentic AI systems &amp; automation — Cagayan de Oro, PH
          </p>

          <div className="flex items-center gap-2.5">
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2e7d47] transition-colors hover:text-[#1c1917]"
            >
              <span>Scroll to Dossier</span>
              <span aria-hidden className="gba-caret inline-block">
                ↓
              </span>
            </a>
            <span className="text-[#3b2d1f]/30" aria-hidden>
              |
            </span>
            <a
              href="#contact"
              className="font-mono text-xs font-semibold text-[#b71c1c] transition-colors hover:underline"
            >
              Start a project →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
