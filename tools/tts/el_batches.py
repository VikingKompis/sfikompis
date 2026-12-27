import json
T=json.load(open('/home/claude/tts/core.json'))
SEP=' <break time="1.0s" /> '
def say(t):return t if t[-1] in '.!?' else t+'.'
B=[];cur=[];n=0
for t in T:
    l=len(say(t))+len(SEP)
    if cur and n+l>2400:B.append(cur);cur=[];n=0
    cur.append(t);n+=l
if cur:B.append(cur)
json.dump(B,open('/home/claude/tts/elb/batches.json','w'),ensure_ascii=False)
for i,b in enumerate(B):open(f'/home/claude/tts/elb/b{i:02d}.txt','w').write(SEP.join(say(t) for t in b))
print(len(B),sum(len(open(f'/home/claude/tts/elb/b{i:02d}.txt').read()) for i in range(len(B))))
