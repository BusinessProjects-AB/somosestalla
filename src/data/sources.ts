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
    id: 'equipo',
    title: 'Presentación del plan por el líder del equipo (Yeison, Diamante): audio y hojas anotadas',
    url: null,
    documentDate: '2026-12',
    checkedAt: '2026-12-04',
    note: 'Explicación oral a una persona interesada, con cálculos a mano sobre la hoja oficial. Se usa para los datos del plan; no se publican sus proyecciones de ingresos ni las afirmaciones de salud.',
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
  { topic: 'Tasa binaria después de ese período', value: '10 % para todos los paquetes (ESP1 tras 2 meses, ESP2 tras 4, ESP3 tras 6); consumidor siempre al 10 %', sourceId: 'equipo', status: 'equipo', note: 'Confirmado por Yeison el 2026-12-10.' },
  { topic: 'Ejemplo binario ESP3', value: '500 pts emparejados → US$85', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'G5 con ESP3', value: '1.ª gen. US$150 · 2.ª a 4.ª US$20 · 5.ª US$20 (US$40 con 100 PV o más)', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'G5 con ESP1', value: '1.ª gen. US$25 · 2.ª a 4.ª US$5 · 5.ª US$10', sourceId: 'equipo', status: 'equipo', note: 'La 5.ª generación se modela como US$5 duplicado con 100 PV, igual que la regla de la hoja para ESP3.' },
  { topic: 'G5 con ESP2', value: '1.ª gen. US$75 · 2.ª a 4.ª US$10 · 5.ª US$20', sourceId: 'equipo', status: 'equipo', note: 'Presentación del equipo recibida el 2026-12-10.' },
  { topic: 'Binario de ESP2', value: '250 pts al 16 % = US$40 por pareja', sourceId: 'equipo', status: 'equipo', note: 'Presentación del equipo recibida el 2026-12-10.' },
  { topic: 'Parte de los bonos por paquete', value: 'ESP1 20 % · ESP2 50 % · ESP3 100 %', sourceId: 'equipo', status: 'equipo', note: 'Anotado junto a los paquetes en la hoja oficial. Antes se había interpretado como ganancia comercial.' },
  { topic: 'Puntos de binario de ESP1', value: '100 pts al 15 %', sourceId: 'equipo', status: 'equipo', note: 'Coincide con la ficha del paquete.' },
  { topic: 'Tabla de recompra', value: '10 parejas → US$95.20 (17 % por 6 meses)', sourceId: 'plan', status: 'ejemplo-oficial' },
  { topic: 'Valor por pareja de recompra', value: 'US$9.52 = 56 pts × 17 % · US$5.60 al 10 %', sourceId: 'plan', status: 'equipo', note: 'Los 56 puntos de la recompra los confirma el líder del equipo.' },
  { topic: 'Recompra mensual', value: '4 cajas · US$96 · 56 puntos', sourceId: 'equipo', status: 'equipo', note: 'Mes con recompra, mes con compensación; mes sin recompra, sin compensación.' },
  { topic: 'Ganancia comercial', value: 'US$10 o más por caja sobre el precio de afiliado (desde US$24)', sourceId: 'equipo', status: 'equipo', note: 'Vender es opcional.' },
  { topic: 'Precio de afiliado por caja', value: 'US$24 a US$27 por caja de bebida; cápsulas US$59; colágeno US$47; Gano Plus US$189; máquina LUVOCO US$228', sourceId: 'equipo', status: 'equipo', note: 'Lista de precios de Gano iTouch Panamá recibida el 2026-12-10. Precio de cada producto en su ficha.' },
  { topic: 'Máquina LUVOCO', value: 'US$228 sola (no da puntos; genera bonos como ESP1). Las cajas de cápsulas se compran aparte y sí dan puntos', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'Reuniones semanales', value: 'Lunes 8:00 p. m. «Expandiendo mi visión» · miércoles 7:30 p. m. «Coffee internacional» (hora de Panamá)', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'G5 según paquete', value: 'Se cobra según el menor de los dos paquetes; se puede subir de paquete hasta el domingo 11 p. m. de esa semana', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'Puntos sin emparejar', value: 'Se paga sobre el lado menor; el resto queda en un banco de puntos', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'Tope del binario', value: 'US$300,000 por semana, por código y por país', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'G5 en ascensos y promociones', value: 'Se paga también cuando alguien sube de paquete o recompra un paquete en promoción', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'Plataforma de las reuniones', value: 'Zoom; el enlace se pide por WhatsApp', sourceId: 'equipo', status: 'equipo', note: 'Yeison y Alejandro, 2026-12-10.' },
  { topic: 'Contrato vigente', value: 'El contrato de afiliación publicado (2020) es el que se utiliza', sourceId: 'equipo', status: 'equipo', note: 'Yeison, 2026-12-10.' },
  { topic: 'Afiliación de consumidor', value: 'US$48, incluye 2 cajas; después compra directa en la empresa desde US$24 por caja', sourceId: 'responsable', status: 'aportado' },
  { topic: 'Precio sin afiliación', value: 'US$10 o más por encima del precio de afiliado; la venta la hace el distribuidor', sourceId: 'responsable', status: 'aportado' },
  { topic: 'Requisito de actividad', value: 'Recompra mensual de 4 cajas (56 pts)', sourceId: 'equipo', status: 'equipo', note: 'El contrato publicado (2020) decía 50 PV en 6 meses; prevalece la explicación vigente del equipo.' },
  { topic: 'Pago de compensaciones', value: 'Semanal, viernes por la mañana, por transferencia (Banco General)', sourceId: 'equipo', status: 'equipo' },
  { topic: 'Países', value: 'Más de 80; 16 en las Américas', sourceId: 'equipo', status: 'equipo' },
  { topic: 'Presencia en Panamá', value: 'Desde sept. 2015; sucursales en Ciudad de Panamá, Santiago (2019) y David (2021)', sourceId: 'equipo', status: 'equipo' },
  { topic: 'RUC y factura para cobrar', value: 'Obligatorio', sourceId: 'contrato', status: 'confirmado', note: 'Según el contrato de 2020.' },
  { topic: 'Cancelación de la afiliación', value: 'En cualquier momento, por escrito', sourceId: 'contrato', status: 'confirmado', note: 'Según el contrato de 2020.' },
  { topic: 'Devoluciones', value: '7 días naturales, sin abrir ni usar; envío a cargo de quien compra', sourceId: 'devoluciones', status: 'confirmado' },
  { topic: '“12 formas de ganar”', value: 'Venta directa, G5, superestrella, rebaja personal, binario, diamante diferencial, G5 por compresión, liderazgo, fondo global, múltiples centros de negocio, vehículo y bono estudiantil', sourceId: 'equipo', status: 'equipo', note: 'Video de Hugo Díaz (Diamante Corona, Gano Excel Colombia), indicado por Yeison el 2026-12-10. No se publica el video; se resume la mecánica sin montos de rangos altos.' },
];

