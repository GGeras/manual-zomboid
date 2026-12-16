---
ep: site
tema: especial 3D, quebra a quarta parede — o sobrevivente do canal apresenta o site (chat ao vivo, comunidade, tierlists, guias) com humor e edição rápida
responsavel: jose
status: rascunho
nicho: Comunidade e site
cenario: ferro-velho da rodovia no fim da tarde, um ângulo do pátio por plano (Jose 15/12; trocou o espaço vazio; canal/especial-site-luz.md)
camera: cinematografica (frente, rosto e fixo; cortes rápidos, zoom de soco)
fatos: []
abertura: nenhuma (curta, regra 9); logo no fim
luz: pôr do sol preso ao oeste do mapa (sombra longa, contraluz na rodovia), sombra azulada, rebatedor no rosto + luz fria do telão; look por-do-sol
acao: animacao.s_thumbsup (assinatura: o "joinha" vira o 👊 Brabo)
destaque: A — "manualzomboid.site" (selo vermelho do canal) no 1º e no último take; A — sala "Jogar junto" no telão
variacoes: ferro-velho pedido pelo Jose (não há cenário do nicho); objetos do catálogo listados na folha
---

# Especial: "Tem um lugar pra isso" (o site em 45 s)

Vídeo 3D de ~45 s (rascunho com voz Piper: 60 s), 9:16. **O sobrevivente do canal fala com quem assiste** (quarta parede), num espaço vazio, ao lado de um
**telão 3D com as telas reais do site rolando**. Humor de edição: corte seco, zoom de soco, congela-quadro, zumbi que invade o take.
Nenhum fato do jogo é dito (só o que o site tem: `plataforma/site.md`, `canal/passagem-comunidade.md`, `canal/passagem-tierlists.md`).
Mensagem: **de graça, da comunidade, para a comunidade.** Análise e decisões: `canal/especial-site-producao.md`.

## Fala corrida (prompt da voz)
Morreu sozinho de novo, né? Eu vi. Relaxa: tem um lugar pra isso. manualzomboid.site.
Chat ao vivo. Entra na sala Jogar junto, fala o modo e o horário, e pronto: arrumou parceiro pra morrer junto.
Você não. (empurrão)
Na Comunidade você posta print da base, pergunta, conta como morreu. Eu conto as minhas.
Gostou do post? Brabo.
Perfil com foto, avaliação dos outros sobreviventes... é assim que se faz amigo no fim do mundo.
E a briga do século: qual a melhor arma? Você vota do S mais ao D. A média decide.
Discordou? Sugere a sua tierlist. Eu discordei de tudo.
Os vídeos inteiros estão nos Guias. Tem Discord também.
Tudo de graça. Da comunidade, pra comunidade.
Manda pra quem joga com você. Ou pra quem sempre morre primeiro.

## Folha de takes
Telão = plano 3D no espaço, com a gravação da tela do site (celular, rolando). Ver "Telas a gravar".

