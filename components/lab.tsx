import { posts } from "@/lib/data";
import { SectionHead } from "./section-head";
import { SectionReveal } from "./section-reveal";

export function Lab() {
  return (
    <section id="lab" className="px-4 py-16 sm:px-8 sm:py-24 lg:px-10">
      <SectionReveal className="mx-auto max-w-5xl">
        <SectionHead
          label="AI Lab · Systems"
          title="Inside the Rotom Lab."
          lead="Self-hosted multi-agent infrastructure, Personal OS automation, and field notes from building real autonomous systems."
          sprite="rotom-dex"
        />

        {/* Canonical PokéNav / Rotom Tech Frame (Archetype #2) */}
        <div className="raftel-frame-tech mt-10 overflow-hidden p-3 sm:p-4">
          <div className="raftel-tech-header mb-3 flex flex-wrap items-center justify-between gap-2 rounded-md px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="raftel-led-cyan h-3.5 w-3.5 rounded-full" aria-hidden />
              <span className="font-pixel text-[9px] tracking-wider text-sky-300 sm:text-[10px]">
                ROTOM DEX · RESEARCH LOGS
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-300">
              {posts.length} ENTRIES SYNCED
            </span>
          </div>

          <div className="raftel-tech-screen grid gap-4 p-4 sm:grid-cols-2 sm:p-6">
            {posts.map((post, idx) => (
              <article
                key={post.title}
                className="flex flex-col justify-between rounded border-2 border-[#1e2736] bg-[#fdfaf2] p-5 shadow-[3px_3px_0_rgba(30,39,54,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#9070e0] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                      {post.tag}
                    </span>
                    <span className="font-mono text-[11px] text-[#6b5e4c]">
                      LOG #{String(idx + 1).padStart(2, "0")} · {post.date}
                    </span>
                  </div>

                  <h3 className="display mt-3.5 text-[1.15rem] font-bold text-[#1c1917]">
                    {post.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4f4438]">
                    {post.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-dashed border-[#3b2d1f]/20 pt-3 font-mono text-[11px] text-[#3058a0]">
                  <span>STATUS: RUNNING IN PRODUCTION</span>
                  <span aria-hidden>⚡</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionReveal>
    </section>
  );
}
