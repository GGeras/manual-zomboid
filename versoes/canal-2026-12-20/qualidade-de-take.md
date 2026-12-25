# Qualidade de take — padrão de todo vídeo (Jose, 09–10/12; Bruno 14/12; revisão estruturada do Bruno, 15/12)

Vale para **todo** vídeo novo: 2D ou 3D, dicas ou curta/história. Em luz, objetos, personagem, transição e modais, **este doc manda**; os outros apontam para cá.
Complementa `canal/processo/11-regras-roteiro-e-pipeline.md`, `canal/processo/17-roteiro-profissional.md` (decupagem) e, no vídeo 3D, `canal/processo/16-video-3d-qualidade-e-custo.md`.

**Como ler:** cada bloco tem **Fazer** (o que montar), **Conferir** (como medir antes da prévia) e **Reprova** (o take volta, sem ir para a prévia).
**Quando usar:** (a) ao preencher a decupagem; (b) antes da prévia, passando pelos portões da seção 6; (c) a cada lote de ajustes (seção 7).

**Portões (Bruno, 20/12):** regra que dá para medir é conferida pela máquina e reprova o build (`ferramentas/revisar.py`); o resto vai para os 3 revisores independentes (`.claude/agents/revisor-*.md`); todo ajuste passa pela regressão (`ferramentas/regressao.py`). Mapa erro → portão → regra: **`canal/portoes.md`**.

Os 5 erros que mais voltam nas revisões e que este doc existe para barrar: **luz chapada**, **objeto afundado ou flutuando**, **personagem parado ou com gesto sem sentido**, **troca de ação com salto** e **modal simples ou ausente**.

## Regras obrigatórias da cena (Bruno, 16 e 17/12, EP55; todo vídeo novo)
O roteiro nasce pensado por inteiro: o comentário na prévia é **ajuste**, nunca cena refeita do zero. **O óbvio vai escrito**, com 1 linha de motivo, na decupagem (`canal/modelo-roteiro.md`).

