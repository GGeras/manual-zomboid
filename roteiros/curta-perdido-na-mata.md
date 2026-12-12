---
ep: perdido
tema: curta cinematográfico — perdido na mata, na chuva, com zumbis seguindo
responsavel: bruno
status: rascunho
nicho: Mata e sobrevivência
camera: cinematografica (mapa por cima, 3ª pessoa e 1ª pessoa)
fatos: []
abertura: nenhuma (Bruno, 12/12)
---

# Curta: "Perdido na mata"

Curta em 3D, 37 s, com o **pensamento dele em off**. Tom: cansaço, tristeza e desespero. Nenhum fato do jogo é dito.
Tudo vem do catálogo e do jogo. Arquivos: `projeto/epperdido.html`, `.cfg.js`, `.js` (cena) e `.sfx.py` (trilha).

A cena é **uma linha do tempo contínua**: ele e os zumbis se movem no mundo o tempo todo, e cada plano só escolhe a câmera.
Assim o "jogo de câmeras" (mapa → 3ª pessoa → 1ª pessoa) não teleporta ninguém.

## Roteiro

Visual dele neste curta: **barba cerrada e cabelo médio** (malhas do jogo `Bob_Beard_Full` e `Bob_Hair_Grungey`, textura `F_Hair_White` no castanho escuro): muito tempo no apocalipse. Neblina no mundo todo (névoa a partir do assunto do plano + bruma baixa no chão). Zumbis em **2 grupos** (4 e 3) + **3 soltos**.

| # | Tempo | Câmera | Imagem | Pensamento dele (off) | Som |
|---|---|---|---|---|---|
| 0 | 0–3,8 s | **Mapa, por cima** (desce até ele) | Clareira na neblina, chuva. Ele sentado no meio; os grupos saindo das árvores. | "Que dia é hoje?" … "Terça?" | chuva, vento nas copas, gemido longe |
| 1 | 3,8–7,3 s | **3ª pessoa**, baixa, de lado | Sentado, cabeça baixa, barba molhada. | "Cadê a estrada?" | tosse abafada, suspiro |
| 2 | 7,3–11,7 s | **1ª pessoa**, sentado | Olha para a esquerda, para a direita… só árvore. | "Já passei aqui." … "Ou não?" | tremendo de frio |
| 3 | 11,7–15,6 s | **Por cima do ombro de um zumbi solto** | Ele sentado na neblina; um grupo atrás dele. | "Eles não cansam." | gemidos do grupo, passos |
| 4 | 15,6–19,4 s | **3ª pessoa**, baixa, de frente | Levanta devagar; relâmpago; olha para trás. | "Levanta." … "Levanta!" | gemido de esforço, trovão no clarão, fôlego |
| 5 | 19,4–22,6 s | **1ª pessoa** andando | Peito, mão e botas no quadro, entrando na mata. | "Um passo." … "Outro." | passos na grama, poça |
| 6 | 22,6–27 s | **Mapa, por cima** | Ele entra na mata; os grupos e os soltos atrás. | "Não para." … "Não para..." | grito longe, zumbi mais perto |
| 7 | 27–31,8 s | **3ª pessoa** de frente (tremida) | Mãos na cabeça; zumbis aparecem atrás dele. | "Cala a boca." … "Cala a boca!" … "Tão aqui dentro." | zumbido da loucura, pânico, coração |
| 8 | 31,8–37 s | **Mapa** subindo | Ele some na mata fechada; preto. | "Ninguém vem." … "Ninguém." | grupo atrás, trovão rolando |

## Prompt para o ElevenLabs (pensamento dele)

Configuração: voz **Jhony Tygas – Natural Mature** · modelo **Eleven v4** · velocidade **1.00** · estabilidade **45** · similaridade **75**. Não clonar.
Gerar **uma fala por vez** (17 arquivos), salvar como `projeto/out/perdido-voz/N.wav` e rodar `python epperdido.sfx.py` (o script corta o silêncio do começo).

Direção (colar antes de cada fala, ou usar como descrição do estilo):
> Pensamento interno de um homem sozinho há meses no apocalipse, molhado de chuva, exausto e perdendo a cabeça. Voz baixa, rouca, quase sussurrada, perto do microfone. Frases curtas, sem atuação de teatro. Confuso, desconfiado de si mesmo.

