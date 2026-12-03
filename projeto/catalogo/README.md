# Catálogo de elementos e animações

Lista tudo o que o canal usa nos vídeos: personagem, zumbis, animais, animações do jogo, ações v3, efeitos, cenários, clima, objetos, veículos, modelos, telas e sons. Cada item é revisado antes de entrar nos vídeos. Briefing: `canal/processo/15-catalogo-de-elementos.md`.

- `catalogo.json` é **gerado** por `python projeto/pipeline/catalogo.py --gerar`. Não editar à mão.
- `--resumo` mostra quantos itens há por categoria e status. `--checar` sai com erro se o código mudou e o catálogo não foi regerado.
- Cada item tem: `id`, `nome`, `categoria`, `arquivo` (onde está no código), `parametros`, `episodios` (onde aparece nos `ep*.js` e `ep*.ep.json`), `hash` (impressão do código do item), `versao`, `previa` (imagem, vídeo ou áudio), `status` e `nota`.
- O status vai de `a revisar` para `aprovado` ou `corrigir`. Se o código de um item mudar, a versão sobe e o status volta para `a revisar`.
- Limites da fase 1:
  - Os episódios de cada item vêm de uma busca por nome no código, então são aproximados: um item usado por função comum (ex.: `ep3d.js`) pode aparecer sem episódio.
  - Ícones `Item_*` e moodles ficam de fora, porque já são arquivos originais do jogo.

Próximas fases: gerador de prévias (pelo `.bat`), aba Catálogo na Central (aprovar/corrigir) e aviso no build quando um episódio usa item não aprovado.
