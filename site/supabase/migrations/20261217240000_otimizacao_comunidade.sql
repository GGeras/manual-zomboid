-- Rodada de teste e otimização da Comunidade (Klistro, 17/12). Só desempenho: nenhuma regra de acesso muda.
-- 1) RLS: auth.uid() e eh_moderador() eram recalculados em cada linha; com (select ...) o Postgres calcula uma vez por consulta.
alter policy "topicos: publicado ou meu ou moderador" on public.topicos
  using (estado = 'publicado' or autor = (select auth.uid()) or (select public.eh_moderador()));
alter policy "comentarios: publicado ou meu ou moderador" on public.comentarios
  using (estado = 'publicado' or autor = (select auth.uid()) or (select public.eh_moderador()));
alter policy "tierlists: publicadas ou minhas ou moderador" on public.tierlists
  using (estado = 'publicado' or autor = (select auth.uid()) or (select public.eh_moderador()));
alter policy "tierlist_comentarios: publicado ou meu ou moderador" on public.tierlist_comentarios
  using (estado = 'publicado' or autor = (select auth.uid()) or (select public.eh_moderador()));
alter policy "votos: vejo os meus" on public.votos using (usuario = (select auth.uid()));
alter policy "notificacoes: as minhas" on public.notificacoes using (para = (select auth.uid()));
alter policy "tierlist_votos: vejo só os meus" on public.tierlist_votos using (usuario = (select auth.uid()));
alter policy "tierlist_apoios: vejo os meus" on public.tierlist_apoios using (usuario = (select auth.uid()));
alter policy "denuncias: moderador lê" on public.denuncias using ((select public.eh_moderador()));
alter policy "moderacao_log: moderador lê" on public.moderacao_log using ((select public.eh_moderador()));
alter policy "palavras: moderador gerencia" on public.palavras_bloqueadas using ((select public.eh_moderador()));

-- 2) Índices nas chaves estrangeiras: sem eles, apagar conta, tópico ou comentário varre a tabela inteira
--    (on delete cascade / set null) e as buscas por autor também.
create index if not exists comentarios_autor_idx on public.comentarios (autor);
create index if not exists comentarios_pai_idx on public.comentarios (pai) where pai is not null;
create index if not exists topicos_autor_idx on public.topicos (autor);
create index if not exists tierlists_autor_idx on public.tierlists (autor);
create index if not exists tierlist_comentarios_autor_idx on public.tierlist_comentarios (autor);
create index if not exists tierlist_comentarios_pai_idx on public.tierlist_comentarios (pai) where pai is not null;
create index if not exists votos_topico_idx on public.votos (topico) where topico is not null;
create index if not exists votos_comentario_idx on public.votos (comentario) where comentario is not null;
create index if not exists notificacoes_de_idx on public.notificacoes (de) where de is not null;
create index if not exists notificacoes_topico_idx on public.notificacoes (topico) where topico is not null;
create index if not exists notificacoes_comentario_idx on public.notificacoes (comentario) where comentario is not null;
create index if not exists notificacoes_tierlist_idx on public.notificacoes (tierlist) where tierlist is not null;
create index if not exists notificacoes_tierlist_comentario_idx on public.notificacoes (tierlist_comentario) where tierlist_comentario is not null;
create index if not exists denuncias_topico_idx on public.denuncias (topico) where topico is not null;
create index if not exists denuncias_comentario_idx on public.denuncias (comentario) where comentario is not null;
create index if not exists denuncias_mensagem_idx on public.denuncias (mensagem) where mensagem is not null;
create index if not exists denuncias_tierlist_idx on public.denuncias (tierlist) where tierlist is not null;
create index if not exists denuncias_tierlist_comentario_idx on public.denuncias (tierlist_comentario) where tierlist_comentario is not null;
create index if not exists denuncias_recado_idx on public.denuncias (recado) where recado is not null;
create index if not exists denuncias_jogar_anuncio_idx on public.denuncias (jogar_anuncio) where jogar_anuncio is not null;
create index if not exists denuncias_resolvido_por_idx on public.denuncias (resolvido_por) where resolvido_por is not null;
create index if not exists moderacao_log_quem_idx on public.moderacao_log (quem);
create index if not exists notas_moderacao_usuario_idx on public.notas_moderacao (usuario);
create index if not exists notas_moderacao_autor_idx on public.notas_moderacao (autor);
create index if not exists jogar_chamados_mensagem_idx on public.jogar_chamados (mensagem) where mensagem is not null;
create index if not exists jogar_chamado_entradas_usuario_idx on public.jogar_chamado_entradas (usuario);
create index if not exists jogar_chamadas_anuncio_idx on public.jogar_chamadas (anuncio);
