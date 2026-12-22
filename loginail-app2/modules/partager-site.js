/* ===== 05/12 (Marie : « le rond du haut pour partager ne sert à rien, mets Partager à côté de Voir : un rond Voir et un rond Partager ») =====
   Mon site : plus de rond « partager » en haut à droite. Sous la photo du site, deux ronds, le mot dessous : Voir et Partager
   (version A choisie par Marie le 05/12).
   Partager = le vrai menu de partage de l'iPhone (Instagram, WhatsApp, Messages…) : relais vers [data-v-partage] (vernis.js),
   qui passe d'abord par « Avant de partager » (avant-partage.js) ; sans iPhone, le lien est copié.
   19/12 (Marie : « le bouton Voir et Partager, ils sont pas sur la même ligne que les autres, mets-le sur la même ligne ») :
   les 2 ronds remontent en haut à droite, sur la ligne des ronds des autres écrans (Accueil, Planning, Clientèle) :
   ronds blancs de 40 px, séparés, sans mot dessous (comme les autres) ; le vieux rond « partager » (data-a="bio") reste caché. */
(function () {
  const OEIL = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ENVOI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>';
  const SI = 'html.v9 body #E .vue[data-p="si"]';
  const st = document.createElement("style");
  st.textContent = `
/* le vieux rond du haut (partager seul) reste caché ; à sa place, Voir et Partager (19/12) ; l'ancien « Voir » sous la photo aussi caché */
${SI} .v-haut .v-ronds>[data-a="bio"]{display:none!important}
${SI} .v-apercu .vf-voir{display:none!important}
/* sous la photo, le nom du salon et son adresse prennent toute la largeur (plus de ronds à côté) */
html.v9 body #E#E .vue[data-p="si"].vf-si .v-apercu :is(.v-nomsite,.v-bas){right:4px!important}
/* les 2 ronds prennent le style des ronds du haut des autres écrans (v9-ecrans.js : v9-bulle, 40 px, blancs) */
${SI} .v-haut .v-ronds>[data-ps]{-webkit-tap-highlight-color:transparent}`;
  document.head.appendChild(st);

  /* 22/12 (Marie : « quand je suis dans Mon site, ça saute ») : les 2 ronds arrivaient en 40 px, puis passaient à 44 px une image plus tard
     et poussaient toute la page de 4 points. Ils sont posés avant que l'écran s'affiche, tout de suite à leur taille finale (v9-bulle). */
  const pose = () => {
    const v = document.querySelector('#E>.vue.on[data-p="si"]'); if (!v) return;
    const r = v.querySelector(".v-haut .v-ronds"); if (!r || r.querySelector("[data-ps]")) return;
    r.insertAdjacentHTML("beforeend", `<button type="button" class="v-rondb v9-bulle" data-ps="voir" aria-label="Voir mon site">${OEIL}</button><button type="button" class="v-rondb v9-bulle" data-ps="partage" aria-label="Partager mon site">${ENVOI}</button>`);
  };
  new MutationObserver(pose).observe(document.documentElement, { childList: true, subtree: true });
  /* « Voir » = ce que faisait l'ancien bouton Voir (le site en grand) ; le toucher ne descend pas jusqu'à la photo */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('.vue[data-p="si"] .v-ronds>[data-ps]'); if (!b) return;
    e.stopPropagation();
    if (b.dataset.ps === "voir") { const vo = b.closest(".vue").querySelector(".v-apercu .vf-voir"); if (vo) vo.click(); return; }
    /* Partager : on touche le partage de vernis.js dans le même geste (sinon l'iPhone refuse d'ouvrir le menu de partage) ;
       fix-reglages.js cache tout [data-v-partage] posé sur la photo, d'où ce relais */
    const r = document.createElement("button"); r.hidden = true; r.setAttribute("data-v-partage", "1");
    (document.getElementById("E") || document.body).appendChild(r);
    try { r.click(); } finally { r.remove(); }
  }, true);
})();
