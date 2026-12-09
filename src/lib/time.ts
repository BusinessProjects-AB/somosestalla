/**
 * Conversión de una cita semanal («lunes 19:00 en America/Panama») a un instante
 * y a texto en cualquier zona horaria. Sin dependencias: usa Intl.
 */
const pad = (n: number) => String(n).padStart(2, '0');

/** Desfase (ms) de `timeZone` respecto a UTC en el instante dado. */
export function tzOffsetMs(instant: number, timeZone: string): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(new Date(instant));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return asUtc - Math.floor(instant / 1000) * 1000;
}

/** Instante UTC (ms) de una fecha y hora «de pared» en `timeZone`. */
export function zonedToUtc(y: number, mo: number, d: number, h: number, mi: number, timeZone: string): number {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const first = guess - tzOffsetMs(guess, timeZone);
  return guess - tzOffsetMs(first, timeZone);
}

/** Fecha (año, mes, día, día ISO 1–7) de `instant` en `timeZone`. */
function dateIn(instant: number, timeZone: string) {
  const local = new Date(instant + tzOffsetMs(instant, timeZone));
  return { y: local.getUTCFullYear(), mo: local.getUTCMonth() + 1, d: local.getUTCDate() };
}

const isoWeekday = (y: number, mo: number, d: number) => {
  const w = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
  return w === 0 ? 7 : w;
};

/**
 * Próximo inicio de la cita semanal a partir de `now` (incluye la de hoy si aún no empezó).
 * `time` en formato HH:MM.
 */
export function nextOccurrence(weekday: number, time: string, timeZone: string, now = Date.now()): Date {
  const [h, mi] = time.split(':').map(Number) as [number, number];
  const { y, mo, d } = dateIn(now, timeZone);
  for (let i = 0; i < 8; i++) {
    const c = new Date(Date.UTC(y, mo - 1, d + i));
    const cy = c.getUTCFullYear(), cm = c.getUTCMonth() + 1, cd = c.getUTCDate();
    if (isoWeekday(cy, cm, cd) !== weekday) continue;
    const t = zonedToUtc(cy, cm, cd, h, mi, timeZone);
    if (t >= now) return new Date(t);
  }
  throw new Error('nextOccurrence: sin resultado');
}

/** Primera fecha (AAAAMMDD) igual o posterior a `since` (AAAA-MM-DD) que cae en `weekday`. */
export function firstDateOnOrAfter(since: string, weekday: number): string {
  const [y, mo, d] = since.split('-').map(Number) as [number, number, number];
  for (let i = 0; i < 7; i++) {
    const c = new Date(Date.UTC(y, mo - 1, d + i));
    if (isoWeekday(c.getUTCFullYear(), c.getUTCMonth() + 1, c.getUTCDate()) === weekday) {
      return `${c.getUTCFullYear()}${pad(c.getUTCMonth() + 1)}${pad(c.getUTCDate())}`;
    }
  }
  throw new Error('firstDateOnOrAfter: sin resultado');
}

/** «lunes, 7:00 p. m.» en la zona indicada (por defecto, la del navegador). */
export function formatSlot(instant: Date, timeZone?: string, withZoneName = false): string {
  return new Intl.DateTimeFormat('es-PA', {
    weekday: 'long',
    hour: 'numeric',
    minute: '2-digit',
    timeZone,
    ...(withZoneName ? { timeZoneName: 'short' } : {}),
  }).format(instant);
}

/** ¿Las dos zonas tienen el mismo desfase en ese instante? */
export function sameOffset(instant: Date, a: string, b: string): boolean {
  return tzOffsetMs(instant.getTime(), a) === tzOffsetMs(instant.getTime(), b);
}
