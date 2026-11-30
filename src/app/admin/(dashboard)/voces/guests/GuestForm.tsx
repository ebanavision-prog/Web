"use client";

import type { VocesGuest } from "@prisma/client";
import ImageUploadField from "@/components/admin/ImageUploadField";
import AdminForm from "@/components/admin/AdminForm";

export default function GuestForm({
  guest,
  action,
}: {
  guest?: VocesGuest;
  action: (formData: FormData) => Promise<{ success: boolean; error?: string }>;
}) {
  return (
    <AdminForm action={action} redirectTo="/admin/voces/guests" className="max-w-2xl">
      <div className="mb-5">
        <label className="mb-1 block text-sm text-zinc-400">Nombre completo</label>
        <input
          type="text"
          name="name"
          required
          defaultValue={guest?.name ?? ""}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
        />
      </div>

      <div className="mb-5">
        <label className="mb-1 block text-sm text-zinc-400">Cargo o ámbito profesional</label>
        <input
          type="text"
          name="role"
          required
          defaultValue={guest?.role ?? ""}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
        />
      </div>

      <div className="mb-5">
        <label className="mb-1 block text-sm text-zinc-400">
          Título o tema de la conversación (opcional)
        </label>
        <input
          type="text"
          name="topic"
          defaultValue={guest?.topic ?? ""}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
        />
      </div>

      <ImageUploadField name="photoUrl" label="Fotografía" defaultValue={guest?.photoUrl} />

      <div className="mb-5">
        <label className="mb-1 block text-sm text-zinc-400">
          Enlace al episodio (opcional — déjalo vacío hasta que esté publicado)
        </label>
        <input
          type="text"
          name="episodeUrl"
          defaultValue={guest?.episodeUrl ?? ""}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
        />
      </div>

      <div className="mb-5">
        <label className="mb-1 block text-sm text-zinc-400">Orden</label>
        <input
          type="number"
          name="sortOrder"
          defaultValue={guest?.sortOrder ?? 0}
          className="w-32 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
        />
      </div>

      <label className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
        <input type="checkbox" name="published" defaultChecked={guest?.published ?? true} />
        Publicado (visible en la galería pública)
      </label>
    </AdminForm>
  );
}
