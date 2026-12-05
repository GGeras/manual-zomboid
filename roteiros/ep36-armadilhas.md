---
ep: 36
tema: Armadilhas
responsavel: jose
status: aprovado
build: B42.22
fatos: [arm-longe, arm-isca-certa, arm-isca-fresca, arm-horario, arm-lugar, arm-nivel, arm-recolocar, arm-barulho, arm-aprender]
video: final pronto para render (05/12): voz real ElevenLabs (36 s), luz filtrada pela copa, inspeção 0 avisos, capa v5; falta rodar o final.bat
---

# EP 36 — Armadilhas · ROTEIRO v1 (rascunho, 05/12/2026)

**Ideia-guia:** a armadilha não falha por sorte: ela segue regras de isca, hora e lugar. Quem sabe as regras enche a panela.
**Gancho:** surpresa/contradição, fato de `info-validada/` (`arm-longe`): a armadilha só captura com você longe. Sem "5 regras", sem instrução.
**Números:** só os de `info-validada/armadilhas.md` (dias de frescor da isca, horário 19h–5h). Pesos de lugar (2, 10, 12…) não viram número no vídeo: barra sem escala.
**Abertura:** padrão do canal (`aberturaZumbi`). **Lugares:** mata/horta perto do `lago()` ou `fazenda()` (reusar o aprovado; ver `canal/lugares-de-gravacao.md`).
**Estrutura:** gancho (0) · isca certa e fresca (1–2) · hora e lugar (3–4) · nível (5) · depois da captura (6–7) · fecho com pergunta (8).

## Frases (narração)

| # | Fala | VISUAL | Fatos |
|---|---|---|---|
| 0 | [tenso] Sua armadilha só pega alguma coisa quando você vai embora. | Abertura padrão → armadilha de caixa no mato; o sobrevivente se afasta e o cartão LONGE entra; perto, cartão PERTO ✗ | arm-longe |
| 1 | [curioso] Cada animal só vem com a isca dele: coelho quer cenoura, esquilo quer amendoim, rato quer queijo. | Três armadilhas; cartão por animal com o ícone da isca no instante da palavra | arm-isca-certa |
| 2 | [sério] E a isca tem que estar fresca: o repolho dura dois dias, a cenoura seis. | Isca na armadilha; barra de frescor cai; chips REPOLHO 2 DIAS · CENOURA 6 DIAS | arm-isca-fresca |
| 3 | [calmo] Coelho, esquilo e guaxinim só caem das sete da noite às cinco da manhã. | Céu escurece; relógio 19h → 5h; animais aparecem só nessa faixa | arm-horario |
| 4 | [confiante] O lugar também manda: na mata a chance é bem maior do que na cidade. | Dois cartões lado a lado, MATA × CIDADE, barras sem escala | arm-lugar |
| 5 | [sério] Subiu de nível em Armadilhas? Recolha e coloque de novo: vale o nível da hora em que você colocou. | Barra da habilidade sobe; menu Remover Armadilha → Colocar Armadilha | arm-nivel |
| 6 | [calmo] Capturou? A isca some. Coloque outra. | Animal na armadilha; isca desaparece; menu Adicionar Isca | arm-recolocar |
| 7 | [tenso] E o bicho preso faz barulho: pode atrair zumbi. | Animal preso; ondas de som; zumbi aparece ao longe | arm-barulho |
| 8 | [curioso] Qual armadilha você montaria primeiro? | Mato; cartões CAIXA × LAÇO × GRAVETOS; COMENTA AÍ | arm-aprender |

## Itens novos ou ainda não aprovados (avisar o Jose)
- Conferir no catálogo (`python ferramentas/catalogo_aviso.py --aprovados`) o que já existe de armadilha, animais pequenos e iscas antes de criar.
- Armadilhas, animais pequenos (coelho, esquilo, rato, guaxinim): conferir se há modelo/ícone no repo; sem eles, só ícone ou chip.
- Ícones de isca (`Item_Carrots`, `Item_Cabbage`, `Item_Cereal` existem; manteiga de amendoim e queijo: conferir).
- Frase 8 usa só o nome das armadilhas; as revistas e as receitas (`arm-aprender`, `arm-receitas`, `arm-comeca`) ficam de reserva para uma frase extra, se a duração pedir.
- Reserva de fatos não usados: `arm-isca-some`, `arm-colocar`, `arm-quebra`, `arm-vivo`, `arm-tipos`, `arm-presas`.

**Capa v5 (grupo ESTOQUE, esquerda):** SUA ARMADILHA / SÓ PEGA LONGE · chip 19H–5H.
