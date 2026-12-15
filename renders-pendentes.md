# Render do catálogo e da Sandbox: plano (atualizado 15/12 18h)

Chat responsável pelo render (Bruno, GPU RTX 5050). Divisão: Bruno = render (`SEM_SUBIR=1`) + sobe só prévias; Jose = LFS, downloads e o que não usa GPU.

## Situação
- Nenhum render rodando (parado para o EP48; prévia do EP48 pronta em `epic-hugle-66031c`).
- Parados e **não religar**: render do catálogo inteiro da stoic-spence (refazia 8518 itens e marcava "versão nova" em aprovados), `cadeia.sh`, comando `catalogo.bat animacao.s_* animacao.z_*` (renderiza o que falta só no PC, não na Central, e sobe tudo).
- Frentes de 15/12 na main (PR #306). Lista única: `fila-catalogo/` (detalhe em `fila-catalogo/LEIA.md`).
- Regra nova: prévia sobe com a data do render no caminho (`<id>-<hash>-AAAAMMDDHHMM.<ext>`), base para conflito de versão de motor/script (`projeto/catalogo/README.md`).

## Próximos lotes (ordem)
1. **Sandbox, curto:** figuras das 11 árvores (`vegetacao.arvore_*`, PR #298): main + `git lfs pull` → `node pipeline/figuras.mjs` (sem navegador: `PZ_CHROME`). Depois reenvio pela main: `python plataforma/scripts/sandbox_modelos.py --paralelo 4` e conferir os 198 que não subiram na vegetação.
2. **Teste das cenas novas:** abrir 1 id de cada grupo das frentes em `catalogo.html?id=<id>` (cenas em `frentes15()`, `projeto/catalogo-prev.js`, nunca testadas).
3. **Fila do catálogo:** `bash fila-catalogo/rodar_fila.sh` (51 lotes, 5254 itens, menor primeiro; luz com `--refazer`; copia antes as 25 prontas da stoic-spence). Fim: `python plataforma/scripts/catalogo_central.py --previas`.
   | lotes | conteúdo | itens |
   |---|---|---|
   | 01–15 | pequenos: modelo, versão velha, traçante, som, clarão, interface, clipes de animais, cabelos, cadáveres, luz (cenário, veículo, móvel, animal, modelo) | 418 |
   | 16–22 | zumbi `z_*`, marcas, trajes | 767 |
   | 23–28 | objeto | 894 |
   | 29–39 | sobrevivente `s_*` | 1529 |
   | 40–51 | luz: objeto (prévia de antes de 09/12) | 1695 |
4. **Animais (PR #305 na main):** figuras + envio à Sandbox (`figuras.mjs`, `sandbox_modelos.py`).

## Fora da fila (decidir/investigar)
- FX.gibs: pedaços de sangue não aparecem na cena.
- Texto espelhado na roupa: decidir com o Jose.
- Cabelos: 87 itens × 92 malhas no doc do Jose.
- Frentes ainda não ligadas: sons/música, clima, avulsos.
- 59 itens sem tipo de prévia; luz de animação/ação/efeito/clima antigos não validada.
- 138 prévias na Central de ids que saíram do catálogo (limpeza).
