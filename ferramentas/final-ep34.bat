@echo off
chcp 65001 >nul
rem Manual Zomboid - EP34 (Sementes) FINAL: atualiza o repo (branch claude/dados-34-39), usa a voz real do ElevenLabs que ja esta no repo e renderiza com capa v5.
rem Saida: projeto\out\Video 34 - Sementes\video.mp4. Depois do merge do PR, apague a linha 34 de ferramentas\branches.txt.
call "%~dp0final.bat" 34 claude/dados-34-39
