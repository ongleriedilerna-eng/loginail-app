import sys, io
sys.path.insert(0, r"C:/Users/marie/Documents/Loginail/docs/preuves/accueil-recap-1712")
from lib import *
from PIL import Image
W,H=(int(x) for x in sys.argv[1].split("x"))
res=[]
def v(n,c,i=""): res.append(c); print(sys.argv[1],"OK  " if c else "RATÉ",n,"" if c else i)
with sync_playwright() as pw:
    nav, pg, err = ouvre_appli(pw, W, H)
    A=[[9,0,45,"Fanny Mercier","Pose gel",45,"fini",True],[10,15,35,"Inès Moreau","Semi-permanent mains",35,"fini",True],[11,30,30,"Julie Faure","Dépose et soin",30,"fini",True],[13,30,40,"Sarah Fontaine","Pose américaine",40,"fini",True],[15,0,45,"Léa Garnier","Pose gel",45,"fini",True],[17,0,40,"Nina Dupuis","Beauté des pieds",85,"fini",True]]
    D=[[9,0,90,"Camille Leroy","Pose gel",45],[14,0,75,"Rose André","Pose américaine",40]]
    S7=[[9,0,60,"Fanny Mercier","Pose",60,"fini",True],[10,30,60,"Inès Moreau","Pose",60,"fini",True],[13,0,60,"Léa Garnier","Pose",120,"fini",True]]
    def scene(a,s): pg.evaluate(BUILD,{"auj":a,"dem":D,"sem":s}); pg.wait_for_timeout(700)
    J="document.querySelector('[data-ap-recap=fini]').click()"
    fige="(t)=>document.getAnimations().forEach(a=>{const e=a.effect&&a.effect.target;if(e&&e.closest('.ar-gc,.ar-voile')){a.pause();a.currentTime=t}})"
    etat="""()=>{const r=q=>{const e=document.querySelector(q);if(!e)return null;const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(Math.round)};
      const at=[...document.querySelectorAll('#E .vue[data-p=acc] .ap-sec h2')].find(h=>h.textContent=='En attente');const d=document.querySelector('.ar-gc-d');
      return {carte:r('[data-ap-recap=fini]'),c:r('.ar-gc'),co:r('.ar-gc-co'),coche:r('.ap-coche'),att:at&&Math.round(at.getBoundingClientRect().y),deb:d&&[d.scrollHeight-d.clientHeight,d.scrollWidth-d.clientWidth],nav:r('nav.ong')}}"""
    scene(A,S7); pg.screenshot(path=f"{W}-0.png")
    ims=[Image.open(f"{W}-0.png")]
    pg.evaluate(J)
    for t in (0,60,130,220,1000):
        pg.evaluate(fige,t); pg.wait_for_timeout(60)
        if t==0: e=pg.evaluate(etat); print(e); v("la coche part de celle de la carte",all(abs(a-b)<=2 for a,b in zip(e['co'],e['coche'])),e)
        ims.append(Image.open(io.BytesIO(pg.screenshot())))
    e=pg.evaluate(etat); print(e); v("rien de coupé",max(e['deb'])<=0,e['deb']); v("pas tout l'écran",e['c'][3]<H*.85,e['c'])
    if e['att'] and e['att']<H: v("s'arrête avant « En attente »",e['c'][1]+e['c'][3]<=e['att'],e)
    w=sum(i.width for i in ims); im=Image.new("RGB",(w,ims[0].height)); x=0
    for i in ims: im.paste(i,(x,0)); x+=i.width
    im.resize((w//4,ims[0].height//4)).save(f"film-{W}.png"); ims[-1].save(f"{W}-ouvert.png")
    pg.evaluate("document.getAnimations().forEach(a=>a.effect.target&&a.effect.target.closest('.ar-gc,.ar-voile')&&a.finish())")
    print(pg.evaluate("[...document.querySelectorAll('.ar-gc,.ar-gc-d,.ar-gc-f,.ar-gc-d>*')].map(e=>{const c=getComputedStyle(e);return [e.className,e.offsetHeight,e.scrollHeight,c.borderTopWidth,c.backgroundColor,c.padding,c.boxShadow.slice(0,40)].join('|')})"))
    pg.evaluate("window.__t0=performance.now();document.querySelector('.ar-gc-x').click();new MutationObserver((m,o)=>{if(!document.querySelector('.ar-gc')){window.__t1=performance.now()-__t0;o.disconnect()}}).observe(E,{childList:true})"); pg.wait_for_function("!document.querySelector('.ar-gc,.ar-voile')",timeout=4000); print("refermé en",pg.evaluate("Math.round(__t1)"),"ms"); v("la croix referme",pg.evaluate("!document.querySelector('.ar-gc,.ar-voile')"))
    pg.evaluate(J); pg.wait_for_timeout(120); pg.evaluate("document.querySelector('.ar-voile').click()"); pg.wait_for_timeout(1300); v("refermer en pleine ouverture",pg.evaluate("!document.querySelector('.ar-gc,.ar-voile')&&!__apRecap.ouvert()"))
    tire="""(dy)=>{const f=document.querySelector('.ar-gc');const T=y=>[({identifier:1,target:f,clientX:150,clientY:y})];const ev=(n,y)=>{const e=new Event(n,{bubbles:true,cancelable:true});e.changedTouches=T(y);e.touches=n=='touchend'?[]:T(y);f.dispatchEvent(e)};ev('touchstart',300);for(let i=1;i<=10;i++)ev('touchmove',300+dy*i/10);return new Promise(r=>setTimeout(()=>{const y=f.getBoundingClientRect().y;ev('touchend',300+dy);r(y)},150))}"""
    try:
        pg.evaluate(J); pg.wait_for_timeout(700); pg.evaluate(tire,40); pg.wait_for_timeout(600); y=pg.evaluate(etat)['c'][1]; v("tiré un peu : il revient",y==e['c'][1],y)
        pg.evaluate(tire,160); pg.wait_for_timeout(700); v("tiré loin : il se replie",pg.evaluate("!document.querySelector('.ar-gc')"))
    except Exception as x: print("geste non essayable ici :",str(x)[:120]); pg.evaluate("__apRecap.ferme()"); pg.wait_for_timeout(700)
    pg.evaluate(J); pg.wait_for_timeout(700); pg.evaluate("document.querySelector('[data-ar=liste]').click()"); pg.wait_for_timeout(1300); pg.screenshot(path=f"{W}-liste.png")
    v("« Voir mes clientes » : 6 lignes",pg.evaluate("document.querySelectorAll('.ar-f .ar-rg').length")==6); pg.evaluate("__apRecap.ferme()"); pg.wait_for_timeout(900)
    B=[list(a) for a in A]; B[5][7]=False; B[4][7]=False
    scene(B,S7); pg.evaluate(J); pg.wait_for_timeout(800); pg.screenshot(path=f"{W}-reste.png"); e=pg.evaluate(etat); v("reste à encaisser : rien de coupé",max(e['deb'])<=0,e)
    pg.evaluate("document.querySelector('.ar-gc .ar-enc').click()"); pg.wait_for_timeout(1200); v("Encaisser s'ouvre",pg.evaluate("!document.querySelector('.ar-gc')&&/ncaiss/.test(E.innerText)")); pg.screenshot(path=f"{W}-enc.png")
    pg.keyboard.press("Escape"); pg.reload(); pg.wait_for_selector("nav.ong"); pg.wait_for_timeout(3000)
    scene(A[:1],[]); pg.evaluate(J); pg.wait_for_timeout(800); pg.screenshot(path=f"{W}-une.png"); e=pg.evaluate(etat); v("une seule cliente, rien à comparer",max(e['deb'])<=0,e)
    er=[x for x in err if 'srcdoc' not in x]; v("0 erreur",not er,er)
