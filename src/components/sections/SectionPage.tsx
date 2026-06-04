"use client";

import { PageTransition } from "@/components/layout/PageTransition";
import { SectionShell } from "@/components/sections/SectionShell";
import { AboutBarsTemplate } from "@/components/sections/AboutBarsTemplate";
import { SocialsBarsTemplate } from "@/components/sections/SocialsBarsTemplate";
import { ResumeBarsTemplate } from "@/components/sections/ResumeBarsTemplate";
import { SimpleContentTemplate } from "@/components/sections/SimpleContentTemplate";
import type { SectionConfig } from "@/lib/section-types";

type SectionPageProps = {
  config: SectionConfig;
};

function SectionContent({ config }: { config: SectionConfig }) {
  switch (config.template) {
    case "about":
      return <AboutBarsTemplate config={config} />;
    case "socials":
      return <SocialsBarsTemplate config={config} />;
    case "resume":
      return <ResumeBarsTemplate config={config} />;
    case "simple":
      return <SimpleContentTemplate config={config} />;
    default:
      return null;
  }
}

export function SectionPage({ config }: SectionPageProps) {
  return (
    <PageTransition variant={config.transitionVariant}>
      <SectionShell config={config}>
        <SectionContent config={config} />
      </SectionShell>
    </PageTransition>
  );
}
