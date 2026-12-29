import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://abdulnasserfarhood.github.io',
  base: '/industrial-academy',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
