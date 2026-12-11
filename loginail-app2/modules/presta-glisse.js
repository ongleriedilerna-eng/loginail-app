/* ===== 11/12 (Marie : « Dans mes prestations, si je swipe avec le pouce, je veux que ça change Prestations à Options et inversement ») =====
   Dans « Mes prestations » : glisser le pouce de côté change d'onglet, comme les pages de l'iPhone.
   - Pendant le glissé, la liste suit le doigt (1 pour 1) et la pastille de couleur des onglets glisse avec ;
     du mauvais côté (à droite sur Prestations, à gauche sur Options), ça résiste (élastique) puis revient.
   - On lâche : plus d'un quart de la largeur, OU un petit coup rapide → l'autre onglet arrive du côté où va le pouce ;
     sinon tout revient en place, vite.
   - Le haut-bas reste au défilement de la liste : le geste ne se déclenche que si le doigt part nettement de côté.
   - Le bord gauche (24 px) reste au geste « retour » (gestes-iphone.js), et on ne touche pas à la recherche.
   - « Réduire les animations » : le doigt suit toujours, mais l'autre onglet s'affiche sans glisser.
   Les onglets d'origine (contenu.js) font le changement : on « touche » simplement le bon onglet. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const BORD = 24, DEPART = 10, SEUIL = 0.25, VITE = 0.25, COURBE = "cubic-bezier(.32,.72,0,1)";
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };

  /* la feuille « Mes prestations », avec ses 2 onglets visibles */
  const onglets = t => {
    const fc = t && t.closest && t.closest(".feuille .fc.v9-pr2"); if (!fc) return null;
    const ong = fc.querySelector(".cs-ong"); if (!ong || !ong.offsetParent) return null;
    return { fc, ong };
  };
  const pages = fc => [...fc.querySelectorAll(":scope>[data-cs-sec], :scope>.pr-rien")].filter(z => z.offsetParent);
  const pose = (els, x, o, tr) => els.forEach(z => { z.style.transition = tr || "none"; z.style.transform = x ? `translateX(${x}px)` : ""; z.style.opacity = o == null || o >= 1 ? "" : o; });
  const nettoie = els => els.forEach(z => { z.style.transition = ""; z.style.transform = ""; z.style.opacity = ""; z.style.willChange = ""; });
  const mots = ong => ong.querySelectorAll("[data-cs-ong]").forEach(b => b.style.removeProperty("color"));

  let G = null, avaleClic = 0;
  function debut(x, y, t) {
    G = null;
    if (!E.classList.contains("fe") || !t || !t.closest || t.closest("input,textarea,select,.pr-menu")) return;
    const o = onglets(t); if (!o) return;
    const z = zoomDe(), r = E.getBoundingClientRect(); if ((x - r.left) / z <= BORD) return;
    G = { ...o, x0: x, y0: y, z, sens: null, dx: 0, h: [{ x, t: performance.now() }], vers: o.ong.dataset.cur === "plus" ? "presta" : "plus" };
  }
  function bouge(x, y, e) {
    if (!G) return;
    const dx = x - G.x0, dy = y - G.y0;
    if (!G.sens) {
      if (Math.abs(dx) < DEPART && Math.abs(dy) < DEPART) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.2) { G = null; return; }   /* elle fait défiler la liste */
      G.sens = "x"; G.els = pages(G.fc); G.i = G.ong.querySelector(":scope>i");
      G.l = G.fc.getBoundingClientRect().width / G.z;
      G.els.forEach(el => el.style.willChange = "transform,opacity");
      document.documentElement.classList.add("pg-tenu");
    }
    if (e && e.cancelable) e.preventDefault();
    if (e) e.stopPropagation();
    G.h.push({ x, t: performance.now() }); if (G.h.length > 8) G.h.shift();
    /* le bon côté : Prestations → Options en glissant vers la gauche, Options → Prestations vers la droite */
    const brut = dx / G.z, bon = G.vers === "plus" ? -brut : brut;
    const d = bon >= 0 ? bon : -Math.sqrt(-bon) * 2.2;   /* le mauvais côté résiste */
    G.dx = G.vers === "plus" ? -d : d; G.p = Math.max(0, Math.min(1, d / G.l));
    pose(G.els, G.dx, 1 - G.p * 0.5);
    if (G.i) { const depart = G.vers === "plus" ? 0 : 100, fin = 100 - depart;
      G.i.style.setProperty("transition", "none", "important");
      G.i.style.transform = `translateX(${depart + (fin - depart) * G.p}%)`; }
    /* les mots changent de couleur avec la pastille (blanc dessus, bleu nuit à côté), sinon « Prestations » disparaît blanc sur blanc */
    const mot = (b, blanc) => b && b.style.setProperty("color", `color-mix(in srgb, #fff ${Math.round(blanc * 100)}%, var(--n9-nuit,#1C2B4B))`, "important");
    mot(G.ong.querySelector(`[data-cs-ong="${G.vers === "plus" ? "presta" : "plus"}"]`), 1 - G.p); mot(G.ong.querySelector(`[data-cs-ong="${G.vers}"]`), G.p);
  }
  function vitesse(h) {   /* px par ms, sur les derniers instants (dans le sens de l'onglet visé, en positif) */
    const n = h[h.length - 1], a = h.find(p => n.t - p.t < 90) || h[0];
    return n.t > a.t ? (n.x - a.x) / (n.t - a.t) : 0;
  }
  function fin(e) {
    if (!G) return; const g = G; G = null; if (!g.sens) return;
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    document.documentElement.classList.remove("pg-tenu");
    const v = vitesse(g.h), vb = g.vers === "plus" ? -v : v;
    const change = g.p > SEUIL || (vb > VITE && g.p > 0.04);
    mots(g.ong); if (g.i) { g.i.style.transition = ""; g.i.style.transform = ""; }   /* la pastille repart vers sa place (sa propre courbe) */
    if (!change) {
      avaleClic = Date.now(); pose(g.els, 0, 1, `transform .26s ${COURBE},opacity .2s`);
      setTimeout(() => nettoie(g.els), 300); return;
    }
    const b = g.ong.querySelector(`[data-cs-ong="${g.vers}"]`); if (!b) { nettoie(g.els); return; }
    nettoie(g.els);
    b.click(); avaleClic = Date.now();   /* après : sinon ce toucher-là serait avalé aussi */
    const f = g.fc.closest(".feuille"); if (f && f.scrollTop > 0 && g.fc.querySelector(".cs-ong").getBoundingClientRect().top < f.getBoundingClientRect().top) f.scrollTop = 0;
    if (doux()) return;
    /* le nouvel onglet arrive du côté où va le pouce, à la vitesse du lâcher */
    requestAnimationFrame(() => {
      const nv = pages(g.fc), s = g.vers === "plus" ? 1 : -1, x0 = s * Math.min(g.l * 0.45, 40 + g.l * 0.3 * (1 - g.p));
      const ms = Math.round(Math.max(220, Math.min(380, 380 - Math.abs(vb) * 120)));
      pose(nv, x0, 0.2); void g.fc.offsetWidth;
      pose(nv, 0, 1, `transform ${ms}ms ${COURBE},opacity ${Math.round(ms * 0.7)}ms ease-out`);
      setTimeout(() => nettoie(nv), ms + 40);
    });
  }
  function lache() { if (!G) return; const g = G; G = null; if (!g.sens) return; document.documentElement.classList.remove("pg-tenu"); mots(g.ong);
    if (g.i) { g.i.style.transition = ""; g.i.style.transform = ""; } pose(g.els, 0, 1, `transform .26s ${COURBE},opacity .2s`); setTimeout(() => nettoie(g.els), 300); }

  /* au doigt (iPhone) — après gestes-iphone.js, qui garde le bord gauche pour « retour » */
  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else lache(); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  document.addEventListener("touchend", fin, { capture: true, passive: false });
  document.addEventListener("touchcancel", lache, true);
  /* à la souris (ordinateur) */
  document.addEventListener("mousedown", e => { if (!e.button && !e.sourceCapabilities?.firesTouchEvents) debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener("mousemove", e => { if (G && e.buttons === 1) bouge(e.clientX, e.clientY, e); }, true);
  document.addEventListener("mouseup", e => { if (G) fin(e); }, true);
  /* après un glissé, le doigt levé ne doit pas ouvrir la prestation qui était dessous */
  addEventListener("click", e => { if (Date.now() - avaleClic < 400) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);

  const st = document.createElement("style"); st.id = "presta-glisse-css";
  st.textContent = `html.pg-tenu #E .feuille .fc.v9-pr2 *{user-select:none;-webkit-user-select:none}`;
  document.head.appendChild(st);
})();
