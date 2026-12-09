import type { Metadata } from "next";
import Link from "next/link";
import { socials } from "@/lib/data";
import {
  PocketShopDualDeviceDemo,
  PocketShopSpecInquiryForm,
} from "@/components/pocketshop-interactive";

export const metadata: Metadata = {
  title: "PocketShop — Smart Shop POS & Live Visual Display",
  description:
    "The shop POS that brings every order to life on your storefront display — with 100% private, owner-held data and zero hardware lock-in.",
  openGraph: {
    title: "PocketShop — Smart Shop POS & Live Visual Display",
    description:
      "Fast Android tablet POS, commission-free online ordering, and a live visual shop display built for modern retail and F&B counters.",
    url: "https://jujulabs.co/pocketshop",
    siteName: "jujulabs",
    type: "website",
  },
};

const MODULES = [
  {
    index: "01",
    tag: "CORE COUNTER",
    title: "Fast Android Tablet POS",
    desc: "Built for busy counters on any standard Android tablet. Staff PINs, shifts, cash/GCash/bank reconciliation, discounts, and encrypted .pkbk backups stored locally on your device.",
    spec: "BYO Android · AES-256 Backup",
  },
  {
    index: "02",
    tag: "SIGNATURE DISPLAY",
    title: "Live Storefront Wall",
    desc: "Turns any projector, TV, or browser on your shop Wi-Fi into a living pixel-art version of your business that reacts to every order in real time.",
    spec: "Stock Packs + Custom Shop Twins",
  },
  {
    index: "03",
    tag: "DIRECT CHANNELS",
    title: "Branded Online Ordering",
    desc: "Your own ordering storefront on your custom domain with pickup scheduling and delivery zone pins. Paid online orders drop straight into your counter queue.",
    spec: "0% Commission · Client-Owned Host",
  },
  {
    index: "04",
    tag: "RETENTION",
    title: "Digital Loyalty & Check-Ins",
    desc: "QR stamp cards, reward vouchers, and in-store check-ins where returning customers see their avatar appear live on your storefront display.",
    spec: "Stamps · Vouchers · Live Avatars",
  },
];

