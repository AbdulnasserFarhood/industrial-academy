import { defineConfig } from 'astro/config';

// عدّل هذين السطرين قبل النشر على GitHub Pages:
// USERNAME = اسم حسابك على GitHub
// REPO-NAME = اسم المستودع (repository)
export default defineConfig({
  site: 'https://USERNAME.github.io',
  base: '/REPO-NAME',
  i18n: {
    defaultLocale: 'ar',
    locales: ['ar', 'en', 'de'],
    routing: { prefixDefaultLocale: false },
  },
});
