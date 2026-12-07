#!/usr/bin/env python3
"""catalogo_lotes.py [tamanho=100] — renderiza e sobe à Central, em lotes, as prévias do catálogo que faltam.
Lê a lista de `catalogo_central.py --conferir` (linha "Renderizar:"), chama `ferramentas/catalogo.bat` por lote (o .bat detecta a placa
e sobe as prévias ao fim de cada lote) e confere no final. Pode parar e rodar de novo: recomeça do que ainda falta.
Uso (CMD, na raiz do repo, com SUPABASE_SECRET_KEY no .env):  python ferramentas/catalogo_lotes.py   |   python ferramentas/catalogo_lotes.py 50"""
import os, subprocess, sys
RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
CENTRAL = os.path.join(RAIZ, 'plataforma', 'scripts', 'catalogo_central.py')
env = {**os.environ, 'PYTHONUTF8': '1'}
def faltam():
    out = subprocess.run([sys.executable, CENTRAL, '--conferir'], cwd=RAIZ, capture_output=True, text=True, env=env, encoding='utf-8').stdout
    for l in out.splitlines():
        if l.startswith('Renderizar:'):
            return l.split('catalogo.bat', 1)[1].split()
    return []
if __name__ == '__main__':
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 100
    ids = faltam(); print(len(ids), 'prévias faltam')
    for k in range(0, len(ids), n):
        lote = ids[k:k + n]; print(f'=== lote {k // n + 1}/{(len(ids) + n - 1) // n} ({len(lote)} itens)', flush=True)
        subprocess.run(['cmd', '/c', os.path.join('ferramentas', 'catalogo.bat'), *lote], cwd=RAIZ, env={**env, 'NOPAUSE': '1'}, stdin=subprocess.DEVNULL)
    print(len(faltam()), 'ainda faltam (itens fora do banco só entram depois do merge e do sync)')
