/**
 * Archivo iCalendar (RFC 5545) de una reunión semanal. Se genera en el build;
 * no usa servicios externos. Solo admite America/Panama (UTC−5 fijo, sin horario
 * de verano), cuya definición VTIMEZONE se incluye completa.
 */
import { firstDateOnOrAfter } from './time';

export type IcsEvent = {
  id: string;
  title: string;
  weekday: number;
  time: string;
  timeZone: 'America/Panama';
  durationMin: number;
  description: string;
};

const BYDAY = ['', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** Pliega líneas a 75 octetos como pide RFC 5545 §3.1 (sin cortar caracteres UTF-8). */
function fold(line: string): string {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = '';
  let bytes = 0;
  for (const ch of line) {
    const b = enc.encode(ch).length;
    const limit = out.length === 0 ? 75 : 74; // las continuaciones empiezan con un espacio
    if (bytes + b > limit) {
      out.push(cur);
      cur = '';
      bytes = 0;
    }
    cur += ch;
    bytes += b;
  }
  out.push(cur);
  return out.join('\r\n ');
}

export function buildIcs(e: IcsEvent, opts: { since: string; uidDomain: string; note: string }): string {
  if (e.timeZone !== 'America/Panama') throw new Error('buildIcs: solo America/Panama');
  const date = firstDateOnOrAfter(opts.since, e.weekday);
  const hhmm = e.time.replace(':', '');
  const stamp = `${opts.since.replace(/-/g, '')}T000000Z`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Cafe con Criterio//Agenda semanal//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:America/Panama',
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:-0500',
    'TZOFFSETTO:-0500',
    'TZNAME:EST',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${e.id}@${opts.uidDomain}`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=America/Panama:${date}T${hhmm}00`,
    `DURATION:PT${e.durationMin}M`,
    `RRULE:FREQ=WEEKLY;BYDAY=${BYDAY[e.weekday]}`,
    `SUMMARY:${escapeText(e.title)}`,
    `DESCRIPTION:${escapeText(`${e.description}\n\n${opts.note}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(fold).join('\r\n') + '\r\n';
}