| # | regra | motivo | como fazer e conferir |
|---|---|---|---|
| R1 | **Cada fala é uma tomada decupada**, com ID do catálogo em tudo o que entra em cena. | A cena parte do que existe, não do texto. | Uma ficha `T<n>` por fala, sem campo vazio. Cada tomada é um **lugar montado com uma ação do jogo**, nunca um canto liso com o personagem parado. Nenhum canto repetido por mais de 2 tomadas seguidas sem mudança visível (hora, enquadramento, objetos). |
| R2 | **A mesma luz em tudo.** | Elemento com outra luz parece colado. | Chão, cerca, planta, móvel, item, bicho e personagem no mesmo sol, céu e lampião. Câmera livre: `luzDoDia`, `sombras` e `umaLuz` (`projeto/cenarios.js`). Sprite sem luz (`tileLuz`) junto de modelo com luz reprova. |
| R3 | **Passagem de tempo move sol, cor, sombra e lampião juntos.** | Filtro sozinho não lê como tempo. | `LUZ.hora(h)` muda cor, altura e direção do sol e o céu; `LUZ.lampiao(obj, h)` acende ao escurecer. Nunca só trocar o filtro. |
| R4 | **Roupa pelo contexto da atividade, com textura nítida.** | A roupa conta a atividade sem fala. | Traje do jogo (`vestidoCom`, `projeto/extra/zumbis.js`); boné ou chapéu com o cabelo "de chapéu" do `hairStyles.xml`. |
| R5 | **Item na mão com a malha de mão do jogo**, da atividade. | Item caído na mão fica torto e do tamanho errado. | Procurar primeiro no catálogo (`objeto.<nome>` é o da mão, `objeto.<nome>ground` é o do chão); depois `media/models_X` (armas: `FX.armaNaMao`). Nunca o modelo do chão na mão. O `objeto.<nome>` do catálogo vem com a origem no chão: na mão, ferramenta usa a malha crua do jogo, com a pegada (`add_armas_mao.py` → `armas_mao.js`). **Tamanho é o do jogo, nunca a olho:** maior lado = malha × `Lcl Scaling` do FBX × `scale` do model × 1,94 (a escala do personagem). O tamanho do item no catálogo ainda usa um fator estimado: nos objetos do mapa, `pipeline/pz/tamanho_jogo.py <cena.json>` grava o do jogo e o episódio leva o objeto a esse tamanho. O valor **já é o final no mundo**: a malha entra na cena em 1,94 (`itemModel`), então o fator é `tamanho / (lado da malha × 1,94)`. Conferir no quadro ao lado do personagem. |
| R6 | **A cena segue a lógica do jogo.** | Quem joga nota o passo pulado. | Construção aparece no local (fantasma verde, personagem martelando colado na peça com a animação Build, a peça se firmando), nunca montada em bancada. Abate mostra as três etapas: com couro, sem couro e carcaça. |
| R7 | **Chão natural em área rural.** | Piso de casa no mato parece cenário montado. | Terra, capim e folhas; sem piso de madeira encostado na terra. |
| R8 | **Cercas fechadas; mato não passa por cima.** | Quina aberta e capim sobre o trilho são o primeiro erro que se vê. | Mourão em toda quina, ponta e batente: `fecharCercas(C)` depois de espalhar a vegetação. |
| R9 | **Coisa em cima de móvel: móvel 3D.** | O desenho em pé corta o que está no tampo. | `C.obj(..., { m3d: true })`. |
| R10 | **Animal e objeto principal de lado ou em ângulo legível, inteiros.** | De frente vira um borrão; cortado, ninguém reconhece. | Sem atravessar poste ou móvel, sem ficar atrás de modal ou título. Conferir no primeiro, no meio e no último quadro da tomada. |
| R11 | **Câmera: começa mostrando o lugar do alto, fecha só para ilustrar ação, sobe no fim.** | Cenário montado aparece; de perto o tempo todo não se sabe onde está. | Depois da abertura, segurar o plano aberto ≥ 1,5 s. Aberto também em passagem de tempo, deslocamento e lugar novo. Perto só na animação ou no exemplo. Movimento contínuo entre aberto e fechado (`voo` em `projeto/ep55.js`), sem salto de zoom; no aberto a câmera não é empurrada pelas modais. **Plano do alto sem o vazio além do mapa** (Bruno, 18/12): o vídeo põe grama do jogo em volta do mapa, larga o bastante para a altura da câmera; o preto da borda nunca aparece. |
| R12 | **Falta no catálogo: procurar no jogo. Falta no jogo: perguntar ao Bruno ou ao Jose.** | Nada se inventa (`CLAUDE.md` 1 e 14). | Na decupagem: `jogo:<nome>` (achado no `media/`, fora do catálogo) ou `perguntar: <o que falta>`; com `perguntar:` pendente a tomada não é montada. |
| R13 | **Sombra visível de dia: o sol manda mais que o céu.** (Bruno, 19/12) | Com o céu forte, o quadro fica chapado e a sombra some: parece maquete. | `luzDoDia({ ceu, sol })` com o sol acima do céu (referência: céu ×0,5, sol ×1,6) e `LUZ.sol()` **depois** da câmera (o `setCam` do motor põe o sol num lugar fixo). Conferir: em todo take de dia, a sombra do personagem e dos objetos aparece no chão e muda de direção com a hora. Reprova: take de dia sem sombra nos pés. |
| R14 | **Toda fonte de luz acende sprite e modelo igual.** (Bruno, 19/12) | Luz pontual do three só acende modelo; o cenário em sprite fica de fora e o personagem parece colado. | `umaLuz` no mapa inteiro, no personagem e em cada item (nunca filtro parcial, como `recebe` só em piso e parede). Com a grade de luz (`luzMapa`), as luzes antigas do motor ficam apagadas. Conferir: lampião, TV ou fogueira clareiam o chão, o móvel e o personagem na mesma medida. |
| R15 | **Bicho orientado pelo corpo medido, não pela conta.** (Bruno, 19/12) | O giro do modelo de bicho não segue a convenção do personagem (`face()`); deitado, a barriga pode estar do lado oposto. | Conferir nos ossos (cabeça, patas) ou no quadro para onde a cabeça e a barriga apontam. Cria mamando: do lado da barriga, de frente para o úbere, sem sobrepor a mãe. Reprova: bicho de costas para o que faz. |
| R16 | **Cercado e construção do tipo que o jogo usa para aquele uso.** (Bruno, 19/12) | Quem joga reconhece a cerca errada na hora. | Procurar no jogo a construção do uso (`media/scripts/generated/entities/`; ex.: gado → cerca de arame farpado) e usar a do jogo, com mourão. Um cercado por espécie; raças e idades variadas dentro dele. |
| R17 | **Móveis que formam um conjunto com a frente para o mesmo lado.** (Bruno, 19/12) | Rack virado com a TV de frente denuncia a montagem. | Conferir a frente de cada sprite (`assets/tiles/orient.js`) e o giro (`rot`) no quadro: móvel embaixo ou ao lado de outro segue a frente dele. |
| R18 | **Som só com causa na cena.** (Bruno, 19/12) | Efeito sem causa soa como erro de edição. | Cada `sfx` do `ep.json` aponta a ação que o causa (passo, item, peixe, nível subindo na tela). Sem a causa na imagem, o som sai. |
| R19 | **Personagem inteiro, entre o título e as modais, sem textura estourada.** (Bruno, 19/12) | Cabeça no título ou corpo cortado tiram o assunto; câmera perto demais pixela o sprite do jogo. | Conferir o primeiro e o último quadro de cada tomada: cabeça abaixo do título, pés acima das modais. Altura mínima da câmera em cena de sprite ≈ 3,5 (abaixo disso o chão e o tampo pixelam); para fechar, usar o objeto 3D, não o sprite. |
| R20 | **Fala reescrita, cena remapeada.** (Bruno, 19/12) | Texto novo com a cena antiga deixa item citado sem imagem e modal na fala errada. | Depois de mudar o texto, para cada fala: todo item citado tem objeto em cena e modal ou ficha **na fala que o cita**; seta e gesto na palavra. Ritmo de clipe (leitura, respiração) é o aprovado no catálogo, nunca acelerado. |
| R21 | **Armadilha e objeto montado com o desenho do jogo do estado em que está.** (Bruno, 19/12) | A malha do item solto não é o objeto armado: o Laço virava um graveto deitado. Quem joga nota na hora. | Procurar no Lua do jogo o desenho do objeto colocado (armadilhas: `media/lua/server/Traps/TrapDefinition.lua`, `sprite` armada e `closedSprite` quando pega). Malha do item só para item solto no chão ou na mão. O jogo não mostra a isca dentro: ela fica na boca, do lado da câmera. O personagem fica ao lado e à frente do desenho, nunca atrás. A seta aponta a altura real (alvo próprio, não a caixa do desenho). |
| R22 | **Luz pontual se espalha suave, sem mancha.** (Bruno, 19/12) | Queda forte com muita força estoura um círculo junto da fonte e apaga a 3 m: parece holofote, luz "artificial". | Lampião, fogueira, lâmpada: `decay` 1, alcance ≥ 10 m, força baixa (lampião ≈ 3, fogueira ≈ 3,5), fonte acima do chão (≥ 0,9 m), cor pouco saturada. À noite o céu não cai abaixo de ~0,7 do valor da hora: o clarão se funde no escuro em vez de recortar. Conferir no quadro o chão junto da fonte (sem branco) e a 3 m (ainda iluminado). Lanterna/fonte de mão que deve ler como o lampião: `luz(id, { cor, brilho, curva, abertura: 0 })` (a grade de luz é por ladrilho; cone duro vira mancha quadrada) e mexe devagar com a mão (EP58 39 s). |
| R23 | **Cenário com a vida do lugar.** (Bruno, 19/12) | Chão limpo e só o assunto parece maquete: a fazenda sem feno nem ferramenta, o gramado sem mato. Quem joga sabe como o lugar é no jogo. | Antes da prévia, listar 3 a 5 coisas que o jogo põe naquele lugar e colocar com malha 3D do jogo (planta sem malha: desenho do jogo): fazenda = fardo e tufo de feno, balde, ancinho, enxada, foice, caixote, saco, mudas e plantas fora das cercas; quintal/rua = tufo de grama, dente-de-leão, pedra, plantas, ferramenta de jardim; mata = galho, tronco, pedra, pinha, cogumelo, folhas. Sorteio fixo, longe do assunto, do caminho e das linhas de cerca; nada do lado da câmera tapando. Conferir em cada take aberto se aparece. `d_generic_1_*` é pedra/galho, não mato. Nada atravessa cerca: `semAtravessar(C.G, /^prefixo/)` depois de montar o mapa (empurra para fora ou some). Distribuição natural, nunca grade uniforme da mesma peça: manchas por ruído fixo (touceira cheia aqui, gramado limpo ali), uma espécie do jogo por touceira, tamanho e giro variados, o mesmo desenho nunca no ladrilho vizinho (EP59 25 s). Sorteio por ladrilho fica dentro dele: ladrilho centrado no inteiro → i ± 0,3 (i + 0,2…0,8 caía no vizinho, e na água no EP60). |
| R24 | **Elemento novo: luz e sombra conferidas na criação, nunca à mão.** (Bruno, 19/12) | Luz aplicada objeto por objeto deixa buraco: o fardo saía escuro (malha do avesso), o caixote no meio do caminho, borda branca nas plantas e cercas, poeira branca solta. O Bruno achava na revisão. | A luz é automática: `luzDoDia()` liga `luzAutomatica()` (cenarios.js), que antes de cada quadro passa todo mesh novo por `umaLuz` + `sombras` (não chamar à mão para objeto novo). `luzMapa()` mantém a grade do jogo. No núcleo: malha do jogo do avesso é virada (`pz.js` geomEspelho), desenho do jogo sem borda branca (`tiles.js` alfaLimpo), sem poeira do engine. Ao pôr elemento: rodar o quadro e ler o console — `LUZ: sem luz <nome>` e `CERCA: ...` têm de ser zero ou explicados; olhar o objeto de perto (topo mais claro que o lado, sombra no chão) e conferir o tamanho do jogo (Sandbox `tamanhos.json`). |
| R25 | **Nada entre a câmera e o assunto: parede do lado da câmera cortada baixa, como no jogo.** (Bruno, 19/12) | Parede inteira na frente tapa metade do quadro (EP58 13 s, mesa de estudo; antes T4 na varanda). | Em toda tomada dentro de casa: raio da câmera até cabeça, peito e pés do personagem; parede ou janela no caminho = trecho trocado pela mesma parede com `h: .42` (o corte do jogo), só nessa tomada (`cortaW`/`corta8` do EP58). Conferir o 1º e o último quadro. |
| R26 | **Móvel usado pelo lado de uso: no meio do lado comprido, de frente para o tampo.** (Bruno, 19/12) | Martelar na ponta da bancada ou sentar na ponta da mesa denuncia a montagem (EP58 08 s; antes 13 s da mesa de estudo). | Girar o móvel 3D (`rotation.y`) até o lado comprido ficar para o personagem e para a câmera; personagem a ~35 cm da borda, no meio; itens do tampo refeitos dentro do tampo medido (Box3) e o que ele usa (tábua, livro) bem na frente das mãos. |
| R27 | **Objeto lançado por um clipe sai do ponto e do quadro medidos no clipe.** (Bruno, 19/12) | A boia saía dos pés no recuo da vara (EP60 20 s). | Medir a ponta (vara, mão) no clipe do jogo quadro a quadro; soltar no quadro em que o clipe solta, em arco, com a linha/ligação coerente e efeito na chegada (respingo, poeira). |
| R28 | **O corpo só anda enquanto o clipe de andar toca.** (Bruno, 19/12) | Rota que segue correndo com o clipe parado faz o personagem deslizar (EP59 40 s). | Ao trocar para parado, gesto ou leitura, a posição congela no ponto em que ele parou (fim da rota ou quadro da troca); velocidade da rota = `VEL` do clipe. Conferir 3 quadros seguidos: pés no mesmo lugar no chão. |
| R29 | **Porta ou porteira aberta = a mesma folha inteira girada no próprio mourão/dobradiça.** (Bruno, 19/12) | A porteira de metal do jogo tem 2 ladrilhos; as metades abertas em mourões diferentes viravam meia porteira (EP59 53 s). | Achar as peças da folha (fechada e aberta: `_114 + _115` → `_119 + _118`), girar o conjunto na dobradiça, encostado na cerca ao lado sem brigar com o arame; nada (tufo, feno) sob a folha aberta; conferir de perto aberta e fechada. |
| R30 | **Toda troca de animação por mistura, conferida por número antes da prévia.** (Bruno, 19/12: "fluidez das animações e transições") | Troca seca pula a pose num quadro: o gesto sentado trocava o tronco de uma vez, dois "pegar" se sobrepunham (27 cm num quadro), o sentar era cortado no meio, a chegada de uma caminhada virava e parava num quadro (EP58 T0, T8, T9, T10). | Gesto, sentar, chegar, pegar: mistura de 7–10 quadros (o `mix` do clipe, com o quadro certo do clipe que sai: `AJUSTE_CLIP.vel` conta) e giro de 12–14 quadros (`giro2`); um gesto termina antes do próximo começar. Antes da prévia: `node pipeline/saltos.mjs NN` sem saltos (pose > 5 cm num quadro isolado, fora de corte). Movimento rápido de verdade (martelada, aceno) aparece como 3+ quadros seguidos. |
| R31 | **Leitura e espera calmas: o corpo quase parado, só o livro vivo.** (Bruno, 19/12: "ler sentado movimenta demais o personagem") | O clipe do jogo de ler (`s_read`) no ritmo cheio balança cabeça e mãos o tempo todo (0,35 cm por quadro, 5 cm de vaivém): parece agitado num plano fechado. | Ler: `s_read` a 0,2 e metade da amplitude (mistura de 50% com um quadro parado do próprio clipe), a calma sai 8 quadros antes de um gesto e volta depois; meta ≤ 0,1 cm por quadro na cabeça (EP58: 0,35 → 0,09). Gesto com a outra mão ocupada (livro, luz) só nos ossos livres (`camadaUp` com a regex dos ossos). |
| R32 | **Tomada pronta para a voz real: ação e gesto presos à palavra e ao fim da tomada, nunca a quadros fixos.** (Bruno, 20/12: "preparando para receber a dublagem") | A voz real sai mais curta que a provisória (EP58: 14 s): o gesto que começa na última palavra é cortado no meio, o "pegar baixo" em laço é cortado com ele agachado e o corpo pula de pose no corte seguinte (EP59 T8 e T9: 49 cm). | Gesto pelo `cabe(t0, clipe, len)` (termina 3 quadros antes do corte). Ação longa (pegar, pôr no chão) termina num quadro marcado: o clipe é contado de trás para a frente a partir dele, então numa tomada curta ela já começa no meio do gesto. Antes da dublagem: tomadas encurtadas 20% (`T`, `END` e `PAL` × 0,8, cfg temporário) com `saltos.mjs` sem saltos e as modais completas antes do corte; depois volta o cfg. Com a voz real: sons de ação medidos de novo (R18). |
| R33 | **Voz real cortada só em silêncio real da gravação, conferida por transcrição.** (Bruno, 20/12: "início sobre crescer 8 vezes com intervalo de fala gigante… leite de porca… totalmente bugado") | O `align.py` reparte as falas pela contagem de sílabas e cortou "crescer \| oito vezes" e "dos \| leitões" sem silêncio nenhum: a pausa de cena entrou no meio da frase. Montar a faixa com `python ../ferramentas/voz_pausas.py NN` (corte só entre silêncios ≥ 0,18 s, escolhidos pela duração esperada; grava `nNN.cortes.json` e `nNN.tempos.txt`) e não usar `ancoras.py --tempos` na voz real. Conferir: as pausas ≥ 0,7 s da faixa montada são exatamente as N−1 trocas de fala; na dúvida, transcrever o original (faster-whisper do `.venv-qwen`, CPU). |

