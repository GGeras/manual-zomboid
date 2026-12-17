@echo off
chcp 65001 >nul
rem Manual Zomboid - bibliotecas automaticas: instala o que faltar (Node/Python/ffmpeg/Chrome via instalar.bat; playwright-core via npm; scipy/numpy/pillow via pip).
rem Uso nos .bat: call "%~dp0libs.bat" || goto :erro      (PC novo roda sozinho, sem passo manual)
cd /d "%~dp0.."
set FALTA=0
where node >nul 2>nul || set FALTA=1
where git >nul 2>nul || set FALTA=1
where ffmpeg >nul 2>nul || set FALTA=1
where py >nul 2>nul || where python >nul 2>nul || set FALTA=1
if "%FALTA%"=="1" (
  echo Faltam programas neste PC. Rodando instalar.bat...
  call "%~dp0instalar.bat"
  echo Depois que o instalar.bat terminar, FECHE esta janela e abra este .bat de novo.
  exit /b 1
)
rem reinstala tambem quando a versao instalada nao e a do package.json (ex.: playwright-core atualizado)
node -e "process.exit(require('./node_modules/playwright-core/package.json').version===require('./package.json').dependencies['playwright-core']?0:1)" >nul 2>nul || (
  echo Instalando bibliotecas Node ^(primeira vez neste PC ou versao nova^)...
  call npm install --no-audit --no-fund || exit /b 1
)
set PY=python
where py >nul 2>nul && set PY=py -3
%PY% -c "import scipy, numpy, PIL" >nul 2>nul || (echo Instalando bibliotecas Python... & %PY% -m pip install -q scipy numpy pillow || exit /b 1)
exit /b 0
