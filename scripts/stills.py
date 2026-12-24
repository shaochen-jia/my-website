"""Redraws public/site/still/*.webp, the pictures of the glass that phones show first.
Run after changing a form in public/site/forms.js:  npm run build && npx next start -p 3111  then  python3 scripts/stills.py"""
import base64, io, sys
from PIL import Image
from playwright.sync_api import sync_playwright
URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3111"
JS = """([kind,i,id])=>{const S=kind==='home'?(sp=i,lit=1,homeState(0)):(()=>{const f=CAST[id]||{},s=kind==='hero'?spots[0]:spots.find(s=>kind==='card'?s.id===id&&s.card:kind==='end'?s.end:1);return stateOf(s,s.at[1]-H/2,0,1)})();
 if(kind!=='home'){const s=spots.find(s=>kind==='card'?s.id===id&&s.card:kind==='hero'?s.hero:kind==='end'?s.end:1);if(kind==='hero')Object.assign(S,stateOf(s,0,0,1))}
 const n=render(S,0,640/(REACH*S.sc*H*dpr)),c=document.createElement('canvas');c.width=c.height=n;c.getContext('2d').drawImage(cv,0,side-n,n,n,0,0,n,n);return c.toDataURL('image/png')}"""
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
    c = b.new_context(viewport={"width": 402, "height": 740}, device_scale_factor=2, reduced_motion="reduce", locale="zh-CN")
    pg = c.new_page()
    pg.route("**/*googleapis*/**", lambda r: r.abort())
    pg.goto(URL + "/zh"); pg.wait_for_timeout(4000)
    # room for a 640 px picture, and the lettering for every screen
    pg.evaluate("side=cv.width=cv.height=900")
    def save(name, a):
        im = Image.open(io.BytesIO(base64.b64decode(pg.evaluate(JS, a).split(",")[1]))).convert("RGBA")
        im.save(f"public/site/still/{name}.webp", quality=76, method=6, alpha_quality=90)
    # phones open with the ring facing the reader; the numbers cancel the drift in a drawn picture (t = 1), and size it as phones do
    pg.evaluate("F.ring.rx=-Math.sin(.5)*.08;F.ring.ry=-Math.sin(.35)*.22;O[2]*=.45/.56")
    for i in range(pg.evaluate("LAST") + 1): save(f"home-{i}", ["home", i, ""])
    def go(h): pg.evaluate("h=>{location.hash=h}", h); pg.wait_for_timeout(1200); pg.evaluate("side=cv.width=cv.height=900")
    ids = pg.evaluate("CASES.map(c=>c.id)")
    go("work")
    for i in ids: save(f"card-{i}", ["card", 0, i])
    for i in ids: go(i); save(f"hero-{i}", ["hero", 0, i]); save(f"end-{i}", ["end", 0, i])
    go("writing"); save("pen", ["pen", 0, ""])
    b.close()
