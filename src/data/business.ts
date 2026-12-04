/**
 * Datos comerciales y del plan de compensación.
 *
 * Regla: cada valor lleva su fuente y su estado. Los componentes solo deben
 * mostrar cálculos cuyo estado sea `confirmado` o `ejemplo-oficial`.
 * Los valores `pendiente` se muestran como pendientes, nunca como hechos.
 *
 * Moneda: la hoja oficial expresa los paquetes en balboas (B/.), moneda
 * panameña a la par del dólar estadounidense (1 B/. = 1 US$).
 */

export type Status =
  | 'confirmado' // coincide en fuente oficial vigente
  | 'ejemplo-oficial' // figura en material oficial como ejemplo ilustrativo
  | 'aportado' // aportado por el responsable; sin fuente oficial localizada
  | 'pendiente' // falta información o hay discrepancia
  | 'inferido'; // deducido por cálculo a partir de datos confirmados

export const statusLabels: Record<Status, string> = {
  confirmado: 'Confirmado en fuente oficial',
  'ejemplo-oficial': 'Ejemplo de material oficial',
  aportado: 'Aportado; falta fuente oficial',
  pendiente: 'Pendiente de confirmar',
  inferido: 'Deducido por cálculo',
};

export interface StarterPack {
  id: 'ESP1' | 'ESP2' | 'ESP3';
  name: string;
  priceUsd: number;
  units: number;
  pv: number;
  cv: number;
  contents: string[];
  /** Tasa de "Comisiones de Equipo Binario" por primera compra y su duración, según la ficha. */
  introBinaryRate: number;
  introBinaryMonths: number;
  /** Ganancia comercial indicada en la reunión. Base del porcentaje sin confirmar. */
  commercialMarginStated: number;
  source: string;
}

export const starterPacks: StarterPack[] = [
  {
    id: 'ESP1',
    name: 'Paquete Ejecutivo de Éxito 1',
    priceUsd: 200,
    units: 7,
    pv: 100,
    cv: 100,
    contents: [
      '3 cajas PIOIR Café 3 en 1',
      '2 cajas PIOIR Café Negro',
      '1 caja PIOIR Chocolate Drink',
      '1 caja PIOIR Mocha Rico',
      'Kit de inicio, 10 hojas del plan y 10 formularios',
    ],
    introBinaryRate: 0.15,
    introBinaryMonths: 2,
    commercialMarginStated: 0.2,
    source: 'https://ganoitouchpanama.com/producto/pack-esp1/',
  },
  {
    id: 'ESP2',
    name: 'Paquete Ejecutivo de Éxito 2',
    priceUsd: 500,
    units: 18,
    pv: 250,
    cv: 250,
    contents: [
      '8 cajas PIOIR Café 3 en 1',
      '4 cajas PIOIR Café Negro',
      '2 cajas PIOIR Chocolate Drink',
      '1 caja PIOIR C’real Spirulina',
      '1 caja Mocha Rico, 1 Latte Rico y 1 Shoko Rico',
      'Kit de inicio, 10 hojas del plan y 10 formularios',
    ],
    introBinaryRate: 0.16,
    introBinaryMonths: 4,
    commercialMarginStated: 0.5,
    source: 'https://ganoitouchpanama.com/producto/pack-esp2/',
  },
  {
    id: 'ESP3',
    name: 'Paquete Ejecutivo de Éxito 3',
    priceUsd: 1000,
    units: 34,
    pv: 500,
    cv: 500,
    contents: [
      '11 cajas PIOIR Café 3 en 1',
      '8 cajas PIOIR Café Negro',
      '3 cajas PIOIR Chocolate Drink',
      '4 cajas PIOIR C’real Spirulina',
      '4 cajas Shoko Rico, 1 Latte Rico y 1 Mocha Rico',
      '1 frasco Cápsulas Ganoderma y 1 frasco Cápsulas Excellium',
      'Kit de inicio, 10 hojas del plan y 10 formularios',
    ],
    introBinaryRate: 0.17,
    introBinaryMonths: 6,
    commercialMarginStated: 1,
    source: 'https://ganoitouchpanama.com/producto/pack-esp3/',
  },
];

export const PACK_COMPOSITION_NOTE =
  'La empresa indica que la composición de los paquetes depende de la disponibilidad de inventario y puede cambiar.';

