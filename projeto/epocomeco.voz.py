#!/usr/bin/env python3
"""Vozes provisórias do curta "O começo" (Piper pt-BR + filtros do ffmpeg). Lê as falas de epocomeco.plano.json, grava out/ocomeco-voz/<id>.wav
e out/ocomeco-voz/duracoes.json. Trocar depois pelas vozes escolhidas (ElevenLabs): mesmo nome de arquivo, o resto não muda.
  tv    = locutor de rádio/TV (passa-faixa, um pouco mais agudo)
  bruno = voz do Piper, pura (substituída pelo Qwen3-TTS: rodar epocomeco.voz_bruno.py DEPOIS deste)
  geras = mais grave e com leve eco, vindo do outro cômodo (cozinha)"""
import json, os, subprocess, sys, wave
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI)
V = 'tools/voices/pt-br-edresson-low.onnx'; OUT = 'out/ocomeco-voz'; os.makedirs(OUT, exist_ok=True)
P = json.load(open('epocomeco.plano.json', encoding='utf-8'))
FILTRO = {
    'tv': 'asetrate=22050*1.06,aresample=44100,highpass=f=260,lowpass=f=3600,acompressor=threshold=-20dB:ratio=3,volume=1.1',
    'bruno': 'volume=1.0',
    'geras': 'asetrate=22050*0.9,aresample=44100,lowpass=f=3200,aecho=0.8:0.6:70|140:0.35|0.2,volume=0.75',
}
LS = {'tv': '0.85', 'bruno': '0.74', 'geras': '0.74'}
dur = {}
for f in P['falas']:
    bruto = f"{OUT}/{f['id']}_bruto.wav"; fim = f"{OUT}/{f['id']}.wav"
    subprocess.run([sys.executable, '-m', 'piper', '-m', V, '--length-scale', LS[f['voz']], '--noise-w', '0', '-f', bruto], input=f['texto'].encode(), check=True, capture_output=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-af', FILTRO[f['voz']], '-ar', '44100', '-ac', '1', fim], check=True)
    w = wave.open(fim); dur[f['id']] = round(w.getnframes() / w.getframerate(), 2); os.remove(bruto)
json.dump(dur, open(f'{OUT}/duracoes.json', 'w'), indent=1); print(dur)
