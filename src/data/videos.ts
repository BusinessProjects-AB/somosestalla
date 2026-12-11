/**
 * Videos del sitio (animados con voz y subtítulos incrustados). Cada uno corresponde
 * a un guion de `docs/guiones/GUIONES.md`. Archivos propios en public/videos/, en
 * dos formatos: 9:16 (teléfono, el uso principal) y 16:9 (pantallas anchas).
 * Nada se carga de terceros.
 *
 * - `heroVideo`: portada. Intenta reproducirse solo al abrir la página.
 * - `sectionVideos`: un botón «Ver en video» por sección; el video se descarga
 *   solo al pulsarlo.
 */

import { existsSync } from 'node:fs';

/** Nombre base: `NN_nombre`, con archivos `NN_nombre_9x16.mp4` y `NN_nombre_16x9.mp4`. */
const BASE = /^[0-9]{2}_[a-z0-9_]+$/;

export type VideoPair = {
  base: string;
  title: string;
  durationSec: number;
  /** Guion de GUIONES.md. */
  guion: number;
};

export const videoFiles = (v: VideoPair) => ({
  portrait: `videos/${v.base}_9x16.mp4`,
  landscape: `videos/${v.base}_16x9.mp4`,
});

function check(v: VideoPair, where: string): VideoPair {
  if (!BASE.test(v.base)) throw new Error(`videos.ts → ${where}: nombre base no válido "${v.base}"`);
  if (!v.title.trim() || !(v.durationSec > 0)) throw new Error(`videos.ts → ${where}: falta título o duración`);
  for (const f of Object.values(videoFiles(v))) {
    if (!existsSync(`public/${f}`)) throw new Error(`videos.ts → ${where}: no existe public/${f}`);
  }
  return v;
}

export function formatDuration(sec: number): string {
  const s = Math.round(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export const heroVideo: (VideoPair & { posterPortrait: string; posterLandscape: string }) | null = {
  ...check({ base: '01_principal', title: 'Un ingreso extra con algo que ya haces: tomar café', durationSec: 62, guion: 1 }, 'hero'),
  posterPortrait: 'videos/01_principal_9x16.jpg',
  posterLandscape: 'videos/01_principal_16x9.jpg',
};

export type SectionVideoId =
  | 'principal'
  | 'venta'
  | 'g5'
  | 'regalias'
  | 'reuniones'
  | 'productos'
  | 'como-funciona'
  | 'plan-g5'
  | 'plan-binario'
  | 'plan-recompra'
  | 'plan-comercial'
  | 'plan-doce'
  | 'empezar';

const slots: Record<SectionVideoId, VideoPair | (Omit<VideoPair, 'base'> & { base: null })> = {
  /** El video de portada, como botón en las páginas cortas del QR (/cafe/, /s/…). */
  principal: { guion: 1, title: 'Todo en un minuto', base: '01_principal', durationSec: 62 },
  venta: { guion: 2, title: 'Recomienda el café', base: '02_recomienda_el_cafe', durationSec: 30 },
  g5: { guion: 3, title: 'Un bono por cada persona que empieza', base: '03_bono_por_cada_persona_g5', durationSec: 36 },
  regalias: { guion: 4, title: 'Regalías por el consumo de tu equipo', base: '04_regalias_por_el_consumo', durationSec: 43 },
  reuniones: { guion: 5, title: 'Cómo son las reuniones', base: '05_como_son_las_reuniones', durationSec: 31 },
  productos: { guion: 6, title: 'Los productos en un minuto', base: '06_los_productos', durationSec: 34 },
  'como-funciona': { guion: 7, title: 'Cómo funciona, de principio a fin', base: '07_como_funciona', durationSec: 39 },
  'plan-g5': { guion: 8, title: 'El G5, paso a paso', base: '08_g5_paso_a_paso', durationSec: 43 },
  'plan-binario': { guion: 9, title: 'El binario, paso a paso', base: '09_binario_paso_a_paso', durationSec: 26 },
  'plan-recompra': { guion: 10, title: 'La recompra y las regalías', base: '10_la_recompra', durationSec: 22 },
  'plan-comercial': { guion: 11, title: 'Vender café: la cuenta real', base: '11_vender_cafe_la_cuenta_real', durationSec: 17 },
  'plan-doce': { guion: 12, title: 'Las 12 formas de ganar', base: '12_las_12_formas_de_ganar', durationSec: 31 },
  empezar: { guion: 13, title: 'Tus primeros pasos', base: '13_tus_primeros_pasos', durationSec: 23 },
};

export const sectionVideos = Object.fromEntries(
  Object.entries(slots).map(([id, s]) => [id, s.base ? check(s as VideoPair, id) : s]),
) as typeof slots;
