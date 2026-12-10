/* ===== 10/12 (Marie) : les 3 ronds du bas du Planning façon Apple + « Partager mes dispos » qui s'ouvre en verre depuis son rond =====
   Marie : « le plus, la flèche et le carnet en bas, on les met tous les 3 […] comme ils font Apple » ; « est-ce qu'il peut s'ouvrir en mode vitre ? ».
   1 · Les 3 ronds du bas (« + », flèche de retour, Partager mes dispos) : même taille (46 px), même ligne, même verre que les ronds du haut
       (boutons-verre.js, D186), dessin dans la couleur de l'appli. Le « + », le geste principal, est en verre TEINTÉ de la couleur de l'appli
       (règle d'Apple : un seul bouton principal en couleur, les autres en verre clair) — PLUS_TEINTE.
   2 · Partager mes dispos naît du rond touché : la page de verre grandit depuis le rond (même forme, même place), le Planning reste
       visible, flou, derrière ; le rond reste en bas par-dessus, allumé, et le retoucher la referme ; en se fermant, elle rentre dans le même rond (compétence apple-design : on revient par où on est venu,
       ressort sans rebond, rien n'a été lancé). « Réduire les animations » : simple fondu. « Réduire la transparence » : verre plein.
   Chargé en DERNIER (après vernis.js qui pose .md-bas et le « + », aujourdhui.js qui pose la flèche). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const PLUS_TEINTE = true;
  const ACC = "var(--v-acc,#2F4C7A)";
  const R = "html.v9 body #E#E#E#E>";
  const BAS = "calc(max(24px,env(safe-area-inset-bottom)) + 82px)";
  const verre = `background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(255,255,255,.4))!important;
  -webkit-backdrop-filter:blur(14px) saturate(180%)!important;backdrop-filter:blur(14px) saturate(180%)!important;
  border:1px solid rgba(255,255,255,.85)!important;color:${ACC}!important;
  box-shadow:inset 0 1px 1px #fff,inset 0 -1px 2px color-mix(in srgb,${ACC} 12%,transparent),0 6px 16px color-mix(in srgb,${ACC} 16%,transparent)!important;`;
  const teinte = `background:linear-gradient(160deg,color-mix(in srgb,${ACC} 78%,#fff),${ACC})!important;
  -webkit-backdrop-filter:blur(14px) saturate(180%)!important;backdrop-filter:blur(14px) saturate(180%)!important;
  border:1px solid color-mix(in srgb,${ACC} 55%,#fff)!important;color:#fff!important;
  box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -2px 4px rgba(0,0,0,.2),0 6px 16px color-mix(in srgb,${ACC} 30%,transparent)!important;`;
  const st = document.createElement("style"); st.id = "vitre-bas-css";
  st.textContent = `
/* le rond du haut part en bas */
html.v9 body #E#E#E#E .vue[data-p="ag"] .v-ronds .md-rond{display:none!important}
/* 1 · les 3 ronds : même taille, même ligne */
${R}:is(.md-bas,.jc-rond,.v-fab){position:absolute!important;z-index:69!important;width:46px!important;height:46px!important;bottom:${BAS}!important;display:grid!important;place-items:center;padding:0!important;border-radius:50%!important;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .35s cubic-bezier(.2,.8,.2,1),translate .35s cubic-bezier(.2,.8,.2,1),opacity .2s!important}
/* quand la barre du bas rapetisse (apple.css, bas-petit), les 3 ronds descendent ensemble */
html body #E#E.bas-petit>.md-bas{translate:0 18px}
${R}:is(.md-bas,.jc-rond,.v-fab)[hidden]{display:none!important}
${R}:is(.md-bas,.jc-rond,.v-fab)::before{content:"";position:absolute;inset:-5px;border-radius:50%}
${R}:is(.md-bas,.jc-rond,.v-fab) svg{width:20px!important;height:20px!important}
${R}:is(.md-bas,.jc-rond,.v-fab):is(:active,.vb-appui){transform:scale(1.14)!important;transition:transform .12s ease-out,translate .35s cubic-bezier(.2,.8,.2,1)!important}
${R}.md-bas{left:max(20px,calc((100% - 560px)/2 + 20px))!important;right:auto!important}
${R}.v-fab{right:max(20px,calc((100% - 560px)/2 + 20px))!important}
${R}.jc-rond{right:calc(max(20px,calc((100% - 560px)/2 + 20px)) + 58px)!important}
${R}:is(.md-bas,.jc-rond){${verre}}
${R}.v-fab{${PLUS_TEINTE ? teinte : verre}}
/* 2 · la page qui naît du rond : du verre, le Planning flou derrière */
/* 10/12 (Marie : « il faut que le rond reste en bas […] et elle peut réappuyer sur le rond au lieu d'appuyer sur la croix ») :
   page ouverte, le rond reste posé par-dessus, allumé (verre de la couleur de l'appli) ; le retoucher referme la page */
