---
ep: 54
tema: Barricada: quatro tábuas num lado × barras de metal (vida pelo código)
responsavel: bruno
status: rascunho
nicho: barricada
build: B42.22
fatos: [barr-resistencia, barr-ferr, barr-ordem]
---

# EP54 — Barricada: quatro tábuas passam a barra · ROTEIRO v3 (rascunho, 15/12/2026)

Plano: `canal/plano-ep48-55.md` "EP54". Formato: `canal/processo/17-roteiro-profissional.md`. Molde de modal: `roteiros/ep47-corte-ruim.md` + `projeto/ep47.cfg.js` (kit `H.modal`).

## Por que este ângulo
- **Valor:** um eixo só, força com número do código: tábua 1.000, barras de metal 3.000 (`barr-resistencia`, jar B42.22). Conferido no jar (15/12): `IsoBarricade.Damage` tira o dano só da tábua de fora (`plankHealth[3]` → `[0]`); acabou uma, a próxima segura. Num lado, 4 tábuas = 4 × 1.000 = 4.000 > 3.000.
- **Diferente do EP17:** lá foi "sem números", visão pelas barras e luz/Lençol. Aqui **nada** de visão, luz ou Lençol (cortado da v2): só a conta e o custo de cada uma.
- **Custo:** 1 cenário (sala de dia, 2 janelas), sem zumbi, sem plano externo; modais só `Q.conta`/`Q.linha`/`Q.card` do kit.

**Ideia-guia:** barra de metal aguenta o triplo de uma tábua; quatro tábuas no mesmo lado aguentam mais, e só pedem martelo.
**Gancho (0–2 s depois da abertura):** "Barra de metal aguenta o triplo da tábua. Quatro tábuas aguentam mais."
**Virada (capa):** 4 × 1.000 = 4.000 > 3.000. Capa: **4 TÁBUAS > BARRA**.
**Regra prática:** sem maçarico, quatro tábuas no lado.
**Lugar:** PENDENTE (bloqueante) — `cenario_para.py "barricada"` = SEM CENÁRIO ADAPTADO. Sugerir ao Jose `casaDentro` com 2 janelas (só interior). Não criar nem usar outro sem ok (CLAUDE.md 12).
**Abertura:** "Noite na mata" (`await prepararAbertura(); window.EP.abertura = aberturaFogueira;`, `OFF: 2.0`).
**Elenco (conferir `catalogo_aviso.py --ficha 54` no dia):** `PZ.SOBREVIVENTE` sem mochila; janela A com barras de metal *; janela B com tábuas (1 → 4) *; Martelo de Garra + Tábua *; Maçarico de Solda (só ícone/3D na modal de custo) *. `*` = conferir id/aprovação; o que faltar sai da malha do jogo (regra 14).
**Luz:** dia, interior claro (sem noite: a luz não é tema).

## Folha de takes

Câmera `camOn(personagem, .47)` na sala, janela A à esquerda, B à direita. Modais na faixa y 1285–1545, `pesAcimaModais()`. Saída da modal pela regra nova (`qualidade-de-take.md` §4): `Q.esconde(ids, início da frase seguinte)`, fade de 6 quadros; máx. 2 modais. Placa no mundo = vida de cada janela barricada (presa à janela); conta e comparação = modal.

