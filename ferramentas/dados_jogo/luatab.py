"""Leitor tolerante de tabelas Lua declarativas do jogo (definições de horta, animais, exercícios, coleta...).

Entende atribuições  a.b["c"].d = <valor>  com tabelas, textos, números, contas simples (18 * 7),
true/false/nil, "x or {}" e getText("CHAVE") (vira o texto PT-BR quando há tradução).
Linhas que não são atribuição (funções, laços) são puladas. Uso: ler(caminho, pt) -> dict global.
"""
import re

TOK = re.compile(r'''\s*(?:(--\[\[.*?\]\])|(--[^\n]*)|(\[\[.*?\]\])|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|'''
                 r'''(\d+\.?\d*(?:[eE][-+]?\d+)?|\.\d+)|([A-Za-z_]\w*)|(==|~=|<=|>=|\.\.\.|\.\.|[-+*/%^#<>=(){}\[\];:,.]))''', re.S)


def tokens(txt):
    out, pos = [], 0
    while pos < len(txt):
        m = TOK.match(txt, pos)
        if not m or m.end() == pos:
            pos += 1
            continue
        pos = m.end()
        if m.group(1) or m.group(2):
            out.append(('nl', ''))
            continue
        if m.group(3):
            out.append(('str', m.group(3)[2:-2]))
        elif m.group(4):
            out.append(('str', bytes(m.group(4)[1:-1], 'utf-8').decode('unicode_escape', 'ignore')
                        if '\\' in m.group(4) else m.group(4)[1:-1]))
        elif m.group(5):
            out.append(('num', float(m.group(5))))
        elif m.group(6):
            out.append(('id', m.group(6)))
        else:
            out.append(('op', m.group(7)))
        # marca quebra de linha (para recuperar de erro)
        if '\n' in txt[m.start():m.end() - len(m.group(0).lstrip())]:
            out.insert(len(out) - 1, ('nl', ''))
    return out


class Falha(Exception):
    pass


