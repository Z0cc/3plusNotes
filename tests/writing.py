from pathlib import Path
from playwright.sync_api import sync_playwright
import os
url=os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())
with sync_playwright() as p:
 for e in (p.chromium,p.webkit):
  b=e.launch(executable_path=os.getenv('CHROME') if e==p.chromium else e.executable_path)
  for w in (402,320,1440):
   a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
   errors=[]
   a.on('pageerror',lambda err:errors.append(err))
   a.goto(url+'#home')
   a.set_default_timeout(12000)
   def check():
    assert not errors,errors
    assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
   def click(sel):
    if w<500:a.locator(sel).first.tap()
    else:a.locator(sel).first.click()
   click('.en')
   click('.ready[href="#writing"]')
   a.wait_for_selector('.genres')
   check()
   assert a.locator('.opener').count()==20 and a.locator('.pair').count()==40
   assert [len(t.split()) for t in a.locator('.letter p').all_text_contents()]==[36,35,36,35,41,36,36,36,38,36]
   assert a.locator('.notice').all_text_contents()==['Notice','Found']
   click('.genres a[href="#writing/2"]')
   a.wait_for_url('**#writing/2')
   if w==402:a.screenshot(path='/tmp/eng.png')
   click('[data-samples]')
   assert a.locator('.model[open]').count()==0
   click('#s2 .model summary')
   assert a.locator('.model[open]').count()==1
   click('#s2 [data-star]')
   click('[data-mode=quick]')
   assert a.locator('.letter').count()==0 and a.locator('.phrase').count()==20
   click('[data-mode=full]')
   click('#theme')
   click('.search')
   a.fill('dialog input','look forward to meet you')
   click('dialog .entry')
   a.wait_for_url('**#writing/13')
   click('#s13 .allPairs')
   assert a.locator('#s13 details[open]').count()==12
   if w==402:a.screenshot(path='/tmp/engdark.png')
   check()
   click('.shortcuts a:last-child')
   click('.proofread label')
   a.reload()
   a.wait_for_selector('.proofread')
   assert a.locator('.proofread input:checked').count()==1
   click('.fresh')
   assert a.locator('.proofread input:checked').count()==0
   click('[data-act=stars]')
   click('dialog .entry')
   a.wait_for_url('**#writing/2')
   check()
   print(e.name,w,'PASS',flush=True)
   a.close()
  b.close()
