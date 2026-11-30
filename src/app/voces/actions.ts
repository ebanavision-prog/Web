"use server";

import { db } from "@/lib/db";
import { getVocesSettings } from "@/lib/voces";

async function sendVocesLeadEmail(data: {
  name: string;
  contact: string;
  organization: string | null;
  role: string | null;
  message: string | null;
}) {
  const serviceId = process.env.EMAILJS_SERVICE_ID;
  const templateId = process.env.EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn("[voces] EmailJS not configured, skipping email notification");
    return false;
  }

  const settings = await getVocesSettings();
  const recipientEmail = settings?.contactEmail || "ebanavision@gmail.com";

  try {
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        accessToken: process.env.EMAILJS_PRIVATE_KEY,
        template_params: {
          from_name: data.name,
          from_contact: data.contact,
          lead_type: "VOCES_DE_CAMBIO",
          service: data.organization ? `${data.organization}${data.role ? ` — ${data.role}` : ""}` : "",
          message: data.message ?? "",
          to_email: recipientEmail,
          reply_to: data.contact,
        },
      }),
    });
    return response.ok;
  } catch (err) {
    console.error("[voces] EmailJS error:", err);
    return false;
  }
}

export async function submitVocesLead(
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const name = String(formData.get("name") ?? "").trim();
  const contact = String(formData.get("contact") ?? "").trim();
  const organization = String(formData.get("organization") ?? "").trim() || null;
  const role = String(formData.get("role") ?? "").trim() || null;
  const message = String(formData.get("message") ?? "").trim() || null;

  if (!name || !contact) {
    return { success: false, error: "Nombre y teléfono o correo son obligatorios." };
  }

  let dbSuccess = false;
  try {
    await db.vocesLead.create({ data: { name, contact, organization, role, message } });
    dbSuccess = true;
  } catch (err) {
    console.error("[voces] Failed to persist lead:", err);
  }

  const emailSuccess = await sendVocesLeadEmail({ name, contact, organization, role, message });

  if (!dbSuccess && !emailSuccess) {
    return { success: false, error: "No se pudo enviar el formulario. Inténtalo de nuevo." };
  }
  return { success: true };
}
