import csv
import os
from pathlib import Path
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory='dist', **kw)
    def log_message(self,*args):
        pass

server = ThreadingHTTPServer(('127.0.0.1',0),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
Path('browser-checks').mkdir(exist_ok=True)
with sync_playwright() as pl:
    browser=pl.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    for width in (1280,390,320):
        page=browser.new_page(viewport={'width':width,'height':850},accept_downloads=True)
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda exc:errors.append(str(exc)))
        page.goto('http://127.0.0.1:%s/'%server.server_port)
        page.wait_for_selector('#ready',state='attached')
        def fits():
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),width
        fits()
        page.screenshot(path=f'browser-checks/{width}.png',full_page=True)
        assert '24' in page.inner_text('#detail')
        page.fill('#q','HIP 3092')
        assert '9 groups' in page.inner_text('#detail')
        page.fill('#q','Proxima')
        page.select_option('#filter','1')
        assert 'No matches' in page.inner_text('#detail')
        page.click('#reset')
        page.locator('[data-id="GJ699"]').click()
        assert '3 groups' in page.inner_text('#detail')
        page.locator('input[type=range]').press('ArrowRight')
        assert '2027' in page.inner_text('.journey')
        fits()
        page.reload()
        page.wait_for_selector('#ready',state='attached')
        assert '2027' in page.inner_text('.journey')
        page.locator('[data-id="HIP105932"]').click()
        page.locator('.spectrum button:enabled').first.click()
        assert 'MHz' in page.locator('.readout').first.inner_text()
        page.locator('.allgroups:visible').first.click()
        page.click('#sky')
        assert 'record=' in page.url
        fits()
        assert not errors,errors
        page.close()
    browser.close()
server.shutdown()
