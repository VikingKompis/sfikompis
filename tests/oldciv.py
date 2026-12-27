import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1470,'height':920})
    await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(800);await p.click('#wgo');await p.wait_for_timeout(300)
    if await p.query_selector('#ggo'): await p.click('#ggo');await p.wait_for_timeout(300)
    # simulate an old profile: 20 civics answers due today (some wrong) plus 3 due words
    await p.evaluate("(()=>{const P=window.__sfi.P(),d=Math.floor(Date.now()/864e5);for(let n=1;n<=20;n++)P.srs['c'+n]=[1,d-1,1,n%3?0:1];for(let i=0;i<3;i++)P.srs['w'+i]=[1,d-1,1,0];window.__sfi.save();window.__sfi.render()})()")
    await p.wait_for_timeout(300)
    await p.click('#passGo');await p.wait_for_timeout(500)
    types=[];civ=0
    for _ in range(60):
      q=await p.evaluate("(()=>{const s=window.__sfi.ses();const q=s&&s.qs&&s.qs[s.i];return q?{t:q.type,k:q.k||q.key||'',sv:!!(q.sf||q.civ)}:null})()")
      if not q:break
      types.append(q['t']);civ+=('flag' in str(q)) 
      ses=await p.evaluate("(()=>{const s=window.__sfi.ses();return JSON.stringify(s.qs.map(q=>q.k||q.key||q.type))})()");break
    print('review session items:',ses[:300])
    has=await p.evaluate("(()=>{const s=window.__sfi.ses();return s.qs.some(q=>JSON.stringify(q).includes('Sverige')||(q.k||'').startsWith('c'))})()")
    print('contains Sverige questions:',has)
    await b.close()
asyncio.run(main())
