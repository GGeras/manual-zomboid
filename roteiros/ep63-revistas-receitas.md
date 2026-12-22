---
ep: 63
tema: Revistas que destravam receitas
responsavel: bruno
status: validado
nicho: Forja e metal
build: B42.22
fatos: [rec-travada, rec-aprende-fim, rec-mag-ferraria, rec-pregos, rec-nivel-continua, rec-revista-mao]
luz: começo da tarde (13 h 00 → 14 h 18), exterior coberto pela luz do sol de verão; brasa da forja como 2ª fonte
estacao: verão
acao: ler a revista e fabricar (`Read:book` → `TA:HammerMetalStanding`)
destaque: nível A em T0 (0 pregos, vermelho) e T5 (1 nível a menos, laranja)
variacoes: objeto.blacksmithanvil, objeto.smithinghammer, objeto.tongs, objeto.nails
tomadas: falas reescritas 22/12 (a revisar)
---

# EP63 — A revista vale um nível · ROTEIRO v1

**Gancho:** "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?"
**Virada (capa):** REVISTA VALE / 1 NÍVEL
**Regra prática:** leia a revista até o fim e guarde ela no inventário.
**Duração estimada:** 167 palavras ÷ 2,6 = 64 s de voz, mais cerca de 8 s de pausas = 72 s.

## Por que este ângulo
- **Já dito:** EP19 e EP58 (livro de habilidade), EP25 (leitura e humor), EP35 (a revista das conservas), EP36 e EP52 (armadilhas), EP40 (Pinça de Ferreiro, carvão e forjas), EP43 (revista da mochila, Pesquisar Receita). Nada disso volta como assunto.
- **Novo:** (1) receita travada explicada do zero; (2) largar a revista no meio perde tudo; (3) **a revista no inventário libera a receita aprendida com um nível a menos**.
- **Ordem da fala:** perda → por que (travada) → quem ensina → como ler → falta o nível → a revista resolve → passo a passo na forja → resumo → pergunta.
- Outras produções da B42 com receita travada ficam na legenda, para a voz ter uma receita-vitrine só.

## Curva de retenção
Segundos estimados, com a abertura "Noite na mata" em 0–2 s.

| s | o que prende |
|---|---|
| 2 | **gancho**: tem tudo e faz zero pregos |
| 9 | **resposta**: a receita vem travada |
| 16 | a revista ensina dezessete receitas |
| 25 | **problema**: parar no meio não ensina nada |
| 33 | **segundo bloqueio**: falta o nível |
| 41 | **VIRADA**: a revista vale um nível |
| 52 | **paga o gancho**: dez pregos com Ferraria zero |
| 62 | regra em uma frase |
| 68 | pergunta + envio |

## Identidade
| item | EP63 |
|---|---|
| paleta | terra quente, metal escuro e brasa; destaque laranja `#FF8A3D` |
| luz | sol alto de verão, sombra curta |
| câmera | alterna plano fechado nas mãos (revista, martelo) com médio de perfil |
| ação-assinatura | ler a revista e martelar o prego |
| objeto-símbolo | a revista: aparece na mão na T2, T3 e T5, e volta na T7 e na T8 |
| acessório | nenhum; roupa fixa |
| difere do vizinho | EP61 é estrada ao amanhecer com luta; EP62 é academia de manhã; EP64 é floresta com neblina. EP40 usou a mesma oficina para mostrar materiais: aqui o assunto é a leitura |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados` e no mapa `oficinaMetal.cena.json`.

| tipo | id | aprovado? | função |
|---|---|---|---|
| personagem | `personagem.sobrevivente` | sim | protagonista |
| cenário | `cenario.oficinaMetal`* | não | lugar do nicho Forja e metal |
| objeto | `objeto.magazine` | não * (importado 22/12) | revista (malha do jogo `Magazine.fbx`; aberta no chão: `objeto.magazineground`) |
| objeto | `objeto.blacksmithanvil` | sim | bigorna no toco (12, 8) |
| objeto | `objeto.smithinghammer`, `objeto.tongs` | sim | ferramentas da receita; no mapa há `hammerforged` (Martelo de Garra) e `metalworkingpliers`: trocar |
| objeto | `objeto.ironscrap`, `objeto.charcoal_ground`, `objeto.nails` | sim | entra e sai da receita |
| objeto | `objeto.ironingot` | sim | já no tampo da bancada |
| objeto | `objeto.headertool` | não * | Ferramenta de Encabeçamento sobre a bigorna |
| móvel | `movel.crafted_01_61`* | não * (importado 22/12) | Forja Primitiva em (10, 7), no lugar da forja do mapa; sprites do jogo `crafted_01_61` + `crafted_01_20` (de frente) ou `crafted_01_21` + `crafted_01_62` (de lado), 2 ladrilhos |
| móvel | `movel.furniture_shelving_01_26`*, `movel.location_business_machinery_01_16`* | não | prateleira, bancada |
| animação | `animacao.s_read`, `animacao.s_idlehammer_surface`, `animacao.s_lootmid` | sim | ler, forjar, pegar e pousar |
| animação | `animacao.s_emoteshrug`, `s_emoteundecided`, `s_emoteno`, `s_emoteyes`, `s_thumbsup`, `s_emotewavehi` | sim | reações |
| bicho | nenhum | — | oficina sem animal (regra do lugar) |
| efeito | `efeito.fire`, `efeito.luz_fogueira` | sim | brasa e luz da forja |
| som | `som.jogo_b42_player_crafting_smash_metal_dry_01_ogg`, `som.jogo_b42_player_crafting_smash_metal_stop_01_ogg`, `som.jogo_b42_player_reading_magazine_close_01_ogg`, `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg` | faltam | sons das ações no jogo |
| som | `som.jogo_b42_player_reading_book_open_01_ogg`*, `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | não | abrir e virar página |

