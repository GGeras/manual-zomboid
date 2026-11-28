@echo off
chcp 65001 >nul
cd /d "%~dp0.."
set B=jose/regras-ep26
for /f %%i in ('git branch --show-current') do set ATUAL=%%i
if not "%ATUAL%"=="main" (echo Branch atual: %ATUAL%. Precisa ser main. & goto erro)
git pull --ff-only || goto erro
py -3 ferramentas\validar.py || goto erro
git switch -c %B% || goto erro
git lfs install --local >nul 2>&1
git add CHANGELOG.md canal/checklist-producao.md canal/criterios-de-aceite.md canal/lugares-de-gravacao.md canal/processo/05-episodios-recentes-e-licoes.md canal/processo/06-animacao-e-modelos.md ferramentas/validar.py ferramentas/subir-regras.bat ferramentas/previa-ep26.bat ferramentas/render-ep26-final.bat videos/README.md roteiros/ep26-fome-e-peso.md info-validada projeto/ep26.js projeto/ep26.cfg.js projeto/ep26.ep.json projeto/pipeline/post.py projeto/pipeline/fatos.json projeto/audio/n26.mp3 projeto/audio/n26_v1.mp3 projeto/audio/ns26.json projeto/assets/estante_cheia.png || goto erro
git commit -m "docs: EP26 publicado, regras novas e correção do validar" -m "Por quê: EP26 aprovado; reduzir retrabalho e tokens nos próximos rascunhos." -m "Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>" -m "Claude-Session: https://claude.ai/code/session_01Dp9uhQKd2UDoZRGbDKAs2S" -- CHANGELOG.md canal/checklist-producao.md canal/criterios-de-aceite.md canal/lugares-de-gravacao.md canal/processo/05-episodios-recentes-e-licoes.md canal/processo/06-animacao-e-modelos.md ferramentas/validar.py ferramentas/subir-regras.bat ferramentas/previa-ep26.bat ferramentas/render-ep26-final.bat videos/README.md roteiros/ep26-fome-e-peso.md info-validada projeto/ep26.js projeto/ep26.cfg.js projeto/ep26.ep.json projeto/pipeline/post.py projeto/pipeline/fatos.json projeto/audio/n26.mp3 projeto/audio/n26_v1.mp3 projeto/audio/ns26.json projeto/assets/estante_cheia.png || goto erro
git push -u origin %B% || goto erro
set C=%TEMP%\pr-regras.md
> "%C%" echo EP26 publicado, regras com os aprendizados dele e correção do validar.
>> "%C%" echo.
>> "%C%" echo Por quê: EP26 aprovado; reduzir retrabalho e tokens nos próximos rascunhos.
>> "%C%" echo.
>> "%C%" echo 🤖 Generated with [Claude Code](https://claude.com/claude-code)
>> "%C%" echo.
>> "%C%" echo https://claude.ai/code/session_01Dp9uhQKd2UDoZRGbDKAs2S
gh pr create --base main --head %B% --title "docs: EP26 publicado, regras novas e correção do validar" --body-file "%C%" || goto erro
git switch main
echo.
echo PRONTO. Com o validar verde no PR, fazer "Squash and merge".
pause
exit /b 0
:erro
echo.
echo PAROU. Mande um print desta janela para o Claude.
pause
exit /b 1
