#!/usr/bin/env python3
"""Voz provisória para rascunho antes do ElevenLabs. Uso: tts_rascunho.py NN  (lê audio/nsNN.json)
Gera audio/nNN.mp3 e imprime T/END para o cfg.
Motor (Bruno 19/12): Qwen3-TTS com o timbre do Tygas (pipeline/tts_qwen.py, roda no venv .venv-qwen da raiz do repo, criado pelo
ferramentas/instalar.bat em PC com NVIDIA). Sem esse venv (PC sem GPU, nuvem) cai no Piper, como antes, com AVISO.
PZ_TTS_MOTOR=piper força o Piper; PZ_QWEN_PY = outro python do Qwen.
Pronúncia (Bruno 19/12): pipeline/pronuncia.json troca o que a voz lê ("XP" -> "xis pê"); vale para os dois motores; roteiro e legenda não mudam.
Fala da voz (Bruno 19/12, opcional): audio/nsNN.voz.json = mesma lista do nsNN.json (mesmo número de falas) com pontuação de fala
("Pro coelho? A Gaiola.", "Ratoeira... mas") para pausa e entonação. Só a voz lê; legenda e tempos seguem o nsNN.json.
Qwen v2 (Bruno 19/12): texto inteiro de uma vez, cortado nas pausas (pipeline/tts_qwen.py) + acabamento (MASTER: EQ, compressor, -16 LUFS).
Pausa por fala (15/12, EP49: "pausa leve entre blocos/etapas"): "pausas" no epNN.ep.json = segundos de silêncio DEPOIS de cada fala
(lista na ordem das falas; faltando, vale o PZ_TTS_GAP). Sem "pausas" = igual ao de antes.
Piper: --noise-w 0 (25/11) e PZ_TTS_LS (velocidade). Qwen: semente fixa (mesma fala = mesma duração no mesmo PC); PZ_TTS_LS não vale.
O T/END muda com o motor: o previa.bat sempre reaplica os tempos da voz que acabou de gerar. Trocar pela voz real depois e refazer os tempos com check_vo.py."""
import sys, json, subprocess, os, re, wave, tempfile
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
n = int(sys.argv[1]); V = 'tools/voices/pt-br-edresson-low.onnx'
LS = os.environ.get('PZ_TTS_LS', '0.92'); GAP = float(os.environ.get('PZ_TTS_GAP', '0.35'))   # 02/12 (EP31): voz mais calma e pausas maiores entre as frases; sem variável = igual ao de antes
fr = json.load(open(f'audio/ns{n}.json', encoding='utf-8')); tmp = tempfile.mkdtemp(prefix=f'tts{n}_').replace(os.sep, '/')
epj = f'ep{n:02d}.ep.json'; PAUSAS = json.load(open(epj, encoding='utf-8')).get('pausas', []) if os.path.exists(epj) else []
gap = lambda i: float(PAUSAS[i]) if i < len(PAUSAS) and PAUSAS[i] is not None else GAP
TROCAS = json.load(open('pipeline/pronuncia.json', encoding='utf-8'))['trocas']
def falar(s):
    for a, b in TROCAS: s = re.sub(a, b, s)
    return s
voz = f'audio/ns{n}.voz.json'; fv = json.load(open(voz, encoding='utf-8')) if os.path.exists(voz) else fr
if len(fv) != len(fr): sys.exit(f'ERRO: {voz} tem {len(fv)} falas e o ns{n}.json tem {len(fr)}; precisam ser iguais.')
# mesmas palavras (19/12, EP57: o ns57.voz.json era do texto antigo e a voz diria outra coisa que a legenda); só a pontuação muda
pal = lambda s: re.sub(r'[^\w ]', ' ', s).lower().split()
for i, (x, y) in enumerate(zip(fr, fv)):
    if pal(x) != pal(y): sys.exit(f'ERRO: {voz} fala {i}: palavras diferentes do ns{n}.json (só a pontuação pode mudar).\n  ns:  {x}\n  voz: {y}')
