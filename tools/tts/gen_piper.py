import sys,json,io,wave,subprocess,os,warnings
warnings.filterwarnings('ignore')
from piper import PiperVoice
name=sys.argv[1];OUT=f'/home/claude/sfikompis/audio/v/{name}'
def fnv(s):
    h=0x811c9dc5
    for b in s.encode('utf-8'):h=((h^b)*0x01000193)&0xffffffff
    return '%08x'%h
T=json.load(open('/home/claude/tts/texts.json'))
v=PiperVoice.load(f'/home/claude/tts/sv_SE-{name}-medium.onnx')
done=0
for t in T:
    k=fnv(t);fp=f'{OUT}/{k}.mp3'
    if os.path.exists(fp):continue
    b=io.BytesIO()
    with wave.open(b,'wb') as w: v.synthesize_wav(t,w)
    try: subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-f','wav','-i','pipe:0','-af','silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,apad=pad_dur=0.12,loudnorm=I=-18:TP=-1.5:LRA=11','-ac','1','-ar','22050','-b:a','40k',fp],input=b.getvalue(),check=True)
    except Exception as e: print('skip',repr(t),flush=True);continue
    done+=1
    if done%200==0:print(name,done,flush=True)
print(name,'DONE',flush=True)
