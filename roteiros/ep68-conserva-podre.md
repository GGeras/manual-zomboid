---
ep: 68
tema: Conserva que nasce podre: o pote herda a idade do vegetal
responsavel: bruno
status: aprovado
nicho: Horta e plantio
build: B42.22
fatos: [cons-idade-herda, cons-vegetais, cons-podre, cons-idade-podre, cons-cozido, cons-idade-conta, cons-geladeira, cons-quantidade, cons-receita, cons-sem-fogo, cons-fogo-tempo, cons-soma, cons-tampa, cons-xp, cons-aprender, cons-abrir]
gancho_tipo: contradicao
serie: Comida que não acaba
proximo: o ovo que nunca vira pintinho
luz: fim de tarde (16 h → 17 h 24), sol a oeste, dourado; Lampião aceso só na T12; cozinha com janela e fogão a lenha em T6, T7 e T10
estacao: verão
acao: colher, preparar e comparar potes (Lua:ISHarvestPlantAction → TA:MixingBowl → Loot)
destaque: nível A em T0 (nasceu podre) e T6 (cozinhar não zera), vermelho; o resto B em âmbar e verde
variacoes: objeto.jarfoodtomatoes_ground, objeto.jarfoodcabbage_ground, objeto.jarfoodcarrots_ground, animal.hen, animal.rabbit
tomadas: aguardando
---

# EP68 — Conserva que nasce podre · ROTEIRO v2 (lote do revisor, 25/12)

**Gancho:** "Essa conserva nasceu podre. E o tomate que entrou nela não estava."
**Virada (capa):** cozinhar não zera a idade: o prazo aumenta, mas a parte gasta cresce junto
**Regra prática:** faça a conserva no dia da colheita; se ficar para amanhã, guarde o tomate na geladeira ligada.
**Convite:** "Segue o Manual: no próximo, o ovo que nunca vira pintinho." (T7, logo depois da virada)
**Duração:** cerca de 73 s (180 palavras no ritmo real do EP65, com as pausas; estimativa, medir na voz); 13 tomadas.

## Por que este ângulo
- Já dito e fora daqui: EP35 (como fazer o pote, receita, sem fogo 60 dias, vegetal podre não entra), EP46 (abrir o pote, tampa, congelador), EP66 (congelar não rejuvenesce).
- Volta só como base da conta: 730 dias (EP35) e geladeira 5 vezes (EP46).
- Novo: o pote **herda a idade** do vegetal; com 8 dias o tomate ainda entra e o pote já nasce podre; o fogo mantém a proporção; cada dia de tomate parado tira 195 dias do pote.
- É o erro de quem faz tudo certo: juntou a colheita, esperou ter o bastante e só depois preparou.
- Para quem nunca jogou: primeiro os três estados do tomate (Fresco, Não Fresco, Podre), depois a receita, depois a herança.

## Contas
| caso | tomate | pote ao nascer (cru: 30 fresco / 60 podre) | depois de cozido (730 fresco / 1560 podre) |
|---|---|---|---|
| pote A | 0 dia | 0 | fresco até 730 |
| pote B | 2 dias (metade de 4) | 15 (metade de 30) | 15 ÷ 60 × 1560 = 390 gastos; 730 − 390 = **340** |
| pote C | 8 dias (2 vezes 4) | 60 = **podre** | nasceu podre; não vai ao fogo no vídeo |

- Cada dia: 1 ÷ 4 × 30 ÷ 60 × 1560 = **195**. Vale para o pote cozido logo depois de feito (`cons-idade-conta`).
- A "metade" da T4 é do prazo de **fresco**. Depois do fogo, a proporção que se mantém é a da vida inteira (15 de 60 = 390 de 1560). Por isso a T6 usa barra sem escala e sem a palavra METADE.
- Tomate fora da geladeira em toda a conta (T1).

## Ganchos testados
Nota de 0 a 5 em: 3 s (entende na hora) · só deste (não serve a outro vídeo) · 1º quadro (dá para ver) · pergunta (fica em aberto).

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | soma |
|---|---|---|---|---|---|---|---|
| 1 | **Essa conserva nasceu podre.** | contradicao | 5 | 5 | 5 | 5 | 20 + 5 (contradição pura, 4 palavras) = 25 |
| 2 | Cada dia do tomate custa 195 dias do pote. | perda | 4 | 5 | 4 | 5 | 18 + 4 = 22 |
| 3 | Dois potes iguais: um dura o dobro do outro. | comparacao | 5 | 4 | 5 | 4 | 18 + 4 = 22 |
| 4 | Seu pote perdeu um ano antes de você fechar a tampa. | perda | 4 | 5 | 4 | 5 | 18 + 4 = 22 |
| 5 | Por que esse pote apodreceu na bancada? | misterio | 5 | 4 | 5 | 4 | 18 + 4 = 22 |

Também testados: Não faça conserva com tomate de oito dias (erro, 22; entrega a resposta) · Você cozinhou o pote e ele continua velho (contradicao, 21; é a virada) · Repolho parado um dia tira 390 dias da conserva (perda, 21; número antes do contexto).
A última parcela da soma é o desempate: força da contradição e do som em voz alta. O EP67 abre com "erro"; este, com "contradicao".

## Curva de retenção
| s | T | o que prende |
|---|---|---|
| 0 | T0 | contradição: conserva podre feita com tomate que não estava |
| 5 | T1 | base com número: 4 e 12 dias |
| 12 | T2 | a pista falsa: a receita aceita |
| 17 | T3 | o culpado: o pote herda a idade |
| 21 | T4 | exemplo fácil: metade no tomate, metade no pote, duas barras juntas |
| 27 | T5 | paga o gancho: 8 dias é o limite, nasce podre |
| 34 | T6 | virada: nem o fogo resolve, a parte gasta cresce junto |
| 40 | T7 | convite com o ovo na mão |
| 44 | T8 | comparação: o pote perfeito, 730 |
| 50 | T9 | o custo de cada dia: 195 |
| 59 | T10 | saída para quem só vai fazer amanhã |
| 65 | T11 | a regra em uma frase |
| 69 | T12 | pergunta que emenda com o 1º quadro |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 25/12; repetir antes de montar e antes do final.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.horta` | não * | mesa do quintal (5, 15), fileira de tomate (z 21) e cozinha da casa (z 2–6) |
| personagem | `personagem.sobrevivente` | não * | quem faz a conserva |
| objeto | `objeto.jarfoodtomatoes_ground` | sim | potes A, B e C: a malha é a mesma; quem separa é a posição e a modal |
| objeto | `objeto.tomato_ground`, `objeto.cabbage_groundrotten`, `objeto.potato_ground`, `objeto.carrots_ground` | sim | os vegetais |
| objeto | `objeto.vinegar`, `objeto.salt`, `objeto.jarglass_ground`, `objeto.lidjar`, `objeto.craftingbowl`, `objeto.spoon` | sim | a receita na mesa |
| objeto | `objeto.jarfoodcabbage_ground`, `objeto.jarfoodcarrots_ground`, `objeto.cuttingboard_wood_ground` | sim | bancada do mapa |
| objeto | `objeto.cabbage_ground`, `objeto.corn_ground`, `objeto.lettuce_ground` | sim | mesa da cozinha do mapa |
| objeto | `objeto.gardenbasket_ground`, `objeto.bucket_ground`, `objeto.wateringcanground` | sim | colheita e restos |
| objeto | `objeto.egg` | sim | convite do próximo vídeo |
| objeto | `objeto.lantern_hurricane` | sim | luz da T12 |
| surpresa | `objeto.doll`, `objeto.blackchesspieces`, `objeto.dice_20`, `objeto.frog_ground`, `objeto.keyring_rubberduck` | sim | cenário rico, sem citar na fala |
| planta | `vegetacao.plantio_Tomato_6` | sim | pé carregado (conferir o estágio no mapa) |
| bicho | `animal.hen`, `animal.rabbit` | sim | fundo vivo |
| móvel | `movel.carpentry_01_32` | não * | mesa de piquenique do quintal (tampo x 4,51–6,41, z 15,17–16,05; banco de trás z 14,67–15,00) |
| móvel | `movel.appliances_cooking_01_17`, `movel.appliances_refrigeration_01_28`, `movel.fixtures_sinks_01_22`, `movel.fixtures_counters_01_13`, `movel.carpentry_01_32`, `movel.carpentry_01_44` (cadeiras), `movel.location_farm_accesories_01_36` | não * | móveis do próprio mapa |
| animação | `animacao.s_emotesmellbad`, `animacao.s_idle`, `animacao.s_walk`, `animacao.s_lootmid`, `animacao.s_lootlow`, `animacao.s_idlemixingbowl`, `animacao.s_emotethumbsdown`, `animacao.s_thumbsup`, `animacao.s_emoteshrug`, `animacao.s_emoteyes`, `animacao.s_emotewavehi` | sim | ações e gestos |
| som | os 6 sons das fichas | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** vermelho-tomate e dourado de fim de tarde; verde só no pote que deu certo.
- **Luz:** sol a oeste, sempre de lado; a sombra cresce de 16 h a 17 h 24; na T12 o Lampião entra.
- **Câmera:** a do jogo, ângulo fixo (45°/30°, V1); só muda a altura h e o alvo, e quem vira é ele. h: T0 5 · T1 7,5 · T2 8,5 · T3 5 · T4 11 · T5 9 → 6,5 · T6 9 → 6 · T7 6,5 → 8 · T8 13 → 8,5 · T9 6,5 · T10 8 · T11 7 · T12 6,5 → 14. Plano perto (h 5) só em T0 e T3.
- **Ação:** preparar, erguer e alinhar potes. **Objeto-símbolo:** o pote de tomates. **Acessório:** Chapéu de Palha.
- **Difere dos vizinhos:** EP65 e EP66 são na cozinha da `casaDentro`; aqui a cozinha é a da casa da `horta`, de dia, com janela, no fogão, na mesa e na geladeira. O EP69 é no cercado, de manhã.
- **Os três potes nunca trocam de lugar:** C (podre) em x 5,4, B (2 dias) em x 5,62, A (do dia) em x 5,84, todos em z 15,28.
- **Mesa do quintal:** as 2 maçãs do mapa (5,4; 15,4 e 5,6; 15,5) saem no episódio; o que ele põe na mesa e no balde fica até a T12.

## Modais
Todas pelo kit (`Q.bloco`). Cor fixa: verde = prazo que resta, âmbar = prazo gasto, vermelho = podre. As barras de TOMATE e POTE têm o mesmo total e enchem juntas.

| T | palavra | componente e conteúdo | nível |
|---|---|---|---|
| 0 | quadro 0 / podre / tomate | título "ESSA CONSERVA NASCEU PODRE" + `lados`: "POTE: PODRE · TOMATE: NÃO PODRE" | A |
| 1 | quatro / Depois / apodrece | `barra` TOMATE FORA DA GELADEIRA: "FRESCO 4 · NÃO FRESCO · PODRE NO DIA 12" | B |
| 2 | aceita / Ela | `lados`: "NÃO FRESCO: ENTRA · PODRE: NÃO ENTRA" (ícone do repolho podre) | B |
| 3 | pote / herda | `muda`: "TOMATE: IDADE → POTE: A MESMA" | B |
| 4 | metade / pote | 2 × `barra`: "TOMATE DE 2 DIAS: METADE · POTE: METADE" | B |
| 5 | gastou / duas / limite | 2 × `barra`: "TOMATE DE 8 DIAS: 2× · POTE: PODRE" | B |
| 6 | zera / aumenta | 2 × `barra` sem escala: "SEM FOGO · COM FOGO", a mesma parte GASTA | A |
| 7 | ovo | frase: "O OVO QUE NUNCA VIRA PINTINHO", título com o nome da série | B |
| 8 | setecentos | `conta`: "COLHIDO HOJE: 0 → 730 DIAS" | B |
| 9 | trezentos / cento | bloco da T8 + `conta` "2 DIAS: 730 → 340" + frase "CADA DIA PARADO: −195" | B |
| 10 | amanhã / cinco | `lados`: "FORA: NORMAL · GELADEIRA: PRAZO 5×" | B |
| 11 | faça / conserva | `lista`: "CONSERVA NO MESMO DIA ✓ · TOMATE PARADO ✕" | B |

A última peça entra cerca de 2 s antes do corte (T9): por isso T1, T5 e T11 usam a palavra anterior à última.

Sem modal embaixo: T12. Ícones `Item_JarBrown` (Pote de Tomates), `Item_Tomato`, `Item_CabbageRotten`, `Item_Egg`. Saída por `Q.esconde` no começo da fala seguinte.

### Notas laterais (`Q.notas`)
Uma por tomada, com dado que a voz e a modal de baixo não dizem; sai no corte. Nenhuma linha se repete aqui nem nas notas do EP66.

| T | entra em | título | linhas | fato |
|---|---|---|---|---|
| 0 | tomate | POR POTE | TOMATE 4 UNIDADES · REPOLHO 2 UNIDADES | `cons-quantidade` |
| 1 | fresco | FRESCO POR | REPOLHO 2 DIAS · RABANETE 3 DIAS · CENOURA 6 DIAS · BATATA 28 DIAS | `cons-vegetais` |
| 2 | receita | TAMBÉM VAI | VINAGRE E SAL · ÁGUA 0,5 L · FACA OU CUTELO NÃO SOME | `cons-receita` |
| 3 | Só | IDADES MISTAS | VALE A IDADE DO 1º USADO · CALORIAS E FOME SOMAM TODOS | `cons-idade-herda`, `cons-soma` |
| 4 | fresco | SEM COZINHAR | POTE FRESCO 30 DIAS · POTE PODRE EM 60 DIAS | `cons-sem-fogo` |
| 5 | dias | NASCE PODRE COM | RABANETE 6 DIAS · BATATA 56 DIAS | `cons-idade-podre` |
| 6 | cozinhar | NO FOGO | FICA PRONTO EM 60 MIN · QUEIMA EM 120 MIN | `cons-fogo-tempo` |
| 7 | Segue | CADA PREPARO | DÁ EXPERIÊNCIA DE CULINÁRIA · PODE GASTAR A TAMPA | `cons-xp`, `cons-tampa` |
| 8 | hora | MAIS PRAZO | PODRE SÓ EM 1.560 DIAS · FRESCO, GELADEIRA 3.650 DIAS | `cons-cozido`, `cons-geladeira` |
| 9 | Cada | CADA DIA TIRA | REPOLHO 390 DIAS · BATATA CERCA DE 28 | `cons-idade-conta` |
| 10 | geladeira | COM ENERGIA | TOMATE FRESCO 20 DIAS · TOMATE PODRE EM 60 DIAS | `cons-geladeira` |
| 11 | Resumindo | APRENDER | CHEF E FAZENDEIRO JÁ SABEM · SOZINHO, EM CULINÁRIA 8 | `cons-aprender` |
| 12 | Quantos | POTE ABERTO | FICA FRESCO 2 DIAS · APODRECE EM 4 DIAS | `cons-abrir` |

Contas nossas, em `derivados`: T5 (dobro do prazo de fresco: 2 × 3 e 2 × 28) e T10 (prazo do tomate × 5: 4 × 5 e 12 × 5).

## Capa
- **Título (2 linhas):** ESSA CONSERVA / NASCEU PODRE
- **Pose:** de frente, careta, pote afastado do rosto. **Na mão:** Pote de Tomates; tomate inteiro na outra.
- **Ícones:** `Item_JarBrown` grande e `Item_Tomato`. **Chip:** "−195 DIAS".
- **Grupo:** o do trio EP67–69, com a cor que a Central fechar (o EP69 usa `#7BE0AD`).