/** G5 / Bono de Inicio Rápido — solo existe ejemplo oficial para ESP3. */
export const g5Esp3Example = {
  status: 'ejemplo-oficial' as Status,
  source: 'Plan Servilleta 2025r (PDF oficial, ganoitouchpanama.com)',
  /** Monto por cada persona de esa generación que se afilia con ESP3. */
  perAffiliation: [
    { generation: 1, amountUsd: 150 },
    { generation: 2, amountUsd: 20 },
    { generation: 3, amountUsd: 20 },
    { generation: 4, amountUsd: 20 },
    { generation: 5, amountUsd: 20, amountWithPvRequirementUsd: 40 },
  ],
  /** Nota de la hoja: el monto de 5.ª generación se duplica si mantienes 100 PV o más. */
  fifthGenerationPvRequirement: 100,
  pending: [
    'Montos para afiliaciones con ESP1 y ESP2.',
    'Si el bono aplica también a compras que no son de afiliación.',
    'Requisitos de actividad para cobrar cada generación y período de cálculo.',
  ],
};

/** Binario. */
export const binary = {
  status: 'ejemplo-oficial' as Status,
  /** En el ejemplo oficial: 500 pts emparejados × 17 % = US$85. */
  example: { pairedPoints: 500, rate: 0.17, amountUsd: 85 },
  pending: [
    'Tasa aplicable después del período inicial (2, 4 o 6 meses según el paquete).',
    'Qué ocurre con los puntos que no se emparejan (si se acumulan o se pierden).',
    'Topes de pago y requisitos de calificación (por ejemplo, actividad mínima).',
    'Si la tasa se aplica sobre PV o CV en compras distintas de los paquetes.',
  ],
};

/** Recompra en el esquema de trabajo del responsable. */
export const repurchase = {
  boxes: 4,
  priceUsd: 96,
  priceStatus: 'aportado' as Status,
  /** Tabla oficial: 10 parejas → US$95.20, marcada "17 % por 6 meses". */
  officialTable: [
    { pairs: 10, amountUsd: 95.2 },
    { pairs: 100, amountUsd: 952 },
    { pairs: 1000, amountUsd: 9520 },
  ],
  officialRate: 0.17,
  /** US$95.20 / 10 = US$9.52 por pareja = 56 CV × 17 %; 56 CV = 4 cajas × 14 CV. */
  derivedCvPerSide: 56,
  derivedStatus: 'inferido' as Status,
  meetingRoundedPerPairUsd: 10,
};

/**
 * Requisitos y condiciones extraídos de documentos oficiales.
 * Algunos documentos son antiguos: ver `sources.ts` para fechas y discrepancias.
 */
export const conditions = {
  activityContract2020:
    'El contrato de afiliación publicado (2020) indica renovación automática anual si te mantienes activo con la compra de un mínimo de 50 PV durante un período de 6 meses consecutivos.',
  activityWeb2023:
    'La página “Gana con Ganoitouch” (2023) indica que debes realizar recompra cada mes con un mínimo de productos que te den una calificación en puntos, sin indicar la cifra.',
  ruc: 'Para cobrar compensaciones, el contrato exige estar inscrito en la DGI con RUC activo y emitir factura.',
  inactive:
    'El contrato indica que las bonificaciones y comisiones se cancelan si la persona queda en estado inactivo.',
  unclaimed:
    'Las compensaciones deben reclamarse (con factura) en un plazo de 180 días desde que se generan.',
  cancel:
    'Puedes cancelar la afiliación en cualquier momento, por cualquier razón, mediante notificación por escrito.',
  inventoryLoading:
    'La empresa prohíbe comprar grandes cantidades de producto solo para ganar bonificaciones o avanzar en el plan, y alentar a otros a hacerlo.',
  noIncomeClaims:
    'El contrato prohíbe a los afiliados hacer pronósticos o promesas de ingresos. Por eso este sitio no muestra proyecciones de ganancias.',
  documents:
    'Para afiliarte, la empresa pide ser mayor de edad, copia de cédula o carné de Migración vigente y el documento de contribuyente de la DGI.',
  returns:
    'Devoluciones: dentro de los 7 días naturales desde la recepción, con el producto sin abrir ni usar. Los gastos de devolución corren por cuenta de quien compra. La política no menciona reembolsos.',
  damaged: 'Si el producto llega dañado, la política pide avisar dentro de 24 horas por un medio con constancia.',
  shipping:
    'Envíos: ASAP dentro de Ciudad de Panamá (costo según distancia) y Servientrega a nivel nacional (48–72 horas o 1–3 días, según la misma página). Hay recargos para zonas de difícil acceso.',
  payments:
    'Formas de pago publicadas: efectivo y tarjetas Visa, Mastercard y Clave en oficina; en línea, tarjetas y Yappy; y transferencia ACH.',
} as const;