## 1. Luz — dirige o olhar e dá contraste
A luz do vídeo é a do jogo: ambiente por horário + fontes reais do cenário. Ela existe para **mostrar onde olhar**. Cena com tudo na mesma claridade é erro, mesmo que esteja "bonita".

**Fazer**
- **Declarar no roteiro** (cabeçalho, `luz:`): horário (`noite` | `solBaixo` | `solAlto`), se é interior ou exterior e a **fonte dominante** (janela, fogueira, vela, lampião, lanterna, lareira, fogão a lenha). Na decupagem, o campo **luz** diz hora, sol, cor, sombra, fontes e o que a luz destaca em cada tomada.
- **Ligar a luz dinâmica em toda cena nova** (`projeto/luzmapa.js` + `projeto/luz.js`; guia em `projeto/README.md`, "Luz dinâmica"):
  `const LM = luzMapa(C, { i0, j0, i1, j1, ambiente })` e, a cada quadro, `LM.update(f)`. Cenário, objetos e personagem leem a **mesma** luz.
  Câmera livre com sol (exterior): `luzDoDia`, `sombras` e `umaLuz` (`projeto/cenarios.js`, R2 e R3).
  Interior de dia sem fonte acesa: `luzSandbox(C.G, { ceu })` (`projeto/animacoes.js`: sol da janela + sombra real do personagem e dos objetos no piso).
