---
tema: energia
status: validado
atualizado: 2026-12-12
---
# Energia — fatos validados (B42)

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| ene-corte-luz | Corte de Energia padrão (Apocalipse e Extinção): entre 14 e 30 dias; Surto e Reconstrução: 14 dias a 2 meses; Seis Meses Depois: instantâneo | B42.22 | arquivos do jogo B42.22: lua/shared/Sandbox (ElecShut, ElecShutModifier 14) + PTBR Sandbox | |
| ene-gerador-falha | Gerador ligado com condição baixa: até 40% pode dar estouro (1 em 15), até 30% (1 em 10), até 20% (1 em 5); estouro faz barulho alto (raio 40). Com 20% ou menos ainda pode pegar fogo (1 em 10) ou explodir (1 em 20), e a condição vai a 0 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGenerator.update (condition ≤40/30/20, Rand.Next 15/10/5; StartFire, explode) + campos GeneratorBackfireChance*, GeneratorFireChance, GeneratorExplodeChance | |
| ene-gerador-consumo | Consumo do gerador por aparelho (unidade interna): geladeira+freezer 0,13; geladeira ou freezer sozinho 0,08; fogão 0,09; lavadora/secadora 0,09; TV 0,03; rádio 0,01; base do gerador 0,02. Tanque máximo 10 | B42.22 | projectzomboid.jar B42.22 (Steam 26486631): IsoGenerator (FridgeFreezerPowerConsumption, SingleFridgeOrFreezerPowerConsumption, StovePowerConsumption, ClothingAppliancePowerConsumption, TelevisionPowerConsumption, RadioPowerConsumption, GeneratorBasePowerConsumption, MaximumGeneratorFuel) | |