| # | fala | o que ele faz e por quê | objeto 3D | modal / placa (entra `Q.fr` / sai) | som do jogo | fato |
|---|---|---|---|---|---|---|
| 0 | (abertura 2 s) | "Noite na mata" → capa | — | — | ambiente da abertura | — |
| 1 | Barra de metal aguenta o triplo da tábua. | Ele bate de leve na grade da janela A (mostra de que fala). | janela A com barras | placa no mundo "3.000" na janela A em "triplo" `Q.fr(1,.5)`; sai em `Q.esconde` no início da fala 2 | batida na grade * | barr-resistencia |
| 2 | Quatro tábuas aguentam mais. | Ele vira para a janela B, ainda vazia, Tábua na mão. | janela B, Tábua | `Q.linha` "4 TÁBUAS > BARRA?" `Q.fr(2,.4)`; sai no início da fala 3 | — | barr-resistencia |
| 3 | Uma tábua: mil. No mesmo lado, cabem quatro. | 1 martelada visível na janela B (martelo bate → tábua aparece), corte para B com 4 tábuas. | janela B, Martelo de Garra | placa no mundo "1.000" na 1ª tábua pregada em "mil"; `Q.conta` "TÁBUAS" 1→4 em "quatro" `Q.fr(3,.6)`; fica no take 4 (exceção 1: mesma conta) | martelo pregando (do jogo) ×1 | barr-resistencia |
| 4 | O zumbi gasta uma por vez: quatro mil. Passa a barra. | Ele dá um passo para trás; A e B no quadro (comparação). | janelas A e B | a conta vira `Q.linha` "4.000 > 3.000" `Q.V` em "passa" `Q.fr(4,.7)` (virada = capa; fica até o corte, exceção 2); placa "4.000" na B ao lado da "3.000" na A | — | barr-resistencia (+ fato novo, ver pendências) |
| 5 | E a barra pede maçarico. A tábua, martelo e prego. | Ele levanta o Martelo de Garra (o custo na mão). | Martelo de Garra | sai a anterior no início da fala; `Q.card` 2 linhas: "BARRA: MAÇARICO DE SOLDA" `Q.NAO` / "TÁBUA: MARTELO + PREGO" `Q.SIM` `Q.fr(5,.5)`; sai no início da fala 6 | — | barr-ordem, barr-ferr |
| 6 | Sem maçarico? Quatro tábuas no lado. | Ele prega a última tábua que faltava numa 2ª janela (ação concreta da regra). | janela B | placas no mundo saem com fade de 6 quadros no início da fala 6; sem modal nova | martelo pregando | barr-resistencia |
| 7 | Quantas tábuas tem a sua janela? | Ele de frente, conferindo a janela B. | janela B | chamada final | — | — |

Ritmo: 1 elemento novo a cada ~3 s; ~24 s com a abertura.

## Cuidados com os fatos
- Números só os de `barr-resistencia` (1.000 / 3.000) e a soma 4.000, que vem do jar (abaixo). Chapa de metal (5.000) fora: o EP17 já deu.
- "No mesmo lado": o vídeo compara lado contra lado; não fala do outro lado (`barr-lados` é só web, não entra).
- "Gasta uma por vez" = `IsoBarricade.Damage` (dano só na tábua de fora; zerou, passa à próxima). Precisa virar fato com id em `info-validada/barricadas.md` antes da prévia.
- Custo só qualitativo: maçarico (`barr-ordem`), martelo + tábua + pregos (`barr-ferr`). Sem quantidade de pregos nem tempo: não há fato.
- Nomes: "Martelo de Garra", "Tábua", "Pregos", "Maçarico de Solda" conferidos em `nomes-ptbr.md` (linhas 157, 174); na fala, "maçarico" é coloquial.

## Precisa do ok do Jose (bloqueante)
- **Lugar:** sem cenário do nicho "barricada"; sugerir `casaDentro` com 2 janelas. Nada de cfg antes disso.
- **Número na tela** (1.000 / 3.000 / 4.000): o EP17 foi "sem números" por decisão dele; agora o número vem do código (B42.22). Sem ok, o tema cai.
- Itens fora do catálogo aprovado: janela com barras de metal, janela com 1–4 tábuas (extrair do jogo ou trocar pelo tema reserva).
- Música: aprovada da lista (não usar `barricading` sem ok).

## Pendências técnicas
- Fato novo (ex.: `barr-tabuas-soma`): "dano vai na tábua de fora; 4 tábuas num lado = 4.000" com fonte `projectzomboid.jar B42.22: IsoBarricade.Damage (plankHealth[3..0])` → `validar.py --gerar`.
- Arquivo ainda se chama `ep54-luz-janela.md`; renomear para `ep54-tabuas-barra.md` (não feito nesta rodada: só este arquivo podia mudar).
- Som `*` da grade no catálogo.
- Depois do cfg: conferência 17 §6, `validar.py --ep 54` com 0 erros, CHANGELOG.
