/* ===== 16/12 (Marie : « si je glisse le "à récupérer 30 €", faut que ça me mette c'est payé. Faut le bouton c'est payé, mais faut que si je glisse, ça marche aussi ») =====
   Une somme à récupérer se règle aussi EN GLISSANT, comme un mail qu'on glisse dans l'iPhone :
   - le rendez-vous ouvert : « 💸 À récupérer : 30 € · C'est payé » (.dt-ban) et la ligne du bas « À récupérer aussi » (.dt-bas) ;
   - la fiche de la cliente : « À récupérer : 30 € · Payé » (.dt-l).
   Pendant le glissé, la ligne suit le doigt 1 pour 1 (d'un côté ou de l'autre) et découvre derrière elle un fond vert « ✓ Payé ».
   On lâche après 40 % de la largeur, OU d'un petit coup rapide → la ligne part du côté du pouce, puis c'est exactement comme toucher
   son bouton (même enregistrement, même message « Camille t'a payé 30 € ✓ ») ; la place se referme en douceur.
   Sinon elle revient vite à sa place. Si l'enregistrement échoue, la ligne revient (rien n'est perdu).
   Le haut-bas reste au défilement ; le bord gauche (24 px) reste au geste « retour » (gestes-iphone.js).
   Pas de vibration (02/12 : « plus aucune vibration », sauf déplacer un rendez-vous). Rien ne change dans dettes.js : on « touche » son bouton. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const BORD = 24, DEPART = 10, SEUIL = 0.4, VITE = 0.45, COURBE = "cubic-bezier(.32,.72,0,1)";
  const LIGNES = ".feuille .dt-ban, .feuille .dt-bas, .feuille .dt-l";
  const BOUTON = "[data-dtb], [data-dtall], [data-dt='paye']";
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };

  let G = null, avaleClic = 0, moiQuiClique = false;

  function debut(x, y, t) {
    G = null;
    if (!t || !t.closest || t.closest("input,textarea,select")) return;
    const row = t.closest(LIGNES); if (!row || !E.contains(row) || row.closest(".gp-w")) return;
    const btn = row.querySelector(BOUTON); if (!btn || btn.disabled) return;
    const z = zoomDe(), r = E.getBoundingClientRect(); if ((x - r.left) / z <= BORD) return;
    G = { row, btn, x0: x, y0: y, z, sens: null, dx: 0, cote: 0, h: [{ x, t: performance.now() }] };
  }

  /* la ligne passe dans une enveloppe (même place, mêmes marges, mêmes arrondis) qui porte le fond vert */
  function enveloppe(g) {
    const row = g.row, cs = getComputedStyle(row), w = document.createElement("div");
    w.className = "gp-w"; w.style.margin = cs.margin; w.style.borderRadius = cs.borderRadius; if (cs.cornerShape) w.style.cornerShape = cs.cornerShape;
    w.innerHTML = '<div class="gp-f" aria-hidden="true"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Payé</span></div>';
    row.before(w); w.appendChild(row);
    row.style.margin = "0"; row.style.willChange = "transform";
    g.w = w; g.f = w.firstChild; g.l = w.getBoundingClientRect().width / g.z;
  }
  function deballe(g) {
    const w = g.w, row = g.row;
    row.style.margin = ""; row.style.transform = ""; row.style.transition = ""; row.style.willChange = "";
    if (w && w.isConnected) { if (row.parentNode === w) w.before(row); w.remove(); }
  }

  function bouge(x, y, e) {
    if (!G) return;
    const dx = x - G.x0, dy = y - G.y0;
    if (!G.sens) {
      if (Math.abs(dx) < DEPART && Math.abs(dy) < DEPART) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.2) { G = null; return; }   /* elle fait défiler */
      G.sens = "x"; enveloppe(G);
      document.documentElement.classList.add("gp-tenu");
    }
    if (e && e.cancelable) e.preventDefault();
    if (e) e.stopPropagation();
    G.h.push({ x, t: performance.now() }); if (G.h.length > 8) G.h.shift();
    const d = Math.max(-G.l, Math.min(G.l, dx / G.z));
    G.dx = d; G.p = Math.abs(d) / G.l;
    G.row.style.transition = "none"; G.row.style.transform = `translateX(${d}px)`;
    const cote = d >= 0 ? 1 : -1;
    if (cote !== G.cote) { G.cote = cote; G.f.classList.toggle("droite", cote < 0); }
    G.f.classList.toggle("pret", G.p > SEUIL);
    G.f.style.setProperty("--gp", Math.min(1, 0.35 + G.p * 1.6).toFixed(3));
  }

  function vitesse(h, z) {   /* px par ms, sur les derniers instants */
    const n = h[h.length - 1], a = h.find(p => n.t - p.t < 90) || h[0];
    return n.t > a.t ? (n.x - a.x) / (n.t - a.t) / z : 0;
  }

  function revient(g) {
    g.row.style.transition = `transform .26s ${COURBE}`; g.row.style.transform = "translateX(0)";
    setTimeout(() => deballe(g), 300);
  }

  function fin(e) {
    if (!G) return; const g = G; G = null; if (!g.sens) return;
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    document.documentElement.classList.remove("gp-tenu");
    avaleClic = Date.now();   /* le doigt levé ne doit pas toucher « C'est payé » par-dessous */
    const v = vitesse(g.h, g.z), vers = Math.sign(g.dx);
    const paye = g.p > SEUIL || (Math.abs(v) > VITE && Math.sign(v) === vers && g.p > 0.08);
    if (!paye || !g.btn.isConnected || g.btn.disabled) { revient(g); return; }
    /* la ligne part du côté du pouce, à la vitesse du lâcher */
    const ms = doux() ? 0 : Math.round(Math.max(150, Math.min(260, 260 - Math.abs(v) * 60)));
    g.f.classList.add("pret"); g.f.style.setProperty("--gp", "1");
    g.w.style.height = g.w.getBoundingClientRect().height / g.z + "px";   /* la place ne saute pas quand la ligne s'en va */
    g.row.style.transition = ms ? `transform ${ms}ms cubic-bezier(.2,.7,.3,1)` : "none";
    g.row.style.transform = `translateX(${vers * (g.l + 12)}px)`;
    setTimeout(() => paie(g), ms);
  }

  function paie(g) {
    moiQuiClique = true; try { g.btn.click(); } finally { moiQuiClique = false; }
    const t0 = Date.now();
    const suit = () => {
      if (!g.btn.isConnected || !g.row.isConnected || g.row.parentNode !== g.w) return referme(g);   /* payé : la ligne a été enlevée */
      if (!g.btn.disabled) return revient(g);                                                        /* refusé (pas de réseau…) : elle revient */
      if (Date.now() - t0 > 15000) return revient(g);
      setTimeout(suit, 60);
    };
    setTimeout(suit, 30);
  }

  function referme(g) {
    const w = g.w; if (!w || !w.isConnected) return;
    if (g.row.isConnected && g.row.parentNode === w) g.row.remove();
    if (doux()) { w.remove(); return; }
    w.style.transition = `height .24s ${COURBE}, margin .24s ${COURBE}, opacity .18s ease-out`;
    void w.offsetHeight;
    w.style.height = "0px"; w.style.marginTop = "0px"; w.style.marginBottom = "0px"; w.style.opacity = "0";
    setTimeout(() => w.remove(), 280);
  }

  function lache() { if (!G) return; const g = G; G = null; if (!g.sens) return; document.documentElement.classList.remove("gp-tenu"); revient(g); }

  /* au doigt (iPhone) */
  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else lache(); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  document.addEventListener("touchend", fin, { capture: true, passive: false });
  document.addEventListener("touchcancel", lache, true);
  /* à la souris (ordinateur) */
  document.addEventListener("mousedown", e => { if (!e.button && !e.sourceCapabilities?.firesTouchEvents) debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener("mousemove", e => { if (G && e.buttons === 1) bouge(e.clientX, e.clientY, e); }, true);
  document.addEventListener("mouseup", e => { if (G) fin(e); }, true);
  addEventListener("click", e => { if (!moiQuiClique && Date.now() - avaleClic < 400) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);

  const st = document.createElement("style"); st.id = "glisse-paye-css";
  st.textContent = `#E .gp-w{position:relative;overflow:hidden;isolation:isolate}
#E .gp-w>:not(.gp-f){position:relative;z-index:1}
#E .gp-f{position:absolute;inset:0;display:flex;align-items:center;justify-content:flex-start;padding:0 18px;background:#34A853;color:#fff;font-size:14.5px;font-weight:500;pointer-events:none}
#E .gp-f.droite{justify-content:flex-end}
#E .gp-f span{display:inline-flex;align-items:center;gap:6px;opacity:var(--gp,.35);transform:scale(.92);transition:transform .16s cubic-bezier(.3,1.4,.5,1)}
#E .gp-f.pret span{transform:scale(1.06)}
#E .dt-ban,#E .dt-bas,#E .dt-l{touch-action:pan-y}
html.gp-tenu #E .feuille *{user-select:none;-webkit-user-select:none}
@media (prefers-reduced-motion:reduce){#E .gp-f span{transition:none}}`;
  document.head.appendChild(st);
})();