| # | fala | take | transição | luz | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|---|---|
| 1 | Morreu sozinho de novo, né? | `rosto`, ele perto da câmera, encara a lente; `animacao.s_idle` | corte (início) | key quente no rosto, fundo preto | — | sem modal: gancho só na fala | vento baixo do jogo | — |
| 2 | Eu vi. | zoom de soco no olho (`rosto` lente 38→30), congela 4 quadros | corte | igual | — | sem modal: piada | "tum" seco | — |
| 3 | Relaxa: tem um lugar pra isso. | `frente`, ele estala os dedos: `animacao.s_thumbsup`; telão desce do alto atrás dele | mistura (idle → thumbsup) | o telão acende e banha ele de azul | telão (plano 3D) apoiado no chão do vazio | sem modal: o telão é a resposta | `efeito.swoosh` na descida + `efeito.puff` ao tocar o chão | — |
| 4 | manualzomboid.site. | `fixo` de lado: ele aponta o telão com a cabeça (`animacao.s_lookright`); telão = início do site | giro | telão | telão | **A** `selo` vermelho "manualzomboid.site" entra em "site" | clique de interface | — |
| 5 | Chat ao vivo. | `frente`, ele leva o rádio à boca e fala nele: `animacao.s_smoke` (mão esquerda à boca, segura) com `objeto.walkietalkieusarmy` na mão | passagem (a mão sobe com o rádio) | telão (chat) + key | `objeto.walkietalkieusarmy` na mão | B `card` "Chat ao vivo" (ícone `Item_HamRadioMilitary`) em "chat" | chiado de rádio do jogo no quadro em que ele aperta | — |
| 6 | Entra na sala Jogar junto, | telão em close: aba **Jogar junto** acesa, mensagens subindo | corte | luz do telão | telão | **A** `fila` com as 3 salas (Geral · Ajuda · **Jogar junto**) em "Jogar junto" | clique | — |
| 7 | fala o modo e o horário, | `rosto`, ele no rádio: `animacao.s_smoke` (mão à boca) | corte | key | `objeto.walkietalkieusarmy` | C `linha` "modo · horário · servidor" | chiado curto | — |
| 8 | e pronto: arrumou parceiro pra morrer junto. | `fixo` aberto: um zumbi (`zumbi.03`, `animacao.z_walk`) entra pelo lado e para ao lado dele, "fazendo pose" | deslocamento (zumbi entra andando) | key nos dois | — | sem modal: piada visual | gemido de zumbi do jogo quando ele entra | — |
| 9 | Você não. | ele empurra: `animacao.s_shove`; zumbi cai: `animacao.z_shovefall` | mistura (holding → shove) | key | — | sem modal | som de empurrão do jogo no quadro do contato + `efeito.shake` | — |
| 10 | Na Comunidade você posta print da base, | `frente`, ele lê a prancheta: `animacao.s_read` com `objeto.clipboard`; telão = feed da Comunidade rolando | passagem (sai do empurrão, pega a prancheta) | telão amarelo do feed | `objeto.clipboard` na mão | B `card` "Comunidade" (ícone `Item_Clipboard`) em "Comunidade" | papel | — |
| 11 | pergunta, conta como morreu. | telão: categorias (Dúvida · Minha base · Como morri) | corte | luz do telão | telão | C `fila` de 3 categorias em "como morreu" | clique | — |
| 12 | Eu conto as minhas. | `rosto`, ele sem graça: `animacao.s_painhead` | corte | key | — | sem modal | — | — |
| 13 | Gostou do post? Brabo. | `frente`, joinha para a câmera: `animacao.s_thumbsup` (assinatura) | mistura | key + flash | — | B `selo` "👊 Brabo" em "Brabo" | `efeito.burst` no "Brabo" + soco grave | — |
| 14 | Perfil com foto, avaliação dos outros sobreviventes... | telão: perfil (foto de profissão, selos, estrelas); ele olha: `animacao.s_lookright` | giro | luz do telão | telão | C `linha` "respeitoso · inteligente · prestativo" em "avaliação" | clique | — |
| 15 | é assim que se faz amigo no fim do mundo. | `fixo` aberto: o zumbi do take 9 levanta (`animacao.z_getup`) e fica de pé ao lado dele, parado | corte | key | — | sem modal: piada | gemido baixo | — |
| 16 | E a briga do século: | `frente`, ele se prepara: `animacao.s_stretch` | corte | key | — | sem modal | — | — |
| 17 | qual a melhor arma? | telão: tierlist "Arma corpo a corpo" | corte | luz ciano do telão | telão | B `card` "Tierlists" (ícone `Item_Pencil`) em "arma" | clique | — |
| 18 | Você vota do S mais ao D. A média decide. | ele anota na prancheta: `animacao.s_making` com `objeto.pencil` e `objeto.clipboard`; telão: quadro de tiers | passagem | telão | `objeto.pencil`, `objeto.clipboard` nas mãos | B `fila` S+ · S · A · B · C · D (cores das tiers) em "S mais" | lápis | — |
| 19 | Discordou? Sugere a sua tierlist. | telão: "Sugerir tierlist"; ele olha a câmera: `animacao.s_lookup` | corte | key | — | C `linha` "Sugira a sua" | clique | — |
| 20 | Eu discordei de tudo. | `rosto`, congela-quadro com cara séria | corte | key | — | sem modal | "tum" | — |
| 21 | Os vídeos inteiros estão nos Guias. | telão: Guias (capas) rolando; ele de lado, olhando | corte | telão | telão | C `card` "Guias" (ícone `Item_Map`) | clique | — |
| 22 | Tem Discord também. | `frente`, o rádio de novo: `animacao.s_smoke` (mão à boca) | mistura | key | `objeto.walkietalkieusarmy` | C `selo` "Discord" (link no perfil) | chiado curto | — |
| 23 | Tudo de graça. Da comunidade, pra comunidade. | `frente` abrindo: o telão mostra a home; o zumbi entra no fundo e dá joinha torto (sem clipe: parado, `animacao.z_idle`) | deslocamento | key + telão | telão | sem modal: frase-tese na legenda | música do jogo sobe | — |
| 24 | Manda pra quem joga com você. Ou pra quem sempre morre primeiro. | `rosto`, ele aponta a câmera com o queixo e sorri; corte para o logo | corte | key | — | **A** `selo` "manualzomboid.site" de novo + logo do canal | soco final, logo | — |

