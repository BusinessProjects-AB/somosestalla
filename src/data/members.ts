/**
 * Miembros del equipo con enlace personal (/s/<slug>/).
 *
 * Cómo añadir a alguien:
 *   1. Pide su consentimiento POR ESCRITO (un mensaje de WhatsApp basta) para
 *      publicar su nombre para mostrar y su número en esta web. Guarda ese mensaje.
 *   2. Añade un objeto a `members` con los mismos campos que Alberto.
 *      `consentAt` es la fecha de ese consentimiento (AAAA-MM-DD). Mientras sea
 *      null, el miembro NO se publica y `npm run release-check` falla.
 *   3. `npm run build`: el build falla si hay slugs o números repetidos o con
 *      formato incorrecto.
 *   4. Genera sus QR con `npm run qr` (ver README).
 *
 * Para quitar a alguien (por ejemplo, si retira su consentimiento): borra su
 * objeto y vuelve a publicar. Sus QR impresos dejarán de funcionar (404).
 *
 * `sponsorSlug` y `role` son de uso interno: no se muestran en público.
 */
import { site } from './site';

export type Member = {
  /** a-z, 0-9 y guiones; 3 a 32 caracteres. Aparece en la URL: /s/<slug>/ */
  slug: string;
  displayName: string;
  /** ISO 3166-1 alfa-2, en mayúsculas (PA, CO, MX…). */
  country: string;
  /** Solo dígitos con código de país, sin "+" ni espacios (como contact.whatsapp). */
  whatsapp: string;
  role?: 'líder' | 'miembro';
  sponsorSlug?: string;
  /** Fecha del consentimiento escrito (AAAA-MM-DD). null = no se publica. */
  consentAt: string | null;
};

export const DEFAULT_MEMBER_SLUG = 'alberto';

const members: Member[] = [
  {
    slug: DEFAULT_MEMBER_SLUG,
    displayName: site.owner.name ?? '',
    country: 'PA',
    whatsapp: site.contact.whatsapp ?? '',
    role: 'líder',
    // Responsable del sitio: aportó su número para publicarlo el 2026-12-04.
    consentAt: '2026-12-04',
  },
];

const SLUG = /^[a-z0-9](?:[a-z0-9-]{1,30})[a-z0-9]$/;
const PHONE = /^\d{8,15}$/;
const COUNTRY = /^[A-Z]{2}$/;
const DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

function validate(list: Member[]): Member[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  const phones = new Set<string>();
  for (const m of list) {
    if (!SLUG.test(m.slug)) errors.push(`slug no válido: "${m.slug}"`);
    if (slugs.has(m.slug)) errors.push(`slug repetido: "${m.slug}"`);
    slugs.add(m.slug);
    if (!PHONE.test(m.whatsapp)) errors.push(`${m.slug}: WhatsApp no válido`);
    if (phones.has(m.whatsapp)) errors.push(`${m.slug}: número repetido`);
    phones.add(m.whatsapp);
    if (!COUNTRY.test(m.country)) errors.push(`${m.slug}: país no válido "${m.country}"`);
    if (!m.displayName.trim()) errors.push(`${m.slug}: falta displayName`);
    if (m.consentAt !== null && !DATE.test(m.consentAt)) errors.push(`${m.slug}: consentAt no válido`);
  }
  for (const m of list) {
    if (m.sponsorSlug && !slugs.has(m.sponsorSlug)) errors.push(`${m.slug}: sponsorSlug desconocido`);
  }
  const def = list.find((m) => m.slug === DEFAULT_MEMBER_SLUG);
  if (!def || def.consentAt === null) errors.push(`falta el miembro por defecto "${DEFAULT_MEMBER_SLUG}" con consentimiento`);
  if (errors.length) throw new Error(`src/data/members.ts:\n- ${errors.join('\n- ')}`);
  return list;
}

/** Solo los miembros con consentimiento: son los únicos que se publican. */
export const publishedMembers: Member[] = validate(members).filter((m) => m.consentAt !== null);

export const defaultMember: Member = publishedMembers.find((m) => m.slug === DEFAULT_MEMBER_SLUG)!;
