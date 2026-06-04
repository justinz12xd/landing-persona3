"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const SHARD_COUNT = 18;

export function FloatingShards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const shards = container.querySelectorAll<HTMLElement>(".p3-shard");
    const tweens = Array.from(shards).map((shard, i) =>
      gsap.to(shard, {
        y: `+=${20 + (i % 5) * 12}`,
        x: `+=${(i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 6)}`,
        rotation: `+=${(i % 3) * 15 - 10}`,
        duration: 2.5 + (i % 4) * 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.12,
      }),
    );

    return () => tweens.forEach((t) => t.kill());
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
      aria-hidden
    >
      {Array.from({ length: SHARD_COUNT }).map((_, i) => (
        <span
          key={i}
          className="p3-shard absolute block bg-p3-bright/30"
          style={{
            left: `${(i * 17 + 5) % 95}%`,
            top: `${(i * 23 + 8) % 88}%`,
            width: `${8 + (i % 4) * 4}px`,
            height: `${3 + (i % 3) * 2}px`,
            transform: `rotate(${-25 + i * 14}deg) skewX(-12deg)`,
          }}
        />
      ))}
    </div>
  );
}
