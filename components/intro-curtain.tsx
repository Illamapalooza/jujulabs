"use client";

/**
 * Full-viewport opening for the studio home, told with the brand's own meaning
 * (Projects/Jujulabs/Brand.md): a dot inside the box, a dot outside it, the box tilts into the
 * cube of two j's, then the cube flies into the hero.
 *
 * Plays once per browser session. Skipped for reduced motion. `?intro` in the URL forces a replay.
 * The boot script runs before first paint so returning visitors never see a flash of the curtain.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { Wordmark } from "./brand";
import s from "./intro.module.css";

const SEEN_KEY = "jl-intro-seen";
const PLAY_MS = 5300;
const LAND_MS = 950;

const bootScript = `(function(){var d=document.documentElement;try{var f=/[?&]intro\\b/.test(location.search),r=matchMedia('(prefers-reduced-motion: reduce)').matches,seen=sessionStorage.getItem('${SEEN_KEY}');d.setAttribute('data-intro',(f||(!seen&&!r))?'on':'off');if(d.getAttribute('data-intro')==='on'){history.scrollRestoration='manual';scrollTo(0,0);}}catch(e){d.setAttribute('data-intro','off');}})();`;

type Phase = "play" | "land" | "gone";

export function IntroCurtain() {
  const [phase, setPhase] = useState<Phase>("play");
  const [skipped, setSkipped] = useState(false);
  const cubeRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  const finish = useCallback(() => {
    document.documentElement.setAttribute("data-intro", "done");
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    setPhase("gone");
  }, []);

  const land = useCallback(() => {
    timers.current.forEach(clearTimeout);
    const cube = cubeRef.current;
    const target = document.querySelector<HTMLElement>("[data-intro-target]");
    if (cube && target) {
      const from = cube.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const onScreen = to.top < window.innerHeight && to.bottom > 0 && to.width > 0;
      if (onScreen) {
        cube.style.setProperty("--tx", `${to.left - from.left}px`);
        cube.style.setProperty("--ty", `${to.top - from.top}px`);
        cube.style.setProperty("--sc", `${to.width / from.width}`);
      }
    }
    setPhase("land");
    timers.current = [window.setTimeout(finish, LAND_MS)];
  }, [finish]);

  useEffect(() => {
    if (document.documentElement.getAttribute("data-intro") !== "on") {
      setPhase("gone");
      return;
    }
    timers.current = [window.setTimeout(land, PLAY_MS)];
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        setSkipped(true);
        land();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [land]);

  const skip = () => {
    if (phase !== "play") return;
    setSkipped(true);
    land();
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      {phase !== "gone" && (
        <div
          className={`${s.curtain} ${phase === "land" ? s.landing : ""} ${skipped ? s.skipped : ""}`}
          onClick={skip}
          role="presentation"
        >
          <div className={s.grid} aria-hidden="true" />
          <div className={s.stage}>
            <div ref={cubeRef} className={s.cube}>
              <svg viewBox="0 0 64 64" className={s.svg} aria-hidden="true">
                {/* butter top face, only shows as the cube lands on the cream page */}
                <path className={s.face} d="M32 13 49 23 32 33 15 23Z" />
                {/* the box: a square whose six points tilt into the cube's outline */}
                <path className={s.box} pathLength={100} d="M16 20 L32 20 L48 20 L48 52 L32 52 L16 52 Z">
                  <animate
                    attributeName="d"
                    begin="3.05s"
                    dur="0.75s"
                    fill="freeze"
                    calcMode="spline"
                    keyTimes="0;1"
                    keySplines="0.2 0.7 0.2 1"
                    values="M16 20 L32 20 L48 20 L48 52 L32 52 L16 52 Z;M15 23 L32 13 L49 23 L49 44 L32 54 L15 44 Z"
                  />
                </path>
                <path className={s.boxFinal} d="M15 23 L32 13 L49 23 L49 44 L32 54 L15 44 Z" />
                <path className={s.inner} pathLength={100} d="M15 23 32 33 49 23" />
                <path className={s.jOne} pathLength={100} d="M32 33V54L15 44" />
                <path className={s.jTwo} pathLength={100} d="M49 23V44L32 54" />
                <g className={s.dotIn}>
                  <circle cx="32" cy="25.4" r="2.8" />
                </g>
                <g className={s.dotOut}>
                  <circle cx="49" cy="15.4" r="2.8" />
                </g>
              </svg>
            </div>
            <div className={s.lines} aria-live="polite">
              <p className={s.l1}>Think inside the box.</p>
              <p className={s.l2}>Then step outside it.</p>
              <p className={s.l3}>Then build what&apos;s next.</p>
            </div>
            <div className={s.mark}>
              <Wordmark dotColor="#F4E2A1" />
            </div>
          </div>
          <button type="button" className={s.skip} onClick={skip}>
            Skip intro
          </button>
        </div>
      )}
    </>
  );
}
