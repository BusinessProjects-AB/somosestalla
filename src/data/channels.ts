/**
 * Orígenes (?o=<id>): de qué canal llega cada persona.
 *
 * Con un ?o válido, el mensaje de WhatsApp termina en «(Llegué desde: <label>)».
 * La persona ve ese texto antes de enviar. El sitio no guarda nada.
 *
 * `example: true` = canal de muestra: solo funciona en modo borrador y el
 * script de QR no lo genera para producción. Bórralos o reemplázalos por
 * canales reales (p. ej. 'taza-fonda-maria', 'tienda-el-carmen').
 */
import { site } from './site';

export type Channel = {
  /** a-z, 0-9 y guiones; máximo 32. */
  id: string;
  /** Texto que verá el miembro en el mensaje. Sin datos personales del visitante. */
  label: string;
  type: 'taza' | 'tienda' | 'vendedor' | 'estado' | 'redes' | 'evento';
  example?: boolean;
};

const channels: Channel[] = [
  { id: 'estado', label: 'Estado de WhatsApp', type: 'estado' },
  { id: 'redes', label: 'Redes sociales', type: 'redes' },
  { id: 'taza-ejemplo', label: 'QR en taza (ejemplo)', type: 'taza', example: true },
  { id: 'tienda-ejemplo', label: 'QR en tiendita (ejemplo)', type: 'tienda', example: true },
  { id: 'vendedor-ejemplo', label: 'QR de vendedor (ejemplo)', type: 'vendedor', example: true },
  { id: 'evento-ejemplo', label: 'Evento (ejemplo)', type: 'evento', example: true },
];

const ID = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?$/;
const seen = new Set<string>();
for (const c of channels) {
  if (!ID.test(c.id) || seen.has(c.id)) throw new Error(`src/data/channels.ts: id no válido o repetido "${c.id}"`);
  if (!c.label.trim() || c.label.length > 60) throw new Error(`src/data/channels.ts: label no válido en "${c.id}"`);
  seen.add(c.id);
}

/** Canales activos: los de ejemplo solo en borrador. */
export const activeChannels: Channel[] = channels.filter((c) => site.draft || !c.example);
