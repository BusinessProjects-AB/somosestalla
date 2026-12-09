/**
 * «Conoce más»: pestañas con un video cada una, cargado solo al pulsarlo.
 *
 * Reglas:
 * - Solo videos oficiales de Gano iTouch / Gano Excel enlazados desde su canal,
 *   o videos propios, con autorización para usarlos.
 * - Nunca archivos de Vioniko (vioniko.s3.amazonaws.com) ni videos que prometan
 *   ingresos o atribuyan beneficios de salud.
 * - «Historias del equipo»: mismo criterio que los testimonios (sin ingresos ni salud).
 * - Una pestaña sin video se ve como [PENDIENTE] en borrador y no aparece en producción.
 */
import { assertVideo, type VideoRef } from '../lib/video';
import { site } from './site';

export type TourTab = {
  id: string;
  title: string;
  summary: string;
  video: Omit<VideoRef, 'title'> | null;
  /** De dónde sale el video y qué autorización hay. */
  sourceNote: string;
};

const tabs: TourTab[] = [
  {
    id: 'negocio',
    title: 'El negocio',
    summary: 'Cómo funcionan la afiliación, los paquetes y el plan, explicado con sus condiciones y sin promesas.',
    video: null,
    sourceNote: 'Pendiente: video propio o presentación oficial autorizada.',
  },
  {
    id: 'planta',
    title: 'Planta y productos',
    summary: 'De dónde viene el ganoderma y qué productos se venden en Panamá.',
    video: null,
    sourceNote: 'Pendiente: video oficial de la empresa, enlazado desde su canal.',
  },
  {
    id: 'eventos',
    title: 'Eventos de la empresa',
    summary: 'Cómo son los encuentros y las formaciones de la empresa.',
    video: null,
    sourceNote: 'Pendiente: video oficial de la empresa, enlazado desde su canal.',
  },
  {
    id: 'historias',
    title: 'Historias del equipo',
    summary: 'Personas del equipo cuentan cómo empezaron y qué hacen hoy. Sin cifras de ingresos ni beneficios de salud.',
    video: null,
    sourceNote: 'Pendiente: grabaciones propias con consentimiento de cada persona.',
  },
  {
    id: 'dispensadores',
    title: 'Dispensadores',
    summary: 'La máquina LUVOCO y sus cápsulas: cómo se prepara una taza.',
    video: null,
    sourceNote: 'Pendiente: confirmar si se vende en Panamá y a qué precio; video oficial o propio.',
  },
];

for (const t of tabs) if (t.video) assertVideo({ ...t.video, title: t.title } as VideoRef, `tour.ts → ${t.id}`);

/** En producción solo se muestran las pestañas con video. */
export const visibleTourTabs: TourTab[] = tabs.filter((t) => site.draft || t.video !== null);