- **Todo objeto que emite luz no jogo entra aceso, com a luz dele**: `const L = luz('fogueira' | 'fogo' | 'lareira' | id do item)` e `L.set(f, x, z, k, ang)` na posição do objeto (itens com luz: `projeto/assets/luzes.js`; cor, raio e cone são os do jogo). Lanterna na mão aponta para onde o personagem olha (`ang` = `ry` dele).
- **Luz na mão sai do objeto** (Bruno, 18/12): lanterna ou lampião na mão iluminam a partir do próprio objeto, à frente do corpo; nunca colados no tronco (estoura a roupa e apaga o resto).
- **Escolher o horário que dá contraste ao tema.** Se o cenário do nicho tem fonte de luz (fogueira, forja, vela, lampião), preferir `noite` ou `solBaixo`: a fonte vira o foco. `solAlto` só quando o tema pede dia (horta, pesca, estrada) e, aí, com sombra dura e um só sentido de sol.
- **Assunto na luz, resto um degrau abaixo.** O objeto ou a estação de que a fala trata fica dentro do clarão da fonte dominante; o personagem fica perto dela; o fundo fica mais escuro. Se o assunto está longe da fonte, mover o assunto, o personagem ou acender a fonte que o jogo teria ali (vela na bancada, lampião no chão): nunca "luz solta no ar".
- **Ambiente fixo, fontes vivas.** O horário não muda no meio do vídeo (sem ciclo, sem transição); só muda se o roteiro pedir (R3: sol, cor, sombra e lampião juntos) e, depois, fica fixo. Fonte pode acender, apagar ou tremular **com causa visível** (o personagem acende, o fogo pega): `k` de 0 a 1 em alguns quadros, nunca em 1.
- **Sem luz inventada.** Nada de luz extra só no personagem ou só num objeto; objeto sem brilho próprio (só o que emite luz no jogo brilha). Sombra pintada no PNG que vira mancha dura é adaptada ou removida.
- **Sem filtro de cor global nos vídeos de dicas.** Contraste e cor vêm do ambiente e das fontes. Vídeo 3D/cinema pode usar look (`CLAUDE.md` 17), sempre por cima de uma cena já iluminada pelas fontes.
- **Câmera atrás não encara o sol baixo** (Bruno, 18/12). Com a câmera atrás do personagem, ele não anda em direção ao sol baixo (contraluz deixa o corpo escuro e o fundo mais claro que ele). Caminho para o lado do sol: a câmera vai de lado ou 3/4, com o sol de lado.

**Conferir** (quadro do meio de cada take, no navegador)
- Olho semicerrado: a área mais clara do quadro é o assunto? A fonte acesa aparece ou é óbvia (janela, fogo)?
- Personagem legível: nem escuro demais nem estourado. Parede e chão nunca viram branco puro.
- `node pipeline/inspect.mjs NN`: 0 avisos de `LUZ CHAPADA`, `LUZ ESCURA/CLARA DEMAIS`, `LUZ ESTOURADA`, `PERSONAGEM ESCURO DEMAIS`.

**Reprova**
- Cena nova sem `luzMapa`, `luzSandbox` nem `luzDoDia` + `umaLuz`.
- Objeto que emite luz no jogo (fogueira, vela, lampião, lanterna, lareira, fogão aceso) em cena **apagado sem motivo no roteiro**.
- Assunto do take mais escuro que o fundo, ou quadro inteiro na mesma claridade.
- Personagem andando contra o sol baixo com a câmera atrás dele.

## 2. Objetos — apoiados, fixos e do catálogo
**Fazer**
- **Altura medida, nunca no olho.** A base da malha (o `min.y` da caixa do objeto, `new THREE.Box3().setFromObject(obj)`) fica na altura da superfície onde ele está: piso do ladrilho ou **topo medido** do móvel (a caixa do móvel 3D ou a altura do tampo no sprite). Posicionar pela base, não pelo centro da malha. Objeto deitado: girar até a maior face ficar para baixo, e medir de novo.
- **Dentro da superfície.** A pegada do objeto cabe no tampo/assento/prateleira; nada com metade para fora nem atravessando a parede ou outro objeto. Pilha: cada peça apoiada na de baixo.
- **Sobre móvel 3D, dentro do tampo medido** (Bruno, 18/12): a posição sai da caixa do modelo 3D (`Box3` do móvel), nunca do ladrilho onde ele está; o móvel do jogo costuma ser menor que o ladrilho e o objeto posto pelo ladrilho fica no ar.
- **Móvel de sprite com objeto em cima declara o topo** (Bruno, 18/12): quando o mapa apoia objetos num móvel que é desenho (sem malha 3D), o móvel leva a altura do tampo em `userData.h`, para a sonda medir o objeto contra ele.
- **Item em móvel de sprite vai na frente do desenho** (Bruno, 18/12): o que fica dentro ou em cima de um móvel que é desenho (cocho, fogão, composteira) é empurrado na direção da câmera (`naFrente`), senão some atrás dele.
- **Livros na prateleira em pé, lombada para a câmera** (Bruno, 18/12), em fila dentro do tampo medido da estante; nunca deitados uns sobre os outros nem de costas.
- **Tamanho real.** Maior lado em metros reais (o catálogo monta malha de item em 1,94×; ver `AB_TAM` em `projeto/animacoes.js`). Objetos lado a lado na mesma escala.
- **Objeto é fixo.** Não pisca, não some, não aparece e não troca de lugar durante o take. O que muda de estado entra pelo corte entre takes ou já está no cenário quando o personagem chega.
- **O que some pela fala some num corte com motivo** (Bruno, 18/12): isca comida, item gasto ou levado sai entre tomadas ou num corte de tempo (hora que passa), nunca encolhendo ou esmaecendo na tela.
- **3D antes de ícone.** O cenário prioriza o elemento 3D do catálogo (`CLAUDE.md` 14 e 16). Ícone é para modal ou para objeto pequeno demais para ser percebido. Objeto que tem 3D nunca é trocado por ícone.
- **Ordem de desenho: cenário → ícone/objeto → personagem.** Nada de ícone ou objeto na frente do corpo.
- **Item de mão** (ferramenta, livro, mochila etc.) é a malha **de mão** do jogo (R5) presa ao osso da mão ou das costas, nunca solta, parada ou fora do corpo.
- **Item que sai da mão é pousado à vista** (Bruno, 18/12): ao trocar de ação, o item (vara, ferramenta, livro) vai para um lugar visível (chão, píer, bancada) com a ação de pousar; nunca some da mão.
- **Objeto pequeno que é o assunto** ganha a seta (`setaObjeto()` em `animacoes.js`) e fica na luz (seção 1).
- **Close de objeto no chão: câmera mira baixo** (Bruno, 18/12): o alvo da câmera fica na altura do chão (y ≈ 0, `sy` ≈ 0,42), para o objeto cair no meio da tela e não na faixa das modais.
- **Bicho pequeno fora das faixas da interface** (Bruno, 18/12): rato, pássaro, peixe ou inseto que a fala cita fica na tela fora da faixa das modais (y 1285–1545) e das áreas dos botões dos apps (`11-…` seção 4.3); conferir a posição na tela, não só no mundo.
- **Porteira ou porta no caminho entra aberta** (Bruno, 18/12): se o personagem ou o animal passa por ela, o take já começa com o desenho de aberta do jogo (a variante aberta do mesmo sprite/malha). Nunca some, nunca é escondida, nunca atravessada fechada.

