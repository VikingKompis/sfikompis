import json,sys,subprocess,re,os
i=int(sys.argv[1]);src=sys.argv[2]
B=json.load(open('/home/claude/tts/elb/batches.json'))[i]
def fnv(s):
    h=0x811c9dc5
    for b in s.encode('utf-8'):h=((h^b)*0x01000193)&0xffffffff
    return '%08x'%h
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src],capture_output=True,text=True).stdout)
for noise,d in [(-40,.7),(-40,.6),(-38,.65),(-45,.7),(-40,.8),(-35,.6),(-40,.5),(-35,.5),(-45,.5),(-40,.45),(-30,.5),(-30,.4),(-40,.35),(-40,.3)]:
    out=subprocess.run(['ffmpeg','-nostdin','-i',src,'-af',f'silencedetect=noise={noise}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
    gaps=[(a,b) for a,b in zip(st,en) if a>0.05 and b<dur-0.05]
    if len(gaps)==len(B)-1:break
else:
    gaps=None
if gaps is None:
    # repair: exactly one missing pause -> split the longest segment at its biggest short silence
    out=subprocess.run(['ffmpeg','-nostdin','-i',src,'-af','silencedetect=noise=-40dB:d=0.7','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
    gaps=[(a,b) for a,b in zip(st,en) if a>0.05 and b<dur-0.05]
    extra=len(gaps)-(len(B)-1)
    if 1<=extra<=3:
        drop=sorted(gaps,key=lambda g:g[1]-g[0])[:extra]
        if all(b-a<0.9 for a,b in drop):
            gaps=[g for g in gaps if g not in drop];print('repaired-extra',i,extra)
    if len(gaps)==len(B)-1:pass
    elif len(gaps)!=len(B)-2:print('MISMATCH',i,len(gaps),len(B)-1);sys.exit(1)
if len(gaps)==len(B)-2:
    c=[0.0]+[(a+b)/2 for a,b in gaps]+[dur];segs=[c[k+1]-c[k] for k in range(len(c)-1)]
    med=sorted(segs)[len(segs)//2];k=max(range(len(segs)),key=lambda j:segs[j])
    if segs[k]<1.3*med:print('MISMATCH-norepair',i);sys.exit(1)
    out=subprocess.run(['ffmpeg','-nostdin','-ss',str(c[k]),'-to',str(c[k+1]),'-i',src,'-af','silencedetect=noise=-40dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
    inner=[(b-a,(a+b)/2) for a,b in zip(st,en) if a>0.15 and b<segs[k]-0.15]
    if not inner:print('MISMATCH-nosplit',i);sys.exit(1)
    mid=c[k]+max(inner)[1];gaps.append((mid,mid));gaps.sort();print('repaired',i,'segment',k)
cuts=[0.0]+[ (a+b)/2 for a,b in gaps]+[dur]
OUT='/home/claude/sfikompis/audio/v/el'
for k,t in enumerate(B):
    s,e=cuts[k],cuts[k+1]
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-ss',str(s),'-to',str(e),'-i',src,'-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12,loudnorm=I=-18:TP=-1.5:LRA=11','-ac','1','-ar','22050','-b:a','40k',f'{OUT}/{fnv(t)}.mp3'],check=True)
print('OK',i,len(B))
