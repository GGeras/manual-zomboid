---
ep: 26
tema: Fome e Peso do Corpo
responsavel: jose
status: publicado
build: B42.22
fatos: [peso-calorias, fome-niveis, peso-dieta, peso-sistema, peso-tracos, peso-cozida, peso-inverno, cozinha-carne-crua, peso-faixas]
video: final v5 (ferramentas/render-ep26-final.bat)
---

# EP 26 — Fome e Peso do Corpo · ROTEIRO v8 (28/11/2026)

**Ideia-guia:** fome e peso são duas contas diferentes.

Regras: selo `BUILD 42.22`; nomes exatos do jogo; um elemento por vez. Voz ElevenLabs: 100,9 s.

## Frases

**0.** [sério] "Seu personagem pode matar a fome o dia inteiro... e mesmo assim emagrecer."
- VISUAL: Poltrona, comendo; moodle Fome some; chips FOME: ZERADA / PESO: CAINDO.
- ÍCONES: Status_Hunger
- FATOS: peso-calorias

**1.** [calmo] "Fome e peso são duas contas separadas. A fome aparece num moodle, o ícone no canto da tela: Fome Leve, Fome, Fome Intensa e Morrendo de Fome. E ela tira suas forças."
- VISUAL: Janela; moodle; os 4 nomes um por vez; mão na cabeça em TIRA SUAS FORÇAS.
- ÍCONES: Status_Hunger
- FATOS: fome-niveis

**2.** [confiante] "Já o peso depende das calorias, a energia que vem em cada comida. O próprio jogo avisa: sem uma dieta balanceada, você ganha ou perde peso."
- VISUAL: Geladeira; ícones entram um a um; citação do jogo.
- ÍCONES: Manteiga, Maçã, Chocolate, Repolho
- FATOS: peso-calorias, peso-dieta

**3.** [calmo] "Fruta e legume matam a fome sem engordar."
- VISUAL: Come na poltrona (colher e tigela de ensopado, punch-in); fileira de fruta e legume.
- ÍCONES: Maçã, Cenoura, Frutas, Repolho
- FATOS: peso-calorias

**4.** [confiante] "Já manteiga, banha, óleo, chocolate, sorvete, queijo e carne gorda engordam."
- VISUAL: Bancada; 7 itens um a um.
- ÍCONES: Manteiga, Banha, Óleo, Chocolate, Sorvete, Queijo, Bacon (carne)
- FATOS: peso-calorias

**5.** [confiante] "O jogo divide o peso em faixas. Entre setenta e cinco e oitenta e cinco quilos é o ideal: nenhum traço de peso. O normal é começar com oitenta."
- VISUAL: Sala; tabela começa pela faixa ideal; chips NENHUM TRAÇO e COMEÇO NORMAL 80 KG.
- ÍCONES: —
- FATOS: peso-faixas

**6.** [tenso] "Magro demais: com setenta e cinco ou menos, Abaixo do Peso. Sessenta e cinco ou menos, Muito Abaixo do Peso. E cinquenta ou menos, Emaciação. É pouca força, pouca resistência e mais lesão."
- VISUAL: Mão na cabeça; 3 faixas magras entram na tabela uma a uma; efeitos um por vez.
- ÍCONES: —
- FATOS: peso-faixas, peso-tracos

**7.** [tenso] "Do outro lado, a partir de oitenta e cinco é Acima do Peso, e a partir de cem, Muito Acima do Peso: você corre mais devagar, fica com a resistência baixa e se machuca mais."
- VISUAL: Anda devagar e para sem fôlego; 2 faixas pesadas completam a tabela; efeitos um por vez.
- ÍCONES: —
- FATOS: peso-faixas, peso-tracos

**8.** [confiante] "Na prática: está magro? Põe manteiga, chocolate ou carne gorda no prato. Está pesado? Troca por fruta e legume."
- VISUAL: Geladeira; MAGRO? com itens calóricos, depois PESADO? com fruta e legume.
- ÍCONES: Manteiga, Chocolate, Bacon, Maçã, Cenoura
- FATOS: peso-calorias, peso-tracos

**9.** [calmo] "E vale cozinhar: refeição cozida é mais nutritiva, segura a fome por mais tempo e reduz o risco de intoxicação."
- VISUAL: Panela de ensopado fervendo no fogão, punch-in; um chip por vez: 3 ganhos.
- ÍCONES: Ensopado
- FATOS: peso-cozida

**10.** [sério] "Só nada de carne crua: ela pode te deixar com Mal-estar."
- VISUAL: Bife cru; moodle Mal-estar; passa mal.
- ÍCONES: Bife, Mood_Ill
- FATOS: cozinha-carne-crua

**11.** [calmo] "No inverno você gasta mais calorias. E bem alimentado aguenta melhor o frio."
- VISUAL: Rua de inverno com neve; treme de frio e depois come.
- ÍCONES: Status_TemperatureLow
- FATOS: peso-inverno

**12.** [calmo] "Isso vale no modo Apocalipse, com o Sistema de Nutrição ligado. Desligado, ninguém ganha nem perde peso."
- VISUAL: Janela; modo e sistema.
- ÍCONES: —
- FATOS: peso-sistema

**13.** [confiante] "Então olha as duas contas: o moodle mostra a fome, as calorias decidem o peso. Na sua base, falta caloria ou sobra?"
- VISUAL: Come na poltrona (colher e tigela de ensopado, punch-in); resumo e SALVA E COMENTA.
- ÍCONES: Status_Hunger
- FATOS: peso-calorias

## Arquivos
- Cenários fixos: `casaDentro` e `rua(…, 'inverno')`.
- Código: `projeto/ep26.cfg.js`, `ep26.js`, `ep26.ep.json` (sons e música no manifesto).
- Voz: Jhony Tygas – Natural Mature, Eleven v4, 1.00 / 45 / 75; depois `check_vo.py` e novos tempos.
- v4: janelas barricadas (`carpentry_01_*`, `frestas`), estante cheia (`assets/estante_cheia.png`, lombadas pintadas sobre o sprite do jogo); tigela, colher e panela modeladas no `ep26.js` (não são malhas originais).
