-- Permite que los visitantes envíen reseñas desde el sitio (quedan ocultas hasta aprobarlas en /admin)
-- Ejecútalo una vez en Supabase > SQL Editor (es seguro re-ejecutarlo)

alter table public.resenas add column if not exists cliente_nombre text;
alter table public.resenas add column if not exists empresa text;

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
