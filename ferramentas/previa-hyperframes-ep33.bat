@echo off
chcp 65001 >nul
rem Manual Zomboid - TESTE HyperFrames do EP33 (previa 360p). Nao altera o render atual.
rem Saida: projeto\out\hf33\previa.mp4
set "REPO=%~dp0.."
if not exist "%REPO%\.git" set "REPO=%USERPROFILE%\manual-zomboid\manual-zomboid"
cd /d "%REPO%" || goto :erro
echo [0/3] git pull...
git switch main || goto :erro
git pull --ff-only || goto :erro
git lfs pull
if not "%~1"=="_novo" (call "%CD%\ferramentas\previa-hyperframes-ep33.bat" _novo & exit /b)
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a==22&&b>=19)?0:1)" || (echo ERRO: o HyperFrames precisa do Node 22.19 ou mais novo. & goto :erro)
call ferramentas\libs.bat || goto :erro
set "SKILL=%CD%\ferramentas\motionmaxxing"
set PYTHONUTF8=1
set DO_NOT_TRACK=1
set PY=python
where py >nul 2>nul && set PY=py -3
echo [1/3] Fatos e audio...
%PY% ferramentas\validar.py --gerar || goto :erro
cd projeto
%PY% pipeline\build.py 33 fatos audio || goto :erro
echo [2/3] Composicao HyperFrames...
%PY% ..\ferramentas\hf_montar.py 33 || goto :erro
echo [3/3] Render (2 em paralelo)...
if not exist out\hf33 mkdir out\hf33
call npx --yes hyperframes@0.10.10 render . -q draft -f 15 -w 2 -o out\hf33\completa.mp4 || goto :erro
ffmpeg -v error -y -i out\hf33\completa.mp4 -vf scale=360:640 -c:a copy out\hf33\previa.mp4 || goto :erro
del out\hf33\completa.mp4
echo.
echo PRONTO: %CD%\out\hf33\previa.mp4
start "" "%CD%\out\hf33"
pause
exit /b 0
:erro
echo.
echo ERRO - copie a mensagem acima para o Claude.
pause
exit /b 1
