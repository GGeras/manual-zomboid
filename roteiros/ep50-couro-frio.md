---
ep: 50
tema: Couro no frio
responsavel: bruno
status: aprovado
nicho: Couro
build: B42.22
fatos: [cou-secar, cou-estacoes, cou-secar-prazo, cou-secar-comodo, cou-secar-chuva, cou-secar-longe, cou-mochila, cou-jaqueta, cou-luvas-calca]
luz: solBaixo de inverno no pátio (azul frio, neve) contra o interior quente com a luz do cômodo acesa; sem a rede elétrica, o cômodo fica só com o lampião
acao: pendurar e amarrar o couro no suporte (s_takerack, s_tying)
destaque: nível A na fala 5 (RUA 0 °C NÃO SECA × CÔMODO 22 °C SECA, verde) e na fala 4 (10 °C = 28 DIAS, vermelho)
variacoes: movel.crafted_05_74, movel.crafted_05_108, movel.crafted_05_81 (os três tamanhos do suporte)
---

# EP50 — Couro no frio · ROTEIRO v4 (texto aprovado pelo Jose, 15/12/2026)

Formato: `canal/processo/17-roteiro-profissional.md` (receita do v1). v3 em `versoes/ep50-couro-frio-roteiro-v3.md`.

**Ideia-guia:** quem seca o couro é a temperatura do lugar, e você escolhe o lugar.
**Diferencial (o que muda o jogo):** com a energia da cidade ligada, todo cômodo fica a 22 °C. O couro que nunca secaria na neve seca dentro de casa em menos de uma semana. E gerador não aquece.
**Gancho:** "A zero grau, couro pendurado na rua não seca. Dentro de casa, pode secar em menos de uma semana."
**Virada (capa):** SEQUE O COURO DENTRO DE CASA (selo: RUA 0 °C = NUNCA).
**Regra prática:** suporte dentro da casa onde você mora.
**Diferença do EP39:** ele deu os prazos numa frase e disse que a chuva para a secagem. Aqui entram o lugar, a energia, o gerador, a distância e o que a chuva faz com os dias já contados.

**Lugar:** `fazenda` (pátio do couro) com neve e depois chuva, e um cômodo da `casaDentro` para o lado de dentro.
**Abertura:** `aberturaFogueira`, `OFF: 2.0`. **Elenco:** `PZ.SOBREVIVENTE`, sem mochila.

## Folha de takes
Modais em `Q.bloco`, entrando na palavra e saindo no início da fala seguinte.

| # | fala | take | câmera | transição | luz | objetos 3D | modal | som | fato |
|---|---|---|---|---|---|---|---|---|---|
| 0 | A zero grau, couro pendurado na rua não seca. Dentro de casa, pode secar em menos de uma semana. | pátio com neve: ele treme ao lado do couro (`s_shiver`); corte para o cômodo em "Dentro" | aberta do pátio → média no cômodo | corte (muda o lugar) | azul de inverno → quente | suporte médio, couro esticado | B `cel`: RUA 0 °C ✕ em "não seca"; CASA ✓ em "Dentro" | vento | cou-secar-prazo, cou-secar-comodo |
| 1 | Couro vira mochila, jaqueta e luva. Mas a pele tratada, que o jogo chama de couro curtido, sai molhada e ainda não serve. | pátio sem neve: couro molhado na mão (`s_holding`*) | média | corte (volta no tempo) | dia nublado | couro molhado na mão | C: Couro Médio (Bruto, Molhado) em "molhada" | pátio | cou-secar, cou-mochila, cou-jaqueta, cou-luvas-calca |
| 2 | Pra secar, pendure num suporte de secagem. São três tamanhos, um pra cada tamanho de couro. | pendura e amarra o couro (`s_takerack` → `s_tying`) | perto das mãos, depois abre para os três | mistura | dia nublado | suportes pequeno, médio e grande | B `cel`: PEQUENO · MÉDIO · GRANDE, um por vez | amarrar | cou-estacoes |
| 3 | Quem manda no tempo é a temperatura. Com vinte graus ou mais, seca em sete dias de jogo. | recua um passo e olha o couro; sem ação: ele só espera | chega devagar no couro | deslocamento | dia nublado | suporte, couro | B `barra`: 20 °C · 7 DIAS (verde, escala de 28) | pátio | cou-secar-prazo |
| 4 | Com dez graus, vinte e oito dias: metade do calor, quatro vezes a espera. E a zero grau, não seca. | a neve chega por corte em "zero"; ele se encolhe (`s_shiver`) | de cima do pátio, desce | corte (muda o clima) | azul de inverno | suporte, couro, neve | **A** `barra`: 10 °C · 28 DIAS contando 7→28; depois 0 °C ✕ (vermelho) | vento | cou-secar-prazo |
| 5 | Agora o truque: enquanto a cidade tem energia, todo cômodo fica a vinte e dois graus. Mesmo com neve lá fora. | no cômodo, ele amarra o couro no suporte (`s_tying`); neve na janela | aberta do cômodo | corte (muda o lugar) | interior, luz acesa | suporte médio, couro | **A** `cel`: RUA 0 °C ✕ × CÔMODO 22 °C ✓ em "vinte e dois" | vento abafado | cou-secar-comodo |
| 6 | Então monte o suporte dentro de casa. Lá, o couro seca em menos de sete dias, no verão ou no inverno. | toca o couro para conferir (`s_making`) | perto do couro | mistura | interior, luz acesa | suporte, couro | B `barra`: DENTRO DE CASA · MENOS DE 7 DIAS (verde) | interior | cou-secar-comodo |
| 7 | Quando a energia da cidade acaba, a casa esfria. E gerador não resolve: ele liga aparelho, mas não aquece o ar. | a luz apaga em "acaba"; ele treme (`s_shiver`) ao lado do lampião | média, abre até a porta e o gerador lá fora | mistura | só o lampião | lampião*, gerador* (fora da casa) | B `cel`: ENERGIA DA CIDADE 22 °C ✓ · GERADOR ✕ | luz cai; gerador | cou-secar-comodo |
| 8 | Mesmo assim, dentro ganha. Com zero grau na rua, o cômodo fica perto de dez. Demora, mas seca. | sem ação: de frente para o couro, a fala compara lugares | de lado, janela com neve ao fundo | mistura | lampião perto do couro | suporte, couro, lampião* | B `cel`: RUA 0 °C ✕ → CÔMODO ~10 °C ✓ | vento abafado | cou-secar-comodo, cou-secar-prazo |
| 9 | Lá fora ainda tem a chuva. Ela para a contagem, mas não apaga os dias que já passaram. | pátio na chuva: ele olha o couro encharcado; sem ação: nada a fazer na chuva | aberta, chega | corte (muda lugar e clima) | dia fechado | suporte, couro, chuva | B `barra`: 4 DIAS congelada, PARADO · NÃO PERDE (exemplo) | chuva | cou-secar-chuva |
| 10 | Só que o couro precisa perder essa água antes. A vinte graus, pode levar quase uma hora e meia de jogo pra voltar a contar. | a chuva parou; toca o couro (`s_making`) | perto do couro pingando | corte (passa o tempo) | sol baixo | suporte, couro | B `barra`: DEPOIS DA CHUVA · ATÉ 1 H 23 MIN, ícone Despertador | pingos | cou-secar-chuva |
| 11 | E um detalhe: os vinte e dois graus só valem com você por perto. Longe, o jogo usa a temperatura da rua. | ele sai andando do cômodo (`s_walk`); em "Longe", o couro sozinho | de cima, afasta | corte | interior → azul | suporte, couro | B `cel`: PERTO 22 °C ✓ · LONGE = RUA (âmbar) | porta, passos | cou-secar-longe |
| 12 | Resumindo: suporte dentro da casa onde você mora, e nada de deixar couro na neve. | de volta ao cômodo, ajeita o couro (`s_tying`) | média, abre | corte | interior, luz acesa | os três suportes | `frase`: SUPORTE DENTRO DE CASA ✓ | interior | cou-secar-comodo, cou-secar-longe |
| 13 | Manda pra quem pendura couro na neve. | de frente, joinha (`s_thumbsup`) | volta a ele | giro | interior, luz acesa | suporte, couro | sem modal: chamada | — | — |

