@echo off
chcp 65001 >nul
rem Manual Zomboid - FINAL de qualquer episodio (universal). Uso: final.bat NN [branch] [provisoria]   ex.: final.bat 35
rem "provisoria": se nao houver a voz real, renderiza o final com a voz provisoria (nada do ElevenLabs e gasto).
rem Atualiza o repo sozinho (atualizar.bat), poe a voz real e os tempos dela, e renderiza o video completo pelo rodar.bat (com capa).
rem Sem trava de aprovacao humana (Bruno, 21/12): quem barra e o revisar.py (portoes) dentro do build; ERRO para o final.
rem Saida: projeto\out\Video NN - ...\video.mp4 (o final anterior vai para versoes\)
cd /d "%~dp0.."
set "NN=%~1"
if "%NN%"=="" (echo Uso: final.bat NN [branch] [provisoria]   ex.: final.bat 35& pause & exit /b 1)
set "RAMO=%~2"
set "PROV="
if /i "%~2"=="provisoria" (set "PROV=1"& set "RAMO=")
if /i "%~3"=="provisoria" set "PROV=1"
call "%~dp0libs.bat" || goto :erro
call "%~dp0atualizar.bat" %NN% %RAMO% || goto :erro
set PYTHONUTF8=1
set PY=python
where py >nul 2>nul && set PY=py -3
echo [1/3] Voz e tempos...
if exist "projeto\audio\n%NN%_elevenlabs.mp3" goto :vozreal
if not defined PROV (
  echo ERRO: nao achei projeto\audio\n%NN%_elevenlabs.mp3 ^(voz real do ElevenLabs^).
  echo Para o final com a voz provisoria: final.bat %NN% provisoria
  goto :erro
)
echo AVISO: final do EP%NN% com a voz PROVISORIA ^(a dublagem nao e a final^).
set PZ_TTS_LS=1.0
set PZ_TTS_GAP=0.6
cd projeto
if not exist out mkdir out
%PY% pipeline\tts_rascunho.py %NN% > out\tts%NN%.txt || goto :erro
type out\tts%NN%.txt
%PY% ..\ferramentas\aplicar_tempos.py %NN% out\tts%NN%.txt || goto :erro
cd ..
goto :render
:vozreal
copy /y "projeto\audio\n%NN%_elevenlabs.mp3" "projeto\audio\n%NN%.mp3" >nul || goto :erro
if exist "projeto\audio\n%NN%.tempos.txt" (%PY% ferramentas\aplicar_tempos.py %NN% projeto\audio\n%NN%.tempos.txt || goto :erro) else echo AVISO: sem projeto\audio\n%NN%.tempos.txt: usando os tempos que ja estao no cfg.
:render
set PZ_REVISAR_COMPLETA=1
echo [2/3] Renderizando o EP%NN% FINAL ^(demora; a tela fica parada, e normal^)...
set NOPAUSE=1
rem poucos jobs: o PC desligou com 6 renders em paralelo (EP32)
if "%RENDER_JOBS%"=="" set RENDER_JOBS=2
call "%~dp0rodar.bat" %NN%
if errorlevel 1 goto :erro
cd /d "%~dp0..\projeto"
for /d %%D in ("out\Video %NN% - *") do set "PASTA=%%~fD"
if not exist "%PASTA%\video.mp4" goto :erro
rem capa v5 pronta no repo (referencias\capas\finais\epNN.jpg): vai para a pasta do video, sem sobrescrever a que ja estiver la
set "CAPA=%~dp0..\referencias\capas\finais\ep%NN%.jpg"
if not exist "%CAPA%" goto :semcapa
if not exist "%PASTA%\capa.jpg" copy "%CAPA%" "%PASTA%\capa.jpg" >nul
if not exist "%PASTA%\capa-v5.jpg" copy "%CAPA%" "%PASTA%\capa-v5.jpg" >nul
:semcapa
echo [3/3] PRONTO:
echo   %PASTA%\video.mp4
if exist "%PASTA%\capa-v5.jpg" (echo   %PASTA%\capa-v5.jpg) else echo AVISO: sem capa v5 para o EP%NN%.
start "" explorer "%PASTA%"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a janela (e os logs rpar_*) para o Claude.
pause
exit /b 1
