@echo off
chcp 65001 >nul
title Manual Zomboid - instalar
cd /d "%~dp0.."
echo === Manual Zomboid: instalacao ===
where winget >nul 2>nul || (echo ERRO: winget nao encontrado. Atualize o "Instalador de Aplicativo" na Microsoft Store. & pause & exit /b 1)
set FALTOU=0
where node >nul 2>nul || (echo Instalando Node.js LTS... & winget install -e --id OpenJS.NodeJS.LTS --silent --accept-package-agreements --accept-source-agreements & set FALTOU=1)
where py >nul 2>nul || where python >nul 2>nul || (echo Instalando Python 3.12... & winget install -e --id Python.Python.3.12 --silent --accept-package-agreements --accept-source-agreements & set FALTOU=1)
where git >nul 2>nul || (echo Instalando Git for Windows ^(Git Bash, usado pelo Claude Code^)... & winget install -e --id Git.Git --silent --accept-package-agreements --accept-source-agreements & set FALTOU=1)
where ffmpeg >nul 2>nul || (echo Instalando ffmpeg... & winget install -e --id Gyan.FFmpeg --silent --accept-package-agreements --accept-source-agreements & set FALTOU=1)
if not exist "C:\Program Files\Google\Chrome\Application\chrome.exe" if not exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" (echo Instalando Google Chrome... & winget install -e --id Google.Chrome --silent --accept-package-agreements --accept-source-agreements & set FALTOU=1)
if "%FALTOU%"=="1" (echo. & echo Programas instalados. FECHE esta janela e rode instalar.bat DE NOVO para terminar. & pause & exit /b 0)
set PY=python
where py >nul 2>nul && set PY=py -3
git lfs install >nul 2>nul
echo Instalando bibliotecas Python...
%PY% -m pip install --upgrade pip >nul
%PY% -m pip install -r requirements.txt || (echo AVISO: piper-tts falhou - so a voz de rascunho fica sem funcionar. & %PY% -m pip install numpy pillow)
rem Voz provisoria Qwen3-TTS (Bruno 19/12): so em PC com NVIDIA, venv proprio .venv-qwen (fora do git). Sem ele o tts_rascunho usa o Piper.
set "NV="
where nvidia-smi >nul 2>nul && set NV=1
if exist "%SystemRoot%\System32\nvidia-smi.exe" set NV=1
if not defined NV goto :semqwen
if exist ".venv-qwen\Scripts\python.exe" goto :qwenextra
echo Instalando a voz provisoria Qwen3-TTS (~5 GB, mais ~4 GB do modelo no primeiro uso)...
set "QT=--index-url https://download.pytorch.org/whl/cu128 torch torchaudio"
%PY% -m venv .venv-qwen || goto :qwenfalhou
.venv-qwen\Scripts\python -m pip install %QT% || goto :qwenfalhou
.venv-qwen\Scripts\python -m pip install qwen-tts soundfile faster-whisper || goto :qwenfalhou
rem o qwen-tts pode trocar o torch pelo de CPU: volta o da GPU (cu128 = RTX 50xx)
.venv-qwen\Scripts\python -m pip install --force-reinstall --no-deps %QT% || goto :qwenfalhou
goto :semqwen
:qwenextra
rem venv ja existia: garante o faster-whisper (corta a voz v2 nas falas, Bruno 19/12)
.venv-qwen\Scripts\python -m pip install -q faster-whisper || goto :qwenfalhou
goto :semqwen
:qwenfalhou
echo AVISO: Qwen3-TTS falhou - a voz de rascunho fica no Piper.
:semqwen
echo Instalando bibliotecas Node...
call npm install --no-audit --no-fund || (echo ERRO no npm install & pause & exit /b 1)
echo.
echo === Pronto! Teste a velocidade com:  ferramentas\rodar.bat teste ===
pause
