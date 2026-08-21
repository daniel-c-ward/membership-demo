import { defineMiddleware } from 'astro:middleware';
import { getMembership } from './lib/access';

/**
 * Global gate. Anyone without a membership cookie is sent to /login,
 * except for the login page and the /api endpoints themselves.
 * The restricted page content is never generated for them at all.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const { url, cookies, redirect } = context;
  const path = url.pathname;

  const isLoginPage = path === '/login' || path === '/login/';
  const isApi = path.startsWith('/api/');

  if (isLoginPage || isApi) {
    // Already logged in visitors are sent straight home.
    if (isLoginPage && getMembership(cookies)) {
      return redirect('/');
    }
    return next();
  }

  if (!getMembership(cookies)) {
    return redirect('/login');
  }

  return next();
});