## Modais
Nível A só em T0 e T7.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | zero | Q.bloco | TEM TUDO, FAZ ZERO: ferro, carvão, martelo → 0 | Item_IronScrap, Item_Charcoal, Item_SmithingHammer, Item_Nails | vermelho | A |
| 1 | lista | Q.bloco | FORJAR 10 PREGOS · TRAVADA · "Você não aprendeu esta receita." | Item_Nails | vermelho | B |
| 2 | dezessete | Q.bloco | QUEM ENSINA? Ferraria do Dia a Dia · 17 RECEITAS | Item_MagazineBlacksmith1 | laranja | B |
| 3 | meio · zero | Q.bloco (barra) | PAROU NO MEIO? barra que zera · RECOMEÇA DO ZERO | Item_MagazineBlacksmith1 | vermelho | B |
| 4 | um · zero | Q.bloco | FERRARIA: PEDE 1 · VOCÊ TEM 0 | Item_SmithingHammer | vermelho | B |
| 5 | um | Q.bloco | REVISTA NO INVENTÁRIO · 1 NÍVEL A MENOS · frase do jogo · NO ESCURO NÃO VALE | Item_MagazineBlacksmith1 | laranja | A |
| 6 | dois (ficha) · dez (número) | Q.receita | ×2 Carvão, ×1 Sucata de Ferro ↓ Pregos (10) | Item_Charcoal, Item_IronScrap, Item_Nails | verde | B |
| 7 | fim · guarde · pregos | Q.bloco (lista) | LEIA ATÉ O FIM · GUARDE A REVISTA · FAÇA OS PREGOS | Item_MagazineBlacksmith1, Item_Nails | verde | B |
| 8 | — | sem modal: pergunta | — | — | — | — |

## Decupagem
### T0 · gancho · tem tudo, faz zero pregos
| campo | decisão | motivo |
|---|---|---|
| fala | Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê? | perda concreta em cena; o "por quê" é respondido na T1 |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna de ferreiro no toco (12, 8), forja acesa ao lado (10, 7) | todos os itens da frase no mesmo quadro |
| luz | 13 h 00 → 13 h 03; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | começo da tarde da pauta |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | vazia no início; pega a Sucata de Ferro da bigorna (direita) e devolve | mostra que o material existe |
| animação | `Loot` em "ferro" → `Emote:shrug` em "zero" | pega o ferro e dá de ombros: o travamento sem palavra |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8); `objeto.charcoal_ground` (chao@8.2,8.4); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1) | o que a fala cita, na ordem do quadro |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | abre do alto na oficina inteira e desce até o médio na bigorna | lugar antes do assunto |
| transição | corte: da abertura para a oficina | corte com motivo (G4) |
| duração | 6,6 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a mão pega a sucata na bigorna) | som só com causa (S1) |
| modal | A · Q.bloco "TEM TUDO, FAZ ZERO": Sucata de Ferro + Carvão + Martelo de Ferreiro → Pregos 0 (vermelho) em "zero" | a perda na tela |
| fato | `rec-pregos` | a receita existe e os itens estão ali |

