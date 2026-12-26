---
ep: 67
tema: Coelho vivo da armadilha: como criar um casal e não perder a ninhada
responsavel: bruno
status: aprovado
nicho: Animais e criação
build: B42.22
fatos: [arm-vivo, coe-vivo-manso, coe-armadilha-idade, ani-zona-criacao, ani-zona-cruza, coe-ano-todo, anim-coelho-cria, anim-vaca-cria, ani-mae-fraca, ani-fome-vida, anim-coelho-vida, ani-cocho, ani-estresse-gestacao, ani-estresse-causa, coe-filhote-mama, ani-barulho-atrai, ani-ovelha-cria, anim-camundongo-cria, anim-cercado-lento, anim-cocho-racao, anim-coelho-idade-peso, anim-guaxinim-cria, anim-ordenha, anim-ovelha-cria, anim-peru-cria, anim-porco-cria, anim-rato-cria, arm-distancia, arm-horario, arm-isca-certa, arm-lugar, comida-carne-de-coelho, xp-armadilhas, ani-barulho-foge, ani-cerca-forca]
gancho_tipo: erro
serie: Comida que não acaba
proximo: a conserva que já nasce podre
luz: manhã de verão (7 h → 10 h), exterior; sol baixo entre as árvores na mata, claro e mais alto na fazenda
estacao: verão
acao: tirar o coelho vivo da armadilha e tratar da criação (Lua:ISCheckTrapAction → Lua:ISPickupAnimal → Pour:bucket)
destaque: nível A em T0 (NÃO MATE / VIVO → CRIAÇÃO) e T6 (0 FILHOTES), vermelho e verde; o resto B em verde, âmbar e osso
variacoes: animal.rabbit, animal.rabbit-cottontail, animal.kitten, animal.kitten-swamp
tomadas: aguardando
---

# EP67 — Não mate o coelho da armadilha · ROTEIRO v2

**Gancho:** "Não mate o coelho da armadilha."
**Virada (capa):** mãe com menos de metade da vida: nenhum filhote
**Regra prática:** solte o casal na mesma Zona de Criação e alimente bem a mãe, em área calma.
**Convite:** "Segue o Manual: no próximo, a conserva que já nasce podre."
**Duração:** 180 palavras ÷ 2,5 (ritmo real dos EP60 a EP65, já com as pausas) = 72,0 s; 14 tomadas (T0–T13); pausas de cerca de 0,4 s.

## Por que este ângulo
- Já dito e fora daqui: EP52 (que armadilha pega coelho, quantos filhotes nascem), EP16 e EP59 (comida, água e prazos do gado).
- Volta só o "3 a 7 filhotes", como chip, para dar o tamanho do ganho e da perda.
- Novo: o coelho sai vivo e manso; já tem idade; fora da Zona de Criação o macho nem procura; e a **mãe fraca não dá nenhum filhote**, que é o erro que ninguém vê.
- Para quem nunca criou: onde se marca a Zona de Criação e como saber o sexo (o nome mostra).

## Ganchos testados
Notas de 0 a 5 por coluna, máximo 25. Os 5 melhores de 8.

| # | gancho | tipo | 3 s | só deste | 1º quadro | pergunta | verdade | soma |
|---|---|---|---|---|---|---|---|---|
| 1 | Não mate o coelho da armadilha. | erro | 5 | 5 | 5 | 4 (por que não?) | 5 | 24 |
| 2 | Dois coelhos lado a lado e nenhum filhote. | misterio | 5 | 5 | 4 | 4 (o que falta?) | 5 | 23 |
| 3 | Esse coelho vale mais vivo que na panela. | comparacao | 5 | 4 | 4 | 4 (quanto mais?) | 5 | 22 |
| 4 | Sua coelha vai parir e não vai nascer nenhum. | perda | 4 | 5 | 4 | 4 (por quê?) | 5 | 22 |
| 5 | A vaca leva 280 dias. O coelho, 43. | comparacao | 4 | 5 | 3 | 4 (e aí?) | 5 | 21 |

Fora da tabela: "Você está comendo a sua criação" (21), "Um susto pode acabar com a ninhada" (20), "Coelho não precisa de galinheiro" (19).

## Curva de retenção
Segundos a 2,5 palavras por segundo, com as pausas. Virada a 47% do texto, convite a 57%.

| s | T | o que prende |
|---|---|---|
| 0 | T0 | faca parada em cima do coelho: por que não matar? |
| 4 | T1 | ele já está quase pronto para cruzar |
| 10 | T2 | falta o par; o nome resolve |
| 16 | T3 | termo novo, explicado e marcado no chão |
| 23 | T4 | encostados e nada acontece: o erro invisível |
| 28 | T5 | 43 contra 280 dias, contando |
| 34 | T6 | **virada:** ninho vazio, 0 filhotes |
| 41 | T7 | convite com o pote podre à vista |
| 46 | T8 | como salvar a mãe |
| 53 | T9 | zumbi na porteira, a coelha dispara |
| 57 | T10 | o que o susto custa; a faca da T0 volta |
| 60 | T11 | o mesmo ninho, agora cheio |
| 63 | T12 | lista para guardar |
| 69 | T13 | pergunta que volta ao 1º quadro |

## Elenco do catálogo
`*` = não aprovado (ou fora do catálogo). Consulta de 25/12; repetir antes de montar.

