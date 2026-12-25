/* ===== 22/12 (Marie : « il y a marqué lundi 4 à 9 h […] imagine, j'ai quelqu'un 3 fois de suite, j'ai peut-être pas envie de faire 4 heures de suite ») :
   VOIR SA PLACE DANS LE PLANNING, AVANT DE PROPOSER =====
   Accueil › « En attente » : toucher la cliente (pas « Proposer ») ouvre le Planning, tel quel (D400 : on garde son dessin).
   Une seule chose en plus : la case pleine de la cliente, à l'heure proposée. Elle voit qui passe avant et après.
   24/12 (Marie : « ça devrait s'ouvrir en semaine, pas en jour », « il n'y a pas de flèche retour si jamais je veux retourner ») :
   sa SEMAINE au lieu du jour, et ‹ en haut à gauche (la même que « Sur mon planning », ecrire-planning.js) à la place de « Fermer ».
   24/12 (Marie : « de 9 h à 10 h 30, ça me fait un trou de 10 h 30 à midi […] pourquoi ça n'a pas proposé à 9 h et à 10 h 30 ? ») :
   avant, une seule heure par trou, son début. Maintenant le début ET la fin du trou, si les deux tiennent sans se toucher : la cliente est collée
   au rendez-vous d'avant ou à celui d'après. En bas : le jour et ses heures, puis « Un autre jour » et « Proposer à 9 h » (Messages, rien ne part tout seul).
   Toucher une autre heure libre déplace la case, même un autre jour ; glisser = une autre semaine ; écarter deux doigts = 3 jours en grand.
   ‹ ou Messages ouvert : retour à l'Accueil, à la même hauteur, et le Planning retrouve sa vue et son jour.
   25/12 (Marie : « quand je glisse avec le pouce, ça descende et ça enlève le planning ») : tiré vers le bas, il redescend et l'Accueil revient.
   Les places (trous, délai de 14 jours, jours demandés) viennent d'attente-accueil.js : window.__attPlaces. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style");
  /* A = l'écran ouvert, et son image pendant qu'il redescend (ouvertures-accueil.js) */
  const A = ':is(html body #E#E#E#E.aj,html body #E#E#E#E .oa-copie.oa-aj)', AG = A + ' .vue[data-p="ag"]';
  st.textContent = `
html body #E#E#E#E.aj>:is(.ong,.v-fab,.md-bas,.jc-rond,.vf-bas,.v-idx,.d118-ret){display:none!important}
#E.aj .ppg,#E.aj .dc-in{display:none!important}
${AG} :is(.av-tete,.k){display:none!important}
${AG} .nav-sem{display:flex!important;align-items:center;margin-bottom:12px!important}
${AG} .nav-sem>.aj-ret{order:-1;display:grid!important;place-items:center;flex:none;width:44px!important;height:44px!important;margin:0 8px 0 -10px!important;padding:0!important;border:0;border-radius:50%;background:none!important;color:var(--n9-nuit,#1C2B4B)!important;cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
${A} .nav-sem .av-an{display:none!important}
${AG} .av-g{position:relative}
#E .aj-cl{position:absolute;left:0;right:0;top:0;z-index:6;touch-action:pan-y;cursor:pointer}
#E .aj-b{position:absolute;left:1px;right:1px;z-index:3;box-sizing:border-box;padding:3px 2px 0 5px;overflow:hidden;pointer-events:none;border-radius:4px;background:var(--n9-bleu,var(--v-acc,#2F4C7A));color:#fff;font:400 10px/12px Jost,sans-serif;transition:top .24s cubic-bezier(.23,1,.32,1);animation:aj-a .2s cubic-bezier(.23,1,.32,1)}
#E .aj-b b{display:block;font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap}
#E .aj-b span{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .av-g3 .aj-b{padding:4px 4px 0 8px;font-size:13px;line-height:16px}
#E .aj-r{position:absolute;left:0;right:0;bottom:0;z-index:60;box-sizing:border-box;padding:10px 0 calc(14px + env(safe-area-inset-bottom,0px));background:var(--creme,#EEF3F8);box-shadow:0 -.5px 0 rgba(31,43,64,.1)}
#E .aj-h{display:flex;align-items:center;gap:8px;height:44px;margin-bottom:10px;padding:0 16px;overflow-x:auto;scrollbar-width:none}
#E .aj-h::-webkit-scrollbar{display:none}
#E .aj-h b{flex:none;margin-right:6px;font:500 17px/1 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap}
#E .aj-h button{flex:none;height:44px;padding:0 16px;font:400 16px/1 Jost,sans-serif}
#E .aj-f{display:flex;gap:10px;padding:0 16px}
#E .aj-f>*{flex:1 1 0;min-width:0;height:50px;display:flex;align-items:center;justify-content:center;font:500 16px/1 Jost,sans-serif;text-decoration:none}
#E .aj-r :is(a,button){box-sizing:border-box;border:0;border-radius:999px;background:#fff;color:var(--n9-nuit,#1C2B4B);white-space:nowrap;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .aj-r :is(a,button.on){background:var(--n9-bleu,var(--v-acc,#2F4C7A));color:#fff}
#E .aj-ret:active,#E .aj-r :is(a,button):active{transform:scale(.97)}
@media (max-width:350px){#E .aj-f{gap:8px;padding:0 12px}#E .aj-f>*{font-size:14.5px}#E .aj-f a{flex-grow:1.15}#E .aj-h{padding:0 12px}#E .aj-h button{padding:0 13px}}
@keyframes aj-a{from{opacity:0}}
@media (prefers-reduced-motion:reduce){#E .aj-b{transition:none;animation:none}#E .aj-r :is(a,button),#E .aj-ret{transition:none}}`;
  document.head.appendChild(st);

  let P = null;   /* { x: la cliente et ses jours, j: le jour, m: la minute (null = rien de choisi), vise: là où elle va, retour } */
  const Pl = () => window.__attPlaces;
  const vue = () => E.querySelector('.vue.on[data-p="ag"]'), grille = () => { const v = vue(); return v && v.querySelector(".av-g[data-av-z]"); };
  const colonnes = () => { const z = grille(); return z ? [...z.querySelectorAll(".av-col")] : []; }, jourC = c => new Date(c.dataset.avJ);
  const meme = (a, b) => !!a && !!b && a.toDateString() === b.toDateString(), colDe = j => colonnes().find(c => meme(jourC(c), j));
  const duree = () => +P.x.a.duree || 60, trous = j => Pl().trous(j, duree()), tient = (j, m) => trous(j).some(([a, b]) => m >= a && m + duree() <= b);
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const JL = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];

  /* les heures d'un jour : le début de chaque trou, et sa fin quand une autre cliente tiendrait avant */
  const heures = j => j < auj() ? [] : trous(j).flatMap(([a, b]) => b - duree() >= a + duree() ? [a, b - duree()] : [a]);
  /* le prochain de SES jours qui a une place (après le dernier, on revient au premier) */
  function autreJour() { const L = P.x.jours.filter(j => heures(j).length), C = colonnes(), ref = P.m != null ? P.j : C.length ? jourC(C[C.length - 1]) : P.j, n = L.find(j => +j > +ref) || L[0];
    return n && !(P.m != null && meme(n, P.j)) ? n : null; }

  /* ce qui est choisi doit être à l'écran et encore libre ; sinon, la 1re de ses places dans les jours affichés */
  function verifie() {
    if (!colonnes().length) return;
    if (P.vise && colDe(P.vise.j)) { P.j = P.vise.j; P.m = P.vise.m; P.vise = null; }
    if (P.m != null && colDe(P.j) && tient(P.j, P.m)) return;
    const j = P.x.jours.find(j => colDe(j) && heures(j).length); P.m = j ? heures(j)[0] : null; if (j) P.j = j;
  }
  /* les traits des heures donnent l'échelle (agenda-vues.js les place juste après le dessin) */
  function echelle(z) { if (!z.dataset.cale) return null; const U = [...z.querySelector(".av-col").querySelectorAll("u[data-m]")]; if (U.length < 2) return null;
    const a = U[0], b = U[U.length - 1], ya = parseFloat(a.style.top), yb = parseFloat(b.style.top); return { m: +a.dataset.m, y: ya, p: (yb - ya) / (b.dataset.m - a.dataset.m) }; }

  function laCase() {
    const z = grille(), e = z && echelle(z); if (!e) return; const col = P.m != null && colDe(P.j); let b = z.querySelector(".aj-b");
    let c = z.querySelector(".aj-cl"); if (!c) { c = document.createElement("div"); c.className = "aj-cl"; z.appendChild(c); } c.style.height = z.scrollHeight + "px";
    if (b && b.parentNode !== col) { b.remove(); b = null; } if (!col) return;
    if (!b) { b = document.createElement("div"); b.className = "aj-b"; b.innerHTML = "<b></b><span></span>"; col.appendChild(b); }
    b.style.top = e.y + (P.m - e.m) * e.p + "px"; b.style.height = Math.max(15, duree() * e.p - 1) + "px";
    b.firstChild.textContent = Pl().heure(P.m); b.lastChild.textContent = Pl().prenom(P.x.a.prenom);
    if (z.scrollHeight > z.clientHeight + 1) { const y = b.offsetTop, h = z.clientHeight - 44; if (y < z.scrollTop || y + b.offsetHeight > z.scrollTop + h) z.scrollTop = Math.max(0, y - 20); }   /* une semaine trop pleine défile : la case reste visible */
  }
  function barre() {
    const r = E.querySelector(":scope>.aj-r"); if (!r) return; const H = Pl().heure, nb = t => t.replace(/ /g, "\u00a0"), n = autreJour(), L = P.m == null ? [] : [...new Set(heures(P.j).concat(P.m))].sort((a, b) => a - b);
    const h = `<div class="aj-h">${P.m == null ? "<b>Touche une heure libre</b>" : `<b>${JL[P.j.getDay()]} ${P.j.getDate()}</b>` + L.map(m => `<button type="button" data-aj-m="${m}"${m === P.m ? ' class="on"' : ""} aria-pressed="${m === P.m}">${nb(H(m))}</button>`).join("")}</div>`
      + `<div class="aj-f">${n ? '<button type="button" data-aj="autre">Un autre jour</button>' : ""}${P.m == null ? "" : `<a data-aj="sms">Proposer à ${nb(H(P.m))}</a>`}</div>`;
    if (r.__h !== h) { r.__h = h; r.innerHTML = h; const on = r.querySelector(".on"), k = on && on.parentNode; if (k) k.scrollLeft = Math.max(0, on.offsetLeft - k.offsetLeft - k.clientWidth + on.offsetWidth + 40); }
    const a = r.querySelector("a"); if (a) a.href = Pl().sms(P.x.a, P.j, P.m);
  }
  function place() {
    const n = vue() && vue().querySelector(".nav-sem");
    if (n && !n.querySelector(".aj-ret")) n.insertAdjacentHTML("beforeend", '<button class="aj-ret" type="button" aria-label="Retour"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>');
    verifie(); rond(); barre(); laCase();
  }
  /* le rond clair du jour choisi (v9-ecrans.js) suit la case */
  const rond = () => { const z = grille(); if (z) z.querySelectorAll(".av-tj[data-av-j]").forEach(b => b.classList.toggle("v9-sel", meme(new Date(b.dataset.avJ), P.j))); };
  function choisit(j, m) { P.j = new Date(j); P.m = m; if (window.__agMode() === "semaine") S.jour = new Date(j); rond(); barre(); laCase(); try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} }

  /* la barre du bas ne cache jamais la grille (agenda-vues.js la demande par ecrire-planning.js) */
  window.__ajDispo = haut => { const r = P && E.querySelector(":scope>.aj-r"); return r ? Math.max(180, Math.round(E.offsetHeight - haut - r.offsetHeight - 8)) : 0; };
  new MutationObserver(() => { const z = P && P.pret && grille(); if (!z || !z.dataset.cale || z.dataset.aj === z.dataset.cale) return; z.dataset.aj = z.dataset.cale; laCase(); }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-cale"] });

  let G = null, T = null, avale = 0, refaire = false;   /* le doigt qui tire (plus bas) */
  const r0 = rendu; rendu = function () {
    /* 25/12 : un rafraîchissement qui arrive pendant qu'elle tire attend la fin du geste, sinon le Planning serait remplacé sous son doigt */
    if (P && S.onglet === "ag" && T && T.vif()) { refaire = true; return; }
    const v = r0.apply(this, arguments);
    if (P && P.pret) { if (S.onglet !== "ag") quitte(true); else place(); }
    return v; };

  /* 23/12 : elle redescend par le même chemin (sauf si on change d'onglet) */
  function quitte(seul) { if (!P) return; if (seul || !window.__oaPage || S.onglet !== "ag") { if (window.__oaPage) __oaPage.annule(); return sort(seul); } __oaPage.descend(() => sort()); }
  function sort(seul) {
    if (!P) return; const R = P.retour; P = null; refaire = false; E.classList.remove("aj");
    E.querySelectorAll(".aj-r,.aj-b,.aj-cl,.aj-ret").forEach(x => { if (!x.closest(".oa-copie")) x.remove(); });
    if (!seul) { S.onglet = "acc"; rendu(); }
    const remet = () => { const s = R.sc && defile(); if (s) s.scrollTop = R.y; };
    remet(); Promise.resolve(window.__agVue(R.mode, R.jour)).then(() => { if (!seul && S.onglet === "acc") remet(); });   /* le Planning retrouve sa vue et son jour */
  }
  const defile = () => { let s = E.querySelector('.vue.on[data-p="acc"] .aa-liste, .vue.on[data-p="acc"] .aa-a'); while (s && s !== E && !(s.scrollHeight > s.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement; return s && s !== E ? s : null; };

  window.__attJour = async x => {
    if (P || !Pl() || !window.__agVue || !x || !x.pl) return false;
    const s = defile(); P = { x, j: x.pl.j, m: x.pl.t, vise: { j: x.pl.j, m: x.pl.t }, pret: false, retour: { mode: window.__agMode(), jour: S.jour ? new Date(S.jour) : new Date(), sc: !!s, y: s ? s.scrollTop : 0 } };
    if (window.__oaPage) __oaPage.prepare();   /* 23/12 : le Planning monte par-dessus l'Accueil (ouvertures-accueil.js) */
    E.classList.add("aj"); E.insertAdjacentHTML("beforeend", '<div class="aj-r"></div>'); barre();
    const o = S.onglet; S.onglet = "ag"; P.pret = true;
    const ok = await window.__agVue("semaine", x.pl.j);
    if (!ok && P) { S.onglet = o; if (window.__oaPage) __oaPage.annule(); sort(); return false; }
    if (P && window.__oaPage) __oaPage.monte();
    return true;
  };

  function touche(x, y) {
    const z = grille(), e = z && echelle(z); if (!e) return; const col = colonnes().find(c => { const b = c.getBoundingClientRect(); return x >= b.left && x < b.right; }); if (!col) return;
    const j = jourC(col), rc = col.getBoundingClientRect(), k = rc.height / col.offsetHeight || 1; if (j < auj()) return;
    const non = () => { if (typeof dit === "function") dit(`Pas assez de place ici pour ${Pl().prenom(P.x.a.prenom) || "elle"}`); };
    if (y < z.querySelector(".av-tj").getBoundingClientRect().bottom) { const h = heures(j); return h.length ? choisit(j, h[0]) : non(); }   /* la date : sa 1re heure libre */
    const m = e.m + ((y - rc.top) / k - e.y) / e.p, T = trous(j).find(([a, b]) => m >= a && m < b); if (!T) return non();
    choisit(j, Math.max(T[0], Math.min(Math.floor(m / 30) * 30, T[1] - duree())));
  }
  /* 25/12 : TIRER VERS LE BAS POUR L'ENLEVER, de partout (le haut, la semaine, la barre du bas). Une semaine trop pleine qui défile : seulement
     quand elle est tout en haut. De côté = l'autre semaine, deux doigts = 3 jours, comme avant. Le mouvement : __oaPage.tire (ouvertures-accueil.js). */
  const enHaut = t => { for (let n = t; n && n !== E; n = n.parentElement) if (n.scrollTop > 0) return false; return true; };
  const debut = (x, y, t) => { G = null; if (!P || !P.pret || !window.__oaPage || !t.closest || !t.closest('#E>.vue.on[data-p="ag"],#E>.aj-r')) return;
    G = { x, y, t, on: false, h: [] }; if (T && T.vif()) { T.prend(); G.on = true; G.base = y - T.y(); } };   /* rattrapé en route */
  const bouge = (x, y, e) => { if (!G) return; const dx = Math.abs(x - G.x), dy = y - G.y;
    if (!G.on) { if (dx < 8 && Math.abs(dy) < 8) return;
      if (dy <= dx || !P || !enHaut(G.t) || !(T = __oaPage.tire(() => sort(), () => { if (refaire) { refaire = false; rendu(); } }))) { G = null; return; }
      G.on = true; G.base = y - T.y(); if (e.cancelable) e.preventDefault(); return; }   /* il part de là où est le doigt : pas de saut */
    if (!T.vif()) { G = null; return; }
    if (e.cancelable) e.preventDefault(); e.stopPropagation(); T.pose(y - G.base);
    const t = performance.now(); G.h.push([t, y]); while (G.h.length > 2 && t - G.h[0][0] > 100) G.h.shift(); };
  const lache = net => { const g = G; G = null; if (!g || !g.on || !T || !T.vif()) return; avale = Date.now();
    const t = performance.now(), h = g.h.filter(p => t - p[0] < 100), a = h[0], b = h[h.length - 1];   /* doigt immobile avant de lâcher = pas d'élan */
    T.lache(!net && h.length > 1 ? (b[1] - a[1]) / Math.max(1, b[0] - a[0]) * 1000 : 0); };
  addEventListener("touchstart", e => { if (e.touches.length !== 1) return lache(true); debut(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  addEventListener("touchend", () => lache(), true); addEventListener("touchcancel", () => lache(true), true);
  /* à la souris (ordinateur) */
  addEventListener("mousedown", e => { if (!e.button) debut(e.clientX, e.clientY, e.target); }, true);
  addEventListener("mousemove", e => { if (G && e.buttons) bouge(e.clientX, e.clientY, e); }, true); addEventListener("mouseup", () => lache(), true);

  addEventListener("click", e => {
    if (Date.now() - avale < 400) { avale = 0; e.stopPropagation(); e.preventDefault(); return; }   /* elle vient de tirer : ça n'appuie sur rien */
    if (!P || !e.target.closest) return; const t = e.target, stop = () => { e.stopPropagation(); e.preventDefault(); };
    if (t.closest(".aj-ret")) { stop(); return quitte(); }
    const h = t.closest("[data-aj-m]"); if (h) { stop(); return choisit(P.j, +h.dataset.ajM); }
    if (t.closest('[data-aj="autre"]')) { stop(); const j = autreJour(); if (!j) return; const m = heures(j)[0]; if (colDe(j)) return choisit(j, m);
      P.vise = { j, m }; const p = P; return void window.__agVue(window.__agMode(), j).then(() => { p.vise = null; }); }
    if (t.closest('[data-aj="sms"]')) { e.stopPropagation(); Pl().propose(P.x.a, P.j, P.m); setTimeout(() => quitte(), 800); return; }   /* le lien ouvre Messages */
    if (t.closest(".aj-cl")) { if (e.defaultPrevented) return; stop(); return touche(e.clientX, e.clientY); }   /* defaultPrevented : elle vient de glisser d'une semaine */
  }, true);
})();
