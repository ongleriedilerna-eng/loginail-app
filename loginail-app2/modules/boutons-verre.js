/* Loginail · D186 (02/12, Marie : « je veux ce genre de bouton et tout […] ça fait Apple design », puis « Oui, je valide »).
   Les boutons « en verre », façon iPhone, dans TOUTE l'appli. Maquette : site/idees/boutons-verre-0212.html (téléphone « Verre »).
   Chargé en DERNIER. Ne change aucun écran : seulement le dessin et la réponse au doigt.
   1 · Interrupteurs à la forme de l'iPhone : rail 64 × 28, rond en pilule allongée 38 × 24 ; au toucher il devient une loupe
       de verre 52 × 38 qui dépasse du rail ; on peut aussi le faire glisser ; petit rebond au relâcher. Le « tic » de D180 reste (apple.js).
   2 · « Enregistrer » / « Valider » : « ••• » pendant l'enregistrement, puis « ✓ Enregistré » (la coche se dessine) SEULEMENT si
       l'enregistrement a réussi (la feuille se ferme, ou l'appli dit « … ✓ ») ; en cas d'erreur, le bouton revient et le message d'erreur reste.
   3 · Ronds du haut en verre, qui gonflent un peu au toucher (taille 34 px gardée, modules/ronds-taille.js).
   4 · Cartes et barre du bas en verre (blanc transparent) ; la barre D185 garde son geste, sa pastille fait une loupe en glissant.
   5 · Derrière : fond crème avec des taches de la couleur de l'appli (rose pâle pour le rose) — sans lui, le verre ne se voit pas.
   D165 : on lit en foncé, on touche en couleur (interrupteur allumé, bouton = couleur de l'appli). Moins d'animations demandé : tout devient immédiat. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const ACC = "var(--v-acc,#B5475E)";
  const CSS = `
/* 5 · le fond : crème + taches pâles de la couleur de l'appli (elles restent en place quand on fait défiler : le verre passe dessus) */
html body #E .vue{background:
  radial-gradient(260px 200px at 88% 3%,color-mix(in srgb,${ACC} 30%,transparent),transparent 70%),
  radial-gradient(240px 230px at 0% 42%,color-mix(in srgb,color-mix(in srgb,${ACC} 45%,#F2C9C0) 45%,transparent),transparent 70%),
  radial-gradient(300px 250px at 100% 96%,color-mix(in srgb,${ACC} 20%,transparent),transparent 70%),
  var(--v-c,#F6F3EF)!important}

/* 4 · cartes en verre : blanc transparent, bord blanc, reflet en haut. (Le fond derrière est doux : pas besoin d'un vrai flou
   sur chaque carte, ce qui ralentirait l'iPhone dans les longues listes ; le vrai flou est gardé pour ce qui flotte : barre, ronds, loupe.) */
html body #E .vue :is(.liste,.v-prochain,.anh,.avg,.at-ac,.pro-site,.dsp-ouvre,.rl,.v-apercu,.cf,.v-cr,.v-maint,.rv2-p,.pap,label.cherche,.blanche){
  background:rgba(255,255,255,.58)!important;border:1px solid rgba(255,255,255,.8)!important;
  box-shadow:inset 0 1px 0 #fff,0 6px 20px color-mix(in srgb,${ACC} 7%,transparent)!important}

/* le Planning : les heures n'ont plus de pastille blanche (elle se voyait sur le verre) */
html body #E .vue .pap .pl>span{background:transparent!important}

/* 4 · barre du bas en verre (D185 gardée : elle rétrécit, la pastille glisse) */
html body #E .ong.o1{background:rgba(255,255,255,.7)!important;-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);
  border:1px solid rgba(255,255,255,.8);box-shadow:inset 0 1px 1px #fff,0 10px 30px color-mix(in srgb,${ACC} 16%,transparent)!important}
html body #E .ong.o1 .glisse{background:color-mix(in srgb,${ACC} 17%,rgba(255,255,255,.6));border:1px solid rgba(255,255,255,.95);
  box-shadow:inset 0 1px 2px #fff,0 2px 8px color-mix(in srgb,${ACC} 15%,transparent)}
html body #E .ong.o1 .glisse.vb-loupe{animation:vb-loupe .45s ease-out}
@keyframes vb-loupe{40%{transform:scale(1.18,1.12);background:rgba(255,255,255,.3);box-shadow:inset 0 1px 2px #fff,0 8px 20px rgba(0,0,0,.15)}}

/* 3 · ronds du haut en verre (34 px gardés), ils gonflent un peu au toucher */
html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]):not(.plein){
  background:linear-gradient(160deg,rgba(255,255,255,.88),rgba(255,255,255,.4))!important;
  -webkit-backdrop-filter:blur(14px) saturate(180%);backdrop-filter:blur(14px) saturate(180%);
  border:1px solid rgba(255,255,255,.85)!important;
  box-shadow:inset 0 1px 1px #fff,inset 0 -1px 2px color-mix(in srgb,${ACC} 12%,transparent),0 6px 16px color-mix(in srgb,${ACC} 14%,transparent)!important}
html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]).plein{
  box-shadow:inset 0 1px 1px rgba(255,255,255,.45),inset 0 -2px 4px rgba(0,0,0,.2),0 6px 16px color-mix(in srgb,${ACC} 18%,transparent)!important}
/* compétence apple-design : la réponse est immédiate à l'appui (0,12 s), le retour se pose en douceur, sans rebond (rien n'a été lancé) */
html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]){transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .3s!important;opacity:1!important}
html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]):is(:active,.vb-appui){transform:scale(1.14)!important;opacity:1!important;transition:transform .12s ease-out,box-shadow .12s!important}

