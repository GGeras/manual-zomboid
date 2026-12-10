# Sandbox de cenários (Central → aba Sandbox)

Montar um lugar estático com os elementos do catálogo: piso, paredes, portas, janelas, móveis, objetos, veículos, animais e personagens. Sem timeline: só o lugar e a câmera do take.

## Código (`app/src/sandbox/`)
| arquivo | o que faz |
|---|---|
| `cena.ts` | formato da cena (JSON, `versao: 1`) e regras do grid: piso, parede na borda do tile, porta/janela, objetos com ocupação e colisão, giro de 90°, andares, terreno, desfazer/refazer, leitura segura do JSON, avisos do canal. Puro (sem Three.js), com testes em `cena.test.ts`. |
| `montador.ts` | cena → Three.js (pisos instanciados, paredes com vão, marcador por categoria, luz dia/entardecer/noite). Sem DOM: será usado também no render. |
| `visor.ts` | renderer, câmera (vista iso, giro de 90°, zoom), grid do andar ativo, ponteiro (tile, vértice, borda, objeto, parede) e prévia verde/vermelha. |
| `guardar.ts` | salvar/abrir no navegador + exportar/importar `.cena.json`. |
| `../paginas/sandbox.tsx` | a tela (barra, ferramentas 1–7, catálogo, propriedades, status). |

## Regras do grid (iguais ao jogo)
- 1 tile = 1 unidade. Objeto ocupa `w × d` tiles; girado em 90° troca `w` e `d`. Dois objetos não dividem tile no mesmo andar.
- Parede mora na borda: lado `n` (linha z) ou `o` (coluna x). Porta e janela são aberturas da parede.
- Andar = 3 unidades de altura; o editor esconde os andares acima do ativo.

## Comandos
1–7 ferramentas · R gira · Del apaga · Ctrl+D duplica · Ctrl+Z/Ctrl+Y desfaz/refaz · Q/E giram a vista · botão direito gira · meio arrasta · roda dá zoom.

## Próximos passos
1. Salvar no Supabase (tabela compartilhada Jose/Bruno), no lugar do navegador.
2. Malha real do catálogo no lugar do marcador (`modelo(obj)` no montador; regra 14 do CLAUDE.md).
3. Texturas do jogo para piso e parede (hoje: cores de teste, mesmo id).
4. Render dos vídeos lendo a `.cena.json` pelo mesmo `montador.ts`.
