import asyncio,sys,os
from playwright.async_api import async_playwright
B='http://localhost:8765/test.html';OUT='/home/claude/work/shots/'
async def main():
    async with async_playwright() as pw:
        px=os.environ.get('HTTPS_PROXY')
        br=await pw.chromium.launch(proxy={'server':px,'bypass':'localhost,127.0.0.1'} if px else None,args=['--ignore-certificate-errors','--autoplay-policy=no-user-gesture-required'])
        ctx=await br.new_context(viewport={'width':390,'height':844},device_scale_factor=2,ignore_https_errors=True)
        p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' else None)
        await p.goto(B);await p.wait_for_timeout(700);await p.click('#wgo');await p.wait_for_timeout(200)
        await p.evaluate('window.__sfi.P().v2=1;window.__sfi.save()')
        S=lambda n:p.screenshot(path=OUT+f'f_{n}.png')
        # news
        await p.click('[data-tab="practice"]');await p.click('#goNews');await p.wait_for_timeout(4000);await S('news')
        print('episodes',len(await p.query_selector_all('[data-ep]')))
        if await p.query_selector('[data-ep]'):
            await p.click('[data-ep="0"]');await p.wait_for_timeout(500)
            await p.click('#pp');await p.wait_for_timeout(3000)
            print('audio time',await p.inner_text('#pt'))
            await p.fill('#nt','I dag jag hörde om sjukhusen i Skåne. Det var intressant.');await S('news_ep')
            await p.click('#ndone');await p.wait_for_timeout(400);print('pass lys',await p.evaluate('JSON.stringify(window.__sfi.P().pass)'))
        await p.click('#quit');await p.wait_for_timeout(300)
        # writer
        await p.click('#goWrite');await p.wait_for_timeout(300);await S('writer')
        await p.click('[data-wt="0"]');await p.wait_for_timeout(300)
        await p.fill('#wt','Hej Lina!\n\nI dag jag ska berätta om min kurs. Jag gick en kurs i datorkunskap eftersom jag har inte jobb. Det var roligt men svårt.\n\nMitt första råd är att du gör läxorna.\n\nHa det bra!\nKram, Erik');await p.dispatch_event('#wt','input');await p.wait_for_timeout(200)
        await S('writer_task');await p.evaluate('document.querySelector("#stage").scrollTop=700');await S('writer_checks')
        print(await p.inner_text('#wc'))
        await p.click('#quit');await p.wait_for_timeout(300)
        # mock hora audio
        await p.click('[data-tab="test"]');await p.click('[data-mock="p1:hora"]');await p.wait_for_timeout(300);await p.click('#next');await p.wait_for_timeout(300)
        await p.click('#play');await p.wait_for_timeout(2500)
        st=await p.evaluate('(()=>{const a=document.querySelectorAll("audio");return 0})()')
        await S('hora')
        await p.click('#quit');await p.wait_for_timeout(300)
        # settings
        await p.click('#settings');await p.wait_for_timeout(300);await S('settings')
        await p.click('#bkp');await p.wait_for_timeout(300);await S('backup')
        print(errs);await br.close()
asyncio.run(main())
