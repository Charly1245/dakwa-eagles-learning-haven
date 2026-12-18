import { z } from "zod";

import { programmes } from "@/content/site";

const phone = z
  .string()
  .trim()
  .min(1, "Please enter a phone number")
  .regex(/^\+?[0-9][0-9\s-]{6,18}$/, "Please enter a valid phone number");

const optionalEmail = z
  .string()
  .trim()
  .max(255, "Email is too long")
  .refine((v) => v === "" || z.email().safeParse(v).success, "Please enter a valid email address");

// Hidden field that real visitors leave empty.
const trap = z.string().max(200);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  phone,
  email: optionalEmail,
  subject: z.string().trim().max(150, "Subject is too long"),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters)")
    .max(2000, "Message is too long"),
  trap,
});
export type ContactInput = z.infer<typeof contactSchema>;

export const programmeNames = programmes.map((p) => p.name);

export const admissionSchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter the parent or guardian's name")
    .max(100, "Name is too long"),
  phone,
  email: optionalEmail,
  childName: z.string().trim().min(2, "Please enter the child's name").max(100, "Name is too long"),
  childDateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose the child's date of birth")
    .refine((v) => {
      const t = Date.parse(v);
      return !Number.isNaN(t) && t < Date.now() && t > Date.parse("1990-01-01");
    }, "Please enter a valid date of birth"),
  programme: z
    .string()
    .refine((v) => programmeNames.includes(v), "Please choose a class to apply for"),
  previousSchool: z.string().trim().max(150, "School name is too long"),
  notes: z.string().trim().max(1500, "Note is too long"),
  trap,
});
export type AdmissionInput = z.infer<typeof admissionSchema>;
