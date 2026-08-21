---
title: Performance habits that keep members happy
description: Budgets, image care, and keeping first paint fast even with gated content.
level: pro
date: 2025-03-20
---

Members notice slow pages. A few habits keep the site quick:

## Set a budget

Pick a number — say 1.5 MB of JS — and treat it as a hard limit.

## Render only what's allowed

Server gating has a performance bonus: locked content isn't just hidden, it's
*not rendered*. Smaller HTML, faster time-to-content.

## Cache the right things

The post bodies rarely change; cache aggressively. The membership check touches
only the cookie, which is cheap.

Speed is a feature people upgrade for.