import { defineMiddleware } from 'astro:middleware';

/**
 * Redirecciones permanentes de la antigua página /experiencias a /servicios.
 * Se resuelven antes del enrutado i18n para devolver un 301 real también en
 * las rutas sin prefijo de idioma.
 */
export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  const localized = pathname.match(/^\/(es|en|fr)\/experiencias\/?$/);

  if (localized) {
    return context.redirect(`/${localized[1]}/servicios/${search}`, 301);
  }

  if (/^\/(?:experiencias|servicios)\/?$/.test(pathname)) {
    return context.redirect(`/es/servicios/${search}`, 301);
  }

  return next();
});
