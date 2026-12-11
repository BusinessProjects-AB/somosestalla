/**
 * Catálogo de productos.
 *
 * Origen: fichas públicas de ganoitouchpanama.com recopiladas en el proyecto
 * anterior (agosto 2026) y revisadas parcialmente el 2026-12-04.
 * - `verifiedAt` indica cuándo se comparó la ficha con la web oficial.
 * - `priceUsd`: precio de afiliado por caja según la «Lista de precios» de
 *   Gano iTouch Panamá enviada por el líder del equipo el 2026-12-10. Quien no
 *   está afiliado paga US$10 o más por encima (ver business.ts → retailMargin).
 * - No se incluyen afirmaciones de salud: el ganoderma se describe como
 *   ingrediente, no como prueba de beneficio.
 */
import type { ImageMetadata } from 'astro';

import pioir3en1 from '../assets/products/pioir-3-en-1.png';
import pioirNegro from '../assets/products/pioir-cafe-negro.png';
import pioirCreal from '../assets/products/pioir-creal-spirulina.png';
import pioirChoco from '../assets/products/pioir-chocolate.png';
import pioirLatte from '../assets/products/pioir-latte-rico.png';
import pioirMocha from '../assets/products/pioir-mocha-rico.png';
import pioirShoko from '../assets/products/pioir-shoko-rico.png';
import luvocoSuave from '../assets/products/luvoco-suave.png';
import luvocoMedio from '../assets/products/luvoco-medio.png';
import luvocoFuerte from '../assets/products/luvoco-fuerte.jpg';
import luvocoMaquina from '../assets/products/luvoco-maquina.jpg';
import reskine from '../assets/products/reskine-colageno.png';
import capExcellium from '../assets/products/capsulas-excellium.jpg';
import capGanoderma from '../assets/products/capsulas-ganoderma.jpg';

import nut3en1 from '../assets/nutrition/pioir-3-en-1.png';
import nutNegro from '../assets/nutrition/pioir-cafe-negro.png';
import nutCreal from '../assets/nutrition/pioir-creal-spirulina.png';
import nutChoco from '../assets/nutrition/pioir-chocolate.png';
import nutLatte from '../assets/nutrition/pioir-latte-rico.png';
import nutMocha from '../assets/nutrition/pioir-mocha-rico.png';
import nutShoko from '../assets/nutrition/pioir-shoko-rico.png';
import nutLuvoco from '../assets/nutrition/luvoco.jpg';
import nutReskine from '../assets/nutrition/reskine-colageno.jpg';
import nutExcellium from '../assets/nutrition/capsulas-excellium.png';
import nutGanoderma from '../assets/nutrition/capsulas-ganoderma.png';

export type ProductCategory = 'cafe' | 'bebida' | 'capsula-cafe' | 'equipo' | 'suplemento';

export interface Product {
  slug: string;
  name: string;
  line: string;
  category: ProductCategory;
  /** Frase breve y verificable. */
  summary: string;
  presentation: string | null;
  /** Unidades por caja (sobres/cápsulas), si se conoce. */
  servingsPerBox: number | null;
  /** Volumen personal (PV) y comisionable (CV) por caja. null = no publicado. */
  pv: number | null;
  cv: number | null;
  ingredients: string[] | null;
  preparation: string[] | null;
  allergens: string | null;
  /** Tiene azúcar añadido según la lista de ingredientes publicada. */
  sweetness: 'con azúcar' | 'sin azúcar añadido' | 'sin azúcar ni crema' | null;
  image: ImageMetadata;
  imageNote?: string;
  nutritionImage: ImageMetadata | null;
  priceUsd: number | null;
  source: string;
  verifiedAt: string;
  features?: string[];
}

const AUG = '2026-08 (proyecto anterior)';

