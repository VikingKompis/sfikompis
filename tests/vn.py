"""Verbs and nouns (tab vn): every view, both languages, all quizzes, hide mode. Needs test.html on :8765."""
import asyncio
from playwright.async_api import async_playwright
O='/home/claude/work/shots/vn_'
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch(args=['--no-proxy-server']);errs=[]
    for W,H in((1440,900),(390,844)):
      p=await(await br.new_context(viewport={'width':W,'height':H})).new_page();p.on('pageerror',lambda e:errs.append(f'{W}: {e}'))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(700)
      if await p.query_selector('#wgo'):await p.click('#wgo');await p.wait_for_timeout(200)
      if W>1000:await p.click('[data-tab="vn"]')
      else:await p.click('[data-tab="practice"]');await p.click('[data-np="vn"]')
      for s in['regler','hjalp','verb','sub','tema']:
        await p.click(f'[data-vns="{s}"]');await p.wait_for_timeout(120)
        assert await p.evaluate("(()=>{const v=document.querySelector('#view');return v.scrollWidth-v.clientWidth})()")<=1,(W,s)
        h=await p.evaluate("document.querySelector('#view').scrollHeight");await p.set_viewport_size({'width':W,'height':min(h+200,6500)});await p.screenshot(path=f'{O}{W}_{s}.png');await p.set_viewport_size({'width':W,'height':H})
      if W<1000:continue
      async def run():
        n=0
        while True:
          t=await p.evaluate("(()=>{const s=__sfi.ses();const q=s&&s.qs&&s.qs[s.i];return q?[q.type,q.ans,q.opts?q.opts.indexOf(q.ans):-1,!!q.two,q.opts?new Set(q.opts).size:0,q.prompt]:null})()")
          if not t:break
          n+=1
          if t[0]=='mc':
            assert t[2]>=0 and t[4]==(2 if t[3] else 4),t;await p.click(f'.opt[data-i="{t[2]}"]')
            if not t[3]:await p.click('#chk')
          else:await p.fill('#inp',t[1]);await p.click('#chk')
          await p.wait_for_timeout(15);assert await p.query_selector('.sfoot.good'),t;await p.click('#cont');await p.wait_for_timeout(15)
        await p.wait_for_selector('#home');await p.click('#home');await p.wait_for_timeout(250);return n
      await p.click('[data-vns="regler"]')
      for k in['form','regel']:await p.click(f'[data-vnq="{k}"]');print(k,await run())
      await p.click('[data-vns="hjalp"]');await p.click('[data-vnq="hjalp"]');assert await run()==15
      for k in['verb','sub']:
        await p.click(f'[data-vns="{k}"]')
        for i in range(10):await p.click(f'[data-vnp="{k}:{i}"]');await p.click(f'[data-vnq="{k}:{i}"]');n=await run();assert n>=20,(k,i,n)
      assert await p.evaluate('Object.keys(__sfi.P().vn.r).length')==23
      await p.click('[data-vnq="mix"]');assert await run()==20
      await p.click('#vnhide');await p.click('.vnt .vnr:nth-child(3) .w');await p.screenshot(path=f'{O}hide.png')
      await p.click('.dtop [data-lang=en]');await p.wait_for_timeout(150);await p.screenshot(path=f'{O}en.png')
      await p.evaluate("document.documentElement.dataset.theme='dark'");await p.click('[data-vns="regler"]');await p.screenshot(path=f'{O}dark.png')
    print('page errors:',errs);await br.close();assert not errs
asyncio.run(main())
