/* 30/11 (Marie : « je veux mon chargement nouveau […] qu'il change de couleur, un peu pumpy, avec des charms, des trucs un peu foufous
   vu que c'est la création de site », version « A · Pluie de charms », D169) : l'écran d'attente de « Personnaliser mon site ».
   Le logo de l'ouverture (D160 : pilule + ongle), seul et bien au milieu, s'allume, change de vernis en douceur avec un petit rebond,
   et les charms jaillissent de derrière lui EN FLOT CONTINU.
   30/11 soir (Marie : « ils s'ouvrent en tac, tac, tac […] je veux que ce soit très fluide », « une fois qu'il y en a quelques-uns
   de sortis, que ça s'ouvre », « Ton studio s'ouvre, il sert à rien, tu l'enlèves ») :
   - plus de texte ; le logo au centre exact de l'écran ;
   - les charms ne partent plus par paquets (3 d'un coup puis un toutes les 0,3 s, en CSS) : chacun a sa vraie trajectoire
     (lancé puis retombe), calculée image par image, les départs s'enchaînent de plus en plus vite puis régulièrement,
     répartis tout autour (angle d'or, jamais deux au même endroit) ; ils apparaissent et disparaissent en fondu ;
   - lgnCharge().stop() attend que plusieurs charms soient sortis (MIN ms), puis tout s'efface en fondu (0,5 s), les charms continuent de voler.
   lgnCharge(boite, "A") = avec charms · lgnCharge(boite, "L") = le logo seul. Renvoie { stop() }. */
