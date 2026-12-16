"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

export type HeroVideoProps = {
  /** Video file, e.g. "/videos/hero.mp4". Leave empty to show the brand placeholder. */
  src?: string;
  /** Still image shown while the video loads, and in place of it with reduced motion. */
  poster?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
};

/**
 * Background video for a page hero. Holds on the poster frame when reduced motion is on.
 * With no `src` it falls back to the poster, or to a brand gradient if there is no poster either.
 */
export function HeroVideo({
  src = "/videos/hero.mp4",
  poster = "/images/hero-poster.jpg",
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduce) {
      video.pause();
    } else if (autoPlay) {
      video.play().catch(() => {});
    }
  }, [reduce, autoPlay]);

  if (!src) {
    return (
      <div
        aria-hidden
        className="absolute inset-0 bg-(image:--gradient-cta) bg-cover bg-center"
        style={poster ? { backgroundImage: `url(${poster})` } : undefined}
      />
    );
  }

  return (
    <video
      ref={ref}
      className="absolute inset-0 size-full object-cover"
      src={src}
      poster={poster}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      autoPlay={autoPlay}
      preload="auto"
      aria-hidden
      tabIndex={-1}
    />
  );
}
