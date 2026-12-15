/* ===== 14/12 PAUSE DU MIDI SOUPLE (Marie : « au lieu de faire une fermeture entre midi et 2 […] fermer combien de temps ? »,
   « J'aime bien le délire de la pause souple […] je peux déplacer le créneau moi-même avec le doigt », puis « Oui, code-la partout »).
   LA MÊME RÈGLE dans l'appli (ici), le site des salons (loginail-creer/resa-simu.js) et le serveur (serveur/sql/62-pause-souple.sql) :
   · « Je ferme le midi » de 12 h à 14 h = une pause de 2 h (sa durée = pf − pd) qui peut bouger d'1 h avant ou après
     (11 h → 15 h), dans les heures d'ouverture, toutes les 30 min à partir du début de cette plage ;
   · posée à la main par la pro ce jour-là (elle l'a fait glisser dans le Planning) : donnees.pauses["AAAA-MM-JJ"] = minutes
     de début → elle ne bouge plus (le site et le serveur la lisent) ;
   · sinon elle se met, parmi les places libres (sans rendez-vous), là où elle laisse le plus d'heures libres ; à égalité,
     la plus proche de son heure habituelle, puis la plus tard (les clientes du matin d'abord) ;
   · plage trop courte (salon qui ouvre tard…) ou plus aucune place libre : la pause reste à son heure habituelle.
   Tous les calculs de l'appli qui « sautaient » 12 h – 14 h passent par PS.h(horaires du jour, date) : ils reçoivent la pause de CE jour.
   Planning : la bande « Ta pause » glisse au doigt et s'aimante à la place libre la plus proche (jamais sur une cliente). ===== */
/* 15/12 BUG CORRIGÉ : S est un « const » d'app2.js, pas window.S : « window.S && S.rdv » donnait toujours une liste vide.
   La pause automatique de l'appli ne voyait donc AUCUN rendez-vous (elle se plaçait comme sur un agenda vide, pas comme le site et le serveur),
   et la bande pouvait se poser sur une cliente. Maintenant : typeof S. */
