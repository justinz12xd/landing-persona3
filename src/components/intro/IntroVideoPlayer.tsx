"use client";

import { forwardRef, useCallback, useState } from "react";
import Image from "next/image";
import type { IntroCutAsset } from "@/lib/intro-sequence";

type IntroVideoPlayerProps = {
  asset: Extract<IntroCutAsset, { type: "video" }>;
  className?: string;
};

export const IntroVideoPlayer = forwardRef<HTMLVideoElement, IntroVideoPlayerProps>(
  function IntroVideoPlayer({ asset, className = "" }, ref) {
    const [failed, setFailed] = useState(false);
    const fallback = asset.fallbackSrc;

    const handleError = useCallback(() => {
      setFailed(true);
    }, []);

    if (failed && fallback) {
      return (
        <div
          className={`relative h-[min(58vh,440px)] w-[min(70vw,480px)] ${className}`}
        >
          <Image
            src={fallback}
            alt=""
            fill
            className="object-contain"
            priority
          />
        </div>
      );
    }

    return (
      <video
        ref={ref}
        className={`h-[min(58vh,440px)] w-[min(70vw,480px)] object-contain drop-shadow-[0_0_50px_rgba(94,200,242,0.45)] ${className}`}
        src={asset.src}
        poster={asset.poster}
        muted={asset.muted !== false}
        loop={asset.loop ?? false}
        playsInline
        preload="auto"
        onError={handleError}
      />
    );
  },
);
