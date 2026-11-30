@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP28 (Agricultura). Saida: projeto\out\Video 28 - Agricultura\previa.mp4
cd /d "%~dp0.."
echo [0] git pull...
git switch main || goto :erro
git pull --ff-only || goto :erro
rem Depois do pull o proprio .bat pode ter mudado: roda a versao nova (evita ler arquivo trocado no meio).
if not "%~1"=="_novo" (call "%~f0" _novo & exit /b)
echo.
choice /c PF /t 10 /d P /m "Previa (P) ou Final (F)? [P em 10s]"
if errorlevel 2 (call "%~dp0final-ep28.bat" & exit /b)
set "SKILL=%~dp0motionmaxxing"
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

echo [2/2] Previa do EP28 (fatos + audio + inspecao + previa)...
cd projeto
%PY% -m pip install -q scipy >nul 2>nul
%PY% pipeline/build.py 28 rascunho || goto :erro
echo.
echo PRONTO: projeto\out\Video 28 - Agricultura\previa.mp4
start "" "%~dp0..\projeto\out\Video 28 - Agricultura"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
