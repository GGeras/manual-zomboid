# Qualidade de take — princípios gerais (Jose, 09–10/12, a partir do EP41; Bruno 14/12: giro, olhar, emote, texto de modal)

Valem para **todo** vídeo novo, qualquer cenário, objeto ou animação. Descrevem o **tipo de erro a evitar**, não o ajuste de um episódio. Ao revisar um rascunho, passe por cada item.
Complementam `canal/processo/11-regras-roteiro-e-pipeline.md` e `canal/criterios-de-aceite.md`.

## 1. Cena estável
- **Luz constante.** O ambiente de luz é definido uma vez (`EP.luz`) e não muda no meio do vídeo: sem transição, sem ciclar. Só muda se o roteiro pedir e, depois de mudar, fica fixo no novo estado. Luz local (fogo, lâmpada) acompanha a fonte real do cenário, em escala e posição coerentes com ela.
- **Sem filtro de cor global.** Contraste e cor vêm do ambiente e das fontes de luz, nunca de um filtro sobre a tela inteira.
- **Sombra do sprite do jogo.** Sombra pintada no PNG que vira mancha dura ("recorte de PNG") é adaptada ao cenário ou removida.

## 2. Objetos
- **Objeto é fixo.** Um objeto do cenário não pisca, não some, não aparece e não troca de lugar durante o take. O que muda de estado entra pelo corte entre takes ou já está no cenário quando o personagem chega.
- **Apoiado na superfície real.** A altura de um objeto sobre bancada, mesa ou chão é a da superfície onde ele está; nada flutua nem afunda.
- **Ordem de desenho: cenário → ícone/objeto → personagem.** Nada de ícone ou objeto na frente do corpo.
- **3D antes de ícone.** O cenário prioriza o elemento 3D do catálogo. O ícone é a última opção: serve para modal de explicação ou para objeto pequeno demais para ser percebido no cenário. Objeto que tem 3D nunca é trocado por ícone.
- **Item de mão** (ferramenta, livro, mochila etc.) é a malha do jogo presa ao osso da mão ou das costas, nunca solta, parada ou fora do corpo.

## 3. Personagem
- **Ação só quando faz sentido com a fala e com o que o cenário mostra.** Se a explicação é informativa (a coisa já está pronta), não há animação de fazê-la. Quando não existe animação certa, é melhor uma ação neutra e coerente do que uma inventada ou errada.
- **Virar sempre pelo lado mais curto** (nunca mais de 180°), com tempo proporcional ao ângulo: ~7 quadros a cada 45° (135° ≈ 18 quadros). Virada grande em poucos quadros vira tranco; giro pelo lado longo parece o personagem dando volta no próprio eixo.
- **"Olhar" não gira o corpo.** Girar o corpo inteiro com passinhos para simular olhar parece bug. Os clipes de olhar do jogo (Bob_LookLeft/Right) abaixam o corpo e leem como sentar: não usar com o personagem em pé. Sem olhar só de cabeça, o personagem fica parado.
- **O emote tem que dizer o que a fala diz.** Antes de usar um emote, conferir como ele lê no vídeo: alongamento cansado lê como sono/bocejo, não como desconforto. Incômodo com a roupa = gesto de ajeitar/puxar a roupa do jogo + respiração pesada.
- **Parado é melhor que enfeite.** Gesto sem motivo na fala (olhar em volta, virar e voltar) sai; no lugar, o personagem fica parado no mesmo tempo.
- **Junto da estação** que está sendo explicada: a distância é a de quem a usa de verdade (ao alcance da mão), nunca a alguns passos dela; sem atravessar móvel.
- **Sem agachar no ar.** Clipe que agacha ou abaixa o corpo só entra com apoio real embaixo (objeto no chão, cadeira). Pegar ou mexer em algo sobre mesa ou bancada é em pé (trecho curto de clipe de trabalho em pé, mãos na altura do tampo). O nome do clipe não diz se ele agacha: conferir a pose nos quadros antes de usar.
- **Reage à fala.** O personagem responde ao que é dito: gesto curto no número ou na conclusão, olhar para o item citado, virar para a ameaça antes de agir e voltar para a câmera depois, ofegante quando a fala é sobre cansaço.
- **Troca de gesto com mistura** (6 a 10 quadros na entrada e na saída): sem salto de pose.
- **Andar sem deslizar.** O trajeto percorrido é igual a quadros de caminhada × velocidade do clipe; nada de andar no lugar nem de deslizar parado.