(function () {
  const CH = "https://loginail.fr/loginail-site/charms-mini/";
  const CHARMS = ["cerises", "noeudrose", "coeurchrome", "papillonroseverre", "vernis", "fraisegloss", "bouledisco-rose", "perle", "lunenacre", "fleurcerisier", "coeurgeleerose", "cristallilas"];
  /* les vernis : noir de l'appli, framboise, rose dragée, lilas, nude, bordeaux */
  const VERNIS = [["#1E1C1B", "#F3EEE8"], ["#B5475E", "#FBEAEE"], ["#E58FA8", "#FFF1F5"], ["#9C86CF", "#F1ECFA"], ["#C8977A", "#FBF2EC"], ["#7E1F33", "#F6E6EA"]];
  const LOGO = '<svg viewBox="-24 0 312 130"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/></g></svg>';
  const css = `.lgc{position:absolute;inset:0;z-index:4;background:#F6F3EF;overflow:hidden;transition:opacity .5s ease,visibility 0s linear .5s}
.lgc.parti{opacity:0;visibility:hidden;pointer-events:none}
.lgc-z{position:absolute;left:50%;top:50%;width:96px;height:40px;margin:-20px 0 0 -48px}
.lgc .lg{position:absolute;inset:0;z-index:2;opacity:0;transform:scale(.9);animation:lgcArr .35s ease-out forwards}
.lgc .lg svg{display:block;width:100%;overflow:visible;transform-origin:50% 50%}
.lgc .pil,.lgc .bord{fill:#DDD5D0;transition:fill .6s ease}
.lgc .int{fill:#fff;transition:fill .6s ease}
.lgc .ongle{transform:translateX(-150px);transition:transform .45s cubic-bezier(.4,0,.2,1)}
.lgc .on .ongle{transform:none}
.lgc .lg.pump svg{animation:lgcPump .6s cubic-bezier(.34,1.4,.5,1)}
@keyframes lgcArr{to{opacity:1;transform:none}}
@keyframes lgcPump{0%{transform:scale(1)}40%{transform:scale(1.1)}100%{transform:scale(1)}}
.lgc-ch{position:absolute;left:50%;top:50%;width:36px;height:36px;margin:-18px 0 0 -18px;pointer-events:none;opacity:0;will-change:transform,opacity}
.lgc-ch img{width:100%;height:100%;display:block;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(30,28,27,.18))}
@media (prefers-reduced-motion:reduce){.lgc .lg.pump svg{animation:none}}`;
  const pose = () => { if (document.getElementById("lgc-css")) return; const s = document.createElement("style"); s.id = "lgc-css"; s.textContent = css; document.head.appendChild(s); };
  /* les images des charms partent dès maintenant : elles sont là quand le logo s'allume */
  const imgs = CHARMS.map(n => { const i = new Image(); i.decoding = "async"; i.src = CH + n + ".webp"; return i; });
  const lisse = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);

  window.lgnCharge = (boite, v = "A") => {
    pose();
    const o = document.createElement("div"); o.className = "lgc"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = `<div class="lgc-z"><div class="lg">${LOGO}</div></div>`;
    boite.appendChild(o);
    const lg = o.querySelector(".lg"), zone = o.querySelector(".lgc-z"), calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const T = [], I = [], plus = (ms, f) => T.push(setTimeout(f, ms)), tous = (ms, f) => I.push(setInterval(f, ms));
    let k = 0, tire = 0, fini = false;
    const couleur = () => { const [p, n] = VERNIS[k % VERNIS.length]; k++;
      o.querySelectorAll(".pil,.bord").forEach(e => e.style.fill = p); o.querySelector(".int").style.fill = n;
      if (!calme) { lg.classList.remove("pump"); void lg.offsetWidth; lg.classList.add("pump"); } };
    /* 0,48 s : il s'allume (comme l'ouverture de l'appli), puis un vernis toutes les 0,9 s */
    plus(calme ? 0 : 480, () => { lg.classList.add("on"); couleur(); });
    plus(calme ? 0 : 1000, () => tous(calme ? 1600 : 900, couleur));

    /* les charms : une fontaine douce, image par image */
    const vols = []; let t0 = 0, prochain = 0, n = 0, raf = 0;
    const DUREE = 2300, G = 260;   /* ms de vol ; « pesanteur » en px/s² */
    const lance = now => {
      const a = n * 2.39996 + (Math.random() - .5) * .5;   /* angle d'or : tout autour, jamais deux au même endroit */
      const vit = 120 + Math.random() * 45, vx = Math.cos(a) * vit, vy = Math.sin(a) * vit * .75 - 95;
      const el = document.createElement("div"); el.className = "lgc-ch";
      const t = 30 + (Math.random() * 14 | 0); el.style.width = el.style.height = t + "px"; el.style.margin = `${-t / 2}px 0 0 ${-t / 2}px`;
      el.innerHTML = `<img alt="" src="${imgs[(tire++) % imgs.length].src}">`; zone.appendChild(el);
      vols.push({ el, d: now, vx, vy, r0: Math.random() * 40 - 20, vr: (Math.random() - .5) * 180 }); n++; };
    const pas = now => {
      if (!t0) { t0 = now; prochain = now + 650; }
      /* les départs : d'abord espacés (0,26 s), puis réguliers (0,16 s) — jamais par paquets */
      if (!fini && now >= prochain) { lance(now); const e = now - t0; prochain = now + (e < 1600 ? 260 - (e - 650) / 950 * 100 : 160) * (.85 + Math.random() * .3); }
      for (let i = vols.length - 1; i >= 0; i--) { const c = vols[i], s = (now - c.d) / 1000, p = s * 1000 / DUREE;
        if (p >= 1) { c.el.remove(); vols.splice(i, 1); continue; }
        const x = c.vx * s, y = c.vy * s + G * s * s / 2, sc = .35 + .65 * lisse(p / .3), op = lisse(p / .15) * (1 - lisse((p - .7) / .3));
        c.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(c.r0 + c.vr * s).toFixed(1)}deg) scale(${sc.toFixed(3)})`;
        c.el.style.opacity = op.toFixed(3); }
      if (vols.length || !fini) raf = requestAnimationFrame(pas); };
    if (!calme && v === "A") raf = requestAnimationFrame(pas);

    return { el: o, stop() { fini = true; T.forEach(clearTimeout); I.forEach(clearInterval); o.classList.add("parti"); setTimeout(() => { cancelAnimationFrame(raf); o.remove(); }, 550); } };
  };
})();
