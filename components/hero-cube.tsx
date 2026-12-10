"use client";

/**
 * Hero cube with a building loop. The top face of the cube is a little build site:
 * the dark dot ("inside the box": discipline) places the structure piece by piece, the butter dot
 * ("outside the box": creativity) adds the finishing touch, then the build sinks into the cube and
 * the next one starts. Each build is a kind of thing the studio makes.
 * Reduced motion: the cube shows one finished build, no loop.
 */

import { useEffect, useRef, useState } from "react";
import s from "./studio.module.css";

type Pt = [number, number];
type Piece = { d: string; fill: string; at: Pt; stroke?: number };
type Build = { name: string; parts: Piece[]; accents: Piece[] };

const INK = "#3A2A12";
const CREAM = "#FFFDF6";
const SIDE_L = "#F4E2A1";
const SIDE_R = "#E3CF93";
const BUTTER = "#E0B94A";

// The brand cube (k = 0) morphs into a wider, flatter platform (k = 1): half-width, half-height, side height.
const geo = (k: number) => {
  const W = 17 + 4.5 * k;
  return { W, H: (W * 10) / 17, side: 21 - 13 * k };
};
const FINAL = geo(1);
// Isometric helpers on the platform's top face: P(a, b, h) with a, b in 0..1 across the face, h = height up.
const P = (a: number, b: number, h = 0): Pt => [32 + (a - b) * FINAL.W, 23 - FINAL.H + (a + b) * FINAL.H - h];
const poly = (pts: Pt[]) => "M" + pts.map((p) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`).join(" L") + "Z";
const mid = (pts: Pt[]): Pt => [pts.reduce((t, p) => t + p[0], 0) / pts.length, pts.reduce((t, p) => t + p[1], 0) / pts.length];

/** An isometric box standing on the top face: returns its three visible faces, back to front. */
function box(a: number, b: number, da: number, db: number, h: number, top = CREAM): Piece[] {
  const p00 = P(a, b), p10 = P(a + da, b), p01 = P(a, b + db), p11 = P(a + da, b + db);
  const up = (p: Pt): Pt => [p[0], p[1] - h];
  const right = [p10, p11, up(p11), up(p10)];
  const left = [p01, p11, up(p11), up(p01)];
  const lid = [up(p00), up(p10), up(p11), up(p01)];
  return [
    { d: poly(left), fill: SIDE_L, at: mid(left) },
    { d: poly(right), fill: SIDE_R, at: mid(right) },
    { d: poly(lid), fill: top, at: mid(lid) },
  ];
}
const lid = (a: number, b: number, da: number, db: number, h: number, fill: string): Piece => {
  const pts = [P(a, b, h), P(a + da, b, h), P(a + da, b + db, h), P(a, b + db, h)];
  return { d: poly(pts), fill, at: mid(pts) };
};
/** A flat quad drawn on the front-left face (b = b0 + db) of a wall: t runs along a, y is height. */
const onWall = (a: number, da: number, bFront: number, t0: number, t1: number, y0: number, y1: number, fill: string): Piece => {
  const pts = [P(a + t0 * da, bFront, y0), P(a + t1 * da, bFront, y0), P(a + t1 * da, bFront, y1), P(a + t0 * da, bFront, y1)];
  return { d: poly(pts), fill, at: mid(pts), stroke: 0 };
};

function makeBuilds(): Build[] {
  // 1. A sales dashboard: three bars, the butter dot tops the tallest one.
  const bars = [
    ...box(0.12, 0.36, 0.22, 0.26, 10),
    ...box(0.41, 0.36, 0.22, 0.26, 14),
    ...box(0.7, 0.36, 0.22, 0.26, 20),
  ];
  const dashboard: Build = {
    name: "a sales dashboard",
    parts: [bars.slice(0, 3), bars.slice(3, 6), bars.slice(6, 9)].map(group(0)),
    accents: [lid(0.7, 0.36, 0.22, 0.26, 20, BUTTER)],
  };

  // 2. A booking app: a standing screen, two lines of content, a butter "Book" button.
  const scr = box(0.2, 0.4, 0.64, 0.1, 20);
  const booking: Build = {
    name: "a booking app",
    parts: [group(0)(scr), onWall(0.2, 0.64, 0.5, 0.14, 0.86, 16, 17.5, INK), onWall(0.2, 0.64, 0.5, 0.14, 0.62, 12.5, 14, INK)],
    accents: [onWall(0.2, 0.64, 0.5, 0.14, 0.6, 5, 10, BUTTER)],
  };

  // 3. An AI teammate: a chat bubble floating over the cube, butter typing dots.
  const bubble = "M23 -1h18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H31l-5 4.5 0.8-4.5H23a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z";
  const ai: Build = {
    name: "an AI teammate",
    parts: [{ d: bubble, fill: CREAM, at: [32, 5] }],
    accents: [26.5, 32, 37.5].map((x) => ({ d: `M${x} 5m-1.9 0a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0`, fill: BUTTER, at: [x, 5] as Pt })),
  };

  // 4. A shopfront: walls, a door, then a butter roof.
  const a = 0.18, b = 0.22, da = 0.6, db = 0.54, h = 13, bm = b + db / 2;
  const walls = box(a, b, da, db, h);
  const gable = [P(a + da, b, h), P(a + da, b + db, h), P(a + da, bm, h + 9)];
  const roofFront = [P(a, bm, h + 9), P(a + da, bm, h + 9), P(a + da, b + db, h), P(a, b + db, h)];
  const shop: Build = {
    name: "a shopfront",
    parts: [group(0)(walls), { d: poly(gable), fill: SIDE_R, at: mid(gable) }, onWall(a, da, b + db, 0.38, 0.62, 0, 7.5, INK)],
    accents: [{ d: poly(roofFront), fill: BUTTER, at: mid(roofFront) }],
  };
  return [dashboard, booking, ai, shop];
}

/** Several faces placed in one move (one box = one piece). */
function group(_: number) {
  return (faces: Piece[]): Piece => ({ d: faces.map((f) => f.d).join(" "), fill: "multi:" + faces.map((f) => f.fill).join("|"), at: faces[faces.length - 1].at });
}

const BUILDS = makeBuilds();
const HOME1: Pt = [32, 25.4];
const HOME2: Pt = [32 + FINAL.W, 15.4];

function Shape({ p }: { p: Piece }) {
  if (p.fill.startsWith("multi:")) {
    const fills = p.fill.slice(6).split("|");
    const ds = p.d.split(" M").map((d, i) => (i ? "M" + d : d));
    return (
      <>
        {ds.map((d, i) => (
          <path key={i} d={d} fill={fills[i]} stroke={INK} strokeWidth="0.9" strokeLinejoin="round" />
        ))}
      </>
    );
  }
  return <path d={p.d} fill={p.fill} stroke={p.stroke === 0 ? "none" : INK} strokeWidth="0.9" strokeLinejoin="round" />;
}

export function HeroCube() {
  const [i, setI] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [k, setK] = useState(0);
  const root = useRef<SVGSVGElement>(null);
  const lead = useRef<SVGSVGElement>(null);

  // The notes' dashed threads stay attached to their dots wherever the dots fly.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const svg = root.current, ls = lead.current;
      if (!svg || !ls || getComputedStyle(ls).display === "none") return;
      const stage = svg.parentElement;
      if (!stage) return;
      const st = stage.getBoundingClientRect();
      if (!st.width) return;
      const pairs: [string, string, number][] = [[s.noteIn, "[data-d1] circle", 0.55], [s.noteOut, "[data-d2] circle", 0.5]];
      pairs.forEach(([note, dot, along], n) => {
        const nEl = stage.querySelector("." + note), dEl = svg.querySelector(dot), path = ls.children[n] as SVGPathElement | undefined;
        if (!nEl || !dEl || !path) return;
        const nr = nEl.getBoundingClientRect(), dr = dEl.getBoundingClientRect();
        const ax = nr.left + nr.width * along, ay = nr.bottom;
        const cx = dr.left + dr.width / 2, cy = dr.top + dr.height / 2, rad = dr.width / 2 + 3;
        const len = Math.hypot(cx - ax, cy - ay) || 1;
        const ex = cx - ((cx - ax) / len) * rad, ey = cy - ((cy - ay) / len) * rad; // stop at the dot's edge
        const X = (x: number) => (((x - st.left) / st.width) * 100).toFixed(2), Y = (y: number) => (((y - st.top) / st.height) * 100).toFixed(2);
        path.setAttribute("d", `M${X(ax)} ${Y(ay)} L${X(ex)} ${Y(ey)}`);
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const r = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    if (r) {
      setI(3);
      setK(1);
      return;
    }
    let alive = true;
    const wait = (ms: number) => new Promise((res) => setTimeout(res, ms));
    const anim = (el: Element | null, frames: Keyframe[], ms: number, easing = "cubic-bezier(.3,.7,.2,1)") =>
      el ? (el as SVGElement).animate(frames, { duration: ms, easing, fill: "forwards" }).finished.catch(() => {}) : Promise.resolve();
    const go = (el: Element | null, from: Pt, to: Pt, ms: number) =>
      anim(el, [{ transform: `translate(${from[0] - HOME1[0]}px,${from[1] - HOME1[1]}px)` }, { transform: `translate(${to[0] - HOME1[0]}px,${to[1] - HOME1[1]}px)` }], ms);
    const go2 = (el: Element | null, from: Pt, to: Pt, ms: number) =>
      anim(el, [{ transform: `translate(${from[0] - HOME2[0]}px,${from[1] - HOME2[1]}px)` }, { transform: `translate(${to[0] - HOME2[0]}px,${to[1] - HOME2[1]}px)` }], ms);

    (async () => {
      // let the cube draw itself, wait for the intro to land on it, then flatten it into the platform
      await wait(1900);
      while (alive && document.documentElement.getAttribute("data-intro") === "on") await wait(100);
      await wait(250);
      await new Promise<void>((done) => {
        const t0 = performance.now(), D = 1100;
        const step = (t: number) => {
          const x = Math.min(1, (t - t0) / D);
          setK(x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
          if (x < 1 && alive) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      });
      await wait(450);
      let n = 0;
      while (alive) {
        setI(n);
        await wait(60);
        const svg = root.current;
        if (!svg) return;
        const d1 = svg.querySelector("[data-d1]"), d2 = svg.querySelector("[data-d2]");
        const parts = [...svg.querySelectorAll("[data-part]")], accents = [...svg.querySelectorAll("[data-accent]")];
        const b = BUILDS[n];
        parts.concat(accents).forEach((el) => anim(el, [{ opacity: 0, transform: "scale(0)" }, { opacity: 0, transform: "scale(0)" }], 1));
        let at1 = HOME1;
        for (let k = 0; k < parts.length && alive; k++) {
          const to = b.parts[k].at;
          await go(d1, at1, to, 420);
          at1 = to;
          anim(parts[k], [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.08)" }, { opacity: 1, transform: "scale(1)" }], 380);
          await wait(220);
        }
        await go(d1, at1, HOME1, 380);
        let at2 = HOME2;
        for (let k = 0; k < accents.length && alive; k++) {
          const to = b.accents[k].at;
          await go2(d2, at2, to, k ? 260 : 520);
          at2 = to;
          anim(accents[k], [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.25)" }, { opacity: 1, transform: "scale(1)" }], 360, "cubic-bezier(.3,1.6,.5,1)");
          await wait(140);
        }
        await go2(d2, at2, HOME2, 480);
        await wait(1700);
        // the finished build settles into the cube: kept running inside the box
        const all = parts.concat(accents);
        await Promise.all(all.map((el) => anim(el, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(7px)" }], 520, "ease-in")));
        await wait(320);
        n = (n + 1) % BUILDS.length;
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const b = BUILDS[i];
  const g = geo(k);
  const top = 23 - g.H, front = 23 + g.H, L = 32 - g.W, R = 32 + g.W;
  const f = (n: number) => n.toFixed(2);
  return (
    <>
      <svg ref={root} viewBox="0 -14 64 60" className={s.cubeSvg} aria-hidden="true">
        {/* the intro curtain draws its cube in a 64 x 64 frame: this is where it lands */}
        <rect data-intro-target x="0" y="0" width="64" height="64" fill="none" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className={s.edge} pathLength={100} d={`M32 ${f(top)} ${f(R)} 23 32 ${f(front)} ${f(L)} 23Z`} stroke={INK} strokeWidth="1.6" fill={SIDE_L} />
          <path className={s.edge} pathLength={100} d={`M${f(L)} 23V${f(23 + g.side)}`} stroke={INK} strokeWidth="1.6" />
          <path className={s.edgeJ} pathLength={100} d={`M32 ${f(front)}V${f(front + g.side)}L${f(L)} ${f(23 + g.side)}`} stroke={INK} strokeWidth="3.6" />
          <path className={s.edgeJ} pathLength={100} d={`M${f(R)} 23V${f(23 + g.side)}L32 ${f(front + g.side)}`} stroke={INK} strokeWidth="3.6" />
        </g>
        <g key={i}>
          {b.parts.map((p, k) => (
            <g key={"p" + k} data-part style={{ transformBox: "fill-box", transformOrigin: "50% 100%", opacity: reduced ? 1 : 0 }}>
              <Shape p={p} />
            </g>
          ))}
          {b.accents.map((p, k) => (
            <g key={"a" + k} data-accent style={{ transformBox: "fill-box", transformOrigin: "center", opacity: reduced ? 1 : 0 }}>
              <Shape p={p} />
            </g>
          ))}
        </g>
        <g data-d1>
          <circle className={`${s.dot1} ${s.buildDot}`} cx={HOME1[0]} cy={HOME1[1]} r="2.8" fill={INK} stroke={CREAM} strokeWidth="0.6" />
        </g>
        <g data-d2>
          <circle className={`${s.dot2} ${s.buildDot2}`} cx={32 + g.W} cy={HOME2[1]} r="2.8" fill={BUTTER} stroke={INK} strokeWidth="1.2" />
        </g>
      </svg>
      <svg ref={lead} className={s.leaders} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0" />
        <path d="M0 0" />
      </svg>
      <p className={s.building} aria-live="off" style={{ opacity: k >= 1 ? 1 : 0, transition: "opacity .5s ease" }}>
        Now building <b key={i}>{b.name}</b>
      </p>
    </>
  );
}
