import os,json,sys
R=os.path.join(os.path.dirname(__file__),'..','audio','v');V=['lisa','nst','el']
k={}
vs=[v for v in V if os.path.isdir(os.path.join(R,v)) and os.listdir(os.path.join(R,v))]
for i,v in enumerate(vs):
    for f in os.listdir(os.path.join(R,v)):
        if f.endswith('.mp3'):k[f[:-4]]=k.get(f[:-4],0)|(1<<i)
json.dump({'v':vs,'k':k},open(os.path.join(R,'manifest.json'),'w'),separators=(',',':'))
print(vs,len(k))
