"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { SectionConfig } from "@/lib/section-types";
import { useSectionBack } from "@/hooks/useSectionBack";
import { ui } from "@/lib/ui-es";

type AboutBarsTemplateProps = {
  config: SectionConfig;
};

export function AboutBarsTemplate({ config }: AboutBarsTemplateProps) {
  const about = config.about;
  const goBack = useSectionBack();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!about) return;
    const max = about.items.length - 1;
    const onKey = (e: KeyboardEvent) => {
      if (revealed) {
        if (e.key === "ArrowUp")
          setActive((i) => (i <= 0 ? max : i - 1));
        if (e.key === "ArrowDown") setActive((i) => (i >= max ? 0 : i + 1));
        if (e.key === "ArrowLeft") setRevealed(false);
        if (e.key === "Escape" || e.key === "Backspace") setRevealed(false);
        return;
      }
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown") setActive((i) => Math.min(max, i + 1));
      if (e.key === "Enter" || e.key === "ArrowRight") setRevealed(true);
      if (e.key === "ArrowLeft") goBack();
      if (e.key === "Escape" || e.key === "Backspace") goBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [about, revealed, goBack]);

  if (!about) return null;

  const reveal = about.revealContent[active];
  const portraitSrc = about.portraitSrcs?.[active];

  return (
    <>
      {revealed && <div className="sc-dim" key={`dim-${active}`} />}
      {revealed && (
        <div key={`nav-${active}`} className="sc-right-nav sc-right-nav--reveal">
          <span className="sc-nav-arrow left">◄</span>
          <span className="sc-nav-btn">LB</span>
          <span className="sc-nav-dot" />
          <span className="sc-nav-btn">RB</span>
          <span className="sc-nav-arrow right">►</span>
        </div>
      )}
      {revealed && portraitSrc && (
        <div
          className={`sc-main-portrait-shell${mounted ? " mounted" : ""}`}
          key={`portrait-${active}`}
        >
          <Image
            className="sc-main-portrait"
            src={portraitSrc}
            alt=""
            width={800}
            height={1200}
            unoptimized
          />
        </div>
      )}
      {revealed && reveal && (
        <div
          key={`panel-${active}`}
          className={`sc-reveal-panel${mounted ? " mounted" : ""}`}
        >
          <div className="sc-reveal-upper-bar">
            {reveal.upper.map((line) => (
              <div className="sc-reveal-upper-line" key={line}>
                {line}
              </div>
            ))}
          </div>
          <div className="sc-reveal-lower-bar">{reveal.lower}</div>
        </div>
      )}

      <div className="sc-root" role="navigation">
        {about.items.map((item, i) => (
          <div
            key={item.id}
            className={`sc-bar-outer${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            onClick={() => {
              setActive(i);
              setRevealed(true);
            }}
            onMouseEnter={() => setActive(i)}
          >
            <div className="sc-bar-red" />
            <div className="sc-bar">
              {item.characterSrc && (
                <Image
                  className="sc-char"
                  src={item.characterSrc}
                  alt=""
                  width={160}
                  height={90}
                  unoptimized
                />
              )}
              <div className="sc-bar-fill" />
              <div className="sc-bar-shade" />
              <div className="sc-bar-content">
                <div className="sc-role">{about.roles[i]?.text ?? ui.roles.party}</div>
                <div className="sc-main">
                  <div className="sc-main-top">
                    {item.icon && <span className="sc-icon">{item.icon}</span>}
                    <div className="sc-label">{item.label}</div>
                  </div>
                </div>
                {item.stats && (
                  <div className="sc-stats">
                    {item.stats.map((stat) => (
                      <div key={stat.tag} className="sc-stat">
                        <div className="sc-stat-top">
                          <span
                            className="sc-stat-tag"
                            style={{
                              color: stat.color,
                              borderColor: stat.color,
                            }}
                          >
                            {stat.tag}
                          </span>
                          <span className="sc-stat-num">{stat.value}</span>
                        </div>
                        <div className="sc-stat-bars">
                          <div
                            className="sc-stat-bar-color"
                            style={{ background: stat.color }}
                          />
                          <div className="sc-stat-bar-black" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`sc-footer${mounted ? " mounted" : ""}`}>
        <div className="sc-footer-row">
          <span className="sc-footer-key">↑↓</span>
          <span>{ui.footer.select}</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">↵</span>
          <span>{ui.footer.reveal}</span>
        </div>
        <div className="sc-footer-row">
          <span className="sc-footer-key">ESC</span>
          <span>{ui.footer.back}</span>
        </div>
      </div>
    </>
  );
}
