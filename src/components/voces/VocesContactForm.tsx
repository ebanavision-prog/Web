"use client";

import { useState, useTransition } from "react";
import { submitVocesLead } from "@/app/voces/actions";

export default function VocesContactForm() {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (success) {
    return (
      <div className="rounded-2xl border border-red-800/40 bg-red-950/30 p-6 text-center">
        <p className="text-lg font-semibold text-white">Gracias por escribirnos.</p>
        <p className="mt-2 text-sm text-zinc-300">
          Hemos recibido tu mensaje. Nuestro equipo se pondrá en contacto contigo.
        </p>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setError(null);
    startTransition(async () => {
      const result = await submitVocesLead(formData);
      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.error ?? "No se pudo enviar el formulario. Inténtalo de nuevo.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm text-zinc-400">Nombre completo *</label>
          <input
            type="text"
            name="name"
            required
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-red-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-zinc-400">Organización</label>
          <input
            type="text"
            name="organization"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-red-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-zinc-400">Cargo</label>
          <input
            type="text"
            name="role"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-red-600 focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm text-zinc-400">Teléfono o correo *</label>
          <input
            type="text"
            name="contact"
            required
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-red-600 focus:outline-none"
          />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm text-zinc-400">Mensaje</label>
        <textarea
          name="message"
          rows={4}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-white focus:border-red-600 focus:outline-none"
        />
      </div>

      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700 disabled:opacity-60"
      >
        {isPending ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
