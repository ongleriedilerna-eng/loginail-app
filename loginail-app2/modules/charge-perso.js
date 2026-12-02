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
   02/12 (Marie : « que l'animation démarre plus vite et qu'elle ait plus de peps ») : le logo arrive tout de suite avec un ressort,
   s'allume dès 0,12 s (avant 0,48 s), change de vernis toutes les 0,6 s avec un rebond plus franc, et les charms jaillissent
   dès 0,15 s (avant 0,65 s), plus vite et plus serrés.
   lgnCharge(boite, "A") = avec charms · lgnCharge(boite, "L") = le logo seul. Renvoie { stop() }. */
(function () {
  const CH = "https://loginail.fr/loginail-site/charms-mini/";
  const CHARMS = ["cerises", "noeudrose", "coeurchrome", "papillonroseverre", "vernis", "fraisegloss", "bouledisco-rose", "perle", "lunenacre", "fleurcerisier", "coeurgeleerose", "cristallilas"];
  /* les vernis : framboise de l'appli (02/12 : le logo est framboise partout, il commence par là), rose dragée, lilas, nude, bordeaux */
  const VERNIS = [["#B03562", "#FBEFF3"], ["#E58FA8", "#FFF1F5"], ["#9C86CF", "#F1ECFA"], ["#C8977A", "#FBF2EC"], ["#7E1F33", "#F6E6EA"]];
  const LOGO = '<svg viewBox="-24 0 312 130"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/></g></svg>';
  const css = `.lgc{position:absolute;inset:0;z-index:4;background:#F6F3EF;overflow:hidden;transition:opacity .5s ease,visibility 0s linear .5s}
.lgc.parti{opacity:0;visibility:hidden;pointer-events:none}
.lgc-z{position:absolute;left:50%;top:50%;width:96px;height:40px;margin:-20px 0 0 -48px}
.lgc .lg{position:absolute;inset:0;z-index:2;opacity:0;transform:scale(.55);animation:lgcArr .45s cubic-bezier(.34,1.56,.64,1) forwards}
.lgc .lg svg{display:block;width:100%;overflow:visible;transform-origin:50% 50%}
.lgc .pil,.lgc .bord{fill:#DDD5D0;transition:fill .35s ease}
.lgc .int{fill:#fff;transition:fill .35s ease}
.lgc .ongle{transform:translateX(-150px);transition:transform .38s cubic-bezier(.34,1.3,.64,1)}
.lgc .on .ongle{transform:none}
.lgc .lg.pump svg{animation:lgcPump .5s cubic-bezier(.34,1.56,.64,1)}
@keyframes lgcArr{to{opacity:1;transform:none}}
@keyframes lgcPump{0%{transform:scale(1)}35%{transform:scale(1.16)}100%{transform:scale(1)}}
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
    let k = 0, tire = 0;
    /* 02/12 : mesuré — pendant ~1,8 s le studio qui se charge OCCUPE tout le téléphone : une animation calculée image par image (comme avant)
       ne pouvait même pas démarrer. Maintenant tout ce qui bouge est confié à la carte graphique (animations déclarées d'avance :
       elles continuent même quand le téléphone est occupé) : le logo qui arrive, l'ongle qui s'allume, le battement, les charms. */
    const couleur = () => { const [p, n] = VERNIS[k % VERNIS.length]; k++;
      o.querySelectorAll(".pil,.bord").forEach(e => e.style.fill = p); o.querySelector(".int").style.fill = n; };
    couleur();   /* allumé tout de suite, en couleur */
    if (!calme) { lg.querySelector("svg").animate([{ transform: "scale(1)" }, { transform: "scale(1.14)", offset: .3 }, { transform: "scale(1)" }],
      { duration: 600, delay: 260, iterations: Infinity, easing: "cubic-bezier(.34,1.56,.64,1)" }); }
    lg.querySelector(".ongle").animate([{ transform: "translateX(-150px)" }, { transform: "none" }], { duration: calme ? 1 : 380, delay: calme ? 0 : 60, fill: "forwards", easing: "cubic-bezier(.34,1.3,.64,1)" });
    tous(calme ? 1600 : 600, couleur);   /* le vernis change (si le téléphone est occupé, il attend ; le reste continue de bouger) */

    /* les charms : une fontaine continue, trajectoires (lancé puis retombe) calculées d'avance */
    const DUREE = 1900, G = 300, N = 20, PAS = 95;   /* ms de vol ; « pesanteur » en px/s² ; nombre de charms ; écart entre deux départs */
    const anims = [];
    if (!calme && v === "A") for (let n = 0; n < N; n++) {
      const a = n * 2.39996 + (Math.random() - .5) * .5;   /* angle d'or : tout autour, jamais deux au même endroit */
      const vit = 165 + Math.random() * 60, vx = Math.cos(a) * vit, vy = Math.sin(a) * vit * .75 - 125, r0 = Math.random() * 40 - 20, vr = (Math.random() - .5) * 180;
      const el = document.createElement("div"); el.className = "lgc-ch";
      const t = 30 + (Math.random() * 14 | 0); el.style.width = el.style.height = t + "px"; el.style.margin = `${-t / 2}px 0 0 ${-t / 2}px`;
      el.innerHTML = `<img alt="" src="${imgs[(tire++) % imgs.length].src}">`; zone.appendChild(el);
      const kf = []; for (let q = 0; q <= 16; q++) { const p = q / 16, s2 = p * DUREE / 1000, x = vx * s2, y = vy * s2 + G * s2 * s2 / 2;
        kf.push({ offset: p, opacity: +(lisse(p / .15) * (1 - lisse((p - .7) / .3))).toFixed(3),
          transform: `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(r0 + vr * s2).toFixed(1)}deg) scale(${(.35 + .65 * lisse(p / .3)).toFixed(3)})` }); }
      anims.push(el.animate(kf, { duration: DUREE, delay: 90 + n * PAS * (.85 + Math.random() * .3), iterations: Infinity, easing: "linear", fill: "backwards" })); }

    return { el: o, stop() { T.forEach(clearTimeout); I.forEach(clearInterval); o.classList.add("parti"); setTimeout(() => { anims.forEach(x => x.cancel()); o.remove(); }, 550); } };
  };
})();
