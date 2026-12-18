"use client";

import { useEffect, useState, type CSSProperties } from "react";

/**
 * First-visit loading screen, ported from the "Polycolor — Loading Screen" artifact:
 * a drifting blue/teal gradient that morphs between two brand states while the
 * taglines cross-fade under the logo and a thin bar fills.
 *
 * It always plays one clean cycle, screen 1 → screen 2 → back to screen 1, each
 * screen settling fully before the next morph, and leaves only once that cycle is
 * done and the page underneath has finished loading.
 *
 * It plays once per browser session. The markup is in the server HTML so it covers
 * the page from the first paint; LOADER_SEEN_SCRIPT (run in <head>) hides it before
 * paint on later page loads, refreshes and page changes in the same session.
 */

const STORAGE_KEY = "pc-loader-seen";
const SEEN_CLASS = "pc-loader-seen";

/** Inline <head> script: hide the loader before first paint once it has played this session. */
export const LOADER_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${STORAGE_KEY}"))document.documentElement.classList.add("${SEEN_CLASS}")}catch(e){}`;

/** The cycle: which message (and its theme) is on screen in each phase. */
const SEQUENCE = [0, 1, 0] as const;
/** Time per phase: the 2400ms morph plus a moment to read the line (ms). */
const PHASE = 3000;
/** The bar fills over the whole cycle. */
const DURATION = PHASE * SEQUENCE.length;
/** Pauses around the exit (ms), as in the artifact. */
const HOLD_AFTER_COMPLETE = 500;
const TEXT_OUT = 420;
const TEXT_IN = 620;
const EXIT = 900;

type Blob = { x: number; y: number; s: number; c: string };

/** One Figma frame each. Blobs share an index across themes, so they morph. x/y in vw/vh, s in vmax. */
const THEMES: { bg: string; blobs: Blob[] }[] = [
  {
    // "Commitment To Quality and Precision": bright, airy, teal and a white glow
    bg: "#4a8bea",
    blobs: [
      { x: 4, y: 4, s: 70, c: "#86dcfa" },
      { x: -4, y: 74, s: 92, c: "#5fdcb4" },
      { x: 30, y: 102, s: 55, c: "#ffffff" },
      { x: 60, y: 36, s: 72, c: "#3b80f0" },
      { x: 102, y: -2, s: 55, c: "#6fe3c6" },
      { x: 102, y: 104, s: 58, c: "#13307f" },
      { x: 86, y: 46, s: 50, c: "#5aa8f5" },
    ],
  },
  {
    // "Integrity, Honesty and Reliability": deep royal blue, cyan from the left
    bg: "#1c3f98",
    blobs: [
      { x: 4, y: 4, s: 60, c: "#3f8199" },
      { x: -8, y: 78, s: 100, c: "#6fd4f8" },
      { x: 26, y: 52, s: 52, c: "#4c8ff2" },
      { x: 44, y: 8, s: 70, c: "#0e2466" },
      { x: 102, y: -4, s: 52, c: "#3f86bd" },
      { x: 96, y: 96, s: 60, c: "#1b3f97" },
      { x: 80, y: 50, s: 62, c: "#1d419a" },
    ],
  },
];

/** Per-blob drift (direction, duration, phase) so the motion stays organic. */
const DRIFT = [
  { dx: "9%", dy: "7%", dur: 21, delay: -3 },
  { dx: "7%", dy: "-9%", dur: 26, delay: -11 },
  { dx: "-10%", dy: "-6%", dur: 19, delay: -6 },
  { dx: "-8%", dy: "8%", dur: 28, delay: -14 },
  { dx: "-7%", dy: "9%", dur: 23, delay: -2 },
  { dx: "-9%", dy: "-7%", dur: 25, delay: -9 },
  { dx: "6%", dy: "10%", dur: 20, delay: -16 },
];

/** Eased, slightly organic progress. */
const ease = (t: number) => 1 - Math.pow(1 - t, 1.6);

