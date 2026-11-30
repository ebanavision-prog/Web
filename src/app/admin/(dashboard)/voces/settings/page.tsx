import { db } from "@/lib/db";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { updateVocesSettings } from "./actions";

export default async function VocesSettingsPage() {
  const settings = await db.vocesSettings.findUnique({ where: { id: 1 } });

  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Voces de Cambio — Ajustes</h1>
      <form action={updateVocesSettings} className="max-w-2xl">
        <h2 className="mb-3 mt-2 text-lg font-medium text-zinc-300">Vídeos (ID de YouTube)</h2>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">
            Vídeo 1 — Origen del proyecto (Sección &quot;Nuestra historia&quot;)
          </label>
          <input
            type="text"
            name="originVideoYoutubeId"
            defaultValue={settings?.originVideoYoutubeId ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">
            Vídeo 2 — Cabecera oficial del programa (Sección &quot;Conoce el programa&quot;)
          </label>
          <input
            type="text"
            name="headerVideoYoutubeId"
            defaultValue={settings?.headerVideoYoutubeId ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>

        <h2 className="mb-3 mt-8 text-lg font-medium text-zinc-300">Presentador</h2>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">Nombre</label>
          <input
            type="text"
            name="presenterName"
            defaultValue={settings?.presenterName ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">Biografía breve</label>
          <textarea
            name="presenterBio"
            rows={5}
            defaultValue={settings?.presenterBio ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>
        <ImageUploadField
          name="presenterPhotoUrl"
          label="Fotografía del presentador"
          defaultValue={settings?.presenterPhotoUrl}
        />
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">
            Vídeo breve de presentación (ID de YouTube, opcional)
          </label>
          <input
            type="text"
            name="presenterVideoYoutubeId"
            defaultValue={settings?.presenterVideoYoutubeId ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>

        <h2 className="mb-3 mt-8 text-lg font-medium text-zinc-300">Contacto</h2>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">
            WhatsApp (solo dígitos con código de país, ej. 240222708191)
          </label>
          <input
            type="text"
            name="whatsappNumber"
            defaultValue={settings?.whatsappNumber ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">Email de contacto</label>
          <input
            type="text"
            name="contactEmail"
            defaultValue={settings?.contactEmail ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>

        <h2 className="mb-3 mt-8 text-lg font-medium text-zinc-300">Redes sociales</h2>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">Instagram</label>
          <input
            type="text"
            name="instagramUrl"
            defaultValue={settings?.instagramUrl ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>
        <div className="mb-5">
          <label className="mb-1 block text-sm text-zinc-400">YouTube</label>
          <input
            type="text"
            name="youtubeUrl"
            defaultValue={settings?.youtubeUrl ?? ""}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-white"
          />
        </div>

        <h2 className="mb-3 mt-8 text-lg font-medium text-zinc-300">Módulos de la página</h2>
        <p className="mb-3 text-sm text-zinc-500">
          Activa o desactiva secciones opcionales de la landing. Portada, galería de invitados y el
          formulario de contacto siempre están visibles.
        </p>
        <div className="mb-5 space-y-3">
          {[
            { name: "showHistoriaSection", label: "Nuestra historia", checked: settings?.showHistoriaSection },
            { name: "showMisionSection", label: "Nuestra misión", checked: settings?.showMisionSection },
            { name: "showReasonsSection", label: "Por qué participar", checked: settings?.showReasonsSection },
            { name: "showStepsSection", label: "Cómo funciona", checked: settings?.showStepsSection },
            { name: "showPresenterSection", label: "Sobre el presentador", checked: settings?.showPresenterSection },
          ].map((m) => (
            <label key={m.name} className="flex items-center gap-2 text-sm text-zinc-300">
              <input
                type="checkbox"
                name={m.name}
                defaultChecked={m.checked ?? true}
                className="h-4 w-4"
              />
              {m.label}
            </label>
          ))}
        </div>

        <button
          type="submit"
          className="rounded-lg bg-red-600 px-5 py-2 font-medium text-white hover:bg-red-700"
        >
          Guardar
        </button>
      </form>
    </div>
  );
}
