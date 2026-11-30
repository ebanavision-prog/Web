import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import GuestForm from "../GuestForm";
import { updateVocesGuest } from "../actions";

export default async function EditVocesGuestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const guest = await db.vocesGuest.findUnique({ where: { id: Number(id) } });
  if (!guest) notFound();

  const boundUpdate = updateVocesGuest.bind(null, guest.id);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Editar invitado</h1>
      <GuestForm guest={guest} action={boundUpdate} />
    </div>
  );
}
