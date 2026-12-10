"use client";

/**
 * The hero's stage for JJ: an empty slot JJ lands in (JJ itself is a fixed layer, see jj.tsx), and the dashed
 * threads from "Inside the box" / "Outside the box" that stay attached to JJ's two dots wherever they fly.
 */

import { useEffect, useRef } from "react";
import s from "./studio.module.css";

export function HeroCube() {
  const slot = useRef<HTMLDivElement>(null);
  const lead = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const ls = lead.current, stage = slot.current?.parentElement;
      if (!ls || !stage || getComputedStyle(ls).display === "none") return;
      const st = stage.getBoundingClientRect();
      if (!st.width) return;
      const pairs: [string, string, number][] = [[s.noteIn, "[data-jj-d1] circle", 0.55], [s.noteOut, "[data-jj-d2] circle", 0.5]];
      pairs.forEach(([note, dot, along], n) => {
        const nEl = stage.querySelector("." + note), dEl = document.querySelector(dot), path = ls.children[n] as SVGPathElement | undefined;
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

  return (
    <>
      <div ref={slot} className={s.jjSlot} data-cube-stop="hero" aria-hidden="true" />
      <svg ref={lead} className={s.leaders} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0" />
        <path d="M0 0" />
      </svg>
    </>
  );
}
