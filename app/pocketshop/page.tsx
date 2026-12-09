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
    "The shop POS that keeps selling without internet and brings every order to life on your storefront display — with 100% private, owner-held data.",
  openGraph: {
    title: "PocketShop — Smart Shop POS & Live Visual Display",
    description:
      "Fast Android tablet POS, commission-free online ordering, and a live visual shop display that turns everyday orders into a shareable in-store experience.",
    url: "https://jujulabs.co/pocketshop",
    siteName: "jujulabs",
    type: "website",
  },
};

const HIGHLIGHTS = [
  { label: "Data Ownership", value: "100% Private & Isolated" },
  { label: "In-Store Experience", value: "Live Interactive Display" },
  { label: "Direct Online Sales", value: "0% Order Commission" },
  { label: "Proven Daily", value: "Live at Kennko Coffee" },
];

const MODULES = [
  {
    code: "01",
    category: "Core Operations",
    title: "Fast Android Tablet POS",
    desc: "Built for busy counters on any standard Android tablet. Handles orders, staff PINs, shifts, cash/GCash/bank reconciliation, discounts, and daily CSV exports — stored locally on your device.",
    points: [
      "Runs on your own Android hardware (no proprietary lock-in)",
      "Encrypted backups saved directly to your Google Drive or USB",
      "Order Slips & Claim Stubs ready out of the box",
    ],
  },
  {
    code: "02",
    category: "In-Store Experience",
    title: "Live Interactive Storefront Display",
    desc: "Connect a projector, TV, or browser over shop Wi-Fi to display a custom animated pixel-art version of your business that reacts to every live order in real time.",
    points: [
      "Includes curated themes (Cat Café, Safari, Tokyo Bistro)",
      "Optional Custom Interior crafted directly from your shop photos",
      "Drives organic social media shares from customers in-store",
    ],
  },
  {
    code: "03",
    category: "Direct Channels",
    title: "Branded Online Ordering",
    desc: "Launch your own ordering storefront on your custom domain with pickup scheduling and delivery zone pins. Paid online orders route straight to your counter tablet.",
    points: [
      "Zero marketplace commissions on every order",
      "Dynamically matches your brand colors and logo",
      "Deployed directly to your own cloud accounts",
    ],
  },
  {
    code: "04",
    category: "Retention",
    title: "Digital Loyalty & Check-Ins",
    desc: "Replace paper punch cards with QR stamp cards, reward vouchers, and in-store check-ins that link returning customers directly to your counter and display.",
    points: [
      "Digital stamp cards and configurable reward vouchers",
      "Customer check-in avatars on your in-store display",
      "Optional promotional mini-games and leaderboards",
    ],
  },
];

const STEPS = [
  {
    step: "01",
    title: "Menu & Brand Configuration",
    desc: "Share your menu, brand palette, and optional shop photos if you want a custom-designed storefront visual theme.",
  },
  {
    step: "02",
    title: "Device Installation",
    desc: "Install PocketShop POS on your Android tablet and connect your projector, TV stick, or browser display on shop Wi-Fi.",
  },
  {
    step: "03",
    title: "QR Provisioning & Go-Live",
    desc: "Scan your private Setup QR to pair either Mode A (Local LAN) or Mode B (your private cloud). Ready in 5–15 minutes.",
  },
];

