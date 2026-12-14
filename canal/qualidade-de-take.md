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

## 4. Modais e telas explicativas
- **Padrão único de tamanho e hierarquia** para ícone, nome, número e rótulo, igual em todas as modais do vídeo.
- **Título sempre com ícone certo**, do item ou estação que o título nomeia; o ícone do item é o do próprio item (ex.: o ingrediente que vem dentro de um recipiente mostra o recipiente).
- **Ícone recortado pela área visível real do sprite**, não pelo retângulo salvo.
- **Completa quando aparece:** nada que a explicação precise entra depois do take acabar.
- **Não cobre o personagem** nem o que está sendo mostrado no cenário.
- **Texto do jogo, não rótulo genérico.** Moodle, estado e aviso aparecem pelo nome ou frase que o jogo mostra (`info-validada/nomes-ptbr.md` ou o fato validado), nunca "moodle do jogo" ou descrição inventada.
- **O que é a mensagem tem que aparecer.** Valor que é o ponto do take (ex.: 0% numa réplica de tela) não pode sumir no fundo pela cor do jogo: destacar (vermelho para o que falta).
- **Legível no celular:** nenhum texto de modal abaixo de 28 px no quadro 1080 (cabeçalho de tabela incluído).

## 5. Como aplicar
Quando o Jose apontar um erro, corrigir o **tipo** do erro no vídeo inteiro (não só no minuto citado) e, se o princípio ainda não estiver aqui, acrescentar aqui como regra geral, sem citar elemento ou episódio específico.
- O mesmo tipo de erro costuma se repetir em várias cenas (ex.: o mesmo gesto usado em todas): procurar no código do episódio todas as ocorrências antes de renderizar de novo.
- **Voz real muda o ritmo.** A voz do ElevenLabs costuma ser mais lenta que a provisória (as cenas ficam mais longas, com mais tempo parado no fim): depois de aplicar os tempos da voz real, conferir de novo o ritmo de cada cena antes do final.
