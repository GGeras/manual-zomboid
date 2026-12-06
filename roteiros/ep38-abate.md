---
ep: 38
tema: Abate e carne
responsavel: jose
status: rascunho
build: B42.22
fatos: [aba-chao-menos, aba-gancho-fator, aba-faca, aba-gancho-receita, aba-gancho-quem, aba-nivel-corte, aba-nivel-quantidade, aba-tempo, aba-atropelado, aba-sangue, aba-esqueleto]
video: rascunho v6 (06/12, Bruno): cenas prontas (ep38.js/cfg), inspeção 0 avisos; voz provisória (Piper) pelo previa.bat; sem capa, sem voz final
---

# EP 38 — Abate e carne · ROTEIRO DE CENAS v1 (rascunho, 06/12/2026)

**Ideia-guia:** o animal é o mesmo; quem decide quanta carne sai é o gancho, a faca e o seu nível de Abate.
**Gancho:** perda concreta (`aba-chao-menos`): esquartejar no chão dá menos carne e nenhum couro.
**Números:** só os de `info-validada/abate.md` (x0,6 × x2,8 ≈ 4,7 vezes; Carpintaria 3; 2 Tábuas, 2 Pregos, 1 Gancho Grande; +10% a cada 2 níveis, +50% no 10; 12 h; metade no atropelado). Não prometer quantidade final de carne.
**Nomes na tela:** só de `nomes-ptbr.md` (Abate, Esquartejar, Gancho de Açougueiro, Corte Nobre/Comum/Ruim, Bife, Recolher Ossos do Esqueleto, Carpintaria, Tábuas; v6: Faca de Caça, Balde, Martelo de Garra, Pregos, Gancho Grande, Crânio de Vaca e os animais Vaca, Porco, Ovelha, Cervo Macho, Galinha, Peru Macho, Coelho Macho, com fonte em `itens.tsv`/`animais.md`).
**Abertura:** padrão do canal (`aberturaZumbi`). **Lugar:** `fazenda()` (EP16/29, padrão de produção); celeiro/cercado com o gancho ao lado. Sem trocar o cenário.
**Estrutura:** gancho (0) · gancho rende mais (1) · faca (2) · fazer o gancho (3) · quem vai ao gancho (4) · nível: corte (5) · nível: quantidade (6) · tempo (7) · atropelado (8) · sangue (9) · ossos (10) · fecho com recomendação e pergunta (11).

## Cenas e elementos

