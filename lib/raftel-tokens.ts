// Canonical Raftel Town Design System Tokens (ported from CABIN OS Raftel)
// Enforces Pokémon Emerald (GBA Gen 3) baseline palette, 240x184 logical grid,
// 4 canonical UI frame archetypes, and Philippine Time (UTC+8) lighting cycle.

export const RAFTEL_GRID = {
  w: 240,
  h: 184,
  tileSize: 16,
  subTileSize: 8,
} as const;

export const RAFTEL_PALETTE = {
  ink: "#242028",
  shadowRgba: "rgba(18, 22, 28, 0.25)",
  grass: {
    base: "#60a850",
    light: "#70b858",
    mid: "#488838",
    dark: "#387028",
    emeraldLight: "#a8e0b8",
    emeraldBase: "#78d098",
    emeraldShade: "#58b080",
  },
  road: {
    dirtBase: "#e8c888",
    dirtMid: "#d4b470",
    dirtEdge: "#b89858",
    cobbleBase: "#b8b0a0",
    cobbleLight: "#d0c8b8",
    cobbleDark: "#908878",
  },
  water: {
    base: "#4890d8",
    deep: "#3070b8",
    shimmer: "#80c8f8",
    foam: "#b8e8f8",
    bank: "#78b890",
  },
  wood: {
    light: "#b88448",
    base: "#8c5a2b",
    dark: "#6e421c",
    border: "#3b2313",
    cream: "#f8f0d8",
  },
  tech: {
    shellTop: "#d32f2f",
    shellBottom: "#b71c1c",
    shellDark: "#3a0808",
    headerBg: "#1e2736",
    screenBg: "#f8f6f0",
    cyanGlow: "#38bdf8",
  },
  parchment: {
    bg: "#fbf7ef",
    bgWarm: "#f5efe0",
    border: "#3b2d1f",
    ink: "#1c1917",
    muted: "#6b5e4c",
  },
  dialogue: {
    bg: "#f8f8f8",
    borderOuter: "#283030",
    borderMid: "#6888a8",
    borderInner: "#d8e0e8",
    ink: "#282828",
  },
  lighting: {
    day: null,
    golden: "rgba(255, 165, 60, 0.14)",
    dusk: "rgba(180, 90, 120, 0.18)",
    night: "rgba(18, 28, 68, 0.34)",
  },
} as const;

export const PROJECT_COLORS = {
  NYL: "#e85870", // Nurture Your Leads — Coral / Rose
  FTE: "#f0a028", // Flying Tigers Express — Amber / Gold
  AI: "#9070e0", // Agentic Systems / OS — Violet / Indigo
  TWR: "#38b0d0", // Automation — Cerulean / Cyan
  JL: "#58b858", // jujulabs — Emerald / Leaf Green
} as const;

export type TimeOfDay = "day" | "golden" | "dusk" | "night";
export type TimeOfDayMode = "auto" | TimeOfDay;

export function getPhilippineHour(date: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    hour12: false,
  }).formatToParts(date);
  const hourStr = parts.find((p) => p.type === "hour")?.value ?? "12";
  const h = Number(hourStr);
  return Number.isFinite(h) ? h % 24 : 12;
}

