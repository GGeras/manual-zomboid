-- Tabelas do painel: nenhum acesso direto pela API (só pelas funções). O RLS já bloqueava; aqui some também o privilégio.
revoke all on table public.acessos, public.eventos, public.notas_moderacao from anon, authenticated;
alter function public.fuso() set search_path = '';
alter function public.secao(text) set search_path = '';
alter function public.origem_grupo(text) set search_path = '';
