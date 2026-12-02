@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP31 (Helicóptero) v3: gera a voz provisoria nova (Piper, mais calma), aplica os tempos no cfg e monta a previa. Rota: <pasta do repo>\ferramentas\previa-ep31.bat (PC novo: C:\Users\jg859\manual-zomboid\manual-zomboid\ferramentas\previa-ep31.bat)
rem Saida: projeto\out\Video 31 - Helicóptero\previa.mp4
set "REPO="
if exist "%~dp0..\.git" set "REPO=%~dp0.."
for %%R in ("%USERPROFILE%\manual-zomboid" "%USERPROFILE%\manual-zomboid-novo" "%USERPROFILE%\Documents\manual-zomboid" "%USERPROFILE%\Desktop\manual-zomboid" "C:\Projetos\manual-zomboid" "C:\manual-zomboid") do (
  if not defined REPO if exist "%%~R\.git" set "REPO=%%~R"
)
if not defined REPO (
  echo Repo nao encontrado. Clonando em %USERPROFILE%\manual-zomboid-novo ...
  git clone https://github.com/GGeras/manual-zomboid.git "%USERPROFILE%\manual-zomboid-novo" || goto :erro
  set "REPO=%USERPROFILE%\manual-zomboid-novo"
)
cd /d "%REPO%"
echo [0/2] git pull na main em %CD% ...
git switch main || goto :erro
git pull --ff-only || goto :erro
git lfs pull
rem Depois do pull o proprio .bat pode ter mudado: roda a versao nova (evita ler arquivo trocado no meio).
if not "%~1"=="_novo" (call "%~f0" _novo & exit /b)
call "%REPO%\ferramentas\libs.bat" || goto :erro
set "SKILL=%REPO%\ferramentas\motionmaxxing"
set PZ_GPU=1
set PYTHONUTF8=1
for /f "usebackq delims=" %%G in (`powershell -NoProfile -Command "(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ' + '" 2^>nul`) do set "PLACA=%%G"
echo %PLACA%| findstr /i "NVIDIA" >nul
if not errorlevel 1 set "PZ_NVENC=1"
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3

echo [1/4] Fatos validados (gera fatos.json)...
%PY% ferramentas\validar.py --gerar || goto :erro
echo [2/4] Voz provisoria do EP31 (14 frases, pausas maiores)...
cd projeto
set PZ_TTS_LS=1.0
set PZ_TTS_GAP=0.9
if not exist out mkdir out
%PY% pipeline/tts_rascunho.py 31 > out\tts31.txt || goto :erro
type out\tts31.txt
echo [3/4] Tempos da voz no cfg...
%PY% ..\ferramentas\aplicar_tempos.py 31 out\tts31.txt || goto :erro
echo [4/4] Previa do EP31 (fatos + audio + inspecao + previa)...
%PY% pipeline/build.py 31 rascunho || goto :erro

echo.
echo PRONTO:
echo   projeto\out\Video 31 - Helicóptero\previa.mp4
start "" "%REPO%\projeto\out\Video 31 - Helicóptero"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
