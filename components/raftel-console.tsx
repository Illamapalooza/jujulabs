"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { TOWN_BUILDINGS } from "@/lib/raftel-tokens";
import { CubeIcon } from "@/components/brand";
import s from "./raftel-console.module.css";

// The game only loads when the console opens.
const RaftelTownCanvas = dynamic(
  () => import("@/components/raftel-town-canvas").then((m) => m.RaftelTownCanvas),
  { ssr: false, loading: () => null },
);

const BOOT_LINES = [
  "RAFTEL OS 1.0",
  "Mounting Raftel Town",
  "Waking the Workshop agents",
  "Opening the Client Hall",
  "Ready",
];

// Old Raftel page anchors → sections on the studio home
const ANCHOR_MAP: Record<string, string> = { "#about": "top", "#lab": "products" };

type Phase = "closed" | "opening" | "booting" | "ready" | "closing";

/**
 * Opens from any element with `data-open-raftel` (or the #raftel hash) and plays Raftel Town inside a console.
 */
export function RaftelConsole() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [bootStep, setBootStep] = useState(0);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const open = useCallback(() => {
    clearTimers();
    lastFocus.current = document.activeElement as HTMLElement | null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setBootStep(0);
    if (reduce) {
      setPhase("ready");
      return;
    }
    setPhase("opening");
    timers.current.push(window.setTimeout(() => setPhase("booting"), 520));
    BOOT_LINES.forEach((_, i) => {
      timers.current.push(window.setTimeout(() => setBootStep(i + 1), 640 + i * 260));
    });
    timers.current.push(window.setTimeout(() => setPhase("ready"), 640 + BOOT_LINES.length * 260 + 250));
  }, []);

  const close = useCallback((then?: () => void) => {
    clearTimers();
    setPhase("closing");
    timers.current.push(
      window.setTimeout(() => {
        setPhase("closed");
        if (history.replaceState && location.hash === "#raftel") {
          history.replaceState(null, "", location.pathname);
        }
        lastFocus.current?.focus?.();
        then?.();
      }, 320),
    );
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const id = ANCHOR_MAP[href] ?? href.replace(/^#/, "");
      close(() => {
        if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      });
    },
    [close],
  );

  // Triggers + deep link
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.("[data-open-raftel]");
      if (el) {
        e.preventDefault();
        open();
      }
    };
    document.addEventListener("click", onClick);
    if (location.hash === "#raftel") open();
    return () => {
      document.removeEventListener("click", onClick);
      clearTimers();
    };
  }, [open]);

  // While open: Esc closes, page doesn't scroll, focus moves into the console
  useEffect(() => {
    if (phase === "closed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [phase === "closed", close]); // eslint-disable-line react-hooks/exhaustive-deps

  if (phase === "closed") return null;

  const shellState = phase === "closing" ? s.out : phase === "opening" ? s.opening : s.in;

  return (
    <div className={`${s.overlay} ${phase === "closing" ? s.overlayOut : ""}`} onClick={() => close()} role="presentation">
      <div
        className={`${s.shell} ${shellState}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="raftel-console-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={s.top}>
          <span className={s.brand}>
            <CubeIcon size={24} />
            <span id="raftel-console-title">Raftel Town OS</span>
          </span>
          <span className={s.led} aria-hidden="true" />
          <button ref={closeBtn} type="button" className={s.close} onClick={() => close()}>
            Close <kbd>Esc</kbd>
          </button>
        </div>

        <div className={s.body}>
          <div className={s.screen}>
            {phase !== "ready" && (
              <div className={`${s.boot} ${phase === "opening" ? s.power : ""}`} aria-live="polite">
                {BOOT_LINES.slice(0, bootStep).map((l, i) => (
                  <p key={l}>
                    <span className={s.prompt}>&gt;</span> {l}
                    {i < bootStep - 1 || i === BOOT_LINES.length - 1 ? <span className={s.ok}> ok</span> : <span className={s.cursor} />}
                  </p>
                ))}
              </div>
            )}
            {(phase === "ready" || phase === "closing") && (
              <div className={s.game}>
                <RaftelTownCanvas consoleMode onNavigate={navigate} />
              </div>
            )}
          </div>

          <aside className={s.info}>
            <h2>What is Raftel Town?</h2>
            <p>
              Raftel Town is the interactive face of the Personal OS I run every day. In my own setup it&apos;s a live
              office: background agents work in the Workshop, client projects sit in the Client Hall, and a Gazette
              prints each morning.
            </p>
            <p>This public version is a walkable tour of my work. Visit a building to learn more:</p>
            <ul className={s.buildings}>
              {TOWN_BUILDINGS.map((b) => (
                <li key={b.id}>
                  <i style={{ background: b.accent }} aria-hidden="true" />
                  <span>
                    <b>{b.title}</b>
                    {b.subtitle.replaceAll(" · ", ", ")}
                  </span>
                </li>
              ))}
            </ul>
            <p className={s.controls}>
              <b>Controls</b> Move with WASD or the arrow keys, hold Shift to run, or click to walk. Press Space near a
              building to talk.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
