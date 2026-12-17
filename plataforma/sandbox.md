# Sandbox de cenários (Central → aba Sandbox)

Montar um lugar estático com os elementos do catálogo: piso, paredes, portas, janelas, móveis, objetos, veículos, animais e personagens. Sem timeline: só o lugar e a câmera do take.

## Código (`app/src/sandbox/`)
| arquivo | o que faz |
|---|---|
| `cena.ts` | formato da cena (JSON, `versao: 1`) e regras do grid: piso, parede na borda do tile, porta/janela, objetos com ocupação e colisão, giro de 90°, andares, terreno, desfazer/refazer, leitura segura do JSON, avisos do canal. Puro (sem Three.js), com testes em `cena.test.ts`. |
| `bordas.ts` | emenda do terreno com a borda do próprio jogo (`blends_natural`), ligada por `encaixe` na cena. Teste: `lugares.test.ts` abre os 9 lugares do catálogo sem perder peça. |
| `montador.ts` | cena → Three.js (pisos instanciados, paredes com vão, marcador por categoria, luz dia/entardecer/noite). Sem DOM: será usado também no render. |
| `visor.ts` | renderer, câmera (vista iso, giro de 90°, zoom), grid do andar ativo, ponteiro (tile, vértice, borda, objeto, parede) e prévia verde/vermelha. |
| `guardar.ts` | salvar/abrir na tabela `sandbox_cenas` (Supabase, compartilhada); sem a tabela, cai para o navegador. Exportar/importar `.cena.json`. |
| `modelos.ts` | elementos do jogo (inclusive os objetos de `models.js`, em `itens/_models.json`) baixados do bucket `catalogo` (pasta `modelos/`): **objetos** (malha + textura, como `itemModel` do `pz.js`), **móveis** (sprite do jogo numa caixa 3D, como `tiles.js`; o desenho tem uma direção só, girar muda a ocupação), **veículos** (malha + skin + pintura do jogo, rodas). Ocupação inicial pela medida da malha. |
| `miniatura.tsx` | miniatura dos itens e texturas no painel: prévia do catálogo (imagem ou 1º quadro do vídeo) → sprite do jogo recortado → símbolo da categoria; só baixa o que aparece na tela. |
| `luzes.ts` | luz de verdade em tudo: piso, parede, móvel 3D e boneco recebem luz e sombra (antes eram desenho chapado e a sombra sumia no piso). Fontes do catálogo acendem/apagam (botão no painel do objeto ou tecla **L**) e somam com o sol/lua: lanterna (cone), lampião, vela, isqueiro, fogueira (laranja, tremula), luminárias. Cor, alcance, cone e força do jogo (`projeto/luz.js`, `luzes-jogo.json` = cópia de `projeto/assets/luzes.js`). Raio das luminárias de móvel **provisório** (8): o do jogo está no `.tiles`, ainda não extraído. Só 4 fontes projetam sombra (custo); as de dentro de casa têm prioridade, para a luz não atravessar a parede. **Dentro de casa**: teto = piso do andar de cima (como no jogo). Mapa de céu por ladrilho: ao ar livre 1; com teto, a luz entra pelos lados abertos (porta 80 %, janela 55 %) e cai 38 % a cada ladrilho; teto + paredes fechadas = escuro (6 %). Vale para a luz do céu e a parte acesa do desenho; o sol direto vem da sombra real. Andar de cima escondido continua fazendo sombra (invisível, não clicável). Valores são escolha visual. |
| `sol.ts` | luz pela hora do dia: sol nasce no leste (6h), passa pelo sul e se põe no oeste (20h), com altura, cor e força variando; à noite, lua fraca. `rumo` gira a bússola do cenário. Cores são escolha visual da Sandbox. |
| `projecao.ts` | projeção dos sprites do jogo (câmera (1, .82, 1)); pisos e paredes usam as paletas de `paletas.json` (genéricas e comuns do jogo; refazer: `python pipeline/pz/tiles_bases.py`, escolher em `tiles_bases.json`, `--aplicar`), mapeados pela repetição do desenho (piso 128×64, face de parede 64 px) para os ladrilhos se encontrarem; takes no vídeo usam as mesmas contas (`encaixe` no `tiles.js`). Desde 12/12 as **texturas aprovadas** do catálogo (`texturas.js`) entram também (grupos Natureza, Rua, Chão, Pisos, Internas, Externas do jogo): o `--aplicar` lê o status na Central e só deixa entrar peça que fecha o ladrilho inteiro (losango ≥ 93 % opaco, face de parede ≥ 90 %), para emendar sem fresta. Rodar de novo a cada leva aprovada. |
| `clima.ts` | prévia de chuva, neve, neblina e calor. |
| `painel.tsx`, `grupos.ts` | painel direito: catálogo em grupo → subgrupo (`grupos.json`, gerado por `projeto/pipeline/sandbox_grupos.py` junto do `catalogo.py --gerar`), busca, tamanho das miniaturas, prévia ao passar o mouse; texturas por material. |
| `../paginas/sandbox.tsx` | a tela (barra, ferramentas 1–7, catálogo, propriedades, status). |

