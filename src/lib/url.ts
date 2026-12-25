import type { Locale } from '../i18n/ui';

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

/**
 * Ruta de una página en un idioma: el español (por defecto) no lleva
 * prefijo y el inglés vive bajo /en/. Los artículos no se duplican:
 * cada post tiene una única URL, en el idioma en que se escribió.
 */
export function localePath(lang: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'es' ? clean : `/en${clean === '/' ? '/' : clean}`;
}

export function localizedUrl(lang: Locale, path: string): string {
  return withBase(localePath(lang, path));
}
