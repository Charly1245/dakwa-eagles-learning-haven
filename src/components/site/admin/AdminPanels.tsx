import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { CalendarDays, ImagePlus, Newspaper, Quote, Trash2 } from "lucide-react";
import { Suspense, useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import type { z } from "zod";

import { Field, inputClass } from "@/components/site/FormBits";
import { formatDate } from "@/components/site/Sections";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { galleryCategories } from "@/content/images";
import { newsCategories } from "@/content/site";
import {
  addEvent,
  addNews,
  addPhoto,
  addTestimonial,
  removeEvent,
  removeNews,
  removePhoto,
  removeTestimonial,
} from "@/lib/admin-content";
import { eventSchema, newsSchema, photoSchema, testimonialSchema } from "@/lib/admin.schema";
import { siteContentQuery } from "@/lib/content";

/** Runs an admin change, then refreshes the website content everywhere. */
function useChange<T>(fn: (input: T) => Promise<void>, done: string, after?: () => void) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey });
      toast.success(done);
      after?.();
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong. Please try again."),
  });
}

/** Reads the form's text fields and checks them; shows the first problem if any. */
function readForm<S extends z.ZodType>(form: HTMLFormElement, schema: S, extra: Record<string, unknown> = {}) {
  const values: Record<string, unknown> = { ...extra };
  new FormData(form).forEach((v, k) => {
    if (typeof v === "string") values[k] = v;
  });
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
    return null;
  }
  return parsed.data;
}

