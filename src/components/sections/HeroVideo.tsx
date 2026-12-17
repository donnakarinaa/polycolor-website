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
 * the visitor prefers reduced motion. With `startAt`, playback begins at that
 * second and every loop returns to it rather than to 0.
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
  startAt = 0,
  className = "",
}: HeroVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState(false);
  /** The second each loop restarts from: startAt, or 0 when the file is too short for it. */
  const loopStart = useRef(0);
  // With an offset, looping is done by hand so it returns to startAt instead of 0.
  const customLoop = loop && startAt > 0;

  // Once the duration is known, jump to startAt (or stay at 0 if the file is shorter).
  useEffect(() => {
    const video = ref.current;
    if (!video || startAt <= 0) return;
    const seekToStart = () => {
      const { duration } = video;
      loopStart.current = Number.isFinite(duration) && duration > startAt + 0.5 ? startAt : 0;
      if (video.currentTime < loopStart.current) video.currentTime = loopStart.current;
    };
    // Metadata may already be in before hydration.
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) seekToStart();
    video.addEventListener("loadedmetadata", seekToStart);
    return () => video.removeEventListener("loadedmetadata", seekToStart);
  }, [startAt, src]);

  const restart = (video: HTMLVideoElement) => {
    video.currentTime = loopStart.current;
    if (!reduce) video.play().catch(() => {});
  };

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
      loop={loop && !customLoop}
      playsInline={playsInline}
      autoPlay={autoPlay && !reduce}
      preload={preload}
      onError={() => setFailed(true)}
      onEnded={customLoop ? (e) => restart(e.currentTarget) : undefined}
      // Jump back just before the last frame so the loop has no black flash.
      onTimeUpdate={
        customLoop
          ? (e) => {
              const v = e.currentTarget;
              if (Number.isFinite(v.duration) && v.currentTime >= v.duration - 0.15) restart(v);
            }
          : undefined
      }
      aria-hidden
      tabIndex={-1}
    >
      {/* The #t fragment makes the first frame drawn already the startAt frame. */}
      <source src={startAt > 0 ? `${src}#t=${startAt}` : src} type={type} onError={() => setFailed(true)} />
    </video>
  );
}
