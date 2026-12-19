# Roteiro profissional — decupagem (14/12/2026, Bruno; tomadas decupadas desde 17/12)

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
| Base | como o sistema funciona | escada fácil → médio (seção 2b); 1 ideia por frase; termo do jogo explicado na 1ª vez |
| Virada | o detalhe que quase ninguém sabe | é a frase que a pessoa repete para o amigo: vira o texto da capa |
| Exemplo | o personagem faz | a ação-assinatura do vídeo (`acao:`), objeto 3D do catálogo e as variações do nicho (`variacoes:`) |
| Regra prática | o que fazer | 1 frase, no imperativo |
| Fecho | pergunta + pedido de envio | pergunta que tem resposta curta; "manda pra quem…" ligado ao tema |

## 2a. Receita do v1: o primeiro rascunho já sai completo (Bruno 15/12, lição do EP49)
O EP49 saiu do rascunho v4 com 6 falas (~20 s), câmera fixa, uma modal e pose parada, e só chegou ao final (13 falas, ~78 s) depois de 4 rodadas. O que mudou entre os dois vale desde o **v1**:

1. **Pesquisar o sistema inteiro, não só o fato da pauta.** Ler no código a função que decide o tema (EP49: `Bobber.lua` inteiro: sorteio, espera, horário, clima, distância, margem, janela de pesca) e listar tudo que liga, desliga ou multiplica o resultado. Fato novo é validado antes do roteiro (`CLAUDE.md` seção 3). A pauta dá o tema, não o tamanho. (No v4, "uma ideia só, para não abrir duas" deixou o vídeo curto e o gancho errado.)
2. **3 a 4 blocos de informação**, cada um com 2 a 4 falas no padrão regra → número → consequência (EP49: chance · espera · o que apaga · distância). O tema central continua um só (`11-…` seção 2): os blocos são partes do mesmo sistema. A dica que não cabe vai para "Ideias para outros vídeos".
3. **Câmera própria em cada fala:** campo `câmera` da decupagem (seção 4). Variar entre aberta do lugar, plano médio, perto do objeto do assunto, de cima (distância e área) e chegar ou abrir durante a fala. A mesma câmera em duas falas seguidas só vale se a segunda chega ou abre.
4. **O cenário mostra a condição falada:** dentro do lugar aprovado, 2 a 4 pontos ou estados (EP49: ponta do píer, praia, frio com neve velha, neblina do jogo). Luz e clima mudam quando a fala muda a condição, sempre por corte com motivo ou transição (`qualidade-de-take.md` 1 e 3a). A luz de base é a hora e o clima que a própria dica recomenda.
5. **Ação do tema, do jogo:** sem o clipe do tema no catálogo, importar do jogo já no v1 (regra 14; EP49: `Bob_Fishing*.x`), não pose parada. O item da ação vai preso à mão como o jogo prende (attachment de `models_weapons.txt`).
6. **Modal em toda fala com item, número, quantidade ou estado**, sempre `Q.bloco` (`qualidade-de-take.md` seção 4, "Modal (padrão Q.bloco)"); 1 ou 2 de nível A.
7. **Ritmo em blocos desde o v1:** `pausas` no `epNN.ep.json` (~1,1 s entre blocos, ~0,75 s dentro); o `roteiro` do ElevenLabs com um parágrafo por bloco.
8. **Objetos do nicho em volta da ação:** 4 ou mais, em escala real (EP49: caixa de anzóis, isca, peixes do jogo, barril de chuva, lampião).

Duração continua consequência do conteúdo, nunca meta (`regras-conteudo-redes.md` seção 2). Com a receita, o v1 costuma dar 60 a 80 s; v1 abaixo de 45 s = conferir se faltou bloco.

## 2b. Escada didática: fácil → médio → extra (Bruno, 19/12, lição do EP56)
O público é **quem não sabe** o sistema. No EP56 v3 as falas pulavam de assunto em frases telegráficas ("Sem composteira? Carpintaria três, tábua e prego: você faz."): só quem já joga entendia. Vale para todo roteiro de dicas, desde o v1:

1. **Três degraus, nessa ordem**, cada um com 2 a 4 falas (são os blocos da seção 2a):
   - **Fácil:** o básico. O que é a coisa, onde fica, o erro comum de quem começa.
   - **Médio:** como funciona e como usar, nos passos na ordem em que o jogador faz.
   - **Extra:** o detalhe que quase ninguém sabe (a virada), a exceção e para que serve.
2. **Ponte em cada troca:** o degrau abre com uma frase que anuncia ("Primeiro, o básico", "Agora, como usar", "Agora, o detalhe do começo"). Dentro do degrau, conector entre as falas (então, também, já, mas, e se). Cada fala responde à pergunta que a anterior deixou; nunca troca de assunto sem ponte.
3. **Termo do jogo explicado na 1ª vez**, em palavras simples: o que é e para que serve ("composteira: uma caixa de madeira que transforma comida podre em composto, o adubo da horta"). Só com o que está em `info-validada/`.
4. **Frase completa, com sujeito e verbo.** Nada de telegráfico, lista falada ou pergunta que o próprio vídeo responde em 2 palavras.
5. **Gancho promete, fecho resume:** o gancho diz que o detalhe vem ("que eu conto no fim"); o fecho abre com "Resumindo:" e repete a regra prática.
6. **Duração:** a explicação vem antes do tempo. Passou de ~75 s? Corta uma dica (vai para "Ideias para outros vídeos"), nunca a explicação de outra.
7. **Teste antes de entregar:** ler as falas como quem nunca jogou. Se alguém precisaria perguntar "o que é isso?" ou "por que isso agora?", falta explicação ou ponte.

