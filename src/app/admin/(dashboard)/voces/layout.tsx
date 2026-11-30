import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { VOCES_HOSTS } from "@/lib/voces-hosts";

// Voces de Cambio management lives only on its own independent subdomain —
// block it from ebanavision.com's admin even if someone types the URL
// directly (the nav link is already hidden there, this is the real guard).
export default async function VocesAdminLayout({ children }: { children: React.ReactNode }) {
  const hostname = (await headers()).get("host")?.split(":")[0] ?? "";
  if (!VOCES_HOSTS.includes(hostname)) {
    notFound();
  }
  return <>{children}</>;
}
