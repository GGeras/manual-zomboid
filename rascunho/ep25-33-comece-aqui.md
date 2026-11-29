# EP25–33: prompts dos chats (atualizado em 29/11/2026)

**Nova ordem (29/11):** 28 Agricultura · 29 Animais · 30 Pesca (os mais bem-sucedidos nas redes) e **31 Helicóptero · 32 Fogo · 33 Cadáveres** (empurrados para a frente). Voz já gravada para 28–30 (`projeto/audio/n28–n30.mp3`).

Claude Code no PC, pasta `C:\Users\Geras\manual-zomboid`. **Um chat por vez**: todos mexem nos mesmos arquivos. Antes de abrir: `git pull` na `main` (PR da renumeração e do gerador de capas juntados).

| EP | modelo | esforço | lugar |
|---|---|---|---|
| 28 Agricultura | Opus 5.5 | Médio | horta (nova, `horta()`) |
| 29 Animais | Sonnet 5.5 | Médio | fazenda (existe, melhorar) |
| 30 Pesca | Opus 5.5 | Médio | lago (novo, `lago()`) |
| 31–33 | Sonnet 5.5 (Opus se lugar novo) | Médio | ver registro |

Subir o esforço só se o mesmo erro voltar duas vezes.

## Regras novas que valem para os 3 (já estão no repo)
- Render **sempre pelo `.bat`** (`CLAUDE.md` 4.8). Prévia antes do final; o Jose aprova a prévia.
- Capa **v5** (`canal/padrao-capas.md`): 2 linhas, grupos de 3 por ordem de publicação. **EP28–30 = grupo novo**: cor e motivo novos, diferentes dos 8 já usados (DIA 1, SOBREVIVA, PERIGO, BASE, PERSONAGEM, ROTINA, HABILIDADES, CORPO, MOODLES). Motivo ligado ao tema (ciclo/estações). Gerador em `projeto/capas/` + `projeto/capa3d.*`; ícones novos com `prep_icones.py`. Capa = **primeira fala do roteiro** (o título da capa do roteiro já serve de gancho).
- Gancho/legenda/horário: `canal/regras-conteudo-redes.md` (gancho = perda concreta ou contradição; proibido "5 coisas", "aperta X"; `instrucoes.txt` com 1 bloco por rede; 12h e 18h30). Dados do Jose: Horta foi o 1º tema no Instagram, Animais o 1º no YouTube.
- Lugares fixos (`canal/lugares-de-gravacao.md`): melhorar, nunca trocar o aprovado.
- **Não repetir o EP12 (Agricultura e Pesca) nem o EP16 (Animais)**: já estão finais. Usar só fatos novos/ângulo do roteiro; o que coincidir (ex.: `ani-cocho`, `ani-estresse`) aparece com outra abordagem.
- Fatos: só `info-validada/`, validados nos arquivos do jogo (`media`); web só B42.20+. A voz já está gravada: frase sem confirmação → **me avise antes de cortar**.
- Faça só o que foi pedido. Todo commit com "Por quê:". PR com `validar` verde; **não juntar sem o "mergeia" do Jose**. Sem Slack/Drive.

## EP25–27, 31–33 (trocar NN)
```
Trabalhe no EPNN.
Leia: CLAUDE.md, canal/lugares-de-gravacao.md, canal/regras-conteudo-redes.md, roteiros/epNN-*.md.
0. Branch jose/epNN.
1. Valide os fatos nos arquivos do jogo. Frase sem confirmação: me avise antes de cortar.
2. Use o lugar do registro e melhore; não troque.
3. Cenas, ícones, sons, check_vo.py.
4. Mostre fotos (máx. 2 rodadas) e entregue o .bat da prévia. Não renderize.
Economize tokens: leia só os arquivos citados e os trechos de código necessários; respostas curtas.
Todo commit com "Por quê:". Sem Slack/Drive.
```

