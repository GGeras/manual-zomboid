# Especial "Tem um lugar pra isso" — análise de produção (15/12/2026)

Roteiro: `roteiros/curta-site.md` (status rascunho). Vídeo 3D, ~45 s, 9:16, quebra a quarta parede, humor, edição rápida.

## 1. O que vai ser feito
- **Objetivo:** quem assiste sai sabendo que o site existe, que é de graça e o que fazer nele. Ordem pela ênfase pedida:
  **chat ao vivo** (achar parceiro, marcar run na sala Jogar junto) → **Comunidade** (post com print, 👊 Brabo, perfil, fazer amigos)
  → **Tierlists** (vota do S+ ao D, sugere a sua) → Guias e Discord numa frase → "de graça, da comunidade, pra comunidade".
- **Formato:** o sobrevivente do canal fala direto com a câmera num espaço vazio; ao lado, um **telão 3D** com a tela real do site rolando.
  Ele reage, demonstra (rádio = chat, prancheta = comunidade, lápis = tierlist) e um zumbi invade os takes como piada recorrente.
- **Gancho:** perda concreta + identificação ("Morreu sozinho de novo, né?"), regra de `canal/regras-conteudo-redes.md`.
- **Fecho:** pedido de envio ("manda pra quem joga com você"), o que mais gera alcance.
- **Sem fato do jogo:** nada de número ou regra do jogo; só o que o site tem (`plataforma/site.md`). `fatos: []`.

## 2. Como vai ser feito (custo zero)
| etapa | como | custo |
|---|---|---|
| personagem | `PZ.SOBREVIVENTE` (jaqueta verde, sem mochila), clipes aprovados: `s_idle`, `s_thumbsup`, `s_holding`, `s_shove`, `s_read`, `s_painhead`, `s_stretch`, `s_making`, `s_lookright`, `s_lookup` | 0 (catálogo) |
| zumbi da piada | `zumbi.03` com `z_walk`, `z_shovefall`, `z_getup`, `z_idle` | 0 |
| objetos | `objeto.walkietalkieusarmy`, `objeto.clipboard`, `objeto.pencil` | 0 |
| efeitos | `efeito.swoosh`, `puff`, `burst`, `shake` | 0 |
| cenário | ferro-velho do jogo no fim da tarde, um ângulo por plano (Jose 15/12; trocou o espaço vazio): `especial-site-luz.md` | código pequeno, uma vez |
| telão | plano 3D com textura de vídeo (gravação do site), moldura escura, emite luz na cena | código pequeno, reaproveitável |
| telas do site | gravação rolando no celular (390×844 @2x), conta da equipe, sem usuário de terceiro na tela | 0 (base: `ferramentas/destaques/site.mjs`, falta o modo vídeo; rodar no PC do Jose: na nuvem o chat e o banco da comunidade não carregam) |
| câmera | `frente`, `rosto`, `fixo` (`projeto/cinema/cameras.js`); zoom de soco = `lente` [38,30] num plano curto | 0 |
| look | `por-do-sol` (era `neutro`; a luz da cena foi medida para ele) | 0 |
| legenda | `{"estilo": "linha"}`, medida no áudio | 0 |
| voz | rascunho: Qwen3-TTS com o timbre do Tygas, Piper sem GPU (`tts_rascunho.py`); final: ElevenLabs, só depois da prévia aprovada | 0 até a aprovação |
| render | `python cinema/pos.py epsite.plano.json --rascunho` (480p) no PC com GPU (Bruno); final 1080×1920 uma vez | 0 |

Arquivos (estrutura do `cinema-3d`): `projeto/epsite.plano.json` (planos e falas), `epsite.js` (mundo: vazio, telão, personagem, zumbi),
`epsite.cfg.js` + `epsite.html` (casca), `epsite.sfx.py` (sons do jogo no quadro de cada ação).

## 3. Ritmo (edição rápida)
- 24 takes em ~45 s: média de 1,9 s por take; nenhum passa de 3 s.
- Recursos de humor: corte seco na piada, zoom de soco, congela-quadro (takes 2 e 20), o zumbi que entra, cai, levanta e "vira amigo".
- Telão troca de tela por corte, nunca com fade lento. Modal entra na palavra (`canal/regras-de-cena.md` T3).

## 4. Decisões (ok do Jose em 15/12 nos 5 pontos; voz final Jhony Tygas, rascunho Piper)
1. **Telas do site no 3D.** `canal/video3d-pontos.json` (`camada_2d`): "só peças do jogo em 3D; a única camada 2D é a legenda".
   Proposta: a tela do site entra como **textura de um telão 3D da cena** (iluminado, com sombra, o personagem na frente dele),
   não como sobreposição 2D. Alternativa mais fiel ao jogo: a TV do jogo (`movel.appliances_television_01_0`) mostrando o site, só no take 4.
2. ~~Espaço vazio~~ → **ferro-velho no fim da tarde** (Jose 15/12, `especial-site-luz.md`). Antes: sem cenário do nicho (não existe cenário para "Comunidade"; o pedido foi vazio/cromakey).
3. **Voz:** Jhony Tygas (voz do canal) falando como o sobrevivente do canal. Alternativa: voz de curta nova (`canal/vozes.json`).
4. **Zumbi de piada:** empurrão, levanta e fica parado ao lado como "amigo". Humor, sem realismo.
5. **Telas com a conta da equipe** e mensagens combinadas no chat (público tem menores; nada de usuário real na tela).

