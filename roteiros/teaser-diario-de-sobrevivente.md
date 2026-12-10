---
ep: teaser
tema: anúncio do canal (suspense, 1ª pessoa)
responsavel: jose
status: final
nicho: teaser (cenários quarto e rua, aprovados pelo Jose em 10/12)
fatos: []
abertura: nenhuma (Jose, 10/12: teaser sem abertura padrão)
---

# Teaser: "Diário de sobrevivente"

Teaser de anúncio do canal, em primeira pessoa. Duração-alvo: cerca de 35 s (duração não é regra).
Tom: silêncio, respiração e uma voz cansada lendo o diário. Nenhum zumbi aparece inteiro antes do final.

Todos os elementos vêm do catálogo (`projeto/catalogo/catalogo.json`).
Na Central, só `zumbi.*` e `animal.*` estão **aprovados**. Os demais estão **a revisar** (ver a seção "Status" no fim).

---

## Roteiro

| # | Tempo | Imagem (1ª pessoa) | Som | Narração (off) |
|---|---|---|---|---|
| 1 | 0–4 s | Tela preta. Um isqueiro acende e o cone de luz abre num `cenario.quarto` escuro. | `som.personagem_player_use_lighter_01_ogg`, `som.ambiente_e_clima_ambientinsidewindrain_ogg` baixo | — |
| 2 | 4–9 s | As mãos (`animacao.s_read` + `objeto.w_bookhand`) abrem o diário à luz do isqueiro. | `som.jogo_b42_player_reading_book_open_01_ogg` | "Dia 1. Tranquei a porta. Disseram no rádio que era só uma gripe." |
| 3 | 9–14 s | A câmera levanta e olha a janela pregada com `objeto.itPlanks`. Uma sombra passa lá fora. | `som.jogo_b42_player_reading_book_page_flip_01_ogg`, `som.zumbis_zombie_footstep_m_01_wav` | "Dia 7. A comida acaba amanhã. Eles andam devagar… mas nunca param." |
| 4 | 14–19 s | Página virada. Plano do chão: `animacao.ep.pocaSangue` cresce perto da porta e `objeto.bag_hiking` está largada. | page flip, `som.personagem_heart_wav` entra | "Dia 15. O Mike não voltou. Deixei a mochila dele na porta. Não consigo jogar fora." |
| 5 | 19–25 s | De longe vem o ruído do helicóptero. A câmera corre até a janela (`animacao.s_walk` para `s_lookleft`), com `efeito.shake` leve. | `som.gerador_e_helicoptero_chopper1_ogg` crescendo, `som.personagem_male_heavybreathpanic_wav` | "Dia 23. Ouvi o helicóptero." |
| 6 | 25–30 s | Pela fresta entre as tábuas, a rua (`cenario.rua`) está cheia: `zumbi.00`–`zumbi.15` em `animacao.z_walk`/`z_walk3`, todos virados para a casa. | O helicóptero some, entra `som.zumbis_zombieambient1_ogg` em massa | "…e eles também ouviram." |
| 7 | 30–33 s | Corte para dentro: a porta treme (`animacao.z_doorbang`) e o diário cai no chão (`objeto.w_book`), aberto numa página em branco. | `som.jogo_b42_object_barricade_plank_hit_01_ogg` ×3, `som.portas_e_janelas_wooddoorcreaks_ogg` | — |
| 8 | 33–36 s | Preto. Texto: **"Quanto tempo você duraria?"** e depois o logo do Manual Zomboid. | silêncio, um último `plank_break_01` | — |

### Regras de execução
- **Andar fluido** na câmera em primeira pessoa (passos 3 e 5); nada de teleporte entre planos.
- **Objetos com identidade**: diário, tábuas, mochila e sangue aparecem em cena, e não só na narração.
- **Luz**: `clima.coneLuz` + `clima.luzInterior` baixa. O quarto fica escuro e só o isqueiro ilumina.
- A horda (passo 6) é o único momento com zumbis inteiros na tela.

---

## O que o cenário pede

### Já existe no catálogo
| Necessidade | Item |
|---|---|
| Quarto / interior | `cenario.quarto` (definido pelo Jose) |
| Rua para a horda | `cenario.rua` (definido pelo Jose) |
| Diário na mão / no chão | `objeto.w_bookhand`, `objeto.w_book` |
| Barricada na janela | `objeto.itPlanks` (+ `objeto.itNails` como detalhe) |
| Mochila do companheiro | `objeto.bag_hiking` |
| Colchão no canto do quarto | `objeto.COLCHAO` |
| Sangue no chão | `animacao.ep.pocaSangue` |
| Luz do isqueiro | `clima.coneLuz`, `clima.luzInterior` |
| Chuva lá fora | `clima.rain`, `clima.pocas` |
| Zumbis | `zumbi.00`–`zumbi.15` (aprovados) com `z_walk`, `z_walk3`, `z_idle`, `z_doorbang` |
| Sobrevivente | `animacao.s_read`, `s_walk`, `s_lookleft`, `s_breath` |
| Todos os sons da tabela | presentes no catálogo |

### Precisa construir (novos: avisar o Jose)
1. **Página do diário em close**: uma textura de papel com a escrita à mão dos "Dia 1/7/15/23", em overlay sobre o `w_bookhand`. O catálogo não tem tela nem efeito de página escrita.
2. **Página arrancada / página em branco** do passo 7: uma variação do mesmo overlay.
3. **Janela com fresta entre tábuas**: um enquadramento (máscara) que recorta a rua pelas tábuas. Hoje `itPlanks` existe só como objeto solto, sem a composição de barricada na janela.
4. **Câmera em primeira pessoa com isqueiro na mão**: não existe item de isqueiro (só o som). A opção é mostrar só o cone de luz, sem o modelo.
5. **Cartela final** "Quanto tempo você duraria?" + logo.

---

## Status no catálogo
- Aprovados: `zumbi.*`, `animal.*`.
- A revisar: todos os outros itens citados (cenários, objetos, sons, animações de sobrevivente, clima).
  É preciso aprovar na Central antes de renderizar, ou aceitar que o teaser use itens "a revisar".

---

## Narração (ElevenLabs) — v7, 10/12

Voz Jhony Tygas – Natural Mature · Eleven v4 · velocidade 1.00 · estabilidade 45 · similaridade 75. Gerar cada fala separada e encaixar no tempo abaixo (planos de `projeto/epdiario.cfg.js`).

| tempo | plano | fala |
|---|---|---|
| 0,6 s | isqueiro acende | [tired] Dia trinta e quatro. |
| 3,3 s | o diário | [quietly] Ainda escrevo... pra lembrar que eu sou gente. |
| 6,4 s | a mochila | A comida acabou ontem. [pause] E eles... estão cada vez mais perto. |
| 10,0 s | a horda | [tense] A cidade inteira acordou. |
| 13,6 s | escondido | [whispers] Não respira. Não faz barulho. |
| 16–18,5 s | a porta | (sem fala: só as pancadas) |
| 18,7 s | título no preto | [slow, low] Quanto tempo... você duraria? |
| 20,5–23,5 s | o quarto depois | (sem fala) |
| 24,5 s | logo do canal | Novidades em breve. [pause] No canal. |
