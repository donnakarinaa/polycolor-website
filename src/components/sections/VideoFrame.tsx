"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/** Company video with the Figma thumbnail and play button until it is started. */
export function VideoFrame() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => videoRef.current?.play().catch(() => {}));
  };

  return (
    <div className="relative aspect-[1029/638] w-full overflow-hidden bg-black">
      {playing ? (
        <video
          ref={videoRef}
          className="absolute inset-0 size-full object-contain"
          src="/videos/hero.mp4"
          controls
          playsInline
        />
      ) : (
        <>
          <Image
            src="/images/video-thumbnail.png"
            alt=""
            fill
            sizes="(min-width: 1093px) 1029px, 100vw"
            className="object-contain"
          />
          <div className="absolute inset-0 bg-black/57" />
          <button
            type="button"
            onClick={play}
            aria-label="Play company video"
            className="group absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/85 pl-[6%] pr-[4%] transition-[scale,background-color] hover:scale-105 hover:bg-white/10 md:size-[89px] md:pl-[20.5px] md:pr-[17.5px]"
          >
            <Image src="/icons/play.svg" alt="" width={51} height={51} unoptimized className="size-9 max-w-none shrink-0 md:size-[51px]" />
          </button>
        </>
      )}
    </div>
  );
}
