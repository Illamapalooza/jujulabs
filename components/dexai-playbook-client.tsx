"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type TaskItem = {
  id: string;
  label: string;
  detail?: string;
  doneByDefault?: boolean;
};

type TaskGroup = {
  id: string;
  title: string;
  subtitle: string;
  items: TaskItem[];
};

const PRODUCT_GROUPS: TaskGroup[] = [
  {
    id: "done-phase0",
    title: "Phase 0 — Foundation Validated",
    subtitle: "Completed core architecture, templates, and local dogfood.",
    items: [
      { id: "p0-1", label: "Platform PRD & architecture finalized (OpenClaw + Hetzner + 13 Baseline Skills + VA/Sales packs)", doneByDefault: true },
      { id: "p0-2", label: "Universal 6-Part Kickoff Pack + hardened Hetzner infra & non-root read_only Docker", doneByDefault: true },
      { id: "p0-3", label: "OpenClaw 2026.12.4 validated config (Astra -> Sol -> Luna + utilityModel + maxTokens + tts)", doneByDefault: true },
      { id: "p0-4", label: "TypeScript pnpm provision CLI + live local Rafa bot paired on Telegram", doneByDefault: true },
      { id: "p0-5", label: "Studio Paper Client Panel + Jujulabs Admin UI + 7-slide HTML Pitch Deck", doneByDefault: true },
    ],
  },
  {
    id: "milestone-a",
    title: "Milestone A — Local Dogfood Finish (Next)",
    subtitle: "Prove Rafa end-to-end locally before spending on Hetzner.",
    items: [
      { id: "ma-1", label: "Top up $5 (~PHP 290) on OpenRouter with a hard $5 key cap" },
      { id: "ma-2", label: "Bump agents.defaults.params.maxTokens from 1000 -> 4096 (removes fallback notice)" },
      { id: "ma-3", label: "Create Rafa's dedicated Gmail (rafa.jujulabs@gmail.com) + GCP OAuth (Gmail/Cal/Drive/Docs/Sheets/Slides)" },
      { id: "ma-4", label: "Test 4 live Telegram flows: reminder, passive learning, branded HTML deck, email draft approval gate" },
    ],
  },
  {
    id: "milestone-b",
    title: "Milestone B — Live 24/7 Hetzner Staging",
    subtitle: "Prove multi-tenant isolation & nightly backups on CPX22.",
    items: [
      { id: "mb-1", label: "Spin up 1 Hetzner CPX22 ($19.49/mo, $0.031/hr) with infra/hetzner/cloud-init.yaml" },
      { id: "mb-2", label: "Start Traefik host proxy (docker-compose.host.yml) + dexai-internal network" },
      { id: "mb-3", label: "Deploy jujulabs-rafa (va-exec) + stanley-lex-demo (sales-lex) side-by-side" },
      { id: "mb-4", label: "Schedule nightly Cloudflare R2 backup cron (backup-tenants.sh) & confirm port 18789 stays private" },
    ],
  },
  {
    id: "milestone-c",
    title: "Milestone C — Live Portal & Control Plane",
    subtitle: "Connect ~/Projects/dexai/app to Supabase + live OpenClaw gateways.",
    items: [
      { id: "mc-1", label: "Create Supabase project + Postgres schema with strict RLS (tenants, approvals, activities, schedules, leads, skill_proposals)" },
      { id: "mc-2", label: "Add Supabase Auth (Client login vs Jujulabs Operator Admin role)" },
      { id: "mc-3", label: "Build /api/chat proxy from Client Panel to each tenant's OpenClaw Gateway" },
      { id: "mc-4", label: "Build /api/oauth/* 1-click connect links (Google, Canva, Notion, ClickUp, Slack, Meta)" },
      { id: "mc-5", label: "Wire Admin Panel 'Approve & Offer' to workspace/proposals/ & deploy portal to Vercel" },
    ],
  },
  {
    id: "milestone-d",
    title: "Milestone D — Executive Features & Sales Edge",
    subtitle: "Unlock PHP 70k–100k Executive Tier and full Lex SOW parity.",
    items: [
      { id: "md-1", label: "Wire 60-Second Morning Audio Brief (tts.enabled: true + 08:30 cron -> Telegram/WhatsApp voice note)" },
      { id: "md-2", label: "Wire Meeting Recording -> Action Pipeline (Zoom/Meet audio -> STT -> summary, drafts, tasks)" },
      { id: "md-3", label: "Build Sales Deterministic Edge (Meta Lead Forms + Messenger, dedupe, STOP, 15m/45m reminders, Sheets sync)" },
      { id: "md-4", label: "Build 1-Click Offboard Worker (30-day export ZIP/CSV + full container/volume/R2/key wipe)" },
    ],
  },
];

