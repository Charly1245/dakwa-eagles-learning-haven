import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { school } from "@/content/site";
import { submitAdmission } from "@/lib/forms.functions";
import { admissionSchema, programmeNames, type AdmissionInput } from "@/lib/forms.schema";

import { Field, FormSuccess, Trap, inputClass } from "./FormBits";

const failed = `Sorry, your application could not be sent. Please try again or call us on ${school.phoneDisplay}.`;

export function AdmissionForm() {
  const [sent, setSent] = useState(false);
  const send = useServerFn(submitAdmission);
  const form = useForm<AdmissionInput>({
    resolver: zodResolver(admissionSchema),
    defaultValues: {
      parentName: "",
      phone: "",
      email: "",
      childName: "",
      childDateOfBirth: "",
      programme: "",
      previousSchool: "",
      notes: "",
      trap: "",
    },
  });
  const { errors } = form.formState;

  const mutation = useMutation({
    mutationFn: (data: AdmissionInput) => send({ data }),
    onSuccess: (result) => {
      if (!result.ok) return void toast.error(failed);
      setSent(true);
      form.reset();
      toast.success("Application received. Thank you!");
    },
    onError: () => void toast.error(failed),
  });

  if (sent) {
    return (
      <FormSuccess
        title="Application received"
        body="Thank you for choosing Diligence Eagles International Academy. Our admissions team will contact you about the next steps."
        onReset={() => setSent(false)}
      />
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((data) => mutation.mutate(data))}
      className="relative space-y-8"
    >
      <Trap {...form.register("trap")} />

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-5 w-full border-b border-border pb-3 font-display text-xl text-primary">
          Parent or guardian
        </legend>
        <Field id="adm-parent" label="Full name" error={errors.parentName?.message}>
          <Input id="adm-parent" autoComplete="name" aria-invalid={!!errors.parentName} className={inputClass} {...form.register("parentName")} />
        </Field>
        <Field id="adm-phone" label="Phone number" error={errors.phone?.message}>
          <Input id="adm-phone" type="tel" autoComplete="tel" aria-invalid={!!errors.phone} className={inputClass} {...form.register("phone")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="adm-email" label="Email address" optional error={errors.email?.message}>
            <Input id="adm-email" type="email" autoComplete="email" aria-invalid={!!errors.email} className={inputClass} {...form.register("email")} />
          </Field>
        </div>
      </fieldset>

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-5 w-full border-b border-border pb-3 font-display text-xl text-primary">
          Child's details
        </legend>
        <Field id="adm-child" label="Child's full name" error={errors.childName?.message}>
          <Input id="adm-child" aria-invalid={!!errors.childName} className={inputClass} {...form.register("childName")} />
        </Field>
        <Field id="adm-dob" label="Date of birth" error={errors.childDateOfBirth?.message}>
          <Input id="adm-dob" type="date" aria-invalid={!!errors.childDateOfBirth} className={inputClass} {...form.register("childDateOfBirth")} />
        </Field>
        <Field id="adm-programme" label="Class applying for" error={errors.programme?.message}>
          <Controller
            control={form.control}
            name="programme"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="adm-programme"
                  aria-invalid={!!errors.programme}
                  className="h-12 w-full rounded-lg bg-background px-4 text-base"
                >
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent>
                  {programmeNames.map((name) => (
                    <SelectItem key={name} value={name} className="py-2.5 text-base">
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field id="adm-previous" label="Previous school" optional error={errors.previousSchool?.message}>
          <Input id="adm-previous" aria-invalid={!!errors.previousSchool} className={inputClass} {...form.register("previousSchool")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="adm-notes" label="Anything else we should know?" optional error={errors.notes?.message}>
            <Textarea
              id="adm-notes"
              rows={4}
              aria-invalid={!!errors.notes}
              className="rounded-lg bg-background px-4 py-3 text-base md:text-base"
              {...form.register("notes")}
            />
          </Field>
        </div>
      </fieldset>

      <Button type="submit" variant="gold" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto">
        {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
        {mutation.isPending ? "Sending…" : "Submit Application"}
      </Button>
    </form>
  );
}