| # | Fala | CENA / ELEMENTOS | Fatos |
|---|---|---|---|
| 0 | [tenso] Esquartejou o animal no chão? Perdeu carne e todo o couro. | Abertura padrão → fazenda; `PZ.SOBREVIVENTE` agachado trabalhando (`s_makinglow`) com a Faca de Caça do jogo na mão, ao lado da vaca abatida no chão (`Cow_Dead`); dica do jogo em texto: "Se esquartejar sem um Gancho de Açougueiro, você obterá menos carne e nenhum couro."; chip ✗ COURO | aba-chao-menos |
| 1 | [surpreso] No gancho, o mesmo animal rende quase cinco vezes mais. | Split CHÃO × GANCHO DE AÇOUGUEIRO; pilhas de `Item_Steak` crescem: x0,6 × x2,8; selo ≈ 4,7× | aba-gancho-fator |
| 2 | [calmo] Primeiro, uma faca. Sem ela, Esquartejar fica bloqueado. | Sobrevivente diante do gancho com a faca do jogo na mão; ícone `Item_HuntingKnife` FACA DE CAÇA na palavra; no "Sem ela", chip "Esquartejar: Requer uma Faca." (texto do jogo; sem print do menu) | aba-faca |
| 3 | [confiante] O gancho você mesmo faz: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. | Bancada: ícones um por vez no instante da palavra — régua Carpintaria 3, `Item_Hammer`, 2× `Item_Plank`, 2× `Item_Nails`, `Item_LargeHook`; monta o gancho no celeiro; chip +30 XP Carpintaria | aba-gancho-receita |
| 4 | [sério] Vaca, porco, ovelha e cervo vão ao gancho. Galinha, peru e coelho, não. | Vaca, ovelha e galinha do jogo na fazenda; lista com ícone `Item_*_Dead` e nome do jogo, um por palavra: ✓ VACA · PORCO · OVELHA · CERVO MACHO / ✗ GALINHA · PERU MACHO · COELHO MACHO | aba-gancho-quem |
| 5 | [curioso] Com Abate zero, toda a carne sai Corte Ruim. O nível é que traz o Corte Nobre. | Barra de Abate 0 → sobe; cartões CORTE RUIM → CORTE COMUM → CORTE NOBRE acendem; barras de fome x1 · x2 · x3 | aba-nivel-corte |
| 6 | [empolgado] E a cada dois níveis, até cinquenta por cento mais carne. | Régua de Abate 0–10, degrau a cada 2 (+10%); no 10, selo +50% | aba-nivel-quantidade |
| 7 | [sério] Esperou demais? Depois de doze horas, rende cada vez menos. | Fazenda, animal no gancho; contador 12 H; três `Item_Steak` BIFE, um some em "rende cada" e outro em "vez menos" (sem número) | aba-tempo |
| 8 | [sério] Animal atropelado? Rende só metade, e com carne bem pior. | **Take próprio na estrada** (montado no `ep38.js`: asfalto, calçadas, postes, hidrante e bueiro do jogo): carro vem, bate na vaca no fim de "atropelado?" (estalo `hitFx`, tremor, sons `vehicle_skid` + `VehicleCrash1` + vaca estressada), vaca é lançada para a calçada e o carro freia; chips 50% · ATROPELADO: METADE → E CARNE BEM PIOR | aba-atropelado |
| 9 | [calmo] Leve um balde: no gancho, o sangue é coletado. Sem ele, escorre. | Animal no gancho; ícone `Item_Bucket` BALDE; no "Sem ele, escorre", manchas de sangue do jogo (`blood_floor_*`) surgem embaixo da cabeça da vaca | aba-sangue |
| 10 | [curioso] No fim, sobra o esqueleto, e dele saem os ossos. | Esqueleto do jogo (`Cow_Skeleton`, textura Butchered); chip "RECOLHER OSSOS DO ESQUELETO"; ícone `Item_Skull_CowFemale` CRÂNIO DE VACA (sem `Item_Bones`: o item exato dos ossos do esqueleto não está validado) | aba-esqueleto |
| 11 | [curioso] Use faca, balde e gancho. Você já esquartejou no chão sem saber? | Sobrevivente ao lado do gancho, joinha; ícones FACA DE CAÇA e BALDE na palavra, chip GANCHO DE AÇOUGUEIRO; depois NO CHÃO, SEM SABER? → COMENTA AÍ | aba-faca, aba-sangue, aba-chao-menos |

## Elementos (checar no catálogo antes de criar)
- Rodar `python ferramentas/catalogo_aviso.py --aprovados` para animais, fazenda e menus; reusar o aprovado.
- Ícones confirmados em `projeto/assets/items/`: `Item_Steak`, `Item_SteakRotten`, `Item_BeefLoin`, `Item_KitchenKnife_Forged` (conferir `Item_KitchenKnife`), `Item_Hammer`, `Item_Plank`, `Item_Nails`, `Item_LargeHook`, `Item_MeatHook`, `Item_Bucket`, `Item_Bones`, `Item_Skull_CowFemale`.
- Sem ícone achado: Tendão de Animal, Carne Bovina (`Item_Beef`?) — conferir; sem ícone, só chip.
- **Novos (avisar o Jose):** ver a lista em `canal/passagem-ep38.md` (v6). Gancho, vaca pendurada/abatida e esqueleto já vêm do jogo; a poça feita à mão saiu (agora `blood_floor_*` do jogo).
- Telas: tooltip e menu de contexto só como réplica de print de `referencias/telas-do-jogo/`; sem print, chip com o texto PTBR do fato.
- Animação de esquartejar: sem clipe confirmado em `pipeline/pz/lista.json`; sem ele, personagem ajoelhado parado + corte.
- Reserva (não usados): `aba-xp`, `aba-vaca`, `aba-sujeira`. Couro/pele fica para o EP39.

**Capa (proposta):** NO CHÃO / PERDE CARNE · selo B42. Só no render final.
