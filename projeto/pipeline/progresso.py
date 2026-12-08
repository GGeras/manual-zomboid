"""progresso.py — barra de progresso no terminal para os renders (prévia, final, catálogo) e o envio à Central.

    pr = Progresso(total, 'render')       # total de tarefas
    pr.inicia(nome); pr.ok(nome); pr.erro(nome)   # de qualquer thread
    pr.log('texto')                       # linha de log por cima da barra
    pr.fim()                              # linha final com o resumo

A barra mostra: concluídos/total, %, ok, erro, rodando, faltam, tempo, previsão e o que está rodando. Sem progresso há `PARADO_S` segundos
vira "PARADO há mm:ss" (o Chrome do render às vezes trava: dá para ver na hora). Só ASCII (o cmd do Windows quebra com acento/bloco).
SEM_BARRA=1 (no .bat: set SEM_BARRA=1) desliga a linha que se atualiza.
Terminal interativo: uma linha que se atualiza (a cada 1 s). Redirecionado para arquivo: uma linha de resumo por tarefa concluída."""
import sys, os, time, threading, shutil

PARADO_S = 90


def _t(s):
    s = int(max(0, s)); h, r = divmod(s, 3600); m, s = divmod(r, 60)
    return f'{h}:{m:02d}:{s:02d}' if h else f'{m:02d}:{s:02d}'


class Progresso:
    def __init__(self, total, rotulo='render', largura=24):
        self.total, self.rotulo, self.larg = max(0, total), rotulo, largura
        self.n_ok = self.n_erro = 0; self.rodando = {}; self.t0 = self.ultimo = time.time(); self.lk = threading.Lock()
        self.tty = sys.stdout.isatty() and os.environ.get('SEM_BARRA') != '1'; self.ativo = True; self.ult_nome = ''; self.tam = 0
        if self.tty:
            threading.Thread(target=self._loop, daemon=True).start()
        self._desenha()

    # ---- eventos
    def inicia(self, nome):
        with self.lk: self.rodando[nome] = time.time(); self.ultimo = time.time()
        self._desenha()

    def _fecha(self, nome, ok):
        with self.lk:
            self.rodando.pop(nome, None); self.ultimo = time.time(); self.ult_nome = nome
            if ok: self.n_ok += 1
            else: self.n_erro += 1
        if not self.tty: print(self.linha(), f'| {"ok" if ok else "ERRO"} {nome}', flush=True)
        else: self._desenha()

    def ok(self, nome): self._fecha(nome, True)
    def erro(self, nome): self._fecha(nome, False)

    def log(self, msg):
        with self.lk:
            self._apaga(); print(msg, flush=True)
        self._desenha()

    # ---- desenho
    def linha(self):
        feitos = self.n_ok + self.n_erro; falta = max(0, self.total - feitos - len(self.rodando))
        pct = feitos / self.total if self.total else 1
        cheio = int(round(self.larg * pct)); barra = '#' * cheio + '-' * (self.larg - cheio)
        dec = time.time() - self.t0; eta = (dec / feitos * (self.total - feitos)) if feitos else 0
        parado = time.time() - self.ultimo
        estado = f'PARADO ha {_t(parado)}!' if self.rodando and parado > PARADO_S else ('rodando' if self.rodando else ('fim' if feitos >= self.total else 'esperando'))
        l = (f'{self.rotulo} [{barra}] {feitos}/{self.total} {pct * 100:3.0f}% | ok {self.n_ok} | ERRO {self.n_erro} | rodando {len(self.rodando)} | faltam {falta}'
             f' | {_t(dec)}' + (f' (resta ~{_t(eta)})' if feitos and feitos < self.total else '') + f' | {estado}')
        if self.rodando and self.tty: l += ' | ' + ', '.join(list(self.rodando)[:2])
        return l

    def _apaga(self):
        if self.tty and self.tam: sys.stdout.write('\r' + ' ' * self.tam + '\r'); self.tam = 0

    def _desenha(self):
        if not self.tty: return
        with self.lk:
            l = self.linha(); w = shutil.get_terminal_size((120, 20)).columns - 1
            l = l[:w]; sys.stdout.write('\r' + l + ' ' * max(0, self.tam - len(l))); sys.stdout.flush(); self.tam = len(l)

    def _loop(self):
        while self.ativo: time.sleep(1); self._desenha()

    def fim(self):
        self.ativo = False
        if self.tty:
            self._desenha(); print()
        else: print(self.linha(), flush=True)
