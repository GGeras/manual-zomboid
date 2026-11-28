@echo off
chcp 65001 >nul
rem Manual Zomboid - RASCUNHO do EP27 (Resfriado e Doenca). Usa os arquivos locais (nao mexe no git).
rem Faz: voz provisoria (Piper) + audio + previa + inspecao. Saida: projeto\out\Video 27 - Resfriado e Doenca\previa.mp4
cd /d "%~dp0.."
set "REPO=%CD%"
set "SKILL=%~dp0motionmaxxing"
set PYTHONUTF8=1
set PZ_FALTA_SOM_OK=1
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3
set "PLACA="
for /f "usebackq delims=" %%G in (`powershell -NoProfile -Command "(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ' + '" 2^>nul`) do set "PLACA=%%G"
echo %PLACA%| findstr /i "NVIDIA AMD Radeon Arc Intel Iris UHD" >nul
if not errorlevel 1 set PZ_GPU=1
echo %PLACA%| findstr /i "NVIDIA" >nul
if not errorlevel 1 set "PZ_NVENC=1"
if "%RENDER_JOBS%"=="" set RENDER_JOBS=3

echo [1/3] Conferindo programas...
if not exist "node_modules\playwright-core" call npm install --no-audit --no-fund || goto :erro
%PY% -c "import piper, numpy, PIL, scipy" >nul 2>nul
if errorlevel 1 %PY% -m pip install -q -r requirements.txt scipy || goto :erro

echo [2/3] Guardando a versao anterior...
cd /d "%REPO%\projeto"
for /f %%D in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmm"') do set "HOJE=%%D"
set "OUT=out\Video 27 - Resfriado e Doença"
if not exist "%OUT%\versoes" mkdir "%OUT%\versoes"
if exist "%OUT%\previa.mp4" copy /y "%OUT%\previa.mp4" "%OUT%\versoes\previa_%HOJE%.mp4" >nul
if exist "audio\n27.mp3" copy /y "audio\n27.mp3" "%OUT%\versoes\n27_%HOJE%.mp3" >nul

echo [3/3] Gerando o rascunho (alguns minutos)...
%PY% pipeline\rascunho_auto.py 27 || goto :erro
if not exist "%OUT%\previa.mp4" goto :erro
echo.
echo PRONTO: projeto\%OUT%\previa.mp4
start "" "%REPO%\projeto\%OUT%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
