# Roteiro profissional — folha de takes (14/12/2026, Bruno)

Padrão para os vídeos de dicas a partir do EP46. Junta o que os dados do Instagram de 13/12 mostraram (`canal/regras-conteudo-redes.md`)
com as regras de take (`canal/qualidade-de-take.md`). Não repete regra: aponta para o doc dono dela.

## 1. O que os dados pedem
- **Compartilhamento move as views** (correlação 0,7; tempo assistido, 0,08). O vídeo é escrito para ser mandado a quem joga junto.
- **92% do alcance é de quem não segue.** Quem vê não conhece o canal: a dica começa no primeiro segundo e fecha sozinha.
- **Pilar: sistemas de produção da B42.** Narrativo está cortado.

## 2. Estrutura (toda fala é fato de `info-validada/`)
| bloco | função | regra |
|---|---|---|
| Abertura | marca, 2 s | `aberturaFogueira` (seção 3). Sem susto |
| Gancho | surpresa ou perda concreta | 1 frase, com o número na tela na mesma hora. Nada de lista |
| Base | como o sistema funciona | 1 ideia por frase; termo do jogo explicado na 1ª vez |
| Virada | o detalhe que quase ninguém sabe | é a frase que a pessoa repete para o amigo: vira o texto da capa |
| Exemplo | o personagem faz | a ação-assinatura do vídeo (`acao:`), objeto 3D do catálogo e as variações do nicho (`variacoes:`) |
| Regra prática | o que fazer | 1 frase, no imperativo |
| Fecho | pergunta + pedido de envio | pergunta que tem resposta curta; "manda pra quem…" ligado ao tema |

## 3. Abertura nova: `aberturaFogueira`, "Noite na mata" (abertura padrão desde 14/12, decisão do Bruno)
- **Ideia:** no apocalipse, quem lê o manual passa a noite vivo. 2 s, só ambientação: ninguém age.
- **Cenário:** `cenario.sb_acampamentoMata` (aprovado), noite pelo mapa de luz do jogo (`luzmapa.js`): clarão só do fogo e dos lampiões, relâmpago ao longe, neblina leve. Abrigo coberto e objetos do catálogo (gerador, caixa térmica, rádio, rifle, taco, mala, carros queimados, mais árvores).
- **Plano 1, geral:** do sul, entre as árvores: ele de costas no banco junto do fogo, o abrigo num canto, a mata, o lago e a lua ao fundo. **Plano 2, fogo:** rente ao chão, por entre as chamas, ele lendo o manual; atrás dele a mata e os zumbis parados na neblina.
- **v7 (revisão do Bruno):** cadeira de madeira com encosto e banco em modelo 3D do sprite do jogo (`moveis3d.json`), no lugar da caixa pintada; chão da mata com capim baixo, médio e alto, plantas, pedras, cogumelos, galhos, gravetos e folhas (`enfeita`, `borda` e malhas do jogo); cenário e modelos na mesma luz (grade do jogo `luzmapa.js`: noite + fogo + lampiões, sem luz extra só nos modelos); `filtro.noite` do catálogo (`cinema/looks.json`) aplicado só ao 3D da abertura; fogueira com roda de pedras e lenha do jogo, chamas altas em três cores, brasas e mais faíscas.
- **v8 (2ª revisão do Bruno):** noite escura de verdade, com o clarão do fogo caindo com a distância (raio 6,5; ambiente de noite puro; halos e chamas mais fracos; filtro com 35% da curva de celular); objetos com o maior lado em metros reais (`AB_TAM` em `animacoes.js`), porque o catálogo monta toda malha de item em 1,94×; taco ao lado da cadeira.
- **v9 (revisão de luz e filtro):** relâmpago quase imperceptível (30%), luz do fogo nos modelos limitada ao raio da grade, toras do abrigo mais escuras, chamas mais fracas no plano fechado, lua menor. Teste em 60 fps: `window.__SUBQ = true` antes do `__seek` (quadro fracionado).
- **v10 (print marcado pelo Bruno):** o material de item do catálogo tem 20% de brilho próprio (`pz.js material`) e as normais das malhas vêm invertidas; na abertura cada objeto ganha material próprio (fogo pela face, mesma cor e raio da grade) e sombra no chão. Esteios nos cantos do abrigo, banco em frente ao personagem. Transição: a capa do manual queima (`abQueima`), 10 quadros fechando e 15 abrindo.
- **v11:** sombra de objeto é um plano rente ao chão: precisa de `polygonOffset` e altura própria, senão pisca (medido quadro a quadro a 60 fps). Parede do abrigo com luz ponto a ponto (a grade dá um valor por ladrilho e deixa degraus na quina); quina com filete fino. Banco a 1,9 m do fogo, virado para ele.
- **v12:** quina de cabana de toras = sprite do jogo `walls_logs_3` (`C.placa`, regra 14), nunca peça à mão. A sombra redonda do personagem (`pz.js`, y 0,015) também pisca em câmera de cinema: na abertura sobe para 0,03 com `polygonOffset` e volta ao normal no fim.
- **v13:** parede de toras (`tora`) não fecha quina em câmera de cinema (pontas salientes desenhadas para a vista isométrica; nem o `walls_logs_3` resolve). Em take 3D com quina à vista, usar parede lisa do jogo (`tabua_escura`).
- **v14:** telhado 3D = sprite de telha do jogo (`roofs_*`) desentortado para um retângulo e repetido por ladrilho (helper `reto` na abertura), nunca cor chapada. Fora de take a parede do motor sobe `WALL_H + 0,2` com faixa vazia no topo: cortar em `WALL_H` antes de apoiar o telhado.
- **O que vive (v6, sem ninguém agir):** bichos do cenário com o clipe do jogo (guaxinim, coelho, cervos), vento nas árvores e arbustos, faíscas e fumaça do fogo, vapor da panela, vaga-lumes na beira da mata, mariposas nos lampiões, capim nas bordas da clareira, céu de noite (`ceu.js`) com lua baixa.
- **Transição:** a capa do manual (emblema do canal) toma a cena queimando a partir da fogueira e queima de novo, em buracos de papel, para mostrar o episódio.
- **Som:** só ambiente do jogo, sem susto: grilos, vento, fogueira, coruja, zumbi ao longe; ar e batida no fechar do manual (`python pipeline/abertura_som.py` → `assets/base/abertura-fogueira.wav`).
- **Uso** (antes de montar o cenário do episódio): `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` e `OFF: 2.0` no cfg. O `build.py` troca o som sozinho.
- A abertura antiga (`aberturaZumbi`) continua nos episódios já feitos. A regra 9 do `CLAUDE.md` passou a apontar para a nova em 14/12 (decisão do Bruno).

