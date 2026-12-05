/* ===== 05/12 (Marie : « le rond du haut pour partager ne sert à rien, mets Partager à côté de Voir : un rond Voir et un rond Partager ») =====
   Mon site : plus de rond « partager » en haut à droite. Sur la photo du site, deux boutons : Voir et Partager.
   Partager = le vrai menu de partage de l'iPhone (Instagram, WhatsApp, Messages…) : relais vers [data-v-partage] (vernis.js),
   qui passe d'abord par « Avant de partager » (avant-partage.js) ; sans iPhone, le lien est copié.
   Le choix entre les 2 dessins (?ps=a ronds, ?ps=b pilules ; ?ps=0 = l'appli d'aujourd'hui) sert seulement à la page de comparaison. */
(function () {
  const Q = (location.search.match(/[?&]ps=([0ab])/) || [])[1] || "a";
  if (Q === "0") return;
  const OEIL = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  const ENVOI = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>';
  const SI = 'html.v9 body #E .vue[data-p="si"]';
  const st = document.createElement("style");
  st.textContent = `
/* le rond du haut s'en va */
${SI} .v-haut .v-ronds{display:none!important}
${SI} .v-apercu .vf-voir{display:none!important}
.ps-duo{position:absolute;z-index:4;display:flex}
.ps-duo button{border:0;padding:0;margin:0;background:none;color:#fff;font:500 13px/1 Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.ps-duo i{display:grid;place-items:center;font-style:normal}
.ps-duo button:active{transform:scale(.9);transition:transform .1s ease-out}
.ps-duo button{transition:transform .3s cubic-bezier(.2,.8,.2,1)}
/* A · deux ronds en verre, le mot dessous, en bas à droite de la photo */
.ps-a{right:12px;bottom:10px;gap:12px}
.ps-a button{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:48px}
.ps-a i{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.26);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);box-shadow:inset 0 .5px 0 rgba(255,255,255,.6)}
.ps-a span{text-shadow:0 1px 6px rgba(0,0,0,.35)}
${SI}.ps-va .v-apercu .v-nomsite{right:128px!important}
${SI}.ps-va .v-apercu .v-bas{right:128px!important}
/* B · deux pilules en verre en haut à droite de la photo, le nom garde toute la largeur en bas */
.ps-b{right:12px;top:12px;gap:8px}
.ps-b button{display:flex;align-items:center;gap:6px;height:36px;padding:0 14px 0 11px;border-radius:18px;background:rgba(20,22,34,.38);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);box-shadow:inset 0 .5px 0 rgba(255,255,255,.6);font-size:15px}
.ps-b svg{width:18px;height:18px}
${SI}.ps-vb .v-apercu .v-nomsite,${SI}.ps-vb .v-apercu .v-bas{right:16px!important}
@media (max-width:350px){${SI}.ps-va .v-apercu .v-nomsite{font-size:18px!important}}
@media (prefers-reduced-transparency:reduce){.ps-a i,.ps-b button{background:rgba(30,28,27,.72);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-reduced-motion:reduce){.ps-duo button,.ps-duo button:active{transition:none;transform:none}}`;
  document.head.appendChild(st);

  const pose = () => {
    raf = 0;
    const v = document.querySelector('#E>.vue.on[data-p="si"]'); if (!v) return;
    const ap = v.querySelector(".v-apercu"); if (!ap || ap.querySelector(".ps-duo")) return;
    v.classList.add(Q === "b" ? "ps-vb" : "ps-va");
    const d = document.createElement("div"); d.className = "ps-duo ps-" + Q;
    d.innerHTML = Q === "b"
      ? `<button type="button" data-ps="voir">${OEIL}Voir</button><button type="button" data-ps="partage" aria-label="Partager mon site">${ENVOI}Partager</button>`
      : `<button type="button" data-ps="voir"><i>${OEIL}</i><span>Voir</span></button><button type="button" data-ps="partage" aria-label="Partager mon site"><i>${ENVOI}</i><span>Partager</span></button>`;
    ap.appendChild(d);
  };
  let raf = 0;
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
