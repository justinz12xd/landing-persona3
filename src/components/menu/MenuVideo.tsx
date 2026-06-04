"use client";

import { useCallback, useEffect, useRef } from "react";

type MenuVideoProps = {
  src: string;
  /** Reproduce una vez y congela en el último frame (menú principal). */
  freezeOnEnd?: boolean;
  /** Loop en subpáginas. */
  loop?: boolean;
  className?: string;
};

export function MenuVideo({
  src,
  freezeOnEnd = false,
  loop = true,
  className,
}: MenuVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const freezeOnLastFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.max(0, video.duration - 0.04);
    video.pause();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.loop = loop && !freezeOnEnd;
    video.muted = true;
    video.playsInline = true;

    if (freezeOnEnd) {
      const playIntro = () => {
        video.currentTime = 0;
        void video.play().catch(() => {});
      };
      playIntro();
      video.addEventListener("ended", freezeOnLastFrame);
      return () => video.removeEventListener("ended", freezeOnLastFrame);
    }

    void video.play().catch(() => {});
  }, [src, freezeOnEnd, loop, freezeOnLastFrame]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      muted
      playsInline
      loop={loop && !freezeOnEnd}
      className={className}
      aria-hidden
    />
  );
}
