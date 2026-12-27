import { categories } from './catalog.js';

export const DEFAULT_LANGUAGE = 'ar';

export function routePath(path = '', lang = DEFAULT_LANGUAGE) {
  return lang + '/' + (path ? path + '/' : '');
}

export function route(path = '', params, lang = DEFAULT_LANGUAGE) {
  return './' + routePath(path, lang) + (params?.size ? '?' + params : '');
}

export function routeFromURL(url, base) {
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
  const parts = url.pathname.slice(base.pathname.length).split('/').filter(Boolean);
  const lang = parts[0] === 'en' || parts[0] === 'ar' ? parts.shift() : DEFAULT_LANGUAGE;
  if (parts.at(-1) === 'index.html') parts.pop();
  return { path: parts.join('/'), lang, params: url.searchParams };
}

export function isPage(path) {
  return ['', 'catalogue', 'image-catalogue', 'video-catalogue', 'game', 'calculator', 'about', 'cart', 'not-found'].includes(path) ||
    /^product\/[a-z0-9-]+$/.test(path) || Boolean(categoryFromPath(path));
}

export const categoryPath = id => id === 'all' ? 'catalogue' : 'catalogue/' + id;
export const categoryFromPath = path => categories.find(category => categoryPath(category.id) === path);
export const categoryRoute = (id, lang, params) => route(categoryPath(id), params, lang);
export const quoteRoute = (id, lang) => route('calculator', new URLSearchParams({ product: id }), lang);
export const productRoute = (id, lang) => route('product/' + id, undefined, lang);
