---
ep: 35
tema: Conservas
responsavel: jose
status: validado
build: B42.22
fatos: [cons-vegetais, cons-receita, cons-aprender, cons-quantidade, cons-sem-fogo, cons-cozido, cons-fogo-tempo, cons-podre, cons-abrir]
video: rascunho v1 (04/12): cenas em projeto/ep35.js, tempos e títulos em ep35.cfg.js; prévia por ferramentas/previa-ep35.bat (voz provisória Piper, sem capa e sem final)
---

# EP 35 — Conservas · ROTEIRO v1 (04/12/2026: aprovado pelo Jose; gancho de perda concreta)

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
| 2 | [calmo] A saída é a conserva: pote, tampa, vinagre, sal, água e o vegetal. E uma faca, que você não perde. | Cozinha: chega à bancada; um cartão por item, no instante da palavra | cons-receita |
| 3 | [curioso] A receita precisa ser aprendida: na revista American Homesteading, com profissão ou traço certo, ou com Culinária oito. | Lê a revista; chips PROFISSÃO: CHEF · FAZENDEIRO, TRAÇO: COZINHEIRO · JARDINEIRO, CULINÁRIA 8 | cons-aprender |
| 4 | [confiante] Cada pote leva uma quantidade: quatro tomates ou dois repolhos. | Bancada; cartão 4 TOMATES, depois 2 REPOLHOS | cons-quantidade |
| 5 | [sério] Fechou? Ainda falta o fogo. Sem cozinhar, o pote apodrece em sessenta dias. | Pote fechado (ícone), fogão apagado; barra de frescor cai | cons-sem-fogo |
| 6 | [empolgado] Cozido, ele fica fresco por setecentos e trinta dias. | Fogão com vapor; contador sobe até 730 DIAS; barra enche | cons-cozido, cons-fogo-tempo |
| 7 | [sério] E vegetal podre não entra na receita. | Repolho podre recusado (✗ NÃO ENTRA) | cons-podre |
| 8 | [sério] Só abra na hora de comer: aberto, dura dois dias fresco e apodrece em quatro. A tampa volta para você. | Abre o pote; chips ABERTO 2 DIAS → PODRE EM 4; cartão TAMPA | cons-abrir |
| 9 | [calmo] O que você guardaria primeiro: tomate ou repolho? | Horta; dois cartões TOMATE × REPOLHO; COMENTA AÍ | cons-quantidade |

## Itens novos ou ainda não aprovados (avisar o Jose)
- Revista na mão: modelo `BookHand` do livro do jogo (o da revista não foi extraído).
- Pote e tampa só como ícone (`Item_JarBrown`, `Item_JarLid`): modelos 3D (`JarFood*_Ground`, `LidJar`) não estão em `assets/pz/models.js`.
- Preparo (colher, tigela, `Bob_IdleMixingBowl`) fora: animação não extraída; o som de preparo também.
- Ícone de faca: `Item_KnifeChopping` (escolha provisória entre os `Item_Knife*`).
- Catálogo `--aprovados` indisponível nesta sessão (sem chave): conferir o aprovado antes do final.

**Capa (proposta):** POTE FECHADO / NÃO SALVA · selo SEM FOGO: 60 DIAS. Só no render final.
