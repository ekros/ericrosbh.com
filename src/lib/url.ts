/**
 * Prefija una ruta interna con la base del sitio.
 * En la URL provisional de GitHub Pages la base es '/ericrosbh.com';
 * con el dominio propio será '/'. Así los enlaces funcionan en ambos casos.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '/') return `${base}/`;
  return `${base}/${path.replace(/^\//, '')}`;
}
