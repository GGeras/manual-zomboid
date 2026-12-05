@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA de qualquer episodio (universal). Uso: previa.bat NN [branch]   ex.: previa.bat 35
rem Atualiza o repo sozinho (atualizar.bat: fetch + branch do episodio + pull + lfs), depois: fatos, voz provisoria (Piper), tempos, inspecao e previa 360p.
rem Sem capa e sem render final. Se o episodio ja tem a voz real (audio\nNN_elevenlabs.mp3), nao troca a voz: so inspecao e previa.
cd /d "%~dp0.."
set "NN=%~1"
if "%NN%"=="" (echo Uso: previa.bat NN [branch]   ex.: previa.bat 35& pause & exit /b 1)
call "%~dp0libs.bat" || goto :erro
call "%~dp0atualizar.bat" %NN% %2
if errorlevel 4 goto :erro
if errorlevel 3 goto :outrapasta
if errorlevel 1 goto :erro
rem anota o episodio cujos arquivos este .bat vai reescrever (o atualizar.bat os restaura na proxima vez)
if not exist projeto\out mkdir projeto\out
>projeto\out\ep-reescrito.txt echo %NN%
set "SKILL=%~dp0motionmaxxing"
if exist "%~dp0..\projeto\out\mm\scripts\render.mjs" set "SKILL=%~dp0..\projeto\out\mm"
set PZ_GPU=1
set PYTHONUTF8=1
for /f "usebackq delims=" %%G in (`powershell -NoProfile -Command "(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ' + '" 2^>nul`) do set "PLACA=%%G"
echo %PLACA%| findstr /i "NVIDIA" >nul
if not errorlevel 1 set "PZ_NVENC=1"
rem poucos jobs: o PC desligou com 6 renders em paralelo (EP32)
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3
echo [1/4] Fatos validados...
%PY% ferramentas\validar.py --gerar || goto :erro
cd projeto
if not exist out mkdir out
if exist "audio\n%NN%_elevenlabs.mp3" (
  echo [2/4] EP%NN% ja tem a voz real: mantida. Pulando a voz provisoria.
  copy /y "audio\n%NN%_elevenlabs.mp3" "audio\n%NN%.mp3" >nul || goto :erro
  echo [3/4] Tempos da voz real...
  if exist "audio\n%NN%.tempos.txt" (%PY% ..\ferramentas\aplicar_tempos.py %NN% audio\n%NN%.tempos.txt || goto :erro) else echo AVISO: sem audio\n%NN%.tempos.txt: usando os tempos do cfg.
) else (
  echo [2/4] Voz provisoria do EP%NN%...
  set PZ_TTS_LS=1.0
  set PZ_TTS_GAP=0.6
  %PY% pipeline/tts_rascunho.py %NN% > out\tts%NN%.txt || goto :erro
  type out\tts%NN%.txt
  echo [3/4] Tempos da voz no cfg...
  %PY% ..\ferramentas\aplicar_tempos.py %NN% out\tts%NN%.txt || goto :erro
)
echo [4/4] Inspecao e previa...
%PY% pipeline/build.py %NN% rascunho || goto :erro
for /d %%D in ("out\Video %NN% - *") do set "PASTA=%%~fD"
echo.
echo PRONTO: %PASTA%\previa.mp4
if defined PASTA start "" "%PASTA%"
pause
exit /b 0
:outrapasta
if not exist "%PZ_WT%\ferramentas\previa.bat" (
  echo ERRO: nao achei ferramentas\previa.bat em "%PZ_WT%". Se essa pasta foi apagada, rode: git worktree prune
  goto :erro
)
echo Continuando de la...
call "%PZ_WT%\ferramentas\previa.bat" %NN% "%PZ_BR%"
exit /b %errorlevel%
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
