---
tema: pesca
status: validado
atualizado: 2026-11-29
---
# Pesca — fatos validados (B42)

Só entra aqui fato com **build B42.20+ ou arquivo do jogo** e **fonte**. Mudou algo? Edite esta tabela e rode `python ferramentas/validar.py --gerar`.

Validados na web (29/11): o chat do EP30 não teve acesso à pasta `media` do PC. Ao abrir a pasta, conferir em `media/lua` (Fishing/Bobber) e trocar a fonte para "arquivos do jogo".
Os fatos `pesca-isca`, `pesca-tensao` e `pesca-horario` do EP12 seguem em `rascunho/revalidar-b42-19.md` (B42.19); os daqui os substituem para vídeos novos.

| id | fato | build | fonte | usado em |
|---|---|---|---|---|
| pesca-nivel-peso | O nível de Pesca limita o peso da maior espécie que pode morder: nível 0 até 1,4 kg; nível 10 até 45 kg (espécie acima do limite nem entra no sorteio) | B42.22.2 | pindrop.gg/project-zomboid/guides/how-to-fish (B42.22.2) + pindrop.gg/project-zomboid/skills/fishing (tabela 0–10) + pzfans fishing guide B42 | 30 |
| pesca-equipamento | Pescar com vara precisa de vara, linha, anzol e isca; sem anzol não há mordida; sem isca só vem lixo | B42.21 | pindrop.gg skills/fishing (anzol ausente ×0) + pzguide.com/fishing (conferido nos arquivos 42.21) | 30 |
| pesca-vara-improvisada | A vara improvisada (Makeshift Fishing Rod) aguenta menos tensão que a vara de pescar (0,8 × 1) | B42.22.2 | pindrop.gg how-to-fish (B42.22.2) + pindrop.gg skills/fishing | 30 |
| pesca-linha | A linha decide quanto arrebenta: barbante arrebenta mais que linha de pesca, e a linha premium menos ainda | B42.22.2 | pindrop.gg how-to-fish (B42.22.2: chance de quebra barbante 0,02 × premium 0,00667) + pindrop.gg skills/fishing (desgaste 1/50 × 1/75 × 1/150) + pzguide.com/fishing (42.21) | 30 |
| pesca-anzol | Anzol de verdade (de pesca, forjado ou de osso) atrai mais mordida que clipe de papel (×1,2 × ×0,8); prego fica no meio (×1) | B42.22.2 | pindrop.gg how-to-fish (B42.22.2) + pzguide.com/fishing (42.21) | 30 |
| pesca-minhoca | A minhoca é a isca que atrai mais espécies no começo (7 espécies no nível 0) | B42.22.2 | pindrop.gg how-to-fish (B42.22.2) + pzguide.com/fishing (42.21) | 30 |
| pesca-lancar | Lançar: perto da água, em posição de combate (mira), apontar o cursor nas ondulações; botão esquerdo lança e segurar o esquerdo recolhe | B42.21 | build42guide.wiki build-42-fishing (42.20) + pzguide.com/fishing (42.21) | 30 |
| pesca-tensao-linha | Com o peixe puxando, o botão direito solta linha e baixa a tensão; tensão alta demais arrebenta a linha; frouxa demais o peixe escapa | B42.21 | build42guide.wiki build-42-fishing (42.20) + pzguide.com/fishing (42.21) | 30 |
| pesca-hora-clima | Morde mais no amanhecer (4h–6h) e no anoitecer (18h–20h) e na chuva (×1,2); neblina ou vento forte atrapalham (×0,8); frio forte reduz ainda mais (até ×0,25 abaixo de −10 °C) | B42.22.2 | pindrop.gg how-to-fish (B42.22.2) + pindrop.gg skills/fishing (Bobber.lua) + build42guide.wiki (42.20) | 30 |
| pesca-barulho | Os cardumes reagem ao barulho; zumbi por perto atrapalha a pescaria (manter o ponto quieto e sem zumbi) | B42.21 | build42guide.wiki build-42-fishing (42.20) + pzguide.com/fishing (42.21) | 30 |
