@echo off
chcp 65001 >nul
rem Extrai do jogo os sprites do galinheiro (Chicken Hutch) para o repo e envia p/ o GitHub. Rota: C:\Users\jg859\manual-zomboid\manual-zomboid\ferramentas\extrair-galinheiro.bat
if not "%~1"=="_novo" (cmd /k ""%~f0" _novo" & exit /b)
cd /d "%~dp0.."
set PYTHONUTF8=1
set "MEDIA=C:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" set "MEDIA=D:\SteamLibrary\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" echo Pasta media do jogo nao encontrada & goto :fim
set PY=python
where py >nul 2>nul && set PY=py -3
git fetch origin
git switch main
git pull --ff-only
git lfs pull
%PY% -m pip install -q pillow >nul 2>nul
%PY% ferramentas\extrair_galinheiro.py "%MEDIA%" referencias\galinheiro
git switch -c jose/galinheiro-sprites 2>nul || git switch jose/galinheiro-sprites
git add referencias\galinheiro
git commit -m "referencias: sprites do galinheiro (hutch) extraidos do jogo. Por que: galinheiro igual ao jogo (EP29)"
git push -u origin jose/galinheiro-sprites
echo.
echo PRONTO - avise o Claude.
:fim
pause
