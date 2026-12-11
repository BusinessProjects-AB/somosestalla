/**
 * Configuración central del sitio.
 *
 * Todo lo que diga `PENDIENTE` o valga `null` bloquea la publicación final:
 * `npm run release-check` falla mientras existan (ver scripts/release-check.mjs).
 * Cambia `draft` a `false` solo cuando ese comando pase.
 */

import { waUrl } from '../lib/wa';
import { assertVideo, type VideoRef } from '../lib/video';

export const PENDING = 'PENDIENTE' as const;

/**
 * Video corto de presentación para /cafe/ y /s/<slug>/ (se carga solo al pulsarlo).
 * null = no se muestra. Solo video propio o oficial con autorización; si es de
 * YouTube, se usa youtube-nocookie.com y la página de privacidad lo menciona.
 */
const introVideo = null as VideoRef | null;

export const site = {
  /** Modo borrador: muestra avisos de revisión y añade `noindex`. */
  draft: true,

  introVideo: introVideo ? assertVideo(introVideo, 'site.ts → introVideo') : null,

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
    name: 'Yeison Castañeda',
    /** Rango indicado por Yeison («Diamante GanoExcel»). */
    rankAsStated: 'Diamante GanoExcel',
    /** Confirmado por Yeison el 2026-12-10. */
    confirmedRole: 'mentor' as 'mentor' | 'acompañante' | null,
    /**
     * Biografía enviada por Yeison el 2026-12-10, con dos frases suavizadas
     * («alcanzando su libertad financiera» y «transformar vidas») por la regla del
     * sitio sobre ingresos. Yeison aprobó esta versión el mismo día.
     */
    authorizedBio:
      'Empresario colombiano radicado en Panamá, con trayectoria en el network marketing y en la industria del bienestar en las Américas. Desde 2014 ha construido una organización internacional y un equipo de liderazgo. Su historia muestra que, con visión, fe, disciplina y un sistema duplicable, se puede construir un legado.' as
        | string
        | null,
    /** Foto enviada por Yeison (src/assets/team/yeison.jpg). */
    authorizedPhoto: 'team/yeison.jpg' as string | null,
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

/** Enlace wa.me; por defecto al número del responsable. */
export function whatsappUrl(message: string, number: string | null = site.contact.whatsapp): string | null {
  return waUrl(number, message);
}
