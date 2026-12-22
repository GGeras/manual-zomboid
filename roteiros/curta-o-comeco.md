---
ep: curta-o-comeco
tema: O começo
responsavel: bruno
status: rascunho
camera: cinematografica
nicho: casa
---
# Curta "O começo" (v8, 22/12)

**Gancho (1º segundo):** a TV dá o plantão: "Um novo vírus se espalha rapidamente pelo país."
**Virada:** a TV apaga e volta com o AVISO para ficar em casa; no fim desliga sozinha.
**Fecho:** tela preta com "VOCÊ FICARIA EM CASA? Manda pra quem ficaria com você" e o logo do canal.
**Duração:** 71,4 s + 3 s de logo.
Tempos: planos e falas em segundos do vídeo; ações e estados em tempo de cena (`epocomeco.plano.json` `"tempo"` converte).

Cenário: **O começo** (Central > Sandbox, `projeto/assets/sandbox/ocomeco.cena.json`). Noite, casa. Sala com a luz da TV e uma luz ambiente fraca (nunca apagada); cozinha com a luz acesa.
Personagens: **Bruno** (moreno, bigode sem cavanhaque; calça preta, tênis preto, moletom azul) e **Geras** (calça cinza, tênis preto, moletom vermelho). Os dois de óculos de grau, armação quadrada.
Sons só do jogo (sem chuvisco nem tons sintetizados). A TV não tem texto na tela, exceto o **AVISO**: chuvisco cinza com "AVISO" em vermelho. Vozes provisórias: Bruno no Qwen3-TTS local (voz dele, `projeto/epocomeco.voz_bruno.py`, teste); Geras e TV no Piper (`epocomeco.voz.py`, rodar antes; ele regrava a voz do Bruno). Legenda no padrão de curta (`"legenda": {"estilo": "linha"}`): uma linha por vez, no tempo da voz medida, cada frase começa na pausa da fala. Regras de vídeo 3D de 15/12 aplicadas (passada medida, giro com os clipes do jogo, uma vinheta, último plano segura antes do preto, passos variados).

Planta (cena): sala x 4,5–9,5 (TV em 6,9/13,2 virada para o sofá em 7,0/16,0); cozinha x 9,5–15,5 (fogão no leste, mesa no meio); porta sala↔cozinha em x 9,5, z 11,5–12,5 (paredes no meio-ladrilho).

## Decupagem (tempo do vídeo, s)
| # | tempo | plano | ação | som |
|---|---|---|---|---|
| 1 | 0–2,2 | TV em 3/4 baixo, aproximando | plantão no ar | tv1 (0,3), geladeira, grilos |
| 2 | 2,2–4,4 | close do rosto deitado | abre os olhos e pisca | tv1 |
| 3 | 4,4–6,6 | lateral baixo | senta num tranco | sofá, suspiro |
| 4 | 6,6–12,0 | por trás da TV, aproximando no rosto | pensamento: a notícia piora | TV e casa abafadas |
| 5 | 12,0–14,2 | por cima do ombro | a TV fala dos sintomas | tv1 |
| 6 | 14,2–16,3 | close do outro lado | a causa não foi descoberta | tv1 termina |
| 7 | 16,3–20,3 | do lado da TV | chama o Geras | b1 |
| 8 | 20,3–23,5 | da porta | Geras vai do fogão à mesa | b1, passos |
| 9 | 23,5–29,5 | câmera baixa na mesa | pega a fatia em pinça, morde, solta | mordida |
| 10 | 29,5–33,9 | perfil do Bruno | volta à TV | b1 termina, mastigando |
| 11 | 33,9–42,9 | Geras de frente | responde | g1 |
| 12 | 42,9–50,4 | close 3/4 | responde e boceja | b2 |
| 13 | 50,4–52,6 | por trás do ombro | a TV apaga 2 s | clique, silêncio |
| 14 | 52,6–55,7 | TV, zoom rápido, câmera tomba | AVISO | clique, trovão, bipe do jogo, tv2 |
| 15 | 55,7–58,0 | pela porta | Geras trava e sai | tv2, passos |
| 16 | 58,0–62,5 | do canto da sala | Geras entra e para ao lado do sofá | tv2, cachorro, sirene |
| 17 | 62,5–64,7 | por cima do ombro | os dois se olham | coração |
| 18 | 64,7–71,4 | por trás dos dois, a câmera sobe | a TV desliga (67,2); preto e a pergunta | coração, sirene, logo |