## Textos por rede
Título do YouTube: `Conserva que nasce podre no Project Zomboid: o motivo (B42)` (`"sem_sufixo": true`).

```json
"youtube": {
  "resumo": "Por que o pote de conserva do Project Zomboid já nasce podre: ele herda a idade do vegetal, e cozinhar não zera essa idade. Veja quanto dura o pote com tomate do dia, com tomate de dois dias e o que fazer quando não dá para cozinhar na hora.",
  "tags": ["conserva project zomboid", "pote de conserva project zomboid", "conserva podre project zomboid", "como fazer conserva project zomboid", "pote de tomates", "project zomboid comida estraga", "project zomboid horta", "tomate project zomboid", "guardar comida project zomboid", "project zomboid build 42 comida"],
  "hashtags": ["conserva", "horta", "sobrevivencia"]
}
```
```json
"redes": {
  "proximo": "o ovo que nunca vira pintinho",
  "fixado": "Você faz a conserva no dia da colheita ou espera juntar mais tomate?",
  "playlist": "Comida que não acaba",
  "relacionado": "EP66, comida estragando (o anterior de comida)",
  "instagram": {"abre": "Project Zomboid: a conserva nasceu podre, e o tomate que entrou nela não estava.", "envio": "Manda pra quem junta tomate a semana inteira antes de fazer o pote.", "hashtags": ["conserva", "horta", "sobrevivencia"]},
  "tiktok": {"busca": "Project Zomboid: por que a conserva já nasce podre.", "hashtags": ["conserva", "horta"]}
}
```

## Decupagem

