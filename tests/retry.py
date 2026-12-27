import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for W in (1470,390):
      p=await b.new_page(viewport={'width':W,'height':900});errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(800);await p.click('#wgo');await p.wait_for_timeout(300)
      if await p.query_selector('#ggo'): await p.click('#ggo');await p.wait_for_timeout(300)
      # build a session with an mc and a type question taken from Sverige chapter test + verb drill
      await p.click('[data-tab="sv"]');await p.wait_for_timeout(200);await p.click('details.svch summary');await p.click('[data-civ="ch0"]');await p.wait_for_timeout(400)
      n0=await p.evaluate("window.__sfi.ses().qs.length")
      q=await p.evaluate("(()=>{const s=window.__sfi.ses();const q=s.qs[s.i];return {ans:q.ans,opts:q.opts}})()")
      # click a wrong option
      ai=await p.evaluate("(()=>{const s=window.__sfi.ses();const q=s.qs[s.i];return q.opts.indexOf(q.ans)})()")
      await p.click(f'.opt >> nth={(ai+1)%3}')
      if await p.query_selector('#chk'): await p.click('#chk')
      await p.wait_for_timeout(300)
      if W==1470: await p.locator('#foot').screenshot(path='shots/retry_fb.png')
      n1=await p.evaluate("window.__sfi.ses().qs.length")
      await p.keyboard.press('r');await p.wait_for_timeout(300)
      st=await p.evaluate("(()=>{const s=window.__sfi.ses();return {i:s.i,n:s.qs.length,g:s.graded,log:s.log.length}})()")
      fresh=bool(await p.query_selector('.opt')) and not await p.query_selector('#cont')
      # now answer right
      ai=await p.evaluate("(()=>{const s=window.__sfi.ses();const q=s.qs[s.i];return q.opts.indexOf(q.ans)})()")
      await p.click(f'.opt >> nth={ai}')
      if await p.query_selector('#chk'): await p.click('#chk')
      await p.wait_for_timeout(300)
      title=await p.inner_text('#foot h3')
      print(W,'len',n0,'after wrong',n1,'after retry',st,'fresh',fresh,'then:',title,errs)
      await p.close()
    await b.close()
asyncio.run(main())
