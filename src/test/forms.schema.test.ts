import { describe, expect, it } from "vitest";

import { admissionSchema, contactSchema } from "@/lib/forms.schema";

const contact = {
  name: "Ada Obi",
  phone: "+234 703 897 8517",
  email: "",
  subject: "",
  message: "I would like to visit the school.",
  trap: "",
};

const admission = {
  parentName: "Ada Obi",
  phone: "07038978517",
  email: "ada@example.com",
  childName: "Chidi Obi",
  childDateOfBirth: "2019-05-04",
  programme: "Primary School",
  previousSchool: "",
  notes: "",
  trap: "",
};

describe("contact form rules", () => {
  it("accepts a message with a name, phone number and message, without an email", () => {
    expect(contactSchema.safeParse(contact).success).toBe(true);
  });
  it("rejects a missing phone number and a badly formed email", () => {
    expect(contactSchema.safeParse({ ...contact, phone: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...contact, email: "not-an-email" }).success).toBe(false);
  });
});

describe("admission form rules", () => {
  it("accepts a complete application", () => {
    expect(admissionSchema.safeParse(admission).success).toBe(true);
  });
  it("rejects a class the school does not offer and a future date of birth", () => {
    expect(admissionSchema.safeParse({ ...admission, programme: "University" }).success).toBe(false);
    expect(admissionSchema.safeParse({ ...admission, childDateOfBirth: "2999-01-01" }).success).toBe(
      false,
    );
  });
});