**Conferir**
- Para **cada objeto novo ou movido**: um quadro fechado, de lado, na altura da superfície. Tem de aparecer a linha de contato, sem fresta e sem a base sumindo no chão ou no móvel.
- Conta rápida no console: `min.y` do objeto − altura da superfície, entre −0,01 e +0,01 m.
- `node pipeline/inspect.mjs NN`: 0 avisos de `OBJETO AFUNDANDO` e `OBJETO FLUTUANDO` (mede toda malha de item do jogo parada no cenário contra o piso e o topo do móvel embaixo dela; lista em `inspecao/objetos.json`). Objeto pendurado ou no ar de propósito: `obj.userData.semApoio = true`. Não mede sprite nem móvel: esses continuam na conferência de lado.

**Reprova**
- Qualquer objeto com parte dentro do chão ou do móvel, ou com fresta visível embaixo.
- Objeto que pisca, some ou muda de lugar dentro do take.
- Objeto que encolhe até sumir na tela.
- Objeto sobre móvel 3D posto pela posição do ladrilho (fora do tampo medido).
- Porteira ou porta que some ou é atravessada fechada para o personagem passar.

## 3. Personagem — ação com sentido lógico
O personagem **faz o que a fala diz, com o que o cenário tem**. A busca pela ação é obrigatória; usar a ação **não** é: ela só entra quando tem sentido lógico com a fala e o cenário.

**Fazer — escolha da ação (por tomada, na decupagem)**
1. **Procurar** no catálogo as ações e os clipes ligados ao cenário e à estação do take: `python ferramentas/catalogo_aviso.py --aprovados acao` e `--aprovados animacao`, e a lista de clipes do jogo em `projeto/pipeline/pz/lista.json`. Perguntas de busca: o que o jogador faz nesta estação? O que ele faz com o item citado? Como o corpo reage ao estado citado (frio, cansaço, dor, fome)?
2. **Decidir**, nesta ordem:
   - **Ação do tema:** existe clipe que é a ação da fala (martelar, costurar, mexer a panela, ler, ordenhar) → usa, com o item do jogo na mão e alvo visível (o objeto que ele mexe está em cena).
   - **Ação de contexto:** não existe a ação exata, mas existe uma que qualquer jogador faria ali e que não contradiz a fala (pegar o item da bancada, guardar, examinar o item na mão, andar até a estação seguinte) → usa.
   - **Sem ação:** nada do catálogo faz sentido → fica **parado, junto do assunto, olhando para ele**, e a decupagem registra `sem ação: <motivo>`. A cena é carregada pela luz, pelo objeto e pela modal.
3. **Nunca:** gesto genérico só para preencher (olhar em volta, virar e voltar, acenar sem falar com o público, alongar), ação que a explicação desmente (fazer o que a fala diz que já está pronto) ou emote que lê outra coisa.

**Reações que falam com o público** (Bruno, 16/12, EP51: "ficou muito bom"): quando o roteiro ou a cena fizer sentido, o personagem reage de frente para a câmera com o emote do jogo que diz o mesmo que a fala. Parado = de frente (`ry` = π/4).
| a fala | clipe |
|---|---|
| concorda, confirma, solução | `s_emoteyes` |
| nega, erro, "não faça" | `s_emoteno`, `s_emotethumbsdown` |
| "não sei", dúvida, "tanto faz" | `s_emoteshrug`, `s_emoteundecided` |
| aprovação, dica boa | `s_thumbsup` |
| comemoração, número bom | `s_emoteclap` |
| alerta, "calma" | `s_emotestop` |
| dor, ferida, alívio de sufoco | `s_painarm`, `s_emotepainleftarm`, `s_emotewipeleftarm`, `s_emotewipebrow` |
| chamada final, despedida | `s_emotewavehi` |

O gesto entra na palavra (`E.PAL`), com mistura para o parado na entrada e na saída (exemplo: `atua()` em `projeto/ep51.js`); clipes com `PZ.addClips`. Sem sentido na fala, fica parado.

**Fazer — como a ação é executada**
- **Variar entre os takes.** A mesma ação repetida no vídeo inteiro é erro: cada bloco do roteiro (base, exemplo, regra prática) busca a sua. Parado em dois takes seguidos pede uma segunda busca.
- **O emote tem que dizer o que a fala diz.** Conferir como ele lê no vídeo: alongamento cansado lê como sono/bocejo, não como desconforto. Incômodo com a roupa = gesto de ajeitar/puxar a roupa do jogo + respiração pesada.
- **Reage à fala.** Gesto curto no número ou na conclusão, olhar para o item citado, virar para a ameaça antes de agir e voltar depois, ofegante quando a fala é sobre cansaço.
- **Junto da estação** que está sendo explicada: distância de quem a usa de verdade (ao alcance da mão), sem atravessar móvel.
- **Pegar ou guardar em recipiente, de perfil** (Bruno, 18/12): cesto, caixa, balde, armário ou bolsa ficam de lado para a câmera, com a mão e a boca do recipiente no quadro.
- **Ação que é o assunto: de perfil ou 3/4, nunca de costas** (Bruno, 18/12): quando a tomada mostra a ação (cavar, martelar, abrir, pegar, montar), o personagem fica de lado ou 3/4 para a câmera, com a mão e o alvo no quadro. De costas só em deslocamento.
- **Personagem e alvo em colunas diferentes da tela** (Bruno, 18/12): na câmera do alto, o personagem fica ao lado do alvo na tela (esquerda/direita), nunca na mesma coluna à frente dele, para não tapar o assunto.
- **Câmera fechada não foge das modais pondo a cabeça no título** (Bruno, 18/12): com a câmera fechada no personagem em pé, não empurrar a câmera por causa das modais se isso leva a cabeça para trás do título; reenquadrar (câmera mais aberta ou mais alta).
- **"Olhar" não gira o corpo.** Girar o corpo com passinhos para simular olhar parece bug. Os clipes de olhar do jogo (Bob_LookLeft/Right) abaixam o corpo e leem como sentar: não usar em pé. Sem olhar só de cabeça, fica parado.
- **Sem agachar no ar.** Clipe que agacha só entra com apoio real embaixo (objeto no chão, cadeira). Mexer em algo sobre mesa ou bancada é em pé. O nome do clipe não diz se ele agacha: conferir a pose nos quadros.
- **Andar sem deslizar.** Trajeto percorrido = quadros de caminhada × velocidade do clipe; nada de andar no lugar nem deslizar parado.
- **Bicho de fundo parado ou comendo** (Bruno, 18/12): animal que não é o assunto fica parado (idle) ou com o clipe de comer/pastar do jogo; anda só com destino (trajeto real, sem deslizar). Nunca andando em círculo ou no lugar.
- **Bicho de fundo do mapa dentro do quadro** (Bruno, 18/12): animal do mapa que cai na borda da tela ou embaixo dos botões dos apps vai, só naquela tomada, para dentro do quadro (no mesmo cercado ou área); o mapa travado não muda.

