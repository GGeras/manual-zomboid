"""PAL pela voz: o início de cada palavra medido com o Whisper, o mesmo que o portão PAL FORA DA VOZ usa (EP35, 22/12: o alinhador por
oração errava até 0,6 s na voz provisória e a prévia reprovava). Uso, na pasta projeto/, com o python do .venv-qwen:
python ../ferramentas/pal_voz.py NN. Chamado pelo aplicar_tempos.py; sem faster-whisper não muda nada."""
import json,re,subprocess,difflib,unicodedata,sys
try:
    import numpy as np
    from faster_whisper import WhisperModel
except ImportError:
    print('pal_voz: sem faster-whisper neste python; PAL não mudou'); sys.exit(0)
nn=sys.argv[1]
falas=json.load(open(f'audio/ns{nn}.json',encoding='utf-8'))
norm=lambda t: re.sub(r'[^a-z0-9 ]+',' ',''.join(c for c in unicodedata.normalize('NFKD',t.lower()) if not unicodedata.combining(c))).split()
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'audio/n{nn}.mp3','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(np.float32)/32768
segs,_=WhisperModel('small',device='cpu',compute_type='int8').transcribe(x,language='pt',word_timestamps=True,beam_size=5)
hyp=[(t,w.start) for s in segs for w in s.words for t in norm(w.word)]
ref=[t for f in falas for t in norm(f)]; tok=[(i,w) for i,f in enumerate(falas) for w,p in enumerate(f.split()) for _ in norm(p)]
ini={}
for b in difflib.SequenceMatcher(None,ref,[h[0] for h in hyp],autojunk=False).get_matching_blocks():
    for k in range(b.size):
        if b.a+k==0 or tok[b.a+k-1]!=tok[b.a+k]: ini.setdefault(tok[b.a+k],hyp[b.b+k][1])
c=open(f'ep{nn}.cfg.js',encoding='utf-8').read()
T=json.loads(re.search(r'\bT:\s*(\[[^\]]*\])',c).group(1)); PAL=json.loads(re.search(r'PAL: (\[\[.*?\]\]),',c).group(1))
for i,f in enumerate(falas):
    n=len(f.split()); got={w:round(max(0,t-T[i]+.05),2) for (j,w),t in ini.items() if j==i and w<n}
    if not got: continue
    ks=sorted(got); xs=list(range(n))
    PAL[i]=[round(float(v),2) for v in np.interp(xs,ks,[got[k] for k in ks])]
    if ks[-1]<n-1:
        for w in range(ks[-1]+1,n): PAL[i][w]=round(got[ks[-1]]+.3*(w-ks[-1]),2)
    for k in range(1,n): PAL[i][k]=max(PAL[i][k],PAL[i][k-1])
open(f'ep{nn}.cfg.js','w',encoding='utf-8',newline='\n').write(re.sub(r'PAL: \[\[.*?\]\],',lambda _:'PAL: '+json.dumps(PAL)+',',c))
print('PAL ok',len(ini))
