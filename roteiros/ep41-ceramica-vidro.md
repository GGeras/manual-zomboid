---
ep: 41
tema: Cerâmica e vidro
responsavel: jose
status: rascunho
build: B42.22
fatos: [cer-fundir-vidro, cer-fornalha-vidro, cer-fornalha-fazer, cer-cadinho, cer-forno-fazer, cer-queimar, cer-fundir-areia, cer-tubo, cer-sopro, cer-molde-chapa, cer-vidraca-espelho, cer-ferro-fundido, cer-coque, cer-aco, cer-bigorna-fundir, cer-bigorna-molde, cer-livros, cer-traco]
video: sem cenas ainda; scaffold em projeto/ep41.*; fatos em info-validada/ceramica-vidro.md
---

# EP 41 — Cerâmica e vidro · ROTEIRO v1 (rascunho, 08/12/2026)

**Ideia-guia:** o barro vira cadinho, o cadinho vira vidro, ferro e aço, e até a bigorna: tudo passa pelo forno.
**Gancho:** surpresa (`cer-fundir-vidro`): o vidro quebrado, que você pisa e ignora, vira matéria-prima.
**Números:** só os de `info-validada/ceramica-vidro.md` (6 cacos + 1 carvão; 1 saco de areia + 2 carvões; 20 argilas; 1 argila + 1 saco de areia; níveis de Vidraria 2/3/5/7/7/9; 4 carvões; 8 → 4 coques; 32 cadinhos + 10 carvões).
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (EP40: forjas, forno de cúpula, bancada, bigorna; serve metal, cerâmica e vidro). Não usar o pátio do couro nem animais. Sprites e malhas originais do jogo; fornos de cerâmica, torno e bancada são sprites `crafted_01_*` (56, 57/58, 64–71, ver `entity_*.txt`).
**Estrutura:** gancho (0–1) · fornalha e cadinho (2–4) · forno (5–6) · areia (7) · tubo e sopro (8–9) · vidraça e espelho (10) · ferro e aço (11–12) · bigorna (13) · como aprender (14) · fecho (15).
**Liga com:** EP40 (chapa pequena de aço do espelho; bigorna de ferreiro que a forja simples pede) e EP42 (armadura).

## Cenas

| # | Fala | TAKE | Fatos |
|---|---|---|---|
| 0 | Vidro quebrado não é lixo. É matéria-prima. | Cacos no chão da oficina, câmera baixa; ele recolhe um por um e a pilha brilha na mão | cer-fundir-vidro |
| 1 | Seis cacos e um carvão, e vira vidro fundido. | Seis cacos + 1 carvão entram no cadinho; contadores 6 · 1; cadinho incandescente | cer-fundir-vidro |
| 2 | Mas só na fornalha simples. A primitiva funde ferro, e nada de vidro. | Fornalha primitiva (carimbo FERRO) e simples (FERRO · VIDRO) lado a lado; chip "OU MELHOR" | cer-fornalha-vidro |
| 3 | A simples leva quarenta blocos de pedra e concreto. A primitiva, seis argilas e quatro pedras. | Blocos entram na simples (40); argilas e pedras na primitiva (6 · 4) | cer-fornalha-fazer |
| 4 | Tudo cabe num cadinho: uma argila e um saco de areia, no torno, com Cerâmica um. | Ele no torno de oleiro modelando; argila + saco de areia → cadinho cru; régua Cerâmica 1 | cer-cadinho |
| 5 | Cru não serve. Vai ao forno, com um tronco ou carvão para queimar. | Cadinho cru entra no forno; brasa; sai cerâmica queimada (cor muda cru → queimado) | cer-queimar, cer-cadinho |
| 6 | O forno se faz com vinte argilas e colher de pedreiro. O grande queima seis tijolos de uma vez; o pequeno, três. | Forno pequeno (3) e grande (6), um por palavra; contador 20 argilas | cer-forno-fazer |
| 7 | Sem caco? A areia serve: um saco e dois carvões. | Saco de areia + 2 carvões no cadinho na fornalha → vidro fundido | cer-fundir-areia |
| 8 | Para soprar, falta o tubo: Cerâmica dois, duas argilas e água, na bancada. Também vai ao forno. | Bancada de cerâmica: argila + balde de água → tubo cru → forno → tubo pronto | cer-tubo |
| 9 | Com tubo e alicate, o vidro vira peça: copo no nível dois, garrafa no três, pote no cinco, lanterna e taça no sete. | Ele sopra no tubo (Bob_IdleMaking); cartões saem um por palavra: COPO 2 · GARRAFA 3 · POTE 5 · LANTERNA 7 · TAÇA 7; régua de Vidraria | cer-sopro |
| 10 | Vidraça sai do molde de chapa, sem nível. O espelho pede Vidraria quatro e uma chapa pequena de aço. | Molde de chapa recebe o vidro → vidraça; depois o espelho com a chapa de aço pequena (EP40) | cer-molde-chapa, cer-vidraca-espelho |
| 11 | O cadinho também funde ferro: quatro carvões e um item de ferro. Quatro cadinhos e quatro carvões, num molde, fazem uma barra. | Item de ferro entra na fornalha com 4 carvões → cadinho com ferro; quatro cadinhos + molde → barra de ferro | cer-ferro-fundido |
| 12 | E aço? Fornalha avançada, cadinho grande, coque e calcário. Oito carvões, no forno abobadado, viram quatro coques. | Forno de cúpula: 8 carvões → 4 coques; fornalha avançada: coque + calcário + ferro → pedaço de aço | cer-coque, cer-aco |
| 13 | Até a bigorna se funde: trinta e dois cadinhos de ferro, dez carvões e um molde cerâmico. | 32 cadinhos (contador sobe) + 10 carvões + molde → bigorna de ferreiro sai; fecha o laço com a forja do EP40 | cer-bigorna-fundir, cer-bigorna-molde |
| 14 | Livros de Cerâmica e de Vidraria vão do um ao nove. Ou leve o traço Artesanato: mais um nível nas duas. | Dois livros (um de cada) com níveis; traço Artesanato com Vidraria +1 · Cerâmica +1 | cer-livros, cer-traco |
| 15 | Espelho ou bigorna: o que você funde primeiro? | Espelho e bigorna lado a lado, joinha; COMENTA AÍ | — |

## Aberto antes de virar cena
- Não dizer quantas peças saem de um cadinho de vidro (drenável, usos não lidos no jar) nem de onde vêm argila, calcário e alicate: sem fato validado. Ver "Reserva" em `info-validada/ceramica-vidro.md`.
- Cena 13: "trinta e dois cadinhos" = `item 32` da receita; não afirmar que são 32 itens separados ou usos de poucos cadinhos até ler o jar.
- Cena 12: tamanho do item de ferro (pequeno/médio/grande) fica fora da fala; só a mecânica, sem número de coque além do forno.
- Cenas 2–3 e 12: nomes na tela só os de `nomes-ptbr.md`/PTBR (Fornalha Primitiva/Simples/Avançada, Forno Abobadado, Forno Primitivo/Avançado). A descrição "alto-forno" é do jogo, mas o nome da peça é Fornalha Avançada.
- Réplica de tela (cena 14, traço): usar print de `referencias/telas-do-jogo/` se existir; senão cartão/chip.
- **Dependência:** `oficinaMetal()` (cenarios.js) e as forjas/bigorna estão no trabalho do EP40, ainda sem merge na `main`. Antes de construir as cenas, trazer isso (merge do EP40 ou do cenário) para esta branch.
- Capa (proposta): SEM CACO / VIDRO DE GRAÇA · selo B42. Só no render final.
