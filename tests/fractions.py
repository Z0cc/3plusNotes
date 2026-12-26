from pathlib import Path
import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 for engine in (p.chromium,p.webkit):
  b=engine.launch(executable_path=engine.executable_path if engine==p.webkit else os.getenv('CHROME'))
  for w in (320,402,1440):
   for enabled in (True,False):
    a=b.new_page(viewport=dict(width=w,height=874),java_script_enabled=enabled,has_touch=w<500,is_mobile=w<500)
    a.goto(Path('docs/index.html').resolve().as_uri()+'#hyperbola')
    if enabled:a.click('[data-mode=full]')
    a.evaluate('document.fonts.ready')
    assert a.locator('.inline-math .mfrac').count()>=(21 if enabled else 13),a.locator('.inline-math .mfrac').count()
    assert a.evaluate("""()=>[...document.querySelectorAll('.inline-math')].every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)&&document.documentElement.scrollWidth<=innerWidth""")
    if enabled:
     assert a.locator('td .mfrac').count()>=2
     assert a.evaluate("""()=>{for(let i=1;i<=5;i++)for(let j=1;j<=5;j++){
      for(let [id,x] of [['a',i],['b',j]]){let r=document.getElementById(id);r.value=x;r.dispatchEvent(new Event('input'))}
      if([...document.querySelectorAll('#readout mfrac')].map(m=>m.lastElementChild.textContent).join()!=[i*i,j*j].join())return false
     }return true}""")
     if w==402:a.locator('#s1 .example').screenshot(path='/tmp/'+engine.name+'example.png')
    a.close()
   print(engine.name,w,'PASS',flush=True)
  b.close()
