---
ep: perdido
tema: curta cinematográfico — perdido na mata, na chuva, com zumbis seguindo
responsavel: bruno
status: rascunho
nicho: Mata e sobrevivência
camera: cinematografica (mapa por cima, 3ª pessoa e 1ª pessoa)
fatos: []
abertura: nenhuma (como o teaser; confirmar com o Jose)
---

# Curta: "Perdido na mata"

Curta em 3D, sem narração, cerca de 32 s. Tom: cansaço, tristeza e desespero. Nenhum fato do jogo é dito: só imagem e som.
Tudo vem do catálogo e do jogo. Arquivos: `projeto/epperdido.html`, `.cfg.js`, `.js` (cena) e `.sfx.py` (trilha).

A cena é **uma linha do tempo contínua**: ele e os zumbis se movem no mundo o tempo todo, e cada plano só escolhe a câmera.
Assim o "jogo de câmeras" (mapa → 3ª pessoa → 1ª pessoa) não teleporta ninguém.

## Roteiro

| # | Tempo | Câmera | Imagem | Som |
|---|---|---|---|---|
| 0 | 0–3,5 s | **Mapa, por cima** (desce devagar) | Clareira na mata, chuva forte. Ele pequeno, sentado no meio. Nas bordas, os zumbis saem das árvores. | chuva forte + chuva na mata, trovão longe |
| 1 | 3,5–7 s | **3ª pessoa**, baixa, de lado | Sentado no chão, cabeça baixa, a chuva caindo nele. | suspiro triste |
| 2 | 7–10,5 s | **1ª pessoa**, sentado | Olha para a esquerda, para a direita… só árvore. A mão e o joelho no quadro. | outro suspiro |
| 3 | 10,5–14 s | **Pelos zumbis** (por trás do ombro de um) | Ele ao fundo, sentado, de costas. Os zumbis andando devagar entre as árvores. | gemidos e passos longe |
| 4 | 14–17,5 s | **3ª pessoa**, baixa, de frente | Ele se levanta devagar, cansado. Relâmpago e trovão. Os zumbis atrás dele. | fôlego curto, trovão no quadro do clarão |
| 5 | 17,5–21 s | **1ª pessoa** andando | Cabeça baixa, as botas no quadro, entrando na mata. | passos na grama |
| 6 | 21–24,5 s | **Mapa, por cima** | Ele entra na mata; os zumbis vêm atrás, em leque, devagar. | gemido mais perto, passos |
| 7 | 24,5–28 s | **3ª pessoa** de frente (tremida: medo) | Ele para e põe as mãos na cabeça. A câmera fecha nele. | coração, respiração de pânico, `insanityambient` |
| 8 | 28–32,6 s | **Mapa** subindo | Ele some entre as árvores, os zumbis atrás; tudo vai para o preto. | trovão rolando até o preto |

## Itens usados (catálogo, conferido em 12/12)

| Necessidade | Item | Status na Central |
|---|---|---|
| Cenário | `cenario.floresta` (nicho Mata e sobrevivência), modo 1ª pessoa (`modoFP`) | a revisar |
| Chuva | `clima.rain` | aprovado |
| Sobrevivente com a mochila do jogo | `personagem.sobrevivente` (`PZ.SOBREVIVENTE`, mochila `bighikingbaggreen`) | a revisar |
| Zumbis | `zumbi.00`–`zumbi.06` com `animacao.z_walk`, `z_walk2`, `z_walk4` | aprovados |
| Sentado / levantar | `animacao.s_sitground`, `animacao.s_sitground_in` (tocado ao contrário) | aprovados |
| Cansado / andando devagar | `animacao.s_breath`, `animacao.s_walkslow` | aprovados |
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
- Som no quadro da ação: trovão no clarão, passos no ritmo do `s_walkslow`; volume final -16 LUFS, pico -1,5 dBTP, música -33 LUFS.

## Para o Jose decidir
1. Itens **a revisar** usados (cenário, sobrevivente, sons): aprovar na Central antes do final, ou aceitar como no teaser.
2. **Abertura**: sem a abertura padrão (como o teaser) ou com o take do zumbi?
3. **Cartela final**: hoje termina no preto. Logo do canal / frase no fim?