/** Discrepancias materiales detectadas. Los cálculos afectados no se publican. */
export const discrepancies = [
  {
    title: 'Requisito para mantenerse activo',
    detail:
      'El contrato de 2020 habla de 50 PV en 6 meses consecutivos. El líder del equipo explica que se cobra cada mes en que se hace la recompra de 4 cajas (56 puntos), en línea con la página de 2023. El sitio usa la versión del equipo.',
  },
  {
    title: 'Tasa usada en los ejemplos',
    detail:
      'La hoja oficial y la presentación calculan con 15 % o 17 % en ejemplos de meses o años, pero esas tasas solo duran 2 a 6 meses; después la tasa es del 10 %. Por eso el sitio no reproduce esos totales.',
  },
  {
    title: 'Entidad que figura en los avisos',
    detail:
      'Una ficha menciona “Gano Itouch Corporation” y otras “Gano Excel S.A.”; el contrato es con Gano iTouch Panamá Corporation.',
  },
];

/** Lo que falta antes de publicar. Se muestra solo en modo borrador. */
export const blockers: { item: string; where: string; blocking: boolean }[] = [
  { item: 'Historia personal real y foto', where: 'src/components/Story.astro', blocking: true },
  { item: 'Revisar con la empresa sus políticas de publicidad para fotos de producto y mención de la marca (los diagramas del plan son de elaboración propia)', where: 'Gano iTouch Panamá (Políticas y Procedimientos)', blocking: false },
  { item: 'Nombre definitivo de la comunidad', where: 'src/data/site.ts → community', blocking: true },
  { item: 'Dominio propio y URL final. Obligatorio antes de imprimir cualquier QR', where: 'Variables SITE_URL / BASE_PATH', blocking: false },
  { item: 'Nombre y logo de la empresa: según Yeison se puede decir «distribuidor independiente de Gano iTouch Panamá» y usar imágenes de producto, pero no el logo ni la marca como propia. Conviene confirmarlo por escrito con la empresa', where: 'Todo el sitio', blocking: false },
  { item: 'Confirmación de la empresa sobre la venta de café por taza o reenvasado y sobre la mención de la marca en QR y puntos de venta', where: 'Gano iTouch Panamá', blocking: false },
  { item: 'Contenido de la guía /empezar/ revisado por Yeison', where: 'src/pages/empezar.astro', blocking: true },
  { item: 'Consentimiento escrito de cada miembro antes de publicar su página', where: 'src/data/members.ts → consentAt', blocking: true },
  { item: 'Videos del tour: enlaces oficiales y autorización para usarlos (los de la herramienta de embudos que usa el equipo no sirven tal cual: prometen ingresos, hacen afirmaciones de salud o son de Colombia)', where: 'src/data/tour.ts', blocking: false },
  { item: 'Canales de ejemplo: sustituirlos por los puntos reales (tazas, tiendas, vendedores)', where: 'src/data/channels.ts', blocking: false },
];
