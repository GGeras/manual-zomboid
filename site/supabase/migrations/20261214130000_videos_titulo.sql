-- Tópico automático do Short: título sem o sufixo " | Project Zomboid" que o canal põe no YouTube.
create or replace function public.sincronizar_videos() returns int language plpgsql security definer set search_path = '' as $$
declare req bigint := nullif(public.ajuste('videos_pedido'), '')::bigint; corpo text; x xml; e xml; ns text[] := array[array['a', 'http://www.w3.org/2005/Atom'], array['yt', 'http://www.youtube.com/xml/schemas/2015']];
        vid text; tit text; pub timestamptz; n int := 0;
begin
  if req is not null then
    select r.content into corpo from net._http_response r where r.id = req and r.status_code = 200;
    if corpo is not null then
      x := corpo::xml;
      for e in select unnest(xpath('/a:feed/a:entry', x, ns)) loop
        vid := (xpath('/a:entry/yt:videoId/text()', e, ns))[1]::text;
        tit := regexp_replace(public.desescapar((xpath('/a:entry/a:title/text()', e, ns))[1]::text), '\s*\|\s*Project Zomboid\s*$', '');
        pub := (xpath('/a:entry/a:published/text()', e, ns))[1]::text::timestamptz;
        if vid is null or exists (select 1 from public.topicos where video = vid) then continue; end if;
        insert into public.topicos (autor, canal, video, categoria, titulo, corpo, criado_em, quente, votos)
        values (null, true, vid, 'videos', left('Discussão: ' || coalesce(tit, 'Short novo'), 120),
                'https://www.youtube.com/shorts/' || vid || E'\n\n' || 'Short novo no canal. Ficou dúvida, tem dica ou já morreu desse jeito? Conta aqui embaixo, sobrevivente.',
                coalesce(pub, now()), public.nota_quente(1, coalesce(pub, now())), 0);
        n := n + 1;
      end loop;
    end if;
  end if;
  insert into public.ajustes (chave, valor)
  values ('videos_pedido', (select net.http_get('https://www.youtube.com/feeds/videos.xml?channel_id=' || public.ajuste('youtube_canal'), timeout_milliseconds := 10000))::text)
  on conflict (chave) do update set valor = excluded.valor;
  return n;
end $$;

update public.topicos set titulo = regexp_replace(titulo, '\s*\|\s*Project Zomboid\s*$', '') where canal;

-- só o cron (dono) roda
revoke execute on function public.sincronizar_videos() from public, anon, authenticated;