## Telas a gravar (site real, celular)
Gravação de tela rolando (não print parado), conta da **equipe**, sem nome de usuário de terceiro na tela.
| # | tela | o que mostrar |
|---|---|---|
| T1 | início | hero "VOCÊ VAI MORRER. SÓ QUE MAIS TARDE." → "Escolha seu caminho" |
| T2 | chat, sala Jogar junto | 2–3 mensagens da equipe marcando uma run (texto combinado antes) |
| T3 | comunidade | feed rolando + categorias |
| T4 | perfil | perfil da equipe: foto, selos, avaliação |
| T5 | tierlist armas corpo a corpo | lista → quadro de tiers |
| T6 | tierlists | botão de sugerir |
| T7 | guias | capas rolando |

## Decisões (Jose, 15/12)
Ok nos 4 pontos: telão 3D com o site, espaço vazio, voz Jhony Tygas na final (rascunho: Piper), zumbi de piada.

## Rascunho 1 (15/12)
- Montado: `projeto/epsite.plano.json` (planos, falas, telas), `epsite.js` (mundo), `epsite.cfg.js`/`.html`, `epsite.voz.py` (Piper), `epsite.sfx.py` (trilha).
- Telas do site: `projeto/assets/site/<tela>.jpg` (página inteira) e `<tela>-tela.jpg` (cabeçalho e menu fixos), de `node ferramentas/destaques/site.mjs --longa`.
  O chat ao vivo e o perfil dependem do banco: na nuvem saem sem mensagens. **Refazer no PC do Jose** com conversa da equipe (mesmo comando, mesmos nomes).
  Perfil (take 14): sem tela de perfil ainda; o telão mostra o feed.
- Modais: no vídeo 3D a única camada 2D é a legenda (`video3d-pontos.json`); o nome do site, as salas e as tiers aparecem **no telão** e na legenda.
- Rascunho a 15 fps e 480p (`pos.py --rascunho`); final a 30 fps, 1080×1920, voz ElevenLabs Jhony Tygas em `projeto/audio/site/<id>.mp3`.
- Música: tema do jogo (`PZ.ogg`), a confirmar (nenhuma faixa aprovada em `assets/music/aprovadas.json`).

## Rascunho 2 (15/12) — pedido do Jose: personagem sempre dinâmico, rosto falando, câmeras, telão visível, toon force
- **Rosto falando:** o modelo do jogo não tem osso de mandíbula. A boca, a piscada e a sobrancelha são **pintadas na textura do jogo**
  (região do rosto em `malebody02`, medida nas UVs da cabeça: boca 512×190, olhos 492/532×139 na textura de 1024). A boca abre pelo volume
  da voz (`out/site-voz/boca.json`, gerado no `epsite.sfx.py`); com a voz ElevenLabs a boca segue a voz final sem mudar nada.