| tipo | id | aprovado? | função |
|---|---|---|---|
| lugar | `cenario.floresta` | não * | clareira com as duas armadilhas (T0–T2) |
| lugar | `cenario.fazenda` | não * | cercado das ovelhas (x 22–32, z 24–32), porteira sul (T3–T13) |
| personagem | sobrevivente do canal (`PZ.SOBREVIVENTE`) | padrão do canal | quem cria |
| bicho | `animal.rabbit` (macho), `animal.rabbit-cottontail` (fêmea) | sim | o casal; pelagens diferentes para não confundir |
| bicho | `animal.kitten`, `animal.kitten-cottontail`, `animal.kitten-swamp` | sim | filhotes (modelo de Filhote de Coelho, usado no EP52) |
| bicho | `animal.pig`, `animal.deer` | sim | vida ao fundo |
| zumbi | `zumbi.traje_farmer_m` | sim | o barulho da T9; cai na T10 |
| objeto | `objeto.trapbox`, `objeto.huntingknife` | sim | armadilha e faca do gancho |
| objeto | `objeto.cocho_agua`, `objeto.cocho_comida`, `objeto.bucketwood_hand_fluid`, `objeto.haytuft` | sim | trato e ninho |
| objeto | `objeto.jarfoodred` | sim | o pote do próximo vídeo (T7) |
| objeto | `objeto.cookingpotground` | sim | a panela da pergunta (T13) |
| objeto | `objeto.porteira_ferro` | não * | porteira do cercado |
| surpresa | `objeto.toybear`, `objeto.compassdirectional`, `objeto.toycar`, `objeto.plushierabbit_ground` | sim | detalhes que a fala não cita (A20) |
| animação | `animacao.s_attackfloorstab`, `animacao.s_lootmid`, `animacao.s_lootlow`, `animacao.s_holding`, `animacao.s_walk`, `animacao.s_idlepour_bucket`, `animacao.s_attackknife01_hit`, `animacao.s_petchicken_chick`, `animacao.s_petpiglet_small` | sim | ações do jogo |
| animação | `animacao.s_emoteno`, `animacao.s_emotestop`, `animacao.s_emoteshrug`, `animacao.s_emotewavehi` | sim | reações |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`, `som.personagem_pz_grassfoot_01_wav` a `04`, `som.zumbis_zombierand1_wav`, `som.zumbis_zombierand2_wav` | não * | nenhum som do catálogo está aprovado hoje |

## Identidade
- **Paleta:** verde-mata e dourado do sol baixo; na fazenda, palha e verde. Vermelho só na faca parada e no ninho vazio.
- **Luz:** raios entre as árvores (T0–T2); luz clara de fazenda, subindo até as 10 h.
- **Câmera:** ângulo fixo do jogo (45°/30°), perto e com mira baixa nos coelhos; alto só na chegada à fazenda (T3) e no fim (T13).
- **Ação:** tirar da armadilha e tratar. **Objeto-símbolo:** a caixa aberta. **Acessório:** a faca, que poupa o coelho e derruba o zumbi.
- **Par visual:** ninho vazio (T6) × ninho cheio (T11), no mesmo enquadramento.
- **Difere dos vizinhos:** EP65 e EP66 são na cozinha; EP68 é horta e cozinha no fim da tarde; EP69 é o cercado das galinhas.

## Modais
| T | palavra | componente e conteúdo | nível |
|---|---|---|---|
| 0 | Não mate / Vivo | `Q.bloco` (cel): "NÃO MATE", vermelho, em "Não mate"; "VIVO → CRIAÇÃO · 3 A 7 FILHOTES POR CRIA", verde, em "Vivo"; nota lateral "NA ARMADILHA", em "coelho": GUAXINIM PODE VIR VIVO · ESQUILO SÓ MORTO · PÁSSARO SÓ MORTO | A |
| 1 | seis meses / Cruza | `Q.bloco` (cel): "ADULTO: 6 MESES", osso, em "seis meses"; "CRUZA: NA HORA OU EM SEMANAS", verde, em "Cruza"; nota lateral "COELHO VIVO", em "adulto": CRUZA COM 189 A 202 DIAS · PESO 2 A 7 KG · TAMBÉM PODE VIR FILHOTE · XP AO TIRAR VIVO 10 A 19 | B |
| 2 | Coelho Macho / Coelho Fêmea | `Q.bloco` (lados): "COELHO MACHO", azul, em "Coelho Macho"; "COELHO FÊMEA", âmbar, em "Coelho Fêmea"; nota lateral "PEGAR OUTRO", em "Falta": ISCA BOA CENOURA · SÓ CAI DAS 19H ÀS 5H · MELHOR LUGAR MATA FECHADA · FIQUE LONGE 80 QUADRADOS | B |
| 3 | Zona de Criação / Zoneamento | `Q.bloco` (cel): "ZONA DE CRIAÇÃO", verde, em "Zona de Criação"; "ZONEAMENTO (CANTO SUPERIOR ESQUERDO) → ADICIONAR ZONA", osso, em "Zoneamento"; nota lateral "REGRAS DA ZONA", em "solte": ZONAS ENCOSTADAS VALEM POR UMA · COCHO DENTRO DELA · VACA PEDE 80 QUADRADOS + · GALINHA PEDE 40 QUADRADOS + | B |
| 4 | nem procura | `Q.bloco` (cel): "FORA DA ZONA → NÃO CRUZA", vermelho, em "nem procura"; nota lateral "ÉPOCA DE CRUZAR", em "fêmea": COELHO O ANO TODO · OVELHA SET. A FEV. · PORCA SET. A FEV. · PERUA ABR. A MAIO | B |
| 5 | quarenta e três dias / duzentos e oitenta | `Q.bloco` (conta): "COELHA 0 → 43 DIAS", verde, em "quarenta e três dias"; "VACA 0 → 280 DIAS", osso, em "duzentos e oitenta"; nota lateral "OUTRAS GESTAÇÕES", em "gestação": RATO FÊMEA 23 DIAS · GUAXINIM 35 DIAS · PORCA 120 DIAS · OVELHA 147 DIAS | B |
| 6 | zero / metade | `Q.bloco` (cel): "0 FILHOTES", vermelho, em "zero"; "MÃE COM MENOS DE METADE DA VIDA NO PARTO", vermelho, com barra sem escala, em "metade"; nota lateral "CRIA NORMAL", em "ninhada": COELHA 3 A 7 · PORCA 5 A 10 · RATO FÊMEA 2 A 10 · CAMUNDONGO 5 A 9 | A |
| 7 | no próximo | `Q.bloco` (cel): "COMIDA QUE NÃO ACABA · PRÓXIMO: A CONSERVA QUE JÁ NASCE PODRE", âmbar, em "no próximo", curta; nota lateral "MÃE FRACA?", em "Segue": SEM FOME NEM SEDE A VIDA VOLTA · CAPIM DO CHÃO ELA PASTA | B |
| 8 | fome ou sede / cocho com água | `Q.bloco` (cel): "FOME OU SEDE → A MÃE PERDE VIDA", vermelho, em "fome ou sede"; "COCHO 1: ÁGUA · COCHO 2: RAÇÃO OU FENO", verde, em "cocho com água"; nota lateral "NO COCHO", em "cocho": ÁGUA E COMIDA NUNCA JUNTAS · VEGETAL E FRUTA SERVEM · GRAMA CORTADA VALE POR CAPIM | B |
| 9 | barulho | `Q.bloco` (cel): "BARULHO E ZUMBI → ESTRESSE", vermelho, em "barulho"; nota lateral "ESTRESSE DO BICHO", em "Deixe": GENTE CORRENDO ESTRESSA · BARULHO ALTO ELE FOGE · VACA ESTRESSADA FORÇA A CERCA | B |
| 10 | perder | `Q.bloco` (cel): "ESTRESSE ALTO → PODE PERDER A GESTAÇÃO", vermelho, em "perder"; nota lateral "RISCO DE PERDER", em "Muito": ESTRESSE ACIMA DE 80 · CADA SORTEIO 1 EM 50 | B |
| 11 | Nasceu / Não separe | `Q.bloco` (cel): "43 DIAS DEPOIS", osso, em "Nasceu"; "NÃO SEPARE: MAMA NA MÃE", verde, em "Não separe"; nota lateral "NOVA CRIA SÓ APÓS", em "Nasceu": COELHA 20 DIAS · PORCA 7 DIAS · VACA 70 DIAS | B |
| 12 | casal / mesma zona / alimente | `Q.bloco` (lista): "CASAL ✓ · MESMA ZONA ✓ · MÃE ALIMENTADA ✓", verde, um item por palavra: "casal", "mesma zona", "alimente"; nota lateral "SAIBA TAMBÉM", em "solte": BARULHO DO BICHO ATRAI ZUMBI · COELHO NÃO FORÇA CERCA · LEITE DA COELHA SÓ DO FILHOTE | B |
| 13 | panela / criação | `Q.bloco` (lados): "PANELA", osso, em "panela"; "CRIAÇÃO", verde, em "criação"; nota lateral "CARNE DE COELHO", em "E o seu": FOME −30 · CALORIAS 969 · CRUA PERIGOSA | C |

Ícones: `Item_Rabbit` (T0, T1, T2, T12), `Item_TrapBox` (T0), sem ícone nas demais se não houver o do próprio item. Saída por `Q.esconde` no começo da fala seguinte. A área da Zona de Criação no chão (T3, T4, T5, T12) é só um contorno desenhado na cena, sem réplica de tela.

### Notas laterais
| T | palavra | título | linhas (rótulo: valor) | fatos |
|---|---|---|---|---|
| 0 | coelho | NA ARMADILHA | GUAXINIM: PODE VIR VIVO · ESQUILO: SÓ MORTO · PÁSSARO: SÓ MORTO | arm-vivo |
| 1 | adulto | COELHO VIVO | CRUZA COM: 189 A 202 DIAS · PESO: 2 A 7 KG · TAMBÉM PODE VIR: FILHOTE · XP AO TIRAR VIVO: 10 A 19 | coe-armadilha-idade, anim-coelho-idade-peso, xp-armadilhas |
| 2 | Falta | PEGAR OUTRO | ISCA BOA: CENOURA · SÓ CAI: DAS 19H ÀS 5H · MELHOR LUGAR: MATA FECHADA · FIQUE LONGE: 80 QUADRADOS | arm-isca-certa, arm-horario, arm-lugar, arm-distancia |
| 3 | solte | REGRAS DA ZONA | ZONAS ENCOSTADAS: VALEM POR UMA · COCHO: DENTRO DELA · VACA PEDE: 80 QUADRADOS + · GALINHA PEDE: 40 QUADRADOS + | ani-zona-criacao, anim-cercado-lento |
| 4 | fêmea | ÉPOCA DE CRUZAR | COELHO: O ANO TODO · OVELHA: SET. A FEV. · PORCA: SET. A FEV. · PERUA: ABR. A MAIO | coe-ano-todo, ani-ovelha-cria, anim-porco-cria, anim-peru-cria |
| 5 | gestação | OUTRAS GESTAÇÕES | RATO FÊMEA: 23 DIAS · GUAXINIM: 35 DIAS · PORCA: 120 DIAS · OVELHA: 147 DIAS | anim-rato-cria, anim-guaxinim-cria, anim-porco-cria, anim-ovelha-cria |
| 6 | ninhada | CRIA NORMAL | COELHA: 3 A 7 · PORCA: 5 A 10 · RATO FÊMEA: 2 A 10 · CAMUNDONGO: 5 A 9 | anim-coelho-cria, anim-porco-cria, anim-rato-cria, anim-camundongo-cria |
| 7 | Segue | MÃE FRACA? | SEM FOME NEM SEDE: A VIDA VOLTA · CAPIM DO CHÃO: ELA PASTA | ani-fome-vida, anim-coelho-vida |
| 8 | cocho | NO COCHO | ÁGUA E COMIDA: NUNCA JUNTAS · VEGETAL E FRUTA: SERVEM · GRAMA CORTADA: VALE POR CAPIM | ani-cocho, anim-coelho-vida, anim-cocho-racao |
| 9 | Deixe | ESTRESSE DO BICHO | GENTE CORRENDO: ESTRESSA · BARULHO ALTO: ELE FOGE · VACA ESTRESSADA: FORÇA A CERCA | ani-estresse-causa, ani-barulho-foge, ani-cerca-forca |
| 10 | Muito | RISCO DE PERDER | ESTRESSE: ACIMA DE 80 · CADA SORTEIO: 1 EM 50 | ani-estresse-gestacao |
| 11 | Nasceu | NOVA CRIA SÓ APÓS | COELHA: 20 DIAS · PORCA: 7 DIAS · VACA: 70 DIAS | anim-coelho-cria, anim-porco-cria, anim-vaca-cria |
| 12 | solte | SAIBA TAMBÉM | BARULHO DO BICHO: ATRAI ZUMBI · COELHO NÃO FORÇA CERCA · LEITE DA COELHA: SÓ DO FILHOTE | ani-barulho-atrai, ani-cerca-forca, anim-ordenha |
| 13 | E o seu | CARNE DE COELHO | FOME: −30 · CALORIAS: 969 · CRUA: PERIGOSA | comida-carne-de-coelho |

Uma por tomada (`Q.notas`, zona x 40–300, y 560–960), com dado que a voz e a modal de baixo não dizem. Entra na palavra e fica até o corte: 2,5 s ou mais (3 s com 4 linhas). Ícone só quando existe o do próprio item ou bicho vivo.

## Capa
- **Título (2 linhas):** 0 FILHOTES / NA NINHADA
- **Pose:** de frente, segurando o coelho vivo com as duas mãos, rosto preocupado. **Na mão:** Coelho Fêmea.
- **Ícones:** `Item_Rabbit` e `Item_TrapBox`. **Chip:** "NÃO MATE O COELHO".
- **Grupo:** EP67–69 ainda sem grupo em `canal/padrao-capas.md`. Proposta: RELÓGIO, `#7BE0AD` (o mesmo do `ep69`), primeira do trio.

## Textos por rede
Título do YouTube: `Criar coelho no Project Zomboid: o coelho da armadilha (B42)` (`"sem_sufixo": true`)

```json
"redes": {
  "proximo": "a conserva que já nasce podre",
  "fixado": "Seu próximo coelho vai para a panela ou para a criação?",
  "playlist": "Comida que não acaba",
  "relacionado": "EP52: caça com armadilhas",
  "instagram": {
    "abre": "Project Zomboid: o coelho vivo da armadilha começa uma criação. Matou, perdeu a ninhada.",
    "envio": "Manda pra quem sempre mata o coelho da armadilha.",
    "hashtags": [
      "coelho",
      "fazenda",
      "armadilha"
    ]
  },
  "tiktok": {
    "busca": "Project Zomboid: como criar coelho da armadilha sem perder a ninhada.",
    "hashtags": [
      "coelho",
      "fazenda"
    ]
  }
}
```

```json
"youtube": {
  "resumo": "Como criar coelho no Project Zomboid com o coelho vivo da armadilha: achar o casal, marcar a Zona de Criação no Zoneamento e manter a mãe com comida, água e calma até os filhotes nascerem.",
  "tags": [
    "criar coelho project zomboid",
    "coelho armadilha project zomboid",
    "zona de criação project zomboid",
    "zoneamento project zomboid",
    "coelho não cruza project zomboid",
    "filhote de coelho",
    "criação de animais build 42",
    "armadilha de caixa",
    "project zomboid fazenda"
  ],
  "hashtags": [
    "coelho",
    "fazenda",
    "b42"
  ]
}
```

**Pontos (legenda):**
▪ Coelho pego vivo já tem uns seis meses
▪ Macho e fêmea na mesma Zona de Criação (ícone Zoneamento)
▪ Gestação de 43 dias; a da vaca leva 280
▪ Mãe com menos de metade da vida: nenhum filhote
▪ Um cocho com água, outro com ração ou feno

