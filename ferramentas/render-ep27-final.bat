@echo off
chcp 65001 >nul
rem Manual Zomboid - EP27 FINAL (Resfriado e Doenca). Dois cliques.
rem Nao faz git pull nem troca de branch: renderiza os arquivos que estao na pasta.
set "REPO=%~dp0.."
if not exist "%REPO%\projeto\ep27.js" set "REPO=C:\Users\Geras\manual-zomboid"
for %%I in ("%REPO%") do set "REPO=%%~fI"
findstr /c:"engulhos" "%REPO%\projeto\ep27.js" >nul 2>nul
if errorlevel 1 goto falta
findstr /c:"END: 74.37" "%REPO%\projeto\ep27.cfg.js" >nul 2>nul
if errorlevel 1 goto falta
cd /d "%REPO%"
echo Repositorio: %REPO%
set "PASTA=%REPO%\projeto\out\Video 27 - Resfriado e Doença"
if not exist "%REPO%\node_modules\playwright-core" call npm install --no-audit --no-fund
for /d %%T in ("%REPO%\projeto\rpar_*") do rd /s /q "%%T" 2>nul
set PZ_FALTA_SOM_OK=
set PYTHONUTF8=1
set NOPAUSE=1
if "%RENDER_JOBS%"=="" set RENDER_JOBS=3
set PY=python
where py >nul 2>nul && set PY=py -3
%PY% -m pip install -q scipy >nul 2>nul
echo.
echo Renderizando o EP27 FINAL. Demora bastante e a tela fica parada, e normal.
echo.
call "%REPO%\ferramentas\rodar.bat" 27
if errorlevel 1 goto erro
if not exist "%PASTA%\video.mp4" goto erro
echo.
echo PRONTO: "%PASTA%\video.mp4"
start "" explorer "%PASTA%"
pause
exit /b 0

:falta
echo ERRO: faltam os arquivos novos do EP27 em "%REPO%\projeto". Chame o Claude.
pause
exit /b 1

:erro
echo.
echo ERRO no render. Veja projeto\log27.txt e a mensagem acima, e mande para o Claude.
pause
exit /b 1