export function LoadingScreen({ messages, label }: { messages: readonly string[]; label: string }) {
  const [show, setShow] = useState(true);
  const [progress, setProgress] = useState(0);
  /** Message on screen, and the one fading out. */
  const [text, setText] = useState({ current: 0, leaving: -1, entered: false });
  /** Cycle finished and the page has loaded: time to leave. */
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState(false);

  const theme = THEMES[text.current % THEMES.length];

  // Decide once, on mount: skip if it has already played this session.
  useEffect(() => {
    // The head script marks a session that has already seen it. (Only that class is
    // checked, not sessionStorage, so a second mount in development replays rather than vanishing.)
    if (document.documentElement.classList.contains(SEEN_CLASS)) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage blocked: play it, it just may play again.
    }

    const timers: number[] = [];
    let frame = 0;
    let start = 0;
    let shown: number = SEQUENCE[0];
    const tick = (now: number) => {
      start ||= now;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / DURATION);
      setProgress(ease(t));
      // Phase by time, so every screen gets the same time to settle.
      const phase = Math.min(SEQUENCE.length - 1, Math.floor(elapsed / PHASE));
      const next = Math.min(messages.length - 1, SEQUENCE[phase]);
      // Sequential text cross-fade: the old line leaves, then the new one comes in.
      if (next !== shown) {
        const leaving = shown;
        shown = next;
        setText({ current: next, leaving, entered: false });
        timers.push(window.setTimeout(() => setText((v) => ({ ...v, entered: true })), TEXT_OUT * 0.85));
        timers.push(window.setTimeout(() => setText((v) => ({ ...v, leaving: -1 })), TEXT_OUT + 50));
      }
      if (t < 1) frame = requestAnimationFrame(tick);
      else whenLoaded(() => setReady(true));
    };
    // Waits for the page's images, video posters and fonts before the exit.
    const onLoad: Array<() => void> = [];
    const whenLoaded = (fn: () => void) => {
      if (document.readyState === "complete") return fn();
      onLoad.push(fn);
      window.addEventListener("load", fn, { once: true });
    };
    frame = requestAnimationFrame(tick);
    timers.push(window.setTimeout(() => setText((v) => ({ ...v, entered: true })), 50));
    return () => {
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      onLoad.forEach((fn) => window.removeEventListener("load", fn));
    };
  }, [messages.length]);

  // Cycle done and page loaded: rest a moment, fade out, then leave the DOM.
  useEffect(() => {
    if (!ready) return;
    const exit = window.setTimeout(() => setDone(true), HOLD_AFTER_COMPLETE + TEXT_IN);
    const remove = window.setTimeout(() => setShow(false), HOLD_AFTER_COMPLETE + TEXT_IN + EXIT);
    return () => {
      window.clearTimeout(exit);
      window.clearTimeout(remove);
    };
  }, [ready]);

  if (!show) return null;

  return (
    <div
      className={`pc-loader${done ? " is-done" : ""}`}
      role="status"
      aria-label={label}
      style={{ "--pc-bg": theme.bg } as CSSProperties}
    >
      <div className="pc-field" aria-hidden>
        {DRIFT.map((d, i) => {
          const b = theme.blobs[i];
          return (
            <div key={i} className="pc-blob" style={{ "--x": b.x, "--y": b.y, "--s": b.s } as CSSProperties}>
              <i
                style={
                  { "--pc-c": b.c, "--dx": d.dx, "--dy": d.dy, "--dur": `${d.dur}s`, "--delay": `${d.delay}s` } as CSSProperties
                }
              />
            </div>
          );
        })}
      </div>
      <div className="pc-grain" aria-hidden />
      <div className="pc-content">
        {/* eslint-disable-next-line @next/next/no-img-element -- must paint with the first HTML, before hydration */}
        <img className="pc-logo" src="/images/logo-loader.png" width={384} height={402} alt="Polycolor" />
        <div className="pc-msg" aria-live="polite">
          {messages.map((message, i) => (
            <span
              key={message}
              aria-hidden={i !== text.current}
              className={i === text.current && text.entered ? "is-in" : i === text.leaving ? "is-out" : undefined}
            >
              {message}
            </span>
          ))}
        </div>
        <div
          className="pc-progress"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <b style={{ "--p": progress.toFixed(4) } as CSSProperties} />
        </div>
      </div>
    </div>
  );
}
