import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch()
    for W,H in ((1470,920),(390,844)):
      p=await b.new_page(viewport={'width':W,'height':H},device_scale_factor=1);errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(700)
      if await p.query_selector('#wgo'): await p.click('#wgo');await p.wait_for_timeout(300)
      await p.evaluate("(()=>{const P=window.__sfi.P();P.name='Erik';P.go=1;P.exam='2027-03-31';P.secs={};P.secs[Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/864e5)]=720;window.__sfi.save();window.__sfi.render()})()")
      await p.wait_for_timeout(500)
      await p.screenshot(path=f'v3_home_{W}.png',full_page=False)
      if W==1470:
        await p.evaluate("document.querySelector('#view').scrollTop=700");await p.wait_for_timeout(200);await p.screenshot(path='v3_home_1470b.png')
        for t in ['lines','practice','test','sv','lib','prog']:
          await p.click(f'[data-tab="{t}"]');await p.wait_for_timeout(300);await p.screenshot(path=f'v3_{t}.png')
      else:
        await p.screenshot(path='v3_home_390_full.png',full_page=True)
      print(W,errs)
    await b.close()
asyncio.run(main())