**Conferir**
- Assistir o take **sem som**: dá para dizer o que ele está fazendo e por quê? Se não, a ação é enfeite: troca ou tira.
- Decupagem: toda tomada tem ação do catálogo pelo ID **ou** `sem ação: <motivo>`.

**Reprova**
- Tomada sem ação e sem motivo (a busca não foi feita).
- Gesto sem motivo na fala, emote que lê outra coisa, mesma ação em todos os takes.
- Ação que é o assunto da tomada mostrada com o personagem de costas.
- Item que some da mão na troca de ação.
- Bicho de fundo andando em círculo ou no lugar.

## 3a. Transição entre ações — regra geral (2D, 3D, dicas, curta)
Toda ação nova declara **como o corpo chega nela** vindo da anterior. A pose e a posição no último quadro de uma ação são as do primeiro quadro da seguinte, ou há uma ponte lógica entre elas.

**Fazer** — uma destas pontes, escrita no campo **transição** da decupagem:
| ponte | quando | como |
|---|---|---|
| **mistura** | mesma posição, pose diferente | 6 a 10 quadros na saída e na entrada, raiz parada e alinhada à do clipe que sai; nunca cortar a mistura no meio |
| **passagem** | pose muito diferente (em pé ↔ sentado, agachado, deitado, guarda) | o clipe de passagem do jogo (sentar, levantar, agachar), não uma mistura direta |
| **deslocamento** | ação em outro lugar | ele **anda** até lá (`rota()`), contornando móveis, passo medido pela distância |
| **giro** | muda de frente | pelo lado mais curto (nunca > 180°), ~7 quadros a cada 45°, com passos ou clipes de giro do jogo (`s_turn45/90/180`); nunca em 1 quadro nem parado no eixo |
| **corte** | muda o lugar ou o tempo | corte de câmera **com motivo** (muda o assunto ou o enquadramento) e a pose nova já estabelecida no primeiro quadro; corte só depois de a ação terminar ou no meio do movimento |

- **Corte não esconde salto.** Mesmo enquadramento + pose ou posição diferente de um quadro para o outro = teleporte, ainda que seja "outra cena" no código. Entre takes no mesmo lugar e na mesma câmera, vale mistura, passagem ou deslocamento.
- **Item acompanha.** O que está na mão sai da mão com gesto (guardar, pousar na superfície) e o que entra é pegado de um lugar visível; item nunca aparece nem some na mão.
- **Fim de ação é pose de descanso coerente**, não o quadro em que o clipe acabou: a ação termina, mistura para o parado do contexto (em pé, sentado, em guarda) e só então começa a próxima.
- **Zumbi, animal e objeto animado** seguem a mesma regra.

**Conferir**
- Para cada troca de ação: os 2 quadros de cada lado da troca, lado a lado. Posição da raiz e pose têm de ser contínuas.
- Voz real muda os tempos: conferir de novo as trocas depois de aplicar `T`/`END` (seção 7).

**Reprova**
- Pose ou posição que muda de um quadro para o outro sem ponte (teleporte, pisca, tranco).
- Giro pelo lado longo ou em poucos quadros; andar no lugar; item que surge na mão.

## 3b. Zumbi e combate
- **Parado = clipe parado.** Zumbi que não se desloca usa o clipe de pé parado; andar ou correr no mesmo lugar é proibido.
- **Sem bote colado.** O clipe de bote leva o corpo para a frente: usado antes do golpe, os braços encostam no personagem e o zumbi volta num salto ao ser atingido. O zumbi chega **andando** até o alcance da arma e o golpe pega no passo.
- **Golpe sem morte:** recua, espera longe (parado) e volta andando a tempo do golpe seguinte. Nunca fica encostado no personagem sem atacar.
- **Chega pelo lado da tela**, não na direção da câmera; a câmera da luta fica centrada entre os dois.
- **Golpes do mesmo clipe espaçados** pelo menos a duração do clipe; com menos, a pose pula de um golpe para o outro.

## 4. Modais — mostram o que a fala diz, com o peso certo
A modal existe para quem assiste **entender mais rápido** e **sentir o que é importante**. Ícone do jogo, nome do jogo, quantidade e número aparecem na tela no instante em que são falados.

**Fazer — quando tem modal**
- **Toda fala que cita item, número, quantidade, estado/moodle, comparação ou tempo tem modal.** Fala sem nada disso pode ficar sem, com `sem modal: <motivo>` na decupagem.
- **Peso em 3 níveis** (campo **modal** da decupagem: tipo + nível):
  | nível | para | como |
  |---|---|---|
  | **A — a virada** | o número ou fato que a pessoa repete para o amigo; 1 ou 2 por vídeo | a maior modal do vídeo, cor forte (vermelho = perde, verde = ganha), número contando, selo ou linha de conclusão |
  | **B — explicação** | como o sistema funciona, comparação, lista | fileira de cartões, barra, sinal entre os termos |
  | **C — identificação** | só dizer o que é o item citado | um cartão: ícone + nome do jogo (+ quantidade) |
- **Tipo pelo conteúdo da fala** (kit `H.modal`, `projeto/ep-core.js`; único jeito de montar modal desde 14/12):
  | a fala traz | componente | conteúdo mínimo |
  |---|---|---|
  | item citado | `card` | ícone do jogo (`n: 'Base.X'`), nome PT-BR em `lab`, quantidade em `val` se a fala disser ("×3", "2 UNIDADES") |
  | vários itens / receita / requisitos | `fila` de cartões | um cartão por nome, **entrando no instante da palavra** (`at: Q.fr(frase, fração)`), sinal `+` ou `→` no vão |
  | antes × depois, certo × errado | `fila` com sinal `→` ou `✕` | mesma escala, mesma ordem, cor verde/vermelha; `Q.SIM` / `Q.NAO` |
  | tempo, validade, duração | `dias` | segmentos proporcionais; comparação = mesmo total |
  | número que é o ponto | `card` com contador (`de`/`ate`) ou `num` + `conta` | o número conta até o valor na sílaba em que é dito |
  | conclusão, regra prática | `linha` ou `selo` | 1 frase curta, no imperativo |
  | estado, moodle, aviso do jogo | cartão com o ícone do moodle e o **texto do jogo** | nome ou frase de `info-validada/nomes-ptbr.md` |
  | tela ou menu do jogo | réplica de print real (`11-…` seção 4.1) | sem print, cartão |
