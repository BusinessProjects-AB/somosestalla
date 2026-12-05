/**
 * Configuración central del sitio.
 *
 * Todo lo que diga `PENDIENTE` o valga `null` bloquea la publicación final:
 * `npm run release-check` falla mientras existan (ver scripts/release-check.mjs).
 * Cambia `draft` a `false` solo cuando ese comando pase.
 */

export const PENDING = 'PENDIENTE' as const;

export const site = {
  /** Modo borrador: muestra avisos de revisión y añade `noindex`. */
  draft: true,

  /** Fecha en que se revisó por última vez la información comercial (AAAA-MM-DD). */
  commercialInfoReviewedAt: '2026-12-04',

  community: {
    /** Nombre provisional. No es una marca registrada ni un nombre corporativo. */
    name: 'Café con Criterio',
    isProvisional: true,
    tagline: 'Una iniciativa independiente para conocer el café y entender el negocio',
  },

  owner: {
    /** Nombre público del responsable del sitio. */
    name: 'Alberto Herrera' as string | null,
    /** Cómo aparece su relación con la empresa. */
    role: 'Distribución independiente de productos Gano iTouch Panamá',
    /** Código de afiliado, si se decide publicarlo (opcional). */
    affiliateCode: null as string | null,
    photo: null as string | null,
  },

  contact: {
    /**
     * Número de WhatsApp en formato internacional SIN "+", espacios ni guiones.
     * Ejemplo de formato (no real): 507XXXXXXXX. Mientras sea null, los botones
     * de WhatsApp quedan deshabilitados con una explicación visible.
     */
    whatsapp: '50764246733' as string | null,
    /** Solo se muestran si existen. */
    email: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    youtube: null as string | null,
  },

  mentor: {
    name: 'Yeison',
    /** Rango según lo indica el responsable del sitio. Confirmar redacción con Yeison. */
    rankAsStated: 'Diamante',
    /** "mentor" o "acompañante": pendiente de confirmar con Yeison. */
    confirmedRole: null as 'mentor' | 'acompañante' | null,
    /** Material autorizado por Yeison (foto, biografía). Nada se publica sin esto. */
    authorizedBio: null as string | null,
    authorizedPhoto: null as string | null,
    /** Qué apoyo ofrece realmente y cómo se solicita. */
    supportDescription: null as string | null,
  },
} as const;

/** Enlaces corporativos verificados el 2026-12-04 (respondieron HTTP 200). */
export const corporateLinks = {
  home: 'https://ganoitouchpanama.com/',
  products: 'https://ganoitouchpanama.com/nuestros-productos/',
  returns: 'https://ganoitouchpanama.com/devoluciones/',
  shipping: 'https://ganoitouchpanama.com/envios/',
  terms: 'https://ganoitouchpanama.com/terminos-y-condiciones/',
  payments: 'https://ganoitouchpanama.com/formas-de-pago/',
  affiliation: 'https://ganoitouchpanama.com/afiliacion/',
  planPdf: 'https://ganoitouchpanama.com/wp-content/uploads/2026/08/PlanServilleta2025r.pdf',
  contractPdf:
    'https://ganoitouchpanama.com/wp-content/uploads/2020/08/CONTRATODEAFILIACIONGANOITOUCH.pdf',
} as const;

export function whatsappUrl(message: string): string | null {
  const n = site.contact.whatsapp;
  if (!n || !/^\d{8,15}$/.test(n)) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}
