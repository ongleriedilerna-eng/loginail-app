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
(function () {
  const PAS = 30, BOUGE = 60, CLE = "loginail-brouillon";
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(typeof t === "string" ? t : ""); return m ? +m[1] * 60 + +m[2] : null; };
  const hh = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const iso = j => { const d = new Date(j); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const site = () => (window.S && S.site && S.site.donnees) || {};
  const donnees = () => { try { return JSON.parse(localStorage.getItem(CLE) || "null") || site(); } catch (e) { return site(); } };
  const PS = { on: true, pas: PAS, mn };

  /* la règle du jour : durée, plage où elle peut aller ; null = pas de pause ce jour-là */
  PS.regle = h => { if (!h) return null; const pd = mn(h.pd), pf = mn(h.pf); if (pd == null || pf == null || pf <= pd) return null;
    const ouv = mn(h.d) ?? 0, fer = mn(h.f) ?? 1440;
    return { pd, pf, z: pf - pd, w0: Math.max(ouv, pd - BOUGE), w1: Math.min(fer, pf + BOUGE), ouv, fer }; };
  PS.hor = j => ((site().horaires || donnees().horaires) || [])[(new Date(j).getDay() + 6) % 7] || null;
  /* les rendez-vous du jour en minutes [début, fin] (annulés exclus) */
  PS.occ = j => { const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString();
    return ((window.S && S.rdv) || []).filter(r => r.statut !== "annule" && new Date(r.debut).toDateString() === k)
      .map(r => [(new Date(r.debut) - d0) / 6e4, (new Date(r.fin) - d0) / 6e4]); };
  PS.fixe = j => { const k = iso(j), v = (site().pauses || {})[k] ?? (donnees().pauses || {})[k]; return /^\d{1,4}$/.test(String(v ?? "")) ? +v : null; };
  /* elle pose sa pause à la main (null = elle redevient automatique) : gardé dans les données de son site, qui partent au serveur (app2.js, pousseSite) */
  PS.pose = (j, m) => { try { const b = JSON.parse(localStorage.getItem(CLE) || "null") || (window.S && S.site && S.site.donnees && JSON.parse(JSON.stringify(S.site.donnees)));
    if (!b) return false;
    const auj = iso(new Date()), p = {}; Object.entries(b.pauses || {}).forEach(([k, v]) => { if (k >= auj) p[k] = v; });
    if (m == null) delete p[iso(j)]; else p[iso(j)] = m; b.pauses = p;
    if (window.S && S.site && S.site.donnees) S.site.donnees.pauses = p;
    localStorage.setItem(CLE, JSON.stringify(b)); return true; } catch (e) { return false; } };
  const touche = (s, z, R) => R.some(x => x[0] < s + z && x[1] > s);
  /* les débuts libres de la plage (pour le doigt) */
  PS.debuts = (h, R) => { const g = PS.regle(h); if (!g || g.w1 - g.w0 < g.z) return []; const L = [];
    for (let s = g.w0; s + g.z <= g.w1; s += PAS) if (!touche(s, g.z, R)) L.push(s); return L; };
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
.v-pause.ps-gl.ps-non{animation:psNon .32s ease}
@keyframes psNon{25%{translate:6px 0}50%{translate:-5px 0}75%{translate:3px 0}}
@media (prefers-reduced-motion:reduce){.v-pause.ps-gl.ps-non{animation:none}}`;
  document.head.appendChild(st);
  const hm = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  PS.texte = (a, b, fixe) => `<b>Ta pause, ${hm(a)} – ${hm(b)}</b><small>${fixe ? "posée par toi" : "glisse-la avec le doigt"}</small>`;
  let G = null;
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest(".v-pause.ps-gl"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const pap = b.closest(".pap"), plh = parseFloat(getComputedStyle(pap).getPropertyValue("--plh")) || 30;
    G = { b, y0: e.clientY, a: +b.dataset.a, z: +b.dataset.z, ppm: plh / 30, V: PS.debuts(PS.hor(S.jour), PS.occ(S.jour)), s: +b.dataset.a };
    b.classList.add("ps-tenu"); try { b.setPointerCapture(e.pointerId); } catch (x) {}
  }, true);
  document.addEventListener("pointermove", e => {
    if (!G) return; e.preventDefault();
    /* elle suit le doigt (bloquée aux bords de la plage libre) et s'aimante à la place libre la plus proche : jamais sur une cliente */
    const V = G.V; if (!V.length) return;
    const t = G.a + (e.clientY - G.y0) / G.ppm, lo = V[0], hi = V[V.length - 1];
    const s = V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]);
    G.b.style.translate = `0 ${(Math.max(lo, Math.min(hi, t)) - G.a) * G.ppm}px`;
    if (s !== G.s) { G.s = s; G.b.innerHTML = PS.texte(s, s + G.z, true); }
  }, true);
  const lache = e => {
    if (!G) return; const g = G; G = null; e.stopPropagation();
    g.b.classList.remove("ps-tenu");
    if (g.s === g.a) { g.b.style.translate = ""; if (g.V.length < 2 && typeof dit === "function") { g.b.classList.add("ps-non"); dit("Pas d'autre place libre pour ta pause ce jour-là"); } return; }
    g.b.style.translate = `0 ${(g.s - g.a) * g.ppm}px`;
    if (!PS.pose(S.jour, g.s)) { g.b.style.translate = ""; return; }
    setTimeout(() => { if (typeof rendu === "function") rendu(); }, 160);
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", lache, true);
  /* un toucher sur la bande ne doit pas ouvrir « Nouveau rendez-vous » */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".v-pause.ps-gl")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
