from pathlib import Path
from playwright.sync_api import sync_playwright
from math import erf, sqrt
import os
url=os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())
with sync_playwright() as pw:
 for engine in (pw.chromium,pw.webkit):
  b=engine.launch(executable_path=os.getenv('CHROME') if engine==pw.chromium else engine.executable_path)
  for w in (402,320,1440):
   a=b.new_page(viewport={'width':w,'height':874},is_mobile=w<500,has_touch=w<500,
                reduced_motion='reduce',color_scheme='dark' if w==320 else 'light')
   errors=[]
   a.on('pageerror',lambda e:errors.append(e))
   a.set_default_timeout(9000)
   def click(sel):
    el=a.locator(sel).first
    el.tap() if w<500 else el.click()
   def check():
    assert a.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,a.url)
    assert not errors,errors
    assert not a.locator('.katex-error').count()
   a.goto(url+'#probability/0')
   a.wait_for_selector('#s0 .readingTable')
   a.evaluate('document.fonts.ready')
   check()
   assert a.locator('details.symbolNotes').count()==38
   assert a.locator('#s0 .readingTable tbody tr').count()==6
   assert '均值是 60' in a.inner_text('.readingTable')
   assert '方差是 25' in a.inner_text('.readingTable')
   assert '标准差是 5' in a.inner_text('.readingTable')
   assert a.locator('#s0 .readingTable thead annotation').all_text_contents()==['B(n,p)',r'N(\mu,\sigma^2)']
   click('#s0 .symbolNotes summary')
   assert '成功的概率' in a.inner_text('#s0 .symbolNotes dl')
   click('.search')
   for term,section in [('σ2',5),('N（60，25）',5),('N(60, 5^2)',5),('B(10, 0.8)',0),('P(X=2)',3),('P(X>65)',6)]:
    a.fill('dialog input',term)
    assert a.locator(f'dialog a[href="#probability/{section}"]').count(),term
   a.fill('dialog input','NB')
   click('dialog a[href="#probability/0"]')
   click('.shortcuts a[href="#probability/6"]')
   assert a.locator('#s6 .prob').is_visible()
   for region,expr in [(0,'X < 55'),(2,'X > 65'),(1,'55 < X < 65')]:
    click(f'#s6 [data-region="{region}"]')
    assert expr in a.inner_text('#s6 .interval')
    assert a.locator('#s6 [aria-pressed=true][data-region]').get_attribute('data-region')==str(region)
   click('.shortcuts a[href="#probability/5"]')
   assert a.locator('#s5 .variants tbody tr').count()==3
   assert '2.236' in a.inner_text('#s5 .variants')
   click('#s5 .symbolNotes summary')
   assert '西格玛' in a.inner_text('#s5 .symbolNotes')
   assert '方差 25' in a.inner_text('#s5 .symbolNotes')
   click('#s5 .pickMore summary')
   assert a.locator('#s5 .example').is_visible()
   check()
   click('[data-mode=full]')
   click('#s5 .symbolNotes summary')
   click('[data-act=mask]')
   assert not a.locator('#s0 .readingTable table').is_visible()
   assert not a.locator('.symbolNotes[open]').count()
   click('.readingTable [data-reveal]')
   assert a.locator('#s0 .readingTable table').is_visible()
   click('[data-act=mask]')
   a.evaluate("document.querySelectorAll('.symbolNotes').forEach(x=>x.open=true)")
   check()
   overflow=a.evaluate("""()=>[...document.querySelectorAll('.readingTable .inline-math,.symbolNotes .inline-math')]
      .filter(t=>t.scrollWidth>t.clientWidth+1||t.scrollHeight>t.clientHeight+1).map(t=>t.textContent)""")
   assert not overflow,overflow
   samples=a.evaluate("""()=>Array.from({length:26},(_,i)=>{
    const el=document.querySelector('#s6 input'), out=document.querySelector('#s6 .result')
    el.value=(5+i)/10
    el.dispatchEvent(new Event('input',{bubbles:true}))
    return [out.querySelector('.interval').textContent,Array.from(out.querySelectorAll('svg text'),t=>+t.textContent),
     Array.from(out.querySelectorAll('.metrics b'),t=>parseFloat(t.textContent))]
   })""")
   for i,(phrase,ticks,vals) in enumerate(samples):
    z=(5+i)/10
    low,high=60-z*5,60+z*5
    assert ticks==[low,60,high]
    assert phrase.endswith(f'P({low:g} < X < {high:g})'),phrase
    assert vals[0]==vals[2] and abs(vals[1]-100*erf(z/sqrt(2)))<0.00051
   click('#s6 .prob button')
   assert '55 < X < 65' in a.inner_text('#s6 .interval')
   assert '0.693' in a.inner_text('#s3 .sdResult')
   click('[data-mode=quick]')
   click('.shortcuts a[href="#probability/6"]')
   assert a.locator('#s6 .prob').is_visible()
   click('#s6 [data-region="2"]')
   a.locator('#s6 input').press('End')
   assert 'X > 75' in a.inner_text('#s6 .interval')
   click('#s6 .prob .row button')
   assert '55 < X < 65' in a.inner_text('#s6 .interval')
   click('#s36 .symbolNotes summary')
   assert '大写看原有' in a.inner_text('#s36 .symbolNotes')
   click('[data-show]')
   assert '方差是 25' in a.locator('.task .answer').nth(1).inner_text()
   check()
   print(engine.name,w,'symbols, mode switching, masking, 26 areas PASS',flush=True)
   a.close()
  b.close()
