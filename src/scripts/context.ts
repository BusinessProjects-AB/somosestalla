/**
 * Miembro y origen activos en el navegador.
 *
 * Lee ?s=<miembro> y ?o=<canal>, los valida contra las listas blancas de
 * #wa-config (generadas en el build) y, si no son válidos, los ignora.
 * No guarda nada: ni cookies, ni localStorage, ni sessionStorage.
 * En /s/<slug>/ manda el miembro de la página (body[data-member]).
 */
import { originSuffix, waUrl, type WaConfig } from '../lib/wa';

export type Ctx = {
  cfg: WaConfig;
  slug: string;
  number: string;
  name: string;
  isDefault: boolean;
  origin: { id: string; label: string } | null;
};

const SLUG_RE = /^[a-z0-9-]{3,32}$/;
const ORIGIN_RE = /^[a-z0-9-]{1,32}$/;
const has = (o: object, k: string) => Object.prototype.hasOwnProperty.call(o, k);

let cached: Ctx | null | undefined;

export function getContext(): Ctx | null {
  if (cached !== undefined) return cached;
  cached = null;
  const el = document.getElementById('wa-config');
  if (!el?.textContent) return null;
  let cfg: WaConfig;
  try {
    cfg = JSON.parse(el.textContent) as WaConfig;
  } catch {
    return null;
  }
  if (!has(cfg.members, cfg.def)) return null;

  const params = new URLSearchParams(location.search);
  let slug = cfg.def;
  const pageSlug = document.body.dataset.member;
  const s = params.get('s');
  if (pageSlug && has(cfg.members, pageSlug)) slug = pageSlug;
  else if (s && SLUG_RE.test(s) && has(cfg.members, s)) slug = s;

  const o = params.get('o');
  const origin = o && ORIGIN_RE.test(o) && has(cfg.channels, o) ? { id: o, label: cfg.channels[o]! } : null;

  const m = cfg.members[slug]!;
  cached = { cfg, slug, number: m.n, name: m.name, isDefault: slug === cfg.def, origin };
  return cached;
}

/** Sufijo de origen para el mensaje («(Llegué desde: …)») o cadena vacía. */
export function currentSuffix(): string {
  const ctx = getContext();
  return ctx?.origin ? originSuffix(ctx.origin.label) : '';
}

/** Enlace wa.me al miembro activo con el texto y el origen. */
export function waHref(text: string): string | null {
  const ctx = getContext();
  return ctx ? waUrl(ctx.number, text + currentSuffix()) : null;
}

/** Actualiza los enlaces a[data-wa-text] con el miembro y el origen activos. */
export function refreshWaLinks(root: ParentNode = document): void {
  root.querySelectorAll<HTMLAnchorElement>('a[data-wa-text]').forEach((a) => {
    const href = waHref(a.dataset.waText ?? '');
    if (href) a.href = href;
  });
}

/** Parámetros que se conservan al navegar dentro del sitio. */
export function keptParams(): URLSearchParams {
  const ctx = getContext();
  const p = new URLSearchParams();
  if (ctx && !ctx.isDefault) p.set('s', ctx.slug);
  if (ctx?.origin) p.set('o', ctx.origin.id);
  return p;
}