function fileFrom(form: HTMLFormElement) {
  const f = new FormData(form).get("file");
  return f instanceof File && f.size > 0 ? f : null;
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <h2 className="text-xl font-medium text-foreground">{title}</h2>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function RemoveButton({ what, pending, onConfirm }: { what: string; pending: boolean; onConfirm: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm" className="shrink-0 text-destructive" disabled={pending} aria-label={`Remove ${what}`}>
          <Trash2 /> Remove
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Remove this from the website?</AlertDialogTitle>
          <AlertDialogDescription>“{what}” will disappear from the website straight away. This cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Keep it</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Remove</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-xl bg-secondary p-5 text-sm text-muted-foreground">{children}</p>;
}

function CategorySelect({ id, value, onChange, options }: { id: string; value: string; onChange: (v: string) => void; options: readonly string[] }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger id={id} className={`${inputClass} w-full`}>
        <SelectValue placeholder="Choose a category" />
      </SelectTrigger>
      <SelectContent>
        {options.map((o) => (
          <SelectItem key={o} value={o}>
            {o}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function PhotosPanel() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const [category, setCategory] = useState("");
  const [formKey, setFormKey] = useState(0);
  const add = useChange(addPhoto, "Photo added to the gallery", () => setFormKey((k) => k + 1));
  const remove = useChange(removePhoto, "Photo removed");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const file = fileFrom(e.currentTarget);
    if (!file) return void toast.error("Please choose a photo.");
    const values = readForm(e.currentTarget, photoSchema, { category });
    if (values) add.mutate({ file, ...values });
  }

  return (
    <div className="space-y-6">
      <Panel title="Add a photo">
        <form key={formKey} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <Field id="photo-file" label="Photo">
              <Input id="photo-file" name="file" type="file" accept="image/jpeg,image/png,image/webp" className="h-12 rounded-lg bg-background py-2.5" />
            </Field>
          </div>
          <Field id="photo-caption" label="Caption">
            <Input id="photo-caption" name="caption" maxLength={120} className={inputClass} />
          </Field>
          <Field id="photo-category" label="Category">
            <CategorySelect id="photo-category" value={category} onChange={setCategory} options={galleryCategories} />
          </Field>
          <div className="sm:col-span-2">
            <Button type="submit" variant="royal" className="h-11 rounded-full px-6" disabled={add.isPending}>
              <ImagePlus /> {add.isPending ? "Uploading…" : "Add photo"}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel title={`Gallery photos (${data.gallery.length})`}>
        {data.gallery.length === 0 ? (
          <Empty>No photos yet.</Empty>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {data.gallery.map((p) => (
              <li key={p.id} className="flex items-center gap-4 rounded-xl border border-border p-3">
                <img src={p.src} alt="" loading="lazy" width={72} height={72} className="size-18 shrink-0 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{p.caption}</p>
                  <p className="truncate text-xs text-muted-foreground">{p.category}</p>
                </div>
                <RemoveButton what={p.caption} pending={remove.isPending} onConfirm={() => remove.mutate(p)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function NewsPanel() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const [category, setCategory] = useState("");
  const [formKey, setFormKey] = useState(0);
  const add = useChange(addNews, "News post published", () => setFormKey((k) => k + 1));
  const remove = useChange(removeNews, "News post removed");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = readForm(e.currentTarget, newsSchema, { category });
    if (values) add.mutate({ ...values, file: fileFrom(e.currentTarget) });
  }

  return (
    <div className="space-y-6">
      <Panel title="Add a news post or announcement">
        <form key={formKey} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <Field id="news-title" label="Title">
              <Input id="news-title" name="title" maxLength={150} className={inputClass} />
            </Field>
          </div>
          <Field id="news-category" label="Category">
            <CategorySelect id="news-category" value={category} onChange={setCategory} options={newsCategories} />
          </Field>
          <Field id="news-date" label="Date">
            <Input id="news-date" name="date" type="date" defaultValue={new Date().toISOString().slice(0, 10)} className={inputClass} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="news-excerpt" label="Short summary">
              <Textarea id="news-excerpt" name="excerpt" rows={2} maxLength={300} className="rounded-lg bg-background px-4 py-3 text-base" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="news-body" label="Full post (leave an empty line between paragraphs)">
              <Textarea id="news-body" name="body" rows={7} maxLength={8000} className="rounded-lg bg-background px-4 py-3 text-base" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field id="news-file" label="Photo" optional>
              <Input id="news-file" name="file" type="file" accept="image/jpeg,image/png,image/webp" className="h-12 rounded-lg bg-background py-2.5" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="royal" className="h-11 rounded-full px-6" disabled={add.isPending}>
              <Newspaper /> {add.isPending ? "Publishing…" : "Publish post"}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel title={`News posts (${data.news.length})`}>
        {data.news.length === 0 ? (
          <Empty>No news posts yet.</Empty>
        ) : (
          <ul className="space-y-3">
            {data.news.map((n) => (
              <li key={n.id} className="flex items-center gap-4 rounded-xl border border-border p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{n.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {n.category} · {formatDate(n.date)}
                  </p>
                </div>
                <RemoveButton what={n.title} pending={remove.isPending} onConfirm={() => remove.mutate(n)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function EventsPanel() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const [formKey, setFormKey] = useState(0);
  const add = useChange(addEvent, "Event added", () => setFormKey((k) => k + 1));
  const remove = useChange(removeEvent, "Event removed");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = readForm(e.currentTarget, eventSchema);
    if (values) add.mutate(values);
  }

  return (
    <div className="space-y-6">
      <Panel title="Add an upcoming event">
        <form key={formKey} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
          <Field id="event-title" label="Event name">
            <Input id="event-title" name="title" maxLength={120} className={inputClass} />
          </Field>
          <Field id="event-when" label="When (for example: Friday 12 March 2027)">
            <Input id="event-when" name="when" maxLength={80} className={inputClass} />
          </Field>
          <div className="sm:col-span-2">
            <Field id="event-description" label="Description" optional>
              <Textarea id="event-description" name="description" rows={2} maxLength={400} className="rounded-lg bg-background px-4 py-3 text-base" />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit" variant="royal" className="h-11 rounded-full px-6" disabled={add.isPending}>
              <CalendarDays /> {add.isPending ? "Adding…" : "Add event"}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel title={`Upcoming events (${data.events.length})`}>
        {data.events.length === 0 ? (
          <Empty>No upcoming events yet.</Empty>
        ) : (
          <ul className="space-y-3">
            {data.events.map((ev) => (
              <li key={ev.id} className="flex items-center gap-4 rounded-xl border border-border p-4">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-foreground">{ev.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{ev.when}</p>
                </div>
                <RemoveButton what={ev.title} pending={remove.isPending} onConfirm={() => remove.mutate(ev.id)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function TestimonialsPanel() {
  const { data } = useSuspenseQuery(siteContentQuery);
  const [formKey, setFormKey] = useState(0);
  const add = useChange(addTestimonial, "Testimonial added", () => setFormKey((k) => k + 1));
  const remove = useChange(removeTestimonial, "Testimonial removed");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const values = readForm(e.currentTarget, testimonialSchema);
    if (values) add.mutate(values);
  }

  return (
    <div className="space-y-6">
      <Panel title="Add a testimonial">
        <form key={formKey} onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate>
          <div className="sm:col-span-2">
            <Field id="testimonial-quote" label="What they said">
              <Textarea id="testimonial-quote" name="quote" rows={3} maxLength={500} className="rounded-lg bg-background px-4 py-3 text-base" />
            </Field>
          </div>
          <Field id="testimonial-author" label="Who said it (for example: Parent of a Primary pupil)">
            <Input id="testimonial-author" name="author" maxLength={100} className={inputClass} />
          </Field>
          <Field id="testimonial-focus" label="Topic" optional>
            <Input id="testimonial-focus" name="focus" maxLength={60} className={inputClass} />
          </Field>
          <div className="sm:col-span-2">
            <Button type="submit" variant="royal" className="h-11 rounded-full px-6" disabled={add.isPending}>
              <Quote /> {add.isPending ? "Adding…" : "Add testimonial"}
            </Button>
          </div>
        </form>
      </Panel>

      <Panel title={`Testimonials (${data.testimonials.length})`}>
        {data.testimonials.length === 0 ? (
          <Empty>No testimonials yet.</Empty>
        ) : (
          <ul className="space-y-3">
            {data.testimonials.map((t) => (
              <li key={t.id} className="flex items-center gap-4 rounded-xl border border-border p-4">
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-sm text-foreground">“{t.quote}”</p>
                  <p className="mt-1 truncate text-xs text-muted-foreground">{t.author}</p>
                </div>
                <RemoveButton what={t.author} pending={remove.isPending} onConfirm={() => remove.mutate(t.id)} />
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

const tabs = [
  { value: "photos", label: "Photos", panel: PhotosPanel },
  { value: "news", label: "News", panel: NewsPanel },
  { value: "events", label: "Events", panel: EventsPanel },
  { value: "testimonials", label: "Testimonials", panel: TestimonialsPanel },
] as const;

export function AdminPanels() {
  return (
    <Tabs defaultValue="photos">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-4">
        {tabs.map((t) => (
          <TabsTrigger key={t.value} value={t.value} className="py-2.5">
            {t.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((t) => (
        <TabsContent key={t.value} value={t.value} className="mt-6">
          <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
            <t.panel />
          </Suspense>
        </TabsContent>
      ))}
    </Tabs>
  );
}