### Desempenho (13/12)
- Editar remonta a cena, mas paredes iguais voltam prontas (cache no `visor`, `chaveDaParede`), cada objeto reaproveita a cópia do modelo e o lugar pronto é copiado uma vez só; a geometria do catálogo não sobe de novo à placa de vídeo.
- Selecionar não remonta: só contorno e alça (`visor.selecionar`).
- Sombra só é recalculada quando algo muda (cena, alça, boneco animado, placa girando com a câmera, no máximo a cada 150 ms); antes era a cada quadro.
- Prévia de colocar (verde/vermelha) em malhas instanciadas e reaproveitadas; mover o mouse é tratado uma vez por quadro e só redesenha a tela quando muda o ladrilho/objeto.
- Modelos, sprites e índices vêm da memória local (`src/memoria.ts`) quando o hash não mudou; os índices de tiles são adiantados ao abrir a aba.
- **Cenário em andamento** fica no navegador (`mz:sandbox-andamento`): trocar de aba ou recarregar volta onde estava (com a câmera); "salvo"/"mudanças não salvas" continua certo.
- **Céu 360° e filtro de cinema** (aba Cenário, 13/12): o céu é o de `projeto/ceu.js` (cópia em `sandbox/ceu.js`; o sol segue a hora da cena) e o filtro é o look de `projeto/cinema/looks.json` aplicado ao vivo (`sandbox/look.ts`, passe final do visor; aproximação do `pos.py`). Os dois ficam na cena (`ceu`, `look`); parado, não redesenha.
- Propriedades do objeto rolam sozinhas (até 55 % da coluna): o catálogo acima não some.

## Roteiros 3D (13/12): vários mapas para uma história
Tela **Sandbox › Roteiros** (`/sandbox/roteiros`, `paginas/roteiros.tsx`, dados em `sandbox/roteiros.ts`).
- **Roteiro** = ideia + sequência de **takes** na ordem do vídeo (take 1, take 2…). Etapas: Montando os mapas → Pronto para o Claude → Em produção → Feito.
- **Take** = mapa próprio da história: sempre uma **cópia** (cenário salvo, take anterior — "Continuar daqui" — ou em branco). O cenário de origem não muda; o mesmo cenário base serve a vários roteiros. Cada take tem nome e "o que acontece" (ação, falas, sons, câmera).
- **Lista** (13/12, v2): histórias agrupadas por etapa (Montando os mapas · Com o Claude · Feitos), cada uma com a fila de takes (clique abre no editor; ponto amarelo = take sem nota), "+ take N" e o **próximo passo** (`proximoPasso()`: adicionar take, escrever a nota do take N, marcar pronto, mandar ao Claude). Embaixo, "Começar a partir de um cenário".
- Sequência: subir/descer (↑ ↓), inserir em qualquer posição, remover; abrir no editor (`/sandbox?cena=<id>`).
- **No editor** (`sandbox/barra-roteiro.tsx`, abas **Editor | Roteiros** em `sandbox/abas.tsx`, nas duas telas): mapa comum → **Usar em roteiro ▾** (nova história com este mapa, ou virar o próximo take de uma história em montagem; salva antes, vai cópia). Take → "← história · ‹ Take N de M ▾ › ＋ ⓘ": lista de takes com miniatura, **＋ Continuar daqui** (take N+1 = cópia deste, já abre) e a nota do take.
- **Entregar ao Claude**: "Copiar pedido" → no chat; o Claude roda `python plataforma/scripts/sandbox_roteiro.py <id>` e recebe `projeto/roteiros-3d/<titulo>/` com `roteiro.md` (ideia + takes em ordem + notas), `roteiro.json` e `take-01-<nome>.cena.json`… (roteiro "Pronto" passa a "Em produção"). `--listar` e `--status <id> feito`. "Baixar pacote" dá o mesmo num arquivo só.
- Banco: `supabase/migrations/20261213120000_sandbox_roteiros.sql` (tabela `sandbox_roteiros`; `sandbox_cenas` ganha `roteiro_id`, `ordem`, `origem_id`, `nota`, `miniatura`). Apagar o roteiro apaga só as cópias. Salvar no editor grava uma miniatura (JPEG 320 px) usada nas listas. O Arquivo do editor lista só os cenários base.
- O texto do `roteiro.md` é o mesmo nos dois lados (`briefing()` em `roteiros.ts` e no script; `briefing.exemplo.md` + testes conferem).

