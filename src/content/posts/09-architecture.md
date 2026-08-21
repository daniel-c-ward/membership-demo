---
title: Architecting a member-gated platform
description: The full system view — auth flow, edge cases, and where the money goes.
level: premium
date: 2025-04-08
---

Welcome to the **Premium** tier. This is where the design-level thinking lives.

## The auth flow

A membership platform is really three loops:

1. **Identity** — who are you? (In this demo: the mock login cookie.)
2. **Entitlement** — what does your level include? (The `level` field map.)
3. **Delivery** — what gets rendered per request? (The server's answer.)

Most leaks happen when these loops are merged. If the page decides based on
something the client could have edited, the client owns the decision.

## Hardening the boring parts

- One place that knows about levels (the access helper)
- Middleware for the global gate, pages for the fine-grained gates
- A single blocked view so "no access" looks intentional

The architecture is deliberately small — a membership demo that grows into
complexity faster than its content makes nobody money.