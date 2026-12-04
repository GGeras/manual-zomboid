# Padrão de volume (Jose, 04/12)

Vale para todo vídeo. Aplicado sozinho no `projeto/pipeline/build.py` (etapa `audio`, constantes `VOL`).

| o quê | alvo | mínimo | máximo |
|---|---|---|---|
| Vídeo inteiro (integrado) | **-16 LUFS** | -17 | -15 |
| Trecho mais alto (janela de 3 s) | | | -12 LUFS |
| Pico verdadeiro | | | -1,5 dBTP |
| Voz (antes do ajuste final) | -20 LUFS | | |
| Música de fundo (antes do ajuste final) | **-33 LUFS** | -36 | -33 |

- Voz acima de tudo: a música fica pelo menos 13 LU abaixo dela, e abaixa mais um pouco quando a narração fala.
- Voz: o build mede e coloca no alvo. `vo_db` do manifesto não é mais usado.
- Música: `musica_lufs` fora da faixa é puxado para dentro dela.
- Fora do padrão: o build escreve `AVISO` na etapa `audio`.
- Antes (até o EP33): final -14 LUFS e música -30 LUFS. Vídeos entregues não mudam.