```tomada
{"fala": "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?", "lugar": "cenario.oficinaMetal:bigorna", "hora": [13.0, 13.05], "acoes": [{"acao": "Loot", "palavra": "ferro", "alvo": "sucata@12,8", "pega": {"item": "Base.IronScrap", "mao": "R"}}, {"acao": "Emote:shrug", "palavra": "zero", "alvo": "camera", "larga": {"item": "Base.IronScrap", "mao": "R", "onde": "bigorna@12,8"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "zero", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8"}, {"id": "objeto.charcoal_ground", "onde": "chao@8.2,8.4"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão pega a sucata na bigorna"}], "derivados": [], "fato": {"ids": ["rec-pregos"], "conta": "a receita existe e os itens estão ali"}, "transicao": {"tipo": "corte", "motivo": "da abertura para a oficina"}, "entra_de": "abertura", "exemplo": {"tipo": "causa", "partes": [{"palavra": "sucata", "onde": "cena", "ve": "ele pega a sucata da bigorna", "id": "objeto.ironscrap"}, {"palavra": "carvão", "onde": "cena", "ve": "a pilha de carvão ao lado da forja", "id": "objeto.charcoal_ground"}, {"palavra": "forja", "onde": "cena", "ve": "a forja acesa", "id": "movel.crafted_01_61"}, {"palavra": "zero", "onde": "modal", "ve": "Pregos: 0"}]}}
```

### T1 · fácil · por que não sai: receita travada
| campo | decisão | motivo |
|---|---|---|
| fala | Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu. | responde o "por quê" do gancho e explica "travada" |
| lugar | `cenario.oficinaMetal:bigorna` · mesmo ponto, 2 m para a frente da bigorna (12, 10) | continua na estação da receita |
| luz | 13 h 03 → 13 h 06; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | vazia: a receita não sai, não há o que segurar | sentido da fala |
| animação | `Emote:undecided` em "travada" → `Emote:no` em "não" | dúvida e depois negação, de frente (P14) |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1) | a estação parada atrás dele |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | médio, de frente, bigorna no terço esquerdo | rosto lê a negação |
| transição | corte: muda o enquadramento: do conjunto para ele | corte com motivo (G4) |
| duração | 6,8 s | palavras ÷ 2,6 + pausa |
| som | só o ambiente do lugar: nenhuma ação sonora na fala | som só com causa (S1) |
| modal | B · Q.bloco "FORJAR 10 PREGOS" (tag TRAVADA, vermelho): ícone Pregos · frase "Você não aprendeu esta receita." | texto real da tela de criação, em cartão (sem print) |
| fato | `rec-travada` | 345 das 965 receitas da tabela pedem aprender |

```tomada
{"fala": "Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [13.05, 13.1], "acoes": [{"acao": "Emote:undecided", "palavra": "travada", "alvo": "camera"}, {"acao": "Emote:no", "palavra": "não", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "lista", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [], "derivados": [{"numero": "10", "motivo": "nome da receita no jogo: Forjar 10 Pregos"}], "fato": {"ids": ["rec-travada"], "conta": "345 das 965 receitas da tabela pedem aprender"}, "transicao": {"tipo": "corte", "motivo": "muda o enquadramento: do conjunto para ele"}, "entra_de": "corte", "exemplo": {"tipo": "termo", "partes": [{"palavra": "travada", "onde": "animacao", "ve": "ele olha a bigorna e fica na dúvida"}, {"palavra": "lista", "onde": "modal", "ve": "Forjar 10 Pregos na lista, com a tag TRAVADA"}, {"palavra": "aprendeu", "onde": "animacao", "ve": "ele nega com a cabeça"}]}}
```

