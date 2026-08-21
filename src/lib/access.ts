/**
 * Membership helpers for the server.
 *
 * Unlike the earlier localStorage version, membership lives in an HttpOnly
 * cookie that only the server can read. Pages decide what to render *before*
 * the HTML is sent, so unauthorized content never reaches the browser — no
 * view-source, devtools, or print tricks can reveal it.
 *
 * Import from any page or component:
 *   import { getMembership, hasAccess } from '../lib/access';
 */

import type { AstroCookies } from 'astro';

export type MembershipLevel = 'free' | 'pro' | 'premium';

export const COOKIE_NAME = 'membership';

/** Rank each level so we can compare them. */
export const LEVEL_RANK: Record<MembershipLevel, number> = {
  free: 1,
  pro: 2,
  premium: 3,
};

export function isMembershipLevel(value: string | undefined): value is MembershipLevel {
  return value === 'free' || value === 'pro' || value === 'premium';
}

/** Read the logged-in membership from the request cookie, if any. */
export function getMembership(cookies: AstroCookies): MembershipLevel | undefined {
  const value = cookies.get(COOKIE_NAME)?.value;
  return isMembershipLevel(value) ? value : undefined;
}

/** Can a user with `user` level access content that requires `required`? */
export function hasAccess(
  user: MembershipLevel | undefined,
  required: MembershipLevel,
): boolean {
  if (!user) return false;
  return LEVEL_RANK[user] >= LEVEL_RANK[required];
}

/** Pretty label, e.g. `pro` -> `Pro`. */
export function label(level: MembershipLevel): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

/**
 * Each tier maps to an astral metal worn as an orbital ring:
 * free = Bronze, pro = Silver, premium = Gold.
 */
export type Metal = 'bronze' | 'silver' | 'gold';

export function metal(level: MembershipLevel): Metal {
  return ({ free: 'bronze', pro: 'silver', premium: 'gold' } as const)[level];
}

export const METAL_COLOR: Record<Metal, string> = {
  bronze: '#c98a53',
  silver: '#cdd4e2',
  gold: '#e6bd63',
};

/** Orbital ring number this level commands (free = ring 1, … premium = ring 3). */
export function ringIndex(level: MembershipLevel): number {
  return LEVEL_RANK[level];
}