import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as pw:
    n=pw.webkit.launch()
    for w,h,d in ((393,852,"carre"),(375,667,"carre"),(320,568,"carre"),(393,852,"fenetre")):
        c=n.new_context(viewport={"width":w,"height":h},device_scale_factor=2,is_mobile=True,has_touch=True); pg=c.new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:200]))
        pg.goto(f"http://127.0.0.1:8792/journee-finie-2212/{d}/index.html?salon-essai&plein"); pg.wait_for_selector("[data-ap-recap=fini]",timeout=40000); pg.wait_for_timeout(3500)
        a=Image.open(io.BytesIO(pg.screenshot())); pg.tap("[data-ap-recap=fini]"); pg.wait_for_timeout(2200); b=Image.open(io.BytesIO(pg.screenshot()))
        im=Image.new("RGB",(a.width*2,a.height)); im.paste(a,(0,0)); im.paste(b,(a.width,0)); im.resize((w*2*3//4,h*3//4)).save(f"p-{d}-{w}.png")
        print(d,w,pg.evaluate("(()=>{const f=document.querySelector('.ar-gc');const at=[...document.querySelectorAll('.ap-sec h2')].find(h=>h.textContent=='En attente');return [f&&f.getBoundingClientRect().y,f&&f.getBoundingClientRect().bottom,at&&at.getBoundingClientRect().y]})()"),er)