### T2 · fácil · a revista que ensina
| campo | decisão | motivo |
|---|---|---|
| fala | Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal. | diz quem ensina, quanto ensina e explica Ferraria |
| lugar | `cenario.oficinaMetal:prateleira` · prateleiras de metal da parede de fundo (17, 3 e 19, 3) | de onde sai a revista |
| luz | 13 h 09 → 13 h 12; sol alto de verão, céu limpo, sombra curta | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a revista da prateleira (esquerda) | o objeto-símbolo entra |
| animação | `Loot` em "revista" → `Emote:yes` em "habilidade" | pega a revista e confirma |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `objeto.magazine`* (prateleira@17.3,3); `movel.furniture_shelving_01_26`* (parede@17,3) | só a revista citada |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | do alto, de 3/4: prateleira inteira e ele de perfil pegando a revista | ação de perfil (P13) |
| transição | corte: muda de lugar: prateleira | corte com motivo (G4) |
| duração | 7,9 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a mão tira a revista da prateleira) | som só com causa (S1) |
| modal | B · Q.bloco "QUEM ENSINA?": ícone da revista · "Ferraria do Dia a Dia" · 17 RECEITAS (laranja) em "dezessete" | nome e número no momento da voz |
| fato | `rec-mag-ferraria` | LearnedRecipes de Base.SmithingMag1 = 17 |

```tomada
{"fala": "Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.", "lugar": "cenario.oficinaMetal:prateleira", "hora": [13.15, 13.2], "acoes": [{"acao": "Loot", "palavra": "revista", "alvo": "revista@17.3,3", "pega": {"item": "Base.SmithingMag1", "mao": "L"}}, {"acao": "Emote:yes", "palavra": "habilidade", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "dezessete", "numeros": ["17"], "nivel": "B"}], "objetos": [{"id": "objeto.magazine", "onde": "prateleira@17.3,3"}, {"id": "movel.furniture_shelving_01_26", "onde": "parede@17,3"}], "fontes": [], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão tira a revista da prateleira"}], "derivados": [], "fato": {"ids": ["rec-mag-ferraria"], "conta": "LearnedRecipes de Base.SmithingMag1 = 17"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: prateleira"}, "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "revista", "onde": "cena", "ve": "ele tira a revista da prateleira", "id": "objeto.magazine"}, {"palavra": "dezessete", "onde": "modal", "ve": "17 RECEITAS"}, {"palavra": "habilidade", "onde": "animacao", "ve": "ele confirma com a revista na mão"}]}, "termos": [{"termo": "Ferraria", "explica": "a habilidade de forjar metal", "mostra": "Base.SmithingMag1"}]}
```

