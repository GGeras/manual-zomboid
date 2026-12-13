---
ep: ferro
tema: curta cinematográfico — mecânico num ferro-velho de beira de rodovia no deserto; o alarme do carro chama 3 zumbis, ele vence, e a câmera revela a horda que o alarme atraiu
responsavel: bruno
status: final
nicho: Mecânica e veículos
camera: cinematografica (mapa por cima, 3ª pessoa, 1ª pessoa e pelos olhos do zumbi)
fatos: []
abertura: nenhuma (curta, regra 9)
---

# Curta: "Ferro-velho"

Curta em 3D, ~64 s. Tom: calor, cansaço e pressa, depois pânico. Nenhum fato do jogo é dito.
**Mesmo mundo do curta "Helicóptero" (a cabana)** (Bruno, 13/12): fim da tarde do mesmo dia. Ele passou a tarde no ferro-velho arrumando o carro e
conseguiu a bateria; combinou de encontrar os outros (eles, no plural: mais gente esperando na cabana) na cabana da mata à noite, para irem juntos a
uma cidade pequena longe da metrópole. Ele nunca chega, pelo que este curta já mostra. A ironia: o helicóptero que ele acha que está longe é o que
passa sobre a cabana e puxa a horda lá. Rev. 8 (Bruno): o pensamento acontece AO MESMO TEMPO que ele arruma a bateria (ajoelhado, sem planos à parte); no fim, ele pega a bateria com as duas mãos e vai até o carro. Fim com respiro no último plano (o Bruno põe a imagem da cabana por cima).
Falas: pensamento de quem está cansado, aliviado e com pressa, sem frase de efeito (voz provisória Piper no rascunho; a definitiva, ElevenLabs).
Rev. 11 (Bruno): susto do alarme com fala ("Não... agora não!"); o 3º zumbi leva três golpes em cortes seguidos, mais sangue a cada golpe; volta cansada e preocupada até a bateria.

Rev. 16 (Bruno): legenda de 1 linha por vez, sincronizada, fonte maior; 00:40 de frente para o zumbi; distância maior nos 3 combates; 00:52–00:59 mais rápido.
Rev. 15 (Bruno): legenda refeita (cinema, por frase, assíncrona); vinheta única e mais leve, cor por ato e tremor nos golpes; revisão de som (abaixo).
Rev. 14 (Bruno): voz nova (Cambero); alarme baixa na subida final da câmera; postura reta andando para a luta (00:37–00:41).
Rev. 13 (Bruno): vozes definitivas do ElevenLabs; câmera dos 00:36 mais alta; transições entre os zumbis e a pegada da bateria lapidadas.
Rev. 12 (Bruno): lapidação — cortes da luta de perfil, zumbis parados desde o alarme que viram para o som, horda chegando e batendo no alambrado no fim; rodovia com faixa, rachaduras, carcaças queimadas e corpos.
Rev. 10 (Bruno): falas antes e depois da luta; a do helicóptero dá a entender que a cabana fica no meio de mata fechada, difícil de achar de cima.
**Tom do personagem:** mecânico velho do interior, grave e rouco, cansado; fala baixo e sem pressa, as reticências são respiro; seco, sem frase de efeito.
Provisória: Piper (`epferro.voz.py`, 2,6 semitons abaixo, peito, sem brilho, leve rouco). Definitiva (ElevenLabs, a escolher): voz brasileira madura e conversacional.
Carros (rev. 10): o do conserto é o Chevalier Nyala inteiro (só riscos e vidro trincado, `Veh_Damage1` do jogo); os da sucata enferrujados e amassados
(`Veh_Rust`/`Veh_Damage2`), alguns sem roda (o canto arria) com a roda, o disco, o capô, o escapamento ou as peças do motor no chão ao lado do carro de onde saíram.
Lugar: `cenario.sb_ferroVelhoCurta` (ok do Bruno, 13/12). Personagem: `personagem.mecanico` (curta, regra 17; ok do Bruno, 13/12).
Arquivos: `projeto/epferro.plano.json` (planos), `epferro.js` (mundo), `epferro.cfg.js`/`.html` (casca), `epferro.sfx.py` (trilha).

