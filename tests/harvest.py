import asyncio,json
from playwright.async_api import async_playwright
JS=r"""(()=>{const D=window.__D,sv=window.__svOnly,disp=window.__disp,out=new Set();const add=t=>{if(t==null)return;if(Array.isArray(t))return t.forEach(add);const x=sv(String(t));if(x&&x.length<=600)out.add(x)};
D.W.forEach(w=>{add(disp(w));if(w.ex)add(w.ex[0])});
D.S.forEach(s=>add(s.sv));
D.GR.forEach(g=>(g.ex||[]).forEach(e=>add(e[0])));
D.R.forEach(r=>add(r.sv));
D.MK.forEach(m=>{(m.skriva||[]).forEach(t=>add(t.model));(m.tala||[]).forEach(t=>{add(t.partner);add(t.model)});(m.hora||[]).forEach(h=>(h.lines||[]).forEach(l=>add(l.t)))});
D.WTASKS.forEach(t=>add(t.model));
for(let rep=0;rep<2;rep++)D.LINES.flat().forEach(st=>{let qs=[];try{qs=window.__build(st)}catch(e){}
 qs.forEach(q=>{['say','listen','sentence','sayQ'].forEach(k=>add(q[k]));if(q.w)add(disp(q.w));if(q.s&&q.s.sv)add(q.s.sv);if(q.tiles)add(q.tiles);if(q.g&&q.g.ex)q.g.ex.forEach(e=>add(e[0]));if(q.r&&q.r.sv)add(q.r.sv)})});
return [...out]})()"""
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch();p=await br.new_page()
    await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(800)
    L=await p.evaluate(JS);json.dump(L,open('/home/claude/tts/texts.json','w'),ensure_ascii=False)
    print(len(L),sum(len(x) for x in L));await br.close()
asyncio.run(main())
