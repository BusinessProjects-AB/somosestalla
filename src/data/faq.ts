import { conditions, starterPacks } from './business';

export interface FaqItem {
  id: string;
  q: string;
  /** Párrafos. Puede contener HTML simple escrito aquí (sin datos de terceros). */
  a: string[];
  /** Hay información pendiente de confirmar en esta respuesta. */
  pending?: boolean;
}

const packList = starterPacks
  .map((p) => `${p.id}: US$${p.priceUsd.toLocaleString('es-PA')} (${p.units} unidades, ${p.cv} CV)`)
  .join(' · ');

export const faq: FaqItem[] = [
  {
    id: 'solo-consumir',
    q: '¿Puedo comprar el café sin desarrollar el negocio?',
    a: [
      'Sí. Puedes conocer y comprar productos sin hacer actividad comercial, sin recomendar a nadie y sin recibir mensajes sobre el negocio. Si me escribes por productos, hablamos de productos.',
      'El paso concreto (compra como cliente o con código de afiliado, y desde qué cantidad aplica el envío) lo confirmamos por WhatsApp según tu caso, porque la web oficial no publica precios por caja.',
    ],
    pending: true,
  },
  {
    id: 'que-compro',
    q: '¿Qué compro si decido afiliarme?',
    a: [
      `Quien se afilia elige un Paquete Ejecutivo de Éxito: ${packList}. Son productos de consumo y material de inicio.`,
      'Elige según lo que puedas; en el futuro puedes pasar a un paquete más grande y pagar solo la diferencia. Un paquete más grande no es una inversión que se recupere sola, pero si trabajas para ello y te capacitas, puedes avanzar al ritmo que te propongas.',
    ],
  },
  {
    id: 'costes-posteriores',
    q: '¿Qué costes hay después?',
    a: [
      'Para conservar la condición de afiliado activo hay que comprar producto con regularidad. ' +
        conditions.activityContract2020 +
        ' ' +
        conditions.activityWeb2023 +
        ' Estoy confirmando cuál es el requisito vigente.',
      'En el esquema con el que trabajo, la recompra es de 4 cajas por US$96, para tu propio consumo.',
    ],
    pending: true,
  },
  {
    id: 'tareas',
    q: '¿Qué tareas requiere la actividad comercial?',
    a: [
      'Consumir y conocer bien los productos, recomendarlos a personas interesadas, explicar el plan sin exagerar y, si decides formar equipo, acompañar a quienes se afilien con tu patrocinio.',
    ],
  },
  {
    id: 'condiciones-compensacion',
    q: '¿Qué condiciones afectan a las compensaciones?',
    a: [
      conditions.inactive,
      conditions.unclaimed,
      'El binario depende de que exista consumo en ambos lados y se paga sobre el lado con menos puntos. Las tasas publicadas para la primera compra duran 2, 4 o 6 meses según el paquete.',
    ],
  },
  {
    id: 'sin-equipo',
    q: '¿Qué pasa si no formo equipo?',
    a: [
      'Puedes seguir consumiendo y, si alguien te compra producto directamente, obtener la diferencia entre lo que pagas y lo que cobras. Los bonos de generaciones (G5) y el binario dependen del consumo de otras personas: sin equipo, esas compensaciones son cero.',
    ],
  },
  {
    id: 'entrega-devoluciones',
    q: '¿Cómo funcionan la entrega, las devoluciones y la cancelación?',
    a: [conditions.shipping, conditions.returns, conditions.damaged, conditions.cancel],
  },
  {
    id: 'ingresos-garantizados',
    q: '¿Los ingresos están garantizados?',
    a: [
      'No. Los ingresos dependerán de qué tanto estés dispuesto a conectar con otras personas y formar líderes, consumir el producto y recomendarlo con veracidad, y de cumplir los requisitos del plan.',
    ],
  },
  {
    id: 'mas-informacion',
    q: '¿Dónde consigo más información?',
    a: [
      'Escríbeme por WhatsApp con tu pregunta concreta. También puedes revisar los documentos oficiales enlazados en la página de fuentes y consultar directamente a Gano iTouch Panamá.',
    ],
  },
];
