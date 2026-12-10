"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/town#top", index: "00", label: "Raftel Town", short: "Town", color: "#58b858" },
  { href: "/town#services", index: "01", label: "Workshop", short: "Workshop", color: "#68a848" },
  { href: "/town#work", index: "02", label: "Client Hall", short: "Clients", color: "#f0a028" },
  { href: "/town#lab", index: "03", label: "AI Lab", short: "AI Lab", color: "#9070e0" },
  { href: "/town#contact", index: "04", label: "Raftel Post", short: "Post", color: "#38b0d0" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 lg:hidden ${
        scrolled || menuOpen
          ? "border-b-2 border-[#3b2d1f]/25 bg-[#f4eee0]/95 shadow-sm backdrop-blur-md"
          : "bg-[#f4eee0]/90 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <Link
          href="/"
          aria-label="Back to the jujulabs home page"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="raftel-frame-wood px-1.5 py-0.5">
            <span className="raftel-wood-plate font-pixel block px-1.5 py-0.5 text-[8px]">
              RAFTEL
            </span>
          </div>
          <span className="display text-sm font-bold text-[#1c1917]">
            jujulabs
          </span>
        </Link>

        {/* Tablet links (sm..lg) */}
        <div className="hidden items-center gap-5 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-medium uppercase tracking-wider text-[#5c5042] transition-colors hover:text-[#2e7d47]"
            >
              {link.short}
            </Link>
          ))}
          <Link
            href="/dexai"
            className="raftel-btn bg-[#f0c048] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#242028]"
          >
            DexAI →
          </Link>
        </div>

        {/* Mobile Map Menu Button (< sm) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close town map menu" : "Open town map menu"}
          className="raftel-btn bg-[#fbf7ef] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1c1917] sm:hidden"
        >
          <span>{menuOpen ? "Close" : "Map"}</span>
          <span aria-hidden className="text-xs leading-none">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </nav>

      {/* Mobile Parchment Dropdown Drawer */}
      {menuOpen && (
        <div className="border-t border-[#3b2d1f]/15 bg-[#f4eee0]/98 px-4 pt-2 pb-4 sm:hidden">
          <div className="raftel-frame-parchment p-2.5">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-between rounded px-3 py-2.5 font-mono text-xs font-medium text-[#1c1917] transition-colors hover:bg-[#ebe1cb]"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-[#242028]"
                        style={{ backgroundColor: link.color }}
                        aria-hidden
                      />
                      <span>{link.label}</span>
                    </span>
                    <span className="text-[10px] text-[#6b5e4c]">{link.index}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-2 border-t border-dashed border-[#3b2d1f]/20 pt-2">
              <Link
                href="/dexai"
                onClick={() => setMenuOpen(false)}
                className="raftel-btn flex w-full items-center justify-between bg-[#f0c048] px-3 py-2 font-mono text-xs font-bold text-[#242028]"
              >
                <span>⚡ DexAI</span>
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
