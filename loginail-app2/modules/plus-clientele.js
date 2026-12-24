/* ===== 11/12 (Marie : « le plus pour la nouvelle fiche, quand tu es dans la clientèle, tu peux plutôt le mettre en bas à droite,
   exactement comme le plus du nouveau rendez-vous, au même endroit. Et il faut qu'il s'ouvre pareil ») =====
   Clientèle : le « + » du haut (data-a="cli-nouv") est caché ; un rond « + » se pose en bas à droite, à la place exacte du « + » du Planning
   (même classe .v-fab : même taille, même couleur, même ligne, vitre-bas.js). « Nouvelle fiche » grandit depuis ce rond et y retourne
   en se fermant (vitre-bas.js ouvre depuis tout #E>.v-fab). Caché sur l'écran « Liste d'attente » (là, le bouton est « Mettre en attente »).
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
    p.focus({ preventScroll: true });
    queueMicrotask(() => { if (p.isConnected && document.activeElement !== p && !p.value) p.focus({ preventScroll: true }); });
  });
})();
