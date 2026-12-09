---
ep: 41
tema: Cerâmica e vidro
responsavel: jose
status: rascunho
nicho: Cerâmica e vidro
build: B42.22
fatos: [cer-fundir-vidro, cer-fornalha-vidro, cer-fornalha-fazer, cer-cadinho, cer-forno-fazer, cer-queimar, cer-fundir-areia, cer-tubo, cer-sopro, cer-molde-chapa, cer-vidraca-espelho, cer-ferro-fundido, cer-coque, cer-aco, cer-bigorna-fundir, cer-bigorna-molde, cer-livros, cer-traco]
video: rascunho v2 (09/12): cfg + cenas em projeto/ep41.*; prévia pelo ferramentas\previa.bat 41; fatos em info-validada/ceramica-vidro.md
---

# EP 41 — Cerâmica e vidro · ROTEIRO v3 (rascunho, 09/12/2026; v3 = cenas reordenadas por lugar: ligação → olaria → ligação/forja, para o personagem andar entre as bancadas)

**Ideia-guia:** o barro vira cadinho, o cadinho vira vidro, ferro e aço, e até a bigorna: tudo passa pelo forno.
**Gancho:** surpresa (`cer-fundir-vidro`): o vidro quebrado, que você pisa e ignora, vira matéria-prima.
**Números:** só os de `info-validada/ceramica-vidro.md` (6 cacos + 1 carvão; 1 saco de areia + 2 carvões; 20 argilas; 1 argila + 1 saco de areia; níveis de Vidraria 2/3/5/7/7/9; 4 carvões; 8 → 4 coques; 32 cadinhos + 10 carvões).
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `oficinaMetal()` (EP40: forjas, forno de cúpula, bancada, bigorna; serve metal, cerâmica e vidro). Não usar o pátio do couro nem animais. Sprites e malhas originais do jogo; fornos de cerâmica, torno e bancada são sprites `crafted_01_*` (56, 57/58, 64–71, ver `entity_*.txt`).
**Estrutura (v3):** gancho (0–1) · fornalha (2–3) · areia (4) · cadinho, queima e forno (5–7) · tubo, sopro, vidraça e espelho (8–10) · ferro, aço, bigorna (11–13) · livros e traço (14) · fecho (15).
**Liga com:** EP40 (chapa pequena de aço do espelho; bigorna de ferreiro que a forja simples pede) e EP42 (armadura).

## Cenas

