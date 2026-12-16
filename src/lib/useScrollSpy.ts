"use client";

import { useEffect, useState } from "react";

/** A section counts as current once its top passes this share of the viewport height. */
const LINE = 0.4;

/**
 * Returns the id of the last section whose top has scrolled above the 40%
 * line of the viewport, or null while the reader is still above the first
 * one, so in-page navigation can highlight where the reader is.
 */
export function useScrollSpy(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (!enabled) return;
    const list = key.split("|");
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * LINE;
      let current: string | null = null;
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom the last section may never reach the line: count it as current.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom && current) current = list[list.length - 1];
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    onScroll(); // first measurement on the next frame
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [key, enabled]);

  return active;
}
