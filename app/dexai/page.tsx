import type { Metadata } from "next";
import Link from "next/link";
import { socials } from "@/lib/data";
import {
  DexAIDemoWindow,
  DexAIInquiryForm,
  RotatingHeroNoun,
  RotatingRoleHeadline,
} from "@/components/dexai-interactive";

export const metadata: Metadata = {
  title: "DexAI — Dedicated AI Employees by jujulabs",
  description:
    "Hire a dedicated AI employee trained on your business, brand style, and daily workflows — living directly in your WhatsApp, Telegram, Slack, or Discord.",
  openGraph: {
    title: "DexAI — Dedicated AI Employees by jujulabs",
    description:
      "Always-on AI teammates set up end-to-end by jujulabs. Handles email drafts, leads, decks, research, and daily ops — with strict approval rules.",
    url: "https://jujulabs.co/dexai",
    siteName: "jujulabs",
    type: "website",
  },
};

const INTEGRATIONS = [
  "WhatsApp",
  "Telegram",
  "Slack",
  "Discord",
  "Gmail",
  "Google Calendar",
  "Google Drive",
  "Canva",
  "Google Slides",
  "Google Sheets",
  "Notion",
  "ClickUp",
  "Facebook Messenger",
  "Meta Lead Forms",
];

const CAPABILITIES = [
  {
    icon: "◧",
    title: "Branded Presentations",
    desc: "Creates pitch decks and client updates in Canva, Google Slides, or clean web pages using your exact colors and fonts.",
  },
  {
    icon: "✉",
    title: "Email & Follow-Up Support",
    desc: "Summarizes unread threads, drafts replies in your tone, and always waits for your OK before sending anything out.",
  },
  {
    icon: "◷",
    title: "Calendar & Morning Briefs",
    desc: "Protects focus time, prepares meeting notes ahead of calls, and sends a tight daily summary in your chat.",
  },
  {
    icon: "◈",
    title: "Lead Capture & Qualification",
    desc: "Replies to Facebook Messenger and ad leads in seconds, logs details to your tracker, and flags hot prospects for you.",
  },
  {
    icon: "⌘",
    title: "Landing Pages & Simple Tools",
    desc: "Builds and publishes promo pages, waitlist forms, and internal trackers when you need something live fast.",
  },
  {
    icon: "▤",
    title: "Reports & Spreadsheets",
    desc: "Turns rough notes and numbers into clean executive briefs, weekly updates, and organized Google Sheets.",
  },
  {
    icon: "◎",
    title: "Competitor & Market Research",
    desc: "Compares competitors, gathers pricing and positioning intel, and drops 1-page briefs right onto your calendar.",
  },
  {
    icon: "✧",
    title: "Learns From Your Feedback",
    desc: "Tell it once to make replies shorter or change a format — it remembers your preference automatically from then on.",
  },
  {
    icon: "⚿",
    title: "Smart Reminders & Routines",
    desc: "Set one-off reminders or recurring weekly checks in plain language, automatically synced to your local timezone.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Tell us how you work",
    desc: "A short kickoff call captures your business, offers, tone, languages, brand look, and clear rules on what it can and cannot do.",
  },
  {
    num: "02",
    title: "We set up your private teammate",
    desc: "Your assistant is set up in its own private space separate from every other client, connected only to the folders, apps, and chat channels you choose.",
  },
  {
    num: "03",
    title: "Just message it like a real hire",
    desc: "Talk in plain English, Taglish, or Cebuano inside WhatsApp, Telegram, Slack, or Discord — no complicated prompts or tech jargon.",
  },
];

