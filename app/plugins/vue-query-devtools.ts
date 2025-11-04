import { VueQueryDevtools } from '@tanstack/vue-query-devtools';

export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.component('VueQueryDevtools', VueQueryDevtools);
});
