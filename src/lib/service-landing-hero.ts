import type { AppLocale } from "@/i18n/routing";

// Per-landing-page hero copy (brand line + tagline), distinct from the
// Service.title used everywhere else (homepage card, modal, nav) — this is
// bespoke marketing copy for the dedicated page, not DB-driven generic text.
// Slugs without an entry here just render the service's own title as H1 and
// skip the tagline, so future landing pages work without needing this.
export const SERVICE_LANDING_HERO: Partial<
  Record<string, Record<AppLocale, { title: string; tagline: string }>>
> = {
  "fotografia-profesional": {
    es: { title: "Ebana Visión Estudio", tagline: "Líderes en fotografía profesional" },
    en: { title: "Ebana Visión Studio", tagline: "Leaders in professional photography" },
    fr: { title: "Ebana Visión Studio", tagline: "Leaders de la photographie professionnelle" },
  },
  "marketing-y-estrategia-digital": {
    es: {
      title: "Tu marca merece ser vista",
      tagline: "Estrategia de contenido y publicidad digital que convierte seguidores en clientes",
    },
    en: {
      title: "Your brand deserves to be seen",
      tagline: "Content strategy and digital advertising that turns followers into customers",
    },
    fr: {
      title: "Votre marque mérite d'être vue",
      tagline: "Stratégie de contenu et publicité digitale qui transforme vos abonnés en clients",
    },
  },
};
