@echo off
chcp 65001 >nul
rem Manual Zomboid - REEXTRAI animacoes do jogo COM o tempo certo das chaves (pipeline/pz/add_clips.py, 04/12).
rem Uso: reextrair-clips.bat s_eatbowl s_smoke cow_eat   (so esses clipes; o resto do models.js/animais.js fica igual)
rem Depois: catalogo.bat animacao.s_eatbowl ...  (gera e sobe as previas)
cd /d "%~dp0.."
set PYTHONUTF8=1
if "%~1"=="" echo Informe os clipes. Ex.: reextrair-clips.bat s_eatbowl cow_eat & goto :fim
set "MEDIA=C:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" set "MEDIA=D:\SteamLibrary\steamapps\common\ProjectZomboid\media"
if not exist "%MEDIA%" for %%L in (C D E F G H) do for %%P in ("%%L:\SteamLibrary\steamapps\common\ProjectZomboid\media" "%%L:\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media" "%%L:\Games\Steam\steamapps\common\ProjectZomboid\media") do if exist %%P set "MEDIA=%%~P"
if not exist "%MEDIA%" echo Jogo nao encontrado neste PC. Ajuste o caminho em MEDIA. & goto :fim
set PY=python
where py >nul 2>nul && set PY=py -3
git lfs pull --include="projeto/assets/pz/models.js,projeto/assets/animais.js"
cd /d "%~dp0..\projeto"
rem humanos/zumbis (lista.json) e animais (add_animais.py): cada um so mexe nos clipes que conhece
%PY% pipeline\pz\add_clips.py "%MEDIA%" --so %* || goto :erro
%PY% pipeline\pz\add_animais.py "%MEDIA%" --so %* || goto :erro
echo.
echo Pronto. Agora: ferramentas\catalogo.bat com os itens (animacao.^<clipe^>).
goto :fim
:erro
echo ERRO - veja a mensagem acima.
:fim
if not "%NOPAUSE%"=="1" pause
