import { db } from "@/lib/db";
import VocesLeadsTable from "./VocesLeadsTable";

export default async function VocesLeadsPage() {
  const leads = await db.vocesLead.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Voces de Cambio — Mensajes</h1>
      <VocesLeadsTable leads={leads} />
    </div>
  );
}
