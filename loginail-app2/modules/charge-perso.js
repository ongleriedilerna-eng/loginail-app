/* L'écran d'attente de « Personnaliser mon site » (et de « Voir mon site »).
   06/12 (Marie : « l'animation est trop longue, les couleurs ça va pas, il faut la même que quand on vient d'ouvrir l'application ») :
   plus la « pluie de charms » ni les vernis qui changent. C'est maintenant EXACTEMENT l'ouverture de l'appli (index.html, #ouv, D160 + Ciel D198) :
   fond blanc ciel #EEF3F8, le logo arrive en bleu gris clair, l'ongle bascule avec un petit ressort et le logo s'allume en bleu nuit #1C2B4B ;
   quand le studio est prêt, le logo monte tout en haut de l'écran en rétrécissant et s'y fond pendant que le fond s'efface.
   Mêmes durées que l'ouverture accélérée du 06/12 : allumage à 0,2 s, départ possible dès 0,5 s, montée 0,34 s.
   (Si les couleurs ou durées de l'ouverture changent dans index.html, changer aussi ici.)
   lgnCharge(boite) → { el, stop() } ; le 2e argument (« A » / « L ») est gardé pour ne rien casser, il ne change plus rien. */
(function () {
  const LOGO = '<svg viewBox="-24 0 312 130"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/></g></svg>';
  /* le ressort Apple de l'ouverture (amortissement 0,8 : un tout petit rebond d'interrupteur) */
  const RESSORT = "linear(0,0.018,0.065,0.131,0.208,0.291,0.376,0.459,0.538,0.611,0.677,0.736,0.788,0.833,0.871,0.903,0.93,0.952,0.969,0.983,0.994,1.001,1.007,1.011,1.013,1.015,1.015,1.015,1.014,1.013,1.012,1.011,1.01,1.008,1.007,1.006,1.005,1.004,1.003,1.003,1)";
  const MONTE = "linear(0,0.019,0.068,0.133,0.207,0.285,0.362,0.435,0.504,0.567,0.624,0.675,0.72,0.76,0.794,0.825,0.851,0.873,0.893,0.909,0.924,0.936,0.946,0.955,0.962,0.968,0.973,0.978,0.981,0.984,0.987,0.989,0.991,0.993,0.994,0.995,0.996,0.996,0.997,0.998,1)";
  const css = `.lgo{position:absolute;inset:0;z-index:4;border-radius:inherit;background:#EEF3F8;display:grid;place-items:center;transition:background-color .25s ease}
.lgo.parti{background-color:transparent;pointer-events:none}
.lgo .lg{position:relative;width:68px;opacity:0;transform:scale(.9);animation:lgoArr .2s ease-out forwards}
.lgo .lg svg{display:block;width:100%;overflow:visible}
.lgo .pil,.lgo .bord{fill:#D5DFEC}
.lgo .int{fill:#fff}
.lgo .ongle{transform:translateX(-150px);transition:transform .3s ease-out;transition:transform .3s ${RESSORT}}
.lgo .on .pil,.lgo .on .bord{fill:#1C2B4B;transition:fill .25s ease}
.lgo .on .int{fill:#EEF3F8;transition:fill .25s ease}
.lgo .on .ongle{transform:none}
@keyframes lgoArr{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lgo .lg{animation:none;opacity:1;transform:none}.lgo,.lgo *{transition:none!important}.lgo.parti{opacity:0}}`;
  const pose = () => { if (document.getElementById("lgo-css")) return; const s = document.createElement("style"); s.id = "lgo-css"; s.textContent = css; document.head.appendChild(s); };

  window.lgnCharge = (boite) => {
    pose();
    const o = document.createElement("div"); o.className = "lgo"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = `<div class="lg">${LOGO}</div>`;
    boite.appendChild(o);
    const lg = o.querySelector(".lg"), calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tOn = calme ? (lg.classList.add("on"), 0) : setTimeout(() => lg.classList.add("on"), 200);
    let fini = 0;
    return { el: o, stop() {
      if (fini) return; fini = 1; clearTimeout(tOn); lg.classList.add("on");
      if (!calme) {
        /* le logo monte tout en haut de l'écran (sous l'heure de l'iPhone), rétrécit et s'y fond — comme à l'ouverture */
        const pr = document.createElement("div"); pr.style.cssText = "position:fixed;top:0;width:1px;height:env(safe-area-inset-top,0px)";
        document.body.appendChild(pr); const sa = pr.offsetHeight; pr.remove();
        const b = o.getBoundingClientRect(), l = lg.getBoundingClientRect();
        const fin = `translate(${b.left + b.width / 2 - (l.left + l.width / 2)}px,${b.top + Math.max(28, sa + 14) + 12 - (l.top + l.height / 2)}px) scale(.45)`;
        const k = [{ opacity: 1, transform: "none" }, { opacity: 0, transform: fin }];
        try { lg.animate(k, { duration: 340, easing: MONTE, fill: "forwards" }); } catch (x) { lg.animate(k, { duration: 340, easing: "ease-out", fill: "forwards" }); }
      }
      o.classList.add("parti");
      setTimeout(() => o.remove(), 380);
    } };
  };
})();
