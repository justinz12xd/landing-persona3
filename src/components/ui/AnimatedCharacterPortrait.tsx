"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

type AnimatedCharacterPortraitProps = {
  src: string;
  alt?: string;
  upsideDown?: boolean;
  className?: string;
  idleFloat?: boolean;
  size?: "intro" | "hero";
};

export function AnimatedCharacterPortrait({
  src,
  alt = "",
  upsideDown = false,
  className = "",
  idleFloat = true,
  size = "hero",
}: AnimatedCharacterPortraitProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!idleFloat || !imgWrapRef.current) return;

    const tween = gsap.to(imgWrapRef.current, {
      y: upsideDown ? -12 : 14,
      rotation: upsideDown ? 182 : 2,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      tween.kill();
    };
  }, [idleFloat, upsideDown]);

  const sizeClass =
    size === "hero"
      ? "h-[min(72vh,520px)] w-[min(42vw,280px)]"
      : "h-[min(58vh,440px)] w-[min(50vw,320px)]";

  return (
    <div
      ref={wrapRef}
      className={`relative ${sizeClass} ${className}`}
      data-portrait-wrap
    >
      <div
        ref={imgWrapRef}
        className={`relative h-full w-full ${upsideDown ? "rotate-180" : ""}`}
        style={{ transformOrigin: "center center" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain drop-shadow-[4px_8px_0_rgba(0,0,0,0.85)]"
          priority={size === "hero"}
          sizes={size === "hero" ? "280px" : "320px"}
        />
      </div>
    </div>
  );
}
