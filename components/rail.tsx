"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { socials } from "@/lib/data";

const SECTIONS = [
  { id: "top", index: "00", label: "Raftel Town", color: "#58b858" },
  { id: "services", index: "01", label: "Workshop", color: "#68a848" },
  { id: "work", index: "02", label: "Client Hall", color: "#f0a028" },
  { id: "lab", index: "03", label: "AI Lab", color: "#9070e0" },
  { id: "contact", index: "04", label: "Raftel Post", color: "#38b0d0" },
] as const;

export function Rail() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col justify-between border-r-2 border-[#3b2d1f]/20 bg-[#ede5d2]/95 px-5 py-6 lg:flex">
      <div>
        {/* Brand Wood Sign */}
        <Link href="/" className="block" aria-label="Back to the jujulabs home page">
          <div className="raftel-frame-wood p-1.5">
            <div className="raftel-wood-plate flex items-center justify-between px-2.5 py-2">
              <div>
                <p className="font-pixel text-[9px] tracking-wider text-[#3a2010]">
                  RAFTEL TOWN
                </p>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[#6e421c]">
                  jujulabs.co
                </p>
              </div>
              <img
                src="/raftel/sprites/mew.png"
                alt="Mew companion"
                width={34}
                height={28}
                className="pixelated sprite-float"
              />
            </div>
          </div>
        </Link>

        {/* Trainer Card Mini-Status */}
        <div className="mt-5 rounded border-2 border-[#3b2d1f]/25 bg-[#fbf7ef] p-3 shadow-[2px_2px_0_rgba(59,45,31,0.14)]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-600 shadow-[0_0_6px_rgba(46,125,71,0.55)]" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2e7d47]">
              Available for projects
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] font-medium text-[#1c1917]">
            Julius Baliling · Tech Lead &amp; AI Systems Engineer
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-[#6b5e4c]">
            Cagayan de Oro, PH (UTC+8)
          </p>
        </div>

        {/* PokéNav Waypoints */}
        <nav className="mt-7" aria-label="Raftel Town districts">
          <p className="font-pixel mb-3 text-[8px] tracking-widest text-[#6b5e4c] uppercase">
            TOWN MAP
          </p>
          <ul className="space-y-1.5">
            {SECTIONS.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={`group flex items-center justify-between rounded border-2 px-3 py-2 font-mono text-xs font-medium transition-all ${
                      isActive
                        ? "border-[#3b2d1f] bg-[#fbf7ef] text-[#1c1917] shadow-[2px_2px_0_#3b2d1f]"
                        : "border-transparent text-[#574b3d] hover:border-[#3b2d1f]/25 hover:bg-[#f6efe0] hover:text-[#1c1917]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full border border-[#242028]"
                        style={{ backgroundColor: s.color }}
                        aria-hidden
                      />
                      <span>{s.label}</span>
                    </span>
                    <span className="text-[10px] opacity-60">{s.index}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        {/* Featured Offering Link: DexAI */}
        <div className="mt-5">
          <Link
            href="/dexai"
            className="raftel-btn flex w-full items-center justify-between bg-[#f0c048] px-3 py-2 font-mono text-xs font-bold text-[#242028] hover:bg-[#f7cf68]"
          >
            <span>⚡ DexAI</span>
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>

      {/* Bottom Socials */}
      <div className="border-t-2 border-dashed border-[#3b2d1f]/20 pt-4">
        <div className="flex items-center gap-4 font-mono text-[11px] font-medium text-[#574b3d]">
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2e7d47]"
          >
            GitHub ↗
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#2e7d47]"
          >
            LinkedIn ↗
          </a>
        </div>
        <a
          href={`mailto:${socials.email}?subject=Project%20Inquiry`}
          className="mt-2 block truncate font-mono text-[11px] font-semibold text-[#b71c1c] hover:underline"
        >
          {socials.email}
        </a>
      </div>
    </aside>
  );
}
