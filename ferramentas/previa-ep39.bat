@echo off
chcp 65001 >nul
rem Manual Zomboid - PREVIA do EP39 (Couro e peles). Um clique. Rode a partir desta pasta (ep39-previa), que fica na main.
rem O cfg/cenas do EP39 estao na main; a branch claude/ep39-dados so tem os fatos (e esta presa em outra pasta).
call "%~dp0previa.bat" 39 main
exit /b %errorlevel%
