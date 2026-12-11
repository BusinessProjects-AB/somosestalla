/**
 * Videos del sitio. Cada uno corresponde a un guion de `docs/guiones/GUIONES.md`.
 *
 * - `hero`: video principal de la portada. Archivo propio en public/videos/
 *   (no YouTube: se reproduce solo al abrir la página y no debe conectar con
 *   terceros sin que la persona lo pida). Mantenerlo por debajo de ~15 MB (MP4 H.264).
 * - `sections`: videos cortos por sección, cargados solo al pulsar (VideoFacade).
 *   Pueden ser archivos propios o YouTube (modo privacidad mejorada).
 * - `null` = todavía no grabado: en borrador se ve un aviso con el número de guion;
 *   en producción no se muestra nada.
 */
import { assertVideo, type VideoRef } from '../lib/video';

export type HeroVideo = {
  /** Ruta dentro de public/, p. ej. 'videos/principal.mp4'. */
  src: string;
  /** Imagen fija mientras carga, dentro de public/ (p. ej. 'videos/principal.jpg'). */
  poster: string | null;
  /** Subtítulos WebVTT dentro de public/ (p. ej. 'videos/principal.vtt'). Recomendado. */
  captions: string | null;
  /** Formato del video grabado. */
  aspect: '16:9' | '9:16';
  title: string;
};

const HERO_SRC = /^videos\/[a-z0-9][a-z0-9._-]*\.(mp4|webm)$/;
const HERO_AUX = /^videos\/[a-z0-9][a-z0-9._-]*\.(jpg|jpeg|png|webp|vtt)$/;

function checkHero(v: HeroVideo | null): HeroVideo | null {
  if (!v) return null;
  if (!HERO_SRC.test(v.src)) throw new Error(`videos.ts → hero.src no válido: ${v.src}`);
  for (const aux of [v.poster, v.captions]) {
    if (aux !== null && !HERO_AUX.test(aux)) throw new Error(`videos.ts → hero: ruta no válida ${aux}`);
  }
  return v;
}

/** Guion 1. Ejemplo: { src: 'videos/principal.mp4', poster: 'videos/principal.jpg', captions: 'videos/principal.vtt', aspect: '16:9', title: 'Un ingreso extra con algo que ya haces: tomar café' } */
export const heroVideo = checkHero(null);

export type SectionVideoId =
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

type Slot = { guion: number; title: string; video: VideoRef | null };

const slots: Record<SectionVideoId, Slot> = {
  venta: { guion: 2, title: 'Recomienda el café', video: null },
  g5: { guion: 3, title: 'Un bono por cada persona que empieza', video: null },
  regalias: { guion: 4, title: 'Regalías por el consumo de tu equipo', video: null },
  reuniones: { guion: 5, title: 'Cómo son las reuniones', video: null },
  productos: { guion: 6, title: 'Los productos en un minuto', video: null },
  'como-funciona': { guion: 7, title: 'Cómo funciona, de principio a fin', video: null },
  'plan-g5': { guion: 8, title: 'El G5, paso a paso', video: null },
  'plan-binario': { guion: 9, title: 'El binario, paso a paso', video: null },
  'plan-recompra': { guion: 10, title: 'La recompra y las regalías', video: null },
  'plan-comercial': { guion: 11, title: 'Vender café: la cuenta real', video: null },
  'plan-doce': { guion: 12, title: 'Las 12 formas de ganar', video: null },
  empezar: { guion: 13, title: 'Tus primeros pasos', video: null },
};

export const sectionVideos: Record<SectionVideoId, Slot> = Object.fromEntries(
  Object.entries(slots).map(([id, s]) => [id, { ...s, video: s.video ? assertVideo(s.video, `videos.ts → ${id}`) : null }]),
) as Record<SectionVideoId, Slot>;
