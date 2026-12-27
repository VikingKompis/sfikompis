import asyncio,os
from playwright.async_api import async_playwright
B='http://localhost:8765/test.html';OUT='/home/claude/work/shots/'
async def answer_all(p,maxq=120,correct=True):
    for _ in range(maxq):
        if await p.query_selector('#home') or await p.query_selector('.done-hero'):return True
        c=await p.query_selector('#cont')
        if c: await c.click();continue
        q=await p.evaluate('(()=>{const s=window.__sfi.ses();const q=s&&s.qs&&s.qs[s.i];return q?{t:q.type,a:q.ans,toks:q.toks}:null})()')
        if not q:
            await p.wait_for_timeout(150);continue
        t=q['t']
        if t in('intro','gram','read','note','say'):
            await p.click('#chk');continue
        if t=='mc':
            opts=await p.query_selector_all('.opt');hit=None
            for o in opts:
                tx=(await o.inner_text()).strip()
                if (tx.endswith(q['a'])==correct): hit=o;break
            await (hit or opts[0]).click()
            ck=await p.query_selector('#chk:not([disabled])')
            if ck: await ck.click()
            continue
        if t=='type':
            await p.fill('#inp',q['a'] if correct else 'zzz');await p.click('#chk');await p.wait_for_timeout(50);continue
        if t=='build':
            for tk in q['toks']:
                for b in await p.query_selector_all('#bank .tile:not(.used)'):
                    if (await b.inner_text())==tk: await b.click();break
            await p.click('#chk');continue
        if t=='match':
            while True:
                a=await p.query_selector_all('.mt[data-s="a"]:not(.ok)')
                if not a:break
                i=await a[0].get_attribute('data-i');await a[0].click();await p.click(f'.mt[data-s="b"][data-i="{i}"]');await p.wait_for_timeout(60)
            await p.wait_for_timeout(450);continue
        if t=='open':
            await p.click('#chk');await p.click('[data-g="2"]');continue
        await p.wait_for_timeout(200)
    return False
async def main():
    async with async_playwright() as pw:
        br=await pw.chromium.launch()
        ctx=await br.new_context(viewport={'width':360,'height':760},device_scale_factor=1)
        p=await ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
        await p.goto(B);await p.wait_for_timeout(700);await p.click('#wgo')
        res={}
        # dagens pass: review (new words) via pass
        await p.click('#passGo');res['pass_rep']=await answer_all(p);await p.click('#home');await p.wait_for_timeout(300)
        res['pass_after']=await p.evaluate('JSON.stringify(window.__sfi.P().pass.done)')
        await p.click('#passGo');res['pass_les']=await answer_all(p);await p.screenshot(path=OUT+'s_done.png');await p.click('#home');await p.wait_for_timeout(300)
        res['pass_after2']=await p.evaluate('JSON.stringify(window.__sfi.P().pass.done)')
        # every station kind in unit 0 and grammar unit
        kinds={}
        for ui in [0,3]:
            for st in await p.evaluate(f'window.__sfi.LINES[{ui}].map(s=>[s.id,s.kind])'):
                if st[1] in kinds:continue
                kinds[st[1]]=st[0]
        for k,sid in kinds.items():
            await p.evaluate(f'window.__sfi.startStation(window.__sfi.LINES.flat().find(s=>s.id==="{sid}"))');await p.wait_for_timeout(200)
            ok=await answer_all(p,200);res['st_'+k]=ok
            h=await p.query_selector('#home')
            if h: await h.click()
            await p.wait_for_timeout(250)
        # wrong answers + mistakes
        await p.evaluate('window.__sfi.startStation(window.__sfi.LINES[1][0])');await answer_all(p,25,False);await p.click('#quit');await p.wait_for_timeout(300)
        sh=await p.query_selector('.sheet [data-quit], #qyes')
        if sh: await sh.click()
        await p.wait_for_timeout(200);await p.click('[data-tab="home"]');await p.wait_for_timeout(200)
        m=await p.query_selector('#goMist')
        res['has_mist']=bool(m)
        if m: await m.click()
        res['mist']=await answer_all(p);await p.click('#home');await p.wait_for_timeout(200)
        # games
        await p.click('[data-tab="practice"]')
        await p.click('[data-mode="fc"]');await p.click('[data-src="all"]');await p.wait_for_timeout(200)
        for _ in range(25):
            if await p.query_selector('#home'):break
            await p.click('#flip');await p.click('[data-r="2"]')
        res['fc']=bool(await p.query_selector('#home'));await p.click('#home');await p.wait_for_timeout(200)
        await p.click('[data-mode="blitz"]');await p.click('[data-src="all"]');await p.click('#go');await p.wait_for_timeout(500);await p.click('[data-g="en"]');await p.click('#quit');await p.wait_for_timeout(300)
        await p.click('[data-mode="mem"]');await p.click('[data-src="0"]');await p.wait_for_timeout(300);await p.screenshot(path=OUT+'s_mem.png');await p.click('#quit');await p.wait_for_timeout(300)
        await p.click('[data-mode="verb"]');await p.click('[data-src="all"]');res['verb']=await answer_all(p);await p.click('#home');await p.wait_for_timeout(200)
        await p.click('[data-set]');res['set']=await answer_all(p,200);await p.click('#home') if await p.query_selector('#home') else None;await p.wait_for_timeout(200)
        # tests
        await p.click('[data-tab="test"]');await p.click('[data-test="test1"]');res['test1']=await answer_all(p,80);await p.screenshot(path=OUT+'s_test1.png');await p.click('#home');await p.wait_for_timeout(200)
        await p.click('[data-tab="sv"]');await p.wait_for_timeout(200);await p.click('details.svch summary');await p.wait_for_timeout(150);await p.click('[data-civ="ch0"]');res['civ']=await answer_all(p,200);await p.click('#home');await p.wait_for_timeout(200)
        # full mock: click through
        await p.click('[data-tab="test"]');await p.wait_for_timeout(200);await p.click('[data-mock="mini"]');await p.wait_for_timeout(200)
        for _ in range(30):
            n=await p.query_selector('#next')
            if not n:break
            for x in await p.query_selector_all('.xo[data-j="0"]'): await x.click()
            await n.click();await p.wait_for_timeout(120)
        res['mock']=bool(await p.query_selector('.done-hero'));await p.screenshot(path=OUT+'s_mock.png');await p.click('#home');await p.wait_for_timeout(200)
        # ordbok grammar
        await p.click('[data-tab="lib"]');await p.click('[data-seg="gram"]');await p.click('[data-gt="0"]');await p.wait_for_timeout(200);await p.screenshot(path=OUT+'s_gram.png');await p.click('#quit');await p.wait_for_timeout(200)
        # EN mode
        await p.click('#settings');await p.click('.sheet [data-lang="en"]');await p.wait_for_timeout(300);await p.click('.sheet [data-close]');await p.click('[data-tab="home"]');await p.wait_for_timeout(300);await p.screenshot(path=OUT+'s_en_home.png')
        res['en_pass']=await p.inner_text('#pass h2')
        # backup roundtrip
        code=await p.evaluate('btoa(unescape(encodeURIComponent(JSON.stringify(window.__sfi.P()))))')
        res['xp_before']=await p.evaluate('window.__sfi.P().xp')
        print(res);print('ERRORS',errs);await br.close()
asyncio.run(main())
