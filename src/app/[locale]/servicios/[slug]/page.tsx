import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import Image from "next/image";
import { routing, type AppLocale } from "@/i18n/routing";
import { getServices, getProjects } from "@/lib/content";
import { pickText, pickList } from "@/lib/localized";
import { SERVICE_LANDING_HERO } from "@/lib/service-landing-hero";
import Navbar from "@/components/layout/Navbar";
import Contact from "@/components/sections/Contact";
import Testimonials from "@/components/sections/Testimonials";
import ServiceGalleryClient from "@/components/sections/ServiceGalleryClient";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import BackToTop from "@/components/layout/BackToTop";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ebanavision.com";

// Content under this layout (service/project data) comes from the database
// and is edited live from /admin — force dynamic rendering so those edits
// show immediately, same reasoning as src/app/[locale]/layout.tsx.
export const dynamic = "force-dynamic";

async function findService(slug: string) {
  const services = await getServices();
  console.error(
    "[DEBUG servicios]",
    JSON.stringify({ slug, slugType: typeof slug, count: services.length, slugs: services.map((s) => s.slug) })
  );
  return services.find((s) => s.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const appLocale = (hasLocale(routing.locales, locale) ? locale : routing.defaultLocale) as AppLocale;
  const service = await findService(slug);

  if (!service) {
    return { title: "Ebana Visión" };
  }

  const title = `${pickText(service.title, appLocale)} | Ebana Visión`;
  const description = pickText(service.description, appLocale);
  const url = `${SITE_URL}/${appLocale}/servicios/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        es: `${SITE_URL}/es/servicios/${slug}`,
        en: `${SITE_URL}/en/servicios/${slug}`,
        fr: `${SITE_URL}/fr/servicios/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Ebana Visión",
      locale: appLocale,
      type: "website",
    },
  };
}

export default async function ServiceLandingPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;

  const service = await findService(slug);
  if (!service) {
    notFound();
  }

  const t = await getTranslations("servicePage");
  const allProjects = await getProjects();
  const galleryProjects = allProjects.filter((p) => p.category === service.category);
  // Prefer the first gallery project that actually has an image — DB rows
  // without one fall back to the same gradient treatment used everywhere
  // else in the gallery, so a missing photo on project #1 doesn't blank out
  // an otherwise full-bleed hero.
  const heroImage = galleryProjects.find((p) => p.image)?.image ?? null;
  const details = pickList(service.details, appLocale);
  const description = pickText(service.description, appLocale);
  const heroOverride = SERVICE_LANDING_HERO[slug]?.[appLocale];
  const heroTitle = heroOverride?.title ?? pickText(service.title, appLocale);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="relative flex min-h-[70vh] items-end overflow-hidden bg-zinc-950">
          {heroImage ? (
            <Image
              src={heroImage}
              alt={pickText(service.title, appLocale)}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-36">
            <h1 className="mb-4 heading text-4xl leading-tight text-white md:text-6xl">
              {heroTitle}
            </h1>
            {heroOverride?.tagline && (
              <p className="mb-4 text-xl font-medium text-brand-red">{heroOverride.tagline}</p>
            )}
            {description && (
              <p className="mb-8 max-w-xl text-lg text-white/80">{description}</p>
            )}
            <a
              href="#contacto"
              className="inline-block rounded-full bg-brand-red px-6 py-3 font-medium text-white"
            >
              {pickText(service.ctaText, appLocale) || t("heroCta")}
            </a>
          </div>
        </section>

        {details.length > 0 && (
          <section className="bg-zinc-50 py-20 dark:bg-zinc-900">
            <div className="mx-auto max-w-3xl px-4">
              <h2 className="mb-8 heading text-3xl text-zinc-900 md:text-4xl dark:text-white">
                {t("includedHeading")}
              </h2>
              <ul className="space-y-4">
                {details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-red" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {galleryProjects.length > 0 && (
          <section className="bg-white py-20 dark:bg-zinc-950">
            <div className="mx-auto max-w-6xl px-4">
              <div className="mb-10 text-center">
                <h2 className="mb-2 heading text-3xl text-zinc-900 md:text-4xl dark:text-white">
                  {t("galleryHeading")}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400">{t("gallerySubheading")}</p>
              </div>
              <ServiceGalleryClient projects={galleryProjects} />
            </div>
          </section>
        )}

        <Testimonials />

        <section id="contacto" className="bg-zinc-50 py-20 dark:bg-zinc-900">
          <div className="mx-auto max-w-3xl px-4">
            <Contact defaultService={pickText(service.title, appLocale)} />
          </div>
        </section>
      </main>
      <Footer />
      <FloatingContact />
      <BackToTop />
    </>
  );
}
