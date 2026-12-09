"use client";

import { useEffect, useRef, useState } from "react";

type ThemeKey = "pixellab" | "kennko" | "zoo" | "humans";

type MenuDrink = {
  code: string;
  name: string;
  price: number;
};

const TILL_DRINKS: MenuDrink[] = [
  { code: "SL", name: "Spanish Latte", price: 150 },
  { code: "SM", name: "Strawberry Matcha", price: 165 },
  { code: "OC", name: "Oat Caramel", price: 160 },
  { code: "SC", name: "Signature Choco", price: 145 },
];

type DemoOrder = {
  id: number;
  drink: string;
  status: "queued" | "preparing" | "serving";
  variant: number;
};

const THEME_META: Record<
  ThemeKey,
  { label: string; subtitle: string; primary: string; glow: string; accent: string }
> = {
  pixellab: {
    label: "PixelLab Studio",
    subtitle: "AI PixelLab Pack · 288×152",
    primary: "#3B82F6",
    glow: "rgba(245, 158, 11, 0.22)",
    accent: "#F59E0B",
  },
  kennko: {
    label: "Kennko Cat Café",
    subtitle: "Pilot #0 · Live Production",
    primary: "#0055FF",
    glow: "rgba(0, 85, 255, 0.28)",
    accent: "#FFB830",
  },
  zoo: {
    label: "Safari / Zoo",
    subtitle: "Theme Pack · Animal Bar",
    primary: "#10B981",
    glow: "rgba(16, 185, 129, 0.24)",
    accent: "#F59E0B",
  },
  humans: {
    label: "Tokyo Bistro",
    subtitle: "Theme Pack · Human Staff",
    primary: "#EA580C",
    glow: "rgba(234, 88, 12, 0.24)",
    accent: "#F59E0B",
  },
};

const INK = "#1a2340";

const CAT_MAP = [
  ".oo.......oo..",
  "ofpo.....opfo.",
  "offfooooofffo.",
  "occfdfdfdfkko.",
  "occcfffffkkko.",
  "offefffffeffo.",
  "offefffffeffo.",
  "offfwwpwwfffo.",
  ".offfwwwfffo..",
  "..ooooooooo...",
  "..offaaaffo...",
  ".offaaaaaffo..",
  ".offaaaaaffo.o",
  ".offaaaaaffoo.",
  "..ofoo.oofo...",
  "..oo....oo....",
];

const CAT_PALETTES = [
  { o: INK, f: "#f2a03c", d: "#c9701c", c: "#f2a03c", k: "#f2a03c", w: "#fff3df", p: "#ff9db0", e: INK, a: "#fff3df" },
  { o: INK, f: "#343846", d: "#343846", c: "#343846", k: "#343846", w: "#ffffff", p: "#ff9db0", e: "#ffe066", a: "#ffffff" },
  { o: INK, f: "#a4a9b8", d: "#6f7489", c: "#a4a9b8", k: "#a4a9b8", w: "#f3f4f8", p: "#ff9db0", e: INK, a: "#e4e7ef" },
  { o: INK, f: "#fbf6ea", d: "#fbf6ea", c: "#f09a3e", k: "#4a4350", w: "#ffffff", p: "#ff9db0", e: INK, a: "#fbf6ea" },
  { o: INK, f: "#f6dba8", d: "#e2bb78", c: "#f6dba8", k: "#f6dba8", w: "#fffaf0", p: "#ff9db0", e: INK, a: "#fffaf0" },
];

const ZOO_MAP = [
  "..ooo....ooo..",
  ".oeeeo..oeeeo.",
  ".oeeooooooeeo.",
  ".offffffffffo.",
  "offmffffffmffo",
  "offmeffffemffo",
  "offfffffffffmo",
  ".offfwwwwfffo.",
  "..offwppwffo..",
  "..ooooooooo...",
  "..offaaaffo...",
  ".offaaaaaffo..",
  ".offaaaaaffo..",
  "..offaaaffo...",
  "..ofoo.oofo...",
  "..oo....oo....",
];

