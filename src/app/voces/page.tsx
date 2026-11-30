import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getVocesGuests, getVocesSettings } from "@/lib/voces";
import { VOCES_HOSTS } from "@/lib/voces-hosts";
import YouTubeEmbed from "@/components/voces/YouTubeEmbed";
import GuestCard from "@/components/voces/GuestCard";
import VocesContactForm from "@/components/voces/VocesContactForm";
import VocesMobileNav from "@/components/voces/VocesMobileNav";

export const dynamic = "force-dynamic";

// This route lives outside the [locale] tree, so it doesn't inherit the
// metadataBase set in src/app/[locale]/layout.tsx — without one, Next.js
// falls back to http://localhost:3000 to resolve the relative image paths
// below, breaking every WhatsApp/social share preview in production.
const VOCES_SITE_URL = "https://voces.ebanavision.com";

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(VOCES_SITE_URL),
    title: "Voces de Cambio | Historias que inspiran, voces que transforman",
    description:
      "Voces de Cambio acerca a los jóvenes a las experiencias de profesionales que, con su trabajo y perseverancia, están dejando huella en Guinea Ecuatorial. Un programa de entrevistas producido por Ebana Visión.",
    openGraph: {
      title: "Voces de Cambio | Historias que inspiran, voces que transforman",
      description:
        "Un programa de entrevistas que acerca a los jóvenes las trayectorias de profesionales que están dejando huella en Guinea Ecuatorial.",
      images: ["/voces/banner.jpg"],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Voces de Cambio",
      description: "Historias que inspiran, voces que transforman.",
      images: ["/voces/banner.jpg"],
    },
  };
}

const PILLARS = [
  {
    title: "Inspirar",
    body: "Descubrir historias reales que demuestran lo que se puede construir con visión, preparación y perseverancia.",
  },
  {
    title: "Orientar",
    body: "Compartir experiencias y aprendizajes que puedan servir de referencia a quienes comienzan su camino profesional.",
  },
  {
    title: "Motivar a emprender",
    body: "Animar a los jóvenes a convertir sus ideas, talentos y aspiraciones en proyectos concretos.",
  },
];

const REASONS = [
  {
    title: "Compartir experiencia",
    body: "Contar los aprendizajes que han marcado tu trayectoria.",
  },
  {
    title: "Inspirar a otros",
    body: "Ayudar a los jóvenes a descubrir nuevas perspectivas y posibilidades.",
  },
  {
    title: "Dejar una referencia",
    body: "Contribuir a que las experiencias profesionales de hoy también sirvan de orientación mañana.",
  },
];

const STEPS = [
  {
    title: "Primer contacto",
    body: "Conocemos tu trayectoria y valoramos los temas que podrían aportar más valor a la conversación.",
  },
  {
    title: "Preparación",
    body: "Coordinamos contigo el enfoque de la entrevista y los aspectos prácticos de la participación.",
  },
  {
    title: "Grabación",
    body: "Compartimos una conversación de aproximadamente 30 minutos, centrada en tu historia, tu experiencia y tus aprendizajes.",
  },
  {
    title: "Publicación",
    body: "El episodio se prepara para su publicación en los canales oficiales del programa, de acuerdo con las condiciones previamente acordadas.",
  },
];

function whatsappLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export default async function VocesDeCambioPage() {
  // This deployment of the shared codebase doesn't connect to the database
  // that holds Voces de Cambio's content — only the independent
  // voces.ebanavision.com deployment does. Send anyone who lands on
  // /voces here (old links, typos) to the real site instead of erroring.
  const hostname = (await headers()).get("host")?.split(":")[0] ?? "";
  if (!VOCES_HOSTS.includes(hostname)) {
    redirect("https://voces.ebanavision.com");
  }

  const [guests, settings] = await Promise.all([getVocesGuests(), getVocesSettings()]);

  const whatsappNumber = settings?.whatsappNumber || null;
  const participationMessage =
    "Hola, soy [nombre]. Me gustaría conversar sobre una posible participación en Voces de Cambio.";
  const waHref = whatsappNumber ? whatsappLink(whatsappNumber, participationMessage) : null;

  return (
    <div className="bg-black text-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-zinc-900 bg-black/90 backdrop-blur">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Image src="/voces/logo-header.png" alt="Voces de Cambio" width={676} height={755} className="h-16 w-auto object-contain sm:h-36" />
          <nav className="hidden gap-6 text-sm text-zinc-300 sm:flex">
            {settings?.showHistoriaSection !== false && (
              <a href="#historia" className="hover:text-white">Nuestra historia</a>
            )}
            {settings?.showMisionSection !== false && (
              <a href="#mision" className="hover:text-white">Nuestra misión</a>
            )}
            <a href="#invitados" className="hover:text-white">Invitados</a>
            <a href="#participar" className="hover:text-white">Escríbenos ahora</a>
          </nav>
          <div className="flex items-center gap-2">
            <VocesMobileNav
              showHistoria={settings?.showHistoriaSection !== false}
              showMision={settings?.showMisionSection !== false}
            />
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
              >
                Conversar
              </a>
            )}
          </div>
        </div>
      </header>

      {/* SECTION 1 — PORTADA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/voces/banner.jpg" alt="" fill priority className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 py-28 text-center sm:py-36">
          <h1 className="heading text-4xl text-white sm:text-6xl">
            Historias que inspiran, <span className="text-red-600">voces que transforman.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
            Detrás de cada trayectoria profesional hay decisiones, desafíos y aprendizajes que pueden
            inspirar a toda una generación.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-300">
            Voces de Cambio acerca a los jóvenes a las experiencias de profesionales que, con su trabajo
            y perseverancia, están dejando huella en Guinea Ecuatorial.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#historia"
              className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700"
            >
              Conoce nuestro proyecto
            </a>
            <a
              href="#invitados"
              className="rounded-lg border border-zinc-700 px-6 py-3 font-medium text-white hover:border-white"
            >
              Descubre las entrevistas
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2 — NUESTRA HISTORIA */}
      {settings?.showHistoriaSection !== false && (
      <section id="historia" className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="heading text-3xl text-zinc-900 sm:text-4xl">
            Una idea que nació para inspirar a las nuevas generaciones.
          </h2>
          <div className="mt-6 space-y-5 text-zinc-600">
            <p>
              Voces de Cambio nació con una idea: reconocer a mujeres que han construido trayectorias
              profesionales destacadas y acercar sus historias a las jóvenes que buscan referentes para
              orientar su futuro.
            </p>
            <p>
              Queríamos que pudieran conocer de cerca a mujeres que les demostraran, a través de sus propias
              experiencias, que es posible avanzar, superar obstáculos y construir una carrera profesional.
            </p>
            <p>
              La buena acogida de la iniciativa nos llevó a ampliar la visión. Hoy, Voces de Cambio abre ese
              espacio a hombres y mujeres cuyas trayectorias profesionales pueden servir de inspiración,
              orientación y ejemplo para las nuevas generaciones.
            </p>
            <p className="font-medium text-zinc-900">
              Porque las experiencias de quienes ya han recorrido un camino pueden ayudar a otros a encontrar
              el suyo.
            </p>
          </div>

          {settings?.originVideoYoutubeId ? (
            <div className="mt-10">
              <YouTubeEmbed youtubeId={settings.originVideoYoutubeId} title="Origen de Voces de Cambio" />
            </div>
          ) : (
            <div className="mt-10 flex aspect-video w-full items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-100 text-sm text-zinc-500">
              Vídeo sobre el origen del proyecto — próximamente
            </div>
          )}
        </div>
      </section>
      )}

      {/* SECTION 3 — NUESTRA MISIÓN */}
      {settings?.showMisionSection !== false && (
      <section id="mision" className="voces-pattern border-y border-zinc-900 py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="heading text-3xl text-white sm:text-4xl">
            No basta con conocer el éxito. Hay que conocer el camino.
          </h2>
          <div className="mt-6 space-y-5 text-zinc-300">
            <p>
              Queremos acercar a los jóvenes a las historias reales que hay detrás de las trayectorias
              profesionales: los comienzos, las dificultades, las decisiones importantes y las lecciones
              aprendidas.
            </p>
            <p>
              A través de conversaciones auténticas, buscamos despertar inquietudes, ampliar perspectivas y
              motivar a las nuevas generaciones a emprender, desarrollar sus capacidades y construir su
              propio futuro.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-zinc-800 p-6">
                <p className="text-lg font-semibold text-red-500">{pillar.title}</p>
                <p className="mt-2 text-sm text-zinc-400">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 5 — NUESTROS INVITADOS */}
      <section id="invitados" className="border-y border-zinc-900 bg-zinc-950 py-24">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="heading text-3xl text-white sm:text-4xl">
            Cada trayectoria tiene una historia que merece ser escuchada.
          </h2>
          <div className="mt-6 max-w-3xl space-y-5 text-zinc-300">
            <p>
              Buscamos profesionales que, a través de su experiencia, sus decisiones y su recorrido, puedan
              ofrecer aprendizajes valiosos a las nuevas generaciones.
            </p>
            <p>
              Pueden ser emprendedores, directivos, empresarios, profesionales especializados, diplomáticos,
              líderes de iniciativas o personas que hayan construido una trayectoria destacada en su ámbito.
            </p>
            <p className="font-medium text-white">
              Lo importante no es únicamente el cargo que ocupan, sino la historia que hay detrás y lo que
              otros pueden aprender de ella.
            </p>
          </div>

          {guests.length > 0 ? (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guests.map((guest) => (
                <GuestCard key={guest.id} guest={guest} />
              ))}
            </div>
          ) : (
            <p className="mt-12 text-zinc-500">
              Pronto conocerás aquí a los invitados de Voces de Cambio.
            </p>
          )}
        </div>
      </section>

      {/* SECTION 6 — ¿POR QUÉ PARTICIPAR? */}
      {settings?.showReasonsSection !== false && (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="heading text-3xl text-zinc-900 sm:text-4xl">
            Tu experiencia puede ayudar a alguien a encontrar su camino.
          </h2>
          <div className="mt-6 space-y-5 text-zinc-600">
            <p>
              Hay aprendizajes que solo se comprenden cuando alguien comparte cómo los descubrió.
            </p>
            <p>
              Participar en Voces de Cambio es una oportunidad para reflexionar sobre tu trayectoria,
              compartir las lecciones que has aprendido y contribuir a que las nuevas generaciones conozcan
              mejor los desafíos y posibilidades de la vida profesional.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {REASONS.map((reason) => (
              <div key={reason.title} className="rounded-2xl border border-zinc-200 p-6">
                <p className="text-lg font-semibold text-red-600">{reason.title}</p>
                <p className="mt-2 text-sm text-zinc-500">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 7 — CÓMO FUNCIONA */}
      {settings?.showStepsSection !== false && (
      <section className="border-y border-zinc-900 bg-zinc-950 py-24">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="heading text-3xl text-white sm:text-4xl">
            Una conversación preparada para poner en valor tu historia.
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <div key={step.title}>
                <p className="text-3xl font-bold text-red-600">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-lg font-semibold text-white">{step.title}</p>
                <p className="mt-2 text-sm text-zinc-400">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* SECTION 8 — SOBRE EL PRESENTADOR */}
      {settings?.showPresenterSection !== false && (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-4">
        <h2 className="heading text-3xl text-zinc-900 sm:text-4xl">
          Detrás de cada conversación, una voluntad de aprender y compartir.
        </h2>
        <div className="mt-10 grid gap-10 sm:grid-cols-[200px_1fr] sm:items-start">
          <div className="relative mx-auto aspect-square w-48 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:mx-0">
            {settings?.presenterPhotoUrl ? (
              <Image
                src={settings.presenterPhotoUrl}
                alt={settings.presenterName ?? "Presentador"}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
                Foto próximamente
              </div>
            )}
          </div>
          <div>
            <p className="text-xl font-semibold text-zinc-900">
              {settings?.presenterName || "Honorato Ebana"}
            </p>
            <p className="mt-1 text-sm text-red-600">Fundador y presentador de Voces de Cambio</p>
            <p className="mt-5 whitespace-pre-line text-zinc-600">
              {settings?.presenterBio ||
                "Ingeniero electrónico, fundador de Ebana Visión y creador de Voces de Cambio. Su interés por el desarrollo del talento y su motivación por conectar las historias de profesionales destacados con las nuevas generaciones dieron origen a este proyecto."}
            </p>
            {settings?.presenterVideoYoutubeId && (
              <div className="mt-6 max-w-sm">
                <YouTubeEmbed
                  youtubeId={settings.presenterVideoYoutubeId}
                  title="Presentación del fundador"
                />
              </div>
            )}
          </div>
        </div>
        </div>
      </section>
      )}

      {/* SECTION 9 — LLAMADA A LA ACCIÓN */}
      <section id="participar" className="voces-pattern border-t border-zinc-900 py-24">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="heading text-3xl text-white sm:text-4xl">Nos gustaría conocer tu historia.</h2>
          <div className="mt-6 space-y-4 text-zinc-300">
            <p>
              Si has construido una trayectoria profesional que puede aportar aprendizajes a las nuevas
              generaciones, nos gustaría conversar contigo.
            </p>
            <p className="font-medium text-white">
              Tu experiencia puede convertirse en una referencia para alguien que está comenzando su camino.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {waHref && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700"
              >
                Conversar sobre mi participación
              </a>
            )}
            <a
              href="#invitados"
              className="rounded-lg border border-zinc-700 px-6 py-3 font-medium text-white hover:border-white"
            >
              Ver las entrevistas
            </a>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-2xl px-4">
          <h3 className="mb-6 text-center text-lg font-semibold text-white">
            O escríbenos directamente
          </h3>
          <VocesContactForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center text-sm text-zinc-500">
          <Image src="/voces/logo-header.png" alt="Voces de Cambio" width={676} height={755} className="h-9 w-auto object-contain" />
          <p>Un programa de entrevistas producido por Ebana Visión.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {settings?.contactEmail && (
              <a href={`mailto:${settings.contactEmail}`} className="hover:text-white">
                {settings.contactEmail}
              </a>
            )}
            {settings?.instagramUrl && (
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                Instagram
              </a>
            )}
            {settings?.youtubeUrl && (
              <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                YouTube
              </a>
            )}
            <Link href="https://ebanavision.com" className="hover:text-white">
              ebanavision.com
            </Link>
          </div>
        </div>
      </footer>

      {waHref && (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escríbenos por WhatsApp"
          className="fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#20BD5A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.148.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.76.46 3.48 1.34 5L2 22l5.14-1.35A9.96 9.96 0 0 0 12.04 22c5.52 0 10-4.48 10-10s-4.48-10-10-10zm0 18.18c-1.6 0-3.17-.43-4.54-1.24l-.33-.19-3.05.8.82-2.97-.21-.34a8.17 8.17 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2s8.2 3.68 8.2 8.2-3.68 8.2-8.2 8.2z" />
          </svg>
        </a>
      )}
    </div>
  );
}
