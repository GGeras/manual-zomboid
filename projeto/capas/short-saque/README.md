# Short que divulga o longo do Saque (quiz de 3 perguntas)

Cenas do longo em 9:16 (`../../longo-saque-short.html` 720×1280; `-final.html` 1080×1920).

## v4 (atual, 32,6 s): voz própria
- Texto em `falas.txt`, tempos das palavras em `falas.json` (ElevenLabs Tygas, 31/12, SIM do Klistro).
- `falas.mp3` está no git (LFS); cópia em `project-files/longo-saque/short-saque-falas-tygas.mp3`.
- `v2_plan.py` → `v2_quadros.mjs ini fim` → `v2_monta.mjs` → `v2_som.py` → `sh v2_junta.sh`.
- Final: `FINAL=1 FPS=60 D=/tmp/short2f` antes dos comandos.

Capa: `node capa.mjs quadro3d.jpg saida.jpg` (LOGO=caminho do logo).

## v1 (~40 s)
`plan.py`, `cap.mjs`, `ov.mjs`, `aud.py`: voz recortada do longo, fora de uso.
