"""Portão único do episódio (Bruno, 20/12: "acabe com os erros repetidos"). Roda TODAS as conferências automáticas e reprova
(código 1) se houver ERRO. O build.py chama na etapa `revisar`: antes da prévia (rascunho) e antes do render final. Sem passar, não renderiza.
Uso, na pasta projeto/:  python ../ferramentas/revisar.py NN
  PZ_REVISAR_AVISO=1  lista os erros mas não reprova (só para destravar uma prévia de teste; nunca no final)

Conferências (cada uma é um portão de canal/portoes.md):
  1. voz      ferramentas/conferir_voz.py: nenhuma pausa longa no MEIO de uma fala (R33; EP56/57/58/59/60 tinham)
  2. quadro   pipeline/inspect.mjs: personagem cortado/fora/escondido/atrás do título/escuro, modal cobrindo, objeto flutuando/afundando,
              atravessando móvel, texto vazando, luz fora do ambiente, vazio preto, chão liso, nada novo há 3 s, erro da página, LUZ/CERCA do console
  3. saltos   pipeline/saltos.mjs: troca de pose seca (R30)
  4. roteiro  ferramentas/validar.py --ep NN: decupagem, catálogo, fatos
Saída: out/Video NN - Nome/revisao.txt (o que o Claude lê e o Bruno vê). Exceção só pelo "aceitos" do epNN.ep.json, com o motivo.
"""
import sys, os, re, json, subprocess, time
nn = sys.argv[1]
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(os.path.dirname(AQUI), 'projeto'); os.chdir(PROJ)
man = json.load(open(f'ep{nn}.ep.json', encoding='utf-8')); OUT = f'out/Video {nn} - {man["nome"]}'; os.makedirs(OUT, exist_ok=True)
QWEN = os.environ.get('PZ_QWEN_PY', '')   # python com o faster-whisper (.venv-qwen do instalar.bat): procura subindo as pastas (worktree incluso)
d = PROJ
while not os.path.exists(QWEN) and os.path.dirname(d) != d: d = os.path.dirname(d); QWEN = os.path.join(d, '.venv-qwen', 'Scripts', 'python.exe')
if not os.path.exists(QWEN): QWEN = sys.executable   # sem faster-whisper o conferir_voz só avisa
env = dict(os.environ, PYTHONUTF8='1')

def roda(nome, cmd):
    t = time.time(); r = subprocess.run(cmd, capture_output=True, text=True, encoding='utf-8', errors='replace', env=env)
    txt = '\n'.join(l for l in (r.stdout + '\n' + r.stderr).splitlines() if l.strip() and 'Warning' not in l and 'it/s]' not in l)
    print(f'  [{nome}] {time.time() - t:.0f} s, código {r.returncode}', flush=True); return r.returncode, txt

res = []   # (portão, erros, texto)
print(f'revisar EP{nn}:', flush=True)
c, txt = roda('voz', [QWEN, '../ferramentas/conferir_voz.py', nn]); res.append(('voz', len(re.findall(r'^ERRO', txt, re.M)) + (c not in (0, 1)), txt))
c, txt = roda('quadro', ['node', 'pipeline/inspect.mjs', nn])
rel = open(f'{OUT}/inspecao/relatorio.txt', encoding='utf-8').read() if os.path.exists(f'{OUT}/inspecao/relatorio.txt') else txt
m = re.search(r'(\d+) erro\(s\)', rel); res.append(('quadro', int(m.group(1)) if m and c == 0 else max(1, int(m.group(1)) if m else 1), rel))
c, txt = roda('saltos', ['node', 'pipeline/saltos.mjs', nn]); res.append(('saltos', 0 if c == 0 else max(1, len(re.findall(r'^\s+[\d.]+ s · pose', txt, re.M))), txt))
c, txt = roda('roteiro', [sys.executable, '../ferramentas/validar.py', '--ep', nn]); res.append(('roteiro', 0 if c == 0 else 1, txt))

tot = sum(e for _, e, _ in res)
cab = f'REVISÃO AUTOMÁTICA — EP{nn} ({man["nome"]}) — {time.strftime("%d/%m %H:%M")}\n' + \
      '\n'.join(f'  {p:8} {"OK" if e == 0 else f"{e} ERRO(S)"}' for p, e, _ in res) + \
      f'\n{"APROVADA" if tot == 0 else "REPROVADA: corrigir os ERROS (ou declarar em aceitos do ep.json, com motivo) e rodar de novo"}\n'
open(f'{OUT}/revisao.txt', 'w', encoding='utf-8').write(cab + ''.join(f'\n===== {p} =====\n{t}\n' for p, _, t in res))
print(cab)
for p, e, t in res:
    if e: print(f'--- {p} ---\n' + '\n'.join(l for l in t.splitlines() if l.startswith(('ERRO', '  ')) or 'ERRO' in l[:12])[:3000])
sys.exit(0 if tot == 0 or os.environ.get('PZ_REVISAR_AVISO') else 1)
