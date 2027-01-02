#!/usr/bin/env python3
"""Voz provisória do vídeo LONGO, um capítulo por vez (o texto inteiro de uma vez não cabe: são minutos de fala). Uso: python longo/voz.py <id>
Qwen3-TTS com o timbre do Tygas (pipeline/tts_qwen.py, venv .venv-qwen); sem o venv (PC sem GPU) cai no Piper, com AVISO. PZ_TTS_MOTOR=piper força.
Capítulo pronto é reaproveitado (<saida>/voz/<cap>/). Grava a narração, os tempos, o END do cfg e o voz.json. Nunca usa o ElevenLabs."""
import json, os, re, subprocess, sys, wave, hashlib
from comum import video, falas_e_caps, gravar_tempos, ler_json, pasta

c_ = video()
QPY = os.environ.get('PZ_QWEN_PY') or os.path.abspath('../.venv-qwen/Scripts/python.exe')
if not os.path.exists(QPY):
    com = subprocess.run(['git', 'rev-parse', '--git-common-dir'], capture_output=True, text=True).stdout.strip()
    QPY = os.path.abspath(os.path.join(com, '..', '.venv-qwen', 'Scripts', 'python.exe'))
motor = os.environ.get('PZ_TTS_MOTOR', 'qwen')
if motor == 'qwen' and not os.path.exists(QPY):
    print(f'AVISO: sem o venv do Qwen ({QPY}); voz provisória no Piper.', file=sys.stderr); motor = 'piper'
PIPER = 'tools/voices/pt-br-edresson-low.onnx'
falas, caps = falas_e_caps(c_)
trocas = ler_json('pipeline/pronuncia.json')['trocas']
def falar(s):
    for a, b in trocas: s = re.sub(a, b, s)
    return s
MASTER = 'highpass=f=70,equalizer=f=200:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=8:release=120,loudnorm=I=-16:TP=-1.5'
VOZ = c_['saida'] + '/voz'
RITMO, RESPIRO = c_.get('ritmo', 1), c_.get('respiro', .45)
PAUSAS = c_.get('pausas', {})   # {"nº da fala": s a mais depois dela}: tempo extra de explicação
partes = []
for c in sorted(set(caps)):
    ditas = [falar(f) for f, k in zip(falas, caps) if k == c]
    d = f'{VOZ}/{c}'; os.makedirs(d, exist_ok=True)
    chave = hashlib.sha1(json.dumps([motor, ditas], ensure_ascii=False).encode()).hexdigest()
    feito = os.path.exists(f'{d}/ok') and open(f'{d}/ok').read() == chave
    if not feito:
        json.dump(ditas, open(f'{d}/falas.json', 'w', encoding='utf-8'), ensure_ascii=False)
        print(f'capítulo {c}: {len(ditas)} falas ({motor})...', flush=True)
        if motor == 'qwen':
            subprocess.run([QPY, 'pipeline/tts_qwen.py', f'{d}/falas.json', d], check=True)
        else:
            for i, s in enumerate(ditas):
                subprocess.run([sys.executable, '-m', 'piper', '-m', PIPER, '--length-scale', '.92', '--noise-w', '0', '-f', f'{d}/{i:02d}.wav'], input=s.encode(), check=True, capture_output=True)
        open(f'{d}/ok', 'w').write(chave)
    # ritmo do manifesto (< 1 = fala mais calma, sem mudar o tom): vale para Piper e Qwen
    feitas = [f'{d}/{i:02d}.wav' for i in range(len(ditas))]
    if RITMO != 1:
        for i, w in enumerate(feitas):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', w, '-af', f'atempo={RITMO}', f'{w[:-4]}.r.wav'], check=True)
        feitas = [f'{w[:-4]}.r.wav' for w in feitas]
    partes += feitas
    print(f'capítulo {c} pronto', flush=True)

sr = wave.open(partes[0]).getframerate(); T, t, SIL, linhas = [], 0.0, {}, []
for i, w in enumerate(partes):
    dur = wave.open(w).getnframes() / wave.open(w).getframerate()
    g = 1.8 if i + 1 < len(caps) and caps[i + 1] != caps[i] else 2.0 if i + 1 == len(caps) else RESPIRO   # respiro na troca de capítulo (mapa)
    g = round(g + float(PAUSAS.get(str(i + 1), 0)), 2)
    T.append(round(t, 2)); t += dur + g
    if g not in SIL:
        SIL[g] = os.path.abspath(f'{VOZ}/sil{len(SIL)}.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', f'anullsrc=r={sr}:cl=mono', '-t', str(g), SIL[g]], check=True)
    linhas += [f"file '{os.path.abspath(w)}'", f"file '{SIL[g]}'"]
open(f'{VOZ}/l.txt', 'w').write('\n'.join(linhas).replace('\\', '/') + '\n')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{VOZ}/l.txt', '-af', MASTER if motor == 'qwen' else 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-b:a', '160k', pasta(c_['narracao'])], check=True)
END = round(t, 2)
gravar_tempos(c_, T, END)
print('T/END gravados; duração', END)
subprocess.run([sys.executable, 'longo/palavras.py', c_['id']], check=True)   # tempo de cada palavra: a modal entra na fala
