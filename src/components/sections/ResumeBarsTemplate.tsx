"use client";

import { useEffect, useState } from "react";
import type { SectionConfig } from "@/lib/section-types";
import { useSectionBack } from "@/hooks/useSectionBack";
import { ui } from "@/lib/ui-es";

type ResumeBarsTemplateProps = {
  config: SectionConfig;
};

export function ResumeBarsTemplate({ config }: ResumeBarsTemplateProps) {
  const resume = config.resume;
  const goBack = useSectionBack();
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!resume) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
      if (e.key === "ArrowDown")
        setActive((i) => Math.min(resume.categories.length - 1, i + 1));
      if (e.key === "ArrowLeft" || e.key === "Escape" || e.key === "Backspace")
        goBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [resume, goBack]);

  if (!resume) return null;

  const category = resume.categories[active];
  const rows = category?.rows ?? [];

  return (
    <div className="resume-overlay">
      <div className="resume-stack">
        <div className={`resume-list-tag${mounted ? " mounted" : ""}`}>
          {resume.listTag}
        </div>
        {resume.categories.map((cat, i) => (
          <div
            key={cat.id}
            className={`resume-card-wrap${active === i ? " active" : ""}${mounted ? " mounted" : ""}`}
            style={{ transitionDelay: mounted ? `${i * 55}ms` : "0ms" }}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <div className="resume-card">
              <div className="resume-badge">
                <span className="resume-badge-text">{cat.badge}</span>
              </div>
              <div className="resume-card-inner">
                <div className="resume-title">{cat.title}</div>
                <div className="resume-rank">
                  <span className="resume-rank-label">{ui.resume.rank}</span>
                  <span className="resume-rank-number">{cat.rank}</span>
                </div>
              </div>
              <div className="resume-subtitle-bar">
                <span className="resume-subtitle">{cat.subtitle}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {category && (
        <div className="resume-detail-panel">
          <div className="resume-detail-top">
            <span className="resume-detail-top-index">
              {category.badge}
            </span>
            <span className="resume-detail-top-title">
              {category.detailTitle ?? category.title}
            </span>
            <span className="resume-detail-top-progress">
              {category.detailProgress ?? ""}
            </span>
          </div>

          <div className="resume-detail-list">
            {rows.map((row) => (
              <div key={row.index} className="resume-detail-row">
                <span className="resume-detail-row-index">{row.index}</span>
                <span className="resume-detail-row-title">{row.title}</span>
                <span className="resume-detail-status">{row.status}</span>
              </div>
            ))}
          </div>

          {category.bullets && category.bullets.length > 0 && (
            <div className="resume-detail-bottom">
              <div className="resume-detail-bottom-title">{ui.resume.details}</div>
              <div className="resume-detail-bullets">
                {category.bullets.map((bullet) => (
                  <div key={bullet} className="resume-detail-bullet">
                    {bullet.startsWith("-") ? bullet : `- ${bullet}`}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
