import asyncio,sys
from playwright.async_api import async_playwright
W,H=int(sys.argv[1]),int(sys.argv[2]);scheme=sys.argv[3] if len(sys.argv)>3 else 'light'
B='http://localhost:8765/test.html';O='/home/claude/work/shots/d%d_'%W
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch(proxy={'server':__import__('os').environ.get('HTTPS_PROXY','http://x'),'bypass':'localhost,127.0.0.1'},args=['--ignore-certificate-errors'])
    ctx=await br.new_context(viewport={'width':W,'height':H},device_scale_factor=1,color_scheme=scheme,ignore_https_errors=True)
    p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    await p.goto(B);await p.wait_for_timeout(700)
    await p.screenshot(path=O+'welcome.png');await p.click('#wgo');await p.wait_for_timeout(300)
    await p.screenshot(path=O+'home.png')
    for t in ['lines','practice','test','lib']:
      await p.click(f'[data-tab="{t}"]');await p.wait_for_timeout(300);await p.screenshot(path=O+t+'.png')
    await p.click('[data-tab="home"]');await p.wait_for_timeout(200)
    # lesson via keyboard
    await p.evaluate('window.__sfi.startStation(window.__sfi.LINES[0][0])');await p.wait_for_timeout(400)
    await p.screenshot(path=O+'les1.png')
    for i in range(14):
      q=await p.evaluate('(()=>{const s=window.__sfi.ses();const q=s&&s.qs&&s.qs[s.i];return q?q.type:null})()')
      if q=='mc':
        await p.keyboard.press('1');await p.wait_for_timeout(100)
        if i==2: await p.screenshot(path=O+'les_sel.png')
        await p.keyboard.press('Enter');await p.wait_for_timeout(200)
        if i<4: await p.screenshot(path=O+'les_fb.png')
        await p.keyboard.press('Enter')
      elif q in('intro','gram','read','note','say'):
        await p.keyboard.press('Enter')
      else: break
      await p.wait_for_timeout(200)
    await p.screenshot(path=O+'les_other.png')
    await p.keyboard.press('Escape');await p.wait_for_timeout(300)
    if await p.query_selector('.session'): await p.screenshot(path=O+'esc.png')
    await p.evaluate('window.__sfi.render()')
    # news
    await p.click('#sbNews');await p.wait_for_timeout(3500);await p.screenshot(path=O+'news.png')
    await p.keyboard.press('Escape');await p.wait_for_timeout(300)
    await p.click('#sbWrite');await p.wait_for_timeout(300);await p.screenshot(path=O+'wlist.png')
    await p.click('[data-wt="0"]');await p.wait_for_timeout(300)
    await p.fill('#wt','Hej Lina!\n\nI dag jag ska skriva om min helg. Först vi gick på bio, sedan vi åt middag eftersom vi var hungriga.\n\nHa det bra!\nKram, Erik')
    await p.wait_for_timeout(200);await p.screenshot(path=O+'writer.png')
    await p.keyboard.press('Escape');await p.wait_for_timeout(300)
    await p.click('[data-tab="test"]');await p.click('[data-mock="mini"]');await p.wait_for_timeout(300)
    for i in range(3):
      n=await p.query_selector('#next')
      if not n:break
      await n.click();await p.wait_for_timeout(250)
      if await p.query_selector('.xqs .xq'): break
    await p.screenshot(path=O+'mock.png')
    await p.keyboard.press('Escape');await p.wait_for_timeout(300)
    await p.evaluate('window.__sfi.render()')
    await p.click('[data-tab="practice"]');await p.click('[data-mode="fc"]');await p.click('[data-src="all"]');await p.wait_for_timeout(300)
    await p.keyboard.press(' ');await p.wait_for_timeout(500);await p.screenshot(path=O+'fc.png')
    await p.keyboard.press('3');await p.wait_for_timeout(300)
    await p.keyboard.press('Escape');await p.wait_for_timeout(200)
    await p.evaluate('window.__sfi.render()');await p.click('#sbSet');await p.wait_for_timeout(300);await p.screenshot(path=O+'settings.png')
    print('errors',errs);await br.close()
asyncio.run(main())
