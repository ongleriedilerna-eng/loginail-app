/* ===== 08/12 (Marie, vidéo de Google Agenda : « j'aime cette option de pouvoir agrandir ») =====
   Planning, vue Jour : on écarte deux doigts → les heures grandissent ; on les rapproche → elles rapetissent (jusqu'à voir toute la journée).
   - Pendant le geste, les heures suivent les doigts 1 pour 1 (compétence « gestures ») : l'heure qui est entre les deux doigts reste sous les doigts.
   - Au-delà des limites, ça résiste (élastique), puis ça revient en douceur quand on lâche (ressort). « Réduire les animations » : retour direct.
   - La taille choisie est retenue : le lendemain, les autres jours, la journée voisine qui glisse (jour-glisse.js) ont la même taille.
   - Sur ordinateur : pincer sur le pavé tactile (ou Ctrl + molette) fait pareil.
   - Rien ne change tant qu'elle n'a pas pincé : l'appli garde sa taille automatique (vernis.js, fix-planning.js).
   Chargé EN DERNIER : il agrandit le dessin fini (après vernis.js, fix-planning.js, egal-planning.js, pause.js). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const CLE = "loginail-agenda-heure", MIN_ABS = 20, MAX = 220, doux = matchMedia("(prefers-reduced-motion: reduce)");
  const VUE = '.vue.on[data-p="ag"]:not(.jg-voisine) .pap';
  /* 09/12 soir (Marie : « pour Jour, faut pas qu'on le fasse bouger en petit ou en grand ») : la journée garde sa taille ;
     pincer en Jour sert seulement à passer en 3 jours (pincer-vues.js). La taille qu'elle avait choisie est oubliée. */
  const FIXE = true;
  if (FIXE) try { localStorage.removeItem(CLE); } catch (e) {}
  const lit = () => { if (FIXE) return 0; try { const v = +localStorage.getItem(CLE); return v > 0 ? v : 0; } catch (e) { return 0; } };
  const ecrit = v => { try { localStorage.setItem(CLE, String(Math.round(v * 10) / 10)); } catch (e) {} };
  const num = v => parseFloat(v);
  const ech = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };

  /* ---------- le dessin de base (celui de l'appli), retenu une fois par journée dessinée ---------- */
  const base = p => {
    if (p.__pz) return p.__pz;
    const pl = p.querySelector(".pl"); if (!pl) return null;
    const plh = num(getComputedStyle(p).getPropertyValue("--plh")) || pl.offsetHeight || 30, n = p.querySelectorAll(".pl").length;
    const els = [...p.querySelectorAll(":scope>.pr,:scope>.v-now")].map(el => ({ el, t: num(el.style.top), h: num(el.style.height) }));
    p.__pz = { plh, k: +p.dataset.k || 1, n, els };
    return p.__pz;
  };
  /* limites d'une heure, en points : au plus petit, toute la journée tient à l'écran (jamais plus grand que le dessin de base) */
  const bornes = (p, B) => {
    const cs = getComputedStyle(p), place = p.clientHeight - (num(cs.paddingTop) || 0) - (num(cs.paddingBottom) || 0);
    const h0 = B.plh * 2, tout = place / (B.n / 2);
    return [Math.max(MIN_ABS, Math.min(h0, tout)), MAX];
  };
  /* pose une heure de H points ; tout le reste (pause, créneaux, rendez-vous) suit */
  const pose = (p, H) => {
    const B = base(p); if (!B) return;
    const z = H / (B.plh * 2);
    p.style.setProperty("--plh", (B.plh * z).toFixed(3) + "px");
    p.dataset.k = (B.k * z).toFixed(4);   /* déplacer un rendez-vous au doigt (suite.js) compte avec cette échelle */
    B.els.forEach(({ el, t, h }) => {
      if (!isNaN(t)) el.style.top = (t * z).toFixed(2) + "px";
      if (!isNaN(h) && el.classList.contains("pr")) {
        const hh = h * z; el.style.height = hh.toFixed(2) + "px";
        el.classList.toggle("v-mini", hh < 22);
        el.classList.toggle("v-une", hh < 34); el.classList.toggle("v-deux", hh >= 34 && hh < 49.5);
      }
    });
    p.__pzH = H;
  };
  const hauteur = p => p.__pzH || (base(p) ? base(p).plh * 2 : 60);

  /* ---------- après chaque dessin : la taille qu'elle a choisie ---------- */
  let cle = "";
  const applique = (p, garde) => {
    const H = lit(); if (!H || !p || p.dataset.k == null) return false;
    const B = base(p); if (!B) return false;
    const [a, b] = bornes(p, B); pose(p, Math.max(a, Math.min(b, H)));
    if (garde && S.papY != null) p.scrollTop = S.papY;
    return true;
  };
  const r0 = rendu;
  rendu = function () {
    const out = r0.apply(this, arguments);
    try {
      const p = E.querySelector(VUE), k = S.jour ? new Date(S.jour).toDateString() : "", autre = !!cle && k !== cle; cle = k;
      if (p && applique(p, !autre) && autre) {
        /* un autre jour : on se place comme fix-planning.js (maintenant, sinon le 1er rendez-vous, sinon 9 h), à la nouvelle taille */
        const n = p.querySelector(".v-now"), prs = [...p.querySelectorAll(":scope>.pr:not(.barre)")];
        let y = n && memeJour(S.jour, new Date()) ? n.offsetTop - 90 : prs.length ? Math.min(...prs.map(x => x.offsetTop)) - 30 : ((p.querySelector('.pl[data-m="540"]') || {}).offsetTop || 0) - 20;
        y = Math.max(0, Math.min(Math.round(y), p.scrollHeight - p.clientHeight)); p.scrollTop = y; S.papY = y;
      }
    } catch (e) { console.warn(e); }
    return out;
  };
  /* la journée voisine qui glisse sous le doigt a la même taille */
  const aj0 = window.__agAjuste;
  if (aj0) window.__agAjuste = p => { aj0(p); try { applique(p, false); } catch (e) {} };

  /* ---------- le geste ---------- */
  let G = null, anim = 0;
  const stop = () => { if (anim) cancelAnimationFrame(anim); anim = 0; };
  /* l'heure sous le point y (écran) reste sous ce point. m = l'heure accrochée au début du geste (en heures depuis le haut) :
     on la remet sous les doigts à chaque image, même si le haut du Planning se replie pendant le geste (v9) */
  const lieu = (p, y) => { const r = p.getBoundingClientRect(); return [(y - r.top) / ech(), num(getComputedStyle(p).paddingTop) || 0]; };
  const heureSous = (p, y) => { const [loc, pad] = lieu(p, y); return (p.scrollTop + loc - pad) / hauteur(p); };
  const zoomAutour = (p, H, y, m) => {
    if (m == null) m = heureSous(p, y);
    pose(p, H);
    const [loc, pad] = lieu(p, y);
    p.scrollTop = m * H + pad - loc;
    S.papY = p.scrollTop;
  };
  const elastique = (v, a, b) => v < a ? a - (a - v) * .25 / (1 + (a - v) / a) : v > b ? b + (v - b) * .25 / (1 + (v - b) / b) : v;
  /* au lâcher, hors limites : retour par un ressort (sans rebond, aucune force n'est donnée), autour du même point */
  const revient = (p, y) => {
    const B = base(p); if (!B) return;
    const [a, b] = bornes(p, B), H = hauteur(p), but = Math.max(a, Math.min(b, H));
    ecrit(but);
    const m = heureSous(p, y);
    if (Math.abs(but - H) < .5) { if (but !== H) zoomAutour(p, but, y, m); return; }
    if (doux.matches) { zoomAutour(p, but, y, m); return; }
    let x = H, v = 0, t0 = performance.now();
    const k = 380, amort = 2 * Math.sqrt(k);   /* amortissement critique */
    const pas = now => {
      const dt = Math.min(.032, (now - t0) / 1000); t0 = now;
      v += (-k * (x - but) - amort * v) * dt; x += v * dt;
      if (Math.abs(x - but) < .3 && Math.abs(v) < 3) { zoomAutour(p, but, y, m); anim = 0; return; }
      zoomAutour(p, x, y, m); anim = requestAnimationFrame(pas);
    };
    stop(); anim = requestAnimationFrame(pas);
  };

  const ecart = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const milieu = t => (t[0].clientY + t[1].clientY) / 2;
  const cible = t => { const x = (t[0].clientX + t[1].clientX) / 2, y = milieu(t), el = document.elementFromPoint(x, y), p = el && el.closest && el.closest(".pap");
    return p && p.matches(VUE) && !E.classList.contains("fe") ? p : null; };

  const prend = (p, t) => {
    stop(); if (window.__annuleGlisseJour) window.__annuleGlisseJour();
    G = { p, d0: ecart(t), H0: hauteur(p), y: milieu(t), m: heureSous(p, milieu(t)) };
    E.classList.add("pz-en-cours");
  };
  window.addEventListener("touchstart", e => {
    if (e.touches.length !== 2) return;
    const p = cible(e.touches); if (!p || !base(p)) return;
    prend(p, e.touches);
  }, { capture: true, passive: true });
  /* 09/12 : elle arrive en Jour en écartant les doigts depuis 3 jours (pincer-vues.js) : le même geste continue ici, les heures grandissent */
  window.__pzPrend = t => { const p = E.querySelector(VUE); if (p && base(p) && t && t.length === 2) prend(p, t); };
  const bouge = e => {
    if (!G) return;
    e.preventDefault(); e.stopImmediatePropagation();   /* ni défilement, ni changement de jour, ni déplacement de rendez-vous pendant qu'elle pince */
    if (e.touches.length < 2) return;
    if (FIXE) {   /* rien ne bouge ; doigts assez rapprochés → 3 jours, et le même geste continue */
      if (ecart(e.touches) / G.d0 < .75 && window.__pvVers) { G = null; E.classList.remove("pz-en-cours"); window.__pvVers("3j", e.touches); }
      return;
    }
    const B = base(G.p), [a, b] = bornes(G.p, B), y = milieu(e.touches);
    const brut = G.H0 * ecart(e.touches) / G.d0, H = elastique(brut, a, b);
    /* 09/12 (Marie : « plus on rapetisse, plus ça passe sur 3 jours, 1 semaine, 1 mois ») : toute la journée tient déjà à l'écran
       et elle rapproche encore les doigts → on passe en 3 jours, et le même geste continue (pincer-vues.js) */
    if (brut < a * .8 && window.__pvVers) {
      const p = G.p; G = null; E.classList.remove("pz-en-cours");
      pose(p, a); ecrit(a);
      window.__pvVers("3j", e.touches);
      return;
    }
    /* l'heure accrochée suit le milieu des doigts : deux doigts qui montent ou descendent ensemble font aussi défiler, comme dans Google Agenda */
    G.y = y; zoomAutour(G.p, H, y, G.m);
  };
  window.addEventListener("touchmove", bouge, { capture: true, passive: false });
  const fin = e => {
    if (!G) return;
    if (e.touches && e.touches.length) { e.stopImmediatePropagation(); return; }   /* un doigt reste posé : on attend qu'il se lève */
    const p = G.p, y = G.y; G = null; E.classList.remove("pz-en-cours"); avale = Date.now();
    if (!FIXE) revient(p, y);
  };
  /* 14/12 (Marie) : juste après un pincement en Jour, pas de « toucher » qui ouvrirait un rendez-vous ou un créneau */
  let avale = 0;
  window.addEventListener("click", e => { if (Date.now() - avale < 400 && e.target.closest && e.target.closest('.vue[data-p="ag"]')) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  window.__pzBouge = bouge; window.__pzFin = fin;   /* 09/12 : pincer-vues.js les appelle quand le doigt est posé sur une vue redessinée */
  window.addEventListener("touchend", fin, true);
  window.addEventListener("touchcancel", fin, true);
  /* Safari : pas de zoom de toute la page par-dessus */
  ["gesturestart", "gesturechange"].forEach(n => document.addEventListener(n, e => { if (G || (e.target.closest && e.target.closest(".pap"))) e.preventDefault(); }, { passive: false }));

  /* ordinateur : pincer sur le pavé tactile = molette + Ctrl */
  let fW = 0, fW2 = 0;
  E.addEventListener("wheel", e => {
    if (!e.ctrlKey) return;
    const p = e.target.closest && e.target.closest(".pap"); if (!p || !p.matches(VUE) || !base(p)) return;
    e.preventDefault(); stop();
    if (FIXE) { if (e.deltaY > 0 && window.__pvVers) { fW2 += e.deltaY; if (fW2 > 60) { fW2 = 0; window.__pvVers("3j", null); } } else fW2 = 0; return; }
    const B = base(p), [a, b] = bornes(p, B), H = hauteur(p);
    if (H <= a + .5 && e.deltaY > 0 && window.__pvVers) { fW2 += e.deltaY; if (fW2 > 60) { fW2 = 0; clearTimeout(fW); window.__pvVers("3j", null); } return; }   /* 09/12 : toute la journée tient, elle continue → 3 jours */
    fW2 = 0;
    zoomAutour(p,elastique(Math.max(a * .7, Math.min(b * 1.3, H * Math.exp(-e.deltaY * .01))), a, b), e.clientY);
    clearTimeout(fW); fW = setTimeout(() => revient(p, e.clientY), 160);
  }, { passive: false });

  const st = document.createElement("style");
  st.textContent = `#E .vue[data-p="ag"] .pap{touch-action:pan-x pan-y}
#E.pz-en-cours .vue[data-p="ag"] .pap{scroll-behavior:auto!important}
#E.pz-en-cours .vue[data-p="ag"] .pap :is(.pr,.pl,.v-now,.v-pause){transition:none!important;animation:none!important}`;
  document.head.appendChild(st);
})();