| # | Fala | TAKE | Fatos |
|---|---|---|---|
| 0 | Vidro quebrado não é lixo. É matéria-prima. | Cacos no chão da oficina, câmera baixa; ele recolhe um por um e a pilha brilha na mão | cer-fundir-vidro |
| 1 | Seis cacos e um carvão, e o cadinho já sai com vidro fundido. | Seis cacos + 1 carvão entram no cadinho; contadores 6 · 1; cadinho incandescente | cer-fundir-vidro |
| 2 | Mas só na fornalha simples ou melhor. A primitiva funde ferro, e nada de vidro. | Fornalha primitiva (carimbo FERRO) e simples (FERRO · VIDRO) lado a lado; chip "OU MELHOR" | cer-fornalha-vidro |
| 3 | A simples leva quarenta blocos de pedra e concreto. A primitiva, seis argilas e quatro pedras. | Blocos entram na simples (40); argilas e pedras na primitiva (6 · 4) | cer-fornalha-fazer |
| 4 | Sem caco, a areia serve: um saco e dois carvões. | Saco de areia + 2 carvões no cadinho na fornalha → vidro fundido | cer-fundir-areia |
| 5 | O cadinho sai do torno de oleiro: uma argila, um saco de areia e Cerâmica um. | Ele no torno de oleiro modelando; argila + saco de areia → cadinho cru; régua Cerâmica 1 | cer-cadinho |
| 6 | Mas sai cru. Vai ao forno, com um tronco ou carvão e algo para acender o fogo. | Cadinho cru entra no forno; brasa; sai cerâmica queimada (cor muda cru → queimado) | cer-queimar, cer-cadinho |
| 7 | O forno leva vinte argilas e colher de pedreiro. O grande queima seis tijolos de uma vez; o pequeno, três. | Forno pequeno (3) e grande (6), um por palavra; contador 20 argilas | cer-forno-fazer |
| 8 | Para soprar falta o tubo: Cerâmica dois, duas argilas e água, na bancada. Também vai ao forno. | Bancada de cerâmica: argila + balde de água → tubo cru → forno → tubo pronto | cer-tubo |
| 9 | Com tubo e alicate, o vidro vira peça: copo no nível dois, garrafa no três, pote no cinco, lanterna e taça no sete. | Ele sopra no tubo (Bob_IdleMaking); cartões saem um por palavra: COPO 2 · GARRAFA 3 · POTE 5 · LANTERNA 7 · TAÇA 7; régua de Vidraria | cer-sopro |
| 10 | A vidraça sai do molde de chapa, sem nível. O espelho pede Vidraria quatro e uma chapa pequena de aço. | Molde de chapa recebe o vidro → vidraça; depois o espelho com a chapa de aço pequena (EP40) | cer-molde-chapa, cer-vidraca-espelho |
| 11 | O cadinho também funde ferro: quatro carvões e um item grande de ferro. Quatro cadinhos e quatro carvões, num molde, fazem uma barra. | Item de ferro entra na fornalha com 4 carvões → cadinho com ferro; quatro cadinhos + molde → barra de ferro | cer-ferro-fundido |
| 12 | E aço? Na fornalha avançada, com coque e calcário. O coque sai do forno abobadado: oito carvões viram quatro. | Forno de cúpula: 8 carvões → 4 coques; fornalha avançada: coque + calcário + ferro → pedaço de aço | cer-coque, cer-aco |
| 13 | Até a bigorna se funde: trinta e dois cadinhos de ferro, dez carvões e um molde cerâmico. | 32 cadinhos (contador sobe) + 10 carvões + molde → bigorna de ferreiro sai; fecha o laço com a forja do EP40 | cer-bigorna-fundir, cer-bigorna-molde |
| 14 | Os livros de Cerâmica e de Vidraria vão do um ao nove. Ou leve o traço Artesanato: mais um nível nas duas. | Dois livros (um de cada) com níveis; traço Artesanato com Vidraria +1 · Cerâmica +1 | cer-livros, cer-traco |
| 15 | Espelho ou bigorna: o que você funde primeiro? | Espelho e bigorna lado a lado, joinha; COMENTA AÍ | — |

## Aberto antes de virar cena
- Não dizer quantas peças saem de um cadinho de vidro (drenável, usos não lidos no jar) nem de onde vêm argila, calcário e alicate: sem fato validado. Ver "Reserva" em `info-validada/ceramica-vidro.md`.
- Cena 13: "trinta e dois cadinhos" = `item 32` da receita; não afirmar que são 32 itens separados ou usos de poucos cadinhos até ler o jar.
- Cena 12: tamanho do item de ferro (pequeno/médio/grande) fica fora da fala; só a mecânica, sem número de coque além do forno.
- Cenas 2–3 e 12: nomes na tela só os de `nomes-ptbr.md`/PTBR (Fornalha Primitiva/Simples/Avançada, Forno Abobadado, Forno Primitivo/Avançado). A descrição "alto-forno" é do jogo, mas o nome da peça é Fornalha Avançada.
- Réplica de tela (cena 14, traço): usar print de `referencias/telas-do-jogo/` se existir; senão cartão/chip.
- ~~Dependência do `oficinaMetal()`~~ resolvida: está na `main` (#184), com a olaria (forno avançado/primitivo, roda, bancada de cerâmica, prensa). Nicho "Cerâmica e vidro" → `oficinaMetal` (`cenario_para.py`).
- **Elementos montados só neste episódio** (sprites do jogo, na ligação forja→olaria, sem mexer em `oficinaMetal()`): Fornalha Primitiva (`crafted_01_112`) e uma 2ª Fornalha Simples (`crafted_01_16`) lado a lado (cena 2–3, 9), Forno Abobadado (`crafted_01_80–83`) e Fornalha Avançada (`crafted_02_8–11`) (cena 12).
- Trait Artesanato sem ícone em `assets/items`: cena 14 usa chip de texto.
- Música: `where_is_everyone` provisória (não aprovada); sons: `BrokenGlass` (cena 0) e `campfire` (fornalha/forno).
- Capa (proposta): CACO VIRA / VIDRO · selo B42 (sem "de graça": vidro custa carvão). Só no render final.
