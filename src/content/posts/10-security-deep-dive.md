---
title: Security deep-dive on gated content
description: Threat model for a mock login, and the honest limits of any demo.
level: premium
date: 2025-05-12
---

This post is honest about what a demo can and cannot protect.

## What server gating prevents

- Viewing the source or printing the page to leak locked posts — the HTML
  simply doesn't contain them.
- Editing the DOM or localStorage to "unlock" content — there's nothing client
  side to unlock.

## What it does not prevent

A member can always forge a `membership=premium` cookie in DevTools, because
this is a *mock* login. Real membership security needs real authentication:
signed, HttpOnly, Secure cookies and a payment/identity provider behind them.

Treat this demo as the delivery-layer blueprint. The moment money changes
hands, bolt on a real auth provider — the gating stays exactly where it is.