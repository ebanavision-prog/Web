"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";

export async function updateVocesSettings(formData: FormData) {
  await requireSession();

  const data = {
    whatsappNumber: String(formData.get("whatsappNumber") ?? "") || null,
    contactEmail: String(formData.get("contactEmail") ?? "") || null,
    originVideoYoutubeId: String(formData.get("originVideoYoutubeId") ?? "") || null,
    headerVideoYoutubeId: String(formData.get("headerVideoYoutubeId") ?? "") || null,
    presenterName: String(formData.get("presenterName") ?? "") || null,
    presenterBio: String(formData.get("presenterBio") ?? "") || null,
    presenterPhotoUrl: String(formData.get("presenterPhotoUrl") ?? "") || null,
    presenterVideoYoutubeId: String(formData.get("presenterVideoYoutubeId") ?? "") || null,
    instagramUrl: String(formData.get("instagramUrl") ?? "") || null,
    youtubeUrl: String(formData.get("youtubeUrl") ?? "") || null,
    showHistoriaSection: formData.get("showHistoriaSection") === "on",
    showMisionSection: formData.get("showMisionSection") === "on",
    showReasonsSection: formData.get("showReasonsSection") === "on",
    showStepsSection: formData.get("showStepsSection") === "on",
    showPresenterSection: formData.get("showPresenterSection") === "on",
  };

  await db.vocesSettings.upsert({
    where: { id: 1 },
    update: data,
    create: { id: 1, ...data },
  });

  revalidatePath("/admin/voces/settings");
  revalidatePath("/voces");
}
