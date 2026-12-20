# Registro de revisões: o que virou regra e o que foi pontual

Cada ajuste de vídeo entra aqui, tanto o pedido pelo Bruno ou pelo Jose quanto o achado na autorrevisão.
Cada linha registra a decisão e o motivo:
- **regra Rn**: o erro pode voltar em outro vídeo. A regra fica na tabela do topo de `canal/qualidade-de-take.md`.
- **reforço Rn**: a regra já existia e não foi seguida.
- **pontual**: o erro era só daquele elemento. Foi corrigido no episódio e não vira regra.

Como usar:
- **Ao começar um episódio:** ler as linhas mais novas e aplicar as regras novas já na decupagem.
- **Ao revisar:** um erro marcado como pontual que aparecer de novo passa a ser regra.

Origem: **P** = pedido, **A** = autoanálise.

## 20/12/2026 — EP59 mega revisão para a dublagem (Bruno)

| ep | origem | ajuste | decisão | motivo |
|---|---|---|---|---|
| 59 | P | "Mega revisão, preparando para receber a dublagem": gesto cortado no fim da tomada e "pegar baixo" cortado agachado com a voz mais curta | **regra nova R32** | O EP58 perdeu 14 s com a voz real. Gestos pelo `cabe()` (T0, T4, T7, T11); o "pegar baixo" termina em pé num quadro marcado (T8 no cocho, T9 com o balde). Teste com as tomadas 20% mais curtas: sem saltos e modais completas antes do corte. |
| 59 | A | `saltos.mjs`: 6 saltos de pose (8 a 67 cm) | reforço R30 | Chegadas de caminhada sem mistura (T2, T7, T10), quina da rota virando num quadro (T10: `rotaS`, rumo pelo trecho em volta), "pegar baixo" em laço cortado no meio (T8, T9). Depois: sem saltos. |
| 59 | A | 12 s: o espinheiro do mapa cobria o personagem (só as pernas) | reforço R10 | Árvore `l275` (13, 39) escondida só na T2. |
| 59 | A | 21 s: a porca rosa embaixo da modal; 48 s: a porca cortada na borda; 35 s: a vaca sem cabeça no quadro | reforço R10 | T3 mira a porca rosa (a do ícone); T9 mira entre ele e a porca; T6 mais alta, a vaca inteira com o bezerro. |
| 59 | A | 39 s: vazio preto além do mapa no plano do alto | reforço R11 | Grama do jogo em volta de 8 para 24–34 ladrilhos (só neste vídeo). |
| 59 | A | `inspect.mjs`: personagem escuro na T10 (39) e na T11 (43), mín 45 | reforço R13 | Fim da tarde puxado para mais cedo (T8 15 h 06 → T11 15 h 48; antes até 16 h 42), sem voltar no tempo; na T10 ele se vira para a câmera ao chegar. T11 passou (43 → 45+); T10 ficou em 44 (ele andando de costas na sombra da vaca, 1 ponto abaixo). |
| 59 | A | autorrevisão com a voz real: saiu 4,5 s mais longa que a provisória (T2 6,6 → 9,3 s; T10 5,6 → 7,9 s) | reforço R32 | Tomada pronta para a voz vale nos dois sentidos: conferidos `saltos.mjs` (sem saltos) e quadros das tomadas que cresceram (ele para em pé, modal completa); sons de ação no mesmo ponto da ação (R18). |
| 59 | A | prévia com a voz real, 15 s: T2 mais longa deixou ele 5 s parado sem nada | reforço R32 | Parado, vira de frente e olha o chão em "quadrados" (`s_lookdown` preso à palavra com `cabe()`); de costas para o cercado ficava escuro e sem leitura. |
| 59 | A | prévia com a voz real, 26 s e 47 s: personagem saindo pela borda esquerda (T4, T8) | reforço R10 | T4: a abertura final da câmera mira entre ele e a cerca; T8: mira mais nele e sobe um pouco. |
| 59 | A | `inspect.mjs`, 61,7 s: personagem escuro na T10 (43, mín 45), a tomada cresceu de costas | reforço R13 | T7–T11 um quarto de hora mais cedo (15 h → 14 h 51 … 15 h 06 → 15 h 30), o sol continua só andando para a frente; aviso resolvido. |
| 59 | P | "Início sobre crescer 8 vezes menos com intervalo de fala gigante; fala do leite de porca com intervalo gigante, totalmente bugado" | regra R33 | O `align.py` cortou a voz real no meio de duas frases (sem silêncio ali) e a pausa de cena entrou no meio delas. Faixa refeita com `ferramentas/voz_pausas.py` (corte só em silêncio real), conferida pela transcrição (faster-whisper): 12 falas, 11 pausas de cena, nenhuma no meio de frase; 65,1 s. |
| 59 | P | "O personagem não está fazendo a animação igual na capa; no vídeo está longe da posição" (T5) | reforço R26 | Ele ficava atrás do lombo, as mãos no ar. Como na capa: na cabeça da vaca, de 3/4 para a câmera, mãos na testa (1,56 m à frente do centro dela). Já era o pedido de 19/12 ("carinho longe da vaca"): o pescoço do lado de lá ainda não lia como carinho. |
| 59 | P | 38 s: "cenário vazio/plano" (vista do alto da T7) | reforço R23 + R11 | O chão só era enfeitado em x 0..36 × z 18..46; o alto mostrava a grama lisa em volta. Enfeite por ladrilho (touceiras, flores, pedras do jogo) até x −4..46 × z 14..58 e câmera do alto mais baixa (44 → 36). |
| 59 | A | `inspect.mjs`, 55,3 s: nada novo por 3 s no fim do "leite de porca" (a fala real ficou mais longa) | reforço R32 | Em "o leite da porca é dos leitões" a câmera chega nos leitões mamando (ele segue no quadro). Inspeção: 3 avisos, todos conhecidos. |

