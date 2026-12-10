"use client";

/** Interactive pieces of the studio home: the three-faced services cube and the "two J's" assembly. */

import { useEffect, useRef, useState } from "react";
import type { Service } from "@/lib/data";
import s from "./studio.module.css";

const FACES = [
  { key: "top", d: "M32 13 49 23 32 33 15 23Z", label: [32, 23.6] },
  { key: "left", d: "M15 23 32 33 32 54 15 44Z", label: [23.5, 39.6] },
  { key: "right", d: "M32 33 49 23 49 44 32 54Z", label: [40.5, 39.6] },
] as const;

export function ServicesCube({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  // walk the faces slowly until someone points at one
  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % FACES.length), 2600);
    return () => clearInterval(id);
  }, [touched]);

  const pick = (i: number) => {
    setTouched(true);
    setActive(i);
  };

  return (
    <div className={s.faces}>
      <div className={s.facesCube} data-cube-stop="faces" data-active={active}>
        <svg viewBox="8 8 48 52" aria-hidden="true">
          {FACES.map((f, i) => (
            <g key={f.key} className={`${s.face} ${s[`face_${f.key}`]} ${active === i ? s.faceOn : ""}`} onMouseEnter={() => pick(i)} onClick={() => pick(i)}>
              <path d={f.d} />
              <text x={f.label[0]} y={f.label[1]} textAnchor="middle">
                {i + 1}
              </text>
            </g>
          ))}
          <circle cx="32" cy="25.4" r="1.9" className={s.facesDot} style={{ opacity: active === 0 ? 0 : 1 }} />
          <circle cx="49" cy="15.4" r="2.2" fill="#E0B94A" stroke="#3A2A12" strokeWidth="0.8" />
        </svg>
      </div>
      <ol className={s.faceList}>
        {services.map((sv, i) => (
          <li key={sv.title} className={active === i ? s.faceRowOn : undefined} onMouseEnter={() => pick(i)} onFocus={() => pick(i)} tabIndex={0}>
            <span className={`${s.swatch} ${s[`sw_${FACES[i].key}`]}`}>{i + 1}</span>
            <div>
              <h3>{sv.title}</h3>
              <p>{sv.description}</p>
              <ul>
                {sv.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two j strokes slide together into the cube once the section scrolls into view. */
export function TwoJs() {
  const ref = useRef<HTMLDivElement>(null);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setJoined(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(() => setJoined(true), 350);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${s.twoJs} ${joined ? s.joined : ""}`}>
      <span className={s.jjTwoSpot} data-cube-stop="twojs" aria-hidden="true" />
      <svg viewBox="-6 6 76 58" aria-hidden="true">
        <g className={s.jsEdges}>
          <path d="M32 13 49 23 32 33 15 23Z" fill="#F4E2A1" />
          <path d="M15 23V44" />
        </g>
        <g className={s.jSr}>
          <path d="M32 33V54L15 44" />
          <circle cx="32" cy="25.4" r="2.6" />
        </g>
        <g className={s.jJr}>
          <path d="M49 23V44L32 54" />
          <circle cx="49" cy="15.4" r="2.8" className={s.jJrDot} />
        </g>
      </svg>
      <div className={s.jsLabels}>
        <span className={s.lSplit}>ju</span>
        <span className={s.lJoined}>Julius II</span>
        <span className={s.lSplit}>ju</span>
      </div>
    </div>
  );
}
