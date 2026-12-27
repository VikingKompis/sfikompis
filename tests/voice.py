import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    for W,H in [(1470,836),(390,800)]:
      p=await (await br.new_context(viewport={'width':W,'height':H})).new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(900);await p.click('#wgo');await p.wait_for_timeout(300)
      await p.evaluate('window.__sfi.startStation(window.__sfi.LINES[0][0])');await p.wait_for_timeout(500)
      srcs=[]
      for i in range(3):
        b=await p.query_selector('.stage .spk');await b.click();await p.wait_for_timeout(400)
        srcs.append(await p.evaluate("(()=>{const a=[...document.querySelectorAll('audio')];return document.querySelector('#vtag')?.textContent})()"))
      await p.screenshot(path=f'/home/claude/work/shots/v_{W}_les.png')
      await p.click('.shead [data-spd="1"]') if W>1000 else await p.click('.shead .spd button[aria-pressed="true"]')
      await p.wait_for_timeout(300)
      sp=await p.evaluate('window.__sfi.P().spd')
      await p.click('.shead [data-lang="sv"]');await p.wait_for_timeout(300);lab_en=await p.inner_text('.qlabel')
      await p.screenshot(path=f'/home/claude/work/shots/v_{W}_en.png')
      await p.click('.shead [data-lang="en"]');await p.wait_for_timeout(300);lab_sv=await p.inner_text('.qlabel')
      print(W,srcs,'spd',sp,'|',lab_en,'|',lab_sv,errs)
    await br.close()
asyncio.run(main())
