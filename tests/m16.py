from pathlib import Path
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 engine=p.webkit if os.getenv('WEBKIT') else p.chromium
 b=engine.launch(executable_path=engine.executable_path if engine==p.webkit else os.getenv('CHROME'))
 for w in [402,1440]:
  a=b.new_page(viewport=dict(width=w,height=874),is_mobile=w==402,has_touch=w==402)
  errors=[]
  a.on('pageerror',lambda err:errors.append(err))
  a.goto(os.getenv('TEST_URL',Path('docs/index.html').resolve().as_uri())+'#hyperbola/7')
  a.click('[data-mode=full]');a.wait_for_selector('[data-study=slope]')
  a.evaluate('document.fonts.ready')
  assert a.locator('section').count()==29
  assert a.locator('#s0 h2').inner_text().startswith('16')
  assert a.locator('#s5 h2').inner_text().startswith('29')
  assert a.evaluate("""()=>{
    const el=document.querySelector('[data-study=slope]'),[a,b]=el.querySelectorAll('input')
    for(let v of [0,1])for(let h=2;h<=5;h++)for(let k=2;k<=5;k++){
      a.value=h;b.value=k;el.querySelectorAll('button[data-v]')[v].click()
      const f=Array.from(el.querySelectorAll('mfrac')).at(-1)
      if(f.firstElementChild.textContent!=String(v?h:k)||f.lastElementChild.textContent!=String(v?k:h))return false
      const l=el.querySelector('line[stroke-dasharray="6 4"]')
      if(Math.abs(Math.abs((l.y2.baseVal.value-l.y1.baseVal.value)/(l.x2.baseVal.value-l.x1.baseVal.value))-(v?h/k:k/h))>1e-5)return false
    }
    const e=document.querySelector('[data-study=ecc] input')
    for(let i=22;i<=48;i++){
      e.value=i/20;e.dispatchEvent(new Event('input'))
      const list=document.querySelector('[data-study=ecc] output').textContent.match(/[0-9.]+/g).map(Number)
      if(Math.abs(list[0]-Math.sqrt((3*i/20)**2-9))>.0051||Math.abs(list[1]-3*i/20)>.0051)return false
    }
    return true
  }"""
  )
  a.locator('[data-study=slope] [data-zero]').click()
  if w==402:
   for s in ['7','10','21','27']:
    a.locator('#s'+s+' figure').first.screenshot(path='/tmp/'+engine.name+s+'.png')
  a.locator('[data-act=theme]').click()
  a.evaluate("location.hash='hyperbola/28'")
  a.wait_for_timeout(300)
  assert a.locator('#s28').bounding_box()['y']<240
  a.locator('[data-mode=quick]').click()
  assert a.locator('#s28 .eq').count()==19,a.locator('#s28 .eq').count()
  assert not errors,errors
  print(engine.name,w,'M16 PASS',flush=True)
  a.close()