## 5. Próximos passos (depois do ok)
1. Jose grava as 7 telas (`roteiros/curta-site.md`, "Telas a gravar").
2. Montar plano + mundo; conferir 1 quadro por plano (`__seek`).
3. Rascunho 480p com voz Piper (Bruno, GPU) → portões e revisores sem ERRO → voz ElevenLabs → final 1080×1920 + capa.

## 6. Rascunho 1 (15/12)
Feito: plano, mundo, voz Piper, trilha e rascunho 480p (ver `roteiros/curta-site.md`, "Rascunho 1"). Falta: telas do chat/perfil com dados reais (PC do Jose), voz ElevenLabs, final 1080×1920 (Bruno, GPU).

## 7. Rascunho 2 (15/12)
Personagem dinâmico, rosto falando (textura), gestos de conversa, toon force e câmeras novas (ver `roteiros/curta-site.md`, "Rascunho 2").
Rosto falando: **fácil e sem custo** — o jogo não tem mandíbula; a boca é pintada na textura do rosto a cada quadro, pelo volume da voz.
Limite: é boca de "boneco" (abre e fecha), não leitura labial por fonema. Depois da aprovação, rosto, conversa e braço elástico vão para `projeto/animacoes.js` (catálogo).
## 8. Rascunho 3 (16/12)
Chapolin no take do zumbi (ver `roteiros/curta-site.md`, "Rascunho 3"); vídeo passa de 59,9 s para 67,7 s.
Planos sem fala usam `"marca"` (chap1–chap3) no lugar de `"fala"`; fala com áudio pronto usa `"audio"` (`epsite.voz.py`) e `"de"`/`"ate"`
(boca e legenda só no trecho falado; `cinema/legendas.py` respeita `ate`). Sons de desenho: `TOON` no `epsite.sfx.py` (aevalsrc do ffmpeg).

## 9. Rascunho 4 (16/12)
Ajustes do Jose (ver `roteiros/curta-site.md`, "Rascunho 4"). Plano novo `vinh` (+2 s, sem fala); a marreta, o pião e os olhos de `cinema/toon.js`
(commit do PR) entram junto. Técnica no `epsite.js`: `olha()` (cabeça mira a câmera do plano), `MAO`/`maoAlvo`/`pegaMao` (mão fechada no cabo,
IK do `empunhar.js`), `OBJ_M` (rádio e megafone no mundo), `PERS`/`persiana()` (vinheta puxada), `CUBO` (zumbi prensado), `TRINCA` nova.
Legenda v7: `"legenda": {"estilo": "linha", "forte": {fs, bord, larg, realce}}` (sem `forte` o `linha` segue igual para os outros vídeos).

## 10. Rascunho 5 (16/12) — pedido do Jose
- 00:48: prancheta inclinada à frente do peito (mão esquerda) e lápis de ponta na folha (mão direita), riscando e descendo as linhas; olha a folha e volta pra câmera.
- 00:55: bloco prensado menor (50 cm) e com o corpo do zumbi do jogo dentro (tronco e cabeça em cima, tênis saindo pela frente); retalhos sem contorno.
- Efeitos novos do commit do Jose no render: tela quebrada que volta com linhas de pixel, cara triste (f12), cara brava (f20).
- Tempos: +0,15 s em f06, f19, f21, f22 e +0,1 s em f07 (fala colava na próxima); −0,25 s em f11 (silêncio). Total 70,15 s.

## 11. Rascunho 6 (16/12) — pedido do Jose
- 00:46–00:52: megafone com cotovelo baixo junto do corpo; prancheta e lápis entram junto com as mãos (antes flutuavam na troca); puf do saque menor (parecia um borrão branco na mão).
- Braço esticado (toon force): engrossa conforme estica, mão cresce na ponta, ondula de leve enquanto fica esticado.

## 12. Rascunho 7 (16/12) — pedido do Jose
- Braço esticado: fino (afina até 70%), mão só um pouco mais grossa que o braço.
- Sons: borracha ao esticar e ao voltar (6 vezes), risco do lápis (00:48), voz com filtro de rádio (f05, f07, f22) + chiado ao soltar o botão, voz de megafone (f17), fogo + capacete chacoalhando na cara brava (sai a chaleira/vapor), glitch da tela quebrada voltando.
- Trilha (só do jogo, cada bloco a -33 LUFS): tema PZ na abertura → silêncio no Chapolin → work_fast no tour → corta na vinheta → maybe_we_can_win_this na briga → corta seco no soco → tema volta no fim. Faixas ainda "a ouvir" em assets/music/aprovadas.json: aprovar ou trocar.

## 13. Rascunho 8 (16/12) — pedido do Jose
- Fim: "Tudo de graça, feito pela comunidade." / "Se te ajudou, deixa o like: é assim que o vídeo chega em outro sobrevivente." → só então o soco na tela (lente = f24 + 165 quadros).
- 00:18: aponta o zumbi com o braço do tamanho normal (sem esticar).
- 00:35: "Curtiu o post? Dá um Brabo: é o like daqui." (joinha e 👊 no "Brabo", f13 + 60).
- Palavras do site: "Na aba Comunidade", "Com conta própria: perfil com foto e avaliação…", "Na tierlist, cada um vota do S+ ao D", "Monta a sua tierlist e sugere".
- Tempos: planos depois de f10, f13, f14, f18, f19 empurrados para caber as falas novas; f24 puxado 0,6 s; fim 79,37 s.
- Som: cada efeito medido e posto no pico da camada de importância (A batida -7, B ação -13, C textura -19 dBFS antes da mix); sai o thump no meio do pedido de like.
- Música: o ganho final da mix subia a trilha para ~-22 LUFS; agora compensado (≈-33,5 LUFS no arquivo final) e abaixa ~3 dB sob a voz.
