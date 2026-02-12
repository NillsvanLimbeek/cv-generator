import { fileURLToPath } from 'node:url';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxt/image', '@nuxt/test-utils', '@nuxthub/core'],
  css: ['./app/assets/css/main.css'],
  plugins: ['./app/plugins/vue-query.ts', './app/plugins/vue-query-devtools.ts'],
  build: {
    transpile: ['@tanstack/vue-query-devtools'],
  },
  alias: {
    constants: fileURLToPath(new URL('./app/contstants/', import.meta.url)),
    models: fileURLToPath(new URL('./app/models/', import.meta.url)),
  },
  hub: {
    database: true,
  },
  runtimeConfig: {
    googleClientId: '',
    googleClientSecret: '',
  },
  vite: {
    plugins: [
      tailwindcss(),
      paraglideVitePlugin({
        project: './project.inlang',
        outdir: './app/i18n/',
      }),
    ],
  },
});
