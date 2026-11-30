"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";

function parseGuestForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    role: String(formData.get("role") ?? ""),
    topic: String(formData.get("topic") ?? "") || null,
    photoUrl: String(formData.get("photoUrl") ?? "") || null,
    episodeUrl: String(formData.get("episodeUrl") ?? "") || null,
    sortOrder: Number(formData.get("sortOrder") ?? 0),
    published: formData.get("published") === "on",
  };
}

export async function createVocesGuest(formData: FormData) {
  await requireSession();
  try {
    await db.vocesGuest.create({ data: parseGuestForm(formData) });
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Error al guardar" };
  }
  revalidatePath("/admin/voces/guests");
  revalidatePath("/voces");
  return { success: true };
}

export async function updateVocesGuest(id: number, formData: FormData) {
  await requireSession();
  try {
    await db.vocesGuest.update({ where: { id }, data: parseGuestForm(formData) });
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Error al guardar" };
  }
  revalidatePath("/admin/voces/guests");
  revalidatePath("/voces");
  return { success: true };
}

export async function deleteVocesGuest(id: number) {
  await requireSession();
  await db.vocesGuest.delete({ where: { id } });
  revalidatePath("/admin/voces/guests");
  revalidatePath("/voces");
}
