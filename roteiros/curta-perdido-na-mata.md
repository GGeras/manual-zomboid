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

Visual dele neste curta (**foge da regra 3: publicar só com o ok do Jose**): roupa de sobrevivente com peças do jogo — coturno (`Shoes_ArmyBoots`), camisa xadrez vermelha (`Shirt_Lumberjack`), calça camuflada (`Trousers_CamoGreen`), colar com cruz (`Necklace_Crucifix`), bandagem com sangue no antebraço (`Bandage_LeftLowerArm_Blood`), mochila do canal; tudo sujo, rasgado e com sangue (`BloodOverlay` + máscaras `BloodMask*`/`HoleTextures` do jogo); **barba cerrada e cabelo médio** (malhas do jogo `Bob_Beard_Full` e `Bob_Hair_Grungey`, textura `F_Hair_White` no castanho escuro): muito tempo no apocalipse. Neblina no mundo todo (névoa a partir do assunto do plano + bruma baixa no chão). Zumbis em **2 grupos** (4 e 3) + **3 soltos**.

| # | Tempo | Câmera | Imagem | Pensamento dele (off) | Som |
|---|---|---|---|---|---|
| 0 | 0–3,8 s | **Mapa, por cima** (desce até ele) | Clareira na neblina forte, chuva. Ele sentado no meio; os grupos saindo das árvores. | "Quantos dias...?" … "Já nem sei." | chuva, vento, gemido longe |
| 1 | 3,8–7,3 s | **3ª pessoa**, baixa, de lado | Sentado, cabeça baixa, rosto sujo. | "Era só seguir a estrada." | tosse abafada, suspiro |
| 2 | 7,3–11,7 s | **1ª pessoa**, sentado | Olha para a esquerda, para a direita… só mato. | "Esquerda... direita..." … "Já passei aqui." | tremendo de frio |
| 3 | 11,7–15,6 s | **Por cima do ombro de um zumbi solto** | Ele sentado na neblina; um grupo atrás. | "Eles não cansam." … "Eu canso." | gemidos, passos |
| 4 | 15,6–19,4 s | **3ª pessoa**, baixa, de frente | Levanta devagar (pés plantados); clarão fraco; olha para trás. | "Levanta." … "Levanta, droga!" | esforço, trovão longe, fôlego |
| 5 | 19,4–22,9 s | **3ª pessoa, close no rosto** | Leva o cigarro à boca com a esquerda; a direita tira o Zippo do bolso (objeto.zippoground), acende — a chama ilumina o rosto —, desce e guarda o Zippo; solta a fumaça. | "Último." | isqueiro no quadro da chama, tosse abafada |
| 6 | 22,9–26,1 s | **1ª pessoa** andando | Peito, mão e botas, fumaça do cigarro, entrando na mata. | "Que se dane." … "Um passo." … "Depois outro." | passos, poça |
| 7 | 26,1–30,5 s | **Mapa, por cima** | Ele entra na mata fumando; os grupos atrás. | "Se eu parar..." … "eles me alcançam." | zumbis mais perto |
| 8 | 30,5–35,3 s | **3ª pessoa** de frente (tremida) | **Trovão forte com clarão rápido**; mãos na cabeça, cigarro na boca; zumbis atrás. | "Cala a boca." … "Cala a boca!" … "Eu tô ficando louco." | trovão, zumbido da loucura, coração |
| 9 | 35,3–40,5 s | **Mapa** subindo | Ele some na mata fechada; preto. | "Ninguém." | grupo atrás, trovão rolando |

## Prompt para o ElevenLabs (pensamento dele)

Roteiro mesclado (12/12): a frase inteira de cada plano, quebrada em pensamentos soltos. 18 falas → `projeto/out/perdido-voz/0.wav` … `17.wav` (ou um arquivo só, que o Claude corta nas pausas).
Voz do canal (regra): Jhony Tygas – Natural Mature · Eleven v4 · velocidade 1.00 · similaridade 75. **Estilo para este curta:** estabilidade **30** (mais emoção e variação; a 45 a voz ficou "narrador").

Direção:
> Não é narração. É um homem falando sozinho, baixo, para si mesmo, rouco e sem fôlego, há meses sem ver ninguém. Pausas longas, frases que morrem no fim, respiração audível. Nada de voz de locutor.

| N | fala | como |
|---|---|---|
| 0 | Quantos dias...? | baixo, perdido, quase sussurro |
| 1 | Já nem sei. | sem força, morrendo no fim |
| 2 | Era só seguir a estrada. | cansado, com raiva de si |
| 3 | Esquerda... direita... | olhando em volta, devagar |
| 4 | Já passei aqui. | percebendo, com medo |
| 5 | Eles não cansam. | seco, amargo |
| 6 | Eu canso. | quase rindo, triste |
| 7 | Levanta. | baixo, para si |
| 8 | Levanta, droga! | raiva, esforço |
| 9 | Um passo. | respirando pesado |
| 10 | Depois outro. | respirando pesado |
| 11 | Se eu parar... | baixo, firme |
| 12 | eles me alcançam. | sussurro, medo |
| 13 | Cala a boca. | entre dentes |
| 14 | Cala a boca! | grito contido, desesperado |
| 15 | Eu tô ficando louco. | voz quebrando, quase chorando |
| 16 | Ninguém vem me buscar. | vazio |
| 17 | Ninguém. | quase sem voz |

