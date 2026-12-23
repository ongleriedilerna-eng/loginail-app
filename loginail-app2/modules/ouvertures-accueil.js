/* ===== 23/12 (Marie : « ça s'ouvre mal Partager mes dispos […] dans l'Accueil, tout ce qu'on touche, ça s'ouvre pas en mode joli ») =====
   Mesuré image par image (moteur Safari 393) :
   - Partager mes dispos depuis l'Accueil : un fondu de 0,2 s mangé par le dessin de la page → elle tombait d'un coup ; en se fermant, l'Accueil et la page
     se voyaient l'un à travers l'autre. Maintenant elle MONTE DU BAS comme « Mes notes » (l'Accueil recule, D217) et redescend par le même chemin.
   - depuis le Planning (D306, il se transforme sur place) : le Planning reculait et se mélangeait à la page. Maintenant il ne bouge plus : ce qui change
     s'efface d'abord (0,1 s), puis la page arrive ; pareil au retour. Jamais deux textes l'un sur l'autre.
   - Loginail Plus (pro.js) : monte du bas aussi, se tire vers le bas avec le pouce (feuille-tirable.js).
   - toutes les fenêtres : le départ attend que la fenêtre soit dessinée (2 images) ; avant, le dessin mangeait le début du mouvement.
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
${P}.md-place.fe>.ong{transform:none!important}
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
/* 3 · Loginail Plus monte du bas, l'écran derrière recule (comme D217) */
html #E:has(>.pw.on:not(.part))>.vue.on{transform:scale(.93) translateY(-6px);border-radius:22px;overflow:hidden}
html #E:has(>.pw.on:not(.part))>.ong{transform:scale(.93) translateY(-6px)}
html #E:has(>.pw.on:not(.part))>.voile{opacity:1}
#E .gi-bande{transition:opacity .2s ease}html #E:has(>.pw.on:not(.part))>.gi-bande{opacity:0!important}
@media (prefers-reduced-motion:reduce){html #E:has(>.pw.on)>.vue.on,html #E:has(>.pw.on)>.ong{transform:none}}`;
  document.head.appendChild(st);

  /* le départ attend que la fenêtre soit dessinée : on retient le mouvement 2 images, puis il part de 0 (le bouton touché réagit déjà, lui) */
  const retient = () => {
    const L = [".feuille", ":scope>.voile", ":scope>.vue.on", ":scope>.ong"].map(s => E.querySelector(s)).filter(Boolean)
      .flatMap(n => n.getAnimations ? n.getAnimations() : []).filter(a => a.playState === "running" && (a.currentTime || 0) < 40);
    L.forEach(a => a.pause());
    requestAnimationFrame(() => requestAnimationFrame(() => L.forEach(a => { if (a.playState === "paused") a.play(); })));
  };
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
