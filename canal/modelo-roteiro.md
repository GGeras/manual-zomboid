# Modelo de roteiro — decupagem

Copiar para `roteiros/epNN-tema.md`. Regras e campos: `canal/processo/17-roteiro-profissional.md` §4 e `canal/qualidade-de-take.md` (R1–R12).
O roteiro vai **inteiro** para o Bruno aprovar **antes de montar qualquer cena**. O óbvio vai escrito, com 1 linha de motivo.
Modelo antigo (35–45 s): `versoes/modelo-roteiro.v1.md`.

## Copiar daqui
```markdown
---
ep: NN
tema: <tema>
responsavel: <nome>
status: rascunho
nicho: <nicho de canal/cenarios-nichos.md>
build: B42.xx
fatos: [id, id]
luz: <horário, interior/exterior, fonte dominante>
acao: <ação-assinatura, pelo ID>
destaque: <modal de nível A e a cor>
variacoes: <2 a 4 ids do mesmo nicho, ou "nenhuma: motivo">
tomadas: aguardando
---

# EPNN — <título> · ROTEIRO v1

**Gancho:** "<1 frase>"
**Virada (capa):** <texto>
**Regra prática:** <1 frase no imperativo>

## Decupagem
### T0 · <nome curto>
| campo | decisão | motivo |
|---|---|---|
| fala | | |
| lugar | | |
| luz | | |
| roupa | | |
| mão | | |
| animação | | |
| animais | | |
| objetos | | |
| chão | | |
| câmera | | |
| transição | | |
| duração | | |
| som | | |
| modal | | |
| fato | | |

## Voz (ElevenLabs)
<um parágrafo por bloco>

## Cuidados
-

## Precisa do ok do Jose
-
```

## Como preencher
- Uma ficha `### T<n>` por fala, na ordem (`T0` = 1ª fala).
- Falas na escada didática fácil → médio → extra, com ponte em cada troca e termo explicado na 1ª vez (`canal/processo/17-roteiro-profissional.md` seção 2b). O título da ficha diz o degrau.
- ID entre crases, como no catálogo. Fora dele e achado no jogo: `jogo:<nome>`. Falta no jogo: `perguntar: <o que falta>`.
- Campo sem coisa nenhuma: `nenhum: <motivo>`, `vazia: <motivo>`, `sem ação: <motivo>`, `sem modal: <motivo>`. Nunca em branco.

## Exemplo preenchido (3 tomadas finais do EP55; as 11 em `roteiros/ep55-abate-relogio.md`)
### T3 · o dia vira noite
| campo | decisão | motivo |
|---|---|---|
| fala | Passou disso, cada hora tira um pouco. | a perda começa |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, visto do pátio inteiro | o corpo esquecido no gancho |
| luz | 15 h → 22 h; sol desce a oeste; branca → laranja → azul; sombra alonga e some; lampião acende a partir das 18 h 40 | sol, cor, sombra e lampião andam juntos |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: está esperando, sem trabalhar | nada na mão que não seja usado |
| animação | `animacao.s_idle` | parado junto do corpo: é a demora |
| animais | `animal.deer` pendurado, de lado, inteiro; vacas e galinhas ao redor | o mesmo corpo, horas depois |
| objetos | `objeto.lantern_hurricane` no chão ao lado do gancho | é a luz que o jogo teria ali |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | começa fechado no gancho e abre para o pátio e os cercados | passagem de tempo se vê no aberto |
| transição | corte (passa o tempo) | muda a hora |
| duração | 2,7 s | voz final |
| som | `som.ambiente_e_clima_ambientoutsidecricketsnight_ogg` | anoiteceu |
| modal | B · `barra` "DEPOIS DE 12 H": caindo, em "cada hora" | a barra muda de cor |
| fato | aba-tempo | perde a cada hora |

### T7 · atropelado na estrada
| campo | decisão | motivo |
|---|---|---|
| fala | E o atropelado? Metade dos pedaços, com carne bem pior. | outro jeito de matar |
| lugar | `cenario.estrada`, faixa com acostamento e mata | atropelamento é na pista |
| luz | 15 h 30; sol a oeste; um pouco mais fraca; sombra média | tarde, sem roubar a atenção |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | vazia: desceu do carro | nada na mão que não seja usado |
| animação | `animacao.s_idle` + `animacao.s_emoteshrug` em "bem pior" | não compensa |
| animais | `animal.doe` morta (`animacao.deer_dead`) na pista, de lado, inteira | a vítima à frente do carro |
| objetos | `veiculo.car_pickuptruckcrash_front` atravessada, `modelo.cardoor`, `movel.location_business_machinery_01_48` (pneu), `vegetacao.blood_floor`, `jogo:d_streetcracks_1_0`, marcas de frenagem | conta a batida sem fala |
| chão | asfalto com faixa; capim na beira | estrada rural |
| câmera | aberto na estrada → aproxima em "Metade" → fecha na corça e no personagem | mostra o lugar, depois o corpo |
| transição | corte (muda o lugar) | outra cena |
| duração | 4,2 s | voz final |
| som | `som.veiculos_vehiclecrash1_wav` na entrada | a batida |
| modal | A · `cel` "ATROPELADO": pedaços ½ + carne PIOR | a segunda perda |
| fato | aba-atropelado | metade e carne pior |

### T9 · construir o gancho
| campo | decisão | motivo |
|---|---|---|
| fala | O gancho: Carpintaria três, martelo, duas tábuas, dois pregos e um gancho grande. | a receita |
| lugar | `cenario.fazenda` + `cenario.patioAbate` (sem estrado), no gancho, no ponto da obra | construção aparece onde fica |
| luz | 10 h 30 fixa; sol a leste; branca; sombra média | mesma hora da tomada anterior |
| roupa | `jogo:Tshirt_HuntingCamo`, `jogo:Jacket_HuntingCamo`, `jogo:Trousers_HuntingCamo`, `jogo:Shoes_WorkBoots`, `jogo:Hat_BaseballCap_HuntingCamo` (cabelo de chapéu) | traje de caça: conta a atividade sem fala; o mesmo dia de trabalho |
| mão | `objeto.w_hammer` | é a ferramenta pedida |
| animação | `animacao.s_hammer` (a Build do jogo) → `animacao.s_thumbsup` quando fica pronto | constrói batendo na peça |
| animais | nenhum: o assunto é a obra | nada tira o olho do poste |
| objetos | fantasma verde do `jogo:crafted_04_120` que se firma; no chão 2 `objeto.plank`, `objeto.nails`, `objeto.largehook` | como o cursor de obra do jogo |
| chão | terra batida, folhas, capim alto e seco | área rural, sem piso de madeira |
| câmera | fechado, o poste inteiro com o braço | ilustra a construção |
| transição | corte | antes de o gancho existir |
| duração | 5,2 s | voz final |
| som | `som.casa_e_construcao_hammernail_wav` 4 vezes | cada martelada |
| modal | B · `Q.receita`: 2 tábuas + 2 pregos + 1 gancho grande; martelo e Carpintaria 3 | ingredientes e requisitos |
| fato | aba-gancho-receita | receita do jogo |
