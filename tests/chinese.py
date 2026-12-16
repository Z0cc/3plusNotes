from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 for w in [402,320,1440]:
  a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500)
  errors=[]
  a.on('pageerror',lambda err:errors.append(err))
  a.set_default_timeout(5000)
  a.goto(Path('docs/index.html').resolve().as_uri()+'#home')
  def click(sel):
   t=a.locator(sel).first
   t.tap() if w<500 else t.click()
  click('.cn')
  click('.ready[href="#chinese"]')
  a.wait_for_selector('.cnIndex')
  assert a.locator('.cnIndex a').count()==9 and a.locator('.paper').count()==10
  assert a.locator('.paper .notice').all_text_contents()==['通知','邀请函','介绍信','关于【申请事项】的请示','征文启事','招领启事','寻物启事','请假条','借条','借条']
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
  click('.cnIndex a[href="#chinese/2"]')
  a.wait_for_url('**#chinese/2')
  if w==402:a.screenshot(path='/tmp/cn.png')
  assert a.locator('#s2 .flush').all_text_contents()==['××单位：','敬礼！']
  assert a.evaluate("Array.from(document.querySelectorAll('.paper .indent')).every(e=>parseFloat(getComputedStyle(e).textIndent)==2*parseFloat(getComputedStyle(e).fontSize))")
  click('[data-samples]')
  assert not a.locator('.model[open]').count()
  click('#s2 summary')
  click('[data-mode=quick]')
  assert not a.locator('.paper').count()
  click('[data-mode=full]')
  click('#theme')
  click('.search')
  a.fill('dialog input','贰仟零伍拾')
  click('dialog .entry')
  a.wait_for_url('**#chinese/8')
  assert a.locator('#s8 .paper').count()==2
  click('.shortcuts a:last-child')
  click('.proofread label')
  a.reload()
  a.wait_for_selector('.proofread')
  assert a.locator('.proofread input:checked').count()==1
  a.evaluate("location.hash='#writing/16'")
  a.wait_for_selector('#s16 .proofread')
  assert not a.locator('.proofread input:checked').count()
  assert not errors,errors
  print(w,'PASS')
  a.close()
