/* Loginail · 09/12 (Marie : « la barre du bas ne fait pas exactement comme sur Insta, Insta c'est plus fluide et ça fait pas la même chose »).
   Comparé image par image à sa vidéo d'Instagram (docs/preuves/barre-insta-0612/video-instagram-barre.png). Ce qu'Instagram fait :
   1 · au toucher, TOUTE la barre gonfle un peu (+4 %) et devient un peu plus transparente ; au lâcher elle se repose avec un petit ressort ;
   2 · la pastille devient une loupe de verre claire, un peu plus grande, qui GLISSE de l'ancien onglet vers le doigt (elle ne saute pas)
       et s'étire dans le sens où elle va, d'autant plus qu'elle va vite ; l'icône sous la loupe grossit ;
   3 · posée, la loupe redevient la pastille grise ;
   4 · les icônes ne rétrécissent pas, ne pâlissent pas, ne rebondissent pas.
   Ce module remplace le mouvement de barre-doigt.js et le « rebond » d'apple.js POUR LA BARRE (le dessin de barre-insta.js est gardé).
   Mouvement : ressort (compétence apple-design), toujours repris là où il est, jamais par une animation CSS figée ;
   transform seulement (fluide sur iPhone). « Réduire les animations » : la pastille glisse sans gonfler ni s'étirer. Chargé en DERNIER. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  window.__barreLiquide = true;   /* barre-doigt.js laisse la barre à ce module */
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const B = "html body #E nav.ong.o1.o1";
  const st = document.createElement("style");
  st.id = "barre-liquide";
  st.textContent = `
/* la barre gonfle sous le doigt (propriété « scale » : s'ajoute au rapetissement quand on descend) ;
   21/12 (D375) : elle ne blanchit plus au toucher, le verre reste transparent */
${B}{scale:1;transition:transform .42s cubic-bezier(.2,.8,.2,1),scale .55s cubic-bezier(.3,1.45,.45,1),background-color .3s!important}
${B}.bl-appui{scale:1.045;transition:transform .42s cubic-bezier(.2,.8,.2,1),scale .2s cubic-bezier(.2,.8,.2,1),background-color .15s!important}
/* la pastille : placée par ce module (transform), plus par « left » ; aucune ancienne animation */
${B} .glisse,${B}.bd-leve .glisse,${B} .glisse.vb-loupe,${B} .glisse.bd-pose{left:0!important;animation:none!important;will-change:transform;
  transition:background-color .28s ease,box-shadow .28s ease!important;transform-origin:50% 50%}
/* la loupe de verre */
${B} .glisse.bl-verre{background-color:rgba(255,255,255,.5)!important;
  box-shadow:inset 0 0 0 .5px rgba(0,0,0,.1),inset 0 1px 1px rgba(255,255,255,.9),0 6px 20px rgba(0,0,0,.13)!important;transition:background-color .12s ease,box-shadow .12s ease!important}
/* les icônes : ni rebond, ni pâleur ; celle sous la loupe grossit */
${B} button,${B} button:active{opacity:1!important;transform:none!important}
${B} button svg{animation:none!important;transition:transform .22s cubic-bezier(.2,.8,.2,1)}
${B} button.bl-sous svg{transform:scale(1.16)}
@media (prefers-reduced-motion:reduce){${B}.bl-appui{scale:1}${B} button.bl-sous svg{transform:none}}
@media (prefers-reduced-transparency:reduce){${B} .glisse.bl-verre{background-color:#E9EBEF!important}}`;
  const met = () => { if (document.head.lastElementChild !== st) document.head.appendChild(st); };
  met(); addEventListener("load", met); setTimeout(met, 1500);

  const tic = g => { try { window.tic && window.tic(g); } catch (e) {} };
  const nav = () => E.querySelector(":scope>nav.ong.o1");
  const boutons = n => [...n.querySelectorAll(":scope>button")];

  /* ---------- le ressort (x en px dans la barre) ---------- */
  const R = { x: null, v: 0, cible: 0, rep: .38, amo: .8, sx: 1, sy: 1, gonfle: 0, gCible: 0, raf: 0, t: 0, g: null };
  const dessine = () => {
    const g = R.g; if (!g) return;
    /* étirement dans le sens de la marche, selon la vitesse (comme une goutte) */
    const et = doux.matches ? 0 : Math.min(.32, Math.abs(R.v) / 2600);
    const gf = doux.matches ? 0 : R.gonfle;
    const sx = 1 + gf * .1 + et, sy = 1 + gf * .1 - et * .35;
    g.style.setProperty("transform", `translate3d(${R.x.toFixed(2)}px,0,0) scale(${sx.toFixed(3)},${sy.toFixed(3)})`, "important");
  };
  const pas = t => {
    const dt = Math.min(.032, (t - (R.t || t)) / 1000) || .016; R.t = t;
    /* ressort d'Apple : réponse (s) + amortissement → raideur et frottement */
    const k = Math.pow(2 * Math.PI / R.rep, 2), c = 4 * Math.PI * R.amo / R.rep;
    R.v += (-k * (R.x - R.cible) - c * R.v) * dt; R.x += R.v * dt;
    R.gonfle += (R.gCible - R.gonfle) * Math.min(1, dt * 22);
    dessine();
    if (!D && R.g && Math.abs(R.x - R.cible) < 2 && Math.abs(R.v) < 90) R.g.classList.remove("bl-verre");   /* presque posée : redevient la pastille grise */
    const fini = Math.abs(R.x - R.cible) < .3 && Math.abs(R.v) < 8 && Math.abs(R.gonfle - R.gCible) < .01;
    if (fini) { R.x = R.cible; R.v = 0; R.gonfle = R.gCible; dessine(); R.raf = 0; R.t = 0; if (!D && R.g) R.g.classList.remove("bl-verre"); return; }
    R.raf = requestAnimationFrame(pas);
  };
  const lance = () => { if (!R.raf) { R.t = 0; R.raf = requestAnimationFrame(pas); } };
  const vers = (x, rep, amo) => { R.cible = x; R.rep = doux.matches ? .3 : rep; R.amo = doux.matches ? 1 : amo; lance(); };

  /* la pastille suit l'onglet ouvert (changement par le code, au démarrage, après un redessin) */
  const ouvert = n => n.querySelector(":scope>button.on");
  let D = null;   /* { n, id, x0, bouge, sous, hist:[[t,x]] } */
  const cale = sauter => {
    const n = nav(); if (!n) return; const g = n.querySelector(".glisse"); if (!g) return;
    if (R.g !== g) { R.g = g; R.x = null; }
    if (D) return;
    const b = ouvert(n); if (!b) return;
    const x = b.offsetLeft;
    if (R.x === null || sauter) { R.x = R.cible = x; R.v = 0; dessine(); return; }
    if (Math.abs(R.cible - x) > .5) vers(x, .38, .82);
  };
  let suiviNav = null;
  const mo = new MutationObserver(() => cale(false));
  const accroche = () => {
    const n = nav(); if (!n || n === suiviNav) { cale(false); return; }
    suiviNav = n; mo.disconnect(); mo.observe(n, { attributes: true, attributeFilter: ["class"], subtree: true, childList: true });
    cale(true);
  };
  new MutationObserver(accroche).observe(E, { childList: true });
  addEventListener("resize", () => cale(true));
  accroche(); setTimeout(accroche, 400); addEventListener("load", accroche);

  /* ---------- le doigt ---------- */
  /* (D déclaré plus haut, 10/12 : cale() le lit dès le chargement quand la photo de l'Accueil est déjà là) */
  const echelle = n => { const r = n.getBoundingClientRect(); return { r, s: r.width / (n.offsetWidth || 1) }; };
  const local = (n, cx) => { const { r, s } = echelle(n); return (cx - r.left) / s - n.clientLeft; };
  const elastique = (x, min, max) => { const r = (o, dim) => (o * dim * .55) / (dim + .55 * Math.abs(o)); return x < min ? min - r(min - x, 18) : x > max ? max + r(x - max, 18) : x; };
  const plusProche = (n, cx) => { let m = null, dm = 1e9; for (const b of boutons(n)) { const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - cx); if (d < dm) { dm = d; m = b; } } return m; };
  const sous = (n, b) => { if (b === D.sous) return; if (D.sous) D.sous.classList.remove("bl-sous"); if (b) b.classList.add("bl-sous"); if (D.sous && b) tic("choix"); D.sous = b; };
  const suitDoigt = cx => {
    const n = D.n, g = R.g, w = g.offsetWidth || 60;
    const x = elastique(local(n, cx) - w / 2, 0, n.clientWidth - w);
    vers(x, D.bouge ? .16 : .3, D.bouge ? 1 : .86);   /* 1re fois : la loupe GLISSE vers le doigt ; ensuite elle lui reste collée */
    sous(n, plusProche(n, x + w / 2));
  };
  const finit = (e, annule) => {
    if (!D || e.pointerId !== D.id) return;
    const d = D; D = null;
    removeEventListener("pointermove", bouge, true); removeEventListener("pointerup", lache, true); removeEventListener("pointercancel", annul, true);
    d.n.classList.remove("bl-appui");
    boutons(d.n).forEach(b => b.classList.remove("bl-sous"));
    R.gCible = 0;
    let cible = annule ? ouvert(d.n) || d.sous : d.sous;
    if (d.bouge && !annule) {
      /* lancée : on vise là où elle va (élan projeté, comme le défilement de l'iPhone) */
      const h = d.hist, a = h[0], z = h[h.length - 1];
      const v = h.length > 1 && z[0] > a[0] ? (z[1] - a[1]) / ((z[0] - a[0]) / 1000) / echelle(d.n).s : 0;
      const w = R.g.offsetWidth || 60, proj = R.x + w / 2 + (v / 1000) * .99 / (1 - .99);
      cible = plusProche(d.n, proj) || cible;
    }
    if (cible) vers(cible.offsetLeft, .4, .78); else lance();
    if (annule || !cible) return;
    if (d.bouge) {
      /* le doigt a glissé : le clic de l'iPhone (s'il arrive) est avalé, on ouvre nous-mêmes l'onglet */
      window.__ongAvale = Date.now();
      if (!cible.classList.contains("on")) cible.click(); else E.classList.remove("bas-petit");
    }
    /* simple toucher : le vrai clic suit et ouvre l'onglet */
  };
  const lache = e => finit(e, false), annul = e => finit(e, true);
  const bouge = e => {
    if (!D || e.pointerId !== D.id) return;
    D.hist.push([e.timeStamp || performance.now(), e.clientX]); if (D.hist.length > 5) D.hist.shift();
    if (!D.bouge && Math.abs(e.clientX - D.x0) < 6) return;
    D.bouge = true; suitDoigt(e.clientX);
  };
  /* sur la fenêtre, avant tout le monde : barre-doigt.js ne prend plus la barre */
  addEventListener("pointerdown", e => {
    if (D || (e.pointerType === "mouse" && e.button)) return;
    const n = e.target.closest && e.target.closest("#E>nav.ong.o1"); if (!n || E.classList.contains("fe")) return;
    accroche(); if (!R.g) return;
    D = { n, id: e.pointerId, x0: e.clientX, bouge: false, sous: null, hist: [[e.timeStamp || performance.now(), e.clientX]] };
    E.classList.remove("bas-petit");
    n.classList.add("bl-appui"); R.g.classList.add("bl-verre"); R.gCible = 1;
    suitDoigt(e.clientX); tic("leger");
    addEventListener("pointermove", bouge, true); addEventListener("pointerup", lache, true); addEventListener("pointercancel", annul, true);
  }, true);
})();