(function () {
  const PAS = 30, BOUGE = 60, CLE = "loginail-brouillon";
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(typeof t === "string" ? t : ""); return m ? +m[1] * 60 + +m[2] : null; };
  const hh = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const iso = j => { const d = new Date(j); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const site = () => ((typeof S !== "undefined") && S.site && S.site.donnees) || {};
  const donnees = () => { try { return JSON.parse(localStorage.getItem(CLE) || "null") || site(); } catch (e) { return site(); } };
  const PS = { on: true, pas: PAS, mn };

  /* la règle du jour : durée, plage où elle peut aller ; null = pas de pause ce jour-là */
  PS.regle = h => { if (!h) return null; const pd = mn(h.pd), pf = mn(h.pf); if (pd == null || pf == null || pf <= pd) return null;
    const ouv = mn(h.d) ?? 0, fer = mn(h.f) ?? 1440;
    return { pd, pf, z: pf - pd, w0: Math.max(ouv, pd - BOUGE), w1: Math.min(fer, pf + BOUGE), ouv, fer }; };
  PS.hor = j => ((site().horaires || donnees().horaires) || [])[(new Date(j).getDay() + 6) % 7] || null;
  /* les rendez-vous du jour en minutes [début, fin] (annulés exclus) */
  PS.occ = j => { const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString();
    return (((typeof S !== "undefined") && S.rdv) || []).filter(r => r.statut !== "annule" && new Date(r.debut).toDateString() === k)
      .map(r => [(new Date(r.debut) - d0) / 6e4, (new Date(r.fin) - d0) / 6e4]); };
  PS.fixe = j => { const k = iso(j), v = (site().pauses || {})[k] ?? (donnees().pauses || {})[k]; return /^\d{1,4}$/.test(String(v ?? "")) ? +v : null; };
  /* elle pose sa pause à la main (null = elle redevient automatique) : gardé dans les données de son site, qui partent au serveur (app2.js, pousseSite) */
  PS.pose = (j, m) => { try { const b = JSON.parse(localStorage.getItem(CLE) || "null") || ((typeof S !== "undefined") && S.site && S.site.donnees && JSON.parse(JSON.stringify(S.site.donnees)));
    if (!b) return false;
    const auj = iso(new Date()), p = {}; Object.entries(b.pauses || {}).forEach(([k, v]) => { if (k >= auj) p[k] = v; });
    if (m == null) delete p[iso(j)]; else p[iso(j)] = m; b.pauses = p;
    if ((typeof S !== "undefined") && S.site && S.site.donnees) S.site.donnees.pauses = p;
    localStorage.setItem(CLE, JSON.stringify(b)); return true; } catch (e) { return false; } };
  const touche = (s, z, R) => R.some(x => x[0] < s + z && x[1] > s);
  /* les débuts libres de la plage (pour le doigt) */
  PS.debuts = (h, R) => { const g = PS.regle(h); if (!g || g.w1 - g.w0 < g.z) return []; const L = [];
    for (let s = g.w0; s + g.z <= g.w1; s += PAS) if (!touche(s, g.z, R)) L.push(s); return L; };
  /* 15/12 (Marie : « je le déplace, mais c'est bizarre », « prendre comme pause […] il y a marqué 12 h 15 ») : posée À LA MAIN, la pause va
     où elle veut dans ses heures d'ouverture (plus seulement 11 h → 15 h), au quart d'heure ; seule la pause AUTOMATIQUE garde sa plage d'1 h.
     Le site (resa-simu.js) et le serveur (sql/62) lisent déjà n'importe quelle minute posée à la main. */
  PS.quart = 15;
  PS.libres = (h, R) => { const g = PS.regle(h); if (!g) return []; const L = [];
    for (let s = Math.ceil(g.ouv / PS.quart) * PS.quart; s + g.z <= g.fer; s += PS.quart) if (!touche(s, g.z, R || [])) L.push(s); return L; };
  /* qui gêne à cette place (le 1er rendez-vous touché), pour le dire avec son prénom */
  PS.gene = (j, s, z) => { const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString();
    return (((typeof S !== "undefined") && S.rdv) || []).filter(r => r.statut !== "annule" && new Date(r.debut).toDateString() === k)
      .find(r => (new Date(r.debut) - d0) / 6e4 < s + z && (new Date(r.fin) - d0) / 6e4 > s) || null; };
  PS.touche = touche;
  /* la pause du jour [début, fin] en minutes, ou null ; score(mur) = nombre d'heures libres avec ce mur */
  PS.place = (h, j, R, score) => { const g = PS.regle(h); if (!g) return null;
    const f = PS.fixe(j); if (f != null) return [f, f + g.z];
    if (g.w1 - g.w0 < g.z) return [g.pd, g.pf];
    const L = PS.debuts(h, R || []); if (!L.length) return [g.pd, g.pf];
    const mi = (g.pd + g.pf) / 2; let m = null, bs = -1, bd = 1e9;
    L.forEach(s => { const n = score ? score([s, s + g.z]) : 0, d = Math.abs(s + g.z / 2 - mi); if (n > bs || (n === bs && d <= bd)) { m = s; bs = n; bd = d; } });
    return [m, m + g.z]; };
  /* la durée qui compte pour placer la pause : la prestation choisie dans « Partager mes dispos » (le même calcul y est fait),
     sinon sa prestation du milieu (la médiane), sinon 1 h : le Planning et « Partager mes dispos » montrent ainsi la même pause */
  PS.duree = () => { try { const l = (typeof prestasDispo === "function" ? prestasDispo() : []).filter(p => +p.duree > 0);
    const n = localStorage.getItem("loginail-dispos-presta"), p = l.find(x => x.nom === n); if (p) return Math.max(15, +p.duree);
    const t = l.map(x => +x.duree).sort((a, b) => a - b); if (t.length) return Math.max(30, t[Math.floor(t.length / 2)]); } catch (e) {} return 60; };
  /* score par défaut : le nombre d'heures libres ce jour-là avec ce mur (rangées comme dans « Partager mes dispos ») */
  PS.score1h = (h, R, j) => { const g = PS.regle(h); if (!g) return () => 0; const dur = PS.duree();
    const n0 = new Date(), deja = j && new Date(j).toDateString() === n0.toDateString() ? n0.getHours() * 60 + n0.getMinutes() + 60 : -1;
    const avant = deja > g.ouv ? [[g.ouv, deja]] : [];
    return w => { if (typeof window.colleDispos === "function") return window.colleDispos(g.ouv, g.fer, dur, avant.concat([w]), R).length;
      let n = 0; for (let t = g.ouv; t + dur <= g.fer; t += PAS) if (!(t < w[1] && t + dur > w[0]) && !touche(t, dur, R) && t >= deja) n++; return n; }; };
  /* les horaires du jour, avec pd / pf = la pause de CE jour (copie ; sans pause = rendu tel quel) */
  PS.h = (h, j, score, R) => { if (!h || !PS.regle(h)) return h; const r = R || PS.occ(j);
    const p = PS.place(h, j, r, score || PS.score1h(h, r, j)); return p ? Object.assign({}, h, { pd: hh(p[0]), pf: hh(p[1]) }) : h; };
  window.PS = PS;

  /* ---------- la bande du Planning qui glisse au doigt ---------- */
  const st = document.createElement("style");
  st.textContent = `.v-pause.ps-gl{pointer-events:auto!important;touch-action:none;cursor:grab;flex-direction:column;gap:1px;z-index:3;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--v-acc,#2F4C7A) 10%,#fff) 0 7px,color-mix(in srgb,var(--v-acc,#2F4C7A) 17%,#fff) 7px 14px)!important;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--v-acc,#2F4C7A) 30%,transparent);transition:box-shadow .2s ease}
.v-pause.ps-gl b{font:600 13px Jost,sans-serif}.v-pause.ps-gl small{font:400 11.5px Jost,sans-serif;opacity:.75}
.v-pause.ps-gl.ps-tenu{cursor:grabbing;box-shadow:0 10px 24px -8px rgba(28,43,75,.35),0 0 0 2px var(--v-acc,#2F4C7A);transition:none}
/* 15/12 : au-dessus d'une cliente, la bande pâlit et dit qui est là ; lâchée, elle file à la place libre la plus proche */
.v-pause.ps-gl.ps-sur{opacity:.6}
.v-pause.ps-gl.ps-va{transition:translate .26s cubic-bezier(.2,.9,.25,1),box-shadow .2s ease,opacity .2s ease}
.v-pause.ps-gl.ps-non{animation:psNon .32s ease}
@keyframes psNon{25%{translate:6px 0}50%{translate:-5px 0}75%{translate:3px 0}}
@media (prefers-reduced-motion:reduce){.v-pause.ps-gl.ps-non{animation:none}.v-pause.ps-gl.ps-va{transition:opacity .15s ease}}`;
  document.head.appendChild(st);
  const hm = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  PS.texte = (a, b, fixe) => `<b>Ta pause, ${hm(a)} – ${hm(b)}</b><small>${fixe ? "posée par toi" : "glisse-la avec le doigt"}</small>`;
  /* 15/12 (Marie : « c'est 11 h, 13 h, 11 h 30, 13 h 30… je le déplace, mais c'est bizarre ») : avant, la bande suivait le doigt mais ses heures
     sautaient d'une place libre à l'autre (toutes les 30 min, seulement entre 11 h et 15 h) : ce qui était écrit ne correspondait pas à l'endroit
     où elle était. Maintenant : la bande colle au doigt (1:1, freinée doucement au-delà des heures d'ouverture), ses heures suivent au quart
     d'heure près, au-dessus d'une cliente elle pâlit et dit « Léa est là » ; lâchée, elle file en 0,26 s à la place libre la plus proche. */
  const caoutchouc = d => Math.sign(d) * (Math.abs(d) * 60 * .55) / (60 + .55 * Math.abs(d));   /* au-delà du bord : de moins en moins */
  let G = null;
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest(".v-pause.ps-gl"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const pap = b.closest(".pap"), plh = parseFloat(getComputedStyle(pap).getPropertyValue("--plh")) || 30, h = PS.hor(S.jour), g = PS.regle(h), R = PS.occ(S.jour);
    if (!g) return;
    G = { b, y0: e.clientY, a: +b.dataset.a, z: +b.dataset.z, ppm: plh / 30, V: PS.libres(h, R), R, lo: Math.ceil(g.ouv / PS.quart) * PS.quart, hi: g.fer - (+b.dataset.z), s: +b.dataset.a, vu: +b.dataset.a, bouge: false };
    b.classList.remove("ps-va", "ps-non"); b.classList.add("ps-tenu"); try { b.setPointerCapture(e.pointerId); } catch (x) {}
  }, true);
  document.addEventListener("pointermove", e => {
    if (!G) return; e.preventDefault();
    if (!G.bouge && Math.abs(e.clientY - G.y0) < 4) return; G.bouge = true;
    let t = G.a + (e.clientY - G.y0) / G.ppm;
    if (t < G.lo) t = G.lo + caoutchouc(t - G.lo); else if (t > G.hi) t = G.hi + caoutchouc(t - G.hi);
    G.b.style.translate = `0 ${(t - G.a) * G.ppm}px`;
    const q = Math.max(G.lo, Math.min(G.hi, Math.round(t / PS.quart) * PS.quart)), V = G.V;
    G.s = V.length ? V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]) : G.a;
    if (q === G.vu) return; G.vu = q;
    const r = PS.touche(q, G.z, G.R) && PS.gene(S.jour, q, G.z);
    G.b.classList.toggle("ps-sur", !!r);
    G.b.innerHTML = r ? `<b>${r.cliente_id ? esc(String(nomRdv(r)).split(" ")[0]) + " est là" : "Pas sur ton rendez-vous"}</b><small>lâche, ta pause va à côté</small>` : PS.texte(q, q + G.z, true);
  }, true);
  const lache = e => {
    if (!G) return; const g = G; G = null; e.stopPropagation();
    g.b.classList.remove("ps-tenu", "ps-sur"); g.b.classList.add("ps-va");
    if (!g.bouge || g.s === g.a) { g.b.style.translate = ""; g.b.innerHTML = PS.texte(g.a, g.a + g.z, PS.fixe(S.jour) != null);
      if (g.bouge && g.V.length < 2 && typeof dit === "function") { g.b.classList.add("ps-non"); dit("Pas d'autre place libre pour ta pause ce jour-là"); } return; }
    g.b.style.translate = `0 ${(g.s - g.a) * g.ppm}px`; g.b.innerHTML = PS.texte(g.s, g.s + g.z, true);
    if (!PS.pose(S.jour, g.s)) { g.b.style.translate = ""; return; }
    setTimeout(() => { if (typeof rendu === "function") rendu(); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 280);
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", lache, true);
  /* un toucher sur la bande ne doit pas ouvrir « Nouveau rendez-vous » */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".v-pause.ps-gl")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();

/* ===== 15/12 nuit (Marie : « je trouve ça un peu dommage parce que du coup, je peux pas glisser les pauses ») :
   en 3 jours et en Semaine aussi, la bande « Pause » glisse au doigt, VERS LE HAUT OU LE BAS seulement :
   un glissé de côté reste le changement de semaine (agenda-vues.js), un simple toucher ouvre toujours la fenêtre de l'heure.
   Mêmes règles qu'en Jour : elle colle au doigt (freinée au-delà des heures d'ouverture), ses heures suivent au quart d'heure,
   au-dessus d'une cliente elle pâlit et dit son prénom, lâchée elle file à la place libre la plus proche (PS.pose). Pas sur un jour passé. ===== */
(function () {
  if (!window.PS) return;
  const PS = window.PS, Q = PS.quart;
  const hm2 = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");   /* comme les cases de la semaine : 12:15 */
  const hm = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const caou = d => Math.sign(d) * (Math.abs(d) * 60 * .55) / (60 + .55 * Math.abs(d));
  /* minute ↔ y dans la colonne, d'après les traits des heures (les heures n'ont pas toutes la même hauteur, repartit) */
  const points = col => { const z = col.parentElement, r = col.getBoundingClientRect();
    return [[r.top, +z.dataset.debut]].concat([...col.querySelectorAll("u[data-m]")].map(u => [u.getBoundingClientRect().top, +u.dataset.m]), [[r.bottom, +z.dataset.fin]]); };
  const minA = (P, y) => { for (let i = 1; i < P.length; i++) { const [y0, m0] = P[i - 1], [y1, m1] = P[i]; if (y <= y1 || i === P.length - 1) return m0 + (m1 - m0) * ((y - y0) / ((y1 - y0) || 1)); } return P[0][1]; };
  const yDe = (P, m) => { for (let i = 1; i < P.length; i++) { const [y0, m0] = P[i - 1], [y1, m1] = P[i]; if (m <= m1 || i === P.length - 1) return y0 + (y1 - y0) * ((m - m0) / ((m1 - m0) || 1)); } return P[0][0]; };
  const st = document.createElement("style");
  st.textContent = `#E .av-pz.pz-gl{pointer-events:auto;touch-action:none;cursor:grab}
#E .av-pz.pz-tenu{z-index:4;cursor:grabbing;flex-direction:column;gap:1px;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--v-acc,#2F4C7A) 12%,#fff) 0 5px,color-mix(in srgb,var(--v-acc,#2F4C7A) 20%,#fff) 5px 10px);box-shadow:0 8px 18px -8px rgba(28,43,75,.4),0 0 0 1.5px var(--v-acc,#2F4C7A)}
#E .av-pz.pz-tenu span{font-weight:600;font-variant-numeric:tabular-nums}
#E .av-pz.pz-sur{opacity:.6}
#E .av-pz.pz-va{transition:top .26s cubic-bezier(.2,.9,.25,1),height .26s cubic-bezier(.2,.9,.25,1),opacity .2s ease}
#E .av-pz.pz-non{animation:psNon .32s ease}
@media (prefers-reduced-motion:reduce){#E .av-pz.pz-va{transition:opacity .15s ease}#E .av-pz.pz-non{animation:none}}`;
  document.head.appendChild(st);
  let G = null, avale = 0;
  const texte = (b, a, z, trois) => { b.innerHTML = trois ? `<span>${hm2(a)} – ${hm2(a + z)}</span>` : `<span>${hm2(a)}</span><span>${hm2(a + z)}</span>`; };
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest(".vue.on .av-pz.pz-gl"); if (!b || (e.pointerType === "mouse" && e.button)) return;
    const col = b.closest(".av-col"), j = new Date(col.dataset.avJ), h = PS.hor(j), g = PS.regle(h); if (!g) return;
    const R = PS.occ(j);
    G = { b, col, j, x0: e.clientX, y0: e.clientY, id: e.pointerId, a: +b.dataset.de, z: g.z, R, V: PS.libres(h, R), lo: Math.ceil(g.ouv / Q) * Q, hi: g.fer - g.z, on: false, s: +b.dataset.de, vu: null, trois: !!b.closest(".av-g3") };
  }, true);
  document.addEventListener("pointermove", e => {
    if (!G || e.pointerId !== G.id) return;
    const dx = e.clientX - G.x0, dy = e.clientY - G.y0;
    if (!G.on) {
      if (Math.abs(dx) < 7 && Math.abs(dy) < 7) return;
      if (Math.abs(dx) > Math.abs(dy)) { G = null; return; }   /* de côté : c'est la semaine qui glisse */
      G.on = true; G.P = points(G.col); G.y1 = yDe(G.P, G.a);
      const zg = G.b.closest(".av-g"); if (zg) { G.zg = zg; G.ov = zg.style.overflowY; zg.style.overflowY = "hidden"; }
      G.b.classList.remove("pz-va", "pz-non"); G.b.classList.add("pz-tenu"); try { G.b.setPointerCapture(e.pointerId); } catch (x) {}
    }
    e.preventDefault(); e.stopPropagation();
    let t = minA(G.P, G.y1 + dy);
    if (t < G.lo) t = G.lo + caou(t - G.lo); else if (t > G.hi) t = G.hi + caou(t - G.hi);
    const top0 = G.P[0][0], y = yDe(G.P, t); G.b.style.top = (y - top0) + "px"; G.b.style.height = Math.max(8, yDe(G.P, t + G.z) - y) + "px";
    const q = Math.max(G.lo, Math.min(G.hi, Math.round(t / Q) * Q)), V = G.V;
    G.s = V.length ? V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]) : G.a;
    if (q === G.vu) return; G.vu = q;
    const r = PS.touche(q, G.z, G.R) && PS.gene(G.j, q, G.z);
    G.b.classList.toggle("pz-sur", !!r);
    if (r) G.b.innerHTML = `<span>${r.cliente_id ? esc(String(nomRdv(r)).split(" ")[0]) : "Occupé"}</span>`; else texte(G.b, q, G.z, G.trois);
  }, { capture: true, passive: false });
  const lache = e => {
    if (!G || (e && e.pointerId !== G.id)) return; const g = G; G = null;
    if (!g.on) return;   /* un simple toucher : la fenêtre de l'heure s'ouvre, comme avant */
    avale = Date.now(); if (e) e.stopPropagation();
    if (g.zg) g.zg.style.overflowY = g.ov || "";
    g.b.classList.remove("pz-tenu", "pz-sur"); g.b.classList.add("pz-va");
    const top0 = g.P[0][0], pose = s => { const y = yDe(g.P, s); g.b.style.top = (y - top0) + "px"; g.b.style.height = (yDe(g.P, s + g.z) - y) + "px"; };
    if (g.s === g.a) { pose(g.a); g.b.innerHTML = "<span>Pause</span>";
      if (g.V.length < 2 && typeof dit === "function") { g.b.classList.add("pz-non"); dit("Pas d'autre place libre pour ta pause ce jour-là"); } return; }
    pose(g.s); texte(g.b, g.s, g.z, g.trois);
    if (!PS.pose(g.j, g.s)) { pose(g.a); return; }
    if (typeof dit === "function") dit(`Ta pause : ${hm(g.s)} – ${hm(g.s + g.z)} ✓`);
    setTimeout(() => { if (typeof rendu === "function") rendu(); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 280);
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", e => { if (G && G.on) lache(e); else G = null; }, true);
  /* après un glissé, le « clic » qui suit n'ouvre pas la fenêtre de l'heure */
  document.addEventListener("click", e => { if (Date.now() - avale < 450 && e.target.closest && e.target.closest(".vue.on .av-g")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