/* 1 · interrupteurs à la forme de l'iPhone */
html body #E .sw{width:64px!important;height:28px!important;min-width:64px;border-radius:99px!important;background:#E3DDD7;touch-action:pan-y;transition:background-color .25s ease!important;transform:none!important;opacity:1!important}
html body #E .sw.on{background:${ACC}!important}
html body #E .sw:after{top:2px!important;left:2px!important;width:38px!important;height:24px!important;border-radius:99px!important;transform:none!important;background:#fff;
  border:1px solid transparent;box-sizing:border-box;box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.08)!important;
  transition:left .42s cubic-bezier(.3,1.25,.5,1),width .28s cubic-bezier(.3,1.25,.5,1),height .28s cubic-bezier(.3,1.25,.5,1),top .28s cubic-bezier(.3,1.25,.5,1),background-color .2s,box-shadow .2s,border-color .2s!important}
html body #E .sw.on:after{left:24px!important}
html body #E .sw:active:after{width:38px!important}
/* doigt posé : la loupe de verre, plus grande que le rail */
html body #E .sw.vb-tenu:after{top:-5px!important;left:-4px!important;width:52px!important;height:38px!important;background:rgba(255,255,255,.14);
  -webkit-backdrop-filter:blur(1.5px) saturate(220%) brightness(1.08);backdrop-filter:blur(1.5px) saturate(220%) brightness(1.08);
  border-color:rgba(255,255,255,.92);box-shadow:inset 0 1px 2px #fff,inset 0 -2px 4px rgba(0,0,0,.1),inset 2px 0 3px rgba(255,255,255,.6),0 8px 20px rgba(0,0,0,.18)!important}