export default function PocketShopPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Clean Commercial Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-medium text-slate-500 transition hover:text-slate-900"
            >
              ← jujulabs
            </Link>
            <span className="text-slate-300">/</span>
            <span className="flex items-center gap-2 text-sm font-bold tracking-tight text-slate-900">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-[#0055FF]" />
              PocketShop
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-medium text-slate-600 md:flex">
            <a href="#preview" className="transition hover:text-slate-900">
              Live Preview
            </a>
            <a href="#modules" className="transition hover:text-slate-900">
              Platform Modules
            </a>
            <a href="#ownership" className="transition hover:text-slate-900">
              Data Ownership
            </a>
            <a href="#onboarding" className="transition hover:text-slate-900">
              Onboarding
            </a>
            <a
              href="#book"
              className="rounded-lg bg-[#0055FF] px-4 py-2 font-semibold text-white transition hover:bg-[#0044CC]"
            >
              Book a Demo
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section: Product-First Above the Fold */}
        <section className="bg-gradient-to-b from-slate-50 via-white to-white px-5 pt-7 pb-14 sm:px-8 sm:pt-9 sm:pb-20">
          <div className="mx-auto max-w-6xl">
            {/* Compact Hero Bar */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0055FF]" />
                  <span>Smart Shop POS &amp; Live Visual Display</span>
                  <span className="text-slate-300">·</span>
                  <span className="font-semibold text-slate-700">100% Private Data</span>
                </div>
                <h1
                  className="mt-1.5 text-2xl leading-tight font-bold tracking-[-0.025em] text-slate-950 sm:text-3xl"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  The shop POS that brings every order to life on your display.
                </h1>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                <a
                  href="#book"
                  className="rounded-xl bg-[#0055FF] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0044CC] sm:text-sm"
                >
                  Schedule Walkthrough →
                </a>
                <a
                  href="#ownership"
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
                >
                  Data Privacy
                </a>
              </div>
            </div>

            {/* Primary Hero Stage: Live Storefront Display + Counter POS */}
            <div id="preview" className="mt-5">
              <PocketShopDualDeviceDemo />
            </div>

            {/* Key Trust Metrics Strip */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/90 bg-white px-4 py-3 text-center"
                >
                  <div className="text-xs font-medium text-slate-500">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-bold text-slate-900">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Modular Platform Suite */}
        <section
          id="modules"
          className="border-y border-slate-200/80 bg-slate-50 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0055FF]">
                Modular Architecture
              </span>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                Start with the counter till. Add modules as you grow.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Every PocketShop deployment runs on one unified core — enable
                only the modules your operation needs without paying for bloat.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {MODULES.map((mod) => (
                <div
                  key={mod.code}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#0055FF]">
                        {mod.code} · {mod.category}
                      </span>
                    </div>
                    <h3
                      className="mt-3 text-xl font-bold text-slate-950"
                      style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                    >
                      {mod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {mod.desc}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                    {mod.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="font-bold text-[#0055FF]">✓</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Ownership & Isolation */}
        <section id="ownership" className="bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0055FF]">
                Siloed by Default
              </span>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                Complete data privacy. Zero shared databases.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Your sales records, customer lists, and margins never sit inside
                a multi-tenant database alongside competitors. Choose the
                deployment boundary that fits your business:
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border-2 border-[#0055FF] bg-white p-7 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#0055FF]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#0055FF]">
                    Mode A · On-Premise LAN
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    ₱0 Monthly Cloud Cost
                  </span>
                </div>
                <h3
                  className="mt-4 text-2xl font-bold text-slate-950"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  Data stays physically inside your shop.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Your counter tablet holds the master SQLite database and
                  communicates with your storefront display over local Wi-Fi.
                  Works 100% offline with encrypted <code>.pkbk</code> backups
                  saved directly to your own Google Drive or USB drive.
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                  <li>✓ Unaffected by PLDT / Globe internet outages</li>
                  <li>✓ Zero third-party cloud database storage</li>
                  <li>✓ Owner-controlled AES-256 encrypted backups</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-200/80 px-3 py-1 font-mono text-[11px] font-semibold text-slate-800">
                    Mode B · Dedicated Private Cloud
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Client-Owned Accounts
                  </span>
                </div>
                <h3
                  className="mt-4 text-2xl font-bold text-slate-950"
                  style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                >
                  Your own Supabase &amp; Vercel infrastructure.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Unlock public online ordering, delivery zones, and digital
                  loyalty while keeping full legal and technical ownership. We
                  deploy compiled builds directly to{" "}
                  <strong className="font-semibold text-slate-900">
                    your own cloud accounts
                  </strong>{" "}
                  — never shared with another business.
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-700">
                  <li>✓ Dedicated database &amp; custom domain you control</li>
                  <li>✓ Offline-resilient counter syncs automatically</li>
                  <li>✓ Full data portability with zero vendor lock-in</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Onboarding */}
        <section
          id="onboarding"
          className="border-y border-slate-200/80 bg-slate-50 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-6xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0055FF]">
              Streamlined Rollout
            </span>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
            >
              Up and running on your own hardware in 3 steps.
            </h2>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {STEPS.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <span className="font-mono text-xs font-bold text-[#0055FF]">
                    STEP {s.step}
                  </span>
                  <h3
                    className="mt-2.5 text-lg font-bold text-slate-950"
                    style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Request Section */}
        <section id="book" className="bg-white px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0055FF]">
                Pilot Availability · Cagayan de Oro &amp; Butuan
              </span>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
                style={{ fontFamily: "var(--font-bricolage), sans-serif" }}
              >
                See PocketShop running live.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
                Share a few details about your shop below and we&apos;ll arrange
                a live walkthrough of the counter till and storefront display.
              </p>
            </div>

            <div className="mt-8">
              <PocketShopSpecInquiryForm email={socials.email} />
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 px-5 py-8 text-xs text-slate-500 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
            <span>
              PocketShop by <strong className="text-slate-700">jujulabs</strong>{" "}
              · Live Pilot at Kennko Coffee (Butuan City)
            </span>
          </div>
          <div className="flex items-center gap-5 font-medium">
            <Link href="/" className="hover:text-slate-900">
              jujulabs
            </Link>
            <Link href="/dexai" className="hover:text-slate-900">
              DexAI
            </Link>
            <a href={`mailto:${socials.email}`} className="hover:text-slate-900">
              {socials.email}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