**Blocos (`pausas`):** gancho 0 · temperatura 1–4 · lugar 5–8 · chuva 9–10 · distância e regra 11–13. 1,1 s entre blocos, 0,75 s dentro.

## Voz (ElevenLabs)
A zero grau, couro pendurado na rua não seca. Dentro de casa, pode secar em menos de uma semana.

Couro vira mochila, jaqueta e luva. Mas a pele tratada, que o jogo chama de couro curtido, sai molhada e ainda não serve. Pra secar, pendure num suporte de secagem. São três tamanhos, um pra cada tamanho de couro. Quem manda no tempo é a temperatura. Com vinte graus ou mais, seca em sete dias de jogo. Com dez graus, vinte e oito dias: metade do calor, quatro vezes a espera. E a zero grau, não seca.

Agora o truque: enquanto a cidade tem energia, todo cômodo fica a vinte e dois graus. Mesmo com neve lá fora. Então monte o suporte dentro de casa. Lá, o couro seca em menos de sete dias, no verão ou no inverno. Quando a energia da cidade acaba, a casa esfria. E gerador não resolve: ele liga aparelho, mas não aquece o ar. Mesmo assim, dentro ganha. Com zero grau na rua, o cômodo fica perto de dez. Demora, mas seca.

Lá fora ainda tem a chuva. Ela para a contagem, mas não apaga os dias que já passaram. Só que o couro precisa perder essa água antes. A vinte graus, pode levar quase uma hora e meia de jogo pra voltar a contar.

E um detalhe: os vinte e dois graus só valem com você por perto. Longe, o jogo usa a temperatura da rua. Resumindo: suporte dentro da casa onde você mora, e nada de deixar couro na neve. Manda pra quem pendura couro na neve.

## Cuidados com os fatos
- "Pode secar" no gancho: depende da energia da cidade, explicada na fala 5. A conta a 22 °C dá ~6,4 dias.
- "Perto de dez": com 0 °C na rua o cômodo vai de 8,8 °C (noite) a 13,2 °C (dia). Com frio maior, cai junto: não prometer que sempre seca.
- "Quase uma hora e meia" é o máximo, com o couro encharcado.
- O jogo usa dois nomes: Suporte para Secagem de Couro (construção) e Varal (móvel). Na tela, só o primeiro.
- Os "4 dias" da fala 9 são exemplo na modal, não regra.

## Precisa do ok do Jose
Já aprovado (15/12): texto, cômodo da `casaDentro`, neve e chuva no pátio da `fazenda`. Falta:
1. Itens `*` e os três suportes: existem no catálogo, sem aprovação registrada.
2. Não lançar colado no EP49 (dois vídeos de clima seguidos).

## Pendências
- `projeto/ep50.*` ainda é a montagem do roteiro v3 (7 falas): refazer cfg, js e ep.json.

## Ideias para outros vídeos
- Sem energia no inverno: lareira acesa a até 2 quadrados do suporte passa de 20 °C (`cou-secar-lareira`). Ficou fora porque não há lareira no catálogo.
