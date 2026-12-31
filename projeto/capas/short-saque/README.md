# Short que divulga o longo do Saque (quiz de 3 perguntas)

Cenas do longo em 9:16 (`../../longo-saque-short.html`, 720×1280) e a voz real dele (`audio/longo-saque/narracao.mp3`), sem ElevenLabs.

## v2/v3 (atual é a v3, 26,5 s)
`v2_plan.py` (cortes presos à fala do longo; voz a 1,12×) → `v2_quadros.mjs ini fim` → `v2_monta.mjs` (gancho, cartões,
gráficos, transições) → `v2_som.py` → `sh v2_junta.sh`. Saídas em `/tmp/short2`.

## v1 (~40 s)
`plan.py`, `cap.mjs`, `ov.mjs`, `aud.py`: feitos sobre os tempos antigos da voz (antes do v15.2 do longo).
