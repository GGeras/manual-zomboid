# Sandbox de cenários (Central → aba Sandbox)

Montar um lugar estático com os elementos do catálogo: piso, paredes, portas, janelas, móveis, objetos, veículos, animais e personagens. Sem timeline: só o lugar e a câmera do take.

## Código (`app/src/sandbox/`)
| arquivo | o que faz |
|---|---|
| `cena.ts` | formato da cena (JSON, `versao: 1`) e regras do grid: piso, parede na borda do tile, porta/janela, objetos com ocupação e colisão, giro de 90°, andares, terreno, desfazer/refazer, leitura segura do JSON, avisos do canal. Puro (sem Three.js), com testes em `cena.test.ts`. |
| `montador.ts` | cena → Three.js (pisos instanciados, paredes com vão, marcador por categoria, luz dia/entardecer/noite). Sem DOM: será usado também no render. |
| `visor.ts` | renderer, câmera (vista iso, giro de 90°, zoom), grid do andar ativo, ponteiro (tile, vértice, borda, objeto, parede) e prévia verde/vermelha. |
| `guardar.ts` | salvar/abrir na tabela `sandbox_cenas` (Supabase, compartilhada); sem a tabela, cai para o navegador. Exportar/importar `.cena.json`. |
| `modelos.ts` | malha original do jogo (`assets/pz/itens/<Cat>.js#<malha>`) baixada do bucket `catalogo` e montada como o `itemModel` do `pz.js`; ocupação inicial pela medida da malha. |
| `../paginas/sandbox.tsx` | a tela (barra, ferramentas 1–7, catálogo, propriedades, status). |

## Regras do grid (iguais ao jogo)
- 1 tile = 1 unidade. Objeto ocupa `w × d` tiles; girado em 90° troca `w` e `d`. Dois objetos não dividem tile no mesmo andar.
- Parede mora na borda: lado `n` (linha z) ou `o` (coluna x). Porta e janela são aberturas da parede.
- Andar = 3 unidades de altura; o editor esconde os andares acima do ativo.

## Comandos
1–7 ferramentas · R gira · Del apaga · Ctrl+D duplica · Ctrl+Z/Ctrl+Y desfaz/refaz · Q/E giram a vista · botão direito gira · meio arrasta · roda dá zoom.

## Para ligar (uma vez, com a SUPABASE_SECRET_KEY)
1. Banco: aplicar `supabase/migrations/20261210120000_sandbox_cenas.sql` no projeto `manual-zomboid`. Até lá a Sandbox salva no navegador e avisa.
2. Malhas: `python plataforma/scripts/sandbox_modelos.py` (sobe `projeto/assets/pz/itens/*.js` para `catalogo/modelos/itens/`; só o que mudou). Até lá os objetos aparecem como marcador.

## Próximos passos
1. Malha de móveis (sprites em caixa 3D), veículos (com skin) e animais, pelo mesmo `modelos.ts`.
2. Texturas do jogo para piso e parede (hoje: cores de teste, mesmo id).
3. Render dos vídeos lendo a `.cena.json` pelo mesmo `montador.ts`.