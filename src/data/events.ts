/**
 * Reuniones semanales del equipo.
 *
 * - Horarios y plataforma (Zoom) confirmados por Yeison el 2026-12-10.
 * - `time` y `platform` en null significan sin confirmar. Un evento con datos null se ve como [PENDIENTE] en borrador y no
 *   aparece en producción.
 * - El enlace de la reunión NO se publica: se pide por WhatsApp al número del sitio
 *   y lo envía el equipo.
 * - Sin cifras de asistencia.
 */
import { site } from './site';

export type WeeklyEvent = {
  id: string;
  title: string;
  /** ISO 8601: 1 = lunes … 7 = domingo. */
  weekday: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  time: string | null;
  /** Solo America/Panama: el .ics incluye la definición de esta zona (UTC−5, sin horario de verano). */
  timeZone: 'America/Panama';
  durationMin: number;
  format: 'virtual' | 'presencial';
  platform: string | null;
  description: string;
};

/** Desde cuándo rige la agenda: primera fecha que usa el .ics (un lunes). */
export const AGENDA_SINCE = '2026-12-07';

export const events: WeeklyEvent[] = [
  {
    id: 'expandiendo-mi-vision',
    title: 'Expandiendo mi visión',
    weekday: 1,
    time: '20:00',
    timeZone: 'America/Panama',
    durationMin: 60,
    format: 'virtual',
    platform: 'Zoom',
    description:
      'Historias del equipo: personas comunes que tomaron la decisión cuentan cómo empezaron. Pensada para quien ya tuvo una primera conversación o asistió a un Coffee y quiere ampliar la información.',
  },
  {
    id: 'coffee-internacional',
    title: 'Coffee internacional',
    weekday: 3,
    time: '19:30',
    timeZone: 'America/Panama',
    durationMin: 60,
    format: 'virtual',
    platform: 'Zoom',
    description:
      'Para quien no ha escuchado nada todavía: el café y el negocio explicados desde el principio, con personas de los países donde está Gano Excel. Al terminar, si quieres, hacemos una videollamada corta para resolver tus dudas.',
  },
];

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
for (const e of events) {
  if (!/^[a-z0-9-]{3,40}$/.test(e.id)) throw new Error(`events.ts: id no válido "${e.id}"`);
  if (e.time !== null && !TIME.test(e.time)) throw new Error(`events.ts: hora no válida en "${e.id}"`);
  if (!(e.durationMin > 0 && e.durationMin <= 600)) throw new Error(`events.ts: duración no válida en "${e.id}"`);
}

export type CompleteEvent = WeeklyEvent & { time: string; platform: string };
export const isComplete = (e: WeeklyEvent): e is CompleteEvent => e.time !== null && e.platform !== null;

/** Eventos que se muestran: todos en borrador; solo los completos en producción. */
export const visibleEvents: WeeklyEvent[] = events.filter((e) => site.draft || isComplete(e));
export const completeEvents: CompleteEvent[] = events.filter(isComplete);
