import Link from "next/link";
import { db } from "@/lib/db";
import DeleteButton from "@/components/admin/DeleteButton";
import { deleteVocesGuest } from "./actions";

export default async function VocesGuestsPage() {
  const guests = await db.vocesGuest.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Voces de Cambio — Invitados</h1>
        <Link
          href="/admin/voces/guests/new"
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          + Nuevo invitado
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="bg-zinc-900 text-zinc-400">
            <tr>
              <th className="px-4 py-3">Nombre</th>
              <th className="px-4 py-3">Cargo</th>
              <th className="px-4 py-3">Publicado</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {guests.map((guest) => (
              <tr key={guest.id} className="border-t border-zinc-800">
                <td className="px-4 py-3">{guest.name}</td>
                <td className="px-4 py-3 text-zinc-400">{guest.role}</td>
                <td className="px-4 py-3">{guest.published ? "Sí" : "No"}</td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/voces/guests/${guest.id}`}
                    className="mr-3 text-blue-400 hover:text-blue-300"
                  >
                    Editar
                  </Link>
                  <DeleteButton action={deleteVocesGuest.bind(null, guest.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {guests.length === 0 && (
          <p className="p-4 text-zinc-500">No hay invitados registrados aún.</p>
        )}
      </div>
    </div>
  );
}
