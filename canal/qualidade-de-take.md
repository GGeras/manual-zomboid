# Qualidade de take — padrão de todo vídeo (Jose, 09–10/12; Bruno 14/12; revisão estruturada do Bruno, 15/12)

Vale para **todo** vídeo novo: 2D ou 3D, dicas ou curta/história. Em luz, objetos, personagem, transição e modais, **este doc manda**; os outros apontam para cá.
Complementa `canal/processo/11-regras-roteiro-e-pipeline.md`, `canal/processo/17-roteiro-profissional.md` (folha de takes) e, no vídeo 3D, `canal/processo/16-video-3d-qualidade-e-custo.md`.

**Como ler:** cada bloco tem **Fazer** (o que montar), **Conferir** (como medir antes da prévia) e **Reprova** (o take volta, sem ir para a prévia).
**Quando usar:** (a) ao preencher a folha de takes; (b) antes da prévia, passando pelos portões da seção 6; (c) a cada lote de ajustes (seção 7).

Os 5 erros que mais voltam nas revisões e que este doc existe para barrar: **luz chapada**, **objeto afundado ou flutuando**, **personagem parado ou com gesto sem sentido**, **troca de ação com salto** e **modal simples ou ausente**.

## Decupagem pelo catálogo, ANTES de escrever a cena (Bruno, 16/12, EP55)
A cena parte do que existe, não do texto. Cada tomada é um **lugar montado com uma ação do jogo**, nunca um canto liso com o personagem parado.
Antes do primeiro código, escrever no roteiro uma linha por tomada com as 5 colunas (buscar no `catalogo.json` por categoria; reprovar a tomada com coluna vazia):

| coluna | de onde | exemplo (EP55) |
|---|---|---|
| lugar | construtor pronto do nicho (`cenarios.js`: `floresta`, `estrada`, `fazenda`+`patioAbate`...) ou mapa do Sandbox; nunca um retângulo de chão | caça: `floresta({densa:true})` + árvores |
| roupa e item na mão | trajes do jogo (`extra/zumbis.js` `vestidoCom`), malha na mão (`FX.armaNaMao`, `w_*`) | traje de caçador + rifle |
| ação | clipes `animacao.*` (mira, tiro, esquartejar, martelar em bancada) com a distância real da ação | `s_idleaimrifle` → `s_attackrifle`, alvo a 6 ladrilhos |
| detalhes que contam a história | veículos destruídos, peças soltas, sprites de chão, marcas, ferramentas e móveis na bancada | picape batida, pneu, porta, frenagem, sangue no chão |
| luz e efeito | hora, clarão, fumaça, neblina, lampião | tarde → noite dentro da tomada |

Sem nenhum canto repetido por mais de 2 tomadas seguidas sem mudança visível (hora, enquadramento, objetos).

## Regras de cena (Bruno, 16/12, EP55)
- **Tempo passando = luz do cenário + posição do sol juntas** (sempre): cor do chão, céu, sol, altura e sombra mudam com a hora do jogo; fonte de luz (lampião) acende quando escurece. Nunca só trocar o filtro.
- **Construção não é item:** gancho e afins aparecem como obra no lugar (fantasma verde, personagem martelando colado na peça com a animação "Build" do jogo, peça se firmando), não montados em bancada.
- **Chão ao ar livre:** terra, capim e folhas; sem piso de madeira encostado na terra.
- **Arma na mão:** usar a malha de mão do jogo (`media/models_X/weapons`), nunca o modelo do item caído.
- **Boné/chapéu:** usar o cabelo "de chapéu" do jogo (`hairStyles.xml`).

### Luz única, cerca e móvel (Bruno, 17/12)
- **A mesma luz em tudo:** chão, cerca, planta, móvel, item, bicho e personagem reagem ao mesmo sol, céu e lampião. Nunca iluminar um elemento 3D e deixar outro sem. Sprite com material sem luz (`tileLuz`) junto de modelo com luz reprova o take (referência: `umaLuz` em `projeto/ep55.js`).
- **Cerca fecha:** mourão em toda quina, ponta e batente; nenhum capim ou arbusto encostado desenhado por cima dos trilhos.
- **Móvel com coisa em cima:** usar o móvel 3D (`m3d: true`); o desenho 2D em pé corta o que está no tampo.

