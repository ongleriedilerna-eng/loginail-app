/* ===== 22/12 (Marie : « il y a marqué lundi 4 à 9 h […] imagine, j'ai quelqu'un 3 fois de suite, j'ai peut-être pas envie de faire 4 heures de suite ») :
   VOIR SA PLACE DANS LA JOURNÉE, AVANT DE PROPOSER =====
   Accueil › « En attente » : toucher la cliente (pas « Proposer ») ouvre le Planning du Jour de sa place, tel quel (D400 : on garde son dessin).
   Une seule chose en plus : la case pleine de la cliente, à l'heure proposée. Elle voit qui passe avant et après.
   Toucher une autre heure libre déplace la case ; « Une autre place » va à la suivante (même un autre jour) ; « Proposer à 9 h » ouvre Messages, rien ne part tout seul.
   « Fermer » ou Messages ouvert : retour à l'Accueil, à la même hauteur, et le Planning retrouve sa vue et son jour.
   Les places (trous, délai de 14 jours, jours demandés) viennent d'attente-accueil.js : window.__attPlaces. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style");
  st.textContent = `
html body #E#E#E#E.aj>:is(.ong,.v-fab,.md-bas,.jc-rond,.vf-bas,.v-idx,.d118-ret){display:none!important}
#E.aj .ppg,#E.aj .dc-in{display:none!important}
#E.aj .vue[data-p="ag"] .pap{padding-bottom:150px!important}
#E.aj .vue[data-p="ag"] .k .x-et{display:none!important}
#E .aj-fin{flex:none;height:36px;margin-left:auto;padding:0 16px;border:0;border-radius:999px;background:#fff;font:500 15px/36px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .aj-cl{position:absolute;left:0;right:0;top:0;z-index:6;touch-action:pan-y;cursor:pointer}
#E .aj-b{position:absolute;left:70px;right:16px;z-index:7;box-sizing:border-box;padding:8px 12px;overflow:hidden;pointer-events:none;border-radius:4px;background:var(--n9-bleu,var(--v-acc,#2F4C7A));color:#fff;transition:top .28s cubic-bezier(.32,.72,0,1),height .28s cubic-bezier(.32,.72,0,1)}
#E .aj-b.neuf{animation:aj-a .32s cubic-bezier(.32,.72,0,1) both}
#E .aj-b b{display:block;font:500 16px/1.25 Jost,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .aj-b span{display:block;font:400 14px/1.3 Jost,sans-serif;color:#fff;opacity:.88;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .aj-b.court{padding:3px 12px;display:flex;align-items:center;gap:10px}
#E .aj-r{position:absolute;left:0;right:0;bottom:0;z-index:60;display:flex;gap:10px;box-sizing:border-box;padding:12px 16px calc(14px + env(safe-area-inset-bottom,0px));background:var(--creme,#EEF3F8);box-shadow:0 -.5px 0 rgba(31,43,64,.1)}
#E .aj-r>*{flex:1 1 0;min-width:0;height:50px;border:0;border-radius:999px;display:flex;align-items:center;justify-content:center;font:500 16px/1 Jost,sans-serif;white-space:nowrap;text-decoration:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .aj-r button{background:#fff;color:var(--n9-nuit,#1C2B4B)}
#E .aj-r a{background:var(--n9-bleu,var(--v-acc,#2F4C7A));color:#fff}
#E .aj-r p{margin:0;cursor:default;color:var(--gris,#6E7A8E);font-weight:400}
#E .aj-fin:active,#E .aj-r :is(a,button):active{transform:scale(.97)}
@media (max-width:350px){#E .aj-r{gap:8px;padding-left:12px;padding-right:12px}#E .aj-r>*{font-size:14.5px}#E .aj-r a{flex-grow:1.15}}
@keyframes aj-a{from{opacity:0;transform:scale(.96)}}
@media (prefers-reduced-motion:reduce){#E .aj-b{transition:none}#E .aj-b.neuf{animation:none}#E .aj-r>*,#E .aj-fin{transition:none}}`;
  document.head.appendChild(st);

  let P = null;   /* { x: la cliente et ses jours, m: la minute (null = pas de place ce jour-là), jour, retour } */
  const Pl = () => window.__attPlaces;
  const vue = () => E.querySelector('.vue.on[data-p="ag"]'), pap = () => { const v = vue(); return v && v.querySelector(".pap"); };
  const cases = () => [...(pap() || document).querySelectorAll(".pl[data-m]")];
  const calme = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  function yDe(m) { const L = cases(); if (!L.length) return null; const a = L[0], h = L.length > 1 ? L[1].offsetTop - a.offsetTop : a.offsetHeight; return a.offsetTop + (m - +a.dataset.m) / 30 * h; }
  const duree = () => +P.x.a.duree || 60;
  const trous = j => Pl().trous(j, duree());
  const jourTx = d => d.toDateString();

  /* toutes ses places : le début de chaque trou, jour après jour */
  const places = () => P.x.jours.flatMap(j => trous(j).map(([d]) => ({ j, t: d })));
  const suivante = () => { const L = places(), ici = +S.jour, m = P.m == null ? -1 : P.m;
    const n = L.find(p => +p.j > ici || (+p.j === ici && p.t > m)) || L[0];
    return n && !(+n.j === ici && n.t === P.m) ? n : null; };

  function place(neuf) {
    const v = vue(), p = pap(); if (!P || !v || !p) return;
    v.classList.add("v9-replie");
    const k = v.querySelector(".k"); if (k && !k.querySelector(".aj-fin")) k.insertAdjacentHTML("beforeend", '<button class="aj-fin" type="button">Fermer</button>');
    if (!p.querySelector(".aj-cl")) { const c = document.createElement("div"), L = cases(), d = L[L.length - 1]; c.className = "aj-cl"; c.style.height = (d ? d.offsetTop + d.offsetHeight : p.scrollHeight) + "px"; p.appendChild(c); }
    let b = p.querySelector(".aj-b");
    if (P.m == null) { if (b) b.remove(); }
    else {
      if (!b) { b = document.createElement("div"); b.className = "aj-b" + (neuf ? " neuf" : ""); b.innerHTML = "<b></b><span></span>"; p.appendChild(b); }
      const y = yDe(P.m), h = yDe(P.m + duree()) - y, H = Pl().heure;
      b.style.top = y + "px"; b.style.height = Math.max(26, h - 2) + "px"; b.classList.toggle("court", h < 54);
      b.firstChild.textContent = Pl().prenom(P.x.a.prenom); b.lastChild.textContent = `${H(P.m)} à ${H(P.m + duree())}`;
    }
    const r = E.querySelector(".aj-r"), n = suivante(); if (!r) return;
    r.innerHTML = (n ? '<button type="button" data-aj="autre">Une autre place</button>' : "")
      + (P.m == null ? "<p>Pas de place ce jour-là</p>" : `<a data-aj="sms">Proposer à ${Pl().heure(P.m).replace(/ /g, "\u00a0")}</a>`);
    const a = r.querySelector("a"); if (a) a.href = Pl().sms(P.x.a, S.jour, P.m);
  }
  /* la case au milieu de l'écran : on voit ce qu'il y a avant et après */
  function montre(doux) { const p = pap(), b = p && p.querySelector(".aj-b"); if (!b) return;
    const vu = p.clientHeight - 90, y = parseFloat(b.style.top), h = parseFloat(b.style.height), but = Math.max(0, y - Math.max(20, (vu - h) / 2));
    p.scrollTo({ top: but, behavior: doux && !calme() ? "smooth" : "auto" }); }

  const r0 = rendu; rendu = function () {
    const p = P && P.pret && pap(), y = p ? p.scrollTop : 0, v = r0.apply(this, arguments);
    if (P && P.pret) {
      if (S.onglet !== "ag") { quitte(true); return v; }
      const neuf = P.jour !== jourTx(S.jour);
      if (neuf) { P.jour = jourTx(S.jour); const auj = new Date(); auj.setHours(0, 0, 0, 0); const t = S.jour >= auj ? trous(S.jour)[0] : null; P.m = P.vise != null ? P.vise : t ? t[0] : null; P.vise = null; }
      place(neuf); if (neuf) montre(); else { const q = pap(); if (q) q.scrollTop = y; }
    }
    return v; };

  async function va(j, m) { P.vise = m; const ok = await window.__agVue("jour", j); if (P) P.vise = null; return ok; }

  /* 23/12 : elle redescend par le même chemin (sauf si on change d'onglet) */
  function quitte(seul) { if (!P) return; if (seul || !window.__oaPage || S.onglet !== "ag") { if (window.__oaPage) __oaPage.annule(); return sort(seul); } __oaPage.descend(() => sort()); }
  function sort(seul) {
    if (!P) return; const R = P.retour; P = null; E.classList.remove("aj");
    E.querySelectorAll(".aj-r,.aj-b,.aj-cl,.aj-fin").forEach(x => { if (!x.closest(".oa-copie")) x.remove(); }); const v = vue(); if (v) v.classList.remove("v9-replie");
    if (!seul) { S.onglet = "acc"; rendu(); }
    const remet = () => { const s = R.sc && defile(); if (s) s.scrollTop = R.y; };
    remet(); Promise.resolve(window.__agVue(R.mode, R.jour)).then(() => { if (!seul && S.onglet === "acc") remet(); });   /* le Planning retrouve sa vue et son jour */
  }
  const defile = () => { let s = E.querySelector('.vue.on[data-p="acc"] .aa-liste, .vue.on[data-p="acc"] .aa-a'); while (s && s !== E && !(s.scrollHeight > s.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(s).overflowY))) s = s.parentElement; return s && s !== E ? s : null; };

  window.__attJour = async x => {
    if (P || !Pl() || !window.__agVue || !x || !x.pl) return false;
    const s = defile(); P = { x, m: null, jour: null, pret: true, vise: x.pl.t, retour: { mode: window.__agMode(), jour: S.jour ? new Date(S.jour) : new Date(), sc: !!s, y: s ? s.scrollTop : 0 } };
    P.pret = false; if (window.__oaPage) __oaPage.prepare();   /* 23/12 : le Planning monte par-dessus l'Accueil (ouvertures-accueil.js) */
    E.classList.add("aj"); E.insertAdjacentHTML("beforeend", '<div class="aj-r"></div>');
    const o = S.onglet; S.onglet = "ag"; P.pret = true;
    const av = window.__agVue; const ok = await av("jour", x.pl.j);
    if (!ok && P) { S.onglet = o; if (window.__oaPage) __oaPage.annule(); sort(); return false; }
    if (P && window.__oaPage) __oaPage.monte();
    return true;
  };

  addEventListener("click", e => {
    if (!P || !e.target.closest) return; const t = e.target, stop = () => { e.stopPropagation(); e.preventDefault(); };
    if (t.closest(".aj-fin")) { stop(); return quitte(); }
    if (t.closest('[data-aj="autre"]')) { stop(); const n = suivante(); if (!n) return;
      if (+n.j === +S.jour) { P.m = n.t; place(); return montre(true); }
      return void va(n.j, n.t); }
    if (t.closest('[data-aj="sms"]')) { e.stopPropagation(); Pl().propose(P.x.a, S.jour, P.m); setTimeout(() => quitte(), 800); return; }   /* le lien ouvre Messages */
    if (t.closest(".aj-cl")) { stop(); const L = cases(); if (!L.length) return;
      const r = L[0].getBoundingClientRect(), h = L.length > 1 ? L[1].getBoundingClientRect().top - r.top : r.height, m = +L[0].dataset.m + (e.clientY - r.top) / h * 30;
      const auj = new Date(); auj.setHours(0, 0, 0, 0); if (S.jour < auj) return;
      const T = trous(S.jour).find(([a, b]) => m >= a && m < b);
      if (!T) { if (typeof dit === "function") dit(`Pas assez de place ici pour ${Pl().prenom(P.x.a.prenom) || "elle"}`); return; }
      P.m = Math.max(T[0], Math.min(Math.floor(m / 30) * 30, T[1] - duree())); place(true); try { navigator.vibrate && navigator.vibrate(8); } catch (x) {} }
  }, true);
  addEventListener("scroll", () => { if (P) requestAnimationFrame(() => { const v = P && vue(); if (v) v.classList.add("v9-replie"); }); }, { capture: true, passive: true });
})();
