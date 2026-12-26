import os,threading,http.server,functools
from playwright.sync_api import sync_playwright
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory='docs'))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
with sync_playwright() as p:
 b=p.webkit.launch(executable_path=p.webkit.executable_path) if os.getenv('WEBKIT') else p.chromium.launch(executable_path=os.getenv('CHROME'),args=['--disable-gpu'])
 for enabled in [False,True]:
  a=b.new_page(viewport={'width':402,'height':874},java_script_enabled=enabled)
  req=[]
  a.on('request',lambda r:req.append(r.url))
  a.goto(url)
  if enabled:
   a.click('.math');a.click('.ready[href="#hyperbola"]');a.click('[data-mode=full]');a.wait_for_selector('#plot')
  else:assert '只读版' in a.inner_text('body')
  assert a.locator('section').count()==(29 if enabled else 263)
  assert a.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert len(req)==1,req
  print(b.browser_type.name,enabled,'PASS')
server.shutdown()