## Falas
- TV (tv1): "Plantão. Um novo vírus se espalha rapidamente pelo país. Já são mais de doze mil casos em apenas três dias. Os primeiros sintomas são febre alta, tontura e confusão mental. As autoridades de saúde ainda não descobriram a causa do vírus."
- Bruno (b1): "Geras! Cê já viu as notícias? Lá vem eles com mais b.o. Já não basta essa putaria que tá no mundo, e agora vem um novo vírus. Só espero que não seja nada grave."
- Geras (g1, leve eco): "Te falar que nem vi, fi. Tô o dia inteiro no PC. Só saí agora pra bater uma larica e fumar o marvado."
- Bruno (b2): "PDC, mano. Acabei de acordar. Tava numa canseira absurda."
- TV (tv2): "Aviso. O governo pede que todos permaneçam em casa até que tudo seja resolvido. Até o momento não podemos divulgar mais informações, mas logo tudo estará sob controle."

## Regras de coerência
- Quem fala está em quadro, ou a voz continua sobre o próximo plano (corte no meio da frase só para mostrar quem ouve).
- Geras só entra em cena depois que é chamado; anda pela porta (x 9,5, z 11,5–12,5), nunca atravessa móvel ou parede; velocidade constante, curva suave.
- A fatia: na mesa → pinça (polegar e indicador na borda, a ponta para a frente) → boca (uma mordida: a ponta entra na boca, a fatia não cobre o rosto) → volta para a mesa, em outro lugar.
- Cenário: teto de madeira (piso de madeira do jogo, `floors_interior_tilesandwood_01_42`) na altura das paredes; Bruno deitado desliza 20 cm para os pés (a cabeça não entra no braço do sofá).
- Escalada: luz da TV mais fria → câmera mais perto → TV apaga → vermelho; o grave cresce até o fim.

## Composição (linguagem de cinema)
- **Ponto áureo / terços:** o rosto fica em .382/.618 da tela, com espaço do lado para onde a pessoa olha (campo `comp` do plano).
- **Primeiro plano:** braço do sofá (1), cabeça do Bruno escura contra a TV (3, 11, 13), mesa de centro (4), encosto da cadeira (12).
- **Moldura na moldura:** a porta da cozinha vista da sala escura (6 e 12): a cozinha quente e o Geras emoldurados.
- **Linhas que conduzem:** encosto do sofá (2), piso e tapete levando ao sofá no fim do 12.
- **Ângulo:** baixo na mesa (7: Geras maior); de cima no 14 (o olhar do Geras em pé sobre o Bruno); câmera inclinada no AVISO (11) e no fim (14).
- **Profundidade de campo:** a lente foca no alvo de cada plano; o primeiro plano (sofá, mesa, TV, nuca do Bruno, cadeira) sai desfocado e o fundo se afasta (`filtros3d.js`).
- **Pálpebras:** pintadas na textura do rosto (5 níveis), por baixo da lente; Bruno pisca no começo e de vez em quando, Geras pisca normal.

## Estados (filtro + câmera + som, campo `estados` do plano)
| estado | quando | imagem | câmera | som |
|---|---|---|---|---|
| sono | 0–6,6 | bordas desfocadas, cor fria e fraca | quase parada | casa abafada |
| fala | telejornal, cada fala | limpa; fundo desfocado isola quem fala | aproxima devagar (5, 9, 10, 13); a cabeça de quem fala segue a própria voz | a casa baixa 5 dB sob a voz; TV pelo alto-falante da TV |
| pensamento | 15–22,8 · 36–40,4 (leve) | bordas desfocam, cor some, vinheta, leve aberração | quase parada, aproximando | casa e voz da TV abafadas ("dentro da cabeça") |
| tensão | TV apagada · Geras vindo | sem cor, contraste | normal | silêncio (TV apagada); respiração ofegante |
| alerta | 59,3–64,5 | flash, aberração forte, pulso vermelho junto da luz do AVISO | corte com zoom rápido, câmera sacode e tomba | estrondo, bipes, zumbido no ouvido |
| choque | 69–fim | vinheta e aberração no ritmo do coração, sem cor | por trás dos dois, a TV desliga no fim | casa abafada, coração, sirene longe |

## Direção
Começa calmo (geladeira, grilos, TV baixa) e escala a cada notícia. Noite sombria, mas nunca apagada.

## Publicação
**Instagram:** O plantão dizia: fique em casa. 🧟 O que você faria no primeiro dia?
▪ Um vírus novo se espalhando ▪ A TV apaga ▪ E volta com um aviso
Você ficaria em casa? Salva e manda pra quem ficaria com você.
Tierlists e Comunidade no nosso site: link na bio. Canal de fã, sem ligação com a The Indie Stone.
#projectzomboid #zomboid #apocalipsezumbi #curta3d #pzbr

**TikTok:** A TV mandou ficar em casa. Você ficaria? #projectzomboid #zomboid #apocalipsezumbi #curta
Tierlists e comunidade: manualzomboid.site
Canal de fã, sem ligação com a The Indie Stone.

**YouTube:** Como começou o apocalipse: o primeiro aviso na TV (B42)
A TV apaga, volta com um aviso e ninguém sabe a causa. Você ficaria em casa? Inscreva-se. https://projectzomboid.com
Canal de fã, sem ligação com a The Indie Stone. #projectzomboid #zomboid #shorts