## Decupagem
### T0 · gancho · a faca que para
| campo | decisão | motivo |
|---|---|---|
| fala | Não mate o coelho da armadilha. Vivo, ele começa uma criação. | erro mais natural: coelho na armadilha vira comida |
| lugar | `cenario.floresta`*, clareira, armadilha 1 (21; 26,5) | armadilha montada na mata; o lugar do EP52 |
| luz | 7 h → 7 h 03; exterior; verão; sol baixo a leste, raios entre as árvores, sombra comprida | manhã da pauta |
| roupa | por cenário (P20), conjunto da mata: colete de caça cáqui, camiseta clara, calça cinza e bota militar; sem chapéu, sem mochila | mata de manhã; igual em T0, T1 e T2 |
| mão | `objeto.huntingknife` na direita → bainha no cinto; mãos vazias | a faca é a ameaça e sai de cena; volta só na T10 |
| animação | `animacao.s_attackfloorstab`, `animacao.s_emoteno` | golpe no chão do jogo cortado antes do impacto; negação na palavra "Não" (P14) |
| linha do tempo | quadro 0: a faca já está a um palmo do coelho; 0–0,2 s: ela para; 0,2–1,4 s: nega só com a cabeça e a mão esquerda, a faca parada na direita; o coelho levanta a cabeça (modal "NÃO MATE"); 1,4–3 s: guarda a faca no cinto (modal "VIVO → CRIAÇÃO"); 3–4,4 s: estende as mãos vazias para a caixa, o coelho cheira os dedos | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (21; 26,6), vivo, dentro da caixa aberta: `animacao.rabbit_idle` → `animacao.rabbit_idle3` | vivo se vê pelo corpo que se mexe |
| objetos | `objeto.trapbox` (21; 26,5, aberta, porta para a câmera); `objeto.huntingknife` (mão direita; vai para o cinto); `objeto.log` (19,6; 27,8); `objeto.toybear` (22,6; 25,2, meio enterrado nas folhas) | o urso de pelúcia perdido é surpresa: a fala não cita (A20) |
| chão | folhas, terra e mato baixo da clareira | piso do mapa |
| câmera | perto (h 5,0), mira baixa no coelho, com a faca e o rosto dele no quadro; abre devagar até o médio em "criação" | começa no problema (C5); a mata aparece no movimento |
| transição | início do vídeo | sem abertura: voz em até 0,4 s (OFF 0,1) |
| duração | 4,4 s (11 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `jogo:AnimalInWoodTrap`* no coelho batendo na caixa | som da armadilha de madeira do jogo |
| modal | A · `Q.bloco` (cel): "NÃO MATE", vermelho, em "Não mate"; "VIVO → CRIAÇÃO · 3 A 7 FILHOTES POR CRIA", verde, em "Vivo"; nota lateral "NA ARMADILHA", em "coelho": GUAXINIM PODE VIR VIVO · ESQUILO SÓ MORTO · PÁSSARO SÓ MORTO | entendido sem som; "3 a 7" já foi dito no EP52, aqui é só chip |
| fato | arm-vivo, coe-vivo-manso, anim-coelho-cria | pode sair vivo e deixa de ser selvagem; 3 a 7 por cria |

```tomada
{"fala": "Não mate o coelho da armadilha. Vivo, ele começa uma criação.",
 "lugar": "cenario.floresta:armadilha1",
 "hora": [7.0, 7.05],
 "acoes": [{"acao": "animacao.s_attackfloorstab", "de": 0, "alvo": "animal.rabbit@21,26.6"}, {"acao": "animacao.s_emoteno", "palavra": "Não mate", "alvo": "camera"}, {"acao": "AttachItem:belt left", "palavra": "Vivo", "alvo": "-", "larga": {"item": "objeto.huntingknife", "mao": "R", "onde": "bainha no cinto"}}],
 "maos_inicio": {"R": "objeto.huntingknife", "L": null},
 "quem": ["S", "animal.rabbit"],
 "bicho_acao": "animal.rabbit",
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Não mate", "numeros": [], "nivel": "A"}, {"palavra": "Vivo", "numeros": ["3", "7"], "nivel": "A"}],
 "notas": {"titulo": "NA ARMADILHA", "palavra": "coelho", "itens": [{"icone": "Item_Raccoon", "rotulo": "GUAXINIM", "valor": "PODE VIR VIVO", "fato": "arm-vivo"}, {"icone": "Item_Squirrel", "rotulo": "ESQUILO", "valor": "SÓ MORTO", "fato": "arm-vivo"}, {"icone": "Item_Bird", "rotulo": "PÁSSARO", "valor": "SÓ MORTO", "fato": "arm-vivo"}]},
 "objetos": [{"id": "objeto.trapbox", "onde": "21; 26,5", "estado": "aberta, porta para a câmera"}, {"id": "objeto.huntingknife", "onde": "mão direita; vai para o cinto"}, {"id": "objeto.log", "onde": "19,6; 27,8"}, {"id": "objeto.toybear", "onde": "22,6; 25,2, meio enterrado nas folhas"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "jogo:AnimalInWoodTrap", "causa": "coelho batendo na caixa"}],
 "entra_de": "inicio",
 "derivados": [{"numero": "3", "motivo": "chip: anim-coelho-cria (3 a 7 filhotes)"}, {"numero": "7", "motivo": "chip: anim-coelho-cria (3 a 7 filhotes)"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Não mate", "onde": "animacao", "ve": "a faca para antes do coelho"}, {"palavra": "Vivo", "onde": "cena", "ve": "o coelho se mexe dentro da caixa", "id": "animal.rabbit"}, {"palavra": "criação", "onde": "modal", "ve": "VIVO → CRIAÇÃO"}]},
 "termos": []}
```

### T1 · fácil · seis meses e pronto
| campo | decisão | motivo |
|---|---|---|
| fala | Coelho adulto pego vivo já tem seis meses. Cruza na hora ou em poucas semanas. | por que vale a pena: já está quase pronto |
| lugar | `cenario.floresta`*, clareira, armadilha 1 (21; 26,5) | mesma caixa, ângulo novo |
| luz | 7 h 09 → 7 h 12; exterior; verão; sol baixo a leste, raios entre as árvores, sombra comprida | manhã seguindo |
| roupa | por cenário (P20), conjunto da mata: colete de caça cáqui, camiseta clara, calça cinza e bota militar; sem chapéu, sem mochila | mata de manhã; igual em T0, T1 e T2 |
| mão | começa sem nada → `animal.rabbit` nas duas mãos | no jogo, o bicho vivo vai para as duas mãos |
| animação | `animacao.s_holding` | clipe do jogo de Verificar Armadilha; depois carrega |
| linha do tempo | 0–0,8 s: ajoelha e estende as mãos para a caixa; 0,8–2,6 s: Verificar Armadilha, tira o coelho com as duas mãos (modal "ADULTO: 6 MESES"); 2,6–4,2 s: levanta com ele no colo e olha para o bicho, que mexe as orelhas (modal "CRUZA"); 4,2–6 s: vira o corpo e começa a andar para a segunda caixa | ação contínua, do começo ao corte |
| animais | `animal.rabbit`: caixa → colo, sempre se mexendo; ao fundo `animal.deer` (18; 21) levanta a cabeça | o coelho é o assunto; a mata tem vida própria (P33) |
| objetos | `objeto.trapbox` (21; 26,5, aberta; fica vazia); `objeto.log` (19,6; 27,8); `objeto.toybear` (22,6; 25,2); `animal.deer` (18; 21) | caixa vazia depois que o coelho sai |
| chão | folhas, terra e mato baixo da clareira | piso do mapa |
| câmera | médio, mira sobe junto quando ele levanta | coelho inteiro, de flanco |
| transição | corte: guardou a faca, agora usa as mãos | mão vazia no fim da T0 |
| duração | 6,0 s (15 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | só ambiente; sem som inventado |
| modal | B · `Q.bloco` (cel): "ADULTO: 6 MESES", osso, em "seis meses"; "CRUZA: NA HORA OU EM SEMANAS", verde, em "Cruza"; nota lateral "COELHO VIVO", em "adulto": CRUZA COM 189 A 202 DIAS · PESO 2 A 7 KG · TAMBÉM PODE VIR FILHOTE · XP AO TIRAR VIVO 10 A 19 | a voz arredonda, a nota dá o número exato; não promete que é sempre na hora |
| fato | coe-armadilha-idade | 180 dias ou mais ao sair; cruza entre 189 e 202 dias (até cerca de 3 semanas) |

```tomada
{"fala": "Coelho adulto pego vivo já tem seis meses. Cruza na hora ou em poucas semanas.",
 "lugar": "cenario.floresta:armadilha1_lado",
 "hora": [7.15, 7.2],
 "acoes": [{"acao": "Lua:ISCheckTrapAction", "de": 0, "alvo": "armadilha@21,26.5", "pega": {"item": "animal.rabbit", "mao": "R"}}, {"acao": "animacao.s_holding", "palavra": "Cruza", "alvo": "-"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit"],
 "bicho_acao": "animal.rabbit",
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "seis meses", "numeros": ["6"], "nivel": "B"}, {"palavra": "Cruza", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "COELHO VIVO", "palavra": "adulto", "itens": [{"icone": "Item_Rabbit", "rotulo": "CRUZA COM", "valor": "189 A 202 DIAS", "fato": "coe-armadilha-idade"}, {"icone": "", "rotulo": "PESO", "valor": "2 A 7 KG", "fato": "anim-coelho-idade-peso"}, {"icone": "", "rotulo": "TAMBÉM PODE VIR", "valor": "FILHOTE", "fato": "coe-armadilha-idade"}, {"icone": "", "rotulo": "XP AO TIRAR VIVO", "valor": "10 A 19", "fato": "xp-armadilhas"}]},
 "objetos": [{"id": "objeto.trapbox", "onde": "21; 26,5", "estado": "aberta; fica vazia"}, {"id": "objeto.log", "onde": "19,6; 27,8"}, {"id": "objeto.toybear", "onde": "22,6; 25,2"}, {"id": "animal.deer", "onde": "18; 21"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Coelho adulto", "onde": "cena", "ve": "o coelho grande saindo da caixa", "id": "animal.rabbit"}, {"palavra": "seis meses", "onde": "modal", "ve": "ADULTO: 6 MESES"}, {"palavra": "Cruza", "onde": "modal", "ve": "NA HORA OU EM SEMANAS"}]},
 "termos": []}
```

### T2 · fácil · falta o par
| campo | decisão | motivo |
|---|---|---|
| fala | Falta o par: um Coelho Macho e um Coelho Fêmea. O nome mostra o sexo. | sem os dois não há filhote; o nome resolve a dúvida |
| lugar | `cenario.floresta`*, clareira, armadilha 2 (24; 29) | segunda caixa: o par vem de outra armadilha |
| luz | 7 h 21 → 7 h 24; exterior; verão; sol baixo a leste, um pouco mais alto, sombra comprida | manhã seguindo |
| roupa | por cenário (P20), conjunto da mata: colete de caça cáqui, camiseta clara, calça cinza e bota militar; sem chapéu, sem mochila | mata de manhã; igual em T0, T1 e T2 |
| mão | `animal.rabbit` nas duas mãos → põe na grama; mãos vazias | chega carregando, solta e termina |
| animação | `animacao.s_walk` | andar e pôr no chão, clipes do jogo |
| linha do tempo | 0–2,2 s: chega com o macho no colo (modal "COELHO MACHO"); 2,2–3,6 s: a fêmea, na caixa 2, vira a cabeça para ele (modal "COELHO FÊMEA"); 3,6–5 s: abaixa e põe o macho na grama ao lado dela; 5–6 s: o macho come capim, a fêmea sai da caixa e vem para perto | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (macho, colo → 23,2; 29,3); `animal.rabbit-cottontail` (fêmea, caixa → 24; 29,6): `animacao.rabbit_eat`, `animacao.rabbit_walk` | duas pelagens: dá para separar os dois no vídeo inteiro |
| objetos | `objeto.trapbox` (24; 29, aberta, porta para a câmera); `objeto.haytuft` (22,4; 30,1); `objeto.mushroomgeneric1` (20,8; 29,3); `objeto.compassdirectional` (25,1; 30,2, perdida na grama) | cogumelos do mapa e bússola perdida: detalhe sem citar (A20) |
| chão | folhas, terra e mato baixo da clareira | piso do mapa |
| câmera | segue o andar dele até a caixa e para nos dois coelhos, com mira baixa | os dois bichos no mesmo quadro |
| transição | corte: andou até a segunda caixa | coelho ainda no colo, como saiu da T1 |
| duração | 6,0 s (15 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `som.personagem_pz_grassfoot_01_wav`* no passo na grama | passo no quadro do pé |
| modal | B · `Q.bloco` (lados): "COELHO MACHO", azul, em "Coelho Macho"; "COELHO FÊMEA", âmbar, em "Coelho Fêmea"; nota lateral "PEGAR OUTRO", em "Falta": ISCA BOA CENOURA · SÓ CAI DAS 19H ÀS 5H · MELHOR LUGAR MATA FECHADA · FIQUE LONGE 80 QUADRADOS | cada nome em cima do seu bicho; a nota diz como pegar o que falta |
| fato | anim-coelho-vida | pasta capim do chão; nomes de nomes-ptbr.md |

```tomada
{"fala": "Falta o par: um Coelho Macho e um Coelho Fêmea. O nome mostra o sexo.",
 "lugar": "cenario.floresta:armadilha2",
 "hora": [7.35, 7.4],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "armadilha@24,29"}, {"acao": "Loot:low", "palavra": "nome", "alvo": "grama@23.2,29.3", "larga": {"item": "animal.rabbit", "mao": "R", "onde": "grama em 23,2; 29,3"}}],
 "maos_inicio": {"R": "animal.rabbit", "L": null},
 "quem": ["S", "animal.rabbit", "animal.rabbit-cottontail"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "Coelho Macho", "numeros": [], "nivel": "B"}, {"palavra": "Coelho Fêmea", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "PEGAR OUTRO", "palavra": "Falta", "itens": [{"icone": "Item_Carrots", "rotulo": "ISCA BOA", "valor": "CENOURA", "fato": "arm-isca-certa"}, {"icone": "", "rotulo": "SÓ CAI", "valor": "DAS 19H ÀS 5H", "fato": "arm-horario"}, {"icone": "", "rotulo": "MELHOR LUGAR", "valor": "MATA FECHADA", "fato": "arm-lugar"}, {"icone": "Item_TrapBox", "rotulo": "FIQUE LONGE", "valor": "80 QUADRADOS", "fato": "arm-distancia"}]},
 "objetos": [{"id": "objeto.trapbox", "onde": "24; 29", "estado": "aberta, porta para a câmera"}, {"id": "objeto.haytuft", "onde": "22,4; 30,1"}, {"id": "objeto.mushroomgeneric1", "onde": "20,8; 29,3"}, {"id": "objeto.compassdirectional", "onde": "25,1; 30,2, perdida na grama"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "som.personagem_pz_grassfoot_01_wav", "causa": "passo na grama"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Coelho Macho", "onde": "cena", "ve": "o macho no colo dele", "id": "animal.rabbit"}, {"palavra": "Coelho Fêmea", "onde": "cena", "ve": "a fêmea na segunda caixa", "id": "animal.rabbit-cottontail"}, {"palavra": "nome", "onde": "modal", "ve": "os dois nomes, um em cada bicho"}]},
 "termos": []}
```

### T3 · médio · a Zona de Criação
| campo | decisão | motivo |
|---|---|---|
| fala | Agora, solte os dois numa Zona de Criação: a área que você marca no ícone Zoneamento. | o passo que muita gente não conhece, com o termo explicado |
| lugar | `cenario.fazenda`*, cercado das ovelhas, porteira sul (27; 34) | cercado com dois cochos; as ovelhas saem neste vídeo |
| luz | 8 h 18 → 8 h 21; exterior; verão; sol a leste, mais alto, luz clara, sombra da cerca no chão | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | `animal.rabbit-cottontail` nas duas mãos, a tomada inteira | só solta na T4 |
| animação | `animacao.s_walk`, `animacao.s_holding` | chega andando e para com ela no colo |
| linha do tempo | 0–2,4 s: vem pela trilha com a fêmea no colo; o macho já está do lado de dentro, comendo capim; 2,4–3,6 s: chega à porteira (modal "ZONA DE CRIAÇÃO"); 3,6–5 s: o contorno da área se desenha no chão, dentro da cerca, e ele acompanha com a cabeça; 5–6,4 s: ajeita a fêmea no colo, ela mexe as orelhas (modal "ZONEAMENTO") | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (26,8; 32,3), dentro, comendo (`animacao.rabbit_eat`); `animal.rabbit-cottontail` no colo; `animal.pig` (24,6; 38,8) no cercado sul, só no plano alto | o casal e a vida da fazenda (P33) |
| objetos | `objeto.porteira_ferro`* (26; 33, fechada); `objeto.cocho_comida` (24; 25, vazio); `objeto.cocho_agua` (27; 25, vazio); `objeto.haytuft` (26,1; 26); `objeto.toycar` (29,2; 33,9, na terra); `animal.pig` (24,6; 38,8, só no plano alto) | cochos vazios: ninguém tratou a mãe ainda; carrinho perdido é surpresa sem citar (A20) |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | alto curto (1,2 s) mostrando o cercado inteiro e desce para ele na porteira | lugar novo pede plano aberto |
| transição | corte com salto de hora: levou o par para a fazenda | lugar e roupa novos |
| duração | 6,4 s (16 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `som.personagem_pz_grassfoot_02_wav`* no passo na terra | passo no quadro do pé |
| modal | B · `Q.bloco` (cel): "ZONA DE CRIAÇÃO", verde, em "Zona de Criação"; "ZONEAMENTO (CANTO SUPERIOR ESQUERDO) → ADICIONAR ZONA", osso, em "Zoneamento"; nota lateral "REGRAS DA ZONA", em "solte": ZONAS ENCOSTADAS VALEM POR UMA · COCHO DENTRO DELA · VACA PEDE 80 QUADRADOS + · GALINHA PEDE 40 QUADRADOS + | texto do jogo (IGUI_DesignationZone_Info); sem print da tela no repo, então bloco, sem réplica |
| fato | ani-zona-criacao | ícone Zoneamento, Adicionar Zona; zonas encostadas contam como uma |

```tomada
{"fala": "Agora, solte os dois numa Zona de Criação: a área que você marca no ícone Zoneamento.",
 "lugar": "cenario.fazenda:porteira_fora",
 "hora": [8.3, 8.35],
 "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "porteira@27,34"}, {"acao": "animacao.s_holding", "palavra": "área", "alvo": "-"}],
 "maos_inicio": {"R": "animal.rabbit-cottontail", "L": null},
 "quem": ["S", "animal.rabbit", "animal.rabbit-cottontail"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "alto-desce", "excecao": "lugar novo: alto por 1,2 s"},
 "modais": [{"palavra": "Zona de Criação", "numeros": [], "nivel": "B"}, {"palavra": "Zoneamento", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "REGRAS DA ZONA", "palavra": "solte", "itens": [{"icone": "", "rotulo": "ZONAS ENCOSTADAS", "valor": "VALEM POR UMA", "fato": "ani-zona-criacao"}, {"icone": "", "rotulo": "COCHO", "valor": "DENTRO DELA", "fato": "ani-zona-criacao"}, {"icone": "", "rotulo": "VACA PEDE", "valor": "80 QUADRADOS +", "fato": "anim-cercado-lento"}, {"icone": "", "rotulo": "GALINHA PEDE", "valor": "40 QUADRADOS +", "fato": "anim-cercado-lento"}]},
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "vazio"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "vazio"}, {"id": "objeto.haytuft", "onde": "26,1; 26"}, {"id": "objeto.toycar", "onde": "29,2; 33,9, na terra"}, {"id": "animal.pig", "onde": "24,6; 38,8, só no plano alto"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "som.personagem_pz_grassfoot_02_wav", "causa": "passo na terra"}],
 "entra_de": "corte",
 "passagem": "mais tarde na mesma manhã: levou o par para a fazenda",
 "exemplo": {"tipo": "termo", "partes": [{"palavra": "os dois", "onde": "cena", "ve": "macho dentro, fêmea no colo dele", "id": "animal.rabbit-cottontail"}, {"palavra": "a área que você marca", "onde": "cena", "ve": "o contorno da área no chão do cercado", "id": "lugar"}, {"palavra": "Zoneamento", "onde": "modal", "ve": "ZONEAMENTO (CANTO SUPERIOR ESQUERDO) → ADICIONAR ZONA"}]},
 "termos": [{"termo": "Zona de Criação", "explica": "a área que você marca", "mostra": "modal"}]}
```

### T4 · médio · fora dela, nada
| campo | decisão | motivo |
|---|---|---|
| fala | Com a fêmea fora da zona, o macho nem procura por ela. | o erro que ninguém percebe: juntos e sem filhote |
| lugar | `cenario.fazenda`*, porteira sul, lado de fora, ao lado da fêmea (28; 33,8) | a linha da porteira separa os dois |
| luz | 8 h 24 → 8 h 27; exterior; verão; sol a leste, luz clara, sombra da cerca no chão | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | `animal.rabbit-cottontail` nas duas mãos → põe no chão do lado de fora; mãos vazias | precisa das mãos para abrir a porteira |
| animação | `animacao.s_lootlow`, `animacao.s_lootmid` | põe a fêmea no chão, depois abre a porteira |
| linha do tempo | 0–1,2 s: abaixa e põe a fêmea no chão, do lado de fora, encostada na porteira; 1,2–2,4 s: ela olha para o macho, do outro lado da linha da zona; 2,4–4,4 s: o macho vira de costas e volta a comer (modal "FORA DA ZONA"), enquanto ele puxa a trava e a porteira abre | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (26,8; 32,3), dentro, vira de costas e come; `animal.rabbit-cottontail` (colo → 26,8; 33,4), fora, parada olhando | a indiferença do macho é o exemplo |
| objetos | `objeto.porteira_ferro`* (26; 33, fechada; ele abre); `objeto.toycar` (29,2; 33,9) | a porteira e o contorno da zona são a linha entre dentro e fora |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | perto (h 5,2), mira baixa entre os dois coelhos; o contorno da zona continua no chão | os dois do mesmo tamanho no quadro |
| transição | corte: mesma porteira, mais perto | fêmea ainda no colo, como na T3 |
| duração | 4,8 s (12 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `som.personagem_pz_grassfoot_03_wav`* no passo até a trava | sem som inventado para a porteira |
| modal | B · `Q.bloco` (cel): "FORA DA ZONA → NÃO CRUZA", vermelho, em "nem procura"; nota lateral "ÉPOCA DE CRUZAR", em "fêmea": COELHO O ANO TODO · OVELHA SET. A FEV. · PORCA SET. A FEV. · PERUA ABR. A MAIO | a regra; a nota diz quando cada bicho cruza |
| fato | ani-zona-cruza | só procura fêmea na zona dele ou nas encostadas |

```tomada
{"fala": "Com a fêmea fora da zona, o macho nem procura por ela.",
 "lugar": "cenario.fazenda:porteira_perto",
 "hora": [8.4, 8.45],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "chao@26.8,33.4", "larga": {"item": "animal.rabbit-cottontail", "mao": "R", "onde": "chão em 26,8; 33,4, fora da porteira"}}, {"acao": "Loot", "palavra": "nem procura", "alvo": "porteira@27,33"}],
 "maos_inicio": {"R": "animal.rabbit-cottontail", "L": null},
 "quem": ["S", "animal.rabbit", "animal.rabbit-cottontail"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "nem procura", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "ÉPOCA DE CRUZAR", "palavra": "fêmea", "itens": [{"icone": "Item_Rabbit", "rotulo": "COELHO", "valor": "O ANO TODO", "fato": "coe-ano-todo"}, {"icone": "", "rotulo": "OVELHA", "valor": "SET. A FEV.", "fato": "ani-ovelha-cria"}, {"icone": "", "rotulo": "PORCA", "valor": "SET. A FEV.", "fato": "anim-porco-cria"}, {"icone": "Item_TurkeyHen", "rotulo": "PERUA", "valor": "ABR. A MAIO", "fato": "anim-peru-cria"}]},
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada; ele abre"}, {"id": "objeto.toycar", "onde": "29,2; 33,9"}, {"id": "objeto.cocho_agua", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "som.personagem_pz_grassfoot_03_wav", "causa": "passo até a trava"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "fêmea", "onde": "cena", "ve": "a fêmea do lado de fora da porteira", "id": "animal.rabbit-cottontail"}, {"palavra": "zona", "onde": "cena", "ve": "o contorno da zona termina na porteira", "id": "lugar"}, {"palavra": "nem procura", "onde": "cena", "ve": "o macho vira de costas e come", "id": "animal.rabbit"}]},
 "termos": []}
```

### T5 · médio · quarenta e três dias
| campo | decisão | motivo |
|---|---|---|
| fala | Dentro, eles cruzam. A gestação leva quarenta e três dias; a da vaca, duzentos e oitenta. | o prazo só impressiona ao lado do da vaca |
| lugar | `cenario.fazenda`*, vão da porteira (27; 32,9) | um passo leva a fêmea de fora para dentro |
| luz | 8 h 30 → 8 h 33; exterior; verão; sol a leste, luz clara, sombra da cerca no chão | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | começa sem nada → `animal.rabbit-cottontail` → solta dentro; mãos vazias | pega, passa a linha e solta |
| animação | `animacao.s_lootmid`, `animacao.s_lootlow` | pegar animal e pôr no chão, clipes do jogo |
| linha do tempo | 0–0,8 s: pega a fêmea do chão, no vão da porteira aberta; 0,8–1,8 s: vira e solta a fêmea do lado de dentro, em "cruzam"; 1,8–3,8 s: o macho larga o capim e vai até ela, ele observa agachado (modal da coelha conta até 43); 3,8–6,4 s: os dois encostam o focinho e andam juntos para dentro, ele levanta e olha (modal da vaca passa longe, até 280) | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (26,4; 31) vai até `animal.rabbit-cottontail` (26,8; 32,2): `animacao.rabbit_walk`, `animacao.rabbit_eat` | o contrário da T4: agora ele vai até ela |
| objetos | `objeto.porteira_ferro`* (26; 33, aberta); `objeto.cocho_comida` (24; 25, vazio); `objeto.cocho_agua` (27; 25, vazio); `objeto.haytuft` (26,1; 26) | cochos ainda vazios: é o que vai enfraquecer a mãe |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | segue a fêmea para dentro e para nos dois; a vaca fica só na modal | cerca do lugar não serve para gado (D9) |
| transição | corte: porteira já aberta | fêmea no chão, onde a T4 deixou |
| duração | 6,4 s (16 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | sem som inventado |
| modal | B · `Q.bloco` (conta): "COELHA 0 → 43 DIAS", verde, em "quarenta e três dias"; "VACA 0 → 280 DIAS", osso, em "duzentos e oitenta"; nota lateral "OUTRAS GESTAÇÕES", em "gestação": RATO FÊMEA 23 DIAS · GUAXINIM 35 DIAS · PORCA 120 DIAS · OVELHA 147 DIAS | os dois números andando mostram a distância |
| fato | anim-coelho-cria, anim-vaca-cria | 43 dias; 280 dias |

```tomada
{"fala": "Dentro, eles cruzam. A gestação leva quarenta e três dias; a da vaca, duzentos e oitenta.",
 "lugar": "cenario.fazenda:porteira_dentro",
 "hora": [8.5, 8.55],
 "acoes": [{"acao": "Lua:ISPickupAnimal", "de": 0, "alvo": "animal.rabbit-cottontail@26.8,33.4", "pega": {"item": "animal.rabbit-cottontail", "mao": "R"}}, {"acao": "Loot:low", "palavra": "cruzam", "alvo": "chao@26.8,32.2", "larga": {"item": "animal.rabbit-cottontail", "mao": "R", "onde": "chão em 26,8; 32,2, dentro da zona"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit", "animal.rabbit-cottontail"],
 "bicho_acao": "animal.rabbit",
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "quarenta e três dias", "numeros": ["0", "43"], "nivel": "B"}, {"palavra": "duzentos e oitenta", "numeros": ["0", "280"], "nivel": "B"}],
 "notas": {"titulo": "OUTRAS GESTAÇÕES", "palavra": "gestação", "itens": [{"icone": "Item_Rat", "rotulo": "RATO FÊMEA", "valor": "23 DIAS", "fato": "anim-rato-cria"}, {"icone": "Item_Raccoon", "rotulo": "GUAXINIM", "valor": "35 DIAS", "fato": "anim-guaxinim-cria"}, {"icone": "", "rotulo": "PORCA", "valor": "120 DIAS", "fato": "anim-porco-cria"}, {"icone": "", "rotulo": "OVELHA", "valor": "147 DIAS", "fato": "anim-ovelha-cria"}]},
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "aberta"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "vazio"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "vazio"}, {"id": "objeto.haytuft", "onde": "26,1; 26"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "corte",
 "derivados": [{"numero": "0", "motivo": "começo da contagem da modal"}],
 "exemplo": {"tipo": "numero", "partes": [{"palavra": "eles cruzam", "onde": "cena", "ve": "o macho vai até a fêmea", "id": "animal.rabbit"}, {"palavra": "quarenta e três dias", "onde": "modal", "ve": "COELHA 0 → 43 DIAS"}, {"palavra": "duzentos e oitenta", "onde": "modal", "ve": "VACA 0 → 280 DIAS"}]},
 "termos": []}
```

### T6 · extra · a ninhada zero
| campo | decisão | motivo |
|---|---|---|
| fala | Só que a ninhada pode ser zero. Mãe com menos de metade da vida não dá nenhum filhote. | virada: fez tudo certo e não nasce nada |
| lugar | `cenario.fazenda`*, ninho de feno junto do abrigo (30,2; 29,4) | canto protegido do cercado |
| luz | 8 h 42 → 8 h 45; exterior; verão; sol a leste, meia-sombra do abrigo, luz clara no ninho | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | começa sem nada → `objeto.haytuft` na direita → volta ao ninho | levanta o feno e não há nada embaixo |
| animação | `animacao.s_lootlow` | mexe no feno, clipe do jogo |
| linha do tempo | 0–1,6 s: já agachando, levanta o feno do ninho (modal "0 FILHOTES"); 1,6–2,8 s: embaixo não há nada, os ombros dele caem; 2,8–5 s: olha para a fêmea deitada ao lado, de cabeça baixa (modal "MÃE COM MENOS DE METADE DA VIDA NO PARTO", barra sem escala abaixo do meio); 5–7,2 s: devolve o feno e passa a mão na testa | ação contínua, do começo ao corte |
| animais | `animal.rabbit-cottontail` (29,6; 29,8), quase sem se mexer (`animacao.rabbit_idle`, lento); `animal.rabbit` (27,6; 28,4) ao fundo, comendo | a mãe fraca contra o macho ativo |
| objetos | `objeto.haytuft` (30,2; 29,4 (ninho, vazio); vai à mão e volta); `objeto.cocho_comida` (24; 25, vazio); `objeto.cocho_agua` (27; 25, vazio) | ninho vazio agora, cheio na T11; cochos vazios contam por que a mãe está fraca |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | perto (h 5,0), parada no alto do ninho, com a mãe no mesmo quadro | o vazio é o assunto |
| transição | passagem: 43 dias depois, com a mãe fraca | o parto da gestação que começou na T5 |
| duração | 7,2 s (18 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | silêncio em volta: a voz carrega |
| modal | A · `Q.bloco` (cel): "0 FILHOTES", vermelho, em "zero"; "MÃE COM MENOS DE METADE DA VIDA NO PARTO", vermelho, com barra sem escala, em "metade"; nota lateral "CRIA NORMAL", em "ninhada": COELHA 3 A 7 · PORCA 5 A 10 · RATO FÊMEA 2 A 10 · CAMUNDONGO 5 A 9 | texto da capa; a nota mostra o tamanho da perda |
| fato | ani-mae-fraca, anim-coelho-cria | vida abaixo da metade no parto = nenhum filhote; cria normal de 3 a 7 |

```tomada
{"fala": "Só que a ninhada pode ser zero. Mãe com menos de metade da vida não dá nenhum filhote.",
 "lugar": "cenario.fazenda:ninho",
 "hora": [8.7, 8.75],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "ninho@30.2,29.4", "pega": {"item": "objeto.haytuft", "mao": "R"}}, {"acao": "Loot:low", "palavra": "nenhum", "alvo": "ninho@30.2,29.4", "larga": {"item": "objeto.haytuft", "mao": "R", "onde": "ninho em 30,2; 29,4"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit-cottontail", "animal.rabbit"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "zero", "numeros": ["0"], "nivel": "A"}, {"palavra": "metade", "numeros": [], "nivel": "A"}],
 "notas": {"titulo": "CRIA NORMAL", "palavra": "ninhada", "itens": [{"icone": "Item_Rabbit", "rotulo": "COELHA", "valor": "3 A 7", "fato": "anim-coelho-cria"}, {"icone": "", "rotulo": "PORCA", "valor": "5 A 10", "fato": "anim-porco-cria"}, {"icone": "Item_Rat", "rotulo": "RATO FÊMEA", "valor": "2 A 10", "fato": "anim-rato-cria"}, {"icone": "Item_Mouse", "rotulo": "CAMUNDONGO", "valor": "5 A 9", "fato": "anim-camundongo-cria"}]},
 "objetos": [{"id": "objeto.haytuft", "onde": "30,2; 29,4 (ninho, vazio); vai à mão e volta"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "vazio"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "vazio"}, {"id": "objeto.porteira_ferro", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "passagem",
 "passagem": "43 dias depois, com a mãe fraca",
 "derivados": [{"numero": "0", "motivo": "ani-mae-fraca: nenhum filhote"}],
 "reacoes": [{"tipo": "decepcao", "palavra": "zero"}],
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "zero", "onde": "cena", "ve": "o ninho vazio embaixo do feno", "id": "objeto.haytuft"}, {"palavra": "metade da vida", "onde": "cena", "ve": "a coelha fraca, com a barra abaixo do meio", "id": "animal.rabbit-cottontail"}, {"palavra": "nenhum filhote", "onde": "modal", "ve": "0 FILHOTES contra CRIA NORMAL: 3 A 7 FILHOTES"}]},
 "termos": []}
```

### T7 · convite · o próximo da série
| campo | decisão | motivo |
|---|---|---|
| fala | Segue o Manual: no próximo, a conserva que já nasce podre. | convite logo depois da virada, com motivo (D24) |
| lugar | `cenario.fazenda`*, perto da porteira, ao lado do toco (28,6; 31,4) | o pote fica no caminho do balde |
| luz | 8 h 51 → 8 h 54; exterior; verão; sol a leste, luz clara, sombra curta | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | começa sem nada → `objeto.bucketwood_hand_fluid` na direita | o balde já é o começo da solução (T8) |
| animação | `animacao.s_walk` | pega o balde e anda, clipes do jogo |
| linha do tempo | 0–1 s: abaixa e pega o balde cheio ao lado do toco; em cima do toco, um pote de conserva em primeiro plano; 1–2,8 s: levanta e olha para o pote (modal com a série e o próximo); 2,8–4,4 s: segue andando para o cocho, o coelho sai da frente | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (27,8; 29,6) corre dois passos e volta a comer | mundo vivo em volta dele |
| objetos | `objeto.jarfoodred` (28,9; 31,2, em cima do toco); `objeto.bucketwood_hand_fluid` (28,3; 31,7; vai para a mão direita, cheio de água); `objeto.porteira_ferro`* (26; 33, fechada nos 43 dias entre T5 e T6) | o pote é o próximo vídeo à vista |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | média, com o pote grande na frente e ele atrás | fala e imagem dizem o mesmo |
| transição | corte: mesma manhã da T6, vai tratar a mãe para a próxima gestação | mãos vazias, feno já devolvido |
| duração | 4,4 s (11 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `som.personagem_pz_grassfoot_04_wav`* no passo na terra | passo no quadro do pé |
| modal | B · `Q.bloco` (cel): "COMIDA QUE NÃO ACABA · PRÓXIMO: A CONSERVA QUE JÁ NASCE PODRE", âmbar, em "no próximo", curta; nota lateral "MÃE FRACA?", em "Segue": SEM FOME NEM SEDE A VIDA VOLTA · CAPIM DO CHÃO ELA PASTA | sem botão falso de seguir |
| fato | ani-cocho | só água no balde: o cocho com comida não aceita água (a nota da T8 explica) |

```tomada
{"fala": "Segue o Manual: no próximo, a conserva que já nasce podre.",
 "lugar": "cenario.fazenda:toco",
 "hora": [8.85, 8.9],
 "acoes": [{"acao": "Loot:low", "de": 0, "alvo": "balde@28.3,31.7", "pega": {"item": "objeto.bucketwood_hand_fluid", "mao": "R"}}, {"acao": "animacao.s_walk", "palavra": "conserva", "alvo": "cocho_agua@27,25"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit"],
 "bicho_acao": "animal.rabbit",
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "no próximo", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "MÃE FRACA?", "palavra": "Segue", "itens": [{"icone": "", "rotulo": "SEM FOME NEM SEDE", "valor": "A VIDA VOLTA", "fato": "ani-fome-vida"}, {"icone": "Item_Grasstuft", "rotulo": "CAPIM DO CHÃO", "valor": "ELA PASTA", "fato": "anim-coelho-vida"}]},
 "objetos": [{"id": "objeto.jarfoodred", "onde": "28,9; 31,2, em cima do toco"}, {"id": "objeto.bucketwood_hand_fluid", "onde": "28,3; 31,7; vai para a mão direita", "estado": "cheio de água"}, {"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada nos 43 dias entre T5 e T6"}, {"id": "objeto.log", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "som.personagem_pz_grassfoot_04_wav", "causa": "passo na terra"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "no próximo", "onde": "modal", "ve": "série e título do próximo vídeo"}, {"palavra": "conserva", "onde": "cena", "ve": "o pote em cima do toco", "id": "objeto.jarfoodred"}]},
 "termos": []}
```

### T8 · solução · água e comida
| campo | decisão | motivo |
|---|---|---|
| fala | Com fome ou sede, a mãe perde vida. Deixe um cocho com água e outro com ração ou feno. | a causa e o conserto, na mesma tomada |
| lugar | `cenario.fazenda`*, cochos do cercado (27; 26) | os dois cochos lado a lado |
| luz | 8 h 57 → 9 h; exterior; verão; sol a leste, luz clara, brilho na água | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | `objeto.bucketwood_hand_fluid` na direita → chão; pega `objeto.haytuft` → cocho de comida | uma mão por vez: despeja, larga, pega o feno |
| animação | `animacao.s_idlepour_bucket`, `animacao.s_lootmid` | despejar balde e pôr no cocho, clipes do jogo |
| linha do tempo | 0–4 s: ergue o balde sobre a borda e despeja; o cocho vazio enche (modal "FOME OU SEDE", depois "COCHO 1"); 4–5 s: larga o balde vazio e pega o feno do chão; 5–6,6 s: dois passos e põe o feno no cocho vazio de comida; 6,6–7,6 s: a fêmea chega e come | ação contínua, do começo ao corte |
| animais | `animal.rabbit-cottontail` (26,4; 26,6) chega e come (`animacao.rabbit_walk` → `animacao.rabbit_eat`); `animal.rabbit` (28; 26,8) bebe | a mãe voltando a comer é o resultado |
| objetos | `objeto.cocho_agua` (27; 25, vazio → enchendo); `objeto.cocho_comida` (24; 25, vazio → com feno); `objeto.bucketwood_hand_fluid` (mão direita; larga no chão, 28; 26,2, cheio → vazio); `objeto.haytuft` (26,1; 26; vai para a mão e para o cocho de comida) | um cocho para cada; nunca os dois no mesmo |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | segue ele de um cocho ao outro, as duas ações inteiras | cada cocho na sua vez |
| transição | corte: chegou ao cocho com o balde | balde na mão, como saiu da T7 |
| duração | 7,6 s (19 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `jogo:AnimalFeederAddWater`* na água caindo no cocho | som do jogo para encher cocho |
| modal | B · `Q.bloco` (cel): "FOME OU SEDE → A MÃE PERDE VIDA", vermelho, em "fome ou sede"; "COCHO 1: ÁGUA · COCHO 2: RAÇÃO OU FENO", verde, em "cocho com água"; nota lateral "NO COCHO", em "cocho": ÁGUA E COMIDA NUNCA JUNTAS · VEGETAL E FRUTA SERVEM · GRAMA CORTADA VALE POR CAPIM | a nota explica por que são dois cochos |
| fato | ani-fome-vida, anim-coelho-vida, ani-cocho | fome ou sede acima de 0,8 tira vida; o cocho aceita ração, capim, feno, vegetais e frutas; água em cocho próprio |

```tomada
{"fala": "Com fome ou sede, a mãe perde vida. Deixe um cocho com água e outro com ração ou feno.",
 "lugar": "cenario.fazenda:cochos",
 "hora": [8.95, 9.0],
 "acoes": [{"acao": "Pour:bucket", "de": 0, "alvo": "cocho_agua@27,25", "larga": {"item": "objeto.bucketwood_hand_fluid", "mao": "R", "onde": "chão em 28; 26,2"}}, {"acao": "Loot", "palavra": "outro", "alvo": "cocho_comida@24,25", "pega": {"item": "objeto.haytuft", "mao": "R"}, "larga": {"item": "objeto.haytuft", "mao": "R", "onde": "dentro do cocho de comida"}}],
 "maos_inicio": {"R": "objeto.bucketwood_hand_fluid", "L": null},
 "quem": ["S", "animal.rabbit-cottontail", "animal.rabbit"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "fome ou sede", "numeros": [], "nivel": "B"}, {"palavra": "cocho com água", "numeros": ["1", "2"], "nivel": "B"}],
 "notas": {"titulo": "NO COCHO", "palavra": "cocho", "itens": [{"icone": "", "rotulo": "ÁGUA E COMIDA", "valor": "NUNCA JUNTAS", "fato": "ani-cocho"}, {"icone": "Item_Cabbage", "rotulo": "VEGETAL E FRUTA", "valor": "SERVEM", "fato": "anim-coelho-vida"}, {"icone": "Item_Grasstuft", "rotulo": "GRAMA CORTADA", "valor": "VALE POR CAPIM", "fato": "anim-cocho-racao"}]},
 "objetos": [{"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "vazio → enchendo"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "vazio → com feno"}, {"id": "objeto.bucketwood_hand_fluid", "onde": "mão direita; larga no chão, 28; 26,2", "estado": "cheio → vazio"}, {"id": "objeto.haytuft", "onde": "26,1; 26; vai para a mão e para o cocho de comida"}, {"id": "objeto.porteira_ferro", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "jogo:AnimalFeederAddWater", "causa": "água caindo no cocho"}],
 "entra_de": "corte",
 "derivados": [{"numero": "1", "motivo": "rótulo do primeiro cocho"}, {"numero": "2", "motivo": "rótulo do segundo cocho"}],
 "exemplo": {"tipo": "passo", "partes": [{"palavra": "fome ou sede", "onde": "modal", "ve": "FOME OU SEDE → A MÃE PERDE VIDA"}, {"palavra": "água", "onde": "cena", "ve": "o cocho enchendo", "id": "objeto.cocho_agua"}, {"palavra": "feno", "onde": "cena", "ve": "o feno indo para o outro cocho", "id": "objeto.haytuft"}]},
 "termos": []}
```

### T9 · solução · área calma
| campo | decisão | motivo |
|---|---|---|
| fala | Deixe a área calma: barulho e zumbi estressam a mãe. | o segundo cuidado e o que quebra a calma |
| lugar | `cenario.fazenda`*, cercado, a oeste da porteira (24,4; 30,6) | a coelha foge da porteira e passa por ele |
| luz | 9 h 06 → 9 h 09; exterior; verão; sol a leste, luz clara, sombra curta | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | começa sem nada → `objeto.huntingknife` na direita | gesto livre; a faca sai do cinto só no fim |
| animação | `animacao.s_emotestop`, `animacao.s_walk` | alerta em "calma" (P14); depois vai resolver, sacando a faca no caminho |
| linha do tempo | 0–1,4 s: mão aberta para a câmera, "pare"; a coelha come capim perto da porteira; 1,4–2,6 s: a porteira treme, o zumbi aparece do lado de fora (modal "BARULHO E ZUMBI"); ela dispara para longe dele, passa ao lado do sobrevivente e se encolhe no canto; 2,6–4 s: em "zumbi", ele vira, anda para a porteira e saca a faca do cinto no caminho | ação contínua, do começo ao corte |
| animais | `animal.rabbit-cottontail` corre (`animacao.rabbit_run`) de (27,4; 31,8), perto da porteira, para o canto (24,4; 28,8), longe do zumbi; `zumbi.traje_farmer_m` (27; 34,4) do lado de fora: `animacao.z_walk2` → `animacao.z_fenceclaw` | o susto se vê no bicho; o zumbi está a mais de 4 m dele (P30) |
| objetos | `objeto.porteira_ferro`* (26; 33, fechada); `objeto.cocho_agua` (27; 25, cheio); `objeto.cocho_comida` (24; 25, com feno); `objeto.huntingknife` (cinto; vai para a mão direita) | porteira fechada segura o zumbi; a faca à vista prepara a T10 |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | média (h 7), com ele, a coelha e a porteira no quadro, parada | causa e efeito no mesmo quadro |
| transição | corte: saiu dos cochos | mão vazia depois do feno |
| duração | 4,0 s (10 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre; `som.zumbis_zombierand1_wav`* no zumbi na porteira | o barulho é a causa do susto |
| modal | B · `Q.bloco` (cel): "BARULHO E ZUMBI → ESTRESSE", vermelho, em "barulho"; nota lateral "ESTRESSE DO BICHO", em "Deixe": GENTE CORRENDO ESTRESSA · BARULHO ALTO ELE FOGE · VACA ESTRESSADA FORÇA A CERCA | a nota completa a lista que a voz encurta |
| fato | ani-estresse-causa | barulho alto, zumbis e gente correndo por perto |

```tomada
{"fala": "Deixe a área calma: barulho e zumbi estressam a mãe.",
 "lugar": "cenario.fazenda:meio",
 "hora": [9.1, 9.15],
 "acoes": [{"acao": "animacao.s_emotestop", "palavra": "calma", "alvo": "camera"}, {"acao": "animacao.s_walk", "palavra": "zumbi", "alvo": "porteira@27,32.4"}, {"acao": "DetachItem:belt left", "palavra": "estressam", "alvo": "-", "pega": {"item": "objeto.huntingknife", "mao": "R"}}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit-cottontail", "zumbi.traje_farmer_m"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "barulho", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "ESTRESSE DO BICHO", "palavra": "Deixe", "itens": [{"icone": "", "rotulo": "GENTE CORRENDO", "valor": "ESTRESSA", "fato": "ani-estresse-causa"}, {"icone": "", "rotulo": "BARULHO ALTO", "valor": "ELE FOGE", "fato": "ani-barulho-foge"}, {"icone": "", "rotulo": "VACA ESTRESSADA", "valor": "FORÇA A CERCA", "fato": "ani-cerca-forca"}]},
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "cheio"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "com feno"}, {"id": "objeto.huntingknife", "onde": "cinto; vai para a mão direita"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}, {"id": "som.zumbis_zombierand1_wav", "causa": "zumbi na porteira"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "zumbi", "onde": "cena", "ve": "o zumbi forçando a porteira", "id": "zumbi.traje_farmer_m"}, {"palavra": "estressam a mãe", "onde": "cena", "ve": "a coelha dispara para o canto", "id": "animal.rabbit-cottontail"}]},
 "termos": []}
```

### T10 · solução · o preço do susto
| campo | decisão | motivo |
|---|---|---|
| fala | Muito estressada, ela pode perder a gestação. | por que a calma importa |
| lugar | `cenario.fazenda`*, porteira sul, do lado de fora (27; 33,8) | ele acaba com o barulho |
| luz | 9 h 12 → 9 h 15; exterior; verão; sol a leste, luz clara, sombra curta | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | `objeto.huntingknife` na direita; a esquerda abre a porteira | a faca da T0: poupou o coelho, serve para o zumbi |
| animação | `animacao.s_attackknife01_hit` | abrir e golpear, clipes do jogo |
| linha do tempo | 0–0,8 s: abre a porteira com a esquerda e sai; a coelha no canto, encolhida e ofegante; 0,8–2 s: golpeia o zumbi do lado de fora (modal "PODE PERDER A GESTAÇÃO"); 2–2,8 s: o zumbi cai; a coelha levanta as orelhas | ação contínua, do começo ao corte |
| animais | `animal.rabbit-cottontail` (24,4; 28,8), no canto onde a T9 a deixou, encolhida (`animacao.rabbit_idle2`); `zumbi.traje_farmer_m` (27; 34,8) cai (`animacao.z_death`) | a mãe paga o susto; a luta é a causa |
| objetos | `objeto.porteira_ferro`* (26; 33, fechada; ele abre); `objeto.huntingknife` (mão direita) | uma arma só no vídeo, vista desde o 1º quadro |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | h 7: segue ele até o zumbi; a coelha fica no alto do quadro, à direita, e a luta embaixo | o bicho e a causa juntos |
| transição | corte: ele chegou à porteira | faca na mão, como saiu da T9 |
| duração | 2,8 s (7 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.zumbis_zombierand2_wav`* no zumbi golpeado | um som, na causa |
| modal | B · `Q.bloco` (cel): "ESTRESSE ALTO → PODE PERDER A GESTAÇÃO", vermelho, em "perder"; nota lateral "RISCO DE PERDER", em "Muito": ESTRESSE ACIMA DE 80 · CADA SORTEIO 1 EM 50 | "pode": é sorteio, não certeza |
| fato | ani-estresse-gestacao | estresse acima de 80: sorteio de 1 em 50 a cada verificação |

```tomada
{"fala": "Muito estressada, ela pode perder a gestação.",
 "lugar": "cenario.fazenda:porteira_luta",
 "hora": [9.2, 9.25],
 "acoes": [{"acao": "Loot", "de": 0, "alvo": "porteira@27,33"}, {"acao": "animacao.s_attackknife01_hit", "palavra": "pode perder", "alvo": "zumbi.traje_farmer_m@27,34.8"}],
 "maos_inicio": {"R": "objeto.huntingknife", "L": null},
 "quem": ["S", "animal.rabbit-cottontail", "zumbi.traje_farmer_m"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "segue", "excecao": null},
 "modais": [{"palavra": "perder", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "RISCO DE PERDER", "palavra": "Muito", "itens": [{"icone": "", "rotulo": "ESTRESSE", "valor": "ACIMA DE 80", "fato": "ani-estresse-gestacao"}, {"icone": "", "rotulo": "CADA SORTEIO", "valor": "1 EM 50", "fato": "ani-estresse-gestacao"}]},
 "objetos": [{"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada; ele abre"}, {"id": "objeto.huntingknife", "onde": "mão direita"}],
 "sons": [{"id": "som.zumbis_zombierand2_wav", "causa": "zumbi golpeado na porteira"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "causa", "partes": [{"palavra": "Muito estressada", "onde": "cena", "ve": "a coelha encolhida e ofegante", "id": "animal.rabbit-cottontail"}, {"palavra": "perder a gestação", "onde": "modal", "ve": "ESTRESSE ALTO → PODE PERDER A GESTAÇÃO"}]},
 "termos": []}
```

### T11 · solução · nasceu
| campo | decisão | motivo |
|---|---|---|
| fala | Nasceu? Não separe: o filhote mama na mãe. | recompensa e o último erro possível |
| lugar | `cenario.fazenda`*, ninho de feno junto do abrigo (30,2; 29,4) | o mesmo ninho vazio da T6, agora cheio |
| luz | 9 h 36 → 9 h 39; exterior; verão; sol mais alto, luz quente no ninho | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | vazias | carinho pede a mão livre |
| animação | `animacao.s_emoteno`, `animacao.s_petchicken_chick` | negação em "Não separe" (P14); carinho que o jogo usa no Filhote de Coelho (AnimSets/player/petanimal/petrabbitkitten.xml) |
| linha do tempo | 0–0,6 s: o ninho cheio, os filhotes se mexem no feno (modal "43 DIAS DEPOIS"); 0,6–1,6 s: agachado, ele nega com a cabeça, sem tirar nenhum (modal "NÃO SEPARE"); 1,6–3,2 s: faz carinho num filhote enquanto os outros mamam; o macho chega perto | ação contínua, do começo ao corte |
| animais | `animal.rabbit-cottontail` (30; 29,6) deitada, forte; `animal.kitten`, `animal.kitten-cottontail`, `animal.kitten-swamp`: 5 filhotes no ninho e encostados nela (`animacao.kitten_idle`, `animacao.kitten_eat`); `animal.rabbit` chega (28,8; 28,8) | 5 está entre 3 e 7 |
| objetos | `objeto.haytuft` (30,2; 29,4 (ninho, cheio)); `objeto.cocho_comida` (24; 25, com feno); `objeto.cocho_agua` (27; 25, cheio); `objeto.plushierabbit_ground` (31,4; 30,4, encostado no abrigo) | coelho de pelúcia ao lado dos de verdade: surpresa sem citar (A20) |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | perto (h 5,0), mesmo enquadramento da T6, com ele no quadro | antes e depois com o mesmo enquadramento |
| transição | passagem: 43 dias depois, agora com a mãe forte | outra gestação, bem tratada; salto declarado na modal |
| duração | 3,2 s (8 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | calma de volta |
| modal | B · `Q.bloco` (cel): "43 DIAS DEPOIS", osso, em "Nasceu"; "NÃO SEPARE: MAMA NA MÃE", verde, em "Não separe"; nota lateral "NOVA CRIA SÓ APÓS", em "Nasceu": COELHA 20 DIAS · PORCA 7 DIAS · VACA 70 DIAS | explica por que não separar |
| fato | coe-filhote-mama, anim-coelho-cria | mama na mãe; gestação de 43 dias |

```tomada
{"fala": "Nasceu? Não separe: o filhote mama na mãe.",
 "lugar": "cenario.fazenda:ninho_cheio",
 "hora": [9.6, 9.65],
 "acoes": [{"acao": "animacao.s_emoteno", "palavra": "Não separe", "alvo": "camera"}, {"acao": "animacao.s_petchicken_chick", "palavra": "mama", "alvo": "animal.kitten@30.2,29.4"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit-cottontail", "animal.kitten", "animal.kitten-cottontail", "animal.kitten-swamp", "animal.rabbit"],
 "bicho_acao": "animal.kitten",
 "costas": false,
 "camera": {"tipo": "perto", "excecao": null},
 "modais": [{"palavra": "Nasceu", "numeros": ["43"], "nivel": "B"}, {"palavra": "Não separe", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "NOVA CRIA SÓ APÓS", "palavra": "Nasceu", "itens": [{"icone": "Item_Rabbit", "rotulo": "COELHA", "valor": "20 DIAS", "fato": "anim-coelho-cria"}, {"icone": "", "rotulo": "PORCA", "valor": "7 DIAS", "fato": "anim-porco-cria"}, {"icone": "", "rotulo": "VACA", "valor": "70 DIAS", "fato": "anim-vaca-cria"}]},
 "objetos": [{"id": "objeto.haytuft", "onde": "30,2; 29,4 (ninho, cheio)"}, {"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "com feno"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "cheio"}, {"id": "objeto.plushierabbit_ground", "onde": "31,4; 30,4, encostado no abrigo"}, {"id": "objeto.porteira_ferro", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "passagem",
 "passagem": "43 dias depois, agora com a mãe forte",
 "derivados": [{"numero": "43", "motivo": "anim-coelho-cria: gestação dita na T5"}],
 "reacoes": [{"tipo": "alegria", "palavra": "Nasceu"}],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "Nasceu", "onde": "cena", "ve": "o ninho cheio, no lugar do vazio", "id": "animal.kitten"}, {"palavra": "mama na mãe", "onde": "cena", "ve": "os filhotes encostados na coelha", "id": "animal.rabbit-cottontail"}]},
 "termos": []}
```

### T12 · fecho · resumo
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: solte o casal de coelhos na mesma zona e alimente bem a mãe. | três passos, com o coelho do gancho |
| lugar | `cenario.fazenda`*, meio do cercado (27; 28,4) | casal, área e cochos no mesmo quadro |
| luz | 9 h 48 → 9 h 51; exterior; verão; sol mais alto, luz quente | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | vazias | carinho na mãe |
| animação | `animacao.s_petpiglet_small` | carinho que o jogo usa no Coelho Fêmea (AnimSets/player/petanimal/petrabdoe.xml) |
| linha do tempo | 0–2,4 s: abaixa ao lado do casal e faz carinho na fêmea (modal, item 1); 2,4–4 s: o carinho continua, o contorno da zona acende no chão (item 2); 4–5,6 s: ela sai andando e come do cocho ao lado dele (item 3) | ação contínua, do começo ao corte |
| animais | `animal.rabbit` (26,2; 28) e `animal.rabbit-cottontail` (25,6; 26,8), que vai ao cocho; filhotes correndo atrás | os três itens da lista em cena |
| objetos | `objeto.cocho_comida` (24; 25, com feno); `objeto.cocho_agua` (27; 25, cheio) | cochos cheios |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | média (h 6,5), parada, com o casal e os cochos | plano que ainda não apareceu |
| transição | corte: saiu do ninho com o casal | manhã seguindo |
| duração | 5,6 s (14 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | ambiente limpo |
| modal | B · `Q.bloco` (lista): "CASAL ✓ · MESMA ZONA ✓ · MÃE ALIMENTADA ✓", verde, um item por palavra: "casal", "mesma zona", "alimente"; nota lateral "SAIBA TAMBÉM", em "solte": BARULHO DO BICHO ATRAI ZUMBI · COELHO NÃO FORÇA CERCA · LEITE DA COELHA SÓ DO FILHOTE | lista para o print |
| fato | ani-zona-cruza, ani-mae-fraca | já ditos em T4 e T6 |

```tomada
{"fala": "Resumindo: solte o casal de coelhos na mesma zona e alimente bem a mãe.",
 "lugar": "cenario.fazenda:meio_baixo",
 "hora": [9.8, 9.85],
 "acoes": [{"acao": "animacao.s_petpiglet_small", "palavra": "casal", "alvo": "animal.rabbit-cottontail@26.6,28.2"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.rabbit", "animal.rabbit-cottontail", "animal.kitten"],
 "bicho_acao": "animal.rabbit-cottontail",
 "costas": false,
 "camera": {"tipo": "medio", "excecao": null},
 "modais": [{"palavra": "casal", "numeros": [], "nivel": "B"}, {"palavra": "mesma zona", "numeros": [], "nivel": "B"}, {"palavra": "alimente", "numeros": [], "nivel": "B"}],
 "notas": {"titulo": "SAIBA TAMBÉM", "palavra": "solte", "itens": [{"icone": "", "rotulo": "BARULHO DO BICHO", "valor": "ATRAI ZUMBI", "fato": "ani-barulho-atrai"}, {"icone": "", "rotulo": "COELHO", "valor": "NÃO FORÇA CERCA", "fato": "ani-cerca-forca"}, {"icone": "", "rotulo": "LEITE DA COELHA", "valor": "SÓ DO FILHOTE", "fato": "anim-ordenha"}]},
 "objetos": [{"id": "objeto.cocho_comida", "onde": "24; 25", "estado": "com feno"}, {"id": "objeto.cocho_agua", "onde": "27; 25", "estado": "cheio"}, {"id": "objeto.porteira_ferro", "onde": "cenário, à vista"}, {"id": "objeto.haytuft", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "corte",
 "exemplo": {"tipo": "recap", "partes": [{"palavra": "casal de coelhos", "onde": "cena", "ve": "macho e fêmea lado a lado", "id": "animal.rabbit"}, {"palavra": "mesma zona", "onde": "cena", "ve": "a área marcada no chão", "id": "lugar"}, {"palavra": "alimente bem", "onde": "cena", "ve": "o cocho com feno", "id": "objeto.cocho_comida"}]},
 "termos": []}
```

### T13 · fecho · pergunta
| campo | decisão | motivo |
|---|---|---|
| fala | E o seu próximo coelho: panela ou criação? | escolha para o comentário; volta ao 1º quadro |
| lugar | `cenario.fazenda`*, porteira sul, ao lado da armadilha (27,4; 31,6) | armadilha e panela no mesmo quadro |
| luz | 9 h 57 → 10 h; exterior; verão; sol mais alto, luz quente | manhã seguindo |
| roupa | por cenário (P20), conjunto da fazenda: camisa xadrez vermelha, calça jeans, sapato marrom e chapéu de caubói marrom; sem mochila | mudou o lugar, muda o conjunto inteiro; igual de T3 a T13 |
| mão | vazias | mão livre para o gesto |
| animação | `animacao.s_emoteshrug` | dúvida em "panela", aceno em "criação" (P14) |
| linha do tempo | 0–1,4 s: levanta entre a panela vazia e a armadilha aberta, dá de ombros; 1,4–2,2 s: um filhote passa correndo na frente; 2,2–3,2 s: ele acena; a câmera sobe e segura 1 s no cercado inteiro | ação contínua, do começo ao corte |
| animais | `animal.kitten` (26,6; 31,8) corre (`animacao.kitten_run`); casal ao fundo | a resposta passa na frente dele |
| objetos | `objeto.trapbox` (26,4; 31,2, aberta e vazia, mesmo ângulo da T0); `objeto.cookingpotground` (28,4; 31,4, vazia); `objeto.porteira_ferro`* (26; 33, fechada) | a caixa aberta emenda com o 1º quadro quando o vídeo recomeça |
| chão | terra batida com capim na beira da cerca | piso do mapa |
| câmera | média; sobe até o cercado inteiro e segura 1 s | último plano sobe (G6) |
| transição | corte: levantou | mãos vazias |
| duração | 3,2 s (8 palavras ÷ 2,5, com a pausa) | estimada; a voz real manda |
| som | `som.ambiente_e_clima_ambientoutsidedaybirds_ogg`* na manhã ao ar livre | fim limpo |
| modal | C · `Q.bloco` (lados): "PANELA", osso, em "panela"; "CRIAÇÃO", verde, em "criação"; nota lateral "CARNE DE COELHO", em "E o seu": FOME −30 · CALORIAS 969 · CRUA PERIGOSA | duas opções para comentar |
| fato | nenhum: pergunta | não afirma regra do jogo |

```tomada
{"fala": "E o seu próximo coelho: panela ou criação?",
 "lugar": "cenario.fazenda:fecho",
 "hora": [9.95, 10.0],
 "acoes": [{"acao": "animacao.s_emoteshrug", "palavra": "panela", "alvo": "camera"}, {"acao": "Emote:wavehi", "palavra": "criação", "alvo": "camera"}],
 "maos_inicio": {"R": null, "L": null},
 "quem": ["S", "animal.kitten", "animal.rabbit", "animal.rabbit-cottontail"],
 "bicho_acao": "animal.kitten",
 "costas": false,
 "camera": {"tipo": "sobe", "excecao": "fim no alto (G6)"},
 "modais": [{"palavra": "panela", "numeros": [], "nivel": "C"}, {"palavra": "criação", "numeros": [], "nivel": "C"}],
 "notas": {"titulo": "CARNE DE COELHO", "palavra": "E o seu", "itens": [{"icone": "Item_Rabbitmeat", "rotulo": "FOME", "valor": "−30", "fato": "comida-carne-de-coelho"}, {"icone": "", "rotulo": "CALORIAS", "valor": "969", "fato": "comida-carne-de-coelho"}, {"icone": "", "rotulo": "CRUA", "valor": "PERIGOSA", "fato": "comida-carne-de-coelho"}]},
 "objetos": [{"id": "objeto.trapbox", "onde": "26,4; 31,2", "estado": "aberta e vazia, mesmo ângulo da T0"}, {"id": "objeto.cookingpotground", "onde": "28,4; 31,4", "estado": "vazia"}, {"id": "objeto.porteira_ferro", "onde": "26; 33", "estado": "fechada"}, {"id": "objeto.cocho_agua", "onde": "cenário, à vista"}],
 "sons": [{"id": "ambientOutsideDayBirds", "causa": "manhã ao ar livre"}],
 "entra_de": "corte",
 "reacoes": [{"tipo": "alegria", "palavra": "criação"}],
 "exemplo": {"tipo": "mostra", "partes": [{"palavra": "panela", "onde": "cena", "ve": "a panela vazia", "id": "objeto.cookingpotground"}, {"palavra": "criação", "onde": "cena", "ve": "o filhote correndo", "id": "animal.kitten"}]},
 "termos": []}
```

## Voz (ElevenLabs)
Gerar só com o SIM do Bruno ou do Jose. Um parágrafo por degrau.

[sério] Não mate o coelho da armadilha. Vivo, ele começa uma criação.

[calmo] Coelho adulto pego vivo já tem seis meses. Cruza na hora ou em poucas semanas.
Falta o par: um Coelho Macho e um Coelho Fêmea. O nome mostra o sexo.

[calmo] Agora, solte os dois numa Zona de Criação: a área que você marca no ícone Zoneamento.
Com a fêmea fora da zona, o macho nem procura por ela.
Dentro, eles cruzam. A gestação leva quarenta e três dias; a da vaca, duzentos e oitenta.

[sério] Só que a ninhada pode ser zero. Mãe com menos de metade da vida não dá nenhum filhote.

[curioso] Segue o Manual: no próximo, a conserva que já nasce podre.

[confiante] Com fome ou sede, a mãe perde vida. Deixe um cocho com água e outro com ração ou feno.
Deixe a área calma: barulho e zumbi estressam a mãe.
Muito estressada, ela pode perder a gestação.
Nasceu? Não separe: o filhote mama na mãe.

[animado] Resumindo: solte o casal de coelhos na mesma zona e alimente bem a mãe.
E o seu próximo coelho: panela ou criação?

## Ideias para outros vídeos
- A armadilha também pode dar Filhote de Coelho: quanto tempo até virar adulto (120 dias).
- Quanto mais tempo preso, mais fome e sede: de quanto em quanto tempo verificar a armadilha.
- Zonas encostadas: um pasto para o casal e outro para a comida, contando como um só.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Fazenda, só neste vídeo: tirar as 6 ovelhas do cercado (x 22–32, z 24–32); mover o cocho de água de (29; 25) para (27; 25); pôr toco, panela e armadilha perto da porteira.
- **Cochos vazios em T3, T5 e T6:** o lugar já vem com eles cheios (`objeto.cocho_agua`, `objeto.cocho_comida`, `cochoCheio` de `projeto/cenarios.js`). Trocar neste vídeo pela peça vazia do jogo (`jogo:location_farm_accesories_01_6` e `jogo:location_farm_accesories_01_7`) e encher na T8: água do jogo num, feno no outro. Seguem cheios de T9 em diante.
- Vaca só na modal da T5: a cerca do lugar não é o arame farpado do gado (D9). O cercado das vacas do mapa (x 2–16) fica fora do quadro.
- Floresta: segunda `objeto.trapbox` em (24; 29); esconder o coelho morto do acampamento (22,4; 19,6) se entrar no quadro.
- Porteira que abre e fecha (T4, T5, T10): o desenho aberto do jogo já foi usado no EP59 (`projeto/ep59.js`).
- Coelho no colo (T1 a T4): conferir a pose de `animacao.s_holding` com o bicho nas duas mãos; o jogo põe o bicho vivo nas duas mãos (arm-vivo-horas).
- T0: `animacao.s_emoteno` só na cabeça e no braço esquerdo; o direito segura a faca parada.
- Contorno da Zona de Criação no chão: não há print do Zoneamento em `referencias/telas-do-jogo/`; com print, trocar por réplica.
- "Canto superior esquerdo" (T3) é texto do jogo (IGUI_DesignationZone_Info); completar o fato ani-zona-criacao.
- Sons a importar do jogo: `AnimalInWoodTrap` (T0) e `AnimalFeederAddWater` (T8).
- O corpo do zumbi da T10 não aparece da T11 em diante (43 dias depois).
- Aprovação pendente dos itens com `*`.
