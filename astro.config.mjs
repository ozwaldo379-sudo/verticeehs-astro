// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  // El portal de clientes y sus APIs requieren ejecución en servidor (Vercel Functions).
  output: 'server',
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()],
    // Astro 6.3.3 can leave this entrypoint unresolved by Rollup on Windows.
    resolve: {
      alias: {
        'astro/entrypoints/prerender': fileURLToPath(new URL('./node_modules/astro/dist/entrypoints/prerender.js', import.meta.url)),
      },
    },
  },

  integrations: [react()]
});
