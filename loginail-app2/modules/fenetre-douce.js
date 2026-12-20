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
  let H = 0, ANIM = null;                                     /* H : la hauteur de la fenêtre à la dernière image dessinée */
  const ouverte = () => E.classList.contains("fe");
  /* on retient la hauteur à chaque image où elle change (fenêtre ouverte et posée) */
  const ro = window.ResizeObserver && new ResizeObserver(() => { const f = feuille(); if (!f || ANIM) return; H = ouverte() ? f.getBoundingClientRect().height : 0; });
  const suit = () => { const f = feuille(); if (f && ro) ro.observe(f); };
  /* la croix d'une fenêtre est remplacée = une nouvelle fenêtre (ouvre() d'app2.js) ; une fenêtre qui se redessine en gardant sa croix : rien */
  const nouvelle = ms => ms.some(m => m.type === "childList" && m.target.classList && m.target.classList.contains("fc")
    && [...m.addedNodes].some(n => n.classList && n.classList.contains("fe-x") && !n.classList.contains("rf-ret")));
  /* ouverte AVANT ce changement : la 1re valeur de la classe de #E dans ce lot (certaines fenêtres se ferment puis se rouvrent dans le même instant :
     à l'écran, elle n'a jamais été fermée) */
  const ouvrait = ms => { const m = ms.find(m => m.type === "attributes" && m.target === E); return m ? /(^|\s)fe(\s|$)/.test(m.oldValue || "") : true; };
  /* la flèche ‹ fait revenir la fenêtre d'avant en la glissant de la gauche (fleche-retour.js) : on garde ce glissé, mais sur le contenu seulement */
  const glisseRetour = a => { try { const k = a.effect.getKeyframes(); return /translateX\(-28px\)/.test(k[0] && k[0].transform || ""); } catch (e) { return false; } };
  new MutationObserver(ms => {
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
    if (!avant || calme.matches || !f.animate) return;
    if (getComputedStyle(f).transform !== "none" && getComputedStyle(f).transform !== "") return;   /* elle monte encore, ou le doigt la tire */
    /* 2 · la fenêtre glisse de l'ancienne hauteur à la nouvelle (le haut bouge, le bas reste collé en bas).
       Pas avec « height » : plusieurs fenêtres ont leur hauteur verrouillée (!important, ex. la fiche d'un rendez-vous), une animation n'y peut rien.
       Plus grande : elle part un peu plus bas et remonte (transform) ; plus petite : elle garde d'abord son ancienne hauteur (min-height, jamais verrouillée). */
    if (ANIM) { try { ANIM.cancel(); } catch (e) {} ANIM = null; }
    if (Math.abs(h1 - h0) > 1) {
      const a = f.animate(h1 > h0 ? [{ transform: `translateY(${h1 - h0}px)` }, { transform: "none" }] : [{ minHeight: h0 + "px" }, { minHeight: h1 + "px" }], { duration: DUREE, easing: COURBE });
      ANIM = a; const fin = () => { if (ANIM === a) { ANIM = null; H = f.getBoundingClientRect().height; } };
      a.finished.then(fin, fin);
    }
    /* 3 · le nouveau contenu en fondu court ; la croix et la flèche restent nettes (elles sont déjà à leur place) */
    const fc = f.querySelector(":scope>.fc");
    if (fc) [...fc.children].forEach(n => { if (n.matches(".fe-x,.rf-ret,.rf-place")) return;
      n.animate(retour.length ? [{ transform: "translateX(-28px)", opacity: 0 }, { transform: "none", opacity: 1 }] : [{ opacity: 0 }, { opacity: 1 }],
        retour.length ? { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" } : { duration: 180, easing: "ease-out" }); });
  }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", suit); else suit();
  setTimeout(suit, 1500);
})();