### T3 · médio · largou no meio, não aprende
| campo | decisão | motivo |
|---|---|---|
| fala | Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero. | o primeiro problema: situação, consequência e o que acontece depois |
| lugar | `cenario.oficinaMetal:bancada` · mesma bancada, ponta oposta (9, 3) | continua lendo |
| luz | 13 h 21 → 13 h 24; sol alto de verão, céu limpo, sombra curta | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | revista na esquerda | continua da T3 |
| animação | `Read:book` → `Emote:no` em "nada" | lê, para no meio e nega |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.location_business_machinery_01_16`* (parede@9,3); `objeto.ironingot` (bancada@9.2,3.05) | bancada de metal |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | médio de lado; aproxima no "nada" | mudou de plano fechado para médio (G2) |
| transição | corte: muda de lugar: bancada | corte com motivo (G4) |
| duração | 8,1 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* (ele vira a página antes de largar) | som só com causa (S1) |
| modal | B · Q.bloco "PAROU NO MEIO?": barra de leitura cheia até a metade (vermelha) em "meio", que zera em "zero"; frase "RECOMEÇA DO ZERO" | mostra o progresso perdido (barra sem escala) |
| fato | `rec-aprende-fim` | só complete() chama ReadLiterature; revista não guarda página |

```tomada
{"fala": "Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.", "lugar": "cenario.oficinaMetal:bancada", "hora": [13.35, 13.4], "acoes": [{"acao": "Read:book", "de": 0, "alvo": "revista na mão esquerda"}, {"acao": "Emote:no", "palavra": "nada", "alvo": "camera"}], "maos_inicio": {"R": null, "L": "Base.SmithingMag1"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "meio", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.location_business_machinery_01_16", "onde": "parede@9,3"}, {"id": "objeto.ironingot", "onde": "bancada@9.2,3.05"}], "fontes": [], "sons": [{"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "ele vira a página antes de largar"}], "derivados": [], "fato": {"ids": ["rec-aprende-fim"], "conta": "só complete() chama ReadLiterature; revista não guarda página"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: bancada"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "fim", "onde": "animacao", "ve": "ele lê a revista"}, {"palavra": "meio", "onde": "modal", "ve": "a barra de leitura para na metade"}, {"palavra": "nada", "onde": "animacao", "ve": "ele para de ler e nega"}, {"palavra": "zero", "onde": "modal", "ve": "a barra volta para o zero"}]}}
```

### T4 · médio · ainda falta o nível
| campo | decisão | motivo |
|---|---|---|
| fala | Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero. | segundo bloqueio: leu e mesmo assim falta nível |
| lugar | `cenario.oficinaMetal:bigorna` · de volta à bigorna (12, 8) | tentar de novo |
| luz | 13 h 42 → 13 h 45; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | pega a Pinça de Ferreiro (esquerda) e devolve | vai forjar e para |
| animação | `Loot` em "prego" → `Emote:undecided` em "zero" | começa e trava |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1) | a estação da receita |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | do alto, de perfil: bigorna, itens e forja acesa no mesmo quadro | plano diferente da T0 |
| transição | corte: terminou de ler e voltou à bigorna | corte com motivo (G4) |
| duração | 7,3 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a mão pega a pinça) | som só com causa (S1) |
| modal | B · Q.bloco "FERRARIA": PEDE 1 em "um" · VOCÊ TEM 0 (vermelho) em "zero" | comparação sem símbolo |
| fato | `rec-pregos`, `rec-nivel-continua` | SkillRequired = Blacksmith:1 |

```tomada
{"fala": "Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [13.7, 13.75], "acoes": [{"acao": "Loot", "palavra": "prego", "alvo": "pinca@11.8,8.1", "pega": {"item": "Base.Tongs", "mao": "L"}}, {"acao": "Emote:undecided", "palavra": "zero", "alvo": "camera", "larga": {"item": "Base.Tongs", "mao": "L", "onde": "bigorna@11.8,8.1"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "um", "numeros": ["1", "0"], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão pega a pinça"}], "derivados": [], "fato": {"ids": ["rec-pregos", "rec-nivel-continua"], "conta": "SkillRequired = Blacksmith:1"}, "transicao": {"tipo": "corte", "motivo": "terminou de ler e voltou à bigorna"}, "entra_de": "corte (leu até o fim e deixou a revista na bancada)", "passagem": "terminou de ler: dez minutos de jogo", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "prego", "onde": "animacao", "ve": "ele pega a pinça para forjar"}, {"palavra": "um", "onde": "modal", "ve": "PEDE 1"}, {"palavra": "zero", "onde": "modal", "ve": "VOCÊ TEM 0"}]}, "termos": []}
```

### T5 · extra · a revista vale um nível
| campo | decisão | motivo |
|---|---|---|
| fala | A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro. | responde o bloqueio do nível; virada e texto da capa |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8) | onde a regra aparece |
| luz | 13 h 57 → 14 h 00; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | claro: no escuro a ajuda não vale |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | revista na esquerda; guarda no inventário e pega o Martelo de Ferreiro (direita) | a revista vai junto; a pinça ele pega no corte |
| animação | `Emote:no` em "Não" → `Emote:yes` em "inventário" → `Loot` em "receita" | não jogar fora, guardar, armar a mão |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1); `objeto.magazine`* (mão e depois inventário) | tudo que a próxima ação usa |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | segue a mão: da revista, que vai para o inventário, até o martelo na bigorna | o objeto-símbolo no plano da virada; plano diferente da T8 |
| transição | corte: muda de lugar e de assunto | corte com motivo (G4) |
| duração | 11,3 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_reading_magazine_close_01_ogg`* (ele fecha e guarda a revista) | som só com causa (S1) |
| modal | A · Q.bloco "REVISTA NO INVENTÁRIO" (laranja): ícone da revista · "1 NÍVEL A MENOS" · frase do jogo "Pode ser feita porque há uma receita legível no inventário." · linha "NO ESCURO NÃO VALE" | a informação mais forte do vídeo |
| fato | `rec-revista-mao` | nível pedido − nível atual = 1 |

