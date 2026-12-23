/* ===== 09/12 (Marie : « l'effet qu'on a mis à Jour, qui l'agrandit et le rétrécit : plus on rapetisse, plus ça passe sur 3 jours, 1 semaine, 1 mois ») =====
   Planning : pincer change de vue, comme l'app Photos de l'iPhone (années → mois → jours).
   - Rapprocher les doigts : Jour (toute la journée tient déjà) → 3 jours → Semaine → Mois. Les écarter : le chemin inverse, jusqu'au Jour (qui garde sa taille : 09/12 soir, Marie : « pour Jour, faut pas qu'on le fasse bouger en petit ou en grand »).
   - Un seul geste peut tout enchaîner : à chaque marche, la nouvelle vue arrive sous les doigts et continue de les suivre.
   - En écartant, on entre LÀ OÙ SONT LES DOIGTS : le jour touché du mois, la colonne touchée de la semaine.
   - Pendant le geste la vue suit les doigts 1 pour 1 (compétence « gestures ») ; au lâcher, un ressort sans rebond la remet en place.
     Au bout (Mois), ça résiste (élastique). « Réduire les animations » : pas de ressort, la vue se pose tout de suite.
   - Sur ordinateur : pincer sur le pavé tactile (Ctrl + molette) fait pareil.
   - Le menu (rond à 3 traits) reste : le geste est un raccourci en plus, rien ne disparaît.
   Chargé APRÈS agenda-vues.js et pincer.js (qui lui passe la main en Jour). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const ORDRE = ["jour", "3j", "semaine", "mois"], doux = matchMedia("(prefers-reduced-motion: reduce)");
  const RAPPROCHE = .75, ECARTE = 1.3, ARRIVE_PETIT = 1.18, ARRIVE_GRAND = .85;   /* seuils d'une marche, et taille de la vue qui arrive */
  const mode = () => (window.__agMode ? window.__agMode() : "jour");
  const zone = () => E.querySelector('.vue.on[data-p="ag"] [data-av-z]');
  const ech = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const ecart = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const mil = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  const libre = () => S.onglet === "ag" && !E.classList.contains("fe") && !S.moisOuvert && !E.querySelector(".av-verre,.av-menu");

  /* ---------- dessiner : la vue grandit ou rapetisse autour des doigts ---------- */
  const origine = (z, x, y) => { const r = z.getBoundingClientRect(), k = ech(); z.style.transformOrigin = `${((x - r.left) / k).toFixed(1)}px ${((y - r.top) / k).toFixed(1)}px`; };
  const dessine = (z, s) => {
    if (!z) return;
    z.style.transform = `scale(${s.toFixed(4)})`;
    z.style.opacity = Math.max(.5, 1 - Math.abs(Math.log(s)) * 1.6).toFixed(3);   /* la vue pâlit un peu quand elle va changer */
  };
  const nettoie = z => { if (z) { z.style.transform = ""; z.style.opacity = ""; z.style.transformOrigin = ""; z.style.willChange = ""; } };
  /* au bout (Mois, ou Jour par ici) : ça résiste */
  const elastique = (s, bas) => bas && s < 1 ? 1 - (1 - s) * .25 : s;

  let P = null, anim = 0;
  const stop = () => { if (anim) cancelAnimationFrame(anim); anim = 0; };
  /* au lâcher : ressort à amortissement critique (aucune force n'est donnée : pas de rebond) */
  const revient = (z, s) => {
    stop();
    if (!z || !z.isConnected) return;
    if (doux.matches || Math.abs(s - 1) < .002) return nettoie(z);
    let x = s, v = 0, t0 = performance.now();
    const k = 420, am = 2 * Math.sqrt(k);
    const pas = now => {
      const dt = Math.min(.032, (now - t0) / 1000); t0 = now;
      v += (-k * (x - 1) - am * v) * dt; x += v * dt;
      if (!z.isConnected) { anim = 0; return; }
      if (Math.abs(x - 1) < .002 && Math.abs(v) < .02) { nettoie(z); anim = 0; return; }
      dessine(z, x); anim = requestAnimationFrame(pas);
    };
    anim = requestAnimationFrame(pas);
  };

  /* ---------- quel jour, en entrant dans une vue plus petite : celui qui est sous les doigts ---------- */
  const jourSous = (x, y) => {
    const z = zone(); if (!z) return null;
    const el = document.elementFromPoint(x, y), c = el && el.closest && el.closest("[data-av-j]");
    if (mode() === "mois") return c && z.contains(c) ? { j: new Date(c.dataset.avJ) } : null;
    const cols = [...z.querySelectorAll(".av-col[data-av-j]")]; if (!cols.length) return null;
    let i = cols.findIndex(k => { const r = k.getBoundingClientRect(); return x >= r.left && x <= r.right; });
    if (i < 0) i = x < cols[0].getBoundingClientRect().left ? 0 : cols.length - 1;
    return { j: new Date(cols[i].dataset.avJ), i, n: cols.length };
  };
  const cible = (dir, x, y) => {
    const m = mode(), k = ORDRE.indexOf(m) + dir; if (k < 0 || k >= ORDRE.length) return null;
    const vers = ORDRE[k]; if (window.__peBorne && window.__peBorne(vers)) return null;   /* 24/12 : elle écrit sur son planning (ecrire-planning.js) : semaine ou 3 jours */
    if (dir > 0) return { vers, jour: S.jour };   /* plus large : autour du jour où elle est */
    const s = jourSous(x, y); if (!s) return { vers, jour: S.jour };
    if (vers === "3j" && s.n === 7) {   /* de la semaine aux 3 jours : la colonne touchée reste à peu près sous le doigt */
      const d = new Date(s.j); d.setDate(d.getDate() - Math.round(s.i / 6 * 2)); return { vers, jour: d };
    }
    return { vers, jour: s.j };
  };

  /* ---------- une marche : on change de vue, et la nouvelle arrive sous les doigts ---------- */
  const marche = async (vers, jour, x, y, dir, t) => {
    if (!window.__agVue) return false;
    const vieille = zone(); stop();
    if (!(await window.__agVue(vers, jour))) { nettoie(vieille); return false; }
    if (vers === "jour") {   /* en Jour, pincer.js reprend le geste : les heures grandissent sous les doigts */
      const p = E.querySelector('.vue.on[data-p="ag"] .pap');
      if (p && !doux.matches && p.animate) p.animate([{ transform: "scale(.94)", opacity: .55 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.22,.8,.28,1)" });
      if (t && window.__pzPrend) window.__pzPrend(t);
      return "jour";
    }
    const z = zone(); if (!z) return false;
    origine(z, x, y); z.style.willChange = "transform";
    const s = dir > 0 ? ARRIVE_PETIT : ARRIVE_GRAND;
    dessine(z, s);
    return { z, s };
  };

  /* ---------- le geste à deux doigts ---------- */
  const commence = (t, z, s) => {
    const [x, y] = mil(t);
    if (z) { origine(z, x, y); z.style.willChange = "transform"; }
    P = { d0: ecart(t), s0: s, s, z, x, y, attend: false, t, cibles: cibles(t, P) };
  };
  /* le toucher reste attaché à l'élément touché au départ ; la vue redessinée l'a enlevé de la page, ses touchers n'arrivent plus
     à la fenêtre : on les écoute sur lui (pour ce module, et pour pincer.js quand il a repris en Jour) */
  /* chaque doigt a son élément touché : on les garde tous */
  const cibles = (t, avant) => [...new Set([...(avant && avant.cibles || []), ...[...(t || [])].map(x => x.target)])];
  const relaie = L => (L || []).forEach(el => {
    if (!el || el.isConnected || el.__pv) return; el.__pv = 1;
    el.addEventListener("touchmove", e => { if (P) bouge(e); else if (window.__pzBouge) window.__pzBouge(e); }, { passive: false });
    const f = e => { if (P) fin(e); else if (window.__pzFin) window.__pzFin(e); };
    el.addEventListener("touchend", f); el.addEventListener("touchcancel", f);
  });
  /* appelé par pincer.js : en Jour, toute la journée tient et elle rapproche encore les doigts */
  window.__pvVers = async (vers, t) => {
    if (P || !libre()) return;
    const x = t ? mil(t)[0] : innerWidth / 2, y = t ? mil(t)[1] : innerHeight / 2;
    if (t) P = { attend: true, t, x, y, s: 1, s0: 1, d0: ecart(t), z: null, cibles: cibles(t) };
    const r = await marche(vers, S.jour, x, y, 1, t);
    relaie(P ? P.cibles : cibles(t));
    if (!r) { P = null; return; }
    if (!t || !P) { revient(r.z, r.s); return; }   /* molette, ou doigts déjà levés */
    commence(P.t, r.z, r.s);
  };

  window.addEventListener("touchstart", e => {
    if (P && !P.attend && e.touches.length === 2) { nettoie(P.z); P = null; }   /* un lâcher perdu ne bloque jamais le geste suivant */
    if (e.touches.length !== 2 || P || !libre() || mode() === "jour") return;
    const [x, y] = mil(e.touches), el = document.elementFromPoint(x, y), z = zone();
    if (!z || !el || !el.closest || !el.closest('.vue.on[data-p="ag"]')) return;
    stop(); nettoie(z);
    commence(e.touches, z, 1);
  }, { capture: true, passive: true });

  const bouge = e => {
    if (!P) return;
    e.preventDefault(); e.stopImmediatePropagation();   /* ni défilement, ni semaine qui glisse pendant qu'elle pince */
    if (e.touches.length < 2) return;
    P.t = e.touches;
    if (P.attend) return;   /* la vue suivante arrive */
    const [x, y] = mil(e.touches), m = mode();
    const brut = P.s0 * ecart(e.touches) / P.d0;
    P.x = x; P.y = y;
    const dir = brut < RAPPROCHE ? 1 : brut > ECARTE ? -1 : 0;
    const c = dir && cible(dir, x, y);
    if (c) {
      P.attend = true;
      marche(c.vers, c.jour, x, y, dir, e.touches).then(r => {
        if (P) { P.cibles = cibles(P.t, P); relaie(P.cibles); }
        if (!P) { if (r && r.z) revient(r.z, r.s); return; }
        if (r === "jour") { P = null; return; }   /* pincer.js a pris la suite */
        if (!r) { P.attend = false; return; }
        commence(P.t, r.z, r.s);
      });
      return;
    }
    const bout = window.__peBorne && window.__peBorne(ORDRE[ORDRE.indexOf(m) + (brut < 1 ? 1 : -1)]);   /* au bout : ça résiste */
    P.s = bout ? 1 + (brut - 1) * .25 : elastique(brut, m === "mois");
    if (P.z && P.z.isConnected) dessine(P.z, P.s);
  };
  window.addEventListener("touchmove", bouge, { capture: true, passive: false });

  let avale = 0;
  const fin = e => {
    if (!P) return;
    if (e.touches && e.touches.length) { e.stopImmediatePropagation(); return; }   /* un doigt reste posé : on attend qu'il se lève */
    const p = P; P = null; avale = Date.now();
    if (!p.attend) revient(p.z, p.s);
  };
  window.addEventListener("touchend", fin, true);
  window.addEventListener("touchcancel", fin, true);
  /* juste après un pincement, pas de « toucher » qui ouvrirait un jour ou un rendez-vous */
  window.addEventListener("click", e => { if (Date.now() - avale < 400 && e.target.closest && e.target.closest('.vue[data-p="ag"]')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

  /* ---------- ordinateur : pincer sur le pavé tactile = molette + Ctrl ---------- */
  let W = null, fW = 0;
  E.addEventListener("wheel", e => {
    if (!e.ctrlKey || mode() === "jour" || !libre()) return;
    const z = zone(); if (!z || !e.target.closest || !e.target.closest('.vue.on[data-p="ag"]')) return;
    e.preventDefault();
    if (W && W.attend) return;
    if (!W || W.z !== z) { stop(); origine(z, e.clientX, e.clientY); W = { z, s: 1 }; }
    const brut = W.s * Math.exp(-e.deltaY * .01);
    const dir = brut < RAPPROCHE ? 1 : brut > ECARTE ? -1 : 0, c = dir && cible(dir, e.clientX, e.clientY);
    clearTimeout(fW);
    if (c) {
      W.attend = true;
      marche(c.vers, c.jour, e.clientX, e.clientY, dir, null).then(r => { W = r && r.z ? { z: r.z, s: r.s } : null; if (W) fW = setTimeout(() => { revient(W.z, W.s); W = null; }, 160); });
      return;
    }
    W.s = Math.max(.6, Math.min(1.6, brut));
    dessine(z, elastique(W.s, mode() === "mois"));
    fW = setTimeout(() => { if (W) revient(W.z, elastique(W.s, mode() === "mois")); W = null; }, 160);
  }, { passive: false });

  /* Safari : pas de zoom de toute la page par-dessus ; la vue reste au-dessus de son voisinage pendant qu'elle grandit */
  ["gesturestart", "gesturechange"].forEach(n => document.addEventListener(n, e => { if (P || (e.target.closest && e.target.closest('.vue[data-p="ag"] [data-av-z]'))) e.preventDefault(); }, { passive: false }));
  const st = document.createElement("style");
  st.textContent = `#E .vue[data-p="ag"] [data-av-z][style*="scale"]{position:relative;z-index:3;animation:none!important}`;
  document.head.appendChild(st);
})();
