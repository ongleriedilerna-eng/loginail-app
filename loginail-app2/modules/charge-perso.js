/* L'écran d'attente de « Personnaliser mon site » (et de « Voir mon site »).
   06/12 (Marie : « l'animation est trop longue, les couleurs ça va pas, il faut la même que quand on vient d'ouvrir l'application ») :
   plus la « pluie de charms » ni les vernis qui changent. C'est maintenant EXACTEMENT l'ouverture de l'appli (index.html, #ouv, D160 + Ciel D198) :
   fond blanc ciel #EEF3F8, le logo arrive en bleu gris clair, l'ongle bascule avec un petit ressort et le logo s'allume en bleu nuit #1C2B4B ;
   quand le studio est prêt, tout part ensemble en devenant flou (fin « Rangement doux », voir plus bas).
   Allumage à 0,2 s comme l'ouverture.
   (Si les couleurs ou durées de l'ouverture changent dans index.html, changer aussi ici.)
   06/12, 2e retour (Marie : « mélanger les deux », « beaucoup plus court », puis « on prend Éclat, mais moins rapide ») —
   maquette site/idees/chargement-perso-0612 (version 1 · Éclat) : au moment où l'ongle bascule, 8 charms chromés
   éclatent tout autour du logo, en douceur (1,1 s), puis la sortie de l'ouverture. Départ possible dès 1 s (suite.js) ;
   si le studio est lent, le logo reste allumé et grossit un peu une fois par seconde.
   06/12 (Marie : « les charms avec du bleu, faut changer le bleu et que ça aille avec toutes les couleurs, et si on rajoute des couleurs un jour, faut que ça suive ») :
   plus aucune couleur écrite ici : le fond, le logo et l'ombre des charms prennent les couleurs de l'appli (--v-c, --v-h1, --v-fonce, posées par vernis.js
   pour CHAQUE couleur de la liste) ; une couleur ajoutée un jour à la liste suit toute seule. Les charms restent chromés (argent, va avec tout).
   lgnCharge(boite) → { el, stop() } ; le 2e argument : « A » = avec charms, « L » = le logo seul. */
