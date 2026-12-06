"""Gera tudo de referencias/dados-do-jogo/ a partir do jogo instalado.

Uso (raiz do repo):  python ferramentas/dados_jogo/gerar.py [caminho/da/pasta/media]
Ordem: scripts e traduções (extrair.py) -> tabelas Lua (extrair_lua.py) -> regras do jar (extrair_jar.py).
"""
import os, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extrair  # noqa: E402,F401
import extrair_lua  # noqa: E402,F401
import extrair_jar  # noqa: E402,F401
