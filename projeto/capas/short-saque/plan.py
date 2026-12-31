import json
FPS=30
# nome, áudio (a,b na narração), vídeo (sa,sb no longo), duração
SEG=[('hook',(4.79,7.95),(5.0,8.45),3.3),
 ('antes',(8.63,12.35),(8.9,13.05),3.8),
 ('q1',(46.43,50.75),(46.5,51.5),5.9),
 ('r1',(171.45,176.45),(171.2,177.2),5.1),
 ('q2',(216.38,220.75),(216.45,221.35),5.9),
 ('r2',(224.56,228.45),(224.6,229.3),4.2),
 ('q3',(150.43,155.35),(210.75,216.3),7.0),
 ('fim',(13.155,16.15),(25.75,28.1),4.6)]
t=0;out=[];src=[]
for n,a,v,d in SEG:
  nf=round(d*FPS)
  out.append(dict(n=n,a=a,t0=len(src)/FPS,dur=nf/FPS))
  src+=[round(v[0]+(v[1]-v[0])*i/nf,4) for i in range(nf)]
q=next(x for x in out if x['n']=='q3');i0=round(q['t0']*FPS)   # sem o agachar, que entregava a resposta
for i in range(round(q['dur']*FPS)): src[i0+i]=round(210.75+1.6*i/100,4) if i<100 else round(213.9+2.4*(i-100)/110,4)
json.dump(dict(fps=FPS,seg=out,src=src),open('/tmp/short/plan.json','w'))
print(len(src)/FPS,len(src))
