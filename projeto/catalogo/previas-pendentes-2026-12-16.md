# Prévias do catálogo que faltaram (16/12/2026)

Render em lotes (`python ferramentas/catalogo_lotes.py`), 35 lotes, tudo subido à Central: **9599 de 9625 em dia**.
Ficaram **26 sem prévia**: falharam no render dos lotes (causa ainda não vista).

| grupo | ids |
|---|---|
| clarão de arma (17) | `efeito.clarao_assault_rifle`, `_assault_rifle02`, `_handgun02`, `_handgun03`, `_hunting_rifle`, `_m14`, `_revolver`, `_revolver_cap_gun`, `_revolver_long`, `_revolver_short`, `_rifle_cap_gun`, `_shotgun`, `_shotgun_double_barrel`, `_shotgun_double_barrel_sawed_off`, `_shotgun_sawed_off`, `_sniper_rifle`, `_varmint_rifle` |
| traçante (7) | `efeito.tracante_bullets_223`, `_bullets_308`, `_bullets_38`, `_bullets_44`, `_bullets_45`, `_bullets_556`, `_shotgun_shells` |
| outros (2) | `efeito.marca_sangue_arma`, `objeto.rolling pin` (id com espaço: pode quebrar a linha de comando do `.bat`) |

## Retomar
1. `$env:PYTHONPATH="$PWD\projeto\pipeline"`: sem isso o `catalogo_central.py --conferir` mostra 0 itens (não acha o módulo `progresso`).
2. `python plataforma/scripts/catalogo_central.py --conferir` (lista o que falta).
3. `ferramentas\catalogo.bat <id>` em um id de cada grupo, para ver o erro; corrigir e rodar `python ferramentas/catalogo_lotes.py`.
