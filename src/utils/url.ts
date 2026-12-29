// يضيف مسار القاعدة (base) تلقائياً، مهم لـ GitHub Pages
export const url = (path = ''): string =>
  import.meta.env.BASE_URL + path.replace(/^\//, '');
