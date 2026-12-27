import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1470,'height':920});errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(700)
    if await p.query_selector('#wgo'): await p.click('#wgo');await p.wait_for_timeout(300)
    await p.evaluate("(()=>{const P=window.__sfi.P();P.name='Erik';P.go=1;window.__sfi.save();window.__sfi.render()})()");await p.wait_for_timeout(300)
    await p.click('[data-tab="sv"]');await p.wait_for_timeout(300);await p.screenshot(path='v3_sv.png')
    await p.click('[data-tab="home"]');await p.wait_for_timeout(300)
    await p.click('.dtop [data-lang="en"]');await p.wait_for_timeout(500);await p.screenshot(path='v3_en.png')
    await p.click('.dtop [data-lang="sv"]');await p.wait_for_timeout(300)
    await p.click('#heroGo');await p.wait_for_timeout(600);await p.screenshot(path='v3_ses1.png')
    for _ in range(3):
      c=await p.query_selector('#cont') or await p.query_selector('#next')
      if c: await c.click();await p.wait_for_timeout(300)
    await p.screenshot(path='v3_ses2.png')
    await p.keyboard.press('Escape');await p.wait_for_timeout(300)
    print(errs);await b.close()
asyncio.run(main())