const ZOO_PALETTES = [
  { o: INK, f: "#ffffff", e: "#222633", m: "#222633", w: "#ffffff", p: "#222633", a: "#222633" },
  { o: INK, f: "#9c6239", e: "#734424", m: "#9c6239", w: "#e6c39c", p: "#3a2214", a: "#c48b5c" },
  { o: INK, f: "#e86a2c", e: "#2b201c", m: "#e86a2c", w: "#fff5e8", p: "#2b201c", a: "#fff5e8" },
  { o: INK, f: "#6cc24a", e: "#4c9930", m: "#6cc24a", w: "#d9f5b8", p: "#367321", a: "#b9e887" },
  { o: INK, f: "#b58559", e: "#7a5334", m: "#996c44", w: "#d4ae87", p: "#47301e", a: "#c99b6e" },
];

const HUMAN_MAP = [
  "...oooooooo...",
  "..ohhhhhhhho..",
  ".ohhhhhhhhhho.",
  ".ohhhsssshhho.",
  ".ohhsssssssho.",
  ".ohsseessssho.",
  "..osssssssso..",
  "...ossspsso...",
  "..oooooooooo..",
  ".otttaaaattt..",
  ".otttaaaattt..",
  ".osttaaaattso.",
  "..o..aaaa..o..",
  "..o.obbbbo.o..",
  "....ob..bo....",
  "....oo..oo....",
];

const HUMAN_PALETTES = [
  { o: INK, h: "#2b252c", s: "#f6cfa6", e: INK, p: "#d98c7a", t: "#e85d3f", a: "#e85d3f", b: "#2c3e50" },
  { o: INK, h: "#6e4228", s: "#e8b489", e: INK, p: "#c47462", t: "#2e7d5b", a: "#2e7d5b", b: "#343846" },
  { o: INK, h: "#d99b38", s: "#fad8b4", e: INK, p: "#e09584", t: "#3366cc", a: "#3366cc", b: "#262b38" },
  { o: INK, h: "#1f1d24", s: "#d69e72", e: INK, p: "#ad6555", t: "#eab308", a: "#eab308", b: "#2b252c" },
  { o: INK, h: "#8c3b4a", s: "#f4cca4", e: INK, p: "#d98c7a", t: "#7c5cbf", a: "#7c5cbf", b: "#2d3340" },
];

function drawMap(
  ctx: CanvasRenderingContext2D,
  map: string[],
  pal: Record<string, string>,
  x: number,
  y: number,
  apronColor?: string,
) {
  for (let r = 0; r < map.length; r++) {
    const row = map[r];
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      if (ch === ".") continue;
      ctx.fillStyle = ch === "a" && apronColor ? apronColor : (pal[ch] ?? INK);
      ctx.fillRect(x + c, y + r, 1, 1);
    }
  }
}

function drawCup(ctx: CanvasRenderingContext2D, x: number, y: number, bandColor: string) {
  ctx.fillStyle = INK;
  ctx.fillRect(x, y, 4, 6);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x, y, 4, 1);
  ctx.fillRect(x + 1, y + 1, 2, 4);
  ctx.fillStyle = bandColor;
  ctx.fillRect(x + 1, y + 2, 2, 2);
}

