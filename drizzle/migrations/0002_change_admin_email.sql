create or replace function public.grant_school_admin()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  if new.email_confirmed_at is not null and lower(new.email) = 'chrisarikwu@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$function$;

delete from public.user_roles r
using auth.users u
where u.id = r.user_id and r.role = 'admin' and lower(u.email) <> 'chrisarikwu@gmail.com';

insert into public.user_roles (user_id, role)
select id, 'admin' from auth.users
where lower(email) = 'chrisarikwu@gmail.com' and email_confirmed_at is not null
on conflict (user_id, role) do nothing;