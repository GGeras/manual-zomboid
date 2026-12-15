---
ep: 50
tema: Couro no frio
responsavel: bruno
status: rascunho
nicho: Couro
build: B42.22
fatos: [cou-secar, cou-estacoes, cou-secar-prazo]
---

# EP50 — Couro no frio · ROTEIRO v3 (rascunho, 15/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md`. Molde de modais: `H.modal` (`projeto/ep47.cfg.js`). Saída da modal: `canal/qualidade-de-take.md` §4 (sai em 6 quadros pelo `Q.esconde` no início da frase seguinte; máx. 2 na tela).

## Por que este ângulo (v3)
- **v2 caiu** (crítica 15/12): "jogou o cérebro fora" era falso. Curtir gasta a tigela de mistura em qualquer temperatura (`cou-curtimento`); no frio nada se perde, só o tempo. Sem fato de perda, sem gancho de perda.
- **Valor:** a surpresa da curva. Metade do calor **não** é o dobro da espera: 20 °C = 7 dias, 10 °C = 28 dias (4×), 0 °C = não seca (`cou-secar-prazo`). Decisão prática: seque com 20 °C ou mais.
- **Diferença do EP39:** o EP39 leu os números numa lista dentro de um vídeo de 20 falas. Aqui é uma ideia só, a **proporção** (metade do calor, 4× o tempo), que o EP39 não mostrou. Sem cérebro, tigela, tiras nem take de barril (tudo isso é do EP39). Chuva fica de fora (EP49).
- **Colisão com o EP49** ("frio derruba"): a virada aqui é a conta (4×), não "frio é ruim"; capa sem a palavra FRIO. Mesmo assim, não lançar colado no EP49 (ver pendências).
- **Custo:** um cenário (`fazenda`, pátio do EP39, sem mudar nada), luz de dia nublado fixa, **sem neve** (temperatura vive só na modal, como o frio no EP49), 2 objetos, 3 modais do kit. ~24 s.

**Gancho:** "Dez graus não é metade do calor. Pro couro, é quatro vezes a espera."
**Virada (capa):** "10 °C = 28 DIAS".
**Regra prática:** seque o couro com 20 °C ou mais.
**Lugar:** `fazenda` (único cenário do nicho "couro", `cenario_para.py`), Suporte para Secagem de Couro do pátio do EP39. Sem clima novo (lugar travado: nada muda).
**Abertura:** `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` antes do cenário; `OFF: 2.0`.
**Elenco (conferir com `catalogo_aviso.py --ficha 50` no início do EP):**
- Suporte para Secagem de Couro: `vegetacao.crafted_skins_drying_01`* ou `crafted_05_74`* (* = não aprovado; ok do Jose).
- Couro esticado no suporte: `movel.crafted_05_132` (aprovado).
- Couro na mão: `objeto.leather_brown_medium` (aprovado).
- Personagem fixo `PZ.SOBREVIVENTE`, sem mochila.
- Sem Barril de Tanino, tigela, cérebro nem faca (cortados).

## Folha de takes
Modais na faixa y 1285–1545, `pesAcimaModais()` a cada quadro; `Q.V` bom, `Q.A` passando, `Q.R` perde. 1 número novo por frase. Placa no mundo só para o que existe no cenário (o couro); dias e regra = modal. Máx. 2 elementos na tela.

