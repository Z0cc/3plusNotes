from pathlib import Path
from playwright.sync_api import sync_playwright
import os
url=Path('docs/index.html').resolve().as_uri()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 for w in (402,320,1440):
  a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  a.set_default_timeout(4500)
  errors=[]
  a.on('pageerror',lambda e:errors.append(e))
  def click(sel):
   l=a.locator(sel).first
   l.tap() if w<500 else l.click()
  def check():
   assert not errors,errors
   assert a.evaluate('document.documentElement.scrollWidth<=innerWidth'),a.url
  a.goto(url+'#powers/10')
  a.wait_for_selector('#s10 .pick')
  check()
  assert a.locator('.pick').count()==22
  if w in [402,1440]:a.screenshot(path=f'/tmp/pick{w}.png')
  assert not a.locator('#s10 .formula').is_visible()
  click('#s10 .pickMore summary')
  assert a.locator('#s10 .formula').is_visible()
  assert '新底' in a.inner_text('#s10 .example')
  click('.search')
  a.fill('dialog input','底数不好算，或几个')
  click('dialog a[href="#powers/10"]')
  click('[data-mode=full]');check()
  a.reload()
  a.wait_for_selector('[data-mode=full][aria-pressed=true]')
  click('[data-mode=quick]');check()
  click('[data-mode=guide]');check()
  click('.ledger');a.wait_for_selector('.emptyBook')
  if w==402:a.screenshot(path='/tmp/book.png')
  assert a.evaluate('localStorage.getItem("3n:mistakes-v1")')==None
  check()
  click('#recordNew')
  a.fill('textarea[name=question]','<b>Test</b>')
  a.fill('textarea[name=why]','dummy')
  click('.editBook [type=submit]')
  a.reload()
  a.wait_for_selector('.bookRow')
  assert a.inner_text('.bookRow strong')=='<b>Test</b>'
  click('.bookRow')
  a.select_option('.editBook [name=status]',label='已掌握')
  click('.editBook [type=submit]')
  assert '已掌握' in a.inner_text('.bookRow')
  a.select_option('#onlySubject',label='语文')
  assert a.locator('.emptyBook').count()==1
  a.select_option('#onlySubject',label='全部学科')
  click('.bookRow')
  a.once('dialog',lambda d:d.accept())
  click('button.remove')
  assert a.locator('.bookRow').count()==0
  a.goto(url+'#chinese/3')
  click('#s3 .showPlace')
  assert a.locator('#s3 .paper.ruled').count()==1
  assert a.inner_text('#s3 .paper .flush')=='【上级单位】：'
  assert a.locator('#s3 .signature').count()==2
  check()
  if w==402:a.screenshot(path='/tmp/req.png')
  a.goto(url+'#chinese/2')
  click('#s2 .showPlace')
  click('#theme')
  if w==402:a.screenshot(path='/tmp/intro.png')
  for i in [0,1,4,5,6,7,8]:
   click(f'#s{i} .showPlace')
   check()
  for k,n in [('analytic',71),('sequences',35),('trig',28),('probability',38),('hyperbola',29)]:
   a.goto(url+'#'+k)
   a.wait_for_selector(f'article[data-chapter="{k}"] .pick')
   assert a.locator('.pick').count()==n
   check()
  print(w,'PASS',flush=True)
  a.close()
