import type { APIRoute } from 'astro';
import { COOKIE_NAME, isMembershipLevel } from '../../lib/access';

/**
 * Mock login. Accepts a form POST (button `name="level"`) or
 * GET (`?level=pro`). Sets the membership cookie and sends the member home.
 */
export const ALL: APIRoute = async ({ request, cookies, redirect }) => {
  let level: string | undefined;

  if (request.method === 'POST') {
    const form = await request.formData();
    level = String(form.get('level') ?? '');
  } else {
    const params = new URL(request.url).searchParams;
    level = params.get('level') ?? undefined;
  }

  if (!isMembershipLevel(level)) {
    return redirect('/login?error=invalid');
  }

  cookies.set(COOKIE_NAME, level, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  return redirect('/');
};