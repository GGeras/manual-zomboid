@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP30 (Pesca) + CAPA v5 (grupo CAMPO). Branch jose/ep30.
rem Saida: projeto\out\Video 30 - Pesca\previa.mp4  e  projeto\capas\saida_v5\capa-ep30.jpg
cd /d "%~dp0.."
set "SKILL=%~dp0motionmaxxing"
set PZ_GPU=1
set PYTHONUTF8=1
for /f "usebackq delims=" %%G in (`powershell -NoProfile -Command "(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ' + '" 2^>nul`) do set "PLACA=%%G"
echo %PLACA%| findstr /i "NVIDIA" >nul
if not errorlevel 1 set "PZ_NVENC=1"
if "%RENDER_JOBS%"=="" set RENDER_JOBS=6
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3

echo [1/3] Branch jose/ep30 atualizada...
git fetch origin || goto :erro
git switch jose/ep30 2>nul || git switch -c jose/ep30 --track origin/jose/ep30 || goto :erro
git pull --ff-only || goto :erro
git lfs pull

echo [2/3] Previa do EP30 (fatos + audio + inspecao + previa)...
cd projeto
%PY% -m pip install -q scipy >nul 2>nul
%PY% pipeline/build.py 30 rascunho || goto :erro

echo [3/3] Capa v5 do EP30 (so o grupo CAMPO)...
%PY% capas/r3d.py 30 || goto :erro_capa
%PY% capas/prep_icones.py Item_FishingRod Item_Worm Item_FishHook Item_Fish_Bluegill || goto :erro_capa
set ONLY=CAMPO
%PY% capas/gerar_capas.py || goto :erro_capa
set ONLY=
echo.
echo PRONTO:
echo   projeto\out\Video 30 - Pesca\previa.mp4
echo   projeto\capas\saida_v5\capa-ep30.jpg  (relatorio.txt ao lado)
start "" "%~dp0..\projeto\out\Video 30 - Pesca"
pause
exit /b 0
:erro_capa
echo.
echo AVISO: a previa saiu, mas a capa falhou. Copie a mensagem acima para o Claude.
pause
exit /b 1
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
