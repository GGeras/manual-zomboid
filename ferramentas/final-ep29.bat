@echo off
chcp 65001 >nul
rem Manual Zomboid - EP29 (Animais Produção) FINAL: video completo + capa v5. Rota: <pasta do repo>\ferramentas\final-ep29.bat (PC novo: C:\Users\jg859\manual-zomboid\manual-zomboid\ferramentas\final-ep29.bat)
rem Saida: projeto\out\Video 29 - Animais Produção\video.mp4 + projeto\capas\saida_v5\capa-ep29.jpg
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
echo [0/4] git pull na main em %CD% ...
git switch main || goto :erro
git pull --ff-only || goto :erro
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
cd projeto
if not exist out mkdir out
for /d %%T in (rpar_*) do rd /s /q "%%T" 2>nul
echo [1/4] Guardando o final anterior (se houver) como video_anterior.mp4...
for /d %%D in ("out\Video 29 - *") do if exist "%%~D\video.mp4" (
  if exist "%%~D\video_anterior.mp4" del "%%~D\video_anterior.mp4"
  ren "%%~D\video.mp4" video_anterior.mp4
)
cd /d "%REPO%"
echo [2/4] Renderizando o EP29 FINAL (demora; a tela fica parada, e normal)...
set NOPAUSE=1
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
call ferramentas\rodar.bat 29
if errorlevel 1 goto :erro
cd /d "%REPO%\projeto"
for /d %%D in ("out\Video 29 - *") do set "PASTA=%%~fD"
if not exist "%PASTA%\video.mp4" goto :erro
echo [3/4] Capa v5 (grupo ESTACOES)...
if not exist capas\ic mkdir capas\ic
%PY% capas/r3d.py 28 || goto :erro
%PY% capas/r3d.py 29 || goto :erro
%PY% capas/r3d.py 30 || goto :erro
%PY% capas/prep_icones.py Item_Seeds_Potato Item_Tomato Item_Cabbage Item_Carrots Item_Egg Item_Bucket_Milk Item_Chicken Item_Butter Item_FishingRod Item_Worm Item_FishHook Item_Fish_Bluegill || goto :erro
set ONLY=ESTACOES
%PY% capas/gerar_capas.py || goto :erro
if exist "capas\saida_v5\capa-ep29.jpg" copy /y "capas\saida_v5\capa-ep29.jpg" "%PASTA%\capa.jpg" >nul
echo [4/4] PRONTO:
echo   %PASTA%\video.mp4
echo   %PASTA%\capa.jpg
start "" explorer "%PASTA%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a janela (e os logs rpar_*) para o Claude.
for /d %%T in ("%REPO%\projeto\rpar_*") do for %%L in ("%%T\p*.log") do (echo ---- %%~nxL & type "%%L")
pause
exit /b 1
