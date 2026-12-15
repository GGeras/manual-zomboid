---
ep: site
tema: especial 3D, quebra a quarta parede — o sobrevivente do canal apresenta o site (chat ao vivo, comunidade, tierlists, guias) com humor e edição rápida
responsavel: jose
status: rascunho
nicho: Comunidade e site (sem cenário do jogo: espaço vazio, pedido do Jose 15/12)
camera: cinematografica (frente, rosto e fixo; cortes rápidos, zoom de soco)
fatos: []
abertura: nenhuma (curta, regra 9); logo no fim
luz: espaço vazio escuro; key quente no rosto + luz fria vinda do telão (o site ilumina o personagem)
acao: animacao.s_thumbsup (assinatura: o "joinha" vira o 👊 Brabo)
destaque: A — "manualzomboid.site" (selo vermelho do canal) no 1º e no último take; A — sala "Jogar junto" no telão
variacoes: nenhuma: não há cenário do nicho (vazio pedido pelo Jose); objetos do catálogo listados na folha
---

# Especial: "Tem um lugar pra isso" (o site em 45 s)

Vídeo 3D de ~45 s, 9:16. **O sobrevivente do canal fala com quem assiste** (quarta parede), num espaço vazio, ao lado de um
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
| 5 | Chat ao vivo. | `frente`, ele pega o rádio e fala nele: `animacao.s_holding` com `objeto.walkietalkieusarmy` na mão | passagem (a mão sobe com o rádio) | telão (chat) + key | `objeto.walkietalkieusarmy` na mão | B `card` "Chat ao vivo" (ícone `Item_HamRadioMilitary`) em "chat" | chiado de rádio do jogo no quadro em que ele aperta | — |
| 6 | Entra na sala Jogar junto, | telão em close: aba **Jogar junto** acesa, mensagens subindo | corte | luz do telão | telão | **A** `fila` com as 3 salas (Geral · Ajuda · **Jogar junto**) em "Jogar junto" | clique | — |
| 7 | fala o modo e o horário, | `rosto`, ele no rádio: `animacao.s_holding` | corte | key | `objeto.walkietalkieusarmy` | C `linha` "modo · horário · servidor" | chiado curto | — |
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
| 22 | Tem Discord também. | `frente`, ele guarda o rádio: `animacao.s_holding` → idle | mistura | key | `objeto.walkietalkieusarmy` | C `selo` "Discord" (link no perfil) | chiado curto | — |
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

## Precisa do ok do Jose
1. **Telas do site dentro do 3D** (plano-telão iluminado na cena): `video3d-pontos.json` diz "só peças do jogo em 3D; a única camada 2D é a legenda". O telão é objeto 3D da cena, mas a imagem é do site.
2. **Espaço vazio** (sem cenário do nicho; `cenario_para.py` não tem "Comunidade").
3. **Voz**: Jhony Tygas (voz do canal) na boca do sobrevivente do canal.
4. **Zumbi de piada** (empurrão, levanta, fica de "amigo"): humor, não realismo.
