---
ep: 34
tema: Sementes
responsavel: jose
status: aprovado
build: B42.22
fatos: [sem-fruto, sem-uma, sem-estagio, sem-quantidade, sem-cuidado, sem-apodrece, sem-proprio, sem-inteiro]
video: voz real ElevenLabs (06/12, Jhony Tygas); final pelo ferramentasinal-ep34.bat; capa v5 só no final
---

# EP 34 — Sementes · ROTEIRO v2 (rascunho, 05/12/2026)

**Ideia-guia:** comida que parece perdida vira o próximo plantio.
**Gancho:** surpresa/contradição (gancho B, escolhido pelo Jose em 05/12: perder semente não pesa, porque há muita no jogo), fato `sem-fruto`.
**Não repetir:** EP12 e EP28 (meses, água, mato, inverno). Aqui é só semente.
**Números:** só os de `info-validada/sementes.md`. Nenhum prazo em dias para florescer ou apodrecer a planta (muda com o sandbox).
**Abertura:** padrão do canal (`aberturaZumbi`). **Lugar:** cozinha de `casaDentro()` (tomate podre) → `horta()` (EP28), melhorando sem trocar.
**Estrutura:** gancho (0) · como tirar e plantar (1–2) · batata (3) · semente direto da planta (4–6) · fecho com pergunta (7).

## Frases (narração)

| # | Fala | VISUAL | Fatos |
|---|---|---|---|
| 0 | [curioso] Não joga fora o tomate podre: ele ainda dá semente. | Abertura padrão → cozinha: tomate podre indo para o lixo; a mão para; cai uma semente | sem-fruto |
| 1 | [calmo] Com uma faca ou pinça, Coletar Sementes tira uma semente de cada tomate. Pimentão, pepino e abóbora também. | Tomate podre + faca; menu Coletar Sementes; ícones de pimentão, pepino e abóbora no instante da palavra | sem-fruto |
| 2 | [confiante] Cada semente planta um quadrado. Juntou várias, montou o canteiro. | Horta: quadrados do canteiro recebendo uma semente cada | sem-uma |
| 3 | [animado] E a batata nem precisa disso: planta a própria batata, se estiver inteira, crua e sem estar podre. | Batata vai do inventário para o sulco; cartões INTEIRA ✓ CRUA ✓ PODRE ✗ | sem-proprio, sem-inteiro |
| 4 | [calmo] Já o repolho só dá semente se passar do ponto, até aparecer como Florescendo. | Canteiro de repolho; rótulo PRONTA PARA COLHEITA troca para FLORESCENDO | sem-estagio |
| 5 | [confiante] Aí você leva a colheita e ainda ganha sementes: metade do número de colhidos. | Colheita; chips de exemplo 4 REPOLHOS → 2 SEMENTES | sem-quantidade |
| 6 | [sério] Mas continue cuidando. Faltou água ou veio doença forte, ela não chega lá. E se esperar demais, apodrece. | Regador e barra de água; depois a planta escurece e apodrece | sem-cuidado, sem-apodrece |
| 7 | [curioso] O que você plantaria primeiro: tomate ou batata? | Dois canteiros lado a lado; COMENTA AÍ | sem-fruto, sem-proprio |

## Itens a conferir antes das cenas
- Catálogo (`python ferramentas/catalogo_aviso.py --aprovados`): reusar o que já está aprovado na horta.
- Sprite da planta no estágio Florescendo (repolho): usar o original (`farming_vegetableconf_vegetables_sprites.lua`); sem ele, avisar o Jose.
- Ícones de semente, batata, tomate podre, faca e pinça: conferir em `projeto/assets/items/`.
- Tela do menu "Coletar Sementes": só como réplica de print real; sem print, chip.
- Ícones de pimentão, pepino e abóbora; lixeira do jogo na cozinha.
- Reserva de fatos não usados: `sem-direto`, `sem-pacote`, `sem-nao-estraga`.

**Capa v5 (grupo ESTOQUE, direita):** TOMATE PODRE / VIRA HORTA.
