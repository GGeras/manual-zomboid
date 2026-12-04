---
tema: cadaveres
status: validado
atualizado: 2026-12-04
---
# Cadáveres e mau cheiro — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| cad-niveis | Moodle novo: Mau Cheiro, Odor Horrível, Fedor Insuportável, Vapores Mortais ("Você não consegue respirar. Saia daqui!") | B42.22 | arquivos do jogo B42.22: media/lua/shared/Translate/PTBR/Moodles.json Moodles_NoxiousSmell_* | 33 |
| cad-doenca | "Cadáveres demais em uma área causam Doença." Não fique muito tempo perto: afaste-se, enterre, queime ou use máscara | B42.22 | arquivos do jogo B42.22: SurvivalGuide_burn_corpse_description + SurvivalGuide_bad_smells_description | 33 |
| cad-moscas | Só vira perigo com muitos corpos juntos; o sinal são moscas zumbindo | B42.20 | build42guide.wiki/survival/build-42-corpse-sickness (reconferido 42.20) | 33 |
| cad-combinacao | A doença dos cadáveres só começa com mais de 5 cadáveres por perto (mesmo andar; dentro de construção contam os dela). Acima disso cresce com a quantidade (teto de 25) e com o tempo ali. A conta do jogo é só o número de corpos: a decomposição de cada um não entra. Vale com o impacto ligado ("Nenhum" no sandbox desliga) | B42.22 | arquivos do jogo B42.22: projectzomboid.jar BodyDamage.getSicknessFromCorpsesRate (0 até 5) + CorpseCount.getCorpseCount + FliesSound.maxCorpseCount = 25 + BodyDamage.UpdateIllness | 33 |
| cad-arrastar | Segure a tecla perto do cadáver para arrastar ("Pegar Cadáver"); dá para jogar por cima da cerca ou pela janela | B42.22 | arquivos do jogo B42.22: SurvivalGuide_burn_corpse_description + ContextMenu_Grab_Corpse/ThrowCorpseOverFence/ThrowCorpseThroughWindow | 33 |
| cad-cova | Pá: "Cavar Covas"; cada cova recebe 5 cadáveres ("Enterrar Cadáver (x/5)") e depois "Fechar Cova" | B42.22 | arquivos do jogo B42.22: ContextMenu_DigGraves/BuryCorpse/FillGrave + ItemName Base.Shovel | 33 |
| cad-queimar | Queimar com gasolina e uma fonte de fogo ("Queimar Cadáver") ou "Colocar cadáver na fogueira" — "melhor para suas costas" | B42.22 | arquivos do jogo B42.22: SurvivalGuide_burn_corpse_description + ContextMenu_Burn_Corpse/CampfireCorpse | 33 |
| cad-mascara | Máscara de Gás, Respirador Semifacial, Máscara Cirúrgica e Máscara de Pó têm proteção contra a doença dos cadáveres (máscara de gás e respirador usam filtro) | B42.22 | arquivos do jogo B42.22: clothing.txt CorpseSicknessDefense + ItemName (Sem Filtro) | 33 |
| cad-config | Modo Apocalipse: impacto de cadáveres em decomposição "Normal" (afeta saúde e estado emocional); cadáveres somem em 216 horas (9 dias) e soltam larvas | B42.22 | arquivos do jogo B42.22: Apocalypse.lua DecayingCorpseHealthImpact = 3, HoursForCorpseRemoval = 216 + Sandbox tooltips | 33 |
| cad-carro | Porta-malas cabe "um cadáver ou dois" | B42.22 | arquivos do jogo B42.22: SurvivalGuide_vehicle_storage_description | 33 |
| cad-evolucao | Ficar perto de muitos cadáveres faz a doença subir enquanto você está ali: Mal-estar, Náusea, Doença e Febre. No último nível a vida cai e o personagem pode morrer; longe dos corpos ela baixa aos poucos (se não houver veneno). Resiliente adoece menos, Baixa Imunidade mais | B42.22 | arquivos do jogo B42.22: projectzomboid.jar BodyDamage.UpdateIllness (cadáveres somam na doença; defesa da máscara; traços) e BodyDamage.Update (Sick nível 4 reduz a vida) + Moodles.json Moodles_Sick_* | 33 |
| cad-fogueira | Fogueira de 3 Pedras: arrastando o cadáver, com a fogueira apagada, "Colocar cadáver na fogueira" (acesa não deixa). Junte os corpos no mesmo quadrado e acenda | B42.22 | arquivos do jogo B42.22: ISCampingMenu.lua (opção bloqueada com fogueira acesa) + Tooltip_campfire_addcorpse + ContextMenu_CampfireKit_tooltip + Tooltip_craft_campfireDesc | 33 |
| cad-marca | Corpo queimado vira uma marca preta de cinzas no chão (uma por quadrado), que continua ali mesmo sem a fogueira; sai com "Limpar Cinzas" (vassoura ou pá) | B42.22 | arquivos do jogo B42.22: projectzomboid.jar IsoDeadBody.Burn (sprite floors_burnt_01_1/2 "burnedCorpse") + ISClearAshes.lua + itens com tag ClearAshes | 33 |