## Regras do grid (iguais ao jogo)
- 1 tile = 1 unidade. Objeto ocupa `w × d` tiles; girado em 90° troca `w` e `d`. Posição livre: objetos soltos, figuras e veículos dividem o tile. **Móveis** só barram outro móvel quando a planta E a altura se cruzam (faixa de altura de cada móvel em `sandbox/faixas.json`, medida no modelo 3D por `moveis3d.py`; sem modelo = do chão até 1; folga de 0,15 para pia ou micro-ondas no tampo): fogão e geladeira não dividem o ladrilho; armário de parede e balcão, sim. Cena guardada entra como está. Móvel que não cabe: o aviso traz **Em cima** (altura livre) e **Ao lado** (lugar livre mais perto) (`encaixes`). Cena antiga com móveis sobrepostos: aviso na barra de baixo; clicar seleciona o móvel (`sobrepostos`).
- **Presos ao tile × posição livre** (G ou o botão na barra de baixo, lembrado no navegador): com a grade, o canto da base de qualquer objeto ou móvel vai para o vértice mais perto ao colocar, arrastar, andar com as setas (1 tile) e na alça 3D (o centro de um móvel 1×1 fica no meio do ladrilho); livre = posição em centésimos. **Prender ao tile** no painel leva o objeto selecionado para o tile mais perto.
- **Tamanho (13/12)**: objeto do jogo entra no tamanho de `sandbox/tamanhos.json` (maior lado, m), gerado por `python projeto/pipeline/pz/tamanhos_jogo.py`: U = malha × `scale` do model script (conta do `ItemModelRenderer` no jar; FBX com o `Lcl Scaling` do nó) e **tamanho = 2,0 × U^1,31**, curva ajustada em 31 itens comuns de medida real (erro mediano 15%; o jogo aumenta os pequenos, por isso não é linear). Antes a malha já vinha em metros e levava ×1,94 de novo (mochila e bomba de ar ~2×). Recalibrar: editar `REF` no script e rodar de novo. No painel, **Tamanho** (10%–500%, igual nos 3 eixos, campo `escala` do objeto; a ocupação em tiles acompanha) e **Tamanho do jogo** volta a 100%. Personagem, zumbi e animal ficam sempre no tamanho do jogo.
- **Modelo de cena**: Arquivo › **⊕** num cenário salvo insere pisos, paredes e objetos dele no ladrilho sob o cursor, no andar atual (`inserirModelo`; o que não cabe fica de fora e é contado).
- Parede mora na borda: lado `n` (linha z) ou `o` (coluna x). Porta e janela são aberturas da parede.
- **Cerca** (paleta com `cerca`): desenho vazado nas duas faces e mourão na quina e na ponta. **`corte`** na parede: só o rodapé (0,32), como o jogo mostra por dentro. **`anim`** em peça parada: variação, arquivo `figuras/v3/<id>@<variação>.json` (só cena antiga: desde 17/12 cada tamanho de árvore, desenho de tileset, estágio do plantio e pintura de faixa é um item; `lerCena` migra os ids antigos com `migrarItem`/`ids-antigos.json`).
- **Porta do catálogo na parede** (`portas.ts`, testes em `portas.test.ts`): a porta 3D (`cenario.porta_*`, sem os portões de cerca) vai para a borda do ladrilho que o giro aponta (R: norte, leste, sul, oeste), centrada, rente ao piso e no meio da espessura da parede; a parede abre um vão do tamanho da malha (caixa medida do modelo, na escala escolhida), por isso cada porta tem o seu vão. A ferramenta Porta (sem porta do catálogo) segue com o vão padrão.
- Andar = 3 unidades de altura; o editor esconde os andares acima do ativo.

## Comandos
1–7 ferramentas · G presos ao tile/livre · R gira · Del apaga · Ctrl+D duplica · Ctrl+Z/Ctrl+Y desfaz/refaz.