### Câmera: mostrar o lugar (Bruno, 17/12)
- **Cenário montado aparece.** O episódio começa com o lugar visto do alto e desce até o assunto (depois da abertura padrão, segurar o plano aberto pelo menos 1,5 s).
- **Plano aberto sempre que não houver o que ilustrar de perto:** passagem de tempo (sol e sombra no lugar todo), deslocamento ("leva pra casa"), lugar novo (mata, estrada) e o fecho (a câmera sobe).
- **Perto só para a animação ou o exemplo** (esquartejar, carne na bancada, construção, reação).
- **Movimento contínuo** entre aberto e fechado (`voo` em `projeto/ep55.js`), sem salto de zoom; no plano aberto a câmera não é empurrada pelas modais.

## 1. Luz — dirige o olhar e dá contraste
A luz do vídeo é a do jogo: ambiente por horário + fontes reais do cenário. Ela existe para **mostrar onde olhar**. Cena com tudo na mesma claridade é erro, mesmo que esteja "bonita".

**Fazer**
- **Declarar no roteiro** (cabeçalho, `luz:`): horário (`noite` | `solBaixo` | `solAlto`), se é interior ou exterior e a **fonte dominante** (janela, fogueira, vela, lampião, lanterna, lareira, fogão a lenha). Na folha de takes, a coluna **luz** diz o que a luz destaca em cada take.
- **Ligar a luz dinâmica em toda cena nova** (`projeto/luzmapa.js` + `projeto/luz.js`; guia em `projeto/README.md`, "Luz dinâmica"):
  `const LM = luzMapa(C, { i0, j0, i1, j1, ambiente })` e, a cada quadro, `LM.update(f)`. Cenário, objetos e personagem leem a **mesma** luz.
  Interior de dia sem fonte acesa: `luzSandbox(C.G, { ceu })` (`projeto/animacoes.js`: sol da janela + sombra real do personagem e dos objetos no piso).
- **Todo objeto que emite luz no jogo entra aceso, com a luz dele**: `const L = luz('fogueira' | 'fogo' | 'lareira' | id do item)` e `L.set(f, x, z, k, ang)` na posição do objeto (itens com luz: `projeto/assets/luzes.js`; cor, raio e cone são os do jogo). Lanterna na mão aponta para onde o personagem olha (`ang` = `ry` dele).
- **Escolher o horário que dá contraste ao tema.** Se o cenário do nicho tem fonte de luz (fogueira, forja, vela, lampião), preferir `noite` ou `solBaixo`: a fonte vira o foco. `solAlto` só quando o tema pede dia (horta, pesca, estrada) e, aí, com sombra dura e um só sentido de sol.
- **Assunto na luz, resto um degrau abaixo.** O objeto ou a estação de que a fala trata fica dentro do clarão da fonte dominante; o personagem fica perto dela; o fundo fica mais escuro. Se o assunto está longe da fonte, mover o assunto, o personagem ou acender a fonte que o jogo teria ali (vela na bancada, lampião no chão): nunca "luz solta no ar".
- **Ambiente fixo, fontes vivas.** O horário não muda no meio do vídeo (sem ciclo, sem transição); só muda se o roteiro pedir e, depois, fica fixo. Fonte pode acender, apagar ou tremular **com causa visível** (o personagem acende, o fogo pega): `k` de 0 a 1 em alguns quadros, nunca em 1.
- **Sem luz inventada.** Nada de luz extra só no personagem ou só num objeto; objeto sem brilho próprio (só o que emite luz no jogo brilha). Sombra pintada no PNG que vira mancha dura é adaptada ou removida.
- **Sem filtro de cor global nos vídeos de dicas.** Contraste e cor vêm do ambiente e das fontes. Vídeo 3D/cinema pode usar look (`CLAUDE.md` 17), sempre por cima de uma cena já iluminada pelas fontes.

**Conferir** (quadro do meio de cada take, no navegador)
- Olho semicerrado: a área mais clara do quadro é o assunto? A fonte acesa aparece ou é óbvia (janela, fogo)?
- Personagem legível: nem escuro demais nem estourado. Parede e chão nunca viram branco puro.
- `node pipeline/inspect.mjs NN`: 0 avisos de `LUZ CHAPADA`, `LUZ ESCURA/CLARA DEMAIS`, `LUZ ESTOURADA`, `PERSONAGEM ESCURO DEMAIS`.

**Reprova**
- Cena nova sem `luzMapa` nem `luzSandbox`.
- Objeto que emite luz no jogo (fogueira, vela, lampião, lanterna, lareira, fogão aceso) em cena **apagado sem motivo no roteiro**.
- Assunto do take mais escuro que o fundo, ou quadro inteiro na mesma claridade.

