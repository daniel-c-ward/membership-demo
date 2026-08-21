---
title: Gating content server-side with middleware
description: Why the server must decide what a member sees, and how to wire it up in Astro.
level: pro
date: 2025-02-01
---

This is a **Pro** post. If you're reading it on the site, the server has
already decided you're allowed to.

## Why not client-side?

A membership site cannot hide premium content in the HTML and then "hide" it
with JavaScript. The moment the content ships to the browser, anyone can open
DevTools, view the source, or hit print and read it. That's why this demo gates
everything on the server: unauthorized requests never receive the restricted
HTML at all.

## The pieces

- A middleware entry point that checks the membership cookie
- An endpoint that sets and clears the cookie
- Pages that read the cookie and render blocked views when access is denied

The whole loop is small, which is the point: gating should be boring and
centralized, not sprinkled through every component.