```tomada
{"fala": "A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [13.95, 14.0], "acoes": [{"acao": "Emote:no", "palavra": "Não", "alvo": "camera"}, {"acao": "Emote:yes", "palavra": "inventário", "alvo": "camera", "larga": {"item": "Base.SmithingMag1", "mao": "L", "onde": "inventário (guardada na jaqueta, como no jogo)"}}, {"acao": "Loot", "palavra": "receita", "alvo": "martelo@12.3,8", "pega": {"item": "Base.SmithingHammer", "mao": "R"}}], "maos_inicio": {"R": null, "L": "Base.SmithingMag1"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "um", "numeros": ["1"], "nivel": "A"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}, {"id": "objeto.magazine", "onde": "mão e depois inventário"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_reading_magazine_close_01_ogg", "causa": "ele fecha e guarda a revista"}], "derivados": [], "fato": {"ids": ["rec-revista-mao"], "conta": "nível pedido − nível atual = 1"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar e de assunto"}, "entra_de": "corte (pegou a revista de volta na bancada)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Não", "onde": "animacao", "ve": "ele nega com a revista na mão"}, {"palavra": "inventário", "onde": "animacao", "ve": "ele guarda a revista"}, {"palavra": "receita", "onde": "animacao", "ve": "ele pega o martelo da receita"}, {"palavra": "um", "onde": "modal", "ve": "1 NÍVEL A MENOS"}]}}
```

### T6 · extra · os dez pregos
| campo | decisão | motivo |
|---|---|---|
| fala | Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos. | o que fazer, passo a passo: onde, com o que, quanto sai |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8) | a receita-vitrine |
| luz | 14 h 06 → 14 h 09; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | Martelo de Ferreiro (direita) e Pinça de Ferreiro (esquerda) | ferramentas da receita, ficam com ele |
| animação | `TA:HammerMetalStanding` → `Emote:yes` em "pregos" | ação do jogo desta receita (timedAction); quando os pregos surgem ele se surpreende (olhos abertos, cabeça para trás) e confirma |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8); `objeto.charcoal_ground` (chao@8.2,8.4); `objeto.headertool`* (bigorna@12.1,8.2); `objeto.nails` (bigorna@12.2,8) | entra sucata, sai prego |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | fechado de perfil no martelo e na bigorna | ação de perfil, batida visível |
| transição | corte: passa um instante: começa a martelar | corte com motivo (G4) |
| duração | 10,0 s | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_crafting_smash_metal_dry_01_ogg`* (cada batida do martelo na bigorna); `som.jogo_b42_player_crafting_smash_metal_stop_01_ogg`* (fim da receita: surgem os pregos) | som só com causa (S1) |
| modal | B · Q.receita lateral: ×2 Carvão, ×1 Sucata de Ferro ↓ Pregos (requisitos "MARTELO + PINÇA", "ENCABEÇAMENTO", "COM A REVISTA"); número 10 em "dez" (verde) | receita na ficha, resultado na palavra; 2, 1 e 10 na tela |
| fato | `rec-pregos`, `rec-revista-mao` | 2 carvões + 1 sucata = 10 pregos |

```tomada
{"fala": "Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [14.1, 14.15], "acoes": [{"acao": "TA:HammerMetalStanding", "de": 0, "alvo": "bigorna@12,8"}, {"acao": "Emote:yes", "palavra": "pregos", "alvo": "pregos@12.2,8"}], "maos_inicio": {"R": "Base.SmithingHammer", "L": "Base.Tongs"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dez", "numeros": ["2", "1", "10"], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8"}, {"id": "objeto.charcoal_ground", "onde": "chao@8.2,8.4"}, {"id": "objeto.headertool", "onde": "bigorna@12.1,8.2"}, {"id": "objeto.nails", "onde": "bigorna@12.2,8", "estado": "surge em \"saem\", no fim da ação"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_crafting_smash_metal_dry_01_ogg", "causa": "cada batida do martelo na bigorna"}, {"id": "som.jogo_b42_player_crafting_smash_metal_stop_01_ogg", "causa": "fim da receita: surgem os pregos"}], "derivados": [], "fato": {"ids": ["rec-pregos", "rec-revista-mao"], "conta": "2 carvões + 1 sucata = 10 pregos"}, "transicao": {"tipo": "corte", "motivo": "passa um instante: começa a martelar"}, "entra_de": "corte (pegou a pinça da bigorna)", "ficha": {"palavra": "dois", "item": "Base.Nails"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "carvões", "onde": "cena", "ve": "o carvão que a receita gasta", "id": "objeto.charcoal_ground"}, {"palavra": "sucata", "onde": "cena", "ve": "a sucata na bigorna, sob o martelo", "id": "objeto.ironscrap"}, {"palavra": "dez", "onde": "modal", "ve": "Pregos: 10"}, {"palavra": "pregos", "onde": "cena", "ve": "os pregos surgem na bigorna", "id": "objeto.nails"}]}}
```

### T7 · fecho · regra que paga o gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: leia a revista até o fim, guarde com você e faça seus pregos. | regra no imperativo; "pregos" volta do gancho |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8), com os dez pregos em cima | o resultado ao lado dele |
| luz | 14 h 12 → 14 h 15; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | continuidade |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | revista na direita; a esquerda faz o joinha | tirou do inventário: o símbolo volta |
| animação | `Emote:thumbsup` em "guarde" | confirma a regra |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.nails` (bigorna@12.2,8); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1); `objeto.magazine`* (mão direita) | o resultado no fundo |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | médio, de frente, pregos na bigorna no terço esquerdo | rosto, revista e resultado no mesmo plano |
| transição | corte: pousou as ferramentas e tirou a revista | corte com motivo (G4) |
| duração | 5,9 s | palavras ÷ 2,6 + pausa |
| som | só o ambiente do lugar: nenhuma ação sonora na fala | som só com causa (S1) |
| modal | B · Q.bloco (lista) "LEIA ATÉ O FIM" em "fim" · "GUARDE A REVISTA" em "guarde" · "FAÇA OS PREGOS" em "pregos" | regra prática escrita, um passo por palavra |
| fato | `rec-aprende-fim`, `rec-revista-mao`, `rec-pregos` | resumo |

