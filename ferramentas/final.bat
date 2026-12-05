@echo off
chcp 65001 >nul
rem Manual Zomboid - FINAL de qualquer episodio (universal). Uso: final.bat NN [branch]   ex.: final.bat 35
rem Atualiza o repo sozinho (atualizar.bat), poe a voz real e os tempos dela, e renderiza o video completo pelo rodar.bat (com capa).
rem So roda com o roteiro em status aprovado ou final (regra do canal: final e capa so depois que o Jose aprova a previa).
rem Saida: projeto\out\Video NN - ...\video.mp4 (o final anterior vai para versoes\)
cd /d "%~dp0.."
set "NN=%~1"
if "%NN%"=="" (echo Uso: final.bat NN [branch]   ex.: final.bat 35& pause & exit /b 1)
call "%~dp0libs.bat" || goto :erro
call "%~dp0atualizar.bat" %NN% %2
if errorlevel 4 goto :erro
if errorlevel 3 goto :outrapasta
if errorlevel 1 goto :erro
rem anota o episodio cujos arquivos este .bat vai reescrever (o atualizar.bat os restaura na proxima vez)
if not exist projeto\out mkdir projeto\out
>projeto\out\ep-reescrito.txt echo %NN%
set PYTHONUTF8=1
set PY=python
where py >nul 2>nul && set PY=py -3
set "OK="
for %%F in (roteiros\ep%NN%-*.md) do (
  findstr /b /r /c:"status: aprovado" /c:"status: final" "%%F" >nul && set "OK=1"
)
if not defined OK (
  echo.
  echo PARADO: o roteiro do EP%NN% nao esta com status aprovado ^(ou final^). O Jose precisa aprovar a previa antes do final e da capa.
  goto :erro
)
echo [1/3] Voz real e tempos...
if not exist "projeto\audio\n%NN%_elevenlabs.mp3" (
  echo ERRO: nao achei projeto\audio\n%NN%_elevenlabs.mp3 ^(voz real do ElevenLabs^).
  goto :erro
)
copy /y "projeto\audio\n%NN%_elevenlabs.mp3" "projeto\audio\n%NN%.mp3" >nul || goto :erro
if exist "projeto\audio\n%NN%.tempos.txt" (%PY% ferramentas\aplicar_tempos.py %NN% projeto\audio\n%NN%.tempos.txt || goto :erro) else echo AVISO: sem projeto\audio\n%NN%.tempos.txt: usando os tempos que ja estao no cfg.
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
:outrapasta
if not exist "%PZ_WT%\ferramentas\final.bat" (
  echo ERRO: nao achei ferramentas\final.bat em "%PZ_WT%". Se essa pasta foi apagada, rode: git worktree prune
  goto :erro
)
echo Continuando de la...
call "%PZ_WT%\ferramentas\final.bat" %NN% "%PZ_BR%"
exit /b %errorlevel%
:erro
echo.
echo ERRO - copie a janela (e os logs rpar_*) para o Claude.
pause
exit /b 1