**v11 (13/12): diálogo com a outra voz.** Rodada A (ele, as 19 falas acima, sem a numeração antiga) e Rodada B (a outra voz, mesma Lax Whisper, estabilidade 20: calma, colada no ouvido, provoca e termina as frases dele). v13: ficam 24 falas (saíram Sabe sim · Já passei aqui · Três vezes · Errado. Os dois. · Eles não cansam · Pra quê? · Levanta, droga! · Que se dane · Depois outro · Eles tão logo ali · Ninguém vem me buscar · Ninguém · riso) para os pensamentos terem pausa. Arquivos cortados em `projeto/out/perdido-voz2/a0…a18.wav` e `b0…b15.wav`; tempos em `epperdido.sfx.py` (FALAS).

| outra voz (B) | responde a |
|---|---|
| Você sabe quantos. / Sabe sim. | Quantos dias...? / Já nem sei. |
| E você saiu dela. | Era só seguir a estrada. |
| Errado. Os dois. / Três vezes. | Esquerda... direita... / Já passei aqui. |
| Então fica... descansa. / Pra quê? | Eu canso. / Levanta. |
| Faz durar. | Último. (depois de acender) |
| Mais um. | Um passo. |
| ...eles te alcançam. / Eles tão logo ali. | Se eu parar... |
| Você ouviu eles. / Eu sou você. / Ficando? | Cala a boca. / Cala a boca! / Eu tô ficando louco. |
| Eu tô aqui. / (riso baixo) | Ninguém vem me buscar. / Ninguém. |

Voz atual (12/12): ElevenLabs **Lax Whisper**, mixada **em dupla** (a mesma fala duas vezes ao mesmo tempo, a 2ª 1,5 semitom mais grave, abafada, 140 ms atrás e do outro lado: as duas vozes na cabeça dele; mix em −17 LUFS) (estabilidade 30, similaridade 75, v4), escolhida pelo Bruno — **não é a voz do canal (Jhony Tygas): precisa do ok do Jose**. A fala 18 ("Ninguém vem me buscar.") não veio na geração: gerar de novo só ela.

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

## Capa e publicação (proposta, 13/12 — publicar só com o ok do Jose)

**Capa:** `referencias/capas/finais/curta-perdido.jpg` (estilo 3D aprovado em 10/12). Cena dos 33,8 s re-renderizada com a brasa do cigarro no rosto
(`projeto/capas/perdido/cena.mjs`), duplo vermelho dele deslocado (a outra voz), título com a fala dela: **EU SOU / VOCÊ.**, linha "quantos dias…?",
"NOVO · CURTA EM 3D" e logo. Montagem: `projeto/capas/perdido/capa.html` → `node capas/capa1p/foto.mjs capas/perdido/capa.html saida.jpg`.

**Horário:** 18h30 (terça ou quarta), mesmo horário nas 3 redes.

**YouTube Shorts**
- Título: `Sozinho na mata com zumbis… e uma voz na cabeça | Curta 3D (B42)`
- Descrição:
  > Quantos dias…? Ele já nem sabe. Perdido na mata, na chuva, com os mortos atrás — e alguém respondendo dentro da cabeça dele.
  > Curta em 3D feito com modelos, sons e música do próprio Project Zomboid (Build 42).
  > Se inscreve pra ver os próximos curtas.
  > Jogo: https://projectzomboid.com
  > Canal de fã, sem ligação com a The Indie Stone.
  > #projectzomboid #zomboid #curta3d #zumbi #shorts

**Instagram Reels**
> Quantos dias você aguentaria sozinho na mata… antes de começar a ouvir outra voz?
> ▪ perdido na chuva, longe da estrada
> ▪ os mortos atrás, sem pressa
> ▪ uma voz que responde tudo o que ele pensa
> Curta em 3D com modelos, sons e música do próprio Project Zomboid (B42).
> E você: quantos dias aguentaria antes de ouvir a outra voz?
> Salva e manda pra quem joga com você.
> Canal de fã, sem ligação com a The Indie Stone.
> #projectzomboid #zomboid #pz #zumbi #curta3d #sobrevivencia #b42

**TikTok**
> Perdido na mata, os mortos atrás… e uma voz na cabeça. Quantos dias você aguentaria? #projectzomboid #zomboid #zumbi #curta3d

## Para o Jose decidir
1. Itens **a revisar** usados: o Bruno pediu para seguir com o que existe (12/12).
2. Cartela final: hoje termina no preto.
3. Voz: trocar a provisória (Piper) pelo ElevenLabs com as falas acima.
