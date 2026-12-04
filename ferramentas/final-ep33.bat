@echo off
chcp 65001 >nul
rem Manual Zomboid - EP33 (Cadaveres) FINAL: video completo com a voz do ElevenLabs.
rem Roda na copia local COMO ESTA (pasta ep33-trabalho, sem git): o EP33 ainda nao foi commitado.
rem Saida: projeto\out\Video 33 - Cadaveres e Mau Cheiro\video.mp4 (o final anterior vai para versoes\)
cd /d "%~dp0.."
call "%~dp0libs.bat" || goto :erro
set PYTHONUTF8=1
set PY=python
where py >nul 2>nul && set PY=py -3
echo [1/3] Voz do ElevenLabs e tempos...
if not exist "projeto\audio\n33_elevenlabs.mp3" (
  echo ERRO: nao achei projeto\audio\n33_elevenlabs.mp3
  goto :erro
)
rem repoe a voz real e os tempos dela (a previa com voz provisoria sobrescreve os dois)
copy /y "projeto\audio\n33_elevenlabs.mp3" "projeto\audio\n33.mp3" >nul || goto :erro
%PY% ferramentas\aplicar_tempos.py 33 projeto\audio\n33.tempos.txt || goto :erro
echo [2/3] Renderizando o EP33 FINAL (demora; a tela fica parada, e normal)...
set NOPAUSE=1
rem poucos jobs: o PC desligou com 6 renders em paralelo (EP32)
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
call "%~dp0rodar.bat" 33
if errorlevel 1 goto :erro
cd /d "%~dp0..\projeto"
for /d %%D in ("out\Video 33 - *") do set "PASTA=%%~fD"
if not exist "%PASTA%\video.mp4" goto :erro
echo [3/3] PRONTO:
echo   %PASTA%\video.mp4
start "" explorer "%PASTA%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a janela (e os logs rpar_*) para o Claude.
pause
exit /b 1
