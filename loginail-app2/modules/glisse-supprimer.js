/* ===== 22/12 (Marie : « j'ai voulu glisser pour supprimer le rappel SMS pas parti : ça bug, et j'aime pas du tout le truc rouge avec écrit Enlever,
   il faut le faire version Apple ») =====
   Les lignes de l'Accueil qu'on enlève en glissant vers la gauche (rappel SMS pas parti, et celles de « À faire »), comme Mail sur l'iPhone d'aujourd'hui :
   - petit glissement : un ROND bleu nuit, comme les boutons de l’appli (Marie : « vraiment pas beau que ce soit rouge »), avec une corbeille (plus de bande rouge, plus de mot) ; la ligne reste ouverte, toucher le rond la supprime ;
   - grand glissement (plus de la moitié) : le rond s'étire avec le doigt, la corbeille saute au bord : lâcher = supprimé. Un coup rapide seul ne supprime jamais ;
   - toucher la ligne ouverte, toucher ailleurs ou faire défiler la referme (avant : toucher la ligne ouvrait le rendez-vous) ;
   - ressort qui garde la vitesse du doigt et qu'on peut rattraper (même réglage que glisse-paye.js) ;
   - l'Accueil se redessine chaque minute : il attend que la ligne soit refermée (avant : la ligne se refermait toute seule sous le doigt) ;
   - la place se referme avec ses marges, et le titre « À faire » s'il n'y a plus rien (avant : un saut à la fin).
   Remplace le geste de v9.js et A-05 de fix-accueil.js. La ligne dit elle-même quoi faire : on « touche » son bouton caché .v9-cache.
   23/12 (Marie : « je glisse une grande carte, la poubelle est toute petite […] un truc un peu plus carré en long ») : derrière une GRANDE carte
     (« En attente », une seule cliente), la corbeille est un bloc de la hauteur de la carte, mêmes coins, qui s'élargit avec le doigt. Les lignes gardent le rond.
   À charger en dernier (il passe devant rendu). */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const DEPART = 10, ROND = 44, BORD = 12, B = ROND + 2 * BORD, VITE = 0.35, HAUTE = 120, BG = 100, ECART = 10, LISTE = ":is([data-v9-glisse],[data-aa-glisse])";   /* 23/12 : aussi « En attente » (attente-accueil.js) */
  const ICONE = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 6.5h15M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5M6.5 6.5l.8 12a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9l.8-12M10.2 10.5v6M13.8 10.5v6"/></svg>';
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const plein = s => Math.max(s.l * 0.55, s.B + 64);
  let G = null, OUVERT = null, part1 = 0, attend = false, avaleClic = 0, moi = false, INDICE = null;

  /* ---------- l'écran attend la fin du geste pour se redessiner ---------- */
  const occupe = () => { if (typeof S === "undefined" || S.onglet !== "acc" || !E.querySelector('.vue.on[data-p="acc"]')) return false;
    if (OUVERT && !OUVERT.r.isConnected) OUVERT = null;
    return !!(OUVERT || INDICE || part1 || (G && G.sens)); };
  const r0 = rendu; rendu = function () { if (moi) return;   /* la ligne est déjà partie de l'écran : redessiner tout l'Accueil faisait tressauter « À faire » d'une image */
    if (occupe()) { attend = true; return; } attend = false; const v = r0.apply(this, arguments); bientot(900); return v; };
  const libre = () => { if (attend && !occupe()) rendu(); };

  function etat(r) {
    if (r.__gs) return r.__gs;
    const a = r.querySelector(".v9-av"), b = r.querySelector(".v9-enl");
    b.innerHTML = `<span class="gs-p">${ICONE}</span>`; b.setAttribute("aria-label", "Supprimer");
    const s = { r, a, b, p: b.firstChild, i: b.firstChild.firstChild, x: 0, raf: 0, pl: false, l: r.offsetWidth, g: r.offsetHeight > HAUTE };
    s.B = s.g ? BG : B; b.classList.toggle("gs-g", s.g);
    r.classList.add("ouvre"); a.style.transition = "none";
    r.__gs = s; return s;
  }
  function range(s) {   /* refermée : la ligne redevient comme avant */
    cancelAnimationFrame(s.raf); s.raf = 0; delete s.r.__gs; s.r.classList.remove("ouvre"); s.a.style.transition = ""; s.a.style.transform = "";
    if (OUVERT === s) OUVERT = null; if (INDICE === s) INDICE = null; libre();
  }

  /* la ligne à x (≤ 0) ; le rond grandit, puis s'étire avec le doigt */
  function pose(s, x) {
    s.x = x; s.a.style.transform = x ? `translate3d(${x}px,0,0)` : "";
    const d = Math.max(0, -x), k = Math.min(1, d / s.B), larg = s.g ? Math.max(0, d - ECART) : Math.max(ROND, d - 2 * BORD), pl = d > plein(s);
    s.p.style.width = larg.toFixed(1) + "px";
    s.p.style.opacity = Math.min(1, k * 1.4).toFixed(3); s.p.style.transform = s.g ? "" : `scale(${(0.5 + 0.5 * k).toFixed(3)})`;
    if (pl !== s.pl) { s.pl = pl; s.i.style.transition = doux() ? "none" : "transform .32s cubic-bezier(.2,.9,.25,1)"; clearTimeout(s.ti); s.ti = setTimeout(() => { s.i.style.transition = ""; }, 330); }
    s.i.style.transform = `translate3d(${(pl ? -(larg - ROND - (s.g ? 12 : 0)) : -(larg - ROND) / 2).toFixed(1)}px,0,0)`;   /* au milieu, puis collée au bord de la ligne */
  }

  /* ressort sans rebond (amorti critique), depuis la place de la ligne et la vitesse du doigt (px/s) */
  function ressort(s, cible, v0, rep, fini, sortie) {
    cancelAnimationFrame(s.raf); s.raf = 0;
    if (doux()) { pose(s, cible); fini && fini(); return; }
    const w = 2 * Math.PI / rep, x0 = s.x - cible, c1 = v0 + w * x0; let t0 = 0;
    const pas = now => {
      if (!t0) t0 = now;
      const t = (now - t0) / 1000, e = Math.exp(-w * t), x = (x0 + c1 * t) * e, v = (c1 - w * (x0 + c1 * t)) * e;
      if ((Math.abs(x) < 0.4 && Math.abs(v) < 10) || (sortie && cible + x <= -s.l)) { s.raf = 0; pose(s, cible); fini && fini(); return; }
      pose(s, Math.min(0, cible + x)); s.raf = requestAnimationFrame(pas);
    };
    s.raf = requestAnimationFrame(pas);
  }
  const ferme = (s, v) => { if (OUVERT === s) OUVERT = null; ressort(s, 0, v || 0, 0.32, () => range(s)); };
  const ouvre = (s, v) => { if (OUVERT && OUVERT !== s) ferme(OUVERT); OUVERT = s; ressort(s, -s.B, v || 0, 0.38, libre); };

  /* supprimer : la ligne part à gauche, la place se referme, puis on touche son bouton caché */
  function supprime(s, v) {
    if (s.fini) return; s.fini = true; part1++; if (OUVERT === s) OUVERT = null;
    s.r.style.pointerEvents = "none";
    if (!s.x) s.p.style.visibility = "hidden";   /* enlevée d'un toucher (« Bravo ! ») : pas de rond */
    ressort(s, -(s.l + 24), Math.min(v || 0, -1400), 0.3, () => replie(s), true);
  }
  function replie(s) {
    const l = s.r.closest(LISTE), seule = l && l.querySelectorAll(".v9-r").length < 2;
    const t = seule && l.previousElementSibling, titre = t && (t.classList.contains("v9-h2") || t.classList.contains("ap-sec")) ? t : null;
    const quoi = (seule ? [l, titre] : [s.r]).filter(Boolean);
    let fait = false; const fin = () => { if (fait) return; fait = true; part1--;
      const x = s.r.querySelector(".v9-cache");
      if (x) { moi = true; try { x.click(); } finally { moi = false; } }
      if (l && l.isConnected && s.r.isConnected) { quoi.forEach(n => n.remove()); compte(l); }
      libre(); };
    if (doux()) return fin();
    s.p.style.transition = "opacity .15s ease-out"; s.p.style.opacity = "0";
    quoi.forEach(n => { n.style.boxSizing = "border-box"; n.style.height = n.offsetHeight + "px"; n.style.overflow = "hidden"; });
    void s.r.offsetHeight;
    quoi.forEach(n => { n.style.transition = ["height", "margin", "padding"].map(k => k + " .32s cubic-bezier(.32,.72,0,1)").join() + ",opacity .2s ease-out";
      ["height", "marginTop", "marginBottom", "paddingTop", "paddingBottom"].forEach(k => n.style.setProperty(k.replace(/[A-Z]/g, c => "-" + c.toLowerCase()), "0px", "important")); if (n !== s.r) n.style.opacity = "0"; });
    setTimeout(fin, 340);
  }
  const compte = l => { const t = l.previousElementSibling, sm = t && t.classList.contains("v9-h2") && t.querySelector("small"); if (sm) sm.textContent = l.querySelectorAll(".v9-r").length; };

  /* ---------- la 1re fois (Marie, 22/12 : « quand elle descend, qu'il y ait un petit effet pour qu'elle comprenne ») ----------
     Dès qu'une ligne qui se glisse est bien visible et que l'écran ne bouge plus, elle glisse un peu toute seule, montre la corbeille, et revient. Pas de phrase.
     Une fois par jour, 3 jours au plus, et plus jamais dès qu'elle a fait le geste elle-même. Un doigt posé pendant ce temps prend la main. */
  const CLE = "loginail-glisse-indice", memoire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const note = o => { try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) {} };
  const sait = () => { const m = memoire(); if (!m.su) note({ ...m, su: 1 }); };
  let tInd = 0, tTenue = 0;
  function bientot(ms) { clearTimeout(tInd); tInd = setTimeout(indice, ms); }
  function indice() {
    if (document.hidden || G || occupe() || E.classList.contains("fe") || typeof S === "undefined" || S.onglet !== "acc") return;
    const m = memoire(), j = new Date().toDateString(); if (m.su || (m.n || 0) >= 3 || m.j === j) return;
    const c = E.getBoundingClientRect(), z = zoomDe(), haut = c.top + 70 * z, bas = c.bottom - 110 * z;   /* pas sous la bande du haut ni la barre du bas */
    const r = [...E.querySelectorAll('.vue.on[data-p="acc"] ' + LISTE + " .v9-r[data-v9x]")].find(x => { const b = x.getBoundingClientRect(); if (!b.height || b.top < haut || b.bottom > bas) return false;
      const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return t && x.contains(t); });   /* rien par-dessus (la visite, une fenêtre) */
    if (!r || r.__gs) return;
    note({ ...m, n: (m.n || 0) + 1, j });
    const s = INDICE = etat(r);
    ressort(s, -s.B, 0, 0.6, () => { tTenue = setTimeout(() => { if (INDICE === s) ressort(s, 0, 0, 0.55, () => range(s)); }, 650); });
  }
  const prendLaMain = () => { if (!INDICE) return; clearTimeout(tTenue); OUVERT = INDICE; INDICE = null; };   /* un doigt arrive : la ligne se comporte comme si elle l'avait ouverte */

  /* ---------- le doigt ---------- */
  function debut(x, y, t) {
    prendLaMain(); G = null; if (!t || !t.closest) return;
    const r = t.closest(LISTE + " .v9-r[data-v9x]");
    if (OUVERT && OUVERT.r !== r) { if (OUVERT.r.isConnected) ferme(OUVERT); else OUVERT = null; }
    if (!r || !E.contains(r) || !r.querySelector(".v9-enl") || t.closest(".v9-enl")) return;
    const s = r.__gs || null; if (s && s.fini) return;
    G = { r, s, x0: x, y0: y, z: zoomDe(), d0: s ? s.x : 0, sens: "", h: [{ x, t: performance.now() }] };
    if (s && s.raf) { cancelAnimationFrame(s.raf); s.raf = 0; G.sens = "x"; }   /* rattrapée en route */
  }
  function bouge(x, y, e) {
    if (!G) return; const dx = x - G.x0, dy = y - G.y0;
    if (!G.sens) {
      if (Math.abs(dx) < DEPART && Math.abs(dy) < DEPART) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.2 || (dx > 0 && !G.s)) { const s = G.s; G = null; if (s) ferme(s); return; }   /* elle fait défiler */
      G.sens = "x"; G.x0 += Math.sign(dx) * DEPART;   /* la ligne part de sous le doigt, sans saut de 10 px */
      try { getSelection().removeAllRanges(); } catch (er) {}
    }
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    const s = G.s || (G.s = etat(G.r));
    G.h.push({ x, t: performance.now() }); if (G.h.length > 8) G.h.shift();
    let d = G.d0 + (x - G.x0) / G.z; if (d > 0) d = 0; if (d < -s.l) d = -s.l;
    pose(s, d);
  }
  const vitesse = (h, z) => { const n = { x: h[h.length - 1].x, t: performance.now() }, a = h.find(p => n.t - p.t < 90); return a && n.t > a.t ? (n.x - a.x) / (n.t - a.t) / z : 0; };   /* px par ms ; 0 si le doigt s'est arrêté avant de lâcher */
  function fin(e) {
    if (!G) return; const g = G; G = null;
    if (!g.sens) { if (g.s) { if (e && e.cancelable) e.preventDefault(); avaleClic = Date.now(); ferme(g.s); } return; }   /* toucher la ligne ouverte : elle se referme, rien d'autre */
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation(); avaleClic = Date.now();
    const s = g.s; if (!s) return libre();
    const v = vitesse(g.h, g.z), d = -s.x;
    if (d > plein(s) && v < VITE) { sait(); return supprime(s, v * 1000); }
    if (Math.abs(v) > VITE) return v < 0 ? (sait(), ouvre(s, v * 1000)) : ferme(s, v * 1000);
    d > s.B * 0.5 ? (sait(), ouvre(s, v * 1000)) : ferme(s, v * 1000);
  }
  const lache = () => { const g = G; G = null; if (g && g.s) ferme(g.s); };

  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else lache(); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  document.addEventListener("touchend", fin, { capture: true, passive: false });
  document.addEventListener("touchcancel", lache, true);
  document.addEventListener("mousedown", e => { if (!e.button && !e.sourceCapabilities?.firesTouchEvents) debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener("mousemove", e => { if (G) e.buttons === 1 ? bouge(e.clientX, e.clientY, e) : lache(); }, true);
  document.addEventListener("mouseup", e => { if (G) fin(e); }, true);
  document.addEventListener("dragstart", e => { if (e.target.closest && e.target.closest(LISTE + " .v9-r[data-v9x]")) e.preventDefault(); }, true);   /* à la souris : « Écrire » est un lien */
  document.addEventListener("scroll", () => { prendLaMain(); if (OUVERT && !G) ferme(OUVERT); if (!G) bientot(500); }, { capture: true, passive: true });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { lache(); prendLaMain(); if (OUVERT) range(OUVERT); } });
  addEventListener("click", e => {
    if (moi || !e.target.closest) return;
    const b = e.target.closest(LISTE + ' [data-v9="enlever"]');
    if (b) { const r = b.closest(".v9-r"); if (!r) return; e.stopImmediatePropagation(); e.preventDefault(); supprime(etat(r), 0); return; }
    if (Date.now() - avaleClic < 400) { avaleClic = 0; e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);

  const st = document.createElement("style"); st.id = "glisse-supprimer-css";
  st.textContent = `html.v9 #E ${LISTE} .v9-r[data-v9x] .v9-av{z-index:1;-webkit-touch-callout:none}
html.v9 #E .v9-r.ouvre .v9-av,html.v9 #E .v9-r.ouvre .v9-av:active{background:#fff}
html.v9 #E .v9-enl{inset:0;width:100%;margin:0;padding:0;background:none;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9-enl .gs-p{position:absolute;right:${BORD}px;top:50%;height:${ROND}px;width:${ROND}px;margin-top:-${ROND / 2}px;border-radius:${ROND / 2}px;background:var(--n9-nuit,#1C2B4B);color:#fff;transform-origin:calc(100% - ${ROND / 2}px) 50%}
html.v9 #E .v9-enl.gs-g .gs-p{right:0;top:0;height:100%;margin-top:0;border-radius:24px;overflow:hidden}
html.v9 #E .v9-enl.gs-g .gs-p svg{width:26px;height:26px;right:9px;top:calc(50% - 13px)}
html.v9 #E .v9-enl:active .gs-p{opacity:.8!important}
html.v9 #E .v9-enl .gs-p svg{position:absolute;right:${(ROND - 21) / 2}px;top:${(ROND - 21) / 2}px}`;
  document.head.appendChild(st);
})();