| # | tempo | câmera | o que acontece | som |
|---|---|---|---|---|
| 0 | 0–5 s | longe | o ferro-velho no fim de tarde (carcaças, pneus, sucata, carros bons); ele ajoelhado na bateria, no chão à frente do capô aberto | vento, pássaros, chave no metal |
| 1 | 5–9,5 s | lado | chave inglesa na mão, mexendo na bateria; a caixa de ferramentas ao lado | chave · "Consegui... essa bateria ainda tem carga." |
| 2 | 9,5–15 s | olhos | 1ª pessoa: as mãos com a chave e a bateria no chão; olha o carro de capô aberto (quase pronto) e volta para a bateria | "Dá pra chegar na cabana antes de escurecer. Tomara que eles já estejam lá." · rotor começa longe |
| 3 | 15–21,5 s | rosto (de baixo, céu atrás) | ajoelhado, ainda com a chave na bateria: um rotor ao longe; ergue os olhos para o céu, acompanha o som (o helicóptero não aparece, como no jogo), se tranquiliza e volta ao conserto | rotor longe e abafado · "Helicóptero... indo pra lá." · "Relaxa... naquele mato fechado, nem a gente acha a cabana direito." |
| 4 | 21,5–27 s | frente | levanta devagar, enxuga a testa | esforço, suspiro |
| 5 | 27–30 s | rosto | o alarme do carro dispara, faróis piscando; susto | "Não... agora não!" · alarme do jogo |
| 6 | 30–33 s | zumbi | pelos olhos de um zumbi que sai do meio das carcaças; ele, em guarda com a chave, encara o zumbi | gemidos, passos |
| 7 | 33–37,4 s | andando (1ª pessoa) | em guarda (uma mão), anda até o 1º zumbi vendo o próprio braço e a chave | "Vem... um de cada vez." · passos |
| 8 | 37,4–39,2 s | duelo (3/4) | golpe de uma mão no 1º, que recua e cai para o lado | golpe, pancada, corpo no chão |
| 9 | 39,2–42 s | ombro → duelo | anda até o 2º, que vem pela faixa oeste, e golpeia; o 3º entra pelo portão | passos, golpe, pancada |
| 10 | 42–46,3 s | zumbi → duelo → ombro do zumbi → duelo fechado | corre até o 3º e bate três vezes (o zumbi recua e volta a cada golpe; mais sangue a cada um); o 3º golpe derruba | corrida, 3 golpes, corpo no chão |
| 11 | 46,3–50,9 s | fixo | os três no chão, sangue no chão e na roupa; respira, olha em volta, preocupado, e volta cansado para a bateria | respiração · "Eram só três... ainda bem." · suspiro, passos |
| 12 | 50,9–66,5 s | longe (sobe em dois tempos) | ele se abaixa (52,9 s), enfia a chave no cinto, pega a bateria com as duas mãos e leva até a frente do carro (a câmera ainda baixa, a ação se lê); depois a câmera sobe com ele no centro: grupos de zumbis (tamanhos e passos diferentes) vêm de longe, de todos os lados, espalhados pelo deserto e pela rodovia; segura parado 4 s (respiro: a imagem da cabana entra por cima); preto | alarme do jogo, horda |

A virada: o alívio de serem só três; o alarme continua tocando e chama a horda.

