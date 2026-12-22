"""Le petit trait : on fige l'instant juste avant que la coche se dessine, et on compte les points blancs au milieu de l'anneau."""
import sys, io
sys.path.insert(0, r"C:/Users/marie/Documents/Loginail/docs/preuves/accueil-recap-1712")
from lib import *
from PIL import Image
with sync_playwright() as pw:
    nav, pg, err = ouvre_appli(pw, 393, 852)
    A=[[9,0,60,"Fanny Mercier","Pose gel",45,"fini",True],[15,0,60,"Léa Garnier","Pose gel",45,"fini",True]]
    pg.evaluate(BUILD, {"auj":A,"dem":[[9,0,60,"Rose André","Pose",40]],"sem":A[:1]}); pg.wait_for_timeout(600)
    pg.evaluate("document.querySelector('[data-ap-recap=fini]').click()"); pg.wait_for_timeout(1700)
    for nom, off in (("avant le dessin", None), ("fini", 1)):
        if off is None: pg.add_style_tag(content="html body #E#E .ar-f.on .ar-co,html body #E#E .ar-f.on .ar-av{animation:none!important}")
        else: pg.add_style_tag(content="html body #E#E .ar-f.on .ar-co,html body #E#E .ar-f.on .ar-av{stroke-dashoffset:0!important}")
        pg.wait_for_timeout(200)
        b=pg.evaluate("(()=>{const r=document.querySelector('.ar-ring').getBoundingClientRect();return {x:r.x+14,y:r.y+14,width:44,height:44}})()")
        im=Image.open(io.BytesIO(pg.screenshot(clip=b))).convert("L")
        im.resize((264,264)).save(f"{sys.argv[1]}-{'avant' if off is None else 'fini'}.png")
        print(sys.argv[1], nom, "points blancs :", sum(1 for v in im.getdata() if v>150))
    print("longueur", pg.evaluate("document.querySelector('.ar-co').getTotalLength()"), "erreurs", err)
