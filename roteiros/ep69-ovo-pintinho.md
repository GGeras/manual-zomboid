---
ep: 69
tema: Ovo que não vira pintinho: galo na zona e ovo fora da geladeira
responsavel: bruno
status: publicado
nicho: Animais e criação
build: B42.22
fatos: [ani-ovo, ani-ovo-na-hora, ani-zona-cruza, ani-zona-criacao, ani-fecunda-14, ani-ovo-descricao, ani-choca-sozinho, ani-ovo-frio, ani-ovo-nao-apodrece, anim-galinha-cria, ani-ovo-calor, ani-pintinho-idade, anim-cocho-racao, comida-ovo, ani-ovo-dia, anim-galinha-vida, ani-cocho, anim-galinha-idade-peso, anim-cercado-lento, anim-peru-cria, agr-mes-ruim-mata]
gancho_tipo: misterio
serie: Comida que não acaba
proximo: a horta de julho que morre em agosto
luz: começo da manhã (7 h 12 → 9 h 33), sol baixo a leste no cercado e na roça; cozinha com janela e lâmpada acesa em T6, T8 e T9
estacao: verão
acao: examinar, pegar e guardar o ovo (Lua:ISHutchGrabEgg → TransferItemOnSelf → Loot)
destaque: nível A só na T6 (geladeira ligada, sem fertilização), vermelho; o resto B em amarelo-gema e verde
variacoes: animal.hen, animal.hen-leghorn, animal.rooster, animal.chick
tomadas: aprovadas 26/12 (revisor-roteiro)
---

# EP69 — O ovo que nunca vira pintinho · ROTEIRO v2

**Gancho:** "Esse ovo nunca vai virar pintinho."
**Virada (capa):** a geladeira ligada acaba com a fertilização do ovo
**Regra prática:** deixe o galo na mesma zona das galinhas e o ovo de chocar longe da geladeira.
**Convite:** "Segue o Manual: no próximo, a horta de julho que morre em agosto."
**Duração:** 180 palavras ÷ 2,6 = 69,2 s de voz, 13 tomadas; com pausas de cerca de 0,4 s, vídeo de 74 s.

## Ganchos testados
Nota de 0 a 5 em cada coluna, máximo 25. **3 s** = quem nunca jogou entende; **só deste** = não cabe em outro episódio; **1º quadro** = funciona sem som; **pergunta** = abre dúvida; **verdade** = sai dos fatos, sem exagero.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | **Esse ovo nunca vai virar pintinho.** | misterio | 5 | 5 | 5 | 5 | 5 | **25** |
| 2 | Tem galo, tem ovo e nenhum pintinho. | contradicao | 5 | 5 | 4 | 5 | 5 | 24 |
| 3 | Dois ovos iguais: só um vira pintinho. | comparacao | 5 | 5 | 5 | 4 | 5 | 24 |
| 4 | Não guarde esse ovo na geladeira. | erro | 5 | 5 | 5 | 3 | 5 | 23 |
| 5 | Você gelou um pintinho sem saber. | perda | 4 | 5 | 3 | 5 | 4 | 21 |

- **Venceu o 1:** cabe em 6 palavras, o quadro é uma mão e um ovo, e a resposta só chega na T6. O 4 é forte, mas entrega a virada no 1º segundo.
- Abaixo do corte: "Seu ovo choca sem galinha nenhuma" (20, curiosidade sem perda) · "Vinte e um dias esperando um ovo comum" (20, número antes do problema) · "O galo está do lado e não serve para nada" (19, desvia para o galo).
- **1º quadro, sem som:** ovo grande na palma da mão; ele sacode perto do ouvido e estranha; galinha e galo olham atrás. A geladeira não aparece antes da T6.

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0–5 | T0 | mistério: o ovo é igual aos outros e não vai chocar; de quem é a culpa? |
| 6–12 | T1 | novidade: dois tipos de ovo, e o que é fertilizado |
| 12–19 | T2 | novidade: a área que o galo precisa dividir (termo e menu) |
| 19–26 | T3 | número: 14 dias · re-gancho: o ovo de antes não muda |
| 26–30 | T4 | como conferir, e em que dia |
| 31–36 | T5 | parece fácil demais: choca até no bolso |
| 36–42 | T6 | VIRADA: "só que…" a geladeira (1ª aparição) · susto |
| 42–47 | T7 | CONVITE: a próxima série abre com outro problema, em outro lugar |
| 48–53 | T8 | re-gancho: dá para consertar? A pose e as palavras da T0 respondem |
| 53–59 | T9 | solução: um lugar para cada ovo |
| 60–64 | T10 | recompensa: o pintinho nasce |
| 65–71 | T11 | quadro para salvar |
| 71–74 | T12 | pergunta; a mão volta à pose do 1º quadro |

Virada em 49% do texto; convite em 57%; a solução inteira vem depois dele.

## Por que este ângulo
- Responde ao comentário "galinhas que não dão pintinho". Novo no canal: a zona do galo, os 14 dias, o ovo definido na hora de botar e a geladeira que apaga a fertilização.
- Já dito e fora daqui: EP16 (comida, água, calma), EP29 (galinheiro sujo, 20 aves, 1 ovo por dia, estresse), EP59 (tamanho do cercado). Só volta "galinha bota sem galo", base para quem nunca criou.
- **Difere dos vizinhos:** EP67 é mata e coelho, EP68 é horta e conserva no fim da tarde. Aqui só há aves, o 1º quadro é um ovo na mão (sem armadilha e sem bicho no colo) e a cozinha azulada quebra o amarelo do cercado.

## Textos por rede
O `post.py` monta os 3 textos com estes blocos (vão para `post` no `ep69.ep.json`).
```json
{
 "redes": {
  "proximo": "a horta de julho que morre em agosto",
  "fixado": "Onde você guarda o ovo de chocar: ninho, chão ou bolso?",
  "playlist": "Comida que não acaba",
  "relacionado": "EP68, a conserva que já nasce podre (anterior da série)",
  "instagram": {
   "abre": "Project Zomboid: seu ovo não vira pintinho, e o erro não foi da galinha.",
   "envio": "Manda pra quem guarda todo ovo na geladeira.",
   "hashtags": [
    "galinha",
    "ovos",
    "criacaodeanimais"
   ]
  },
  "tiktok": {
   "busca": "Project Zomboid: por que o ovo não vira pintinho.",
   "hashtags": [
    "galinha",
    "pintinho"
   ]
  }
 }
}
```
```json
{
 "titulo": "Ovo não vira pintinho? O erro no Project Zomboid (B42)",
 "sem_sufixo": true,
 "pergunta": "Quantos pintinhos você já gelou sem saber?",
 "youtube": {
  "resumo": "Como ter pintinho no Project Zomboid: o galo na mesma Zona de Criação, o prazo de cada cruzamento, como saber se o ovo é fertilizado e onde guardar. Mostra o lugar da casa que tira a fertilização do ovo.",
  "tags": [
   "ovo fertilizado project zomboid",
   "como ter pintinho project zomboid",
   "galinha project zomboid",
   "ovo não choca",
   "galinheiro project zomboid",
   "zona de criação",
   "galo e galinha",
   "criação de animais b42",
   "ovo na geladeira",
   "pintinho"
  ],
  "hashtags": [
   "galinha",
   "ovos",
   "criacaodeanimais"
  ]
 }
}
```
- **Legenda do Instagram:** pontos: galo na mesma Zona de Criação; um cruzamento vale 14 dias; choca sozinho em 21 dias; geladeira ligada tira a fertilização.
- **Capa e título não entregam a mesma frase:** o título pergunta, a capa mostra a geladeira.

## Capa
- **Título (2 linhas):** NA GELADEIRA, / NÃO NASCE PINTINHO
- **Pose:** de frente, olhando assustado para o ovo na palma. **Ícones:** `Item_Egg` grande e `Item_Chicken_Chick`; pintinho 3D ao lado. **Chip:** "21 DIAS PERDIDOS".
- **Grupo:** SEM FIM (trio EP67–69 da série), `#7FE0A8`, anéis em elo; EP69 é o da esquerda.

