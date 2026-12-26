---
tema: sandbox-predefinicoes
status: validado
atualizado: 2026-12-22
---
# Predefinições do mundo (Apocalipse e Surto) — fatos validados (B42)

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| sbx-predefinicao | Apocalipse e Surto são predefinições: escolher o modo no Novo Jogo aplica um pacote pronto de opções. O jogo descreve o Apocalipse como a experiência clássica ("Vá com calma, tenha cuidado e não baixe a guarda") e o Surto como experiência acelerada, com mais saque e "mesma letalidade" | B42.22 | media/lua/client/OptionScreens/NewGameScreen.lua (setSandboxPreset(getSandboxPreset(mode))) + PTBR UI.json (UI_NewGame_Apocalypse_desc, UI_NewGame_Outbreak_desc) | |
| sbx-zumbi-igual | Apocalipse e Surto têm a mesma ficha de zumbi: velocidade, força, resistência, visão, audição, memória e transmissão iguais, 0% de corredores, e a mesma quantidade inicial (Normal) | B42.22 | Apocalypse.lua × Outbreak.lua: bloco ZombieLore idêntico (Speed 4, SprinterPercentage 0, Strength 2, Toughness 4, Sight 5); Zombies = 4, PopulationMultiplier 0.65, PopulationStartMultiplier 1.0 | |
| sbx-pico-dia | Dia do Pico da População: 28 no Apocalipse e 20 no Surto | B42.22 | Apocalypse.lua e Outbreak.lua, ZombieConfig.PopulationPeakDay (28 × 20) + PTBR Sandbox.json (Sandbox_PopulationPeakDay_help) | |
| sbx-pico-tamanho | No dia do pico a população desejada é 1,5 vez a do começo, em Apocalipse e em Surto | B42.22 | Apocalypse.lua e Outbreak.lua, ZombieConfig (PopulationStartMultiplier 1.0, PopulationPeakMultiplier 1.5) + PTBR Sandbox.json (textos de ajuda das duas opções). A curva entre os dois dias roda na biblioteca nativa: não verificada | |
| sbx-ferimento | Gravidade dos Ferimentos: Normal no Apocalipse, Baixa no Surto. Em Baixa, corte e arranhão começam com metade do tempo de cura (Alta: 1,5 vez) | B42.22 | Apocalypse.lua (InjurySeverity = 2) e Outbreak.lua (1) + projectzomboid.jar BodyPart.setCut e BodyPart.setScratched (injurySeverity 1 → × 0,5; 3 → × 1,5) | |
| sbx-saque-muda | Saque maior no Surto (Apocalipse → Surto): Livros de Habilidade 0,6 → 1,0; Ferramentas 0,6 → 1,0; Utensílios de Cozinha 0,6 → 2,0; Mídia 0,6 → 1,2; Armas Corpo a Corpo 0,6 → 0,8; Outras Leituras 0,6 → 0,8; Chaves 0,4 → 0,6; Geradores Raros → Normais | B42.22 | Apocalypse.lua × Outbreak.lua (SkillBookLoot, ToolLootNew, CookwareLootNew, MediaLootNew, WeaponLootNew, LiteratureLootNew, KeyLootNew; GeneratorSpawning 4 × 5) + projectzomboid.jar ItemPickerJava.getActualSpawnChance | |
| sbx-saque-igual | Saque igual em Apocalipse e Surto: Alimentos Perecíveis 0,8; Alimentos Não Perecíveis, Itens Médicos e Munição 0,6; Armas de Longo Alcance 1,2 | B42.22 | Apocalypse.lua × Outbreak.lua (FoodLootNew, CannedFoodLootNew, MedicalLootNew, AmmoLootNew, RangedWeaponLootNew) | |
| sbx-saque-nao-volta | No padrão (Apocalipse) o saque não reaparece: a opção de horas para reaparecer itens vem em 0 | B42.22 | arquivos do jogo B42.22 (Steam 26486631): media/lua/shared/Sandbox/Apocalypse.lua (HoursForLootRespawn = 0), via referencias/dados-do-jogo/sandbox.md | |
