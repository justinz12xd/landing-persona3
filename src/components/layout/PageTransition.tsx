"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { TransitionVariant } from "@/lib/section-types";

const defaultBlocks = ["#0d1a3a", "#1a6aff", "#7dd4fc"];

function DefaultTransition() {
  return defaultBlocks.map((color, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        inset: 0,
        background: color,
        zIndex: 999 - i,
        originX: 0,
        pointerEvents: "none",
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: [0, 1, 1, 0] }}
      transition={{
        duration: 0.45,
        delay: i * 0.05,
        times: [0, 0.4, 0.6, 1],
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  ));
}

function AboutTransition() {
  const panels = [
    { color: "#00184c", top: "-12vh", left: "-18vw", width: "86vw", delay: 0 },
    { color: "#53edff", top: "24vh", left: "-10vw", width: "72vw", delay: 0.05 },
    { color: "#ffffff", top: "58vh", left: "-14vw", width: "82vw", delay: 0.1 },
  ];

  return panels.map((panel, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        top: panel.top,
        left: panel.left,
        width: panel.width,
        height: "26vh",
        background: panel.color,
        zIndex: 999 - i,
        clipPath: "polygon(0 0, 100% 0, calc(100% - 120px) 100%, 0 100%)",
        transform: "rotate(-18deg)",
        transformOrigin: "left center",
        pointerEvents: "none",
      }}
      initial={{ x: "-110vw", opacity: 1 }}
      animate={{ x: ["-110vw", "-15vw", "110vw"], opacity: [1, 1, 0] }}
      transition={{
        duration: 0.5,
        delay: panel.delay,
        times: [0, 0.4, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
    />
  ));
}

function ResumeTransition() {
  const cards = [
    { top: "14vh", color: "#0f1760", delay: 0 },
    { top: "31vh", color: "#7ff6ff", delay: 0.05 },
    { top: "48vh", color: "#ffffff", delay: 0.1 },
    { top: "65vh", color: "#0f1760", delay: 0.15 },
  ];

  return cards.map((card, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        left: "-6vw",
        top: card.top,
        width: "78vw",
        height: "14vh",
        background: card.color,
        zIndex: 999 - i,
        clipPath: "polygon(0 0, 97% 0, 100% 100%, 3% 100%)",
        boxShadow: card.color === "#ffffff" ? "10px 0 0 #d63232" : "none",
        pointerEvents: "none",
      }}
      initial={{ x: "-110vw", opacity: 1 }}
      animate={{ x: ["-110vw", "-20vw", "110vw"], opacity: [1, 1, 0] }}
      transition={{
        duration: 0.5,
        delay: card.delay,
        times: [0, 0.42, 1],
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  ));
}

function SocialsTransition() {
  const stripes = [
    { color: "#00184c", left: "72vw", width: "24vw", delay: 0 },
    { color: "#00dff7", left: "80vw", width: "14vw", delay: 0.06 },
    { color: "#ffffff", left: "88vw", width: "8vw", delay: 0.12 },
  ];

  return stripes.map((stripe, i) => (
    <motion.div
      key={i}
      style={{
        position: "fixed",
        top: "-6vh",
        left: stripe.left,
        width: stripe.width,
        height: "112vh",
        background: stripe.color,
        zIndex: 999 - i,
        transform: "skewX(-16deg)",
        transformOrigin: "top",
      }}
      initial={{ y: -1200, opacity: 1 }}
      animate={{ y: [-1200, 0, 0, 1200] }}
      transition={{
        duration: 0.56,
        delay: stripe.delay,
        times: [0, 0.42, 0.58, 1],
        ease: [0.76, 0, 0.24, 1],
      }}
    />
  ));
}

function TransitionOverlay({ variant }: { variant: TransitionVariant }) {
  const content =
    variant === "about" ? (
      <AboutTransition />
    ) : variant === "resume" ? (
      <ResumeTransition />
    ) : variant === "socials" ? (
      <SocialsTransition />
    ) : (
      <DefaultTransition />
    );

  return (
    <div
      className="p3-transition-overlay"
      aria-hidden
      style={{ pointerEvents: "none" }}
    >
      {content}
    </div>
  );
}

type PageTransitionProps = {
  children: React.ReactNode;
  variant?: TransitionVariant;
};

export function PageTransition({
  children,
  variant = "default",
}: PageTransitionProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={pathname} style={{ position: "relative" }}>
        <TransitionOverlay variant={variant} />
        <motion.div
          className="p3-page-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, delay: 0.18 }}
        >
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