html body #E .sw.vb-tenu.on:after{left:16px!important}
/* en glissant : la loupe suit le côté vers lequel va le doigt */
html body #E .sw.vb-tenu.vb-vers-on:after{left:16px!important}
html body #E .sw.vb-tenu.vb-vers-off:after{left:-4px!important}
/* en glissant, la loupe suit le doigt 1 pour 1 (compétence « gestures ») : pas de transition sur sa place tant que le doigt est là */
html body #E .sw.vb-tenu.vb-suit:after{left:var(--vb-x,-4px)!important;transition:width .28s,height .28s,top .28s,background-color .2s,box-shadow .2s!important}
html body #E .sw.vb-tenu.vb-vers-on{background:${ACC}!important}
html body #E .sw.vb-tenu.vb-vers-off{background:#E3DDD7!important}
/* l'écran est redessiné après le changement : le rond repart de l'ancienne place, sans transition, puis glisse */
html body #E .sw.vb-de-on:after{left:24px!important;transition:none!important}
html body #E .sw.vb-de-off:after{left:2px!important;transition:none!important}
html body #E .sw.vb-de-on{background:${ACC}!important;transition:none!important}
html body #E .sw.vb-de-off{background:#E3DDD7!important;transition:none!important}
html body #E .sw[disabled]{opacity:.55!important}
/* le doigt garde une zone de 44 px */
html body #E .sw:before{content:"";position:absolute;inset:-8px -4px}

/* 2 · « Enregistrer » qui répond : 03/12 (Marie : « ça fait vibe Apple des années 2010 », version A choisie) : PILULE PLEINE,
   plate, bien ronde, couleur de l'appli, lettres 17 px 600 (plus de dégradé, de reflet ni d'ombre) ; à l'appui : un peu plus foncée + 0,97 ; puis ••• et ✓ Enregistré */
html body #E .vb-btn{position:relative;overflow:hidden;
  background:${ACC}!important;color:#fff!important;border:0!important;box-shadow:none!important;border-radius:999px!important;
  height:52px!important;font:600 17px/1 Jost,sans-serif!important;letter-spacing:.01em!important;
  transition:transform .22s cubic-bezier(.2,.9,.25,1),background-color .12s!important}
html body #E .vb-btn:active{transform:scale(.97)!important;opacity:1!important;background:color-mix(in srgb,${ACC} 86%,#000)!important;transition-duration:.08s!important}
html body #E .vb-btn:disabled{opacity:.4!important}
/* la barre du bas de « Nouveau rendez-vous » : plus de trait au-dessus, la liste s'efface doucement derrière */
html body #E .pr-bas{border-top:0!important;background:linear-gradient(to top,var(--v-c,#F4EFEB) 78%,color-mix(in srgb,var(--v-c,#F4EFEB) 0%,transparent))!important}
html body #E .pr-bas .vb-btn{margin:0 0 10px!important}
html body #E .vb-btn.vb-att,html body #E .vb-btn.vb-ok{color:transparent!important;pointer-events:none;opacity:1!important}
html body #E .vb-btn .vb-o{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font:inherit;pointer-events:none;
  transition:opacity .25s,transform .35s cubic-bezier(.3,1.5,.5,1)}
html body #E .vb-btn .vb-o.vb-cache{opacity:0;transform:translateY(10px) scale(.9)}
html body #E .vb-btn .vb-pts b{width:7px;height:7px;border-radius:50%;background:#fff;display:inline-block;animation:vb-saut .7s infinite ease-in-out}
html body #E .vb-btn .vb-pts b:nth-child(2){animation-delay:.12s}html body #E .vb-btn .vb-pts b:nth-child(3){animation-delay:.24s}
@keyframes vb-saut{0%,100%{transform:translateY(0);opacity:.5}40%{transform:translateY(-5px);opacity:1}}
html body #E .vb-btn .vb-coche path{stroke-dasharray:20;stroke-dashoffset:20}
html body #E .vb-btn.vb-ok .vb-coche path{animation:vb-trace .35s .05s forwards ease-out}
@keyframes vb-trace{to{stroke-dashoffset:0}}