export const products: Product[] = [
  {
    slug: 'pioir-cafe-3-en-1',
    name: 'PIOIR Café 3 en 1',
    line: 'PIOIR',
    category: 'cafe',
    summary:
      'Café instantáneo con azúcar, crema no láctea y extracto de Ganoderma lucidum, en sobres individuales.',
    presentation: 'Caja con 20 sobres',
    servingsPerBox: 20,
    pv: 15,
    cv: 14,
    ingredients: ['Café', 'Azúcar', 'Crema no láctea', 'Extracto de Ganoderma lucidum'],
    preparation: [
      'Vacía un sobre en una taza de 6–8 oz.',
      'Agrega agua caliente.',
      'Mezcla y sirve.',
    ],
    allergens: 'La ficha oficial indica que contiene leche y puede contener soja, trigo y cebada.',
    sweetness: 'con azúcar',
    image: pioir3en1,
    nutritionImage: nut3en1,
    priceUsd: 24,
    source: 'https://ganoitouchpanama.com/producto/pioir-cafe-3-en-1/',
    verifiedAt: '2026-12-04',
  },
  {
    slug: 'pioir-cafe-negro',
    name: 'PIOIR Café Negro',
    line: 'PIOIR',
    category: 'cafe',
    summary: 'Café negro instantáneo con extracto de Ganoderma lucidum, sin crema ni azúcar.',
    presentation: 'Caja con 30 sobres',
    servingsPerBox: 30,
    pv: 15,
    cv: 14,
    ingredients: ['Café', 'Extracto de Ganoderma lucidum'],
    preparation: [
      'Vacía un sobre en una taza de 6–8 oz.',
      'Agrega agua caliente.',
      'Mezcla y sirve. Puedes ajustar la cantidad de agua a tu gusto.',
    ],
    allergens:
      'La ficha pública consultada no muestra un aviso de alérgenos en texto. Revisa el envase vigente.',
    sweetness: 'sin azúcar ni crema',
    image: pioirNegro,
    nutritionImage: nutNegro,
    priceUsd: 24,
    source: 'https://ganoitouchpanama.com/producto/pioir-cafe-negro/',
    verifiedAt: AUG,
  },
  {
    slug: 'pioir-latte-rico',
    name: 'PIOIR Latte Rico',
    line: 'PIOIR sin azúcar',
    category: 'cafe',
    summary:
      'Café instantáneo con crema no láctea, leche descremada en polvo y extracto de Ganoderma lucidum. La empresa lo clasifica en su línea “sin azúcar”.',
    presentation: 'Caja con 20 sobres',
    servingsPerBox: 20,
    pv: 17,
    cv: 15,
    ingredients: [
      'Crema no láctea',
      'Café instantáneo',
      'Crema espumosa',
      'Leche descremada en polvo',
      'Extracto de Ganoderma lucidum',
    ],
    preparation: ['Vacía un sobre en una taza de 6–8 oz.', 'Agrega agua caliente.', 'Mezcla y sirve.'],
    allergens:
      'Contiene derivados de leche. La crema incluye ingredientes derivados de jarabe de glucosa: si controlas carbohidratos, revisa la etiqueta.',
    sweetness: 'sin azúcar añadido',
    image: pioirLatte,
    nutritionImage: nutLatte,
    priceUsd: 26,
    source: 'https://ganoitouchpanama.com/producto/latte-rico/',
    verifiedAt: AUG,
  },
  {
    slug: 'pioir-mocha-rico',
    name: 'PIOIR Mocha Rico',
    line: 'PIOIR sin azúcar',
    category: 'cafe',
    summary:
      'Café instantáneo con cacao, leche y extracto de Ganoderma lucidum, de la línea que la empresa denomina “sin azúcar”.',
    presentation: 'Caja con 20 sobres',
    servingsPerBox: 20,
    pv: 17,
    cv: 15,
    ingredients: [
      'Crema no láctea',
      'Café instantáneo',
      'Leche descremada en polvo',
      'Cacao en polvo',
      'Aroma de vainilla',
      'Extracto de malta (cebada)',
      'Extracto de Ganoderma lucidum',
    ],
    preparation: ['Vacía un sobre en una taza de 6–8 oz.', 'Agrega agua caliente.', 'Mezcla y sirve.'],
    allergens: 'Contiene leche; la ficha advierte que puede contener soja, trigo y cebada.',
    sweetness: 'sin azúcar añadido',
    image: pioirMocha,
    nutritionImage: nutMocha,
    priceUsd: 26,
    source: 'https://ganoitouchpanama.com/producto/mocha-rico/',
    verifiedAt: AUG,
  },
  {
    slug: 'luvoco-suave',
    name: 'LUVOCO Cápsula Suave',
    line: 'LUVOCO',
    category: 'capsula-cafe',
    summary: 'Café en cápsula de tostado suave con Ganoderma, para la máquina LUVOCO.',
    presentation: 'Caja con 15 cápsulas',
    servingsPerBox: 15,
    pv: 15,
    cv: 14,
    ingredients: null,
    preparation: ['Usa la máquina LUVOCO compatible.', 'Sigue las indicaciones del equipo para la extracción.'],
    allergens: null,
    sweetness: null,
    image: luvocoSuave,
    nutritionImage: nutLuvoco,
    priceUsd: 24,
    source: 'https://ganoitouchpanama.com/producto/luvoco-suave/',
    verifiedAt: AUG,
  },
  {
    slug: 'luvoco-medio',
    name: 'LUVOCO Cápsula Medio',
    line: 'LUVOCO',
    category: 'capsula-cafe',
    summary: 'Café en cápsula de tostado medio con Ganoderma, para la máquina LUVOCO.',
    presentation: 'Caja con 15 cápsulas',
    servingsPerBox: 15,
    pv: 15,
    cv: 14,
    ingredients: null,
    preparation: ['Usa la máquina LUVOCO compatible.', 'Sigue las indicaciones del equipo para la extracción.'],
    allergens: null,
    sweetness: null,
    image: luvocoMedio,
    nutritionImage: nutLuvoco,
    priceUsd: 24,
    source: 'https://ganoitouchpanama.com/producto/luvoco-medio/',
    verifiedAt: AUG,
  },
  {
    slug: 'luvoco-fuerte',
    name: 'LUVOCO Cápsula Fuerte',
    line: 'LUVOCO',
    category: 'capsula-cafe',
    summary: 'Café en cápsula de tostado oscuro con Ganoderma, para la máquina LUVOCO.',
    presentation: 'Caja con 15 cápsulas',
    servingsPerBox: 15,
    pv: 15,
    cv: 14,
    ingredients: null,
    preparation: ['Usa la máquina LUVOCO compatible.', 'Sigue las indicaciones del equipo para la extracción.'],
    allergens: null,
    sweetness: null,
    image: luvocoFuerte,
    imageNote: 'Imagen recortada de la ficha técnica LUVOCO de Gano iTouch Panamá.',
    nutritionImage: nutLuvoco,
    priceUsd: 24,
    source: 'https://ganoitouchpanama.com/producto/luvoco-fuerte/',
    verifiedAt: AUG,
  },
  {
    slug: 'luvoco-maquina',
    name: 'Máquina LUVOCO',
    line: 'LUVOCO',
    category: 'equipo',
    summary: 'Máquina compacta para preparar las cápsulas LUVOCO Suave, Medio y Fuerte.',
    presentation: 'Equipo',
    servingsPerBox: null,
    pv: null,
    cv: null,
    ingredients: null,
    preparation: [
      'Llena el depósito de agua según el manual.',
      'Inserta una cápsula LUVOCO.',
      'Cierra y acciona la preparación.',
      'Retira la cápsula usada y limpia según las instrucciones.',
    ],
    allergens: null,
    sweetness: null,
    image: luvocoMaquina,
    nutritionImage: null,
    priceUsd: 228,
    source: 'https://ganoitouchpanama.com/producto/luvoco-maquina/',
    verifiedAt: AUG,
    features: [
      'Bomba de 15 bares',
      'Preparación aproximada en 30 segundos',
      'Conexión de 110 V',
      'Recipiente para cápsulas usadas',
    ],
  },
  {
    slug: 'pioir-chocolate',
    name: 'PIOIR Chocolate Drink',
    line: 'PIOIR',
    category: 'bebida',
    summary:
      'Bebida de cacao con azúcar, crema no láctea, leche descremada en polvo y extracto de Ganoderma lucidum. No contiene café.',
    presentation: 'Caja con 20 sobres',
    servingsPerBox: 20,
    pv: 17,
    cv: 15.6,
    ingredients: [
      'Cacao',
      'Azúcar refinada',
      'Crema no láctea',
      'Leche descremada en polvo',
      'Extracto de Ganoderma lucidum',
    ],
    preparation: ['Vacía un sobre en una taza de 6–8 oz.', 'Agrega agua caliente.', 'Mezcla y sirve.'],
    allergens: 'Contiene leche y puede contener soja, trigo y cebada, según la ficha oficial.',
    sweetness: 'con azúcar',
    image: pioirChoco,
    nutritionImage: nutChoco,
    priceUsd: 27,
    source: 'https://ganoitouchpanama.com/producto/pioir-chocolate/',
    verifiedAt: AUG,
  },
  {
    slug: 'pioir-shoko-rico',
    name: 'PIOIR Shoko Rico',
    line: 'PIOIR sin azúcar',
    category: 'bebida',
    summary:
      'Bebida instantánea de cacao con crema, leche y extracto de Ganoderma lucidum, de la línea que la empresa denomina “sin azúcar”.',
    presentation: 'Caja con 20 sobres · 360 g',
    servingsPerBox: 20,
    pv: 17,
    cv: 15.6,
    ingredients: [
      'Crema no láctea',
      'Cacao en polvo',
      'Crema espumante',
      'Leche en polvo',
      'Extracto de malta (cebada)',
      'Aroma de vainilla',
      'Extracto de Ganoderma lucidum',
    ],
    preparation: ['Vacía un sobre en una taza de 6–8 oz.', 'Agrega agua caliente.', 'Mezcla y sirve.'],
    allergens: 'La lista publicada incluye leche y cebada. Revisa el envase para el aviso completo.',
    sweetness: 'sin azúcar añadido',
    image: pioirShoko,
    nutritionImage: nutShoko,
    priceUsd: 27,
    source: 'https://ganoitouchpanama.com/producto/pioir-ganoderma-shoko-rico/',
    verifiedAt: AUG,
  },
  {
    slug: 'pioir-creal-spirulina',
    name: 'PIOIR C’real Spirulina',
    line: 'PIOIR',
    category: 'bebida',
    summary: 'Mezcla instantánea de cereales con extracto de malta, spirulina y Ganoderma lucidum.',
    presentation: 'Caja con 15 sobres',
    servingsPerBox: 15,
    pv: 17,
    cv: 15,
    ingredients: [
      'Cereales instantáneos y extracto de malta',
      'Trigo, maíz, soja y arroz',
      'Spirulina',
      'Azúcar',
      'Crema no láctea',
      'Extracto de Ganoderma lucidum',
    ],
    preparation: ['Vacía un sobre en una taza de 6–8 oz.', 'Agrega agua caliente.', 'Mezcla y sirve.'],
    allergens: 'Contiene leche; la ficha también advierte que puede contener soja, trigo y cebada.',
    sweetness: 'con azúcar',
    image: pioirCreal,
    nutritionImage: nutCreal,
    priceUsd: 26,
    source: 'https://ganoitouchpanama.com/producto/pioir-creal-spirulina/',
    verifiedAt: AUG,
  },
  {
    slug: 'reskine-collagen-drink',
    name: 'Reskine Collagen Drink',
    line: 'Reskine',
    category: 'suplemento',
    summary:
      'Bebida con colágeno de pescado, quinoa líquida y concentrado de jugo de manzana, entre otros ingredientes publicados.',
    presentation: 'Caja con 10 sobres',
    servingsPerBox: 10,
    pv: 31,
    cv: 27.6,
    ingredients: [
      'Colágeno de pescado',
      'Quinoa líquida',
      'Concentrado de jugo de manzana',
      'Betaglucanos de Ganoderma lucidum',
      'Extracto de goji',
      'Aloe vera',
      'Espinaca en polvo',
    ],
    preparation: null,
    allergens: 'La lista de ingredientes incluye colágeno de pescado. Revisa el envase para el aviso completo.',
    sweetness: null,
    image: reskine,
    nutritionImage: nutReskine,
    priceUsd: 47,
    source: 'https://ganoitouchpanama.com/producto/reskine-collagen-drink/',
    verifiedAt: AUG,
  },
  {
    slug: 'capsulas-excellium',
    name: 'Cápsulas Excellium',
    line: 'PIOIR',
    category: 'suplemento',
    summary: 'Suplemento en cápsulas cuyo ingrediente publicado es micelio de Reishi (Ganoderma lucidum).',
    presentation: 'Frasco con 90 cápsulas',
    servingsPerBox: null,
    pv: 41,
    cv: 34.5,
    ingredients: ['Reishi (Ganoderma lucidum), micelio'],
    preparation: null,
    allergens: 'Si tomas medicamentos o tienes una condición de salud, consulta a un profesional antes de usar suplementos.',
    sweetness: null,
    image: capExcellium,
    imageNote: 'Imagen tomada de material oficial anterior; el empaque vigente puede variar.',
    nutritionImage: nutExcellium,
    priceUsd: 59,
    source: 'https://ganoitouchpanama.com/producto/capsulas-pioir-excellium/',
    verifiedAt: AUG,
  },
  {
    slug: 'capsulas-ganoderma',
    name: 'Cápsulas Ganoderma',
    line: 'PIOIR',
    category: 'suplemento',
    summary: 'Suplemento cuyo ingrediente publicado es Reishi (Ganoderma lucidum) de cuerpo fructífero.',
    presentation: null,
    servingsPerBox: null,
    pv: 41,
    cv: 34.5,
    ingredients: ['Reishi (Ganoderma lucidum), cuerpo fructífero'],
    preparation: null,
    allergens: 'Si tomas medicamentos o tienes una condición de salud, consulta a un profesional antes de usar suplementos.',
    sweetness: null,
    image: capGanoderma,
    imageNote: 'Imagen tomada de material oficial anterior; el empaque vigente puede variar.',
    nutritionImage: nutGanoderma,
    priceUsd: 59,
    source: 'https://ganoitouchpanama.com/producto/capsulas-pioir-ganoderma/',
    verifiedAt: AUG,
  },
];

