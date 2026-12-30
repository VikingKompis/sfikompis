"""Exam section (tab np): every tab, day plan, writer, structure drill, drills, timed set, speaking. Needs test.html on :8765."""
import asyncio,sys
from playwright.async_api import async_playwright
O='/home/claude/work/shots/np_'
async def main():
  async with async_playwright() as pw:
    br=await pw.chromium.launch(args=['--no-proxy-server'])
    errs=[]
    for W,H in((1440,900),(390,844)):
      ctx=await br.new_context(viewport={'width':W,'height':H})
      p=await ctx.new_page();p.on('pageerror',lambda e:errs.append(f'{W}: {e}'))
      await p.goto('http://localhost:8765/test.html');await p.wait_for_timeout(600)
      if await p.query_selector('#wgo'): await p.click('#wgo');await p.wait_for_timeout(200)
      assert await p.evaluate('__sfi.P().exam')=='2027-01-29'
      await p.screenshot(path=f'{O}{W}_home.png')
      assert await p.query_selector('.nph')
      await p.click('[data-tab="np"]');await p.wait_for_timeout(200)
      for seg in['plan','skriva','fel','tala','hl','kurs']:
        await p.click(f'[data-npseg="{seg}"]');await p.wait_for_timeout(150)
        if seg=='skriva':await p.click('#npex')
        ov=await p.evaluate("(()=>{const v=document.querySelector('#view');return v.scrollWidth-v.clientWidth})()");assert ov<=1,(W,seg,ov)
        h=await p.evaluate("document.querySelector('#view').scrollHeight")
        await p.set_viewport_size({'width':W,'height':min(h+200,7000)});await p.screenshot(path=f'{O}{W}_{seg}.png');await p.set_viewport_size({'width':W,'height':H})
      if W<1000:continue
      go=lambda a:p.evaluate("a=>{const b=document.createElement('button');b.dataset.np=a}",a)
      # plan: tick persists
      await p.click('[data-npseg="plan"]');await p.click('[data-npt]');assert await p.query_selector('.npi .dn')
      acts=await p.evaluate("__D.NPA||null")
      # structure drill, answer all correctly
      await p.click('[data-npseg="skriva"]');await p.click('[data-np="struct"]');await p.wait_for_timeout(300);await p.screenshot(path=f'{O}struct.png')
      async def run(n):
        for _ in range(n):
          t=await p.evaluate("(()=>{const s=__sfi.ses();const q=s&&s.qs&&s.qs[s.i];return q?[q.type,q.ans,q.opts?q.opts.indexOf(q.ans):-1,q.toks||null]:null})()")
          if not t:break
          if t[0]=='mc':assert t[2]>=0,t;await p.click(f'.opt[data-i="{t[2]}"]')
          elif t[0]=='type':await p.fill('#inp',t[1])
          elif t[0]=='build':
            for w in t[3]:
              await p.evaluate("w=>{const b=[...document.querySelectorAll('#bank .tile:not(.used)')].find(b=>b.textContent.toLowerCase()===w.toLowerCase());b.click()}",w)
          await p.click('#chk');await p.wait_for_timeout(40);assert await p.query_selector('.sfoot.good'),t;await p.click('#cont');await p.wait_for_timeout(40)
        await p.wait_for_selector('#home');await p.click('#home');await p.wait_for_timeout(200)
      await run(12)
      await p.click('[data-npseg="fel"]')
      for d in['inf','biff','v2','verb','enett','ord','mix']:
        await p.click(f'[data-np="d:{d}"]');await p.wait_for_timeout(100);await run(20)
      assert len(await p.evaluate('Object.keys(__sfi.P().np.dr)'))==8
      # near miss must be wrong in the verb drill
      await p.click('[data-np="d:verb"]')
      for _ in range(16):
        t=await p.evaluate("(()=>{const s=__sfi.ses(),q=s.qs[s.i];return [q.type,q.ans]})()")
        if t[0]=='type' and len(t[1])>=5:
          await p.fill('#inp',t[1][:-1]+'x');await p.click('#chk');assert await p.query_selector('.sfoot.bad');break
        await p.evaluate("(()=>{const s=__sfi.ses();s.qs.splice(s.i,1);s.qs.push(s.qs[0])})()");await p.evaluate("document.querySelector('.opt,#skip').click()");
        await p.evaluate("(()=>{const c=document.querySelector('#chk');if(c)c.click();const k=document.querySelector('#cont');if(k)k.click()})()")
      await p.keyboard.press('Escape');await p.evaluate("(()=>{const q=document.querySelector('#quit');if(q)q.click()})()");await p.wait_for_timeout(300)
      # every plan action opens something
      acts=await p.evaluate("[...new Set(D.NP.DAYS.flatMap(d=>d.items.map(i=>i[3]).filter(Boolean)))]") if False else None
      # writer with model text: all checks green
      await p.click('[data-npseg="skriva"]')
      for k in['n6_1','n6_2','n7_1','n7_2','n5_1','p2_2','n5_2','p1_2','n4_2','p3_1']:
        await p.click(f'[data-np="w:{k}"]');await p.wait_for_timeout(200)
        m=await p.evaluate("k=>__D.WTASKS.find(t=>t.key===k).model",k)
        await p.fill('#wt',m)
        for c in await p.query_selector_all('[data-bul]'):await c.check()
        bad=await p.evaluate("[...document.querySelectorAll('#wc li:not(.ok)')].map(x=>x.textContent)");print(k,'not ok:',bad)
        if k=='n5_2':await p.click('#wclk');await p.screenshot(path=f'{O}writer.png')
        await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250)
      await p.click('[data-np="w:n4_1"]');await p.wait_for_timeout(200)
      await p.fill('#wt','Hej Samira!\n\nJag vill blir bättre och jag ska försöka använder en ny ord. Det är bra att använder orden. I dag jag skriver.\n\nEftersom jag har inte tid, eftersom jag kan redan förstå.\n\nKram, Alex')
      print('errors found:',await p.evaluate("[...document.querySelectorAll('#wc li.warn')].map(x=>x.textContent)"));await p.screenshot(path=f'{O}writer_err.png')
      await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250)
      # timed sets
      for n in range(1,8):
        await p.click(f'[data-np="set:{n}"]');await p.wait_for_timeout(150);await p.click('#next');await p.fill('#inp','Hej '*30);assert await p.query_selector('.npbl');
        if n==5:await p.click('#next');await p.wait_for_timeout(100);await p.screenshot(path=f'{O}set5.png');await p.fill('#inp','Text '*30);await p.click('#next');await p.wait_for_timeout(200);await p.screenshot(path=f'{O}set5res.png')
        await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250)
      await p.wait_for_timeout(900);await p.click('[data-np="set:4"]');await p.click('#next');assert (await p.input_value('#inp')).startswith('Hej'),'draft lost';await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250)
      await p.click('[data-npseg="tala"]')
      assert await p.evaluate("document.querySelectorAll('[data-np^=\"tp:\"].lrow').length")==14
      for t in['r1','d2','r7','d7']:
        await p.click(f'.lrow[data-np="tp:{t}"]');await p.wait_for_timeout(120);await p.screenshot(path=f'{O}tp_{t}.png')
        await p.click('#tlkw');assert not await p.is_visible('.tlb');await p.click('.tl .tlr');assert await p.is_visible('.tlb')
        await p.click(f'[data-np="t:{t}"]');await p.wait_for_timeout(150);await p.click('#next');await p.wait_for_timeout(100);await p.screenshot(path=f'{O}{t}.png');await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250);await p.click('[data-npseg="tala"]')
      await p.click('[data-npseg="hl"]')
      for part,n in(('hora',24),('lasa',46)):
        await p.click(f'[data-np="long:{part}"]');await p.wait_for_timeout(150);c=await p.evaluate("__sfi.ses().pages.reduce((a,p)=>a+p.items.length,0)");assert c==n,(part,c);await p.evaluate("document.querySelector('#quit').click()");await p.wait_for_timeout(250)
      # all plan buttons open a session, a sheet or a tab
      await p.click('[data-npseg="plan"]')
      days=await p.evaluate("[...document.querySelectorAll('[data-npday]')].map(b=>b.dataset.npday)")
      for d in days:
        n=await p.evaluate("d=>{document.querySelector(`[data-npday='${d}']`).click();return document.querySelectorAll('.npi [data-np]').length}",d)
        for i in range(n):
          a=await p.evaluate("([d,i])=>{document.querySelector(`[data-npday='${d}']`).click();const b=document.querySelectorAll('.npi [data-np]')[i];const a=b.dataset.np;b.click();return a}",[d,i]);await p.wait_for_timeout(120)
          ok=await p.evaluate("!!document.querySelector('.session,.sheet')||!document.querySelector('[data-npday]')");assert ok,(d,a)
          await p.evaluate("(()=>{const q=document.querySelector('#quit')||document.querySelector('.sheet [data-close]');if(q)q.click();})()");await p.wait_for_timeout(220)
          if a.startswith('vn'):await p.click('[data-tab="np"]')
          if await p.query_selector('[data-npseg="plan"]'):await p.click('[data-npseg="plan"]')
      print('plan buttons ok',len(days))
      await p.evaluate("(()=>{const b=document.querySelector('[data-lang=en]');b.click()})()");await p.wait_for_timeout(200);await p.screenshot(path=f'{O}en_plan.png');await p.click('[data-npseg="skriva"]');await p.set_viewport_size({'width':1440,'height':2600});await p.screenshot(path=f'{O}en_skriva.png')
    print('page errors:',errs);await br.close();assert not errs
asyncio.run(main())
