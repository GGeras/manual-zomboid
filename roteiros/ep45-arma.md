---
ep: 45
tema: Arma corpo a corpo
responsavel: bruno
status: rascunho
nicho: Forja e metal
build: B42.22
fatos: [armcc-desgaste-conta, arma-desgaste, arma-pe-de-cabra, armcc-cansaco, armcc-reparo, arma-machado-para-lenha, arma-machado-de-bombeiro, arma-marreta, arma-katana, arma-facao, armcc-duas-maos, armcc-forca, armcc-nivel-dano, armcc-velocidade, armcc-marreta-destruir]
video: rascunho v1 das cenas (12/12): ep45.cfg.js + ep45.js, voz provisória; aguarda prévia
---

# EP 45 — Arma corpo a corpo · ROTEIRO v1 (rascunho, 11/12/2026)

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** toda arma troca alguma coisa: durar, bater, cansar ou consertar. O peso da arma decide quanto você aguenta bater; a Marreta é para demolir.
**Gancho:** surpresa (`armcc-desgaste-conta`): o pé de cabra aguenta 1.050 golpes, a katana 150.
**Números:** só de `info-validada/arma-corpo-a-corpo.md` e `ficha-armas.md`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (aprovado): armas na bancada, na parede e encostadas; zumbis entram pelo portão para os testes de golpe. **Luz:** `interior-tarde` (luz da forja).
**Perfis:** durar (Pé de Cabra), bater (Machado para Lenha, Marreta), equilíbrio (Machado de Bombeiro), último recurso (Katana), uma mão (Facão).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão; corte: Pé de Cabra e Katana lado a lado na bancada, contadores 1.050 × 150 | O pé de cabra aguenta mil e cinquenta golpes. A katana, cento e cinquenta. | armcc-desgaste-conta |
| 1 | personagem bate num zumbi; barra de condição da arma desce um ponto | Toda arma gasta: a cada golpe que acerta, ela pode perder um ponto de condição. | arma-desgaste |
| 2 | cartão: condição × desgaste; chips "+ Manutenção" "+ nível da arma ÷ 2" | Quanto dura é a condição vezes o desgaste. Manutenção e o nível na arma aumentam isso. | armcc-desgaste-conta |
| 2b | as seis armas numa balança/linha com chip de peso (2 · 2 · 2 · 3 · 3 · 6); barra de fôlego descendo | Antes de tudo, o peso. Quanto mais leve a arma, mais golpes você dá antes de cansar. | armcc-cansaco, arma-pe-de-cabra, arma-katana, arma-facao, arma-machado-de-bombeiro, arma-machado-para-lenha, arma-marreta |
| 3 | Pé de Cabra encostado na bancada; personagem pega; chips "até 3 zumbis", "fôlego 2", "conserto ✗" | Pé de Cabra: dano médio, pega até três zumbis, cansa pouco e dura mais que tudo. Mas não tem conserto. | arma-pe-de-cabra, armcc-cansaco, armcc-reparo |
| 4 | Machado para Lenha cravado na tora; golpe em dois zumbis; chip "crítico 50%" | Machado para Lenha: o machado mais forte. Até três zumbis, e crítico de cinquenta por cento. | arma-machado-para-lenha |
| 5 | barra de fôlego: Lenha 9 × Bombeiro 3 | Só que cansa três vezes mais que o Machado de Bombeiro. | armcc-cansaco |
| 6 | Machado de Bombeiro na parede; fita isolante e cola na bancada; contador 455 | O de Bombeiro é o equilíbrio: bate bem, cansa pouco, conserta com fita ou cola, e dura quatrocentos e cinquenta e cinco golpes. | arma-machado-de-bombeiro, armcc-cansaco, armcc-reparo, armcc-desgaste-conta |
| 7 | Marreta no chão ao lado da bigorna; personagem levanta com esforço; chip "peso 6"; barra de fôlego 24 × 2 | Marreta: pesa seis, o triplo do pé de cabra. Cansa doze vezes mais por golpe. | arma-marreta, armcc-cansaco |
| 7b | personagem derruba a parede/porta trancada da oficina com a Marreta | O forte dela é outro: derrubar paredes, portas e barricadas. É assim que se entra em lugar fechado. | armcc-marreta-destruir |
| 8 | Katana sobre a bancada; chips "dano 8", "150", "conserto ✗", "afiar ✗" | Katana: o maior dano da lista. Só que dura cento e cinquenta golpes, e não conserta nem afia. | arma-katana, armcc-desgaste-conta, armcc-reparo |
| 9 | Facão na mão direita, lanterna na esquerda; pedra de afiar na bancada | Facão: uma mão só, dano dois a três, e dá para afiar. A outra mão fica livre. | arma-facao, armcc-reparo |
| 10 | personagem segura o Machado para Lenha com uma mão e um saco na outra; chips "−dano", "−23%" | E arma de duas mãos com a outra mão ocupada perde dano, bate vinte e três por cento mais devagar e cansa mais. | armcc-duas-maos |
| 11 | aba de habilidades: barra de Força 0 → 10; chip 0,75 → 1,25 | O personagem também conta. Força dez: vinte e cinco por cento a mais de dano. Força zero: vinte e cinco a menos. | armcc-forca |
| 12 | três cartões: Contundentes Longos · Machados · Lanças; chips nível 3 "+10%", nível 7 "+20%" | Em Contundentes Longos, Machados e Lanças, o nível três sobe o dano em dez por cento; o sete, em vinte. | armcc-nivel-dano |
| 13 | barra de velocidade de ataque subindo com o nível | E cada nível na arma deixa o golpe três por cento mais rápido. Aptidão Física, dois por nível. | armcc-velocidade |
| 14 | as seis armas em linha na bancada, personagem escolhe | Durar, bater ou cansar menos: qual você leva? Comenta. | — |

## Cenário e catálogo (itens apoiados, nunca flutuando)
- **Bancada da `oficinaMetal()`:** Pé de Cabra (`objeto.w_crowbar`) deitado, Katana (`objeto.katana`), Facão (`objeto.machete`), Fita Isolante, Cola, pedra de afiar (`objeto.whetstone`); peças forjadas do EP40 ao fundo (`objeto.katana_blade`, `objeto.machetebladeforged`, `objeto.fireaxe_head`, aprovados).
- **Parede/suporte:** Machado de Bombeiro (`objeto.w_axe`, aprovado), Taco de Beisebol (`objeto.w_bat`, aprovado).
- **Tora de lenha:** Machado para Lenha cravado (criar).
- **Chão, ao lado da bigorna:** Marreta (criar), com `som.combate_sledgehammer_wav` (a revisar) no golpe.
- **Na mão:** `PZ.attach(S, 'Bip01_Prop1', PZ.propMesh(...))` como no EP27; animações `acao.swing`, `acao.machadoNaMao`, `animacao.s_attackbat`/`s_idlebat` (aprovadas); pé de cabra com `animacao.s_crowbar_*` (a revisar).
- **Criar** (malhas `media/models_X/weapons` + textura do jogo): Machado para Lenha, Marreta.
- **Zumbis:** 2–3 entrando pelo portão da oficina para os golpes em grupo (cenas 4 e 7); ninguém atravessa a bancada (regra 4.11).

## Pendências
- Aba de habilidades (cena 11): sem print da B42 → barra simples (regra 4.1).
- Voz provisória (Piper) → prévia pelo `ferramentas\previa.bat 45`.
