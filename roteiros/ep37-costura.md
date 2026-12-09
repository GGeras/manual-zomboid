---
ep: 37
tema: Costura
responsavel: jose
status: aprovado
build: B42.22
fatos: [cost-defesa, cost-furo, cost-segurou-furou, cost-material, cost-tecidos, cost-nivel, cost-furo-remendo, cost-acolchoar, cost-restaurar, cost-um-por-parte]
video: v5 (05/12) com voz real, capa v5 pronta; final pelo ferramentas/final-ep37.bat
---

# EP 37 — Costura · ROTEIRO v1 (rascunho, 05/12/2026)

**Ideia-guia:** a roupa é a sua armadura; costurar é manter a defesa de pé. Aqui está o que a agulha faz de verdade.
**Gancho:** perda concreta, fato de `info-validada/` (`cost-furo`): parte furada não dá defesa nenhuma.
**Números:** só os de `info-validada/costura.md` (Costura 8 e 10; tecidos Pano 5/0, Jeans 10/5, Couro 20/10). Não prometer nada fora da tabela.
**Abertura:** padrão do canal (`aberturaZumbi`). **Lugares:** cena interna de `casaDentro()` (sala/quarto, aprovado); sem trocar o cenário.
**Estrutura:** gancho (0) · como a defesa funciona (1–2) · como remendar (3–4) · nível (5) · furo × acolchoar (6) · restaurar (7) · limite (8) · fecho com pergunta (9).

## Frases (narração)

| # | Fala | VISUAL | Fatos |
|---|---|---|---|
| 0 | [tenso] Furou a jaqueta? Aquela parte fica sem defesa nenhuma. | Abertura padrão → zumbi arranha; furo aparece na jaqueta; cartão DEFESA 0 | cost-furo |
| 1 | [calmo] A defesa da roupa é a chance de o ataque não te ferir. As camadas somam, até cem. | Tela da roupa (print real); camadas empilham; barra até 100 | cost-defesa |
| 2 | [sério] E mesmo quando a roupa segura, ela ainda pode furar. | Ataque barrado; furo abre na jaqueta; chip PODE FURAR | cost-segurou-furou |
| 3 | [curioso] Para remendar você precisa de agulha, linha e um tecido limpo. | Bancada: ícones Agulha, Linha, Pano; um por vez, no instante da palavra | cost-material |
| 4 | [confiante] O couro protege mais que o jeans, e o jeans mais que o pano. | Três cartões PANO · JEANS · COURO; barras crescentes sem escala | cost-tecidos |
| 5 | [calmo] O remendo cresce com a sua Costura, até o nível dez. | Barra de Costura sobe 0 → 10; o remendo ganha força | cost-nivel |
| 6 | [sério] Remendar o furo deixa só a defesa do remendo. Acolchoar uma parte inteira soma com a da roupa. | Dois cartões lado a lado: REMENDAR FURO (só remendo) × ACOLCHOAR (roupa + remendo) | cost-furo-remendo, cost-acolchoar |
| 7 | [empolgado] Com Costura oito e o tecido igual ao da roupa, o furo se fecha como novo. | Régua de Costura 8; furo fecha; cartão TOTALMENTE RESTAURADO | cost-restaurar |
| 8 | [sério] Mas só cabe um remendo por parte de cada peça. | Peça com um remendo; segundo remendo bloqueado ✗ | cost-um-por-parte |
| 9 | [curioso] Qual peça você remendaria primeiro? | Jaqueta × calça × bota; COMENTA AÍ | cost-tecidos |

## Itens novos ou ainda não aprovados (avisar o Jose)
- Conferir no catálogo (`python ferramentas/catalogo_aviso.py --aprovados`) roupas, furos e a tela de roupa antes de criar.
- Tela da roupa/saúde: usar réplica de print real (`referencias/telas-do-jogo/`); sem print do menu Remendar, só ícone ou chip.
- Ícones: `Item_AramidThread` existe; Agulha, Linha, Pano, Tiras de Jeans e Tiras de Couro: conferir o nome do ícone certo no repo.
- Animação de costurar: sem clipe extraído até conferir em `pipeline/pz/lista.json`; sem ele, personagem parado + ícone.
- Reserva de fatos não usados: `cost-remover`, `cost-linha`, `cost-tiras`, `cost-xp`.

**Capa (proposta):** FUROU / SEM DEFESA · selo B42. Só no render final.