html.v9 body #E#E#E#E.md-ouverte>.md-bas{z-index:90!important;${teinte}}
html.v9 body #E#E.md-vitre .feuille{animation:none!important}
html.v9 body #E#E.md-vitre .feuille.md-page{background:color-mix(in srgb,var(--n9-fond,#EEF3F8) 72%,transparent)!important;-webkit-backdrop-filter:blur(30px) saturate(170%);backdrop-filter:blur(30px) saturate(170%)}
html.v9 body #E#E.md-vitre:not(.fe) .feuille{transform:none!important;transition:none!important;pointer-events:none!important}
@media (prefers-reduced-transparency:reduce){
  ${R}:is(.md-bas,.jc-rond${PLUS_TEINTE ? "" : ",.v-fab"}){background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  html.v9 body #E#E.md-vitre .feuille.md-page{background:var(--n9-fond,#EEF3F8)!important;-webkit-backdrop-filter:none;backdrop-filter:none}
}
@media (prefers-reduced-motion:reduce){${R}:is(.md-bas,.jc-rond,.v-fab){transition:none!important}}`;
  document.head.appendChild(st);

  /* ---------- le rond touché : il gonfle tout de suite (comme les ronds du haut), et on se souvient de lui ---------- */
  const SOURCES = '#E>.md-bas,[data-md="ouvre"],[data-v9="dispos"]';
  let src = null, t0 = 0, vitre = false, etaitOuverte = false, tDoigt = 0;
  E.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest("#E>:is(.md-bas,.jc-rond,.v-fab)");
    if (b) { b.classList.add("vb-appui"); const off = () => { b.classList.remove("vb-appui"); removeEventListener("pointerup", off, true); removeEventListener("pointercancel", off, true); };
      addEventListener("pointerup", off, true); addEventListener("pointercancel", off, true); }
    if (b && b.classList.contains("md-bas")) { etaitOuverte = E.classList.contains("md-ouverte"); tDoigt = Date.now(); }
    const s = e.target.closest && e.target.closest(SOURCES); if (s) { src = s; t0 = Date.now(); } }, true);
  E.addEventListener("click", e => { const s = e.target.closest && e.target.closest(SOURCES); if (s) { src = s; t0 = Date.now(); } }, true);

  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const feuille = () => E.querySelector(".feuille");
  const estPage = f => !!(f && f.querySelector(".fc>.md.page"));
  /* la forme du rond, vue depuis la page (l'appli peut être réduite sur ordinateur : on remet à l'échelle) */
  const forme = f => {
    const r = src.getBoundingClientRect(), p = f.getBoundingClientRect(), k = p.width / (f.offsetWidth || p.width) || 1;
    const h = (r.top - p.top) / k, g = (r.left - p.left) / k, d = (p.right - r.right) / k, b = (p.bottom - r.bottom) / k;
    return `inset(${h}px ${d}px ${b}px ${g}px round ${r.width / k / 2}px)`; };
  const PLEIN = "inset(0px 0px 0px 0px round 0px)";
  const RESSORT = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres de l'iPhone : part vite, se pose sans rebond */
  const arrete = f => { f.getAnimations().forEach(a => a.cancel()); const c = f.querySelector(".fc"); if (c) c.getAnimations().forEach(a => a.cancel()); };
  const fin = () => { const f = feuille(); vitre = false; if (f) { f.style.transition = "none"; E.classList.remove("md-vitre"); void f.offsetWidth; arrete(f);
      requestAnimationFrame(() => { f.style.transition = ""; }); } else E.classList.remove("md-vitre"); };

  function ouvre(f) {
    vitre = true; arrete(f); E.classList.add("md-vitre");
    const c = f.querySelector(".fc");
    if (doux.matches || !src.isConnected || !src.getClientRects().length) {
      f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); return; }
    const depart = forme(f);
    f.animate([{ clipPath: depart }, { clipPath: PLEIN }], { duration: 480, easing: RESSORT });
    if (c) c.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 80, easing: RESSORT, fill: "backwards" });
  }
  function referme(f) {
    arrete(f); const c = f.querySelector(".fc");
    if (doux.matches || !src || !src.isConnected || !src.getClientRects().length) {
      const a = f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: "ease-in", fill: "forwards" }); a.onfinish = fin; return; }
    if (c) c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-in", fill: "forwards" });
    const a = f.animate([{ clipPath: PLEIN }, { clipPath: forme(f) }], { duration: 400, easing: RESSORT, fill: "forwards" });
    a.onfinish = fin;
  }
  /* page ouverte : retoucher le rond du bas la referme (même chemin que la croix), avant que mes-dispos.js ne la redessine */
  addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("#E>.md-bas")) return;
    /* le toucher qui OUVRE la page ne doit pas la refermer : on regarde si elle était ouverte quand le doigt s'est posé */
    const ouv = Date.now() - tDoigt < 1500 ? etaitOuverte : E.classList.contains("md-ouverte");
    if (!ouv || !E.classList.contains("md-ouverte")) return;
    e.preventDefault(); e.stopPropagation(); src = e.target.closest("#E>.md-bas");
    const x = E.querySelector(".feuille .fe-x"); if (x) x.click(); else if (typeof ferme === "function") ferme(); }, true);
  let ouverte = false;
  new MutationObserver(() => {
    const f = feuille(), fe = E.classList.contains("fe"), page = estPage(f);
    if (E.classList.contains("md-ouverte") !== (fe && page)) E.classList.toggle("md-ouverte", fe && page);
    if (fe && page && !ouverte) { ouverte = true; if (src && Date.now() - t0 < 1500) ouvre(f); }
    else if (ouverte && (!fe || !page)) { ouverte = false; if (vitre && f) { if (!fe) referme(f); else fin(); } }
  }).observe(E, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
})();
