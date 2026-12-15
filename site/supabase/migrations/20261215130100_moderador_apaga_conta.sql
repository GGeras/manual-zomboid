-- Moderador que já agiu não conseguia apagar a própria conta (log e denúncias resolvidas apontavam para o perfil sem ON DELETE).
-- Agora o registro fica, só sem o nome ("[sistema]"/"[conta apagada]" no painel).
alter table public.moderacao_log drop constraint moderacao_log_quem_fkey,
  add constraint moderacao_log_quem_fkey foreign key (quem) references public.perfis (id) on delete set null;
alter table public.denuncias drop constraint denuncias_resolvido_por_fkey,
  add constraint denuncias_resolvido_por_fkey foreign key (resolvido_por) references public.perfis (id) on delete set null;