function paintEnvironment(
  ctx: CanvasRenderingContext2D,
  theme: Exclude<ThemeKey, "pixellab">,
  W: number,
  H: number,
) {
  const R = (c: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };

  if (theme === "kennko") {
    const IN_W = 186;
    R("#2c3242", 0, 0, 34, 64);
    R("#0d2c7a", 34, 0, IN_W - 34, 64);
    R("#9c332b", 34, 44, IN_W - 34, 20);
    for (let y = 44; y < 64; y += 4) R("#7c241d", 34, y, IN_W - 34, 1);
    for (let x = 36; x < IN_W; x += 4) R("#7c241d", x, 44, 1, 20);
    R("#1e2433", 0, 63, IN_W, 1);
    R(INK, 6, 14, 8, 10); R("#d9432b", 7, 15, 6, 8);
    R(INK, 18, 14, 8, 10); R("#f7f2ea", 19, 15, 6, 8);
    for (const lx of [58, 98, 138]) {
      R(INK, lx, 0, 1, 10);
      R(INK, lx - 3, 10, 7, 3);
      R("#fff3c4", lx - 2, 13, 5, 1);
    }
    for (let y = 64, row = 0; y < H; y += 12, row++) {
      for (let x = 0, col = 0; x < IN_W; x += 12, col++) {
        R((row + col) % 2 ? "#ebe5dc" : "#e1dad0", x, y, Math.min(12, IN_W - x), 12);
      }
    }
    R("#79c46b", IN_W, 64, W - IN_W, H - 64);
    R("#9fd3ff", IN_W, 0, W - IN_W, 64);
    R("#ffffff", 204, 10, 22, 6); R("#ffffff", 248, 18, 18, 5);
    R("#b3834c", IN_W, 48, W - IN_W, 16);
    for (let x = IN_W + 4; x < W; x += 10) R("#8f6234", x, 48, 1, 16);
    for (let y = 70, row = 0; y < H; y += 12, row++) {
      for (let x = IN_W + 6, col = 0; x < W - 6; x += 16, col++) {
        R("#599e4c", x, y, 4, 2);
        if ((row + col) % 3 === 0) R("#fff5b8", x + 5, y + 3, 2, 2);
      }
    }
    R(INK, IN_W - 2, 0, 3, H);
    R("#9fc3f5", IN_W - 1, 2, 1, H - 4);
    R("#cbd5e1", 52, 27, 106, 2);
  } else if (theme === "zoo") {
    R("#1b4332", 0, 0, W, 64);
    for (let x = 6; x < W; x += 14) {
      R("#2d6a4f", x, 0, 6, 64);
      R("#40916c", x + 1, 0, 2, 64);
      for (let y = 14; y < 64; y += 16) R("#1b4332", x, y, 6, 1);
    }
    for (const vx of [18, 54, 168, 224, 266]) {
      R("#52b788", vx, 0, 2, 22);
      R("#74c69d", vx - 2, 8, 6, 3);
      R("#74c69d", vx - 2, 16, 6, 3);
    }
    R("#8ecae6", 206, 8, 70, 34);
    R(INK, 205, 7, 72, 1); R(INK, 205, 42, 72, 1); R(INK, 205, 7, 1, 36); R(INK, 276, 7, 1, 36);
    R("#ffd166", 256, 13, 10, 10);
    R("#52b788", 206, 30, 70, 12);
    for (let y = 64, row = 0; y < H; y += 8, row++) {
      R(row % 2 ? "#c99b68" : "#b88754", 0, y, W, 8);
      R("#8d5b2d", 0, y + 7, W, 1);
    }
    R("#52b788", 220, 64, 68, H - 64);
    for (let y = 72; y < H - 8; y += 14) {
      for (let x = 228; x < W - 8; x += 18) {
        R("#2d6a4f", x, y, 4, 2);
        R("#ffd166", x + 6, y + 4, 2, 2);
      }
    }
    R("#e9c46a", 52, 27, 106, 2);
  } else {
    R("#efe6d8", 0, 0, W, 64);
    for (let x = 0; x < 44; x += 6) {
      R("#c69765", x, 0, 4, 64);
      R("#a37546", x + 4, 0, 2, 64);
    }
    R("#faf6f0", 44, 38, 140, 26);
    for (let y = 38; y < 64; y += 5) R("#dcd2c3", 44, y, 140, 1);
    for (let x = 44; x < 184; x += 10) R("#dcd2c3", x, 38, 1, 26);
    R(INK, 198, 12, 74, 32);
    R("#262220", 200, 14, 70, 28);
    R("#f59e0b", 206, 19, 26, 2);
    R("#efe6d8", 206, 25, 52, 1);
    R("#efe6d8", 206, 30, 44, 1);
    R("#efe6d8", 206, 35, 38, 1);
    for (const lx of [68, 112, 156]) {
      R(INK, lx, 0, 1, 10);
      R("#d9822b", lx - 4, 10, 9, 4);
      R("#fff6d1", lx - 2, 14, 5, 1);
    }
    for (let y = 64, row = 0; y < H; y += 12, row++) {
      for (let x = 0, col = 0; x < W; x += 12, col++) {
        R((row + col) % 2 ? "#d6c8b6" : "#c7b6a1", x, y, 12, 12);
      }
    }
    R("#3a322d", 52, 27, 106, 2);
  }
}

