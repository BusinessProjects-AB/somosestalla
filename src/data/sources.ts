/**
 * Registro de datos: dato | fuente | fecha | estado.
 * Se publica en /fuentes/ para que cualquier persona pueda comprobarlo.
 */
import type { Status } from './business';

export interface SourceDoc {
  id: string;
  title: string;
  url: string | null;
  /** Fecha visible del documento o, si no la tiene, la de su ruta de carga. */
  documentDate: string;
  checkedAt: string;
  note: string;
}

export const documents: SourceDoc[] = [
  {
    id: 'plan',
    title: 'Hoja “Oportunidad de negocio” / Plan Servilleta 2025r (PDF, 2 páginas)',
    url: 'https://ganoitouchpanama.com/wp-content/uploads/2026/08/PlanServilleta2025r.pdf',
    documentDate: 'Nombre de archivo 2025r; cargado en 2026/08',
    checkedAt: '2026-12-04',
    note: 'Es un resumen con ejemplos. La propia hoja remite al Plan de Compensación completo de Gano iTouch Panamá Corp., que no está publicado en la web.',
  },
  {
    id: 'contrato',
    title: 'Acuerdo de Afiliados Independientes (PDF)',
    url: 'https://ganoitouchpanama.com/wp-content/uploads/2020/08/CONTRATODEAFILIACIONGANOITOUCH.pdf',
    documentDate: 'Cargado en 2020/08',
    checkedAt: '2026-12-04',
    note: 'Versión de 2020. Hay que confirmar que siga vigente. Remite a una “Declaración de Políticas y Procedimientos” que no está publicada.',
  },
  {
    id: 'paquetes',
    title: 'Fichas de Paquete Ejecutivo ESP1, ESP2 y ESP3',
    url: 'https://ganoitouchpanama.com/producto/pack-esp1/',
    documentDate: 'Sin fecha visible',
    checkedAt: '2026-12-04',
    note: 'Indican PV, CV, composición y tasa binaria por primera compra. No muestran precio.',
  },
  {
    id: 'devoluciones',
    title: 'Política de devoluciones',
    url: 'https://ganoitouchpanama.com/devoluciones/',
    documentDate: '2024-06-18',
    checkedAt: '2026-12-04',
    note: '',
  },
  {
    id: 'envios',
    title: 'Política de envíos',
    url: 'https://ganoitouchpanama.com/envios/',
    documentDate: '2023-03-26',
    checkedAt: '2026-12-04',
    note: 'Indica dos plazos distintos para Servientrega (48–72 h y 1–3 días).',
  },
  {
    id: 'gana',
    title: 'Página “Gana con Ganoitouch”',
    url: 'https://ganoitouchpanama.com/gana-con-gano/',
    documentDate: '2023-03-31',
    checkedAt: '2026-12-04',
    note: 'Texto general, sin porcentajes ni montos.',
  },
  {
    id: 'afiliacion',
    title: 'Página de afiliación',
    url: 'https://ganoitouchpanama.com/afiliacion/',
    documentDate: 'Sin fecha visible',
    checkedAt: '2026-12-04',
    note: 'Lista documentos requeridos. No indica costo de afiliación.',
  },
  {
    id: 'reunion',
    title: 'Explicación en reunión (tableros, transcripción y PDF reorganizado)',
    url: null,
    documentDate: 'Sin fecha',
    checkedAt: '2026-12-04',
    note: 'Material de una reunión, no un documento corporativo. Los archivos no estaban en la carpeta del proyecto al preparar este borrador.',
  },
  {
    id: 'responsable',
    title: 'Información aportada por el responsable del sitio',
    url: null,
    documentDate: '2026-12-04',
    checkedAt: '2026-12-04',
    note: 'Datos indicados directamente por el responsable; se marcan para confirmar con la empresa.',
  },
];

export interface DataPoint {
  topic: string;
  value: string;
  sourceId: string;
  status: Status;
  note?: string;
}

