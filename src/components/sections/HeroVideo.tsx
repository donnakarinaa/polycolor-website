"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { HeroVideoSource } from "@/lib/media";

type HeroVideoProps = HeroVideoSource & {
  preload?: "auto" | "metadata" | "none";
  className?: string;
};

/** Brand gradient and supergraphic shown when a page has no video or poster yet. */
function HeroPlaceholder() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-(image:--gradient-cta)">
      <div className="absolute -right-[10%] top-[-20%] h-[140%] w-[80%] opacity-40">
        <Image src="/images/cta-supergraphic.png" alt="" fill sizes="80vw" className="object-cover" />
      </div>
    </div>
  );
}

/**
 * Decorative background video for hero banners. Every playback option is a
 * prop, with the defaults a background video needs (muted, looping, inline
 * autoplay). Falls back to the poster, then to a branded placeholder, when
 * there is no source or the file fails to load. Holds on the poster frame when
 * the visitor prefers reduced motion.
 */
export function HeroVideo({
  src,
  poster,
  type = "video/mp4",
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
  preload = "auto",
  className = "",
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !autoPlay) return;
    if (reduce) video.pause();
    else video.play().catch(() => {});
  }, [reduce, autoPlay, src]);

  if (!src || failed) {
    return poster ? (
      <Image src={poster} alt="" fill preload sizes="100vw" className={`object-cover ${className}`} />
    ) : (
      <HeroPlaceholder />
    );
  }

  return (
    <video
      key={src}
      ref={ref}
      className={`absolute inset-0 size-full object-cover ${className}`}
      poster={poster}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      autoPlay={autoPlay && !reduce}
      preload={preload}
      onError={() => setFailed(true)}
      aria-hidden
      tabIndex={-1}
    >
      <source src={src} type={type} onError={() => setFailed(true)} />
    </video>
  );
}
