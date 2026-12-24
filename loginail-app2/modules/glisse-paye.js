/* ===== 16/12 (Marie : « si je glisse le "à récupérer 30 €", faut que ça me mette c'est payé. Faut le bouton c'est payé, mais faut que si je glisse, ça marche aussi ») =====
   Une somme à récupérer se règle aussi EN GLISSANT, comme un mail qu'on glisse dans l'iPhone :
   - le rendez-vous ouvert : « À récupérer : 30 € · C'est payé » (.dt-ban) et la ligne du bas « À récupérer aussi » (.dt-bas) ;
   - la fiche de la cliente : « À récupérer : 30 € · Payé » (.dt-l).

   20/12 (Marie : « il faut revoir quand ça glisse, c'est pas assez Apple ») : le geste refait comme Mail sur l'iPhone.
   - 24/12 (Marie : « le payé, il est vert, il faut qu'on le mette bleu foncé ») : fond bleu nuit, le même que le rond « Supprimer » (glisse-supprimer.js).
   - Petit glissement : la ligne RESTE OUVERTE sur un bouton bleu nuit « ✓ Payé » qu'on touche (comme « Lu » dans Mail).
     Toucher la ligne, toucher ailleurs ou faire défiler la referme. Un petit coup rapide l'ouvre aussi.
   - Grand glissement (plus de la moitié) : le ✓ « saute » et suit le bord de la ligne = « si tu lâches, c'est fait ».
     On lâche là → la ligne part du côté du pouce, puis c'est exactement comme toucher son bouton (même enregistrement,
     même message « Camille t'a payé 30 € ✓ ») ; la place se referme en douceur. Un coup rapide seul ne paie JAMAIS (c'est de l'argent).
   - Tout bouge avec un ressort qui garde la vitesse du doigt (plus de durée fixe), et qu'on peut rattraper en route.
   - Au bout, la ligne résiste au lieu de s'arrêter net.
   Si l'enregistrement échoue, la ligne revient (rien n'est perdu). Le haut-bas reste au défilement ;
   le bord gauche (24 px) reste au geste « retour » (gestes-iphone.js). Pas de vibration (seulement déplacer un rendez-vous et
   les lettres de Clientèle). Rien ne change dans dettes.js : on « touche » son bouton. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const BORD = 24, DEPART = 10, B = 84, VITE = 0.35;
  const LIGNES = ".feuille .dt-ban, .feuille .dt-bas, .feuille .dt-l";
  const BOUTON = "[data-dtb], [data-dtall], [data-dt='paye']";
  const ICONE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const plein = s => Math.max(s.l * 0.55, B + 64);   /* au-delà : lâcher = payé */

  let G = null, OUVERT = null, avaleClic = 0, moiQuiClique = false;

  /* la ligne passe dans une enveloppe (même place, mêmes marges, mêmes arrondis) qui porte le fond bleu nuit et son bouton */
  function etat(row, btn, z) {
    if (row.__gp && row.__gp.w.isConnected) return row.__gp;
    const cs = getComputedStyle(row), w = document.createElement("div");
    w.className = "gp-w"; w.style.margin = cs.margin; w.style.borderRadius = cs.borderRadius; if (cs.cornerShape) w.style.cornerShape = cs.cornerShape;
    w.innerHTML = `<button type="button" class="gp-f" tabindex="-1" aria-label="Payé"><span class="gp-c">${ICONE}<b>Payé</b></span></button>`;
    row.before(w); w.appendChild(row);
    row.style.margin = "0"; row.style.willChange = "transform";
    const s = { row, btn, w, f: w.firstChild, c: w.firstChild.firstChild, x: 0, v: 0, raf: 0, cote: 0, pl: false, z, l: w.getBoundingClientRect().width / z };
    s.cw = s.c.offsetWidth;
    s.f.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); if (s.x && !G) part(s, 0); });
    row.__gp = s; return s;
  }
  function deballe(s) {
    cancelAnimationFrame(s.raf); s.raf = 0;
    const w = s.w, row = s.row;
    row.style.margin = ""; row.style.transform = ""; row.style.willChange = ""; delete row.__gp;
    if (w && w.isConnected) { if (row.parentNode === w) w.before(row); w.remove(); }
    if (OUVERT === s) OUVERT = null;
  }

  /* place la ligne à x (px) et règle le fond : le ✓ reste au bord tant qu'on n'a pas dépassé la moitié, puis suit la ligne */
  function pose(s, x) {
    s.x = x;
    s.row.style.transform = x ? `translate3d(${x}px,0,0)` : "";
    const cote = x > 0 ? 1 : x < 0 ? -1 : s.cote;
    if (cote !== s.cote) { s.cote = cote; s.f.classList.toggle("droite", cote < 0); s.c.style.transition = "none"; }
    const a = Math.abs(x), pl = a > plein(s);
    if (pl !== s.pl) {
      s.pl = pl; s.f.classList.toggle("plein", pl);
      if (!doux()) { s.c.style.transition = "transform .32s cubic-bezier(.2,.9,.25,1)"; clearTimeout(s.tc); s.tc = setTimeout(() => { s.c.style.transition = ""; }, 330); }
    }
    const centre = pl ? a - B / 2 : Math.min(a, B) / 2, pos = centre - s.cw / 2;
    const k = Math.min(1, a / (B * 0.75));
    s.c.style.transform = `translate3d(${(s.cote < 0 ? -pos : pos).toFixed(1)}px,0,0) scale(${(0.6 + 0.4 * k).toFixed(3)})`;
    s.c.style.opacity = k.toFixed(3);
    /* 24/12 : le bleu nuit ne se pose que du côté qui s'ouvre (et un peu sous la ligne) : sinon un fin trait foncé se voyait dans les coins de l'autre côté */
    const cache = Math.max(0, s.l - a - 40).toFixed(1); s.f.style.clipPath = s.cote < 0 ? `inset(0 0 0 ${cache}px)` : `inset(0 ${cache}px 0 0)`;
  }

  /* ressort sans rebond (amorti critique, comme Apple), qui part de là où est la ligne et de la vitesse du doigt (px/s) */
  function ressort(s, cible, v0, rep, fini, sortie) {
    cancelAnimationFrame(s.raf);
    if (doux()) { s.raf = 0; s.v = 0; pose(s, cible); fini && fini(); return; }
    const w = 2 * Math.PI / rep, x0 = s.x - cible, c1 = v0 + w * x0;
    let t0 = 0;
    const pas = now => {
      if (!t0) t0 = now;
      const t = (now - t0) / 1000, e = Math.exp(-w * t), x = (x0 + c1 * t) * e, v = (c1 - w * (x0 + c1 * t)) * e;
      s.v = v;
      if ((Math.abs(x) < 0.4 && Math.abs(v) < 10) || (sortie && Math.abs(cible + x) >= s.l + 2)) { s.raf = 0; s.v = 0; pose(s, cible); fini && fini(); return; }
      pose(s, cible + x); s.raf = requestAnimationFrame(pas);
    };
    s.raf = requestAnimationFrame(pas);
  }

  const ferme = (s, v) => { if (OUVERT === s) OUVERT = null; ressort(s, 0, v || 0, 0.32, () => deballe(s)); };
  const ouvre = (s, cote, v) => { if (OUVERT && OUVERT !== s) ferme(OUVERT); OUVERT = s; ressort(s, cote * B, v || 0, 0.38); };

  /* c'est payé : la ligne part du côté du pouce, à la vitesse du lâcher (au moins vive), puis on touche son bouton */
  function part(s, v) {
    if (OUVERT === s) OUVERT = null;
    const cote = s.cote || 1;
    if (!s.btn.isConnected || s.btn.disabled) return ferme(s);
    s.f.classList.add("plein"); s.f.style.pointerEvents = "none";
    s.w.style.height = s.w.getBoundingClientRect().height / s.z + "px";   /* la place ne saute pas quand la ligne s'en va */
    const vv = cote * Math.max(Math.abs(v || 0), 1400);
    ressort(s, cote * (s.l + 24), vv, 0.3, () => paie(s), true);
  }
  function paie(s) {
    moiQuiClique = true; try { s.btn.click(); } finally { moiQuiClique = false; }
    const t0 = Date.now();
    const suit = () => {
      if (!s.btn.isConnected || !s.row.isConnected || s.row.parentNode !== s.w) return referme(s);   /* payé : la ligne a été enlevée */
      if (!s.btn.disabled || Date.now() - t0 > 15000) { s.w.style.height = ""; s.f.style.pointerEvents = ""; return ferme(s); }   /* refusé : elle revient */
      setTimeout(suit, 60);
    };
    setTimeout(suit, 30);
  }
  function referme(s) {
    const w = s.w; if (!w || !w.isConnected) return;
    if (s.row.isConnected && s.row.parentNode === w) s.row.remove();
    if (doux()) { w.remove(); return; }
    w.style.transition = "height .3s cubic-bezier(.32,.72,0,1), margin .3s cubic-bezier(.32,.72,0,1), opacity .2s ease-out";
    void w.offsetHeight;
    w.style.height = "0px"; w.style.marginTop = "0px"; w.style.marginBottom = "0px"; w.style.opacity = "0";
    setTimeout(() => w.remove(), 330);
  }

  /* ---------- le doigt ---------- */
  function debut(x, y, t) {
    G = null;
    if (!t || !t.closest) return;
    if (OUVERT && (!OUVERT.w.isConnected || !OUVERT.w.contains(t))) { if (OUVERT.w.isConnected) ferme(OUVERT); else OUVERT = null; }
    if (t.closest(".gp-f") || t.closest("input,textarea,select")) return;   /* le bouton « Payé » garde son toucher */
    const row = t.closest(LIGNES); if (!row || !E.contains(row)) return;
    const btn = row.querySelector(BOUTON); if (!btn || btn.disabled) return;
    const s0 = row.__gp && row.__gp.w.isConnected ? row.__gp : null, z = zoomDe(), r = E.getBoundingClientRect();
    if (!s0 && (x - r.left) / z <= BORD) return;
    G = { row, btn, x0: x, y0: y, z, sens: null, s: s0, d0: s0 ? s0.x : 0, h: [{ x, t: performance.now() }] };
    if (s0 && s0.raf) { cancelAnimationFrame(s0.raf); s0.raf = 0; G.sens = "x"; G.attrape = true; document.documentElement.classList.add("gp-tenu"); }   /* rattrapée en route */
  }
  const elastique = (o, l) => (o * l * 0.55) / (l + 0.55 * Math.abs(o));

  function bouge(x, y, e) {
    if (!G) return;
    const dx = x - G.x0, dy = y - G.y0;
    if (!G.sens) {
      if (Math.abs(dx) < DEPART && Math.abs(dy) < DEPART) return;
      if (Math.abs(dx) <= Math.abs(dy) * 1.2) { const s = G.s; G = null; if (s && s.x) ferme(s); return; }   /* elle fait défiler */
      G.sens = "x"; try { getSelection().removeAllRanges(); } catch (er) {}   /* à la souris : pas de texte surligné en bleu */
      document.documentElement.classList.add("gp-tenu");
    }
    if (e && e.cancelable) e.preventDefault();
    if (e) e.stopPropagation();
    const s = G.s || (G.s = etat(G.row, G.btn, G.z));
    G.h.push({ x, t: performance.now() }); if (G.h.length > 8) G.h.shift();
    let d = G.d0 + (x - G.x0) / G.z;
    if (Math.abs(d) > s.l) d = Math.sign(d) * (s.l + elastique(Math.abs(d) - s.l, s.l));
    pose(s, d);
  }

  function vitesse(h, z) {   /* px par ms, sur les derniers instants */
    const n = h[h.length - 1], a = h.find(p => n.t - p.t < 90) || h[0];
    return n.t > a.t ? (n.x - a.x) / (n.t - a.t) / z : 0;
  }

  function fin(e) {
    if (!G) return; const g = G; G = null;
    if (!g.sens) {   /* un simple toucher sur une ligne ouverte la referme (comme Mail), sans toucher son bouton */
      if (g.s && g.s.x) { if (e && e.cancelable) e.preventDefault(); avaleClic = Date.now(); ferme(g.s); }
      return;
    }
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    document.documentElement.classList.remove("gp-tenu");
    avaleClic = Date.now();   /* le doigt levé ne doit pas toucher « C'est payé » par-dessous */
    const s = g.s; if (!s) return;
    const v = vitesse(g.h, g.z), a = Math.abs(s.x), cote = Math.sign(s.x) || 1, vers = Math.sign(v);
    if (a > plein(s) && !(vers === -cote && Math.abs(v) > VITE)) return part(s, v * 1000);
    if (Math.abs(v) > VITE) return vers === cote ? ouvre(s, cote, v * 1000) : ferme(s, v * 1000);
    if (a > B * 0.5) return ouvre(s, cote, v * 1000);
    ferme(s, v * 1000);
  }

  function lache() { if (!G) return; const g = G; G = null; document.documentElement.classList.remove("gp-tenu"); if (g.s) ferme(g.s); }

  /* au doigt (iPhone) */
  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target); else lache(); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  document.addEventListener("touchend", fin, { capture: true, passive: false });
  document.addEventListener("touchcancel", lache, true);
  /* à la souris (ordinateur) */
  document.addEventListener("mousedown", e => { if (!e.button && !e.sourceCapabilities?.firesTouchEvents) debut(e.clientX, e.clientY, e.target); }, true);
  document.addEventListener("mousemove", e => { if (G && e.buttons === 1) bouge(e.clientX, e.clientY, e); }, true);
  document.addEventListener("mouseup", e => { if (G) fin(e); }, true);
  addEventListener("click", e => { if (!moiQuiClique && Date.now() - avaleClic < 400 && !(e.target.closest && e.target.closest(".gp-f"))) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);
  /* on fait défiler : la ligne ouverte se referme */
  document.addEventListener("scroll", () => { if (OUVERT && !G) ferme(OUVERT); }, { capture: true, passive: true });

  const st = document.createElement("style"); st.id = "glisse-paye-css";
  st.textContent = `#E .gp-w{position:relative;overflow:hidden;isolation:isolate}
#E .gp-w>:not(.gp-f){position:relative;z-index:1}
#E .gp-f{position:absolute;inset:0;display:block;width:100%;margin:0;padding:0;border:0;border-radius:0;background:var(--n9-nuit,#1C2B4B);color:#fff;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .gp-f:active{background:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 86%,#fff)}
#E .gp-c{position:absolute;top:0;bottom:0;left:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transform-origin:center;will-change:transform}
#E .gp-f.droite .gp-c{left:auto;right:0}
#E .gp-c b{font-weight:600;font-size:13px;letter-spacing:.01em;line-height:1}
#E .dt-ban,#E .dt-bas,#E .dt-l{touch-action:pan-y;-webkit-user-select:none;user-select:none}
html.gp-tenu #E .feuille *{user-select:none;-webkit-user-select:none}
@media (prefers-reduced-motion:reduce){#E .gp-c{transition:none!important}}`;
  document.head.appendChild(st);
})();