export const dataPoints: DataPoint[] = [
  { topic: 'Precio ESP1', value: 'B/.200 (US$200) · 7 cajas', sourceId: 'plan', status: 'confirmado', note: 'También aportado por el responsable. La ficha web no muestra precio.' },
  { topic: 'Precio ESP2', value: 'B/.500 (US$500) · 18 cajas', sourceId: 'plan', status: 'confirmado' },
  { topic: 'Precio ESP3', value: 'B/.1,000 (US$1,000) · 34 cajas', sourceId: 'plan', status: 'confirmado' },
  { topic: 'PV / CV de ESP1, ESP2, ESP3', value: '100/100 · 250/250 · 500/500', sourceId: 'paquetes', status: 'confirmado' },
  { topic: 'Composición ESP3', value: '34 unidades (detalle en la ficha)', sourceId: 'paquetes', status: 'confirmado', note: 'Sujeta a inventario.' },
  { topic: 'Tasa binaria por primera compra', value: 'ESP1 15 % por 2 meses · ESP2 16 % por 4 meses · ESP3 17 % por 6 meses', sourceId: 'paquetes', status: 'confirmado' },
  { topic: 'Tasa binaria después de ese período', value: 'No publicada', sourceId: 'paquetes', status: 'pendiente' },
  { topic: 'Ejemplo binario ESP3', value: '500 pts emparejados → US$85', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'G5 con ESP3', value: '1.ª gen. US$150 · 2.ª a 4.ª US$20 · 5.ª US$20 (US$40 con 100 PV o más)', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'G5 con ESP1 / ESP2', value: 'No publicado', sourceId: 'plan', status: 'pendiente' },
  { topic: 'Tabla de recompra', value: '10 parejas → US$95.20 (17 % por 6 meses)', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'Valor por pareja de recompra', value: 'US$9.52 = 56 CV × 17 % (56 CV = 4 cajas de 14 CV)', sourceId: 'plan', status: 'inferido', note: 'En la reunión se redondeó a US$10; no es una cifra contractual.' },
  { topic: 'Recompra: 4 cajas por US$96', value: 'US$96', sourceId: 'responsable', status: 'aportado', note: 'La web oficial no muestra precios por caja.' },
  { topic: 'Ganancia comercial', value: '20 % (ESP1), 50 % (ESP2), 100 % (ESP3)', sourceId: 'responsable', status: 'pendiente', note: 'No figura en la hoja oficial. Falta confirmar sobre qué se calcula (costo, precio de venta u otra base).' },
  { topic: 'Requisito de actividad', value: '50 PV en 6 meses (contrato 2020) vs. recompra mensual (web 2023)', sourceId: 'contrato', status: 'pendiente', note: 'Las dos fuentes no coinciden. Confirmar el requisito vigente.' },
  { topic: 'RUC y factura para cobrar', value: 'Obligatorio', sourceId: 'contrato', status: 'confirmado', note: 'Según el contrato de 2020.' },
  { topic: 'Cancelación de la afiliación', value: 'En cualquier momento, por escrito', sourceId: 'contrato', status: 'confirmado', note: 'Según el contrato de 2020.' },
  { topic: 'Devoluciones', value: '7 días naturales, sin abrir ni usar; envío a cargo de quien compra', sourceId: 'devoluciones', status: 'confirmado' },
  { topic: 'Precio por caja / por porción', value: 'No publicado', sourceId: 'paquetes', status: 'pendiente' },
  { topic: '“12 formas de ganar”', value: 'Mencionado sin detalle', sourceId: 'plan', status: 'pendiente' },
];

/** Discrepancias materiales detectadas. Los cálculos afectados no se publican. */
export const discrepancies = [
  {
    title: 'Requisito para mantenerse activo',
    detail:
      'El contrato de 2020 habla de 50 PV en 6 meses consecutivos; la página de 2023 habla de recompra mensual con un mínimo de puntos sin cifra. Mientras no se confirme, el sitio no indica un mínimo concreto.',
  },
  {
    title: 'Tasa binaria a largo plazo',
    detail:
      'Las fichas indican 15 %, 16 % o 17 % solo durante 2, 4 o 6 meses tras la primera compra. La hoja usa 17 % en todos sus ejemplos. No se publica ninguna cifra para después de ese período.',
  },
  {
    title: 'Ganancia comercial de 20 %, 50 % y 100 %',
    detail:
      'Procede de la reunión, no de la hoja oficial, y no se sabe sobre qué base se calcula. No se publica ningún cálculo de reventa.',
  },
  {
    title: 'Entidad que figura en los avisos',
    detail:
      'Una ficha menciona “Gano Itouch Corporation” y otras “Gano Excel S.A.”; el contrato es con Gano iTouch Panamá Corporation.',
  },
];

/** Lo que falta antes de publicar. Se muestra solo en modo borrador. */
export const blockers: { item: string; where: string; blocking: boolean }[] = [
  { item: 'Número de WhatsApp confirmado', where: 'src/data/site.ts → contact.whatsapp', blocking: true },
  { item: 'Historia personal real y foto', where: 'src/components/Story.astro', blocking: true },
  { item: 'Papel de Jason (mentor o acompañante), biografía, foto y apoyo disponible, aprobados por él', where: 'src/data/site.ts → mentor', blocking: true },
  { item: 'Revisar con la empresa sus políticas de publicidad para fotos de producto y mención de la marca (los diagramas del plan son de elaboración propia)', where: 'Gano iTouch Panamá (Políticas y Procedimientos)', blocking: false },
  { item: 'Nombre definitivo de la comunidad', where: 'src/data/site.ts → community', blocking: true },
  { item: 'Requisito de actividad vigente (50 PV en 6 meses o recompra mensual)', where: 'src/data/business.ts y faq.ts', blocking: true },
  { item: 'Precio de recompra (US$96 por 4 cajas) y precios por caja', where: 'src/data/business.ts y products.ts', blocking: false },
  { item: 'Base de la ganancia comercial (20/50/100 %)', where: 'src/data/business.ts', blocking: false },
  { item: 'Tasa binaria después del período inicial, topes y puntos sin emparejar', where: 'src/data/business.ts → binary.pending', blocking: false },
  { item: 'Montos G5 para ESP1 y ESP2', where: 'src/data/business.ts → g5Esp3Example', blocking: false },
  { item: 'Vigencia del contrato de 2020', where: 'Gano iTouch Panamá', blocking: false },
  { item: 'Materiales de la reunión (transcripciones, fotos de tableros, PDF reorganizado) para archivarlos en docs/reunion/', where: 'docs/reunion/', blocking: false },
  { item: 'Ruta 97: pasos documentados antes de mencionarla', where: 'src/components/Route.astro', blocking: false },
  { item: 'Dominio propio y URL final', where: 'Variables SITE_URL / BASE_PATH', blocking: false },
];
