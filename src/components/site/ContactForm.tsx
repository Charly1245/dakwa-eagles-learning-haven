import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { school } from "@/content/site";
import { submitContact } from "@/lib/forms.functions";
import { contactSchema, type ContactInput } from "@/lib/forms.schema";

import { Field, FormSuccess, Trap, inputClass } from "./FormBits";

const failed = `Sorry, your message could not be sent. Please try again or call us on ${school.phoneDisplay}.`;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitContact);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "", trap: "" },
  });
  const { errors } = form.formState;

  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data }),
    onSuccess: (result) => {
      if (!result.ok) return void toast.error(failed);
      setSent(true);
      form.reset();
      toast.success("Message sent. Thank you!");
    },
    onError: () => void toast.error(failed),
  });

  if (sent) {
    return (
      <FormSuccess
        title="Thank you for your message"
        body="We have received your message and will get back to you."
        onReset={() => setSent(false)}
      />
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
      className="relative grid gap-5 sm:grid-cols-2"
    >
      <Trap {...form.register("trap")} />
      <Field id="contact-name" label="Your name" error={errors.name?.message}>
        <Input id="contact-name" autoComplete="name" aria-invalid={!!errors.name} className={inputClass} {...form.register("name")} />
      </Field>
      <Field id="contact-phone" label="Phone number" error={errors.phone?.message}>
        <Input id="contact-phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} className={inputClass} {...form.register("phone")} />
      </Field>
      <Field id="contact-email" label="Email address" optional error={errors.email?.message}>
        <Input id="contact-email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={inputClass} {...form.register("email")} />
      </Field>
      <Field id="contact-subject" label="Subject" optional error={errors.subject?.message}>
        <Input id="contact-subject" aria-invalid={!!errors.subject} className={inputClass} {...form.register("subject")} />
      </Field>
      <div className="sm:col-span-2">
        <Field id="contact-message" label="Your message" error={errors.message?.message}>
          <Textarea
            id="contact-message"
            rows={6}
            aria-invalid={!!errors.message}
            className="rounded-lg bg-background px-4 py-3 text-base md:text-base"
            {...form.register("message")}
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="royal" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto">
          {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
          {mutation.isPending ? "Sending…" : "Send Message"}
        </Button>
      </div>
    </form>
  );
}
