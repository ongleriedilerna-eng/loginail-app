/* ===== 20/12 (Marie : « quand j'ai appuyé sur Déplacer, la flèche retour et la croix de la fiche ont fait un rebond chelou. Pareil la fiche aussi ») =====
   Cause (mesurée image par image, moteur Safari 393) : quand une fenêtre en remplace une autre (fiche du rendez-vous → « Déplacer le rendez-vous »,
   et toute fenêtre ouverte depuis une autre), le nouveau contenu arrivait d'un coup, puis 3 programmes le retouchaient chacun à leur tour :
     image 1 : la fenêtre prend sa nouvelle hauteur (saut de 16 px) ;
     2 images plus tard : la croix se « tient » en haut (croix-bande.js) → elle redescend de 14 px ;
     3 images plus tard : la flèche ‹ arrive (fleche-retour.js) et pousse le titre → la fenêtre remonte encore de 38 px.
   = 4 sauts en 1/4 de seconde : la croix monte, redescend, remonte ; la flèche arrive en retard ; la fenêtre tressaute.
   MAINTENANT : dès que le contenu change (avant que l'écran ne se dessine), la croix et la flèche sont posées tout de suite, à leur place finale ;
   puis la fenêtre passe EN DOUCEUR de son ancienne hauteur à la nouvelle (le haut glisse, la croix et la flèche glissent avec lui),
   et le nouveau contenu apparaît en fondu très court. Une seule fois, un seul mouvement.
   Vaut pour TOUTES les fenêtres qui en remplacent une autre. Pas à la 1re ouverture (elle monte du bas comme avant), pas pendant que le doigt tire
   la fenêtre. « Réduire les animations » : tout est posé tout de suite, sans glisser. ===== */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  const DUREE = 300, COURBE = "cubic-bezier(.32,.72,0,1)";   /* courbe des fenêtres de l'iPhone (compétence apple-design) */
  const feuille = () => E.querySelector(".feuille");
  let CONT = null;   /* le mouvement inverse donné au contenu pendant que la fenêtre glisse : { kf, opts, a (l'animation de la fenêtre), h1, monte } */
  let H = 0, ANIM = null;
  /* pendant qu'elle monte, le contenu (déjà à sa place finale) ne doit pas dépasser au-dessus du bord de la fenêtre : on le coupe au bord */
  let COUPE = null;
  const libere = () => { if (COUPE) { COUPE.style.removeProperty("clip-path"); COUPE = null; } };   /* H : la hauteur de la fenêtre à la dernière image dessinée */
  const ouverte = () => E.classList.contains("fe");
  /* on retient la hauteur à chaque image où elle change (fenêtre ouverte et posée) */
  const ro = window.ResizeObserver && new ResizeObserver(() => { const f = feuille(); if (!f) return;
    if (ANIM && CONT && CONT.monte && ANIM === CONT.a) return encore(f);
    if (ANIM) return; H = ouverte() ? f.getBoundingClientRect().height : 0; });
  /* la fenêtre grandit ENCORE pendant qu'elle monte (la fiche d'un rendez-vous se remplit en 2 fois au retour ‹) : sans rien faire, ce morceau
     sautait d'un coup. On garde son haut à la même place sur cette image, puis elle finit de monter en douceur. */
  function encore(f) {
    const nh = f.getBoundingClientRect().height, plus = nh - CONT.h1; if (Math.abs(plus) <= 1) return;
    const m = getComputedStyle(f).transform, off = m && m !== "none" ? new DOMMatrixReadOnly(m).m42 : 0;
    const a = f.animate([{ transform: `translateY(${Math.max(0, off + plus)}px)` }, { transform: "none" }], { duration: DUREE, easing: COURBE });
    try { CONT.a.cancel(); } catch (e) {}
    /* le contenu : il repart de là où il est sur cette image (même part du chemin que la fenêtre), et finit en même temps qu'elle :
       il ne bouge que de ce qui a été ajouté, en douceur */
    /* rien n'est encore affiché (elle a grandi avant la 1re image) : le contenu se pose directement à sa nouvelle place finale */
    const neuf = CONT.a.pending || !(CONT.a.currentTime > 0);
    const q = CONT.off0 ? off / CONT.off0 : 0, dx = CONT.dx0 * q, dy = neuf ? -Math.max(0, off + plus) : CONT.dy0 * q;
    CONT.kf = [{ translate: `${dx}px ${dy}px` }, { translate: "0px 0px" }]; CONT.dx0 = dx; CONT.dy0 = dy; CONT.off0 = Math.max(0, off + plus);
    ANIM = a; CONT.a = a; CONT.h1 = nh;
    const vieux = CONT.list || []; CONT.list = [];
    vieux.forEach(x => { const n = x.effect && x.effect.target; try { x.cancel(); } catch (e) {} if (n && n.isConnected) cale(n, CONT); });
    const fin = () => { if (ANIM === a) { ANIM = null; CONT = null; libere(); H = f.getBoundingClientRect().height; } }; a.finished.then(fin, fin);
  }
  const suit = () => { const f = feuille(); if (f && ro) ro.observe(f); };
  /* la croix d'une fenêtre est remplacée = une nouvelle fenêtre (ouvre() d'app2.js) ; une fenêtre qui se redessine en gardant sa croix : rien */
  const nouvelle = ms => ms.some(m => m.type === "childList" && m.target.classList && m.target.classList.contains("fc")
    && [...m.addedNodes].some(n => n.classList && n.classList.contains("fe-x") && !n.classList.contains("rf-ret")));
  /* ouverte AVANT ce changement : la 1re valeur de la classe de #E dans ce lot (certaines fenêtres se ferment puis se rouvrent dans le même instant :
     à l'écran, elle n'a jamais été fermée) */
  const ouvrait = ms => { const m = ms.find(m => m.type === "attributes" && m.target === E); return m ? /(^|\s)fe(\s|$)/.test(m.oldValue || "") : true; };
  /* la flèche ‹ fait revenir la fenêtre d'avant en la glissant de la gauche (fleche-retour.js) : on garde ce glissé, mais sur le contenu seulement */
  const glisseRetour = a => { try { const k = a.effect.getKeyframes(); return /translateX\(-28px\)/.test(k[0] && k[0].transform || ""); } catch (e) { return false; } };
  const ICI = n => n.nodeType === 1 && !n.matches(".fe-x,.rf-ret,.rf-place");
  /* les morceaux qui se dessinent : une boîte « display:contents » (le haut de la fiche d'un rendez-vous, .fiche-t) ne se dessine pas elle-même,
     un mouvement posé sur elle ne fait rien → on descend jusqu'à ce qu'elle contient */
  const morceaux = L => L.flatMap(n => !ICI(n) ? [] : getComputedStyle(n).display === "contents" ? morceaux([...n.children]) : [n]);
  /* même instant que la fenêtre : la nouvelle animation démarre exactement quand celle de la fenêtre a démarré */
  const cale = (n, C) => { const x = n.animate(C.kf, C.opts); (C.list = C.list || []).push(x); const go = () => { if (C.a.startTime != null) x.startTime = C.a.startTime; };
    if (C.a.startTime != null) go(); else C.a.ready.then(go, () => {}); };
  new MutationObserver(ms => {
    /* la fiche d'un rendez-vous se redessine une 2e fois juste après être revenue (‹) : ses nouveaux morceaux reçoivent le même mouvement inverse,
       calé au même instant, sinon ils glissaient avec le bord (le nom passait par-dessus les boutons) */
    if (ouverte() && CONT && ANIM === CONT.a && !nouvelle(ms)) ms.forEach(m => { if (m.type === "childList" && m.target.classList && m.target.classList.contains("fc")) morceaux([...m.addedNodes]).forEach(n => cale(n, CONT)); });
    if (!ouverte() || !nouvelle(ms)) return;
    const f = feuille(); if (!f) return;
    const h0 = H, avant = ouvrait(ms) && h0 > 0;
    /* le glissé du retour était posé sur toute la fenêtre (croix comprise) : la croix glissait, puis sautait de 12 px une fois arrivée.
       On l'enlève, la croix et la flèche se posent, et seul le contenu glisse (plus bas). */
    const fc0 = f.querySelector(":scope>.fc"), retour = fc0 && fc0.getAnimations ? fc0.getAnimations().filter(glisseRetour) : [];
    retour.forEach(a => a.cancel());
    /* 1 · croix et flèche à leur place finale, tout de suite */
    try { window.__cbTient && window.__cbTient(f); } catch (e) {}
    try { window.__rfPose && window.__rfPose(); } catch (e) {}
    const h1 = f.getBoundingClientRect().height;
    H = h1;
    if (!avant || calme.matches || !f.animate || window.__rfDoigt) return;   /* 23/12 : revenue avec le pouce, elle est déjà à sa place */
    if (getComputedStyle(f).transform !== "none" && getComputedStyle(f).transform !== "") return;   /* elle monte encore, ou le doigt la tire */
    /* 2 · la fenêtre glisse de l'ancienne hauteur à la nouvelle (le haut bouge, le bas reste collé en bas).
       Pas avec « height » : plusieurs fenêtres ont leur hauteur verrouillée (!important, ex. la fiche d'un rendez-vous), une animation n'y peut rien.
       Plus grande : elle part un peu plus bas et remonte (transform) ; plus petite : elle garde d'abord son ancienne hauteur (min-height, jamais verrouillée). */
    if (ANIM) { try { ANIM.cancel(); } catch (e) {} ANIM = null; }
    libere();
    const d = Math.abs(h1 - h0) > 1 ? h0 - h1 : 0;
    if (d) {
      const a = f.animate(d < 0 ? [{ transform: `translateY(${-d}px)` }, { transform: "none" }] : [{ minHeight: h0 + "px" }, { minHeight: h1 + "px" }], { duration: DUREE, easing: COURBE });
      ANIM = a; const fin = () => { if (ANIM === a) { ANIM = null; libere(); H = f.getBoundingClientRect().height; } };
      a.finished.then(fin, fin);
    }
    /* 3 · le nouveau contenu apparaît en fondu court, DIRECTEMENT À SA PLACE FINALE : seuls le bord de la fenêtre, la croix et la flèche glissent.
       20/12 (Marie : « l'écriture Déplacer, elle fait un petit bond, non ? ») : avant, le titre s'allumait en haut puis descendait de ~100 px avec le bord.
       Le contenu reçoit le mouvement inverse de la fenêtre (même durée, même courbe) : sur l'écran, il ne bouge pas d'un pixel.
       Avec « translate » et pas « transform » : le haut de la fiche d'un rendez-vous a son « transform » verrouillé (!important). */
    const fc = f.querySelector(":scope>.fc");
    if (fc && d < 0 && ANIM) { COUPE = fc; fc.style.setProperty("clip-path", `inset(${-(parseFloat(getComputedStyle(f).paddingTop) || 0)}px -200px -4000px -200px)`); }
    const dx = retour.length ? "-28px" : "0px";
    CONT = d && ANIM ? { kf: [{ translate: `${dx} ${d}px` }, { translate: "0px 0px" }], opts: { duration: DUREE, easing: COURBE, composite: "add" }, a: ANIM, h1, monte: d < 0, dx0: retour.length ? -28 : 0, dy0: d, off0: -d } : null;
    if (fc) morceaux([...fc.children]).forEach(n => {
      if (CONT) cale(n, CONT);
      else if (retour.length) n.animate([{ translate: "-28px 0px" }, { translate: "0px 0px" }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)", composite: "add" });
      n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: retour.length ? 240 : 180, easing: "ease-out" }); });
  }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  /* le doigt attrape la fenêtre pendant qu'elle glisse (feuille-pouce.js) : le glissé se termine tout de suite, c'est le pouce qui a la main
     (sinon les deux se battaient et la fenêtre partait au lieu de revenir) */
  const lache = e => { if (!ANIM || !e.target.closest || !e.target.closest("#E .feuille")) return;
    const f = feuille(), L = CONT && CONT.list ? CONT.list : [];
    try { ANIM.finish(); } catch (x) {} L.forEach(x => { try { x.finish(); } catch (y) {} });
    if (f) f.querySelectorAll(":scope>.fc>*").forEach(n => n.getAnimations().forEach(x => { try { x.finish(); } catch (y) {} }));
    ANIM = null; CONT = null; libere(); if (f) H = f.getBoundingClientRect().height; };
  ["touchstart", "mousedown"].forEach(k => window.addEventListener(k, lache, { capture: true, passive: true }));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", suit); else suit();
  setTimeout(suit, 1500);
})();