(function () {
  const LOGO = '<svg viewBox="-24 0 312 130"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/><path class="ref" d="M186 45C206 39 238 40 256 52"/></g></svg>';
  /* le ressort Apple de l'ouverture (amortissement 0,8 : un tout petit rebond d'interrupteur) */
  const RESSORT = "linear(0,0.018,0.065,0.131,0.208,0.291,0.376,0.459,0.538,0.611,0.677,0.736,0.788,0.833,0.871,0.903,0.93,0.952,0.969,0.983,0.994,1.001,1.007,1.011,1.013,1.015,1.015,1.015,1.014,1.013,1.012,1.011,1.01,1.008,1.007,1.006,1.005,1.004,1.003,1.003,1)";
  const CH = "https://loginail.fr/loginail-site/charms-mini/";
  const CHARMS = ["bullechrome", "flammechrome", "coeurchromemou", "noeudargent", "couronnechrome", "croissantchrome", "spiralechrome", "maillonchrome"];   /* 06/12 (Marie : « plutôt des charms chromés », « genre cela » = les charms de la maquette site/idees/entree-0612 « Ton agenda ») */
  const TAILLE = [50, 50, 58, 64, 60, 66, 62, 56];   /* en grand, tailles un peu différentes, comme sur la maquette */
  CHARMS.forEach(n => { const i = new Image(); i.decoding = "async"; i.src = CH + n + ".webp"; });   /* les images partent tout de suite : elles sont là à l'éclat */
  const DOUX = "cubic-bezier(.2,.8,.2,1)";   /* sans rebond */
  const css = `.lgo{position:absolute;inset:0;z-index:4;border-radius:inherit;background:var(--v-c,#EEF3F8);display:grid;place-items:center;transition:background-color .25s ease}
.lgo.parti{background-color:transparent;pointer-events:none}
.lgo .lg{position:relative;width:68px;opacity:0;transform:scale(.9);animation:lgoArr .2s ease-out forwards}
.lgo .lg svg{display:block;width:100%;overflow:visible}
.lgo .pil,.lgo .bord{fill:var(--v-h1,#D5DFEC)}
.lgo .int{fill:#fff}
.lgo .ongle{transform:translateX(-150px);transition:transform .3s ease-out;transition:transform .3s ${RESSORT}}
.lgo .on .pil,.lgo .on .bord{fill:var(--v-fonce,#1C2B4B);transition:fill .25s ease}
.lgo .on .int{fill:var(--v-c,#EEF3F8);transition:fill .25s ease}
.lgo .ref{fill:none;stroke:var(--v-fonce,#1C2B4B);stroke-width:9;stroke-linecap:round;opacity:0}   /* 17/12 (D318) : le reflet de la nouvelle icône, comme à l'ouverture */
.lgo .on .ref{opacity:.85;transition:opacity .25s ease .1s}
.lgo .on .ongle{transform:none}
.lgo-z{position:absolute;left:50%;top:50%;width:0;height:0}
.lgo-ch{position:absolute;left:0;top:0;width:40px;height:40px;margin:-20px 0 0 -20px;opacity:0;pointer-events:none}
.lgo-ch img{width:100%;height:100%;display:block;object-fit:contain;filter:drop-shadow(0 8px 10px color-mix(in srgb,var(--v-fonce,#1C2B4B) 20%,transparent))}
.lgo .lg{z-index:2}
@keyframes lgoArr{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lgo .lg{animation:none;opacity:1;transform:none}.lgo,.lgo *{transition:none!important}.lgo.parti{opacity:0}}`;
  const pose = () => { if (document.getElementById("lgo-css")) return; const s = document.createElement("style"); s.id = "lgo-css"; s.textContent = css; document.head.appendChild(s); };

  window.lgnCharge = (boite, v = "A") => {   /* « A » = avec l’éclat de charms (Personnaliser) · « L » = le logo seul (Voir mon site) */
    pose();
    const o = document.createElement("div"); o.className = "lgo"; o.setAttribute("aria-hidden", "true");
    o.innerHTML = `<div class="lgo-z"></div><div class="lg">${LOGO}</div>`;
    boite.appendChild(o);
    const lg = o.querySelector(".lg"), calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tOn = calme ? (lg.classList.add("on"), 0) : setTimeout(() => lg.classList.add("on"), 200);
    let fini = 0, resp = null;
    if (!calme && v === "A") {
      /* l'éclat : 8 charms tout autour, ils sortent pendant que l'ongle bascule, ralentissent, puis retombent un peu en s'effaçant */
      const z = o.querySelector(".lgo-z");
      CHARMS.forEach((n, i) => { const c = document.createElement("div"); c.className = "lgo-ch"; const t = TAILLE[i]; c.style.cssText = `width:${t}px;height:${t}px;margin:${-t / 2}px 0 0 ${-t / 2}px`; c.innerHTML = `<img alt="" src="${CH + n}.webp">`; z.appendChild(c);
        const a = i / 8 * Math.PI * 2 - Math.PI * .7, s = i % 2 ? 1 : -1, x = Math.cos(a) * (112 + (i % 2) * 8), y = Math.sin(a) * (92 + (i % 3) * 8);   /* en ovale autour du logo, comme la maquette */
        c.animate([{ opacity: 0, transform: "scale(.3)", easing: DOUX },   /* sort vite puis ralentit (0 → 0,5 s) */
          { opacity: 1, transform: `translate(${x}px,${y}px) rotate(${s * 8}deg) scale(1)`, offset: .45, easing: "ease-in-out" },   /* flotte (0,5 → 0,8 s) */
          { opacity: 1, transform: `translate(${x * 1.08}px,${y * 1.08 + 6}px) rotate(${s * 11}deg) scale(.97)`, offset: .72, easing: "ease-in" },   /* retombe un peu en s'effaçant */
          { opacity: 0, transform: `translate(${x * 1.18}px,${y * 1.18 + 18}px) rotate(${s * 14}deg) scale(.85)` }],
          { duration: 1100, delay: 220 + i * 20, easing: "linear", fill: "both" }); });
    }
    if (!calme) {   /* studio lent : le logo reste allumé et « respire » une fois par seconde */
      resp = lg.animate([{ transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" }], { duration: 1000, delay: 1400, iterations: Infinity, easing: "ease-in-out", composite: "add" });
    }
    return { el: o, stop() {
      if (fini) return; fini = 1; clearTimeout(tOn); lg.classList.add("on"); if (resp) resp.cancel();
      if (calme) { o.classList.add("parti"); setTimeout(() => o.remove(), 300); return; }
      /* 06/12, la fin « B · Rangement doux » (Marie : « il faut pas qu'il aille en l'air », « il n'y a pas tout qui part d'un coup »,
         pas le « pop » où tout s'allume et s'éteint, « quand il se floute, quand il s'atténue, c'est bien » ;
         maquette site/idees/chargement-perso-0612/sorties2.html) : TOUT part en même temps, en 0,45 s —
         le fond ciel, le logo et les charms deviennent flous et transparents ensemble, et les charms glissent doucement vers le logo. */
      const D = 450, EASE = "cubic-bezier(.4,0,.2,1)";
      o.style.pointerEvents = "none";
      o.querySelectorAll(".lgo-ch").forEach(ch => { const st = getComputedStyle(ch), m = st.transform, op = st.opacity;   /* repart d'où il est, à son opacité du moment */
        ch.getAnimations().forEach(a => a.cancel()); ch.style.opacity = op;
        ch.animate([{ transform: m, filter: "blur(0px)" }, { transform: "scale(.4)", filter: "blur(7px)" }], { duration: D, easing: EASE, fill: "forwards" }); });
      lg.animate([{ filter: "blur(0px)" }, { filter: "blur(7px)", transform: "scale(.94)" }], { duration: D, easing: EASE, fill: "forwards", composite: "add" });
      o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D, easing: EASE, fill: "forwards" });
      setTimeout(() => o.remove(), D + 30);
    } };
  };
})();