No roteiro, a seção de voz marca o degrau de cada fala e o `roteiro` do ElevenLabs tem um parágrafo por degrau; `pausas` ~1,2 s entre degraus e ~0,8 s dentro.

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

## 4. Decupagem (a tabela de tomadas)
Modelo para copiar, com 3 tomadas preenchidas: **`canal/modelo-roteiro.md`**. O roteiro é escrito **inteiro** e **aprovado pelo Bruno antes de montar qualquer cena** (`qualidade-de-take.md` 6, portão 0).

**Cabeçalho do roteiro** (além de `ep`, `tema`, `nicho`, `responsavel`, `status`, `fatos`), a identidade do vídeo (`qualidade-de-take.md` 5):

| campo | exemplo |
|---|---|
| `luz:` | `noite, interior, fonte: vela na bancada` |
| `acao:` | a ação-assinatura (clipe do catálogo pelo ID) |
| `destaque:` | a modal de nível A: o número ou fato da virada e a cor |
| `variacoes:` | 2 a 4 ids aprovados do catálogo, do mesmo nicho (ou `nenhuma: <motivo>`) |
| `tomadas:` | `aguardando` até o ok; depois `aprovadas DD/MM (quem)` |

**Uma ficha `### T<n>` por fala**, na ordem da narração (`T0` = 1ª fala = 1ª cena do código). Três colunas: campo · decisão · motivo (1 linha).

| campo | o que traz |
|---|---|
| fala | texto da narração |
| lugar | ID do cenário pronto e o ponto; por que combina com a fala |
| luz | hora do jogo, sol, cor da luz, sombra e fontes acesas |
| roupa | traje da atividade (IDs) |
| mão | item na mão, malha de mão do jogo (ou `vazia: <motivo>`) |
| animação | ID do clipe do jogo e **o que ele representa**, ou `sem ação: <motivo>` |
| animais | ID, posição, direção e se aparece inteiro (ou `nenhum: <motivo>`) |
| objetos | ID de cada objeto e onde está apoiado |
| chão | o que cobre o chão |
| câmera | plano aberto ou fechado e o movimento |
| transição | `mistura`, `passagem`, `deslocamento`, `giro` ou `corte` (`qualidade-de-take.md` 3a) |
| duração | segundos (antes da voz, a estimativa) |
| som | som do jogo e o momento |
| modal | nível (A, B ou C), componente do kit, o que mostra e a palavra em que entra; ou `sem modal: <motivo>` |
| fato | id em `info-validada/` (ou `nenhum: <motivo>`) |

**IDs:** entre crases, como no catálogo (`animal.deer`, `animacao.s_hammer`). Fora do catálogo e achado no jogo: `jogo:<nome>`. Falta no jogo: `perguntar: <o que falta>` (regra R12).

Regras de preenchimento: as **R1 a R12** de `qualidade-de-take.md` e, por campo, as seções 1 (luz), 2 (objetos), 3 (ação), 3a (transição) e 4 (modais).
- **Modal:** no máximo 1 número novo por frase; o vídeo tem 1 ou 2 modais de nível A.
- **Som:** no mesmo quadro da ação.
- **Catálogo:** conferir id e etapa no dia (`catalogo_aviso.py --aprovados <categoria>`). Item não aprovado é marcado com `*` e listado em "Precisa do ok do Jose".
- `python ferramentas/validar.py` avisa tomada ou campo faltando, ID que não está no catálogo, `perguntar:` pendente e cena montada sem o ok (EP53 em diante).

## 5. Custo-benefício
- Um lugar por vídeo, aprovado para o nicho (`cenario_para.py`). Trocar de lugar só se a fala pedir. A variação vem de pontos, estados e câmeras dentro dele (seção 2a).
- Reusar objeto, clipe e modal aprovados. Criar algo novo quando o tema depende dele (clipe do tema, item da ação), já no v1.
- Um lote de ajustes por prévia, com o tempo de cada um. Final uma vez.

## 6. Conferência antes da prévia
1. O gancho é fato e cabe em uma frase?
2. A virada vira texto de capa?
3. Toda frase tem tomada, e todo item, número e estado falado está na tela?
4. O fecho pede resposta curta e envio?
5. Os portões de `canal/qualidade-de-take.md` seção 6 (tabela aprovada antes de montar; depois luz, objetos, ação, transição, modais, identidade, inspeção e quadros contra a tabela).
6. A receita do v1 (seção 2a): 3 ou mais blocos de informação, câmera mudando a cada fala, cenário mostrando cada condição falada, ação do tema do jogo, `pausas` por bloco.