## Elenco do catálogo
`*` = não aprovado ou fora do catálogo. Consulta de 25/12; repetir antes de montar e antes do final.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.fazenda` | não * | cercado das aves (x 36–44, z 25–32), roça (x 38–52, z 3–15) e cozinha (x 10–14, z 2–10) |
| personagem | `personagem.sobrevivente` | sim | quem cria |
| bicho | `animal.hen`, `animal.hen-leghorn`, `animal.rooster`, `animal.chick` | sim | a família; o pintinho só aparece da T10 em diante |
| objeto | `objeto.egg`, `objeto.cocho_comida`, `objeto.cocho_agua`, `objeto.haytuft`, `objeto.haybale_ground`, `objeto.lamp` | sim | o assunto, o trato e a fonte de luz |
| objeto | `objeto.galinheiro`, `objeto.porteira_ferro` | não * | ninho e porteira |
| surpresa | `objeto.doll`, `objeto.keyring_rubberduck`, `objeto.photo_old1`, `objeto.cookiejar`, `objeto.alarmclock`, `objeto.chicken_feather` | sim | detalhes para achar, sem citar |
| roça | `vegetacao.plantio_Potatoes_4`, `objeto.wateringcanground`, `objeto.gardenhoe`, `objeto.gardenbasket_ground`, `objeto.compostbag` | sim | convite (T7) |
| móvel | `movel.appliances_refrigeration_01_0`, `movel.furniture_tables_high_01_8` | sim | a geladeira e a mesa |
| móvel | `movel.appliances_cooking_01_17`, espantalho do mapa | não * | fogão e roça do mapa |
| zumbi | `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f`, `zumbi.11`; depois `zumbi.02`, `zumbi.10` | sim | fundo vivo: tela do cercado e janela da pia |
| animação | `animacao.s_lootlow`, `animacao.s_lootmid`, `animacao.s_loothigh`, `animacao.s_walk`, `animacao.s_petchicken`, `animacao.s_petchicken_chick` | sim | pegar, guardar, andar e acariciar |
| animação | `animacao.s_emoteundecided`, `animacao.s_emoteyes`, `animacao.s_emotespooked`, `animacao.s_emotefollowme`, `animacao.s_emoteno`, `animacao.s_thumbsup`, `animacao.s_emotewavehi` | sim | reações |
| som | todos os `som.*` das fichas | não * | nenhum som do catálogo está aprovado |

## Identidade
- **Paleta:** amarelo-gema e palha no cercado; azul frio só na cozinha. **Objeto-símbolo:** o ovo na palma.
- **Câmera:** baixa, na altura das aves; do alto só na T2 (a zona), na T7 (a roça) e no fim.
- **Rima:** a T8 repete a pose e as palavras da T0 ("nunca… pintinho"), agora com a resposta.
- **Laço:** T12 repete lugar, mão, aves e pose da T0; o último quadro emenda no primeiro.

## Cenário
- Fundo: cercado = mata do mapa (árvores) atrás da tela e zumbis na tela sul; cozinha = parede norte com bancada, fogão, pia, geladeira e janela com zumbis; roça = cerca e mata.
- Meio: cercado = galinheiro aberto, cocho de comida, cocho de água, fardo de feno com a boneca; cozinha = geladeira, mesa com despertador e foto, bancada com pote de biscoito, lampião e chaveiro; roça = fileira de batatas, regador, enxada, cesta e composto.
- Frente: tufos de capim e penas, baixos, sem tapar o ovo, a mão ou as aves.
- Chão: terra batida com palha e penas no cercado; piso da casa na cozinha; terra e grama na roça.
- Paredes: janela da cozinha com os zumbis; galinheiro e tela no cercado.
- Fora: mata, zumbis arranhando a tela, resto da fazenda ao fundo.
- Vivo: galo, galinhas, pintinhos (da T10 em diante), zumbis, luz do lampião na cozinha.
- Surpresa: boneca no fardo, chaveiro de patinho, foto, despertador (a fala não cita).
- Não entra: peru, pintinhos do mapa antes da T10, ovos soltos fora da ficha, mato dentro da cozinha, porteira aberta.

## Modais
| T | nível, componente, conteúdo e palavra |
|---|---|
| 0 | B · `Q.bloco` (cel), três peças: ícone do ovo em "ovo" · "✗" vermelho em "nunca" · "PINTINHO" com o ícone em "pintinho". Nota lateral em "E o erro": "OVO DE COMER" · "CALORIAS 63" · "FOME −7" |
| 1 | B · `Q.bloco` (lados): "SEM GALO: OVO DE COMER" em "sem galo" · "FERTILIZADO: PINTINHO" em "fertilizado". Nota lateral em "galo": "POSTURA" · "CADA GALINHA 1 OVO POR DIA" · "UM GALO ATENDE VÁRIAS" |
| 2 | B · `Q.bloco` (cel): "GALO + GALINHA: MESMA ZONA" em "Zona de Criação" · "ÍCONE ZONEAMENTO → ADICIONAR ZONA" em "marca". Nota lateral em "galinha": "ZONEAMENTO" · "O ÍCONE FICA NO TOPO, À ESQ." · "ZONAS ENCOSTADAS VALEM POR UMA" |
| 3 | B · `Q.bloco` (conta): "1 CRUZAMENTO" · contador de 0 a "14 DIAS", verde, em "catorze"; "BOTADO ANTES: COMUM", vermelho, em "botado". Nota lateral em "catorze": "NO COCHO" · "VALE CAPIM FENO OU GRAMA" · "TAMBÉM COME INSETOS" · "ÁGUA EM OUTRO COCHO" |
| 4 | B · `Q.bloco` (cel): ícone do ovo + "DO 6º DIA EM DIANTE" em "sexto dia" · "DESCRIÇÃO: FERTILIZADO" em "em diante", verde. Nota lateral em "sexto dia": "NA DESCRIÇÃO" · "MAIS DE 126 HORAS" · "ANTES DISSO SEM AVISO" |
| 5 | B · `Q.bloco` (cel): "NINHO ✓" em "ninho" · "CHÃO ✓" em "chão" · "COM VOCÊ ✓" em "com você", verde. Nota lateral em "com você": "E TAMBÉM" · "EM RECIPIENTE CHOCA IGUAL" · "NO INVENTÁRIO NASCE ITEM" |
| 6 | A · `Q.bloco` (muda): "GELADEIRA LIGADA" em "geladeira" → "SEM FERTILIZAÇÃO" em "fertilização" · "POUCOS MINUTOS DE JOGO" em "fertilização", vermelho. Nota lateral em "ligada": "NA GELADEIRA" · "SEM ENERGIA NÃO TIRA" · "VELOC. NORMAL ~17 s REAIS" |
| 7 | B · cartão, até 3 s: "NOVA SÉRIE: RENDA O DOBRO" em "Manual" · "A HORTA DE JULHO QUE MORRE EM AGOSTO" em "próximo"; sem botão de seguir. Nota lateral em "Segue": "SEM FERTILIZAÇÃO" · "OVO GELADO SÓ DE COMER" · "OVO ESQUENTADO PERDE TAMBÉM" |
| 8 | B · `Q.bloco` (cel): "FREEZER LIGADO: IGUAL" em "freezer" · "TIROU → NÃO VOLTA" em "resolve", vermelho. Nota lateral em "tirar": "AGORA É COMIDA" · "COZINHA EM 4 MIN" · "QUEIMA EM 20 MIN" · "COMER CRU PERIGOSO" |
| 9 | B · `Q.bloco` (lados): "COMER: GELADEIRA" em "comer" · "CHOCAR: FORA DELA" em "chocar". Nota lateral em "geladeira": "FORA DA GELADEIRA" · "COMUM, FRESCO 14 DIAS" · "COMUM, PODRE 21 DIAS" |
| 10 | B · `Q.bloco` (conta): contador de 0 a "21 DIAS" em "vinte e um", verde; "NASCE O PINTINHO" em "pintinho". Nota lateral em "ovo": "PINTINHO" · "VIRA ADULTO EM 132 A 141 DIAS" · "PESA 50 A 200 g" |
| 11 | B · `Q.bloco` (lista): "PINTINHO:" em "pintinho" · "GALO NA MESMA ZONA ✓" em "galo" · "OVO LONGE DA GELADEIRA ✓" em "zona", verde. Nota lateral em "zona": "DENTRO DA ZONA" · "COCHO, GALINHEIRO FICAM DENTRO" · "MENOS DE 40 QUADR. CRESCE MENOS" |
| 12 | sem modal: a pergunta fica com a voz. Nota lateral em "pintinhos": "OVO DE PERU" · "CHOCA EM 28 DIAS" · "PERUS CRUZAM ABRIL E MAIO" |

## Decupagem
### T0 · gancho · o ovo que não vira pintinho
| campo | decisão | motivo |
|---|---|---|
| fala | Esse ovo nunca vai virar pintinho. E o erro não foi da galinha. | mistério em uma frase; a T6 responde |
| lugar | `cenario.fazenda`*, cercado das galinhas, frente do galinheiro (37,5; 28,2) | ovo, galinha e galo no mesmo quadro; a geladeira não aparece antes da T6 |
| luz | 7 h 12 → 7 h 15; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | começo da manhã, sol de lado no ovo |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): roupa de trato para a manhã |
| mão | `objeto.egg` na palma da esquerda, do começo ao fim | o ovo já está na mão no quadro 0 |
| animação | `animacao.s_emoteundecided` (examina o ovo, com o balanço da mão), `animacao.s_walk`; rosto de `duvida` | sacode o ovo a uns 25 cm da cabeça, para ouvir, e não ouve nada |
| linha do tempo | 0–1 s: ovo grande na palma, ele sacode perto do ouvido, galinha e galo olham atrás; 1–2,3 s: para, encara o ovo, rosto de dúvida (modal "OVO ✗ PINTINHO", uma peça por palavra); 2,3–3,4 s: vira para a galinha (nota lateral); 3,4–5 s: dá um passo até ela, que cisca sem ligar | cada segundo com ação |
| animais | `animal.hen` (38,4; 27,4) e `animal.rooster` (36,6; 27,2) atrás dele, inteiros, virados para o ovo; a galinha volta a ciscar em "galinha" | os dois suspeitos em quadro; sem zumbi, para o ovo mandar |
| objetos | `objeto.egg` (palma esquerda, comum: foi gelado na véspera); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.chicken_feather` (chão, 37,8; 28,6) | o ovo parece igual a qualquer outro: é o mistério |
| chão | terra batida, palha e penas do cercado | piso do mapa, com penas soltas |
| câmera | perto: abre fechada no ovo, na mão e no rosto e recua até o médio em "galinha" | C5: o problema grande no 1º segundo |
| transição | início do vídeo | sem abertura: o quadro 0 já é o ovo na mão |
| duração | 5,0 s (13 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg`* na galinha ciscando | o silêncio do ovo é a graça; sem som inventado no ovo |
| modal | B · `Q.bloco` (cel), três peças: ícone do ovo em "ovo" · "✗" vermelho em "nunca" · "PINTINHO" com o ícone em "pintinho". Nota lateral em "E o erro": "OVO DE COMER" · "CALORIAS 63" · "FOME −7" | sem som, ovo ✗ pintinho já diz o problema; a nota espera a 2ª frase para ter 2,5 s de leitura (regra de leitura) |
| fato | ani-ovo-frio, ani-ovo-na-hora | este ovo saiu fertilizado e foi gelado: não choca mais; a culpa não é da galinha. Nota: comida-ovo |

```tomada
{"fala": "Esse ovo nunca vai virar pintinho. E o erro não foi da galinha.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [7.2, 7.25],
 "acoes": [{"acao": "animacao.s_emoteundecided", "de": 0, "alvo": "-"}, {"acao": "animacao.s_walk", "palavra": "galinha", "alvo": "galinha@38.4,27.4"}],
 "maos_inicio": {"R": null, "L": "objeto.egg"},
 "quem": ["S", "objeto.egg", "animal.hen", "animal.rooster"],
 "camera": {"tipo": "perto", "excecao": "gancho (C5): 1º segundo fechado no ovo, na mão e no rosto; recua até o corpo inteiro em 'galinha'"},
 "modais": [{"palavra": "ovo", "numeros": [], "nivel": "B"}, {"palavra": "nunca", "numeros": [], "nivel": "B"}, {"palavra": "pintinho", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "OVO DE COMER", "palavra": "E o erro", "itens": [{"icone": "Item_Egg", "rotulo": "CALORIAS", "valor": "63", "fato": "comida-ovo"}, {"icone": "Item_Egg", "rotulo": "FOME", "valor": "−7", "fato": "comida-ovo"}]},
 "objetos": [{"id": "objeto.egg", "onde": "palma da mão esquerda", "estado": "comum (perdeu a fertilização)"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.chicken_feather", "onde": "chão, 37,8; 28,6"}, "objeto.haytuft", "objeto.porteira_ferro"],
 "primeiro_plano": "o ovo na mão é o assunto do gancho (C5)",
 "sons": [{"id": "som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg", "causa": "a galinha ciscando atrás dele"}],
 "entra_de": "inicio",
 "transicao": {"tipo": "início do vídeo", "motivo": "sem abertura (EP ≥ 67)"},
 "bicho_acao": null,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Esse ovo", "onde": "cena", "ve": "o ovo grande na palma, sacudido perto do ouvido", "id": "objeto.egg"}, {"palavra": "nunca vai virar pintinho", "onde": "modal", "ve": "OVO ✗ PINTINHO"}, {"palavra": "galinha", "onde": "cena", "ve": "a galinha ciscando, sem culpa", "id": "animal.hen"}]},
 "termos": [],
 "costas": false,
 "fato": {"ids": ["ani-ovo-frio", "ani-ovo-na-hora"], "conta": "este ovo saiu fertilizado e foi gelado: não choca mais; a culpa não é da galinha. Nota: comida-ovo"}}
```

### T1 · fácil · galinha, galo e ovo
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: galinha bota até sem galo. Mas só choca o ovo fertilizado, de galinha que cruzou. | base para quem nunca criou: dois tipos de ovo, com o termo explicado |
| lugar | `cenario.fazenda`*, porta do galinheiro (37,5; 27,9) | é onde se pega o ovo |
| luz | 7 h 21 → 7 h 24; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade, sol subindo |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | `objeto.egg` na esquerda → guarda no inventário; pega outro `objeto.egg` do ninho na direita | o jogo coleta com a mão livre |
| animação | `animacao.s_lootmid` (`TransferItemOnSelf`), `animacao.s_lootmid` (`Lua:ISHutchGrabEgg`, Coletar Ovos), `animacao.s_emoteyes` | clipes do jogo para guardar e coletar |
| linha do tempo | 0–1 s: guarda o ovo do gancho; 1–3 s: abaixa na porta do galinheiro e coleta um ovo (modal "SEM GALO: OVO DE COMER"); 3–4,6 s: levanta mostrando o ovo (modal "FERTILIZADO: PINTINHO"); 4,6–6,2 s: galo e galinha passam juntos, ele confirma com a cabeça | cada segundo com ação |
| animais | `animal.hen-leghorn` (38,6; 28,6) sozinha à esquerda; `animal.hen` (39,8; 28,8) com `animal.rooster` (40,3; 28,9) entrando juntos à direita | sem galo × com galo, lado a lado |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta); `objeto.egg` (ninho → mão direita, fertilizado; é o ovo que volta na T9); `objeto.haytuft` (dentro e na frente do ninho); `objeto.cocho_comida` (41; 26, cheio) | ninho reconhecível |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | médio, de lado: ninho, ele e as aves inteiros | o gesto de coletar e o par ao lado |
| transição | mistura: sai da pose da T0 com o mesmo ovo | mesmo lugar, minutos depois |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_farming_grab_eggs_start_01_ogg`* na mão pegando o ovo | som do jogo para Coletar Ovos |
| modal | B · `Q.bloco` (lados): "SEM GALO: OVO DE COMER" em "sem galo" · "FERTILIZADO: PINTINHO" em "fertilizado". Nota lateral em "galo": "POSTURA" · "CADA GALINHA 1 OVO POR DIA" · "UM GALO ATENDE VÁRIAS" | dois ovos, dois destinos |
| fato | ani-ovo | bota sem galo; só o ovo fecundado choca. Nota: ani-ovo-dia, ani-ovo |

```tomada
{"fala": "Primeiro: galinha bota até sem galo. Mas só choca o ovo fertilizado, de galinha que cruzou.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [7.35, 7.4],
 "acoes": [{"acao": "TransferItemOnSelf", "de": 0, "alvo": "-", "larga": {"item": "objeto.egg", "mao": "L", "onde": "inventário"}}, {"acao": "Lua:ISHutchGrabEgg", "palavra": "galinha", "alvo": "galinheiro@37.5,27.9", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Emote:yes", "palavra": "cruzou", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "objeto.egg"},
 "quem": ["S", "animal.hen-leghorn", "animal.hen", "animal.rooster", "objeto.galinheiro", "objeto.porteira_ferro"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "sem galo", "numeros": [], "nivel": "B"}, {"palavra": "botado", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "POSTURA", "palavra": "galo", "itens": [{"icone": "Item_Chicken_HenBrown", "rotulo": "CADA GALINHA", "valor": "1 OVO POR DIA", "fato": "ani-ovo-dia"}, {"icone": "Item_Chicken_RoosterBrown", "rotulo": "UM GALO ATENDE", "valor": "VÁRIAS", "fato": "ani-ovo"}]},
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "ninho; vai para a mão direita", "estado": "fertilizado"}, {"id": "objeto.haytuft", "onde": "37,4; 27,6"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, "objeto.porteira_ferro", "objeto.chicken_feather"],
 "sons": [{"id": "som.jogo_b42_player_farming_grab_eggs_start_01_ogg", "causa": "ele coleta o ovo do ninho"}],
 "entra_de": "corte (chega ao ninho; as aves andaram)",
 "transicao": {"tipo": "mistura", "motivo": "mesmo lugar e mesmo ovo na mão"},
 "bicho_acao": null,
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "sem galo", "onde": "cena", "ve": "a galinha branca sozinha", "id": "animal.hen-leghorn"}, {"palavra": "cruzou", "onde": "cena", "ve": "a galinha marrom andando com o galo", "id": "animal.hen"}]},
 "termos": [{"termo": "fertilizado", "explica": "só choca o ovo fertilizado", "mostra": "objeto.egg"}],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-ovo"], "conta": "bota sem galo; só o ovo fecundado choca. Nota: ani-ovo-dia, ani-ovo"}}
```

### T2 · fácil · a zona do galo
| campo | decisão | motivo |
|---|---|---|
| fala | O galo precisa ficar na mesma Zona de Criação da galinha. Você marca essa área no ícone Zoneamento. | a condição que ninguém confere, com o termo explicado |
| lugar | `cenario.fazenda`*, meio do cercado (39,6; 29,4) | o cercado inteiro é a zona |
| luz | 7 h 30 → 7 h 33; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | `objeto.egg` na direita → guarda no inventário | mão livre para o galo |
| animação | `animacao.s_walk`, `s_lootmid` (`TransferItemOnSelf`), `s_petchicken` (`PetAnimal:rooster`) | anda até o galo e faz carinho, clipe do jogo |
| linha do tempo | 0–1,8 s: anda pelo cercado guardando o ovo da T1, o galo no meio das galinhas (modal "GALO + GALINHA"); 1,8–3,2 s: o contorno da área acende no chão em "Zona de Criação"; 3,2–6,9 s: abaixa e acaricia o galo (modal "ZONEAMENTO"); os zumbis chegam à tela, ao longe | cada segundo com ação |
| animais | `animal.rooster` (40; 29,2) parado para o carinho; `animal.hen` (41; 28,4) e `animal.hen-leghorn` (38,6; 30) ciscando; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | galo e galinhas na mesma área: a regra em cena |
| objetos | `objeto.galinheiro`* (37; 26); `objeto.cocho_comida` (41; 26, cheio); `objeto.cocho_agua` (44; 29, cheio); `objeto.porteira_ferro`* (39; 33, fechada); `objeto.haybale_ground` (43,4; 26,4) com `objeto.doll` sentada em cima | cocho e galinheiro dentro da zona; a boneca é detalhe para achar |
| chão | terra batida, palha e penas do cercado; contorno da zona riscado no chão, dentro da tela | marca de vídeo para a área; sem número de tamanho |
| câmera | alto: o cercado inteiro, sem girar | área só se entende de cima |
| transição | corte: do ninho para o cercado inteiro | plano muda de tamanho |
| duração | 6,9 s (18 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_player_pet_chicken_02_ogg`* no carinho; `som.zumbis_zombierand2_wav`* baixo, nos zumbis da tela | sons do jogo com causa à vista |
| modal | B · `Q.bloco` (cel): "GALO + GALINHA: MESMA ZONA" em "Zona de Criação" · "ÍCONE ZONEAMENTO → ADICIONAR ZONA" em "marca". Nota lateral em "galinha": "ZONEAMENTO" · "O ÍCONE FICA NO TOPO, À ESQ." · "ZONAS ENCOSTADAS VALEM POR UMA" | o nome exato do menu |
| fato | ani-zona-cruza | o galo só procura fêmea na zona dele; o ícone e o termo vêm de ani-zona-criacao. Nota: ani-zona-criacao |

```tomada
{"fala": "O galo precisa ficar na mesma Zona de Criação da galinha. Você marca essa área no ícone Zoneamento.",
 "lugar": "cenario.fazenda:cercado",
 "hora": [7.5, 7.55],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "galo@40,29.2"}, {"acao": "TransferItemOnSelf", "palavra": "mesma", "alvo": "-", "larga": {"item": "objeto.egg", "mao": "R", "onde": "inventário"}}, {"acao": "PetAnimal:rooster", "palavra": "área", "alvo": "galo@40,29.2"}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.rooster", "animal.hen", "animal.hen-leghorn", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "alto", "excecao": "vista do alto: a zona inteira é o assunto"},
 "modais": [{"palavra": "Zona de Criação", "numeros": [], "nivel": "B"}, {"palavra": "marca", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "ZONEAMENTO", "palavra": "galinha", "itens": [{"icone": "ui-jogo/hud/AnimalZone_On_128", "rotulo": "O ÍCONE FICA", "valor": "NO TOPO, À ESQ.", "fato": "ani-zona-criacao"}, {"icone": "ui-jogo/hud/AnimalZone_On_128", "rotulo": "ZONAS ENCOSTADAS", "valor": "VALEM POR UMA", "fato": "ani-zona-criacao"}]},
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}, {"id": "objeto.porteira_ferro", "onde": "39; 33", "estado": "fechada"}, {"id": "objeto.haybale_ground", "onde": "43,4; 26,4"}, {"id": "objeto.doll", "onde": "sobre o fardo, 43,4; 26,4"}, "objeto.chicken_feather", "objeto.haytuft"],
 "sons": [{"id": "som.jogo_b42_player_pet_chicken_02_ogg", "causa": "o carinho no galo"}, {"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a tela do cercado"}],
 "entra_de": "corte (volta ao meio do cercado; as aves andaram)",
 "transicao": {"tipo": "corte", "motivo": "do ninho para o cercado inteiro"},
 "bicho_acao": "animal.rooster",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "galo", "onde": "cena", "ve": "o galo no meio das galinhas", "id": "animal.rooster"}, {"palavra": "Zona de Criação", "onde": "animacao", "ve": "o contorno da área acende no chão"}, {"palavra": "marca", "onde": "modal", "ve": "ÍCONE ZONEAMENTO → ADICIONAR ZONA"}]},
 "termos": [{"termo": "Zona de Criação", "explica": "marca essa área no ícone Zoneamento", "mostra": "modal"}],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-zona-cruza"], "conta": "o galo só procura fêmea na zona dele; o ícone e o termo vêm de ani-zona-criacao. Nota: ani-zona-criacao"}}
```

### T3 · médio · catorze dias
| campo | decisão | motivo |
|---|---|---|
| fala | Um cruzamento vale catorze dias: todo ovo desse prazo sai fertilizado. Ovo botado antes continua comum. | número do sistema e o erro de achar que o galo conserta ovo velho |
| lugar | `cenario.fazenda`*, do fardo de feno ao cocho de comida (43 → 41; 27) | o trato que mantém a criação |
| luz | 7 h 45 → 7 h 49; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | começa sem item; pega `objeto.haytuft` do fardo na direita → larga no cocho | ação com começo, meio e fim |
| animação | `animacao.s_forage` (pegar feno), `animacao.s_walk`, `s_lootlow` (pôr no cocho) | enche o cocho enquanto explica |
| linha do tempo | 0–1,2 s: abaixa e pega o feno (modal "1 CRUZAMENTO"); 1,2–2,6 s: leva o feno na mão, o contador anda até 14 (modal "14 DIAS" e nota do cocho); 2,6–4,4 s: põe o feno, as aves correm para comer; 4,4–6,2 s: levanta e olha o ovo largado perto da tela (modal "ANTES: COMUM"); zumbis na tela | cada segundo com ação |
| animais | `animal.hen` e `animal.rooster` correm até o cocho (40,6; 27) e comem; `animal.hen-leghorn` (39,4; 28) cisca ao lado do ovo na palha; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | as aves comem; nenhuma choca |
| objetos | `objeto.haybale_ground` (43,4; 26,4); `objeto.haytuft` (fardo → mão direita → cocho); `objeto.cocho_comida` (41; 26, meio cheio → cheio); `objeto.egg` (chão, 39,9; 27,4, fertilizado, botado há uma semana), `objeto.egg` (chão, 41,2; 27,4, fertilizado) e `objeto.egg` (chão, 42,6; 28,8, comum, sozinho) | ovos iguais, destinos diferentes |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | segue: acompanha do fardo ao cocho e para com o ovo velho em quadro | o caminho é a ação |
| transição | corte: soltou o galo e foi ao feno | outro ponto do cercado |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chicken_foley_idle_peck_02_ogg`* nas aves comendo; `som.zumbis_zombierand2_wav`* na tela | causa à vista |
| modal | B · `Q.bloco` (conta): "1 CRUZAMENTO" · contador de 0 a "14 DIAS", verde, em "catorze"; "BOTADO ANTES: COMUM", vermelho, em "fertilizado". Nota lateral em "catorze": "NO COCHO" · "VALE CAPIM FENO OU GRAMA" · "TAMBÉM COME INSETOS" · "ÁGUA EM OUTRO COCHO" | o número anda; a nota entra com o feno na mão; a exceção vem depois |
| fato | ani-fecunda-14, ani-ovo-na-hora | 336 h = 14 dias; ovo já posto não muda (ani-ovo-na-hora já entrou na T0). Nota: anim-cocho-racao, anim-galinha-vida, ani-cocho |

```tomada
{"fala": "Um cruzamento vale catorze dias: todo ovo desse prazo sai fertilizado. Ovo botado antes continua comum.",
 "lugar": "cenario.fazenda:cocho",
 "hora": [7.75, 7.82],
 "acoes": [{"acao": "animacao.s_forage", "de": 0, "alvo": "feno@43.2,26.9", "pega": {"item": "objeto.haytuft", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "catorze", "alvo": "cocho_comida@41,26.9"}, {"acao": "Loot:low", "palavra": "todo ovo", "alvo": "cocho_comida@41,26.9", "larga": {"item": "objeto.haytuft", "mao": "R", "onde": "dentro do cocho"}}, {"acao": "animacao.s_walk", "palavra": "antes", "alvo": "ovo_comum@42.6,28.8"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.hen", "animal.rooster", "animal.hen-leghorn", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f", "objeto.galinheiro", "objeto.cocho_agua", "objeto.doll"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "catorze", "numeros": ["1", "14"], "nivel": "B"}, {"palavra": "fertilizado", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "NO COCHO", "palavra": "catorze", "itens": [{"icone": "Item_Haytuft", "rotulo": "VALE CAPIM", "valor": "FENO OU GRAMA", "fato": "anim-cocho-racao"}, {"icone": "Item_Worm", "rotulo": "TAMBÉM COME", "valor": "INSETOS", "fato": "anim-galinha-vida"}, {"icone": "Item_Bucket_Water", "rotulo": "ÁGUA", "valor": "EM OUTRO COCHO", "fato": "ani-cocho"}]},
 "objetos": [{"id": "objeto.haybale_ground", "onde": "43,4; 26,4"}, {"id": "objeto.haytuft", "onde": "fardo; mão direita; cocho"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "meio cheio; ele enche"}, {"id": "objeto.egg", "onde": "chão, 39,9; 27,4", "estado": "fertilizado, botado há uma semana"}, {"id": "objeto.egg", "onde": "chão, 41,2; 27,4", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "chão, 42,6; 28,8", "estado": "comum"}, "objeto.cocho_agua", "objeto.doll", "objeto.galinheiro", "objeto.chicken_feather"],
 "sons": [{"id": "som.jogo_b42_animal_chicken_foley_idle_peck_02_ogg", "causa": "as aves comendo no cocho"}, {"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a tela do cercado"}],
 "entra_de": "corte (vai ao fardo; as aves andaram)",
 "transicao": {"tipo": "corte", "motivo": "outro ponto do cercado, plano menor"},
 "bicho_acao": null,
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "catorze dias", "onde": "modal", "ve": "o contador anda até 14 DIAS"}, {"palavra": "todo ovo", "onde": "cena", "ve": "o ovo na palha, botado dentro do prazo", "id": "objeto.egg"}, {"palavra": "botado", "onde": "modal", "ve": "BOTADO ANTES: COMUM"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-fecunda-14", "ani-ovo-na-hora"], "conta": "336 h = 14 dias; ovo já posto não muda (ani-ovo-na-hora já entrou na T0). Nota: anim-cocho-racao, anim-galinha-vida, ani-cocho"}}
```

### T4 · médio · como conferir
| campo | decisão | motivo |
|---|---|---|
| fala | Quer conferir? Do sexto dia em diante, a descrição diz Fertilizado. | evita jogar fora um ovo bom antes da hora |
| lugar | `cenario.fazenda`*, ovo no chão ao lado do galinheiro (39,9; 27,9) | o ovo da T3 |
| luz | 7 h 59 → 8 h 02; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | começa sem item; pega `objeto.egg` do chão na direita | o ovo na mão é a descrição aberta |
| animação | `animacao.s_forage`, `animacao.s_walk`; rosto de `surpresa` em "Fertilizado" | pega, vira o ovo na luz e lê |
| linha do tempo | 0–1,2 s: abaixa e pega o ovo; 1,2–2,6 s: levanta girando o ovo contra o sol (modal "6º DIA"), a galinha estica o pescoço para olhar junto; 2,6–4,2 s: acha a palavra (modal "FERTILIZADO") e sai andando com o ovo | cada segundo com ação |
| animais | `animal.hen` (40,6; 28,2) olha o ovo com ele; `animal.hen-leghorn` (38,6; 28,6) cisca; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | a galinha curiosa dá graça sem mudar a informação |
| objetos | `objeto.egg` (chão, 39,9; 27,4 → mão direita, fertilizado, botado há uma semana: já passou do 6º dia); `objeto.egg` (chão, 41,2; 27,4, fertilizado); `objeto.galinheiro`* (37; 26); `objeto.chicken_feather` (chão, 39,4; 28,2) | o assunto na mão |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | perto: mão, ovo e rosto, corpo inteiro no fim | descrição se lê de perto |
| transição | corte: chegou ao ovo do chão | plano fecha no ovo |
| duração | 4,2 s (11 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* baixo, na tela | sem som inventado no ovo |
| modal | B · `Q.bloco` (cel): ícone do ovo + "DO 6º DIA EM DIANTE" em "sexto dia" · "DESCRIÇÃO: FERTILIZADO" em "em diante", verde. Nota lateral em "sexto dia": "NA DESCRIÇÃO" · "MAIS DE 126 HORAS" · "ANTES DISSO SEM AVISO" | texto igual ao do jogo; réplica da tela só com print |
| fato | ani-ovo-descricao | um quarto de 504 h = 126 h, no 6º dia. Nota: ani-ovo-descricao |

```tomada
{"fala": "Quer conferir? Do sexto dia em diante, a descrição diz Fertilizado.",
 "lugar": "cenario.fazenda:ovo_no_chao",
 "hora": [7.98, 8.03],
 "acoes": [{"acao": "animacao.s_forage", "de": 0, "alvo": "ovo@39.9,27.4", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "Fertilizado", "alvo": "galinheiro@38.2,28.2"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.egg", "animal.hen", "animal.hen-leghorn", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f", "objeto.porteira_ferro"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "sexto dia", "numeros": ["6"], "nivel": "B"}, {"palavra": "em diante", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "NA DESCRIÇÃO", "palavra": "sexto dia", "itens": [{"icone": "Item_Egg", "rotulo": "MAIS DE", "valor": "126 HORAS", "fato": "ani-ovo-descricao"}, {"icone": "Item_Egg", "rotulo": "ANTES DISSO", "valor": "SEM AVISO", "fato": "ani-ovo-descricao"}]},
 "objetos": [{"id": "objeto.egg", "onde": "chão, 39,9; 27,4; vai para a mão direita", "estado": "fertilizado, botado há uma semana"}, {"id": "objeto.egg", "onde": "chão, 41,2; 27,4", "estado": "fertilizado"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.chicken_feather", "onde": "chão, 39,4; 28,2"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a tela do cercado"}],
 "entra_de": "corte (volta ao ovo do chão; as aves andaram)",
 "transicao": {"tipo": "corte", "motivo": "fecha no ovo"},
 "bicho_acao": null,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "conferir", "onde": "cena", "ve": "o ovo girado contra o sol", "id": "objeto.egg"}, {"palavra": "sexto dia", "onde": "modal", "ve": "DO 6º DIA EM DIANTE"}, {"palavra": "em diante", "onde": "modal", "ve": "DESCRIÇÃO: FERTILIZADO"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-ovo-descricao"], "conta": "um quarto de 504 h = 126 h, no 6º dia. Nota: ani-ovo-descricao"}}
```

### T5 · médio · choca sozinho
| campo | decisão | motivo |
|---|---|---|
| fala | Ninguém precisa chocar: no ninho, no chão ou com você, o tempo corre sozinho. | parece bom demais: prepara a virada |
| lugar | `cenario.fazenda`*, do galinheiro ao ovo no chão (38,2 → 41,2 → 38,2; 28 a 29) | ninho, chão e bolso no mesmo caminho |
| luz | 8 h 12 → 8 h 15; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | `objeto.egg` na direita (o da T4) → guarda no inventário | a fala termina no bolso |
| animação | `animacao.s_walk`, `s_lootmid` (`TransferItemOnSelf`) | passa pelos três lugares e guarda o ovo |
| linha do tempo | 0–1,8 s: anda pela porta do galinheiro, um ovo no ninho sem ninguém (modal "NINHO"); 1,8–3 s: passa pelo ovo no chão, a galinha cisca ao lado dele (modal "CHÃO"); 3–4,2 s: guarda o ovo da mão (modal "COM VOCÊ"); 4,2–5,4 s: volta para o lado do galinheiro com a mão no bolso; zumbis na tela, longe | cada segundo com ação |
| animais | `animal.hen` (41,6; 27,8) passa ao lado do ovo do chão, ciscando, sem sentar; `animal.hen-leghorn` (38,8; 29,6) e `animal.rooster` (40; 30,2) andando; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.traje_farmer_m`, `zumbi.05`, `zumbi.traje_redneck_f` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | nenhuma ave chocando: é a informação |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta) com 2 `objeto.egg` no ninho; `objeto.egg` (chão, 41,2; 27,4, fertilizado); `objeto.egg` (mão direita → inventário, fertilizado); `objeto.cocho_comida` (41; 26, cheio) | os três lugares citados |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | segue de lado, na ordem ninho, chão e bolso | cada palavra acha o seu lugar |
| transição | mistura: sai andando com o mesmo ovo da T4 | mesma mão, mesmo ovo |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chicken_foley_idle_peck_02_ogg`* na galinha ciscando ao lado do ovo; `som.zumbis_zombierand2_wav`* na tela | causa à vista |
| modal | B · `Q.bloco` (cel): "NINHO ✓" em "ninho" · "CHÃO ✓" em "chão" · "COM VOCÊ ✓" em "com você", verde. Nota lateral em "com você": "E TAMBÉM" · "EM RECIPIENTE CHOCA IGUAL" · "NO INVENTÁRIO NASCE ITEM" | três lugares, um por palavra |
| fato | ani-choca-sozinho | a contagem é do ovo, 1 por hora, sem galinha em cima. Nota: ani-choca-sozinho |

```tomada
{"fala": "Ninguém precisa chocar: no ninho, no chão ou com você, o tempo corre sozinho.",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [8.2, 8.25],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "ovo_do_chao@41.2,28.2"}, {"acao": "TransferItemOnSelf", "palavra": "com você", "alvo": "-", "larga": {"item": "objeto.egg", "mao": "R", "onde": "inventário"}}, {"acao": "animacao.s_walk", "palavra": "tempo", "alvo": "galinheiro@38.2,29"}],
 "maos_inicio": {"R": "objeto.egg", "L": null},
 "quem": ["S", "animal.hen", "animal.hen-leghorn", "animal.rooster", "zumbi.traje_farmer_m", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "ninho", "numeros": [], "nivel": "B"}, {"palavra": "chão", "numeros": [], "nivel": "B"}, {"palavra": "com você", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "E TAMBÉM", "palavra": "com você", "itens": [{"icone": "Item_Crate", "rotulo": "EM RECIPIENTE", "valor": "CHOCA IGUAL", "fato": "ani-choca-sozinho"}, {"icone": "Item_Chicken_Chick", "rotulo": "NO INVENTÁRIO", "valor": "NASCE ITEM", "fato": "ani-choca-sozinho"}]},
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "ninho do galinheiro, 37; 26,6", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "ninho do galinheiro, 37,1; 26,6", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "chão, 41,2; 27,4", "estado": "fertilizado"}, {"id": "objeto.egg", "onde": "mão direita; vai para o inventário", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, "objeto.cocho_agua", "objeto.porteira_ferro", "objeto.chicken_feather", "objeto.haytuft"],
 "sons": [{"id": "som.jogo_b42_animal_chicken_foley_idle_peck_02_ogg", "causa": "a galinha ciscando ao lado do ovo"}, {"id": "som.zumbis_zombierand2_wav", "causa": "zumbis arranhando a tela do cercado"}],
 "entra_de": "corte (vai até o ninho; as aves andaram)",
 "transicao": {"tipo": "mistura", "motivo": "mesmo ovo na mão"},
 "bicho_acao": null,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "no ninho", "onde": "cena", "ve": "os 2 ovos no ninho, sem galinha em cima", "id": "objeto.galinheiro"}, {"palavra": "no chão", "onde": "cena", "ve": "o ovo sozinho no chão", "id": "objeto.egg"}, {"palavra": "com você", "onde": "animacao", "ve": "ele guarda o ovo da mão consigo"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-choca-sozinho"], "conta": "a contagem é do ovo, 1 por hora, sem galinha em cima. Nota: ani-choca-sozinho"}}
```

### T6 · extra · a geladeira apaga (virada)
| campo | decisão | motivo |
|---|---|---|
| fala | Só que a geladeira ligada acaba com a fertilização em poucos minutos de jogo. | a virada: responde o mistério da T0 |
| lugar | `cenario.fazenda`*, cozinha da casa, geladeira (14; 2) | 1ª vez que a geladeira aparece no vídeo |
| luz | 8 h 30 → 8 h 34; interior; verão; sol pela janela da pia e `objeto.lamp` acesa na bancada (11,6; 2) | interior com fonte a menos de 3 m; o azul frio contrasta com o cercado |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | começa sem item; tira `objeto.egg` do inventário na direita → larga dentro da geladeira | o erro, feito por ele |
| animação | `s_lootmid` (`TransferItemOnSelf`), `s_lootmid` (`Loot`), `animacao.s_emotespooked`; rosto de `surpresa` e reação `decepcao` | guarda o ovo e só então entende |
| linha do tempo | 0–1 s: diante da geladeira, tira o ovo da T4 do inventário; 1–3 s: põe o ovo lá dentro e fecha (modal "GELADEIRA LIGADA"); 3–5,4 s: recua assustado e segura, olhando a porta (modais "SEM FERTILIZAÇÃO" e "POUCOS MINUTOS DE JOGO"); os zumbis batem na janela o tempo todo | cada segundo com ação |
| animais | nenhum bicho; `zumbi.traje_farmer_m` e `zumbi.11` do lado de fora da janela da pia (12; 1), batendo no vidro (`animacao.z_doorbang`) | o perigo de fora e a perda de dentro |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão direita → dentro da geladeira); `movel.appliances_cooking_01_17`* (13; 2, apagado); `movel.furniture_tables_high_01_8` (12; 6) com `objeto.alarmclock` e `objeto.photo_old1`; `objeto.cookiejar` (bancada, 10,9; 2,1); `objeto.lamp` (bancada, 11,6; 2, acesa) | cozinha reconhecível, com detalhes para achar |
| chão | piso de cozinha do mapa | mapa |
| câmera | médio, de lado: ele e a geladeira inteiros, janela ao fundo; aproxima em "fertilização" | o vilão é o móvel; fecha no susto |
| transição | corte: do cercado para a cozinha | lugar novo no pico; o som da geladeira entra no corte |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_object_container_fridge_door_open_01_ogg`* ao abrir; `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada; `som.zumbis_zombierand3_wav`* na janela | o zumbido prova que há energia |
| modal | A · `Q.bloco` (muda): "GELADEIRA LIGADA" em "geladeira" → "SEM FERTILIZAÇÃO" em "fertilização" · "POUCOS MINUTOS DE JOGO" em "fertilização", vermelho. Nota lateral em "ligada": "NA GELADEIRA" · "SEM ENERGIA NÃO TIRA" · "VELOC. NORMAL ~17 s REAIS" | único nível A do vídeo: a virada e a capa |
| fato | ani-ovo-frio | geladeira ligada vale 0,2; o ovo abaixo de 0,5 perde a marca: "poucos minutos de jogo" é a unidade do fato. Nota: ani-ovo-frio |

```tomada
{"fala": "Só que a geladeira ligada acaba com a fertilização em poucos minutos de jogo.",
 "lugar": "cenario.fazenda:cozinha_geladeira",
 "hora": [8.5, 8.57],
 "acoes": [{"acao": "TransferItemOnSelf", "de": 0, "alvo": "-", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "Loot", "palavra": "geladeira", "alvo": "geladeira@14,2.9", "larga": {"item": "objeto.egg", "mao": "R", "onde": "dentro da geladeira"}}, {"acao": "animacao.s_emotespooked", "palavra": "fertilização", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "movel.appliances_refrigeration_01_0", "zumbi.traje_farmer_m", "zumbi.11"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "geladeira", "numeros": [], "nivel": "A"}, {"palavra": "fertilização", "numeros": [], "nivel": "A"}, {"palavra": "fertilização", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "NA GELADEIRA", "palavra": "ligada", "itens": [{"icone": "", "rotulo": "SEM ENERGIA", "valor": "NÃO TIRA", "fato": "ani-ovo-frio"}, {"icone": "Item_Egg", "rotulo": "VELOC. NORMAL", "valor": "~17 s REAIS", "fato": "ani-ovo-frio"}]},
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada, porta fechada"}, {"id": "objeto.egg", "onde": "mão direita; larga dentro da geladeira", "estado": "fertilizado; vira comum"}, {"id": "movel.appliances_cooking_01_17", "onde": "13; 2", "estado": "apagado"}, {"id": "movel.furniture_tables_high_01_8", "onde": "12; 6"}, {"id": "objeto.alarmclock", "onde": "mesa, 12,3; 5,9"}, {"id": "objeto.photo_old1", "onde": "mesa, 11,8; 6,2"}, {"id": "objeto.cookiejar", "onde": "bancada, 10,9; 2,1"}, {"id": "objeto.lamp", "onde": "bancada, 11,6; 2", "estado": "acesa"}, "objeto.keyring_rubberduck"],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "reacoes": [{"tipo": "decepcao", "palavra": "fertilização"}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_01_ogg", "causa": "ele abre a geladeira"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "geladeira ligada"}, {"id": "som.zumbis_zombierand3_wav", "causa": "zumbis batendo na janela da pia"}],
 "entra_de": "corte (entra na cozinha)",
 "transicao": {"tipo": "corte", "motivo": "lugar novo na virada"},
 "bicho_acao": null,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "geladeira", "onde": "cena", "ve": "ele põe o ovo na geladeira ligada", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "acaba", "onde": "animacao", "ve": "ele recua assustado diante da porta"}, {"palavra": "fertilização", "onde": "modal", "ve": "SEM FERTILIZAÇÃO · POUCOS MINUTOS DE JOGO"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-ovo-frio"], "conta": "geladeira ligada vale 0,2; o ovo abaixo de 0,5 perde a marca: \"poucos minutos de jogo\" é a unidade do fato. Nota: ani-ovo-frio"}}
```

### T7 · convite · a horta de julho
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, a horta de julho que morre em agosto. | um pedido só, com o motivo, logo depois da virada |
| lugar | `cenario.fazenda`*, roça cercada, fileira das batatas (46; 14) | mostra o problema do próximo vídeo; o ovo fica gelando |
| luz | 8 h 42 → 8 h 45; exterior; verão; sol a leste, de lado; sombra 3D das plantas no chão | sol já acima da cerca; volta a cor quente |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | vazia | o ovo ficou na geladeira |
| animação | `s_emotefollowme`, `animacao.s_walk`, `s_lootlow` (mexe na folha) | chama para vir junto e mostra a planta |
| linha do tempo | 0–1,2 s: anda de frente para a câmera e chama com a mão (cartão "NOVA SÉRIE: RENDA O DOBRO"); 1,2–2,8 s: entra pela fileira de batatas; 2,8–4 s: abaixa e levanta uma folha (cartão "A HORTA DE JULHO…" já na tela); 4–5 s: olha para o espantalho, preocupado; dois zumbis passam atrás da cerca | cada segundo com ação |
| animais | nenhum bicho; `zumbi.05` e `zumbi.traje_redneck_f` do lado de fora da cerca norte da roça (43–48; 2), andando (`animacao.z_walk2`) | mundo vivo sem disputar com o card |
| objetos | `vegetacao.plantio_Potatoes_4` (fileira z 14); espantalho do mapa (45; 6)*; `objeto.wateringcanground` (45,1; 12); `objeto.gardenhoe` (45; 9); `objeto.gardenbasket_ground` (45,2; 14,4); `objeto.compostbag` (46,4; 17) | a horta do próximo, ainda viva |
| chão | terra arada e grama nas bordas | piso do mapa |
| câmera | alto-desce: da roça inteira até ele na fileira | lugar novo apresentado no movimento |
| transição | corte: sai da casa para a roça | intervalo curto enquanto o ovo gela; a T8 volta para ver |
| duração | 5,0 s (13 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na roça | ambiente de dia |
| modal | B · cartão, até 3 s: "NOVA SÉRIE: RENDA O DOBRO" em "Manual" · "A HORTA DE JULHO QUE MORRE EM AGOSTO" em "próximo"; sem botão de seguir. Nota lateral em "Segue": "SEM FERTILIZAÇÃO" · "OVO GELADO SÓ DE COMER" · "OVO ESQUENTADO PERDE TAMBÉM" | o EP70 abre a série "Renda o dobro"; nome e título, como pede o §3b |
| fato | agr-mes-ruim-mata | o convite só anuncia o que esses fatos sustentam |

```tomada
{"fala": "Segue o Manual: no próximo, a horta de julho que morre em agosto.",
 "lugar": "cenario.fazenda:roca",
 "hora": [8.7, 8.75],
 "acoes": [{"acao": "Emote:followme", "palavra": "Segue", "alvo": "camera"}, {"acao": "animacao.s_walk", "palavra": "próximo", "alvo": "batatas@46,14"}, {"acao": "Loot:low", "palavra": "julho", "alvo": "batatas@46,14"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "vegetacao.plantio_Potatoes_4", "zumbi.05", "zumbi.traje_redneck_f"],
 "camera": {"tipo": "alto-desce", "excecao": "apresenta a roça (lugar novo)"},
 "modais": [{"palavra": "Manual", "numeros": [], "nivel": "B"}, {"palavra": "próximo", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "SEM FERTILIZAÇÃO", "palavra": "Segue", "itens": [{"icone": "Item_Egg", "rotulo": "OVO GELADO", "valor": "SÓ DE COMER", "fato": "ani-ovo-frio"}, {"icone": "Item_EggFried", "rotulo": "OVO ESQUENTADO", "valor": "PERDE TAMBÉM", "fato": "ani-ovo-calor"}]},
 "objetos": [{"id": "vegetacao.plantio_Potatoes_4", "onde": "fileira z 14, x 44 a 50"}, {"id": "objeto.wateringcanground", "onde": "45,1; 12"}, {"id": "objeto.gardenhoe", "onde": "45; 9"}, {"id": "objeto.gardenbasket_ground", "onde": "45,2; 14,4"}, {"id": "objeto.compostbag", "onde": "46,4; 17"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "manhã na roça"}],
 "entra_de": "corte (vai à roça)",
 "transicao": {"tipo": "corte", "motivo": "da cozinha para a roça, enquanto o ovo gela"},
 "bicho_acao": null,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Manual", "onde": "modal", "ve": "NOVA SÉRIE: RENDA O DOBRO"}, {"palavra": "horta", "onde": "cena", "ve": "a fileira de batatas ainda viva", "id": "vegetacao.plantio_Potatoes_4"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["agr-mes-ruim-mata"], "conta": "o convite anuncia o próximo"}}
```

### T8 · extra · tirar não desfaz
| campo | decisão | motivo |
|---|---|---|
| fala | O freezer faz igual. E tirar não resolve: o ovo nunca mais vira pintinho. | fecha a saída fácil e responde o gancho com as mesmas palavras |
| lugar | `cenario.fazenda`*, cozinha, diante da geladeira (13,6; 3) | volta ao ovo da T6 |
| luz | 8 h 54 → 8 h 57; interior; verão; sol pela janela da pia e `objeto.lamp` acesa na bancada (11,6; 2) | continuidade da T6 |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | começa sem item; tira `objeto.egg` da geladeira na esquerda e fica com ele | a direita fica livre para o gesto |
| animação | `s_loothigh` (`Loot:high`, freezer), `s_lootmid` (`Loot`), `s_emoteno`, `animacao.s_emoteundecided` (a pose da T0); rosto de `tristeza` | procura, tira, nega e repete o gesto do gancho |
| linha do tempo | 0–1,4 s: abre o freezer em cima e espia (modal "FREEZER: IGUAL"); 1,4–2,6 s: abre embaixo e tira o ovo; 2,6–3,6 s: nega com a cabeça; 3,6–5,4 s: ovo na palma esquerda, sacode perto do ouvido como na T0 e não ouve nada (modal "NÃO VOLTA"); os zumbis seguem na janela | cada segundo com ação |
| animais | nenhum bicho; `zumbi.traje_farmer_m` e `zumbi.11` do lado de fora da janela da pia (12; 1), batendo no vidro (`animacao.z_doorbang`) | continuidade da T6 |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (dentro da geladeira → mão esquerda, comum); `movel.appliances_cooking_01_17`* (13; 2, apagado); `objeto.cookiejar` (10,9; 2,1); `objeto.lamp` (11,6; 2, acesa) | mesmo ovo, sem a marca |
| chão | piso de cozinha do mapa | mapa |
| câmera | perto, de frente: ovo, mão e rosto; janela ao fundo | a reação manda |
| transição | corte: volta à cozinha minutos depois | o ovo já ficou o tempo da T6 |
| duração | 5,4 s (14 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_object_container_fridge_door_open_02_ogg`* ao abrir; `som.casa_e_construcao_fridgehum_ogg`* na geladeira ligada; `som.zumbis_zombierand3_wav`* na janela | continuidade |
| modal | B · `Q.bloco` (cel): "FREEZER LIGADO: IGUAL" em "freezer" · "TIROU → NÃO VOLTA" em "resolve", vermelho. Nota lateral em "tirar": "AGORA É COMIDA" · "COZINHA EM 4 MIN" · "QUEIMA EM 20 MIN" · "COMER CRU PERIGOSO" | o erro é definitivo |
| fato | ani-ovo-frio | nada no jogo devolve a marca a um ovo pronto. Nota: comida-ovo |

```tomada
{"fala": "O freezer faz igual. E tirar não resolve: o ovo nunca mais vira pintinho.",
 "lugar": "cenario.fazenda:cozinha_geladeira",
 "hora": [8.9, 8.95],
 "acoes": [{"acao": "Loot:high", "palavra": "freezer", "alvo": "geladeira@14,2.9"}, {"acao": "Loot", "palavra": "tirar", "alvo": "geladeira@14,2.9", "pega": {"item": "objeto.egg", "mao": "L"}}, {"acao": "Emote:no", "palavra": "não resolve", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.egg", "movel.appliances_refrigeration_01_0", "zumbi.traje_farmer_m", "zumbi.11"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "freezer", "numeros": [], "nivel": "B"}, {"palavra": "resolve", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "AGORA É COMIDA", "palavra": "tirar", "itens": [{"icone": "Item_EggFried", "rotulo": "COZINHA EM", "valor": "4 MIN", "fato": "comida-ovo"}, {"icone": "Item_EggFried", "rotulo": "QUEIMA EM", "valor": "20 MIN", "fato": "comida-ovo"}, {"icone": "Item_Egg", "rotulo": "COMER CRU", "valor": "PERIGOSO", "fato": "comida-ovo"}]},
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada, porta fechada"}, {"id": "objeto.egg", "onde": "dentro da geladeira; vai para a mão esquerda", "estado": "comum"}, {"id": "movel.appliances_cooking_01_17", "onde": "13; 2", "estado": "apagado"}, {"id": "objeto.cookiejar", "onde": "bancada, 10,9; 2,1"}, {"id": "objeto.lamp", "onde": "bancada, 11,6; 2", "estado": "acesa"}, "objeto.keyring_rubberduck"],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "passagem": "minutos depois: ele foi à roça e voltou",
 "sons": [{"id": "som.jogo_b42_object_container_fridge_door_open_02_ogg", "causa": "ele abre a geladeira"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "geladeira ligada"}, {"id": "som.zumbis_zombierand3_wav", "causa": "zumbis batendo na janela da pia"}],
 "entra_de": "corte (volta à cozinha)",
 "transicao": {"tipo": "corte", "motivo": "da roça para a cozinha"},
 "bicho_acao": null,
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "freezer", "onde": "animacao", "ve": "ele abre o freezer e espia"}, {"palavra": "tirar", "onde": "cena", "ve": "o ovo saindo da geladeira", "id": "objeto.egg"}, {"palavra": "resolve", "onde": "modal", "ve": "TIROU → NÃO VOLTA"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-ovo-frio"], "conta": "nada no jogo devolve a marca a um ovo pronto. Nota: comida-ovo"}}
```

### T9 · solução · separe os ovos
| campo | decisão | motivo |
|---|---|---|
| fala | Então guarde o ovo de comer na geladeira. O de chocar fica fora: fertilizado não apodrece. | o que fazer agora, com a objeção ("mas não estraga?") respondida |
| lugar | `cenario.fazenda`*, cozinha, ao lado da geladeira (13,4; 3) | os dois ovos junto do mesmo móvel: um entra, o outro não |
| luz | 9 h 00 → 9 h 03; interior; verão; sol pela janela da pia e `objeto.lamp` acesa na bancada (11,6; 2) | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesma manhã, mesma roupa |
| mão | `objeto.egg` comum na esquerda → larga na geladeira; tira o ovo da T1 do inventário na direita, mostra na palma e guarda de novo | um ovo para cada lugar |
| animação | `animacao.s_lootmid` (`Loot`), `animacao.s_lootmid` (`TransferItemOnSelf`, tirar e guardar), braço de `mostra()`; rosto de `sorriso` | separa de verdade, sem sair do lugar |
| linha do tempo | 0–2 s: devolve o ovo gelado à geladeira e fecha (modal "COMER"); 2–3,2 s: tira do inventário o ovo da T1; 3,2–5 s: mostra na palma, ao lado da porta fechada (modal "CHOCAR"); 5–6,2 s: guarda de novo consigo e sorri; os zumbis seguem na janela | cada segundo com ação |
| animais | nenhum bicho; `zumbi.traje_farmer_m` e `zumbi.11` do lado de fora da janela da pia (12; 1), batendo no vidro (`animacao.z_doorbang`) | continuidade |
| objetos | `movel.appliances_refrigeration_01_0` (14; 2, ligada); `objeto.egg` (mão esquerda → geladeira, comum); `objeto.egg` (inventário → palma direita → inventário, fertilizado: coletado na T1 e guardado na T2); `movel.appliances_cooking_01_17`* (13; 2, apagado); `objeto.keyring_rubberduck` (bancada, 11,2; 2,3); `objeto.lamp` (11,6; 2, acesa) | geladeira × com ele, com um ovo que o público viu sair do ninho |
| chão | piso de cozinha do mapa | mapa |
| câmera | médio, de frente: ele, a geladeira inteira e o ovo na palma | os dois destinos no mesmo plano |
| transição | mistura: sai da pose da T8 com o ovo na mão esquerda | mesmo ovo, mesmo lugar |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_object_container_fridge_transfer_items_01_ogg`* no ovo entrando na geladeira; `som.casa_e_construcao_fridgehum_ogg`*; `som.zumbis_zombierand3_wav`* na janela | causa à vista |
| modal | B · `Q.bloco` (lados): "COMER: GELADEIRA" em "comer" · "CHOCAR: FORA DELA" em "chocar". Nota lateral em "geladeira": "FORA DA GELADEIRA" · "COMUM, FRESCO 14 DIAS" · "COMUM, PODRE 21 DIAS" | para salvar |
| fato | ani-ovo-nao-apodrece, ani-ovo-frio | o fertilizado conta sempre como Fresco (ani-ovo-frio já entrou na T0). Nota: comida-ovo |

```tomada
{"fala": "Então guarde o ovo de comer na geladeira. O de chocar fica fora: fertilizado não apodrece.",
 "lugar": "cenario.fazenda:cozinha_geladeira",
 "hora": [9.0, 9.05],
 "acoes": [{"acao": "Loot", "palavra": "comer", "alvo": "geladeira@14,2.9", "larga": {"item": "objeto.egg", "mao": "L", "onde": "dentro da geladeira"}}, {"acao": "TransferItemOnSelf", "palavra": "chocar", "alvo": "-", "pega": {"item": "objeto.egg", "mao": "R"}}, {"acao": "TransferItemOnSelf", "palavra": "apodrece", "alvo": "-", "larga": {"item": "objeto.egg", "mao": "R", "onde": "inventário"}}],
 "maos_inicio": {"R": null, "L": "objeto.egg"},
 "quem": ["S", "objeto.egg", "movel.appliances_refrigeration_01_0", "zumbi.traje_farmer_m", "zumbi.11"],
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "comer", "numeros": [], "nivel": "B"}, {"palavra": "chocar", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "FORA DA GELADEIRA", "palavra": "geladeira", "itens": [{"icone": "Item_Egg", "rotulo": "COMUM, FRESCO", "valor": "14 DIAS", "fato": "comida-ovo"}, {"icone": "Item_Egg", "rotulo": "COMUM, PODRE", "valor": "21 DIAS", "fato": "comida-ovo"}]},
 "objetos": [{"id": "movel.appliances_refrigeration_01_0", "onde": "14; 2", "estado": "ligada, porta fechada"}, {"id": "objeto.egg", "onde": "mão esquerda; larga na geladeira", "estado": "comum"}, {"id": "objeto.egg", "onde": "inventário; palma direita; volta ao inventário", "estado": "fertilizado (o ovo da T1)"}, {"id": "movel.appliances_cooking_01_17", "onde": "13; 2", "estado": "apagado"}, {"id": "objeto.keyring_rubberduck", "onde": "bancada, 11,2; 2,3"}, {"id": "objeto.lamp", "onde": "bancada, 11,6; 2", "estado": "acesa"}, "objeto.cookiejar", "movel.furniture_tables_high_01_8"],
 "fontes": [{"id": "objeto.lamp", "acesa": true}],
 "sons": [{"id": "som.jogo_b42_object_container_fridge_transfer_items_01_ogg", "causa": "o ovo entra na geladeira"}, {"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "geladeira ligada"}, {"id": "som.zumbis_zombierand3_wav", "causa": "zumbis batendo na janela da pia"}],
 "entra_de": "corte (volta ao puxador da geladeira)",
 "transicao": {"tipo": "mistura", "motivo": "mesmo ovo na mão esquerda"},
 "bicho_acao": null,
 "reacoes": [{"tipo": "alegria", "palavra": "fertilizado"}],
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "comer na geladeira", "onde": "cena", "ve": "o ovo comum volta à geladeira", "id": "movel.appliances_refrigeration_01_0"}, {"palavra": "chocar fica fora", "onde": "cena", "ve": "o fertilizado na palma dele, ao lado da porta fechada", "id": "objeto.egg"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-ovo-nao-apodrece", "ani-ovo-frio"], "conta": "o fertilizado conta sempre como Fresco (ani-ovo-frio já entrou na T0). Nota: comida-ovo"}}
```

### T10 · solução · nasceu
| campo | decisão | motivo |
|---|---|---|
| fala | Em vinte e um dias, o ovo choca e nasce o pintinho. | a recompensa que o gancho negou |
| lugar | `cenario.fazenda`*, cercado, onde estava o ovo do chão (41,2; 27,4) | o ovo da T5 virou pintinho no mesmo ponto |
| luz | 9 h 12 → 9 h 15; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | mesma hora da manhã, três semanas depois; a mais quente do vídeo |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesmo trato, mesma roupa; assim a T12 emenda na T0 |
| mão | vazia | carinho pede a mão livre |
| animação | `animacao.s_walk`, `s_petchicken_chick` (`PetAnimal:chick`); rosto de `alegria` | clipe do jogo para o pintinho |
| linha do tempo | 0–1 s: chega andando, o contador corre até 21 (modal "21 DIAS"); 1–2,4 s: abaixa; 2,4–4,6 s: acaricia o pintinho, os outros dois chegam correndo do galinheiro (modal "PINTINHO"); outros zumbis na tela, longe | cada segundo com ação |
| animais | `animal.chick` (41,2; 27,4), no ponto do ovo do chão; outros dois `animal.chick` saem correndo da porta do galinheiro (37,5; 27,9) até ele; `animal.hen` (42,2; 27,6) cuidando; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.02` e `zumbi.10` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | 1ª vez que o pintinho aparece: um do chão, dois do ninho; zumbis diferentes: passaram semanas |
| objetos | `objeto.cocho_comida` (41; 26, cheio); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.chicken_feather` (chão, 40,2; 27,8) | o ovo do chão não está mais lá |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | perto, baixo: pintinho, galinha e ele agachado, inteiros | tamanho comparado; afeto |
| transição | passagem: três semanas depois | o prazo que a voz diz |
| duração | 4,6 s (12 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chick_vocal_idle_01_ogg`* no pintinho; `som.zumbis_zombierand1_wav`* baixo, na tela | som do jogo no bicho certo |
| modal | B · `Q.bloco` (conta): contador de 0 a "21 DIAS" em "vinte e um", verde; "NASCE O PINTINHO" em "pintinho". Nota lateral em "ovo": "PINTINHO" · "VIRA ADULTO EM 132 A 141 DIAS" · "PESA 50 A 200 g" | o número anda e o bicho aparece |
| fato | anim-galinha-cria | 504 h = 21 dias. Nota: ani-pintinho-idade, anim-galinha-idade-peso |

```tomada
{"fala": "Em vinte e um dias, o ovo choca e nasce o pintinho.",
 "lugar": "cenario.fazenda:pintinhos",
 "hora": [9.2, 9.25],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "pintinho@41.2,27.4"}, {"acao": "PetAnimal:chick", "palavra": "choca", "alvo": "pintinho@41.2,27.4"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.hen", "zumbi.02", "zumbi.10"],
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "vinte e um", "numeros": ["21"], "nivel": "B"}, {"palavra": "pintinho", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "PINTINHO", "palavra": "ovo", "itens": [{"icone": "Item_Chicken_Chick", "rotulo": "VIRA ADULTO EM", "valor": "132 A 141 DIAS", "fato": "ani-pintinho-idade"}, {"icone": "Item_Chicken_Chick", "rotulo": "PESA", "valor": "50 A 200 g", "fato": "anim-galinha-idade-peso"}]},
 "objetos": [{"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.chicken_feather", "onde": "chão, 40,2; 27,8"}, "objeto.cocho_agua"],
 "passagem": "três semanas depois: o ovo do chão chocou",
 "reacoes": [{"tipo": "alegria", "palavra": "choca"}],
 "sons": [{"id": "som.jogo_b42_animal_chick_vocal_idle_01_ogg", "causa": "o pintinho pia ao lado dele"}, {"id": "som.zumbis_zombierand1_wav", "causa": "zumbis na tela do cercado"}],
 "entra_de": "corte (os pintinhos nasceram; as aves andaram)",
 "transicao": {"tipo": "passagem", "motivo": "três semanas depois"},
 "bicho_acao": "animal.chick",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "vinte e um dias", "onde": "modal", "ve": "o contador anda até 21 DIAS"}, {"palavra": "pintinho", "onde": "cena", "ve": "o pintinho no lugar do ovo", "id": "animal.chick"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["anim-galinha-cria"], "conta": "504 h = 21 dias. Nota: ani-pintinho-idade, anim-galinha-idade-peso"}}
```

### T11 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: para ter pintinho, deixe o galo na mesma zona e o ovo longe da geladeira. | a regra inteira em uma frase, com a palavra do gancho |
| lugar | `cenario.fazenda`*, meio do cercado (39,8; 29) | galo, galinhas, ninho e pintinhos juntos |
| luz | 9 h 21 → 9 h 24; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | continuidade |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesmo trato, mesma roupa; assim a T12 emenda na T0 |
| mão | vazia | gesto livre |
| animação | `animacao.s_walk`, `s_thumbsup`; rosto de `sorriso` | anda no meio da criação e aprova o ninho |
| linha do tempo | 0–1,8 s: anda com os pintinhos correndo atrás (lista: "PINTINHO"); 1,8–3 s: passa pelo galo (lista: "GALO NA MESMA ZONA ✓"); 3–6,2 s: chega ao galinheiro, com ovo no ninho, e faz sinal de positivo (lista: "LONGE DA GELADEIRA ✓"); zumbis na tela | cada segundo com ação |
| animais | `animal.chick` em fila atrás dele (40,4; 29,4); `animal.rooster` (40,2; 28,2); `animal.hen` (38,8; 28,6) e `animal.hen-leghorn` (38,4; 30); ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.02` e `zumbi.10` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | a família: o resultado da regra |
| objetos | `objeto.galinheiro`* (37; 26, porta aberta) com `objeto.egg` no ninho; `objeto.cocho_comida` (41; 26, cheio); `objeto.cocho_agua` (44; 29, cheio) | ovo no ninho, longe da cozinha |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | segue de lado, corpo inteiro, até o galinheiro | a caminhada junta os três itens |
| transição | mistura: levanta do carinho e anda | mesmo lugar e mesma manhã |
| duração | 6,2 s (16 palavras ÷ 2,6) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chick_vocal_idle_02_ogg`* nos pintinhos; `som.zumbis_zombierand1_wav`* baixo, na tela | causa à vista |
| modal | B · `Q.bloco` (lista): "PINTINHO:" em "pintinho" · "GALO NA MESMA ZONA ✓" em "galo" · "OVO LONGE DA GELADEIRA ✓" em "zona", verde. Nota lateral em "zona": "DENTRO DA ZONA" · "COCHO, GALINHEIRO FICAM DENTRO" · "MENOS DE 40 QUADR. CRESCE MENOS" | quadro para salvar |
| fato | ani-zona-cruza, ani-ovo-frio | nada novo: retoma T2 e T6. Nota: ani-zona-criacao, anim-cercado-lento |

```tomada
{"fala": "Resumindo: para ter pintinho, deixe o galo na mesma zona e o ovo longe da geladeira.",
 "lugar": "cenario.fazenda:cercado",
 "hora": [9.35, 9.4],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "galo@40.8,27.6"}, {"acao": "Emote:thumbsup", "palavra": "longe", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.chick", "animal.rooster", "animal.hen", "animal.hen-leghorn", "zumbi.02", "zumbi.10"],
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "pintinho", "numeros": [], "nivel": "B"}, {"palavra": "galo", "numeros": [], "nivel": "B"}, {"palavra": "zona", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "DENTRO DA ZONA", "palavra": "zona", "itens": [{"icone": "ui-jogo/hud/AnimalZone_On_128", "rotulo": "COCHO, GALINHEIRO", "valor": "FICAM DENTRO", "fato": "ani-zona-criacao"}, {"icone": "Item_Chicken_HenBrown", "rotulo": "MENOS DE 40 QUADR.", "valor": "CRESCE MENOS", "fato": "anim-cercado-lento"}]},
 "objetos": [{"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.egg", "onde": "ninho do galinheiro, 37; 26,6", "dentro": "objeto.galinheiro", "estado": "fertilizado"}, {"id": "objeto.cocho_comida", "onde": "41; 26", "estado": "cheio"}, {"id": "objeto.cocho_agua", "onde": "44; 29", "estado": "cheio"}, "objeto.porteira_ferro", "objeto.chicken_feather", "objeto.haytuft"],
 "sons": [{"id": "som.jogo_b42_animal_chick_vocal_idle_02_ogg", "causa": "os pintinhos correndo atrás dele"}, {"id": "som.zumbis_zombierand1_wav", "causa": "zumbis na tela do cercado"}],
 "entra_de": "corte (anda até o galinheiro; as aves andaram)",
 "transicao": {"tipo": "mistura", "motivo": "levanta e anda no mesmo lugar"},
 "bicho_acao": null,
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "pintinho", "onde": "cena", "ve": "os pintinhos correndo atrás dele", "id": "animal.chick"}, {"palavra": "galo na mesma zona", "onde": "cena", "ve": "o galo com as galinhas", "id": "animal.rooster"}, {"palavra": "zona", "onde": "modal", "ve": "OVO LONGE DA GELADEIRA ✓"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": ["ani-zona-cruza", "ani-ovo-frio"], "conta": "nada novo: retoma T2 e T6. Nota: ani-zona-criacao, anim-cercado-lento"}}
```

### T12 · fecho · pergunta que volta ao começo
| campo | decisão | motivo |
|---|---|---|
| fala | Quantos pintinhos você já gelou sem saber? | comentário com culpa leve; liga de volta ao 1º quadro |
| lugar | `cenario.fazenda`*, frente do galinheiro (37,5; 28,2) | o mesmo ponto da T0: o vídeo recomeça sem emenda |
| luz | 9 h 30 → 9 h 33; exterior; verão; sol baixo a leste, de lado; sombra 3D do galinheiro e das aves no chão | sol mais alto; mesmo lado da T0 |
| roupa | camisa xadrez de manga dobrada, jeans e bota de borracha; sem chapéu, sem luva, sem mochila | por cenário (P20): mesmo trato, mesma roupa; assim a T12 emenda na T0 |
| mão | começa sem item; acena; depois tira `objeto.egg` do inventário na palma da esquerda | mesma mão e mesma pose da T0 |
| animação | `animacao.s_emotewavehi` (mãos vazias), `animacao.s_lootmid` (`TransferItemOnSelf`); rosto de `duvida` | olha o ovo desconfiado e acena com a direita |
| linha do tempo | 0–1,2 s: olha para a câmera e acena de mãos vazias; 1,2–2 s: tira um ovo do bolso e olha para ele; 2–3,7 s: a câmera sobe e segura, ele volta a levar o ovo para perto do ouvido, como na T0; a nota lateral entra em "pintinhos" e sai 0,3 s antes do fim, para o laço | cada segundo com ação |
| animais | `animal.hen` (38,4; 27,4) e `animal.rooster` (36,6; 27,2) atrás dele, como na T0; `animal.chick` (38,6; 28,8) entre os pés da galinha; ao fundo, do lado de fora da tela sul (36–44; 34,2), `zumbi.02` e `zumbi.10` andam e arranham a tela (`animacao.z_walk2` → `animacao.z_fenceclaw`) | o quadro da T0 com o pintinho que faltava |
| objetos | `objeto.egg` (inventário → palma esquerda, comum, do dia); `objeto.galinheiro`* (37; 26, porta aberta); `objeto.chicken_feather` (chão, 37,8; 28,6) | rima com o 1º quadro |
| chão | terra batida, palha e penas do cercado | piso do mapa |
| câmera | sobe do médio ao cercado inteiro e segura 1 s | G6: último plano sobe |
| transição | mistura: já está na porta do galinheiro | continua a caminhada da T11 |
| duração | 3,7 s (7 palavras ÷ 2,6, + 1 s segurando no alto) | estimada; a voz real manda |
| som | `som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg`* na galinha ciscando | o mesmo som da T0, para emendar |
| modal | sem modal: a pergunta fica com a voz. Nota lateral em "pintinhos": "OVO DE PERU" · "CHOCA EM 28 DIAS" · "PERUS CRUZAM ABRIL E MAIO" | o rosto e o ovo fecham |
| fato | nenhum: pergunta | não afirma regra nova. Nota: anim-peru-cria |

```tomada
{"fala": "Quantos pintinhos você já gelou sem saber?",
 "lugar": "cenario.fazenda:galinheiro",
 "hora": [9.5, 9.55],
 "acoes": [{"acao": "Emote:wavehi", "de": 0, "alvo": "camera"}, {"acao": "TransferItemOnSelf", "palavra": "gelou", "alvo": "-", "pega": {"item": "objeto.egg", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "objeto.egg", "animal.hen", "animal.rooster", "animal.chick", "zumbi.02", "zumbi.10"],
 "camera": {"tipo": "sobe", "excecao": "fim no alto (G6)"},
 "modais": [],
 "sem_modal": "a pergunta fica com a voz",
 "notas": {"titulo": "OVO DE PERU", "palavra": "pintinhos", "itens": [{"icone": "Item_Egg_Turkey", "rotulo": "CHOCA EM", "valor": "28 DIAS", "fato": "anim-peru-cria"}, {"icone": "Item_Egg_Turkey", "rotulo": "PERUS CRUZAM", "valor": "ABRIL E MAIO", "fato": "anim-peru-cria"}]},
 "objetos": [{"id": "objeto.egg", "onde": "inventário; vai para a palma esquerda", "estado": "comum"}, {"id": "objeto.galinheiro", "onde": "37; 26", "estado": "porta aberta"}, {"id": "objeto.chicken_feather", "onde": "chão, 37,8; 28,6"}, "objeto.cocho_agua", "objeto.porteira_ferro", "objeto.haytuft"],
 "sons": [{"id": "som.jogo_b42_animal_chicken_foley_idle_peck_01_ogg", "causa": "a galinha ciscando atrás dele"}],
 "entra_de": "corte (volta ao começo; as aves andaram)",
 "transicao": {"tipo": "mistura", "motivo": "mesmo lugar, continua o passo"},
 "bicho_acao": null,
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "pintinhos", "onde": "cena", "ve": "o pintinho aos pés da galinha", "id": "animal.chick"}, {"palavra": "gelou", "onde": "animacao", "ve": "ele olha o ovo, desconfiado"}]},
 "termos": [],
 "costas": false,
 "primeiro_plano": null,
 "fato": {"ids": [], "conta": "não afirma regra nova. Nota: anim-peru-cria"}}
```

## Voz (ElevenLabs)
Gerar só com o SIM do Bruno para este uso. Um parágrafo por degrau.

[curioso] Esse ovo nunca vai virar pintinho. E o erro não foi da galinha.

[calmo] Primeiro: galinha bota até sem galo. Mas só choca o ovo fertilizado, de galinha que cruzou.
O galo precisa ficar na mesma Zona de Criação da galinha. Você marca essa área no ícone Zoneamento.

[calmo] Um cruzamento vale catorze dias: todo ovo desse prazo sai fertilizado. Ovo botado antes continua comum.
Quer conferir? Do sexto dia em diante, a descrição diz Fertilizado.
Ninguém precisa chocar: no ninho, no chão ou com você, o tempo corre sozinho.

[sério] Só que a geladeira ligada acaba com a fertilização em poucos minutos de jogo.

[animado] Segue o Manual: no próximo, a horta de julho que morre em agosto.

[sério] O freezer faz igual. E tirar não resolve: o ovo nunca mais vira pintinho.

[confiante] Então guarde o ovo de comer na geladeira. O de chocar fica fora: fertilizado não apodrece.
Em vinte e um dias, o ovo choca e nasce o pintinho.

[animado] Resumindo: para ter pintinho, deixe o galo na mesma zona e o ovo longe da geladeira.
Quantos pintinhos você já gelou sem saber?

## Ideias para outros vídeos
- Galinheiro aberto à noite: o que muda para as aves.
- Pintinho nascido no inventário: o que fazer com ele.
- Família em círculo: o que o parentesco faz com a criação.
- Caixa de Ovos: parece acabar com o ovo fertilizado (guardar vira 1 item; abrir cria 12 ovos novos). A confirmar no código e gravar em `info-validada/` antes de usar.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- **Kit:** sacudir o ovo perto do ouvido (balanço curto da mão sobre `mostra()`, a uns 25 cm do centro da cabeça por causa da P19); contorno da zona no chão (T2); andar com o ovo na mão; `objeto.egg` na esquerda (T0, T8, T9, T12).
- **Câmera da T0:** o fechado no ovo passa do limite de zoom e do corpo inteiro (V2, C1); exceção declarada no bloco, só no 1º segundo.
- **Sem print** da tela de Zoneamento e da descrição do ovo em `referencias/telas-do-jogo/`: modal simples com o texto do jogo, sem réplica. Com o print, trocar.
- **Mapa:** esconder o peru (43; 31), os pintinhos do mapa até a T10, os ovos soltos que não estão na ficha e o mato dentro da cozinha (14,67; 2,46).
- **Geladeira:** caixa com sprite, sem porta aberta: o ovo some na mão junto da porta, como no jogo.
- **Roupa:** camisa xadrez, jeans e bota de borracha a escolher entre as peças do jogo no `guardaRoupa`; diferente da roupa do EP67.
- **Capa:** o grupo RELÓGIO vem da pauta antiga; conferir o trio com os EP67 e EP68.
- Aprovação pendente dos itens com `*`.