## EP28 — Agricultura (Opus 5.5, Médio)
```
Trabalhe no EP28 (Agricultura).
Leia: CLAUDE.md, canal/lugares-de-gravacao.md, canal/regras-conteudo-redes.md, canal/padrao-capas.md, roteiros/ep28-agricultura.md, info-validada/agricultura.md.
0. Branch jose/ep28. O EP12 (Agricultura e Pesca) já está final: não repita o que ele diz nem altere ep12.*.
1. Valide TODOS os fatos do roteiro nos arquivos do jogo (media: farming_vegetableconf_vegetables.lua sowMonth, Translate/PTBR Farming.json) e leve a info-validada/. A voz (projeto/audio/n28.mp3) já está gravada: frase sem confirmação, me avise antes de cortar.
2. Lugar: crie horta() em cenarios.js só com sprites do jogo (horta cercada atrás de casa rural, canteiros por estágio e estado, regador, ferramentas, capim alto fora da cerca, 2–3 zumbis variados além da cerca). Registre em canal/lugares-de-gravacao.md.
3. Cenas do roteiro (calendário de 12 meses, barras de água, mato ×2, inverno), ícones originais, sons, check_vo.py. Telas do jogo só como réplica de print real (referencias/telas-do-jogo/); sem print, ícone ou chip.
4. Capa v5, 2 linhas ("SUA HORTA / VAI MORRER"), grupo novo EP28–30: defina cor e motivo (propor 2 opções, 1 linha cada). Mostre a capa depois da prévia.
5. Mostre fotos do lugar (máx. 2 rodadas) e entregue o .bat da prévia. Não renderize.
Economize tokens: leia só os arquivos citados e os trechos de código necessários; respostas curtas.
Todo commit com "Por quê:". Sem Slack/Drive. Não junte o PR sem o meu "mergeia".
```

## EP29 — Animais (Sonnet 5.5, Médio)
```
Trabalhe no EP29 (Animais — produção).
Leia: CLAUDE.md, canal/lugares-de-gravacao.md, canal/regras-conteudo-redes.md, canal/padrao-capas.md, roteiros/ep29-animais-producao.md, info-validada/animais.md.
0. Branch jose/ep29. O EP16 (Animais) já está final: não repita o que ele diz nem altere ep16.*.
1. Valide nos arquivos do jogo e leve a info-validada/: galinheiro sujo (gancho), limpeza, abrigo da área, limite de aves (20), meses de cria, bezerro e leite, chuva no cocho. A voz (n29.mp3) já está gravada: frase sem confirmação, me avise antes de cortar (cenas 8–9 viram só "ordenha com balde" se o leite não for confirmado).
2. Lugar: melhore fazenda() sem trocar o que existe: galinheiro, 2 cochos separados, feno, balde, fiéis ao jogo. Registre no registro de lugares.
3. Cenas do roteiro, animais originais (PZ.animalPZ + PZ.animalClip), ícones, sons, check_vo.py.
4. Capa v5, 2 linhas ("ELAS PODEM / MORRER"), mesmo grupo novo do EP28–30 (cor e motivo definidos no EP28; se ainda não existir, proponha e avise). Posição na fileira: EP29 = centro (□■□).
5. Mostre fotos do lugar (máx. 2 rodadas) e entregue o .bat da prévia. Não renderize.
Economize tokens: leia só os arquivos citados e os trechos de código necessários; respostas curtas.
Todo commit com "Por quê:". Sem Slack/Drive. Não junte o PR sem o meu "mergeia".
```

## EP30 — Pesca (Opus 5.5, Médio)
```
Trabalhe no EP30 (Pesca).
Leia: CLAUDE.md, canal/lugares-de-gravacao.md, canal/regras-conteudo-redes.md, canal/padrao-capas.md, roteiros/ep30-pesca.md.
0. Branch jose/ep30. O EP12 (Agricultura e Pesca) já tem pesca-isca, pesca-tensao e pesca-horario: aproveite esses fatos só se continuarem válidos na B42.22 e não repita as cenas dele.
1. Valide todos os fatos nos arquivos do jogo e leve a info-validada/ (nível de Pesca x peso máximo, vara improvisada x linha x barbante, anzol x clipe, isca, horários 4–6h e 18–20h, chuva, neblina, ruído). A voz (n30.mp3) já está gravada: frase sem confirmação, me avise antes de cortar.
2. Lugar: crie lago() em cenarios.js só com sprites do jogo (margem, vegetação, mata, mochila, ondulações). Píer e juncos só se existirem no jogo. Não altere ep09.js nem ep12.js. Registre no registro de lugares.
3. Cenas do roteiro, peixes só em ícone, ícones, sons, check_vo.py.
4. Capa v5, 2 linhas ("O PEIXE NÃO / VAI MORDER"), mesmo grupo novo do EP28–30. Posição na fileira: EP30 = esquerda (□□■), o mais novo.
5. Mostre fotos do lugar (máx. 2 rodadas) e entregue o .bat da prévia. Não renderize.
Economize tokens: leia só os arquivos citados e os trechos de código necessários; respostas curtas.
Todo commit com "Por quê:". Sem Slack/Drive. Não junte o PR sem o meu "mergeia".
```
