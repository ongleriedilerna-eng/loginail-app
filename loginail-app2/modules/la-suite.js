/* ===== 21/12 nuit (D384, la suite) : APRÈS LE MOT D'ACCUEIL ET LES PREMIERS PAS, ON L'AIDE ENCORE =====
   Marie : « ensuite, elle se retrouve sur l'accueil […] et là, elle va être en mode : ok, mais du coup, je fais quoi ? […] faut peut-être qu'on l'aide encore »,
   « le tour de l'appli, il existe déjà […] faut le mettre », « j'ai cliqué sur plus tard, et ça m'a rien mis ; ça m'a rien mis non plus dans le planning »,
   « je veux que ce soit hyper simple d'utilisation et qu'elle se perde pas ».
   1 · En haut de son Accueil, UNE seule carte à la fois, celle de la prochaine chose (même forme que « Tes premiers pas », premiers-pas.js) :
       - « Tes premiers pas » (premiers-pas.js), tant qu'elle les a commencés et pas finis ;
       - « On reste dans le coin. » / « Faire le tour » : le tour de l'appli, dans sa vraie appli (visite.js), quand ses premiers pas sont finis ou fermés
         (mots et forme de la maquette Design du 21/12, Marie : « la première, elle est bien »),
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
    if (!arrive() || VI().ouverte()) return null;   /* pendant le tour, son Accueil ne propose rien */
    const o = lit(), pp = PP(), tour = !VI().faite() && !o.tour;
    if (pp && pp.montre()) return tour && !pp.etat().some(Boolean) ? "tour" : null;
    if (tour) return "tour";
    return !S.site && !o.site && !(window.__po && window.__po.cours && window.__po.cours()) ? "site" : null;   /* 24/12 : elle a commencé son site : « Finir mon site » (site-a-toi.js), pas deux cartes */
  };
  const X = '<button class="ls-x" data-ls="ferme" aria-label="Enlever"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  /* la phrase du site dit seulement ce qui est vrai : ses prestations et ses horaires, si elle les a mis */
  const C = { tour: () => ["On reste dans le coin.", "Tu veux un tour de l’appli ? Tu sauras où tout se trouve.", "Faire le tour"],
    site: () => { let e = []; try { e = PP() ? PP().etat() : []; } catch (x) {}
      return ["Et ton site ?", (e[0] && e[1] ? "Tes prestations et tes horaires sont déjà dedans. " : e[0] ? "Tes prestations sont déjà dedans. " : "On le fait ensemble. ") + "Gratuit à essayer : il reste en brouillon.", "Voir mon site"]; } };
  let arrivee = false;   /* la carte n'arrive en douceur qu'une fois, pas à chaque fois que l'Accueil se redessine */
  const carte = k => { const [t, p, b] = C[k](), a = arrivee ? "" : " ls-arrive"; arrivee = true;
    return `<div class="ls-c${a}" data-ls-carte="${k}"><h3>${t}</h3><p>${p}</p><button class="ls-b" data-ls="va">${b}</button>${X}</div>`; };

  const st = document.createElement("style");
  /* 24/12 (Marie) : le carré en bleu ciel uni, la même couleur que la carte Loginail Plus et les bulles du tour ; suit la couleur de son appli */
  st.textContent = `
#E .ls-c{position:relative;margin:14px 0 6px;border-radius:24px;background:var(--v-h1,#C8E6FC);color:var(--n9-nuit,#1C2B4B);padding:18px 18px 16px;text-align:left}
#E .ls-c h3{margin:0;padding-right:38px;font:700 20px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:var(--n9-nuit,#1C2B4B);text-wrap:balance}
#E .ls-c p{margin:6px 0 14px;font:400 15.5px/1.4 Jost,sans-serif;color:color-mix(in srgb,var(--v-fonce,#1C2B4B) 88%,var(--v-h1,#C8E6FC));text-wrap:pretty}
#E .ls-b{all:unset;box-sizing:border-box;display:inline-grid;place-items:center;height:44px;padding:0 22px;border-radius:22px;background:var(--v-fonce,#1C2B4B);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
#E .ls-b:active{transform:scale(.97)}
#E .ls-x{position:absolute;top:12px;right:12px;width:30px;height:30px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.5);color:var(--v-fonce,#1C2B4B);display:grid;place-items:center;cursor:pointer;transition:transform .1s;-webkit-tap-highlight-color:transparent}
#E .ls-x::before{content:"";position:absolute;inset:-7px}
#E .ls-x:active{transform:scale(.92)}
#E .ls-c.ls-arrive{animation:lsArrive .45s cubic-bezier(.32,.72,0,1) .18s backwards}
@keyframes lsArrive{from{opacity:0;transform:translateY(10px)}}
#E .ls-c.part{animation:lsPart .26s cubic-bezier(.4,0,1,1) forwards}
@keyframes lsPart{to{opacity:0;transform:scale(.96)}}
@media (max-width:360px){#E .ls-c{padding:16px 14px 14px}#E .ls-c h3{font-size:19px}}
@media (prefers-reduced-motion:reduce){#E .ls-c.ls-arrive{animation:none}#E .ls-c.part{animation:none;opacity:0}}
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
    if (k === "tour") f.querySelectorAll(".vis-revoir").forEach(b => b.remove());   /* la carte le propose déjà : pas deux fois sur le même écran */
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
    const haut = (r.top - R.top) / k, x = (r.left - R.left + r.width / 2) / k, petit = bas - haut < 250;   /* petit écran : pas la place pour la phrase sous les doigts, elle passe dans le bandeau du haut de l'appli */
    const pt = Math.min(haut + (bas - 34 - haut) * .42 + 96, bas - 128), y = petit ? haut + (bas - 80 - haut) / 2 : pt - 96, ey = Math.max(30, Math.min(62, y - haut - 4));   /* la phrase reste au-dessus des deux ronds du bas à droite */
    const o = document.createElement("div"); o.className = "ls-pince"; o.setAttribute("role", "status");
    o.style.setProperty("--ex", (ey * 66 / 62).toFixed(1) + "px"); o.style.setProperty("--ey", ey.toFixed(1) + "px");
    o.innerHTML = `<b style="left:${x}px;top:${y}px"></b><b style="left:${x}px;top:${y}px"></b><p style="top:${pt}px">Pince avec deux doigts pour changer de vue</p>`;
    E.appendChild(o); note("pince");
    if (petit) { o.querySelector("p").remove(); try { if (typeof dit === "function") dit("Pince pour changer de vue"); } catch (e) {} }   /* plus court : le bandeau tient sur une ligne en 320 px */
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
