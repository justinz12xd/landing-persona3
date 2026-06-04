"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { portfolioData } from "@/lib/portfolio-data";
import { ui } from "@/lib/ui-es";
import { introSequence } from "@/lib/intro-sequence";
import {
  buildIntroTimeline,
  splitTitleToChars,
  type IntroElements,
} from "@/lib/intro-timeline";
import { SkipButton } from "@/components/ui/SkipButton";
import { IntroBackground } from "@/components/intro/IntroBackground";
import { IntroMediaCut } from "@/components/intro/IntroMediaCut";
import { IntroUiPanel } from "@/components/intro/IntroUiPanel";
import { FloatingShards } from "@/components/ui/FloatingShards";
import { BlurredSceneBg } from "@/components/ui/BlurredSceneBg";

type PersonaIntroProps = {
  onComplete: () => void;
};

export function PersonaIntro({ onComplete }: PersonaIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const arcanaRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const uiPanelRef = useRef<HTMLDivElement>(null);
  const scanlinesRef = useRef<HTMLDivElement>(null);
  const enterCtaRef = useRef<HTMLButtonElement>(null);
  const doorLeftRef = useRef<HTMLDivElement>(null);
  const doorRightRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [ctaReady, setCtaReady] = useState(false);
  const startedRef = useRef(false);

  const finish = useCallback(() => {
    videoRefs.current.forEach((v) => v?.pause());
    timelineRef.current?.kill();
    onComplete();
  }, [onComplete]);

  useLayoutEffect(() => {
    if (startedRef.current) return;

    const title = titleRef.current;
    const flash = flashRef.current;
    const background = backgroundRef.current;
    const subtitle = subtitleRef.current;
    const uiPanel = uiPanelRef.current;
    const scanlines = scanlinesRef.current;
    const enterCta = enterCtaRef.current;
    const doorLeft = doorLeftRef.current;
    const doorRight = doorRightRef.current;

    const slides = slideRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    const portraits = mediaRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );
    const arcanas = arcanaRefs.current.filter(
      (el): el is HTMLParagraphElement => el !== null,
    );
    const videos = videoRefs.current;

    const expected = introSequence.length;
    if (
      !title ||
      !flash ||
      !background ||
      !subtitle ||
      !uiPanel ||
      !scanlines ||
      !enterCta ||
      !doorLeft ||
      !doorRight ||
      slides.length !== expected ||
      portraits.length !== expected ||
      arcanas.length !== expected
    ) {
      return;
    }

    startedRef.current = true;
    const titleChars = splitTitleToChars(title, portfolioData.name);

    const els: IntroElements = {
      flash,
      background,
      titleChars,
      subtitle,
      slides,
      portraits,
      arcanaLabels: arcanas,
      videos,
      cuts: introSequence,
      uiPanel,
      scanlines,
      enterCta,
      doorLeft,
      doorRight,
    };

    const tl = buildIntroTimeline(els, {
      onCtaReady: () => setCtaReady(true),
      onComplete: finish,
    });
    timelineRef.current = tl;

    return () => {
      videoRefs.current.forEach((v) => v?.pause());
      tl.kill();
    };
  }, [finish]);

  useLayoutEffect(() => {
    if (!ctaReady) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finish();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [ctaReady, finish]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden bg-p3-electric"
      role="dialog"
      aria-label="Introducción cinematográfica"
    >
      <BlurredSceneBg />
      <IntroBackground ref={backgroundRef} />
      <FloatingShards />
      <div className="p3-halftone pointer-events-none absolute inset-0 z-[3]" aria-hidden />

      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 z-10 bg-p3-bright"
        aria-hidden
      />

      <div
        ref={scanlinesRef}
        className="p3-scanlines absolute inset-0 z-20 opacity-0"
        aria-hidden
      />

      <div className="relative z-30 flex h-full flex-col items-center justify-center px-6 pt-16">
        <h1 className="p3-menu-item p3-menu-item--active text-center text-6xl md:text-8xl lg:text-9xl">
          <span
            className="p3-menu-highlight"
            style={{
              transform: "translateY(-50%) skewX(-14deg) scaleX(1)",
              opacity: 1,
            }}
          />
          <span ref={titleRef} className="relative z-10 inline-block" />
        </h1>
        <p
          ref={subtitleRef}
          className="mt-4 text-center text-sm font-bold uppercase italic tracking-[0.4em] text-p3-bright md:text-base"
        >
          {portfolioData.tagline}
        </p>
      </div>

      {introSequence.map((asset, i) => (
        <IntroMediaCut
          key={asset.id}
          asset={asset}
          slideRef={(el) => {
            slideRefs.current[i] = el;
          }}
          mediaRef={(el) => {
            mediaRefs.current[i] = el;
          }}
          arcanaRef={(el) => {
            arcanaRefs.current[i] = el;
          }}
          videoRef={
            asset.type === "video"
              ? (el) => {
                  videoRefs.current[i] = el;
                }
              : undefined
          }
        />
      ))}

      <IntroUiPanel ref={uiPanelRef} />

      <button
        ref={enterCtaRef}
        type="button"
        onClick={finish}
        className="p3-action-btn absolute bottom-12 left-1/2 z-40 -translate-x-1/2 opacity-0"
        style={{ pointerEvents: "none" }}
      >
        {ui.intro.enter}
      </button>

      <div
        ref={doorLeftRef}
        className="p3-door pointer-events-none absolute inset-x-0 top-0 z-50 h-1/2 bg-p3-electric"
        aria-hidden
      />
      <div
        ref={doorRightRef}
        className="p3-door pointer-events-none absolute inset-0 bottom-0 z-50 h-1/2 bg-p3-electric"
        aria-hidden
      />

      <SkipButton onClick={finish} />
    </div>
  );
}