const ONBOARDING_STEPS: TaskItem[] = [
  { id: "ob-1", label: "Demo Rafa/Lex live on Telegram + walk through DexAI-Client-Flow-Deck.html" },
  { id: "ob-2", label: "Sign SOW + collect 50% setup deposit (PHP 25k–37.5k Standard / PHP 42.5k–50k Executive)" },
  { id: "ob-3", label: "20-min kickoff: capture Company Brief, Role & Name, Vibe & Persona, Owner Context, Brand & Taste, Reference Files" },
  { id: "ob-4", label: "Create dedicated AI Gmail (name.client@gmail.com) + GCP OAuth (never take client passwords)" },
  { id: "ob-5", label: "Convert client PDFs/price lists into knowledge/*.md with effective/expiry dates in knowledge/INDEX.md" },
  { id: "ob-6", label: "Fill tenants/<slug>.brief.json and run pnpm provision -- --brief tenants/<slug>.brief.json" },
  { id: "ob-7", label: "Mint capped OpenRouter virtual key + add chat token & Google OAuth into .env" },
  { id: "ob-8", label: "Deploy container to Hetzner CPX22/CPX32 (docker compose up -d) and verify 127.0.0.1 binding" },
  { id: "ob-9", label: "Run QA: openclaw config validate, models status, mcp doctor --probe, evals/mistakes.yaml" },
  { id: "ob-10", label: "Send 1-click OAuth links for client's personal tools + pair Telegram/WhatsApp + start 5-day QA" },
];

const BACKLOG = [
  { priority: "P1", item: "Supabase pgvector + FTS Hybrid Search (search_kb MCP)", impact: "Keeps 100+ doc client KBs fast & cheap without container RAM bloat" },
  { priority: "P1", item: "Automated Eval Runner (pnpm eval -- --tenant <slug>)", impact: "Replays mistakes.yaml & sales-lex A1–A13 before any fleet upgrade" },
  { priority: "P1", item: "Shared DexAI Meta App (1-Time App Review)", impact: "1-click Meta Page + Lead Forms OAuth for all future Sales clients" },
  { priority: "P2", item: "Two-Way Voice STT + TTS (English / Taglish / Cebuano)", impact: "Unlocks Executive Flagship tier & 60-sec Morning Audio Brief" },
  { priority: "P2", item: "Canary Fleet Upgrade Script", impact: "Upgrades jujulabs-rafa first, runs evals, then rolls out safely to clients" },
  { priority: "P3", item: "OpenRouter Provisioning API + PayMongo/Stripe Billing", impact: "Zero-touch virtual key minting & self-serve Solo tier scaling" },
];

const STORAGE_KEY = "dexai-playbook-checks-v1";

