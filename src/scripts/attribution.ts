/**
 * Aplica el miembro y el origen activos a toda la página:
 * - enlaces de WhatsApp (a[data-wa-text]);
 * - nombre del miembro ([data-member-name], con textContent: nunca HTML);
 * - enlaces internos: conservan ?s y ?o (solo valores ya validados).
 */
import { getContext, keptParams, refreshWaLinks } from './context';

const ctx = getContext();
if (ctx) {
  refreshWaLinks();
  document.querySelectorAll<HTMLElement>('[data-member-name]').forEach((el) => (el.textContent = ctx.name));

  const keep = keptParams();
  if ([...keep.keys()].length > 0) {
    const base = import.meta.env.BASE_URL;
    document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach((a) => {
      const raw = a.getAttribute('href') ?? '';
      if (raw.startsWith('#') || a.hasAttribute('data-wa-text') || a.hasAttribute('download')) return;
      let u: URL;
      try {
        u = new URL(raw, location.href);
      } catch {
        return;
      }
      if (u.origin !== location.origin || !u.pathname.startsWith(base)) return;
      // En /s/<slug>/ el miembro va en la ruta: no hace falta ?s.
      for (const [k, v] of keep) if (!(k === 's' && u.pathname.startsWith(`${base}s/`))) u.searchParams.set(k, v);
      a.href = u.href;
    });
  }
}
