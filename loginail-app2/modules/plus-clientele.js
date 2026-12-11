/* ===== 11/12 (Marie : « le plus pour la nouvelle fiche, quand tu es dans la clientèle, tu peux plutôt le mettre en bas à droite,
   exactement comme le plus du nouveau rendez-vous, au même endroit. Et il faut qu'il s'ouvre pareil ») =====
   Clientèle : le « + » du haut (data-a="cli-nouv") est caché ; un rond « + » se pose en bas à droite, à la place exacte du « + » du Planning
   (même classe .v-fab : même taille, même couleur, même ligne, vitre-bas.js). « Nouvelle fiche » grandit depuis ce rond et y retourne
   en se fermant (vitre-bas.js ouvre depuis tout #E>.v-fab). Caché sur l'écran « Liste d'attente » (là, le bouton est « Mettre en attente »).
   À charger APRÈS vitre-bas.js. */
(function () {
  if (typeof E === "undefined" || !E || typeof rendu !== "function") return;
  const st = document.createElement("style");
  st.textContent = `html.v9 body #E .vue[data-p="cl"] .v-ronds>[data-a="cli-nouv"]{display:none!important}`;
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
})();
