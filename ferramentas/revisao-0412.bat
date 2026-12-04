@echo off
chcp 65001 >nul
rem Manual Zomboid - REVISAO DO CATALOGO 04/12: tudo num .bat so (PC com o jogo).
rem 1. reextrai os clipes com o tempo certo das chaves  2. extrai sprites e caixa de pesca que faltam
rem 3. gera e sobe as previas dos 26 itens (catalogo.bat)  4. commit + push na branch jose/revisao-0412. Depois: avise o Claude.
rem Se parou no passo 4: revisao-0412.bat commit  (so renomeia, valida e sobe; nao refaz 1-3)
if not "%~1"=="_novo" (cmd /k ""%~f0" _novo %*" & exit /b)
cd /d "%~dp0.."
set PYTHONUTF8=1
set "BRANCH=jose/revisao-0412"
set "CAND=projeto\candidatos-0412"
set "MEDIA=C:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" set "MEDIA=D:\SteamLibrary\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" for %%L in (C D E F G H) do for %%P in ("%%L:\SteamLibrary\steamapps\common\ProjectZomboid\media" "%%L:\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Games\Steam\steamapps\common\ProjectZomboid\media") do if exist %%P set "MEDIA=%%~P"
if not exist "%MEDIA%" echo Jogo nao encontrado neste PC. Ajuste o caminho em MEDIA. & goto :fim
set PY=python
where py >nul 2>nul && set PY=py -3
if /i "%~2"=="commit" goto :passo4
rem ja rodou 1-3 nesta branch (candidatos extraidos)? retoma direto no passo 4
for /f %%B in ('git branch --show-current') do set "CUR=%%B"
if "%CUR%"=="%BRANCH%" if exist referencias\sprites-candidatos goto :passo4
if "%CUR%"=="%BRANCH%" if exist %CAND% goto :passo4

echo === 0/4 main atualizada + branch jose/revisao-0412
git fetch origin || goto :erro
git switch main || goto :erro
git pull --ff-only || goto :erro
git switch -c %BRANCH% 2>nul || git switch %BRANCH% || goto :erro
git lfs pull || goto :erro
%PY% -m pip install -q pillow numpy >nul 2>nul

echo === 1/4 reextraindo clipes (tempo certo das chaves)
set "CLIPES=cow_eat cow_walk cow_run s_band_rleg s_climbwin s_eatbowl s_eatcan s_hammer_low s_painhead1 s_painleg s_petcow s_satwipehead s_smoke"
pushd projeto
%PY% pipeline\pz\add_clips.py "%MEDIA%" --so %CLIPES% || (popd & goto :erro)
%PY% pipeline\pz\add_animais.py "%MEDIA%" --so %CLIPES% || (popd & goto :erro)
popd

echo === 2/4 extraindo sprites (armarios, tapetes, mesas) e caixa de pesca
for %%S in (fixtures_counters_01_ furniture_tables_high_01_) do %PY% projeto\pipeline\pz\unpack.py "%MEDIA%\texturepacks\Tiles2x.pack" %CAND% %%S
%PY% projeto\pipeline\pz\unpack.py "%MEDIA%\texturepacks\Tiles2x.pack" %CAND% floors_rugs_01_
%PY% projeto\pipeline\pz\unpack.py "%MEDIA%\texturepacks\Tiles2x.floor.pack" %CAND% floors_rugs_01_
if not exist %CAND%\modelos mkdir %CAND%\modelos
for /r "%MEDIA%\models_X" %%F in (*ackle*) do copy /y "%%F" %CAND%\modelos\ >nul
for /r "%MEDIA%\textures" %%F in (*ackle*) do copy /y "%%F" %CAND%\modelos\ >nul
dir /b %CAND%\modelos

echo === 3/4 previas dos 26 itens (gera, renderiza e sobe para a Central)
set NOPAUSE=1
call "%~dp0catalogo.bat" animacao.cow_eat animacao.cow_run animacao.cow_walk animacao.hen_eat animacao.hen_idle animacao.hen_run animacao.hen_walk animacao.rooster_eat animacao.rooster_idle animacao.rooster_run animacao.rooster_walk animacao.s_asleep animacao.s_band_larm animacao.s_band_rleg animacao.s_climbwin animacao.s_eatbowl animacao.s_eatcan animacao.s_hammer_low animacao.s_painhead1 animacao.s_painleg animacao.s_petcow animacao.s_satwipehead animacao.s_smoke cenario.casaDentro cenario.fazenda cenario.lago
cd /d "%~dp0.."

echo === 4/4 commit e push
:passo4
rem candidatos ficam fora de referencias\ (la o validar exige nomes minusculos com hifen)
if exist referencias\sprites-candidatos (robocopy referencias\sprites-candidatos %CAND% /e /move /njh /njs /ndl /nfl >nul & if exist referencias\sprites-candidatos rmdir /s /q referencias\sprites-candidatos)
%PY% ferramentas\validar.py || goto :erro
git add projeto\assets\pz\models.js projeto\assets\animais.js projeto\catalogo\catalogo.json %CAND%
git commit -m "fix(catalogo): clipes reextraidos com o tempo certo + candidatos da revisao 04/12" -m "Por que: revisao do catalogo 04/12 (pes deslizando, mao longe da perna, perna da vaca; armarios, tapete maior e caixa de pesca)" || goto :erro
git push -u origin %BRANCH% || goto :erro
echo.
echo PRONTO - avise o Claude.
goto :fim
:erro
echo ERRO - veja a mensagem acima.
:fim
pause