## 3a. Zumbi e combate
- **Parado = clipe parado.** Zumbi que não se desloca usa o clipe de pé parado; animação de andar ou correr no mesmo lugar é proibida.
- **Sem bote colado.** O clipe de bote do jogo leva o corpo para a frente: usado antes do golpe, os braços encostam no personagem e o zumbi volta num salto ao ser atingido. O zumbi chega **andando** até o alcance da arma e o golpe pega no passo.
- **Golpe sem morte:** recua, espera longe (parado) e volta andando a tempo do golpe seguinte. Nunca fica encostado no personagem sem atacar.
- **Chega pelo lado da tela**, não na direção da câmera (vindo de frente ele se sobrepõe ao personagem e parece colado); a câmera da luta fica centrada entre os dois.
- **Golpes do mesmo clipe espaçados** pelo menos a duração do clipe; com menos, a pose pula de um golpe para o outro.


## 4. Modais e telas explicativas
- **Padrão único de tamanho e hierarquia** para ícone, nome, número e rótulo, igual em todas as modais do vídeo. O padrão é o kit `H.modal` (`projeto/ep-core.js`, saiu do EP46): faixa de baixo y 1285–1545, pés do personagem acima (`pesAcimaModais()`). Regra completa: `canal/processo/11-regras-roteiro-e-pipeline.md` seção 4.2.
- **Título sempre com ícone certo**, do item ou estação que o título nomeia; o ícone do item é o do próprio item (ex.: o ingrediente que vem dentro de um recipiente mostra o recipiente).
- **Ícone recortado pela área visível real do sprite**, não pelo retângulo salvo.
- **Completa quando aparece:** nada que a explicação precise entra depois do take acabar.
- **Não cobre o personagem** nem o que está sendo mostrado no cenário.
- **Texto do jogo, não rótulo genérico.** Moodle, estado e aviso aparecem pelo nome ou frase que o jogo mostra (`info-validada/nomes-ptbr.md` ou o fato validado), nunca "moodle do jogo" ou descrição inventada.
- **O que é a mensagem tem que aparecer.** Valor que é o ponto do take (ex.: 0% numa réplica de tela) não pode sumir no fundo pela cor do jogo: destacar (vermelho para o que falta).
- **Legível no celular:** nenhum texto de modal abaixo de 28 px no quadro 1080 (cabeçalho de tabela incluído).
- **Saída da modal** (Bruno, 15/12): a modal fica enquanto a fala a explica e **sai antes da próxima ideia entrar**, nunca junto e nunca por cima dela. Sai na troca de frase (ou de take), em 6 quadros (opacidade 1→0, sem escala nem salto), pelo `Q.esconde(ids, at)` com `at` = início da frase seguinte (o fade acontece nos 6 quadros antes). Exceções: (1) a modal que a frase seguinte **completa** (mesma conta, mesma fila) fica e só ganha o item novo; (2) a conclusão da virada (`Q.linha`/`Q.selo`) pode ficar até o corte do take. No máximo 2 modais na tela ao mesmo tempo; nada some no meio da palavra que o explica. Nunca corte seco (`M.hide` sozinho) no meio do take.
- **Placa no mundo × modal:** a coisa existe no cenário (objeto, animal, estação) → seta, placa ou número **no mundo**, preso ao objeto; conta, comparação, regra ou tempo → modal. Nunca as duas para a mesma informação.
- **Título do take cabe na largura** da tela com folga: conferir o comprimento (texto longo estoura); se não couber, trocar por sinônimo mais curto.

## 5. Como aplicar
Quando o Jose apontar um erro, corrigir o **tipo** do erro no vídeo inteiro (não só no minuto citado) e, se o princípio ainda não estiver aqui, acrescentar aqui como regra geral, sem citar elemento ou episódio específico.
- O mesmo tipo de erro costuma se repetir em várias cenas (ex.: o mesmo gesto usado em todas): procurar no código do episódio todas as ocorrências antes de renderizar de novo.
- **Voz real muda o ritmo.** A voz do ElevenLabs costuma ser mais lenta que a provisória (as cenas ficam mais longas, com mais tempo parado no fim): depois de aplicar os tempos da voz real, conferir de novo o ritmo de cada cena antes do final.