/* « Réduire la transparence » de l'iPhone : le verre devient plein */
@media (prefers-reduced-transparency:reduce){
  html body #E .vue :is(.liste,.v-prochain,.anh,.avg,.at-ac,.pro-site,.dsp-ouvre,.rl,.v-apercu,.cf,.v-cr,.v-maint,.rv2-p,.pap,label.cherche,.blanche){background:#fff!important}
  html body #E .ong.o1{background:var(--v-c,#F6F3EF)!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]):not(.plein){background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  html body #E .sw.vb-tenu:after{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}
}
@media (prefers-reduced-motion:reduce){
  html body #E .sw,html body #E .sw:after,html body #E .vb-btn,html body #E .vb-btn .vb-o,
  html body #E :is(.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]){transition:none!important}
  html body #E .ong.o1 .glisse.vb-loupe,html body #E .vb-btn .vb-pts b{animation:none}
  html body #E .vb-btn.vb-ok .vb-coche path{animation:none;stroke-dashoffset:0}
}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="boutons-verre">${CSS}</style>`);
  const doux = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 1 · interrupteurs : loupe sous le doigt, glisser, rebond ---------- */
  /* la « clé » d'un interrupteur (ses attributs data-…, son aria-label) pour le retrouver quand l'écran est redessiné */
  const cle = s => [...s.attributes].filter(a => /^(data-|aria-label|id)/.test(a.name) && !/^aria-(pressed|checked)$/.test(a.name) && a.name !== "data-o").map(a => a.name + "=" + a.value).join("|");
  let T = null;          /* le doigt posé : { s, x0, bouge, vers } */
  let suivi = null;      /* après un changement : { cle, avant, fin } → si l'interrupteur est redessiné, il glisse depuis l'ancienne place */
  const lache = s => { if (!s) return; s.classList.remove("vb-suit"); s.style.removeProperty("--vb-x"); setTimeout(() => s.classList.remove("vb-tenu", "vb-vers-on", "vb-vers-off"), doux.matches ? 0 : 160); };
  E.addEventListener("pointerdown", e => {
    const s = e.target.closest && e.target.closest(".sw"); if (!s || s.disabled || (e.button && e.button !== 0)) return;
    T = { s, x0: e.clientX, y0: e.clientY, bouge: false, vers: null, l0: s.classList.contains("on") ? 16 : -4, z: (s.getBoundingClientRect().width / (s.offsetWidth || 64)) || 1 };
    if (!doux.matches) s.classList.add("vb-tenu");
  }, true);
  addEventListener("pointermove", e => {
    if (!T) return; const dx = e.clientX - T.x0, dy = e.clientY - T.y0;
    if (!T.bouge && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { lache(T.s); T = null; return; }   /* elle fait défiler l'écran */
    if (T.bouge || Math.abs(dx) > 8) {
      if (!T.bouge) { T.bouge = true; T.x0 = e.clientX; }   /* départ sans saut, une fois la direction claire */
      const l = Math.max(-4, Math.min(16, T.l0 + (e.clientX - T.x0) / T.z));
      T.s.style.setProperty("--vb-x", l + "px"); T.s.classList.add("vb-suit");
      T.vers = l > 6;   /* au-delà du milieu : l'autre côté */
      T.s.classList.toggle("vb-vers-on", T.vers); T.s.classList.toggle("vb-vers-off", !T.vers);
    }
  }, true);
  const fin = e => {
    if (!T) return; const t = T; T = null;
    if (t.bouge) {
      /* glissé : on bascule seulement si le doigt est allé vers l'autre côté */
      /* (sur iPhone, un doigt qui a bougé ne fait pas de « clic » : on le fait nous-mêmes, et on ignore celui qui pourrait suivre) */
      const on = t.s.classList.contains("on");
      if (t.vers !== on && e.type === "pointerup" && !t.s.disabled) t.s.click();
      t.s._vbPasClic = Date.now();
    }
    lache(t.s);
  };
  addEventListener("pointerup", fin, true);
  addEventListener("pointercancel", fin, true);
  /* un glissé vers le même côté ne doit pas basculer ; et on note l'état d'avant pour le faire glisser après un nouveau dessin */
  /* sur la fenêtre, avant tout le reste (certains interrupteurs sont écoutés par le document, avant #E) */
  addEventListener("click", e => {
    const s = e.target.closest && E.contains(e.target) && e.target.closest(".sw"); if (!s) return;
    if (s._vbPasClic && Date.now() - s._vbPasClic < 600) { s._vbPasClic = 0; e.preventDefault(); e.stopImmediatePropagation(); return; }
    suivi = { cle: cle(s), avant: s.classList.contains("on"), fin: Date.now() + 8000, el: s };
  }, true);
  const glisseDepuis = (s, avant) => {
    if (doux.matches) return;
    s.classList.add(avant ? "vb-de-on" : "vb-de-off"); void s.offsetWidth;
    requestAnimationFrame(() => s.classList.remove("vb-de-on", "vb-de-off"));
  };
  new MutationObserver(ms => {
    if (!suivi) return;
    if (Date.now() > suivi.fin) { suivi = null; return; }
    if (suivi.el.isConnected) return;   /* même interrupteur : sa propre transition suffit */
    for (const m of ms) for (const n of m.addedNodes) {
      if (n.nodeType !== 1) continue;
      const l = n.matches(".sw") ? [n] : n.querySelectorAll(".sw");
      for (const s of l) if (cle(s) === suivi.cle) {
        const avant = suivi.avant; suivi.el = s;
        if (s.classList.contains("on") !== avant) { glisseDepuis(s, avant); suivi = null; }
        return;
      }
    }
  }).observe(E, { childList: true, subtree: true });

  /* ---------- 2 · « Enregistrer » / « Valider » ---------- */
  const EST = /^\s*(Enregistrer|Valider)\s*$/;
  const habille = b => { if (!b.classList.contains("vb-btn") && EST.test(b.textContent)) b.classList.add("vb-btn"); };
  const habilleTout = r => { (r.querySelectorAll ? r : E).querySelectorAll(".feuille button.btn, .vue button.btn, button[data-su$='-ok'], button[data-a$='-ok']").forEach(habille); };
  const O_PTS = '<span class="vb-o vb-pts"><b></b><b></b><b></b></span>';
  const O_OK = '<span class="vb-o vb-cache vb-fait"><svg class="vb-coche" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Enregistré</span>';
  let P = null;   /* l'enregistrement en cours : { b, t0, minuteur } */
  const calques = b => { if (!b.querySelector(".vb-pts")) b.insertAdjacentHTML("beforeend", O_PTS + O_OK); };
  const nettoie = b => { if (!b) return; b.classList.remove("vb-att", "vb-ok"); b.querySelectorAll(".vb-o").forEach(o => o.remove()); };
  const abandon = () => { if (!P) return; clearTimeout(P.minuteur); if (P.mo) P.mo.disconnect(); nettoie(P.b); P = null; };
  /* ✓ Enregistré : après au moins 0,45 s de « ••• » (on voit le geste), pendant 0,8 s, puis « suite » (fermer la feuille, ou revenir) */
  const reussi = suite => {
    const p = P; if (!p) return; P = null; clearTimeout(p.minuteur);
    const b = p.b, attente = Math.max(0, 450 - (Date.now() - p.t0));
    if (b.isConnected) { b.classList.add("vb-att"); calques(b); }   /* très rapide : on voit quand même les « ••• » */
    setTimeout(() => {
      if (!b.isConnected) { if (p.mo) p.mo.disconnect(); return suite && suite(); }
      calques(b);
      b.querySelector(".vb-pts").classList.add("vb-cache");
      b.querySelector(".vb-fait").classList.remove("vb-cache");
      b.classList.remove("vb-att"); b.classList.add("vb-ok");
      setTimeout(() => { if (p.mo) p.mo.disconnect(); if (suite) suite(); setTimeout(() => nettoie(b), suite ? 400 : 0); }, doux.matches ? 500 : 800);
    }, attente);
  };
  /* réussi : si la feuille vient de se fermer, on la garde ouverte le temps de montrer « ✓ Enregistré », puis elle se ferme */
  const succes = () => {
    if (!P) return;
    const f = E.querySelector(".feuille"), b = P.b;
    if (E.classList.contains("fe") || !f || !f.contains(b) || !b.isConnected || doux.matches) return reussi(null);
    E.classList.add("fe");   /* avant que l'écran ne soit dessiné : on ne voit rien bouger */
    reussi(() => { if (E.classList.contains("fe") && f.contains(b) && b.isConnected) ferme(); });
  };
  addEventListener("click", e => {
    if (!E.contains(e.target)) return;
    /* fermer la feuille à la main (×, voile) n'est pas un enregistrement réussi */
    if (P && e.target.closest && e.target.closest('[data-a="fermer"],.voile,.fe-x')) { abandon(); return; }
    const b = e.target.closest && e.target.closest("button.vb-btn"); if (!b || b.disabled || P) return;
    P = { b, t0: Date.now() };
    /* après le clic (les vérifications « Écris le nom… » passent avant) : les trois points */
    requestAnimationFrame(() => {
      if (!P || P.b !== b || !b.isConnected) return;
      b.classList.add("vb-att"); calques(b);
      /* si l'appli réécrit le texte du bouton (« Un instant… »), les calques reviennent */
      P.mo = new MutationObserver(() => { if (P && P.b === b && !b.querySelector(".vb-pts")) calques(b); });
      P.mo.observe(b, { childList: true });
      P.minuteur = setTimeout(abandon, 12000);
    });
  }, true);   /* avant l'appli : si elle refuse tout de suite (« Écris le nom… »), on le sait */
  /* ce que l'appli dit : « … ✓ » = réussi ; tout autre message pendant l'enregistrement = erreur → le bouton revient */
  if (typeof dit === "function") {
    const d0 = dit;
    dit = function (m) {
      if (P) { if (/✓/.test(String(m || ""))) succes(); else abandon(); }
      return d0.apply(this, arguments);
    };
  }
  /* la feuille s'est fermée toute seule après l'enregistrement (sans message) = réussi */
  new MutationObserver(() => { if (P && !E.classList.contains("fe")) succes(); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  /* habiller les boutons quand ils apparaissent */
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches("button")) habille(n); else if (n.querySelector("button")) habilleTout(n); } })
    .observe(E, { childList: true, subtree: true });
  habilleTout(E);

  /* ---------- 3 · ronds du haut : gonflent au toucher (iOS n'allume :active qu'au relâcher sur certains éléments : on pose la classe nous-mêmes) ---------- */
  const RONDS = '.v-btns .ai-b,.v-rondb,.vue[data-p="cl"] [data-a="tri-menu"]';
  E.addEventListener("pointerdown", e => { const r = e.target.closest && e.target.closest(RONDS); if (!r) return; r.classList.add("vb-appui");
    const off = () => { r.classList.remove("vb-appui"); removeEventListener("pointerup", off, true); removeEventListener("pointercancel", off, true); };
    addEventListener("pointerup", off, true); addEventListener("pointercancel", off, true); }, true);

  /* ---------- 4 · la pastille de la barre du bas fait une loupe quand elle glisse ---------- */
  let gx = null;
  const loupe = new MutationObserver(ms => {
    for (const m of ms) {
      const g = m.target; if (!g.classList || !g.classList.contains("glisse")) continue;
      const l = g.style.left; if (l === gx) continue; const avant = gx; gx = l;
      if (avant === null || g.classList.contains("net") || doux.matches) continue;
      g.classList.remove("vb-loupe"); void g.offsetWidth; g.classList.add("vb-loupe");
    }
  });
  const suisBarre = () => { const g = E.querySelector(":scope>.ong.o1 .glisse"); if (!g || g._vb) return; g._vb = 1; gx = g.style.left || null; loupe.observe(g, { attributes: true, attributeFilter: ["style"] }); };
  new MutationObserver(suisBarre).observe(E, { childList: true, subtree: true });
  suisBarre();
})();
