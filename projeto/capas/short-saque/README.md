# Short que divulga o longo do Saque (quiz de 3 perguntas, ~40 s)

Cenas do longo em 9:16 (`../../longo-saque-short.html`, 720×1280) e voz real já gravada (`audio/longo-saque/narracao.mp3`), sem ElevenLabs.
Ordem: `plan.py` (cortes) → `cap.mjs ini fim` (quadros) → `ov.mjs` (perguntas) → `aud.py` (som) → ffmpeg
(`eq=gamma=1.15` + overlay, 30 fps). Scripts da prévia na nuvem: usam `/tmp/short` e `/home/user/manual-zomboid`;
o Q3 (quadros 846–1055) usa dois trechos: 210,75–212,35 e 213,9–216,3 s do longo (o agachar entre eles entregava a resposta).
