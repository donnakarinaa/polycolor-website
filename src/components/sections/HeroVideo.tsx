"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Muted looping background video. Holds on the poster frame when reduced motion is on. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduce) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [reduce]);

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover"
      src="/videos/hero.mp4"
      poster="/images/hero-poster.jpg"
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-hidden
      tabIndex={-1}
    />
  );
}