const DELIVERABLES = [
  {
    title: "Your Own Dedicated AI Employee",
    desc: "A custom-named teammate trained on your business, voice, and rules — running 24/7 in its own dedicated space so your company files and chats are never mixed with anyone else's.",
    spotlight: true,
    tags: ["Dedicated to You", "Never Shared", "24/7 Always On"],
  },
  {
    title: "Built for You & Your Small Team",
    desc: "Works solo with you or alongside up to 5 team members inside shared chats and folders — with Owner-only approvals for sensitive actions. Want a dedicated work email for it too? Easy optional add-on.",
  },
  {
    title: "Trained on Your Brand Style",
    desc: "We load your brand colors, fonts, visual examples, and writing style so every slide deck, report, and message looks and sounds like your company.",
  },
  {
    title: "Ready for Everyday Work on Day One",
    desc: "Comes pre-trained for decks, reports, research, email drafts, spreadsheets, reminders, and web pages — plus optional focus on Executive Admin or Sales.",
  },
  {
    title: "Approval Rules & Spending Limits",
    desc: "Hard rules stop it from guessing prices or sending unapproved emails, and a strict monthly AI budget cap ensures you never get a surprise bill.",
  },
  {
    title: "Tested Live Before Handover",
    desc: "Before launch, we test it together on real tasks from your business so you see it working end-to-end — plus a simple Pause button anytime you want.",
  },
];

const INCLUDED_CHECKLIST = [
  "Works solo with you or alongside a small team (up to 5 people)",
  "Owner keeps final approval — assistants can delegate safely",
  "Accesses only the specific folders & tools you approve",
  "Works in WhatsApp, Telegram, Slack, Discord or Messenger",
  "Pre-trained for decks, emails, calendar, research & sheets",
  "Styled to match your exact brand colors, fonts & voice",
  "Trained on your company SOPs, price lists & FAQs",
  "Remembers your corrections so it improves every week",
  "Your own private setup — data never shared across clients",
  "Strict monthly AI budget limit with zero surprise bills",
  "Hands-on setup, testing & onboarding directly with Julius",
];

const TESTIMONIALS = [
  {
    quote:
      "It handles all our incoming inquiries and paperwork, keeps track of our inventory, and even runs content management and marketing through Facebook Lead Ads. Whenever a hot lead is ready, it notifies me right away so I only step in when it's time to close.",
    name: "Stanley",
    role: "Business Owner · Sales, Inventory & Marketing",
    setup: "Inquiries, Inventory & Facebook Lead Ads",
    outcomes: [
      "Inquiries & Paperwork",
      "Instant Hot Lead Alerts",
      "Inventory Tracking",
      "FB Lead Ads & Content",
    ],
    featured: true,
  },
  {
    quote:
      "We built DexAI to solve our own bottleneck first. It runs our daily morning briefs, preps client updates, handles research, and keeps our 5-person engineering workflows moving without needing constant babysitting.",
    name: "Julius Baliling",
    role: "Founder, jujulabs · Studio & Client Ops",
    setup: "Slack + Telegram + Google Workspace",
    outcomes: ["Daily Morning Briefs", "Client Research & Decks", "Runs Our Own Studio"],
    featured: false,
  },
];