## Revisão de som (rev. 15)
| tempo | som | problema | feito |
|---|---|---|---|
| 0–22 s | chave do jogo (`player_building_wrench`) | arquivos baixos (pico −18/−8 dBFS): a −20 dB sumiam embaixo do vento; o mesmo par 7 vezes igual; um aperto começava e ele levantava | +14/+7 dB, altura variada, o último aperto fecha (21,8 s) |
| 27–28 s | silêncio antes do alarme | queda de −18 para −29 LUFS | mantido: é o respiro antes do susto |
| 28–68 s | alarme do carro | 38 s a −10 dB, o som mais alto e repetitivo, por cima de falas e luta | entra a −9 (susto) e assenta 5 dB abaixo em 2,5 s; cai 16 dB na subida final |
| 30,0 s | respiração do susto | entrava 0,7 s antes do fim de "agora não!" | no fim da fala |
| 30–33 e 42–43,5 s | planos pelos olhos do zumbi | câmera andando sem passo nenhum | passo arrastado do zumbi do jogo, a cada 0,6 s |
| 31–38 s | pânico até o 1º golpe | nada marcava a tensão | coração do jogo (`heart.wav`), grave, acelera de 0,82 para 0,6 s |
| 38–46 s | 5 golpes | mesmo `PZ_HeadSmash` e mesmo `batSwing` 5 vezes | martelo pesado do B42 / `bathit` alternados, osso só no que mata, altura ±5% |
| 39, 42, 47 s | queda do corpo | `splat1` (molhado) sozinho | baque `zombieImpact` + splat baixo |
| falas | nível | todas no mesmo nível | ganho por fala: o grito +2,5 dB, o cansaço −1,5 dB |
| 57–66 s | subida final | vento constante | vento +4 dB lá em cima, enquanto o alarme se afasta |
| — | passos dele | grama (`PZ_grassFoot`) no chão de terra | mantido: o jogo não tem passo de terra/areia nos sons extraídos |

## Final (13/12)
Rascunho 16 aprovado pelo Bruno ("conseguimos!"). Final: 1080×1920 (máximo do Reels), 60 fps (`"fps": 60` no plano; render a 120 fps e mistura para 60),
`python cinema/pos.py epferro.plano.json` → `projeto/out/ferro-final.mp4`.

## Capa e publicação (13/12 — publicar só com o ok do Jose)

**Capa (v2, 13/12 — Bruno: fundo novo e leitura melhor):** `referencias/capas/finais/curta-ferro.jpg`. Fundo: a câmera alta da subida final (59,5 s)
re-renderizada em 1080×1920 (`projeto/capas/ferro/cena.mjs`, que também imprime onde cai a cabeça dele) e girada 180°: ele pequeno no meio do ferro-velho,
marcado por um anel vermelho, os três corpos em volta e a horda chegando por baixo, com brilho vermelho do alarme. Título com a fala dele: **ERAM SÓ / TRÊS...**
em Bahnschrift largura normal e negrito (antes condensada), contorno e sombra; "e o **alarme** ainda toca…" logo abaixo, sem itálico; "NOVO · CURTA EM 3D"
com menos espaço entre letras; logo no topo. Nada sobre o personagem nem sobre a horda.
Montagem: `projeto/capas/ferro/capa.html` → `node capas/capa1p/foto.mjs capas/ferro/capa.html saida.jpg`.
v1 (ele de costas no pôr do sol, cena dos 47,9 s): `referencias/capas/finais/versoes/curta-ferro-v1.jpg`, montagem `projeto/capas/ferro/capa-v1.html`.

**Horário:** 18h30 (terça ou quarta), mesmo horário nas 3 redes.

**YouTube Shorts**
- Título: `Consertando o carro no ferro-velho… e o alarme disparou | Curta 3D (B42)`
- Descrição:
  > Eram só três… ainda bem. Ele quase terminou o carro no ferro-velho da rodovia, mas o alarme disparou e não parou mais de tocar.
  > Curta em 3D feito com modelos e sons do próprio Project Zomboid (Build 42).
  > Se inscreve pra ver os próximos curtas.
  > Jogo: https://projectzomboid.com
  > Canal de fã, sem ligação com a The Indie Stone.
  > #projectzomboid #zomboid #curta3d #zumbi #shorts

**Instagram Reels**
> Ele venceu os três. O problema é que o alarme continuou tocando…
> ▪ fim de tarde num ferro-velho na beira da rodovia
> ▪ a bateria quase pronta pra voltar pra cabana antes de escurecer
> ▪ três zumbis e uma chave inglesa
> Curta em 3D com modelos e sons do próprio Project Zomboid (B42).
> E você: voltava pra bateria ou corria pro carro?
> Salva e manda pra quem joga com você.
> Canal de fã, sem ligação com a The Indie Stone.
> #projectzomboid #zomboid #pz #zumbi #curta3d #sobrevivencia #b42

**TikTok**
> Eram só três… mas o alarme não parou de tocar. Você voltava pra bateria ou corria? #projectzomboid #zomboid #zumbi #curta3d
