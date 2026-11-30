// Dedicated landing pages (src/app/[locale]/servicios/[slug]) only exist for
// some services so far. Single source of truth shared by ServicesClient
// (gates the extra CTA) and sitemap.ts (gates which slugs get indexed) —
// add a slug here once its landing page ships.
export const LANDING_PAGE_SLUGS = new Set([
  "fotografia-profesional",
  "marketing-y-estrategia-digital",
]);
