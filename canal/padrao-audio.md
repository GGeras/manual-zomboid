# Padrão de volume (Jose, 04/12)

Vale para todo vídeo. Aplicado sozinho no `projeto/pipeline/build.py` (etapa `audio`, constantes `VOL`).

| o quê | alvo | mínimo | máximo |
|---|---|---|---|
| Vídeo inteiro (integrado) | **-16 LUFS** | -17 | -15 |
| Trecho (janela de 3 s) | | -24 LUFS (fora de silêncio proposital) | -12 LUFS |
| Falas entre si | mesmo nível | -2 LU | +2 LU |
| Pico verdadeiro | | | -1,5 dBTP |
| Voz (antes do ajuste final) | -20 LUFS | | |
| Abertura `aberturaFogueira` (antes do ajuste final) | **-24 LUFS** (4 LU abaixo da voz) | | |
| Música de fundo (antes do ajuste final) | **-33 LUFS** | -36 | -33 |

- Voz acima de tudo: a música fica pelo menos 13 LU abaixo dela, e abaixa mais um pouco quando a narração fala.
- **Vídeo longo 16:9** (25/12): narração já em -16 e música do jogo em -33 sem abaixar na fala (17 LU abaixo). Regras de som: `canal/longo/cena-camera-ambiente.md` LS.
- **Sem abertura do EP67 em diante** (Bruno, 25/12): a voz entra no quadro 0 e nenhum som de entrada toca. A linha da abertura na tabela vale só até o EP66.
- Abertura (Bruno, 14/12): entrava sem nivelar, ~3,5 LU acima da voz, e o começo da fala soava fraco; o build agora mede o som da abertura e põe 4 LU abaixo da voz.
- Voz: o build mede e coloca no alvo. `vo_db` do manifesto não é mais usado.
- Música: `musica_lufs` fora da faixa é puxado para dentro dela.
- Fora do padrão: o build escreve `AVISO` na etapa `audio`.
- Conferir o vídeo pronto (volume e brilho): `python ferramentas/medir_video.py <video.mp4> [--ignorar-fim N]` (Bruno, 13/12).
- Antes (até o EP33): final -14 LUFS e música -30 LUFS. Vídeos entregues não mudam.
