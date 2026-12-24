/* ===== 09/12 (Marie : « je veux une flèche retour quand je clique sur une cliente, une petite flèche retour avec une petite croix »,
   puis D248 : « le X, il ferme tout et tu me mets un retour quand il y a besoin », « Oui, partout ») =====
   PARTOUT dans l'appli : une fenêtre ouverte DEPUIS une autre fenêtre (fiche d'une cliente → somme due, Modifier, un rendez-vous ;
   Ma caisse → Déjà encaissé ; Prestations et prix → une option ; Réservations en ligne → une réservation ; Toutes mes dispos → …)
   a deux ronds en haut :
     ‹ à gauche  = revenir à la fenêtre d'avant (elle revient de la gauche, à la même place) ;
     × à droite  = tout fermer.
   Une fenêtre ouverte directement (depuis l'Accueil, le Planning…) n'a que la croix. Tirer vers le bas / toucher à côté : inchangé.
   COMMENT : on garde la pile des fenêtres traversées depuis l'ouverture. Une fenêtre = son titre (et si c’est une fiche ou un rendez-vous) ; s’ils
   restent les mêmes, c'est la même fenêtre qui se redessine (pas de flèche en plus). Pour revenir, on rappelle la fonction qui l'avait
   ouverte (feuilleCliente(id), feuilleCaisse()…, données à jour) ; à défaut, on remet la fenêtre telle qu'on l'avait laissée.
   La flèche est une copie exacte du rond de la croix (taille, couleur, hauteur, distance du bord), en miroir : toutes les couleurs
   de l'appli, et elle ne bouge pas quand on fait défiler (croix-bande.js). */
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

  const fc = () => E.querySelector(".feuille .fc");
  const feuille = () => E.querySelector(".feuille");
  const ouvert = () => E.classList.contains("fe");
  const croix = f => f && f.querySelector(":scope>.fe-x:not(.rf-ret)");
  const NOUS = ".rf-ret,.rf-place,.cb-bande";

  /* ---------- qui est à l’écran : son titre ---------- */
  function signe(f) {
    if (!f) return "";
    const h = f.querySelector("h1,h2,h3,.fi-nom");
    const t = (h ? h.textContent : "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (f.querySelector("[data-cs-ong]")) return "Mes prestations|liste";   /* 23/12 : après « Enregistrer » ou « Supprimer », la liste revient sous le nom « Prestations et prix » : c'est la même fenêtre, pas une nouvelle par-dessus la fiche */
    if (f.querySelector(":scope>.fi-sw")) return t + "|fiche";
    /* 16/12 : un rendez-vous = son nom ET son numéro. Avant, deux rendez-vous de la même cliente avaient la même signature :
       Planning → un rendez-vous → son nom → « Ses visites » → une autre visite = « on revient au 1er » → plus de flèche */
    if (f.querySelector(".fiche-t")) { const b = f.querySelector("[data-id]"); return t + "|rdv" + (b ? "#" + b.dataset.id : ""); }
    return t + "|";
  }

  /* ---------- la pile ---------- */
  let PILE = [], ICI = null, RET = false, AVANCE = 0, DOIGT = false;   /* ICI = la fenêtre à l'écran : { sig, appel, noeuds, cls, y } */
  const genre = () => [...E.classList].filter(c => /^(v9-|fe-|md-|c1-)/.test(c)).sort().join(" ");   /* la sorte de fenêtre (verre, page, bas) : une marque posée sur #E */
  const vide = () => { PILE = []; ICI = null; };
  window.__rfOublie = vide;   /* 24/12 : à appeler juste avant ouvre() quand la fenêtre d'avant est FINIE (clientes enregistrées) : la nouvelle la remplace, ‹ n'y ramène pas */
  window.__rfPile = () => ({ pile: PILE.map(p => p.sig + (p.appel ? " [" + p.appel.k + "]" : "")), ici: ICI && ICI.sig });   /* (pour les essais) */
  function regarde() {
    if (!ouvert()) { vide(); return; }
    const f = fc(), x = croix(f); if (!f || !x) return;
    const sig = signe(f), appel = x.__rfAppel || null;
    /* même croix = même fenêtre (un module a seulement changé son titre, ex. « Prestations et prix » → « Mes prestations ») */
    if (ICI && (ICI.x === x || ICI.sig === sig)) { ICI.x = x; ICI.sig = sig; ICI.noeuds = [...f.children]; ICI.cls = feuille().className; ICI.fcl = f.className; ICI.ecl = genre(); if (appel) ICI.appel = appel; return; }
    if (RET) { PILE.pop(); RET = false; }                         /* on vient de toucher ‹ : c'est la fenêtre d'avant */
    else if (AVANCE && ICI && Date.now() - AVANCE < 1500) { PILE.push(ICI); if (PILE.length > 8) PILE = PILE.slice(-8); }   /* une visite touchée dans la fiche : toujours par-dessus */
    else {
      const i = PILE.findIndex(p => p.sig === sig);
      if (i >= 0) PILE = PILE.slice(0, i);                       /* on est revenu sur une fenêtre d'avant (Enregistrer…) */
      else if (ICI) PILE.push(ICI);                              /* une nouvelle fenêtre par-dessus */
      if (PILE.length > 8) PILE = PILE.slice(-8);
    }
    AVANCE = 0;
    ICI = { x, sig, appel, noeuds: [...f.children], cls: feuille().className, fcl: f.className, ecl: genre(), y: 0 };
  }
  /* 16/12 (Marie : « quand je clique sur Ses visites, je veux quand même avoir une flèche de retour ») : une visite touchée dans
     « Ses visites » ouvre TOUJOURS une nouvelle fenêtre par-dessus la fiche, même si c'est le rendez-vous d'où on venait
     (Planning → ce rendez-vous → son nom → cette même visite) : ‹ ramène à la fiche, puis au rendez-vous de départ */
  document.addEventListener("click", e => {
    const v = e.target.closest && e.target.closest(".feuille .fc .fi-lg[data-rdv]");
    if (v && ICI && /\|fiche$/.test(ICI.sig)) AVANCE = Date.now();
  }, true);

  /* les fonctions qui ouvrent une fenêtre : on note sur la croix « qui m'a ouverte, avec quoi », pour pouvoir la rouvrir à jour */
  let prof = 0;
  /* (après le chargement de TOUS les modules : certains remplacent ces fonctions, ex. fiche.js pour feuilleCliente) */
  const enveloppe = () => Object.keys(window).filter(k => typeof window[k] === "function" && (/^feuille[A-Z]/.test(k) || ["mesDispos", "ouvreNouveauRdv", "montreQR"].includes(k)))
  .forEach(k => {
    const vrai = window[k];
    window[k] = function (...args) {
      if (prof) return vrai.apply(this, args);
      const x0 = croix(fc()); prof++;
      let r; try { r = vrai.apply(this, args); } finally { prof--; }
      const note = () => { const x = croix(fc()); if (x && x !== x0 && ouvert() && !x.__rfAppel) x.__rfAppel = { k, args }; };
      note(); if (r && typeof r.then === "function") r.then(note, () => {});
      return r;
    };
  });
  if ((window.__dcl === 0 || document.readyState === "loading")) document.addEventListener("DOMContentLoaded", enveloppe); else enveloppe();

  /* ---------- la flèche ---------- */
  const cible = f => {
    if (!f || !ouvert()) return null;
    if (f.querySelector("[data-retour]")) return "repere";      /* Modifier un rendez-vous (app2.js fermeOuRetour) */
    /* 16/12 : « Nouveau rendez-vous », créneaux dépliés par « Quand » : ‹ les replie d'abord (nouveau-rdv.js __nrReplie) */
    if (window.__nrSousEtape && window.__nrSousEtape()) return "nr";
    return PILE.length ? "pile" : null;
  };
  function pose() {
    regarde();
    const f = fc(); if (!f) return;
    const vieille = f.querySelector(":scope>.rf-ret"), c = cible(f), x = croix(f);
    /* « Nouveau rendez-vous » (nouveau-rdv.js, 09/12 soir) : sa croix est DÉJÀ une flèche de retour en haut à gauche → pas de 2e flèche */
    if (!c || !x || !x.offsetParent || x.classList.contains("fe-retour")) { if (vieille) vieille.remove(); f.querySelectorAll(":scope>.rf-place").forEach(n => n.remove()); return; }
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
    } else {
      /* croix posée par-dessus (fixe ou absolue) : la flèche en miroir */
      imp("position", cx.position); imp("top", cx.top); imp("bottom", cx.bottom); imp("translate", cx.translate);
      imp("left", cx.right); imp("right", "auto"); imp("margin", cx.margin);
    }
    x.after(a);
    place(f, a, x);
    /* « … te doit » : le lien « Retour à sa fiche » en bas fait la même chose que la flèche → caché (« Retour au rendez-vous » reste) */
    f.querySelectorAll('[data-dt="retour"]').forEach(b => { if (/sa fiche/.test(b.textContent) && PILE.length && /\|fiche$/.test(PILE[PILE.length - 1].sig)) b.style.setProperty("display", "none", "important"); });
  }
  /* si un titre ou des initiales sont à gauche, à la hauteur de la flèche, on descend le contenu juste assez pour qu'elle ne soit
     posée sur rien ; quand le titre est au milieu (« Inès te doit »), rien ne bouge */
  function place(f, a, x) {
    const z = feuille(); if (!z || z.scrollTop > 2) return;
    const ar = a.getBoundingClientRect(); let haut = Infinity;
    f.querySelectorAll("*").forEach(n => {
      if (n === a || n === x || a.contains(n) || x.contains(n) || n.closest(".rf-place,.cb-bande")) return;
      /* 15/12 : un titre qui porte son propre texte compte, même avec un bouton dedans (fiche d'une cliente : « Clara Girard » + le crayon ;
         avant, il était sauté et la flèche se posait sur la 1re lettre du nom) */
      if (n.querySelector("*:not(br,b,i,em,small,span)") && ![...n.childNodes].some(c => c.nodeType === 3 && c.nodeValue.trim())) return;
      const r = n.getBoundingClientRect(); if (!r.width || !r.height || getComputedStyle(n).visibility === "hidden") return;
      if (r.left < ar.right + 6 && r.right > ar.left && r.top < ar.bottom + 4 && r.bottom > ar.top) haut = Math.min(haut, r.top);
    });
    if (haut === Infinity) return;
    const s = document.createElement("div"); s.className = "rf-place"; s.setAttribute("aria-hidden", "true");
    s.style.cssText = `display:block;height:${Math.ceil(ar.bottom + 8 - haut)}px;grid-column:1/-1;order:1;pointer-events:none`;
    a.after(s);
  }
  const plusTard = () => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(pose)));
  window.__rfPose = pose;   /* 20/12 : fenetre-douce.js la pose tout de suite quand une fenêtre en remplace une autre (plus de saut) */

  document.addEventListener("scroll", e => { if (ICI && e.target === feuille() && signe(fc()) === ICI.sig) ICI.y = e.target.scrollTop; }, true);
  new MutationObserver(ms => {
    if (!ouvert()) { vide(); return; }
    const nous = ms.every(m => m.type === "childList" && [...m.addedNodes, ...m.removedNodes].every(n => n.matches && n.matches(NOUS)));
    if (nous) return;
    regarde(); plusTard();
  }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* ---------- revenir ---------- */
  const glisse = () => { const f = fc(); if (!DOIGT && f && f.animate && !calme.matches) f.animate([{ transform: "translateX(-28px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" }); };
  /* la fenêtre arrive parfois en deux temps (les cartes de la fiche, puis ses rendez-vous) : on la remet à sa place dès qu'elle a grandi
     (même méthode que fiche.js « rattrape »), et on arrête dès que le doigt touche */
  function aSaPlace(z, y) {
    z.scrollTop = y; const f = fc(); if (!window.ResizeObserver || !f || z.scrollTop >= y - 1) return; let fini = false;
    const stop = () => { fini = true; ro.disconnect(); z.removeEventListener("touchstart", stop); };
    const ro = new ResizeObserver(() => { if (fini) return; z.scrollTop = y; z.dispatchEvent(new Event("scroll")); if (z.scrollTop >= y - 1) stop(); });
    ro.observe(f); z.addEventListener("touchstart", stop, { passive: true }); setTimeout(stop, 900);
  }
  const quitteCase = () => { const a = document.activeElement; if (a && a.closest && a.closest(".feuille") && a.blur) a.blur(); };
  function revient() {
    const p = PILE[PILE.length - 1]; if (!p) return;
    RET = true; let fait = false;
    if (p.appel && typeof window[p.appel.k] === "function") {
      try { window[p.appel.k](...p.appel.args); fait = ouvert() && signe(fc()) === p.sig; } catch (e) { console.error(e); }
      const x = ouvert() && croix(fc()); if (!fait && x && x.__rfAppel && x.__rfAppel.k === p.appel.k) fait = true;   /* rouverte, à jour (le titre a pu changer) */
    }
    if (!fait) {                                                   /* sans fonction : la fenêtre telle qu'on l'avait laissée */
      const f = fc(), z = feuille(); if (!f || !z) return;
      f.replaceChildren(...p.noeuds.filter(n => !n.matches || !n.matches(".rf-ret,.rf-place"))); z.className = p.cls; if (p.fcl) f.className = p.fcl;   /* 16/12 : la boîte reprend aussi ses marques */
    }
    regarde();
    const z = feuille(); if (z && p.y) aSaPlace(z, p.y);
    if (ICI) ICI.y = p.y;
    glisse(); plusTard();
  }

  /* window, en capture, et ce fichier est chargé juste après app2.js : passe AVANT les autres (fix-reglages.js, fiche.js… qui renvoient la croix vers la fenêtre d’avant) */
  let PASSE = false;
  window.addEventListener("click", e => {
    if (PASSE) return;
    const t = e.target.closest && e.target.closest(".feuille .fc>.fe-x"); if (!t) return;
    const f = fc(), c = cible(f);
    /* la flèche de « Nouveau rendez-vous » : ouverte depuis une autre fenêtre, elle y ramène (sinon nouveau-rdv.js la ferme) */
    if (t.classList.contains("fe-retour")) { if (c === "pile") { e.stopPropagation(); e.preventDefault(); quitteCase(); revient(); } return; }
    if (!c || !f.querySelector(":scope>.rf-ret")) return;
    e.stopPropagation(); e.preventDefault(); quitteCase();
    if (!t.classList.contains("rf-ret")) { vide(); return ferme(); }          /* × : tout fermer */
    retour(c);
  }, true);

  /* ‹ : la fenêtre d'avant (la flèche ET le pouce qui glisse vers la droite passent ici) */
  function retour(c) {
    const f = fc();
    if (c === "repere") { fermeOuRetour(); glisse(); return; }               /* ‹ : la fenêtre d'avant */
    if (c === "nr") { if (window.__nrReplie()) { glisse(); plusTard(); } return; }   /* ‹ : replie les créneaux, retour au résumé */
    /* une prestation ou une option (fix-reglages.js R-27) : sa propre croix revient déjà à la liste, et demande
       « Quitter sans enregistrer ? » si elle a écrit quelque chose → la flèche fait exactement ça */
    if (f.querySelector('[data-cs-ok="presta"]')) {
      const p = PILE[PILE.length - 1], s0 = signe(f);
      RET = true; PASSE = true; try { croix(f).click(); } finally { PASSE = false; }
      if (p && ouvert() && signe(fc()) !== s0) [":scope>h3", ":scope>.sous"].forEach(q => {      /* elle retrouve le titre qu'elle avait (« Mes prestations »), il ne change pas sous ses yeux */
        const n = fc().querySelector(q), v = p.noeuds.find(m => m.matches && m.matches(q.slice(7))); if (n && v && !n.children.length) n.textContent = v.textContent; });
      if (p && p.y && ouvert() && signe(fc()) !== s0) aSaPlace(feuille(), p.y);   /* 23/12 : la liste revient là où elle l'avait laissée, pas tout en haut */
      return; }
    revient();
  }

  /* 23/12 (Marie : « dans semi-renforcé, quand je fais le geste avec le pouce de gauche à droite, ça devrait faire un retour ») :
     le geste lui-même est dans gestes-iphone.js ; ici on lui dit s'il y a une fenêtre d'avant, à quoi elle ressemble, et comment y revenir.
     null = pas de fenêtre d'avant : le geste ferme, comme avant. */
  window.__rfGeste = () => {
    const f = fc(), c = cible(f), x = croix(f); if (!c || !x) return null;
    if (!f.querySelector(":scope>.rf-ret") && !x.classList.contains("fe-retour")) return null;
    /* rien ne part sur le côté : elle a écrit quelque chose (la question se pose dans la fenêtre), ou ce sont les créneaux qui se replient */
    const reste = c === "nr" || !!(window.__fxPrestaChange && window.__fxPrestaChange());
    return { reste, copie: () => copie(PILE[PILE.length - 1]),
      va: () => { quitteCase(); DOIGT = window.__rfDoigt = !reste; try { if (c === "nr") { if (window.__nrReplie()) { glisse(); plusTard(); } } else retour(c); } finally { setTimeout(() => { DOIGT = window.__rfDoigt = false; }, 60); } } };
  };
  /* de partout sur la fiche d'une prestation ou d'une option (ailleurs : depuis le bord gauche). Pas sur ce qui glisse déjà de côté, ni sur la case où elle écrit. */
  window.__rfPartout = t => {
    const f = fc(); if (!f || !f.contains(t) || !f.querySelector('[data-cs-ok="presta"]') || !cible(f)) return false;
    for (let n = t; n && n !== f; n = n.parentElement) {
      if (n === document.activeElement && n.matches("input,textarea,select")) return false;
      const s = getComputedStyle(n);
      if (n.matches("input[type=range]") || s.touchAction === "none" || (/auto|scroll/.test(s.overflowX) && n.scrollWidth > n.clientWidth + 1)) return false;
    }
    return true;
  };
  /* la fenêtre d'avant, en image, posée dessous pendant le geste */
  function copie(p) {
    const z = feuille(); if (!p || !z || p.ecl !== genre()) return null;
    const c = z.cloneNode(false), g = fc().cloneNode(false);
    c.className = p.cls; if (p.fcl) g.className = p.fcl;
    p.noeuds.forEach(n => g.appendChild(n.cloneNode(true))); c.appendChild(g);
    c.querySelectorAll("[id]").forEach(n => n.removeAttribute("id")); c.removeAttribute("id");
    c.classList.add("rf-copie"); c.inert = true; c.setAttribute("aria-hidden", "true");
    [["animation", "none"], ["transition", "none"], ["pointer-events", "none"], ["z-index", "81"]].forEach(([k, v]) => c.style.setProperty(k, v, "important"));
    z.after(c); c.scrollTop = p.y || 0; return c;
  }
})();
