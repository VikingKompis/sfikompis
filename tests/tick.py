import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    b=await pw.chromium.launch();p=await b.new_page(viewport={'width':1470,'height':900})
    await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(600)
    if await p.query_selector('#wgo'): await p.click('#wgo')
    for i in range(5):
      await p.mouse.click(700,40);await p.wait_for_timeout(3500)
    print('secs today',await p.evaluate("Object.values(window.__sfi.P().secs||{})"))
    await p.keyboard.press('Meta+k');await p.wait_for_timeout(300)
    print('cmdK ->',await p.evaluate("document.activeElement&&document.activeElement.id"))
    p2=await b.new_page(viewport={'width':390,'height':844});await p2.goto('http://localhost:8765/test.html');await p2.wait_for_timeout(600)
    if await p2.query_selector('#wgo'): await p2.click('#wgo');await p2.wait_for_timeout(200)
    await p2.click('.homefoot [data-tab="prog"]');await p2.wait_for_timeout(300);print('mobile prog',bool(await p2.query_selector('.kstat')))
    await b.close()
asyncio.run(main())
