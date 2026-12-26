from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 for w in (402,320,1440):
  a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  errors=[]
  a.on('pageerror',lambda e:errors.append(e))
  a.set_default_timeout(6000)
  a.goto(Path('docs/index.html').resolve().as_uri()+'#math')
  a.click('.ready[href="#trig/28"]')
  a.click('[data-mode=full]');a.wait_for_selector('#s28 table')
  a.evaluate('document.fonts.ready')
  assert a.locator('section').count()==30
  assert a.locator('#s28 table a').count()==20
  assert a.locator('#s12 tr').count()==10 and a.locator('#s16 tr').count()==12
  assert a.locator('#s16 td .mfrac').count()>10
  assert not a.locator('.katex-error').count()
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
  print(w,a.evaluate('''[...document.querySelectorAll('table,.eq,.inline-math')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>[el.closest('section').id,el.tagName,el.scrollWidth-el.clientWidth])'''),flush=True)
  a.click('#s28 a[href="#trig/13"]')
  a.wait_for_url('**#trig/13')
  a.click('[data-mode=quick]')
  a.click('#theme')
  a.click('.shortcuts a[href="#trig/16"]')
  a.wait_for_url('**#trig/16')
  if w==402:a.screenshot(path='/tmp/trig.png')
  assert a.locator('#s16 tr').count()==12 and not a.locator('.example').count()
  a.click('[data-mode=full]')
  a.click('.search')
  a.fill('dialog input','共轭复数')
  a.click('dialog a[href="#trig/27"]')
  a.wait_for_url('**#trig/27')
  assert not errors,errors
  print(w,'PASS')
  a.close()
