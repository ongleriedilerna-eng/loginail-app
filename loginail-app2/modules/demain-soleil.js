/* ===== 22/12 (D424, Marie : « demain, tu fais 9 h, midi, 14 h, 18 h », « on peut faire beaucoup mieux », puis « Le soleil ») =====
   Accueil du soir, la carte « Demain » (ou « Jeudi »…) dit TOUTE la journée, plus seulement la 1re cliente :
   · un arc du matin au soir, un morceau par cliente, des pointillés quand il n'y a personne ; au milieu, en gros, « 9 h à midi » / « 14 h à 18 h » ;
   · on attrape le soleil et on le fait glisser : l'heure, le prénom et la prestation changent sous le doigt ; dans un trou : la pause, le rendez-vous perso, ou « Libre » (la vérité de l'agenda) ;
   · toucher un morceau de l'arc y emmène le soleil ; toucher le reste de la carte ouvre « Heure par heure » (accueil-recap.js, D333), où l'on touche une cliente pour l'appeler ou lui écrire.
   À l'arrivée, UNE fois par ouverture de l'appli et seulement quand la carte se voit : le soleil fait la journée puis revient au matin. « Réduire les animations » : il ne bouge que sous le doigt.
   24/12 (D509, Marie : « pour la journée d'aujourd'hui, un peu dans le même délire de la journée de demain ») : AUSSI la carte « Aujourd'hui », dans la journée : le soleil est à l'heure
   qu'il est et avance avec elle ; derrière lui les clientes passées pâlissent ; au milieu « encore 3 clientes », l'argent, « Tu finis à… » ; on le fait glisser pour regarder, il revient tout
   seul à maintenant. À l'arrivée, il monte du matin jusqu'à maintenant, une fois.
   Appelé par accueil-parties.js (window.__demainSoleil) ; sans ce fichier, l'ancienne carte revient. 23/12 (Marie : « en bleu ciel ») : carte CLAIRE, de la couleur de l'appli de chaque pro (--n9-ciel) ; l'arc est foncé d'un cran pour se voir avec les couleurs douces. */
