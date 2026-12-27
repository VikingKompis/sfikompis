import json,sys,subprocess
f=sys.argv[1];m=dict(a.split('=') for a in sys.argv[2:])
J=json.load(open(f))
for g in J['generations']:
    i=m.get(g['generation_id'])
    if i is None:continue
    if g['status']!='completed':print('PENDING',i);continue
    src=f'/home/claude/tts/elb/c{int(i):02d}.mp3'
    subprocess.run(['curl','-s','-o',src,g['preview_url']],check=True)
    r=subprocess.run(['python3','/home/claude/tts/el_split2.py',str(int(i)),src],capture_output=True,text=True);print((r.stdout+r.stderr).strip())
