---
ep: 35
tema: Conservas
responsavel: jose
status: aprovado
build: B42.22
fatos: [cons-vegetais, cons-receita, cons-aprender, cons-quantidade, cons-sem-fogo, cons-cozido, cons-fogo-tempo, cons-podre, cons-abrir]
video: rascunho v1 (04/12): cenas em projeto/ep35.js, tempos e títulos em ep35.cfg.js; prévia por `ferramentas\previa.bat 35` (universal) (voz real do ElevenLabs já no projeto desde 04/12; sem capa e sem final)
---

# EP 35 — Conservas · ROTEIRO v1.1 (04/12/2026: aprovado pelo Jose; revisão da prévia v1: sai a ênfase da faca)

**Ideia-guia:** salvar a colheita da horta em potes. O ângulo é guardar, não "comida estraga".
**Gancho:** perda concreta, fato de `info-validada/` (repolho cru apodrece em 4 dias). "Antes do inverno" saiu: sem fato.
**Prazos:** dias de jogo, padrão Apocalipse, fora da geladeira. **Abertura:** padrão do canal (`aberturaZumbi`).
**Lugares:** `horta()` (EP28) na colheita → cozinha de `casaDentro()` (EP33) para o pote e o fogão.
**Estrutura:** gancho (0–1) · como funciona (2–3, 6) · exemplo (4) · armadilhas (5, 7, 8) · fecho com pergunta (9).

## Frases (narração)

| # | Fala | VISUAL | Fatos |
|---|---|---|---|
| 0 | [tenso] Colheu o repolho? Em quatro dias ele apodrece. | Horta: colhe o repolho (canteiro vira terra arada); cartão REPOLHO | cons-vegetais |
| 1 | [calmo] Cru, ele fica fresco só dois dias. | Horta, ele segura a colheita; cartão FRESCO; barra de frescor cai | cons-vegetais |
| 2 | [calmo] A saída é a conserva: pote, tampa, vinagre, sal, água e o vegetal. E uma faca. | Cozinha: chega à bancada, onde estão os potes de vidro vazios; um cartão por item, no instante da palavra | cons-receita |
| 3 | [curioso] A receita precisa ser aprendida: na revista American Homesteading, com profissão ou traço certo, ou com Culinária oito. | Lê a revista; cartões com ícone do jogo: Chef, Fazendeiro (profissão), Cozinheiro, Jardineiro (traço); régua de Culinária de 10 quadrados com 8 acesos | cons-aprender |
| 4 | [confiante] Cada pote leva uma quantidade: quatro tomates ou dois repolhos. | Bancada; cartão 4 TOMATES, depois 2 REPOLHOS | cons-quantidade |
| 5 | [sério] Fechou? Ainda falta o fogo. Sem cozinhar, o pote apodrece em sessenta dias. | Potes de vidro cheios e fechados na bancada; barra de frescor cai | cons-sem-fogo |
| 6 | [empolgado] Cozido, ele fica fresco por setecentos e trinta dias. | Pote no fogão com vapor; contador sobe até 730 DIAS; barra enche | cons-cozido, cons-fogo-tempo |
| 7 | [sério] E vegetal podre não entra na receita. | Parado diante dos potes prontos; cartão do repolho podre (✗ NÃO ENTRA) | cons-podre |
| 8 | [sério] Só abra na hora de comer: aberto, dura dois dias fresco e apodrece em quatro. A tampa volta para você. | Um pote aberto (sem tampa) na bancada com a tampa ao lado, os outros fechados; cartões FECHADO → ABERTO → TAMPA; chips ABERTO 2 DIAS → PODRE EM 4 | cons-abrir |
| 9 | [calmo] O que você guardaria primeiro: tomate ou repolho? | Horta; dois cartões TOMATE × REPOLHO; COMENTA AÍ | cons-quantidade |

## Itens novos ou ainda não aprovados (avisar o Jose)
- Revista na mão: modelo `BookHand` do livro do jogo (o da revista não foi extraído).
- Pote e tampa só como ícone original em sprite (modelos 3D `JarFood*_Ground`, `LidJar` não estão em `assets/pz/models.js`). Ícones conferidos a olho: vazio e aberto `Item_JarEmpty2` (vidro sem tampa), cheio e fechado `Item_JarBrown`/`JarGreen`/`JarWhite` (vidro com tampa e conserva), tampa `Item_JarLid`. `Item_Pickles` é pepino: não usar. O pote aberto com comida não tem ícone no repo.
- Abrir o pote: sem animação nem som do jogo extraídos (o `PZ_OpenBag` saiu); a cena fica parada e o cartão troca FECHADO → ABERTO.
- Ícones de profissão e traço (`profession_chef2`, `profession_farmer2`, `trait_cook`, `trait_gardener`) e régua de Culinária (10 quadrados, 8 acesos) como a interface do jogo, num modal escuro.
- Preparo (colher, tigela, `Bob_IdleMixingBowl`) fora: animação não extraída; o som de preparo também.
- Ícone de faca: `Item_KnifeChopping` (escolha provisória entre os `Item_Knife*`).
- Catálogo `--aprovados` indisponível nesta sessão (sem chave): conferir o aprovado antes do final.

**Capa (proposta):** POTE FECHADO / NÃO SALVA · selo SEM FOGO: 60 DIAS. Só no render final.
