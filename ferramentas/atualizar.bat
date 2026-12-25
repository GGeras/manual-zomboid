@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
rem Manual Zomboid - ATUALIZAR o repo para um episodio (usado por previa.bat e final.bat; pode rodar sozinho).
rem Uso: atualizar.bat NN [branch]
rem Faz: git fetch, escolhe a branch (arg > branches.txt > remota *epNN* mais recente > main), troca, git pull --ff-only e git lfs pull.
rem Nunca apaga trabalho: se houver alteracao local sua (arquivo versionado), para e avisa.
cd /d "%~dp0.."
set "NN=%~1"
if "%NN%"=="" (echo Uso: atualizar.bat NN [branch]& exit /b 1)
set "BR=%~2"
git rev-parse --git-dir >nul 2>nul
if errorlevel 1 (echo ERRO: esta pasta nao e um repositorio git. Rode "git status" e chame o Claude.& exit /b 1)
echo [git] Buscando novidades...
git fetch origin || (echo ERRO no git fetch ^(internet?^).& exit /b 1)
rem arquivos que os .bat reescrevem sozinhos (tempos da voz provisoria e fatos gerados): voltam ao do git, sao refeitos no render
git checkout -- "projeto/ep%NN%.cfg.js" projeto/pipeline/fatos.json 2>nul
set "SUJO="
for /f "delims=" %%L in ('git status --porcelain --untracked-files=no') do set "SUJO=1"
if defined SUJO (
  echo.
  echo PARADO: ha alteracao sua nao salva no repo ^(abaixo^). Para nao perder nada, o .bat nao atualiza.
  echo Salve ^(commit^) ou descarte ^(git restore^) e rode de novo, ou chame o Claude.
  git status --short --untracked-files=no
  exit /b 1
)
if not defined BR for /f "tokens=1,* delims==" %%A in ('findstr /b /c:"%NN%=" "%~dp0branches.txt" 2^>nul') do set "BR=%%B"
if defined BR (git rev-parse --verify --quiet "origin/!BR!" >nul || set "BR=")
if not defined BR for /f "tokens=1" %%B in ('git branch -r --sort=-committerdate --list "origin/*ep%NN%*" 2^>nul') do if not defined BR set "BR=%%B"
if defined BR set "BR=!BR:origin/=!"
if not defined BR set "BR=main"
echo [git] Branch do EP%NN%: !BR!
git switch "!BR!" || (echo ERRO ao trocar para !BR!.& exit /b 1)
git pull --ff-only || (echo ERRO no git pull ^(a branch local divergiu da remota^). Chame o Claude com a saida acima.& exit /b 1)
git lfs pull || (echo ERRO no git lfs pull.& exit /b 1)
for /f "delims=" %%C in ('git log -1 "--format=%%h %%s"') do echo [git] Versao: %%C
exit /b 0
