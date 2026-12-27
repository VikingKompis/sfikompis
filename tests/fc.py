import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch()
    for W,H in [(1470,836),(390,800)]:
      p=await (await br.new_context(viewport={'width':W,'height':H})).new_page()
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(600);await p.click('#wgo')
      await p.click('[data-tab="practice"]');await p.click('[data-mode="fc"]');await p.click('[data-src="all"]');await p.wait_for_timeout(400)
      await p.screenshot(path=f'shots/fc_{W}_a.png')
      print(W,await p.evaluate("JSON.stringify(document.querySelector('#fc').getBoundingClientRect())"))
      await p.keyboard.press(' ');await p.wait_for_timeout(900);await p.screenshot(path=f'shots/fc_{W}_b.png')
    await br.close()
asyncio.run(main())