## 2. Objetos — apoiados, fixos e do catálogo
**Fazer**
- **Altura medida, nunca no olho.** A base da malha (o `min.y` da caixa do objeto, `new THREE.Box3().setFromObject(obj)`) fica na altura da superfície onde ele está: piso do ladrilho ou **topo medido** do móvel (a caixa do móvel 3D ou a altura do tampo no sprite). Posicionar pela base, não pelo centro da malha. Objeto deitado: girar até a maior face ficar para baixo, e medir de novo.
- **Dentro da superfície.** A pegada do objeto cabe no tampo/assento/prateleira; nada com metade para fora nem atravessando a parede ou outro objeto. Pilha: cada peça apoiada na de baixo.
- **Tamanho real.** Maior lado em metros reais (o catálogo monta malha de item em 1,94×; ver `AB_TAM` em `projeto/animacoes.js`). Objetos lado a lado na mesma escala.
- **Objeto é fixo.** Não pisca, não some, não aparece e não troca de lugar durante o take. O que muda de estado entra pelo corte entre takes ou já está no cenário quando o personagem chega.
- **3D antes de ícone.** O cenário prioriza o elemento 3D do catálogo (`CLAUDE.md` 14 e 16). Ícone é para modal ou para objeto pequeno demais para ser percebido. Objeto que tem 3D nunca é trocado por ícone.
- **Ordem de desenho: cenário → ícone/objeto → personagem.** Nada de ícone ou objeto na frente do corpo.
- **Item de mão** (ferramenta, livro, mochila etc.) é a malha do jogo presa ao osso da mão ou das costas, nunca solta, parada ou fora do corpo.
- **Objeto pequeno que é o assunto** ganha a seta (`setaObjeto()` em `animacoes.js`) e fica na luz (seção 1).

**Conferir**
- Para **cada objeto novo ou movido**: um quadro fechado, de lado, na altura da superfície. Tem de aparecer a linha de contato, sem fresta e sem a base sumindo no chão ou no móvel.
- Conta rápida no console: `min.y` do objeto − altura da superfície, entre −0,01 e +0,01 m.
- `node pipeline/inspect.mjs NN`: 0 avisos de `OBJETO AFUNDANDO` e `OBJETO FLUTUANDO` (mede toda malha de item do jogo parada no cenário contra o piso e o topo do móvel embaixo dela; lista em `inspecao/objetos.json`). Objeto pendurado ou no ar de propósito: `obj.userData.semApoio = true`. Não mede sprite nem móvel: esses continuam na conferência de lado.

**Reprova**
- Qualquer objeto com parte dentro do chão ou do móvel, ou com fresta visível embaixo.
- Objeto que pisca, some ou muda de lugar dentro do take.

## 3. Personagem — ação com sentido lógico
O personagem **faz o que a fala diz, com o que o cenário tem**. A busca pela ação é obrigatória; usar a ação **não** é: ela só entra quando tem sentido lógico com a fala e o cenário.

**Fazer — escolha da ação (por take, na folha de takes)**
1. **Procurar** no catálogo as ações e os clipes ligados ao cenário e à estação do take: `python ferramentas/catalogo_aviso.py --aprovados acao` e `--aprovados animacao`, e a lista de clipes do jogo em `projeto/pipeline/pz/lista.json`. Perguntas de busca: o que o jogador faz nesta estação? O que ele faz com o item citado? Como o corpo reage ao estado citado (frio, cansaço, dor, fome)?
2. **Decidir**, nesta ordem:
   - **Ação do tema:** existe clipe que é a ação da fala (martelar, costurar, mexer a panela, ler, ordenhar) → usa, com o item do jogo na mão e alvo visível (o objeto que ele mexe está em cena).
   - **Ação de contexto:** não existe a ação exata, mas existe uma que qualquer jogador faria ali e que não contradiz a fala (pegar o item da bancada, guardar, examinar o item na mão, andar até a estação seguinte) → usa.
   - **Sem ação:** nada do catálogo faz sentido → fica **parado, junto do assunto, olhando para ele**, e a folha registra `sem ação: <motivo>`. A cena é carregada pela luz, pelo objeto e pela modal.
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
- **"Olhar" não gira o corpo.** Girar o corpo com passinhos para simular olhar parece bug. Os clipes de olhar do jogo (Bob_LookLeft/Right) abaixam o corpo e leem como sentar: não usar em pé. Sem olhar só de cabeça, fica parado.
- **Sem agachar no ar.** Clipe que agacha só entra com apoio real embaixo (objeto no chão, cadeira). Mexer em algo sobre mesa ou bancada é em pé. O nome do clipe não diz se ele agacha: conferir a pose nos quadros.
- **Andar sem deslizar.** Trajeto percorrido = quadros de caminhada × velocidade do clipe; nada de andar no lugar nem deslizar parado.

