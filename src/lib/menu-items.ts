import { ui } from "@/lib/ui-es";

export type MainMenuItemId =
  | "about"
  | "resume"
  | "github"
  | "socials"
  | "sideproj";

export type MainMenuItem = {
  id: MainMenuItemId;
  label: string;
  href: string;
  fontSize: number;
  offsetX: number;
  offsetY: number;
  skew: number;
  skewY: number;
};

/** Menú principal — estilo persona3-website */
export const mainMenuItems: MainMenuItem[] = [
  {
    id: "about",
    label: ui.menu.items.about,
    href: "/about",
    fontSize: 80,
    offsetX: 0,
    offsetY: 0,
    skew: -6,
    skewY: 10,
  },
  {
    id: "resume",
    label: ui.menu.items.resume,
    href: "/resume",
    fontSize: 66,
    offsetX: 20,
    offsetY: 8,
    skew: -11,
    skewY: -10,
  },
  {
    id: "github",
    label: ui.menu.items.github,
    href: "/github",
    fontSize: 68,
    offsetX: 8,
    offsetY: 6,
    skew: 0,
    skewY: -4,
  },
  {
    id: "socials",
    label: ui.menu.items.socials,
    href: "/socials",
    fontSize: 74,
    offsetX: 16,
    offsetY: 8,
    skew: -3,
    skewY: 5,
  },
  {
    id: "sideproj",
    label: ui.menu.items.sideproj,
    href: "/sideproj",
    fontSize: 56,
    offsetX: 10,
    offsetY: 6,
    skew: -4,
    skewY: 7,
  },
];

export const mainMenuItemById = Object.fromEntries(
  mainMenuItems.map((item) => [item.id, item]),
) as Record<MainMenuItemId, MainMenuItem>;
