# Passagem: site tierlists + nome com maiúsculas (Bruno → Jose, 15/12)

Branch `claude/usuario-maiusculas`. Já em dia com a main, `validar.py` 0 erro(s).

## Feito (commitado)
- `d5ac8167` comunidade: nome de usuário aceita maiúsculas (migration `20261215140000_usuario_maiusculas.sql`).
- `bbc9e0c1` tierlists oficiais com todos os itens do jogo (armas 314+20, bolsas 87, traços 81, profissões 24), com ícone; filtro por tipo, busca, tabela ordenável, ficha do jogo no voto; Discord do menu em outra aba (migration `20261215150000_tierlists_jogo.sql`). Gerador: `ferramentas/dados_jogo/tierlists_site.py`.

- Revisão das opções/informações por tipo (último pedido do Bruno): feita no `bbc9e0c1`. Cada tipo tem ficha e colunas próprias tiradas do jogo — corpo a corpo (mãos, peso, dano, alcance, crítico, condição), de fogo (munição, pente, raio do som), bolsas (capacidade, redução, peso, velocidade), traços e profissões (custo, descrição).

## Falta (Claude do Jose)
1. `npm test` no `site/` já passou depois do merge (39/39). Falta `npm run build`.
2. Aplicar no Supabase as 2 migrations acima, na ordem (14:00 e depois 15:00).
3. Conferir no site: tierlists (filtro, busca, tabela, ficha), cadastro com nome em maiúsculas, Discord abrindo em outra aba.
4. CI `validar` verde → merge do PR → apagar a branch e a linha dela em `ferramentas/branches.txt` (se houver).

## Limite desta nota
Feita pelo git (commits e diff), sem ler a conversa original do Bruno. Pedido que ficou só na conversa, sem código, não aparece aqui: confirmar com o Bruno antes de dar o sistema por fechado.
