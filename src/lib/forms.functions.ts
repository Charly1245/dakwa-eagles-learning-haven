import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { admissionSchema, contactSchema } from "./forms.schema";

const blank = (v: string) => (v === "" ? null : v);

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id,
      name: data.name,
      phone: data.phone,
      email: blank(data.email),
      subject: blank(data.subject),
      message: data.message,
    });
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New message from the school website contact form",
        text: [
          `Name: ${data.name}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email || "not given"}`,
          `Subject: ${data.subject || "not given"}`,
          "",
          data.message,
        ].join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });

export const submitAdmission = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => admissionSchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("admission_applications").insert({
      id,
      parent_name: data.parentName,
      phone: data.phone,
      email: blank(data.email),
      child_name: data.childName,
      child_date_of_birth: data.childDateOfBirth,
      programme: data.programme,
      previous_school: blank(data.previousSchool),
      notes: blank(data.notes),
    });
    if (error) {
      console.error("admission_applications insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const }; // a bot: stored, not emailed

    const result = await notifyOwner(
      {
        subject: "New admission application from the school website",
        text: [
          `Parent / guardian: ${data.parentName}`,
          `Phone: ${data.phone}`,
          `Email: ${data.email || "not given"}`,
          "",
          `Child's name: ${data.childName}`,
          `Date of birth: ${data.childDateOfBirth}`,
          `Class applied for: ${data.programme}`,
          `Previous school: ${data.previousSchool || "not given"}`,
          "",
          data.notes || "No additional notes.",
        ].join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `admission-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
