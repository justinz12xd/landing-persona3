import { assets } from "@/lib/assets";
import { portfolioData } from "@/lib/portfolio-data";
import { ui } from "@/lib/ui-es";
import type { SectionConfig, SectionId } from "@/lib/section-types";

const barRoles = [
  {
    text: ui.roles.leader,
    color: "#e8c100",
    bg: "rgba(232,193,0,0.12)",
    border: "rgba(232,193,0,0.5)",
  },
  {
    text: ui.roles.party,
    color: "#4a8fff",
    bg: "rgba(74,143,255,0.12)",
    border: "rgba(74,143,255,0.5)",
  },
  {
    text: ui.roles.party,
    color: "#4a8fff",
    bg: "rgba(74,143,255,0.12)",
    border: "rgba(74,143,255,0.5)",
  },
] as const;

export const sectionsConfig: SectionConfig[] = [
  {
    id: "about",
    path: "/about",
    template: "about",
    transitionVariant: "about",
    videoSrc: assets.videos.about,
    title: ui.sections.about,
    about: {
      roles: [...barRoles],
      items: [
        {
          id: "bio",
          label: ui.about.bars.about,
          handle: portfolioData.name,
          icon: "◆",
          characterSrc: assets.characters[0],
          stats: [
            { tag: ui.about.stats.level, value: "42", color: "#3ce2ff" },
            { tag: ui.about.stats.arcana, value: "XI", color: "#ff4d6d" },
          ],
        },
        {
          id: "stack",
          label: ui.about.bars.stack,
          icon: "⚡",
          characterSrc: assets.characters[1],
          stats: [
            {
              tag: ui.about.stats.skills,
              value: String(portfolioData.skills.length).padStart(2, "0"),
              color: "#e8c100",
            },
            { tag: ui.about.stats.exp, value: "3A", color: "#4a8fff" },
          ],
        },
        {
          id: "focus",
          label: ui.about.bars.focus,
          icon: "◎",
          characterSrc: assets.characters[2],
          stats: [
            { tag: ui.about.stats.ui, value: "UX", color: "#ff8fa8" },
            { tag: ui.about.stats.web, value: "DEV", color: "#5ec8f2" },
          ],
        },
      ],
      revealContent: [
        {
          upper: [portfolioData.name, portfolioData.tagline],
          lower: portfolioData.bio,
        },
        {
          upper: portfolioData.skills.slice(0, 3),
          lower: `+ ${portfolioData.skills.slice(3).join(", ")}`,
        },
        {
          upper: [
            "Aplicaciones web full-stack",
            "Automatización e IA (n8n)",
            "Despliegue en la nube",
          ],
          lower: ui.about.interestsLower,
        },
      ],
      portraitSrcs: assets.portraits,
    },
  },
  {
    id: "resume",
    path: "/resume",
    template: "resume",
    transitionVariant: "resume",
    videoSrc: assets.videos.resume,
    title: ui.sections.resume,
    resume: {
      listTag: ui.resume.list,
      categories: [
        {
          id: "education",
          badge: "I",
          title: ui.resume.categories.education,
          subtitle: ui.resume.subtitles.education,
          rank: 3,
          rows: portfolioData.education,
          detailTitle: ui.resume.detailTitles.education,
          detailProgress: `${portfolioData.education.length}/${portfolioData.education.length}`,
          bullets: [...portfolioData.educationBullets],
        },
        {
          id: "skills",
          badge: "II",
          title: ui.resume.categories.skills,
          subtitle: ui.resume.subtitles.skills,
          rank: 4,
          rows: portfolioData.skills.map((s, i) => ({
            index: String(i + 1).padStart(2, "0"),
            title: s,
            status: ui.resume.rowStatus.active,
          })),
          detailTitle: ui.resume.detailTitles.skills,
          detailProgress: `${portfolioData.skills.length}/${portfolioData.skills.length}`,
          bullets: portfolioData.skillGroups.map(
            (g) => `${g.label}: ${g.items.join(", ")}`,
          ),
        },
        {
          id: "projects",
          badge: "III",
          title: ui.resume.categories.projects,
          subtitle: ui.resume.subtitles.projects,
          rank: 5,
          rows: portfolioData.academicProjects.map((p, i) => ({
            index: String(i + 1).padStart(2, "0"),
            title: p.title,
            status: p.status,
          })),
          detailTitle: ui.resume.detailTitles.projects,
          detailProgress: `${portfolioData.academicProjects.length}/${portfolioData.academicProjects.length}`,
          bullets: portfolioData.academicProjects.flatMap((p) => [
            `- ${p.title}: ${p.description}`,
            ...p.bullets.map((b) => `  · ${b}`),
          ]),
        },
        {
          id: "experience",
          badge: "IV",
          title: ui.resume.categories.experience,
          subtitle: ui.resume.subtitles.experience,
          rank: 2,
          rows: portfolioData.experience,
          detailTitle: ui.resume.detailTitles.experience,
          detailProgress: `${portfolioData.experience.length}/${portfolioData.experience.length}`,
          bullets: [...portfolioData.experienceBullets],
        },
      ],
    },
  },
  {
    id: "github",
    path: "/github",
    template: "simple",
    transitionVariant: "default",
    videoSrc: assets.videos.github,
    title: ui.sections.github,
    simple: {
      blocks: [
        { type: "heading", text: ui.github.heading },
        { type: "paragraph", text: ui.github.paragraph },
        {
          type: "link",
          label: ui.github.linkLabel,
          href: portfolioData.links.github,
          external: true,
        },
        { type: "list", items: [...ui.github.list] },
      ],
    },
  },
  {
    id: "socials",
    path: "/socials",
    template: "socials",
    transitionVariant: "socials",
    videoSrc: assets.videos.socials,
    title: ui.sections.socials,
    socials: {
      roles: [...barRoles],
      platforms: portfolioData.socialPlatforms.map((p, i) => ({
        id: p.id,
        label: p.label,
        handle: p.handle,
        href: p.href,
        icon: p.icon,
        characterSrc: assets.characters[i % assets.characters.length],
        barIcon: assets.icons[i % assets.icons.length],
        stats: p.stats.map((s) => ({ ...s })),
        bars: p.bars,
        newBars: [...(p.newBars ?? [])],
        links: [...p.links],
        counts: [...p.counts],
      })),
    },
  },
  {
    id: "sideproj",
    path: "/sideproj",
    template: "simple",
    transitionVariant: "default",
    videoSrc: assets.videos.sideproj,
    title: ui.sections.sideproj,
    simple: {
      blocks: [
        { type: "heading", text: ui.sideproj.heading },
        { type: "paragraph", text: ui.sideproj.paragraph },
        ...portfolioData.projects.map((p) => ({
          type: "project" as const,
          title: p.title,
          description: p.description,
          tags: [...p.tags],
          href: p.href,
        })),
        {
          type: "link",
          label: ui.sideproj.portfolioLinkLabel,
          href: "https://www.nexusjmp.com/",
          external: true,
          button: true,
        },
      ],
    },
  },
];

export const sectionById = Object.fromEntries(
  sectionsConfig.map((s) => [s.id, s]),
) as Record<SectionId, SectionConfig>;

export function getSectionByPath(path: string): SectionConfig | undefined {
  return sectionsConfig.find((s) => s.path === path);
}
