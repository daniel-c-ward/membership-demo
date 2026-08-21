---
title: Case study — gating a real library
description: A walkthrough of moving a top-tier astro site from static to gated.
level: premium
date: 2025-06-20
---

The final Premium post is a story of a real migration.

## Before

The site was static: every article in the bundle, "member-only" meant a client
side overlay. Members quickly discovered that the checkout button was optional.

## After

The site moved to SSR, added the membership cookie, and the middleware gate.
The "member-only" tag now means the HTML only exists for members. Support
tickets about leaked content stopped overnight.

## Numbers

- Time to flip the architecture: one focused week
- Support tickets mentioning leaks: zero after the switch
- Upgrade rate from Free: up, because blocks looked like blocks

That's the whole pitch: gate on the server, and the content behaves the way
your pricing promises it does.