function paintCounter(ctx: CanvasRenderingContext2D, theme: Exclude<ThemeKey, "pixellab">) {
  const R = (c: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
  };
  if (theme === "kennko") {
    R(INK, 38, 73, 134, 22);
    R("#ffffff", 39, 74, 132, 4);
    R("#0055ff", 39, 78, 132, 16);
    R("#ffb830", 142, 70, 24, 4);
    R(INK, 54, 61, 18, 13);
    R("#cbd5e1", 55, 62, 16, 11);
    R("#0055ff", 56, 63, 14, 3);
  } else if (theme === "zoo") {
    R(INK, 38, 73, 134, 22);
    R("#e9c46a", 39, 74, 132, 4);
    R("#8d5b2d", 39, 78, 132, 16);
    for (let x = 46; x < 168; x += 10) R("#6f4518", x, 78, 2, 16);
    R("#f59e0b", 142, 70, 24, 4);
    R(INK, 56, 61, 14, 13);
    R("#74c69d", 57, 62, 12, 11);
  } else {
    R(INK, 38, 73, 134, 22);
    R("#f5efe6", 39, 74, 132, 4);
    R("#b45309", 39, 78, 132, 16);
    for (let x = 48; x < 168; x += 14) R("#92400e", x, 79, 1, 14);
    R("#f59e0b", 142, 70, 24, 4);
    R(INK, 52, 60, 20, 14);
    R("#e2e8f0", 53, 61, 18, 12);
    R("#b45309", 54, 62, 16, 3);
  }
}

