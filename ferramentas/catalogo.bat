@echo off
rem  Barra de progresso no terminal (feitos/total, ok, erro, rodando, faltam, tempo, PARADO); set SEM_BARRA=1 desliga.
chcp 65001 >nul
rem Manual Zomboid - PREVIAS DO CATALOGO (fase 2): video curto em loop de cada item. Sem capa.
rem Uso: catalogo.bat                 (animacoes que faltam ou mudaram)
rem      catalogo.bat animacao.s_pills (so esses ids)   |   catalogo.bat --refazer
rem No fim sobe as previas para a Central (precisa de SUPABASE_SECRET_KEY no .env da raiz). Pular: set SEM_SUBIR=1. Usar o catalogo.json como esta, sem regerar: set SEM_GERAR=1
cd /d "%~dp0"
set "SKILL=%~dp0motionmaxxing"
set PYTHONUTF8=1
set "CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe"
if not exist "%CHROME_PATH%" set "CHROME_PATH=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
set "PZ_CHROME=%CHROME_PATH%"
set PY=python
where py >nul 2>nul && set PY=py -3

rem ---------- placa de video: detecta sozinho (funciona no PC com ou sem placa dedicada) ----------
rem Forcar: set PZ_GPU=1 (usa a placa) ou set PZ_GPU=0 (so processador) antes de rodar. RENDER_JOBS = renders em paralelo.
set "PLACA="
for /f "usebackq delims=" %%G in (`powershell -NoProfile -Command "(Get-CimInstance Win32_VideoController | Select-Object -ExpandProperty Name) -join ' + '" 2^>nul`) do set "PLACA=%%G"
set "JOBS_AUTO=1"
if defined NUMBER_OF_PROCESSORS set /a JOBS_AUTO=%NUMBER_OF_PROCESSORS%/2
if %JOBS_AUTO% LSS 1 set JOBS_AUTO=1
if defined PZ_GPU goto gpu_forcado
echo %PLACA%| findstr /i "NVIDIA AMD Radeon Arc" >nul
if not errorlevel 1 (set PZ_GPU=1& set "MODO=placa dedicada"& set JOBS_AUTO=6& goto gpu_ok)
echo %PLACA%| findstr /i "Intel Iris UHD" >nul
if not errorlevel 1 (set PZ_GPU=1& set "MODO=placa integrada"& set JOBS_AUTO=3& goto gpu_ok)
set "MODO=processador"
goto gpu_ok
:gpu_forcado
if "%PZ_GPU%"=="0" (set "PZ_GPU="& set "MODO=processador, forcado") else (set PZ_GPU=1& set "MODO=placa, forcado")
:gpu_ok
rem placa NVIDIA detectada -> liga encode final por hardware (NVENC) no render.mjs
echo %PLACA%| findstr /i "NVIDIA" >nul
if not errorlevel 1 set "PZ_NVENC=1"
if "%RENDER_JOBS%"=="" set RENDER_JOBS=%JOBS_AUTO%
echo Render: %MODO% · %RENDER_JOBS% em paralelo · %PLACA%

cd /d "%~dp0.."
call "%~dp0libs.bat" || goto :erro
cd /d "%~dp0..\projeto"
if not "%SEM_GERAR%"=="1" (%PY% pipeline\catalogo.py --gerar || goto :erro)
%PY% pipeline\previas_catalogo.py %*
set ERRO=%ERRORLEVEL%
cd /d "%~dp0.."
if not "%SEM_SUBIR%"=="1" (echo.& echo Subindo previas para a Central...& %PY% plataforma\scripts\catalogo_central.py --previas || set ERRO=1)
echo.
echo Fim. Previas em projeto\out\catalogo
if not "%NOPAUSE%"=="1" pause
exit /b %ERRO%
:erro
echo ERRO - veja a mensagem acima.
if not "%NOPAUSE%"=="1" pause
exit /b 1
