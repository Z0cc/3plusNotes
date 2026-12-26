from pathlib import Path
from playwright.sync_api import sync_playwright
import os
url=os.getenv("TEST_URL",Path("docs/index.html").resolve().as_uri())
with sync_playwright() as p:
 for e in (p.chromium,p.webkit):
  b=e.launch(executable_path=os.getenv('CHROME') if e==p.chromium else e.executable_path)
  for w in (402,320,1440):
   a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
   errors=[]
   a.on('pageerror',lambda err:errors.append(err))
   a.goto(url+'#math')
   a.click('.ready[href="#analytic/24"]')
   a.click('[data-mode=full]');a.wait_for_selector('#s24')
   a.evaluate('document.fonts.ready')
   assert a.locator('section').count()==74 and a.locator('.example').count()==71
   assert not a.locator('.katex-error').count()
   def check():
    assert a.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
    assert not errors,errors
   check()
   assert a.locator('#s24').bounding_box()['y']<190
   print(w,a.evaluate("""()=>[...document.querySelectorAll('.inline-math')].filter(e=>e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1).map(e=>e.querySelector('annotation')?.textContent)"""),flush=True)
   if w==402:a.locator('#s27 figure').screenshot(path='/tmp/c11.png')
   def setrange(i,v):
    a.locator(f'#s{i} input').evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("input"))}',v)
   assert '整弦 ≈ 8' in a.inner_text('#s27 figcaption')
   for v,t in [(0,'整弦 ≈ 10'),(5,'相切'),(6,'相离')]:
    setrange(27,v)
    assert t in a.inner_text('#s27 figcaption')
   setrange(32,4)
   assert '焦距 ≈ 6' in a.inner_text('#s32 figcaption')
   a.click('#theme')
   for i,axis in enumerate(['x＝−2','x＝2','y＝−2','y＝2']):
    a.click(f'[data-dir="{i}"]')
    assert axis in a.inner_text('#s48 figcaption')
   if w==402:a.locator('#s48 figure').screenshot(path='/tmp/p11.png')
   setrange(64,-2)
   assert '面积＝24' in a.inner_text('#s64 figcaption')
   a.click('[data-show]')
   assert a.locator('.answer:visible').count()==12
   assert '12 / 12' in a.inner_text('.flips')
   check()
   a.click('[data-show]')
   a.locator('.task button').first.click()
   assert a.locator('.answer:visible').count()==1
   a.click('[data-mode=quick]')
   assert a.locator('#s72 tr').count()==29
   a.click('#s72 a[href="#analytic/27"]')
   a.wait_for_url('**#analytic/27')
   a.click('[data-mode=full]')
   a.click('#s43 a[href="#hyperbola/7"]')
   a.wait_for_selector('article[data-chapter=hyperbola]');a.click('[data-mode=full]');a.wait_for_selector('[data-study=slope]')
   check()
   print(e.name,w,'PASS',flush=True)
   a.close()
  b.close()
