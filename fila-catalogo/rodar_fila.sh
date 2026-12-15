#!/bin/bash
# Roda os lotes de fila-catalogo/ um por vez (menor primeiro); lote pronto vai para fila-catalogo/feitos/.
# Espera terminar qualquer outro catalogo.bat (ex.: carcaças) antes de começar. Uso (Git Bash, raiz do repo): bash fila-catalogo/rodar_fila.sh
cd "$(dirname "$0")/.."; mkdir -p fila-catalogo/feitos
outro() { powershell -NoProfile -Command "@(Get-CimInstance Win32_Process | ?{ \$_.CommandLine -match 'catalogo\.bat' -and \$_.CommandLine -notmatch 'rodar_fila' }).Count" | tr -d '\r'; }
while [ "$(outro)" != "0" ]; do echo "$(date +%H:%M) esperando outro catalogo.bat terminar..."; sleep 120; done
for f in fila-catalogo/lote*.txt; do
  [ -e "$f" ] || break
  echo "== $(date +%H:%M) $f ($(wc -l < "$f") itens)"
  SEM_SUBIR=1 NOPAUSE=1 SEM_BARRA=1 cmd //c "ferramentas\\catalogo.bat $(tr '\n' ' ' < "$f")" && mv "$f" fila-catalogo/feitos/ || echo "ERRO no $f (fica na fila)"
done
echo "== $(date +%H:%M) fila terminada"
