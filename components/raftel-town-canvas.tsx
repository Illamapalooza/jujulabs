"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  emeraldTrainerAnim,
  getPhilippineClock,
  RAFTEL_GRID,
  RAFTEL_PALETTE,
  resolveTimeOfDay,
  TOWN_BUILDINGS,
  TOWN_COMPANIONS,
  TOWN_LANDMARKS,
  type Direction,
  type TimeOfDay,
  type TimeOfDayMode,
} from "@/lib/raftel-tokens";

type ActivePrompt = {
  id: string;
  speaker: string;
  text: string;
  href?: string;
  ctaLabel?: string;
  sprite?: string;
};

type Collider = {
  x: number;
  y: number;
  w: number;
  h: number;
};

const W = RAFTEL_GRID.w;
const H = RAFTEL_GRID.h;

const TILES_TO_LOAD = [
  "emerald_bldg_home",
  "emerald_bldg_mart",
  "emerald_bldg_lab",
  "emerald_bldg_cottage",
  "emerald_bldg_devon_office",
  "emerald_brendan_walk",
  "emerald_brendan_run",
  "emerald_grass_0",
  "emerald_grass_tuft",
  "emerald_tall_grass",
  "emerald_tall_grass_blades",
  "emerald_flower_0",
  "emerald_flower_1",
  "emerald_flower_2",
  "emerald_path_c",
  "emerald_pave_c",
  "emerald_water",
  "emerald_water_calm",
  "emerald_tree",
  "emerald_sign_wood",
  "emerald_mailbox",
  "prop_board",
  "prop_bench",
] as const;

const SPRITES_TO_LOAD = [
  "mew",
  "rotom-dex",
  "charizard",
  "sylveon",
  "sceptile",
  "mudkip",
  "gengar",
  "dragonite",
] as const;

const TOWN_TREES: Array<{ x: number; y: number }> = [
  { x: -6, y: -12 },
  { x: 16, y: -12 },
  { x: 38, y: -12 },
  { x: 60, y: -12 },
  { x: 82, y: -12 },
  { x: 104, y: -12 },
  { x: 126, y: -12 },
  { x: 148, y: -12 },
  { x: 170, y: -12 },
  { x: 192, y: -12 },
  { x: 214, y: -12 },
  { x: 230, y: -12 },
  { x: -10, y: 14 },
  { x: -10, y: 42 },
  { x: -10, y: 70 },
  { x: -10, y: 98 },
  { x: -10, y: 126 },
  { x: 226, y: 14 },
  { x: 226, y: 46 },
  { x: 226, y: 122 },
  { x: 184, y: 60 },
  { x: 132, y: 64 },
  { x: 8, y: 150 },
  { x: 34, y: 154 },
  { x: 194, y: 148 },
  { x: 218, y: 150 },
];

const FLOWERS: Array<{ x: number; y: number; phase: number }> = [
  { x: 16, y: 66, phase: 0 },
  { x: 52, y: 66, phase: 1 },
  { x: 118, y: 66, phase: 2 },
  { x: 164, y: 66, phase: 0 },
  { x: 18, y: 134, phase: 1 },
  { x: 62, y: 136, phase: 2 },
  { x: 136, y: 142, phase: 0 },
  { x: 176, y: 142, phase: 1 },
];

const LAMPS: Array<{ x: number; y: number }> = [
  { x: 62, y: 64 },
  { x: 140, y: 64 },
  { x: 64, y: 126 },
];

const AMBIENT_PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  x: (i * 37 + 19) % W,
  y: (i * 29 + 14) % H,
  speedX: 0.08 + (i % 4) * 0.04,
  phase: i * 1.1,
}));

const CLOUDS = [
  { x: 18, y: 22, rx: 28, ry: 9, speed: 0.09 },
  { x: 145, y: 84, rx: 34, ry: 11, speed: 0.06 },
  { x: 78, y: 146, rx: 24, ry: 8, speed: 0.11 },
];

const BUILDING_COLLIDERS: Collider[] = [
  ...TOWN_BUILDINGS.map((b) => ({
    x: b.x + 2,
    y: b.y + 8,
    w: b.w - 4,
    h: b.h - 10,
  })),
  { x: 194, y: 76, w: 40, h: 26 },
  { x: 196, y: 30, w: 24, h: 18 },
];

const GRASS_ZONE = { x: 144, y: 102, w: 44, h: 28 };
const POND_ZONE = { x: 194, y: 76, w: 40, h: 26 };

const TOD_CYCLE: TimeOfDayMode[] = ["auto", "day", "golden", "dusk", "night"];

const TOD_META: Record<TimeOfDay, { label: string; icon: string }> = {
  day: { label: "Day", icon: "☀️" },
  golden: { label: "Golden", icon: "🌅" },
  dusk: { label: "Dusk", icon: "🌆" },
  night: { label: "Night", icon: "🌙" },
};

const DEFAULT_PROMPT: ActivePrompt = {
  id: "welcome",
  speaker: "JULIUS · RAFTEL TOWN",
  text: "Welcome to Raftel Town! Walk around with WASD / Arrows (Shift to run) or click any building to explore my work, AI Lab, and studio.",
  sprite: "mew",
};

