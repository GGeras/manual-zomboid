---
ep: 40
tema: Ferraria
responsavel: jose
nicho: metal, forja, ferraria
status: aprovado
build: B42.22
fatos: [fer-forjas, fer-forja-primitiva, fer-forja-simples, fer-fornalha-simples, fer-fornalha-traco, fer-carvao, fer-sucata-pedaco, fer-pedacos-barra, fer-quartos, fer-pinca-madeira, fer-pinca-fazer, fer-chapa, fer-livros, fer-traco]
video: voz real ElevenLabs (n40_elevenlabs.mp3, 70,9 s); prévia v3 aprovada pelo Bruno em 08/12
---

# EP 40 — Ferraria · ROTEIRO v2 (rascunho, 08/12/2026; v2: fornalha simples sem bigorna na cena 3)

**Ideia-guia:** da sucata à barra: o ferro só anda com carvão, forja e a pinça certa.
**Gancho:** surpresa/perda concreta (`fer-pinca-madeira`): com a pinça errada, a sucata fica sucata.
**Números:** só os de `info-validada/ferraria.md` (2 troncos → 12 carvões; 2 carvões por pedaço; 4+4 por barra; 1+1 por quarto; Ferraria 1/4; níveis dos livros).
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** NOVO — oficina de metal (`oficinaMetal()`, 08/12; separada do pátio do couro, que é de animais). Forja = sprites do jogo (`crafted_01_*`/`crafted_02_*`), malhas originais para martelo e pinça.
**Estrutura:** gancho (0) · carvão (1) · forjas (2–3) · sucata → pedaço → barra (4–6) · pinça (7–8) · chapa de aço (9) · como aprender (10–11) · fecho (12).

## Cenas

| # | Fala | TAKE | Fatos |
|---|---|---|---|
| 0 | Sucata de ferro não vira nada com a pinça errada. | Ele com a pinça de madeira junto à sucata; a pinça não pega a sucata (sem efeito de quebra); sucata fica no chão | fer-pinca-madeira |
| 1 | Tudo começa no carvão. Dois troncos no poço de carvão rendem doze carvões. | Poço de carvão em chamas; 2 troncos entram; 12 carvões saem, contados | fer-carvao |
| 2 | A forja vem em três: primitiva, simples e avançada. Cada uma faz o que a anterior faz. | Três forjas lado a lado, uma por palavra; chip "OU MELHOR" | fer-forjas |
| 3 | A primitiva leva dez pedras e uma bigorna de pedra. A simples pede trinta blocos de pedra e uma bigorna de ferreiro. Já a fornalha simples não leva bigorna: quarenta blocos de pedra. E com o traço Alvenaria, você já começa sabendo construir. | Pedras entram na primitiva; blocos e bigorna entram na simples; ele anda até a Fornalha Simples (canto esquerdo): 40 blocos, chip SEM BIGORNA, ícone do traço Alvenaria | fer-forja-primitiva, fer-forja-simples, fer-fornalha-simples, fer-fornalha-traco |
| 4 | Na forja, a sucata vira pedaço: dois carvões, martelo e pinça de ferreiro. | Ele martela a sucata na brasa; pedaço de ferro sai; chips 2 CARVÕES · MARTELO · PINÇA | fer-sucata-pedaco |
| 5 | Quatro pedaços e quatro carvões fazem uma barra. Ferraria zero, e já dá experiência. | 4 pedaços + 4 carvões → barra; +XP sobe na régua de Ferraria | fer-pedacos-barra |
| 6 | Precisa de menos? Um pedaço e um carvão fazem um quarto de barra. Aqui a pinça de madeira serve. | Pinça de madeira pega o pedaço; quarto de barra; um selo "PINÇA DE MADEIRA OK" | fer-quartos, fer-pinca-madeira |
| 7 | Mas só nisso. A pinça de ferreiro você mesmo forja. | Pinça de madeira some da mão; ele forja a pinça de ferreiro | fer-pinca-madeira, fer-pinca-fazer |
| 8 | Ela pede Ferraria um, três carvões e dois quartos de barra. No nível três, o jogo ensina sozinho. | Painel: Ferraria 1 · 3 carvões · 2 quartos; nível 3 acende "APRENDE SOZINHO" | fer-pinca-fazer |
| 9 | Chapa de aço pede Ferraria quatro. A chapa pequena é a base das armaduras. | Bloco de aço na bigorna → chapa; régua em 4; sombra de armadura ao fundo (gancho do EP42) | fer-chapa |
| 10 | Os livros de Ferraria vão do um ao dez, em cinco volumes. | Cinco livros I a V, um por palavra, com os níveis | fer-livros |
| 11 | Ou comece com Conhecimento em Ferraria: seis pontos, e já vem com Ferraria dois. | Tela de traço (réplica) com o traço marcado; Ferraria +2 | fer-traco |
| 12 | Você forjaria primeiro a pinça ou a armadura? | Pinça e peça de armadura lado a lado, joinha; COMENTA AÍ | — |

## Aberto antes de virar cena
- Onde se acha a primeira sucata/pinça: **sem fato validado**; a cena 0 só mostra a troca de pinça, sem dizer de onde vem.
- Pinça de madeira quebra? A tag `breakonsmithing` existe, mas o efeito não foi lido no jar: nenhuma fala afirma quebra. Ler no jar antes de mostrar desgaste.
- Réplica da tela de traços (cena 11): usar print de `referencias/telas-do-jogo/` se existir; senão cartão/chip.
- Capa (proposta): SEM PINÇA / SEM FERRO · selo B42. Só no render final.
