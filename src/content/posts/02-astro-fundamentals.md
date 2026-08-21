---
title: Astro fundamentals for new members
description: A gentle introduction to pages, layouts, and content collections.
level: free
date: 2024-11-10
---

Astro is a content-focused framework, which makes it a great fit for
membership sites. This free post covers the basics.

## Pages and layouts

Every `.astro` file in `src/pages` becomes a route. Layouts wrap your pages
with shared chrome — headers, footers, and global styles.

## Content collections

Posts live in `src/content/posts` as markdown with typed frontmatter. You can
query them with `getCollection()`, filter by their fields, and render them on
any page. That's exactly how this site's post cards are generated.

If you like this material, the Pro tier dives into collections and routing a
lot deeper.