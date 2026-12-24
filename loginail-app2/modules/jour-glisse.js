/* ===== 22/11 (Marie : « si je suis sur l'agenda et que je glisse, que ça passe au jour d'après ») =====
   Glisser dans les heures = jour d'après (vers la gauche) / jour d'avant (vers la droite). En haut, sur la bande des dates, ça change la semaine (même geste, plus bas : D.sem).
   La journée suit le doigt, la voisine est collée à côté, et on peut la rattraper en route.
   Chargé APRÈS vernis.js et gestes-2111.js : il se sert de leur dessin (échelle des heures = window.__agAjuste). */
(function () {
  const ECART = 16, calme = matchMedia("(prefers-reduced-motion:reduce)"), VUE = '.vue.on[data-p="ag"]:not(.jg-voisine)';
  let D = null, pose = null, avale = 0, aRefaire = false, partiel = false, sur = null, demande = 0, ailleurs = null;
  const r0 = rendu;
  /* un rafraîchissement qui arrive pendant le geste attend la fin, sinon la journée disparaît sous le doigt */
  rendu = function () {
    if ((D && D.on) || pose) {
      if (S.onglet === "ag") { aRefaire = true; return; }
      if (pose) pose(true);
      D = null; range();
    }
    aRefaire = false; return r0.apply(this, arguments);
  };
  /* 12/12 (Marie : « quand je glisse d'un jour à l'autre, l'heure se lève : dimanche à 9 h, samedi à 10 h ; le planning ne doit pas bouger comme ça ») :
     au glissé, la même heure reste en haut de l'écran (comme le Calendrier de l'iPhone). On compte en heures, pas en pixels :
     un autre jour peut avoir d'autres horaires ou une autre taille d'heure. Le placement sur le 1er rendez-vous (fix-planning.js, P-12)
     ne vaut plus que quand elle touche une date. */
  const minuteHaut = p => {
    const pl = [...p.querySelectorAll(".pl[data-m]")]; if (!pl.length) return null;
    const y = p.scrollTop; let i = 0; while (i < pl.length - 1 && pl[i + 1].offsetTop <= y) i++;
    return +pl[i].dataset.m + (y - pl[i].offsetTop) / (pl[i].offsetHeight || 1) * 30;
  };
  const versMinute = (p, m) => {
    const pl = [...p.querySelectorAll(".pl[data-m]")]; if (!pl.length || m == null) return;
    let i = 0; while (i < pl.length - 1 && +pl[i + 1].dataset.m <= m) i++;
    const y = pl[i].offsetTop + (m - +pl[i].dataset.m) / 30 * pl[i].offsetHeight;
    p.scrollTop = Math.max(0, Math.min(Math.round(y), p.scrollHeight - p.clientHeight));
  };
  window.__jgHeure = null;   /* l'heure à garder en haut au prochain dessin (lu aussi par fix-planning.js) */
  addEventListener("DOMContentLoaded", () => {
    const rx = rendu;   /* après tous les modules : le dernier mot sur la place, une fois l'échelle des heures posée */
    rendu = function () {
      const out = rx.apply(this, arguments);
      if (window.__jgHeure != null && S.onglet === "ag") {
        const p = E.querySelector(VUE + " .pap");
        if (p) { versMinute(p, window.__jgHeure); S.papY = p.scrollTop; window.__jgHeure = null; }
      } else window.__jgHeure = null;
      return out;
    };
  });
  const range = () => E.querySelectorAll(".jg-voisine").forEach(x => x.remove());
  const corps = v => { const l = []; for (let x = [...v.children].find(e => e.classList.contains("k")); x; x = x.nextElementSibling) l.push(x); return l; };
  const deplace = (el, x, trans) => { el.style.animation = "none"; el.style.transition = trans || "none"; el.style.transform = `translateX(${x}px)`; };

  /* la journée voisine ; une autre semaine = dessinée avec ce que le téléphone connaît déjà, puis relue dans le coffre */
  const voisine = (v, d, vers) => {
    const jour = vers || plusJours(S.jour, d), lundi = lundiDe(jour), autre = +lundi !== +S.lundi, avant = { jour: S.jour, lundi: S.lundi, rdv: S.rdv }, h0 = [OUV, FERM];
    let rdv = S.rdv, h;
    if (autre) { const f = plusJours(lundi, 7), lu = window.__agLu && window.__agLu(lundi); rdv = lu ? lu.slice() : (S.tous || []).filter(r => new Date(r.debut) >= lundi && new Date(r.debut) < f).map(r => Object.assign({}, r, { clientes: S.clientes.find(c => c.id === r.cliente_id) })); }
    try { Object.assign(S, { jour, lundi, rdv }); h = VUES.ag(); }
    finally { Object.assign(S, avant); VUES.ag(); [OUV, FERM] = h0; }   /* le 2e dessin remet ce que l'agenda retient (« Aujourd’hui ») */
    const el = v.cloneNode(false); el.classList.add("jg-voisine"); el.setAttribute("aria-hidden", "true"); el.innerHTML = h; v.after(el);
    const p = el.querySelector(".pap"), p0 = v.querySelector(".pap");
    if (p) { p.style.animation = "none"; if (window.__agAjuste) window.__agAjuste(p); if (p0) versMinute(p, minuteHaut(p0)); }
    try { if (window.__jourVoisinDeco) window.__jourVoisinDeco(el); } catch (x) { console.error(x); }   /* 17/12 : déjà pâlie là où il faut (egal-planning.js) */
    return { el, jour, lundi, rdv, autre };
  };

  /* 24/12 (Marie : « Oui, corrige ») : LA BANDE DES DATES. Avant (suite.js), les dates glissaient mais la journée du dessous s'effaçait puis attendait
     internet : écran vide si le réseau est lent, avec encore l'ancien jour écrit. Maintenant c'est le geste des heures, d'une semaine à la fois :
     les dates ET la journée suivent le doigt, la semaine d'à côté est déjà collée, et elle est relue après (recharge()).
     Les dates voisines sont celles du vrai dessin de la semaine voisine : rien ne saute à l'arrivée. */
  const ECART_B = 22;
  const colle = (bande, n, d) => {
    const y = n.el.querySelector(".semaine"); if (!y) return;
    const c = document.createElement("div"); c.className = "sem-v"; c.dataset.d = d; c.setAttribute("aria-hidden", "true"); c.innerHTML = y.innerHTML;
    c.style.cssText = `position:absolute;top:0;bottom:0;width:100%;box-sizing:border-box;padding:inherit;left:calc(${d * 100}% + ${d * ECART_B}px);display:grid;grid-template-columns:repeat(7,1fr);gap:inherit;pointer-events:none`;
    if (getComputedStyle(bande).position === "static") bande.style.position = "relative";
    bande.appendChild(c);
  };

  const demarre = () => {
    const p = D.vue.querySelector(".pap");
    /* sur ordinateur, le téléphone dessiné est réduit (zoom) : on compte le doigt à son échelle */
    D.ech = innerWidth >= 700 ? +getComputedStyle(document.documentElement).getPropertyValue("--z") || 1 : 1;
    D.on = true; D.corps = corps(D.vue); D.pas = p.offsetWidth + ECART;
    if (D.sem) { D.bande = D.vue.querySelector(".semaine"); D.pasB = D.bande ? D.bande.offsetWidth + ECART_B : 0; }
  };
  const bouge = dx => {
    D.dx = dx; const d = dx < 0 ? 1 : -1;
    if (!D.v[d]) { D.v[d] = voisine(D.vue, d, D.sem ? plusJours(S.jour, 7 * d) : null); if (D.bande) colle(D.bande, D.v[d], d); }
    D.corps.forEach(x => deplace(x, dx)); if (D.bande) deplace(D.bande, dx);
    [1, -1].forEach(s => { const n = D.v[s]; if (!n) return; n.el.style.visibility = s === d ? "" : "hidden"; deplace(n.el, dx + s * D.pas); });
  };

  /* toutes les durées = l'heure du doigt (e.timeStamp), jamais celle du calcul : un téléphone qui rame traite les touchers en retard */
  const debut = (x, y, cible, quand) => {
    D = null; avale = 0; ailleurs = null;
    /* elle touche un bouton pendant que la journée finit de glisser : on ne redessine pas sous son doigt, son toucher serait perdu */
    const attend = () => { if (pose) { pose.attend(); ailleurs = [x, y]; } };
    if (S.onglet !== "ag" || E.classList.contains("fe") || S.moisOuvert || !cible.closest) { attend(); return; }
    let v = E.querySelector(VUE); if (!v) return;
    let reste = 0;
    /* la bande des dates (et le mois écrit au-dessus) : une semaine à la fois */
    let haut = cible.closest(".semaine,.nav-sem");
    if (!haut && pose && pose.sem) { const b = v.querySelector(".semaine"), r = b && b.getBoundingClientRect(); if (r && y >= r.top && y <= r.bottom) haut = b; }   /* en route, le doigt tombe entre deux semaines : c'est bien la bande qu'elle reprend */
    const sem = !!haut && v.contains(haut) && !!v.querySelector(":scope>.pap");
    if (pose && sem) {   /* elle reprend pendant que ça finit de glisser : la semaine continue sous son doigt, un jour est posé tout de suite */
      const p = v.querySelector(".pap"), la = pose.sem && p ? new DOMMatrix(getComputedStyle(p).transform).m41 : null, but = pose();
      if (la != null) reste = la - but; v = E.querySelector(VUE); if (!v || !v.querySelector(".pap")) return;
    } else if (pose) {
      const k = [...v.children].find(e => e.classList.contains("k")), p = v.querySelector(".pap");
      const bon = k && p && cible.closest('.vue[data-p="ag"]') && !cible.closest("button") && y >= k.getBoundingClientRect().top;
      if (!bon) { attend(); return; }
      const la = new DOMMatrix(getComputedStyle(p).transform).m41, but = pose();
      reste = la - but; v = E.querySelector(VUE); if (!v) return;
    } else if (!sem) {
      const z = cible.closest(".pap,.k,.blanche");
      if (!z || z.parentElement !== v) return;
    }
    D = { x0: x, x1: x, t0: quand, y, reste, sem, vue: v, on: false, dx: 0, ech: 1, v: {}, pts: [[x, quand]] };
    if (reste) { demarre(); bouge(reste); }
    /* la journée touchée vient d'être redessinée : ses touchers n'arrivent plus à la page, on les écoute sur elle */
    if (!cible.isConnected) {
      cible.addEventListener("touchmove", e => suit(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
      cible.addEventListener("touchend", e => lache(false, e.timeStamp), { once: true });
      cible.addEventListener("touchcancel", () => lache(true), { once: true });
    }
  };
  const suit = (x, y, e) => {
    if (!D) return;
    const cote = Math.abs(x - D.x0), haut = Math.abs(y - D.y);
    if (!D.on) {
      if (E.querySelector(".su-tient") || !D.vue.querySelector(".pap")) { D = null; return; }   /* elle déplace un rendez-vous */
      if (cote < 8 && haut < 8) return;
      if (haut >= cote) { D = null; return; }   /* elle fait défiler les heures */
      if (!D.vue.isConnected || !D.vue.firstChild) { D = null; return; }
      demarre();
    }
    if (e.cancelable) e.preventDefault();
    D.pts.push([x, e.timeStamp]); if (D.pts.length > 6) D.pts.shift();
    D.x1 = x; bouge(D.reste + (x - D.x0) / D.ech);
  };
  const lache = (annule, quand, x, y) => {
    if (ailleurs) {
      const [x0, y0] = ailleurs; ailleurs = null;
      if (pose && x != null && (Math.abs(x - x0) > 8 || Math.abs(y - y0) > 8)) pose();   /* un autre geste (la semaine) part de la bonne journée */
      else setTimeout(() => { if (pose && !ailleurs) pose(); }, 350);   /* d'abord son toucher, ensuite le dessin */
      return;
    }
    if (!D) return;
    const g = D; D = null; if (!g.on) return;
    avale = Date.now();
    const t = quand == null ? g.pts[g.pts.length - 1][1] : quand, pts = g.pts.filter(p => t - p[1] < 110), a = pts[0], b = pts[pts.length - 1];
    const vit = a && b && b[1] > a[1] ? (b[0] - a[0]) / g.ech / (b[1] - a[1]) : 0, doigt = (g.x1 - g.x0) / g.ech, d = doigt < 0 ? 1 : -1, loin = Math.abs(doigt);
    /* on décide sur le trajet du pouce, même si elle a rattrapé la journée en route : chaque coup de pouce = un jour */
    let va = !annule && (loin > Math.min(72, g.pas * .22) ? vit * d < .3 : loin > 18 && (-vit * d > .4 || (vit * d <= 0 && t - g.t0 < 250)));   /* même coup rapide que la semaine */
    if (g.sem && !annule && !va) va = loin > 45 ? vit * d < .3 : loin > 18 && t - g.t0 < 250 && vit * d <= 0;   /* la bande des dates : les mêmes petits coups qu'avant suffisent */
    if (va && !g.v[d]) { g.v[d] = voisine(g.vue, d, g.sem ? plusJours(S.jour, 7 * d) : null); if (g.bande) colle(g.bande, g.v[d], d); deplace(g.v[d].el, g.dx + d * g.pas); g.v[d].el.offsetWidth; }
    if (va) [1, -1].forEach(s => { if (g.v[s]) g.v[s].el.style.visibility = ""; });
    /* 17/12 (vidéos de Marie : le rond restait sur l'ancien jour pendant toute l'arrivée du nouveau) : le rond passe au nouveau jour dès qu'elle lâche */
    if (va && g.v[d] && !g.v[d].autre) { const bs = [...g.vue.querySelectorAll(".semaine button[data-jour]")], c = bs.find(b => memeJour(new Date(b.dataset.jour), g.v[d].jour));
      if (c) { bs.forEach(b => b.classList.toggle("on", b === c)); } }
    const but = va ? -d * g.pas : 0, ms = calme.matches ? 1 : Math.max(150, Math.min(320, Math.abs(but - g.dx) / Math.max(Math.abs(vit), .9) * 2.4));
    if (!g.sem) return pars(g, d, va, but, ms, "cubic-bezier(.22,.8,.28,1)");
    /* une semaine d'un coup : la même arrivée douce que la flèche « Revenir à aujourd'hui », plus courte si le pouce va vite */
    if (va) autresDates(g.vue, g.v[d].el, [".nav-sem"]);
    pars(g, d, va, but, calme.matches ? 1 : va ? Math.max(240, Math.min(380, ms * 1.3)) : ms, "cubic-bezier(.32,.72,0,1)");
  };
  /* les dates (et le mois) d'une autre semaine arrivent dès maintenant, pas à la fin ; rien ne bouge si c'est déjà écrit pareil */
  const autresDates = (vue, el, quoi) => {
    for (const q of quoi) {
      const x = vue.querySelector(q), y = el.querySelector(q); if (!x || !y || x.innerHTML === y.innerHTML) continue;
      const mot = z => { const b = z.querySelector("span b"); return b ? b.textContent : z.innerHTML; }, change = mot(x) !== mot(y);   /* le même mois : « Décembre » ne clignote pas */
      x.innerHTML = y.innerHTML; if (change && x.animate) x.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
    }
  };
  /* la journée part vers sa place, puis le Planning est redessiné (glissé du doigt, ou flèche « Revenir à aujourd'hui ») */
  const pars = (g, d, va, but, ms, courbe) => {
    const trans = `transform ${ms}ms ${courbe}`;
    g.corps.forEach(x => deplace(x, but, trans));
    if (g.bande) deplace(g.bande, va ? -d * g.pasB : 0, trans);
    [1, -1].forEach(s => { if (g.v[s]) deplace(g.v[s].el, but + s * g.pas, trans); });
    let minuteur;
    pose = (sansDessin, reste) => {
      clearTimeout(minuteur); pose = null; range();
      if (!va || reste) {
        g.corps.concat(g.bande || []).forEach(x => { x.style.transition = ""; x.style.transform = ""; });
        if (g.bande) g.bande.querySelectorAll(":scope>.sem-v").forEach(x => x.remove());
        const p = g.vue.querySelector(".pap"); if (p) S.papY = p.scrollTop;
        if (aRefaire && !sansDessin) rendu();
        return but;
      }
      const n = g.v[d], autre = +n.lundi !== +S.lundi;
      /* dernière semaine vraiment lue : on y revient s'il n'y a pas de réseau */
      if (autre && !partiel) sur = { jour: S.jour, lundi: S.lundi, rdv: S.rdv };
      const p0 = g.vue.querySelector(".pap"); window.__jgHeure = g.heure != null ? g.heure : p0 ? minuteHaut(p0) : null;
      S.jour = n.jour; S.lundi = n.lundi;
      if (autre) { S.rdv = n.rdv; partiel = true; }
      if (sansDessin) aRefaire = true;
      else {
        rendu();
        if (autre && g.heure == null && !g.sem) E.querySelectorAll(`${VUE} .nav-sem,${VUE} .semaine`).forEach(x => x.classList.add(d > 0 ? "sa-d" : "sa-g"));
      }
      if (autre) recharge();
      return but;
    };
    pose.sem = !!g.sem;
    /* 17/12 (vidéos de Marie : la journée arrivait puis sautait) : on redessine quand le glissé est VRAIMENT fini (transitionend) ;
       sur l'iPhone il démarre parfois en retard. Le minuteur ne sert que de secours. */
    let attendu = false; const pose0 = pose, el0 = g.corps[0];
    const fini = e => { if (e && (e.target !== el0 || e.propertyName !== "transform")) return; if (el0) el0.removeEventListener("transitionend", fini); if (!attendu && pose === pose0) pose0(); };
    if (el0) el0.addEventListener("transitionend", fini);
    pose.attend = () => { attendu = true; clearTimeout(minuteur); };
    minuteur = setTimeout(() => fini(), ms + 250);
  };
  /* 23/12 (Marie : « j'aime pas l'animation quand on retourne sur le planning du jour avec la flèche ») : avant, la flèche attendait internet,
     changeait la journée d'un coup, puis les heures défilaient toutes seules. Maintenant aujourd'hui revient en glissant, tout de suite, du bon côté
     (de la gauche si on regardait plus tard, de la droite si on regardait avant), déjà posé à l'heure qu'il est. Appelé par agenda-vues.js. */
  window.__jgVers = jour => {
    if (pose) pose();
    D = null; range(); if (aRefaire) rendu();
    const vue = E.querySelector(VUE), p = vue && vue.querySelector(".pap");
    if (!p || memeJour(S.jour, jour)) return false;
    const d = jour > S.jour ? 1 : -1, g = { vue, corps: corps(vue), pas: p.offsetWidth + ECART, dx: 0, v: {} }, n = g.v[d] = voisine(vue, d, jour), pn = n.el.querySelector(".pap");
    if (pn) {
      const t = pn.querySelector(".v-now"), prs = [...pn.querySelectorAll(":scope>.pr:not(.barre)")].map(x => x.offsetTop);
      if (t || prs.length) pn.scrollTop = Math.max(0, t ? t.offsetTop - 90 : Math.min(...prs) - 30);
      g.heure = minuteHaut(pn);
    }
    if (!n.autre) vue.querySelectorAll(".semaine button[data-jour]").forEach(b => b.classList.toggle("on", memeJour(new Date(b.dataset.jour), jour)));
    else autresDates(vue, n.el, [".nav-sem", ".semaine"]);   /* une autre semaine : ses dates (et son mois) arrivent dès l'appui, pas à la fin */
    deplace(n.el, d * g.pas); n.el.offsetWidth;
    pars(g, d, true, -d * g.pas, calme.matches ? 1 : 380, "cubic-bezier(.32,.72,0,1)");
    return true;
  };
  const recharge = async () => {
    const moi = ++demande, lundi = +S.lundi;
    try { await chargeSemaine(); }
    catch (e) {
      if (moi !== demande || +S.lundi !== lundi || !sur) return;
      if (D) { D = null; range(); }
      if (pose) pose(true);
      range(); Object.assign(S, sur); partiel = false; rendu(); dit("Pas de réseau : réessaie dans un instant"); return;
    }
    if (moi !== demande) return;
    partiel = false;
    if (+S.lundi === lundi) rendu();
  };

  document.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY, e.target, e.timeStamp); else lache(true); }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => suit(e.touches[0].clientX, e.touches[0].clientY, e), { capture: true, passive: false });
  document.addEventListener("touchend", e => lache(false, e.timeStamp, e.changedTouches[0].clientX, e.changedTouches[0].clientY), true);
  document.addEventListener("touchcancel", () => lache(true), true);
  document.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button) debut(e.clientX, e.clientY, e.target, e.timeStamp); }, true);
  document.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && e.buttons) suit(e.clientX, e.clientY, e); }, { capture: true, passive: false });
  document.addEventListener("pointerup", e => { if (e.pointerType === "mouse") lache(false, e.timeStamp, e.clientX, e.clientY); }, true);
  /* sur window : avant « toucher une heure = nouveau rendez-vous » */
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    const agenda = t.closest('.vue[data-p="ag"]');
    if (agenda && Date.now() - avale < 400) { e.stopPropagation(); e.preventDefault(); return; }
    if (pose && Date.now() - avale >= 400) {
      pose(true, !!t.closest("[data-jour]"));   /* une date touchée gagne sur le glissé */
      setTimeout(() => { if (aRefaire && !pose && !(D && D.on)) rendu(); }, 0);
    }
    if (!agenda) return;
    /* semaine pas encore relue : une fiche incomplète (sans acompte) ferait encaisser trop */
    if (partiel && t.closest("[data-rdv]") && +S.lundi !== +(sur && sur.lundi)) { e.stopPropagation(); e.preventDefault(); dit("Un instant, la semaine arrive…"); }
  }, true);

  const st = document.createElement("style");
  st.textContent = `#E .vue[data-p="ag"]>.pap,#E .vue[data-p="ag"]>.k,#E .vue[data-p="ag"]>.blanche{touch-action:pan-y;-webkit-user-select:none;user-select:none}
#E .vue.jg-voisine{background:none!important;pointer-events:none;animation:none!important;z-index:1}
#E .jg-voisine>*{visibility:hidden}
#E .jg-voisine>.k,#E .jg-voisine>.k~*{visibility:inherit;animation:none!important}`;
  document.head.appendChild(st);
})();
