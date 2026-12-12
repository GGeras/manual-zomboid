---
ep: 45
tema: Arma corpo a corpo
responsavel: bruno
status: rascunho
nicho: Forja e metal
build: B42.22
fatos: [armcc-desgaste-conta, arma-desgaste, armcc-desgaste-exemplos, armcc-cansaco, arma-pe-de-cabra, arma-katana, arma-facao, arma-machado-de-bombeiro, arma-machado-para-lenha, arma-marreta, armcc-reparo, armcc-multihit, armcc-multihit-dano, armcc-cabo-cabeca, armcc-troca-cabo, armcc-afiacao-dano, armcc-afiacao-perda, armcc-afiar, armcc-marreta-destruir, armcc-duas-maos, armcc-forca, armcc-dano-por-nivel, armcc-nivel-arma]
video: rascunho v3 das cenas (12/12): modais na fala, zumbis com causa e efeito, Facão na mão; voz provisória; aguarda prévia
---

# EP 45 — Arma corpo a corpo · ROTEIRO v2 (rascunho, 12/12/2026)

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** toda arma troca alguma coisa: durar, bater, cansar ou consertar. O peso da arma decide quanto você aguenta bater; a Marreta é para demolir.
**Gancho:** surpresa (`armcc-desgaste-conta`): o pé de cabra aguenta 1.050 golpes, a katana 150.
**Números:** só de `info-validada/arma-corpo-a-corpo.md` e `ficha-armas.md`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (aprovado): armas na bancada, na parede e encostadas; zumbis entram pelo lado aberto do pátio. **Luz:** `interior-tarde` (luz da forja).
**Perfis:** durar (Pé de Cabra), bater (Machado para Lenha, Marreta), equilíbrio (Machado de Bombeiro), último recurso (Katana), uma mão (Facão).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | abertura padrão; corte: Pé de Cabra e Katana lado a lado na bancada, contadores 1.050 × 150 | O pé de cabra aguenta mil e cinquenta golpes. A katana, cento e cinquenta. | armcc-desgaste-conta |
| 1 | personagem bate num zumbi; barra de condição da arma desce um ponto | Toda arma gasta: a cada golpe que acerta, ela pode perder um ponto de condição. | arma-desgaste |
| 2 | personagem treina na bancada; barra "Manutenção" 0 → 10 com contador do Pé de Cabra 1.050 → 1.095 → 1.125 → 1.200 | E Manutenção faz durar mais: com nível dez, o pé de cabra vai de mil e cinquenta para mil e duzentos golpes. | armcc-desgaste-exemplos |
| 2b | as seis armas em linha com chip de peso (2 · 2 · 2 · 3 · 3 · 6); barra de fôlego descendo | Agora o peso. Quanto mais leve a arma, mais golpes você dá antes de cansar. | armcc-cansaco, arma-pe-de-cabra, arma-katana, arma-facao, arma-machado-de-bombeiro, arma-machado-para-lenha, arma-marreta |
| 3 | personagem pega o Pé de Cabra; chips "fôlego 2", "conserto ✗" | Pé de Cabra: dano médio, cansa pouco e dura mais que tudo. Mas não tem conserto. | arma-pe-de-cabra, armcc-cansaco, armcc-reparo |
| 3b | golpe em dois zumbis; chip "Ataque Múltiplo: desligado"; 2º zumbi com "½ dano" | Acertar vários zumbis num golpe é opção da Sandbox, e vem desligada no Apocalipse. Ligada, o segundo zumbi leva metade do dano. | armcc-multihit, armcc-multihit-dano |
| 4 | Machado para Lenha sobre a tora; golpe; chip "crítico 50%" | Machado para Lenha: o machado mais forte, com crítico de cinquenta por cento. | arma-machado-para-lenha |
| 5 | barra de fôlego: Lenha 9 × Bombeiro 3 | Só que cansa três vezes mais que o Machado de Bombeiro. | armcc-cansaco |
| 6 | Machado de Bombeiro; Fita Isolante e Cola na bancada | O de Bombeiro é o equilíbrio: bate bem, cansa pouco e conserta com fita ou cola. | arma-machado-de-bombeiro, armcc-cansaco, armcc-reparo |
| 6b | dica do item: barras "Condição do Cabo" e "Condição da Cabeça"; cabo quebrado sai, cabeça vai num Cabo Grande novo | Machados e Marreta têm cabo e cabeça. Cabo quebrou? Monte a cabeça num Cabo Grande novo e a arma volta. | armcc-cabo-cabeca, armcc-troca-cabo |
| 6c | barra "fio" descendo; dano máximo 2 → 1,4; chip "crítico 0%" | E mantenha afiada: sem fio, o Machado de Bombeiro cai de dois para um vírgula quatro de dano máximo e perde o crítico. E o desgaste vai direto para a cabeça. | armcc-afiacao-dano, armcc-afiacao-perda |
| 6d | Pedra de Amolar na bancada; chip risco por passo: Manutenção 0 = 11%, 5 = 6%, 10 = 1% | Afiar na Pedra de Amolar tem risco de estragar: onze por cento por passo com Manutenção zero, um por cento com dez. | armcc-afiar |
| 7 | Marreta no chão ao lado da bigorna; personagem levanta com esforço; chip "peso 6"; barra de fôlego 24 × 2 | Marreta: pesa seis, o triplo do pé de cabra. Cansa doze vezes mais por golpe. | arma-marreta, armcc-cansaco |
| 7b | personagem derruba o muro da oficina com a Marreta | O forte dela é outro: derrubar paredes, portas e barricadas. É assim que se entra em lugar fechado. | armcc-marreta-destruir |
| 8 | Katana sobre a bancada; chips "dano 8", "150", "conserto ✗", "afiar ✗" | Katana: o maior dano da lista. Só que dura cento e cinquenta golpes, não conserta e não tem como afiar. | arma-katana, armcc-desgaste-conta, armcc-reparo, armcc-afiar |
| 9 | Facão segurado pelo cabo na mão direita, lanterna na esquerda; Pedra de Amolar na bancada | Facão: uma mão só, dano dois a três, e dá para afiar. A outra mão fica livre. | arma-facao, armcc-afiar |
| 10 | personagem segura o Machado para Lenha com uma mão e um saco de lixo na outra; chips "−dano", "−23%" | E arma de duas mãos com a outra mão ocupada perde dano, bate vinte e três por cento mais devagar e cansa mais. | armcc-duas-maos |
| 11 | barra de Força 0 / 5 / 10 com chips ×0,75 / ×1 / ×1,25 | Força conta: Força zero tira vinte e cinco por cento do dano; Força dez soma vinte e cinco. | armcc-forca |
| 12 | barra de Machados 0 / 7 / 10; golpe no zumbi com dano máximo 0,6 / 2,4 / 3,1 | Mas o que mais pesa é o nível na arma. Machado de Bombeiro com Machados zero: dano máximo zero vírgula seis. No sete, dois vírgula quatro. No dez, três vírgula um. | armcc-dano-por-nivel, armcc-nivel-arma |
| 13 | tabela: Machados / Contundentes Longos e Lanças / Lâminas Longas no nível 10 (×1,56 / ×1,44 / ×1,2) + velocidade +30% | Machados é a que mais sobe. E o golpe fica até trinta por cento mais rápido no nível dez. | armcc-dano-por-nivel |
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
