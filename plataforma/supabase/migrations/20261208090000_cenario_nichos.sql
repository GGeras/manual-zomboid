-- Cenários · nichos/usos (pedido do Jose, 08/12): cada lugar de gravação diz para que tipo de vídeo serve
-- (forja e metal, animais e couro, horta, pesca...). O Jose atualiza na Central (Mapas), conforme os vídeos.
-- Regra de produção (CLAUDE.md 12): vídeo novo usa o cenário do nicho; sem cenário adaptado, perguntar ao Jose ANTES de criar rascunhos.
-- Tabela à parte (e não coluna de catalogo_itens): a view `catalogo` e o sync do repo não mexem nela.
create table public.cenario_nichos (
  item_id        text primary key references public.catalogo_itens (id) on delete cascade,
  nichos         text[] not null default '{}',
  atualizado_em  timestamptz not null default now(),
  atualizado_por smallint references public.membros (id)
);
create index cenario_nichos_atualizado_por_idx on public.cenario_nichos (atualizado_por);

alter table public.cenario_nichos enable row level security;
create policy "membro lê nichos"    on public.cenario_nichos for select to authenticated using ((select privado.eh_membro()));
create policy "membro cria nichos"  on public.cenario_nichos for insert to authenticated with check ((select privado.eh_membro()));
create policy "membro muda nichos"  on public.cenario_nichos for update to authenticated
  using ((select privado.eh_membro())) with check ((select privado.eh_membro()));
grant select, insert, update on public.cenario_nichos to authenticated;
grant all on public.cenario_nichos to service_role;

-- ponto de partida (o Jose ajusta na Central); só entra o cenário que já existe no catálogo
insert into public.cenario_nichos (item_id, nichos)
select v.id, v.n from (values
  ('cenario.fazenda',    array['Animais e criação','Abate e esquartejar','Couro']),
  ('cenario.cercado',    array['Animais e criação']),
  ('cenario.oficinaMetal', array['Forja e metal','Solda','Cerâmica e vidro','Armaduras']),
  ('cenario.horta',      array['Horta e plantio']),
  ('cenario.lago',       array['Pesca']),
  ('cenario.river',      array['Pesca']),
  ('cenario.stream',     array['Pesca']),
  ('cenario.floresta',   array['Mata e sobrevivência']),
  ('cenario.casaDentro', array['Interior da casa']),
  ('cenario.quarto',     array['Interior da casa'])
) as v(id, n) join public.catalogo_itens i on i.id = v.id
on conflict (item_id) do nothing;
