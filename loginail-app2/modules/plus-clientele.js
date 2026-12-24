/* ===== 11/12 (Marie : « le plus pour la nouvelle fiche, quand tu es dans la clientèle, tu peux plutôt le mettre en bas à droite,
   exactement comme le plus du nouveau rendez-vous, au même endroit. Et il faut qu'il s'ouvre pareil ») =====
   Clientèle : le « + » du haut (data-a="cli-nouv") est caché ; un rond « + » se pose en bas à droite, à la place exacte du « + » du Planning
   (même classe .v-fab : même taille, même couleur, même ligne, vitre-bas.js). « Nouvelle fiche » monte du bas, comme « Nouveau rendez-vous »
   (24/12, D484 : vitre-bas.js, tout #E>.v-fab). Caché sur l'écran « Liste d'attente » (là, le bouton est « Mettre en attente »).
   À charger APRÈS vitre-bas.js. */
(function () {
  if (typeof E === "undefined" || !E || typeof rendu !== "function") return;
  const st = document.createElement("style");
  st.textContent = `html.v9 body #E .vue[data-p="cl"] .v-ronds>[data-a="cli-nouv"]{display:none!important}
/* 24/12 : la marge invisible du « + » (5 px) s'arrête au bord du rond à droite : sur un petit iPhone, elle prenait l'appui des lettres V, W, X */
html body #E>.v-fab-cl::before{right:0!important}`;
  document.head.appendChild(st);
  let B = null;
  const pose = () => {
    if (!E.querySelector(".ong")) return;
    if (!B || !B.isConnected) {
      B = document.createElement("button"); B.className = "v-fab v-fab-cl"; B.dataset.a = "cli-nouv"; B.setAttribute("aria-label", "Ajouter une fiche");
      B.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
      E.appendChild(B); }
    B.hidden = S.onglet !== "cl" || !!(window.__attPro && __attPro.ecranOuvert());
  };
  const r0 = rendu;
  rendu = function () { r0.apply(this, arguments); try { pose(); } catch (e) { console.warn(e); } };
  pose();
  /* 20/12 (Marie : « quand j'appuie sur plus pour créer une nouvelle fiche, il faut que directement j'aie le clavier qui s'ouvre dans prénom obligatoire ») :
     le curseur va dans « Prénom » PENDANT le toucher (sinon l'iPhone refuse d'ouvrir le clavier), comme le « + » du Planning (15/12).
     Écouté sur document, donc APRÈS l'ouverture (app2.js écoute sur E) et après le rangement des cases (aide.js, v9-ecrans.js…
     déplacent « Prénom » dans d'autres boîtes : un champ déplacé perd le curseur, d'où ce passage après eux).
     Le rangement se fait en 2 temps : v9-ecrans.js (une image plus tard, requestAnimationFrame) puis aide.js (Prénom et Nom sur une ligne,
     qui redéplace « Prénom »). On les fait TOUS LES DEUX tout de suite (__v9Modif, comme pour « Téléphone » le 07/12, puis __duoNom),
     sinon le curseur, posé puis déplacé, repartait aussitôt. Filet : si un rangement le déplace encore pendant le toucher, on le repose.
     Vaut pour tous les « Ajouter une fiche » (le rond en bas, « Ajouter ma première cliente »…), jamais pour « Modifier ». */
  const range = () => { try { if (window.__v9Modif) __v9Modif(); if (window.__duoNom) __duoNom(); } catch (x) { console.warn(x); } };
  document.addEventListener("click", e => {
    const a = e.target && e.target.closest && e.target.closest('[data-a="cli-nouv"]'); if (!a) return;
    const ok = E.querySelector('.feuille .fc [data-a="cli-ok"]'); if (!ok || ok.dataset.id) return;
    range();
    const p = E.querySelector(".feuille .fc #c-p"); if (!p || p.value) return;
    poseCurseur(p);
  });
  /* 24/12 (D484) : la fenêtre monte du bas ; un curseur posé dans « Prénom » pendant qu'elle monte se dessinait au mauvais endroit sur l'iPhone
     (vu par Marie le même jour dans « Nouveau rendez-vous »). Même méthode que nouveau-rdv.js : une case invisible, posée là où « Prénom » va arriver,
     ouvre le clavier PENDANT le toucher ; la fenêtre arrivée, le curseur passe dans la vraie case, avec les lettres déjà tapées. */
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  let RELAIS = null;
  function poseCurseur(p) {
    if (RELAIS) { RELAIS.remove(); RELAIS = null; }
    const f = E.querySelector(".feuille");
    if (doux.matches) { p.focus({ preventScroll: true }); return; }
    const decale = () => { try { return new DOMMatrixReadOnly(getComputedStyle(f).transform).m42 || 0; } catch (x) { return 0; } };
    const r = p.getBoundingClientRect(), e = E.getBoundingClientRect(), z = (e.width / E.offsetWidth) || 1, px = p.cloneNode(false);
    px.removeAttribute("id"); px.removeAttribute("placeholder"); px.tabIndex = -1; px.setAttribute("aria-label", "Prénom");
    px.style.cssText = `position:absolute;z-index:59;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;color:transparent;caret-color:transparent;opacity:0;pointer-events:none;outline:0;font-size:16px;left:${(r.left - e.left) / z}px;top:${(r.top - e.top) / z - decale()}px;width:${r.width / z}px;height:${r.height / z}px`;
    E.appendChild(px); RELAIS = px; px.focus({ preventScroll: true });
    const t0 = performance.now(); let y0 = null, fixe = 0;
    const suit = () => {
      if (RELAIS !== px) return;
      const la = document.activeElement === px, ouverte = E.classList.contains("fe"), y = f.getBoundingClientRect().top;
      fixe = y === y0 && Math.abs(decale()) < .5 ? fixe + 1 : 0; y0 = y;   /* arrivée = en place ET immobile 3 images de suite */
      if (la && ouverte && ((window.__feuilleTenue && __feuilleTenue()) || (fixe < 3 && performance.now() - t0 < 4000))) { requestAnimationFrame(suit); return; }
      RELAIS = null; const c = ouverte && E.querySelector(".feuille .fc #c-p");
      if (la && c) { if (px.value) { c.value += px.value; c.dispatchEvent(new Event("input", { bubbles: true })); }
        c.focus({ preventScroll: true }); const n = c.value.length; try { c.setSelectionRange(n, n); } catch (x) {} }
      else if (la) px.blur();   /* fermée en route : le clavier s'en va */
      px.remove(); };
    requestAnimationFrame(suit);
  }
})();
