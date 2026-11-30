@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
rem Manual Zomboid - EP28 (Agricultura) FINAL: render completo (voz ElevenLabs ja esta na main).
rem Ao terminar, abre a pasta do video e fecha esta janela. Funciona de qualquer pasta.
set "REPO="
if exist "%~dp0..\.git" set "REPO=%~dp0.."
for %%R in ("%USERPROFILE%\manual-zomboid" "%USERPROFILE%\Documents\manual-zomboid" "%USERPROFILE%\Desktop\manual-zomboid" "C:\manual-zomboid" "D:\manual-zomboid" "C:\Projetos\manual-zomboid") do (
  if not defined REPO if exist "%%~R\.git" set "REPO=%%~R"
)
if not defined REPO (
  echo Nao achei a pasta manual-zomboid. Baixando em %USERPROFILE%\manual-zomboid ^(demora na primeira vez^)...
  git clone https://github.com/GGeras/manual-zomboid.git "%USERPROFILE%\manual-zomboid" || goto :erro
  set "REPO=%USERPROFILE%\manual-zomboid"
  echo Primeira vez neste PC: rode antes ferramentas\instalar.bat se faltar algum programa.
)
cd /d "%REPO%"
git rev-parse --git-dir >nul 2>nul
if errorlevel 1 (
  echo Repo local corrompido ^(o PC desligou^). Clonando copia limpa em %USERPROFILE%\manual-zomboid-novo ...
  if not exist "%USERPROFILE%\manual-zomboid-novo\.git" git clone https://github.com/GGeras/manual-zomboid.git "%USERPROFILE%\manual-zomboid-novo" || goto :erro
  set "REPO=%USERPROFILE%\manual-zomboid-novo"
)
cd /d "%REPO%"
echo Repo: %CD%
echo [1/3] Atualizando o repo (main)...
git fetch origin || goto :erro
git checkout -- projeto/ep2?.cfg.js projeto/ep30.cfg.js projeto/ep19.cfg.js 2>nul
git switch main || goto :erro
git pull --ff-only || goto :erro
git lfs pull || goto :erro
cd projeto
if not exist out mkdir out
for /d %%T in (rpar_*) do rd /s /q "%%T" 2>nul
echo [2/3] Guardando o final anterior (se houver) como video_anterior.mp4...
for /d %%D in ("out\Video 28 - *") do if exist "%%~D\video.mp4" (
  if exist "%%~D\video_anterior.mp4" del "%%~D\video_anterior.mp4"
  ren "%%~D\video.mp4" video_anterior.mp4
)
cd /d "%REPO%"
echo [3/3] Renderizando o EP28 FINAL (demora alguns minutos)...
rem rodar.bat detecta a placa (GPU/NVENC). 2 Chromes em paralelo (PC do Jose desligou com 6): com 6 a placa disputava e um pedaco falhava (EP18/EP19/EP21).
set NOPAUSE=1
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
call ferramentas\rodar.bat 28
if errorlevel 1 (
  echo.
  echo ===== ERRO no render. Logs dos pedacos: =====
  for /d %%T in ("%REPO%\projeto\rpar_*") do for %%L in ("%%T\p*.log") do (echo ---- %%~nxL & type "%%L")
  echo Copie tudo desta janela e mande para o Claude.
  pause & exit /b 1
)
cd /d "%REPO%\projeto"
for /d %%D in ("out\Video 28 - *") do set "PASTA=%%~fD"
if not exist "%PASTA%\video.mp4" (
  echo ERRO: o render terminou sem video.mp4. Copie esta janela e mande para o Claude.
  pause & exit /b 1
)
start "" explorer "%PASTA%"
exit
:erro
echo ERRO no git. Rode "git status" na pasta do repo e chame o Claude.
pause
exit /b 1
