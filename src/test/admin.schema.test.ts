import { describe, expect, it } from "vitest";

import { eventSchema, passwordSchema, photoSchema, slugify, testimonialSchema } from "@/lib/admin.schema";

describe("admin content rules", () => {
  it("turns a post title into a web address", () => {
    expect(slugify("Open Day 2027!")).toBe("open-day-2027");
    expect(slugify("???")).toBe("post");
  });

  it("only accepts gallery categories the website knows", () => {
    expect(photoSchema.safeParse({ caption: "Sports day", category: "Sports & Play" }).success).toBe(true);
    expect(photoSchema.safeParse({ caption: "Sports day", category: "Random" }).success).toBe(false);
  });

  it("requires an event name and a testimonial author", () => {
    expect(eventSchema.safeParse({ title: "", when: "Friday", description: "" }).success).toBe(false);
    expect(testimonialSchema.safeParse({ quote: "A wonderful school for my child.", author: "", focus: "" }).success).toBe(false);
  });

  it("rejects passwords shorter than 8 characters", () => {
    expect(passwordSchema.safeParse("short").success).toBe(false);
  });
});
