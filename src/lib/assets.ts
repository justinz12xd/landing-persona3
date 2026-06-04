/**
 * Assets de persona3-website servidos vía symlink:
 * public/persona3 → persona3-website/src/assets
 *
 * Vídeos por vista (como App.jsx / AboutMe / Socials / ResumePage):
 * - Menú: Mainn.mp4 en loop (sin UI quemada; solo overlay P3Menu). Usa main1.mp4 si falta Mainn.
 * - About: main1.mp4 (loop)
 * - Resume: main2.mp4 (loop + máscara de entrada) — fallback main1 si falta main2
 * - Socials: main3.mp4 (loop) — fallback main1 si falta main3
 * - GitHub / Side projects: main1.mp4 (loop, estilo VideoPage)
 */
const P3 = "/persona3";

export const assets = {
  videos: {
    /** App.jsx: import menuVideo from './assets/Mainn.mp4' — no usar MainMenu1 (trae UI del juego en el vídeo) */
    mainMenu: `${P3}/main1.mp4`,
    about: `${P3}/main1.mp4`,
    /** Referencia usa main2.mp4; copia el archivo a persona3-website/src/assets si lo tienes */
    resume: `${P3}/main1.mp4`,
    /** Referencia usa main3.mp4; copia el archivo a persona3-website/src/assets si lo tienes */
    socials: `${P3}/main1.mp4`,
    github: `${P3}/main1.mp4`,
    sideproj: `${P3}/main1.mp4`,
  },
  characters: [
    `${P3}/char1.png`,
    `${P3}/char2.png`,
    `${P3}/char3.png`,
  ],
  icons: [`${P3}/icon1.png`, `${P3}/icon2.png`, `${P3}/icon3.png`],
  portraits: [`${P3}/mainm.jpeg`, `${P3}/mainm2.jpeg`, `${P3}/mainf.jpeg`],
  newsign: `${P3}/newsign.png`,
  hero: `${P3}/hero.png`,
} as const;
