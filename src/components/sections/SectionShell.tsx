"use client";

import type { ReactNode } from "react";
import { MenuVideo } from "@/components/menu/MenuVideo";
import { ResumeBackgroundVideo } from "@/components/menu/ResumeBackgroundVideo";
import { useSectionBack } from "@/hooks/useSectionBack";
import type { SectionConfig } from "@/lib/section-types";
import { ui } from "@/lib/ui-es";

type SectionShellProps = {
  config: SectionConfig;
  children: ReactNode;
};

export function SectionShell({ config, children }: SectionShellProps) {
  const goBack = useSectionBack();

  return (
    <div id="menu-screen">
      {config.template === "resume" ? (
        <ResumeBackgroundVideo src={config.videoSrc} />
      ) : (
        <MenuVideo src={config.videoSrc} loop />
      )}
      <button
        type="button"
        className="p3-back-btn"
        onClick={goBack}
        aria-label={ui.menu.backToMenu}
      >
        {ui.menu.backButton}
      </button>
      {children}
    </div>
  );
}
