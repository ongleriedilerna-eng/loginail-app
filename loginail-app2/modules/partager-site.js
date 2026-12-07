/* ===== 05/12 (Marie : « le rond du haut pour partager ne sert à rien, mets Partager à côté de Voir : un rond Voir et un rond Partager ») =====
   Mon site : plus de rond « partager » en haut à droite. Sur la photo du site, deux ronds en verre, le mot dessous : Voir et Partager
   (version A choisie par Marie le 05/12).
   Partager = le vrai menu de partage de l'iPhone (Instagram, WhatsApp, Messages…) : relais vers [data-v-partage] (vernis.js),
   qui passe d'abord par « Avant de partager » (avant-partage.js) ; sans iPhone, le lien est copié. */
(function () {
  const OEIL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ENVOI = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>';
  const SI = 'html.v9 body #E .vue[data-p="si"]';
  const st = document.createElement("style");
  st.textContent = `
/* le rond du haut s'en va, l'ancien « Voir » aussi (remplacé par le rond Voir) */
/* 07/12 (Marie) : le rond cadenas « Fermer des jours » revient en haut à droite ; seul le rond « partager » reste caché (il est sur la photo) */
${SI} .v-haut .v-ronds>[data-a="bio"]{display:none!important}
${SI} .v-haut .v-ronds:not(:has(>.si-cad)){display:none!important}
/* 06/12 : sans rond, on garde sa place (40 px + 6 px) pour que « Mon site » soit à la même hauteur que les autres titres */
${SI} .v-haut>.tete:not(:has(.si-cad)){padding-top:46px!important}
${SI} .v-apercu .vf-voir{display:none!important}
/* deux ronds en verre, le mot dessous, en bas à droite de la photo */
.ps-duo{position:absolute;z-index:4;display:flex;right:12px;bottom:10px;gap:12px}
.ps-duo button{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:48px;border:0;padding:0;margin:0;background:none;color:#fff;font:500 13px/1 Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.ps-duo button:active{transform:scale(.9);transition:transform .1s ease-out}
.ps-duo i{display:grid;place-items:center;font-style:normal;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.26);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);box-shadow:inset 0 .5px 0 rgba(255,255,255,.6)}
.ps-duo span{text-shadow:0 1px 6px rgba(0,0,0,.35)}
/* le nom et l'adresse du site s'arrêtent avant les ronds */
${SI} .v-apercu:has(>.ps-duo) .v-nomsite,${SI} .v-apercu:has(>.ps-duo) .v-bas{right:128px!important}
@media (max-width:350px){${SI} .v-apercu:has(>.ps-duo) .v-nomsite{font-size:18px!important}}
@media (prefers-reduced-transparency:reduce){.ps-duo i{background:rgba(30,28,27,.72);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-reduced-motion:reduce){.ps-duo button,.ps-duo button:active{transition:none;transform:none}}`;
  document.head.appendChild(st);

  let raf = 0;
  const pose = () => {
    raf = 0;
    const v = document.querySelector('#E>.vue.on[data-p="si"]'); if (!v) return;
    const ap = v.querySelector(".v-apercu"); if (!ap || ap.querySelector(".ps-duo")) return;
    const d = document.createElement("div"); d.className = "ps-duo";
    d.innerHTML = `<button type="button" data-ps="voir"><i>${OEIL}</i><span>Voir</span></button><button type="button" data-ps="partage" aria-label="Partager mon site"><i>${ENVOI}</i><span>Partager</span></button>`;
    ap.appendChild(d);
  };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(pose); }).observe(document.documentElement, { childList: true, subtree: true });
  /* « Voir » = ce que faisait l'ancien bouton Voir (le site en grand) ; le toucher ne descend pas jusqu'à la photo */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".ps-duo [data-ps]"); if (!b) return;
    e.stopPropagation();
    if (b.dataset.ps === "voir") { const vo = b.closest(".v-apercu").querySelector(".vf-voir"); if (vo) vo.click(); return; }
    /* Partager : on touche le partage de vernis.js dans le même geste (sinon l'iPhone refuse d'ouvrir le menu de partage) ;
       fix-reglages.js cache tout [data-v-partage] posé sur la photo, d'où ce relais */
    const r = document.createElement("button"); r.hidden = true; r.setAttribute("data-v-partage", "1");
    (document.getElementById("E") || document.body).appendChild(r);
    try { r.click(); } finally { r.remove(); }
  }, true);
})();
