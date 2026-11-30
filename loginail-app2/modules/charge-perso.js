/* 30/11 (Marie : « je veux mon chargement nouveau […] qu'il change de couleur, un peu pumpy, avec des charms, des trucs un peu foufous
   vu que c'est la création de site ») : l'écran d'attente de « Personnaliser mon site ».
   Le logo de l'ouverture (D160 : pilule + ongle) s'allume, puis change de couleur de vernis en rebondissant,
   et des charms jaillissent (A · Pluie) ou tournent autour (B · Ronde). Un seul écran, du toucher jusqu'au studio prêt.
   lgnCharge(boite, "A" | "B") → renvoie { stop() }. */
(function () {
  const CH = "https://loginail.fr/loginail-site/charms-mini/";
  const CHARMS = ["cerises", "noeudrose", "coeurchrome", "papillonroseverre", "vernis", "fraisegloss", "bouledisco-rose", "perle", "lunenacre", "fleurcerisier", "coeurgeleerose", "cristallilas"];
  /* les vernis : noir de l'appli, framboise, rose dragée, lilas, nude, bordeaux */
  const VERNIS = [["#1E1C1B", "#F3EEE8"], ["#B5475E", "#FBEAEE"], ["#E58FA8", "#FFF1F5"], ["#9C86CF", "#F1ECFA"], ["#C8977A", "#FBF2EC"], ["#7E1F33", "#F6E6EA"]];
  const LOGO = '<svg viewBox="-24 0 312 130"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/></g></svg>';
  const css = `.lgc{position:absolute;inset:0;z-index:4;background:#F6F3EF;display:grid;place-items:center;overflow:hidden;transition:opacity .35s ease,visibility 0s linear .35s}
.lgc.parti{opacity:0;visibility:hidden;pointer-events:none}
.lgc-c{position:relative;display:flex;flex-direction:column;align-items:center;gap:118px}
.lgc-z{position:relative;width:96px;height:40px}
.lgc .lg{position:absolute;inset:0;z-index:2;opacity:0;transform:scale(.9);animation:lgcArr .3s ease-out forwards}
.lgc .lg svg{display:block;width:100%;overflow:visible;transform-origin:50% 50%}
.lgc .pil,.lgc .bord{fill:#DDD5D0;transition:fill .35s ease}
.lgc .int{fill:#fff;transition:fill .35s ease}
.lgc .ongle{transform:translateX(-150px);transition:transform .45s cubic-bezier(.4,0,.2,1)}
.lgc .on .ongle{transform:none}
.lgc .lg.pump svg{animation:lgcPump .42s cubic-bezier(.3,1.6,.5,1)}
@keyframes lgcArr{to{opacity:1;transform:none}}
@keyframes lgcPump{0%{transform:scale(1)}35%{transform:scale(1.16,1.1)}100%{transform:scale(1)}}
.lgc-t{font:italic 400 15px/1.2 'Literata Italique','Literata',Georgia,serif;font-style:normal;color:#8C847D;opacity:0;animation:lgcArr .4s .6s ease-out forwards;transform:none;letter-spacing:.01em}
.lgc-ch{position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;pointer-events:none;will-change:transform,opacity}
.lgc-ch img{width:100%;height:100%;display:block;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(30,28,27,.18))}
/* A · Pluie : ils jaillissent de derrière le logo et retombent en tournant */
.lgc-ch.saute{animation:lgcSaute 1.5s cubic-bezier(.2,.7,.4,1) forwards}
@keyframes lgcSaute{0%{opacity:0;transform:translate(0,0) scale(.3) rotate(0)}12%{opacity:1}
  55%{opacity:1;transform:translate(calc(var(--x)*.8),var(--y)) scale(1) rotate(calc(var(--r)*.6))}
  100%{opacity:0;transform:translate(var(--x),calc(var(--y) + 70px)) scale(.85) rotate(var(--r))}}
/* B · Ronde : ils tournent autour du logo, et l'un d'eux saute à chaque couleur */
.lgc-ronde{position:absolute;left:50%;top:50%;width:0;height:0;animation:lgcTour 14s linear infinite}
.lgc-ronde .lgc-ch{opacity:0;animation:lgcVient .4s ease-out forwards}
.lgc-ronde .lgc-ch img{animation:lgcFlotte 2.4s ease-in-out infinite;animation-delay:var(--d)}
.lgc-ronde .lgc-ch.pop img{animation:lgcPop .5s cubic-bezier(.3,1.7,.5,1)}
@keyframes lgcTour{to{transform:rotate(360deg)}}
@keyframes lgcVient{from{opacity:0;transform:var(--p) rotate(var(--a2)) scale(.2)}to{opacity:1;transform:var(--p) rotate(var(--a2)) scale(1)}}
@keyframes lgcFlotte{0%,100%{transform:translateY(-3px) rotate(-8deg)}50%{transform:translateY(3px) rotate(8deg)}}
@keyframes lgcPop{0%{transform:scale(1)}40%{transform:scale(1.45) translateY(-6px) rotate(12deg)}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.lgc .lg.pump svg,.lgc-ronde,.lgc-ronde .lgc-ch img{animation:none}.lgc-ch.saute{display:none}}`;
  const pose = () => { if (document.getElementById("lgc-css")) return; const s = document.createElement("style"); s.id = "lgc-css"; s.textContent = css; document.head.appendChild(s); };
  /* les images des charms partent dès maintenant : elles sont là quand le logo s'allume */
  const imgs = CHARMS.map(n => { const i = new Image(); i.decoding = "async"; i.src = CH + n + ".webp"; return i; });

  window.lgnCharge = (boite, v = "A", texte = "Ton studio s’ouvre…") => {
    pose();
    const o = document.createElement("div"); o.className = "lgc"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = `<div class="lgc-c"><div class="lgc-z"><div class="lg">${LOGO}</div></div><div class="lgc-t">${texte}</div></div>`;
    boite.appendChild(o);
    const lg = o.querySelector(".lg"), zone = o.querySelector(".lgc-z"), calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const T = [], I = [], plus = (ms, f) => T.push(setTimeout(f, ms)), tous = (ms, f) => I.push(setInterval(f, ms));
    let k = 0, tire = 0;
    const couleur = () => { const [p, n] = VERNIS[k % VERNIS.length]; k++;
      o.querySelectorAll(".pil,.bord").forEach(e => e.style.fill = p); o.querySelector(".int").style.fill = n;
      if (!calme) { lg.classList.remove("pump"); void lg.offsetWidth; lg.classList.add("pump"); } };
    const charm = () => imgs[(tire++) % imgs.length].src;
    /* 0,48 s : il s'allume (comme l'ouverture de l'appli) */
    plus(calme ? 0 : 480, () => { lg.classList.add("on"); couleur(); });
    plus(calme ? 0 : 900, () => tous(calme ? 1600 : 850, couleur));
    if (!calme && v === "A") {
      const jet = () => { const c = document.createElement("div"); c.className = "lgc-ch saute";
        const a = Math.random() * Math.PI * 2, r = 95 + Math.random() * 55, x = Math.cos(a) * r, y = Math.sin(a) * r * .8 - 40;
        c.style.cssText = `--x:${x.toFixed(0)}px;--y:${y.toFixed(0)}px;--r:${(Math.random() * 300 - 150).toFixed(0)}deg;width:${30 + Math.random() * 16 | 0}px`;
        c.innerHTML = `<img alt="" src="${charm()}">`; zone.appendChild(c); setTimeout(() => c.remove(), 1600); };
      plus(700, () => { jet(); jet(); jet(); tous(300, jet); });
    }
    if (v === "B") {
      const ronde = document.createElement("div"); ronde.className = "lgc-ronde"; zone.appendChild(ronde);
      const N = 8, R = 92;
      for (let i = 0; i < N; i++) { const a = i / N * 360, c = document.createElement("div"); c.className = "lgc-ch";
        c.style.cssText = `--p:rotate(${a}deg) translateY(-${R}px);--a2:${-a}deg;--d:${(-i * .3).toFixed(1)}s;transform:rotate(${a}deg) translateY(-${R}px) rotate(${-a}deg);animation-delay:${calme ? 0 : .55 + i * .07}s`;
        c.innerHTML = `<img alt="" src="${charm()}">`; ronde.appendChild(c); }
      const chs = [...ronde.children]; let j = 0;
      if (!calme) plus(1300, () => tous(850, () => { const c = chs[j++ % N]; c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }));
    }
    return { el: o, stop() { T.forEach(clearTimeout); I.forEach(clearInterval); o.classList.add("parti"); setTimeout(() => o.remove(), 400); } };
  };
})();
