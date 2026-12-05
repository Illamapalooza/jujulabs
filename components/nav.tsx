"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/#top", label: "Town" },
  { href: "/#services", label: "Workshop" },
  { href: "/#work", label: "Clients" },
  { href: "/#lab", label: "AI Lab" },
  { href: "/#contact", label: "Post" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 lg:hidden ${
        scrolled
          ? "border-b-2 border-[#3b2d1f]/25 bg-[#f4eee0]/95 shadow-sm backdrop-blur-md"
          : "bg-[#f4eee0]/85 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/#top" className="flex items-center gap-2.5">
          <div className="raftel-frame-wood px-1.5 py-0.5">
            <span className="raftel-wood-plate font-pixel block px-1.5 py-0.5 text-[8px]">
              RAFTEL
            </span>
          </div>
          <span className="display text-sm font-bold text-[#1c1917]">
            jujulabs
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5c5042] transition-colors hover:text-[#2e7d47]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