class Leitor:
    def __init__(self, txt, pt=None):
        self.t = [x for x in tokens(txt)]
        self.i = 0
        self.g = {}
        self.pt = pt or {}

    def pula_nl(self):
        while self.i < len(self.t) and self.t[self.i][0] == 'nl':
            self.i += 1

    def ve(self, k=0):
        j, n = self.i, -1
        while j < len(self.t):
            if self.t[j][0] != 'nl':
                n += 1
                if n == k:
                    return self.t[j]
            j += 1
        return ('fim', None)

    def pega(self):
        self.pula_nl()
        if self.i >= len(self.t):
            raise Falha('fim')
        x = self.t[self.i]
        self.i += 1
        return x

    def espera(self, op):
        x = self.pega()
        if x != ('op', op):
            raise Falha(f'esperava {op}, veio {x}')

    # ---------------- caminho
    def caminho(self):
        tp, v = self.pega()
        if tp != 'id' or v in ('local', 'function', 'if', 'for', 'while', 'return', 'end', 'do', 'then', 'else'):
            if tp == 'id' and v == 'local':
                return self.caminho()
            raise Falha('não é atribuição')
        partes = [v]
        while True:
            x = self.ve()
            if x == ('op', '.'):
                self.pega()
                partes.append(self.pega()[1])
            elif x == ('op', '['):
                self.pega()
                k = self.expr()
                self.espera(']')
                partes.append(k)
            else:
                return partes

    def resolve(self, partes):
        cur = self.g
        for p in partes:
            if isinstance(cur, dict) and p in cur:
                cur = cur[p]
            else:
                return None
        return cur

    def atribui(self, partes, val):
        cur = self.g
        for p in partes[:-1]:
            if not isinstance(cur.get(p), dict):
                cur[p] = {}
            cur = cur[p]
        cur[partes[-1]] = val

    # ---------------- expressões
    def expr(self):
        v = self.e_soma()
        while self.ve() in (('id', 'or'), ('id', 'and'), ('op', '..')):
            op = self.pega()[1]
            w = self.e_soma()
            if op == 'or':
                v = v if v not in (None, False) else w
            elif op == 'and':
                v = w if v not in (None, False) else v
            else:
                v = f'{v}{w}'
        return v

    def e_soma(self):
        v = self.e_mult()
        while self.ve() in (('op', '+'), ('op', '-')):
            op = self.pega()[1]
            w = self.e_mult()
            v = (v + w if op == '+' else v - w) if all(isinstance(x, (int, float)) for x in (v, w)) else f'{v}{op}{w}'
        return v

    def e_mult(self):
        v = self.e_un()
        while self.ve() in (('op', '*'), ('op', '/'), ('op', '%')):
            op = self.pega()[1]
            w = self.e_un()
            if all(isinstance(x, (int, float)) for x in (v, w)) and not (op != '*' and w == 0):
                v = v * w if op == '*' else v / w if op == '/' else v % w
            else:
                v = f'{v}{op}{w}'
        return v

    def e_un(self):
        if self.ve() == ('op', '-'):
            self.pega()
            v = self.e_un()
            return -v if isinstance(v, (int, float)) else f'-{v}'
        if self.ve() == ('id', 'not'):
            self.pega()
            return not self.e_un()
        return self.e_prim()

    def e_prim(self):
        tp, v = self.ve()
        if tp == 'num':
            self.pega()
            return int(v) if float(v).is_integer() else v
        if tp == 'str':
            self.pega()
            return v
        if (tp, v) == ('op', '{'):
            return self.tabela()
        if (tp, v) == ('op', '('):
            self.pega()
            r = self.expr()
            self.espera(')')
            return r
        if tp == 'id':
            if v in ('true', 'false', 'nil'):
                self.pega()
                return {'true': True, 'false': False, 'nil': None}[v]
            if v == 'function':
                raise Falha('função')
            partes = self.caminho()
            # chamada
            if self.ve() == ('op', '(') or self.ve() == ('op', ':'):
                if self.ve() == ('op', ':'):
                    self.pega()
                    partes.append(self.pega()[1])
                self.espera('(')
                args = []
                while self.ve() != ('op', ')'):
                    args.append(self.expr())
                    if self.ve() == ('op', ','):
                        self.pega()
                self.espera(')')
                nome = '.'.join(str(p) for p in partes)
                if nome in ('getText', 'getTextOrNull') and args:
                    return self.pt.get(args[0], args[0])
                return f'{nome}({", ".join(map(str, args))})'
            r = self.resolve(partes)
            return r if r is not None else '.'.join(str(p) for p in partes)
        raise Falha(f'valor inesperado {tp} {v}')

    def tabela(self):
        self.espera('{')
        lista, dic = [], {}
        while self.ve() != ('op', '}'):
            tp, v = self.ve()
            if tp == 'id' and self.ve(1) == ('op', '='):
                self.pega()
                self.pega()
                dic[v] = self.expr()
            elif (tp, v) == ('op', '['):
                self.pega()
                k = self.expr()
                self.espera(']')
                self.espera('=')
                dic[k] = self.expr()
            else:
                lista.append(self.expr())
            if self.ve() in (('op', ','), ('op', ';')):
                self.pega()
        self.espera('}')
        if dic and lista:
            dic.update({i + 1: x for i, x in enumerate(lista)})
            return dic
        return dic if dic else lista

    # ---------------- programa
    def roda(self):
        while self.i < len(self.t):
            ini = self.i
            try:
                partes = self.caminho()
                self.espera('=')
                val = self.expr()
                self.atribui(partes, val)
                if self.ve() == ('op', ';'):
                    self.pega()
            except (Falha, IndexError, TypeError, KeyError, ValueError):
                # pula até a próxima linha
                self.i = ini + 1
                while self.i < len(self.t) and self.t[self.i][0] != 'nl':
                    self.i += 1
        return self.g


def ler(caminho, pt=None, base=None):
    with open(caminho, encoding='utf-8', errors='replace') as f:
        txt = f.read()
    lt = Leitor(txt, pt)
    if base:
        lt.g = base
    return lt.roda()
