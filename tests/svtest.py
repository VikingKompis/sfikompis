import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch()
    for W,H in [(1470,836),(390,820)]:
      p=await (await br.new_context(viewport={'width':W,'height':H})).new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(800);await p.click('#wgo');await p.wait_for_timeout(300)
      if await p.query_selector('#ggo'): await p.click('#ggo');await p.wait_for_timeout(300)
      await p.locator('#sfc').scroll_into_view_if_needed();await p.wait_for_timeout(200)
      await p.locator('#sfc').screenshot(path=f'shots/sv_{W}_fact.png')
      for i in range(3): await p.click('#sfRead');await p.wait_for_timeout(150)
      await p.locator('#sfc').screenshot(path=f'shots/sv_{W}_done.png')
      st=await p.evaluate("JSON.stringify(window.__sfi.P().pass)")
      # simulate tomorrow: move learned to yesterday and drop day state
      await p.evaluate("(()=>{const P=window.__sfi.P();for(const k in P.sfl)P.sfl[k]-=1;P.sfdd=null;window.__sfi.save();window.__sfi.render()})()")
      await p.wait_for_timeout(300);await p.locator('#sfc').scroll_into_view_if_needed();await p.locator('#sfc').screenshot(path=f'shots/sv_{W}_rev.png')
      nq=await p.evaluate("document.querySelectorAll('#sfc .sfo,#sfc [data-sfo]').length");hasread=bool(await p.query_selector('#sfRead'))
      print('day2 questions',nq,'learn-card',hasread)
      await p.click('[data-tab="sv"]');await p.wait_for_timeout(300);await p.click('details.svch >> nth=0 >> summary');await p.wait_for_timeout(200)
      await p.screenshot(path=f'shots/sv_{W}_tab.png',full_page=False)
      await p.click('[data-learn] >> nth=0');await p.wait_for_timeout(300);await p.screenshot(path=f'shots/sv_{W}_tab.png');await p.click('#svTest');await p.wait_for_timeout(300)
      n=await p.evaluate("window.__sfi.ses()&&window.__sfi.ses().qs.length")
      await p.click('#quit');await p.wait_for_timeout(200)
      print(W,'pass',st,'learned test qs',n,errs)
    await br.close()
asyncio.run(main())
