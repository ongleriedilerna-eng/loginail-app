/* 20/12 (Marie : « sur le site, quand j'appuie sur une option, ça fait un petit rebond […] il faut que ça fasse la même chose quand je choisis
   le retard, le nombre d'annulations, le montant de l'acompte, tous ces trucs-là ») : le même effet que les options de la réservation des clientes
   (site, resa-simu.js) sur TOUTES les pastilles de choix de l'appli (Retard, Acompte et annulation, durées, Vous / Tu…) et les cartes
   « Ta cliente paie avec ».
   - le doigt se pose : elle gonfle un peu (déjà fait pour tous les boutons par barre-doigt.js, 02/12 « comme l'iPhone » : on n'en rajoute pas) ;
   - elle devient choisie : sa couleur arrive en douceur (0,18 s, comme sur le site ; avant : d'un coup) et elle rebondit
     (un peu plus grande, un petit retour, puis elle se pose) ;
   - déjà choisie, ou simple bouton : rien de plus.
   On anime la propriété « scale » (pas « transform ») : ça s'ajoute au « gonfle sous le doigt » de barre-doigt.js sans le casser, et on repart toujours
   de la taille à l'écran (on peut retoucher pendant le rebond).
   « Réduire les animations » : seulement la couleur. */
(function () {
  if (window.__rebondChoix) return; window.__rebondChoix = true;
  const st = document.createElement("style");
  /* la couleur glisse aussi pendant et juste après l'appui : apple.css (:active) et barre-doigt.js (bd-pop / bd-lache, le bouton qui gonfle
     sous le doigt) ne font glisser que la taille : la couleur choisie arrivait d'un coup. Mêmes durées qu'eux pour la taille. */
  st.textContent = `html #E .chip:not(.n-glisse .chip):not(.sw):not(:disabled){transition:transform .25s cubic-bezier(.3,.7,.3,1),opacity .25s,background-color .18s,color .18s,border-color .18s}
html #E#E .chip:not(.n-glisse .chip):not(.sw):not(:disabled):active{transition:transform 0s,opacity 0s,background-color .18s,color .18s,border-color .18s}
html body #E .chip.bd-pop:not(.n-glisse .chip){transition:transform .14s cubic-bezier(.2,.8,.2,1),filter .14s,background-color .18s,color .18s,border-color .18s!important}
html body #E .chip.bd-lache:not(.n-glisse .chip){transition:transform .45s cubic-bezier(.3,1.35,.5,1),filter .3s,background-color .18s,color .18s,border-color .18s!important}
html body #E#E .rc-pop{transform:none!important;opacity:1!important;transition:background-color .18s,color .18s,border-color .18s!important}
#E .lg-po{-webkit-tap-highlight-color:transparent}`;
  document.head.appendChild(st);
  const calme = matchMedia("(prefers-reduced-motion: reduce)");
  const CIBLE = "#E .chip, #E .lg-po";
  /* le rebond prend le relais à la taille exacte où elle est à l'écran (gonflée sous le doigt, ou en train de se reposer) :
     on lit cette taille, on coupe le « gonfle / se repose » le temps du rebond (classe rc-pop, sans glissé de taille : un glissé en cours
     passerait devant), et on repart de là : aucun saut.
     Sans ça, les deux se mélangeaient (le rebond tombait pendant que la pastille se reposait : presque invisible). */
  const rebondit = el => {
    const g = el.classList.contains("lg-po") ? 1.025 : 1.06, s = getComputedStyle(el);
    let d = parseFloat(s.scale); if (!isFinite(d)) d = 1;
    try { if (s.transform && s.transform !== "none") d *= new DOMMatrix(s.transform).a; } catch (e) {}
    if (el._rc) el._rc.cancel();
    el.classList.add("rc-pop");
    el._rc = el.animate([{ scale: String(d) },
      { scale: String(g), offset: .38, easing: "cubic-bezier(.3,0,.2,1)" },
      { scale: String(1 - (g - 1) * .3), offset: .72, easing: "ease-in-out" },
      { scale: "1" }], { duration: 440, easing: "cubic-bezier(.2,.6,.3,1)" });
    const a = el._rc; a.onfinish = a.oncancel = () => { if (el._rc === a) { el._rc = null; el.classList.remove("rc-pop"); } };
  };
  /* elle vient d'être choisie : on le voit à sa classe « on » qui arrive (quel que soit le bout de l'appli qui la pose, et quand),
     seulement juste après un vrai toucher (jamais quand une fenêtre s'ouvre ou se redessine toute seule) */
  let touche = 0;
  document.addEventListener("pointerdown", () => { touche = performance.now(); }, true);
  document.addEventListener("click", () => { touche = performance.now(); }, true);
  new MutationObserver(l => { if (calme.matches || performance.now() - touche > 700) return;
    for (const m of l) { const el = m.target;
      if (el.classList.contains("on") && !/(^|\s)on(\s|$)/.test(m.oldValue || "") && el.isConnected && el.matches(CIBLE)) rebondit(el); }
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
})();
