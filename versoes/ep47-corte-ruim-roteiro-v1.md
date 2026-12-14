---
ep: 47
tema: Corte Ruim
responsavel: bruno
status: rascunho
nicho: Abate e esquartejar
build: B42.22
fatos: [aba-nivel-corte, aba-nivel-quantidade, aba-xp]
video: rascunho v3 (14/12); voz provisória
---

# EP 47 — Corte Ruim · ROTEIRO v1 (rascunho, 14/12/2026)

Pauta: terça 15/12, 18h30 (`canal/pauta-semana-2026-12-15.md`). Objetivo: salvar. Formato: `canal/processo/17-roteiro-profissional.md`.

**Ideia-guia:** quem decide a qualidade da carne é o nível de Abate, não o animal.
**Gancho:** perda concreta (`aba-nivel-corte`). **Virada:** o Corte Nobre dá o triplo de XP, então o começo é o mais lento.
**Ângulo novo:** o EP38 ensinou o gancho de açougueiro. Este é só sobre o corte e o nível. Nenhuma fala repete o EP38.
**Abertura:** nova (`aberturaFogueira`). **Lugar:** `fazenda()` (nicho "Abate e esquartejar"), na trilha em frente ao celeiro. **Luz:** dia, fixa.

## Folha de takes

| # | fala | take | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|
| 0 | Com Abate zero, toda carne que você tira sai Corte Ruim. | Ele agachado, de perfil na ponta do corpo da vaca, esquartejando (`s_makinglow`); Faca de Caça na mão (`w_knife`) | vaca do jogo (`A_cow`, `cow_dead`), `objeto.huntingknife` | título "ABATE 0 / CORTE RUIM" | — | aba-nivel-corte |
| 1 | No Zomboid, cada carne do animal sai em um de três cortes: Nobre, Comum ou Ruim. | Ele se levanta (mistura de 10 quadros) e vira para a câmera; a carne atrás do corpo, onde nada cobre | `objeto.steak`, `objeto.beef` | 3 quadros de item, um por palavra: Corte Nobre, Comum, Ruim | — | aba-nivel-corte |
| 2 | E o corte muda a comida: o Nobre mata três vezes mais fome que o Ruim. O Comum, duas. | Ele de frente; a carne atrás do corpo | carne | 3 barras: fome ×3, ×2, ×1 | — | aba-nivel-corte |
| 3 | Quem decide o corte é o seu nível de Abate. No zero, a chance de corte bom é zero. | Ele olha o corpo | vaca, faca | barra "Abate nível 0"; selo "CORTE BOM: 0" | — | aba-nivel-corte |
| 4 | Animal maior e com mais carne aumenta a chance. Mas sem nível, não adianta. | Plano aberto: o corpo inteiro da vaca | vaca, carne | "TAMANHO × CARNE × NÍVEL"; "NÍVEL 0 = CHANCE 0" | — | aba-nivel-corte |
| 5 | O nível também traz mais carne: a cada dois níveis, dez por cento a mais. No dez, cinquenta. | Ele de frente, carne ao lado | carne | "A CADA 2 NÍVEIS: +10%"; selo "NÍVEL 10: +50%" | — | aba-nivel-quantidade |
| 6 | E como o nível sobe? Esquartejando. Cada item que você tira dá experiência de Abate. | Ele vira para o corpo e agacha de novo (`s_makinglow`) | vaca, 1 carne | "CADA ITEM TIRADO = XP DE ABATE" | — | aba-xp |
| 7 | Só que o Corte Nobre dá o triplo da experiência do Ruim. O começo é o mais lento. | Ele de frente | carne | 2 barras: XP ×3 e ×1 | — | aba-xp |
| 8 | Então não gaste o seu melhor animal com Abate zero. Suba o nível antes. | Plano aberto; joinha (`s_thumbsup`) | vaca | título "SUBA O NÍVEL ANTES" | — | (regra prática) |
| 9 | Você já esquartejou no zero sem saber? Manda pra quem só tira Corte Ruim. | Ele de frente | — | chamada | — | — |

## Cuidados com os fatos
- Não dizer que o gancho muda o corte: a conta depende só do nível, do tamanho e da carne do animal.
- Frase 3: "chance zero" vem da conta (base × tamanho × carne × nível/7): com nível 0 o resultado é 0.
- Frase 8 é conselho, sem número nem selo de fato.
- Não citar quanto XP dá cada animal (só a vaca tem número validado).

## Pendências do rascunho
- Abertura nova (`aberturaFogueira`) depende da aprovação do Jose; sem ok, volta `aberturaZumbi`.
- Voz real (ElevenLabs) e prévia para o Jose.
