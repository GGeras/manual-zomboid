# Dados do jogo (B42) — extraídos do código

Tudo aqui sai dos arquivos do jogo instalado (`media/` e `projectzomboid.jar`), Steam build 26486631 (B42.22).
É **dado bruto para pesquisa e roteiro**: para ir a vídeo, o fato ainda vira linha em `info-validada/` com build e fonte (CLAUDE.md seção 3). Nomes PT-BR são os da tradução oficial do jogo.

## Regerar (depois de atualização do jogo)
```
python ferramentas/dados_jogo/gerar.py
```
Acha a instalação Steam sozinho (ou passe o caminho da pasta `media`). Nada aqui é editado à mão, exceto `README.md` e `mecanicas.md`.

## Consultar
- `python ferramentas/dados_jogo/buscar.py martelo` — procura itens por nome PT-BR/EN/id.
- `python ferramentas/dados_jogo/buscar.py Base.Hammer` — ficha: todas as propriedades, receitas que usam/fazem, onde aparece, ícone.
- `python ferramentas/dados_jogo/buscar.py --receita pote` — receitas com entradas e saídas.
- `python ferramentas/dados_jogo/jar.py ...` — lê regras dentro do jar (ver `mecanicas.md`, seção "Como achar outra regra").

## Arquivos
| arquivo | o que tem | fonte |
|---|---|---|
| `itens.tsv` / `itens.json` | 5.092 itens: id, nome PT-BR e EN, tipo, peso, ícone, se o ícone já está em `projeto/assets/items` (+ todas as propriedades no json) | `scripts/generated/items` + PTBR/EN |
| `armas-corpo-a-corpo.md` | dano, alcance, velocidade, crítico, durabilidade, peso por arma | `items/weapon.txt` |
| `armas-de-fogo.md` | munição, dano, alcance, pente, raio do som | `items/weapon.txt` |
| `comida.md` | calorias, fome, sede, dias fresco/podre, cozinhar/queimar | `items/food.txt` |
| `roupas.md` | proteção mordida/arranhão/bala, isolamento, vento, água | `items/clothing.txt` |
| `bolsas.md` | capacidade e redução de peso | `items/container.txt` |
| `livros-e-revistas.md` | livros de habilidade (nível/volumes) e revistas (receitas) | `items/literature.txt` |
| `livros-multiplicadores.md` | multiplicador de XP de cada volume | `XPSystem_SkillBook.lua` |
| `medicina-e-efeitos.md` | itens com efeito médico/veneno/álcool | `items/*.txt` |
| `receitas.md` / `receitas.json` | 965 receitas de criação por categoria: tempo, requisito, aprender, XP, entradas, saídas | `scripts/**/recipes*.txt` + PTBR Recipes |
| `pratos-evoluidos.md` | pratos que aceitam ingredientes (sopa, salada...) | `evolvedrecipes.txt` |
| `tracos.md` / `profissoes.md` | custo, descrição do jogo, XP inicial, receitas, exclusões | `characters/*.txt` + PTBR UI |
| `habilidades.md` | nomes e descrição oficial das habilidades | PTBR IG_UI |
| `xp-por-nivel.md` | XP que cada nível pede, por habilidade | jar `PerkFactory` |
| `moodles.md` | nomes e textos de cada nível | PTBR Moodles |
| `moodles-limiares.md` | em que valor cada nível de moodle aparece | jar `MoodleStat` + `Moodle.Update` |
| `mecanicas.md` | regras lidas no jar com fonte (infecção, cicatrização, XP, temperatura) | jar |
| `sandbox.md` | todas as opções e valores das predefinições (Apocalipse, Surto, Extinção...) | `lua/shared/Sandbox` + PTBR Sandbox |
| `horta.md` / `horta.json` | 55 culturas: horas por fase, água, meses de plantio, colheita | `lua/server/Farming` |
| `animais.md` / `animais.json` | idades, ovos por dia, chocar, leite, atributos | `lua/shared/Definitions/animal` |
| `exercicios.md` | exercícios, onde dão distensão, XP | `FitnessExercises.lua` |
| `coleta.md` | o que se acha na coleta: nível, meses, zonas, veneno | `lua/shared/Foraging` |
| `fluidos.md` | água, combustível, bebidas: efeitos e veneno | `fluids*.txt` |
| `veiculos.md` | massa, motor, velocidade, assentos, porta-malas | `scripts/generated/vehicles` |
| `acoes.md` | ações de tempo (animação/som de cada ação) | `timedactions.txt` |
| `onde-encontrar.json` | item → listas de spawn (móvel/cômodo) com peso | `ProceduralDistributions.lua` |
| `sons.json` | 3.595 eventos de som: categoria e arquivo | `scripts/generated/sounds` |

## Visual
- Ícone do item: coluna `ícone` (`Item_*`). "(falta)" = ainda não está em `projeto/assets/items` (327 itens): extrair com `pipeline/pz/unpack.py`.
- Moodles: `pz:Mood_*` / `pz:Status_*` com os nomes de `moodles.md`.
- Sons: nome do evento em `sons.json` → arquivo em `media/sound`.
