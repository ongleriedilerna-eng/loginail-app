/* ===== 11/12 (Marie : « Dans mes prestations, si je swipe avec le pouce, je veux que ça change Prestations à Options et inversement ») =====
   16/12 (Marie : « quand je swipe dans Options, ça fait pas comme Apple Design, le swipe il est pas fluide ») : refait comme les pages de l'iPhone.
   - Les 2 pages sont côte à côte : pendant le glissé, la page d'à côté arrive collée au doigt (1 pour 1), plus de trou ni de page qui pâlit.
     La pastille de couleur des onglets avance avec le doigt.
   - Du mauvais côté (à droite sur Prestations, à gauche sur Options), ça résiste comme un élastique (la formule d'Apple).
   - On lâche : un ressort (sans rebond) part à la vitesse exacte du pouce. On garde l'autre page si le geste, prolongé par son élan,
     dépasse la moitié, ou si c'est un petit coup rapide ; sinon tout revient en place.
   - On peut rattraper la page pendant qu'elle glisse : elle s'arrête sous le doigt et repart de là.
   - Le haut-bas reste au défilement de la liste : le geste ne se déclenche que si le doigt part nettement de côté.
   - Le bord gauche (24 px) reste au geste « retour » (gestes-iphone.js), et on ne touche pas à la recherche.
   - « Réduire les animations » : le doigt suit toujours, mais au lâcher la page se pose sans glisser.
   Les onglets d'origine (contenu.js) font le changement : on « touche » le bon onglet une fois la page arrivée.
   La page d'à côté pendant le geste = une copie (aria-hidden, inert) posée à droite ou à gauche, enlevée à la fin. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const BORD = 24, DEPART = 10, FLICK = 400;        /* px du bord gauche ; px avant de décider ; px/s = petit coup rapide */
  const REPONSE = 0.38, AMORTI = 1;                 /* ressort Apple : temps de réponse (s), amortissement 1 = sans rebond */
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const elastique = (d, dim) => (d * dim * 0.55) / (dim + 0.55 * Math.abs(d));      /* Apple : plus on tire, moins ça suit */
  const elan = v => (v / 1000) * 0.998 / (1 - 0.998);                                 /* Apple : où le geste irait avec son élan */

  /* la feuille « Mes prestations », avec ses 2 onglets visibles */
  const onglets = t => {
    const fc = t && t.closest && t.closest(".feuille .fc.v9-pr2"); if (!fc) return null;
    const ong = fc.querySelector(".cs-ong"); if (!ong || !ong.offsetParent) return null;
    return { fc, ong };
  };
  const plat = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe").replace(/[^\p{L}\p{N}]+/gu, " ").trim();   /* comme prestations.js */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pages = fc => [...fc.querySelectorAll(":scope>[data-cs-sec], :scope>.pr-rien")].filter(z => z.offsetParent);
  const autres = (fc, vers) => [...fc.querySelectorAll(vers === "plus" ? ':scope>[data-cs-sec="plus"], :scope>[data-cs-sec="prets"]' : ':scope>[data-cs-sec="presta"]')];

  /* S = le geste en cours (doigt posé OU page qui glisse encore) */
  let S = null, G = null, avaleClic = 0;

  function prepare(fc, ong) {
    const vers = ong.dataset.cur === "plus" ? "presta" : "plus", s = vers === "plus" ? 1 : -1;   /* s = côté d'où arrive l'autre page */
    const els = pages(fc); if (!els.length) return null;
    const W = fc.offsetWidth, a = els[0];
    const pos0 = getComputedStyle(fc).position === "static"; if (pos0) fc.style.position = "relative";
    fc.style.overflowX = "clip";
    const ap = document.createElement("div"); ap.className = "pg-apercu"; ap.setAttribute("aria-hidden", "true"); ap.inert = true;
    /* la recherche (prestations.js) cache tout ce qui n'est pas dans l'onglet affiché : la copie refait le même tri pour l'autre onglet */
    const qi = fc.querySelector("[data-pr-q]"), mots = plat(qi ? qi.value : "").split(" ").filter(Boolean);
    const trouve = n => { const p = plat(n), c = p.replace(/ /g, ""); return mots.every(m => p.includes(m) || c.includes(m)); };
    let vues = 0, der = null;
    autres(fc, vers).forEach(z => {
      const c = z.cloneNode(true); c.removeAttribute("id"); c.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
      let n = 0;
      c.querySelectorAll(".ligne[data-cs-p]").forEach(l => { const t = l.querySelector(".t"), f = t && t.firstChild, ok = !!(f && f.nodeType === 3) && trouve(f.textContent);
        l.classList.toggle("pr-non", !ok); l.classList.remove("pr-fin"); if (ok) { n++; der = l; } });
      c.querySelectorAll("[data-cs-pret]").forEach(b => { const ok = vers === "plus" && trouve(b.dataset.nom || ""); b.hidden = !ok; if (ok) n++; });
      c.classList.toggle("pr-non", !n); vues += n; ap.appendChild(c);
    });
    if (der) der.classList.add("pr-fin");
    if (!vues) ap.insertAdjacentHTML("beforeend", `<div class="pr-rien">${mots.length ? `Rien pour « ${esc(qi.value.trim())} » dans ${vers === "plus" ? "Options" : "Prestations"}.` : vers === "plus" ? "Pas encore d’option dans ta liste." : "Rien dans Prestations."}</div>`);
    ap.style.cssText = `position:absolute;top:${a.offsetTop}px;left:${a.offsetLeft}px;width:${a.offsetWidth}px;pointer-events:none;will-change:transform`;
    fc.appendChild(ap);
    els.forEach(z => z.style.willChange = "transform");
    document.documentElement.classList.add("pg-tenu");
    return { fc, ong, vers, s, W, els, ap, pos0, x: 0, i: ong.querySelector(":scope>i"), raf: 0, cible: null, v: 0 };
  }
  /* poser la position : x = décalage de la page actuelle en px (vers -s*W quand l'autre page arrive) */
  function pose(st, x) {
    st.x = x;
    const t = `translate3d(${x}px,0,0)`;
    st.els.forEach(z => z.style.transform = t);
    st.ap.style.transform = `translate3d(${x + st.s * st.W}px,0,0)`;
    const p = Math.max(0, Math.min(1, -st.s * x / st.W)); st.p = p;
    if (st.i) { const de = st.vers === "plus" ? 0 : 100;
      st.i.style.setProperty("transition", "none", "important");
      st.i.style.transform = `translateX(${de + (100 - 2 * de) * p}%)`; }
    /* les mots changent de couleur avec la pastille (blanc dessus, bleu nuit à côté) */
    const mot = (b, blanc) => b && b.style.setProperty("color", `color-mix(in srgb, #fff ${Math.round(blanc * 100)}%, var(--n9-nuit,#1C2B4B))`, "important");
    mot(st.ong.querySelector(`[data-cs-ong="${st.vers === "plus" ? "presta" : "plus"}"]`), 1 - p); mot(st.ong.querySelector(`[data-cs-ong="${st.vers}"]`), p);
  }
  function range(st, change) {
    cancelAnimationFrame(st.raf); S = null;
    document.documentElement.classList.remove("pg-tenu");
    if (st.i) st.i.style.setProperty("transition", "none", "important");
    if (change) {
      const b = st.ong.querySelector(`[data-cs-ong="${st.vers}"]`); if (b) b.click();
      avaleClic = Date.now();
    }
    st.ap.remove();
    st.els.forEach(z => { z.style.transform = ""; z.style.willChange = ""; });
    st.fc.style.overflowX = ""; if (st.pos0) st.fc.style.position = "";
    st.ong.querySelectorAll("[data-cs-ong]").forEach(b => b.style.removeProperty("color"));
    if (st.i) { st.i.style.transform = ""; void st.i.offsetWidth; st.i.style.removeProperty("transition"); }
    if (change) { const f = st.fc.closest(".feuille"); if (f && f.scrollTop > 0 && st.ong.getBoundingClientRect().top < f.getBoundingClientRect().top) f.scrollTop = 0; }
  }
  /* le ressort : part de la position et de la vitesse du doigt, s'arrête sans rebond sur la cible */
  function ressort(st, cible, v) {
    cancelAnimationFrame(st.raf); st.cible = cible; st.v = v;
    const change = cible !== 0;
    if (doux()) { pose(st, cible); range(st, change); return; }
    const k = Math.pow(2 * Math.PI / REPONSE, 2), c = 4 * Math.PI * AMORTI / REPONSE;
    let t0 = performance.now();
    const pas = now => {
      let dt = Math.min(0.1, (now - t0) / 1000); t0 = now;
      let x = st.x;
      for (const h = 1 / 240; dt > 0; dt -= h) { const d = Math.min(h, dt); st.v += (-k * (x - cible) - c * st.v) * d; x += st.v * d; }
      if (Math.abs(x - cible) < 0.5 && Math.abs(st.v) < 20) { pose(st, cible); range(st, change); return; }
      pose(st, x); st.raf = requestAnimationFrame(pas);
    };
    st.raf = requestAnimationFrame(pas);
  }

  function debut(x, y, t) {
    G = null;
    if (!E.classList.contains("fe") || !t || !t.closest) return;
    /* une page encore en train de glisser : le doigt la rattrape */
    if (S && S.fc.isConnected && S.fc.contains(t)) {
      cancelAnimationFrame(S.raf);
      G = { st: S, x0: x, y0: y, z: zoomDe(), sens: null, base: S.x, h: [{ x, t: performance.now() }], pris: true };
      return;
    }
    if (t.closest("input,textarea,select,.pr-menu")) return;
    const o = onglets(t); if (!o) return;
    const z = zoomDe(), r = E.getBoundingClientRect(); if ((x - r.left) / z <= BORD) return;
    G = { ...o, x0: x, y0: y, z, sens: null, base: 0, h: [{ x, t: performance.now() }] };
  }
  function bouge(x, y, e) {
    if (!G) return;
    const dx = x - G.x0, dy = y - G.y0;
    if (!G.sens) {
      if (Math.abs(dx) < DEPART && Math.abs(dy) < DEPART) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.2) { relache(); return; }   /* elle fait défiler la liste */
      G.sens = "x";
      if (!G.st) { G.st = prepare(G.fc, G.ong); if (!G.st) { G = null; return; } S = G.st; }
      G.x0 = x;                                     /* pas de saut : la page part d'où elle est, sous le doigt */
    }
    if (e && e.cancelable) e.preventDefault();
    if (e) e.stopPropagation();
    G.h.push({ x, t: performance.now() }); if (G.h.length > 8) G.h.shift();
    const st = G.st, brut = G.base + (x - G.x0) / G.z;
    /* le bon côté va de 0 à -s*W ; au-delà, des deux côtés, ça résiste */
    const lo = Math.min(0, -st.s * st.W), hi = Math.max(0, -st.s * st.W);
    const v = brut < lo ? lo - elastique(lo - brut, st.W) : brut > hi ? hi + elastique(brut - hi, st.W) : brut;
    pose(st, v);
  }
  function vitesse(h, z) {   /* px par seconde, sur les derniers instants ; doigt arrêté avant de lâcher = plus d'élan (comme l'iPhone) */
    const n = h[h.length - 1], a = h.find(p => n.t - p.t < 100) || h[0];
    if (performance.now() - n.t > 100) return 0;
    return n.t > a.t ? (n.x - a.x) / (n.t - a.t) * 1000 / z : 0;
  }
  function fin(e) {
    if (!G) return; const g = G; G = null;
    if (!g.sens) { if (g.pris) ressort(g.st, g.st.cible == null ? 0 : g.st.cible, 0); return; }   /* touché sans glisser : la page finit sa route */
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    avaleClic = Date.now();
    const st = g.st, v = vitesse(g.h, g.z), vBon = -st.s * v;            /* vBon > 0 = vers l'autre page */
    const loin = -st.s * (st.x + elan(v)) / st.W;                          /* où irait la page, en part de largeur */
    const change = loin > 0.5 || (vBon > FLICK && st.p > 0.02);
    ressort(st, change && !(vBon < -FLICK) ? -st.s * st.W : 0, v);
  }
  function relache() {   /* le doigt part en haut-bas, ou un 2e doigt arrive */
    if (!G) return; const g = G; G = null;
    if (g.st) ressort(g.st, g.sens ? 0 : (g.st.cible == null ? 0 : g.st.cible), 0);
  }

  /* au doigt (iPhone) — après gestes-iphone.js, qui garde le bord gauche pour « retour » */
  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else relache(); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  document.addEventListener("touchend", fin, { capture: true, passive: false });
  document.addEventListener("touchcancel", relache, true);
  /* à la souris (ordinateur) */
  document.addEventListener("mousedown", e => { if (!e.button && !e.sourceCapabilities?.firesTouchEvents) debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener("mousemove", e => { if (G && e.buttons === 1) bouge(e.clientX, e.clientY, e); }, true);
  document.addEventListener("mouseup", e => { if (G) fin(e); }, true);
  /* après un glissé, le doigt levé ne doit pas ouvrir la prestation qui était dessous */
  addEventListener("click", e => { if (e.isTrusted && Date.now() - avaleClic < 400) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);

  const css = document.createElement("style"); css.id = "presta-glisse-css";
  css.textContent = `html.pg-tenu #E .feuille .fc.v9-pr2 *{user-select:none;-webkit-user-select:none}
#E .feuille .fc .pg-apercu.pg-apercu.pg-apercu>[data-cs-sec]:not(.pr-non){display:block!important}
#E .feuille .fc .pg-apercu>[data-cs-sec]:first-child{margin-top:0}`;
  document.head.appendChild(css);
})();
