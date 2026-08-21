// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  // Server output so content is gated per-request (cookies) instead of
  // being baked into static HTML that anyone can view-source.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
});