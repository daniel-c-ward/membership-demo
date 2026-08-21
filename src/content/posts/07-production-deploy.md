---
title: Shipping a membership site to production
description: SSR output, the Node adapter, and what changes when you leave static hosting.
level: pro
date: 2025-03-03
---

When your gating moves to the server, hosting moves with it.

## From static to server

A fully static site can't read cookies per request. This project runs with
`output: 'server'` and the official Node adapter, which means each request is
answered by a small Node server that can decide what to render.

## What you get

- Real per-request gating
- Cookies that survive the dev/prod gap
- A single deploy target: run the standalone server, point a reverse proxy at it

The tradeoff is a longer story than "drop the files on a CDN", but for paid
content it's the only honest option.