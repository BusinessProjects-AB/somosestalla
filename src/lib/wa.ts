/**
 * Enlaces de WhatsApp (wa.me). Se usa en el servidor (build) y en el navegador.
 */
export const PHONE_RE = /^\d{8,15}$/;

export function waUrl(number: string | null | undefined, text: string): string | null {
  if (!number || !PHONE_RE.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function originSuffix(label: string): string {
  return `\n\n(Llegué desde: ${label})`;
}

/** Listas blancas incrustadas en cada página (#wa-config). Solo datos ya públicos. */
export type WaConfig = {
  /** Slug del miembro por defecto. */
  def: string;
  /** slug → número y nombre para mostrar (solo miembros con consentimiento). */
  members: Record<string, { n: string; name: string }>;
  /** id → texto del canal (solo canales activos). */
  channels: Record<string, string>;
  /** URL absoluta de /s/ (para compartir enlaces personales). */
  shareBase: string;
};
