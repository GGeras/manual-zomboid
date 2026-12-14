---
ep: 45
tema: Arma corpo a corpo
responsavel: bruno
status: aprovado
nicho: Forja e metal
build: B42.22
fatos: [armcc-desgaste-conta, arma-desgaste, armcc-desgaste-exemplos, armcc-cansaco, arma-pe-de-cabra, arma-katana, arma-facao, arma-machado-de-bombeiro, arma-machado-para-lenha, arma-marreta, armcc-reparo, armcc-cabo-cabeca, armcc-troca-cabo, armcc-afiacao-dano, armcc-afiar, armcc-marreta-destruir, armcc-duas-maos, armcc-dano-por-nivel, armcc-nivel-arma]
video: final (13/12): voz real ElevenLabs (~71 s), zumbi chega andando e leva o golpe a 1,5 m (sem bote colado), pegar da mesa em pé (sem s_lootmid/s_lootlow), capa v5 EQUIPAMENTO; aprovado pelo Bruno no chat para o final
---

# EP 45 — Arma corpo a corpo · ROTEIRO v3 (rascunho, 13/12/2026)

**Arco:** "Equipamento certo" (EP43 mochila → EP44 roupa → EP45 arma), plano em `rascunho/plano-ep43-45.md`.
**Ideia-guia:** toda arma troca alguma coisa: durar, bater, cansar ou consertar. O peso da arma decide quanto você aguenta bater; a Marreta é para demolir.
**Gancho:** surpresa (`armcc-desgaste-conta`): o pé de cabra aguenta 1.050 golpes, a katana 150.
**Números:** só de `info-validada/arma-corpo-a-corpo.md` e `ficha-armas.md`.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (aprovado): armas na bancada, na parede e encostadas; zumbis entram pelo lado aberto do pátio. **Luz:** `interior-tarde` (luz da forja).
**Perfis:** durar (Pé de Cabra), bater (Machado para Lenha, Marreta), equilíbrio (Machado de Bombeiro), último recurso (Katana), uma mão (Facão).

## Narração

| # | lugar / take | fala | fato |
|---|---|---|---|
| 0 | bancada: Pé de Cabra e Katana lado a lado; joinha no "mil e cinquenta", olha a Katana; contadores 1.050 × 150 | O pé de cabra aguenta mil e cinquenta golpes. A katana, só cento e cinquenta. | armcc-desgaste-conta |
| 1 | zumbi chega andando, bote, dois golpes (condição −1 ponto em cada); personagem ofegante e volta para a câmera; Manutenção 0 = 1.050 / 10 = 1.200 | Toda arma gasta: cada golpe que acerta pode tirar um ponto de condição. Com Manutenção dez, o pé de cabra chega a mil e duzentos. | arma-desgaste, armcc-desgaste-exemplos |
| 2 | pega o Pé de Cabra na bancada; olha a Fita e a Cola no "não tem conserto"; fôlego 2, dura 1.050, conserto ✗ | Pé de Cabra: dano médio, cansa pouco e dura mais que tudo. Mas não tem conserto. | arma-pe-de-cabra, armcc-cansaco, armcc-reparo |
| 3 | golpe com o Machado para Lenha no "crítico" derruba o zumbi; fica ofegante; crítico 50%, fôlego 9 × 3 | Machado para Lenha: o machado mais forte, com crítico de cinquenta por cento. Só que cansa três vezes mais que o de Bombeiro. | arma-machado-para-lenha, armcc-cansaco |
| 4 | pega o Machado de Bombeiro na 2ª mesa; olha a bancada no "fita ou cola" | O de Bombeiro é o equilíbrio: bate bem, cansa pouco e conserta com fita ou cola. | arma-machado-de-bombeiro, armcc-cansaco, armcc-reparo |
| 5 | larga o machado na mesa e monta (Condição do Cabo zera; cabeça + Cabo Grande); pega de volta | Cabo quebrou? Monte a cabeça num Cabo Grande novo e o machado volta. | armcc-cabo-cabeca, armcc-troca-cabo |
| 6 | barra "fio" descendo; 1º golpe só faz o zumbi cambalear, 2º derruba; dano máx 2 → 1,4, crítico 0% | E mantenha afiado: sem fio, ele perde dano e o crítico. | armcc-afiacao-dano |
| 7 | chega andando com a Marreta na mão e para ofegante (fôlego 24 × 2); corte: derruba a parede (menu "Destruir") | Marreta: cansa doze vezes mais que o pé de cabra. O forte dela é derrubar paredes, portas e barricadas. | arma-marreta, armcc-cansaco, armcc-marreta-destruir |
| 8 | Katana na bancada; olha a Pedra de Amolar; dano 8, conserto ✗, afiar ✗ | Katana: o maior dano da lista, mas não conserta e não tem como afiar. | arma-katana, armcc-reparo, armcc-afiar |
| 9 | pega o Facão pelo cabo; no "a outra mão fica livre" pega a lanterna com a esquerda | Facão: uma mão só, e dá para afiar. A outra mão fica livre. | arma-facao, armcc-afiar |
| 10 | Machado para Lenha + saco de lixo; olha o saco; golpe no ar a 77% da velocidade; dano −, 23% mais lento | Arma de duas mãos com a outra mão ocupada perde dano e bate mais devagar. | armcc-duas-maos |
| 11 | zumbi vem de longe, personagem percebe e vira; golpe fraco no "zero vírgula seis" (cambaleia), forte no "três vírgula um" (derruba) | Mas o que mais pesa é o nível na arma: o Machado de Bombeiro sai de zero vírgula seis de dano máximo no nível zero para três vírgula um no dez. | armcc-dano-por-nivel, armcc-nivel-arma |
| 12 | bancada com as armas; joinha no "Comenta" | Durar, bater ou cansar menos: qual você leva? Comenta. | — |

**Cortado na v3** (Bruno, 13/12: vídeo longo, foco na informação): Ataque Múltiplo (Sandbox), introdução do peso, risco de afiar por passo, Força, tabela de habilidades e velocidade.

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
