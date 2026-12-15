---
ep: 49
tema: Pesca na chuva
responsavel: bruno
status: rascunho
nicho: pesca
build: B42.22
fatos: [pesca-chance, pesca-anzol, pesca-espera, pesca-temperatura, pesca-hora-clima, pesca-janela, pesca-perto, pesca-margem]
luz: fim de tarde chuvoso (18h–21h, o próprio horário bom da pesca): céu azul-acinzentado, sol baixo e fraco do oeste com sombra 3D longa e macia, lampião aceso na ponta do píer; frio azul na fala 6, neblina do jogo nas falas 7–8; luzSandbox + sombra do sol em tudo que tem malha, sem sombra redonda
acao: sem clipe de pescar no jogo exportado; Vara de Pesca (malha do jogo) presa à mão com a ponta na boia, a vara dá o tranco na mordida; ajoelhar para trocar o anzol (s_makinglow), tremer de frio (s_shiver), girar o corpo para o sol e para a neblina, relançar (a boia voa da beira para longe), joinha do jogo (s_thumbsup)
destaque: nível A no take 0 (CHUVA ×1,2 + ANZOL ×1,2 = MORDIDA contando 80→100%) e no take 2 (ANZOL 96% × CHUVA 115% → MORDE ✓)
variacoes: boia (bobbermodel), caixa de anzóis, isca, linha, peixes do jogo no píer (achigã, bluegill), barril de chuva, lampião, praia oeste (fala 10)
---

# EP49 — Pesca na chuva · ROTEIRO v5 (rascunho, 15/12/2026)

Pauta: `canal/pauta-semana-2026-12-15.md` (qua 16, 18h30). Formato: `canal/processo/17-roteiro-profissional.md`. Molde: EP48 v5 (escala real, `H.modal`, luz do tema, câmera aberta e perto só na demonstração).
v4 em `versoes/ep49-pesca-chuva-roteiro-v4.md`. **Por que a v5 (Bruno 15/12: "mesmas regras do 48; pesca é o conteúdo que o público mais valoriza"):** relendo o código (`media/lua/shared/Fishing/Bobber.lua`), a chuva também entra no **sorteio da mordida** (`attractFish`: 0,8 × temperatura × clima × horário × anzol × cardume), e não só na espera. O gancho da v4 ("na chuva num dia bom não adianta nada") estava errado. O código também deu dicas novas e práticas: boia perto de você (×3 na espera) e perto da margem (×2 e peixe menor), e a janela de pesca, que só mostra o vento com Pesca 8. Fatos corrigidos/novos em `info-validada/pesca.md`: `pesca-espera` (corrigido), `pesca-janela` (corrigido: tem linha "Vento"), `pesca-chance`, `pesca-margem`, `pesca-perto` (novos).

## Por que este ângulo
- **Valor:** o vídeo entrega a conta inteira da pescaria (sorteio + espera) e o que liga e desliga cada bônus, com regra prática no fim. Quatro dicas que só o código mostra: chuva + anzol passa de 100%, neblina/vento apagam a chuva, a janela esconde o vento até Pesca 8, a distância da boia.
- **Diferença:** o EP30 disse só "morde mais no amanhecer e na chuva; neblina, vento e frio atrapalham". Aqui entram os números (80%, ×1,2, mínimo da espera, faixas de temperatura) e o porquê; nenhuma fala repete o EP30.
- **Identidade:** fim de tarde chuvoso no píer do lago novo, lampião aceso, a boia e os anéis na água; cada condição aparece no cenário (frio com neve velha no píer, neblina do jogo engolindo o lago, praia para a margem).

**Ideia-guia:** a chuva ajuda duas vezes, mas tem coisa que apaga.
**Gancho (surpresa):** "Num dia bom de chuva, com anzol de verdade, toda tentativa vira mordida. Mas um clima apaga esse bônus."
**Virada (texto da capa):** CHUVA + ANZOL MORDE SEMPRE (selo: NEBLINA APAGA)
**Regra prática:** chuva sem neblina nem vento, anzol de verdade e boia longe.
**Lugar:** nicho "pesca" → o **lago novo do Sandbox** (`assets/sandbox/lago.cena.json`, Jose 15/12, mandado usar pelo Bruno), ponta do píer. Ajuste só no vídeo (o arquivo do Jose fica igual): caixa de anzóis e linha saem da mesa do acampamento para a ponta do píer, onde ele troca o anzol.
**Abertura:** "Noite na mata": `await prepararAbertura(); window.EP.abertura = aberturaFogueira;` antes do cenário; `OFF: 2.0` no cfg.
**Elenco:** `PZ.SOBREVIVENTE` (sem mochila); Vara de Pesca `fishingrod_modern` na mão (2 m); boia `bobbermodel` (12 cm: o real some no celular; os anéis na água ajudam a achar); itens do mapa com o maior lado em metros reais (regra do EP48: balde 32 cm, achigã 42 cm, caixa térmica 60 cm, lampião 28 cm...).

