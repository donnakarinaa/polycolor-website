"use client";

import Image from "next/image";
import { useState } from "react";
import { COMPANY_VIDEO_EMBED_URL } from "@/lib/site";

type VideoFrameProps = { title: string; playLabel: string };

/**
 * Company profile video. Shows the Figma thumbnail and play button first,
 * then swaps in the Google Drive player (16:9) when the visitor clicks play,
 * so the Drive iframe only loads when it is wanted.
 */
export function VideoFrame({ title, playLabel }: VideoFrameProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {playing ? (
        <iframe
          src={COMPANY_VIDEO_EMBED_URL}
          title={title}
          className="absolute inset-0 size-full border-0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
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
            onClick={() => setPlaying(true)}
            aria-label={playLabel}
            className="group absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/85 pl-[6%] pr-[4%] transition-[scale,background-color] hover:scale-105 hover:bg-white/10 md:size-[89px] md:pl-[20.5px] md:pr-[17.5px]"
          >
            <Image src="/icons/play.svg" alt="" width={51} height={51} unoptimized className="size-9 max-w-none shrink-0 md:size-[51px]" />
          </button>
        </>
      )}
    </div>
  );
}
