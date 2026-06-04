"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { assets } from "@/lib/assets";
import type { SectionConfig } from "@/lib/section-types";
import { useSectionBack } from "@/hooks/useSectionBack";
import { ui } from "@/lib/ui-es";

type SocialsBarsTemplateProps = {
  config: SectionConfig;
};

export function SocialsBarsTemplate({ config }: SocialsBarsTemplateProps) {
  const socials = config.socials;
  const goBack = useSectionBack();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [activeInfoBar, setActiveInfoBar] = useState(0);
  const [focus, setFocus] = useState<"left" | "right">("left");

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    setActiveInfoBar(0);
    setFocus("left");
  }, [active]);

  useEffect(() => {
    if (!socials) return;
    const platforms = socials.platforms;
    const onKey = (e: KeyboardEvent) => {
      const item = platforms[active];
      if (!item) return;

      if (focus === "left") {
        if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
        if (e.key === "ArrowDown")
          setActive((i) => Math.min(platforms.length - 1, i + 1));
        if (e.key === "ArrowRight") {
          setFocus("right");
          setActiveInfoBar(0);
        }
        if (e.key === "Enter") window.open(item.href, "_blank", "noopener,noreferrer");
        if (e.key === "ArrowLeft" || e.key === "Escape" || e.key === "Backspace")
          goBack();
      } else {
        const barCount = item.bars;
        if (e.key === "ArrowUp")
          setActiveInfoBar((i) => Math.max(0, i - 1));
        if (e.key === "ArrowDown")
          setActiveInfoBar((i) => Math.min(barCount - 1, i + 1));
        if (e.key === "ArrowLeft") setFocus("left");
        if (e.key === "Enter") {
          const link = item.links[activeInfoBar];
          if (link) {
            const url = link.startsWith("http") ? link : `https://${link}`;
            window.open(url, "_blank", "noopener,noreferrer");
          }
        }
        if (e.key === "Escape" || e.key === "Backspace") goBack();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, activeInfoBar, focus, socials, goBack]);

  if (!socials) return null;

  const current = socials.platforms[active];
  if (!current) return null;

  return (
    <>
      <div className="sc-root" role="navigation">
        {socials.platforms.map((item, i) => (
          <div
            key={item.id}
            className={`sc-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            onClick={() => {
              if (active === i) window.open(item.href, "_blank", "noopener,noreferrer");
              else setActive(i);
            }}
            onMouseEnter={() => setActive(i)}
          >
            <div className="sc-bar-red" />
            <div className="sc-bar">
              <Image
                className="sc-char"
                src={item.characterSrc}
                alt=""
                width={160}
                height={90}
                unoptimized
              />
              <div className="sc-bar-fill" />
              <div className="sc-bar-shade" />
              <div className="sc-bar-content">
                <div className="sc-role">{socials.roles[i]?.text ?? ui.roles.party}</div>
                <div className="sc-main">
                  <div className="sc-main-top">
                    <span className="sc-icon">{item.icon}</span>
                    <div className="sc-label">{item.label}</div>
                  </div>
                </div>
                <div className="sc-stats">
                  {item.stats.map((s) => (
                    <div className="sc-stat" key={s.tag}>
                      <div className="sc-stat-top">
                        <span
                          className="sc-stat-tag"
                          style={{ color: s.color, borderColor: s.color }}
                        >
                          {s.tag}
                        </span>
                        <span className="sc-stat-num">{s.value}</span>
                      </div>
                      <div className="sc-stat-bars">
                        <div
                          className="sc-stat-bar-color"
                          style={{ background: s.color }}
                        />
                        <div className="sc-stat-bar-black" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {mounted && (
        <div className="sc-right-nav sc-right-nav--socials" key={active}>
          <span className="sc-nav-arrow left">◄</span>
          <span className="sc-nav-btn">LB</span>
          <span className="sc-nav-label">{current.label}</span>
          <span className="sc-nav-btn">RB</span>
          <span className="sc-nav-arrow right">►</span>
        </div>
      )}

      {mounted &&
        Array.from({ length: current.bars }).map((_, i) => (
          <div
            className={`sc-info-bar-wrap${activeInfoBar === i && focus === "right" ? " selected" : ""}`}
            key={`bar-${active}-${i}`}
            style={{ top: `${155 + i * 52}px`, animationDelay: `${i * 50}ms` }}
            onClick={() => {
              setFocus("right");
              setActiveInfoBar(i);
            }}
            onMouseEnter={() => {
              setFocus("right");
              setActiveInfoBar(i);
            }}
          >
            {current.newBars?.includes(i) && (
              <Image
                className="sc-info-bar-new"
                src={assets.newsign}
                alt=""
                width={48}
                height={32}
                unoptimized
              />
            )}
            <div className="sc-info-bar">
              <Image
                className="sc-info-bar-icon"
                src={current.barIcon}
                alt=""
                width={32}
                height={32}
                unoptimized
              />
              <span className="sc-info-bar-text">
                {current.links[i]?.slice(0, 28) ?? ""}
              </span>
              <span className="sc-info-bar-box">{ui.socials.linkBox}</span>
              <span className="sc-info-bar-count">{current.counts[i]}</span>
            </div>
          </div>
        ))}

      <div className={`sc-footer${mounted ? " mounted" : ""}`}>
        <div className="sc-footer-row">
          <span className="sc-footer-key">↑↓</span>
          <span>{ui.footer.select}</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">→</span>
          <span>{ui.footer.info}</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">↵</span>
          <span>{ui.footer.open}</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">ESC</span>
          <span>{ui.footer.back}</span>
        </div>
      </div>
    </>
  );
}
