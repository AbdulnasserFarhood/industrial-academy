# موقع الأكاديمية

موقع ثابت مبني بـ Astro، جاهز للنشر على GitHub Pages، ويدعم اللغة العربية (RTL) بخط تجوال.

## قبل النشر
1. في `astro.config.mjs` عدّل `USERNAME` و `REPO-NAME`.
2. في `src/config/site.ts` عدّل الاسم والإيميل ومعرف Formspree (سجّل على formspree.io وانسخ الـ ID).

## التشغيل محلياً
```bash
npm install
npm run dev
```

## النشر على GitHub Pages
1. ارفع المشروع على مستودع جديد.
2. من Settings ← Pages، اختر Source: **GitHub Actions**.
3. أي push على فرع main بينشر الموقع تلقائياً.

## تعديل المحتوى
- الخدمات: `src/content/ar/services/*.md`
- الأكاديمية: `src/content/ar/academy/*.md` (ضع `youtubeId` لعرض فيديو)
- نصوص الواجهة: `src/i18n/ar.ts`

## إضافة لغة جديدة لاحقاً
انسخ `src/i18n/ar.ts` إلى `en.ts` و `de.ts` وترجمها، وأنشئ `src/content/en/` و `src/content/de/` بنفس بنية المحتوى العربي.
