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

| # | Tempo | Câmera | Imagem | Pensamento dele (off) | Som |
|---|---|---|---|---|---|
| 0 | 0–3,8 s | **Mapa, por cima** (desce até ele) | Clareira na mata, chuva forte. Ele pequeno, sentado no meio; os zumbis saindo das árvores. | "Quantos dias... eu já nem sei." | chuva forte + chuva na mata, trovão longe |
| 1 | 3,8–7,3 s | **3ª pessoa**, baixa, de lado | Sentado no chão, cabeça baixa, a chuva caindo nele. | "Era só seguir a estrada." | suspiro triste |
| 2 | 7,3–11,7 s | **1ª pessoa**, sentado | Olha para a esquerda, para a direita… só árvore. Mão e joelho no quadro. | "Esquerda... direita... é tudo igual." | suspiro |
| 3 | 11,7–15,6 s | **Pelos zumbis** (por trás do ombro de um) | Ele ao fundo, sentado; os zumbis andando devagar até ele. | "Eles não cansam. Eu canso." | gemidos e passos |
| 4 | 15,6–19,4 s | **3ª pessoa**, baixa, de frente | Ele se levanta devagar; relâmpago e trovão; olha para trás, para os zumbis. | "Levanta. Levanta, droga." | trovão no quadro do clarão, fôlego curto |
| 5 | 19,4–22,6 s | **1ª pessoa** andando | Peito, mão e botas no quadro, cabeça baixa, entrando na mata. | "Um passo. Depois outro." | passos na grama no ritmo do clipe |
| 6 | 22,6–27 s | **Mapa, por cima** | Ele entra na mata; os zumbis vêm atrás, em leque. | "Se eu parar... eles me alcançam." | gemido mais perto |
| 7 | 27–31,8 s | **3ª pessoa** de frente (tremida: medo) | Ele para e põe as mãos na cabeça; os zumbis aparecem atrás dele. A câmera fecha. | "Cala a boca. Cala a boca! Eu tô ficando louco..." | coração, respiração de pânico, `insanityambient` |
| 8 | 31,8–37 s | **Mapa** subindo | Ele volta a andar, olha para trás e some entre as árvores; tudo vai para o preto. | "Ninguém vem me buscar." | trovão rolando até o preto |

## Falas para o ElevenLabs (pensamento dele)

Voz Jhony Tygas – Natural Mature · Eleven v4 · velocidade 1.00 · estabilidade 45 · similaridade 75. **Uma fala por arquivo**, salvar como `projeto/out/perdido-voz/N.wav` (N = número abaixo) e rodar `python epperdido.sfx.py`. Hoje está a voz provisória (Piper).
Tom: voz baixa, cansada, quase sussurrada; pensamento, não diálogo. A 7 sobe e quebra no fim.

| N | plano | fala | máx. |
|---|---|---|---|
| 0 | 0 | Quantos dias... eu já nem sei. | 3 s |
| 1 | 1 | Era só seguir a estrada. | 2,6 s |
| 2 | 2 | Esquerda... direita... é tudo igual. | 3,8 s |
| 3 | 3 | Eles não cansam. Eu canso. | 3,4 s |
| 4 | 4 | Levanta. Levanta, droga. | 3,4 s |
| 5 | 5 | Um passo. Depois outro. | 2,8 s |
| 6 | 6 | Se eu parar... eles me alcançam. | 3,9 s |
| 7 | 7 | Cala a boca. Cala a boca! Eu tô ficando louco... | 4 s |
| 8 | 8 | Ninguém vem me buscar. | 3,5 s |

## Itens usados (catálogo, conferido em 12/12)

| Necessidade | Item | Status na Central |
|---|---|---|
| Cenário | `cenario.floresta` (nicho Mata e sobrevivência), modo 1ª pessoa (`modoFP`) | a revisar |
| Chuva | `clima.rain` | aprovado |
| Sobrevivente com a mochila do jogo | `personagem.sobrevivente` (`PZ.SOBREVIVENTE`, mochila `bighikingbaggreen`) | a revisar |
| Zumbis | `zumbi.00`–`zumbi.06` com `animacao.z_walk`, `z_walk2`, `z_walk3` (passo = distância andada ÷ passo do clipe: sem deslizar nem andar parado) | aprovados |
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
- Transições entre animações misturadas (sem tranco); zumbis sempre andando, a 4–6 m dele.
- Som no quadro da ação: trovão no clarão, passos no ritmo do `s_walkslow`; efeitos abaixam sob a voz; volume final -16 LUFS, pico -1,5 dBTP, música -33 LUFS.

## Para o Jose decidir
1. Itens **a revisar** usados: o Bruno pediu para seguir com o que existe (12/12).
2. Cartela final: hoje termina no preto.
3. Voz: trocar a provisória (Piper) pelo ElevenLabs com as falas acima.