export function PocketShopDualDeviceDemo() {
  const [themeKey, setThemeKey] = useState<ThemeKey>("pixellab");
  const [selectedDrink, setSelectedDrink] = useState<MenuDrink>(TILL_DRINKS[0]);
  const [nextId, setNextId] = useState(14);
  const [orders, setOrders] = useState<DemoOrder[]>([
    { id: 11, drink: "Spanish Latte", status: "serving", variant: 0 },
    { id: 12, drink: "Strawberry Matcha", status: "preparing", variant: 1 },
    { id: 13, drink: "Oat Caramel", status: "queued", variant: 2 },
  ]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pixelLabImgs = useRef<{
    bg: HTMLImageElement | null;
    barista: HTMLImageElement | null;
    cat: HTMLImageElement | null;
    panda: HTMLImageElement | null;
  }>({ bg: null, barista: null, cat: null, panda: null });

  const meta = THEME_META[themeKey];

  useEffect(() => {
    const load = (src: string, onReady: (img: HTMLImageElement) => void) => {
      const img = new Image();
      img.onload = () => onReady(img);
      img.src = src;
    };
    load("/pocketshop-packs/pixellab-cafe/room-bg.png", (img) => {
      pixelLabImgs.current.bg = img;
    });
    load("/pocketshop-packs/pixellab-cafe/barista.png", (img) => {
      pixelLabImgs.current.barista = img;
    });
    load("/pocketshop-packs/pixellab-cafe/guest-cat.png", (img) => {
      pixelLabImgs.current.cat = img;
    });
    load("/pocketshop-packs/pixellab-cafe/guest-panda.png", (img) => {
      pixelLabImgs.current.panda = img;
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    const draw = (now: number) => {
      const t = now / 1000;
      ctx.imageSmoothingEnabled = false;

      if (themeKey === "pixellab" && pixelLabImgs.current.bg) {
        const { bg, barista, cat, panda } = pixelLabImgs.current;
        ctx.drawImage(bg, 0, 0, 288, 152);

        if (barista) {
          const bob = Math.floor(t * 4) % 2;
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, 288, 64);
          ctx.clip();
          ctx.drawImage(barista, 136, 43 - bob, 28, 28);
          ctx.drawImage(barista, 200, 44 - (Math.floor(t * 4 + 1) % 2), 26, 26);
          ctx.restore();
        }

        const floorSpots = [
          { x: 112, y: 104 },
          { x: 158, y: 110 },
          { x: 204, y: 105 },
          { x: 238, y: 112 },
          { x: 74, y: 114 },
        ];
        const guestSprites = [cat, panda, barista].filter(
          (img): img is HTMLImageElement => Boolean(img),
        );

        orders.forEach((o, i) => {
          const spot = floorSpots[i % floorSpots.length];
          const bob = o.status === "serving" ? Math.floor(t * 4 + i) % 2 : 0;
          const spr = guestSprites[o.variant % guestSprites.length];
          const cx = spot.x;
          const cy = spot.y - bob;

          ctx.fillStyle = "rgba(15,23,42,0.25)";
          ctx.fillRect(cx + 6, spot.y + 25, 16, 3);
          if (spr) ctx.drawImage(spr, cx, cy, 28, 28);
          if (o.status === "serving") drawCup(ctx, cx + 24, cy + 14, meta.primary);

          const badgeColor = o.status === "serving" ? "#fde68a" : "#ffffff";
          ctx.fillStyle = INK;
          ctx.fillRect(cx + 4, cy - 7, 20, 7);
          ctx.fillStyle = badgeColor;
          ctx.fillRect(cx + 5, cy - 6, 18, 5);
          ctx.fillStyle = o.status === "serving" ? "#0f172a" : meta.primary;
          ctx.fillRect(
            cx + 7,
            cy - 4,
            o.status === "serving" ? 14 : o.status === "preparing" ? 9 : 4,
            2,
          );
        });

        raf = requestAnimationFrame(draw);
        return;
      }

      const fallbackTheme: Exclude<ThemeKey, "pixellab"> =
        themeKey === "pixellab" ? "kennko" : themeKey;
      paintEnvironment(ctx, fallbackTheme, 288, 152);

      orders.slice(0, 5).forEach((o, i) => {
        const tx = 58 + i * 18;
        const sway = Math.round(Math.sin(t * 2.5 + i) * 0.6);
        ctx.fillStyle = INK;
        ctx.fillRect(tx + sway, 29, 13, 11);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(tx + 1 + sway, 29, 11, 10);
        ctx.fillStyle = meta.accent;
        ctx.fillRect(tx + 5 + sway, 28, 3, 2);
        ctx.fillStyle = meta.primary;
        ctx.fillRect(tx + 3 + sway, 32, 7, 2);
        ctx.fillRect(tx + 3 + sway, 36, 5, 1);
      });

      const spriteMap =
        fallbackTheme === "kennko"
          ? CAT_MAP
          : fallbackTheme === "zoo"
            ? ZOO_MAP
            : HUMAN_MAP;
      const palettes =
        fallbackTheme === "kennko"
          ? CAT_PALETTES
          : fallbackTheme === "zoo"
            ? ZOO_PALETTES
            : HUMAN_PALETTES;

      [82, 118].forEach((bx, i) => {
        const bob = Math.floor(t * 5 + i) % 2;
        drawMap(ctx, spriteMap, palettes[i % palettes.length], bx, 60 - bob, meta.primary);
        drawCup(ctx, bx + 11, 66 + (Math.floor(t * 3 + i) % 2), meta.primary);
      });

      paintCounter(ctx, fallbackTheme);

      const seats = [
        { x: 42, y: 120 },
        { x: 96, y: 124 },
        { x: 152, y: 120 },
        { x: 212, y: 118 },
        { x: 254, y: 124 },
      ];

      orders.forEach((o, i) => {
        const seat = seats[i % seats.length];
        const bob = o.status === "serving" ? Math.floor(t * 4 + i) % 2 : 0;
        const cx = seat.x;
        const cy = seat.y - bob;

        ctx.fillStyle = "rgba(15,23,42,0.18)";
        ctx.fillRect(cx + 1, seat.y + 15, 12, 2);
        drawMap(ctx, spriteMap, palettes[o.variant % palettes.length], cx, cy);
        if (o.status === "serving") drawCup(ctx, cx + 13, cy + 8, meta.primary);

        const badgeColor = o.status === "serving" ? "#fde68a" : "#ffffff";
        ctx.fillStyle = INK;
        ctx.fillRect(cx - 2, cy - 8, 18, 7);
        ctx.fillStyle = badgeColor;
        ctx.fillRect(cx - 1, cy - 7, 16, 5);
        ctx.fillStyle = o.status === "serving" ? "#0f172a" : meta.primary;
        ctx.fillRect(cx + 1, cy - 5, o.status === "serving" ? 12 : o.status === "preparing" ? 8 : 4, 2);
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [themeKey, orders, meta.accent, meta.primary]);

  const sendOrderFromTill = () => {
    const id = nextId;
    setNextId((n) => n + 1);
    setOrders((prev) => [
      ...prev.slice(-4),
      { id, drink: selectedDrink.name, status: "queued", variant: id % 5 },
    ]);
  };

  const advanceQueue = () => {
    setOrders((prev) => {
      if (prev.length === 0) return prev;
      const idx = prev.findIndex((o) => o.status !== "serving");
      if (idx === -1) return prev.slice(1);
      return prev.map((o, i) =>
        i === idx
          ? { ...o, status: o.status === "queued" ? "preparing" : "serving" }
          : o,
      );
    });
  };

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-white/12 bg-[#11131A]/90 p-4 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] backdrop-blur-md sm:p-5"
      style={{
        backgroundImage: `radial-gradient(600px circle at 72% 20%, ${meta.glow}, transparent 60%)`,
      }}
    >
      {/* Top Bar: Theme Selector + Live Status */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span className="font-mono text-[11px] font-medium tracking-wide text-zinc-200">
            LIVE HARDWARE SIMULATION
          </span>
          <span className="hidden text-zinc-600 sm:inline">·</span>
          <span className="hidden text-xs text-zinc-400 sm:inline">
            Tap an item to watch the storefront display react
          </span>
        </div>

        {/* Sleek Dark Segmented Environment Switcher */}
        <div className="inline-flex flex-wrap rounded-lg border border-white/10 bg-black/50 p-0.5">
          {(Object.keys(THEME_META) as ThemeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setThemeKey(key)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition ${
                themeKey === key
                  ? "bg-white text-zinc-950 shadow-xs"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {THEME_META[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Dual Hardware Grid: Display FIRST on narrow screens, side-by-side on lg+ */}
      <div className="grid items-stretch gap-4 lg:grid-cols-12">
        {/* Counter Tablet (POS) */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/45 p-4 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-100">
                Counter Tablet (POS)
              </span>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                Private Local Storage
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TILL_DRINKS.map((drink) => {
                const active = selectedDrink.code === drink.code;
                return (
                  <button
                    key={drink.code}
                    type="button"
                    onClick={() => setSelectedDrink(drink)}
                    className={`flex flex-col items-start rounded-lg border p-2.5 text-left transition ${
                      active
                        ? "border-white/50 bg-white/12 text-white"
                        : "border-white/8 bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="text-xs font-medium">{drink.name}</span>
                    <span className="mt-1 font-mono text-[11px] text-zinc-400">
                      ₱{drink.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 border-t border-white/10 pt-3.5">
            <div className="mb-2.5 flex items-center justify-between text-xs">
              <span className="text-zinc-400">Next Ticket</span>
              <span className="font-mono font-medium text-zinc-100">
                #{nextId} · {selectedDrink.name}
              </span>
            </div>
            <button
              type="button"
              onClick={sendOrderFromTill}
              className="w-full rounded-lg px-4 py-2.5 text-xs font-semibold text-white transition hover:brightness-110"
              style={{ backgroundColor: meta.primary }}
            >
              Pay ₱{selectedDrink.price} &amp; Send to Display →
            </button>
          </div>
        </div>

        {/* Storefront Display (Anodized Keynote Frame) */}
        <div className="order-first flex flex-col justify-between rounded-xl border border-white/12 bg-[#08090C] p-3.5 lg:order-none lg:col-span-7">
          <div>
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-white">
                  Storefront Display
                </span>
                <span className="text-zinc-600">·</span>
                <span className="font-mono text-[11px] text-zinc-400">
                  {meta.subtitle}
                </span>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                {orders.length} active
              </span>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_0_40px_-12px_rgba(255,255,255,0.12)]">
              <canvas
                ref={canvasRef}
                width={288}
                height={152}
                className="pixelated block h-auto w-full"
              />
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
              {orders.map((o) => (
                <span
                  key={o.id}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium ${
                    o.status === "serving"
                      ? "bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/30"
                      : "bg-white/8 text-zinc-300"
                  }`}
                >
                  #{o.id} {o.drink.split(" ")[0]} ·{" "}
                  {o.status === "serving"
                    ? "Ready"
                    : o.status === "preparing"
                      ? "Preparing"
                      : "Queued"}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
            <span className="text-[11px] text-zinc-500">
              Custom shop interiors &amp; characters supported via PNG packs
            </span>
            <button
              type="button"
              onClick={advanceQueue}
              className="rounded-md border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white transition hover:bg-white/20"
            >
              Advance Status →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PocketShopSpecInquiryForm({ email }: { email: string }) {
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [mode, setMode] = useState("Mode A — On-Premise LAN (100% Local)");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const buildBrief = () =>
    [
      `PocketShop Demo Inquiry`,
      `Business Name: ${shopName || "(not specified)"}`,
      `City / Location: ${city || "(not specified)"}`,
      `Preferred Deployment: ${mode}`,
      `Contact: ${contact || "(not specified)"}`,
      notes ? `Notes: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `PocketShop Demo Request — ${shopName || "New Business"}`,
    );
    const body = encodeURIComponent(buildBrief());
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBrief());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/12 bg-[#11131A] p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-300">
          Business Name
          <input
            type="text"
            required
            value={shopName}
            onChange={(e) => setShopName(e.target.value)}
            placeholder="e.g. Kanto Coffee / Studio Bakery"
            className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
          />
        </label>
        <label className="block text-xs font-medium text-zinc-300">
          City / Location
          <input
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Cagayan de Oro / Butuan"
            className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-zinc-300">
          Data Architecture
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-white/40 focus:outline-none"
          >
            <option>Mode A — On-Premise LAN (100% Local)</option>
            <option>Mode B — Dedicated Private Cloud (+ Online Ordering)</option>
            <option>Advise me on the walkthrough</option>
          </select>
        </label>
        <label className="block text-xs font-medium text-zinc-300">
          WhatsApp, Messenger, or Email
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="e.g. 0917 123 4567 / owner@shop.ph"
            className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
          />
        </label>
      </div>

      <label className="block text-xs font-medium text-zinc-300">
        Notes (Optional)
        <textarea
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your counter setup, business type, or custom storefront display ideas..."
          className="mt-1.5 w-full rounded-lg border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/40 focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          Schedule Walkthrough →
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
        >
          {copied ? "Copied Brief ✓" : "Copy Brief for Messenger"}
        </button>
      </div>
    </form>
  );
}
