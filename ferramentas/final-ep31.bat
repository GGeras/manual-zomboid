@echo off
chcp 65001 >nul
rem Manual Zomboid - EP31 (Helicóptero) FINAL: video completo com a voz do ElevenLabs. Rota: <pasta do repo>\ferramentas\final-ep31.bat
rem Saida: projeto\out\Video 31 - Helicóptero\video.mp4 (T/END ja sincronizados com a voz: ElevenLabs 02/12, 98,7 s)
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
echo [0/4] git: baixando a versao final do EP31 em %CD% ...
git fetch origin || goto :erro
git checkout -- projeto/ep31.cfg.js projeto/ep31.js projeto/cenarios.js 2>nul
rem Enquanto o PR #100 nao for mesclado, o final esta na branch jose/ep31-final; depois do merge vale a main.
git switch jose/ep31-final 2>nul || git switch -c jose/ep31-final origin/jose/ep31-final 2>nul
if errorlevel 1 (git switch main || goto :erro & git pull --ff-only || goto :erro) else (git pull --ff-only origin jose/ep31-final || goto :erro)
git lfs pull
if not "%~1"=="_novo" (call "%~f0" _novo & exit /b)
call "%REPO%\ferramentas\libs.bat" || goto :erro
set "REPO=%CD%"
set PYTHONUTF8=1
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3
echo [1/4] Voz do ElevenLabs (projeto\audio\n31.mp3)...
set "VOZ=%REPO%\projeto\audio\n31.mp3"
set "TAM=0"
if exist "%VOZ%" for %%A in ("%VOZ%") do set "TAM=%%~zA"
if %TAM% LSS 100000 (
  for %%D in ("%USERPROFILE%\Downloads" "%USERPROFILE%\Desktop" "%USERPROFILE%\Documents") do (
    for %%F in ("%%~D\ElevenLabs_2026-12-02T18_59_39_Jhony_Tygas_pvc_s45_sim75_v4*.mp3") do if exist "%%~F" if %TAM% LSS 100000 (copy /y "%%~F" "%VOZ%" >nul & set "TAM=999999" & echo   voz copiada de %%~F)
  )
)
if %TAM% LSS 100000 (
  echo ERRO: nao achei a voz. Coloque o arquivo ElevenLabs_2026-12-02T18_59_39_Jhony_Tygas_pvc_s45_sim75_v4.mp3 em Downloads e rode de novo.
  goto :erro
)
cd projeto
if not exist out mkdir out
for /d %%T in (rpar_*) do rd /s /q "%%T" 2>nul
echo [2/4] Guardando o final anterior (se houver) como video_anterior.mp4...
for /d %%D in ("out\Video 31 - *") do if exist "%%~D\video.mp4" (
  if exist "%%~D\video_anterior.mp4" del "%%~D\video_anterior.mp4"
  ren "%%~D\video.mp4" video_anterior.mp4
)
cd /d "%REPO%"
echo [3/4] Renderizando o EP31 FINAL (demora; a tela fica parada, e normal)...
set NOPAUSE=1
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
call ferramentas\rodar.bat 31
if errorlevel 1 goto :erro
cd /d "%REPO%\projeto"
for /d %%D in ("out\Video 31 - *") do set "PASTA=%%~fD"
if not exist "%PASTA%\video.mp4" goto :erro
echo [4/4] PRONTO:
echo   %PASTA%\video.mp4
start "" explorer "%PASTA%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a janela (e os logs rpar_*) para o Claude.
for /d %%T in ("%REPO%\projeto\rpar_*") do for %%L in ("%%T\p*.log") do (echo ---- %%~nxL & type "%%L")
pause
exit /b 1
