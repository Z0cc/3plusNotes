from pathlib import Path
from playwright.sync_api import sync_playwright
import os, math
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROME'))
 for w in (402,320,1440):
  a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w<500,has_touch=w<500,reduced_motion='reduce')
  errors=[]
  a.on('pageerror',lambda e:errors.append(e))
  a.set_default_timeout(5000)
  a.goto(Path('docs/index.html').resolve().as_uri()+'#math')
  a.click('.ready[href="#powers/13"]')
  a.click('[data-mode=full]');a.wait_for_selector('.powerFig')
  a.evaluate('document.fonts.ready')
  assert a.locator('.example').count()==22 and a.locator('#s22 td a').count()==22
  assert a.locator('#s10 .mfrac').count()>2
  assert not a.locator('.katex-error').count()
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
  for i in [13,14,17]:
   for v in [0.5,2,3]:
    a.click(f'#s{i} [data-base="{v}"]')
    fig=a.locator(f'#s{i} figure')
    assert str(v)==fig.locator('[aria-pressed=true]').get_attribute('data-base')
    if w==402 and i==17 and v==2:fig.screenshot(path='/tmp/plot.png')
    for curve in fig.locator('polyline').all():
     is_log=curve.get_attribute('data-curve')=='log'
     for pt in curve.get_attribute('points').split():
      x,y=map(float,pt.split(','))
      x,y=(x-140)/36,(180-y)/36
      if is_log:x,y=y,x
      assert abs(v**x-y)<0.000015
  a.click('[data-mode=quick]')
  assert a.locator('.powerFig').count()==0
  a.click('#theme')
  a.click('#s22 a[href="#powers/10"]')
  a.wait_for_url('**#powers/10')
  a.click('[data-mode=full]')
  a.click('.search')
  a.fill('dialog input','幂法则')
  a.click('dialog a[href="#powers/9"]')
  a.wait_for_url('**#powers/9')
  assert not errors,errors
  print(w,'PASS',flush=True)
  a.close()
