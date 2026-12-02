-- Nova Digital Studio: esquema esperado por la app
-- Ejecútalo en Supabase > SQL Editor (es seguro re-ejecutarlo)

create table if not exists public.proyectos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  categoria text,
  rubro text,
  descripcion text,
  imagen_url text,
  url_sitio text,
  video_url text,
  orden integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.resenas (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  calificacion integer not null default 5 check (calificacion between 1 and 5),
  comentario text not null,
  visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- Si las tablas ya existían, asegura que tengan todas las columnas
alter table public.proyectos add column if not exists titulo text;
alter table public.proyectos add column if not exists categoria text;
alter table public.proyectos add column if not exists rubro text;
alter table public.proyectos add column if not exists descripcion text;
alter table public.proyectos add column if not exists imagen_url text;
alter table public.proyectos add column if not exists url_sitio text;
alter table public.proyectos add column if not exists video_url text;
alter table public.proyectos add column if not exists orden integer not null default 0;
alter table public.proyectos add column if not exists created_at timestamptz not null default now();

alter table public.resenas add column if not exists nombre text;
alter table public.resenas add column if not exists cliente_nombre text;
alter table public.resenas add column if not exists empresa text;
alter table public.resenas add column if not exists calificacion integer not null default 5;
alter table public.resenas add column if not exists comentario text;
alter table public.resenas add column if not exists visible boolean not null default true;
alter table public.resenas add column if not exists created_at timestamptz not null default now();

-- Permisos de tabla (sin esto la API responde "permission denied for table")
grant usage on schema public to anon, authenticated;
grant select on public.proyectos, public.resenas to anon;
grant select, insert, update, delete on public.proyectos, public.resenas to authenticated;

alter table public.proyectos enable row level security;
alter table public.resenas enable row level security;

-- Lectura pública
drop policy if exists "proyectos lectura publica" on public.proyectos;
create policy "proyectos lectura publica" on public.proyectos
  for select using (true);

drop policy if exists "resenas visibles publicas" on public.resenas;
create policy "resenas visibles publicas" on public.resenas
  for select using (visible = true or auth.role() = 'authenticated');

-- Reseñas enviadas desde el sitio público: el visitante solo puede INSERTAR,
-- siempre ocultas (visible = false) y con largos acotados. Se aprueban en /admin.
grant insert (cliente_nombre, nombre, empresa, comentario, calificacion, visible)
  on public.resenas to anon;

drop policy if exists "resenas envio publico" on public.resenas;
create policy "resenas envio publico" on public.resenas
  for insert to anon
  with check (
    visible = false
    and calificacion between 1 and 5
    and char_length(coalesce(nombre, '')) between 2 and 80
    and char_length(coalesce(empresa, '')) <= 120
    and char_length(coalesce(comentario, '')) between 10 and 600
  );

-- Escritura solo para usuarios autenticados (admin)
drop policy if exists "proyectos admin" on public.proyectos;
create policy "proyectos admin" on public.proyectos
  for all to authenticated using (true) with check (true);

drop policy if exists "resenas admin" on public.resenas;
create policy "resenas admin" on public.resenas
  for all to authenticated using (true) with check (true);

-- Bucket público "media"
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "media lectura publica" on storage.objects;
create policy "media lectura publica" on storage.objects
  for select using (bucket_id = 'media');

drop policy if exists "media subida admin" on storage.objects;
create policy "media subida admin" on storage.objects
  for insert to authenticated with check (bucket_id = 'media');

drop policy if exists "media edicion admin" on storage.objects;
create policy "media edicion admin" on storage.objects
  for update to authenticated using (bucket_id = 'media');

drop policy if exists "media borrado admin" on storage.objects;
create policy "media borrado admin" on storage.objects
  for delete to authenticated using (bucket_id = 'media');

-- Rubro de los proyectos actuales (solo rellena los que están vacíos)
update public.proyectos set rubro = 'Asesoría inmobiliaria' where titulo = 'Mi Casa en el Sur' and rubro is null;
update public.proyectos set rubro = 'Diseño de interiores' where titulo = 'EquipaDepto' and rubro is null;
update public.proyectos set rubro = 'Asistencia técnica para adultos mayores' where titulo = 'SillaUP' and rubro is null;
update public.proyectos set rubro = 'Taller de tubos de escape para automóviles' where titulo = 'Escapes La Florida' and rubro is null;
