#!/usr/bin/env python3
"""Build SFI Kompis from src/ into the site root (index.html, sw.js).
   python3 tools/build.py           -> public site
   python3 tools/build.py --test DIR -> also writes DIR/test.html with test hooks (not deployed)"""
import json, hashlib, sys, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = lambda p: open(os.path.join(ROOT, 'src', p), encoding='utf-8').read()
head, tail, app = S('head.html'), S('tail.html'), S('app.js')
head = head.replace('/*__CSS__*/', S('style.css'))
data = json.load(open(os.path.join(ROOT, 'src', 'data.json'), encoding='utf-8'))
# optional extra data files merged in (src/data/*.json -> D[name])
dd = os.path.join(ROOT, 'src', 'data')
if os.path.isdir(dd):
    for f in sorted(os.listdir(dd)):
        if f.endswith('.json'):
            data[f[:-5]] = json.load(open(os.path.join(dd, f), encoding='utf-8'))
dj = json.dumps(data, ensure_ascii=False, separators=(',', ':'))
page = head + '<script>const D=' + dj + ';</script>\n<script>' + app + '</script>' + tail
h = hashlib.sha1(page.encode()).hexdigest()[:10]
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(page)
# service worker: version follows the page hash; audio files are cached once played
sw = S('sw.js').replace('__VERSION__', 'sfi-' + h)
open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8').write(sw)
print('built', h, len(page), 'bytes')
if '--test' in sys.argv:
    out = sys.argv[sys.argv.index('--test') + 1]
    hook = "window.__sfi={P:()=>P,ses:()=>SES,LINES,startStation,save,render:()=>render()};\n"
    tapp = app.replace("/* ---------- boot ---------- */", hook + "/* ---------- boot ---------- */", 1)
    tpage = head.replace('window.SFI_PUBLIC=true;if("serviceWorker"', 'window.SFI_PUBLIC=true;window.SFI_TEST=true;if(false&&"serviceWorker"') + '<script>const D=' + dj + ';</script>\n<script>' + tapp + '</script>' + tail
    os.makedirs(out, exist_ok=True)
    open(os.path.join(out, 'test.html'), 'w', encoding='utf-8').write(tpage)
