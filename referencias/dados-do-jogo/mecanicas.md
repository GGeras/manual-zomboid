# Mecânicas lidas no código do jogo

Escrito à mão a partir do bytecode do `projectzomboid.jar` (Steam build 26486631, B42.22), lido com `python ferramentas/dados_jogo/jar.py <classe> <método>`.
Cada regra traz a classe e o método: para conferir, rode o mesmo comando. Para ir a vídeo, o fato passa por `info-validada/` (CLAUDE.md seção 3).
Tabelas geradas no mesmo jar: `xp-por-nivel.md` e `moodles-limiares.md`.

## 1. Infecção zumbi por ferimento

| regra | número | fonte no jar |
|---|---|---|
| Arranhão de zumbi infecta | 7% (sorteio de 0 a 99 < 7) | `BodyPart.setScratched` → `generateZombieInfection(7)` |
| Corte (laceração) de zumbi infecta | 25% | `BodyPart.setCut` → `generateZombieInfection(25)` |
| Mordida infecta | sempre (sem sorteio) | `BodyPart.SetBitten` (`isInfected = true`) |
| Sandbox "Transmissão" = 2 (só saliva) | arranhão e corte não infectam; mordida sim | `generateZombieInfection` (valor 2 ou 4 zera) + `SetBitten` (só 4 impede) |
| Sandbox "Transmissão" = 4 | nada infecta | idem |
| Sandbox "Mortalidade" = 7 | a infecção vira "falsa" (não mata) | `generateZombieInfection` / `SetBitten` (`isFakeInfected`) |

Confirma o fato `med-chance` (hoje com fonte pindrop.gg): dá para trocar a fonte pelo jar.

## 2. Tempo de cicatrização sorteado no ferimento

Valor inicial sorteado entre mín e máx (unidade interna do jogo, a mesma do painel de saúde).

| ferimento | normal | Cicatrização Rápida | Cicatrização Lenta | fonte |
|---|---|---|---|---|
| arranhão | 7–15 | 4–10 | 15–25 | `BodyPart.setScratched` |
| corte | 10–20 | 5–10 | 20–30 | `BodyPart.setCut` |
| mordida | 50–80 | 30–50 | 80–150 | `BodyPart.SetBitten` |

Sandbox "Gravidade dos ferimentos" (`injurySeverity`): baixa ×0,5, alta ×1,5 no tempo de arranhão e corte (`setScratched`/`setCut`, lookupswitch 1 e 3).
Mordida sempre começa sangrando, sem curativo, e com a ferida já infectada (infecção comum, não a zumbi): `SetBitten` (`bleeding = true`, `setInfectedWound(true)`).

## 3. XP por nível

Cada nível pede `valor base × 1,5` (`PerkFactory.AddPerk`, `PERK_XP_REQ_MULTIPLIER = 1.5`). Não acumula: é o que aquele nível pede.
- Habilidades comuns: 75 · 150 · 300 · 750 · 1.500 · 3.000 · 4.500 · 6.000 · 7.500 · 9.000 (total 32.775).
- Força e Aptidão Física: 1.500 · 3.000 · 6.000 · 9.000 · 18.000 · 30.000 · 60.000 · 90.000 · 120.000 · 150.000 (total 487.500).
Tabela completa: `xp-por-nivel.md`.

## 4. Temperatura do corpo (moodles de frio e calor)

`Moodle.Update` compara a temperatura do corpo direto (não usa a tabela de limiares):
- Calor (HYPERTHERMIA): nível 1 acima de 37,5 °C, 2 acima de 39, 3 acima de 40, 4 acima de 41.
- Frio (HYPOTHERMIA): nível 1 abaixo de 36,5 °C, 2 abaixo de 35, 3 abaixo de 30, 4 abaixo de 25 (os níveis 1 e 2 também olham um segundo valor, `lowest`/`moderate` = 30 e 70: conferir antes de afirmar).
Normal = entre 36,5 e 37,5 °C sem moodle.

## 5. Doença dos cadáveres

Já validado em `info-validada/cadaveres.md` (`BodyDamage.getSicknessFromCorpsesRate`: começa com mais de 5 corpos, teto 25).

## Como achar outra regra

1. `python ferramentas/dados_jogo/jar.py --classes <palavra>` (ex.: `Generator`, `Barricade`, `Thermoregulator`, `Fitness`).
2. `python ferramentas/dados_jogo/jar.py <classe>` lista campos (com constantes) e métodos.
3. `python ferramentas/dados_jogo/jar.py <classe> <método>` mostra o bytecode: `ldc`/`bipush`/`sipush` = números; `getstatic SandboxOptions...` = opção do sandbox; `CharacterTrait.X` = traço; `Rand.Next(a, b)` = sorteio.
4. `python ferramentas/dados_jogo/jar.py --grep <nome>` mostra onde um campo/método é usado.
Classes úteis: `zombie/characters/BodyDamage/BodyDamage` (saúde, doença, comida), `.../BodyPart` (ferimentos), `.../Thermoregulator` (frio/calor),
`.../Nutrition` (peso), `.../Fitness` (exercício), `zombie/characters/Moodles/Moodle`, `zombie/characters/skills/PerkFactory`,
`zombie/iso/objects/IsoBarricade`, `zombie/iso/objects/IsoGenerator`, `zombie/characters/IsoZombie`, `zombie/SandboxOptions`.
