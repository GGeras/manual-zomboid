# Padrão de qualidade: o EP61 é a régua (Bruno, 22/12/2026)

"Esse deve ser o novo padrão de qualidade daqui em diante: sombra, animação, detalhes, cenário, 60 fps, fala dinâmica junto do vídeo."
Vale para todo episódio de dicas a partir do **EP62**. É o mínimo, não o teto. Modelo pronto: release `ep61-final`; código: `projeto/ep61.js` (consultar as chamadas do kit, não copiar o arquivo).

| o que se vê | como se faz | quem cobra |
|---|---|---|
| **Bordas sem serrilhado** (26/12, Klistro) | automático no EP ≥ 67, só no vídeo em tamanho cheio: desenhado em 1,5x e reduzido no ffmpeg (`window.__superamostra` + `render.mjs`); prévia, quadros soltos e capa em 1x. Render mais lento | automático |
| **60 fps** de verdade | automático no EP ≥ 62 (`ep-core.js`, `build.py`); o meio quadro é desenhado, não repetido. Prévia segue em 15 | `FORA DO PADRÃO: fps` |
| **Sombra só 3D** e o cenário inteiro reage ao sol: carro, cerca, objeto, corpo sobre corpo | dia em exterior: `luz({ sol: .72, solForte: true })`, sol de lado (altura 15° a 40°); nenhuma mancha redonda | V6, L4; `FORA DO PADRÃO: sol`, `SOMBRA REDONDA` |
| **Cor viva** | `EP.vivo = { cor, contraste, brilho }`, medido na cena do episódio (EP61: 1,25 / 1,06 / 1,48) | portões de luz, revisor de câmera |
| **Ação o tempo todo**: cada segundo é algo que o jogo faria | luta contínua com `horda()` + `ritmo()`, ou a ação do tema; nunca parado, nunca ao lado de zumbi | P30; `PARADO AO LADO DO ZUMBI` |
| **Animação do jogo inteira** | arma de duas mãos: as duas palmas no cabo e o clipe puro na luta (`emLuta`); pé que não escorrega, troca de clipe com mistura | P28, P31; `saltos.mjs` |
| **O golpe e o seu alvo à vista** | nada na frente do impacto; objeto do cenário fora do caminho do personagem | P1, P3, P17; revisor de personagem |
| **Fala, ação e tela juntas** | o golpe ou gesto cai na palavra (`palavra()`), a modal enche peça por peça na mesma palavra, o número anda quando é dito | D17, T19, T20; revisor de fala e tela |
| **Personagem do lugar** | roupa do cenário em alta, com sangue, rasgo e sujeira do jogo quando a cena pede; arma e item ligados à fala | P20; `EP.visual.itens`, `gasto` |
| **Gente variada** | nenhum traje de zumbi repetido na luta; corpos que ficam, com poça e moscas | P30; `zumbiDoTraje` |
| **Lugar vivo** | vento, folhas, rachaduras, bicho do jogo passando ao fundo; sem exagero e sem tapar o assunto | área A |
| **Mundo vivo** em volta dele, não só o personagem | `mundo.js` sozinho no EP ≥ 63; bicho, gente ou zumbi ao fundo com `vida()`, reagindo ao barulho | P33; `MUNDO PARADO` (EP61: 26,5% do quadro) |
| **Som na causa** | cada som nasce da cena (`sfxDaCena`); passo, golpe e queda no mesmo quadro | S; `sons_cena.mjs` |
| **Entrega** | 1080×1920, -16 LUFS, capa v5, texto por rede, legenda; release em rascunho | `final.bat`, seção abaixo |

## Animação e simulação de alta qualidade: obrigatório (Klistro, 31/12, EP75 postado)
Vale para todo EP novo, principalmente luta e movimentação do personagem. Antes da prévia:
- Luta: passo ou giro até o alvo, preparo, golpe que encosta, reação no mesmo quadro, sequência (recuo, novo golpe, queda) e o que vem depois. Nada de golpe parado no lugar.
- Movimento: chega, age, reage e sai, sem deslizar e sem trecho parado; peso e transição entre clipes.
- Continuidade: o que caiu ou foi largado continua lá na tomada seguinte.
- Conferir quadros no preparo, no impacto e depois dele, não só o do meio da tomada.

## Antes da 1ª prévia com casa (EP66, 25/12)
1. Quadro da casa inteira, sem personagem nem HUD: quinas fechadas, batente em todo vão, janela com vidro, porta com folha.
2. Móvel com as costas na parede e a frente livre; nada na frente de porta.
3. Quintal com uso em todo trecho que a câmera mostra; planta da estação certa.
4. Nota lateral só com dado útil que a voz não diz (Klistro, 31/12); contador que parte de zero pode dizer o contrário da fala ("só apodrece em 0 dias"): partir de 0 (ou do valor já dito) e subir em até 8 quadros.
5. `node pipeline/casa.mjs NN` com 0 erro.

## Do pedido ao post, sem refazer
1. **Montar** pelo kit e pelo catálogo (fichas aprovadas pelo `revisor-roteiro`).
2. **Amostra de ~10 s** com ok do dono; depois o **rascunho** (`previa.bat NN`), sem erro que barra (`portoes.md`; `PZ_REVISAR_AVISO=1` é só para destravar um teste). O revisor olha uma vez e os achados são corrigidos num lote só.
3. **Voz real** só com o SIM (ElevenLabs). Logo depois, conferir de novo **o que depende da palavra**: golpe, gesto, peça da modal e pausa. No EP61, três golpes saíram da palavra com a voz nova.
4. **Final**: render e revisão ao mesmo tempo. Achado = lote único; só os trechos mexidos são redesenhados (`portoes.md` §8).
5. **Release** em rascunho com vídeo, capa, instruções e legenda, e o link para o Bruno. Arquivo grande sobe sem limite de tempo.

## O que o EP61 ensinou
- A voz real muda o ritmo: gesto preso a segundo fixo sai do lugar; preso à palavra, quase sempre acompanha.
- Objeto do cenário também é obstáculo: conferir o caminho inteiro do personagem, não só onde ele para.
- Imagem boa parada não prova movimento: `saltos.mjs` nas partes que mudaram, sempre.

## O que o EP65 ensinou
- O Bruno precisou pedir quatro coisas que agora entram já na 1ª prévia: categoria com variedade (T24), cenário cheio com surpresa (A20), panela pelas alças e ação completa (P38, P39), ficha lateral (T23; hoje só com dado útil).
- Conferir o quadro mais aberto de cada tomada: foi onde o banheiro vizinho apareceu por cima da parede (A21).
- Duração: roteiro com 60 a 70 s na voz provisória. A voz real veio 4% mais longa e o vídeo quase passou do limite de 75 s.
- Com a voz real, a sobra de tempo da modal some primeiro: planejar ≥ 2,8 s depois da última peça na provisória (o portão pede 2,5 s).
- Tomada em que a única modal só entra no meio da fala fica 3 s sem novidade: pôr uma peça na primeira palavra que ela responde.
