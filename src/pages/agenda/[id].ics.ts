/** Un .ics por reunión completa (hora y plataforma confirmadas). Se genera en el build. */
import type { APIRoute } from 'astro';
import { completeEvents, AGENDA_SINCE, type CompleteEvent } from '../../data/events';
import { buildIcs } from '../../lib/ics';

export function getStaticPaths() {
  return completeEvents.map((event) => ({ params: { id: event.id }, props: { event } }));
}

export const GET: APIRoute = ({ props, site }) => {
  const event = (props as { event: CompleteEvent }).event;
  const body = buildIcs(event, {
    since: AGENDA_SINCE,
    uidDomain: site?.hostname ?? 'localhost',
    note: `Formato: ${event.format}, por ${event.platform}. El enlace se pide por WhatsApp.`,
  });
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