- **Dinâmica, não estática.** A modal acompanha a fala: os elementos entram **um a um, na palavra**; o que a fala compara aparece lado a lado; o que muda, muda na tela (contador, barra que cresce, cor que troca, `✕` no que se perde). Modal que aparece inteira e fica parada o take todo só serve no nível C.
- **Cabeçalho junto do conteúdo** (Bruno, 18/12): o título/cabeçalho do bloco entra junto do primeiro elemento (no máximo 6 quadros antes), nunca sozinho e vazio esperando a palavra.
- **Ligada à cena.** Quando o item da modal está no cenário em 3D, a modal entra junto com a ação ou a seta nele (`setaObjeto()`), e a luz está nele (seção 1): tela, objeto e fala dizem a mesma coisa ao mesmo tempo.
- **Completa quando a explicação termina:** nada que a fala precise entra depois do take acabar.
- **Tempo de ler** (Bruno, 17/12): a última informação da modal fica ~2 s na tela antes do corte (2,5 s com 3 itens ou mais). Falta tempo: aumentar a `pausas` da fala; o vídeo não corre, e também não fica parado.
- **Saída da modal** (Bruno, 15/12): a modal fica enquanto a fala a explica e **sai antes da próxima ideia entrar**, nunca junto e nunca por cima dela. Sai na troca de frase (ou de take), em 6 quadros (opacidade 1→0, sem escala nem salto), pelo `Q.esconde(ids, at)` com `at` = início da frase seguinte (o fade acontece nos 6 quadros antes). Exceções: (1) a modal que a frase seguinte **completa** (mesma conta, mesma fila) fica e só ganha o item novo; (2) a conclusão da virada (`Q.linha`/`Q.selo`) pode ficar até o corte do take. No máximo 2 modais na tela ao mesmo tempo; nada some no meio da palavra que o explica. Nunca corte seco (`M.hide` sozinho) no meio do take.
- **Placa no mundo × modal:** a coisa existe no cenário (objeto, animal, estação) → seta, placa ou número **no mundo**, preso ao objeto; conta, comparação, regra ou tempo → modal. Nunca as duas para a mesma informação.

**Fazer — forma**
- **Padrão único** de tamanho e hierarquia em todas as modais do vídeo: faixa de baixo y 1285–1545, centrada em x 140–940, pés do personagem acima (`pesAcimaModais()`). Sem helper de modal próprio no cfg do episódio. Áreas dos apps: `11-…` seção 4.3.
- **Bloco padrão e ritmo:** regras na subseção **Modal (padrão Q.bloco)** no fim desta seção.
- **Ícone certo**, do item ou estação que o texto nomeia (o ingrediente que vem dentro de um recipiente mostra o recipiente); recortado pela área visível do sprite.
- **Texto do jogo, não rótulo genérico.** Nome de item, moodle e estado como o jogo mostra; nunca "moodle do jogo" ou descrição inventada. Número só de `info-validada/`.
- **O que é a mensagem tem que aparecer.** Valor que é o ponto do take não some no fundo: destacar (vermelho para o que falta).
- **Não cobre** o personagem nem o que está sendo mostrado no cenário.
- **Legível no celular:** nenhum texto abaixo de 28 px no quadro 1080. Título do take cabe na largura com folga; se não couber, sinônimo mais curto.
- **No máximo 1 número novo por frase** e 1 modal de nível A ou B por fala.

**Conferir**
- Decupagem: para cada fala, sublinhar item, número, quantidade e estado. Cada sublinhado está na tela?
- Assistir **sem som**: dá para entender a dica só pelas modais e pela cena?
- Vídeo tem a modal de nível A? Ela é visivelmente a mais forte?
- `inspect.mjs`: 0 avisos de `MODAL COBRINDO O PERSONAGEM`, `TEXTO VAZANDO DA CAIXA`, `QUEBRA DE LINHA NO RÓTULO`.

**Reprova**
- Fala com item, número, quantidade ou estado e sem modal.
- Vídeo só com modais de nível C, ou todas do mesmo tipo.
- Item citado sem ícone do jogo ou sem o nome do jogo.
- Modal com o cabeçalho na tela e o corpo vazio.

### Modal (padrão Q.bloco, desde o EP49 — Bruno 15/12)
Toda modal sai do kit `H.modal` / `Q.bloco` (`projeto/ep-core.js`). Nada de modal própria no cfg nem copiada de episódio antigo.

1. **Estrutura única:** `Q.bloco(frase, { n, titulo, tag, cor, at }, linhas)`.
2. **Cabeçalho:** ícone do jogo 40 px + TÍTULO em mono 28 px (osso); selo opcional (`tag`) em pílula na cor do bloco; filete de 3 px na cor do bloco embaixo.
3. **Ícone sempre:** item `Item_*` → moodle `Status_*`/`Mood_*` → habilidade `trait_*` → textura do jogo (ex.: `weather/fog_0`, em círculo). Nunca desenho próprio (só sinais neutros ✕ ✓ →).
4. **Corpo em 3 formatos:**
   - `cel` (ícone · rótulo · valor) para números e multiplicadores; sinais `+ = → ×` entre células; ícone 56, rótulo mono 28, valor Inter 40 (número) ou 30 (texto); borda 2 px, destaque por `borda`.
   - `barra` para tempos e esperas, sempre na mesma escala (rótulo + barra de 500 px).
   - `frase` para conclusão ou regra prática (Inter 34).
5. **Medidas fixas:** 800 px de largura (x 140–940), topo y 1285, faixa 1285–1545; padding 12/22/14, raio 12; nenhum texto abaixo de 28 px; pés do personagem acima das modais (`pesAcimaModais()`).
6. **Nomes e valores:** só de `info-validada/` e `nomes-ptbr.md`; número só se estiver na tabela.
7. **Tempo:** cada elemento entra na palavra da fala (`at` = `na(i, 'palavra')`, só a parte falada, sem a pausa); um bloco por vez; sai com fade quando a fala seguinte começa (`Q.esconde`); contadores correm junto com a fala.
8. **Quantidade:** toda fala com item, número, quantidade ou estado tem modal; 1 ou 2 de nível A por vídeo (a conta principal: cartões + resultado).
9. **Receita lateral** (EP52, ok do Bruno 16/12): craft citado vai em `Q.receita`, coluna da esquerda: ingredientes com quantidade somados (`+`), seta, o item feito embaixo e os **requisitos** (ferramenta e nível, só os de `info-validada/`). Vale junto com o bloco de baixo.
10. **Ficha lateral:** dado curto de apoio em `Q.ficha`; no máximo **1 ficha + 1 bloco** na tela (a ficha nova tira a anterior). Ícone é o do próprio item citado; sem o ícone certo, não vai ficha.
11. **Ritmo:** roteiro em blocos com `pausas` no `epNN.ep.json` (~1,1 s entre blocos, ~0,75 s dentro); voz real com um parágrafo por bloco; se a voz sair com pausa curta, inserir silêncio até as `pausas` **só entre falas**, nos cortes do `voz_pausas.py` (R33), nunca dentro da fala.

