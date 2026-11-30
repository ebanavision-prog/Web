"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import type { VocesLeadStatus } from "@prisma/client";

export async function updateVocesLeadStatus(id: number, status: VocesLeadStatus) {
  await requireSession();
  await db.vocesLead.update({ where: { id }, data: { status } });
  revalidatePath("/admin/voces/leads");
}

export async function deleteVocesLead(id: number) {
  await requireSession();
  await db.vocesLead.delete({ where: { id } });
  revalidatePath("/admin/voces/leads");
}
