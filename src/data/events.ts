/**
 * Reuniones semanales del equipo.
 *
 * - `time` (HH:MM, hora de Panamá) y `platform` quedan en null hasta que se
 *   confirmen. Un evento con datos null se ve como [PENDIENTE] en borrador y no
 *   aparece en producción.
 * - El enlace de la reunión NO se publica: se pide por WhatsApp.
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
    time: null,
    timeZone: 'America/Panama',
    durationMin: 60,
    format: 'virtual',
    platform: null,
    description: 'Personas del equipo cuentan cómo empezaron y qué están construyendo.',
  },
  {
    id: 'presentacion-del-negocio',
    title: 'Presentación del negocio',
    weekday: 3,
    time: null,
    timeZone: 'America/Panama',
    durationMin: 60,
    format: 'virtual',
    platform: null,
    description: 'Cómo funcionan los productos, la afiliación y el plan, con tiempo para preguntas.',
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
