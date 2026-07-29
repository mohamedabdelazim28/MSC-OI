const PRODUCT_SECTIONS = ['courses', 'game', 'dashboard', 'auth'] as const;
const SUPPORTED_LOCALES = ['en', 'ar'] as const;

export function getProductRouteState(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  const locale = SUPPORTED_LOCALES.includes(parts[0] as (typeof SUPPORTED_LOCALES)[number])
    ? parts[0]
    : null;
  const activeSection = locale ? (parts[1] ?? '') : (parts[0] ?? '');

  return {
    activeSection,
    isProductRoute: PRODUCT_SECTIONS.includes(
      activeSection as (typeof PRODUCT_SECTIONS)[number]
    ),
    locale
  };
}