- **Conversa:** cabeça acena no ritmo da voz, tronco balança, braços gesticulam quando estão livres (por cima das animações do jogo).
- **Roupa e ferramentas:** frigideira do nada (puf), megafone, capacete militar e colete do jogo na "briga do século" (troca girando), rádio, prancheta e lápis.
- **Toon force:** braço que estica até o telão (toca e rola a tela), pulo de susto com squash/stretch quando o telão cai, cabeça que cresce
  no "Eu vi.", joinha gigante no "Brabo", zumbi panqueca com estrelinhas que desamassa como borracha, cabeça vermelha com vapor no
  "Eu discordei de tudo." e a mão que bate na lente no fim (4ª parede).
- **Câmeras:** mais ângulos (contra-plongée, por cima do ombro, contraplano, câmera torta, soco de zoom); toda fala sobre o site tem o telão no quadro.

## Rascunho 3 (16/12) — pedido do Jose: Chapolin no 00:18, toon force mais óbvio, câmera recuada
- **Take do zumbi (00:17–00:27, +7,8 s no vídeo):** "Você não." (dedo estica até o nariz do zumbi) → gira dentro da **nuvem de briga**
  (braços e pernas pulando pra fora, estilo Luffy/Máskara) → sai **Chapolin** (pose da foto do Jose: marreta pra cima) → gira pro zumbi e
  **PÃ** no tempo do áudio do Jose (martelada em 1,04 s do `chapolin-pancada.mp3`) → zumbi sanfona e panqueca com estrelinhas →
  **"Não aguenta a brincadeira!"** (áudio do Jose, fala + claque mantidas inteiras) olhando pra câmera; na claque ele procura de onde vêm as
  risadas e dá de ombros pra quem assiste → desvira na nuvem e o vídeo segue.
- **Figurino:** uniforme vermelho pintado na textura do jogo (capuz deixando o rosto, short amarelo, coração amarelo com CH), anteninhas,
  marreta = `woodenmallet` do jogo, grande e em vermelho/amarelo.
- **Toon force a mais:** olhos saltando ("Eu vi.", buzina awooga), apito descendo + boing no telão, marreta que estica no golpe (smear),
  nuvem de chuva + trombone triste ("Eu conto as minhas"), chaleira na cabeça vermelha, nuvem de briga também nas trocas de roupa, lente que
  **trinca** quando ele bate nela no fim. Sons de desenho **sintetizados** no `epsite.sfx.py` (custo zero, nada baixado).
- **Câmeras:** todas recuadas; personagem e telão no quadro em toda fala (menos 00:00–00:03, antes do telão cair).
- **Áudios do Jose:** `projeto/audio/site/chapolin-pancada.mp3` e `chapolin-nao-aguenta.mp3` (trecho de TV: pode dar Content ID ao publicar).

## Rascunho 4 (16/12) — pedido do Jose: olhar, legenda, pegada, celular, vinheta, zumbi prensado, soco
- **Olhar:** cabeça e pescoço miram a câmera do plano (não olha mais pro chão); vira pro zumbi quando fala com ele e pro telão quando toca nele.
- **Legenda:** Segoe UI Black 92, contorno preto sólido, a palavra da vez acende em amarelo (`"legenda": {"forte": ...}`, v7 do `cinema/legendas.py`).
- **Pegada:** mão fechada em volta do cabo. Rádio em pé na boca (antena pra cima), megafone com o bocal na boca e a boca pra frente,
  marreta (a de `cinema/toon.js`) com o cabo passando pela palma.
