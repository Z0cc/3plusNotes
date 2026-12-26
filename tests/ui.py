from playwright.sync_api import sync_playwright
from pathlib import Path
import os
url=os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())
with sync_playwright() as p:
 b=p.webkit.launch(executable_path=p.webkit.executable_path) if os.getenv('WEBKIT') else p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 print(b.browser_type.name,b.version)
 for w,h in [(1440,900),(1280,800),(1024,768),(768,1024),(402,874),(393,852),(375,812),(320,640),(874,402)]:
  mobile=w<=900
  a=b.new_page(viewport=dict(width=w,height=h),is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
  a.set_default_timeout(15000)
  errors=[]
  a.on('pageerror',lambda e:errors.append(e))
  a.on('requestfailed',lambda r:errors.append(r.url))
  a.goto(url)
  def check():
   a.evaluate('document.fonts.ready')
   assert a.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,a.url)
   assert not a.locator('.katex-error').count()
   assert not errors,errors
  def click(s):
   l=a.locator(s).first
   l.tap() if mobile else l.click()
   a.wait_for_timeout(65)
   check()
  check()
  for subject in ['cn']:
   click('.'+subject);assert '应用文写作' in a.inner_text('main');click('.back')
  click('.math');assert a.locator('.pending').count()==3
  click('.ready[href="#hyperbola"]');click('[data-mode=full]');assert a.locator('section').count()==29
  assert a.locator('.eq .katex').count()==75
  assert a.evaluate("Array.from(document.querySelectorAll('.geo span')).every(e=>e.getBoundingClientRect().width>0)")
  assert a.evaluate("document.fonts.check('18px KaTeX_Main')")
  click('#side');assert 'PF₁ 2.00' in a.inner_text('#readout')
  a.locator('#a').press('ArrowRight');assert '2a ＝ 8' in a.inner_text('#readout')
  click('#reset')
  a.evaluate("document.querySelector('#plot svg').scrollIntoView({block:'center'})");a.wait_for_timeout(120)
  box=a.locator('#plot svg').bounding_box()
  x,y=box['x']+box['width']*.69,box['y']+box['height']*.5
  a.mouse.move(x,y);a.mouse.down();a.mouse.move(x,y+33);a.mouse.up()
  assert a.input_value('#t')!='0'
  click('#theme');assert a.get_attribute('html','data-theme')=='dark'
  if w<=880: click('[data-act=toc]');click('dialog [data-index="3"]')
  else: click('.right [data-index="3"]')
  assert a.locator('#s3').bounding_box()['y']>=50
  click('#s3 summary');click('#s3 [data-star]')
  click('[data-mode=quick]');assert not a.locator('figure').count()
  click('[data-act=mask]');assert not a.locator('#s3 .eq').first.is_visible()
  click('#s3 [data-reveal]');assert a.locator('#s3 .eq').first.is_visible()
  click('[data-mode=full]')
  click('.search');a.fill('dialog input','a'*550);check();assert '没有匹配' in a.inner_text('dialog')
  a.fill('dialog input','反向求值');click('dialog .entry')
  click('[data-act=stars]');assert a.locator('dialog .entry').count()==1;click('dialog .entry')
  a.evaluate("document.querySelector('#s4').scrollIntoView()");a.wait_for_timeout(120)
  y=a.evaluate('scrollY')
  click('.logo');click('.home .entry')
  assert abs(y-a.evaluate('scrollY'))<5,(w,y,a.evaluate('scrollY'))
  a.reload();check()
  assert a.get_attribute('html','data-theme')=='dark' and a.get_attribute('#s3 [data-star]','aria-pressed')=='true'
  if w in [402,1440]:
   a.evaluate("document.querySelector('#s1').scrollIntoView()");a.wait_for_timeout(100);a.screenshot(path='/tmp/'+b.browser_type.name+'night'+str(w)+'.png')
  print(w,h,'PASS',flush=True)
  a.close()
