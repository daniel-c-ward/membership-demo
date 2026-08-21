---
title: Content collections, the practical way
description: Schemas, glob loaders, and filtering posts by frontmatter fields.
level: pro
date: 2025-02-14
---

A membership library without structure turns into a mess. Content collections
give your posts a schema, so a missing `level` field fails loudly instead of
shipping a broken card to members.

## Defining the schema

In `src/content.config.ts` you describe each collection and its fields. For
this site the shape is simple: `title`, `description`, `level`, and `date`.

## Filtering posts per page

`getCollection()` takes a filter function, which is how the listing pages
decide what to pull:

- Free page: `level === 'free'`
- Pro page: `level !== 'premium'`
- Premium and All pages: everything

Since this runs on the server per request, the filter can also consider who's
asking — the All page intentionally doesn't, while the Home page does.