ditas = [falar(s) for s in fv]
# VOZ REAPROVEITADA (22/12): mesmas falas, pausas, pronúncia, ajustes e script, e o mp3 é o que saiu daqui -> não gera de novo (minutos de GPU por
# prévia). PZ_VOZ_REFAZER=1 força. Voz trocada por fora (mp3 real) tem outro sha e segue o caminho normal
import hashlib
_sha = lambda b: hashlib.sha1(b).hexdigest()
_arq = lambda f: _sha(open(f, 'rb').read()) if os.path.exists(f) else ''
_chave = _sha(json.dumps([ditas, [gap(i) for i in range(len(fr))], LS, sorted((k, v) for k, v in os.environ.items() if k.startswith(('PZ_TTS', 'PZ_QWEN'))), _arq(__file__), _arq('pipeline/tts_qwen.py')], ensure_ascii=False).encode('utf-8'))
_guarda = f'out/.voz/n{n}.json'
try: _g = json.load(open(_guarda, encoding='utf-8'))
except (OSError, ValueError): _g = {}
if _g.get('chave') == _chave and _g.get('mp3') == _arq(f'audio/n{n}.mp3') and _g.get('T') and os.environ.get('PZ_VOZ_REFAZER') != '1':
    print(f'Voz provisória reaproveitada: {len(fr)} falas iguais às da última vez.'); print('T:', json.dumps(_g['T']), 'END:', _g['END']); sys.exit(0)
MASTER = 'highpass=f=70,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5'

QPY = os.environ.get('PZ_QWEN_PY') or os.path.abspath('../.venv-qwen/Scripts/python.exe')
if not os.environ.get('PZ_QWEN_PY') and not os.path.exists(QPY):   # worktree (21/12): o venv fica na raiz do checkout principal
    try:
        _com = subprocess.run(['git', 'rev-parse', '--git-common-dir'], capture_output=True, text=True).stdout.strip()
        _alt = os.path.abspath(os.path.join(_com, '..', '.venv-qwen', 'Scripts', 'python.exe'))
        if os.path.exists(_alt): QPY = _alt
    except OSError: pass
motor = os.environ.get('PZ_TTS_MOTOR', 'qwen')
if motor == 'qwen' and not os.path.exists(QPY):
    print(f'AVISO: sem o venv do Qwen ({QPY}); voz provisória no Piper. Instalar: ferramentas\\instalar.bat (PC com NVIDIA).', file=sys.stderr); motor = 'piper'
parts = [f'{tmp}/{i:02d}.wav' for i in range(len(ditas))]
if motor == 'qwen':
    json.dump(ditas, open(f'{tmp}/falas.json', 'w', encoding='utf-8'), ensure_ascii=False)
    print(f'Voz provisória: Qwen3-TTS (timbre do Tygas), {len(ditas)} falas...', file=sys.stderr)
    subprocess.run([QPY, 'pipeline/tts_qwen.py', f'{tmp}/falas.json', tmp], check=True, stdout=sys.stderr)   # stdout fica só com o T/END (aplicar_tempos.py)
else:
    for s, w in zip(ditas, parts):
        subprocess.run([sys.executable, '-m', 'piper', '-m', V, '--length-scale', LS, '--noise-w', '0', '-f', w], input=s.encode(), check=True, capture_output=True)
T, t = [], 0.0
for i, w in enumerate(parts):
    d = wave.open(w).getnframes() / wave.open(w).getframerate(); T.append(round(t, 2)); t += d + gap(i)
sr = wave.open(parts[0]).getframerate(); SIL = {}
for i in range(len(parts)):
    g = gap(i)
    if g not in SIL:
        SIL[g] = f'{tmp}/sil{len(SIL)}.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'anullsrc=r={sr}:cl=mono', '-t', str(g), SIL[g]], check=True)
open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\nfile '{SIL[gap(i)]}'\n" for i, p in enumerate(parts)))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt'] + (['-af', MASTER] if motor == 'qwen' else []) + ['-ar', '44100', '-b:a', '160k', f'audio/n{n}.mp3'], check=True)
print('T:', json.dumps(T), 'END:', round(t, 2))
if motor == 'qwen':   # voz do Piper (reserva) não fica guardada: some quando o Qwen voltar
    os.makedirs('out/.voz', exist_ok=True); json.dump({'chave': _chave, 'mp3': _arq(f'audio/n{n}.mp3'), 'T': T, 'END': round(t, 2)}, open(_guarda, 'w', encoding='utf-8'))