function collides(x: number, y: number): boolean {
  if (x < 10 || x > W - 10 || y < 24 || y > H - 12) return true;
  for (const c of BUILDING_COLLIDERS) {
    if (x >= c.x - 4 && x <= c.x + c.w + 4 && y >= c.y && y <= c.y + c.h + 2) {
      return true;
    }
  }
  return false;
}

type RaftelTownCanvasProps = {
  /** Running inside the home-page console: keys work regardless of page scroll. */
  consoleMode?: boolean;
  /** Called instead of following a building's link (e.g. close the console and scroll to a section). */
  onNavigate?: (href: string) => void;
};

export function RaftelTownCanvas({ consoleMode = false, onNavigate }: RaftelTownCanvasProps = {}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [bannerVisible, setBannerVisible] = useState(true);
  const [todMode, setTodMode] = useState<TimeOfDayMode>("auto");
  const [resolvedTod, setResolvedTod] = useState<TimeOfDay>("day");
  const [phClock, setPhClock] = useState<string>("");
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [activePrompt, setActivePrompt] = useState<ActivePrompt>(DEFAULT_PROMPT);
  const [typedText, setTypedText] = useState<string>(DEFAULT_PROMPT.text);
  const [nearbyLabel, setNearbyLabel] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const simRef = useRef({
    frame: 0,
    player: {
      x: 101,
      y: 168,
      dir: "north" as Direction,
      moving: false,
      running: false,
      target: { x: 101, y: 132 } as { x: number; y: number; onArrive?: () => void } | null,
    },
    mew: { x: 88, y: 170 },
    keys: new Set<string>(),
    lastGrassTrigger: 0,
    hoveredId: null as string | null,
    tod: "day" as TimeOfDay,
  });

  // Auto-dismiss the GBA area-entry onboarding banner after ~1.6 seconds (no click needed)
  useEffect(() => {
    const id = window.setTimeout(() => setBannerVisible(false), 1650);
    return () => window.clearTimeout(id);
  }, []);

  // GBA Typewriter effect whenever activePrompt changes
  useEffect(() => {
    const full = activePrompt.text;
    let i = 0;
    setTypedText("");
    const timer = window.setInterval(() => {
      i += 3;
      if (i >= full.length) {
        setTypedText(full);
        window.clearInterval(timer);
      } else {
        setTypedText(full.slice(0, i));
      }
    }, 18);
    return () => window.clearInterval(timer);
  }, [activePrompt]);

  // Sync Philippine clock & lighting mode
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setPhClock(getPhilippineClock(now));
      const tod = resolveTimeOfDay(todMode, now);
      setResolvedTod(tod);
      simRef.current.tod = tod;
    };
    updateClock();
    const id = window.setInterval(updateClock, 30_000);
    return () => window.clearInterval(id);
  }, [todMode]);

  useEffect(() => {
    simRef.current.hoveredId = hoveredId;
  }, [hoveredId]);

  const startBgm = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio("/raftel/bgm.mp3");
      audio.loop = true;
      audio.volume = 0.28;
      audioRef.current = audio;
    }
    audioRef.current
      .play()
      .then(() => setBgmPlaying(true))
      .catch(() => setBgmPlaying(false));
  }, []);

  const toggleBgm = useCallback(() => {
    if (!audioRef.current) {
      startBgm();
      return;
    }
    const audio = audioRef.current;
    if (bgmPlaying) {
      audio.pause();
      setBgmPlaying(false);
    } else {
      audio
        .play()
        .then(() => setBgmPlaying(true))
        .catch(() => setBgmPlaying(false));
    }
  }, [bgmPlaying, startBgm]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const cycleTod = useCallback(() => {
    setTodMode((prev) => {
      const idx = TOD_CYCLE.indexOf(prev);
      return TOD_CYCLE[(idx + 1) % TOD_CYCLE.length];
    });
  }, []);

  const findNearestInteractable = useCallback((px: number, py: number): ActivePrompt | null => {
    for (const b of TOWN_BUILDINGS) {
      const dist = Math.hypot(px - b.doorX, py - b.doorY);
      if (dist <= 20) {
        return {
          id: b.id,
          speaker: b.title.toUpperCase(),
          text: b.dialogue,
          href: b.href,
          ctaLabel: `Enter ${b.label}`,
          sprite: b.sprite,
        };
      }
    }
    for (const c of TOWN_COMPANIONS) {
      const dist = Math.hypot(px - c.x, py - c.y);
      if (dist <= 18) {
        return {
          id: c.id,
          speaker: c.name,
          text: c.dialogue,
          href: c.href,
          ctaLabel: c.href ? "Inspect →" : undefined,
          sprite: c.sprite,
        };
      }
    }
    for (const l of TOWN_LANDMARKS) {
      const cx = l.x + l.w / 2;
      const cy = l.y + l.h / 2;
      const dist = Math.hypot(px - cx, py - cy);
      if (dist <= Math.max(l.w, l.h) * 0.65 + 10) {
        return {
          id: l.id,
          speaker: l.title.toUpperCase(),
          text: l.dialogue,
          href: l.href,
          ctaLabel: l.href ? "Open →" : undefined,
          sprite: l.sprite,
        };
      }
    }
    return null;
  }, []);

  const teleportToBuilding = useCallback((buildingId: string) => {
    setBannerVisible(false);
    const b = TOWN_BUILDINGS.find((item) => item.id === buildingId);
    if (!b) return;
    const p = simRef.current.player;
    p.target = {
      x: b.doorX,
      y: b.doorY + 4,
      onArrive: () => {
        p.dir = "north";
        setActivePrompt({
          id: b.id,
          speaker: b.title.toUpperCase(),
          text: b.dialogue,
          href: b.href,
          ctaLabel: `Enter ${b.label}`,
          sprite: b.sprite,
        });
      },
    };
  }, []);

  // Keyboard controls (also dismisses title overlay immediately on WASD/Arrows/Enter/Space)
  useEffect(() => {
    const isTypingTarget = (el: EventTarget | null) => {
      if (!(el instanceof HTMLElement)) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target)) return;
      const k = e.key.toLowerCase();
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) {
        if ((consoleMode || window.scrollY < 420) && k.startsWith("arrow")) {
          e.preventDefault();
        }
        setBannerVisible(false);
        simRef.current.keys.add(k);
        simRef.current.player.target = null;
      }
      if (e.key === "Shift") {
        simRef.current.keys.add("shift");
      }
      if ((e.key === " " || e.key === "Enter") && (consoleMode || window.scrollY < 420)) {
        const near = findNearestInteractable(simRef.current.player.x, simRef.current.player.y);
        if (near) {
          e.preventDefault();
          setActivePrompt(near);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      simRef.current.keys.delete(k);
      if (e.key === "Shift") simRef.current.keys.delete("shift");
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [findNearestInteractable, consoleMode]);

  const getLogicalCoords = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const lx = ((clientX - rect.left) / rect.width) * W;
    const ly = ((clientY - rect.top) / rect.height) * H;
    return { x: lx, y: ly };
  }, []);

  const hitTestEntity = useCallback((lx: number, ly: number) => {
    for (const b of TOWN_BUILDINGS) {
      if (lx >= b.x && lx <= b.x + b.w && ly >= b.y && ly <= b.y + b.h) {
        return { kind: "building" as const, item: b };
      }
    }
    for (const c of TOWN_COMPANIONS) {
      if (Math.hypot(lx - c.x, ly - (c.y - 6)) <= 12) {
        return { kind: "companion" as const, item: c };
      }
    }
    for (const l of TOWN_LANDMARKS) {
      if (lx >= l.x && lx <= l.x + l.w && ly >= l.y && ly <= l.y + l.h) {
        return { kind: "landmark" as const, item: l };
      }
    }
    return null;
  }, []);

  const handleCanvasMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const pt = getLogicalCoords(e.clientX, e.clientY);
      if (!pt) return;
      const hit = hitTestEntity(pt.x, pt.y);
      setHoveredId(hit ? hit.item.id : null);
    },
    [getLogicalCoords, hitTestEntity]
  );

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      setBannerVisible(false);
      const pt = getLogicalCoords(e.clientX, e.clientY);
      if (!pt) return;
      const hit = hitTestEntity(pt.x, pt.y);
      const p = simRef.current.player;

      if (hit?.kind === "building") {
        const b = hit.item;
        p.target = {
          x: b.doorX,
          y: b.doorY + 4,
          onArrive: () => {
            p.dir = "north";
            setActivePrompt({
              id: b.id,
              speaker: b.title.toUpperCase(),
              text: b.dialogue,
              href: b.href,
              ctaLabel: `Enter ${b.label}`,
              sprite: b.sprite,
            });
          },
        };
        setActivePrompt({
          id: b.id,
          speaker: b.title.toUpperCase(),
          text: b.dialogue,
          href: b.href,
          ctaLabel: `Enter ${b.label}`,
          sprite: b.sprite,
        });
        return;
      }

      if (hit?.kind === "companion") {
        const c = hit.item;
        p.target = {
          x: Math.max(12, Math.min(W - 12, c.x - 10)),
          y: Math.max(28, Math.min(H - 14, c.y + 4)),
          onArrive: () => {
            p.dir = "east";
          },
        };
        setActivePrompt({
          id: c.id,
          speaker: c.name,
          text: c.dialogue,
          href: c.href,
          ctaLabel: c.href ? "Inspect →" : undefined,
          sprite: c.sprite,
        });
        return;
      }

      if (hit?.kind === "landmark") {
        const l = hit.item;
        setActivePrompt({
          id: l.id,
          speaker: l.title.toUpperCase(),
          text: l.dialogue,
          href: l.href,
          ctaLabel: l.href ? "Open →" : undefined,
          sprite: l.sprite,
        });
        const destX = Math.max(14, Math.min(W - 14, l.x + l.w / 2));
        const destY = Math.max(28, Math.min(H - 14, l.y + l.h + 4));
        if (!collides(destX, destY)) {
          p.target = { x: destX, y: destY };
        }
        return;
      }

      const destX = Math.max(12, Math.min(W - 12, pt.x));
      const destY = Math.max(26, Math.min(H - 12, pt.y));
      p.target = { x: destX, y: destY };
    },
    [getLogicalCoords, hitTestEntity]
  );

  // Main GBA Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tiles: Record<string, HTMLImageElement> = {};
    for (const key of TILES_TO_LOAD) {
      const img = new Image();
      img.src = `/raftel/tiles/${key}.png`;
      tiles[key] = img;
    }
    const sprites: Record<string, HTMLImageElement> = {};
    for (const key of SPRITES_TO_LOAD) {
      const img = new Image();
      img.src = `/raftel/sprites/${key}.png`;
      sprites[key] = img;
    }

    const ready = (img: HTMLImageElement | undefined): img is HTMLImageElement =>
      Boolean(img && img.complete && img.naturalWidth > 0);

    let rafId = 0;
    let lastTime = 0;
    let lastNearCheck = 0;

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (now - lastTime < 28) return;
      lastTime = now;

      const sim = simRef.current;
      sim.frame++;
      const p = sim.player;

      // 1. Update player movement
      let vx = 0;
      let vy = 0;
      if (sim.keys.has("arrowup") || sim.keys.has("w")) vy -= 1;
      if (sim.keys.has("arrowdown") || sim.keys.has("s")) vy += 1;
      if (sim.keys.has("arrowleft") || sim.keys.has("a")) vx -= 1;
      if (sim.keys.has("arrowright") || sim.keys.has("d")) vx += 1;

      const running = sim.keys.has("shift");
      const speed = running ? 1.85 : 1.15;

      if (vx !== 0 || vy !== 0) {
        const len = Math.hypot(vx, vy);
        const nx = p.x + (vx / len) * speed;
        const ny = p.y + (vy / len) * speed;
        if (!collides(nx, p.y)) p.x = nx;
        if (!collides(p.x, ny)) p.y = ny;
        p.moving = true;
        p.running = running;
        if (Math.abs(vx) >= Math.abs(vy)) {
          p.dir = vx < 0 ? "west" : "east";
        } else {
          p.dir = vy < 0 ? "north" : "south";
        }
      } else if (p.target) {
        const dx = p.target.x - p.x;
        const dy = p.target.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 2.2) {
          const cb = p.target.onArrive;
          p.target = null;
          p.moving = false;
          p.running = false;
          if (cb) cb();
        } else {
          const stepSpeed = dist > 48 ? 1.7 : 1.2;
          const nx = p.x + (dx / dist) * stepSpeed;
          const ny = p.y + (dy / dist) * stepSpeed;
          let moved = false;
          if (!collides(nx, p.y)) {
            p.x = nx;
            moved = true;
          }
          if (!collides(p.x, ny)) {
            p.y = ny;
            moved = true;
          }
          if (!moved) {
            p.target = null;
            p.moving = false;
            p.running = false;
          } else {
            p.moving = true;
            p.running = dist > 48;
            if (Math.abs(dx) >= Math.abs(dy)) {
              p.dir = dx < 0 ? "west" : "east";
            } else {
              p.dir = dy < 0 ? "north" : "south";
            }
          }
        }
      } else {
        p.moving = false;
        p.running = false;
      }

      // 2. Smooth Mew companion follow
      const offsetX = p.dir === "east" ? -14 : p.dir === "west" ? 14 : -12;
      const offsetY = p.dir === "south" ? -10 : p.dir === "north" ? 12 : -4;
      sim.mew.x += (p.x + offsetX - sim.mew.x) * 0.09;
      sim.mew.y += (p.y + offsetY - sim.mew.y) * 0.09;

      const inTallGrass =
        p.x >= GRASS_ZONE.x &&
        p.x <= GRASS_ZONE.x + GRASS_ZONE.w &&
        p.y >= GRASS_ZONE.y + 4 &&
        p.y <= GRASS_ZONE.y + GRASS_ZONE.h;

      if (inTallGrass && p.moving && now - sim.lastGrassTrigger > 8000) {
        sim.lastGrassTrigger = now;
        const grassLandmark = TOWN_LANDMARKS.find((l) => l.id === "grass");
        if (grassLandmark) {
          setActivePrompt({
            id: "grass",
            speaker: "WILD ENCOUNTER!",
            text: grassLandmark.dialogue,
            sprite: "gengar",
          });
        }
      }

      if (now - lastNearCheck > 200) {
        lastNearCheck = now;
        const near = findNearestInteractable(p.x, p.y);
        setNearbyLabel(near ? near.speaker : null);
      }

      // ─── DRAW FRAME (240x184 crisp pixel art) ──────────────────────────
      ctx.imageSmoothingEnabled = false;

      const grassTile = tiles.emerald_grass_0;
      if (ready(grassTile)) {
        for (let ty = 0; ty < H; ty += 16) {
          for (let tx = 0; tx < W; tx += 16) {
            ctx.drawImage(grassTile, tx, ty, 16, 16);
          }
        }
      } else {
        ctx.fillStyle = RAFTEL_PALETTE.grass.base;
        ctx.fillRect(0, 0, W, H);
      }

      const tuftTile = tiles.emerald_grass_tuft;
      if (ready(tuftTile)) {
        const tufts = [
          [24, 140],
          [78, 150],
          [116, 146],
          [190, 128],
          [214, 56],
        ];
        for (const [tx, ty] of tufts) {
          ctx.drawImage(tuftTile, tx, ty, 16, 16);
        }
      }

      const drawRoadRect = (rx: number, ry: number, rw: number, rh: number) => {
        ctx.fillStyle = RAFTEL_PALETTE.road.dirtEdge;
        ctx.fillRect(rx - 1, ry - 1, rw + 2, rh + 2);
        ctx.fillStyle = RAFTEL_PALETTE.road.dirtBase;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.fillStyle = RAFTEL_PALETTE.road.dirtMid;
        for (let py = ry + 2; py < ry + rh - 2; py += 5) {
          for (let px = rx + 3; px < rx + rw - 3; px += 9) {
            ctx.fillRect(px + ((py * 3) % 4), py, 2, 1);
          }
        }
      };

      drawRoadRect(20, 56, 174, 12);
      drawRoadRect(24, 122, 122, 14);
      drawRoadRect(64, 58, 12, 76);
      drawRoadRect(134, 58, 12, 76);
      drawRoadRect(94, 134, 16, 50);

      // Animated Emerald Flowers
      const flowerFrame = Math.floor(sim.frame / 18) % 3;
      const flowerImg = tiles[`emerald_flower_${flowerFrame}`];
      if (ready(flowerImg)) {
        for (const fl of FLOWERS) {
          const fImg = tiles[`emerald_flower_${(flowerFrame + fl.phase) % 3}`] || flowerImg;
          ctx.drawImage(fImg, fl.x, fl.y, 10, 10);
        }
      }

      // Emerald Pond
      ctx.fillStyle = RAFTEL_PALETTE.water.bank;
      ctx.fillRect(POND_ZONE.x - 2, POND_ZONE.y - 2, POND_ZONE.w + 4, POND_ZONE.h + 4);
      const waterImg =
        Math.floor(sim.frame / 20) % 2 === 0 ? tiles.emerald_water : tiles.emerald_water_calm;
      if (ready(waterImg)) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(POND_ZONE.x, POND_ZONE.y, POND_ZONE.w, POND_ZONE.h);
        ctx.clip();
        for (let wy = POND_ZONE.y; wy < POND_ZONE.y + POND_ZONE.h; wy += 16) {
          for (let wx = POND_ZONE.x; wx < POND_ZONE.x + POND_ZONE.w; wx += 16) {
            ctx.drawImage(waterImg, wx, wy, 16, 16);
          }
        }
        ctx.restore();
      } else {
        ctx.fillStyle = RAFTEL_PALETTE.water.base;
        ctx.fillRect(POND_ZONE.x, POND_ZONE.y, POND_ZONE.w, POND_ZONE.h);
      }
      const shimShift = Math.floor(sim.frame / 10) % 6;
      ctx.fillStyle = RAFTEL_PALETTE.water.foam;
      ctx.fillRect(POND_ZONE.x + 6 + shimShift, POND_ZONE.y + 7, 5, 1);
      ctx.fillRect(POND_ZONE.x + 22 - shimShift, POND_ZONE.y + 15, 6, 1);
      ctx.fillRect(POND_ZONE.x + 12 + shimShift, POND_ZONE.y + 20, 4, 1);

      // Tall Grass Zone
      const tallGrassImg = tiles.emerald_tall_grass;
      if (ready(tallGrassImg)) {
        for (let gy = GRASS_ZONE.y; gy < GRASS_ZONE.y + GRASS_ZONE.h; gy += 12) {
          for (let gx = GRASS_ZONE.x; gx < GRASS_ZONE.x + GRASS_ZONE.w; gx += 12) {
            ctx.drawImage(tallGrassImg, gx, gy, 12, 12);
          }
        }
      }

      // Soft drifting cloud shadows across the meadow
      ctx.fillStyle = "rgba(18, 28, 42, 0.07)";
      for (const cl of CLOUDS) {
        const cx = ((cl.x + sim.frame * cl.speed) % (W + 80)) - 40;
        ctx.beginPath();
        ctx.ellipse(cx, cl.y, cl.rx, cl.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click target marker
      if (p.target) {
        const pulse = (sim.frame % 16) / 16;
        ctx.strokeStyle = `rgba(240, 192, 72, ${1 - pulse * 0.7})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(p.target.x, p.target.y, 3 + pulse * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // ─── Y-SORTED RENDER QUEUE ─────────────────────────────────────────
      const drawables: Array<{ footY: number; draw: () => void }> = [];

      for (const tree of TOWN_TREES) {
        drawables.push({
          footY: tree.y + 22,
          draw: () => {
            if (ready(tiles.emerald_tree)) {
              ctx.drawImage(tiles.emerald_tree, tree.x, tree.y, 20, 25);
            }
          },
        });
      }

      drawables.push({
        footY: 66,
        draw: () => {
          if (ready(tiles.emerald_sign_wood)) {
            ctx.drawImage(tiles.emerald_sign_wood, 56, 54, 12, 12);
          }
        },
      });
      drawables.push({
        footY: 64,
        draw: () => {
          if (ready(tiles.emerald_mailbox)) {
            ctx.drawImage(tiles.emerald_mailbox, 107, 52, 7, 11);
          }
        },
      });
      drawables.push({
        footY: 50,
        draw: () => {
          if (ready(tiles.prop_board)) {
            ctx.drawImage(tiles.prop_board, 194, 24, 28, 24);
          }
        },
      });
      drawables.push({
        footY: 146,
        draw: () => {
          if (ready(tiles.prop_bench)) {
            ctx.drawImage(tiles.prop_bench, 56, 134, 20, 12);
          }
        },
      });

      for (const lamp of LAMPS) {
        drawables.push({
          footY: lamp.y + 6,
          draw: () => {
            ctx.fillStyle = "#2b2830";
            ctx.fillRect(lamp.x, lamp.y - 8, 2, 12);
            ctx.fillStyle = "#4a4654";
            ctx.fillRect(lamp.x - 1, lamp.y - 10, 4, 3);
            const lit = sim.tod === "dusk" || sim.tod === "night" || sim.tod === "golden";
            ctx.fillStyle = lit ? "#fff090" : "#b8d0d8";
            ctx.fillRect(lamp.x, lamp.y - 9, 2, 2);
          },
        });
      }

      for (const b of TOWN_BUILDINGS) {
        drawables.push({
          footY: b.y + b.h,
          draw: () => {
            ctx.fillStyle = "rgba(18, 22, 28, 0.22)";
            ctx.fillRect(b.x + 2, b.y + b.h - 2, b.w - 2, 4);

            const img = tiles[b.tile];
            if (ready(img)) {
              ctx.drawImage(img, b.x, b.y, b.w, b.h);
            } else {
              ctx.fillStyle = b.accent;
              ctx.fillRect(b.x, b.y, b.w, b.h);
            }

            // Gentle chimney smoke rising from Julius's HQ
            if (b.id === "home") {
              for (let s = 0; s < 3; s++) {
                const age = ((sim.frame + s * 22) % 66) / 66;
                const sx = b.x + 39 + Math.sin(age * 4) * 2.5;
                const sy = b.y + 6 - age * 14;
                ctx.fillStyle = `rgba(248, 245, 236, ${(1 - age) * 0.55})`;
                ctx.fillRect(Math.round(sx), Math.round(sy), 2 + Math.floor(age * 2), 2);
              }
            }

            const nearDoor = Math.hypot(p.x - b.doorX, p.y - b.doorY) <= 22;
            const isHot = sim.hoveredId === b.id || nearDoor;

            const tagW = b.label.length * 4 + 6;
            const tagX = Math.round(b.x + b.w / 2 - tagW / 2);
            const tagY = Math.max(2, b.y - 6);
            ctx.fillStyle = isHot ? "#f0c048" : "rgba(30, 39, 54, 0.88)";
            ctx.fillRect(tagX, tagY, tagW, 8);
            ctx.strokeStyle = isHot ? "#3a2010" : "#f8f0d8";
            ctx.lineWidth = 0.75;
            ctx.strokeRect(tagX + 0.5, tagY + 0.5, tagW - 1, 7);

            ctx.fillStyle = isHot ? "#242028" : "#f8f0d8";
            ctx.font = "bold 5px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(b.label, b.x + b.w / 2, tagY + 4.5);

            // Bouncing "!" badge when Julius walks up to a door
            if (nearDoor) {
              const bounce = Math.round(Math.sin(sim.frame / 4) * 1.5);
              ctx.fillStyle = "#f8f8f8";
              ctx.fillRect(b.doorX - 3, b.doorY - 14 + bounce, 6, 7);
              ctx.strokeStyle = "#242028";
              ctx.lineWidth = 0.75;
              ctx.strokeRect(b.doorX - 3, b.doorY - 14 + bounce, 6, 7);
              ctx.fillStyle = "#d32f2f";
              ctx.font = "bold 5px monospace";
              ctx.fillText("!", b.doorX, b.doorY - 10 + bounce);
            }
          },
        });
      }

      for (const c of TOWN_COMPANIONS) {
        drawables.push({
          footY: c.y,
          draw: () => {
            const bob = c.floating
              ? Math.round(Math.sin(sim.frame / 8) * 2) - 3
              : Math.floor(sim.frame / 18) % 2 === 0
                ? 0
                : -1;
            ctx.fillStyle = "rgba(18, 22, 28, 0.28)";
            ctx.beginPath();
            ctx.ellipse(c.x, c.y, 6, 2.2, 0, 0, Math.PI * 2);
            ctx.fill();

            const spImg = sprites[c.sprite];
            if (ready(spImg)) {
              ctx.drawImage(spImg, Math.round(c.x - 12), Math.round(c.y - 17 + bob), 24, 20);
            }
          },
        });
      }

      // Following Mew
      drawables.push({
        footY: sim.mew.y,
        draw: () => {
          const floatBob = Math.round(Math.sin(sim.frame / 7) * 2) - 4;
          ctx.fillStyle = "rgba(18, 22, 28, 0.24)";
          ctx.beginPath();
          ctx.ellipse(sim.mew.x, sim.mew.y, 4.5, 1.8, 0, 0, Math.PI * 2);
          ctx.fill();
          const mewImg = sprites.mew;
          if (ready(mewImg)) {
            ctx.drawImage(
              mewImg,
              Math.round(sim.mew.x - 11),
              Math.round(sim.mew.y - 16 + floatBob),
              22,
              18
            );
          }
        },
      });

      // Playable Julius Trainer
      drawables.push({
        footY: p.y,
        draw: () => {
          const px = Math.round(p.x);
          const py = Math.round(p.y);
          const anim = emeraldTrainerAnim(sim.frame, p.dir, p.moving, p.running);

          ctx.fillStyle = "rgba(18, 22, 28, 0.30)";
          ctx.beginPath();
          ctx.ellipse(px, py, 5, 2, 0, 0, Math.PI * 2);
          ctx.fill();

          const sheet = tiles[anim.sheet] || tiles.emerald_brendan_walk;
          if (ready(sheet)) {
            if (anim.hFlip) {
              ctx.save();
              ctx.translate(px, 0);
              ctx.scale(-1, 1);
              ctx.drawImage(sheet, anim.sx, anim.sy, anim.sw, anim.sh, -8, py - 26, 16, 28);
              ctx.restore();
            } else {
              ctx.drawImage(sheet, anim.sx, anim.sy, anim.sw, anim.sh, px - 8, py - 26, 16, 28);
            }
          }

          if (inTallGrass) {
            ctx.fillStyle = "#307828";
            ctx.fillRect(px - 3, py - 2, 1, 3);
            ctx.fillRect(px - 1, py - 3, 1, 4);
            ctx.fillStyle = "#88d860";
            ctx.fillRect(px + 1, py - 2, 1, 3);
          }
        },
      });

      drawables.sort((a, b) => a.footY - b.footY);
      for (const item of drawables) {
        item.draw();
      }

      // ─── LIVE PHILIPPINE TIME LIGHTING OVERLAY ──────────────────────────
      const tint = RAFTEL_PALETTE.lighting[sim.tod];
      if (tint) {
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, W, H);
      }

      const isEvening = sim.tod === "dusk" || sim.tod === "night";

      // Warm lamp halos at dusk/night
      if (isEvening) {
        for (const lamp of LAMPS) {
          const grad = ctx.createRadialGradient(
            lamp.x + 1,
            lamp.y - 8,
            1,
            lamp.x + 1,
            lamp.y - 8,
            18
          );
          grad.addColorStop(0, "rgba(255, 232, 130, 0.44)");
          grad.addColorStop(1, "rgba(255, 232, 130, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(lamp.x - 18, lamp.y - 26, 38, 38);
        }
      }

      // Ambient drifting meadow petals (day/golden) or glowing fireflies (dusk/night)
      for (const pt of AMBIENT_PARTICLES) {
        const px = (pt.x + sim.frame * pt.speedX) % W;
        const py = (pt.y + Math.sin(sim.frame / 22 + pt.phase) * 6 + H) % H;
        const glow = 0.45 + 0.5 * Math.sin(sim.frame / 10 + pt.phase);
        ctx.fillStyle = isEvening
          ? `rgba(255, 240, 140, ${glow})`
          : `rgba(255, 252, 235, ${glow * 0.55})`;
        ctx.fillRect(Math.round(px), Math.round(py), isEvening ? 2 : 1, isEvening ? 2 : 1);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [findNearestInteractable]);

  const todInfo = TOD_META[resolvedTod];

  return (
    <div className="raftel-frame-tech overflow-hidden p-2.5 sm:p-3.5">
      {/* PokéNav Top Hardware Bezel */}
      <div className="raftel-tech-header mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-md px-3 py-2">
        <div className="flex items-center gap-2.5">
          <span className="raftel-led-cyan h-3.5 w-3.5 shrink-0 rounded-full" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-rose-400" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-amber-300" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />
          <span className="font-pixel ml-1 text-[9px] tracking-wider text-sky-300 sm:text-[10px]">
            RAFTEL TOWN · JUJULABS
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={cycleTod}
            title="Click to preview Day / Golden / Dusk / Night lighting"
            className="inline-flex items-center gap-1.5 rounded border border-slate-600 bg-slate-800/90 px-2 py-1 font-mono text-[11px] text-slate-100 transition-colors hover:border-sky-400 hover:text-sky-200"
          >
            <span>{todInfo.icon}</span>
            <span>{todMode === "auto" ? `PH ${phClock || todInfo.label}` : todInfo.label}</span>
          </button>

          <button
            type="button"
            onClick={toggleBgm}
            aria-pressed={bgmPlaying}
            className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 font-mono text-[11px] transition-colors ${
              bgmPlaying
                ? "border-amber-400 bg-amber-400/20 text-amber-200"
                : "border-slate-600 bg-slate-800/90 text-slate-200 hover:border-amber-300"
            }`}
          >
            <span>{bgmPlaying ? "🎵" : "🔇"}</span>
            <span>{bgmPlaying ? "BGM On" : "BGM"}</span>
          </button>
        </div>
      </div>

      {/* Playable 240x184 GBA Overworld Screen */}
      <div className="overflow-hidden rounded border-2 border-[#1e2736] bg-[#242028]">
        <div className="relative">
          {/* Canonical Emerald Wood Area Sign */}
          <div className="raftel-frame-wood pointer-events-none absolute bottom-2 left-2 z-10 px-1.5 py-0.5">
            <div className="raftel-wood-plate px-2 py-0.5">
              <span className="font-pixel text-[8px] tracking-wider sm:text-[9px]">
                RAFTEL TOWN
              </span>
            </div>
          </div>

          {/* Proximity Prompt Pill */}
          {nearbyLabel && !bannerVisible && (
            <div className="pointer-events-none absolute right-2 bottom-2 z-10 rounded border-2 border-[#283030] bg-[#f8f8f8]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#282828] shadow">
              {nearbyLabel} · <span className="text-emerald-700">[SPACE]</span>
            </div>
          )}

          {/* Smooth 1.6s Pokémon Emerald Area-Entry Onboarding Toast (non-blocking, auto-fades) */}
          <div
            className={`pointer-events-none absolute inset-x-0 top-4 z-20 flex justify-center px-3 transition-all duration-500 ${
              bannerVisible
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0"
            }`}
          >
            <div className="raftel-frame-wood p-1.5 shadow-xl">
              <div className="raftel-wood-plate flex items-center gap-3 px-4 py-2">
                <img
                  src="/raftel/sprites/mew.png"
                  alt=""
                  width={32}
                  height={26}
                  className="pixelated sprite-float"
                />
                <div className="text-center">
                  <p className="font-pixel text-[8px] tracking-widest text-[#2e7d47] uppercase">
                    WELCOME TO MY TOWN
                  </p>
                  <p className="font-pixel mt-1 text-xs tracking-wide text-[#3a2010] sm:text-sm">
                    RAFTEL TOWN · JUJULABS
                  </p>
                </div>
                <img
                  src="/raftel/sprites/rotom-dex.png"
                  alt=""
                  width={32}
                  height={26}
                  className="pixelated sprite-float"
                />
              </div>
            </div>
          </div>

          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onMouseMove={handleCanvasMove}
            onMouseLeave={() => setHoveredId(null)}
            onClick={handleCanvasClick}
            aria-label="Playable Raftel Town interactive portfolio map"
            className={`pixelated mx-auto block aspect-[240/184] max-h-[calc(100svh-16rem)] w-full select-none object-contain ${
              hoveredId ? "cursor-pointer" : "cursor-crosshair"
            }`}
          />
        </div>

        {/* Bottom GBA Standard Dialogue Window (Frame Archetype #4) */}
        <div
          onClick={() => setTypedText(activePrompt.text)}
          className="raftel-frame-dialogue m-2 flex flex-col gap-2.5 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3"
        >
          <div className="flex items-start gap-3">
            {activePrompt.sprite && (
              <img
                src={`/raftel/sprites/${activePrompt.sprite}.png`}
                alt=""
                width={42}
                height={34}
                className="pixelated sprite-float hidden shrink-0 sm:block"
              />
            )}
            <div className="min-w-0">
              <p className="font-pixel text-[9px] text-[#3058a0] sm:text-[10px]">
                {activePrompt.speaker}
              </p>
              <p className="mt-1 font-mono text-xs leading-relaxed text-[#282828] sm:text-[13px]">
                {typedText}
                <span className="gba-caret ml-1.5 inline-block text-[#d32f2f]" aria-hidden>
                  ▼
                </span>
              </p>
            </div>
          </div>

          {activePrompt.href && (
            <a
              href={activePrompt.href}
              onClick={(e) => {
                if (onNavigate && activePrompt.href) {
                  e.preventDefault();
                  onNavigate(activePrompt.href);
                }
              }}
              className="raftel-btn shrink-0 self-end bg-[#f0c048] px-3 py-1.5 font-mono text-xs font-semibold text-[#242028] hover:bg-[#f7cf68] sm:self-center"
            >
              {activePrompt.ctaLabel ?? "Open →"}
            </a>
          )}
        </div>
      </div>

      {/* Fast-Travel PokéNav Dock */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex flex-wrap items-center gap-1.5">
          {TOWN_BUILDINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => teleportToBuilding(b.id)}
              className="inline-flex items-center gap-1.5 rounded border border-[#3a0808] bg-[#f8f6f0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1c1917] shadow-[0_2px_0_#3a0808] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
            >
              <span
                className="h-2 w-2 rounded-full border border-[#242028]"
                style={{ backgroundColor: b.accent }}
                aria-hidden
              />
              <span>{b.label}</span>
            </button>
          ))}
        </div>

        <p className="font-mono text-[10px] text-red-100/90">
          WASD / Arrows · Shift Run · Click to Walk
        </p>
      </div>
    </div>
  );
}
