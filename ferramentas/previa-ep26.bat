@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP26 v4 (Fome e Peso do Corpo). Saida: projeto\out\Video 26 - Fome e Peso do Corpo\previa.mp4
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

cd projeto
set "OUT=out\Video 26 - Fome e Peso do Corpo"
if not exist "%OUT%\previa.mp4" goto :render
echo [1/2] Guardando a previa anterior em versoes...
if not exist "%OUT%\versoes" mkdir "%OUT%\versoes"
for /f %%D in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set "QUANDO=%%D"
move "%OUT%\previa.mp4" "%OUT%\versoes\previa_%QUANDO%.mp4" >nul || goto :erro
:render
echo [2/2] Previa do EP26 (fatos + audio + inspecao + previa)...
%PY% -m pip install -q scipy >nul 2>nul
%PY% pipeline/build.py 26 rascunho || goto :erro
echo.
echo PRONTO: projeto\%OUT%\previa.mp4
echo Conferir: projeto\%OUT%\inspecao\relatorio.txt
start "" "%CD%\%OUT%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
