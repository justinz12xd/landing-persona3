import gsap from "gsap";
import {
  getCutSlotDuration,
  getCutsTotalDuration,
  type IntroCutAsset,
} from "@/lib/intro-sequence";

export type IntroElements = {
  flash: HTMLElement;
  background: HTMLElement;
  titleChars: HTMLElement[];
  subtitle: HTMLElement;
  slides: HTMLElement[];
  portraits: HTMLElement[];
  arcanaLabels: HTMLElement[];
  videos: (HTMLVideoElement | null)[];
  cuts: IntroCutAsset[];
  uiPanel: HTMLElement;
  scanlines: HTMLElement;
  enterCta: HTMLElement;
  doorLeft: HTMLElement;
  doorRight: HTMLElement;
};

export type IntroTimelineCallbacks = {
  onCtaReady: () => void;
  onComplete: () => void;
};

const CUTS_START = 2.5;
const DEFAULT_SLOT = 1;

export function splitTitleToChars(
  container: HTMLElement,
  text: string,
): HTMLElement[] {
  container.innerHTML = "";
  const chars: HTMLElement[] = [];
  for (const char of text) {
    const span = document.createElement("span");
    span.className = "p3-title-char";
    span.textContent = char === " " ? "\u00A0" : char;
    container.appendChild(span);
    chars.push(span);
  }
  return chars;
}

function playVideoCut(video: HTMLVideoElement, cut: IntroCutAsset) {
  if (cut.type !== "video") return;
  video.currentTime = cut.trimStart ?? 0;
  void video.play().catch(() => {
    /* autoplay policy */
  });
}

function pauseVideoCut(video: HTMLVideoElement) {
  video.pause();
}

export function buildIntroTimeline(
  els: IntroElements,
  callbacks: IntroTimelineCallbacks,
): gsap.core.Timeline {
  const {
    flash,
    background,
    titleChars,
    subtitle,
    slides,
    portraits,
    arcanaLabels,
    videos,
    cuts,
    uiPanel,
    scanlines,
    enterCta,
    doorLeft,
    doorRight,
  } = els;

  const cutsDuration = getCutsTotalDuration(cuts, DEFAULT_SLOT);
  const cutsEnd = CUTS_START + cutsDuration;
  const uiStart = cutsEnd + 0.2;
  const enterStart = uiStart + 2;
  const doorsStart = enterStart + 2;

  const tl = gsap.timeline({
    onComplete: callbacks.onComplete,
  });

  gsap.set([doorLeft, doorRight], { scaleY: 1, opacity: 1, yPercent: 0 });
  gsap.set(enterCta, { opacity: 0, y: 20, pointerEvents: "none" });
  gsap.set(uiPanel, { opacity: 0, scale: 0.85, y: 30 });
  gsap.set(scanlines, { opacity: 0 });

  let cutOffset = 0;
  cuts.forEach((cut, i) => {
    const slide = slides[i];
    if (!slide) return;

    gsap.set(slide, {
      opacity: 0,
      xPercent: i % 2 === 0 ? 130 : -130,
      clipPath: "inset(0 100% 0 0)",
    });
    const portrait = portraits[i];
    if (portrait) {
      gsap.set(portrait, {
        scale: 1.35,
        rotation: i % 2 === 0 ? -18 : 18,
        y: 40,
      });
    }
    const video = videos[i];
    if (video) {
      gsap.set(video, { opacity: 1 });
      video.pause();
    }
  });

  arcanaLabels.forEach((el) =>
    gsap.set(el, { opacity: 0, x: -40, skewX: -15 }),
  );
  gsap.set(titleChars, { opacity: 0, y: 40, skewX: 8 });
  gsap.set(subtitle, { opacity: 0, y: 20 });
  gsap.set(flash, { opacity: 1 });
  gsap.set(background, { opacity: 0 });

  tl.to(flash, { opacity: 0, duration: 0.6, ease: "power2.out" }, 0.1)
    .to(background, { opacity: 1, duration: 0.7, ease: "power2.inOut" }, 0.15);

  tl.to(
    titleChars,
    {
      opacity: 1,
      y: 0,
      skewX: 0,
      duration: 0.45,
      stagger: 0.04,
      ease: "back.out(1.4)",
    },
    0.8,
  ).to(subtitle, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 1.6);

  cuts.forEach((cut, i) => {
    const slot = getCutSlotDuration(cut, DEFAULT_SLOT);
    const start = CUTS_START + cutOffset;
    cutOffset += slot;

    const slide = slides[i];
    const portrait = portraits[i];
    const arcana = arcanaLabels[i];
    const video = videos[i];
    if (!slide || !arcana) return;

    const fromX = i % 2 === 0 ? 130 : -130;
    const hideAt = start + slot * 0.62;

    tl.set(slide, { xPercent: fromX, opacity: 0 }, start - 0.01)
      .to(
        slide,
        {
          opacity: 1,
          xPercent: 0,
          clipPath: "inset(0 0% 0 0)",
          duration: Math.min(0.28, slot * 0.35),
          ease: "power4.inOut",
        },
        start,
      )
      .add(() => {
        if (video && cut.type === "video") playVideoCut(video, cut);
      }, start);

    if (portrait) {
      tl.to(
        portrait,
        {
          scale: 1,
          rotation: 0,
          y: 0,
          duration: Math.min(0.4, slot * 0.45),
          ease: "back.out(1.8)",
        },
        start,
      );
      if (cut.type === "image") {
        tl.to(
          portrait,
          {
            y: -8,
            duration: 0.35,
            repeat: 1,
            yoyo: true,
            ease: "sine.inOut",
          },
          start + 0.15,
        );
      }
    }

    tl.to(
      arcana,
      {
        opacity: 1,
        x: 0,
        skewX: -8,
        duration: 0.22,
        ease: "back.out(2)",
      },
      start + 0.08,
    )
      .add(() => {
        if (video) pauseVideoCut(video);
      }, hideAt)
      .to(
        slide,
        {
          opacity: 0,
          xPercent: fromX * -0.6,
          clipPath: "inset(0 0 0 100%)",
          duration: Math.min(0.28, slot * 0.35),
          ease: "power4.in",
        },
        hideAt,
      )
      .to(arcana, { opacity: 0, x: 30, duration: 0.18 }, hideAt + 0.06);
  });

  tl.to(
    uiPanel,
    { opacity: 1, scale: 1, y: 0, duration: 0.55, ease: "back.out(1.2)" },
    uiStart,
  )
    .to(scanlines, { opacity: 0.6, duration: 0.4 }, uiStart + 0.2)
    .to(scanlines, { opacity: 0.25, duration: 0.3 }, uiStart + 1);

  tl.to(
    enterCta,
    {
      opacity: 1,
      y: 0,
      duration: 0.4,
      ease: "power2.out",
      onStart: callbacks.onCtaReady,
      onComplete: () => {
        enterCta.style.pointerEvents = "auto";
      },
    },
    enterStart,
  ).to(
    enterCta,
    {
      scale: 1.05,
      duration: 0.6,
      repeat: 2,
      yoyo: true,
      ease: "sine.inOut",
    },
    enterStart + 0.5,
  );

  tl.to(doorLeft, { yPercent: -100, duration: 0.35, ease: "power4.inOut" }, doorsStart)
    .to(doorRight, { yPercent: 100, duration: 0.35, ease: "power4.inOut" }, doorsStart)
    .to([doorLeft, doorRight], { opacity: 0, duration: 0.15 }, doorsStart + 0.25);

  return tl;
}