| # | fala | o que ele faz e por quê | objeto 3D | modal (peça · entra · sai) | som do jogo | fato |
|---|---|---|---|---|---|---|
| A | — (2 s) | `aberturaFogueira`, fecha na capa | — | — | o da abertura | — |
| 0 | Dez graus não é metade do calor. Pro couro, é quatro vezes a espera. | Ao lado do suporte com o couro esticado, ele toca o couro e balança a cabeça (ainda úmido). Gancho no corpo, sem modal. | suporte, couro esticado | nenhuma (gancho limpo; a capa diz) | ambiente externo do pátio (nome do arquivo a conferir; sem achar, só a voz) | cou-secar-prazo |
| 1 | Todo couro curtido vai molhado pro suporte. | Couro na mão, ele o estica no suporte (1 gesto, sem caminhada: já está ao lado). | couro na mão → couro esticado | placa **no mundo** no couro: "MOLHADO" `Q.A` em "molhado" · sai no início da frase 2 | o mesmo ambiente | cou-secar, cou-estacoes |
| 2 | Com vinte graus ou mais, seca em sete dias de jogo. | Ele recua 1 passo; câmera em aproximação lenta no couro (movimento barato, sem take morto). | suporte, couro | `Q.dias(k,'20 °C',[{d:7,cor:Q.V}], Q.fr(2,.4), …, 28)` (escala de 28 para caber a 2ª linha); `Q.num` 0→7 em "sete" · **fica** (exceção 1: a frase 3 completa a mesma conta) | ambiente | cou-secar-prazo |
| 3 | Com dez graus, não dobra. São vinte e oito dias. | Mesma aproximação, agora mais perto; ele cruza os braços (espera). | suporte, couro | 2ª linha do mesmo `Q.dias`: '10 °C' {d:28,cor:Q.A} em "dez" `Q.fr(3,.2)`, `Q.num` 0→28 em "vinte e oito" (o `Q.dias` com 2 linhas = 1 elemento) · sai inteiro no início da frase 4 | ambiente | cou-secar-prazo |
| 4 | Com zero grau ou menos, não seca. | Plano fixo do couro, nada muda nele. | suporte, couro | `Q.selo` "10 °C = 28 DIAS · 0 °C NÃO SECA" `Q.R` em "não seca" (= capa) · sai no início da frase 5 | ambiente | cou-secar-prazo |
| 5 | Então seque o couro com vinte graus ou mais. | Ele olha para a câmera e aponta o couro: a regra virando decisão. | suporte, couro | `Q.linha` "SEQUE COM 20 °C OU MAIS" `Q.V` em "seque" `Q.fr(5,.2)` · fica até o corte (exceção 2) | ambiente | cou-secar-prazo |
| 6 | Quanto tempo seu couro ficou no suporte? Manda pra quem curte couro. | De frente, couro ao fundo, joinha (`s_thumbsup`). | suporte, couro | chamada do fecho | ambiente contínuo (sem silêncio) | — |

Duração estimada: ~24 s com abertura (7 frases curtas). Tempos finais pelo `check_vo.py` na voz real.

## Cuidados com os fatos
- Números só de `cou-secar-prazo`: 20 °C ou mais → 7 dias; 10 °C → 28 dias; 0 °C ou menos → não seca. "Não dobra" é conta sobre esses dois números (7 → 28), sem número novo. 40 °C e chuva **ficam de fora**.
- "Não seca" = enquanto fizer 0 °C ou menos; nunca "não seca nunca" nem "estraga": o fato não diz que o couro se perde.
- Sem fala sobre curtir conforme a temperatura (não há fato): a regra é sobre **secar**.
- Sem relação estação × temperatura, sem "dentro de casa seca mais rápido" (o jogo usa a temperatura do ar do local, mas a de dentro de casa não está validada).
- Nomes: Suporte para Secagem de Couro, Couro (Bruto), Curtir Couro (`nomes-ptbr.md`). Nunca "varal". "Molhado" = chip da linha 40 de `nomes-ptbr.md`.

## Críticas de 15/12 não aplicadas
- "Nome do item molhado / Tigela de Mistura no modal": sem efeito, tigela e item molhado saíram do roteiro.
- "Neve no lugar travado": resolvido tirando a neve (temperatura só na modal).

## Precisa do ok do Jose
1. Ângulo v3 (proporção 7 → 28 dias) no lugar do v2 (cérebro perdido, premissa falsa).
2. Suporte (`crafted_skins_drying_01`/`crafted_05_74`) ainda não aprovado no catálogo.
3. Ordem de lançamento: não colar o EP50 logo depois do EP49 (dois vídeos de frio seguidos).
4. Som ambiente do pátio: conferir o nome do arquivo do jogo; sem achar, fica só a voz + música.
5. Conferência 17 §6 e `node pipeline/inspect.mjs 50` quando houver cfg.
