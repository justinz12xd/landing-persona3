/**
 * Secuencia de la intro — edita este archivo cuando añadas videos.
 *
 * 1. Coloca el archivo en public/videos/ (ej. cut-01.mp4)
 * 2. Cambia el paso de type: "image" a type: "video" y pon src: "/videos/cut-01.mp4"
 * 3. Opcional: poster (frame estático), trimStart (segundos), slotDuration (duración del corte en la timeline)
 */

export type IntroCutAsset =
  | {
      id: string;
      type: "image";
      src: string;
      label: string;
      /** Respaldo si más adelante pruebas video y falla la carga */
      fallbackSrc?: string;
    }
  | {
      id: string;
      type: "video";
      src: string;
      label: string;
      poster?: string;
      /** Segundo inicial al reproducir cada vez que entra el corte */
      trimStart?: number;
      /** Duración del slot en la timeline (segundos). Por defecto 1s entre cortes */
      slotDuration?: number;
      muted?: boolean;
      loop?: boolean;
      fallbackSrc?: string;
    };

/** Cortes centrales de la intro (orden = orden de aparición) */
export const introSequence: IntroCutAsset[] = [
  {
    id: "cut-1",
    type: "image",
    src: "/characters/character-1.svg",
    label: "ARCANA I",
    fallbackSrc: "/characters/character-1.svg",
  },
  {
    id: "cut-2",
    type: "image",
    src: "/characters/character-2.svg",
    label: "ARCANA II",
    fallbackSrc: "/characters/character-2.svg",
  },
  {
    id: "cut-3",
    type: "image",
    src: "/characters/character-3.svg",
    label: "ARCANA III",
    fallbackSrc: "/characters/character-3.svg",
  },
];

/**
 * Ejemplo cuando pases el primer video:
 *
 * {
 *   id: "cut-1",
 *   type: "video",
 *   src: "/videos/cut-01.mp4",
 *   poster: "/videos/cut-01-poster.jpg",
 *   label: "ARCANA I",
 *   trimStart: 0,
 *   slotDuration: 1.2,
 *   muted: true,
 *   fallbackSrc: "/characters/character-1.svg",
 * },
 */

export type MenuHeroAsset =
  | { type: "image"; src: string }
  | {
      type: "video";
      src: string;
      poster?: string;
      fallbackSrc?: string;
    };

/** Retrato del menú principal (portfolio post-intro) */
export const menuHeroAsset: MenuHeroAsset = {
  type: "image",
  src: "/characters/hero-portrait.svg",
};

export function getCutSlotDuration(cut: IntroCutAsset, defaultSeconds = 1): number {
  if (cut.type === "video" && cut.slotDuration != null) {
    return cut.slotDuration;
  }
  return defaultSeconds;
}

export function getCutsTotalDuration(
  cuts: IntroCutAsset[],
  defaultSlot = 1,
): number {
  return cuts.reduce((sum, cut) => sum + getCutSlotDuration(cut, defaultSlot), 0);
}
