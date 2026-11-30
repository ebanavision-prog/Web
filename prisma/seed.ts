import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

const OPTIONAL_SECTIONS = [
  { key: "trustMarquee", sortOrder: 0 },
  { key: "portfolio", sortOrder: 1 },
  { key: "services", sortOrder: 2 },
  { key: "process", sortOrder: 3 },
  { key: "about", sortOrder: 4 },
  { key: "testimonials", sortOrder: 5 },
  { key: "blog", sortOrder: 6 },
  { key: "faq", sortOrder: 7 },
];

async function main() {
  const adminEmail = process.env.SEED_ADMIN_EMAIL ?? "ebanavision@gmail.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;

  if (!adminPassword) {
    throw new Error(
      "SEED_ADMIN_PASSWORD environment variable is required to seed the admin user"
    );
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await db.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash },
    create: { email: adminEmail, passwordHash },
  });
  console.log(`Admin user ready: ${adminEmail}`);

  for (const section of OPTIONAL_SECTIONS) {
    await db.section.upsert({
      where: { key: section.key },
      update: {},
      create: { key: section.key, enabled: true, sortOrder: section.sortOrder },
    });
  }
  console.log(`Seeded ${OPTIONAL_SECTIONS.length} sections`);

  await db.siteSetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      metaDescription: {
        es: "Estudio creativo líder en Malabo. Fotografía profesional, video marketing, diseño gráfico e impresión de alta calidad.",
        en: "Leading creative studio in Malabo. Professional photography, video marketing, graphic design and high-quality printing.",
        fr: "Studio créatif de premier plan à Malabo. Photographie professionnelle, vidéo marketing, design graphique et impression de haute qualité.",
      },
      heroTitle1: { es: "Capturamos", en: "We capture", fr: "Nous capturons" },
      heroTitle2: { es: "lo que otros", en: "what others", fr: "ce que les autres" },
      heroTitle3: { es: "no ven.", en: "don't see.", fr: "ne voient pas." },
      heroDescription: {
        es: "",
        en: "",
        fr: "",
      },
    },
  });
  console.log("Seeded default site settings");

  // Voces de Cambio — only guests confirmed by Honorato Ebana as authorized
  // to appear on the public landing page (see project memory: candidates
  // from CANDIDATOS Voces de Cambio.docx are deliberately excluded).
  const VOCES_GUESTS = [
    {
      name: "Teresa Nnang",
      role: "CEO en Blackstone EG & Partners · Fundadora de TNA Oil & Gas Consultancies · Ex Directora General de GEPetrol S.A.",
      topic: "La energía del cambio",
      sortOrder: 0,
    },
    {
      name: "Oscar A. Nchaso Bekari",
      role: "Fundador y Director Ejecutivo de XAPIENS & Dreams•Hub",
      topic: "Soñar despierto: el futuro se construye haciendo",
      sortOrder: 1,
    },
    {
      name: "Jero Tojaka, CPSM",
      role: "Country General Manager – Meren Inc. (ex Chevron, ex Noble Energy)",
      topic: "La excelencia en movimiento",
      sortOrder: 2,
    },
    {
      name: "Casilda Roku",
      role: "Fundadora de la Fundación / ONG Ana Costa",
      topic: "Cuando el liderazgo nace del compromiso",
      sortOrder: 3,
    },
    {
      // Role limited to what's confirmed (company name from the outreach
      // template) — no script was found for this episode, so job title and
      // conversation topic are left for Honorato to fill in via /admin.
      name: "Angela Mba",
      role: "Woomax",
      topic: null,
      sortOrder: 4,
    },
  ];

  for (const guest of VOCES_GUESTS) {
    const existing = await db.vocesGuest.findFirst({ where: { name: guest.name } });
    if (!existing) {
      await db.vocesGuest.create({ data: guest });
    }
  }
  console.log(`Seeded ${VOCES_GUESTS.length} Voces de Cambio guests`);

  await db.vocesSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      whatsappNumber: "240222708191",
      contactEmail: "ebanavision@gmail.com",
      presenterName: "Honorato Ebana",
      presenterBio:
        "Ingeniero electrónico, fundador de Ebana Visión y creador de Voces de Cambio. Su interés por el desarrollo del talento y su motivación por conectar las historias de profesionales destacados con las nuevas generaciones dieron origen a este proyecto.",
    },
  });
  console.log("Seeded default Voces de Cambio settings");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