## 19/12/2026 — EP57 a EP60 (Bruno)

| ep | origem | ajuste | decisão | motivo |
|---|---|---|---|---|
| 58 | P | Luz bugada: personagem e rato acesos, cenário escuro (as 3 luzes antigas do `engine.js` só acendiam modelo) | **regra R14** | Toda luz pontual tem o mesmo risco. Corrigido no código de todos os episódios: `luzmapa.js` apaga essas luzes. |
| 58 | P | Piso instanciado lia a luz da origem da cena | pontual (código) | Corrigido em `luzmapa.js` para todos os episódios. |
| 58 | P | Textura da poltrona, chão com emenda, camisa atravessando o corpo | pontual | Defeito de cada elemento. A regra geral já existia (seção 2). |
| 58 | P | Mesa reta → de lado; quarto e fim do vídeo vazios | reforço R1 | Lugar montado e nunca canto liso: a regra já existia. |
| 58 | P | Leitura com respiração rápida e forte | **regra R20** (ritmo do clipe) | Acelerar o clipe aprovado é um erro que volta. |
| 58 | P | Lanterna de 59 cm e torta na mão | reforço R5 | A regra já mandava usar o tamanho do jogo: malha × 1,94 do osso. O certo é cerca de 26 cm. |
| 59 | P | Carinho e mamada longe da vaca | reforço R10 / R6 | Ação colada no alvo, pela lógica do jogo. |
| 59 | P | Bezerro e leitões virados para o lado errado | **regra R15** | O giro do bicho não segue `face()`: é preciso medir no corpo. |
| 59 | P | Cercado: uma espécie por cercado, mais filhotes, cerca de arame farpado do jogo | **regra R16** | Construção errada para o uso é reconhecida na hora. |
| 59 | A | Árvore tapando o take do peru; vaca e personagem no mesmo ponto | reforço R10 | Assunto inteiro e visível. |
| 60 | P | Objetos em cima da água; TV flutuando | reforço seção 2 | Objeto apoiado na superfície medida. |
| 60 | P | Fato errado da borda d'água; horário do Life and Living e fitas VHS | reforço CLAUDE.md 1 e 3 | Fato só do código do jogo. Validado em `info-validada/` (pesca, xp). |
| 60 | P | Som do nada em 01:01 (`levelup` sem subir de nível) | **regra R18** | Efeito sem causa pode voltar em qualquer `ep.json`. |
| 60 | P | Móvel da TV virado | **regra R17** | Conjunto de móveis com a mesma frente. |
| 60 | P | Personagem e peixes pequenos no quadro | reforço R11 / R19 | Fechar no exemplo e mostrar o assunto inteiro. |
| 60 | P | Móveis acesos à noite (`luzSandbox` só em piso e parede) | **regra R14** | Filtro parcial de luz é o mesmo erro da R14. |
| 57 | A | Câmera perto demais: personagem cortado, chão e bancada pixelados | **regra R19** | Erro que se repete em todo cenário de sprite. |
| 57 | A | Alface e pão citados na fala 6 sem objeto em cena e com a ficha na fala 5 | **regra R20** | Reescrita da fala (escada didática) deixou a cena para trás. |
| 57 | P | Luz e sombra fracas: céu mais forte que o sol e sol fixo pelo `setCam` | **regra R13** | Atinge todo episódio com `luzDoDia`. EP59 e EP60 ainda pendentes. |
| 57 | A | Cabeça encostando no título (falas 8 e 10) | **regra R19** | Mesmo caso: conferir o primeiro e o último quadro. |
| 57 | P | Armadilhas com a malha do item solto (o Laço virava um graveto no chão), isca dentro da armadilha | **regra R21** | O jogo desenha a armadilha armada com um sprite próprio (`TrapDefinition.lua`). Vale para todo objeto montado. |
| 57 | A | Gaiola que pegou o esquilo aparecia aberta com o bicho dentro | reforço R21 | No jogo ela fica fechada (`closedSprite`); o esquilo sai e fica ao lado. |
| 57 | A | Personagem agachado atrás da Gaiola e do Laço, tapado pelo desenho | **regra R21** | Lugar do personagem: ao lado e à frente do desenho. |
| 57 | A | Seta subia até o título (caixa do desenho vai até o topo do ladrilho) | **regra R21** | Alvo da seta na altura real da armadilha. |
| 57 | P | Luz do lampião e da fogueira "artificial": forte num ponto, sem se espalhar | **regra R22** | Queda 1,3–1,4 com força 7–9; vale para toda luz pontual. |
| 57 | A | Gaiola do acampamento escrita dentro de um comentário: nunca aparecia | pontual (método) | Mesmo erro do `//` na linha; fica na memória do Claude. |
| 57/58 | A | Personagem com roupa de ronda e camisa xadrez × regra 3 do canal (personagem padrão) | pendente | Decisão do Bruno: a roupa está na decupagem aprovada. |
| — | A | Comentário `//` na mesma linha de código num script de edição quebrou o js | pontual (método) | Fica na memória do Claude. Não é regra de vídeo. |
| 57 | A | `ns57.voz.json` (PR #364) com o texto antigo: a voz diria outra coisa que a legenda da escada didática | pontual (ferramenta) | `tts_rascunho.py` agora barra voz.json com palavras diferentes do `nsNN.json`. |
| 57 | A | Voz v2 mais rápida: no plano médio da fala 1 a cabeça dele ficava atrás do título | reforço R19 | Câmera 4,4 → 5,8. Voz nova = conferir de novo os quadros-chave. |
| 57 | P | Modal final vazando texto ("MANDA PRA QUEM ARMA" saía da ficha) | pontual (ferramenta) | `ep-core.js`: o ajuste de largura rodava antes de a ficha existir e escalava fora do centro; agora roda no 1º quadro e centraliza. Vale para todo episódio. |
| 57 | P | Cenário "liso/plano": em volta de cada ponto o chão ficava vazio | reforço R5 | A limpeza do lado da câmera tirava toda a vegetação; o chão volta com malhas 3D do jogo (tufo de grama, galho, tronco, pedra, pinha, cogumelo, dente-de-leão, urtiga) e folhas secas, longe do assunto e dos caminhos. |
| 57 | P | "O Laço está em 3D? Sempre 3D, cenário principalmente" | reforço R21 + regra 14 | O jogo só tem a malha do Laço dobrado (item `TrapSnare.fbx`); armado é o sprite `constructedobjects_01_16` → caixa 3D com o sprite (regra 14). Cenário: malha 3D do jogo primeiro. |
| 58/59 | P | Levar ao EP58 e EP59 o que foi ajustado no EP57 (regras e config) | reforço R13, R19, R22, R5 | EP59: luzDoDia céu .5/sol 1,6 + `LUZ.sol()` depois da câmera; lampião suave; cabeça fora do título (T5, T9, T11); chão dos cercados com malhas 3D do jogo. EP58 já usa o mapa de luz do jogo (`luz.js`). Os dois com a voz v2 (`nsNN.voz.json`). |
| 58/59 | P | "Não é para rodar os finais! Só revisar as regras e renderizar rascunho" | pontual (processo) | Final só com o ok do Bruno/Jose depois da prévia (regra 5). Finais parados, roteiros de volta a rascunho, capas do grupo novo descartadas. |
| 59 | P | "Falta vegetação na fazenda, feno, ferramentas/objetos" | **regra nova R23** | Fazenda: fardos e tufos de feno, balde, ancinho, enxada, foice, caixote e saco do jogo (3D); tufo de grama/dente-de-leão por ladrilho de grama; mudas e plantas do jogo fora das cercas. `d_generic_1` virava pedra cinza no gramado: só `d_plants_1`. |
| 58 | A | Mesmo erro no EP58 (gramado da frente da casa vazio) | R23 | Tufos de grama, dente-de-leão, pedras (3D) e plantas do jogo no gramado; ancinho, enxada e balde junto do arbusto. Os itens novos estavam escondidos pelo `mostra()` (só mostra itens do interior): entram na lista. |
| 60 | P | "Aplique a R23 no EP60 também" | R23 | Lago: por ladrilho, grama com tufo de grama, dente-de-leão, urtiga (3D) e plantas do jogo; terra do acampamento com pedra, galho e pinha; areia da praia com pedra, pedra chata e galho (mais na beira d'água). Nada na água nem no píer; livre dos pontos dele e do caminho da praia. |
| 59 | P | "Remova esse objeto no meio do caminho" | pontual | Caixote (`crate_advanced`, 1,6 m, fora do tamanho do jogo) e saco saíram. |
| 59 | P | "Fenos com iluminação bugada" | **regra nova R24** (ferramenta) | Causa geral: malhas do jogo do avesso (ordem dos triângulos contra as normais) + face dupla = luz por dentro. `pz.js` detecta e vira só as do avesso (pedra e ferramenta já vinham certas). Fardo e saco ganharam o tamanho do jogo (`tamanhos_jogo.py`: +797 itens na tabela da Sandbox). |
| todos | P | "A iluminação deve reagir igual para todos os itens ao mesmo tempo, não setada à mão" | **R24** (ferramenta) | `luzAutomatica()` no `luzDoDia()`: todo mesh novo passa por umaLuz + sombras antes do quadro; o que ficar sem luz sai no console (`LUZ:`). EP58 (luzMapa) segue com a grade do jogo. |
| 59 | P | "Verifique se estão atravessando a cerca" | reforço R23 (ferramenta) | `semAtravessar()` (cenarios.js) em EP57, EP59, EP60: empurra para fora da cerca ou esconde; cocho e59c1 (pré-existente) e fardo da porteira movidos à mão. |
| 59 | P | "Pixel branco no contorno da textura / entre as cercas" | **R24** (ferramenta) | O PNG do jogo guarda branco no pixel transparente; o filtro puxava para a borda. Textura pré-multiplicada + divisão no shader (`tiles.js` alfaLimpo): borda com a cor do desenho em todos os vídeos. A poeira do engine (pontos claros de 3 px) sai junto. |
| 58 | P | "08 s, 47 s, 01:12 – ajuste a orientação da mesa e do personagem nela" | **regra nova R26** | Bancada girada 90° (tampo i 3,5–4,5 · j 11,33–11,87); ele no meio do lado comprido (j 10,98), tábua ao longo do lado dele sob o martelo; lampião, pregos, livro e martelo refeitos dentro do tampo. |
| 58 | P | "13 s – a parede tampando a câmera" | **regra nova R25** | Parede sala/oficina (j 8, i 2–5) cortada baixa (h 0,42, o desenho de cada trecho) em T2, T3 e T7 (`corta8`). |
| 58 | P | "28 s – animação de sono junto do livro na mão" | pontual | Bocejo do jogo é com as 2 mãos: o livro fica pousado na mesa durante o bocejo e volta à mão depois. |
| 58 | P | "31 s – chuva acabando, não faz sentido ir ler na chuva" | pontual | A chuva para em 1,5 s com ele parado na porta; só então sai; poças ficam sem anéis (`chuvaChao(f, k)`). |
| 58 | P | "39 s – a luz do lampião como exemplo, amarela/laranja, calma, mudando o ambiente" | reforço R22 | Lanterna com a cor e a queda do lampião, sem o cone duro (a grade de luz é por ladrilho), acende em 0,5 s, gira devagar e balança de leve com a mão (`luz(..., { cor, brilho, curva, abertura })`). |
| 60 | P | "06 s – animação em orientação errada, personagem e peixe muito de lado" | reforço R10 e R3 | `s_fishpickup` virado para o lago, 3/4 de frente para a câmera; a T1 segue o mesmo clipe no trecho em que ele mostra o peixe (sem troca seca para parado). |
| 60 | P | "20 s – melhore a isca indo ao rio" | **regra nova R27** | A boia sai da ponta da vara medida no `s_fishingcast`, no quadro em que solta; arco de 22 quadros, respingo e linha que afrouxa. T10 igual. |
| 60 | P | "31 s – animação muito rápida; parece entrar na água" | pontual + reforço R23 | Briga de 3,7 s com os puxões do jogo (`s_fishingpull_l/_r/_centre`), peixe em zigue-zague até a beira, agacha e tira (`s_fishpickup`); câmera com ele e o peixe entre título e modais; ele a 0,65 m da água. O sorteio do R23 caía no ladrilho vizinho (ladrilho centrado no inteiro): agora i ± 0,3. |
| 59 | P | "25 s – ambientação repetindo objetos iguais demais, naturalize" | reforço R23 | Chão em manchas (sorteio fixo): touceira cheia num lugar, gramado limpo no outro; uma espécie do jogo por touceira (tufo, dente-de-leão, urtiga, trevo, graveto); tamanhos variados; plantas desenhadas em grupos, de ~50 desenhos do jogo, sem repetir no ladrilho vizinho. |
| 59 | P | "40 s – personagem deslizando" | **regra nova R28** | A rota seguia com o clipe parado: a posição agora congela onde ele parou; rota refeita (x 9 → 12,2) para não cruzar a cerca nova do corredor. |
| 59 | P | "53 s – porteira de metal com textura pela metade; revise o cercado à parte" | pontual (porteira aberta = a mesma folha inteira girada no mourão) | A porteira do jogo é uma folha de 2 ladrilhos (_114 + _115 → aberta _119 + _118): agora a folha inteira gira na dobradiça; corredor entre as porteiras cercado com arame farpado dos 2 lados; cocho fora do caminho da vaca. |
| todos | P | "Salve tudo; todas as regras são válidas pelo resultado; adicione as que considerar válidas" | R25–R28 confirmadas; **regra nova R29**; reforços R22 e R23 | R29: porta/porteira aberta = folha inteira girada na dobradiça. R22: fonte de mão com a luz do lampião (`luz(..., { cor, brilho, curva, abertura: 0 })`). R23: distribuição natural (manchas, espécie por touceira, sem repetir no vizinho) e sorteio dentro do ladrilho (i ± 0,3). `CLAUDE.md` passa a citar R1–R29. |
| 58 | P | "Revisão total: fluidez das animações e das transições entre elas" | **regra nova R30** | Varredura quadro a quadro (`pipeline/saltos.mjs`): gesto sentado agora entra e sai por mistura (T0, T2, T3, T7, T8); o sentar vai até o fim e se mistura à leitura (T8); chegadas com o andar saindo por mistura e giro de 14 quadros (T4, T9); um "pegar" só na bancada, que pousa o livro e pega o martelo (T10, antes 2 sobrepostos: 27 cm num quadro). Sem saltos no vídeo. |
| 58 | P | "Refine a animação de ler sentado: movimenta demais, mais suave/fluido" | **regra nova R31** | `s_read` a 0,2 (era 0,3) e metade da amplitude; cabeça 0,35 → 0,09 cm por quadro, vaivém 5,3 → 2,2 cm. Vale para ler em pé (T4, T5, T9, T10). |
| 58 | P | "43 s – lanterna bugada na mão, ambiente iluminado como lâmpada; use um lampião, luz amarela/laranja fraca, ampla e suave, caindo com a distância; revise o take e a dublagem" | reforço R22 + pontual | Lanterna trocada pelo Lampião do jogo (`Lantern_Hurricane_HandleUp` → `_HandleUpOn`, textura _LIT com chama brilhando), pendurado pela alça na mão direita (o Prop1 fica a 55 cm da mão nessa pose); a luz sai dele, ⅓ da força do lampião no chão, raio 7, queda suave. O take virou ação: lê à vela, ela apaga, "não sei" só com a mão livre, agacha e pega o lampião do chão, acende subindo, lê com ele ao lado do livro. Fala 5: "Um Lampião aceso na mão resolve." (fato leit-escuro: qualquer luz acesa na mão; nome do ItemName.json, agora em `nomes-ptbr.md`); modal com o ícone do Lampião; som de acender no quadro em que acende. |
| 58 | A | autorrevisão: martelo sem som no golpe | reforço R18 | O som do martelo estava a cada 1,2 s e o golpe a cada 0,83 s. Golpes medidos na mão (fim da descida) e um `hammernail` em cada um (T1, T6, T10), refeitos com os tempos da voz nova. |
| 58 | A | autorrevisão no final: voz real 14 s mais curta que a provisória deixou golpes de martelo depois do corte e o acender fora do quadro | reforço R18 + R20 | Com a voz real, T1 e T6 encurtaram e o som caía na tomada seguinte (golpe sem causa). Golpes medidos de novo na mão (`hammernail` T1 ×6, T6 ×7, T10 ×1) e o isqueiro no quadro em que o lampião acende (T5 +5,22 s). Toda troca de voz refaz a medição dos sons de ação. |
