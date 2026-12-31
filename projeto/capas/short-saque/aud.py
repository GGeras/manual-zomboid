import json,subprocess
P=json.load(open('plan.json'));R='/home/user/manual-zomboid/projeto'
args=['ffmpeg','-v','error','-y','-i',f'{R}/audio/longo-saque/narracao.mp3','-i',f'{R}/assets/music/chase.ogg']
dur=len(P['src'])/P['fps'];f=[];mix=[];n=2
for i,s in enumerate(P['seg']):
  a,b=s['a'];d=int(s['t0']*1000)+40
  f.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.08}:d=0.08,aresample=48000,aformat=channel_layouts=stereo,adelay={d}|{d}[v{i}]");mix.append(f'[v{i}]')
ev=[]
for s in P['seg']:
  if s['n'] in('q1','q2','q3'):
    t=s['a'][1]-s['a'][0]+.1
    while t<s['dur']-.2: ev.append((s['t0']+t,1100,.06,.25)); t+=.45
  if s['n'] in('r1','r2'): ev+= [(s['t0'],880,.14,.3),(s['t0']+.1,1320,.35,.3)]
  if s['n'] in('hook',): ev.append((s['t0'],55,.7,.9))
for j,(t,hz,d,v) in enumerate(ev):
  ms=int(t*1000);f.append(f"sine=f={hz}:d={d}:r=48000,volume={v*4},afade=t=out:d={d},aformat=channel_layouts=stereo,adelay={ms}|{ms}[e{j}]");mix.append(f'[e{j}]')
f.append(f"[1:a]atrim=0:{dur},aresample=48000,aformat=channel_layouts=stereo,volume=0.13,afade=t=out:st={dur-1}:d=1[m]");mix.append('[m]')
f.append(''.join(mix)+f"amix=inputs={len(mix)}:normalize=0,apad,atrim=0:{dur},loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000[o]")
subprocess.run(args+['-filter_complex',';'.join(f),'-map','[o]','a.wav'],check=True)