## Folha de takes

Modais só pelo kit (`const Q = H.modal`), faixa y 1285–1545, `pesAcimaModais()` a cada quadro; entram na palavra, saem por `Q.esconde` antes da frase seguinte.

| # | fala | o que ele faz e por quê | câmera | modal (entra na palavra) | som do jogo | fato |
|---|---|---|---|---|---|---|
| 0 | Num dia bom de chuva, com anzol de verdade, toda tentativa vira mordida. Mas um clima apaga esse bônus. | De pé na ponta do píer, vara na mão; a boia afunda em "mordida" e a vara dá o tranco | aberta (lago, píer, margem) → desce até ele e a boia | CHUVA ×1,2 + ANZOL ×1,2 = MORDIDA 80→100% (A); "MAS UM CLIMA APAGA ISSO" vermelho | chuva forte, poças, splash | pesca-chance |
| 1 | Com a boia na água, o jogo espera um tempo e sorteia a mordida. A chance começa em oitenta por cento. | Boia parada; um toque em "sorteia" | perto da boia e da linha | ESPERA → SORTEIO; CHANCE BASE 0→80% | splash leve | pesca-chance |
| 2 | Anzol de verdade multiplica por um vírgula dois. A chuva, por mais um vírgula dois. Passou de cem: morde sempre. | Ajoelha junto da caixa de anzóis e da isca (`s_makinglow`): troca o anzol | perto dele no píer | ANZOL 80→96% × CHUVA 96→115% → MORDE ✓ (A) | chuva | pesca-chance, pesca-anzol |
| 3 | E a espera tem um mínimo. De quinze a vinte e nove graus, você já está nele. | De volta ao ponto (corte: anzol trocado); a boia afunda logo | plano médio | barra ESPERA 15 A 29 °C = MÍNIMO (verde) | splash | pesca-espera, pesca-temperatura |
| 4 | Mas de zero a catorze graus a espera aumenta, e a chuva traz ela de volta ao mínimo. | A boia demora a fala toda; afunda em "ao mínimo" | plano médio, chega devagar | barras 0 A 14 °C (âmbar, maior) e + CHUVA (verde, mínimo), mesma escala | splash | pesca-espera, pesca-temperatura, pesca-hora-clima |
| 5 | Amanhecer e fim de tarde valem o mesmo que a chuva: das quatro às sete, e das dezoito às vinte e uma. | Vira o corpo para o sol baixo do oeste; a luz esquenta (o fim de tarde do próprio vídeo) | abre para o lago | AMANHECER 4H–7H · FIM DE TARDE 18H–21H = CHUVA ×1,2 | chuva | pesca-hora-clima |
| 6 | E os dois somam. Entre zero e menos dez graus, só a chuva não encurta a espera. Chuva no amanhecer, sim. | Corte para o frio: neve velha no píer, luz azul, ele treme (`s_shiver`); a boia afunda em "sim" | desce até ele | barras 0 A −10 °C + CHUVA (vermelha, cheia) e + CHUVA + AMANHECER (âmbar, menor) | splash | pesca-temperatura, pesca-espera, pesca-hora-clima |
| 7 | Agora o que apaga tudo: com neblina ou vento forte, a chuva não conta, e a chance de morder cai. | A neblina do jogo entra e engole o lago; ele gira o corpo olhando em volta | abre um pouco | NEBLINA ×0,8 · VENTO FORTE ×0,8 → CHUVA ✕ | vento | pesca-hora-clima |
| 8 | E a janela de pesca só mostra a neblina a partir de Pesca seis. O vento, só com Pesca oito. | Parado na neblina | chega nele | TEMPO: RUIM · PESCA 6; VENTO: RUIM · PESCA 8; ANTES: DESCONHECIDO (textos da janela, IG_UI PT-BR) | vento | pesca-janela |
| 9 | Por fim, distância. Boia a menos de três quadrados de você deixa cada nova espera três vezes maior. | Boia caída perto, dentro do anel vermelho de 3 quadrados (seta vermelha); em "três vezes" ele relança e a boia voa para longe (seta verde) | de cima, aberta | BOIA A < 3 QUADRADOS ×3 → CADA NOVA ESPERA 3× | linha, splash | pesca-perto |
| 10 | E perto da margem, a espera dobra e vem mais peixe pequeno. Pesca longe da beira. | Corte para a praia oeste: ele pesca na beira (seta vermelha na boia); em "Pesca longe" volta à ponta do píer (seta verde) | praia → píer | MARGEM ×2 → PEQUENO (bluegill) + · GRANDE (achigã) ÷2; LONGE DA BEIRA ✓ | chuva | pesca-margem |
| 11 | Resumindo: chuva sem neblina nem vento, anzol de verdade e boia longe. Vai pescar. | A boia afunda e ele fisga | abre para o lago inteiro | CHUVA SEM NEBLINA · ANZOL ✓ · BOIA LONGE (verde, um por vez) | splash, pegar peixe | regra prática |
| 12 | Manda pra quem guarda a vara quando chove. | Vira de frente, joinha (`s_thumbsup`), vara na mão | volta a ele | — | chuva | — |

