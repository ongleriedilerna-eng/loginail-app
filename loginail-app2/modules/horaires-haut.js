/* ===== 07/12 (Marie : « mes horaires, enregistrer est en bas, c'est dommage ») =====
   Dans « Mes horaires », il fallait descendre sous les 7 jours pour enregistrer.
   Le même bouton (mêmes contrôles, même « ••• » puis « ✓ Enregistré ») monte en haut à droite, à côté de la croix,
   comme sur iPhone, et il y reste quand on fait défiler les jours (même méthode que la croix : croix-bande.js).
   Le petit mot « Corrige ce qui est en rouge pour enregistrer » reste, lui, en bas de la fenêtre. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const st = document.createElement("style");
  st.textContent = `
html body #E#E .feuille .fc button.hr-haut.hr-haut[data-cs-ok]{position:sticky!important;z-index:9!important;display:flex!important;align-items:center!important;justify-content:center!important;
  width:132px!important;min-width:0!important;height:36px!important;min-height:0!important;padding:0!important;margin:0 44px -36px auto!important;
  border-radius:18px!important;font:500 16px Jost,sans-serif!important;letter-spacing:0!important}
html body #E#E .feuille .fc button.hr-haut .vb-o{gap:6px!important}
html body #E#E .feuille .fc button.hr-haut .vb-pts b{width:6px!important;height:6px!important}
html body #E#E .feuille .fc:has(>button.hr-haut)>h3{padding-right:184px!important;min-height:36px!important;display:flex!important;align-items:center!important}
@media (max-width:360px){
html body #E#E .feuille .fc button.hr-haut.hr-haut[data-cs-ok]{width:100px!important;font-size:14.5px!important}
html body #E#E .feuille .fc:has(>button.hr-haut)>h3{padding-right:148px!important;font-size:18px!important;white-space:nowrap!important}}`;
  document.head.appendChild(st);

  const monte = () => {
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(":scope>.fc"); if (!fc) return;
    const b = fc.querySelector('button[data-cs-ok="horaires"]'), x = fc.querySelector(":scope>.fe-x"); if (!b || !x) return;
    if (!b.classList.contains("hr-haut")) {
      if (!x.classList.contains("cb-tient")) return;   /* on attend que la croix soit posée (croix-bande.js) */
      b.classList.add("hr-haut"); b.removeAttribute("style"); x.after(b);
    }
    const t = x.style.getPropertyValue("top") || "10px";
    if (b.style.getPropertyValue("top") !== t) b.style.setProperty("top", t, "important");
    const n = b.nextElementSibling; if (n && n.classList.contains("fx-bloque")) fc.appendChild(n);   /* le petit mot rouge reste en bas */
  };
  let prevu = false;
  new MutationObserver(() => { if (!prevu) { prevu = true; requestAnimationFrame(() => { prevu = false; monte(); }); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
})();
