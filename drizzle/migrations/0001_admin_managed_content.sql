create type public.app_role as enum ('admin');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

-- The school's admin account gets the admin role once its email address is confirmed.
create or replace function public.grant_school_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email_confirmed_at is not null and lower(new.email) = 'diligenceeagles01@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$$;
revoke execute on function public.grant_school_admin() from public, anon, authenticated;

create trigger grant_school_admin_on_confirm
  after insert or update of email_confirmed_at on auth.users
  for each row execute function public.grant_school_admin();

create table public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  storage_path text,
  alt text not null default '',
  caption text not null,
  category text not null,
  width integer not null,
  height integer not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  published_on date not null default current_date,
  excerpt text not null,
  body text not null,
  image_url text,
  image_alt text not null default '',
  storage_path text,
  created_at timestamptz not null default now()
);

create table public.school_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  when_text text not null,
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author text not null,
  focus text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

grant select on public.gallery_photos, public.news_posts, public.school_events, public.testimonials to anon;
grant select, insert, update, delete on public.gallery_photos, public.news_posts, public.school_events, public.testimonials to authenticated;
grant all on public.gallery_photos, public.news_posts, public.school_events, public.testimonials to service_role;

alter table public.gallery_photos enable row level security;
alter table public.news_posts enable row level security;
alter table public.school_events enable row level security;
alter table public.testimonials enable row level security;

create policy "Anyone can view gallery photos" on public.gallery_photos for select to anon, authenticated using (true);
create policy "Admins can add gallery photos" on public.gallery_photos for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can edit gallery photos" on public.gallery_photos for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can remove gallery photos" on public.gallery_photos for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Anyone can view news posts" on public.news_posts for select to anon, authenticated using (true);
create policy "Admins can add news posts" on public.news_posts for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can edit news posts" on public.news_posts for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can remove news posts" on public.news_posts for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Anyone can view events" on public.school_events for select to anon, authenticated using (true);
create policy "Admins can add events" on public.school_events for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can edit events" on public.school_events for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can remove events" on public.school_events for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

create policy "Anyone can view testimonials" on public.testimonials for select to anon, authenticated using (true);
create policy "Admins can add testimonials" on public.testimonials for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can edit testimonials" on public.testimonials for update to authenticated using ((select public.has_role((select auth.uid()), 'admin'))) with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can remove testimonials" on public.testimonials for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