Ritmo: 13 falas, ~66 s.

## Cuidados com os fatos
- Fonte: código do jogo B42.22 (`Bobber.lua getNibbleTime/attractFish/update`, `FishingUtils.lua`, `fishing_properties.lua`, `FishWindow.lua`). Vale o código.
- "Dia bom" na fala = 15 a 29 °C; as contas usam cardume normal (10 a 25 peixes, ×1). Com chuva e anzol de verdade: 0,8 × 1,2 × 1,2 = 1,152 → o sorteio (`ZombRand(100) < 115`) sempre passa.
- "Anzol de verdade" = Anzol de Pesca, Anzol de Pesca Forjado ou de Osso (×1,2); prego ×1, clipe de papel ×0,8 (não falados).
- Espera: 15–29 °C = mínimo (500); 0–14 °C = 650, com chuva 90% → mínimo; entre 0 e −10 °C = 1.000, com chuva 60% → 1.000 (igual), com chuva + horário 72% → 650. Abaixo de −10 °C (×0,25) nada resolve: a fala diz "entre zero e menos dez" de propósito.
- Horário bom: horas 4, 5, 6 e 18, 19, 20 (até 6h59 e 20h59) → "das quatro às sete, e das dezoito às vinte e uma".
- Neblina (≥ 0,4) ou vento forte (≥ 0,5): clima ×0,8 e a chuva não conta, nas duas contas.
- Janela de pesca: "Tempo" (clima) a partir de Pesca 6, "Vento" a partir de Pesca 8; antes, "Desconhecido".
- Boia perto (< 3 quadrados) e margem (beira a até 7 quadrados da boia) valem para **cada nova espera** (a 1ª, logo no lançamento, não muda). A fala diz "cada nova espera".
- Nomes da tela: `nomes-ptbr.md` (Anzol de Pesca, Pesca, Tempo, Vento, Ruim, Desconhecido; ItemName/IG_UI).

## Precisa do ok do Jose
- **Lugar:** lago novo do Sandbox (o seu de 15/12), ainda em revisão; ajuste só no vídeo (caixa de anzóis e linha na ponta do píer).
- **Gancho mudou** de novo (o código desmentiu a v4); capa nova CHUVA + ANZOL MORDE SEMPRE.
- **Música:** `what_was_lost` provisória (nenhuma música aprovada no catálogo).
- Clipes do jogo e sons de pesca (`waterSplash`, `fishingline`, `getFish`) ainda "a revisar" no catálogo.

## Pendências (montagem)
- Voz provisória (Piper); tempos por `check_vo.py` com a voz real (ElevenLabs), depois recalcular os `dt` dos sons do `ep49.ep.json`.
- `s_lookleft`/`s_lookright` do catálogo são do personagem sentado: não servem de pé (ele gira o corpo no lugar).
