import type { APIRoute } from 'astro';
import { COOKIE_NAME } from '../../lib/access';

/** Clears the membership cookie and returns to the login page. */
export const ALL: APIRoute = async ({ cookies, redirect }) => {
  cookies.delete(COOKIE_NAME, { path: '/' });
  return redirect('/login');
};