/**
 * Textos cortos para estados de WhatsApp y redes. {link} se sustituye por el
 * enlace personal del miembro con el canal correspondiente (?o=).
 * Sin promesas de ingresos ni beneficios de salud.
 */
export type ShareText = { id: string; channel: 'estado' | 'redes'; text: string };

export const shareTexts: ShareText[] = [
  {
    id: 'curiosidad',
    channel: 'estado',
    text: 'Ahora distribuyo café con ganoderma de forma independiente. Si te da curiosidad, aquí tienes la información, sin presión: {link}',
  },
  {
    id: 'precios',
    channel: 'estado',
    text: '¿Te gusta el café? Te cuento qué productos hay y cuánto cuestan antes de que decidas nada: {link}',
  },
  {
    id: 'negocio',
    channel: 'redes',
    text: 'Estoy construyendo un negocio de distribución de café. Si quieres entender cómo funciona, con sus costes y condiciones, empieza aquí: {link}',
  },
  {
    id: 'reuniones',
    channel: 'estado',
    text: 'Cada semana hay reuniones virtuales para conocer el café y el negocio. Si quieres el enlace, pídemelo: {link}',
  },
];
