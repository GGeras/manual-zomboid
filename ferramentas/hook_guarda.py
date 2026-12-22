#!/usr/bin/env python3
"""Hooks do Claude Code (.claude/settings.json): regras do CLAUDE.md que a maquina cumpre sozinha.
  inicio : SessionStart -> git fetch, atraso em relacao a origin/main e notas abertas da Central (CLAUDE.md 8)
  guarda : PreToolUse   -> barra build.py direto (CLAUDE.md 4.8), edicao de fatos.json (2) e commit com erro no validar.py (7)
Falha do proprio hook nunca trava o trabalho: sai com 0."""
import json, os, re, subprocess, sys

RAIZ = os.environ.get('CLAUDE_PROJECT_DIR') or os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = re.compile(r'(?:^|[;&|]\s*|\n\s*)(?:python3?|py3?(?:\s+-3)?)\s+(?:-\S+\s+)*["\']?[\w./\\:-]*build\.py')
COMMIT = re.compile(r'(?:^|[;&|]\s*|\n\s*)git\s+(?:-C\s+\S+\s+)?commit\b')

def run(cmd, t=60):
    return subprocess.run(cmd, cwd=RAIZ, capture_output=True, text=True, encoding='utf-8', errors='replace',
                          timeout=t, env=dict(os.environ, PYTHONUTF8='1'))

def nega(motivo):
    print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny',
                                             'permissionDecisionReason': motivo}}))

def guarda(d):
    i = d.get('tool_input') or {}
    cmd, arq = i.get('command') or '', (i.get('file_path') or '').replace('\\', '/')
    if arq.endswith('projeto/pipeline/fatos.json'):
        return nega('fatos.json e gerado: rode python ferramentas/validar.py --gerar (CLAUDE.md 2).')
    if BUILD.search(cmd):
        return nega('Nao chamar build.py direto: use ferramentas/previa.bat NN ou final.bat NN (CLAUDE.md 4.8).')
    if COMMIT.search(cmd):
        r = run([sys.executable, 'ferramentas/validar.py'], 120)
        if r.returncode:
            erros = [l for l in (r.stdout + r.stderr).splitlines() if l.startswith('ERRO')][:15]
            nega('validar.py reprovou, commit barrado (CLAUDE.md 7):\n' + '\n'.join(erros or ['rode python ferramentas/validar.py']))

def inicio():
    saida = []
    if not run(['git', 'fetch', '-q', 'origin'], 40).returncode:
        n = run(['git', 'rev-list', '--count', 'HEAD..origin/main']).stdout.strip()
        saida.append(f'git fetch feito: {n} commit(s) da origin/main faltando nesta branch.' +
                     ('' if n == '0' else ' Rode git merge origin/main antes de trabalhar.'))
    p = run([sys.executable, 'plataforma/scripts/regras_central.py', '--pendencias'], 40).stdout.strip()
    if p: saida.append(p[:2000])
    print('\n'.join(saida))

if __name__ == '__main__':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        if sys.argv[1] == 'inicio': inicio()
        else: guarda(json.loads(sys.stdin.buffer.read().decode('utf-8')))
    except Exception as e:
        print(f'hook_guarda: {e}', file=sys.stderr)
