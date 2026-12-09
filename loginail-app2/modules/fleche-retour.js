/* ===== 09/12 (Marie : « je veux une flèche retour quand je clique sur une cliente, une petite flèche retour avec une petite croix ») =====
   Toute fenêtre ouverte DEPUIS la fiche d'une cliente (Ajouter une somme due, Modifier, un rendez-vous, Prendre un rendez-vous…)
   ou depuis un rendez-vous (Modifier → repère data-retour, app2.js fermeOuRetour) a deux ronds en haut :
     ‹ à gauche  = revenir à la fenêtre d'avant (la fiche revient de la gauche, à la même place) ;
     × à droite  = tout fermer.
   Tirer la fenêtre vers le bas ou toucher à côté : rien ne change (ça revient à la fenêtre d'avant, comme avant).
   La flèche est une copie exacte du rond de la croix (même taille, même couleur, même hauteur, même distance du bord),
   posée en miroir : elle suit toutes les couleurs de l'appli et ne bouge pas quand on fait défiler (croix-bande.js). */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  const CHEVRON = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M9 2L4 7l5 5' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";
  const st = document.createElement("style"); st.id = "fleche-retour-css";
  st.textContent = `
html body #E#E#E .feuille .fc>.fe-x.rf-ret::before{-webkit-mask-image:${CHEVRON}!important;mask-image:${CHEVRON}!important}
html body #E#E#E .feuille .fc>.fe-x.rf-ret{-webkit-tap-highlight-color:transparent}
html body #E#E#E .feuille .fc>.fe-x.rf-ret:active{transform:scale(.92);transition:transform .1s ease-out}`;
  document.head.appendChild(st);

  /* d'où on vient : la fiche ouverte juste avant (et sa place dans la page), tant que la fenêtre ne s'est pas fermée */
  let DE = null;
  const fc = () => E.querySelector(".feuille .fc");
  const feuille = () => E.querySelector(".feuille");
  const estFiche = f => !!(f && f.querySelector(":scope>.fi-sw"));
  const ficheId = () => (window.__ficheId && window.__ficheId()) || null;
  const existe = id => { try { return (S.clientes || []).some(c => c.id === id); } catch (e) { return false; } };
  /* la fenêtre d'avant : un repère posé par l'appli (Modifier…), sinon la fiche d'où on est parti */
  const cible = f => {
    if (!f || !E.classList.contains("fe") || estFiche(f)) return null;
    const m = f.querySelector("[data-retour]"); if (m) return "repere";
    return DE && existe(DE.id) ? "fiche" : null;
  };

  function pose() {
    const f = fc(); if (!f) return;
    const vieille = f.querySelector(":scope>.rf-ret"), c = cible(f), x = f.querySelector(":scope>.fe-x:not(.rf-ret)");
    if (!c || !x || !x.offsetParent) { if (vieille) vieille.remove(); f.querySelectorAll(":scope>.rf-place").forEach(n => n.remove()); return; }
    const cx = getComputedStyle(x), mode = cx.position + "|" + (x.getAttribute("style") || "");
    if (vieille && vieille.dataset.mode === mode) return;
    if (vieille) vieille.remove(); f.querySelectorAll(":scope>.rf-place").forEach(n => n.remove());
    const a = x.cloneNode(false);
    a.classList.add("rf-ret"); a.classList.remove("cb-tient");
    a.dataset.a = "rf-retour"; a.dataset.mode = mode; a.setAttribute("aria-label", "Retour"); a.textContent = "‹";
    const imp = (k, v) => a.style.setProperty(k, v, "important");
    if (cx.position === "sticky") {
      /* la croix tient en haut (croix-bande.js) : la flèche aussi, à la même hauteur, au même écart du bord gauche */
      const grille = getComputedStyle(f).display.includes("grid");
      imp("position", "sticky"); imp("top", cx.top); imp("translate", "none"); imp("z-index", "9");
      imp("margin-left", cx.marginRight); imp("margin-right", "auto");
      imp("margin-top", grille ? cx.marginTop : "0px"); imp("margin-bottom", -x.offsetHeight + "px");
      if (grille) { imp("grid-column", "1/-1"); imp("justify-self", "start"); imp("order", cx.order); }
      x.after(a);
    } else {
      /* croix posée par-dessus (fixe ou absolue) : la flèche en miroir */
      imp("position", cx.position); imp("top", cx.top); imp("bottom", cx.bottom); imp("translate", cx.translate);
      imp("left", cx.right); imp("right", "auto"); imp("margin", cx.margin);
      x.after(a);
    }
    place(f, a, x);
    /* « Inès te doit » : le lien « Retour à sa fiche » en bas fait la même chose que la flèche → caché (« Retour au rendez-vous » reste) */
    f.querySelectorAll('[data-dt="retour"]').forEach(b => { if (c === "fiche" && /sa fiche/.test(b.textContent)) b.style.setProperty("display", "none", "important"); });
  }
  /* si un titre ou des initiales sont à gauche, à la hauteur de la flèche (Modifier, un rendez-vous…), on descend le contenu juste assez
     pour qu'elle ne soit posée sur rien ; quand le titre est au milieu (« Inès te doit »), rien ne bouge */
  function place(f, a, x) {
    const z = feuille(); if (!z || z.scrollTop > 2) return;
    const ar = a.getBoundingClientRect(); let haut = Infinity;
    f.querySelectorAll("*").forEach(n => {
      if (n === a || n === x || a.contains(n) || x.contains(n) || n.closest(".rf-place,.cb-bande") || n.querySelector("*:not(br,b,i,em,small,span)")) return;
      const r = n.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(n).visibility === "hidden") return;
      if (r.left < ar.right + 6 && r.right > ar.left && r.top < ar.bottom + 4 && r.bottom > ar.top) haut = Math.min(haut, r.top);
    });
    if (haut === Infinity) return;
    const s = document.createElement("div"); s.className = "rf-place"; s.setAttribute("aria-hidden", "true");
    s.style.cssText = `display:block;height:${Math.ceil(ar.bottom + 8 - haut)}px;grid-column:1/-1;order:1;pointer-events:none`;
    a.after(s);
  }
  const plusTard = () => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(pose)));

  /* on retient la fiche (et sa place) tant qu'elle est à l'écran ; la fenêtre fermée, on oublie */
  const retiens = () => { const f = fc(); if (E.classList.contains("fe") && estFiche(f)) { const id = ficheId(); if (id) DE = { id, y: (feuille() || {}).scrollTop || 0 }; } };
  document.addEventListener("scroll", e => { if (e.target === feuille() && estFiche(fc())) retiens(); }, true);
  let feAvant = E.classList.contains("fe");
  new MutationObserver(ms => {
    const fe = E.classList.contains("fe");
    if (fe !== feAvant) { feAvant = fe; if (!fe) { DE = null; return; } }
    if (!fe) return;
    const nous = ms.every(m => m.type === "childList" && [...m.addedNodes, ...m.removedNodes].every(n => n.classList && (n.classList.contains("rf-ret") || n.classList.contains("rf-place"))));
    if (nous) return;
    retiens(); plusTard();
  }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* la fiche revient de la gauche, comme quand on ferme un rendez-vous ouvert depuis elle (fiche.js) */
  const glisse = () => { const f = fc(); if (f && f.animate && !calme.matches) f.animate([{ transform: "translateX(-28px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" }); };
  /* la fiche arrive en deux temps (ses cartes une image plus tard, puis ses rendez-vous) : on la remet à sa place dès qu'elle a grandi
     (même méthode que fiche.js « rattrape »), et on arrête dès que le doigt touche */
  function aSaPlace(z, y) {
    z.scrollTop = y; const f = fc(); if (!window.ResizeObserver || !f || z.scrollTop >= y - 1) return; let fini = false;
    const stop = () => { fini = true; ro.disconnect(); z.removeEventListener("touchstart", stop); };
    const ro = new ResizeObserver(() => { if (fini) return; z.scrollTop = y; z.dispatchEvent(new Event("scroll")); if (z.scrollTop >= y - 1) stop(); });
    ro.observe(f); z.addEventListener("touchstart", stop, { passive: true }); setTimeout(stop, 900);
  }
  const quitteCase =() => { const a = document.activeElement; if (a && a.closest && a.closest(".feuille") && a.blur) a.blur(); };

  /* window, en capture : passe AVANT les autres (fiche.js renvoie la croix vers la fiche) */
  window.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest(".feuille .fc>.fe-x"); if (!t) return;
    const f = fc(), c = cible(f); if (!c || !f.querySelector(":scope>.rf-ret")) return;
    e.stopPropagation(); e.preventDefault(); quitteCase();
    if (!t.classList.contains("rf-ret")) { DE = null; return ferme(); }              /* × : tout fermer */
    const de = DE;                                                                   /* ‹ : la fenêtre d'avant */
    if (c === "repere") fermeOuRetour(); else feuilleCliente(de.id);
    const z = feuille(); if (de && de.y && estFiche(fc()) && ficheId() === de.id && z) aSaPlace(z, de.y);
    if (estFiche(fc())) glisse();
  }, true);
})();
