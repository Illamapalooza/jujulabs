"use client";

import { useEffect, useState, type FormEvent } from "react";
import { socials } from "@/lib/data";

type DemoScenario = {
  id: string;
  label: string;
  assistant: string;
  channel: string;
  messages: Array<{
    from: "user" | "ai";
    text: string;
    badges?: string[];
  }>;
};

const SCENARIOS: DemoScenario[] = [
  {
    id: "inbox",
    label: "Inbox & Calendar",
    assistant: "Dexter · Executive Assistant",
    channel: "Telegram",
    messages: [
      {
        from: "user",
        text: "Summarize my unread client emails, draft replies in my tone, and block 2 hours tomorrow morning for deep work.",
      },
      {
        from: "ai",
        text: "Done. Here's your summary across 3 client threads — I saved reply drafts in Gmail waiting for your approval before sending. Tomorrow 9:00–11:00 AM is now blocked on your calendar as Deep Work, and I'll send your morning brief at 8:45 AM.",
        badges: ["3 Drafts Ready", "Calendar Blocked", "8:45 AM Brief Set"],
      },
    ],
  },
  {
    id: "sales",
    label: "Sales & Leads",
    assistant: "Dexter · Sales Assistant",
    channel: "Messenger",
    messages: [
      {
        from: "user",
        text: "New Facebook lead just messaged asking for pricing for a 15-person team starting next month.",
      },
      {
        from: "ai",
        text: "Handled! I replied within 12 seconds in your brand voice, asked about their team size and target start date, logged the lead into your Google Sheet, and flagged them as ready for a quick closing call.",
        badges: ["Replied in 12s", "Logged to Sheet", "Ready to Book"],
      },
    ],
  },
  {
    id: "decks",
    label: "Presentations",
    assistant: "Dexter · Decks & Docs",
    channel: "Slack",
    messages: [
      {
        from: "user",
        text: "Turn our Q2 performance notes into a 6-slide client update deck using our brand colors and fonts.",
      },
      {
        from: "ai",
        text: "Your 6-slide Q2 deck is ready in Canva — styled with your exact brand colors, fonts, and summary tables. I also saved a clean PDF copy into your shared Client Reports folder.",
        badges: ["Canva Deck Ready", "On-Brand Styling", "PDF Saved to Drive"],
      },
    ],
  },
  {
    id: "pages",
    label: "Web Pages",
    assistant: "Dexter · Web & Tools",
    channel: "Slack",
    messages: [
      {
        from: "user",
        text: "Put together a clean waitlist landing page for our new promo and save signups so our team can follow up.",
      },
      {
        from: "ai",
        text: "Built and uploaded to a private preview link for your review. Every signup saves automatically to your lead list, and it's ready to go live on your website the moment you give the thumbs up.",
        badges: ["Preview Link Ready", "Signups Auto-Saved", "Waiting for Your OK"],
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    assistant: "Dexter · Research",
    channel: "WhatsApp",
    messages: [
      {
        from: "user",
        text: "Compare our top 4 local competitors' pricing, positioning, and offers in a clean table before my 3 PM meeting.",
      },
      {
        from: "ai",
        text: "Research brief is ready. I put together a side-by-side comparison table across all 4 competitors, highlighted 3 gaps we can own, and attached the 1-page summary to your 3 PM calendar invite.",
        badges: ["4 Competitors Mapped", "1-Page Brief Attached", "Ready for 3 PM"],
      },
    ],
  },
  {
    id: "reminders",
    label: "Reminders",
    assistant: "Dexter · Daily Ops",
    channel: "WhatsApp",
    messages: [
      {
        from: "user",
        text: "Every Friday at 4 PM, remind me to review unpaid invoices and keep your summaries shorter from now on.",
      },
      {
        from: "ai",
        text: "Got it — recurring Friday 4:00 PM reminder saved. I also made a note to keep all my future summaries tighter and easier to scan.",
        badges: ["Weekly Reminder Set", "Preference Remembered"],
      },
    ],
  },
];

const CHANNELS = ["WhatsApp", "Telegram", "Slack", "Discord", "Messenger"];

export function DexAIDemoWindow() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const [inputValue, setInputValue] = useState("");
  const [customReplies, setCustomReplies] = useState<
    Array<{ from: "user" | "ai"; text: string; badges?: string[] }>
  >([]);

  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];
  const allMessages = [...scenario.messages, ...customReplies];

  const handleSelectScenario = (id: string) => {
    setActiveId(id);
    setCustomReplies([]);
  };

  const handleTryAsk = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setCustomReplies((prev) => [
      ...prev,
      { from: "user", text: trimmed },
      {
        from: "ai",
        text: `On it! With your live assistant set up, I'd reference your company guide & brand style, handle "${trimmed.slice(
          0,
          72
        )}${trimmed.length > 72 ? "…" : ""}", and check with you before sending anything to clients.`,
        badges: ["Follows Your Brand", "Checks Before Sending"],
      },
    ]);
    setInputValue("");
  };

  return (
    <div>
      {/* Scenario Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                active
                  ? "bg-[#1B6B4A] text-white shadow-sm"
                  : "border border-[#DFD7CA] bg-white text-[#574F47] hover:border-[#1B6B4A]/40 hover:text-[#1A1816]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* macOS-Framed Workspace Shell */}
      <div className="mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl border border-[#DFD7CA] bg-white shadow-[0_24px_60px_-20px_rgba(20,19,17,0.14)]">
        {/* Top Chrome */}
        <div className="flex items-center justify-between border-b border-[#EAE3D8] bg-[#FAF7F2] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#E6C5B8]" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-[#EAD9B0]" aria-hidden />
            <span className="h-3 w-3 rounded-full bg-[#BDD8C4]" aria-hidden />
          </div>
          <span className="font-mono text-[11px] font-medium text-[#6B645C]">
            {scenario.assistant} · via {scenario.channel}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium text-[#1B6B4A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B4A]" />
            Private to You
          </span>
        </div>

        <div className="grid md:grid-cols-12">
          {/* Left Decorative Workspace Sidebar */}
          <div className="hidden border-r border-[#EAE3D8] bg-[#FCFBF8] p-4 md:col-span-3 md:block">
            <p className="px-2.5 font-mono text-[10px] font-semibold tracking-wider text-[#8C8379] uppercase">
              Assistant
            </p>
            <ul className="mt-3 space-y-1 text-xs font-medium">
              <li className="rounded-xl bg-[#EDF5F0] px-3 py-2 text-[#1B6B4A]">
                Chat
              </li>
              <li className="rounded-xl px-3 py-2 text-[#6B645C]">
                Daily Tasks
              </li>
              <li className="rounded-xl px-3 py-2 text-[#6B645C]">
                Brand &amp; Voice
              </li>
              <li className="rounded-xl px-3 py-2 text-[#6B645C]">
                Notes &amp; Rules
              </li>
            </ul>

            <div className="mt-8 rounded-xl border border-[#EAE3D8] bg-white p-3">
              <p className="font-mono text-[10px] text-[#8C8379] uppercase">
                Safety Rule
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#574F47]">
                Always asks for your OK before emailing clients or publishing.
              </p>
            </div>
          </div>

          {/* Right Transcript & Try-It Input */}
          <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-9">
            <div className="space-y-4">
              {allMessages.map((msg, idx) => (
                <div
                  key={`${scenario.id}-${idx}`}
                  className={
                    msg.from === "user"
                      ? "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#141311] px-4 py-3 text-sm leading-relaxed text-[#FAF7F2]"
                      : "mr-auto max-w-[92%] rounded-2xl rounded-tl-sm border border-[#E7E0D6] bg-[#FAF7F2] px-4 py-3.5 text-sm leading-relaxed text-[#1A1816]"
                  }
                >
                  <p>{msg.text}</p>
                  {msg.badges && (
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#E7E0D6] pt-2.5">
                      {msg.badges.map((badge) => (
                        <span
                          key={badge}
                          className="inline-flex items-center gap-1 rounded-full bg-[#E8F3EC] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#1B6B4A]"
                        >
                          ✓ {badge}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-[#EAE3D8] pt-4">
              <form onSubmit={handleTryAsk} className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Try asking your AI employee something..."
                  className="flex-1 rounded-xl border border-[#DFD7CA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1A1816] placeholder:text-[#8C8379] focus:border-[#1B6B4A] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#1B6B4A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#15563B]"
                >
                  Send →
                </button>
              </form>

              <div className="mt-3.5 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] text-[#8C8379] uppercase">
                  Message via:
                </span>
                {CHANNELS.map((ch) => (
                  <span
                    key={ch}
                    className="rounded-full border border-[#E7E0D6] bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#574F47]"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const HERO_NOUNS = [
  "Employee",
  "Assistant",
  "Partner",
  "Digital Twin",
  "Teammate",
];

export function RotatingHeroNoun() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_NOUNS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      key={HERO_NOUNS[index]}
      className="inline-block animate-[rise_0.4s_cubic-bezier(0.16,1,0.3,1)_both] text-[#1B6B4A]"
    >
      {HERO_NOUNS[index]}
    </span>
  );
}

const ROTATING_ROLES = [
  "Executive Assistant",
  "Sales Representative",
  "Chief of Staff",
  "Operations Coordinator",
  "Research Analyst",
];

export function RotatingRoleHeadline() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <h2 className="dexai-display text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-[#1A1816] sm:text-5xl">
      Hire a teammate that can be your{" "}
      <span className="dexai-serif inline-block font-normal italic text-[#1B6B4A]">
        {ROTATING_ROLES[index]}
      </span>
      <span className="block text-[#6B645C]">in one tailored setup.</span>
    </h2>
  );
}

export function DexAIInquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [timeDrain, setTimeDrain] = useState("Inbox, calendar & daily admin");
  const [channel, setChannel] = useState("WhatsApp");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `DexAI Setup Request — ${company || name}`;
    const body = [
      `Hi Julius,`,
      ``,
      `I'd like to set up a DexAI employee for my team.`,
      ``,
      `Name: ${name}`,
      `Work Email: ${email}`,
      `Company / Business: ${company || "N/A"}`,
      `Biggest Time Drain: ${timeDrain}`,
      `Preferred Chat App: ${channel}`,
    ].join("\n");

    window.location.href = `mailto:${socials.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/10 bg-[#1F1D1A] p-6 text-left shadow-2xl sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dexai-name"
            className="block font-mono text-[11px] font-medium text-[#C8BFB3] uppercase"
          >
            Full Name *
          </label>
          <input
            id="dexai-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#141311] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B645C] focus:border-[#C88A2E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="dexai-email"
            className="block font-mono text-[11px] font-medium text-[#C8BFB3] uppercase"
          >
            Work Email *
          </label>
          <input
            id="dexai-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#141311] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B645C] focus:border-[#C88A2E] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="dexai-company"
            className="block font-mono text-[11px] font-medium text-[#C8BFB3] uppercase"
          >
            Company / Business
          </label>
          <input
            id="dexai-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Studio"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#141311] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B645C] focus:border-[#C88A2E] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="dexai-channel"
            className="block font-mono text-[11px] font-medium text-[#C8BFB3] uppercase"
          >
            Preferred Chat App
          </label>
          <select
            id="dexai-channel"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#141311] px-3.5 py-2.5 text-sm text-white focus:border-[#C88A2E] focus:outline-none"
          >
            <option>WhatsApp</option>
            <option>Telegram</option>
            <option>Slack</option>
            <option>Discord</option>
            <option>Facebook Messenger</option>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="dexai-drain"
          className="block font-mono text-[11px] font-medium text-[#C8BFB3] uppercase"
        >
          Biggest Time Drain
        </label>
        <select
          id="dexai-drain"
          value={timeDrain}
          onChange={(e) => setTimeDrain(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#141311] px-3.5 py-2.5 text-sm text-white focus:border-[#C88A2E] focus:outline-none"
        >
          <option>Inbox, calendar &amp; daily admin</option>
          <option>Lead capture, follow-ups &amp; Messenger sales</option>
          <option>Decks, reports &amp; client updates</option>
          <option>Research, spreadsheets &amp; ops tracking</option>
          <option>Landing pages &amp; internal tools</option>
          <option>All of the above — I need a Chief of Staff</option>
        </select>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-[#C88A2E] px-6 py-3.5 text-sm font-semibold text-[#141311] transition-colors hover:bg-[#D99B3E]"
      >
        Book My Free DexAI Setup Call →
      </button>

      <p className="mt-3 text-center font-mono text-[11px] text-[#8C8379]">
        {submitted
          ? `Opening your mail app to ${socials.email} — or email directly anytime.`
          : "No commitment · We map your exact workflows before building anything."}
      </p>
    </form>
  );
}
