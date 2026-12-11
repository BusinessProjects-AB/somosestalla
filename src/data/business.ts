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
  | 'equipo' // explicado por el líder del equipo (Yeison) en una presentación del plan
  | 'aportado' // aportado por el responsable; sin fuente oficial localizada
  | 'pendiente' // falta información o hay discrepancia
  | 'inferido'; // deducido por cálculo a partir de datos confirmados

export const statusLabels: Record<Status, string> = {
  confirmado: 'Confirmado en fuente oficial',
  'ejemplo-oficial': 'Ejemplo de material oficial',
  equipo: 'Explicado por el líder del equipo',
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
  /** Parte de los bonos a la que da acceso el paquete (explicado por el líder del equipo). */
  bonusShare: number;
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
    bonusShare: 0.2,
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
    bonusShare: 0.5,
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
    bonusShare: 1,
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
  pending: [] as string[],
};

/**
 * Regla del G5 explicada por Yeison (2026-12-10): se cobra según el MENOR de los dos
 * paquetes (el tuyo o el de quien se afilia); la diferencia va a la línea ascendente.
 * Se puede subir de paquete hasta el domingo a las 11 p. m. de esa semana.
 */
export const g5Rule =
  'El monto depende del menor de los dos paquetes: el tuyo o el de quien se afilia. Por ejemplo, si tienes ESP2 y alguien se afilia contigo con ESP3, cobras el monto de ESP2. Si subes de paquete antes del domingo a las 11 p. m. de esa misma semana, cobras el bono completo. El bono se paga tanto por afiliaciones nuevas como cuando alguien sube de paquete o vuelve a comprar uno en una promoción.';

/**
 * G5 con ESP1, según la explicación del líder del equipo: US$25 en 1.ª generación,
 * US$5 en 2.ª a 4.ª y US$10 en 5.ª. Se modela la 5.ª como US$5 duplicado con 100 PV,
 * siguiendo la regla de la hoja oficial (con ESP3: US$20 → US$40); ESP1 aporta 100 PV.
 */
export const g5Esp1 = {
  status: 'equipo' as Status,
  perAffiliation: [
    { generation: 1, amountUsd: 25 },
    { generation: 2, amountUsd: 5 },
    { generation: 3, amountUsd: 5 },
    { generation: 4, amountUsd: 5 },
    { generation: 5, amountUsd: 5, amountWithPvRequirementUsd: 10 },
  ],
};

/**
 * G5 con ESP2, según la presentación del equipo («proyección paquete inteligente y
 * empresariales», recibida el 2026-12-10): US$75 · 10 · 10 · 10 · 20. La 5.ª se
 * modela como US$10 duplicado con 100 PV, igual que ESP1 y ESP3.
 */
export const g5Esp2 = {
  status: 'equipo' as Status,
  perAffiliation: [
    { generation: 1, amountUsd: 75 },
    { generation: 2, amountUsd: 10 },
    { generation: 3, amountUsd: 10 },
    { generation: 4, amountUsd: 10 },
    { generation: 5, amountUsd: 10, amountWithPvRequirementUsd: 20 },
  ],
};

/** Binario. */
export const binary = {
  status: 'ejemplo-oficial' as Status,
  /** En el ejemplo oficial: 500 pts emparejados × 17 % = US$85. */
  example: { pairedPoints: 500, rate: 0.17, amountUsd: 85 },
  /**
   * Después del período inicial: 10 % para todos los paquetes (ESP1 tras 2 meses,
   * ESP2 tras 4, ESP3 tras 6). El consumidor («paquete inteligente») siempre al 10 %.
   * Confirmado por Yeison el 2026-12-10.
   */
  afterIntroRate: 0.1,
  afterIntroStatus: 'equipo' as Status,
  /**
   * Puntos sin emparejar (Yeison, 2026-12-10): cada semana se paga sobre los puntos
   * del lado menor; esos puntos se descuentan también del lado mayor y el resto
   * queda en el «banco de puntos» para las semanas siguientes.
   */
  carryOver:
    'Cada semana se paga sobre los puntos del lado más pequeño, en bloques de 100. Esos puntos se descuentan también del lado más grande, y lo que sobra queda guardado en un banco de puntos: no se pierde.',
  /** Tope de pago (Yeison, 2026-12-10). */
  cap: 'La empresa fija un tope de US$300,000 por semana, por código y por país.',
  pending: [] as string[],
};

/** Recompra mensual: 4 cajas, US$96, 56 puntos (explicado por el líder del equipo). */
export const repurchase = {
  boxes: 4,
  priceUsd: 96,
  points: 56,
  priceStatus: 'equipo' as Status,
  /** Tabla oficial: 10 parejas → US$95.20, marcada "17 % por 6 meses". */
  officialTable: [
    { pairs: 10, amountUsd: 95.2 },
    { pairs: 100, amountUsd: 952 },
    { pairs: 1000, amountUsd: 9520 },
  ],
  officialRate: 0.17,
  /** US$95.20 / 10 = US$9.52 por pareja = 56 puntos × 17 %. Coincide con los 56 puntos que indica el equipo. */
  derivedCvPerSide: 56,
  derivedStatus: 'equipo' as Status,
};

/**
 * Requisitos y condiciones extraídos de documentos oficiales.
 * Algunos documentos son antiguos: ver `sources.ts` para fechas y discrepancias.
 */
export const conditions = {
  activity:
    'Para recibir compensaciones en un mes tienes que hacer la recompra de ese mes: 4 cajas por US$96 (56 puntos). Mes con recompra, mes en que cobras lo que te corresponda; mes sin recompra, mes sin compensación.',
  payout:
    'La empresa paga cada semana, los viernes por la mañana, por transferencia bancaria (su aliado es Banco General).',
  bonusShare:
    'Cada paquete da acceso a una parte distinta de los bonos: ESP1 al 20 %, ESP2 al 50 % y ESP3 al 100 %. Puedes subir de paquete más adelante pagando solo la diferencia.',
  consumerAffiliation:
    'Puedes empezar con una afiliación de US$48, que incluye 2 cajas. Con ella compras directamente en la empresa el café y los demás productos, desde US$24 por caja, y reservas tu posición en el equipo de quien te patrocina por si más adelante pasas a un paquete empresarial. No te obliga a nada: para cobrar compensaciones hace falta la recompra mensual de 4 cajas.',
  retailMargin:
    'Si no te afilias, ni siquiera como consumidor, cada producto cuesta US$10 o más por encima del precio de afiliado, y la venta la hacemos nosotros: avísanos por WhatsApp.',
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