**Conferir**
- Assistir o take **sem som**: dá para dizer o que ele está fazendo e por quê? Se não, a ação é enfeite: troca ou tira.
- Folha de takes: toda linha tem ação do catálogo pelo nome **ou** `sem ação: <motivo>`.

**Reprova**
- Linha da folha sem ação e sem motivo (a busca não foi feita).
- Gesto sem motivo na fala, emote que lê outra coisa, mesma ação em todos os takes.

## 3a. Transição entre ações — regra geral (2D, 3D, dicas, curta)
Toda ação nova declara **como o corpo chega nela** vindo da anterior. A pose e a posição no último quadro de uma ação são as do primeiro quadro da seguinte, ou há uma ponte lógica entre elas.

**Fazer** — uma destas pontes, escrita na coluna **transição** da folha:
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
- **Toda fala que cita item, número, quantidade, estado/moodle, comparação ou tempo tem modal.** Fala sem nada disso pode ficar sem, com `sem modal: <motivo>` na folha.
- **Peso em 3 níveis** (coluna **modal** da folha: tipo + nível):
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
- **Ligada à cena.** Quando o item da modal está no cenário em 3D, a modal entra junto com a ação ou a seta nele (`setaObjeto()`), e a luz está nele (seção 1): tela, objeto e fala dizem a mesma coisa ao mesmo tempo.
- **Completa quando a explicação termina:** nada que a fala precise entra depois do take acabar.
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
- Folha de takes: para cada fala, sublinhar item, número, quantidade e estado. Cada sublinhado está na tela?
- Assistir **sem som**: dá para entender a dica só pelas modais e pela cena?
- Vídeo tem a modal de nível A? Ela é visivelmente a mais forte?
- `inspect.mjs`: 0 avisos de `MODAL COBRINDO O PERSONAGEM`, `TEXTO VAZANDO DA CAIXA`, `QUEBRA DE LINHA NO RÓTULO`.

**Reprova**
- Fala com item, número, quantidade ou estado e sem modal.
- Vídeo só com modais de nível C, ou todas do mesmo tipo.
- Item citado sem ícone do jogo ou sem o nome do jogo.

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
11. **Ritmo:** roteiro em blocos com `pausas` no `epNN.ep.json` (~1,1 s entre blocos, ~0,75 s dentro); voz real com um parágrafo por bloco; se a voz sair com pausa curta, inserir silêncio até as `pausas`.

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

## 6. Portões antes da prévia
Passar na ordem; reprovou em um, corrige antes de seguir. Só quadros-chave no navegador (`__seek`), sem render.
1. **Luz:** luz dinâmica ligada; fontes do cenário acesas; em cada take o assunto é o ponto mais claro.
2. **Objetos:** cada objeto novo ou movido conferido de lado; nenhum afunda, flutua ou pisca.
3. **Ação:** cada take tem ação do catálogo com sentido, ou `sem ação: <motivo>`; nenhum enfeite.
4. **Transição:** cada troca de ação conferida nos 2 quadros de cada lado; nenhum salto.
5. **Modais:** toda fala com item/número/estado tem modal; existe a de nível A; ícone e nome do jogo.
6. **Identidade:** cabeçalho completo; variações do catálogo em cena.
7. `node pipeline/inspect.mjs NN` com 0 avisos.

## 7. Como aplicar um ajuste
Quando o Jose ou o Bruno apontar um erro, corrigir o **tipo** do erro no vídeo inteiro (não só no minuto citado) e, se o princípio ainda não estiver aqui, acrescentar **no bloco certo**, no formato Fazer / Conferir / Reprova, sem citar elemento ou episódio específico.
- O mesmo tipo de erro costuma se repetir em várias cenas (ex.: o mesmo gesto usado em todas): procurar no código do episódio todas as ocorrências antes de renderizar de novo.
- Erro que voltou em 2 vídeos vira linha de **Reprova** e, se der para medir, aviso do `inspect.mjs`.
- **Voz real muda o ritmo.** A voz do ElevenLabs muda a duração das cenas: depois de aplicar os tempos da voz real, conferir de novo o ritmo de cada cena, as trocas de ação (3a) e o instante de cada modal (4) antes do final.
