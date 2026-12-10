"use client";

/**
 * JJ, the jujulabs cube. One subject from the intro to the footer: the intro lands on JJ, JJ flattens into the
 * hero platform where its two dots build things, then JJ floats down the page with the reader and reshapes
 * itself for every section. Its own body (a parametric isometric box) tweens between forms, so you see the
 * lines stretch, squat and extrude; each form's details then draw in along their lines.
 *
 * Sections mark where JJ goes with `data-cube-stop="<form>"`. Desktop: JJ floats to the stop nearest the
 * reading line. Phones (< 980px): JJ docks in the bottom-right corner once it leaves the hero.
 * Click JJ any time to go back to the top.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import t from "./jj.module.css";

export type Form = "hero" | "parcel" | "sprout" | "tower" | "cafe" | "faces" | "openbox" | "voxel" | "twojs" | "mail" | "brand";
type Pt = [number, number];
type Base = { cx: number; cy: number; W: number; H: number; side: number };

const INK = "#3A2A12", CREAM = "#FFFDF6", BUTTER = "#F4E2A1", GOLD = "#E0B94A", SIDE = "#EADCB4", MOSS = "#5E7F57";

// ---------- JJ's body ----------
const CUBE: Base = { cx: 32, cy: 23, W: 17, H: 10, side: 21 };
const PLATFORM: Base = { cx: 32, cy: 23, W: 21.5, H: 12.65, side: 8 };
const BASES: Record<Form, Base> = {
  hero: PLATFORM,
  parcel: { cx: 32, cy: 26.8, W: 19, H: 11.18, side: 16 }, // squat, like a box on its way
  sprout: CUBE,
  tower: { cx: 32, cy: 7, W: 12, H: 7.06, side: 40 }, // extruded up into a tower
  cafe: { cx: 32, cy: 24.4, W: 18, H: 10.59, side: 19 },
  faces: CUBE,
  openbox: CUBE,
  voxel: CUBE,
  twojs: CUBE,
  mail: { cx: 32, cy: 22.5, W: 14, H: 8.24, side: 24 }, // narrows into a post box
  brand: CUBE,
};
const COLORS: Partial<Record<Form, [string, string, string]>> = {
  parcel: ["#E9C98A", "#F3DDB0", "#E3C487"],
  sprout: ["#7A5A33", CREAM, SIDE],
  openbox: ["#7A5A33", CREAM, SIDE],
};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mixBase = (a: Base, b: Base, k: number): Base => ({ cx: lerp(a.cx, b.cx, k), cy: lerp(a.cy, b.cy, k), W: lerp(a.W, b.W, k), H: lerp(a.H, b.H, k), side: lerp(a.side, b.side, k) });
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// points on a body: top face (a, b in 0..1, h up), left face and right face (u along, v down)
const top = (b: Base, a: number, bb: number, h = 0): Pt => [b.cx + (a - bb) * b.W, b.cy - b.H + (a + bb) * b.H - h];
const lf = (b: Base, u: number, v: number): Pt => [b.cx - b.W + u * b.W, b.cy + u * b.H + v * b.side];
const rf = (b: Base, u: number, v: number): Pt => [b.cx + u * b.W, b.cy + b.H - u * b.H + v * b.side];
const poly = (p: Pt[]) => "M" + p.map((q) => q[0].toFixed(2) + " " + q[1].toFixed(2)).join(" L") + "Z";
const mid = (p: Pt[]): Pt => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const f2 = (n: number) => n.toFixed(2);

function Body({ b, form, active, warm }: { b: Base; form: Form; active: number; warm: boolean }) {
  const [tc, lc, rc0] = COLORS[form] ?? [BUTTER, CREAM, SIDE];
  const rc = warm ? rc0 : CREAM; // matches the intro cube until JJ starts to flatten
  const T = b.cy - b.H, F = b.cy + b.H, L = b.cx - b.W, R = b.cx + b.W;
  const faceFill = (i: number, base: string) => (form === "faces" && active === i ? INK : base);
  const split = form === "twojs";
  // the two j's are JJ's signature: kept where JJ is being itself, thinned to plain outlines for objects
  const jw = ["hero", "faces", "twojs", "brand"].includes(form) ? 3.6 : 1.6;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path className={t.fill} d={`M${f2(L)} ${f2(b.cy)} L${f2(b.cx)} ${f2(F)} L${f2(b.cx)} ${f2(F + b.side)} L${f2(L)} ${f2(b.cy + b.side)}Z`} fill={faceFill(1, lc)} />
      <path className={t.fill} d={`M${f2(b.cx)} ${f2(F)} L${f2(R)} ${f2(b.cy)} L${f2(R)} ${f2(b.cy + b.side)} L${f2(b.cx)} ${f2(F + b.side)}Z`} fill={faceFill(2, rc)} />
      <path className={t.fill} d={`M${f2(b.cx)} ${f2(T)} L${f2(R)} ${f2(b.cy)} L${f2(b.cx)} ${f2(F)} L${f2(L)} ${f2(b.cy)}Z`} fill={faceFill(0, tc)} stroke={INK} strokeWidth="1.6" />
      <path d={`M${f2(L)} ${f2(b.cy)}V${f2(b.cy + b.side)}`} stroke={INK} strokeWidth="1.6" fill="none" />
      <path className={split ? t.jL : undefined} d={`M${f2(b.cx)} ${f2(F)}V${f2(F + b.side)}L${f2(L)} ${f2(b.cy + b.side)}`} stroke={INK} strokeWidth={jw} fill="none" style={{ transition: "stroke-width .8s ease" }} />
      <path className={split ? t.jR : undefined} d={`M${f2(R)} ${f2(b.cy)}V${f2(b.cy + b.side)}L${f2(b.cx)} ${f2(F + b.side)}`} stroke={INK} strokeWidth={jw} fill="none" style={{ transition: "stroke-width .8s ease" }} />
    </g>
  );
}

// ---------- the details each form draws in ----------
const D = ({ d, fill = "none", w = 1.2, stroke = INK }: { d: string; fill?: string; w?: number; stroke?: string }) => (
  <path className={t.part} pathLength={1} d={d} fill={fill} stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
);

function Parts({ form, active }: { form: Form; active: number }) {
  const b = BASES[form];
  switch (form) {
    case "parcel": {
      const T = b.cy - b.H, L = b.cx - b.W, R = b.cx + b.W, y = b.cy + b.side * 0.3;
      return (
        <g>
          <g className={t.flap}>
            <D d={`M${L} ${y} C${L - 11} ${y - 8} ${L - 14} ${y} ${L - 18} ${y - 4} C${L - 13} ${y + 6} ${L - 7} ${y + 8} ${L} ${y + 7}Z`} fill={CREAM} w={1.3} />
            <D d={`M${R} ${y} C${R + 11} ${y - 8} ${R + 14} ${y} ${R + 18} ${y - 4} C${R + 13} ${y + 6} ${R + 7} ${y + 8} ${R} ${y + 7}Z`} fill={CREAM} w={1.3} />
          </g>
          <g className={t.speed}>
            <D d={`M${L - 16} ${b.cy + b.side * 0.75}h8`} w={1.3} />
            <D d={`M${L - 12} ${b.cy + b.side * 0.98}h7`} w={1.3} />
            <D d={`M${L - 19} ${b.cy + b.side * 0.52}h6`} w={1.3} />
          </g>
          <circle cx={b.cx} cy={T + 1} r="0" />
        </g>
      );
    }
    case "sprout": {
      const c = top(b, 0.5, 0.5);
      return (
        <g className={t.sway} style={{ transformOrigin: `${c[0]}px ${c[1]}px` }}>
          <D d={`M${c[0]} ${c[1]} C${c[0]} ${c[1] - 8} ${c[0] - 1} ${c[1] - 14} ${c[0]} ${c[1] - 20}`} stroke={MOSS} w={1.8} />
          <D d={`M${c[0]} ${c[1] - 11} C${c[0] - 8} ${c[1] - 10} ${c[0] - 12} ${c[1] - 16} ${c[0] - 12} ${c[1] - 21} C${c[0] - 5} ${c[1] - 21} ${c[0] - 1} ${c[1] - 17} ${c[0]} ${c[1] - 11}Z`} fill="#7FA36F" w={1} />
          <D d={`M${c[0]} ${c[1] - 15} C${c[0] + 7} ${c[1] - 14} ${c[0] + 12} ${c[1] - 20} ${c[0] + 12} ${c[1] - 25} C${c[0] + 5} ${c[1] - 25} ${c[0] + 1} ${c[1] - 21} ${c[0]} ${c[1] - 15}Z`} fill="#98BE7F" w={1} />
        </g>
      );
    }
    case "tower": {
      const wins = [];
      for (let r = 0; r < 5; r++)
        for (let c = 0; c < 2; c++) {
          const u0 = 0.18 + c * 0.42, v0 = 0.1 + r * 0.17;
          wins.push(<D key={"l" + r + c} d={poly([lf(b, u0, v0), lf(b, u0 + 0.24, v0), lf(b, u0 + 0.24, v0 + 0.09), lf(b, u0, v0 + 0.09)])} fill={r === 1 && c === 1 ? GOLD : "#F7EBCB"} w={0.6} />);
          wins.push(<D key={"r" + r + c} d={poly([rf(b, u0, v0), rf(b, u0 + 0.24, v0), rf(b, u0 + 0.24, v0 + 0.09), rf(b, u0, v0 + 0.09)])} fill="#E2D2A2" w={0.6} />);
        }
      const c = top(b, 0.5, 0.5);
      return (
        <g>
          {wins}
          <D d={`M${c[0]} ${c[1]}v-10`} w={1.2} />
          <D d={`M${c[0]} ${c[1] - 10}l7 2.2-7 2.2Z`} fill={GOLD} w={0.9} />
        </g>
      );
    }
    case "cafe": {
      const scallops = [];
      for (let k = 0; k < 6; k++) {
        const a = lf(b, k / 6, 0.12), c = lf(b, (k + 1) / 6, 0.12), d = lf(b, (k + 1) / 6, 0.36), e = lf(b, k / 6, 0.36);
        scallops.push(<D key={k} d={`M${f2(a[0])} ${f2(a[1])}L${f2(c[0])} ${f2(c[1])}L${f2(d[0])} ${f2(d[1])}Q${f2((d[0] + e[0]) / 2)} ${f2((d[1] + e[1]) / 2 + 3)} ${f2(e[0])} ${f2(e[1])}Z`} fill={k % 2 ? CREAM : MOSS} w={0.7} />);
      }
      const c = top(b, 0.5, 0.5);
      return (
        <g>
          {scallops}
          <D d={poly([lf(b, 0.16, 0.5), lf(b, 0.8, 0.5), lf(b, 0.8, 0.86), lf(b, 0.16, 0.86)])} fill="#BFD9E3" w={0.8} />
          <D d={poly([rf(b, 0.3, 0.38), rf(b, 0.62, 0.38), rf(b, 0.62, 1), rf(b, 0.3, 1)])} fill="#6E5338" w={0.9} />
          <g className={t.steam}>
            <D d={`M${c[0] - 4} ${c[1] - 9}h8v5a4 4 0 0 1-8 0Z`} fill={CREAM} w={1} />
            <D d={`M${c[0] + 4} ${c[1] - 7.8}a2.2 2.2 0 0 1 0 3.6`} w={1} />
            <D d={`M${c[0] - 1.5} ${c[1] - 12}c-1-1.5 1-2.5 0-4M${c[0] + 1.5} ${c[1] - 12}c-1-1.5 1-2.5 0-4`} w={0.9} />
          </g>
        </g>
      );
    }
    case "faces": {
      const L = [top(b, 0.5, 0.5), lf(b, 0.5, 0.55), rf(b, 0.5, 0.55)];
      return (
        <g>
          {L.map((p, i) => (
            <text key={i} className={t.label} x={p[0]} y={p[1] + 2.4} textAnchor="middle" fontSize="7" fontWeight="800" fill={active === i ? BUTTER : INK} fontFamily="var(--font-bricolage), sans-serif">
              {i + 1}
            </text>
          ))}
        </g>
      );
    }
    case "openbox": {
      const T = b.cy - b.H, L = b.cx - b.W, R = b.cx + b.W;
      return (
        <g>
          <D d={`M${b.cx} ${T} L${L} ${b.cy} L${L - 6} ${b.cy - 9} L${b.cx - 6} ${T - 9}Z`} fill={BUTTER} w={1.3} />
          <D d={`M${b.cx} ${T} L${R} ${b.cy} L${R + 6} ${b.cy - 9} L${b.cx + 6} ${T - 9}Z`} fill={SIDE} w={1.3} />
        </g>
      );
    }
    case "voxel": {
      const lines: string[] = [];
      for (let k = 1; k < 3; k++) {
        const u = k / 3;
        const a1 = top(b, u, 0), a2 = top(b, u, 1), b1 = top(b, 0, u), b2 = top(b, 1, u);
        lines.push(`M${f2(a1[0])} ${f2(a1[1])}L${f2(a2[0])} ${f2(a2[1])}M${f2(b1[0])} ${f2(b1[1])}L${f2(b2[0])} ${f2(b2[1])}`);
        const l1 = lf(b, 0, u), l2 = lf(b, 1, u), r2 = rf(b, 1, u), lu1 = lf(b, u, 0), lu2 = lf(b, u, 1), ru1 = rf(b, u, 0), ru2 = rf(b, u, 1);
        lines.push(`M${f2(l1[0])} ${f2(l1[1])}L${f2(l2[0])} ${f2(l2[1])}L${f2(r2[0])} ${f2(r2[1])}M${f2(lu1[0])} ${f2(lu1[1])}L${f2(lu2[0])} ${f2(lu2[1])}M${f2(ru1[0])} ${f2(ru1[1])}L${f2(ru2[0])} ${f2(ru2[1])}`);
      }
      return (
        <g>
          <D d={poly([top(b, 0, 0.67), top(b, 0.33, 0.67), top(b, 0.33, 1), top(b, 0, 1)])} fill={GOLD} w={0} />
          <D d={poly([top(b, 0.67, 0), top(b, 1, 0), top(b, 1, 0.33), top(b, 0.67, 0.33)])} fill="#E8CF7E" w={0} />
          <D d={poly([lf(b, 0, 0.33), lf(b, 0.33, 0.33), lf(b, 0.33, 0.67), lf(b, 0, 0.67)])} fill="#F1E6CC" w={0} />
          <D d={poly([rf(b, 0.33, 0.67), rf(b, 0.67, 0.67), rf(b, 0.67, 1), rf(b, 0.33, 1)])} fill="#D9C68F" w={0} />
          {lines.map((d, i) => <D key={i} d={d} w={0.7} />)}
        </g>
      );
    }
    case "mail": { // the closing: a letter on its way, flag up
      const c = top(b, 0.5, 0.5), R = b.cx + b.W;
      return (
        <g>
          <D d={poly([lf(b, 0.2, 0.22), lf(b, 0.8, 0.22), lf(b, 0.8, 0.3), lf(b, 0.2, 0.3)])} fill={INK} w={0} />
          <g className={t.letter}>
            <D d={`M${c[0] - 8} ${c[1] + 1}V${c[1] - 14}H${c[0] + 8}V${c[1] + 1}`} fill={CREAM} w={1.2} />
            <D d={`M${c[0] - 8} ${c[1] - 14}L${c[0]} ${c[1] - 7}L${c[0] + 8} ${c[1] - 14}`} w={1.1} />
          </g>
          <D d={`M${R - 3} ${b.cy + b.side * 0.55}V${b.cy - 16}`} w={1.4} />
          <g className={t.flag}>
            <D d={`M${R - 3} ${b.cy - 16}h9v6h-9Z`} fill={GOLD} w={1} />
          </g>
        </g>
      );
    }
    default:
      return null;
  }
}

// ---------- what the two dots become ----------
// Each form gives the dots a role: they travel to their spot as dots, then grow into a part of the object.
type Role = { at: Pt; show: boolean; el?: ReactNode };
const sun = (x: number, y: number, r = 3.6) => (
  <>
    <path d={[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const c = Math.cos((a * Math.PI) / 180), s2 = Math.sin((a * Math.PI) / 180); return `M${f2(x + c * (r + 1.6))} ${f2(y + s2 * (r + 1.6))}L${f2(x + c * (r + 4))} ${f2(y + s2 * (r + 4))}`; }).join("")} stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" />
    <circle cx={x} cy={y} r={r} fill={GOLD} stroke={INK} strokeWidth="1" />
  </>
);
function dotRoles(form: Form, b: Base, active: number): { d1: Role; d2: Role } {
  const T = b.cy - b.H, R = b.cx + b.W, c = top(b, 0.5, 0.5);
  const plain = { d1: { at: [b.cx, b.cy + 2.4] as Pt, show: true }, d2: { at: [R, b.cy - 7.6] as Pt, show: true } };
  switch (form) {
    case "parcel": { // dark dot: the shipping label; gold dot: the tape across the top
      const lab = [rf(b, 0.22, 0.28), rf(b, 0.78, 0.28), rf(b, 0.78, 0.62), rf(b, 0.22, 0.62)];
      const l1 = [rf(b, 0.32, 0.4), rf(b, 0.68, 0.4)], l2 = [rf(b, 0.32, 0.5), rf(b, 0.58, 0.5)];
      return {
        d1: { at: mid(lab), show: true, el: <><path d={poly(lab)} fill={CREAM} stroke={INK} strokeWidth="0.9" /><path d={`M${f2(l1[0][0])} ${f2(l1[0][1])}L${f2(l1[1][0])} ${f2(l1[1][1])}M${f2(l2[0][0])} ${f2(l2[0][1])}L${f2(l2[1][0])} ${f2(l2[1][1])}`} stroke={INK} strokeWidth="1.1" strokeLinecap="round" /></> },
        d2: { at: c, show: true, el: <><path d={poly([top(b, 0.43, 0), top(b, 0.57, 0), top(b, 0.57, 1), top(b, 0.43, 1)])} fill={GOLD} /><path d={poly([lf(b, 0.43, 0), lf(b, 0.57, 0), lf(b, 0.57, 1), lf(b, 0.43, 1)])} fill={GOLD} /></> },
      };
    }
    case "sprout": // gold dot: the sun the sprout grows towards
      return { d1: { at: c, show: false }, d2: { at: [R + 3, T - 14], show: true, el: sun(R + 3, T - 14) } };
    case "tower": { // dark dot: the front door; gold dot: the sun beside the building
      const door = [lf(b, 0.38, 0.86), lf(b, 0.62, 0.86), lf(b, 0.62, 1), lf(b, 0.38, 1)];
      return { d1: { at: mid(door), show: true, el: <path d={poly(door)} fill={INK} /> }, d2: { at: [R + 10, b.cy - 14], show: true, el: sun(R + 10, b.cy - 14, 4) } };
    }
    case "cafe": { // dark dot: the coffee in the cup sign; gold dot: the round café sign on the wall
      const cy = c[1] - 9, sx = R + 7, sy = b.cy + 5;
      return {
        d1: { at: [c[0], cy], show: true, el: <ellipse cx={c[0]} cy={cy + 0.4} rx="3.6" ry="1.2" fill="#6E4A2A" /> },
        d2: { at: [sx, sy], show: true, el: <><path d={`M${R} ${sy - 7}h${sx - R}v3`} stroke={INK} strokeWidth="1" fill="none" /><ellipse cx={sx} cy={sy} rx="4.2" ry="3.4" fill={GOLD} stroke={INK} strokeWidth="1" /><path d={`M${sx - 0.6} ${sy - 2.6}c-1.4 1.6 1.4 3.6 0 5.2`} stroke={INK} strokeWidth="0.9" fill="none" /></> },
      };
    }
    case "faces": { // gold dot: a cursor pointing at the face that matches the list
      const tgt = [top(b, 0.5, 0.5), lf(b, 0.5, 0.55), rf(b, 0.5, 0.55)][active];
      const x = tgt[0] + 5, y = tgt[1] + 3;
      return { d1: { at: c, show: false }, d2: { at: [x, y], show: true, el: <path d={`M${x} ${y}l0 9 2.4-2.2 1.8 4 1.8-.8-1.8-4 3.4-.2Z`} fill={GOLD} stroke={INK} strokeWidth="1" strokeLinejoin="round" /> } };
    }
    case "openbox": { // gold dot: the idea that leaps out of the box
      const x = b.cx, y = T - 13;
      return {
        d1: { at: c, show: false },
        d2: { at: [x, y], show: true, el: <><path d={`M${x} ${y - 9}v-3M${x + 8} ${y - 6}l2-2M${x - 8} ${y - 6}l-2-2M${x + 9.5} ${y + 1}h3M${x - 12.5} ${y + 1}h3`} stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" /><path d={`M${x} ${y - 5}a5 5 0 0 1 3 9v2h-6v-2a5 5 0 0 1 3-9Z`} fill={GOLD} stroke={INK} strokeWidth="1" /><path d={`M${x - 2.6} ${y + 7.6}h5.2M${x - 2} ${y + 9.4}h4`} stroke={INK} strokeWidth="1" strokeLinecap="round" /></> },
      };
    }
    case "voxel": { // gold dot: a pixel sun
      const x = R + 4, y = T - 6;
      return { d1: { at: c, show: false }, d2: { at: [x, y], show: true, el: <path d={`M${x - 3} ${y - 3}h6v6h-6ZM${x - 1} ${y - 7}h2v2h-2ZM${x - 1} ${y + 5}h2v2h-2ZM${x - 7} ${y - 1}h2v2h-2ZM${x + 5} ${y - 1}h2v2h-2Z`} fill={GOLD} stroke={INK} strokeWidth="0.6" /> } };
    }
    case "mail": { // dark dot: the wax seal on the letter; gold dot: the stamp
      return {
        d1: { at: [c[0], c[1] - 7], show: true, el: <circle cx={c[0]} cy={c[1] - 7} r="2" fill="#8A3A2A" stroke={INK} strokeWidth="0.7" /> },
        d2: { at: [c[0] + 4.6, c[1] - 11], show: true, el: <path d={`M${c[0] + 2.6} ${c[1] - 13}h4v4.4h-4Z`} fill={GOLD} stroke={INK} strokeWidth="0.7" strokeDasharray="0.8 0.5" /> },
      };
    }
    default:
      return plain;
  }
}

// ---------- the hero builds (on the platform) ----------
type Piece = { d: string; fills: string[]; at: Pt; line?: boolean };
type Build = { name: string; parts: Piece[]; accents: Piece[] };
const PB = PLATFORM;
const P = (a: number, b: number, h = 0) => top(PB, a, b, h);
function box(a: number, b: number, da: number, db: number, h: number, lid = CREAM): Piece {
  const p00 = P(a, b), p10 = P(a + da, b), p01 = P(a, b + db), p11 = P(a + da, b + db);
  const up = (p: Pt): Pt => [p[0], p[1] - h];
  const lft = [p01, p11, up(p11), up(p01)], rgt = [p10, p11, up(p11), up(p10)], tp = [up(p00), up(p10), up(p11), up(p01)];
  return { d: [poly(lft), poly(rgt), poly(tp)].join(" "), fills: [BUTTER, "#E3CF93", lid], at: mid(tp) };
}
const quad = (pts: Pt[], fill: string): Piece => ({ d: poly(pts), fills: [fill], at: mid(pts) });
const wall = (a: number, da: number, bf: number, t0: number, t1: number, y0: number, y1: number, fill: string): Piece => ({
  line: false,
  ...quad([P(a + t0 * da, bf, y0), P(a + t1 * da, bf, y0), P(a + t1 * da, bf, y1), P(a + t0 * da, bf, y1)], fill),
});
const BUILDS: Build[] = (() => {
  const top3 = [P(0.7, 0.36, 20), P(0.92, 0.36, 20), P(0.92, 0.62, 20), P(0.7, 0.62, 20)];
  const a = 0.18, b = 0.22, da = 0.6, db = 0.54, h = 13, bm = b + db / 2;
  const gable = [P(a + da, b, h), P(a + da, b + db, h), P(a + da, bm, h + 9)];
  const roof = [P(a, bm, h + 9), P(a + da, bm, h + 9), P(a + da, b + db, h), P(a, b + db, h)];
  const bubble = "M23 -1h18a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H31l-5 4.5 0.8-4.5H23a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z";
  return [
    { name: "a sales dashboard", parts: [box(0.12, 0.36, 0.22, 0.26, 10), box(0.41, 0.36, 0.22, 0.26, 14), box(0.7, 0.36, 0.22, 0.26, 20)], accents: [quad(top3, GOLD)] },
    {
      name: "a booking app",
      parts: [box(0.2, 0.4, 0.64, 0.1, 20), wall(0.2, 0.64, 0.5, 0.14, 0.86, 16, 17.5, INK), wall(0.2, 0.64, 0.5, 0.14, 0.62, 12.5, 14, INK)],
      accents: [wall(0.2, 0.64, 0.5, 0.14, 0.6, 5, 10, GOLD)],
    },
    {
      name: "an AI teammate",
      parts: [{ d: bubble, fills: [CREAM], at: [32, 5] }],
      accents: [26.5, 32, 37.5].map((x) => ({ d: `M${x} 5m-1.9 0a1.9 1.9 0 1 0 3.8 0a1.9 1.9 0 1 0 -3.8 0`, fills: [GOLD], at: [x, 5] as Pt })),
    },
    { name: "a shopfront", parts: [box(a, b, da, db, h), quad(gable, "#E3CF93"), wall(a, da, b + db, 0.38, 0.62, 0, 7.5, INK)], accents: [quad(roof, GOLD)] },
  ];
})();
function PieceShape({ p }: { p: Piece }) {
  const ds = p.d.split(" M").map((d, i) => (i ? "M" + d : d));
  return <>{ds.map((d, i) => <path key={i} d={d} fill={p.fills[i] ?? p.fills[0]} stroke={p.line === false ? "none" : INK} strokeWidth="1.35" strokeLinejoin="round" strokeLinecap="round" />)}</>;
}

// ---------- JJ ----------
type Stop = { el: HTMLElement; form: Form };

export function JJ() {
  const btn = useRef<HTMLButtonElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const content = useRef<SVGGElement>(null);
  const [form, setForm] = useState<Form>("hero"); // where JJ is heading
  const [shape, setShape] = useState<Form>("hero"); // which form JJ's body is becoming
  const [drawn, setDrawn] = useState<Form | null>(null); // whose details are drawn on top (only once the body has settled)
  const [leaving, setLeaving] = useState<Form | null>(null);
  const [base, setBase] = useState<Base>(CUBE); // JJ starts as the brand cube the intro lands on
  const [active, setActive] = useState(0);
  const [docked, setDocked] = useState(false);
  const [building, setBuilding] = useState(-1);
  const baseRef = useRef<Base>(CUBE);
  baseRef.current = base;
  const introDone = useRef(false);
  const [warm, setWarm] = useState(false);

  // 1. float: follow the stop nearest the reading line, smoothly
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    root.setAttribute("data-travel", "on");
    let raf = 0, cur: Form = "hero", last = performance.now(), first = true, travelUntil = 0, offX = 0, offY = 0;
    const pos = { x: 0, y: 0, s: 0 };
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const el = btn.current;
      if (!el) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const vh = window.visualViewport?.height ?? document.documentElement.clientHeight, vw = document.documentElement.clientWidth, dock = vw < 980;
      // JJ belongs to the section you're reading: it moves on only once the next stop rises past ~60% of the
      // screen, or the current one has almost scrolled away
      const list: { st: Stop; c: number }[] = [];
      for (const el2 of document.querySelectorAll<HTMLElement>("[data-cube-stop]")) {
        const r = el2.getBoundingClientRect();
        if (!r.width && !r.height) continue;
        list.push({ st: { el: el2, form: el2.dataset.cubeStop as Form }, c: r.top + r.height / 2 });
      }
      let idx = -1;
      list.forEach((x, i) => { if (x.c <= vh * 0.62) idx = i; });
      if (idx < 0) idx = 0;
      if (idx < list.length - 1 && list[idx].c < vh * 0.12) idx++;
      const best: Stop | null = list[idx]?.st ?? null;
      if (!best) return;
      if (best.form !== cur) { cur = best.form; setForm(cur); travelUntil = now + 1300; }
      if (cur === "faces") setActive(Number(best.el.dataset.active || 0));
      const away = cur !== "hero";
      root.setAttribute("data-cube-away", away ? "on" : "off");
      const isDock = dock && away;
      setDocked(isDock);
      const r = best.el.getBoundingClientRect();
      let tx: number, ty: number, ts: number;
      if (isDock) { ts = 84; tx = vw - 14 - ts; ty = vh - 14 - ts; }
      else { ts = Math.min(r.width, r.height); tx = r.left + (r.width - ts) / 2; ty = r.top + (r.height - ts) / 2; }
      // a soft spring: about a second to settle, so JJ glides rather than snaps
      const g = content.current;
      if (g && cur !== "hero") {
        try {
          const bb = g.getBBox(), sc = (pos.s / 84) * (isDock ? 0.8 : 1); // 84 = viewBox size; the dock pads 10% each side
          offX += ((32 - (bb.x + bb.width / 2)) * sc - offX) * 0.12;
          offY += ((16 - (bb.y + bb.height / 2)) * sc - offY) * 0.12;
        } catch { /* not rendered yet */ }
      } else { offX *= 0.88; offY *= 0.88; }
      tx += offX; ty += offY;
      if (!isDock) { const nav = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0; ty = Math.max(ty, nav + 8 - ts * 0.18); }
      const k = first || reduce ? 1 : 1 - Math.exp(-dt / (now < travelUntil ? 0.36 : 0.07));
      first = false;
      pos.x += (tx - pos.x) * k; pos.y += (ty - pos.y) * k; pos.s += (ts - pos.s) * k;
      el.style.transform = `translate(${Math.round(pos.x)}px,${Math.round(pos.y)}px)`;
      el.style.width = el.style.height = Math.round(pos.s) + "px";
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); root.removeAttribute("data-travel"); root.removeAttribute("data-cube-away"); };
  }, []);

  // 2. reshape: old details undraw, the body tweens, new details draw in
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true, raf = 0;
    const target = form;
    (async () => {
      const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));
      if (target === "hero" && !introDone.current) {
        // first arrival: let the cube draw itself and the intro land, then flatten into the platform
        await wait(1900);
        while (alive && document.documentElement.getAttribute("data-intro") === "on") await wait(100);
        await wait(250);
      } else if (shape !== target) {
        setDrawn(null);
        setLeaving(shape);
        setShape(target);
        await wait(380);
        setLeaving(null);
      }
      if (!alive) return;
      setWarm(true);
      const from = baseRef.current, to = BASES[target], D = reduce ? 1 : target === "hero" && !introDone.current ? 1100 : 950;
      await new Promise<void>((done) => {
        const t0 = performance.now();
        const step = (n: number) => {
          const x = Math.min(1, (n - t0) / D);
          setBase(mixBase(from, to, ease(x)));
          if (x < 1 && alive) raf = requestAnimationFrame(step);
          else done();
        };
        raf = requestAnimationFrame(step);
      });
      if (target === "hero") introDone.current = true;
      if (!alive) return;
      setShape(target);
      // the shape comes first; the details draw on only after a beat
      await wait(140);
      if (alive) setDrawn(target);
    })();
    return () => { alive = false; cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  // 3. the hero build loop, only while JJ is the hero platform
  const settledHero = shape === "hero" && form === "hero" && Math.abs(base.side - PLATFORM.side) < 0.01;
  useEffect(() => {
    if (!settledHero) { setBuilding(-1); return; }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setBuilding(3); return; }
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const anim = (el: Element | null, frames: Keyframe[], ms: number, easing = "cubic-bezier(.3,.7,.2,1)") =>
      el ? (el as SVGElement).animate(frames, { duration: ms, easing, fill: "forwards" }).finished.catch(() => {}) : Promise.resolve();
    const hr = dotRoles("hero", PLATFORM, 0), homes = { d1: hr.d1.at, d2: hr.d2.at };
    const go = (el: Element | null, home: Pt, a: Pt, b: Pt, ms: number) =>
      anim(el, [{ transform: `translate(${a[0] - home[0]}px,${a[1] - home[1]}px)` }, { transform: `translate(${b[0] - home[0]}px,${b[1] - home[1]}px)` }], ms);
    (async () => {
      await wait(450);
      let n = 0;
      while (alive) {
        setBuilding(n);
        await wait(60);
        const s = svg.current;
        if (!s || !alive) break;
        const d1 = s.querySelector("[data-jj-d1]"), d2 = s.querySelector("[data-jj-d2]");
        const parts = [...s.querySelectorAll("[data-bpart]")], accents = [...s.querySelectorAll("[data-baccent]")];
        const bd = BUILDS[n];
        let at1 = homes.d1;
        for (let k = 0; k < parts.length && alive; k++) {
          await go(d1, homes.d1, at1, bd.parts[k].at, 420);
          at1 = bd.parts[k].at;
          anim(parts[k], [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.08)" }, { opacity: 1, transform: "scale(1)" }], 380);
          await wait(220);
        }
        await go(d1, homes.d1, at1, homes.d1, 380);
        let at2 = homes.d2;
        for (let k = 0; k < accents.length && alive; k++) {
          await go(d2, homes.d2, at2, bd.accents[k].at, k ? 260 : 520);
          at2 = bd.accents[k].at;
          anim(accents[k], [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1.25)" }, { opacity: 1, transform: "scale(1)" }], 360, "cubic-bezier(.3,1.6,.5,1)");
          await wait(140);
        }
        await go(d2, homes.d2, at2, homes.d2, 480);
        await wait(1700);
        if (!alive) break;
        await Promise.all(parts.concat(accents).map((el) => anim(el, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(7px)" }], 520, "ease-in")));
        await wait(320);
        n = (n + 1) % BUILDS.length;
      }
    })();
    return () => {
      alive = false;
      const s = svg.current;
      s?.querySelectorAll("[data-jj-d1],[data-jj-d2]").forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
    };
  }, [settledHero]);

  const roles = dotRoles(shape, base, active), grown = drawn === shape;
  const bd = building >= 0 ? BUILDS[building] : null;
  return (
    <button
      ref={btn}
      type="button"
      className={`${t.jj} ${docked ? t.docked : ""}`}
      aria-label="JJ, the jujulabs cube. Back to the top"
      title="Back to the top"
      onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
    >
      <svg ref={svg} viewBox="-10 -26 84 84" className={t.svg} aria-hidden="true">
        {/* the intro curtain draws its cube in a 64 x 64 frame: this is where it lands */}
        <rect data-intro-target x="0" y="0" width="64" height="64" fill="none" />
        <g ref={content}>
          <Body b={base} form={shape} active={active} warm={warm} />
          {leaving && <g className={t.out}><Parts form={leaving} active={active} /></g>}
          {!leaving && drawn === shape && <g key={shape} className={t.in}><Parts form={shape} active={active} /></g>}
        </g>
        {bd && (
          <g key={"b" + building}>
            {bd.parts.map((p, k) => <g key={"p" + k} data-bpart style={{ transformBox: "fill-box", transformOrigin: "50% 100%", opacity: 0 }}><PieceShape p={p} /></g>)}
            {bd.accents.map((p, k) => <g key={"a" + k} data-baccent style={{ transformBox: "fill-box", transformOrigin: "center", opacity: 0 }}><PieceShape p={p} /></g>)}
          </g>
        )}
        {/* the dots: once the shape has settled, each one grows into its part of the object */}
        {grown && roles.d1.el && <g key={"r1" + shape} className={t.grow} style={{ transformOrigin: `${roles.d1.at[0]}px ${roles.d1.at[1]}px` }}>{roles.d1.el}</g>}
        {grown && roles.d2.el && <g key={"r2" + shape + (shape === "faces" ? active : "")} className={t.grow} style={{ transformOrigin: `${roles.d2.at[0]}px ${roles.d2.at[1]}px` }}>{roles.d2.el}</g>}
        <g data-jj-d1 style={{ opacity: roles.d1.show ? 1 : 0, transition: "opacity .4s" }}>
          <g style={{ transformBox: "fill-box", transformOrigin: "center", transform: grown && roles.d1.el ? "scale(0)" : "scale(1)", transition: "transform .35s ease" }}>
            <circle className={t.dotIn} cx={roles.d1.at[0]} cy={roles.d1.at[1]} r="2.8" fill={INK} stroke={CREAM} strokeWidth="0.6" style={{ transition: "cx .9s cubic-bezier(.5,0,.2,1), cy .9s cubic-bezier(.5,0,.2,1)" }} />
          </g>
        </g>
        <g data-jj-d2>
          <g style={{ transformBox: "fill-box", transformOrigin: "center", transform: grown && roles.d2.el ? "scale(0)" : "scale(1)", transition: "transform .35s ease" }}>
            <circle className={t.dotOut} cx={roles.d2.at[0]} cy={roles.d2.at[1]} r="2.8" fill={GOLD} stroke={INK} strokeWidth="1.2" style={{ transition: "cx .9s cubic-bezier(.5,0,.2,1), cy .9s cubic-bezier(.5,0,.2,1)" }} />
          </g>
        </g>
      </svg>
      <span className={t.caption} style={{ opacity: bd && form === "hero" ? 1 : 0 }}>
        Now building <b key={building}>{bd?.name ?? ""}</b>
      </span>
    </button>
  );
}
