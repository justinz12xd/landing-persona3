export type SectionTemplate = "about" | "socials" | "resume" | "simple";

export type TransitionVariant = "about" | "resume" | "socials" | "default";

export type BarStat = {
  tag: string;
  value: string;
  color: string;
};

export type BarRole = {
  text: string;
  color: string;
  bg: string;
  border: string;
};

export type BarItem = {
  id: string;
  label: string;
  handle?: string;
  href?: string;
  icon?: string;
  characterSrc?: string;
  barIcon?: string;
  stats?: BarStat[];
};

export type RevealBlock = {
  upper: string[];
  lower: string;
};

export type ResumeCategory = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  rank: number;
  rows?: readonly { index: string; title: string; status: string }[];
  detailTitle?: string;
  detailProgress?: string;
  bullets?: readonly string[];
};

export type SocialPlatform = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: string;
  characterSrc: string;
  barIcon: string;
  stats: BarStat[];
  bars: number;
  newBars?: number[];
  links: string[];
  counts: string[];
};

export type SimpleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "link";
      label: string;
      href: string;
      external?: boolean;
      button?: boolean;
    }
  | {
      type: "project";
      title: string;
      description: string;
      tags: string[];
      href?: string;
    };

export type SectionId =
  | "about"
  | "resume"
  | "github"
  | "socials"
  | "sideproj";

export type SectionConfig = {
  id: SectionId;
  path: string;
  template: SectionTemplate;
  transitionVariant: TransitionVariant;
  videoSrc: string;
  title: string;
  about?: {
    roles: BarRole[];
    items: BarItem[];
    revealContent: RevealBlock[];
    portraitSrcs?: readonly string[];
  };
  socials?: {
    roles: BarRole[];
    platforms: SocialPlatform[];
  };
  resume?: {
    listTag: string;
    categories: ResumeCategory[];
  };
  simple?: {
    blocks: SimpleBlock[];
  };
};
