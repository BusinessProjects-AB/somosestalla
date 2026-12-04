/**
 * Construye rutas internas respetando `base` (despliegue en subdirectorio).
 * Uso: href={url('/productos/')} o href={url('/#contacto')}
 */
const BASE = import.meta.env.BASE_URL; // siempre termina en "/" con trailingSlash: 'always'

export function url(path = '/'): string {
  const clean = path.replace(/^\/+/, '');
  return `${BASE.endsWith('/') ? BASE : `${BASE}/`}${clean}`;
}

export function formatUsd(n: number, decimals = 2): string {
  return `US$${n.toLocaleString('es-PA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
}
