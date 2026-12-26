from pathlib import Path
import os
from playwright.sync_api import sync_playwright
url=os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())
with sync_playwright() as pw:
 for engine in [pw.chromium,pw.webkit]:
  b=engine.launch(executable_path=os.getenv('CHROME') if engine==pw.chromium else engine.executable_path)
  for w in (320,402,1440):
   a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500)
   errors=[]
   a.on('pageerror',lambda err:errors.append(err))
   a.goto(url+'#math')
   a.click('.ready[href="#sequences"]')
   a.click('[data-mode=full]');a.wait_for_selector('.drill')
   a.evaluate('document.fonts.ready')
   assert a.locator('section').count()==37 and a.locator('.task').count()==15
   assert not a.locator('.katex-error').count() and a.locator('#s17 .mfrac').count()>0
   assert a.evaluate("""()=>[...document.querySelectorAll('.inline-math')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)""")
   a.click('.shortcuts a:last-child')
   a.locator('.task button').first.click()
   assert a.locator('.answer:visible').count()==1
   a.click('[data-show]')
   assert a.locator('.answer:visible').count()==15
   a.click('#theme')
   assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
   a.click('[data-show]')
   a.locator('.task input').first.check()
   a.reload()
   a.click('[data-mode=full]');a.wait_for_selector('.drill')
   assert '7%' in a.inner_text('.drill strong')
   a.click('[data-copy]')
   a.wait_for_selector('.drill [role=status]:not(:empty)')
   a.once('dialog',lambda d:d.accept())
   a.click('[data-reset]')
   assert a.locator('.task input:checked').count()==0
   a.click('[data-mode=quick]')
   a.click('.shortcuts a[href="#sequences/24"]')
   a.wait_for_url('**#sequences/24')
   assert a.locator('#s24 .eq').count()==2
   assert not errors,errors
   print(engine.name,w,'PASS',flush=True)
   a.close()
  b.close()