## 5. Identidade e variação — cada vídeo é único dentro do padrão
**Fixo em todo vídeo de dicas (o padrão):** abertura "Noite na mata", personagem (`PZ.SOBREVIVENTE`), estrutura do roteiro (`17-…` seção 2), kit de modais e faixa de tela, áudio (`canal/padrao-audio.md`), capa v5, fidelidade ao jogo.

**Próprio de cada vídeo (a identidade)** — declarado no cabeçalho do roteiro, sem repetir a combinação do vídeo anterior:
| campo | o que define |
|---|---|
| `nicho:` | o cenário (`cenario_para.py`) |
| `luz:` | horário + fonte dominante (seção 1) |
| `acao:` | a **ação-assinatura**: a ação do tema que só este vídeo tem (seção 3) |
| `destaque:` | a modal de nível A e a cor dela (seção 4) |
| `variacoes:` | os elementos do catálogo, do mesmo nicho, que o vídeo mostra (abaixo) |

**Variações do catálogo (mesmo nicho)**
- O roteiro **mostra a família, não um exemplar**: quando a fala trata de um tipo de coisa (pote, faca, semente, armadilha, tecido), o vídeo mostra **2 a 4 variações aprovadas do catálogo** desse tipo, em 3D no cenário (apoiadas, seção 2) e/ou em fileira de cartões com o nome de cada uma.
- Buscar antes do rascunho: `python ferramentas/catalogo_aviso.py --aprovados <categoria>`; só entra o que está aprovado e é do nicho. Fato sobre cada variação só de `info-validada/`: sem fato, a variação aparece (nome e ícone), mas a fala não afirma nada sobre ela.
- A variação tem função na explicação (comparar, escolher, mostrar que a regra vale para todas); variação que é só enfeite fica como objeto de cenário, fora do caminho da ação.
- O cenário do nicho é o mesmo lugar travado (`canal/lugares-de-gravacao.md`); o que muda de vídeo para vídeo é **o canto usado, a luz, os objetos em destaque e a ação**.

**Reprova**
- Cabeçalho do roteiro sem `luz:`, `acao:`, `destaque:` ou `variacoes:` (ou `variacoes: nenhuma: <motivo>`).
- Mesmo horário + mesma fonte + mesmo canto do vídeo anterior do mesmo nicho.

## 6. Portões
**Portão 0 — tabela de tomadas, antes de montar qualquer cena** (Bruno, 17/12): a decupagem inteira é entregue e o Bruno aprova. Só então se escreve cfg ou js. Cabeçalho: `tomadas: aprovadas DD/MM (quem)`. Tomada mudada depois volta a pedir ok.

**Antes da prévia**, na ordem; reprovou em um, corrige antes de seguir. Só quadros-chave no navegador (`__seek`), sem render.
1. **Luz:** uma luz só (R2); fontes do cenário acesas; em cada take o assunto é o ponto mais claro.
2. **Objetos:** cada objeto novo ou movido conferido de lado; nenhum afunda, flutua ou pisca.
3. **Ação:** cada take tem ação do catálogo com sentido, ou `sem ação: <motivo>`; nenhum enfeite.
4. **Transição:** cada troca de ação conferida nos 2 quadros de cada lado; nenhum salto.
5. **Modais:** toda fala com item/número/estado tem modal; existe a de nível A; ícone e nome do jogo.
6. **Identidade:** cabeçalho completo; variações do catálogo em cena.
7. `python ../ferramentas/revisar.py NN` **APROVADA** (voz, quadro, saltos, roteiro; 20/12). O build roda sozinho antes da prévia e do final e para com ERRO. Exceção só com `aceitos` no `epNN.ep.json`, com motivo. Depois, os 3 revisores (`canal/portoes.md` seção 1).
   A abertura fixa ("Noite na mata", aprovada em 14/12) fica fora da inspeção de cada episódio: a medição começa depois de `EP.OFF`, e os avisos dela não contam para o episódio (Bruno, 18/12).
   Aviso que vem da própria abertura se corrige uma vez só, no código dela (`projeto/animacoes.js`), nunca no episódio. A folha de quadros da inspeção usa o `OFF` do episódio, não um tempo fixo.
8. **Quadros contra a tabela:** um quadro por tomada e o do meio de cada ação (o começo e o fim quando a câmera ou a luz andam), conferidos campo a campo com a decupagem (R1 a R12). Junto da prévia vai a lista **"o que ficou fraco"**, por ID de tomada; se não houver, escrever "nada fraco".

## 7. Como aplicar um ajuste
- **Ajuste altera só a tomada citada** (pelo ID `T<n>` ou pelo tempo). As outras ficam como estão: o que foi visto e aceito não muda por conta própria.
- **Provado pela regressão** (Bruno, 20/12: "toda vez que ajusta algo, estraga algo junto"): `regressao.py NN antes` antes de mexer, `regressao.py NN depois T<n>...` depois, que reprova se outra tomada mudou; e `revisar.py NN` de novo. Vale também para mudança no código comum (`ep-core`, `cenarios`, luz): rodar nos episódios abertos.
- Atualizar a ficha da tomada na decupagem junto com o código.
- **Todo lote de ajustes entra no registro** (Bruno, 19/12): pedido ou achado por conta própria, cada ajuste vai para `canal/revisoes-registro.md` com a decisão **vira regra (Rn)** ou **pontual** e o motivo. No começo de cada episódio, ler o registro e conferir as regras novas antes da decupagem.
- **Erro que pode se repetir vira regra:** acrescentar **no bloco certo**, no formato Fazer / Conferir / Reprova, sem citar elemento ou episódio específico. Se o mesmo erro aparece em outras tomadas, listar os IDs e perguntar antes de mexer nelas.
- Erro que voltou em 2 vídeos vira linha de **Reprova** e, se der para medir, aviso do `inspect.mjs`.
- **Voz real muda o ritmo.** A voz do ElevenLabs muda a duração das cenas: depois de aplicar os tempos da voz real, conferir de novo o ritmo de cada cena, as trocas de ação (3a) e o instante de cada modal (4) antes do final.
- **Tempos novos, inspeção nova** (Bruno, 18/12): depois de realinhar a voz (provisória ou real), rodar de novo `python ../ferramentas/revisar.py NN` (inclui a conferência da voz por transcrição e a inspeção) e os 3 revisores: o ritmo e os instantes das modais mudam com os tempos.
- **Erro que voltou vira portão** (Bruno, 20/12): se dá para medir, entra no `inspect.mjs`/`conferir_voz.py` como ERRO no mesmo dia; se não dá, vira item do checklist do revisor da área. Linha nova no mapa de `canal/portoes.md`.