### T0 · gancho · a conserva que nasceu podre
| campo | decisão | motivo |
|---|---|---|
| fala | Essa conserva nasceu podre. E o tomate que entrou nela não estava. | contradição em quatro palavras: conserva existe para não estragar |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | o pote podre e os tomates inteiros no mesmo quadro |
| luz | 16 h 00 → 16 h 03; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | Pote de Tomates (pote C) na esquerda; a direita pega um tomate de 8 dias em "tomate" e o ergue | o item da mão é o da fala |
| animação | `animacao.s_emotesmellbad` com o pote erguido → `Loot` em "tomate": a direita pega o tomate inteiro e o ergue ao lado do pote | nojo do pote primeiro, prova depois: uma mão mostra cada lado |
| animais | duas galinhas ciscam no fundo | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.62,15.28 (pote B: feito com tomate de 2 dias); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `animal.hen` chão@7.9,17.1 (cisca a grama), chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | perto: altura h 5,0: pote, careta e tomates da mesa no mesmo quadro; ele de frente para a câmera | o problema de perto no quadro 0, sem plano do alto |
| transição | início do vídeo | sem abertura: a voz, o título e a careta já estão no quadro 0 |
| duração | 4,8 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros no quintal de dia | som só com causa |
| modal | título ESSA CONSERVA NASCEU PODRE já no quadro 0; A · `Q.bloco` CONSERVA DE TOMATE, linha `lados`: POTE · PODRE em "podre" (vermelho, `Item_JarBrown`) × TOMATE · NÃO PODRE em "tomate" (verde, `Item_Tomato`) · nota lateral em "tomate": POR POTE: TOMATE 4 UNIDADES · REPOLHO 2 UNIDADES (`cons-quantidade`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-podre` | tomate de 8 dias: o dobro do prazo de fresco (4), mas só apodrece no dia 12 |
| linha do tempo | 0 s: título na tela, pote na esquerda e careta; vapor escuro e moscas em volta do pote (só acabamento, sem rótulo); 1,2 s: PODRE entra em "podre"; 2,4 s: a direita ergue o tomate; 3–5 s: ele olha de um para o outro | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Essa conserva nasceu podre. E o tomate que entrou nela não estava.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [16, 16.05],
 "acoes": [{"acao": "animacao.s_emotesmellbad", "de": 0, "alvo": "camera"}, {"acao": "Loot", "palavra": "tomate", "alvo": "mesa@5.08,15.3", "pega": {"item": "Base.Tomato", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": "Base.CannedTomato"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null, "texto": "altura h 5,0: pote, careta e tomates da mesa no mesmo quadro; ele de frente para a câmera"},
 "modais": [{"palavra": "podre", "numeros": [], "nivel": "A"}, {"palavra": "tomate", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "POR POTE", "palavra": "tomate", "itens": [{"icone": "Item_Tomato", "rotulo": "TOMATE", "valor": "4 UNIDADES", "fato": "cons-quantidade"}, {"icone": "Item_Cabbage", "rotulo": "REPOLHO", "valor": "2 UNIDADES", "fato": "cons-quantidade"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros no quintal de dia", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-podre"], "conta": "tomate de 8 dias: o dobro do prazo de fresco (4), mas só apodrece no dia 12"},
 "transicao": {"tipo": "", "motivo": "início do vídeo"},
 "entra_de": "inicio",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "conserva", "onde": "cena", "ve": "o pote na mão dele, perto da lente", "id": "Base.CannedTomato"}, {"palavra": "podre", "onde": "modal", "ve": "cartão POTE: PODRE"}, {"palavra": "tomate", "onde": "animacao", "ve": "a mão direita ergue o tomate inteiro"}]},
 "reacoes": [{"tipo": "nojo", "palavra": "podre"}]}
```

### T1 · fácil · o prazo do tomate
| campo | decisão | motivo |
|---|---|---|
| fala | Primeiro: tomate fica fresco por quatro dias. Depois vira Não Fresco, e só apodrece no dia doze. | a base da conta: três estados e dois números |
| lugar | `cenario.horta`*, fileira de tomate@24,21.8 | o tomate no pé é o dia zero do prazo |
| luz | 16 h 06 → 16 h 09; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a direita colhe, larga no cesto em "Depois" e colhe o pé ao lado em "apodrece" | o item da mão é o da fala |
| animação | `Lua:ISHarvestPlantAction` desde o começo → `Loot:low` em "Depois": põe no cesto → `Lua:ISHarvestPlantAction` em "apodrece": colhe o pé ao lado | colher é a ação do jogo; o cesto enche enquanto a barra anda |
| animais | um coelho come a grama do lado de fora da cerca | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Tomato_6` fileira@24,21 (carregado, na mão dele), fileira@25,21 (carregado); `objeto.gardenbasket_ground` chão@24.6,22 (cesto da colheita); `objeto.wateringcanground` chão@26.1,22 (do mapa); `objeto.bucket_ground` chão@25.9,21 (do mapa); `objeto.frog_ground` chão@25.5,21.4 (surpresa: sapo ao lado do balde); `movel.location_farm_accesories_01_36`* horta@26,19 (do mapa); `animal.rabbit` fora da cerca@16,22 (come a grama do lado de fora) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | terra escura da fileira, grama entre as fileiras | o do mapa |
| câmera | medio-segue: altura h 7,5: ele, o pé e o cesto; a câmera desliza com a mão do pé ao cesto; ele de perfil para ela | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: da mesa para a fileira de tomate | troca com motivo |
| duração | 6,8 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.itens_e_comida_pz_openbag_wav`* o tomate cai no cesto em "Depois" | som só com causa |
| modal | B · `Q.bloco` TOMATE FORA DA GELADEIRA, linha `barra` de 12 partes: FRESCO enche até 4 em "quatro" (verde) · NÃO FRESCO segue em "Depois" (âmbar) · PODRE · DIA 12 em "apodrece" (vermelho) · nota lateral em "fresco": FRESCO POR: REPOLHO 2 DIAS · RABANETE 3 DIAS · CENOURA 6 DIAS · BATATA 28 DIAS (`cons-vegetais`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-vegetais` | tomate 4 / 12 dias, fora da geladeira |
| linha do tempo | 0–2,6 s: colhe o primeiro; 2,9 s: põe no cesto; 4,8 s: colhe o pé ao lado e fica com o tomate na mão; a barra anda com a voz | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Primeiro: tomate fica fresco por quatro dias. Depois vira Não Fresco, e só apodrece no dia doze.",
 "lugar": "cenario.horta:fileira de tomate@24,21.8",
 "hora": [16.1, 16.15],
 "acoes": [{"acao": "Lua:ISHarvestPlantAction", "de": 0, "alvo": "vegetacao.plantio_Tomato_6@24,21", "pega": {"item": "Base.Tomato", "mao": "R"}}, {"acao": "Loot:low", "palavra": "Depois", "alvo": "cesto@24.6,22", "larga": {"item": "Base.Tomato", "mao": "R", "onde": "cesto@24.6,22"}}, {"acao": "Lua:ISHarvestPlantAction", "palavra": "apodrece", "alvo": "vegetacao.plantio_Tomato_6@25,21", "pega": {"item": "Base.Tomato", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio-segue", "excecao": null, "texto": "altura h 7,5: ele, o pé e o cesto; a câmera desliza com a mão do pé ao cesto; ele de perfil para ela"},
 "modais": [{"palavra": "quatro", "numeros": ["4"], "nivel": "B"}, {"palavra": "Depois", "numeros": [], "nivel": "B"}, {"palavra": "apodrece", "numeros": ["12"], "nivel": "B"}],
 "notas": {"titulo": "FRESCO POR", "palavra": "fresco", "itens": [{"icone": "Item_Cabbage", "rotulo": "REPOLHO", "valor": "2 DIAS", "fato": "cons-vegetais"}, {"icone": "Item_Radish", "rotulo": "RABANETE", "valor": "3 DIAS", "fato": "cons-vegetais"}, {"icone": "Item_Carrots", "rotulo": "CENOURA", "valor": "6 DIAS", "fato": "cons-vegetais"}, {"icone": "Item_Potato", "rotulo": "BATATA", "valor": "28 DIAS", "fato": "cons-vegetais"}]},
 "objetos": [{"id": "vegetacao.plantio_Tomato_6", "onde": "fileira@24,21", "estado": "carregado, na mão dele"}, {"id": "vegetacao.plantio_Tomato_6", "onde": "fileira@25,21", "estado": "carregado"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@24.6,22", "estado": "cesto da colheita"}, {"id": "objeto.wateringcanground", "onde": "chão@26.1,22", "estado": "do mapa"}, {"id": "objeto.bucket_ground", "onde": "chão@25.9,21", "estado": "do mapa"}, {"id": "objeto.frog_ground", "onde": "chão@25.5,21.4", "estado": "surpresa: sapo ao lado do balde"}, {"id": "movel.location_farm_accesories_01_36", "onde": "horta@26,19", "estado": "do mapa"}, {"id": "animal.rabbit", "onde": "fora da cerca@16,22", "estado": "come a grama do lado de fora"}],
 "fontes": [],
 "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.itens_e_comida_pz_openbag_wav", "causa": "o tomate cai no cesto em \"Depois\""}],
 "derivados": [],
 "fato": {"ids": ["cons-vegetais"], "conta": "tomate 4 / 12 dias, fora da geladeira"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da mesa para a fileira de tomate"},
 "entra_de": "corte: muda de lugar: da mesa para a fileira de tomate",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "tomate", "onde": "cena", "ve": "o pé carregado que ele colhe", "id": "vegetacao.plantio_Tomato_6"}, {"palavra": "quatro", "onde": "modal", "ve": "a parte verde da barra chega a 4"}, {"palavra": "apodrece", "onde": "modal", "ve": "a barra termina em PODRE, dia 12"}]}}
```

### T2 · fácil · a receita aceita
| campo | decisão | motivo |
|---|---|---|
| fala | Até lá, a receita da conserva aceita o tomate. Ela só recusa vegetal podre. | o que engana: a receita só olha se está podre |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | os ingredientes da receita estão na mesa |
| luz | 16 h 12 → 16 h 15; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | Tomate na direita (o último colhido); larga ao lado do pote vazio; pega o repolho podre e joga no balde | o item da mão é o da fala |
| animação | `animacao.s_walk`: chega à mesa com o tomate → `Loot` em "aceita": põe ao lado do pote vazio → `Loot` em "recusa": pega o repolho podre → `Loot:low` em "podre": joga no balde | aceitar é pôr na mesa, recusar é jogar fora |
| animais | as duas galinhas chegam perto do balde | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `objeto.cabbage_groundrotten` mesa@4.75,15.35 (podre; vai para o balde em "podre"); `animal.hen` chão@7.9,17.1 (cisca a grama), chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | medio: altura h 8,5: ele, a mesa inteira e o balde | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: da fileira para a mesa, com o tomate na mão | troca com motivo |
| duração | 5,5 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros no quintal de dia; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o tomate encosta no vidro do pote vazio em "aceita" | som só com causa |
| modal | B · `Q.bloco` ENTRA NO POTE?, linha `lados`: NÃO FRESCO · ENTRA em "aceita" (verde, `Item_Tomato`) × PODRE · NÃO ENTRA em "Ela" (vermelho, `Item_CabbageRotten`, o mesmo repolho que ele joga fora) · nota lateral em "receita": TAMBÉM VAI: VINAGRE E SAL · ÁGUA 0,5 L · FACA OU CUTELO NÃO SOME (`cons-receita`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-podre` | a receita só barra o item já podre |
| linha do tempo | 0–1,8 s: chega andando; 2,3 s: põe o tomate ao lado do pote vazio; 4,2 s: pega o repolho; 4,9 s: joga no balde, cabeça para trás | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Até lá, a receita da conserva aceita o tomate. Ela só recusa vegetal podre.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [16.2, 16.25],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "mesa@5.5,14.45"}, {"acao": "Loot", "palavra": "aceita", "alvo": "mesa@6.0,15.45", "larga": {"item": "Base.Tomato", "mao": "R", "onde": "mesa@6.0,15.45"}}, {"acao": "Loot", "palavra": "recusa", "alvo": "mesa@4.75,15.35", "pega": {"item": "Base.Cabbage", "mao": "R"}}, {"acao": "Loot:low", "palavra": "podre", "alvo": "balde@6.7,14.2", "larga": {"item": "Base.Cabbage", "mao": "R", "onde": "balde@6.7,14.2"}}],
 "maos_inicio": {"R": "Base.Tomato", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null, "texto": "altura h 8,5: ele, a mesa inteira e o balde"},
 "modais": [{"palavra": "aceita", "numeros": [], "nivel": "B"}, {"palavra": "Ela", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "TAMBÉM VAI", "palavra": "receita", "itens": [{"icone": "Item_Vinegar", "rotulo": "VINAGRE E SAL", "valor": "", "fato": "cons-receita"}, {"icone": "Item_WaterDrop", "rotulo": "ÁGUA", "valor": "0,5 L", "fato": "cons-receita"}, {"icone": "Item_KnifeChopping", "rotulo": "FACA OU CUTELO", "valor": "NÃO SOME", "fato": "cons-receita"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "objeto.cabbage_groundrotten", "onde": "mesa@4.75,15.35", "estado": "podre; vai para o balde em \"podre\""}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros no quintal de dia", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o tomate encosta no vidro do pote vazio em \"aceita\""}],
 "derivados": [],
 "fato": {"ids": ["cons-podre"], "conta": "a receita só barra o item já podre"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da fileira para a mesa, com o tomate na mão"},
 "entra_de": "corte: muda de lugar: da fileira para a mesa, com o tomate na mão",
 "exemplo": {"tipo": "certo-errado", "partes": [{"palavra": "aceita", "onde": "animacao", "ve": "ele põe o tomate ao lado do pote vazio"}, {"palavra": "recusa", "onde": "cena", "ve": "o repolho podre sai da mesa", "id": "objeto.cabbage_groundrotten"}]},
 "reacoes": [{"tipo": "nojo", "palavra": "podre"}]}
```

### T3 · médio · o pote herda a idade
| campo | decisão | motivo |
|---|---|---|
| fala | Só que o pote herda a idade do tomate. | o mecanismo em uma frase; responde ao "por quê" do gancho |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | é onde ele prepara o pote |
| luz | 16 h 18 → 16 h 21; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a direita pega a Colher e mexe na tigela (as peças que o jogo mostra na receita); larga a Colher em "idade" | o item da mão é o da fala |
| animação | `TA:MixingBowl` desde o começo (é a ação de Preparar Pote de Conserva no jogo) → `Loot` em "idade": larga a colher e encosta a mão no pote pronto | a idade passa na hora em que ele prepara |
| animais | uma galinha passa atrás dele | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@7.9,17.1 (cisca a grama) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | perto: altura h 5,0: mãos, tigela e o pote pronto no centro; ele vira o corpo e fica de perfil para a câmera | plano diferente do da tomada anterior |
| transição | corte: muda o enquadramento: do plano da mesa inteira para as mãos | troca com motivo |
| duração | 3,9 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros no quintal de dia; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* a colher bate na borda da tigela em "idade" | som só com causa |
| modal | B · `Q.bloco` IDADE DO POTE, linha `muda`: TOMATE · IDADE em "pote" → POTE · A MESMA em "herda" (âmbar; a seta entra com o segundo cartão) · nota lateral em "Só": IDADES MISTAS: VALE A IDADE DO 1º USADO · CALORIAS E FOME SOMAM TODOS (`cons-idade-herda`, `cons-soma`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-herda` | o pote copia a idade do vegetal, na proporção do prazo de fresco |
| linha do tempo | 0–2,2 s: mexe sem parar; 2,3 s: larga a colher; 2,8–4 s: a mão pousa no pote pronto, sobrancelha sobe | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Só que o pote herda a idade do tomate.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [16.3, 16.35],
 "acoes": [{"acao": "TA:MixingBowl", "de": 0, "alvo": "tigela@5.35,15.5", "pega": {"item": "Base.Spoon", "mao": "R"}}, {"acao": "Loot", "palavra": "idade", "alvo": "mesa@5.15,15.55", "larga": {"item": "Base.Spoon", "mao": "R", "onde": "mesa@5.15,15.55"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null, "texto": "altura h 5,0: mãos, tigela e o pote pronto no centro; ele vira o corpo e fica de perfil para a câmera"},
 "modais": [{"palavra": "pote", "numeros": [], "nivel": "B"}, {"palavra": "herda", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "IDADES MISTAS", "palavra": "Só", "itens": [{"icone": "Item_Tomato", "rotulo": "VALE A IDADE", "valor": "DO 1º USADO", "fato": "cons-idade-herda"}, {"icone": "Item_JarBrown", "rotulo": "CALORIAS E FOME", "valor": "SOMAM TODOS", "fato": "cons-soma"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros no quintal de dia", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "a colher bate na borda da tigela em \"idade\""}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-herda"], "conta": "o pote copia a idade do vegetal, na proporção do prazo de fresco"},
 "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: do plano da mesa inteira para as mãos"},
 "entra_de": "corte: muda o enquadramento: do plano da mesa inteira para as mãos",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "pote", "onde": "cena", "ve": "o pote pronto na frente dele", "id": "objeto.jarfoodtomatoes_ground"}, {"palavra": "herda", "onde": "modal", "ve": "a idade passa do cartão do tomate para o do pote"}]}}
```

### T4 · médio · metade faz metade
| campo | decisão | motivo |
|---|---|---|
| fala | Tomate de dois dias gastou metade do prazo de fresco. O pote nasce com metade gasta. | exemplo fácil antes do caso grave |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | o tomate de 2 dias e o pote dele lado a lado |
| luz | 16 h 24 → 16 h 27; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a direita pega o tomate de 2 dias; em "pote" ela o larga e a esquerda ergue o pote B | o item da mão é o da fala |
| animação | `Loot` desde o começo: pega o tomate de 2 dias → `Loot` em "pote": larga o tomate e ergue o pote B no lugar dele | um entra no lugar do outro |
| animais | uma galinha cisca ao lado do banco | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | alto: altura h 11: a mesa inteira, com as fileiras de tomate e os potes; ele de pé atrás dela | plano diferente do da tomada anterior |
| transição | mistura: mesma posição: a mão que largou a colher já pega o tomate | continua de T3.fim |
| duração | 6,2 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros no quintal de dia; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o pote B sai do tampo em "pote" | som só com causa |
| modal | B · `Q.bloco` PRAZO DE FRESCO, duas linhas `barra` iguais: TOMATE DE 2 DIAS gasta até a METADE em "metade" · POTE gasta até a METADE em "pote" (âmbar) · nota lateral em "fresco": SEM COZINHAR: POTE FRESCO 30 DIAS · POTE PODRE EM 60 DIAS (`cons-sem-fogo`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-herda` | 2 de 4 dias = metade; o pote nasce com 15 dos 30 de fresco |
| linha do tempo | 0–1 s: pega o tomate; 1–3,6 s: gira o tomate na mão enquanto a barra anda; 3,8 s: troca pelo pote; 4,4–6,2 s: ergue o pote e confere | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Tomate de dois dias gastou metade do prazo de fresco. O pote nasce com metade gasta.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [16.4, 16.45],
 "acoes": [{"acao": "Loot", "de": 0, "alvo": "mesa@5.6,15.5", "pega": {"item": "Base.Tomato", "mao": "R"}}, {"acao": "Loot", "palavra": "pote", "alvo": "mesa@5.62,15.28", "larga": {"item": "Base.Tomato", "mao": "R", "onde": "mesa@5.6,15.5"}, "pega": {"item": "Base.CannedTomato", "mao": "L"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto", "excecao": null, "texto": "altura h 11: a mesa inteira, com as fileiras de tomate e os potes; ele de pé atrás dela"},
 "modais": [{"palavra": "metade", "numeros": ["2"], "nivel": "B"}, {"palavra": "pote", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "SEM COZINHAR", "palavra": "fresco", "itens": [{"icone": "Item_JarBrown", "rotulo": "POTE FRESCO", "valor": "30 DIAS", "fato": "cons-sem-fogo"}, {"icone": "Item_JarBrown", "rotulo": "POTE PODRE", "valor": "EM 60 DIAS", "fato": "cons-sem-fogo"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros no quintal de dia", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o pote B sai do tampo em \"pote\""}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-herda"], "conta": "2 de 4 dias = metade; o pote nasce com 15 dos 30 de fresco"},
 "transicao": {"tipo": "mistura", "motivo": "mesma posição: a mão que largou a colher já pega o tomate"},
 "entra_de": "T3.fim",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Tomate", "onde": "cena", "ve": "o tomate de 2 dias que ele pega", "id": "objeto.tomato_ground"}, {"palavra": "metade", "onde": "modal", "ve": "barra do TOMATE gasta até a metade"}, {"palavra": "pote", "onde": "modal", "ve": "barra do POTE gasta até a mesma altura"}]}}
```

### T5 · médio · oito dias: nasce podre
| campo | decisão | motivo |
|---|---|---|
| fala | Tomate de oito dias gastou esse prazo duas vezes. É o limite do pote: ele nasce podre. | volta ao pote do gancho e fecha a pergunta |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | o pote C e os tomates que sobraram dele |
| luz | 16 h 30 → 16 h 33; sol da tarde a oeste, luz de lado, sombra média | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | pote B na esquerda; em "oito" ela larga o B e pega o pote C; a direita fica livre para o gesto | o item da mão é o da fala |
| animação | `Loot` em "oito": larga o pote B e pega o pote C → `Emote:thumbsdown` em "podre" com a direita, o pote na esquerda | a reprovação cai na palavra |
| animais | as galinhas se afastam devagar | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@7.9,17.1 (cisca a grama), chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | aproxima: altura h 9 → 6,5: fecha nele e no pote C; ele se vira de frente para a câmera no gesto | plano diferente do da tomada anterior |
| transição | corte: muda o enquadramento: da mesa inteira para ele | troca com motivo |
| duração | 6,7 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* pássaros no quintal de dia; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o pote B volta ao tampo em "oito" | som só com causa |
| modal | B · `Q.bloco` TOMATE DE 8 DIAS, duas linhas `barra`: TOMATE gasta a 1ª vez em "gastou" e a 2ª em "duas" (âmbar, 2×) · POTE gasta inteiro em "limite" (vermelho, PODRE) · nota lateral em "dias": NASCE PODRE COM: RABANETE 6 DIAS · BATATA 56 DIAS (`cons-idade-podre`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-podre` | 8 ÷ 4 = 2 vezes o prazo; 8 ÷ 4 × 30 = 60, e o pote cru apodrece em 60 |
| linha do tempo | 0,5 s: troca o pote B pelo C; 1,5–4 s: ergue o C e olha para ele enquanto a barra enche duas vezes; 4,5 s: ombros caem; 5,6 s: polegar para baixo | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Tomate de oito dias gastou esse prazo duas vezes. É o limite do pote: ele nasce podre.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [16.5, 16.55],
 "acoes": [{"acao": "Loot", "palavra": "oito", "alvo": "mesa@5.4,15.28", "larga": {"item": "Base.CannedTomato", "mao": "L", "onde": "mesa@5.62,15.28"}, "pega": {"item": "Base.CannedTomato", "mao": "L"}}, {"acao": "Emote:thumbsdown", "palavra": "podre", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "Base.CannedTomato"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "aproxima", "excecao": null, "texto": "altura h 9 → 6,5: fecha nele e no pote C; ele se vira de frente para a câmera no gesto"},
 "modais": [{"palavra": "gastou", "numeros": ["8"], "nivel": "B"}, {"palavra": "duas", "numeros": ["2"], "nivel": "B"}, {"palavra": "limite", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "NASCE PODRE COM", "palavra": "dias", "itens": [{"icone": "Item_Radish", "rotulo": "RABANETE", "valor": "6 DIAS", "fato": "cons-idade-podre"}, {"icone": "Item_Potato", "rotulo": "BATATA", "valor": "56 DIAS", "fato": "cons-idade-podre"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.ambiente_e_clima_ambientoutsidedaybirds_ogg", "causa": "pássaros no quintal de dia", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o pote B volta ao tampo em \"oito\""}],
 "derivados": [{"numero": "6", "conta": "rabanete: 2 × 3 dias de fresco (cons-vegetais); ele só apodrece no 7"}, {"numero": "56", "conta": "batata: 2 × 28 dias de fresco (cons-vegetais); ela só apodrece no 280"}],
 "fato": {"ids": ["cons-idade-podre"], "conta": "8 ÷ 4 = 2 vezes o prazo; 8 ÷ 4 × 30 = 60, e o pote cru apodrece em 60"},
 "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: da mesa inteira para ele"},
 "entra_de": "corte: muda o enquadramento: da mesa inteira para ele",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Tomate", "onde": "cena", "ve": "os tomates de 8 dias, inteiros, na mesa", "id": "objeto.tomato_ground"}, {"palavra": "duas", "onde": "modal", "ve": "a barra do tomate enche a segunda vez"}, {"palavra": "podre", "onde": "animacao", "ve": "polegar para baixo com o pote na outra mão"}]},
 "reacoes": [{"tipo": "decepcao", "palavra": "limite"}, {"tipo": "nojo", "palavra": "podre"}]}
```

### T6 · virada · cozinhar não zera
| campo | decisão | motivo |
|---|---|---|
| fala | E cozinhar não zera a idade. O prazo aumenta, mas a parte gasta cresce junto. | mata a esperança de quem achava que o fogo resolve |
| lugar | `cenario.horta`*, fogão da cozinha@11,3.3 | é aqui que o pote cozinha |
| luz | 16 h 57 → 17 h 00; sol pela janela da cozinha, brasa do Fogão Antigo aceso | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | pote B na esquerda; larga no fogão em "aumenta" | o item da mão é o da fala |
| animação | `animacao.s_walk`: chega ao fogão com o pote, balançando a cabeça em "não" → `Loot` em "aumenta": põe o pote ao lado do pote A → `animacao.s_idle` em "gasta": olha o pote no calor | nega com a cabeça, põe no fogo e espera |
| animais | nenhum: cozinha fechada; vida pela chama, pelo vapor e pela luz da janela | fundo vivo, sem disputar a ação |
| objetos | `movel.appliances_cooking_01_17`* parede@11,2 (a lenha, aceso); `movel.fixtures_counters_01_13`* parede@10,2 (do mapa); `movel.fixtures_sinks_01_22`* parede@12,2 (do mapa); `movel.appliances_refrigeration_01_28`* parede@13,2 (ligada, porta fechada); `movel.carpentry_01_32`* cozinha@10,6 (mesa do mapa); `movel.carpentry_01_44` cozinha@10,5 (cadeira do mapa), cozinha@11,7 (cadeira do mapa), cozinha@12,6 (cadeira do mapa); `objeto.cabbage_ground` mesa@10,6 (do mapa); `objeto.corn_ground` mesa@10.6,6.1 (do mapa); `objeto.lettuce_ground` mesa@11,5.9 (do mapa); `objeto.cuttingboard_wood_ground` bancada@10.1,2 (do mapa); `objeto.carrots_ground` bancada@10.1,2.05 (do mapa); `objeto.jarfoodtomatoes_ground` bancada@8.8,2 (do mapa), fogão@10.85,2.3 (pote A: tomate do dia, já no fogo), fogão@11.2,2.3 (pote B: entra em "aumenta"); `objeto.jarfoodcarrots_ground` bancada@9.1,2.1 (do mapa); `objeto.jarfoodcabbage_ground` bancada@9.3,1.9 (do mapa); `objeto.keyring_rubberduck` pia@12.4,2.2 (surpresa: patinho na beira da pia) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | piso da cozinha do mapa | o do mapa |
| câmera | fecha: altura h 9 → 6: segue a chegada e fecha no fogão; ele para de perfil para a câmera | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: do quintal para o fogão | troca com motivo |
| duração | 6,0 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o pote encosta no ferro em "aumenta" | som só com causa |
| modal | A · `Q.bloco` O FOGO NÃO ZERA A IDADE, duas linhas `barra` sem escala: SEM FOGO (curta, um quarto GASTO) em "zera" · COM FOGO (o dobro do comprimento, o mesmo quarto GASTO) em "aumenta" (vermelho na parte gasta) · nota lateral em "cozinhar": NO FOGO: FICA PRONTO EM 60 MIN · QUEIMA EM 120 MIN (`cons-fogo-tempo`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-cozido` | o desgaste fica na mesma proporção: 15 de 60 = 390 de 1560; a barra da tela é sem escala |
| linha do tempo | 0–1,8 s: chega andando e nega com a cabeça; 2,9 s: põe o pote no fogo; 4,2–6,3 s: olha o pote, o vapor sobe, ele suspira | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "E cozinhar não zera a idade. O prazo aumenta, mas a parte gasta cresce junto.",
 "lugar": "cenario.horta:fogão da cozinha@11,3.3",
 "hora": [16.95, 17],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "fogão@11,3.3"}, {"acao": "Loot", "palavra": "aumenta", "alvo": "fogão@11.2,2.3", "larga": {"item": "Base.CannedTomato", "mao": "L", "onde": "fogão@11.2,2.3"}}, {"acao": "animacao.s_idle", "palavra": "gasta", "alvo": "fogão@11.2,2.3"}],
 "maos_inicio": {"R": null, "L": "Base.CannedTomato"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "fecha", "excecao": null, "texto": "altura h 9 → 6: segue a chegada e fecha no fogão; ele para de perfil para a câmera"},
 "modais": [{"palavra": "zera", "numeros": [], "nivel": "A"}, {"palavra": "aumenta", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "NO FOGO", "palavra": "cozinhar", "itens": [{"icone": "Item_JarBrown", "rotulo": "FICA PRONTO", "valor": "EM 60 MIN", "fato": "cons-fogo-tempo"}, {"icone": "Item_JarBrown", "rotulo": "QUEIMA", "valor": "EM 120 MIN", "fato": "cons-fogo-tempo"}]},
 "objetos": [{"id": "movel.appliances_cooking_01_17", "onde": "parede@11,2", "estado": "a lenha, aceso"}, {"id": "movel.fixtures_counters_01_13", "onde": "parede@10,2", "estado": "do mapa"}, {"id": "movel.fixtures_sinks_01_22", "onde": "parede@12,2", "estado": "do mapa"}, {"id": "movel.appliances_refrigeration_01_28", "onde": "parede@13,2", "estado": "ligada, porta fechada"}, {"id": "movel.carpentry_01_32", "onde": "cozinha@10,6", "estado": "mesa do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@10,5", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@11,7", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@12,6", "estado": "cadeira do mapa"}, {"id": "objeto.cabbage_ground", "onde": "mesa@10,6", "estado": "do mapa"}, {"id": "objeto.corn_ground", "onde": "mesa@10.6,6.1", "estado": "do mapa"}, {"id": "objeto.lettuce_ground", "onde": "mesa@11,5.9", "estado": "do mapa"}, {"id": "objeto.cuttingboard_wood_ground", "onde": "bancada@10.1,2", "estado": "do mapa"}, {"id": "objeto.carrots_ground", "onde": "bancada@10.1,2.05", "estado": "do mapa"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "bancada@8.8,2", "estado": "do mapa"}, {"id": "objeto.jarfoodcarrots_ground", "onde": "bancada@9.1,2.1", "estado": "do mapa"}, {"id": "objeto.jarfoodcabbage_ground", "onde": "bancada@9.3,1.9", "estado": "do mapa"}, {"id": "objeto.keyring_rubberduck", "onde": "pia@12.4,2.2", "estado": "surpresa: patinho na beira da pia"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "fogão@10.85,2.3", "estado": "pote A: tomate do dia, já no fogo"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "fogão@11.2,2.3", "estado": "pote B: entra em \"aumenta\""}],
 "fontes": [{"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o pote encosta no ferro em \"aumenta\""}],
 "derivados": [],
 "fato": {"ids": ["cons-cozido"], "conta": "o desgaste fica na mesma proporção: 15 de 60 = 390 de 1560; a barra da tela é sem escala"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: do quintal para o fogão"},
 "entra_de": "corte: muda de lugar: do quintal para o fogão",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "cozinhar", "onde": "cena", "ve": "o fogão aceso à frente dele", "id": "movel.appliances_cooking_01_17"}, {"palavra": "zera", "onde": "modal", "ve": "a barra SEM FOGO com um quarto gasto"}, {"palavra": "aumenta", "onde": "animacao", "ve": "ele põe o pote no fogo e a barra cresce com o mesmo quarto gasto"}]},
 "reacoes": [{"tipo": "nega", "palavra": "não"}, {"tipo": "suspiro", "palavra": "junto"}]}
```

### T7 · convite · o ovo do próximo
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, o ovo que nunca vira pintinho. | convite com motivo, colado na virada |
| lugar | `cenario.horta`*, mesa da cozinha@11,5.1 | enquanto o pote cozinha, ele vai até a mesa |
| luz | 17 h 03 → 17 h 06; sol pela janela da cozinha, brasa do Fogão Antigo aceso | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a esquerda pega o ovo em "próximo" e o mostra; a direita fica livre | o item da mão é o da fala |
| animação | `animacao.s_walk`: do fogão à mesa → `Loot` em "próximo": pega o ovo → `Emote:shrug` em "nunca", com o ovo na esquerda | o objeto do próximo vídeo na mão vale mais que um botão |
| animais | nenhum: cozinha fechada; vida pela chama e pela luz da janela | fundo vivo, sem disputar a ação |
| objetos | `movel.appliances_cooking_01_17`* parede@11,2 (a lenha, aceso); `movel.fixtures_counters_01_13`* parede@10,2 (do mapa); `movel.fixtures_sinks_01_22`* parede@12,2 (do mapa); `movel.appliances_refrigeration_01_28`* parede@13,2 (ligada, porta fechada); `movel.carpentry_01_32`* cozinha@10,6 (mesa do mapa); `movel.carpentry_01_44` cozinha@10,5 (cadeira do mapa), cozinha@11,7 (cadeira do mapa), cozinha@12,6 (cadeira do mapa); `objeto.cabbage_ground` mesa@10,6 (do mapa); `objeto.corn_ground` mesa@10.6,6.1 (do mapa); `objeto.lettuce_ground` mesa@11,5.9 (do mapa); `objeto.cuttingboard_wood_ground` bancada@10.1,2 (do mapa); `objeto.carrots_ground` bancada@10.1,2.05 (do mapa); `objeto.jarfoodtomatoes_ground` bancada@8.8,2 (do mapa), fogão@10.85,2.3 (pote A no fogo), fogão@11.2,2.3 (pote B no fogo); `objeto.jarfoodcarrots_ground` bancada@9.1,2.1 (do mapa); `objeto.jarfoodcabbage_ground` bancada@9.3,1.9 (do mapa); `objeto.keyring_rubberduck` pia@12.4,2.2 (surpresa: patinho na beira da pia); `objeto.egg` mesa@11.3,5.75 (sozinho, na ponta livre da mesa) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | piso da cozinha do mapa | o do mapa |
| câmera | abre: altura h 6,5 → 8: do ovo até ele de corpo inteiro, fogão atrás; ele se vira de frente para a câmera | plano diferente do da tomada anterior |
| transição | deslocamento: ele se vira do fogão e anda até a mesa | troca com motivo |
| duração | 4,4 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.ambiente_e_clima_campfire_wav`* a lenha estala no Fogão Antigo | som só com causa |
| modal | B · `Q.bloco` COMIDA QUE NÃO ACABA (nome da série): frase O OVO QUE NUNCA VIRA PINTINHO em "ovo" (`Item_Egg`, amarelo-gema); curta; sem botão falso de seguir · nota lateral em "Segue": CADA PREPARO: DÁ EXPERIÊNCIA DE CULINÁRIA · PODE GASTAR A TAMPA (`cons-xp`, `cons-tampa`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | nenhum | nenhum: o convite não afirma regra; o próximo é o EP69 |
| linha do tempo | 0–1 s: vira e anda; 1,5 s: pega o ovo; 2,8 s: dá de ombros olhando para a câmera | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Segue o Manual: no próximo, o ovo que nunca vira pintinho.",
 "lugar": "cenario.horta:mesa da cozinha@11,5.1",
 "hora": [17.05, 17.1],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "mesa@11,5.1"}, {"acao": "Loot", "palavra": "próximo", "alvo": "mesa@11.3,5.75", "pega": {"item": "Base.Egg", "mao": "L"}}, {"acao": "Emote:shrug", "palavra": "nunca", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "abre", "excecao": null, "texto": "altura h 6,5 → 8: do ovo até ele de corpo inteiro, fogão atrás; ele se vira de frente para a câmera"},
 "modais": [{"palavra": "ovo", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "CADA PREPARO", "palavra": "Segue", "itens": [{"icone": "", "rotulo": "DÁ EXPERIÊNCIA", "valor": "DE CULINÁRIA", "fato": "cons-xp"}, {"icone": "Item_JarLid", "rotulo": "PODE GASTAR", "valor": "A TAMPA", "fato": "cons-tampa"}]},
 "objetos": [{"id": "movel.appliances_cooking_01_17", "onde": "parede@11,2", "estado": "a lenha, aceso"}, {"id": "movel.fixtures_counters_01_13", "onde": "parede@10,2", "estado": "do mapa"}, {"id": "movel.fixtures_sinks_01_22", "onde": "parede@12,2", "estado": "do mapa"}, {"id": "movel.appliances_refrigeration_01_28", "onde": "parede@13,2", "estado": "ligada, porta fechada"}, {"id": "movel.carpentry_01_32", "onde": "cozinha@10,6", "estado": "mesa do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@10,5", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@11,7", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@12,6", "estado": "cadeira do mapa"}, {"id": "objeto.cabbage_ground", "onde": "mesa@10,6", "estado": "do mapa"}, {"id": "objeto.corn_ground", "onde": "mesa@10.6,6.1", "estado": "do mapa"}, {"id": "objeto.lettuce_ground", "onde": "mesa@11,5.9", "estado": "do mapa"}, {"id": "objeto.cuttingboard_wood_ground", "onde": "bancada@10.1,2", "estado": "do mapa"}, {"id": "objeto.carrots_ground", "onde": "bancada@10.1,2.05", "estado": "do mapa"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "bancada@8.8,2", "estado": "do mapa"}, {"id": "objeto.jarfoodcarrots_ground", "onde": "bancada@9.1,2.1", "estado": "do mapa"}, {"id": "objeto.jarfoodcabbage_ground", "onde": "bancada@9.3,1.9", "estado": "do mapa"}, {"id": "objeto.keyring_rubberduck", "onde": "pia@12.4,2.2", "estado": "surpresa: patinho na beira da pia"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "fogão@10.85,2.3", "estado": "pote A no fogo"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "fogão@11.2,2.3", "estado": "pote B no fogo"}, {"id": "objeto.egg", "onde": "mesa@11.3,5.75", "estado": "sozinho, na ponta livre da mesa"}],
 "fontes": [{"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.ambiente_e_clima_campfire_wav", "causa": "a lenha estala no Fogão Antigo", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": [], "conta": "nenhum: o convite não afirma regra; o próximo é o EP69"},
 "transicao": {"tipo": "deslocamento", "motivo": "ele se vira do fogão e anda até a mesa"},
 "entra_de": "deslocamento: ele se vira do fogão e anda até a mesa",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "ovo", "onde": "cena", "ve": "o ovo na mão dele", "id": "objeto.egg"}]}}
```

### T8 · conta · tomate do dia: 730
| campo | decisão | motivo |
|---|---|---|
| fala | Com tomate colhido na hora, o pote cozido fica fresco até setecentos e trinta dias. | o lado certo da comparação, com o número cheio |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | os três potes na mesma mesa |
| luz | 17 h 09 → 17 h 11; sol a oeste, luz de lado, dourada e com sombra longa | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | pote A cozido na esquerda; larga ao lado do pote B em "colhido"; a direita aprova | o item da mão é o da fala |
| animação | `Loot` em "colhido": alinha o pote A com os outros dois → `Emote:thumbsup` em "setecentos" com a direita | alinha e aprova |
| animais | as duas galinhas ciscam mais perto da casa | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias, cozido), mesa@5.84,15.28 (pote A: feito com tomate do dia, cozido); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@7.9,17.1 (cisca a grama), chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | alto-desce: altura h 13 → 8,5: começa no quintal inteiro e fecha nele com os três potes; ele de frente para a câmera | plano diferente do da tomada anterior |
| transição | passagem: uma hora de fogo depois: os potes A e B já cozidos, sombra mais longa | troca com motivo |
| duração | 6,2 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o pote A toca o tampo em "colhido" | som só com causa |
| modal | B · `Q.bloco` POTE COZIDO: QUANTO DURA, linha `conta` com um cartão: COLHIDO HOJE, 0 → 730 DIAS em "setecentos" (verde); o quadro entra em "cozido" · nota lateral em "hora": MAIS PRAZO: PODRE SÓ EM 1.560 DIAS · FRESCO, GELADEIRA 3.650 DIAS (`cons-cozido`, `cons-geladeira`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-conta` | 0 dia: 730 de 730 |
| linha do tempo | 0–1,2 s: chega o pote A à mesa; 1,4 s: alinha os três; 2–3,8 s: gira o pote para a frente; 4 s: polegar para cima quando o contador chega a 730 | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Com tomate colhido na hora, o pote cozido fica fresco até setecentos e trinta dias.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [17.15, 17.18],
 "acoes": [{"acao": "Loot", "palavra": "colhido", "alvo": "mesa@5.84,15.28", "larga": {"item": "Base.CannedTomato", "mao": "L", "onde": "mesa@5.84,15.28"}}, {"acao": "Emote:thumbsup", "palavra": "setecentos", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": "Base.CannedTomato"},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": null, "texto": "altura h 13 → 8,5: começa no quintal inteiro e fecha nele com os três potes; ele de frente para a câmera"},
 "modais": [{"palavra": "setecentos", "numeros": ["730"], "nivel": "B"}],
 "notas": {"titulo": "MAIS PRAZO", "palavra": "hora", "itens": [{"icone": "Item_JarBrown", "rotulo": "PODRE SÓ EM", "valor": "1.560 DIAS", "fato": "cons-cozido"}, {"icone": "ui-jogo/inventario/Container_Fridge", "rotulo": "FRESCO, GELADEIRA", "valor": "3.650 DIAS", "fato": "cons-geladeira"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias, cozido"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.84,15.28", "estado": "pote A: feito com tomate do dia, cozido"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "passagem": "uma hora depois, com os potes já cozidos",
 "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o pote A toca o tampo em \"colhido\""}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-conta"], "conta": "0 dia: 730 de 730"},
 "transicao": {"tipo": "passagem", "motivo": "uma hora de fogo depois: os potes A e B já cozidos, sombra mais longa"},
 "entra_de": "passagem: uma hora de fogo depois: os potes A e B já cozidos, sombra mais longa",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "colhido", "onde": "cena", "ve": "o cesto da colheita de hoje ao lado da mesa", "id": "objeto.gardenbasket_ground"}, {"palavra": "setecentos", "onde": "modal", "ve": "contador de 0 a 730 dias"}]},
 "reacoes": [{"tipo": "alegria", "palavra": "setecentos"}]}
```

### T9 · conta · dois dias: 340
| campo | decisão | motivo |
|---|---|---|
| fala | Com tomate de dois dias, sobram trezentos e quarenta. Cada dia de tomate parado tira cento e noventa e cinco do pote. | o custo de cada dia, que é a frase de print do vídeo |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | o pote B entra na comparação |
| luz | 17 h 12 → 17 h 14; sol a oeste, luz de lado, dourada e com sombra longa | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a esquerda pega o pote B em "dois" e o devolve em "Cada" | o item da mão é o da fala |
| animação | `Loot` em "dois": ergue o pote B → `Loot` em "Cada": devolve entre o podre e o do dia | o pote do meio é o do dia a dia |
| animais | uma galinha cruza atrás da mesa | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias, cozido), mesa@5.84,15.28 (pote A: feito com tomate do dia, cozido); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (apagado); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@7.9,17.1 (cisca a grama) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | perto-medio: altura h 6,5: os três potes em fila e ele atrás; ele de três quartos para a câmera | plano diferente do da tomada anterior |
| transição | mistura: mesma posição: a mão que alinhou o pote A já pega o do meio | continua de T8.fim |
| duração | 8,4 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg`* o pote B volta ao tampo em "Cada" | som só com causa |
| modal | B · o `Q.bloco` da T8 continua (COLHIDO HOJE · 730) e ganha: 2 DIAS · 340 em "trezentos" (`conta` de 730 a 340, âmbar) · frase CADA DIA PARADO: −195 em "cento" (vermelho) · nota lateral em "Cada": CADA DIA TIRA: REPOLHO 390 DIAS · BATATA CERCA DE 28 (`cons-idade-conta`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-conta` | 2 dias: 2 ÷ 4 × 30 = 15; 15 ÷ 60 × 1560 = 390 gastos; 730 − 390 = 340; por dia, 195 |
| linha do tempo | 0,9 s: ergue o pote B; 1,9 s: o contador desce de 730 a 340 e ele acompanha com os olhos; 3,6 s: devolve o pote; 5,5 s: olha para ele de ombros caídos | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Com tomate de dois dias, sobram trezentos e quarenta. Cada dia de tomate parado tira cento e noventa e cinco do pote.",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [17.2, 17.23],
 "acoes": [{"acao": "Loot", "palavra": "dois", "alvo": "mesa@5.62,15.28", "pega": {"item": "Base.CannedTomato", "mao": "L"}}, {"acao": "Loot", "palavra": "Cada", "alvo": "mesa@5.62,15.28", "larga": {"item": "Base.CannedTomato", "mao": "L", "onde": "mesa@5.62,15.28"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "perto-medio", "excecao": null, "texto": "altura h 6,5: os três potes em fila e ele atrás; ele de três quartos para a câmera"},
 "modais": [{"palavra": "trezentos", "numeros": ["2", "730", "340"], "nivel": "B"}, {"palavra": "cento", "numeros": ["195"], "nivel": "B"}],
 "notas": {"titulo": "CADA DIA TIRA", "palavra": "Cada", "itens": [{"icone": "Item_Cabbage", "rotulo": "REPOLHO", "valor": "390 DIAS", "fato": "cons-idade-conta"}, {"icone": "Item_Potato", "rotulo": "BATATA", "valor": "CERCA DE 28", "fato": "cons-idade-conta"}]},
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias, cozido"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.84,15.28", "estado": "pote A: feito com tomate do dia, cozido"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "apagado"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": false, "apagada": "ainda é dia claro: ele só acende perto do pôr do sol"}],
 "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.jogo_b42_player_cooking_add_item_in_recipe_01_ogg", "causa": "o pote B volta ao tampo em \"Cada\""}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-conta"], "conta": "2 dias: 2 ÷ 4 × 30 = 15; 15 ÷ 60 × 1560 = 390 gastos; 730 − 390 = 340; por dia, 195"},
 "transicao": {"tipo": "mistura", "motivo": "mesma posição: a mão que alinhou o pote A já pega o do meio"},
 "entra_de": "T8.fim",
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "dois", "onde": "cena", "ve": "o pote B, do tomate de 2 dias", "id": "objeto.jarfoodtomatoes_ground"}, {"palavra": "trezentos", "onde": "modal", "ve": "o contador desce de 730 a 340"}, {"palavra": "cento", "onde": "modal", "ve": "CADA DIA PARADO: −195"}]},
 "reacoes": [{"tipo": "decepcao", "palavra": "tira"}]}
```

### T10 · extra · só amanhã? geladeira
| campo | decisão | motivo |
|---|---|---|
| fala | Vai fazer só amanhã? Guarde o tomate na geladeira ligada: ele envelhece cinco vezes mais devagar. | saída para quem não pode fazer no dia |
| lugar | `cenario.horta`*, geladeira da cozinha@12.9,3.1 | onde o tomate espera |
| luz | 17 h 15 → 17 h 17; sol pela janela da cozinha, brasa do Fogão Antigo aceso | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | Tomate na direita; guarda em "geladeira" | o item da mão é o da fala |
| animação | `animacao.s_walk`: anda até a geladeira → `Loot` em "geladeira": guarda o tomate → `Emote:yes` em "devagar" | guarda e aprova |
| animais | nenhum: cozinha fechada; vida pela brasa do fogão e pela luz baixa na janela | fundo vivo, sem disputar a ação |
| objetos | `movel.appliances_cooking_01_17`* parede@11,2 (a lenha, aceso); `movel.fixtures_counters_01_13`* parede@10,2 (do mapa); `movel.fixtures_sinks_01_22`* parede@12,2 (do mapa); `movel.appliances_refrigeration_01_28`* parede@13,2 (ligada, porta fechada); `movel.carpentry_01_32`* cozinha@10,6 (mesa do mapa); `movel.carpentry_01_44` cozinha@10,5 (cadeira do mapa), cozinha@11,7 (cadeira do mapa), cozinha@12,6 (cadeira do mapa); `objeto.cabbage_ground` mesa@10,6 (do mapa); `objeto.corn_ground` mesa@10.6,6.1 (do mapa); `objeto.lettuce_ground` mesa@11,5.9 (do mapa); `objeto.cuttingboard_wood_ground` bancada@10.1,2 (do mapa); `objeto.carrots_ground` bancada@10.1,2.05 (do mapa); `objeto.jarfoodtomatoes_ground` bancada@8.8,2 (do mapa); `objeto.jarfoodcarrots_ground` bancada@9.1,2.1 (do mapa); `objeto.jarfoodcabbage_ground` bancada@9.3,1.9 (do mapa); `objeto.keyring_rubberduck` pia@12.4,2.2 (surpresa: patinho na beira da pia); `objeto.tomato_ground` bancada@9.9,2.1 (ficou fora da geladeira: o outro lado da comparação) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | piso da cozinha do mapa | o do mapa |
| câmera | medio-segue: altura h 8: acompanha até a geladeira, com a pia e o tomate da bancada no quadro; no fim ele se vira de frente para a câmera | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: do quintal para a geladeira | troca com motivo |
| duração | 6,4 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.casa_e_construcao_fridgehum_ogg`* a geladeira ligada zumbe | som só com causa |
| modal | B · `Q.bloco` TOMATE GUARDADO, linha `lados` com faixas BANCADA e LIGADA: FORA · NORMAL em "amanhã" (âmbar) × GELADEIRA · PRAZO 5× em "cinco" (verde) · nota lateral em "geladeira": COM ENERGIA: TOMATE FRESCO 20 DIAS · TOMATE PODRE EM 60 DIAS (`cons-geladeira`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-geladeira` | 0,2 da velocidade = prazo 5 vezes maior |
| linha do tempo | 0–2,4 s: anda até a geladeira com o tomate; 3 s: guarda; 5,2 s: confirma com a cabeça, de frente | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Vai fazer só amanhã? Guarde o tomate na geladeira ligada: ele envelhece cinco vezes mais devagar.",
 "lugar": "cenario.horta:geladeira da cozinha@12.9,3.1",
 "hora": [17.25, 17.28],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "geladeira@12.9,3.1"}, {"acao": "Loot", "palavra": "geladeira", "alvo": "geladeira@13,2.4", "larga": {"item": "Base.Tomato", "mao": "R", "onde": "geladeira@13,2.4"}}, {"acao": "Emote:yes", "palavra": "devagar", "alvo": "camera"}],
 "maos_inicio": {"R": "Base.Tomato", "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio-segue", "excecao": null, "texto": "altura h 8: acompanha até a geladeira, com a pia e o tomate da bancada no quadro; no fim ele se vira de frente para a câmera"},
 "modais": [{"palavra": "amanhã", "numeros": [], "nivel": "B"}, {"palavra": "cinco", "numeros": ["5"], "nivel": "B"}],
 "notas": {"titulo": "COM ENERGIA", "palavra": "geladeira", "itens": [{"icone": "Item_Tomato", "rotulo": "TOMATE FRESCO", "valor": "20 DIAS", "fato": "cons-geladeira"}, {"icone": "Item_TomatoRotten", "rotulo": "TOMATE PODRE", "valor": "EM 60 DIAS", "fato": "cons-geladeira"}]},
 "objetos": [{"id": "movel.appliances_cooking_01_17", "onde": "parede@11,2", "estado": "a lenha, aceso"}, {"id": "movel.fixtures_counters_01_13", "onde": "parede@10,2", "estado": "do mapa"}, {"id": "movel.fixtures_sinks_01_22", "onde": "parede@12,2", "estado": "do mapa"}, {"id": "movel.appliances_refrigeration_01_28", "onde": "parede@13,2", "estado": "ligada, porta fechada"}, {"id": "movel.carpentry_01_32", "onde": "cozinha@10,6", "estado": "mesa do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@10,5", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@11,7", "estado": "cadeira do mapa"}, {"id": "movel.carpentry_01_44", "onde": "cozinha@12,6", "estado": "cadeira do mapa"}, {"id": "objeto.cabbage_ground", "onde": "mesa@10,6", "estado": "do mapa"}, {"id": "objeto.corn_ground", "onde": "mesa@10.6,6.1", "estado": "do mapa"}, {"id": "objeto.lettuce_ground", "onde": "mesa@11,5.9", "estado": "do mapa"}, {"id": "objeto.cuttingboard_wood_ground", "onde": "bancada@10.1,2", "estado": "do mapa"}, {"id": "objeto.carrots_ground", "onde": "bancada@10.1,2.05", "estado": "do mapa"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "bancada@8.8,2", "estado": "do mapa"}, {"id": "objeto.jarfoodcarrots_ground", "onde": "bancada@9.1,2.1", "estado": "do mapa"}, {"id": "objeto.jarfoodcabbage_ground", "onde": "bancada@9.3,1.9", "estado": "do mapa"}, {"id": "objeto.keyring_rubberduck", "onde": "pia@12.4,2.2", "estado": "surpresa: patinho na beira da pia"}, {"id": "objeto.tomato_ground", "onde": "bancada@9.9,2.1", "estado": "ficou fora da geladeira: o outro lado da comparação"}],
 "fontes": [{"id": "movel.appliances_cooking_01_17", "acesa": true}],
 "sons": [{"id": "som.casa_e_construcao_fridgehum_ogg", "causa": "a geladeira ligada zumbe", "ambiente": true}],
 "derivados": [{"numero": "20", "conta": "4 dias de fresco × 5 (cons-vegetais e cons-geladeira)"}, {"numero": "60", "conta": "12 dias até apodrecer × 5 (cons-vegetais e cons-geladeira)"}],
 "fato": {"ids": ["cons-geladeira"], "conta": "0,2 da velocidade = prazo 5 vezes maior"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: do quintal para a geladeira"},
 "entra_de": "corte: muda de lugar: do quintal para a geladeira",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "amanhã", "onde": "cena", "ve": "o tomate que ficou na bancada", "id": "objeto.tomato_ground"}, {"palavra": "geladeira", "onde": "animacao", "ve": "ele guarda o tomate na geladeira"}, {"palavra": "cinco", "onde": "modal", "ve": "cartão GELADEIRA: PRAZO 5×"}]}}
```

### T11 · recapitulação · conserva no dia da colheita
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: faça a conserva no dia da colheita. | a regra inteira em oito palavras |
| lugar | `cenario.horta`*, fileira de tomate@27,21.8 | a regra acontece aqui, no pé |
| luz | 17 h 18 → 17 h 20; sol a oeste, luz de lado, dourada e com sombra longa | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a direita colhe desde 0 s e põe no cesto em "colheita" | o item da mão é o da fala |
| animação | `Lua:ISHarvestPlantAction` desde 0 s → `Loot:low` em "colheita": tomate no cesto | colher e pôr no cesto é o primeiro passo da regra |
| animais | o coelho ainda come do lado de fora da cerca | fundo vivo, sem disputar a ação |
| objetos | `vegetacao.plantio_Tomato_6` fileira@27,21 (carregado, na mão dele), fileira@28,21 (carregado); `objeto.gardenbasket_ground` chão@26.6,22 (cesto da colheita); `objeto.wateringcanground` chão@26.1,22 (do mapa); `objeto.bucket_ground` chão@25.9,21 (do mapa); `objeto.frog_ground` chão@25.5,21.4 (surpresa: sapo ao lado do balde); `movel.location_farm_accesories_01_36`* horta@26,19 (do mapa); `animal.rabbit` fora da cerca@16,22 (come a grama do lado de fora) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | terra escura da fileira, grama entre as fileiras | o do mapa |
| câmera | medio: altura h 7: ele, o pé e o cesto, com a fileira atrás; ele de perfil para a câmera | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: da cozinha para a fileira de tomate | troca com motivo |
| duração | 3,5 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão; `som.itens_e_comida_pz_openbag_wav`* o tomate cai no cesto em "colheita" | som só com causa |
| modal | B · `Q.bloco` RESUMO, linha `lista`: CONSERVA NO MESMO DIA ✓ em "faça" · TOMATE PARADO ✕ em "conserva" · nota lateral em "Resumindo": APRENDER: CHEF E FAZENDEIRO JÁ SABEM · SOZINHO, EM CULINÁRIA 8 (`cons-aprender`) | cada peça entra na sua palavra; a nota lateral traz o que a voz e a modal não dizem |
| fato | `cons-idade-herda` | sem número novo |
| linha do tempo | 0–2,2 s: colhe; 2,6 s: põe no cesto; 3–3,7 s: ergue o rosto e sorri | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Resumindo: faça a conserva no dia da colheita.",
 "lugar": "cenario.horta:fileira de tomate@27,21.8",
 "hora": [17.3, 17.33],
 "acoes": [{"acao": "Lua:ISHarvestPlantAction", "de": 0, "alvo": "vegetacao.plantio_Tomato_6@27,21", "pega": {"item": "Base.Tomato", "mao": "R"}}, {"acao": "Loot:low", "palavra": "colheita", "alvo": "cesto@26.6,22", "larga": {"item": "Base.Tomato", "mao": "R", "onde": "cesto@26.6,22"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null, "texto": "altura h 7: ele, o pé e o cesto, com a fileira atrás; ele de perfil para a câmera"},
 "modais": [{"palavra": "faça", "numeros": [], "nivel": "B"}, {"palavra": "conserva", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "APRENDER", "palavra": "Resumindo", "itens": [{"icone": "profession_chef2", "rotulo": "CHEF E FAZENDEIRO", "valor": "JÁ SABEM", "fato": "cons-aprender"}, {"icone": "", "rotulo": "SOZINHO, EM", "valor": "CULINÁRIA 8", "fato": "cons-aprender"}]},
 "objetos": [{"id": "vegetacao.plantio_Tomato_6", "onde": "fileira@27,21", "estado": "carregado, na mão dele"}, {"id": "vegetacao.plantio_Tomato_6", "onde": "fileira@28,21", "estado": "carregado"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@26.6,22", "estado": "cesto da colheita"}, {"id": "objeto.wateringcanground", "onde": "chão@26.1,22", "estado": "do mapa"}, {"id": "objeto.bucket_ground", "onde": "chão@25.9,21", "estado": "do mapa"}, {"id": "objeto.frog_ground", "onde": "chão@25.5,21.4", "estado": "surpresa: sapo ao lado do balde"}, {"id": "movel.location_farm_accesories_01_36", "onde": "horta@26,19", "estado": "do mapa"}, {"id": "animal.rabbit", "onde": "fora da cerca@16,22", "estado": "come a grama do lado de fora"}],
 "fontes": [],
 "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}, {"id": "som.itens_e_comida_pz_openbag_wav", "causa": "o tomate cai no cesto em \"colheita\""}],
 "derivados": [],
 "fato": {"ids": ["cons-idade-herda"], "conta": "sem número novo"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da cozinha para a fileira de tomate"},
 "entra_de": "corte: muda de lugar: da cozinha para a fileira de tomate",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "conserva", "onde": "modal", "ve": "CONSERVA NO MESMO DIA, TOMATE PARADO NÃO"}, {"palavra": "colheita", "onde": "animacao", "ve": "o tomate colhido vai para o cesto"}]},
 "reacoes": [{"tipo": "alegria", "palavra": "colheita"}]}
```

### T12 · pergunta · quantos dias tem o seu?
| campo | decisão | motivo |
|---|---|---|
| fala | Quantos dias tem o tomate do seu pote? | pergunta de resposta curta; emenda com o 1º quadro |
| lugar | `cenario.horta`*, mesa do quintal@5.5,14.45 | o mesmo pote do gancho, na mesma mesa |
| luz | 17 h 21 → 17 h 24; sol baixo a oeste, quase no horizonte (pôr do sol 19 h 48); Lampião (Aceso) na mesa, a 2 m dele | a hora só avança, de 16 h a 17 h 24; ele fica de frente ou de perfil para a câmera, nunca de costas com o sol atrás (C10) |
| roupa | camiseta clara, Jardineira, Botas de Trabalho e Chapéu de Palha, com terra nos joelhos; sem luva, sem mochila | roupa por cenário (P20): horta no verão; igual no vídeo inteiro |
| mão | sem item no início; a esquerda pega o pote C em "dias"; a direita acena | o item da mão é o da fala |
| animação | `Loot` em "dias": pega o pote C → `Emote:wavehi` em "pote" com a direita, o pote na esquerda | devolve a pergunta a quem assiste e se despede |
| animais | as galinhas voltam para perto da casa | fundo vivo, sem disputar a ação |
| objetos | `movel.carpentry_01_32`* quintal@5,15 (mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem); `objeto.jarfoodtomatoes_ground` mesa@5.4,15.28 (pote C: feito com tomate de 8 dias, podre), mesa@5.62,15.28 (pote B: feito com tomate de 2 dias, cozido), mesa@5.84,15.28 (pote A: feito com tomate do dia, cozido); `objeto.tomato_ground` mesa@4.95,15.3 (8 dias: inteiro, Não Fresco), mesa@5.2,15.3 (8 dias: inteiro, Não Fresco), mesa@5.08,15.3 (8 dias: inteiro, Não Fresco), mesa@5.6,15.5 (2 dias: Fresco), mesa@5.74,15.5 (2 dias: Fresco), mesa@6.0,15.45 (colhido hoje, posto na T2); `objeto.vinegar` mesa@6.2,15.3 (da receita); `objeto.salt` mesa@6.25,15.5 (da receita); `objeto.jarglass_ground` mesa@6.1,15.7 (vazio); `objeto.lidjar` mesa@6.3,15.65 (tampa solta); `objeto.blackchesspieces` mesa@4.75,15.75 (surpresa: partida parada no canto); `objeto.dice_20` mesa@4.95,15.85 (surpresa); `objeto.doll` banco@4.8,16.25 (surpresa: boneca sentada no banco); `objeto.lantern_hurricane` mesa@6.25,15.9 (aceso); `objeto.potato_ground` mesa@5.9,15.85 (fresca); `objeto.carrots_ground` mesa@5.65,15.9 (frescas); `objeto.bucket_ground` chão@6.7,14.2 (balde de restos); `objeto.cabbage_groundrotten` balde@6.7,14.2 (podre, jogado fora na T2); `objeto.craftingbowl` mesa@5.35,15.5 (com tomate); `objeto.spoon` mesa@5.15,15.55 (largada na T3); `objeto.gardenbasket_ground` chão@6.9,14.8 (com os tomates colhidos hoje); `animal.hen` chão@7.9,17.1 (cisca a grama), chão@3.1,17.3 (cisca e anda devagar) | o que a fala e a ação usam; o resto da mesa continua no lugar |
| chão | grama do quintal e a terra pisada do mapa | o do mapa |
| câmera | sobe: altura h 6,5 → 14: começa nele, no pote e no lampião e abre até o quintal e a casa; segura 1 s no fim | plano diferente do da tomada anterior |
| transição | corte: muda de lugar: da fileira de tomate para a mesa, já com o Lampião aceso | troca com motivo |
| duração | 3,9 s | estimada no ritmo real do EP65, com a pausa; medir na voz |
| som | `som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg`* cigarras no fim da tarde de verão | som só com causa |
| modal | nenhuma modal embaixo: a pergunta fica com o personagem · nota lateral em "Quantos": POTE ABERTO: FICA FRESCO 2 DIAS · APODRECE EM 4 DIAS (`cons-abrir`) | final limpo, com a pergunta; a nota lateral traz o que a voz e a modal não dizem |
| fato | nenhum | nenhum: é pergunta |
| linha do tempo | 0,4 s: pega o pote; 1,2 s: olha do pote para a câmera; 2,6 s: acena com a direita; a câmera sobe e segura 1 s; o pote na esquerda emenda com o 1º quadro | a ação acompanha a fala, sem buraco |

```tomada
{"fala": "Quantos dias tem o tomate do seu pote?",
 "lugar": "cenario.horta:mesa do quintal@5.5,14.45",
 "hora": [17.35, 17.4],
 "acoes": [{"acao": "Loot", "palavra": "dias", "alvo": "mesa@5.4,15.28", "pega": {"item": "Base.CannedTomato", "mao": "L"}}, {"acao": "Emote:wavehi", "palavra": "pote", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S"],
 "bicho_acao": null,
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": null, "texto": "altura h 6,5 → 14: começa nele, no pote e no lampião e abre até o quintal e a casa; segura 1 s no fim"},
 "modais": [],
 "notas": {"titulo": "POTE ABERTO", "palavra": "Quantos", "itens": [{"icone": "Item_CannedTomatoOpen", "rotulo": "FICA FRESCO", "valor": "2 DIAS", "fato": "cons-abrir"}, {"icone": "Item_CannedTomatoOpen", "rotulo": "APODRECE", "valor": "EM 4 DIAS", "fato": "cons-abrir"}]},
 "sem_modal": "nenhuma modal embaixo: a pergunta fica com o personagem",
 "objetos": [{"id": "movel.carpentry_01_32", "onde": "quintal@5,15", "estado": "mesa sem bancos no lugar da de piquenique; as 2 maçãs do mapa saem"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.4,15.28", "estado": "pote C: feito com tomate de 8 dias, podre"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.62,15.28", "estado": "pote B: feito com tomate de 2 dias, cozido"}, {"id": "objeto.jarfoodtomatoes_ground", "onde": "mesa@5.84,15.28", "estado": "pote A: feito com tomate do dia, cozido"}, {"id": "objeto.tomato_ground", "onde": "mesa@4.95,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.2,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.08,15.3", "estado": "8 dias: inteiro, Não Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.6,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.tomato_ground", "onde": "mesa@5.74,15.5", "estado": "2 dias: Fresco"}, {"id": "objeto.vinegar", "onde": "mesa@6.2,15.3", "estado": "da receita"}, {"id": "objeto.salt", "onde": "mesa@6.25,15.5", "estado": "da receita"}, {"id": "objeto.jarglass_ground", "onde": "mesa@6.1,15.7", "estado": "vazio"}, {"id": "objeto.lidjar", "onde": "mesa@6.3,15.65", "estado": "tampa solta"}, {"id": "objeto.blackchesspieces", "onde": "mesa@4.75,15.75", "estado": "surpresa: partida parada no canto"}, {"id": "objeto.dice_20", "onde": "mesa@4.95,15.85", "estado": "surpresa"}, {"id": "objeto.doll", "onde": "banco@4.8,16.25", "estado": "surpresa: boneca sentada no banco"}, {"id": "objeto.lantern_hurricane", "onde": "mesa@6.25,15.9", "estado": "aceso"}, {"id": "objeto.tomato_ground", "onde": "mesa@6.0,15.45", "estado": "colhido hoje, posto na T2"}, {"id": "objeto.potato_ground", "onde": "mesa@5.9,15.85", "estado": "fresca"}, {"id": "objeto.carrots_ground", "onde": "mesa@5.65,15.9", "estado": "frescas"}, {"id": "objeto.bucket_ground", "onde": "chão@6.7,14.2", "estado": "balde de restos"}, {"id": "objeto.cabbage_groundrotten", "onde": "balde@6.7,14.2", "estado": "podre, jogado fora na T2"}, {"id": "objeto.craftingbowl", "onde": "mesa@5.35,15.5", "estado": "com tomate"}, {"id": "objeto.spoon", "onde": "mesa@5.15,15.55", "estado": "largada na T3"}, {"id": "objeto.gardenbasket_ground", "onde": "chão@6.9,14.8", "estado": "com os tomates colhidos hoje"}, {"id": "animal.hen", "onde": "chão@7.9,17.1", "estado": "cisca a grama"}, {"id": "animal.hen", "onde": "chão@3.1,17.3", "estado": "cisca e anda devagar"}],
 "fontes": [{"id": "objeto.lantern_hurricane", "acesa": true, "acende": "fora de quadro, durante a colheita da T11"}],
 "sons": [{"id": "som.jogo_b42_world_ext_wildlife_insects_cicadas_dense_01_ogg", "causa": "cigarras no fim da tarde de verão", "ambiente": true}],
 "derivados": [],
 "fato": {"ids": [], "conta": "nenhum: é pergunta"},
 "transicao": {"tipo": "corte", "motivo": "muda de lugar: da fileira de tomate para a mesa, já com o Lampião aceso"},
 "entra_de": "corte: muda de lugar: da fileira de tomate para a mesa, já com o Lampião aceso",
 "exemplo": "nenhum: pergunta final, o pote na mão já lembra o gancho"}
```

## Voz (ElevenLabs)
Gerar só com o SIM do Bruno ou do Jose. Um parágrafo por degrau.

[curioso] Essa conserva nasceu podre. E o tomate que entrou nela não estava.

[calmo] Primeiro: tomate fica fresco por quatro dias. Depois vira Não Fresco, e só apodrece no dia doze.
Até lá, a receita da conserva aceita o tomate. Ela só recusa vegetal podre.

[sério] Só que o pote herda a idade do tomate.
Tomate de dois dias gastou metade do prazo de fresco. O pote nasce com metade gasta.
Tomate de oito dias gastou esse prazo duas vezes. É o limite do pote: ele nasce podre.
E cozinhar não zera a idade. O prazo aumenta, mas a parte gasta cresce junto.

[animado] Segue o Manual: no próximo, o ovo que nunca vira pintinho.

[confiante] Com tomate colhido na hora, o pote cozido fica fresco até setecentos e trinta dias.
Com tomate de dois dias, sobram trezentos e quarenta. Cada dia de tomate parado tira cento e noventa e cinco do pote.
Vai fazer só amanhã? Guarde o tomate na geladeira ligada: ele envelhece cinco vezes mais devagar.

[animado] Resumindo: faça a conserva no dia da colheita.
Quantos dias tem o tomate do seu pote?

## Ideias para outros vídeos
- **Ordem dos vegetais no pote:** com idades misturadas, vale a do primeiro usado (`cons-idade-herda`).
- **Batata no pote:** cada dia parado tira só cerca de 28 dias; é o vegetal que aceita esperar.
- **Repolho:** cada dia parado tira 390 dias do pote.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Itens com `*` no elenco: aprovar na Central.
- O jogo não tem malha de pote podre: o pote C é a mesma malha; PODRE vem da modal, da careta e da posição fixa.
- O pote sobre o fogão é encenação: no jogo ele vai no inventário do fogão. O tempo de cozimento cabe no salto de uma hora entre T7 e T8.
- A careta, o suspiro, o vapor escuro e as moscas da T0 são acabamento além do jogo; não mudam a informação e não levam rótulo. Não há efeito aprovado de vapor ou mosca no catálogo: criar na montagem ou tirar.
- A conta de 340 e 195 é do código; não foi feito teste dentro do jogo.
- Mesa do quintal, no ensaio: a mão alcança os potes (0,83 m) e ele não entra no banco de trás (z 14,67–15,00).
- Tampo da mesa a 0,89 de altura na malha; itens em y 0,89.
- Mapa: tirar as 2 maçãs da mesa do quintal; conferir o estágio da fileira de tomate.
- Conferir se as Botas de Trabalho, a Jardineira e o Chapéu de Palha têm malha no `guardaRoupa`.
- Gestos (T5, T7, T8, T12) com a mão direita livre: conferir no ensaio se o clipe sobe a direita.
- T9: `Q.bloco` precisa manter o cartão da T8 na troca de tomada (não esconder no começo da fala).