Câmera (voo livre): W A S D anda · Espaço sobe · C desce · Shift corre · botão direito olha em volta · Alt+direito gira em volta do alvo · meio arrasta · roda dá zoom · Q/E giram a vista 90°.

## Para ligar (uma vez, com a SUPABASE_SECRET_KEY)
1. Banco: aplicar `supabase/migrations/20261210120000_sandbox_cenas.sql` no projeto `manual-zomboid`. Até lá a Sandbox salva no navegador e avisa.
2. Elementos: `python plataforma/scripts/sandbox_modelos.py` (antes, em `projeto/`, `node pipeline/figuras.mjs`; sobe objetos, sprites de móveis/piso/parede, veículos, animais e personagens para `catalogo/modelos/`, ~87 MB na 1ª vez; depois só o que mudou). Até lá: objetos como marcador e piso/parede em cor.

## Tela
- **Topo:** nome, estado (novo / mudanças não salvas / salvo), desfazer/refazer, esconder painel (Tab), tela cheia (T), Arquivo, Salvar (Ctrl+S).
- **Esquerda:** ferramentas na ordem das teclas 1 a 7 e câmera (guardar / ir ao take).
- **Visor:** ferramenta ativa e o que fazer (canto superior), andares (inferior esquerdo), ajuda e vista (inferior direito). Cenário vazio mostra o começo rápido.
- **Direita:** Catálogo (categorias, grupos, Recentes, busca sem acento; Enter usa o 1º) ou Pisos/Paredes, e Cenário (terreno, hora, direção do sol, nicho). Embaixo, o item selecionado ou a colocar.
- **Colocar e editar:** o modelo aparece transparente onde vai cair. R gira, setas movem o selecionado, P pega o item de um objeto, F chega perto, Esc volta um passo, `?` lista os atalhos.
- **Proteções:** confirma antes de descartar mudanças (novo, abrir, importar, fechar a aba) e antes de um terreno menor apagar peças; nicho vazio fica marcado.

## Próximos passos
1. Animais, zumbis e personagem têm esqueleto e tocam as animações do jogo (seletor no item selecionado). Vêm do código do vídeo: `node pipeline/figuras.mjs` (em `projeto/`) gera `out/figuras/`, e o `sandbox_modelos.py` sobe. Rodar de novo quando uma figura ou animação mudar.
2. Móveis são modelos em caixas com a textura do jogo (o que nenhum desenho mostra fica cinza). **Emendas** (12/12): no atlas cada face tem 2 px de margem com a cor da borda, e a borda da face que encosta no ladrilho vizinho repete 3 px de dentro (some o contorno escuro do desenho), então balcão com balcão vira bancada contínua; `python pipeline/pz/moveis3d.py --reacabar` refaz só isso no `moveis3d.json` sem medir as peças de novo (a geração normal já sai assim); móvel novo: em `projeto/`, `python pipeline/pz/tiles_giros.py` e `python pipeline/pz/moveis3d.py` (formato novo entra em `TIPOS`), depois `sandbox_modelos.py`. O índice `tiles/moveis3d.json` no storage é leve; as caixas e texturas vêm por família (`tiles/moveis3d/<família>.json`), só as que a cena usa. Nota do contorno (0..1) por móvel: 3º número de `faixas.json`; abaixo de 0,8 o Catálogo marca **3D** e o filtro **3D a rever** lista. Anotação "[Forma 3D]" / "Textura esticada": `catalogo_central.py --ajustes3d` → `projeto/catalogo/ajustes3d.json` → a próxima geração testa todos os formatos ("tipo=cama2 h=0,6" trava formato e medida).
3. No 3D também: árvores e peças feitas em código, roupa/mochila/cabelo soltos, os 9 lugares prontos dos episódios (aba Cenário) e o clima (chuva, neve, neblina, calor; na Sandbox é prévia, no vídeo vale o código dos episódios).
   Fora do 3D: efeitos de momento (impacto, sangue, fumaça, clarão, rastro, tremor), fogo, fontes de luz, corpo sem roupa e famílias de sprites.
   Mais pisos/paredes: extrair os sprites que faltam (grama seca, parede azul) e somar às paletas.
4. Vídeo: `projeto/cena.js` monta a `.cena.json` com o código dos episódios; com take guardado, `S.camera()` usa a câmera livre e os móveis em 3D (a Sandbox mostra o recorte em "Quadro 9:16"). Falta os batentes de porta do lado oeste (sprites não extraídos).