export default function DexAIPage() {
  return (
    <div className="min-h-svh bg-[#FAF7F2] font-sans text-[#1A1816] antialiased">
      {/* 1. Sticky Top Nav */}
      <header className="sticky top-0 z-50 border-b border-[#E7E0D6] bg-[#FAF7F2]/92 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/dexai"
              className="dexai-display text-xl font-bold tracking-tight text-[#1A1816]"
            >
              DexAI
              <span className="ml-0.5 align-super font-mono text-[10px] font-semibold text-[#1B6B4A]">
                JL
              </span>
            </Link>
            <span className="hidden text-[#D6CEC2] sm:inline" aria-hidden>
              |
            </span>
            <Link
              href="/"
              className="hidden font-mono text-[11px] text-[#6B645C] transition-colors hover:text-[#1A1816] sm:inline"
            >
              by jujulabs
            </Link>
          </div>

          <div className="hidden items-center gap-7 md:flex">
            <a href="#demo" className="text-sm font-medium text-[#574F47] hover:text-[#1A1816]">
              Demo
            </a>
            <a href="#capabilities" className="text-sm font-medium text-[#574F47] hover:text-[#1A1816]">
              What It Does
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-[#574F47] hover:text-[#1A1816]">
              How It Works
            </a>
            <a href="#stories" className="text-sm font-medium text-[#574F47] hover:text-[#1A1816]">
              Stories
            </a>
            <a href="#setup" className="text-sm font-medium text-[#574F47] hover:text-[#1A1816]">
              What&apos;s Included
            </a>
          </div>

          <a
            href="#book"
            className="rounded-full bg-[#1B6B4A] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15563B] sm:text-sm"
          >
            Book a Call →
          </a>
        </nav>
      </header>

      <main>
        {/* 2. Hero (Warm Alabaster, 2-col Editorial) */}
        <section className="px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#DFD7CA] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#574F47]">
                <span className="text-[#C88A2E]">✦</span>
                Dedicated AI Employee · Set Up End-to-End by jujulabs
              </span>

              <h1 className="dexai-display mt-6 text-[2.75rem] leading-[1.03] font-bold tracking-[-0.03em] text-[#1A1816] sm:text-[4.15rem]">
                Hire your{" "}
                <span className="dexai-serif font-normal italic text-[#1B6B4A]">
                  first
                </span>{" "}
                AI <RotatingHeroNoun />.
                <span className="mt-1 block text-[#7A7167]">
                  Built around how you actually work.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#574F47] sm:text-lg">
                A dedicated teammate working{" "}
                <strong className="font-semibold text-[#1A1816]">24/7</strong> —{" "}
                <span className="dexai-serif text-xl italic text-[#1B6B4A] sm:text-2xl">
                  proactively.
                </span>{" "}
                Trained on your company &amp; brand style, connected to your
                tools, and living inside your WhatsApp, Telegram, Slack, or
                Discord.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#book"
                  className="rounded-full bg-[#1B6B4A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#15563B]"
                >
                  Book a Free Setup Call →
                </a>
                <a
                  href="#demo"
                  className="rounded-full border border-[#D8CFC2] bg-white px-7 py-3.5 text-sm font-semibold text-[#1A1816] transition-colors hover:border-[#1A1816]"
                >
                  See it in action ↓
                </a>
              </div>

              {/* Editorial Callout Note */}
              <div className="mt-8 max-w-lg rounded-2xl border border-[#E5D5BE] bg-[#F6EFE2] px-4 py-3.5">
                <p className="text-xs leading-relaxed text-[#574F47] sm:text-[13px]">
                  <strong className="font-semibold text-[#1A1816]">
                    Battle-tested in real operations:
                  </strong>{" "}
                  This is the exact AI assistant system I run every day for my
                  own studio and clients — set up, secured, and customized for
                  your business.
                </p>
              </div>
            </div>

            {/* Right: Bespoke Floating AI Employee Dossier Composition */}
            <div className="relative lg:col-span-5">
              <div className="relative mx-auto max-w-md">
                <div className="rounded-3xl border border-[#DFD7CA] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(20,19,17,0.12)]">
                  <div className="flex items-center justify-between border-b border-[#EFE9DF] pb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#141311] font-serif text-xl italic text-[#FAF7F2]">
                        D
                      </div>
                      <div>
                        <p className="dexai-display text-base font-bold text-[#1A1816]">
                          Dexter
                        </p>
                        <p className="font-mono text-[11px] text-[#6B645C]">
                          AI Employee · WhatsApp &amp; Slack
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F3EC] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#1B6B4A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B4A]" />
                      WORKING
                    </span>
                  </div>

                  {/* Live Activity Stack inside Card */}
                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] px-3.5 py-2.5">
                      <div>
                        <p className="text-xs font-semibold text-[#1A1816]">
                          3 client email drafts queued
                        </p>
                        <p className="font-mono text-[10px] text-[#6B645C]">
                          Waiting for your 1-tap approval
                        </p>
                      </div>
                      <span className="font-mono text-[10px] font-semibold text-[#1B6B4A]">
                        Gmail
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-[#141311] px-3.5 py-2.5 text-[#FAF7F2]">
                      <div>
                        <p className="font-mono text-xs font-medium text-[#E8C589]">
                          Building promo waitlist page...
                        </p>
                        <p className="font-mono text-[10px] text-[#9E968C]">
                          Matched to your brand · Ready to review
                        </p>
                      </div>
                      <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] px-3.5 py-2.5">
                      <div>
                        <p className="text-xs font-semibold text-[#1A1816]">
                          18 inbound leads qualified
                        </p>
                        <p className="font-mono text-[10px] text-[#6B645C]">
                          Logged to sheet · 4 ready to book
                        </p>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#C88A2E]">
                        ↑ 24/7
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-[#EFE9DF] bg-[#FAF7F2] px-3.5 py-2.5">
                      <div>
                        <p className="text-xs font-semibold text-[#1A1816]">
                          Q2 Pitch Deck (Canva)
                        </p>
                        <p className="font-mono text-[10px] text-[#6B645C]">
                          6 slides · Ready for 3 PM call
                        </p>
                      </div>
                      <span className="font-mono text-[10px] font-semibold text-[#1B6B4A]">
                        Done ✓
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Trust Strip & 3-Stat Bar */}
        <section className="border-y border-[#E7E0D6] bg-[#FAF7F2] px-5 py-10 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-[#574F47] sm:text-sm">
              {[
                "Built for solo founders & small teams (up to 5)",
                "Zero technical setup on your end",
                "Your company data stays private",
                "Strict monthly budget limit",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <span className="font-bold text-[#1B6B4A]">✓</span>
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 divide-x divide-[#E7E0D6] border-t border-[#E7E0D6] pt-8 text-center">
              <div>
                <p className="dexai-display text-2xl font-bold text-[#1A1816] sm:text-4xl">
                  24 / 7
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-wider text-[#6B645C] uppercase sm:text-xs">
                  Always Working
                </p>
              </div>
              <div>
                <p className="dexai-display text-2xl font-bold text-[#1A1816] sm:text-4xl">
                  &lt; 15 sec
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-wider text-[#6B645C] uppercase sm:text-xs">
                  Average Reply Time
                </p>
              </div>
              <div>
                <p className="dexai-display text-2xl font-bold text-[#1A1816] sm:text-4xl">
                  0 Days
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-wider text-[#6B645C] uppercase sm:text-xs">
                  Sick Leave or Turnover
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Interactive Demo (Soft Stone Band) */}
        <section id="demo" className="bg-[#F0EAE0] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1B6B4A] uppercase">
                Live Preview
              </p>
              <h2 className="dexai-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
                Watch your AI Employee{" "}
                <span className="dexai-serif font-normal italic text-[#1B6B4A]">
                  in action.
                </span>
              </h2>
              <p className="mt-3 text-base text-[#574F47]">
                Click through real everyday tasks — or type a message below to
                see how naturally it replies.
              </p>
            </div>

            <div className="mt-10">
              <DexAIDemoWindow />
            </div>
          </div>
        </section>

        {/* 5. Integrations Marquee (Warm Alabaster) */}
        <section className="overflow-hidden bg-[#FAF7F2] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#6B645C] uppercase">
              Works with your everyday tools
            </p>
            <h2 className="dexai-display mt-2.5 text-2xl font-bold tracking-[-0.02em] text-[#1A1816] sm:text-4xl">
              Connects to the apps your team already uses.
            </h2>
          </div>

          <div className="relative mt-10 overflow-hidden">
            <div className="dexai-marquee flex w-max gap-3.5">
              {[...INTEGRATIONS, ...INTEGRATIONS].map((tool, i) => (
                <div
                  key={`${tool}-${i}`}
                  className="flex items-center gap-2.5 rounded-2xl border border-[#E7E0D6] bg-white px-5 py-3.5 shadow-[0_2px_8px_rgba(20,19,17,0.03)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1B6B4A]" aria-hidden />
                  <span className="text-sm font-medium whitespace-nowrap text-[#1A1816]">
                    {tool}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Capabilities 3x3 Grid (Warm Alabaster) */}
        <section
          id="capabilities"
          className="border-t border-[#E7E0D6] bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1B6B4A] uppercase">
                Ready on Day One
              </p>
              <h2 className="dexai-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
                Everything your teammate can take off your plate.
              </h2>
            </div>

            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-[#E7E0D6] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#C8BFB3] hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F3EC] text-lg text-[#1B6B4A]">
                    {cap.icon}
                  </div>
                  <h3 className="dexai-display mt-4 text-lg font-bold text-[#1A1816]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#574F47]">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. How It Works (Soft Stone Band, 3-Step Medallions) */}
        <section
          id="how-it-works"
          className="border-y border-[#E7E0D6] bg-[#F0EAE0] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1B6B4A] uppercase">
                How It Works
              </p>
              <h2 className="dexai-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
                From kickoff call to live teammate.
              </h2>
            </div>

            <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              <div
                className="pointer-events-none absolute top-7 right-16 left-16 hidden h-px bg-[#D4CBBF] md:block"
                aria-hidden
              />
              {STEPS.map((step) => (
                <div key={step.num} className="relative text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#DFD7CA] bg-white font-mono text-sm font-bold text-[#1B6B4A] shadow-sm">
                    {step.num}
                  </div>
                  <h3 className="dexai-display mt-5 text-xl font-bold text-[#1A1816]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#574F47]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. What You're Actually Getting (3x2 Grid with Inverted Dark Espresso Spotlight) */}
        <section className="bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5D5BE] bg-[#F6EFE2] px-3.5 py-1 font-mono text-[11px] font-medium text-[#8A5A17]">
                ✦ Everything in Every Setup
              </span>
              <h2 className="dexai-display mt-4 text-3xl font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
                What you&apos;re actually getting.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {DELIVERABLES.map((item) =>
                item.spotlight ? (
                  <div
                    key={item.title}
                    className="relative flex flex-col justify-between rounded-3xl bg-[#141311] p-7 text-[#FAF7F2] shadow-xl"
                  >
                    <span className="absolute -top-3 left-6 rounded-full bg-[#C88A2E] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#141311] uppercase">
                      ✦ Core Deliverable
                    </span>
                    <div>
                      <h3 className="dexai-display mt-2 text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C8BFB3]">
                        {item.desc}
                      </p>
                    </div>
                    {item.tags && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] text-[#E8C589]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-[#E7E0D6] bg-white p-7"
                  >
                    <h3 className="dexai-display text-lg font-bold text-[#1A1816]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#574F47]">
                      {item.desc}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* 8.5 Testimonials / Real Deployments (Soft Stone Band) */}
        <section
          id="stories"
          className="border-t border-[#E7E0D6] bg-[#F0EAE0] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#1B6B4A] uppercase">
                In Real Operations
              </p>
              <h2 className="dexai-display mt-3 text-3xl font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
                Trusted by operators who{" "}
                <span className="dexai-serif font-normal italic text-[#1B6B4A]">
                  actually use it
                </span>{" "}
                every day.
              </h2>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {TESTIMONIALS.map((t) => (
                <article
                  key={t.name}
                  className="flex flex-col justify-between rounded-3xl border border-[#DFD7CA] bg-white p-7 shadow-[0_12px_32px_-16px_rgba(20,19,17,0.10)] sm:p-9"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#1B6B4A] uppercase">
                        {t.setup}
                      </span>
                      {t.featured && (
                        <span className="rounded-full bg-[#F6EFE2] px-3 py-0.5 font-mono text-[10px] font-semibold text-[#8A5A17]">
                          Live Client Setup
                        </span>
                      )}
                    </div>

                    <blockquote className="mt-5 text-base leading-relaxed text-[#1A1816] sm:text-[17px]">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-7 border-t border-[#EAE3D8] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {t.outcomes.map((o) => (
                        <span
                          key={o}
                          className="inline-flex items-center gap-1 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1B6B4A]"
                        >
                          ✓ {o}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#141311] font-serif text-base italic text-[#FAF7F2]">
                        {t.name[0]}
                      </div>
                      <div>
                        <p className="dexai-display text-sm font-bold text-[#1A1816]">
                          {t.name}
                        </p>
                        <p className="text-xs text-[#6B645C]">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Rotating Role Headline & Asymmetric Engagement Comparison */}
        <section
          id="setup"
          className="border-t border-[#E7E0D6] bg-[#FAF7F2] px-5 py-20 sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <RotatingRoleHeadline />
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              {/* Left 1/3: Dark Espresso Spotlight Card */}
              <div className="flex flex-col justify-between rounded-3xl bg-[#141311] p-7 text-[#FAF7F2] shadow-xl lg:col-span-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#E8C589] uppercase">
                    Done-For-You Setup
                  </p>
                  <p className="dexai-display mt-3 text-3xl font-bold text-white">
                    Tailored to your team
                  </p>
                  <p className="dexai-serif mt-1 text-xl italic text-[#C8BFB3]">
                    One setup. Zero add-on traps.
                  </p>

                  <a
                    href="#book"
                    className="mt-6 block w-full rounded-full bg-[#C88A2E] py-3 text-center text-sm font-semibold text-[#141311] transition-colors hover:bg-[#D99B3E]"
                  >
                    Book a Free Discovery Call →
                  </a>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#D6CEC2]">
                    <li>✓ Solo founder or small team (up to 5 people)</li>
                    <li>✓ Owner-only approvals for sensitive actions</li>
                    <li>✓ Connects to your Google, Canva &amp; chat apps</li>
                    <li>✓ Strict monthly AI budget limit</li>
                  </ul>
                </div>

                <p className="mt-6 font-mono text-[10px] text-[#8C8379]">
                  Direct setup &amp; support by Julius Baliling · CDO, PH (UTC+8)
                </p>
              </div>

              {/* Right 2/3: Everything Included + Traditional Hire Comparison */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-8">
                <div className="rounded-3xl border border-[#E7E0D6] bg-white p-7">
                  <h3 className="dexai-display text-xl font-bold text-[#1A1816]">
                    Everything included. Ready from day one.
                  </h3>
                  <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {INCLUDED_CHECKLIST.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#4A433C]"
                      >
                        <span className="font-bold text-[#1B6B4A]">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Soft Stone Comparison Card */}
                <div className="rounded-3xl border border-[#DFD7CA] bg-[#F0EAE0] p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-[#6B645C] uppercase">
                    How it compares
                  </p>
                  <div className="mt-4 divide-y divide-[#DFD7CA]">
                    <div className="flex items-center justify-between py-3 text-sm">
                      <span className="text-[#574F47]">
                        Traditional full-time hire
                      </span>
                      <span className="font-mono text-xs text-[#6B645C]">
                        Weeks to hire · 8 hrs/day · payroll &amp; training
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 text-sm">
                      <span className="text-[#574F47]">
                        Generic ChatGPT / chatbot tab
                      </span>
                      <span className="font-mono text-xs text-[#6B645C]">
                        Forgets context · can&apos;t work inside your apps
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-3 text-sm font-semibold">
                      <span className="text-[#1A1816]">
                        Your DexAI Employee
                      </span>
                      <span className="dexai-display text-base text-[#1B6B4A]">
                        24/7 · Private · Gets smarter every week
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Final CTA & Kickoff Form (Deep Ink Charcoal) */}
        <section
          id="book"
          className="bg-[#141311] px-5 py-20 text-center text-white sm:px-8 sm:py-28"
        >
          <div className="mx-auto max-w-4xl">
            <h2 className="dexai-display text-3xl leading-[1.08] font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Ready to hire your{" "}
              <span className="dexai-serif font-normal italic text-[#E8C589]">
                first
              </span>{" "}
              AI employee?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-[#B5ACA0]">
              Tell me what you want off your plate and where your team chats.
              We&apos;ll map out your DexAI setup together.
            </p>

            <DexAIInquiryForm />
          </div>
        </section>
      </main>

      {/* 11. Editorial Footer (Warm Alabaster) */}
      <footer className="border-t border-[#E7E0D6] bg-[#FAF7F2] px-5 py-10 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="dexai-display text-lg font-bold text-[#1A1816]">
                DexAI
                <span className="ml-0.5 align-super font-mono text-[10px] font-semibold text-[#1B6B4A]">
                  JL
                </span>
              </span>
              <p className="mt-1 text-xs text-[#6B645C]">
                Dedicated AI employees · Set up end-to-end by jujulabs
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#574F47]">
              <a href="#demo" className="hover:text-[#1A1816]">
                Demo
              </a>
              <a href="#capabilities" className="hover:text-[#1A1816]">
                What It Does
              </a>
              <a href="#how-it-works" className="hover:text-[#1A1816]">
                How It Works
              </a>
              <Link href="/" className="hover:text-[#1A1816]">
                jujulabs Portfolio
              </Link>
              <a
                href={`mailto:${socials.email}`}
                className="font-mono text-[#1B6B4A] hover:underline"
              >
                {socials.email}
              </a>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E7E0D6] pt-6 font-mono text-[11px] text-[#8C8379]">
            &copy; {new Date().getFullYear()} DexAI by jujulabs · Cagayan de Oro, Philippines
          </div>
        </div>
      </footer>
    </div>
  );
}