export default function PocketShopPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      {/* DARK KEYNOTE STAGE (HEADER + HERO + LIVE HARDWARE STAGE) */}
      <div className="bg-[#090A0F] text-white">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#090A0F]/85 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
            <div className="flex items-center gap-3">
              <Link
                href="/"
                className="text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                ← jujulabs
              </Link>
              <span className="text-zinc-700">/</span>
              <span className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white">
                <span className="inline-block h-2 w-2 rounded-xs bg-white" />
                PocketShop
              </span>
            </div>

            <nav className="hidden items-center gap-7 text-xs font-medium text-zinc-400 md:flex">
              <a href="#preview" className="transition hover:text-white">
                Live Stage
              </a>
              <a href="#modules" className="transition hover:text-white">
                Modules
              </a>
              <a href="#architecture" className="transition hover:text-white">
                Data Isolation
              </a>
              <a href="#rollout" className="transition hover:text-white">
                Rollout
              </a>
              <a
                href="#book"
                className="rounded-lg bg-white px-4 py-2 font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                Book Walkthrough
              </a>
            </nav>
          </div>
        </header>

        <section className="px-5 pt-7 pb-14 sm:px-8 sm:pt-9 sm:pb-20">
          <div className="mx-auto max-w-6xl">
            {/* Compact Keynote Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>SMART SHOP POS &amp; LIVE VISUAL DISPLAY</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-200">100% PRIVATE DATA</span>
                </div>
                <h1
                  className="mt-2 text-2xl leading-tight font-bold tracking-[-0.03em] text-white sm:text-4xl"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  The shop POS that brings every order to life on your display.
                </h1>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <a
                  href="#book"
                  className="rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200 sm:text-sm"
                >
                  Schedule Walkthrough →
                </a>
                <a
                  href="#architecture"
                  className="rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 sm:text-sm"
                >
                  Data Architecture
                </a>
              </div>
            </div>

            {/* Primary Glowing Hardware Stage (Above the Fold) */}
            <div id="preview" className="mt-6">
              <PocketShopDualDeviceDemo />
            </div>

            {/* Minimal Spec Strip */}
            <div className="mt-6 grid grid-cols-2 divide-y divide-white/10 border-t border-white/10 pt-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {[
                { k: "DATA OWNERSHIP", v: "100% Private & Isolated" },
                { k: "STOREFRONT", v: "Live Interactive Display" },
                { k: "ONLINE ORDERS", v: "0% Commission" },
                { k: "LIVE PILOT #0", v: "Kennko Coffee (Butuan)" },
              ].map((item, idx) => (
                <div
                  key={item.k}
                  className={`py-2 sm:py-0 ${idx > 0 ? "sm:pl-5" : ""}`}
                >
                  <div className="font-mono text-[10px] tracking-wider text-zinc-500">
                    {item.k}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-zinc-100">
                    {item.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ARCHITECTURAL LIGHT SECTIONS */}
      <main>
        {/* SECTION 1: HAIRLINE ARCHITECTURAL MODULE INDEX */}
        <section id="modules" className="border-b border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-8 md:flex-row md:items-end">
              <div className="max-w-xl">
                <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500">
                  01 / MODULAR PLATFORM
                </span>
                <h2
                  className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  One unified system. Turn on only the modules you need.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
                Works for cafés, milk tea bars, bakeries, restaurants, and
                counter retail — without forcing proprietary hardware.
              </p>
            </div>

            <div className="grid divide-y divide-zinc-200 md:grid-cols-2 md:divide-x md:divide-y-0">
              {MODULES.map((mod, idx) => (
                <div
                  key={mod.index}
                  className={`flex flex-col justify-between py-8 ${
                    idx % 2 === 1 ? "md:pl-10" : "md:pr-10"
                  } ${idx >= 2 ? "md:border-t md:border-zinc-200" : ""}`}
                >
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-xs font-semibold tracking-wider text-zinc-400">
                        {mod.index} · {mod.tag}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-500">
                        {mod.spec}
                      </span>
                    </div>
                    <h3
                      className="mt-4 text-2xl font-bold tracking-tight text-zinc-950"
                      style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                    >
                      {mod.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {mod.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: VISUAL DATA ISOLATION ARCHITECTURE */}
        <section id="architecture" className="border-b border-zinc-200 bg-[#FAFAFA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500">
                02 / SILOED BY DEFAULT
              </span>
              <h2
                className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                Zero shared databases. You own every byte and every account.
              </h2>
              <p className="mt-3 text-base text-zinc-600">
                Unlike multi-tenant cloud POS vendors, PocketShop never mixes
                your sales records with other businesses. Choose your exact
                isolation boundary:
              </p>
            </div>

            {/* Clean Architectural Topology Visual */}
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 lg:grid-cols-2">
              {/* Mode A Blueprint */}
              <div className="flex flex-col justify-between bg-white p-7 sm:p-9">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-wider text-zinc-950">
                      MODE A — ON-PREMISE LAN
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700">
                      ₱0 Cloud Cost
                    </span>
                  </div>
                  <h3
                    className="mt-4 text-2xl font-bold tracking-tight text-zinc-950"
                    style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                  >
                    Data never leaves your building.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Your counter tablet is the sole master database. Your
                    storefront display connects directly over local Wi-Fi, with
                    encrypted <code>.pkbk</code> backups saved straight to your
                    own Google Drive or USB.
                  </p>
                </div>

                {/* Mini Architecture Flow Strip */}
                <div className="mt-7 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4 font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-2 text-zinc-900">
                    <span className="rounded border border-zinc-300 bg-white px-2.5 py-1.5 font-semibold">
                      POS Tablet
                    </span>
                    <span className="text-zinc-400">── LAN Wi-Fi ──▶</span>
                    <span className="rounded border border-zinc-300 bg-white px-2.5 py-1.5 font-semibold">
                      Shop Display
                    </span>
                  </div>
                  <div className="mt-3 border-t border-dashed border-zinc-300 pt-2.5 text-zinc-500">
                    Nightly AES-256 backup → Owner&apos;s Google Drive / USB
                  </div>
                </div>
              </div>

              {/* Mode B Blueprint */}
              <div className="flex flex-col justify-between bg-[#090A0F] p-7 text-white sm:p-9">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-wider text-white">
                      MODE B — DEDICATED PRIVATE CLOUD
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-200">
                      Your Own Accounts
                    </span>
                  </div>
                  <h3
                    className="mt-4 text-2xl font-bold tracking-tight text-white"
                    style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                  >
                    Your own Supabase DB &amp; Vercel host.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    Add public online ordering, delivery zones, and digital
                    loyalty while keeping complete legal and technical control.
                    We deploy compiled builds directly to{" "}
                    <strong className="font-semibold text-white">
                      your own cloud accounts
                    </strong>{" "}
                    — never shared with another shop.
                  </p>
                </div>

                {/* Mini Architecture Flow Strip */}
                <div className="mt-7 rounded-xl border border-white/12 bg-white/[0.04] p-4 font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-2 text-zinc-100">
                    <span className="rounded border border-white/15 bg-black/50 px-2.5 py-1.5 font-semibold">
                      POS Tablet
                    </span>
                    <span className="text-zinc-500">◀── Sync ──▶</span>
                    <span className="rounded border border-white/15 bg-black/50 px-2.5 py-1.5 font-semibold">
                      Your DB + Web
                    </span>
                  </div>
                  <div className="mt-3 border-t border-dashed border-white/15 pt-2.5 text-zinc-400">
                    100% isolated database · Export or transfer anytime
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: HORIZONTAL 3-STEP ROLLOUT */}
        <section id="rollout" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500">
              03 / FAST DEPLOYMENT
            </span>
            <h2
              className="mt-2 text-3xl font-bold tracking-[-0.03em] text-zinc-950 sm:text-4xl"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Live on your own hardware in 3 steps.
            </h2>

            <div className="mt-10 grid divide-y divide-zinc-200 border-t border-zinc-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              {[
                {
                  n: "01",
                  title: "Menu & Visual Setup",
                  desc: "Share your catalog, brand colors, and optional shop photos if you want a custom-crafted storefront scene.",
                },
                {
                  n: "02",
                  title: "Install on Your Devices",
                  desc: "Install PocketShop POS on your Android tablet and connect any projector, TV stick, or browser on shop Wi-Fi.",
                },
                {
                  n: "03",
                  title: "Scan Setup QR & Open",
                  desc: "Scan your private Setup QR to pair Mode A (LAN) or Mode B (your cloud). Ready to serve in minutes.",
                },
              ].map((s, idx) => (
                <div
                  key={s.n}
                  className={`py-6 md:py-8 ${idx > 0 ? "md:pl-8" : ""} ${idx < 2 ? "md:pr-8" : ""}`}
                >
                  <div className="font-mono text-xs font-bold text-zinc-400">
                    STEP {s.n}
                  </div>
                  <h3
                    className="mt-3 text-lg font-bold text-zinc-950"
                    style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: DARK EXECUTIVE WALKTHROUGH BRIEFING */}
        <section id="book" className="bg-[#090A0F] px-5 py-16 text-white sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold tracking-wider text-zinc-400">
                04 / SCHEDULE A WALKTHROUGH
              </span>
              <h2
                className="mt-3 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                See PocketShop running live.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Share a few details about your shop and we&apos;ll walk you
                through the counter tablet, live storefront display, and data
                ownership setup.
              </p>
              <div className="mt-8 space-y-2 border-t border-white/10 pt-6 font-mono text-xs text-zinc-400">
                <div>PILOT #0 · Kennko Coffee (Butuan City)</div>
                <div>DIRECT · {socials.email}</div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <PocketShopSpecInquiryForm email={socials.email} />
            </div>
          </div>
        </section>
      </main>

      {/* Dark Minimal Footer */}
      <footer className="border-t border-white/10 bg-[#090A0F] px-5 py-7 text-xs text-zinc-500 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <span>PocketShop by jujulabs · Cagayan de Oro, Philippines</span>
          <div className="flex items-center gap-5 font-medium text-zinc-400">
            <Link href="/" className="hover:text-white">
              jujulabs
            </Link>
            <Link href="/dexai" className="hover:text-white">
              DexAI
            </Link>
            <a href={`mailto:${socials.email}`} className="hover:text-white">
              {socials.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