```tomada
{"fala": "Resumindo: leia a revista até o fim, guarde com você e faça seus pregos.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [14.2, 14.25], "acoes": [{"acao": "Emote:thumbsup", "palavra": "guarde", "alvo": "camera"}], "maos_inicio": {"R": "Base.SmithingMag1", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "fim", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.nails", "onde": "bigorna@12.2,8"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}, {"id": "objeto.magazine", "onde": "mão direita"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [], "derivados": [], "fato": {"ids": ["rec-aprende-fim", "rec-revista-mao", "rec-pregos"], "conta": "resumo"}, "transicao": {"tipo": "corte", "motivo": "pousou as ferramentas e tirou a revista"}, "entra_de": "corte (pousou martelo e pinça na bigorna e tirou a revista do inventário)", "exemplo": {"tipo": "recap", "partes": [{"palavra": "fim", "onde": "modal", "ve": "LEIA ATÉ O FIM"}, {"palavra": "guarde", "onde": "modal", "ve": "GUARDE A REVISTA, com o joinha dele"}, {"palavra": "pregos", "onde": "cena", "ve": "os dez pregos na bigorna", "id": "objeto.nails"}]}}
```

### T8 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Qual receita travou para você? Manda pra quem joga revista fora. | pergunta fácil e envio |
| lugar | `cenario.oficinaMetal:patio` · frente da oficina (11, 12), forja e bancadas atrás | a oficina inteira no plano final |
| luz | 14 h 15 → 14 h 18; sol alto de verão, céu limpo, sombra curta; brasa da forja ao fundo | fim da janela de hora |
| roupa | `personagem.sobrevivente` (jaqueta verde, camiseta clara, jeans, bota marrom), sem mochila | roupa fixa das dicas (P20) |
| mão | revista na direita; a esquerda faz a dúvida e o aceno | continua da T9 |
| animação | `Emote:undecided` em "Qual" → `Emote:wavehi` em "Manda" | pergunta e se despede |
| animais | nenhum: o assunto é o item na mão | nada tira o olho da ação |
| objetos | `movel.crafted_01_61`* (forja@10,7); `objeto.blacksmithanvil` (toco@12,8); `objeto.nails` (bigorna@12.2,8); `objeto.smithinghammer` (bigorna@12.3,8); `objeto.tongs` (bigorna@11.8,8.1); `objeto.magazine`* (mão direita) | o resultado no fundo |
| chão | terra batida com lajes de pedra sob a forja | o do mapa |
| câmera | médio de frente; sobe no fim e segura 1 s | último plano sobe (G6) |
| transição | corte: muda de lugar: frente da oficina | corte com motivo (G4) |
| duração | 4,9 s | palavras ÷ 2,6 + pausa |
| som | só o ambiente do lugar: nenhuma ação sonora na fala | som só com causa (S1) |
| modal | sem modal: pergunta ao público, sem dado novo | tela limpa para o comentário |
| fato | nenhum: fala sem dado do jogo | pergunta |

