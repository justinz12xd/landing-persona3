# Videos

El menú principal **no** usa archivos de esta carpeta.

El fondo del menú (`/`) viene de [`persona3-website/src/assets`](../persona3-website/src/assets) vía `public/persona3` (igual que la referencia: `Mainn.mp4` en loop + overlay `P3Menu`).

| Referencia (persona3-website) | En este proyecto |
|------------------------------|------------------|
| `Mainn.mp4` (loop, sin UI en el vídeo) | `/persona3/main1.mp4` hasta que añadas `Mainn.mp4` |
| ~~`MainMenu1.mp4`~~ | **No usar** — incluye wallet, SKILL, etc. quemados en el vídeo |

Cuando tengas `Mainn.mp4` del [Drive](https://drive.google.com/drive/folders/1_dVxHVTJO_YtMAo9ia7wnja1XY0nImr5?usp=drive_link), cópialo a `persona3-website/src/assets/` y cambia `mainMenu` en [`src/lib/assets.ts`](../../src/lib/assets.ts) a `` `${P3}/Mainn.mp4` ``.

Subpáginas: ver tabla en el README anterior o `src/lib/assets.ts`.
