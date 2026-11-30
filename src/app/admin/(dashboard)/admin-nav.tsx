import { headers } from "next/headers";
import Link from "next/link";
import LogoutButton from "@/components/admin/LogoutButton";
import { VOCES_HOSTS } from "@/lib/voces-hosts";

const SITE_LINKS = [
  { href: "/admin", label: "Leads" },
  { href: "/admin/services", label: "Servicios" },
  { href: "/admin/projects", label: "Proyectos" },
  { href: "/admin/brands", label: "Marcas" },
  { href: "/admin/testimonials", label: "Testimonios" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/process", label: "Cómo trabajamos" },
  { href: "/admin/about-stats", label: "Cifras (Nosotros)" },
  { href: "/admin/analytics", label: "Estadísticas" },
  { href: "/admin/sections", label: "Secciones" },
  { href: "/admin/settings", label: "Ajustes" },
];

const VOCES_LINKS = [
  { href: "/admin/voces/guests", label: "Invitados" },
  { href: "/admin/voces/leads", label: "Mensajes" },
  { href: "/admin/voces/settings", label: "Ajustes" },
];

export default async function AdminNav({ email }: { email: string }) {
  const hostname = (await headers()).get("host")?.split(":")[0] ?? "";
  const isVoces = VOCES_HOSTS.includes(hostname);
  const links = isVoces ? VOCES_LINKS : SITE_LINKS;

  return (
    <header className="border-b border-zinc-800 bg-zinc-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <nav className="flex flex-wrap gap-4 text-sm text-zinc-300">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-white">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 text-sm text-zinc-400">
          <span>{email}</span>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