```tomada
{"fala": "Qual receita travou para você? Manda pra quem joga revista fora.", "lugar": "cenario.oficinaMetal:patio", "hora": [14.25, 14.3], "acoes": [{"acao": "Emote:undecided", "palavra": "Qual", "alvo": "camera"}, {"acao": "Emote:wavehi", "palavra": "Manda", "alvo": "camera"}], "maos_inicio": {"R": "Base.SmithingMag1", "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@10,7", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.nails", "onde": "bigorna@12.2,8"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12.3,8"}, {"id": "objeto.tongs", "onde": "bigorna@11.8,8.1"}, {"id": "objeto.magazine", "onde": "mão direita"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [], "derivados": [], "fato": {"ids": [], "conta": "pergunta"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: frente da oficina"}, "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "receita", "onde": "animacao", "ve": "ele fica na dúvida, de frente"}, {"palavra": "revista", "onde": "cena", "ve": "a revista que ele guardou, na mão", "id": "Base.SmithingMag1"}]}}
```

## Voz (ElevenLabs)
Pausas: 1,2 s entre degraus, 0,8 s dentro. Provisória primeiro; ElevenLabs só com o ok do Bruno.

[curioso] Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?

[calmo] Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.
Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.

[sério] Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.
Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero.

[confiante] A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro.
Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos.

[animado] Resumindo: leia a revista até o fim, guarde com você e faça seus pregos.
Qual receita travou para você? Manda pra quem joga revista fora.

## Capa
- **Título (2 linhas):** REVISTA VALE / 1 NÍVEL
- **Pose:** ele de 3/4 na bigorna, revista aberta erguida na mão esquerda, martelo na direita, olhar para a revista.
- **Item na mão:** revista (`objeto.magazine`) e `objeto.smithinghammer`.
- **Ícones:** Item_MagazineBlacksmith1, Item_Nails, Item_SmithingHammer.
- **Chip:** FERRARIA 0 → 10 PREGOS. Grupo EVOLUÇÃO `#FFD166`, 3º degrau (o mais alto). Só no render final.

## Textos por rede
**Instagram**
Você tem ferro, carvão e forja. E faz zero pregos.
▪ Receita travada aparece na lista, e a revista ensina
▪ Largou a leitura no meio? Recomeça do zero
▪ Revista no inventário: receita aprendida com 1 nível a menos
▪ Tem revista para conserva, armadilha, gerador e forja
Qual receita travou seu jogo?
Salva e manda pra quem joga com você.
Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia

**TikTok**
Leu a revista e jogou fora? Ela ainda vale um nível no Project Zomboid. Qual receita travou seu jogo? #projectzomboid #zomboid #pzdicas #build42

**YouTube**
Título: Como destravar receitas com revistas (B42) | Project Zomboid
Descrição: Receita travada, revista lida até o fim e o truque da revista no inventário: um nível a menos na B42.22. Canal de fã, não oficial. #projectzomboid #zomboid #shorts

## Ideias para outros vídeos
- **Livro × revista:** o livro multiplica a XP, a revista ensina a receita (cortado deste).
- **Pesquisar Receita:** segure um prego pronto e aprenda a receita sem revista (nível menor que o da receita; precisa de luz).
- **As 62 receitas que nenhum nível ensina** (só revista, profissão, traço ou pesquisa).
- **Qual revista procurar primeiro:** Como Usar Geradores, conservas, armadilhas, forja.
- **Onde achar a revista de Ferraria:** caixa de ferraria pesa mais que estante de casa.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Forja Primitiva: criar pelos sprites do jogo (`entity_forge_i.txt`) e pôr na cena no lugar da forja do mapa. Ocupa 2 ladrilhos: conferir a passagem até a bigorna. Não confirmado se o jogo desenha brasa nela.
- Malha da revista (`Magazine.fbx`, `MagazineOpen.fbx`) e da Ferramenta de Encabeçamento: adicionar pelo pipeline.
- A receita também pede a Ferramenta de Encabeçamento (fica com você). A voz cita na T6. Ela também é forjada com receita da mesma revista, Ferraria 1.
- Trocar no mapa martelo e alicate junto da bigorna pelos da receita.
- Surpresa no rosto (T6) é expressão além do jogo: não há clipe próprio.