export function getPhilippineClock(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function resolveTimeOfDay(
  mode: TimeOfDayMode,
  date: Date = new Date()
): TimeOfDay {
  if (mode !== "auto") return mode;
  const h = getPhilippineHour(date);
  if (h >= 6 && h < 16) return "day";
  if (h >= 16 && h < 18) return "golden";
  if (h >= 18 && h < 20) return "dusk";
  return "night";
}

export type Direction = "south" | "north" | "west" | "east";

export type TrainerAnimFrame = {
  sheet: "emerald_brendan_walk" | "emerald_brendan_run";
  frame: number;
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  hFlip: boolean;
  step: number;
  running: boolean;
};

/**
 * Hardware-accurate Pokémon Emerald 9-frame 16x32 trainer animation selector
 * matching CABIN Raftel Town (`town.mjs` emeraldTrainerAnim).
 */
export function emeraldTrainerAnim(
  f = 0,
  dir: Direction = "south",
  moving = false,
  running = false
): TrainerAnimFrame {
  const hFlip = dir === "east";
  const idleFrame = dir === "north" ? 1 : dir === "west" || dir === "east" ? 2 : 0;
  if (!moving) {
    return {
      sheet: "emerald_brendan_walk",
      frame: idleFrame,
      sx: idleFrame * 16,
      sy: 0,
      sw: 16,
      sh: 32,
      hFlip,
      step: 0,
      running: false,
    };
  }
  const strideL = dir === "north" ? 5 : dir === "west" || dir === "east" ? 7 : 3;
  const strideR = dir === "north" ? 6 : dir === "west" || dir === "east" ? 8 : 4;
  if (running) {
    const tick = ((f % 16) + 16) % 16;
    const step = tick < 5 ? 0 : tick < 8 ? 1 : tick < 13 ? 2 : 3;
    const frame = step === 0 ? strideL : step === 2 ? strideR : idleFrame;
    return {
      sheet: "emerald_brendan_run",
      frame,
      sx: frame * 16,
      sy: 0,
      sw: 16,
      sh: 32,
      hFlip,
      step,
      running: true,
    };
  }
  const step = (f >> 3) & 3;
  const frame = step === 0 ? strideL : step === 2 ? strideR : idleFrame;
  return {
    sheet: "emerald_brendan_walk",
    frame,
    sx: frame * 16,
    sy: 0,
    sw: 16,
    sh: 32,
    hFlip,
    step,
    running: false,
  };
}

export type TownBuilding = {
  id: "home" | "post" | "lab" | "shop" | "clients";
  tile: string;
  label: string;
  title: string;
  subtitle: string;
  dialogue: string;
  href: string;
  accent: string;
  sprite: string;
  x: number;
  y: number;
  w: number;
  h: number;
  doorX: number;
  doorY: number;
};

export const TOWN_BUILDINGS: TownBuilding[] = [
  {
    id: "home",
    tile: "emerald_bldg_home",
    label: "JULIUS",
    title: "Julius's Studio HQ",
    subtitle: "jujulabs · Cagayan de Oro, PH",
    dialogue:
      "Welcome to Raftel Town! I'm Julius — an independent engineer building production web apps, autonomous AI agents, and workflow automation.",
    href: "#about",
    accent: PROJECT_COLORS.JL,
    sprite: "mew",
    x: 8,
    y: 12,
    w: 48,
    h: 44,
    doorX: 32,
    doorY: 58,
  },
  {
    id: "post",
    tile: "emerald_bldg_mart",
    label: "POST",
    title: "Raftel Post & Inquiries",
    subtitle: "Start a project · Remote worldwide",
    dialogue:
      "Have a product to ship or a workflow to automate? Drop a message at juliusbaliling25@gmail.com and we'll take it from there.",
    href: "#contact",
    accent: PROJECT_COLORS.TWR,
    sprite: "dragonite",
    x: 66,
    y: 16,
    w: 40,
    h: 40,
    doorX: 86,
    doorY: 58,
  },
  {
    id: "lab",
    tile: "emerald_bldg_lab",
    label: "AI LAB",
    title: "Agentic Systems Lab",
    subtitle: "OpenClaw · Personal OS · Multi-Agent Ops",
    dialogue:
      "Rotom Dex is humming! Inside the Lab: persistent self-hosted AI agents, context engineering pipelines, and a local-first Personal OS that automates daily ops.",
    href: "#lab",
    accent: PROJECT_COLORS.AI,
    sprite: "rotom-dex",
    x: 116,
    y: 10,
    w: 68,
    h: 46,
    doorX: 150,
    doorY: 58,
  },
  {
    id: "shop",
    tile: "emerald_bldg_cottage",
    label: "WORKSHOP",
    title: "Engineering Workshop",
    subtitle: "Web Apps · Agentic Systems · Automation",
    dialogue:
      "Three core disciplines forged here: full-stack Next.js/NestJS web platforms, autonomous AI agents, and zero-babysitting API automations.",
    href: "#services",
    accent: PROJECT_COLORS.JL,
    sprite: "sceptile",
    x: 10,
    y: 78,
    w: 50,
    h: 40,
    doorX: 35,
    doorY: 120,
  },
  {
    id: "clients",
    tile: "emerald_bldg_devon_office",
    label: "CLIENTS",
    title: "Client Hall (Devon Corp. Style)",
    subtitle: "FTE · NYL · Zeta Group · Kennko Coffee",
    dialogue:
      "Production platforms led end-to-end: Flying Tigers Express logistics, Nurture Your Leads CRM, Zeta Group property & commission platform, and Kennko Coffee's full cafe OS.",
    href: "#work",
    accent: PROJECT_COLORS.FTE,
    sprite: "charizard",
    x: 72,
    y: 74,
    w: 58,
    h: 44,
    doorX: 101,
    doorY: 120,
  },
];

export type TownLandmark = {
  id: string;
  label: string;
  title: string;
  dialogue: string;
  href?: string;
  sprite?: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

export const TOWN_LANDMARKS: TownLandmark[] = [
  {
    id: "sign",
    label: "SIGN",
    title: "RAFTEL TOWN",
    dialogue:
      "RAFTEL TOWN — Home of jujulabs Engineering Studio. Use WASD / Arrows to walk, Shift to run, or click anywhere to explore!",
    x: 56,
    y: 56,
    w: 12,
    h: 14,
  },
  {
    id: "board",
    label: "STATUS",
    title: "Town Notice Board",
    dialogue:
      "STUDIO STATUS: Available for select engineering & AI systems engagements. Based in Cagayan de Oro (UTC+8), working with teams worldwide.",
    href: "#contact",
    x: 194,
    y: 26,
    w: 30,
    h: 26,
  },
  {
    id: "grass",
    label: "TALL GRASS",
    title: "Wild Tall Grass",
    dialogue:
      "A wild GENGAR appeared from the backlog! ...Just kidding. We ship clean PRs and squash bugs before they reach production.",
    sprite: "gengar",
    x: 144,
    y: 102,
    w: 44,
    h: 28,
  },
  {
    id: "pond",
    label: "POND",
    title: "Emerald Pond",
    dialogue:
      "Mudkip is splashing happily in the Emerald Pond. Everything is running smoothly on the production servers.",
    sprite: "mudkip",
    x: 194,
    y: 76,
    w: 40,
    h: 26,
  },
];

export type TownCompanion = {
  id: string;
  name: string;
  sprite: string;
  x: number;
  y: number;
  floating?: boolean;
  dialogue: string;
  href?: string;
};

export const TOWN_COMPANIONS: TownCompanion[] = [
  {
    id: "rotom",
    name: "ROTOM DEX",
    sprite: "rotom-dex",
    x: 186,
    y: 52,
    floating: true,
    dialogue:
      "Bzzzt! I'm Rotom Dex! Check out the AI Lab section below to see OpenClaw and Julius's self-hosted agentic systems.",
    href: "#lab",
  },
  {
    id: "charizard",
    name: "CHARIZARD",
    sprite: "charizard",
    x: 132,
    y: 112,
    dialogue:
      "Charizard guards the Client Hall! Leading a team of 5 devs at Flying Tigers Express — logistics, Shopify app, COD wallets, and mobile apps.",
    href: "#work",
  },
  {
    id: "sylveon",
    name: "SYLVEON",
    sprite: "sylveon",
    x: 68,
    y: 118,
    dialogue:
      "Sylveon represents Nurture Your Leads! Built from the ground up with Next.js, tRPC, Prisma, Supabase, ABAC, and Typesense search.",
    href: "#work",
  },
  {
    id: "sceptile",
    name: "SCEPTILE",
    sprite: "sceptile",
    x: 18,
    y: 124,
    dialogue:
      "Sceptile keeps the Workshop sharp! Full-stack web applications, API architecture, and fast TypeScript codebases.",
    href: "#services",
  },
  {
    id: "mudkip",
    name: "MUDKIP",
    sprite: "mudkip",
    x: 214,
    y: 108,
    dialogue: "Mud! Kip! (Translation: Click any building or scroll down to inspect the full PokéNav dossier.)",
  },
];
