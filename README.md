# Astro Membership Demo

A proof of concept showing Astro can serve tiered membership content where the server decides what each user sees before HTML is generated. No client-side hiding, no leaked content in view-source.

## What it demonstrates

- **Server-side content gating** via middleware and HttpOnly cookies
- **Three membership tiers** (Free, Pro, Premium) with rank-based access control
- **Content collections** where each post's `level` frontmatter drives the gating
- **Clean separation**: access logic, middleware gate, and page rendering are each small and obvious

## Architecture

```
src/
  lib/access.ts        # Membership types, rank comparison, cookie helpers
  middleware.ts         # Global gate: redirect to /login if no cookie
  pages/
    login.astro        # Tier selection (writes cookie)
    api/login.ts       # Sets the membership cookie
    api/logout.ts      # Clears the cookie
    posts/[slug].astro # Per-post server-rendered gating
    index.astro        # Home: shows posts the user can access
    free.astro         # Free tier listing
    pro.astro          # Pro tier listing
    premium.astro      # Premium tier listing
    all.astro          # All accessible posts
  content/
    posts/*.md         # 12 posts across 3 tiers
```

## How the gating works

1. Middleware checks for a `membership` cookie on every request
2. Missing cookie redirects to `/login` (login page and API endpoints are exempt)
3. Each page reads the cookie, fetches content, and checks `LEVEL_RANK[user] >= LEVEL_RANK[required]`
4. Authorized users see the full content; unauthorized users see a `BlockedView` explaining the required tier
5. The content is never rendered or included in the response for unauthorized users

## Running locally

```sh
pnpm install
pnpm dev
```

Open `http://localhost:4321`. You'll be redirected to `/login` where you can pick a tier. The membership cookie lasts 30 days.

## Tech stack

- [Astro](https://astro.build/) with SSR via `@astrojs/node`
- TypeScript
- Astro Content Collections
- No database, no external auth provider
