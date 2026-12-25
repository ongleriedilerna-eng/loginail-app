/* ===== 23/12 (Marie : « ça s'ouvre mal Partager mes dispos […] dans l'Accueil, tout ce qu'on touche, ça s'ouvre pas en mode joli ») =====
   Mesuré image par image (moteur Safari 393) :
   - Partager mes dispos depuis l'Accueil : un fondu de 0,2 s mangé par le dessin de la page → elle tombait d'un coup ; en se fermant, l'Accueil et la page
     se voyaient l'un à travers l'autre. Maintenant elle MONTE DU BAS comme « Mes notes » (l'Accueil recule, D217) et redescend par le même chemin.
   - depuis le Planning (D306, il se transforme sur place) : le Planning reculait et se mélangeait à la page. Maintenant il ne bouge plus : ce qui change
     s'efface d'abord (0,1 s), puis la page arrive ; pareil au retour. Jamais deux textes l'un sur l'autre.
   - Loginail Plus (pro.js) : monte du bas aussi, se tire vers le bas avec le pouce (feuille-tirable.js).
   - toutes les fenêtres : le départ attend que la fenêtre soit dessinée (2 images) ; avant, le dessin mangeait le début du mouvement.
   - Journée finie, Demain, Ta story est prête : l'écran derrière recule et le voile est clair, comme partout (D217) ; En attente : le Planning monte par-dessus l'Accueil.
   mes-dispos.js pose #E.md-monte (Accueil) ou #E.md-place (Planning) avant d'ouvrir. « Réduire les animations » : un simple fondu. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const C = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres de l'iPhone */
  const P = "html.v9 body #E#E#E", F = " .feuille.md-page";
  const st = document.createElement("style"); st.id = "ouvertures-accueil-css";
  st.textContent = `
@media (prefers-reduced-motion:no-preference){
/* 1 · la page monte du bas ; coins arrondis pendant le trajet, droits une fois posée */
${P}.md-monte.v9-md${F}{opacity:1!important;animation:none!important;transition:transform .45s ${C},border-radius .15s .3s!important}
${P}.md-monte.v9-md:not(.fe)${F}{transform:translateY(102%)!important;border-radius:28px 28px 0 0!important;transition:transform .4s ${C}!important}
/* 2 · sur place : le Planning ne recule pas, pas de voile. oa-arrive : le Planning s'efface (0,1 s), puis ce qu'il y a dans la page arrive
   (sur .fc : v9-rdv.js garde la fenêtre à opacity 1 !important, un fondu posé sur elle ne se voyait jamais) ; oa-rentre : l'inverse */
${P}.md-place.fe>.vue.on{transform:none!important;border-radius:0!important;box-shadow:none!important}
${P}.md-place.fe:not(.bas-petit)>.ong{transform:none!important}
${P}.md-place>.voile{opacity:0!important;transition:none!important}
${P}.md-place.v9-md.fe${F}{animation:none!important}
${P}.md-place.oa-arrive${F}{background:transparent!important}
${P}.md-place.oa-arrive${F}>.fc{animation:oa-page .22s .09s ease-out backwards}
${P}.md-place.oa-arrive>.vue.on{animation:oa-part .1s linear forwards}
${P}.md-place.oa-arrive>.ong>*{opacity:0!important;transition:opacity .1s linear!important}
${P}.md-place.v9-md:not(.fe)${F}{transition:opacity .1s linear!important}
${P}.oa-rentre>.vue.on{animation:oa-rentre .22s .09s ease-out backwards}
${P}.oa-rentre>.ong>*{animation:oa-page .22s .09s ease-out backwards!important}
}
@keyframes oa-page{from{opacity:0}}@keyframes oa-rentre{from{opacity:0}}@keyframes oa-part{to{opacity:0}}
/* 3 · les fenêtres à part (Loginail Plus, Journée finie / Demain, Ta story est prête) : l'écran derrière recule, voile clair (D217), même courbe */
html #E:has(>:is(.pw,.ar-f,.pl-f).on:not(.ft-part))>.vue.on{transform:scale(.93) translateY(-6px);border-radius:22px;overflow:hidden;box-shadow:0 18px 44px -18px rgba(28,43,75,.35)}
html #E:has(>:is(.pw,.ar-f,.pl-f).on:not(.ft-part))>.ong{transform:scale(.93) translateY(-6px)}
html #E:has(>.pw.on:not(.ft-part))>.voile{opacity:1}
#E .gi-bande{transition:opacity .2s ease}html #E:has(>:is(.pw,.ar-f,.pl-f).on:not(.ft-part))>.gi-bande{opacity:0!important}
html body #E>:is(.ar-voile,.pl-voile),#E .oa-voile{background:rgba(246,238,236,.5);-webkit-backdrop-filter:blur(8px) saturate(1.15);backdrop-filter:blur(8px) saturate(1.15)}
@media (prefers-reduced-transparency:reduce){html body #E>:is(.ar-voile,.pl-voile),#E .oa-voile{background:rgba(246,238,236,.9);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-reduced-motion:no-preference){html body #E>:is(.ar-f,.pl-f){transition:transform .45s ${C}}}
@media (prefers-reduced-motion:reduce){html #E:has(>:is(.pw,.ar-f,.pl-f).on:not(.ft-part))>:is(.vue.on,.ong){transform:none}}
/* 4 · En attente : la page qui monte (plus bas) */
#E .oa-copie{position:absolute;inset:0;overflow:hidden;pointer-events:none;background:var(--n9-fond,#EEF3F8)}
#E .oa-copie>.vue{display:block}#E .oa-copie *{transition:none!important}#E .oa-copie .aj-b{animation:none!important}
html.v9 body #E#E .oa-copie.oa-rep .vue .v-haut-ag>:is(.tete,.nav-sem){max-height:0!important;opacity:0!important;margin-top:0!important;margin-bottom:0!important;padding-top:0!important;padding-bottom:0!important}
#E .oa-copie.oa-aj :is(.ppg,.dc-in,.k .x-et){display:none!important}#E .oa-copie.oa-aj .vue .pap{padding-bottom:150px!important}
#E .oa-voile{position:absolute;inset:0;pointer-events:none}
#E.oa-net .vue[data-p="ag"] *{transition:none!important}`;
  document.head.appendChild(st);

  /* 24/12 (vidéo de Marie, image par image : la fenêtre surgissait déjà à mi-hauteur) : même parti au bon moment, le mouvement sautait en avant quand l'iPhone
     mettait 0,1 s à dessiner le flou. Pendant les premières images, il n'avance jamais de plus d'une image et demie à la fois : on voit tout le trajet. Jamais plus de 0,16 s rattrapée en tout : sur un téléphone lent, l'ouverture ne devient pas un ralenti. */
  window.__sansSaut = L => { let n = 14, reste = 160, vu = L.map(a => a.currentTime || 0);
    const pas = () => { const saut = Math.max(0, ...L.map((a, i) => a.playState === "running" ? (a.currentTime || 0) - vu[i] : 0)), perdu = saut > 34 ? Math.min(reste, saut - 25) : 0; reste -= perdu; L.forEach((a, i) => { if (a.playState !== "running") return; const t = a.currentTime || 0; if (t - vu[i] > 34 && perdu) a.currentTime = t - perdu; vu[i] = a.currentTime || 0; }); if (--n) requestAnimationFrame(pas); };
    requestAnimationFrame(pas); };
  /* le départ attend que la fenêtre soit dessinée : on retient le mouvement 2 images, puis il part de 0 (le bouton touché réagit déjà, lui) */
  const retient = () => {
    const L = [".feuille", ":scope>.voile", ":scope>.vue.on", ":scope>.ong"].map(s => E.querySelector(s)).filter(Boolean)
      .flatMap(n => n.getAnimations ? n.getAnimations() : []).filter(a => a.playState === "running" && (a.currentTime || 0) < 40);
    L.forEach(a => a.pause());
    requestAnimationFrame(() => requestAnimationFrame(() => { L.forEach(a => { if (a.playState === "paused") a.play(); }); window.__sansSaut(L); }));
  };
  /* ---------- En attente (attente-journee.js) : le Planning monte par-dessus l'Accueil et redescend par le même chemin.
     Avant : l'Accueil disparaissait d'un coup, puis le haut du Planning se repliait sous les yeux.
     prepare() : une image de l'écran d'avant, posée dessus le temps que le Planning se dessine ; monte() ; descend(change) : change() remet l'écran d'avant dessous. */
  const G0 = "scale(.93) translateY(-6px)", num = n => { try { return new DOMMatrixReadOnly(getComputedStyle(n).transform).m42 || 0; } catch (e) { return 0; } };
  const vueOn = () => E.querySelector(":scope>.vue.on");
  let PG = null;   /* les mouvements en cours */
  let FOND = null;   /* l'image de l'Accueil, gardée tant que « En attente » est ouvert : on la revoit derrière quand on tire vers le bas */
  const finit = () => { if (!PG) return; const p = PG; PG = null; p.A.forEach(a => a.cancel()); p.N.forEach(n => n.remove()); p.V.forEach(v => { ["zIndex", "background", "transform", "transition", "borderRadius", "opacity"].forEach(k => { v.style[k] = ""; }); v.__oaTient = false; }); if (E.classList.contains("oa-net")) E.classList.remove("oa-net"); };
  function image(L, z) {   /* une copie immobile, défilée au même endroit, sans les petits sites (ils se rechargeraient) */
    const c = document.createElement("div"); c.className = "oa-copie"; c.setAttribute("aria-hidden", "true"); c.inert = true; c.style.zIndex = z;
    if (E.classList.contains("aj")) c.classList.add("oa-aj"); if (L[0] && L[0].classList.contains("v9-replie")) c.classList.add("oa-rep");   /* son état à elle : le vrai écran change pendant qu'elle part */
    const def = [];
    L.filter(Boolean).forEach(n => { const k = n.cloneNode(true); k.querySelectorAll("iframe").forEach(x => { x.removeAttribute("src"); x.removeAttribute("srcdoc"); }); k.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
      const a = [n, ...n.querySelectorAll("*")], b = [k, ...k.querySelectorAll("*")]; a.forEach((x, i) => { if (x.scrollTop || x.scrollLeft) def.push([b[i], x.scrollTop, x.scrollLeft]); });
      k.style.transform = "none"; c.append(k); });
    c.__pose = () => { E.append(c); def.forEach(([x, y, w]) => { x.scrollTop = y; x.scrollLeft = w; }); }; c.__pose(); return c; }
  const voile = z => { const v = document.createElement("div"); v.className = "oa-voile"; v.style.zIndex = z; E.append(v); return v; };
  window.__oaPage = {
    prepare() { finit(); FOND = image([vueOn(), E.querySelector(":scope>.ong")], 75); PG = { A: [], N: [FOND], V: [] }; E.classList.add("oa-net"); },
    annule() { finit(); FOND = null; },
    monte() {
      const p = PG, v = vueOn(), b = E.querySelector(":scope>.aj-r"); if (!p || !v) return finit();
      const c = p.N[0];
      if (doux.matches) { const a = c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease-out", fill: "forwards" }); p.A.push(a); a.finished.then(() => PG === p && finit(), () => {}); return; }
      /* le Planning est dessiné sous l'image : on attend 2 images, puis il part du bas, par-dessus */
      requestAnimationFrame(() => requestAnimationFrame(() => { if (PG !== p) return;
        const o = { duration: 450, easing: C, fill: "both" }, w = voile(61); p.N.push(w);
        c.style.zIndex = 60; v.style.zIndex = 62; v.style.background = "var(--n9-fond,#EEF3F8)"; p.V.push(v); if (b) { b.style.zIndex = 63; p.V.push(b); }
        p.A.push(...[...c.children].map(n => n.animate([{ transform: "none" }, { transform: G0 }], o)), w.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "both" }));
        const M = [v, b].filter(Boolean).map(n => n.animate([{ transform: `translateY(${E.offsetHeight}px)`, borderRadius: "28px 28px 0 0" }, { borderRadius: "28px 28px 0 0", offset: .7 }, { transform: "none", borderRadius: "0px" }], o)); p.A.push(...M);
        E.classList.remove("oa-net"); M[0].finished.then(() => PG === p && finit(), () => {}); }));
    },
    descend(change) {
      FOND = null;
      const v = vueOn(), y = v ? num(v) : 0;   /* fermée pendant qu'elle monte : elle repart de là où elle est */
      if (!v) { finit(); return change(); }
      const c = image([v, E.querySelector(":scope>.aj-r")], 75); c.style.transform = `translateY(${y}px)`;
      finit(); change();
      if (doux.matches) { const a = c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "ease-out", fill: "forwards" }); PG = { A: [a], N: [c], V: [] }; const p = PG; a.finished.then(() => PG === p && finit(), () => {}); return; }
      const w = voile(74), p = PG = { A: [], N: [c, w], V: [] };
      requestAnimationFrame(() => requestAnimationFrame(() => { if (PG !== p) return;
        const o = { duration: 400, easing: C, fill: "both" }, d = vueOn(), q = E.querySelector(":scope>.ong");
        p.A.push(...[d, q].filter(Boolean).map(n => n.animate([{ transform: G0 }, { transform: "none" }], o)), w.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "both" }));
        const a = c.animate([{ transform: `translateY(${y}px)` }, { transform: `translateY(${E.offsetHeight + 20}px)` }], o); c.style.borderRadius = "28px 28px 0 0"; p.A.push(a);
        a.finished.then(() => PG === p && finit(), () => {}); }));
    },
    /* 25/12 (Marie : « quand je glisse avec le pouce, ça descende et du coup ça enlève le planning ») : le Planning suit le doigt 1 pour 1, l'Accueil
       revient derrière en même temps (tout est calculé depuis la même position). Lâché assez bas (140 px) OU d'un geste rapide : il part à la vitesse
       du doigt, puis change() remet le vrai Accueil ; sinon il remonte, sans rebond. On peut le rattraper en route, même pendant qu'il monte. */
    tire(change, reste) {
      const v0 = vueOn(); if (!v0 || !FOND) return null;
      const f = FOND, H = E.offsetHeight || 1, W = 16; let y = num(v0), anim = 0, part = false;
      finit(); const w = voile(61), p = PG = { A: [], N: [f, w], V: [] };
      f.style.zIndex = 60; f.__pose();
      const vif = () => PG === p;
      const pose = ny => { if (!vif()) return; y = Math.max(0, ny); const q = Math.min(1, y / H);
        /* relus à chaque fois : un rafraîchissement peut redessiner le Planning sous le doigt */
        [vueOn(), E.querySelector(":scope>.aj-r")].forEach((n, i) => { if (!n) return; if (!p.V.includes(n)) { p.V.push(n); n.__oaTient = true; Object.assign(n.style, { zIndex: 62 + i, transition: "none" }); if (!i) Object.assign(n.style, { background: "var(--n9-fond,#EEF3F8)", borderRadius: "28px 28px 0 0" }); }
          n.style.transform = `translateY(${y.toFixed(2)}px)`; });
        w.style.opacity = 1 - q; [...f.children].forEach(n => { n.style.transform = `scale(${(.93 + .07 * q).toFixed(4)}) translateY(${(-6 * (1 - q)).toFixed(2)}px)`; }); };
      const fin = () => { part = true; change(); FOND = null; requestAnimationFrame(() => requestAnimationFrame(() => vif() && finit())); };   /* le vrai Accueil se dessine sous son image, puis l'image s'en va */
      const ressort = (cible, vit, bord, apres) => { cancelAnimationFrame(anim); const x0 = y - cible, t0 = performance.now();
        const pas = now => { if (!vif()) { anim = 0; return; } const t = Math.max(0, now - t0) / 1000, e = Math.exp(-W * t), k = vit + W * x0, x = cible + (x0 + k * t) * e;
          if ((bord && x >= bord) || (Math.abs(x - cible) < .5 && t > .05)) { anim = 0; pose(bord || cible); return apres(); }
          pose(x); anim = requestAnimationFrame(pas); };
        anim = requestAnimationFrame(pas); };
      pose(y);
      return { pose, y: () => y, vif: () => vif() && !part, vole: () => vif() && !part && !!anim, prend() { cancelAnimationFrame(anim); anim = 0; },
        lache(vit) {
          const va = vit > 450 || (y > 140 && vit > -200);
          if (!va) { const la = () => { finit(); if (reste) reste(); }; return doux.matches ? la() : ressort(0, Math.min(vit, 0), 0, la); }
          if (!doux.matches) return ressort(H + 80, Math.max(vit, 0), H, fin);
          part = true; const A = p.V.concat(w).map(n => n.animate([{ opacity: n === w ? w.style.opacity : 1 }, { opacity: 0 }], { duration: 200, easing: "ease-out", fill: "forwards" })); p.A.push(...A); A[0].finished.then(() => vif() && fin(), () => {});
        } };
    } };

  const rien = () => E.classList.remove("oa-rentre", "oa-arrive");
  /* fini = quand le mouvement est vraiment fini (pas une minuterie : un téléphone occupé peut prendre du retard) */
  E.addEventListener("animationend", e => { const n = e.animationName;
    if (n === "oa-rentre" || (n === "oa-page" && e.target.classList.contains("fc"))) rien(); });
  let av = E.classList.contains("fe");
  new MutationObserver(() => {
    const o = E.classList.contains("fe"); if (o === av) return; av = o; rien();
    if (doux.matches) return;
    if (o) { if (E.classList.contains("md-place") && E.querySelector(".feuille .md.page")) E.classList.add("oa-arrive"); return retient(); }
    /* le Planning revient en fondu, sauf si la page est partie avec le pouce (il est déjà là) */
    if (E.classList.contains("md-place") && E.querySelector(".feuille .md.page") && Date.now() - (E.__giFerme || 0) > 400 && !window.__fermeDoigt) E.classList.add("oa-rentre");
  }).observe(E, { attributes: true, attributeFilter: ["class"] });
})();