-- Photo files: only admins can upload, list or delete.
create policy "Admins can view site photo files" on storage.objects for select to authenticated
  using (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can upload site photo files" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete site photo files" on storage.objects for delete to authenticated
  using (bucket_id = 'site-photos' and (select public.has_role((select auth.uid()), 'admin')));

insert into public.gallery_photos (image_url, alt, caption, category, width, height, sort_order) values
  ('/__l5e/assets-v1/aaedb9aa-fdce-4438-8094-1e4636ab9a7b/primary-pupils-group.jpg', 'Primary pupils of Diligence Eagles International Academy standing together in school uniform', 'Our primary pupils', 'Campus Life', 1050, 750, 1),
  ('/__l5e/assets-v1/f0aedbab-990d-4c9a-8618-9e24d3145427/excursion-tortoise.jpg', 'A pupil sitting on a giant tortoise while classmates look on during an excursion', 'Meeting a giant tortoise', 'Excursions', 780, 1040, 2),
  ('/__l5e/assets-v1/abac91a2-3a11-4fa6-983f-c6ce8e6a1253/secondary-students.jpg', 'Secondary students of Diligence Eagles International Academy in red check uniform', 'Secondary students in uniform', 'Campus Life', 1050, 750, 3),
  ('/__l5e/assets-v1/a903af1b-97b4-4928-9c58-27510ecf522f/excursion-horse.jpg', 'Pupils gently stroking a horse during a school excursion', 'A gentle new friend on excursion day', 'Excursions', 780, 1040, 4),
  ('/__l5e/assets-v1/8f6da8a3-eb7a-45f4-9c7c-879f67c65f11/excursion-group-photo.jpg', 'A large group of pupils in sportswear posing together outdoors on an excursion', 'A group photo on excursion day', 'Excursions', 1040, 780, 5),
  ('/__l5e/assets-v1/fbb6d52b-4862-47d5-9416-ac67d27f25d9/career-day-doctor.jpg', 'A young pupil dressed as a doctor in a white coat with a stethoscope', 'Dressed for a future in medicine', 'School Events', 780, 1040, 6),
  ('/__l5e/assets-v1/47af0b85-984d-43b7-97e7-7f70b276b864/climbing-frame-boy.jpg', 'A smiling pupil climbing a rope frame with classmates behind him', 'Confidence on the climbing frame', 'Sports & Play', 780, 1040, 7),
  ('/__l5e/assets-v1/6fd1ddc2-68b6-44dd-b32a-f21a3cb583a9/nursery-pupils-group.jpg', 'Younger pupils of Diligence Eagles International Academy in blue school uniform', 'Our younger pupils together', 'Campus Life', 1050, 750, 8),
  ('/__l5e/assets-v1/99989a52-0d79-4fea-acaf-2173f0c7374b/excursion-pupils-closeup.jpg', 'Pupils in colourful sportswear sitting together and looking up at the camera', 'Smiles on excursion day', 'Excursions', 1040, 780, 9),
  ('/__l5e/assets-v1/15e913a2-1939-4da6-ad70-540590ccd85b/excursion-playground.jpg', 'Pupils climbing a large rope play structure at a park during an excursion', 'Adventure at the park', 'Excursions', 720, 1280, 10),
  ('/__l5e/assets-v1/b64f1fe7-b155-437e-967d-d56c6ea846e6/school-community.jpg', 'Students and staff of Diligence Eagles International Academy gathered outside a classroom', 'Students and staff together', 'School Events', 1050, 750, 11),
  ('/__l5e/assets-v1/22796592-9253-49ac-b8c1-f5d5f279de75/excursion-horse-group.jpg', 'Pupils standing beside a horse under the trees at a park', 'Meeting a horse at the park', 'Excursions', 720, 1280, 12),
  ('/__l5e/assets-v1/ca9ce1af-7e55-431e-9ed8-e4a9af13c929/school-family-group.jpg', 'A group of women from the school community standing together outside a classroom', 'Members of our school family', 'Campus Life', 1280, 853, 13),
  ('/__l5e/assets-v1/739a34b2-a4e0-4ab6-a8b8-5d2e879fedfb/climbing-frame-friends.jpg', 'Two pupils sitting together on a rope climbing frame', 'Friends at play', 'Sports & Play', 780, 1040, 14);

insert into public.news_posts (slug, title, category, published_on, excerpt, body, image_url, image_alt) values
  ('admissions-now-open', 'Admissions Are Now Open', 'Announcement', '2026-12-14',
   'We are welcoming applications into Creche, Nursery, Primary and Secondary classes. Find out how to apply.',
   E'Diligence Eagles International Academy is pleased to announce that admission is open for new pupils into Creche, Nursery, Primary, Junior Secondary and Senior Secondary classes.\n\nParents and guardians can apply online through the Admissions page, call the school office or send us a WhatsApp message. We would be delighted to show you around and answer your questions.',
   '/__l5e/assets-v1/aaedb9aa-fdce-4438-8094-1e4636ab9a7b/primary-pupils-group.jpg', 'Primary pupils of Diligence Eagles International Academy standing together in school uniform'),
  ('a-day-of-discovery-on-excursion', 'A Day of Discovery on Excursion', 'School Life', '2026-11-24',
   'Our pupils enjoyed a memorable day outdoors: climbing, exploring and meeting a very friendly horse.',
   E'Learning does not stop at the classroom door. Our pupils recently spent a wonderful day outdoors, exploring the park, climbing together and encouraging one another.\n\nA highlight for many was meeting a gentle horse up close. Excursions like this build confidence, friendship and curiosity, and give our children stories to bring back to class.',
   '/__l5e/assets-v1/a903af1b-97b4-4928-9c58-27510ecf522f/excursion-horse.jpg', 'Pupils gently stroking a horse during a school excursion'),
  ('celebrating-diligence-in-learning', 'Celebrating Diligence in Learning', 'Academic Achievement', '2026-11-10',
   'This space will share our pupils'' academic achievements and the hard work behind them.',
   E'At Diligence Eagles International Academy we believe that effort deserves to be noticed. This section of our website will be used to celebrate our pupils'' academic achievements throughout the school year.\n\nCheck back soon for updates on our pupils'' progress, projects and milestones.',
   '/__l5e/assets-v1/abac91a2-3a11-4fa6-983f-c6ce8e6a1253/secondary-students.jpg', 'Secondary students of Diligence Eagles International Academy in red check uniform');

insert into public.school_events (title, when_text, description, sort_order) values
  ('Open Day for Prospective Parents', 'Date to be announced', 'Tour the school, meet our teachers and learn about our programmes.', 1),
  ('Inter-House Sports', 'Date to be announced', 'A day of friendly competition, teamwork and school spirit.', 2),
  ('Cultural Day Celebration', 'Date to be announced', 'Pupils celebrate Nigeria''s rich heritage through dress, food, song and dance.', 3);

insert into public.testimonials (quote, author, focus, sort_order) values
  ('My child''s reading and confidence have grown so much. The school sets high standards and helps every pupil reach them.', 'Parent of a Primary pupil', 'Academic excellence', 1),
  ('The teachers are patient, dedicated and always willing to talk about my daughter''s progress. They truly know her.', 'Parent of a Nursery pupil', 'Teacher quality', 2),
  ('Beyond the grades, I have seen my son become more disciplined, respectful and responsible at home.', 'Parent of a Junior Secondary student', 'Child development', 3),
  ('It is a safe and caring environment. I drop my children off each morning with complete peace of mind.', 'Parent of two pupils', 'School environment', 4);