- **Celular:** cantos arredondados, aro de metal, bordinha preta fina, ilha da câmera, barra de status (9:41), botões, reflexo no vidro, suporte.
- **00:43 (+2 s, plano `vinh`, sem fala):** ele olha BRAVO pro zumbi, olha pra câmera, estica o braço até o alto do quadro e **puxa a vinheta**
  (persiana preta) até a cintura; ela cai e fecha o quadro (som leve) → corta pro take da roupa militar.
- **Zumbi prensado:** dali em diante o zumbi é um **bloco de 1 m³** de ferro-velho no fundo (retalhos da textura dele, a cara na frente, cintas de aço).
- **Soco na lente (01:05):** gira o tronco pra trás com o punho atrás do ombro (carrega), solta com passo à frente e o braço estica até a lente;
  o vidro trinca **realista** (teia com ramificações, anéis quebrados, lascas com brilho diferente, miolo esmagado, pó de vidro).
- Vídeo passa de 67,7 s para 69,7 s.

## Rascunho 5 (16/12) — pedido do Jose
- 00:48: prancheta inclinada à frente do peito (mão esquerda) e lápis de ponta na folha (mão direita), riscando e descendo as linhas; olha a folha e volta pra câmera.
- 00:55: bloco prensado menor (50 cm) e com o corpo do zumbi do jogo dentro (tronco e cabeça em cima, tênis saindo pela frente); retalhos sem contorno.
- Efeitos novos do commit do Jose no render: tela quebrada que volta com linhas de pixel, cara triste (f12), cara brava (f20).
- Tempos: +0,15 s em f06, f19, f21, f22 e +0,1 s em f07 (fala colava na próxima); −0,25 s em f11 (silêncio). Total 70,15 s.

## Rascunho 6 (16/12) — pedido do Jose
- 00:46–00:52: megafone com cotovelo baixo junto do corpo; prancheta e lápis entram junto com as mãos (antes flutuavam na troca); puf do saque menor (parecia um borrão branco na mão).
- Braço esticado (toon force): engrossa conforme estica, mão cresce na ponta, ondula de leve enquanto fica esticado.

## Rascunho 7 (16/12) — pedido do Jose
- Braço esticado: fino (afina até 70%), mão só um pouco mais grossa que o braço.
- Sons: borracha ao esticar e ao voltar (6 vezes), risco do lápis (00:48), voz com filtro de rádio (f05, f07, f22) + chiado ao soltar o botão, voz de megafone (f17), fogo + capacete chacoalhando na cara brava (sai a chaleira/vapor), glitch da tela quebrada voltando.
- Trilha (só do jogo, cada bloco a -33 LUFS): tema PZ na abertura → silêncio no Chapolin → work_fast no tour → corta na vinheta → maybe_we_can_win_this na briga → corta seco no soco → tema volta no fim. Faixas ainda "a ouvir" em assets/music/aprovadas.json: aprovar ou trocar.

## Rascunho 8 (16/12) — pedido do Jose
- Fim: "Tudo de graça, feito pela comunidade." / "Se te ajudou, deixa o like: é assim que o vídeo chega em outro sobrevivente." → só então o soco na tela (lente = f24 + 165 quadros).
- 00:18: aponta o zumbi com o braço do tamanho normal (sem esticar).
- 00:35: "Curtiu o post? Dá um Brabo: é o like daqui." (joinha e 👊 no "Brabo", f13 + 60).
- Palavras do site: "Na aba Comunidade", "Com conta própria: perfil com foto e avaliação…", "Na tierlist, cada um vota do S+ ao D", "Monta a sua tierlist e sugere".
- Tempos: planos depois de f10, f13, f14, f18, f19 empurrados para caber as falas novas; f24 puxado 0,6 s; fim 79,37 s.
- Som: cada efeito medido e posto no pico da camada de importância (A batida -7, B ação -13, C textura -19 dBFS antes da mix); sai o thump no meio do pedido de like.
- Música: o ganho final da mix subia a trilha para ~-22 LUFS; agora compensado (≈-33,5 LUFS no arquivo final) e abaixa ~3 dB sob a voz.