(function () {
  const NB = "\u00a0", MIN = 60000;
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const h = d => `${d.getHours()}${NB}h` + (d.getMinutes() ? NB + String(d.getMinutes()).padStart(2, "0") : "");
  const hFin = d => d.getHours() === 12 && !d.getMinutes() ? "midi" : h(d);
  const de = r => +new Date(r.debut), a = r => +new Date(r.fin);
  const prenom = r => String((r.clientes || {}).prenom || "").replace(/^@+/, "").trim().split(/\s+/)[0] || nomRdv(r);
  const fin = L => Math.max(...L.map(a)), borne = x => Math.max(0, Math.min(1, x));
  const eur = n => (String(euros(Math.round(n))) || "0 €").replace(" €", NB + "€"), prixR = r => prixDe(r.prix) || 0;
  /* aujourd'hui : passée (finie, pas venue), au salon, ou à venir */
  const passee = (r, n) => a(r) <= n || r.statut === "fini" || r.statut === "absente", etat = (r, n) => passee(r, n) ? "passe" : de(r) <= n ? "ici" : "";

  /* « 9 h à midi » / « 14 h à 18 h » : coupée au plus grand trou d'au moins 45 min autour de midi ; sinon d'un seul tenant */
  function plages(L) {
    const mn = t => { const d = new Date(t); return d.getHours() * 60 + d.getMinutes(); };
    let f = 0, m = null;
    L.forEach((r, i) => { if (i && de(r) - f >= 45 * MIN && mn(de(r)) > 690 && mn(f) < 870 && (!m || de(r) - f > m.t)) m = { i, t: de(r) - f }; f = Math.max(f, a(r)); });
    return (m ? [L.slice(0, m.i), L.slice(m.i)] : [L]).map(g => `${h(new Date(de(g[0])))} à ${hFin(new Date(fin(g)))}`);
  }
  /* ce qu'il y a dans les trous : la pause du jour, un rendez-vous perso ou un moment bloqué, sinon libre */
  function trous(L, d) {
    const H = window.__apAide, j = +H.minuit(d), out = [], occ = [];
    H.tous().forEach(r => { if (r.statut === "annule" || L.some(x => x.id === r.id) || !memeJour(new Date(r.debut), d)) return;
      const verrou = window.__estVerrou && __estVerrou(r); occ.push({ s: de(r), e: a(r), t: verrou || r.cliente_id ? "Bloqué" : nomRdv(r) }); });
    try { const p = window.__apRecap && __apRecap.pauseDu && __apRecap.pauseDu(d); if (p) occ.push({ s: j + p.a * MIN, e: j + p.b * MIN, t: p.a >= 660 && p.a < 900 ? "Pause du midi" : "Ta pause" }); } catch (e) {}
    /* un rendez-vous perso passe avant la pause ; deux moments pareils qui se suivent n'en font qu'un */
    let f = a(L[0]);
    L.slice(1).forEach(r => { const s = f, e = de(r); f = Math.max(f, a(r)); if (e - s < 5 * MIN) return;
      const B = [...new Set([s, e, ...occ.flatMap(o => [o.s, o.e]).filter(x => x > s && x < e)])].sort((x, y) => x - y); let der = null;
      B.slice(1).forEach((v, i) => { const o = occ.find(o => o.s < v && o.e > B[i]), t = o ? o.t : "Libre"; if (der && der.t === t) der.e = v; else out.push(der = { s: B[i], e: v, t }); }); });
    return out;
  }

  /* aujourd'hui, au repos : combien il en reste, l'argent (comme les 3 chiffres d'accueil-parties.js), la fin */
  function resumeJour(L, n) {
    const reste = L.filter(r => !passee(r, n)), venues = L.filter(r => r.statut !== "absente"), H = window.__apAide;
    const enc = venues.map(H.ticket).filter(Boolean).reduce((s, t) => s + (+t.total || 0), 0), N = reste.length;
    const [mot, gros] = !N ? ["", "Journée finie"] : N === L.length ? ["", `${N}${NB}${N > 1 ? "clientes" : "cliente"}`] : N === 1 ? ["ta dernière", esc(prenom(reste[0]))] : ["encore", `${N}${NB}clientes`];
    const argent = enc > 0 ? `${esc(eur(enc))} ${enc > 1 ? "encaissés" : "encaissé"}` : `${esc(eur(venues.reduce((s, r) => s + prixR(r), 0)))} à encaisser`;
    return `<div class="ds-r ds-repos">${mot ? `<i>${mot}</i>` : ""}<b>${gros}</b><p>${argent}<br>Tu finis à ${hFin(new Date(fin(L)))}</p></div>`;
  }

  /* ---------- le dessin ---------- */
  const R = 134, CX = 160, CY = 156;
  const pt = t => { const g = Math.PI * (1 - t); return [CX + R * Math.cos(g), CY - R * Math.sin(g)]; };
  const n2 = p => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  const arc = (u, v) => `M${n2(pt(u))}A${R} ${R} 0 0 1 ${n2(pt(v))}`;
  window.__demainSoleil = (L, d, auj) => {
    const D = de(L[0]), F = fin(L), T = x => (x - D) / (F - D), P = auj ? [] : plages(L), n = +d, bord = 6.5 / (Math.PI * R);
    if (!(F > D)) return "";
    const morceaux = L.map((r, i) => { let u = T(de(r)) + (i ? bord : 0), v = T(a(r)) - (T(a(r)) < 1 ? bord : 0); if (v - u < .004) v = Math.min(1, u + .004);
      return `<path class="ds-s${auj ? " " + etat(r, n) : ""}" data-i="${i}" d="${arc(u, v)}"/><path class="ds-t" data-i="${i}" d="${arc(u, v)}"/>`; }).join("");
    let f = a(L[0]); const vides = L.slice(1).map(r => { const u = T(f), v = T(de(r)); f = Math.max(f, a(r)); return v - u > .03 ? `<path class="ds-f" d="${arc(u + .015, v - .012)}"/>` : ""; }).join("");
    const total = eur(L.reduce((s, r) => s + prixR(r), 0)), p0 = n2(pt(auj ? borne(T(n)) : 0));
    return `<div class="ds${auj ? " ds-auj" : ""}${P.some(p => p.length > 12) ? " ds-long" : ""}" data-ds="${esc(L.map(r => r.id).join(","))}" data-d="${new Date(d).toISOString()}"><svg viewBox="0 0 320 176" aria-hidden="true">${vides}${morceaux}${auj ? `<circle class="ds-ici" r="5" transform="translate(${p0})"/>` : ""}<g class="ds-sol" transform="translate(${p0})"><circle class="ds-halo" r="26"/><circle class="ds-o" r="14"/><circle class="ds-m" r="30"/></g></svg>
      <div class="ds-tx">${auj ? resumeJour(L, n) : `<div class="ds-r">${P.map(p => `<b>${p}</b>`).join("")}<p>${L.length}${NB}${L.length > 1 ? "clientes" : "cliente"}, ${esc(total)} à encaisser</p></div>`}</div>
      <div class="ds-bouts" aria-hidden="true"><span>${h(new Date(D))}</span><span>${hFin(new Date(F))}</span></div></div>`;
  };

  /* ---------- le geste ---------- */
  const DEP = { demain: { arrivee: false, depart: 0 }, auj: { arrivee: false, depart: 0, t: null } };   /* chacun son arrivée ; auj.t : où était le soleil au dernier dessin (il glisse jusqu'à maintenant) */
  let choix = null;   /* choix : la cliente montrée, gardée si l'Accueil se redessine */
  function branche(k) {
    if (k.__ds) return;
    const H = window.__apAide, T = H.tous(), L = k.dataset.ds.split(",").map(i => T.find(r => r.id === i)).filter(Boolean); if (!L.length || L.length !== k.dataset.ds.split(",").length) return;
    const D = de(L[0]), F = fin(L), svg = k.querySelector("svg"), sol = k.querySelector(".ds-sol"), tx = k.querySelector(".ds-tx"), resume = tx.innerHTML, ici = k.querySelector(".ds-ici"), segs = [...k.querySelectorAll(".ds-s")];
    const auj = k.classList.contains("ds-auj"), Z = auj ? DEP.auj : DEP.demain, la = () => auj ? borne((Date.now() - D) / (F - D)) : 0;   /* la : sa place au repos (maintenant, ou le matin) */
    const V = trous(L, new Date(k.dataset.d)), mil = o => ((o.s ?? de(o)) + (o.e ?? a(o)) - 2 * D) / 2 / (F - D);
    let t = la(), vit = 0, raf = 0, cle = "", tient = null, retour = 0;
    const place = () => { sol.setAttribute("transform", `translate(${n2(pt(t))})`); if (auj) Z.t = t; };
    /* aujourd'hui : encaissée, pas venue, au salon… ; sinon sa prestation */
    const detail = o => { if (auj) { const n = Date.now(), tk = H.ticket(o); if (o.statut === "absente") return "Pas venue"; if (tk) return `${eur(+tk.total || 0)} ${+tk.total > 1 ? "encaissés" : "encaissé"}`; if (etat(o, n) === "ici") return `au salon jusqu’à ${hFin(new Date(o.fin))}`; }
      return H.presta(titreRdv(o)); };
    const dit = o => { const c = !o ? "" : o.id || "v" + o.s; if (cle === c) return; cle = c;
      const i = L.indexOf(o); segs.forEach(s => s.classList.toggle("on", +s.dataset.i === i)); k.classList.toggle("ds-choix", !!o);
      tx.innerHTML = !o ? (auj ? resumeJour(L, Date.now()) : resume) : i < 0 ? `<div class="ds-r ds-vide"><b>${hFin(new Date(o.s))} à ${hFin(new Date(o.e))}</b><strong>${esc(o.t)}</strong></div>`
        : `<div class="ds-r ds-un"><b>${h(new Date(o.debut))}</b><strong>${esc(prenom(o))}</strong><p>${esc(detail(o))}</p></div>`; };
    const sous = () => { const x = D + t * (F - D); return L.find(r => x >= de(r) && x < a(r)) || V.find(v => x >= v.s && x < v.e) || L.reduce((m, r) => Math.abs((de(r) + a(r)) / 2 - x) < Math.abs((de(m) + a(m)) / 2 - x) ? r : m); };
    /* ressort sans rebond (0,4 s) : repart de là où est le soleil, à la vitesse du doigt */
    const va = (but, rep = .4) => { cancelAnimationFrame(raf); if (doux()) { t = but; vit = 0; place(); return; } let av = performance.now(); const w = 2 * Math.PI / rep;
      const pas = n => { const dt = Math.min(.032, Math.max(0, (n - av) / 1000)); av = n; vit += (w * w * (but - t) - 2 * w * vit) * dt; t = Math.max(0, Math.min(1, t + vit * dt)); place();
        if (Math.abs(but - t) > .0008 || Math.abs(vit) > .004) raf = requestAnimationFrame(pas); else { t = but; vit = 0; place(); } }; raf = requestAnimationFrame(pas); };
    const montre = o => { Z.arrivee = true; if (!auj) choix = { ds: k.dataset.ds, t: mil(o) }; dit(o); va(mil(o));
      if (auj) { clearTimeout(retour); retour = setTimeout(() => { if (tient || !k.isConnected) return; dit(null); va(la(), .7); }, 3500); } };   /* elle a regardé : il revient à maintenant */
    const angle = e => { const r = svg.getBoundingClientRect(), z = 320 / r.width, x = (e.clientX - r.left) * z - CX, y = CY - (e.clientY - r.top) * z; let g = Math.atan2(y, x); if (g < 0) g = x < 0 ? Math.PI : 0; return 1 - g / Math.PI; };
    sol.addEventListener("pointerdown", e => { if (e.button) return; cancelAnimationFrame(raf); clearTimeout(retour); Z.arrivee = true; vit = 0; segs.forEach(s => s.classList.remove("la")); try { sol.setPointerCapture(e.pointerId); } catch (x) {}
      tient = { id: e.pointerId, d: angle(e) - t, x: e.clientX, y: e.clientY, bouge: false, h: [[performance.now(), t]] }; k.classList.add("ds-tient"); });
    sol.addEventListener("pointermove", e => { if (!tient || e.pointerId !== tient.id) return; if (!tient.bouge && Math.hypot(e.clientX - tient.x, e.clientY - tient.y) < 3) return; tient.bouge = true;
      t = Math.max(0, Math.min(1, angle(e) - tient.d)); tient.h.push([performance.now(), t]); if (tient.h.length > 5) tient.h.shift(); place(); const o = sous(); dit(o); if (!auj) choix = { ds: k.dataset.ds, t }; });
    const lache = e => { if (!tient || e.pointerId !== tient.id) return; const q = tient; tient = null; k.classList.remove("ds-tient");
      const u = q.h[0], v = q.h[q.h.length - 1]; if (q.bouge && performance.now() - v[0] < 60 && v[0] > u[0]) vit = Math.max(-2, Math.min(2, (v[1] - u[1]) / (v[0] - u[0]) * 1000));
      montre(q.bouge || cle || auj ? sous() : L[0]); };
    sol.addEventListener("pointerup", lache); sol.addEventListener("pointercancel", lache);
    sol.addEventListener("touchmove", e => { if (e.cancelable) e.preventDefault(); }, { passive: false });   /* la page ne défile pas quand on tient le soleil */
    k.__ds = i => montre(L[i]);
    if (auj) {   /* l'heure avance : le soleil, les clientes passées et la phrase aussi (sauf pendant qu'elle regarde) */
      const minute = setInterval(() => { if (!k.isConnected) return clearInterval(minute); const n = Date.now(); segs.forEach((s, i) => { const x = etat(L[i], n); s.classList.toggle("passe", x === "passe"); s.classList.toggle("ici", x === "ici"); });
        ici.setAttribute("transform", `translate(${n2(pt(la()))})`); if (tient || cle || !Z.arrivee) return; tx.innerHTML = resumeJour(L, n); va(la()); }, 30000);
      if (Z.arrivee && Z.t != null) { t = Z.t; place(); va(la(), .9); return; }
      if (doux()) return;
      t = 0; place();
    }
    if (!auj && choix && choix.ds === k.dataset.ds) { t = choix.t; place(); dit(sous()); return; }
    if (Z.arrivee || doux()) return;
    const DUREE = auj ? 1200 : 1700, courbe = x => auj ? (1 - Math.pow(1 - x, 3)) * la() : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const seVoit = () => { const q = tx.getBoundingClientRect(), e = q.width && document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!(e && e.closest && e.closest(".ap-carte") === k.closest(".ap-carte")); };
    let vu = 0;
    const pas = n => { if (!k.isConnected || Z.arrivee) return;
      if (!Z.depart) { if (n - vu > 200) { vu = n; if (seVoit()) Z.depart = n + 350; } raf = requestAnimationFrame(pas); return; }
      const x = Math.max(0, Math.min(1, (n - Z.depart) / DUREE)); t = courbe(x); place(); if (!auj) segs.forEach((s, i) => s.classList.toggle("la", x > 0 && x < 1 && t >= (de(L[i]) - D) / (F - D)));
      if (x < 1) raf = requestAnimationFrame(pas); else { Z.arrivee = true; va(la()); } };
    raf = requestAnimationFrame(pas);
  }
  const cherche = () => { try { document.querySelectorAll('#E .vue[data-p="acc"] .ds').forEach(branche); } catch (e) { console.error(e); } };
  const EL = document.getElementById("E"); if (EL) new MutationObserver(cherche).observe(EL, { childList: true, subtree: true });
  /* sur window : avant le toucher de la carte (accueil-parties.js), qui ouvre « Heure par heure » */
  addEventListener("click", e => { const x = e.target.closest && e.target.closest("#E .ds .ds-t, #E .ds .ds-sol"); if (!x) return;
    e.stopPropagation(); e.preventDefault(); const k = x.closest(".ds"); if (x.classList.contains("ds-t") && k.__ds) k.__ds(+x.dataset.i); }, true);

  const A = 'html body #E .vue[data-p="acc"]', st = document.createElement("style"); st.id = "demain-soleil-css";
  st.textContent = `
${A} .ap-carte:has(.ds){background:var(--n9-ciel);background:linear-gradient(180deg,var(--n9-ciel),color-mix(in srgb,var(--n9-ciel) 45%,#fff));padding:20px 18px 16px;color:var(--n9-nuit)}
html body #E#E .vue[data-p="acc"] .ap-carte.ap-tap:has(.ds-tient,.ds-t:active,.ds-sol:active){transform:none!important;opacity:1!important;filter:none!important}
${A} .ds{position:relative;max-width:340px;margin:0 auto;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
${A} .ds svg{display:block;width:100%;overflow:visible}
${A} .ds-f{fill:none;stroke:var(--n9-nuit);stroke-opacity:.35;stroke-width:3;stroke-dasharray:.1 9;stroke-linecap:round}
${A} .ds-s{fill:none;stroke:var(--n9-bleu);stroke:color-mix(in srgb,var(--n9-bleu) 72%,var(--n9-nuit));stroke-width:11;stroke-linecap:round;opacity:.94;transition:opacity .2s ease-out}
${A} .ds-choix .ds-s{opacity:.38}${A} .ds .ds-s:is(.on,.la){opacity:1}
${A} .ds-t{fill:none;stroke:transparent;stroke-width:44;pointer-events:stroke;cursor:pointer}
${A} .ds-sol{cursor:grab;touch-action:none}${A} .ds-m{fill:transparent;touch-action:none}
${A} .ds-o{fill:#fff;filter:drop-shadow(0 2px 5px rgba(28,43,75,.35));transition:r .2s ease-out}${A} .ds-halo{fill:#fff;opacity:.55;transition:opacity .2s ease-out,r .2s ease-out}
${A} .ds-tient .ds-sol{cursor:grabbing}${A} .ds-tient .ds-o{r:17px}${A} .ds-tient .ds-halo{r:32px;opacity:.65}
${A} .ds-tx{position:absolute;left:14%;right:14%;top:27%;bottom:20px;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:none}
${A} .ds-r{max-width:100%}
${A} .ds-r b{display:block;font:700 27px/1.14 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:var(--n9-nuit);white-space:nowrap}
${A} .ds-long .ds-r b,${A} .ds .ds-vide b{font-size:21px;line-height:1.2}
${A} .ds-r p{margin:8px 0 0;font:400 14px/1.25 Jost,sans-serif;color:var(--n9-nuit);opacity:.88}
${A} .ds .ds-un b{font-size:34px;line-height:1.05}
${A} .ds-r strong{display:block;margin-top:5px;font:500 18px/1.2 Jost,sans-serif;color:var(--n9-nuit);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${A} .ds-un p{margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
${A} .ds-bouts{display:flex;justify-content:space-between;font:400 13px/1.2 Jost,sans-serif;color:var(--n9-nuit);opacity:.88;margin-top:2px}
${A} .ds-bouts span{width:52px;text-align:center;white-space:nowrap}
${A} .ap-carte:has(.ds) .nt-carte{background:rgba(255,255,255,.6)!important;margin-top:14px}${A} .ap-carte:has(.ds) .nt-carte,${A} .ap-carte:has(.ds) .nt-carte *{color:var(--n9-nuit)!important}
/* 24/12 (D509) : « Aujourd'hui », un peu plus basse que « Demain » : dessous, « Appeler / Message » sert toute la journée */
${A} .ap-carte:has(.ds-auj){padding:15px 18px 12px}${A} .ds-auj{max-width:292px}${A} .ds-auj .ds-bouts{margin:-5px -8px 0}${A} .ds-auj .ds-tx{top:24%;bottom:13px}
${A} .ds .ds-s.passe{opacity:.3}${A} .ds .ds-s.ici{stroke:var(--n9-nuit);opacity:1}${A} .ds-choix .ds-s:is(.passe,.ici){opacity:.3}${A} .ds .ds-s.on{opacity:1}
${A} .ds-ici{fill:#fff;opacity:0;transition:opacity .2s ease-out}${A} .ds-choix .ds-ici{opacity:1}
${A} .ds-repos i{display:block;font:400 15px/1.1 Jost,sans-serif;color:var(--n9-nuit);opacity:.88}${A} .ds .ds-repos b{max-width:min(100%,6.7em);margin:0 auto;font-size:29px;line-height:1.12;overflow:hidden;text-overflow:ellipsis}${A} .ds .ds-repos p{margin-top:5px;line-height:1.35}
@media (max-width:359px){${A} .ds-r b{font-size:22px}${A} .ds-long .ds-r b,${A} .ds .ds-vide b{font-size:17px}${A} .ds .ds-un b{font-size:27px}${A} .ds-r p{font-size:13px;margin-top:5px}${A} .ds-un p{margin-top:1px;-webkit-line-clamp:1}${A} .ds-r strong{font-size:16px;margin-top:3px}${A} .ds-auj{max-width:250px}${A} .ds .ds-repos b{font-size:24px}${A} .ds-repos i{font-size:13.5px}}
@media (prefers-reduced-motion:reduce){${A} .ds-ici,${A} .ds-o,${A} .ds-halo,${A} .ds-s{transition:none}}
`;
  document.head.appendChild(st);
})();