| N | fala | como |
|---|---|---|
| 0 | Que dia é hoje? | baixo, perdido |
| 1 | Terça? | dúvida, quase rindo de si |
| 2 | Cadê a estrada? | cansado |
| 3 | Já passei aqui. | constatando |
| 4 | Ou não? | sussurro |
| 5 | Eles não cansam. | seco, amargo |
| 6 | Levanta. | para si, baixo |
| 7 | Levanta! | mais forte, raiva |
| 8 | Um passo. | respirando |
| 9 | Outro. | respirando |
| 10 | Não para. | firme |
| 11 | Não para... | sussurro, quase chorando |
| 12 | Cala a boca. | entre dentes |
| 13 | Cala a boca! | grito contido, desesperado |
| 14 | Tão aqui dentro. | sussurro, com medo |
| 15 | Ninguém vem. | vazio |
| 16 | Ninguém. | quase sem voz |

Hoje está a voz provisória (Piper).

## Itens usados (catálogo, conferido em 12/12)

| Necessidade | Item | Status na Central |
|---|---|---|
| Cenário | `cenario.floresta` (nicho Mata e sobrevivência), modo 1ª pessoa (`modoFP`) | a revisar |
| Chuva | `clima.rain` | aprovado |
| Sobrevivente com a mochila do jogo | `personagem.sobrevivente` (`PZ.SOBREVIVENTE`, mochila `bighikingbaggreen`) | a revisar |
| Zumbis | `zumbi.00`–`zumbi.09` com `animacao.z_walk`, `z_walk2`, `z_walk3` (passo = distância andada ÷ passo do clipe: sem deslizar nem andar parado) | aprovados |
| Sentado / levantar | `animacao.s_sitground`, `animacao.s_sitground_in` (tocado ao contrário) | aprovados |
| Cansado / andando devagar | `animacao.s_breath`, `animacao.s_walkslow` (60%, pé plantado: 0,83 m/s) | aprovados |
| Mãos na cabeça | `animacao.s_painhead` | aprovado |
| Sons | `som.ambiente_e_clima_ambientoutsideheavyrain_ogg`, `som.agricultura_e_pesca_ambientoutsidelightrainwoods_ogg`, `som.jogo_b42_world_ext_os_thunder_distant_01_ogg`, `som.ambiente_e_clima_thunder1_wav`, `som.ambiente_e_clima_rumblethunder1_wav`, `som.personagem_bh_maleplayer_subtlesadsigh_01_ogg`/`_02_ogg`, `som.personagem_male_outofbreath_01_wav`, `som.personagem_male_heavybreathpanic_wav`, `som.personagem_heart_wav`, `som.personagem_pz_grassfoot_01_wav`, `som.ambiente_e_clima_insanityambient_wav`, `som.zumbis_zombieambient1_ogg`, `som.zumbis_zombie_footstep_m_01_wav`/`_02_wav`, `som.jogo_b42_zombie_vocal_b_aggro_v2_01/03/05_ogg` | a revisar |
| Música | `assets/music/CreepyAmbient.ogg` (a mesma do teaser), -33 LUFS | — |

Nada novo foi criado: só itens e APIs que já existem (`floresta`, `rain`, `raio`, `livre`, `fpCamera`, clipes do jogo).

## Regras aplicadas
- Luz de chuva definida uma vez e constante; só o relâmpago do plano 4 pisca (luz do mundo, sem camada 2D).
- Sem filtro de cor global; acabamento único: grão + vinheta + desfoque leve.
- Personagem e zumbis integrados (brilho próprio 0,035 / 0,07, sombra de contato suave).
- 1ª pessoa sempre com parte do corpo no quadro (mão/joelho sentado; botas andando).
- Tremor só no plano de medo (7).
- Câmera nunca dentro do mato: sprite colado na câmera ou na linha até ele sai do quadro.
- Transições entre animações misturadas (sem tranco); zumbis sempre andando, em grupos (4 e 3) e 3 soltos, a 3,5–7 m dele.
- Neblina sempre a partir do assunto do plano (ele nítido, o fundo some); bruma baixa some perto da câmera e dele.
- Trilha estável: base de chuva/vento/gemidos no mesmo nível o vídeo todo; variação de volume 3,5 LU.
- Som no quadro da ação: trovão no clarão, passos no ritmo do `s_walkslow`; efeitos abaixam sob a voz; volume final -16 LUFS, pico -1,5 dBTP, música -33 LUFS.

## Para o Jose decidir
1. Itens **a revisar** usados: o Bruno pediu para seguir com o que existe (12/12).
2. Cartela final: hoje termina no preto.
3. Voz: trocar a provisória (Piper) pelo ElevenLabs com as falas acima.
