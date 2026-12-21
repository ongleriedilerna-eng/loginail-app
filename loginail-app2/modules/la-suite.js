/* ===== 21/12 nuit (D384, la suite) : APRÈS LE MOT D'ACCUEIL ET LES PREMIERS PAS, ON L'AIDE ENCORE =====
   Marie : « ensuite, elle se retrouve sur l'accueil […] et là, elle va être en mode : ok, mais du coup, je fais quoi ? […] faut peut-être qu'on l'aide encore »,
   « le tour de l'appli, il existe déjà […] faut le mettre », « j'ai cliqué sur plus tard, et ça m'a rien mis ; ça m'a rien mis non plus dans le planning »,
   « je veux que ce soit hyper simple d'utilisation et qu'elle se perde pas ».
   1 · En haut de son Accueil, UNE seule carte à la fois, celle de la prochaine chose (même forme que « Tes premiers pas », premiers-pas.js) :
       - « Tes premiers pas » (premiers-pas.js), tant qu'elle les a commencés et pas finis ;
       - « On te fait visiter ? » : le tour de l'appli en 5 écrans (visite.js), quand ses premiers pas sont finis ou fermés,
         et AVANT eux si elle n'en a fait aucun (« Plus tard » sur le mot d'accueil : elle regarde d'abord, elle remplit ensuite) ;
       - « Et ton site ? » : gratuit à essayer, il reste en brouillon ; s'en va dès qu'elle a un site.
     Chaque carte a sa croix. Seulement pour celle qui vient d'arriver (les 7 jours après le mot d'accueil, sur ce téléphone).
   2 · Le geste de pincer, montré UNE fois dans son vrai Planning (si elle n'a pas fait le tour, qui le montre déjà) : deux doigts se rapprochent
       puis s'écartent, « Pince avec deux doigts pour changer de vue ». Rien ne change dans son planning ; au premier toucher, ça s'en va.
   Gardé dans son compte (user_metadata.la_suite) + sur ce téléphone. Chargé APRÈS premiers-pas.js et visite.js. */
