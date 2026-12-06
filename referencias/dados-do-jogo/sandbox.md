# Sandbox: opções e predefinições

GERADO por `ferramentas/dados_jogo/extrair.py` (não editar). Fonte: `lua/shared/Sandbox/*.lua` + PTBR Sandbox.json. Build Steam 26486631.
Dado bruto do jogo: para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).

Valor numérico = índice da opção (texto entre parênteses quando o jogo tem nome para ele). Apocalipse é o padrão usado no canal.

| opção | nome PT-BR | Apocalipse (Apocalypse) | Extinção (Extinction) | Surto (Outbreak) | Reconstrução (Rising) | Seis Meses Depois (SixMonthsLater) |
|---|---|---|---|---|---|---|
| Version |  | 6 | 6 | 6 | 6 |  |
| Zombies | Quantidade de Zumbis | 4 (Normal) | 3 (Alta) | 4 (Normal) | 5 (Baixa) | 1 (Insana) |
| Distribution |  | 1 | 1 | 1 | 1 | 1 |
| ZombieVoronoiNoise | Ruído de Voronoi | true | true | true | true |  |
| ZombieRespawn | Respawn de Zumbis | 4 (Nenhum) | 2 (Normal) | 4 (Nenhum) | 3 (Baixo) |  |
| ZombieMigrate | Migração de Zumbis | true | true | true | true |  |
| DayLength | Duração do Dia (em tempo real) | 4 (1 Hora e 30 Minutos) | 4 (1 Hora e 30 Minutos) | 4 (1 Hora e 30 Minutos) | 4 (1 Hora e 30 Minutos) | 3 (1 Hora) |
| StartYear | Ano de Início | 1 | 1 | 1 | 1 | 1 |
| StartMonth | Mês de Início | 7 (Julho) | 7 (Julho) | 7 (Julho) | 7 (Julho) | 12 (Dezembro) |
| StartDay | Dia de Início | 9 | 9 | 9 | 9 | 9 |
| StartTime | Hora de Início | 2 (09:00) | 2 (09:00) | 2 (09:00) | 2 (09:00) | 2 (09:00) |
| DayNightCycle | Ciclo de Dia / Noite | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) |  |
| ClimateCycle | Ciclo Climático | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) |  |
| FogCycle | Ciclo de Nevoeiro | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) |  |
| WaterShut | Corte de Água | 2 | 2 | 3 | 3 | 1 |
| ElecShut | Corte de Energia | 2 (14 a 30 Dias) | 2 (14 a 30 Dias) | 3 (14 Dias a 2 Meses) | 3 (14 Dias a 2 Meses) | 1 (Instantâneo) |
| AlarmDecay | Duração das Pilhas dos Alarmes | 2 | 2 | 2 | 2 |  |
| WaterShutModifier | Modificador do Corte de Água | 14 | 14 | 14 | 14 | -1 |
| ElecShutModifier | Modificador do Corte de Eletricidade | 14 | 14 | 14 | 14 | -1 |
| AlarmDecayModifier |  | 14 | 14 | 14 | 14 |  |
| FoodLootNew | Alimentos Perecíveis | 0.8 | 0.4 | 0.8 | 0.6 |  |
| LiteratureLootNew | Outras Leituras | 0.6 | 0.6 | 0.8 | 0.6 |  |
| SkillBookLoot | Livros de Habilidade | 0.6 | 0.4 | 1.0 | 0.4 |  |
| RecipeResourceLoot | Recursos de Receitas | 0.6 | 0.4 | 0.6 | 0.8 |  |
| MedicalLootNew | Itens Médicos | 0.6 | 0.4 | 0.6 | 0.6 |  |
| SurvivalGearsLootNew | Itens Essenciais de Sobrevivência | 0.6 | 0.4 | 0.6 | 2.0 |  |
| CannedFoodLootNew | Alimentos Não Perecíveis | 0.6 | 0.4 | 0.6 | 0.6 |  |
| WeaponLootNew | Armas Corpo a Corpo | 0.6 | 0.4 | 0.8 | 0.4 |  |
| RangedWeaponLootNew | Armas de Longo Alcance | 1.2 | 0.6 | 1.2 | 0.4 |  |
| AmmoLootNew | Munição | 0.6 | 0.2 | 0.6 | 0.4 |  |
| MechanicsLootNew | Mecânica | 0.6 | 0.6 | 0.6 | 0.6 |  |
| OtherLootNew | Outros | 0.8 | 0.4 | 0.8 | 1.0 |  |
| ClothingLootNew | Roupas | 0.6 | 0.6 | 0.6 | 0.6 |  |
| ContainerLootNew | Bolsas | 0.6 | 0.4 | 0.6 | 0.6 |  |
| KeyLootNew | Chaves | 0.4 | 0.4 | 0.6 | 0.6 |  |
| MediaLootNew | Mídia | 0.6 | 0.4 | 1.2 | 2.0 |  |
| MementoLootNew | Lembranças | 0.6 | 0.6 | 0.6 | 0.6 |  |
| CookwareLootNew | Utensílios de Cozinha | 0.6 | 0.6 | 2.0 | 2.0 |  |
| MaterialLootNew | Materiais | 0.6 | 0.6 | 0.6 | 3.0 |  |
| FarmingLootNew | Agricultura | 0.6 | 0.6 | 0.6 | 2.0 |  |
| ToolLootNew | Ferramentas | 0.6 | 0.4 | 1.0 | 2.0 |  |
| RollsMultiplier | Multiplicador de Rolagens [!] | 1.0 | 1.0 | 1.0 | 1.0 |  |
| RemoveStoryLoot | Remover Itens Indesejados de Histórias | false | false | false | false |  |
| RemoveZombieLoot | Remover Itens Indesejados de Zumbis | false | false | false | false |  |
| ZombiePopLootEffect | Efeito da População de Zumbis sobre os Itens | 0 | 10 | 0 | 0 |  |
| InsaneLootFactor | Fator de Itens Insanamente Raros | 0.05 | 0.05 | 0.05 | 0.05 |  |
| ExtremeLootFactor | Fator de Itens Extremamente Raros | 0.2 | 0.2 | 0.2 | 0.2 |  |
| RareLootFactor | Fator de Itens Raros | 0.6 | 0.6 | 0.6 | 0.6 |  |
| NormalLootFactor | Fator de Itens Normais | 1.0 | 1.0 | 1.0 | 1.0 |  |
| CommonLootFactor | Fator de Itens Comuns | 2.0 | 2.0 | 2.0 | 2.0 |  |
| AbundantLootFactor | Fator de Itens Abundantes | 3.0 | 3.0 | 3.0 | 3.0 |  |
| Temperature |  | 3 | 3 | 3 | 3 | 3 |
| Rain |  | 3 | 3 | 3 | 3 | 3 |
| ErosionSpeed | Velocidade da Erosão | 4 (Lenta (200 Dias)) | 3 (Normal (100 Dias)) | 4 (Lenta (200 Dias)) | 4 (Lenta (200 Dias)) | 1 (Muito Rápida (20 Dias)) |
| ErosionDays | Dias de Erosão | 0 | 0 | 0 | 0 | 0 |
| Farming | Multiplicador de Agricultura | 3 | 3 | 3 | 3 | 3 |
| CompostTime | Tempo de Compostagem | 2 (2 Semanas) | 2 (2 Semanas) | 1 (1 Semana) | 2 (2 Semanas) | 2 (2 Semanas) |
| StatsDecrease |  | 3 | 3 | 3 | 3 | 3 |
| NatureAbundance |  | 3 | 2 | 3 | 3 | 5 |
| Alarm |  | 4 | 5 | 4 | 2 | 1 |
| LockedHouses |  | 6 | 6 | 6 | 5 | 1 |
| StarterKit | Kit Inicial | false | false | false | true | false |
| Nutrition | Sistema de Nutrição | true | true | true | true | true |
| FoodRotSpeed |  | 3 | 3 | 3 | 3 | 3 |
| FridgeFactor |  | 3 | 3 | 4 | 3 | 3 |
| SeenHoursPreventLootRespawn | Intervalo sem Visitas para Reaparecimento | 0 | 0 | 0 | 0 | 0 |
| HoursForLootRespawn | Horas para Respawn de Itens | 0 | 0 | 0 | 0 |  |
| MaxItemsForLootRespawn | Máximo de Itens para Respawn | 5 | 5 | 5 | 5 |  |
| ConstructionPreventsLootRespawn | Construções Impedem Respawn de Itens | true | true | true | true |  |
| WorldItemRemovalList | Lista de Remoção de Itens do Mundo | Base.Hat, Base.Glasses, Base.Maggots, Base.Slug, Base.Slug2, Base.Snail, Base.Worm, Base.Dung_Mouse, Base.Dung_Rat | Base.Hat, Base.Glasses, Base.Maggots, Base.Slug, Base.Slug2, Base.Snail, Base.Worm, Base.Dung_Mouse, Base.Dung_Rat | Base.Hat, Base.Glasses, Base.Maggots, Base.Slug, Base.Slug2, Base.Snail, Base.Worm, Base.Dung_Mouse, Base.Dung_Rat | Base.Hat, Base.Glasses, Base.Maggots, Base.Slug, Base.Slug2, Base.Snail, Base.Worm, Base.Dung_Mouse, Base.Dung_Rat | Base.Hat,Base.Glasses,Base.Maggots,Base.Slug,Base.Slug2,Base.Snail,Base.Worm,Base.Dung_Mouse,Base.Dung_Rat |
| HoursForWorldItemRemoval | Horas até a Remoção de Itens | 24.0 | 24.0 | 24.0 | 24.0 | 24.0 |
| ItemRemovalListBlacklistToggle | Usar Lista de Remoção como Lista de Permissões | false | false | false | false | false |
| TimeSinceApo | Meses desde o Apocalipse | 1 (0) | 1 (0) | 1 (0) | 1 (0) | 7 (6) |
| PlantResilience | Resistência das Plantas | 3 (Normal) | 4 (Baixa) | 2 (Alta) | 3 (Normal) | 3 (Normal) |
| PlantAbundance | Abundância da Colheita | 3 | 3 | 3 | 3 | 3 |
| EndRegen |  | 3 | 3 | 2 | 3 | 3 |
| Helicopter | Helicóptero | 2 | 3 | 2 | 1 | 2 |
| MetaEvent | Metaevento | 2 | 3 | 2 | 2 | 2 |
| SleepingEvent | Evento Durante o Sono | 1 | 1 | 1 | 1 | 1 |
| GeneratorFuelConsumption | Consumo de Combustível dos Geradores | 0.1 | 0.1 | 0.1 | 0.1 | 0.1 |
| GeneratorSpawning | Geradores | 4 (Raros) | 2 (Insanamente Raros) | 5 (Normais) | 4 (Raros) | 4 (Raros) |
| AnnotatedMapChance | Chance de Mapas Anotados | 4 (Às vezes) | 2 (Extremamente Rara) | 5 (Frequente) | 4 (Às vezes) | 4 (Às vezes) |
| CharacterFreePoints | Pontos Extras de Traços | 0 | 0 | 0 | 0 | 0 |
| ConstructionBonusPoints | Resistência das Estruturas Construídas pelo Jogador | 3 (Normal) | 3 (Normal) | 4 (Alta) | 4 (Alta) | 3 (Normal) |
| NightDarkness | Escuridão durante a noite | 3 (Normal) | 1 (Breu Total) | 3 (Normal) | 3 (Normal) | 3 (Normal) |
| NightLength | Duração das noites | 3 (Normal) | 3 (Normal) | 3 (Normal) | 3 (Normal) |  |
| BoneFracture | Fraturas Ósseas | true | true | true | false | true |
| InjurySeverity | Gravidade dos Ferimentos | 2 (Normal) | 3 (Alta) | 1 (Baixa) | 1 (Baixa) | 2 (Normal) |
| HoursForCorpseRemoval | Tempo até a Remoção de Cadáveres | 216.0 | 216.0 | 216.0 | 216.0 | 216.0 |
| DecayingCorpseHealthImpact | Impacto de Cadáveres em Decomposição na Saúde | 3 (Normal) | 4 (Alto) | 3 (Normal) | 3 (Normal) | 3 (Normal) |
| ZombieHealthImpact | Impacto de Zumbis na Saúde | false | true | false | false |  |
| BloodLevel | Nível de Sangue | 3 (Normal) | 3 (Normal) | 3 (Normal) | 3 (Normal) | 3 (Normal) |
| ClothingDegradation | Degradação de Roupas | 3 (Normal) | 4 (Rápida) | 3 (Normal) | 3 (Normal) | 3 (Normal) |
| FireSpread | Propagação do Fogo | true | true | true | true | true |
| DaysForRottenFoodRemoval | Remoção de Comida Podre | -1 | -1 | -1 | -1 | -1 |
| AllowExteriorGenerator | Geradores em Áreas Externas | true | true | true | true | true |
| MaxFogIntensity | Intensidade Máxima de Nevoeiro | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) |
| MaxRainFxIntensity | Intensidade Máxima de Efeitos de Chuva | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) | 1 (Normal) |
| EnableSnowOnGround | Neve no Chão | true | true | true | true | true |
| AttackBlockMovements | Interrupção de Movimento Corpo a Corpo | true | true | true | true | true |
| SurvivorHouseChance | Chance de Construções Modificadas | 3 (Rara) | 2 (Extremamente Rara) | 4 (Às vezes) | 3 (Rara) | 3 (Rara) |
| VehicleStoryChance | Chance de Histórias Aleatórias de Estrada | 3 | 3 | 3 | 3 | 3 |
| ZoneStoryChance | Chance de Histórias Aleatórias de Zona | 3 | 3 | 3 | 3 | 3 |
| AllClothesUnlocked | Todas as Roupas Desbloqueadas | false | false | false | false | false |
| EnableTaintedWaterText | Ativar dica 'Água Contaminada' | true | false | true | true | true |
| EnableVehicles | Veículos | true | true | true | true | true |
| CarSpawnRate | Taxa de Geração de Veículos | 3 (Baixa) | 3 (Baixa) | 4 (Normal) | 4 (Normal) | 3 (Baixa) |
| ZombieAttractionMultiplier | Multiplicador de Atração de Zumbis | 1.0 | 1.0 | 1.0 | 1.0 | 1.0 |
| VehicleEasyUse | Uso Fácil | false | false | false | false | false |
| InitialGas | Nível Inicial de Combustível | 2 (Baixo) | 2 (Baixo) | 3 (Normal) | 3 (Normal) | 2 (Baixo) |
| FuelStationGasInfinite | Bombas de Combustível Infinitas | false | false | false | false |  |
| FuelStationGasMin | Quantidade Mínima Inicial nas Bombas | 0.0 | 0.0 | 0.5 | 0.7 |  |
| FuelStationGasMax | Quantidade Máxima Inicial nas Bombas | 0.8 | 0.7 | 0.9 | 1.0 |  |
| FuelStationGasEmptyChance | Chance Inicial de Bomba de Combustível Vazia | 20 | 25 | 20 | 10 |  |
| LockedCar | Frequência de Veículos Trancados | 4 (Às vezes) | 6 (Muito Frequentemente) | 3 (Raramente) | 3 (Raramente) | 1 (Nunca) |
| CarGasConsumption | Consumo de Combustível | 1.0 | 1.0 | 1.0 | 0.6 | 1.0 |
| CarGeneralCondition | Condição Geral | 3 (Normal) | 2 (Baixa) | 3 (Normal) | 3 (Normal) | 1 (Muito Baixa) |
| CarDamageOnImpact | Dano em Veículos por Colisão | 3 (Normal) | 3 (Normal) | 3 (Normal) | 3 (Normal) | 3 (Normal) |
| DamageToPlayerFromHitByACar | Dano ao Personagem por Impacto de Veículo | 1 (Nenhum) | 1 (Nenhum) | 1 (Nenhum) | 1 (Nenhum) | 1 (Nenhum) |
| TrafficJam | Congestionamento de Destroços | true | true | true | true | true |
| CarAlarm |  | 3 | 4 | 3 | 3 | 1 |
| PlayerDamageFromCrash | Dano ao Personagem em Acidentes | true | true | true | true | true |
| SirenShutoffHours | Horas para Desligamento de Sirene | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| ChanceHasGas | Chance de Encontrar Combustível | 2 (Normal) | 1 (Baixa) | 2 (Normal) | 2 (Normal) | 1 (Baixa) |
| RecentlySurvivorVehicles | Frequência de Veículos de Sobreviventes | 2 (Baixa) | 2 (Baixa) | 3 (Normal) | 3 (Normal) | 2 (Baixa) |
| MultiHitZombies | Ataque Múltiplo com Armas | false | false | true | true | false |
| RearVulnerability | Vulnerabilidade por Trás | 3 (Alta) | 3 (Alta) | 3 (Alta) | 2 (Média) | 3 (Alta) |
| SirenEffectsZombies | Sirenes de Veículos Atraem Zumbis | true | true | true | true |  |
| AnimalStatsModifier | Velocidade de Redução dos Indicadores | 4 | 4 | 4 | 4 |  |
| AnimalMetaStatsModifier | Velocidade de Redução Fora da Tela | 4 | 4 | 4 | 4 |  |
| AnimalPregnancyTime | Tempo de Gestação | 4 | 4 | 3 | 3 |  |
| AnimalAgeModifier | Velocidade de Envelhecimento | 4 | 4 | 3 (Normal) | 4 |  |
| AnimalMilkIncModifier | Velocidade de Produção de Leite | 4 | 4 | 3 | 4 |  |
| AnimalWoolIncModifier | Velocidade de Produção de Lã | 4 | 4 | 3 | 4 |  |
| AnimalRanchChance | Chance de Surgimento de Animais | 5 (Frequente) | 4 (Às vezes) | 6 (Muito Frequente) | 6 (Muito Frequente) |  |
| AnimalGrassRegrowTime | Tempo de rebrota da grama | 240 | 240 | 240 | 240 |  |
| AnimalMetaPredator | Predador Fora da Tela | false | true | false | false |  |
| AnimalMatingSeason | Época de Acasalamento | true | true | false | true |  |
| AnimalEggHatch | Tempo de Eclosão dos Ovos | 4 | 4 | 3 | 4 |  |
| AnimalSoundAttractZombies | Animais Atraem Zumbis | true | true | true | false |  |
| AnimalTrackChance | Chance de Rastros de Animais | 4 | 4 | 5 | 4 |  |
| AnimalPathChance | Chance de Trilhas de Animais | 4 | 4 | 4 | 4 |  |
| MaximumRatIndex | Índice Máximo de Pragas | 25 | 25 | 25 | 25 |  |
| DaysUntilMaximumRatIndex | Dias Até o Índice Máximo de Pragas | 90 | 90 | 90 | 90 |  |
| MetaKnowledge | Nível de Informação da Lista de Mídia | 3 (Completamente oculto) | 3 (Completamente oculto) | 3 (Completamente oculto) | 3 (Completamente oculto) |  |
| SeeNotLearntRecipe | Ver Receitas Não Aprendidas | true | true | true | true |  |
| MaximumLootedBuildingRooms | Máximo de Cômodos em Construções Saqueadas | 50 | 50 | 50 | 50 |  |
| EnablePoisoning | Permitir Envenenamento | 1 (Sim) | 1 (Sim) | 1 (Sim) | 1 (Sim) | 1 (Sim) |
| MaggotSpawn | Aparecimento de Larvas em Cadáveres | 1 (Dentro e ao Redor dos Corpos) | 1 (Dentro e ao Redor dos Corpos) | 1 (Dentro e ao Redor dos Corpos) | 1 (Dentro e ao Redor dos Corpos) | 1 (Dentro e ao Redor dos Corpos) |
| LightBulbLifespan | Durabilidade das Lâmpadas | 2.0 | 1.0 | 2.0 | 3.0 |  |
| FishAbundance |  | 2 | 2 | 3 | 3 |  |
| LevelForMediaXPCutoff | Nível Máximo de XP de Mídia | 3 | 3 | 3 | 3 |  |
| LevelForDismantleXPCutoff | Nível Máximo de XP de Desmontagem | 0 | 0 | 0 | 0 |  |
| BloodSplatLifespanDays | Dias de Duração dos Respingos de Sangue | 0 | 0 | 0 | 0 |  |
| LiteratureCooldown | Intervalo de Leitura em Dias | 45 | 90 | 30 | 90 |  |
| NegativeTraitsPenalty | Penalidade de Traços Negativos | 1 (Nenhuma) | 1 (Nenhuma) | 1 (Nenhuma) | 1 (Nenhuma) |  |
| MinutesPerPage | Minutos por Página de Livro de Habilidade | 2.0 | 2.0 | 2.0 | 2.0 |  |
| KillInsideCrops | Cultivos em Ambientes Fechados Morrem | true | true | true | true |  |
| PlantGrowingSeasons | Estações de Crescimento das Plantas | true | true | false | true |  |
| PlaceDirtAboveground | Cultivo Acima do Nível do Solo [!] | false | false | false | false |  |
| FarmingSpeedNew | Velocidade de Cultivo | 1.0 | 1.0 | 1.5 | 1.0 |  |
| FarmingAmountNew | Abundância da Colheita | 1.0 | 1.0 | 1.5 | 1.0 |  |
| MaximumLooted | Chance Máxima de Construções Saqueadas | 25 | 50 | 25 | 0 |  |
| DaysUntilMaximumLooted | Dias até a Chance Máxima de Construções Saqueadas | 90 | 60 | 90 | 90 |  |
| RuralLooted | Multiplicador da Chance de Construções Rurais Saqueadas | 0.5 | 1.0 | 0.5 | 0.5 |  |
| MaximumDiminishedLoot | Porcentagem Máxima de Redução dos Itens | 20 | 0 | 20 | 20 |  |
| DaysUntilMaximumDiminishedLoot | Dias até a Redução Máxima dos Itens | 3650 | 1825 | 3650 | 3650 |  |
| MuscleStrainFactor | Fator de Distensão Muscular | 0.7 | 1.0 | 0.6 | 0.7 |  |
| DiscomfortFactor | Fator de Desconforto | 0.8 | 1.0 | 0.7 | 0.8 |  |
| WoundInfectionFactor | Fator de Dano de Infecção de Ferimentos | 1.0 | 2.0 | 1.0 | 1.0 |  |
| NoBlackClothes | Sem Roupas Pretas | true | true | true | true |  |
| EasyClimbing | Escalada Fácil | false | false | false | true |  |
| MaximumFireFuelHours | Máximo de Horas de Combustível | 8 | 8 | 12 | 8 |  |
| FirearmUseDamageChance | Usar Chance de Dano com Armas de Fogo | 2 (Apenas zumbis) | 2 (Apenas zumbis) | 2 (Apenas zumbis) | 2 (Apenas zumbis) |  |
| FirearmNoiseMultiplier | Multiplicador de Ruído das Armas de Fogo | 1.0 | 1.25 | 1.0 | 1.0 |  |
| FirearmJamMultiplier | Multiplicador de Emperramento | 1.0 | 1.25 | 1.0 | 1.0 |  |
| FirearmMoodleMultiplier | Multiplicador dos Moodles na Pontaria | 1.0 | 1.25 | 1.0 | 1.0 |  |
| FirearmWeatherMultiplier | Multiplicador do Clima na Pontaria | 1.0 | 1.25 | 1.0 | 1.0 |  |
| FirearmHeadGearEffect | Efeito de Acessórios na Pontaria | true | true | true | true |  |
| ClayLakeChance | Chance de argila - Lago | 0.05 | 0.05 | 0.05 | 0.05 |  |
| ClayRiverChance | Chance de argila - Rio | 0.05 | 0.05 | 0.05 | 0.05 |  |
| GeneratorTileRange | Alcance do gerador em quadrados | 20 | 20 | 20 | 20 |  |
| GeneratorVerticalPowerRange | Alcance vertical do gerador | 3 | 3 | 3 | 3 |  |
| Basement.SpawnFrequency |  | 4 | 4 | 4 | 4 |  |
| Map.AllowMiniMap | Permitir Minimapa | false | false | true | true | false |
| Map.AllowWorldMap | Permitir Mapa do Mundo | true | true | true | true | true |
| Map.MapAllKnown | Mapa Totalmente Revelado no Início | false | false | false | false | false |
| Map.MapNeedsLight | Luz Necessária para Ler o Mapa | true | true | true | true |  |
| ZombieLore.Speed | Velocidade | 4 (Aleatória) | 4 (Aleatória) | 4 (Aleatória) | 3 (Cambaleantes) | 2 (Cambaleantes Rápidos) |
| ZombieLore.SprinterPercentage | Quantidade Aleatória de Corredores | 0 | 6 | 0 | 0 |  |
| ZombieLore.Strength | Multiplicador de Força | 2 (Normal) | 1 (Super-humana) | 2 (Normal) | 3 (Fraca) | 3 (Fraca) |
| ZombieLore.Toughness | Resistência | 4 (Aleatória) | 1 (Resistente) | 4 (Aleatória) | 3 (Frágil) | 2 (Normal) |
| ZombieLore.Transmission | Transmissão | 1 (Sangue e Saliva) | 1 (Sangue e Saliva) | 1 (Sangue e Saliva) | 1 (Sangue e Saliva) | 1 (Sangue e Saliva) |
| ZombieLore.Mortality |  | 5 | 5 | 5 | 5 | 5 |
| ZombieLore.Reanimate |  | 3 | 3 | 3 | 3 | 3 |
| ZombieLore.Cognition | Cognição | 3 (Navegação Básica) | 4 (Aleatória) | 3 (Navegação Básica) | 3 (Navegação Básica) | 2 (Navegam) |
| ZombieLore.DoorOpeningPercentage | Quantidade Aleatória de Zumbis que Abrem Portas | 0 | 10 | 0 | 0 |  |
| ZombieLore.CrawlUnderVehicle | Rastejar Sob Veículos | 5 (Frequentemente) | 6 (Muito Frequentemente) | 5 (Frequentemente) | 5 (Frequentemente) | 5 (Frequentemente) |
| ZombieLore.Memory | Memória | 2 (Normal) | 1 (Longa) | 2 (Normal) | 3 (Curta) | 2 (Normal) |
| ZombieLore.Sight | Visão | 5 (Aleatória entre Normal e Ruim) | 2 (Normal) | 5 (Aleatória entre Normal e Ruim) | 2 (Normal) | 2 (Normal) |
| ZombieLore.Hearing | Audição | 5 (Aleatória entre Normal e Ruim) | 2 (Normal) | 5 (Aleatória entre Normal e Ruim) | 3 (Ruim) | 2 (Normal) |
| ZombieLore.SpottedLogic | Novo Sistema de Furtividade | true | true | true | true |  |
| ZombieLore.ThumpNoChasing | Ataques Ambientais | false | true | false | false | true |
| ZombieLore.ThumpOnConstruction | Danificar Construções | true | true | true | true | true |
| ZombieLore.ActiveOnly | Efeito Dia/Noite na Velocidade dos Zumbis | 1 (Ambos) | 1 (Ambos) | 1 (Ambos) | 1 (Ambos) | 1 (Ambos) |
| ZombieLore.TriggerHouseAlarm | Zumbis Ativam Alarmes de Casas | true | true | true | false | false |
| ZombieLore.ZombiesDragDown | Arrastar para o Chão | true | true | true | true | true |
| ZombieLore.ZombiesCrawlersDragDown | Rastejantes Arrastam para o Chão | false | true | false | false |  |
| ZombieLore.ZombiesFenceLunge | Investida de Zumbi | true | true | true | false | true |
| ZombieLore.ZombiesArmorFactor | Fator de Armadura do Zumbi | 2.0 | 2.0 | 2.0 | 1.0 |  |
| ZombieLore.ZombiesMaxDefense | Defesa Máxima de Armadura do Zumbi | 85 | 90 | 85 | 60 |  |
| ZombieLore.ChanceOfAttachedWeapon | Chance de Arma Presa ao Corpo | 6 | 6 | 6 | 6 |  |
| ZombieLore.ZombiesFallDamage | Multiplicador de Dano de Queda dos Zumbis | 1.0 | 1.0 | 1.0 | 1.0 |  |
| ZombieLore.DisableFakeDead | Reanimação de Zumbis que Parecem Mortos | 1 (Zumbis do Mundo) | 2 (Zumbis do Mundo e de Combate) | 1 (Zumbis do Mundo) | 3 (Nunca) | 1 (Zumbis do Mundo) |
| ZombieLore.PlayerSpawnZombieRemoval |  | 1 | 2 | 1 | 1 |  |
| ZombieLore.FenceThumpersRequired | Zumbis Necessários para Danificar Cercas | 25 | 20 | 25 | 25 | 50 |
| ZombieLore.FenceDamageMultiplier | Multiplicador de Dano em Cercas | 1.0 | 1.5 | 1.0 | 1.0 |  |
| ZombieConfig.PopulationMultiplier | Multiplicador da População | 0.65 | 1.2 | 0.65 | 0.15 | tonumber(ZombiePopulationMultiplier.VeryHigh) |
| ZombieConfig.PopulationStartMultiplier | Multiplicador Inicial da População | 1.0 | 1.5 | 1.0 | 1.0 | tonumber(ZombiePopulationStartMultiplier.VeryHigh) |
| ZombieConfig.PopulationPeakMultiplier | Multiplicador de Pico da População | 1.5 | 2.0 | 1.5 | 1.0 | tonumber(ZombiePopulationPeakMultiplier.Normal) |
| ZombieConfig.PopulationPeakDay | Dia do Pico da População | 28 | 28 | 20 | 28 | 5 |
| ZombieConfig.RespawnHours | Horas para Respawn | 0.0 | 72.0 | 0.0 | 72.0 | 72.0 |
| ZombieConfig.RespawnUnseenHours | Horas sem Visitas para Respawn | 0.0 | 16.0 | 0.0 | 16.0 | 16.0 |
| ZombieConfig.RespawnMultiplier | Multiplicador de Respawn | 0.0 | 0.1 | 0.0 | 0.1 | 0.5 |
| ZombieConfig.RedistributeHours | Intervalo de Redistribuição | 12.0 | 12.0 | 12.0 | 18.0 | 12.0 |
| ZombieConfig.FollowSoundDistance | Distância para Seguir o Som | 100 | 200 | 100 | 100 | 300 |
| ZombieConfig.RallyGroupSize | Tamanho do Grupo | 20 | 10 | 20 | 20 | 200 |
| ZombieConfig.RallyGroupSizeVariance | Variação do Tamanho do Grupo | 50 | 50 | 50 | 50 |  |
| ZombieConfig.RallyTravelDistance | Distância de Deslocamento do Grupo | 20 | 20 | 20 | 30 | 30 |
| ZombieConfig.RallyGroupSeparation | Separação entre Grupos | 15 | 15 | 15 | 15 | 15 |
| ZombieConfig.RallyGroupRadius | Raio do Grupo | 3 | 3 | 3 | 4 | 10 |
| ZombieConfig.ZombiesCountBeforeDelete | Contagem de zumbis antes da limpeza | 300 | 300 | 300 | 300 |  |
| MultiplierConfig.Global | Multiplicador Global | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.GlobalToggle | Usar Multiplicador Global | true | true | false | true |  |
| MultiplierConfig.Fitness | Multiplicador de Aptidão Física | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Strength | Multiplicador de Força | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Sprinting | Multiplicador de Corrida | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Lightfoot | Multiplicador de Discrição | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Nimble | Multiplicador de Agilidade | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Sneak | Multiplicador de Furtividade | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Axe | Multiplicador de Machados | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Blunt | Multiplicador de Contundentes Longos | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.SmallBlunt | Multiplicador de Contundentes Curtos | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.LongBlade | Multiplicador de Lâminas Longas | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.SmallBlade | Multiplicador de Lâminas Curtas | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Spear | Multiplicador de Lanças | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Maintenance | Multiplicador de Manutenção | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Woodwork | Multiplicador de Carpintaria | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Cooking | Multiplicador de Culinária | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Farming | Multiplicador de Agricultura | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Doctor | Multiplicador de Primeiros Socorros | 1.0 | 1.0 | 1.5 | 1.0 |  |
| MultiplierConfig.Electricity | Multiplicador de Elétrica | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.MetalWelding | Multiplicador de Soldagem | 1.0 | 1.0 | 1.4 | 1.0 |  |
| MultiplierConfig.Mechanics | Multiplicador de Mecânica | 1.0 | 1.0 | 1.4 | 1.0 |  |
| MultiplierConfig.Tailoring | Multiplicador de Costura | 1.0 | 1.0 | 1.4 | 1.0 |  |
| MultiplierConfig.Aiming | Multiplicador de Pontaria | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Reloading | Multiplicador de Recarga | 1.0 | 1.0 | 1.0 | 1.0 |  |
| MultiplierConfig.Fishing | Multiplicador de Pesca | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Trapping | Multiplicador de Armadilhas | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.PlantScavenging | Multiplicador de Coleta | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.FlintKnapping | Multiplicador de Lascamento | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Masonry | Multiplicador de Alvenaria | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Pottery | Multiplicador de Cerâmica | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Carving | Multiplicador de Entalhamento | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Husbandry | Multiplicador de Cuidados com Animais | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Tracking | Multiplicador de Rastreamento | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Blacksmith | Multiplicador de Forja | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Butchering | Multiplicador de Abate | 1.0 | 1.0 | 1.2 | 1.0 |  |
| MultiplierConfig.Glassmaking | Multiplicador de Vidraria | 1.0 | 1.0 | 1.2 | 1.0 |  |
| VERSION |  |  |  |  |  | 5 |
| LootItemRemovalList | Lista de Remoção de Itens |  |  |  |  |  |
| XpMultiplier | Multiplicador de XP |  |  |  |  | 1.0 |
| LootRespawn | Respawn de Itens |  |  |  |  | 1 |
