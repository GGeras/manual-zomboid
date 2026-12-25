@echo off
chcp 65001 >nul
rem Manual Zomboid - VIDEO LONGO 16:9 (universal; guia em projeto\longo\README.md).
rem Uso: longo.bat ID [rascunho^|final] [--voz auto^|real^|provisoria] [--sem-colisoes] [--so-conferir]
rem   ex.: longo.bat comida            (rascunho 480p, 15 fps)
rem        longo.bat comida final      (1080p, 60 fps; portao com erro para)
rem Faz: roteiro, voz, trilha, conferencia da pagina, colisoes (no final), render e retencao. Nunca gasta credito do ElevenLabs:
rem sem os capNN.mp3 da voz real o video sai com a voz provisoria, e o aviso diz isso.
rem SEM_GIT=1 pula o git; NOPAUSE=1 nao espera tecla.
cd /d "%~dp0.."
set "ID=%~1"
if "%ID%"=="" (echo Uso: longo.bat ID [rascunho^|final]   ex.: longo.bat comida final& goto :erro)
call "%~dp0libs.bat" || goto :erro
if defined SEM_GIT goto :semgit
rem nao troca de branch nem mescla sozinho (a voz regrava tempos e cfg do video): so avisa se a main andou
git fetch --quiet origin || echo AVISO: git fetch falhou ^(internet?^).
set "ATRAS=0"
for /f %%N in ('git rev-list --count HEAD..origin/main 2^>nul') do set "ATRAS=%%N"
if not "%ATRAS%"=="0" echo AVISO: origin/main tem %ATRAS% commit^(s^) que esta pasta nao tem. Antes do final: git merge origin/main
:semgit
set "SKILL=%~dp0motionmaxxing"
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
cd projeto
%PY% longo\longo.py %*
if errorlevel 1 goto :erro
if not defined NOPAUSE pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
if not defined NOPAUSE pause
exit /b 1
