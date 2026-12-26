from pathlib import Path
from playwright.sync_api import sync_playwright
import os
url=os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())
with sync_playwright() as p:
 for e in (p.chromium,p.webkit):
  b=e.launch(executable_path=os.getenv('CHROME') if e==p.chromium else e.executable_path)
  for w in (402,320,1440):
   a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500)
   errors=[]
   a.on('pageerror',lambda err:errors.append(err))
   a.goto(url+'#math')
   a.click('.ready[href="#probability"]')
   a.click('[data-mode=full]');a.wait_for_selector('.prob')
   a.evaluate('document.fonts.ready')
   assert a.locator('section').count()==40 and a.locator('.example').count()==38
   assert not a.locator('.katex-error').count()
   def check():
    assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors,errors
   check()
   assert '0.384' in a.inner_text('#s3 .result')
   assert '68.269%' in a.inner_text('#s6 .result')
   assert a.locator('.pascal.selected span').all_text_contents()==['1','4','6','4','1']
   if w==402:a.locator('#s3 .prob').screenshot(path='/tmp/m13bin.png')
   r=a.locator('#s3 input')
   r.first.press('Home')
   assert r.last.input_value()=='1'
   r.nth(1).press('End')
   assert 'P(X = 1) = 1' in a.inner_text('#s3 .result')
   r.nth(1).press('Home')
   assert 'P(X = 1) = 0' in a.inner_text('#s3 .result')
   a.click('#s3 .prob button')
   assert '0.384' in a.inner_text('#s3 .result')
   a.locator('#s6 input').press('End')
   assert '99.730%' in a.inner_text('#s6 .result')
   a.locator('#s18 input').press('End')
   assert a.locator('.pascal.selected span').count()==9
   a.click('#theme')
   if w==402:a.locator('#s6 .prob').screenshot(path='/tmp/m13norm.png')
   a.click('[data-show]')
   assert a.locator('.answer:visible').count()==6
   check()
   a.click('[data-show]')
   a.locator('.task button').first.click()
   assert a.locator('.answer:visible').count()==1
   a.locator('.task input').first.check()
   a.reload()
   a.wait_for_selector('.drill')
   assert '17%' in a.inner_text('.drill strong')
   a.click('[data-mode=quick]')
   a.click('.shortcuts a:last-child')
   assert a.locator('#s39 tr').count()==21
   check()
   a.click('.search')
   a.fill('dialog input','正态分布的对称性')
   a.click('dialog .entry')
   a.wait_for_url('**#probability/6')
   check()
   print(e.name,w,'PASS',flush=True)
   a.close()
  b.close()
