---
ep: 39
tema: Couro
responsavel: jose
status: rascunho
build: B42.22
fatos: [cou-so-gancho, cou-cadeia, cou-estacoes, cou-raspadeira, cou-raspadeira-fazer, cou-cerebro, cou-mistura, cou-curtimento, cou-secar, cou-secar-prazo, cou-tiras, cou-saco, cou-jaqueta, cou-mochila]
video: cenas v1 em projeto/ep39.* (06/12); voz provisória pelo previa.bat; sem prévia, sem capa
---

# EP 39 — Couro · ROTEIRO DE CENAS v1 (rascunho, 06/12/2026)

**Ideia-guia:** do animal à mochila: o couro é uma linha de produção com 4 etapas e 3 estações.
**Gancho:** perda concreta (`cou-so-gancho`): esquartejou no chão, perdeu o couro.
**Números:** só os de `info-validada/couro.md` (7 dias a 20 °C; tiras 25/12/6; Costura 1/4/5). Nada fora da tabela.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `fazenda()` (aprovado/travado no que já existe), área ao lado do celeiro para as 3 estações; cena 9 em `casaDentro()`. Não trocar cenário.
**Luz:** `window.EP.luz = { padrao: 'exterior-dia', 9: 'interior-tarde', 7: 'chuva' }`.
**Estrutura:** gancho (0) · cadeia (1) · estações (2) · raspar (3–4) · cérebro e curtir (5–6) · secar (7) · tiras e peças (8–9) · fecho (10).

## Cenas (v2, 06/12: takes com elementos do jogo; o v1 era só personagem parado + ícones)

**Pátio do couro** ao lado da trilha da `fazenda()`, 4 estações em fila (sprites ORIGINAIS do jogo, extraídos de `Tiles2x.pack`): gancho de açougueiro `crafted_04_120` · cavalete `crafted_05_76` (SofteningBeam, "Cavalete para Amaciar Couro") · balde de curtir `crafted_05_73` (TanninBarrel) · suporte de secagem pequeno `crafted_05_74` + couro esticado `crafted_05_132`.
**Animal:** vaca do jogo (`A_cow`): `Cow_Dead` (no chão) e `Cow_OnHook` (pendurada). **Personagem:** `Bob_IdleMaking` (raspar/descarnar/cortar), `Bob_IdleTanningBucket` (curtir), `Bob_IdleCraftTyingMid` (pendurar no suporte), `s_lootlow` (esquartejar no chão).

| # | Fala | TAKE | Fatos |
|---|---|---|---|
| 0 | Esquartejou o animal no chão? Perdeu o couro. | Vaca morta no chão, ele agachado esquartejando, sangue; o gancho vazio ao fundo; chip PELE ✗ | cou-so-gancho |
| 1 | A pele só sai no gancho. Daí são quatro passos… | Vaca pendurada no gancho; ele tira a pele e ANDA pelas estações: gancho → cavalete → balde → suporte, com a pele na mão (ícone) mudando de estado; chips dos 4 passos | cou-so-gancho, cou-cadeia |
| 2 | Cada passo tem sua estação… | Câmera percorre cavalete → balde de curtir → suporte, um chip em cada, no instante da palavra | cou-estacoes |
| 3 | No cavalete, a raspadeira tira a carne e depois o pelo. E ela gasta. | Ele raspando no cavalete (Making), raspadeira na mão, poeira de pelo; pele com pelo → bruta | cou-raspadeira |
| 4 | A de osso sai com Entalhe dois… | Ele entalhando osso + faca; a raspadeira de osso nasce (brilho) | cou-raspadeira-fazer |
| 5 | Para curtir, precisa de cérebro… | Cabeça da vaca pendurada no gancho; ele descarna: crânio + cérebro; cabeça podre com ✗ | cou-cerebro |
| 6 | Cérebro numa tigela com água vira a mistura… | Ele mexendo o balde de curtir (TanningBucket): água + cérebro → mistura; sai o couro curtido e a tigela vazia | cou-mistura, cou-curtimento |
| 7 | Molhado não serve. Pendura no suporte… | Ele pendura o couro no suporte de secagem (Tying); couro esticado aparece; passa o tempo; vem a chuva (SECAGEM PARADA) | cou-secar, cou-secar-prazo |
| 8 | Seco, vira tiras… | Ao lado do suporte, couro seco + tesoura → pilha de tiras; cartões 25 · 12 · 6 | cou-tiras |
| 9 | E as peças… | Interior (`casaDentro()`): três cartões Saco · Jaqueta · Mochila + chip de Costura | cou-saco, cou-jaqueta, cou-mochila |
| 10 | Qual peça você faria primeiro? | Os três itens lado a lado; COMENTA AÍ | cou-saco |

## Elementos NOVOS no repo (avisar o Jose; ainda sem aprovação no catálogo)
- Tiles: `crafted_04_120`, `crafted_05_73/74/75/76/77`, `crafted_05_108-111`, `crafted_05_128/129/132/133` (+ `meta.js` regerado).
- Animações do jogo: `cow_dead`, `cow_onhook` (assets/animais.js); `s_making`, `s_tanbucket`, `s_takerack`, `s_tying` (assets/pz/models.js).
- Tela do jogo: sem print de receita de couro em `referencias/telas-do-jogo/` → só cartões e chips.
- Reserva (não usados): `cou-tamanhos`, `cou-luvas-calca`.

**Capa (proposta):** SEM GANCHO / SEM COURO · selo B42. Só no render final.
