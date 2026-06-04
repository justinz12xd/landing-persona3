"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { menuHeroAsset } from "@/lib/intro-sequence";

export function MenuHeroMedia() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [useFallback, setUseFallback] = useState(false);

  const isVideo = menuHeroAsset.type === "video";

  useEffect(() => {
    if (!wrapRef.current || isVideo) return;

    const tween = gsap.to(wrapRef.current, {
      y: -12,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    return () => {
      tween.kill();
    };
  }, [isVideo]);

  useEffect(() => {
    if (!isVideo || !videoRef.current || useFallback) return;
    const v = videoRef.current;
    v.play().catch(() => setUseFallback(true));
  }, [isVideo, useFallback]);

  const onVideoError = useCallback(() => setUseFallback(true), []);

  if (isVideo && !useFallback) {
    const asset = menuHeroAsset;
    return (
      <div
        ref={wrapRef}
        className="relative h-[min(72vh,520px)] w-[min(42vw,280px)] rotate-180"
      >
        <video
          ref={videoRef}
          className="h-full w-full object-contain drop-shadow-[4px_8px_0_rgba(0,0,0,0.85)]"
          src={asset.src}
          poster={"poster" in asset ? asset.poster : undefined}
          muted
          loop
          playsInline
          preload="auto"
          onError={onVideoError}
        />
      </div>
    );
  }

  const src =
    isVideo && "fallbackSrc" in menuHeroAsset
      ? (menuHeroAsset.fallbackSrc ?? "/characters/hero-portrait.svg")
      : menuHeroAsset.src;

  return (
    <div
      ref={wrapRef}
      className="relative h-[min(72vh,520px)] w-[min(42vw,280px)] rotate-180"
    >
      <Image
        src={src}
        alt=""
        fill
        className="object-contain drop-shadow-[4px_8px_0_rgba(0,0,0,0.85)]"
        priority
        sizes="280px"
      />
    </div>
  );
}