export const categoryLabels: Record<ProductCategory, string> = {
  cafe: 'Café instantáneo',
  'capsula-cafe': 'Café en cápsula',
  bebida: 'Otras bebidas',
  equipo: 'Equipo',
  suplemento: 'Suplementos',
};

/** Fuente y fecha de los precios. */
export const PRICE_LIST_SOURCE = 'Lista de precios de Gano iTouch Panamá (recibida el 2026-12-10)';

/**
 * Productos de la lista de precios que aún no tienen ficha en el sitio
 * (falta imagen, ingredientes o descripción verificada).
 */
export const priceOnly: { name: string; pv: number | null; cv: number | null; priceUsd: number; note?: string }[] = [
  { name: 'PIOIR Rooibos Ganoderma Drink', pv: 17, cv: 15, priceUsd: 26, note: 'Producto nuevo' },
  { name: 'Gano Plus', pv: 105, cv: 115, priceUsd: 189 },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Productos de caja con CV publicado: usados en el explorador de recompra. */
export const boxesWithCv = products.filter(
  (p): p is Product & { cv: number } => p.cv !== null && p.category !== 'suplemento' && p.category !== 'equipo',
);

export const SUPPLEMENT_NOTICE =
  'Los productos son suplementos dietarios: no son medicamentos y no sustituyen una alimentación equilibrada.';
