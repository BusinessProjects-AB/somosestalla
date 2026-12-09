/**
 * Referencia a un video que se carga solo cuando la persona lo pide (VideoFacade).
 * Solo se admiten videos oficiales de la empresa o propios, con autorización.
 * Nunca archivos alojados por terceros como vioniko.s3.amazonaws.com.
 */
export type VideoRef =
  | { provider: 'youtube-nocookie'; idOrPath: string; title: string }
  | { provider: 'archivo'; idOrPath: string; title: string };

const YT_ID = /^[A-Za-z0-9_-]{11}$/;
/** Archivo propio dentro de public/videos/, sin subir de carpeta. */
const LOCAL_PATH = /^videos\/[a-z0-9][a-z0-9._-]*\.(mp4|webm)$/;

/** Falla el build si la referencia no es válida. */
export function assertVideo(v: VideoRef, where: string): VideoRef {
  const ok = v.provider === 'youtube-nocookie' ? YT_ID.test(v.idOrPath) : LOCAL_PATH.test(v.idOrPath);
  if (!ok || /vioniko/i.test(v.idOrPath)) {
    throw new Error(`Video no válido en ${where}: ${v.provider} "${v.idOrPath}"`);
  }
  if (!v.title.trim()) throw new Error(`Video sin título en ${where}`);
  return v;
}