export function DexAIPlaybookClient() {
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    for (const g of PRODUCT_GROUPS) {
      for (const item of g.items) {
        if (item.doneByDefault) init[item.id] = true;
      }
    }
    return init;
  });
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked((prev) => ({ ...prev, ...JSON.parse(saved) }));
    } catch {
      // ignore storage errors
    }
  }, []);

  function toggle(id: string) {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  function resetOnboarding() {
    setChecked((prev) => {
      const next = { ...prev };
      for (const s of ONBOARDING_STEPS) delete next[s.id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function copyCommand(cmd: string) {
    navigator.clipboard?.writeText(cmd);
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 2000);
  }

  const allProductItems = PRODUCT_GROUPS.flatMap((g) => g.items);
  const doneCount = allProductItems.filter((i) => checked[i.id]).length;
  const pct = Math.round((doneCount / allProductItems.length) * 100);
  const obDone = ONBOARDING_STEPS.filter((s) => checked[s.id]).length;

  return (
    <div
      className="min-h-screen bg-[#FAF9F6] text-[#18181B]"
      style={{ fontFamily: "var(--font-instrument-sans), -apple-system, sans-serif" }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E7E5E0] bg-[#FAF9F6]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
          <div className="flex items-baseline gap-2">
            <Link
              href="/dexai"
              className="text-2xl tracking-tight text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              DexAI
            </Link>
            <span className="text-xs text-[#8A8A8E]">Operating Playbook · Internal</span>
          </div>
          <nav className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#52525B]">
            <a href="#roadmap" className="hover:text-[#18181B]">Roadmap ({pct}%)</a>
            <a href="#pricing" className="hover:text-[#18181B]">Pricing</a>
            <a href="#onboarding" className="hover:text-[#18181B]">Client SOP</a>
            <a href="#ops" className="hover:text-[#18181B]">Weekly Ops</a>
            <a href="#backlog" className="hover:text-[#18181B]">Improvements</a>
            <a href="#pitch" className="hover:text-[#18181B]">Pitch Script</a>
            <Link
              href="/dexai"
              className="rounded-full border border-[#E7E5E0] bg-white px-3 py-1 text-[#18181B] hover:bg-[#F4F2EE]"
            >
              Public Page →
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-6 py-10">
        {/* Hero */}
        <section className="border-b border-[#E7E5E0] pb-8">
          <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">
            Jujulabs · Single Source of Truth
          </p>
          <h1
            className="mt-2 text-4xl tracking-tight text-[#18181B] sm:text-5xl"
            style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
          >
            DexAI Operating Playbook
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6B6B70]">
            Track product readiness, onboard new clients in ~45 minutes, run weekly skill-evolution reviews, and prioritize what to improve next. Checkboxes save automatically in your browser.
          </p>

          {/* Progress Bar */}
          <div className="mt-6 rounded-2xl border border-[#E7E5E0] bg-white p-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#18181B]">Product Launch Readiness</span>
              <span className="text-[#6B6B70]">
                {doneCount} / {allProductItems.length} tasks complete ({pct}%)
              </span>
            </div>
            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#F0EDE7]">
              <div
                className="h-full rounded-full bg-[#18181B] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Part 1: Pending Product Tasks */}
        <section id="roadmap" className="space-y-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 1</p>
            <h2
              className="mt-1 text-3xl text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              Product Readiness &amp; Pending Tasks
            </h2>
          </div>

          <div className="space-y-4">
            {PRODUCT_GROUPS.map((group) => {
              const gDone = group.items.filter((i) => checked[i.id]).length;
              return (
                <div key={group.id} className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-[#18181B]">{group.title}</h3>
                      <p className="text-xs text-[#6B6B70]">{group.subtitle}</p>
                    </div>
                    <span className="rounded-full bg-[#F4F2EE] px-2.5 py-0.5 text-xs font-medium text-[#3F3F46]">
                      {gDone}/{group.items.length}
                    </span>
                  </div>
                  <div className="mt-4 divide-y divide-[#F2EFE9]">
                    {group.items.map((item) => {
                      const isDone = Boolean(checked[item.id]);
                      return (
                        <label
                          key={item.id}
                          className="flex cursor-pointer items-start gap-3 py-2.5 first:pt-0 last:pb-0"
                        >
                          <input
                            type="checkbox"
                            checked={isDone}
                            onChange={() => toggle(item.id)}
                            className="mt-0.5 h-4 w-4 rounded border-[#D4D1CA] accent-[#18181B]"
                          />
                          <span
                            className={`text-sm leading-snug ${
                              isDone ? "text-[#9A9AA0] line-through" : "text-[#18181B]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Part 2: Pricing & Margins */}
        <section id="pricing" className="space-y-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 2</p>
            <h2
              className="mt-1 text-3xl text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              Commercial Pricing &amp; Margin Guardrails
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
              <span className="rounded-full bg-[#F4F2EE] px-2.5 py-0.5 text-[11px] font-medium text-[#3F3F46]">
                Core Baseline
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#18181B]">DexAI Standard</h3>
              <p className="mt-1 text-xl font-bold text-[#18181B]">PHP 50k–75k setup</p>
              <p className="text-xs text-[#6B6B70]">+ PHP 12k–15k / month (4 hrs support)</p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#3F3F46]">
                <li>• Dedicated Gmail + Google Drive, Calendar, Docs, Sheets &amp; Slides</li>
                <li>• Core daily workflows (decks, reports, research, reminders) + VA or Sales setup</li>
                <li>• 1–2 chat channels (Telegram/WhatsApp/Slack/Messenger)</li>
                <li>• AI usage pass-through or capped virtual key</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#18181B] bg-white p-6">
              <span className="rounded-full bg-[#18181B] px-2.5 py-0.5 text-[11px] font-medium text-white">
                Best Closer
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#18181B]">3-Month Lock-In Bonus</h3>
              <p className="mt-1 text-xl font-bold text-[#18181B]">Free Domain + Website</p>
              <p className="text-xs text-[#6B6B70]">Same Standard fee · 3-month commitment</p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#3F3F46]">
                <li>• Custom domain + branded Next.js portfolio/business site</li>
                <li>• Guarantees PHP 86k–120k total contract value</li>
                <li>• Safeguard: domain/source ownership transfers after Month 3</li>
                <li>• 90 days of compounding memory = near-zero churn</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
                Select Clients
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#18181B]">DexAI Executive</h3>
              <p className="mt-1 text-xl font-bold text-[#18181B]">PHP 85k–100k+ setup</p>
              <p className="text-xs text-[#6B6B70]">+ PHP 18k–25k / month</p>
              <ul className="mt-4 space-y-1.5 text-xs text-[#3F3F46]">
                <li>• White-Labeled Client Panel (assistant.client.com)</li>
                <li>• Daily 60-Second Morning Audio Brief</li>
                <li>• Meeting Recording → Action Pipeline</li>
                <li>• Month 2+ upsells: live 2-way voice, dedicated CPX22 VPS</li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5 text-xs text-[#52525B]">
            <strong className="text-[#18181B]">Infra Guardrail (Dec 2026 Hetzner CPX AMD):</strong>{" "}
            CPX22 ($19.49/mo ≈ PHP 1,130) hosts 1–3 clients · CPX32 ($35.49/mo ≈ PHP 2,060) hosts 4–8 clients →{" "}
            <strong className="text-emerald-700">80%–95% gross margin</strong>. Never offer unlimited bundled AI; cap virtual keys in OpenRouter.
          </div>
        </section>

        {/* Part 3: New Client Onboarding SOP */}
        <section id="onboarding" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 3</p>
              <h2
                className="mt-1 text-3xl text-[#18181B]"
                style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
              >
                New Client Setup SOP (~45–60 Mins)
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#6B6B70]">
                {obDone}/{ONBOARDING_STEPS.length} done
              </span>
              <button
                onClick={resetOnboarding}
                className="rounded-full border border-[#E7E5E0] bg-white px-3 py-1 text-xs font-medium text-[#52525B] hover:bg-[#F4F2EE]"
              >
                Reset for Next Client
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
            <div className="divide-y divide-[#F2EFE9]">
              {ONBOARDING_STEPS.map((step, idx) => {
                const isDone = Boolean(checked[step.id]);
                return (
                  <label
                    key={step.id}
                    className="flex cursor-pointer items-start gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <input
                      type="checkbox"
                      checked={isDone}
                      onChange={() => toggle(step.id)}
                      className="mt-0.5 h-4 w-4 rounded border-[#D4D1CA] accent-[#18181B]"
                    />
                    <span className={`text-sm ${isDone ? "text-[#9A9AA0] line-through" : "text-[#18181B]"}`}>
                      <strong className="mr-1.5 font-mono text-xs text-[#8A8A8E]">
                        {String(idx + 1).padStart(2, "0")}
                      </strong>
                      {step.label}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Quick Copy Commands */}
            <div className="mt-5 grid gap-2.5 border-t border-[#EFECE6] pt-5 sm:grid-cols-2">
              {[
                "pnpm provision -- --brief tenants/<slug>.brief.json",
                "docker exec dexai-<slug> openclaw config validate",
                "docker exec dexai-<slug> openclaw models status",
                "docker exec dexai-<slug> openclaw mcp doctor --probe",
              ].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => copyCommand(cmd)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#E7E5E0] bg-[#FAF9F6] px-3.5 py-2.5 text-left text-xs text-[#18181B] hover:border-[#18181B]"
                  style={{ fontFamily: "var(--font-plex-mono), monospace" }}
                >
                  <span className="truncate">{cmd}</span>
                  <span className="shrink-0 font-sans text-[11px] font-medium text-[#6B6B70]">
                    {copiedCmd === cmd ? "Copied" : "Copy"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Part 4: Ongoing Ops & Weekly Routine */}
        <section id="ops" className="space-y-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 4</p>
            <h2
              className="mt-1 text-3xl text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              Ongoing Operations &amp; Weekly Routine
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">Bucket 1 · 0 Min Dev</p>
              <h3 className="mt-1 text-sm font-semibold text-[#18181B]">Self-Service in Chat</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B70]">
                Tone, working hours, reminders, brand tweaks, new price lists/SOPs. Client texts assistant directly → workspace files update automatically.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#18181B]">Bucket 2 · 2 Min / 1-Click</p>
              <h3 className="mt-1 text-sm font-semibold text-[#18181B]">Supported Integrations</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B70]">
                Canva, Notion, ClickUp, Slack, Google Drive/Cal, Meta. Send 1-click OAuth link (or wire token in 2 mins). Included in monthly retainer.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">Bucket 3 · Paid Upsell</p>
              <h3 className="mt-1 text-sm font-semibold text-[#18181B]">Custom Systems</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6B70]">
                Proprietary ERPs (DIXALE), SMS blasts, custom Role Packs. Assistant logs request to Jujulabs → quote as scoped change order.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
            <h3 className="text-sm font-semibold text-[#18181B]">15-Minute Friday Operator Routine (Retention Engine)</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#3F3F46]">
              <li>1. Review <code className="rounded bg-[#F4F2EE] px-1.5 py-0.5">workspace/proposals/digest.md</code> from <code className="rounded bg-[#F4F2EE] px-1.5 py-0.5">skill-evolution</code> across active clients.</li>
              <li>2. Pick 1 high-value draft → refine &amp; activate → proactively message client: <em>&ldquo;I noticed your team does X every week — I just upgraded your assistant with a dedicated workflow for it.&rdquo;</em></li>
              <li>3. Spot-check OpenRouter spend vs cap, OAuth expiry warnings, and Hetzner RAM / R2 backup status.</li>
            </ul>
          </div>
        </section>

        {/* Part 5: Improvement Backlog */}
        <section id="backlog" className="space-y-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 5</p>
            <h2
              className="mt-1 text-3xl text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              What to Improve Next (Backlog)
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E7E5E0] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#EFECE6] bg-[#FCFBF9] text-[11px] uppercase tracking-wider text-[#8A8A8E]">
                <tr>
                  <th className="px-5 py-3 font-medium">Priority</th>
                  <th className="px-5 py-3 font-medium">Improvement</th>
                  <th className="px-5 py-3 font-medium">Business Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9]">
                {BACKLOG.map((row) => (
                  <tr key={row.item}>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-semibold ${
                          row.priority === "P1"
                            ? "bg-[#18181B] text-white"
                            : row.priority === "P2"
                              ? "bg-amber-50 text-amber-800"
                              : "bg-[#F4F2EE] text-[#52525B]"
                        }`}
                      >
                        {row.priority}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-[#18181B]">{row.item}</td>
                    <td className="px-5 py-3.5 text-[#6B6B70]">{row.impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Part 6: Client Pitch & 20-Minute Live Demo Script */}
        <section id="pitch" className="space-y-5 pb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-[#8A8A8E]">Part 6</p>
            <h2
              className="mt-1 text-3xl text-[#18181B]"
              style={{ fontFamily: "var(--font-editorial), Georgia, serif" }}
            >
              Client Pitch &amp; 20-Minute Live Demo Script
            </h2>
            <p className="mt-1 text-xs text-[#6B6B70]">
              Zero tech jargon rule: never say OpenClaw, Docker, MCP, skills, Hetzner, or JSON on a client call.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E7E5E0] bg-white p-6">
            <h3 className="text-sm font-semibold text-[#18181B]">2-Minute Pre-Call Prep</h3>
            <ul className="mt-2.5 space-y-1.5 text-xs text-[#3F3F46]">
              <li>1. Wake Rafa (<code className="rounded bg-[#F4F2EE] px-1.5 py-0.5">limactl start dexai-cpx22</code>) and keep Telegram open.</li>
              <li>2. Open <code className="rounded bg-[#F4F2EE] px-1.5 py-0.5">DexAI-Client-Flow-Deck.html</code> in your browser.</li>
              <li>3. For Executive prospects, have the Studio Paper Client Panel open (<code className="rounded bg-[#F4F2EE] px-1.5 py-0.5">pnpm dev --port 3005</code>).</li>
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                time: "Min 0–3",
                title: "Mirror the Pain",
                body: "Leads wait when you're in meetings, follow-ups depend on memory, and inbox/decks eat your week. A full-time VA costs PHP 25k–45k/mo + training and works 8 hours. DexAI is a dedicated 24/7 digital employee for half the monthly cost.",
              },
              {
                time: "Min 3–10",
                title: "Live 3-Minute Demo on Telegram (The Closer)",
                body: "1) Text/voice Rafa to check Calendar + Gmail + set a reminder. 2) Correct her live ('Keep replies shorter') to show permanent learning. 3) Show the Gmail Draft approval gate + Client Panel Pause button.",
              },
              {
                time: "Min 10–15",
                title: "White-Glove Zero-Headache Setup",
                body: "20-minute kickoff: share your business, name your assistant, drop your price list/SOPs. Jujulabs sets up her dedicated Gmail, Drive, Calendar, and private server. Zero passwords shared — just click one 'Connect Google' link.",
              },
              {
                time: "Min 15–20",
                title: "Price & Close (3-Month Lock-In Anchor)",
                body: "Standard: PHP 50k–75k setup (50% deposit, 50% after 5-day live QA) + PHP 12k–15k/mo. Lock-in closer: commit 3 months → Free Custom Domain & Website (transfers after Month 3). Select high-ticket: Executive PHP 85k–100k+.",
              },
            ].map((stage) => (
              <div key={stage.title} className="rounded-2xl border border-[#E7E5E0] bg-white p-5">
                <span className="rounded-full bg-[#F4F2EE] px-2.5 py-0.5 text-[11px] font-medium text-[#3F3F46]">
                  {stage.time}
                </span>
                <h3 className="mt-2.5 text-sm font-semibold text-[#18181B]">{stage.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B]">{stage.body}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E7E5E0] bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#EFECE6] bg-[#FCFBF9] text-[11px] uppercase tracking-wider text-[#8A8A8E]">
                <tr>
                  <th className="px-5 py-3 font-medium">Client Objection</th>
                  <th className="px-5 py-3 font-medium">Your Calm 1-Line Answer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EFE9]">
                {[
                  ["Why not just use ChatGPT ($20/mo)?", "ChatGPT waits for you to copy-paste. DexAI lives in your WhatsApp/Telegram, reads your real inbox, calendar & leads 24/7, and prepares work automatically."],
                  ["What if it sends something wrong or quotes an old price?", "She drafts first and asks your YES before sending externally. Expired promos are blocked automatically, and you have a 1-click Pause button anytime."],
                  ["Is my data private and safe?", "Your assistant runs on an isolated private server with her own employee email — never shared with other clients, and you can export or wipe all data anytime."],
                  ["I'm not tech-savvy.", "You never see a single setting or line of code — just text or send voice notes in English, Taglish, or Cebuano like messaging a real assistant."],
                  ["PHP 50k–75k setup feels high.", "One extra closed deal (or 10 hours saved weekly) pays for it fast — plus a 3-month lock-in includes a free custom domain & website worth PHP 30k–40k."],
                ].map(([q, a]) => (
                  <tr key={q}>
                    <td className="px-5 py-3.5 font-medium text-[#18181B]">{q}</td>
                    <td className="px-5 py-3.5 text-[#52525B]">{a}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
