"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { mainMenuItems } from "@/lib/menu-items";
import { portfolioData } from "@/lib/portfolio-data";
import { ui } from "@/lib/ui-es";

const CLIP_SHAPES = [
  (w: number, h: number) =>
    `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`,
  (w: number, h: number) =>
    `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`,
  (w: number, h: number) =>
    `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`,
  (w: number, h: number) =>
    `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`,
  (w: number, h: number) =>
    `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`,
];

export function P3MenuOverlay() {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activate = useCallback((idx: number) => {
    setActive(idx);
    setAnimKey((k) => k + 1);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      router.push(href);
    },
    [router],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const delay = reducedMotion ? 0 : 1000;
    const t = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(t);
  }, [reducedMotion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") activate(Math.max(0, active - 1));
      if (e.key === "ArrowDown")
        activate(Math.min(mainMenuItems.length - 1, active + 1));
      if (e.key === "Enter") navigate(mainMenuItems[active].href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activate, navigate]);

  const [line1, line2] = portfolioData.nameTagLines;

  return (
    <div className="p3-overlay">
      <div className="p3-name-tag" aria-hidden>
        <span>{line1}</span>
        <span>{line2}</span>
      </div>
      <div className="p3-stripe" />
      <div className="p3-stripe2" />

      <nav className="p3-menu-nav" aria-label={ui.menu.ariaLabel}>
        {mainMenuItems.map((item, i) => {
          const isActive = active === i;
          const dist = Math.abs(i - active);
          const opacity = isActive ? 1 : Math.max(0.5, 1 - dist * 0.2);
          const estW = item.label.length * item.fontSize * 0.6 + 80;
          const estH = item.fontSize * 0.94;
          const clipFn = CLIP_SHAPES[i] ?? CLIP_SHAPES[0];

          return (
            <button
              key={item.id}
              type="button"
              className={`p3-row ${isActive ? "active" : ""} ${mounted ? "mounted" : ""}`}
              style={{
                marginRight: item.offsetX,
                marginTop: item.offsetY,
                transitionDelay: mounted ? `${i * 80}ms` : "0ms",
              }}
              onClick={() => navigate(item.href)}
              onMouseEnter={() => activate(i)}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="p3-glow" />
              <div
                className="p3-skew-wrap"
                style={{
                  transform: `skewX(${item.skew}deg) skewY(${item.skewY}deg)`,
                }}
              >
                <div
                  key={isActive ? `pop-${i}-${animKey}` : `idle-${i}`}
                  className={`p3-shadow-tri${isActive ? " pop" : ""}`}
                  style={{
                    width: estW,
                    height: estH,
                    clipPath: clipFn(estW, estH),
                  }}
                />
                <div
                  className="p3-highlight"
                  style={{
                    width: estW,
                    height: estH,
                    clipPath: clipFn(estW, estH),
                    transform: `translateY(-50%) scaleX(${isActive ? 1 : 0})`,
                  }}
                />
                <div className="p3-label-wrap" style={{ opacity }}>
                  <span
                    className="p3-label-base p3-label-dark"
                    style={{ fontSize: item.fontSize }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="p3-label-base p3-label-bright"
                    style={{
                      fontSize: item.fontSize,
                      clipPath: clipFn(estW, estH),
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      <div className={`p3-hint ${mounted ? "mounted" : ""}`}>
        <div className="p3-hint-row">
          <span className="p3-hint-key">↑↓</span>
          <span>{ui.menu.navigate}</span>
        </div>
        <div className="p3-hint-row">
          <span className="p3-hint-key">↵</span>
          <span>{ui.menu.confirm}</span>
        </div>
      </div>
    </div>
  );
}