## 4. Folha de takes (tabela do roteiro)
**Cabeçalho do roteiro** (além de `ep`, `tema`, `nicho`, `responsavel`, `status`, `fatos`), a identidade do vídeo (`qualidade-de-take.md` 5):

| campo | exemplo |
|---|---|
| `luz:` | `noite, interior, fonte: vela na bancada` |
| `acao:` | a ação-assinatura (clipe do catálogo pelo nome) |
| `destaque:` | a modal de nível A: o número ou fato da virada e a cor |
| `variacoes:` | 2 a 4 ids aprovados do catálogo, do mesmo nicho (ou `nenhuma: <motivo>`) |

Uma linha por frase. Colunas, nesta ordem:

| coluna | o que traz |
|---|---|
| # | número da frase |
| fala | texto da narração |
| take | lugar, enquadramento e a ação do personagem: clipe do catálogo pelo nome, ou `sem ação: <motivo>` |
| transição | como o corpo sai do take anterior: `mistura`, `passagem`, `deslocamento`, `giro` ou `corte` (`qualidade-de-take.md` 3a) |
| luz | a fonte acesa e o que ela destaca neste take |
| objetos 3D | id do catálogo de cada objeto em cena e a superfície onde está apoiado; marcar as variações do nicho |
| modal | nível (A, B ou C), componente do kit (`card`, `fila`, `dias`, contador, `linha`, `selo`), o que mostra (ícone, nome do jogo, quantidade, número) e a palavra em que entra; ou `sem modal: <motivo>` |
| som | som do jogo e o momento |
| fato | id em `info-validada/` |

Regras de preenchimento:
- **Take:** antes de escrever a ação, procurar no catálogo a que faz sentido lógico com a fala e o cenário (`qualidade-de-take.md` 3: ação do tema → ação de contexto → `sem ação: <motivo>`). A ação não é obrigatória; a busca é. Nada de gesto para preencher.
- **Transição:** cada take começa onde o anterior parou, em pose e posição. Sem ponte declarada, o take não está pronto (`qualidade-de-take.md` 3a).
- **Luz:** o assunto do take fica no clarão da fonte dominante; toda fonte de luz do cenário entra acesa (`qualidade-de-take.md` 1).
- **Objetos:** 3D do catálogo antes de ícone, apoiado pela base na superfície medida. O que muda de estado entra pelo corte (`qualidade-de-take.md` 2).
- **Modal:** toda fala com item, número, quantidade ou estado tem modal, do tipo e do nível certos, entrando na palavra que explica; não cobre o personagem. No máximo 1 número novo por frase. O vídeo tem 1 ou 2 modais de nível A (`qualidade-de-take.md` 4).
- **Som:** no mesmo quadro da ação.
- **Catálogo:** conferir id e etapa no dia (`catalogo_aviso.py --aprovados <categoria>`). Item não aprovado é marcado com `*` e listado em "Precisa do ok do Jose".

## 5. Custo-benefício
- Um lugar por vídeo, aprovado para o nicho (`cenario_para.py`). Trocar de lugar só se a fala pedir.
- Reusar objeto, clipe e modal aprovados. Criar algo novo só quando a virada do vídeo depende dele.
- Um lote de ajustes por prévia, com o tempo de cada um. Final uma vez.

## 6. Conferência antes da prévia
1. O gancho é fato e cabe em uma frase?
2. A virada vira texto de capa?
3. Toda frase tem take, e todo item, número e estado falado está na tela?
4. O fecho pede resposta curta e envio?
5. Os 7 portões de `canal/qualidade-de-take.md` seção 6 (luz, objetos, ação, transição, modais, identidade, inspeção).
