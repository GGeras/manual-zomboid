@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP35 (Conservas) v1: voz provisoria (Piper), tempos no cfg, inspecao e previa 360p. Sem capa e sem render final.
cd /d "%~dp0.."
call "%~dp0libs.bat" || goto :erro
set "SKILL=%~dp0motionmaxxing"
rem copia local do render (pasta out, fora do git) com a correcao do "Chrome exited early", se existir neste PC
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
echo [2/4] Voz provisoria do EP35...
cd projeto
set PZ_TTS_LS=1.0
set PZ_TTS_GAP=0.6
if not exist out mkdir out
%PY% pipeline/tts_rascunho.py 35 > out\tts35.txt || goto :erro
type out\tts35.txt
echo [3/4] Tempos da voz no cfg...
%PY% ..\ferramentas\aplicar_tempos.py 35 out\tts35.txt || goto :erro
echo [4/4] Inspecao e previa...
%PY% pipeline/build.py 35 rascunho || goto :erro
echo.
echo PRONTO: projeto\out\Video 35 - Conservas\previa.mp4
start "" "%~dp0..\projeto\out\Video 35 - Conservas"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
