/* ===== 14/12 (Marie : « au lieu de faire une fermeture entre midi et 2 […] fermer combien de temps ? », puis « J'aime bien le délire de la pause souple […] je peux déplacer le créneau moi-même avec le doigt ») =====
   MAQUETTE, seulement avec ?souple dans l'adresse (rien ne change sans) : la pause du midi n'est plus 12 h – 14 h à heure fixe,
   c'est une DURÉE (2 h) placée toute seule entre 11 h et 15 h, chaque jour, là où elle fait perdre le moins d'heures.
   · Placement : on essaie chaque début possible (toutes les 30 min, sans toucher un rendez-vous) et on garde celui qui laisse
     le plus d'heures libres ; à égalité, le plus proche du milieu de la plage (13 h), puis le plus tard (les clientes du matin d'abord).
   · Au doigt, dans le Planning : la bande « Ta pause » glisse (pas de 30 min, dans la plage, jamais sur une cliente) ;
     posée, elle ne bouge plus ce jour-là (gardée dans le téléphone pour la maquette ; pour de vrai : dans les données du site, lues par le serveur).
   Utilisé par mes-dispos.js (LIBRES) et pause.js (la bande du Planning). */
(function () {
  const on = /[?&]souple/.test(location.search);
  const PS = { on, w0: 11 * 60, w1: 15 * 60, pas: 30 };
  /* la durée = celle de sa pause d'aujourd'hui (12 h – 14 h = 2 h), 2 h si elle n'en a pas : pour de vrai, un réglage « Ma pause : 1 h, 1 h 30, 2 h » */
  Object.defineProperty(PS, "dur", { get() { try { const h = (((S.site && S.site.donnees) || (typeof brouillon === "function" && brouillon()) || {}).horaires || []).find(x => x && x.pd && x.pf);
    if (h) { const m = t => +t.slice(0, 2) * 60 + +t.slice(3, 5), d = m(h.pf) - m(h.pd); if (d >= 30 && d <= 240) return d; } } catch (e) {} return 120; } });
  const CLE = "loginail-pauses-essai";
  const iso = j => { const d = new Date(j); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const lit = () => { try { return JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch (e) { return {}; } };
  PS.fixe = j => { const v = lit()[iso(j)]; return v == null ? null : +v; };
  PS.pose = (j, m) => { const o = lit(); if (m == null) delete o[iso(j)]; else o[iso(j)] = m; try { localStorage.setItem(CLE, JSON.stringify(o)); } catch (e) {} };
  const touche = (s, R) => R.some(z => z[0] < s + PS.dur && z[1] > s);
  /* les débuts possibles ce jour-là (R = rendez-vous du jour en minutes [début, fin]) */
  PS.debuts = (R, ouv, fin) => { const L = []; for (let s = Math.max(PS.w0, ouv); s + PS.dur <= Math.min(PS.w1, fin); s += PS.pas) if (!touche(s, R)) L.push(s); return L; };
  /* la pause du jour : [début, fin] en minutes, ou null (plus de place pour 2 h dans la plage) ; score(mur) = nombre d'heures libres avec ce mur */
  PS.place = (jour, R, ouv, fin, score) => {
    const f = PS.fixe(jour); if (f != null && !touche(f, R)) return [f, f + PS.dur];
    const L = PS.debuts(R, ouv, fin); if (!L.length) return null;
    const mil = (PS.w0 + PS.w1) / 2;
    let best = null, bs = -1, bd = 1e9;
    L.forEach(s => { const n = score ? score([s, s + PS.dur]) : 0, d = Math.abs(s + PS.dur / 2 - mil); if (n > bs || (n === bs && d <= bd)) { best = s; bs = n; bd = d; } });
    return [best, best + PS.dur];
  };
  window.PS = PS;
  if (!on) return;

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
    const R = JSON.parse(b.dataset.r || "[]"), ouv = +b.dataset.ouv, fin = +b.dataset.fin;
    G = { b, y0: e.clientY, a: +b.dataset.a, ppm: plh / 30, R, V: PS.debuts(R, ouv, fin), s: +b.dataset.a };
    b.classList.add("ps-tenu"); try { b.setPointerCapture(e.pointerId); } catch (x) {}
  }, true);
  document.addEventListener("pointermove", e => {
    if (!G) return; e.preventDefault();
    /* elle suit le doigt (bloquée aux bords de la plage libre) et s'aimante à la place libre la plus proche : jamais sur une cliente */
    const V = G.V; if (!V.length) return;
    const dm = (e.clientY - G.y0) / G.ppm, t = G.a + dm, lo = V[0], hi = V[V.length - 1];
    const s = V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]);
    G.b.style.translate = `0 ${(Math.max(lo, Math.min(hi, t)) - G.a) * G.ppm}px`;
    if (s !== G.s) { G.s = s; G.b.innerHTML = PS.texte(s, s + PS.dur, true); }
  }, true);
  const lache = e => {
    if (!G) return; const g = G; G = null; e.stopPropagation();
    g.b.classList.remove("ps-tenu");
    if (g.s === g.a) { g.b.style.translate = ""; if (g.V.length < 2 && typeof dit === "function") { g.b.classList.add("ps-non"); dit("Pas d'autre place libre pour 2 h ce jour-là"); } return; }
    g.b.style.translate = `0 ${(g.s - g.a) * g.ppm}px`;
    PS.pose(S.jour, g.s); setTimeout(() => { if (typeof rendu === "function") rendu(); }, 160);
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", lache, true);
  /* un toucher sur la bande ne doit pas ouvrir « Nouveau rendez-vous » */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".v-pause.ps-gl")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();
