# Catálogo de elementos e animações

Lista tudo o que o canal usa nos vídeos: personagem, zumbis, animais, animações do jogo, ações v3, efeitos, cenários, clima, objetos, veículos, modelos, telas e sons. Cada item é revisado antes de entrar nos vídeos. Briefing: `canal/processo/15-catalogo-de-elementos.md`.

- `catalogo.json` é **gerado** por `python projeto/pipeline/catalogo.py --gerar`. Não editar à mão.
- `--resumo` mostra quantos itens há por categoria e status. `--checar` sai com erro se o código mudou e o catálogo não foi regerado.
- Cada item tem: `id`, `nome`, `categoria`, `arquivo` (onde está no código), `parametros`, `episodios` (onde aparece nos `ep*.js` e `ep*.ep.json`), `hash` (impressão do código do item), `versao`, `previa` (imagem, vídeo ou áudio), `status` e `nota`.
- O status vai de `a revisar` para `aprovado` ou `corrigir`. Se o código de um item mudar, a versão sobe e o status volta para `a revisar`.
- Limites da fase 1:
  - Os episódios de cada item vêm de uma busca por nome no código, então são aproximados: um item usado por função comum (ex.: `ep3d.js`) pode aparecer sem episódio.
  - Ícones `Item_*` e moodles ficam de fora, porque já são arquivos originais do jogo.

## Prévias (fase 2)
- Rodar `ferramentas\catalogo.bat`. Ele regenera o catálogo e renderiza o que falta ou mudou, ajustando placa de vídeo e jobs ao PC.
  - `catalogo.bat animacao.s_pills animacao.z_walk` faz só esses itens.
  - `catalogo.bat --refazer` refaz todos.
- Saída: `projeto/out/catalogo/<id>.mp4` (432×768, um ciclo em loop, de 1 a 6 s), fora do git. `previas.json` guarda o hash de cada prévia.
- A página é `projeto/catalogo.html?id=<id>` (motor atual, `pz: true`). Animações `s_*` aparecem no `SOBREVIVENTE`, e as `z_*`, no zumbi 0.
- Por enquanto só há prévia das 100 animações humanas e de zumbi. As 18 animações de animais e as outras categorias vêm depois.

## Central, aba Catálogo (fase 3)
- Endereço: https://manual-zomboid-central.mundomix.workers.dev/catalogo (só membro logado).
- Na aba: ver a prévia, **Aprovar** ou **Pedir correção** (texto obrigatório). A revisão vale só para a versão (`hash`) revisada. Se o código mudar, o item volta para `a revisar` sozinho.
- No banco (`plataforma/supabase/migrations/20261203190000_catalogo.sql`):
  - `catalogo_itens` vem do repo, enviado pelo `sync_repo.py` (GitHub Action);
  - `catalogo_revisoes` nasce na Central;
  - a view `catalogo` junta as duas;
  - as prévias ficam no bucket **privado** `catalogo`, por causa dos assets do jogo.
- Scripts (precisam de `SUPABASE_SECRET_KEY` no ambiente ou no `.env` da raiz, que fica fora do git):
  - `python plataforma/scripts/catalogo_central.py --previas` sobe o que o `catalogo.bat` gerou;
  - `--pendencias` lista os pedidos de correção (o Claude corrige em lote);
  - `--resolver ID ...` marca como feitas.

Próxima fase: aviso no build quando um episódio usa item não aprovado.