(function () {
  if (typeof E === "undefined" || !E || typeof VUES === "undefined") return;
  const VI = () => window.__visite, PP = () => window.__pp;
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  /* ?parcours (l'essai) : rien n'est retenu, comme la visite */
  const MEM = /[?&]parcours/.test(location.search) ? (() => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } }; })() : localStorage;
  const uid = () => (S.user && S.user.id) || "";
  const cle = () => "loginail-la-suite-" + uid();
  const lit = () => { let o = {}; try { o = JSON.parse(MEM.getItem(cle()) || "{}"); } catch (e) {}
    return Object.assign({}, (S.user && S.user.user_metadata && S.user.user_metadata.la_suite) || {}, o); };
  const note = k => { const o = lit(); if (o[k]) return; o[k] = 1;
    try { MEM.setItem(cle(), JSON.stringify(o)); } catch (e) {}
    if (window.SB_DEMO || !S.user) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { la_suite: o });
    try { sb.auth.updateUser({ data: { la_suite: o } }).catch(() => {}); } catch (e) {} };
  const arrive = () => !!(S.user && VI() && VI().recente());   /* elle vient d'arriver */

  /* ---------- 1 · la carte de la prochaine chose ---------- */
  /* "tour", "site", ou null (rien, ou la carte « Tes premiers pas » qui reste) */
  const quoi = () => {
    if (!arrive()) return null;
    const o = lit(), pp = PP(), tour = !VI().faite() && !o.tour;
    if (pp && pp.montre()) return tour && !pp.etat().some(Boolean) ? "tour" : null;
    if (tour) return "tour";
    return !S.site && !o.site ? "site" : null;
  };
  const X = '<button class="pp-x" data-ls="ferme" aria-label="Enlever"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const ICO = { tour: '<circle cx="12" cy="12" r="8.5"/><path d="M15.4 8.6l-1.9 4.9-4.9 1.9 1.9-4.9z"/>',
    site: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>' };
  const C = { tour: ["On te fait visiter ?", "Ton appli en 5 pages", "30 secondes", "Visiter"],
    site: ["Et ton site ?", "Essaie, c’est gratuit", "Il reste en brouillon", "Essayer"] };
  const carte = k => `<div class="pp ls" data-ls-carte="${k}" data-ls="va" role="button" tabindex="0" onclick=""><div class="pp-h"><h3>${C[k][0]}</h3>${X}</div>
    <div class="pp-suite"><span class="pp-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg></span>
    <div class="pp-t"><b>${C[k][1]}</b><small>${C[k][2]}</small></div><span class="pp-rep">${C[k][3]}</span></div></div>`;

  const st = document.createElement("style");
  st.textContent = `
#E .pp.ls .pp-suite{margin-top:14px}
#E .ls-pince{position:absolute;inset:0;z-index:300;pointer-events:none;opacity:0;transition:opacity .25s cubic-bezier(.23,1,.32,1)}
#E .ls-pince.on{opacity:1}
#E .ls-pince b{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(34,53,91,.2);border:2px solid rgba(34,53,91,.5);box-shadow:0 6px 16px -6px rgba(34,53,91,.5);transition:transform .7s cubic-bezier(.77,0,.175,1)}
#E .ls-pince b:nth-child(1){transform:translate(calc(var(--ex,66px) * -1),var(--ey,62px))}#E .ls-pince b:nth-child(2){transform:translate(var(--ex,66px),calc(var(--ey,62px) * -1))}
#E .ls-pince.serre b:nth-child(1){transform:translate(calc(var(--ex,66px) * -.38),calc(var(--ey,62px) * .38))}#E .ls-pince.serre b:nth-child(2){transform:translate(calc(var(--ex,66px) * .38),calc(var(--ey,62px) * -.38))}
#E .ls-pince p{position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 36px);margin:0;padding:12px 18px;border-radius:20px;background:#22355B;color:#fff;font:500 15.5px/1.3 Jost,system-ui,sans-serif;text-align:center;text-wrap:balance;box-shadow:0 14px 34px -14px rgba(20,30,50,.55)}
@media (prefers-reduced-motion:reduce){#E .ls-pince,#E .ls-pince b{transition:none}}`;
  document.head.appendChild(st);

  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(), k = quoi(); if (!k) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const pp = f.querySelector("[data-pp-carte]"); if (pp) pp.remove();   /* une seule carte à la fois */
    const t = f.querySelector(".tete") || f.querySelector("h1") && f.querySelector("h1").parentElement;
    if (t) t.insertAdjacentHTML("afterend", carte(k)); else f.insertAdjacentHTML("afterbegin", carte(k));
    return f.innerHTML; };

  addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-ls]"); if (!b) return;
    const c = b.closest("[data-ls-carte]"); if (!c) return; const k = c.dataset.lsCarte;
    e.stopPropagation(); e.preventDefault();
    if (b.dataset.ls === "ferme") { note(k);   /* la croix : cette carte ne revient plus ; la suivante prend sa place (comme « Tes premiers pas ») */
      if (RM()) return rendu();
      const h = c.offsetHeight; c.style.height = h + "px"; c.classList.add("part");
      setTimeout(() => { c.style.transition = "height .28s cubic-bezier(.2,.8,.2,1),margin .28s,padding .28s"; c.style.overflow = "hidden"; c.style.height = "0px"; c.style.margin = "0"; c.style.padding = "0"; }, 240);
      setTimeout(() => rendu(), 560); return; }
    if (k === "tour") { if (VI()) VI().ouvre(0); return; }
    if (k === "site") { const o = E.querySelector(':scope>nav.ong [data-go="si"]') || E.querySelector('nav.ong [data-go="si"]'); if (o) o.click(); }
  }, true);

  /* ---------- 2 · le geste de pincer, une fois, dans son vrai Planning ---------- */
  let P = null;
  const finPince = () => { if (!P) return; const p = P; P = null; p.t.forEach(clearTimeout); removeEventListener("pointerdown", finPince, true); removeEventListener("touchstart", finPince, true);
    p.o.classList.remove("on"); setTimeout(() => p.o.remove(), RM() ? 0 : 260); };
  function pince() {
    if (P || !arrive() || S.onglet !== "ag" || lit().pince || VI().faite() || VI().ouverte()) return;
    if (E.classList.contains("fe") || E.querySelector(".ppg.on,.bvn.on,.av-verre,.av-menu")) return;   /* une fenêtre, le guide ou le mot d'accueil est devant */
    const z = E.querySelector('.vue.on[data-p="ag"] [data-av-z]'); if (!z) return;
    const k = E.offsetWidth ? E.getBoundingClientRect().width / E.offsetWidth : 1, r = z.getBoundingClientRect(), R = E.getBoundingClientRect();
    /* les deux doigts au milieu de ce qu'elle voit de son planning, la phrase dessous, au-dessus de la barre du bas ; sur un petit écran, les doigts s'écartent moins */
    const nv = E.querySelector(":scope>nav.ong"), bas = nv ? (nv.getBoundingClientRect().top - R.top) / k : E.offsetHeight - 76;
    const haut = (r.top - R.top) / k, x = (r.left - R.left + r.width / 2) / k, pt = Math.min(haut + (bas - 34 - haut) * .42 + 96, bas - 72), y = pt - 96, ey = Math.max(30, Math.min(62, y - haut - 4));
    const o = document.createElement("div"); o.className = "ls-pince"; o.setAttribute("role", "status");
    o.style.setProperty("--ex", (ey * 66 / 62).toFixed(1) + "px"); o.style.setProperty("--ey", ey.toFixed(1) + "px");
    o.innerHTML = `<b style="left:${x}px;top:${y}px"></b><b style="left:${x}px;top:${y}px"></b><p style="top:${pt}px">Pince avec deux doigts pour changer de vue</p>`;
    E.appendChild(o); note("pince");
    P = { o, t: [] }; const tard = (ms, f) => P.t.push(setTimeout(() => { if (P && P.o === o) f(); }, ms));
    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
    if (RM()) { o.classList.add("serre"); tard(3600, finPince); }
    else { tard(700, () => o.classList.add("serre")); tard(1900, () => o.classList.remove("serre")); tard(3100, () => o.classList.add("serre")); tard(4300, () => o.classList.remove("serre")); tard(5400, finPince); }
    addEventListener("pointerdown", finPince, true); addEventListener("touchstart", finPince, true);   /* au premier toucher, ça s'en va : son geste passe */
  }
  /* elle arrive dans le Planning : on laisse la page se poser, puis on montre */
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('nav.ong [data-go="ag"]'); if (b) setTimeout(pince, 700); });
  window.__laSuite = { quoi, pince, lit };
})();
