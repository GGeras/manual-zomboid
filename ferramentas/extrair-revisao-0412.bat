@echo off
chcp 65001 >nul
rem Extrai do jogo o que falta para a revisao do catalogo 04/12: armarios superiores da cozinha, tapetes maiores,
rem mesas de 2 ladrilhos (casa) e a caixa de pesca (lago: malha e textura). Vao para referencias\sprites-candidatos
rem e sobem numa branch. Depois: avise o Claude.
if not "%~1"=="_novo" (cmd /k ""%~f0" _novo" & exit /b)
cd /d "%~dp0.."
set PYTHONUTF8=1
set "MEDIA=C:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" set "MEDIA=D:\SteamLibrary\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" for %%L in (C D E F G H) do for %%P in ("%%L:\SteamLibrary\steamapps\common\ProjectZomboid\media" "%%L:\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Games\Steam\steamapps\common\ProjectZomboid\media") do if exist %%P set "MEDIA=%%~P"
if not exist "%MEDIA%" echo Jogo nao encontrado neste PC. Ajuste o caminho em MEDIA. & goto :fim
set PY=python
where py >nul 2>nul && set PY=py -3
git fetch origin
git switch main
git pull --ff-only
%PY% -m pip install -q pillow >nul 2>nul
for %%S in (fixtures_counters_01_ floors_rugs_01_ furniture_tables_high_01_) do %PY% projeto\pipeline\pz\unpack.py "%MEDIA%\texturepacks\Tiles2x.pack" referencias\sprites-candidatos %%S
%PY% projeto\pipeline\pz\unpack.py "%MEDIA%\texturepacks\Tiles2x.floor.pack" referencias\sprites-candidatos floors_rugs_01_
rem caixa de pesca: qualquer malha/textura com tackle no nome
if not exist referencias\sprites-candidatos\modelos mkdir referencias\sprites-candidatos\modelos
for /r "%MEDIA%\models_X" %%F in (*ackle*) do copy /y "%%F" referencias\sprites-candidatos\modelos\ >nul
for /r "%MEDIA%\textures" %%F in (*ackle*) do copy /y "%%F" referencias\sprites-candidatos\modelos\ >nul
dir /b referencias\sprites-candidatos\modelos
git switch -c jose/revisao-0412-extrair 2>nul || git switch jose/revisao-0412-extrair
git add referencias\sprites-candidatos
git commit -m "ref: candidatos da revisao 04/12 (armarios, tapetes, mesas, caixa de pesca)" -m "Por que: revisao do catalogo 04/12 pede armarios superiores, tapete maior e caixa de pesca iguais ao jogo"
git push -u origin jose/revisao-0412-extrair
echo.
echo PRONTO - avise o Claude.
:fim
pause
