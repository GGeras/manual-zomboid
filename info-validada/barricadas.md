---
tema: barricadas
status: validado
atualizado: 2026-11-19
---
# Barricadas — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| barr-barras-visao | Barras deixam frestas: dá pra ver lá fora | 42.20.4 | pzfans barricade 42.20.4 | 17 |
| barr-ferr | Tábua: martelo (CanBarricade) + tábua + pregos soltos, clique direito "Barricar (Tábuas)"; Marreta NÃO tem CanBarricade (Marreta Pequena tem); caixa de pregos fechada não conta | B42.22 | arquivos do jogo B42.22 do Jose: scripts/generated/items/weapon.txt (Hammer/ClubHammer CanBarricade = true; Sledgehammer sem) + PTBR ContextMenu_Barricade + pzfans 42.20.4 (caixa fechada) | 17 |
| barr-lados | Até 4 tábuas por lado, dentro e fora | 42.20.4 | pzfans barricade (42.20.4) + pzfans board-up (42.19) | 17 |
| barr-luz | À noite com luz acesa, fechar cortina/lençol antes: zumbi é atraído por te ver pela janela | 42.21 | pzfans B42 lighting (42.21) | 17 |
| barr-ordem | Chapa de metal aguenta muito mais que tábua; barras de metal ficam no meio; metal é soldado com maçarico (máscara não exigida). SEM números na tela/fala | 42.20.4 | pzfans barricade 42.20.4 (única fonte de valores → só comparação) + PTBR ContextMenu_MetalBarricade/MetalBarBarricade | 17 |
| barr-saida | Corda de Lençol presa com martelo + prego em janela SEM barricada; 1 por andar | B42.22 | projectzomboid.wiki/guides/sheet-ropes (42.22) + PTBR ItemName SheetRope | 17 |
| barr-vida | Barricada tem durabilidade ("Durabilidade da Barricada"); zumbi bate e gasta; zerou, entra | B42.22 | arquivos do jogo B42.22 do Jose: PTBR ContextMenu_BarricadeHealth + pzfans barricade 42.20.4 | 17 |
| barr-resistencia | Vida de cada barricada: tábua 1.000 (até 4 por lado); barras de metal 3.000; chapa de metal 5.000 (chapa danificada 2.500) | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoBarricade (PLANK_HEALTH, METAL_BAR_HEALTH, METAL_HEALTH, METAL_HEALTH_DAMAGED, MAX_PLANKS) | |
| barr-tabuas-soma | O dano gasta uma tábua por vez (da de fora para dentro); acabou uma, a próxima segura. Num lado com 4 tábuas: 4 × 1.000 = 4.000, mais que barras de metal (3.000) | B42.22 | projectzomboid.jar B42.22: IsoBarricade.Damage (metalHealth → metalBarHealth → plankHealth[3..0]) + barr-resistencia | 54 |
| barr-forcar-porta | Forçar porta trancada (cada tentativa): 10% de falhar de vez (Ladrão 5%); senão abre com chance (%) pela Força: nível 0–1 = 1, 2–3 = 4, 4–5 = 6, 6–7 = 10, 8–10 = 20; Ladrão +20; portão de garagem −30; mínimo = nível de Força. Porta construída: madeira nv.1 +30, madeira nv.2 +15, metal nv.1 +15, metal nv.2 −15; portões de cerca −15. Não abrindo, segue tentando | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGameCharacter.getBaseForceOpenChance + IsoDoor.getBaseForceOpenChance (BURGLAR 20, garagem −30, WOODEN/METAL_DOOR_LVL_1/2) + media/lua/shared/TimedActions/ISForceOpen.lua (FAIL_CHANCE 10, FAIL_CHANCE_BURGLAR 5, minimumChance) | |
| barr-porta-barulho | Porta quebrada pelo jogador faz barulho num raio de 20; quebrada por zumbi, raio 10 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoDoor (BREAK_SOUND_RADIUS_PLAYER 20, BREAK_SOUND_RADIUS_ZOMBIE 10) | |
| barr-visao | Fecham a vista: chapa de metal, ou 3 ou mais tábuas num lado. Barras de metal e até 2 tábuas deixam ver | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoBarricade.isBlockVision e TestVision (metalHealth > 0 ou getNumPlanks > 2) | 54 |
| barr-custo-tabua | Cada tábua pregada gasta 1 Tábua e 2 Pregos, com um martelo na mão | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/TimedActions/ISBarricadeAction.lua (isValid e complete) | 54 |
| barr-custo-metal | Barricada de metal usa o Maçarico de Solda (gasta um uso): barras de metal pedem 3 Haste de Aço; chapa de metal pede 1 Chapa de Aço | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/TimedActions/ISBarricadeAction.lua (isValid, perform, complete) + itens.tsv (MetalBar = Haste de Aço, SheetMetal = Chapa de Aço) | 54 |
