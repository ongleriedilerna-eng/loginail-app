/* ===== 22/12 (Marie : « il faut que je me rajoute le truc en bas : quand on clique dessus, ça me met ce que j'ai », puis « La 1 ») =====
   Planning › MOIS : la journée du jour choisi s'affiche sous le calendrier, avec le dessin EXACT de la vue Jour (titre, heures à gauche,
   traits, blocs aux coins de 6, 40 points par heure). Le calendrier, lui, ne bouge pas d'un point.
   - Toucher un jour = sa journée dessous ; le toucher une 2e fois (ou toucher sa date en bas) = la vue Jour, comme avant (agenda-vues.js, choisit()).
   - Toucher une cliente = sa fiche ; toucher un vide = « Nouveau rendez-vous » avec ses 4 heures (suite.js), comme en Jour.
   - Un autre mois (en glissant) : le calendrier tout seul, jusqu'à ce qu'elle touche un jour.
   Refusés par Marie, ne pas remettre : le temps libre écrit (« + 2 h de libre »), les cartes blanches, les heures vertes.
   Maquette : site/idees/planning-2212 (D400). Chargé en DERNIER : il ajoute son morceau après tous les autres dessins du Planning. */
(function () {
  if (typeof E === "undefined" || !E || typeof VUES === "undefined" || window.__moisJournee) return;
  window.__moisJournee = true;
  const K = 40 / 60, p2 = n => String(n).padStart(2, "0");   /* 40 points par heure, comme la vue Jour */
  const hF = m => m >= 1440 ? "minuit" : Math.floor(m / 60) + " h" + (m % 60 ? " " + p2(m % 60) : "");
  const mn = d => d.getHours() * 60 + d.getMinutes(), deH = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5);
  const verrou = r => !!(window.__estVerrou && window.__estVerrou(r));
  const entier = r => new Date(r.fin) - new Date(r.debut) >= 20 * 36e5;
  const essaie = (f, sinon) => { try { const x = f(); return x == null ? sinon : x; } catch (e) { return sinon; } };
  const BILLET = '<i class="mjb-du" title="Somme due" aria-label="Somme due"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg></i>';
  const CAD = '<svg class="mjb-cad" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.6"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/></svg>';
  const GLOBE = '<svg class="mjb-gl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 3 15.4 0 18M12 3c-3 2.6-3 15.4 0 18"/></svg>';

  /* les horaires du jour, lus comme la vue Jour (le site d'abord, le brouillon ensuite) : [ouverture, fermeture] ou null */
  const horaires = j => essaie(() => {
    const h = (window.PS && window.PS.hor(j)) || ((S.site && S.site.donnees && S.site.donnees.horaires) || (brouillon() || {}).horaires || [])[(j.getDay() + 6) % 7];
    return h && h.d && h.f ? [deH(h.d), deH(h.f)] : null; }, null);

  /* deux rendez-vous en même temps : côte à côte, comme en Semaine */
  function colonnes(L) {
    let groupe = [], fin = -1;
    const clot = () => { const n = Math.max(1, ...groupe.map(x => x.col + 1)); groupe.forEach(x => { x.n = n; }); groupe = []; };
    L.forEach(x => { if (x.a >= fin) clot(); let c = 0; while (groupe.some(y => y.col === c && y.b > x.a)) c++; x.col = c; groupe.push(x); fin = Math.max(fin, x.b); });
    clot(); return L;
  }

  function bas(j) {
    const now = new Date(), auj = memeJour(j, now), mn0 = mn(now), jour0 = new Date(now); jour0.setHours(0, 0, 0, 0);
    const R = (S.rdv || []).filter(r => r && r.statut !== "annule" && !verrou(r) && memeJour(new Date(r.debut), j));
    const clientes = R.filter(r => r.cliente_id), etat = essaie(() => window.__etatJour(j), "ouvert"), ferme = etat === "ferme";
    const suivante = auj && clientes.filter(r => r.statut === "prevu" && new Date(r.debut) > now).sort((a, b) => new Date(a.debut) - new Date(b.debut))[0];
    const L = colonnes(R.filter(r => !entier(r)).map(r => { const a = new Date(r.debut), b = new Date(r.fin); return { r, a: mn(a), b: Math.max(mn(a) + 5, memeJour(a, b) ? mn(b) : 1440) }; }).sort((x, y) => x.a - y.a || y.b - x.b));
    const nb = clientes.length, droite = nb ? nb + " rendez-vous" : ferme ? "Fermé" : "";
    const jamais = !!(window.__agPartiel && window.__agPartiel()) && !(S.tous || []).length;   /* tout premier démarrage : rien n'est encore arrivé, on ne montre pas une journée vide */
    const haut = `<div class="mjb-k"><button type="button" class="mjb-t" data-mjb="ouvre" aria-label="Ouvrir la journée du ${j.getDate()} ${MOIS[j.getMonth()]}">${JOURS[(j.getDay() + 6) % 7]} ${j.getDate()} ${MOIS[j.getMonth()]}</button><span>${jamais ? "" : droite}</span></div>`;
    if (jamais) return `<div class="mjb">${haut}</div>`;
    if (ferme && !L.length) return `<div class="mjb">${haut}<p class="mjb-rien">Journée fermée.</p></div>`;

    const H = horaires(j);
    /* la pause qu'ELLE a posée ce jour-là, sur le temps encore libre (la même règle que Jour et Semaine) */
    const pauses = essaie(() => { const PS = window.PS; if (!PS || PS.fixe(j) == null) return []; const h = PS.hor(j); if (!PS.regleJ(h, j)) return [];
      const O = L.map(x => [x.a, x.b]), p = PS.place(h, j, O); return p ? PS.morceaux(p[0], p[1], O).filter(([u, v]) => v - u >= 15) : []; }, []);
    const debuts = L.map(x => x.a).concat(pauses.map(p => p[0])), fins = L.map(x => x.b).concat(pauses.map(p => p[1]));
    const A = Math.floor(Math.min(H ? H[0] : 540, ...debuts) / 60) * 60, B = Math.min(1440, Math.ceil(Math.max(H ? H[1] : 1080, ...fins) / 60) * 60);
    const y = m => ((m - A) * K).toFixed(1);
    let g = "";
    for (let m = A; m <= B; m += 30) g += `<div class="mjb-c${m % 60 ? "" : " plein"}"${m < B ? ` data-mjb="vide" data-m="${m}"` : ""} style="top:${y(m)}px">${m % 60 ? "" : `<i>${m >= 1440 ? "24" : m / 60} h</i>`}</div>`;
    pauses.forEach(([u, v]) => { g += `<div class="mjb-pz" data-pfin="${+new Date(j.getFullYear(), j.getMonth(), j.getDate(), 0, v)}" style="top:${y(u)}px;height:${((v - u) * K - 1).toFixed(1)}px">Pause</div>`; });
    L.forEach(x => {
      const r = x.r, perso = !r.cliente_id, la = auj && !perso && !/^(fini|absente|annule)$/.test(r.statut), passe = j < jour0 || (auj && x.b <= mn0), haut = Math.max(20, (x.b - x.a) * K);
      const c = essaie(() => window.__couleursPresta.pour(r), ""), nom = nomRdv(r), quoi = perso ? "" : titreRdv(r), une = perso || haut < 34;   /* court : une seule ligne, comme en Jour ; 26/12 : la prestation au bout de la ligne */
      /* 24/12 (Marie : « semi-renforcé, c'est coupé », Emmy le 10 mars à midi) : 3 lignes demandent 49 points, une heure n'en fait que 40 : le bas du nom et de la
         prestation était mangé. De 50 à 70 min : l'heure et le nom sur la 1re ligne, la prestation dessous, en entier. */
      const deux = !une && haut < 49.5;
      const cl = (perso ? " perso" : "") + (passe ? " passe" : "") + (une ? " une" : deux ? " deux" : "") + (suivante && suivante.id === r.id ? " suiv" : "") + (la && x.a <= mn0 && x.b > mn0 ? " ici" : "");   /* « ici » : au salon en ce moment (D531) */
      const place = x.n > 1 ? `left:calc(70px + (100% - 70px) * ${(x.col / x.n).toFixed(4)});width:calc((100% - 70px) / ${x.n} - 2px);` : "";
      g += `<button type="button" class="mjb-r${cl}" data-rdv="${esc(r.id)}" style="top:${y(x.a)}px;height:${haut.toFixed(1)}px;${place}${c ? `--mjb-c:${c};--mjb-p:${essaie(() => window.__couleursPresta.plein(c), "")}` : ""}"${auj ? ` data-u="${x.a}" data-v="${x.b}"${la ? " data-la" : ""}` : ""} aria-label="${esc(`${nom}, ${hF(x.a)} à ${hF(x.b)}${quoi ? ", " + quoi : ""}${r.source === "en_ligne" ? ", réservé en ligne" : ""}`)}">`
        + `${perso ? CAD : ""}<span class="mjb-h">${r.source === "en_ligne" ? GLOBE : ""}${hF(x.a)}</span><b>${esc(nom)}${essaie(() => window.__duPour(r), 0) ? BILLET : ""}</b>${quoi ? `<em>${esc(quoi)}</em>` : ""}</button>`;
    });
    /* le trait de maintenant : sa hauteur est posée à part (trait()), pour que l'écran ne soit pas redessiné chaque minute */
    if (auj) g += `<div class="mjb-m" data-a="${A}" data-b="${B}" hidden></div>`;
    return `<div class="mjb">${haut}<div class="mjb-g" style="height:${(+y(B) + 1).toFixed(1)}px">${g}</div></div>`;
  }
  const trait = () => { const t = E.querySelector('.vue.on[data-p="ag"] .mjb-m'); if (!t) return;
    const m = mn(new Date()), a = +t.dataset.a, ok = m > a && m < +t.dataset.b, h = ((m - a) * K).toFixed(1) + "px";
    if (t.hidden === ok) t.hidden = !ok; if (ok && t.style.top !== h) t.style.top = h;
    /* elle arrive, elle repart : sa case change toute seule, sans redessiner la page */
    t.parentNode.querySelectorAll(".mjb-r[data-u]").forEach(b => { b.classList.toggle("ici", b.hasAttribute("data-la") && +b.dataset.u <= m && +b.dataset.v > m); b.classList.toggle("passe", +b.dataset.v <= m); }); };

  /* 24/12 (Marie : « Mathilde machin, c'est coupé aussi ») : un nom trop long pour sa ligne s'écrit « Mathilde V. », puis « Mathilde », jamais « Mathilde Vand… » (Mois et Jour) */
  const noms = () => E.querySelectorAll('.vue[data-p="ag"] :is(.mjb-r,.pap .pr[data-rdv])>b:not([data-court])').forEach(b => {
    if (!b.clientWidth) return; if (b.scrollWidth <= b.clientWidth) { if (!document.fonts || document.fonts.status === "loaded") b.dataset.court = "0"; return; }   /* mesuré une seule fois */
    const r = (S.rdv || []).find(x => x.id === b.parentNode.dataset.rdv), c = r && r.clientes, t = [...b.childNodes].find(n => n.nodeType === 3 && n.data.trim());
    b.dataset.court = "1"; if (!c || !c.prenom || !t) return;
    for (const n of [c.nom ? c.prenom + " " + c.nom.trim()[0].toUpperCase() + "." : "", c.prenom]) if (n && n.length < t.data.trim().length) { t.data = n; if (b.scrollWidth <= b.clientWidth) return; }
  });

  /* 26/12 (Marie : « il faut qu'on voie qu'est-ce que c'est comme rendez-vous ») : une prestation trop longue pour sa ligne s'écrit en plus court (« Semi mains et pieds ») avant de finir par « … » */
  const prestas = () => E.querySelectorAll('.vue[data-p="ag"] :is(.mjb-r>em,.pap .pr .v9-presta):not([data-court])').forEach(x => {
    if (!x.clientWidth || document.fonts && document.fonts.status !== "loaded") return; x.dataset.court = "1"; if (x.scrollWidth <= x.clientWidth || !window.__poseCourte) return;
    const t = x.textContent.trim(); if (/acompte/.test(t)) return;
    /* un long nom sur la même ligne laisse sa place : « Mathilde V. » puis « Mathilde », et la prestation reste entière */
    const l = x.closest(".mjb-r,.pr"), b = l && l.matches(".une,.v-une") && l.querySelector(":scope>b"), r = b && (S.rdv || []).find(y => y.id === l.dataset.rdv), c = r && r.clientes, n0 = b && [...b.childNodes].find(n => n.nodeType === 3 && n.data.trim());
    if (c && c.prenom && n0) for (const n of [c.nom ? c.prenom + " " + c.nom.trim()[0].toUpperCase() + "." : "", c.prenom]) if (n && n.length < n0.data.trim().length) { n0.data = n; if (x.scrollWidth <= x.clientWidth) return; }
    for (const n of window.__poseCourte(t)) { x.textContent = n; if (x.scrollWidth <= x.clientWidth) return; } });

  const ag0 = VUES.ag;
  VUES.ag = function () {
    const h = ag0.apply(this, arguments);
    try {
      if (!window.__agMode || window.__agMode() !== "mois" || !/av-m/.test(h) || !S.jour) return h;
      const m = window.__agMois(), j = new Date(S.jour); j.setHours(0, 0, 0, 0);
      return m.getMonth() === j.getMonth() && m.getFullYear() === j.getFullYear() ? h + bas(j) : h;
    } catch (e) { console.error("mois-journee", e); return h; }
  };
  /* elle quitte cette page (vue Jour, autre mois) après avoir fait défiler la journée : la vue suivante commence tout en haut */
  let la = false;
  new MutationObserver(() => {
    const v = E.querySelector('.vue.on[data-p="ag"]'), ici = !!(v && v.querySelector(".mjb"));
    if (la && !ici && v && v.scrollTop) v.scrollTop = 0;
    la = ici; if (ici) trait(); noms(); prestas();
  }).observe(E, { childList: true, subtree: true });
  setInterval(trait, 15000);

  /* les fiches s'ouvrent toutes seules (data-rdv, app2.js) ; ici : la date et le vide */
  E.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest('.vue.on[data-p="ag"] .mjb [data-mjb]'); if (!t || E.classList.contains("fe")) return;
    e.preventDefault(); e.stopPropagation();
    if (t.dataset.mjb === "ouvre") return window.__agVue && window.__agVue("jour");
    const m = +t.dataset.m; return window.__feuilleCreneau ? window.__feuilleCreneau(m) : feuilleNouveau(m);
  });

  const V = 'html.v9 body #E#E#E#E#E .vue[data-p="ag"]', st = document.createElement("style"); st.id = "mois-journee";
  st.textContent = `
${V}:has(>.mjb){overflow-y:auto!important;-webkit-overflow-scrolling:touch}
${V} .mjb{display:block;margin:6px 0 0;padding:0 0 56px;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;color:var(--rv-txt,#1F2B40);text-align:left}
${V} .mjb-k{display:flex;align-items:flex-start;justify-content:space-between;height:33px;margin:0}
${V} .mjb-t{margin:-8px 0 0 -2px!important;padding:8px 10px 8px 0!important;border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important;font:500 20px/29px Jost,sans-serif!important;letter-spacing:-.01em!important;color:var(--n9-nuit,#1C2B4B)!important;text-align:left;white-space:nowrap;transform-origin:0 50%;-webkit-tap-highlight-color:transparent;cursor:pointer}
${V} .mjb-k>span{font:400 15px/29px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);white-space:nowrap}
${V} .mjb-rien{margin:10px 0 0 -2px;font:400 17px/1.35 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${V} .mjb-g{position:relative;margin:2px -6px 0 -22px}
${V} .mjb-c{position:absolute;left:66px;right:0;height:20px;box-sizing:border-box;-webkit-tap-highlight-color:transparent}
${V} .mjb-c.plein{border-top:1px solid rgba(31,43,64,.1)}
${V} .mjb-c[data-m]{cursor:pointer}${V} .mjb-c[data-m]:active{background:rgba(31,43,64,.04)}
${V} .mjb-c>i{position:absolute;right:calc(100% + 8px);top:-9px;font:400 12px/18px Jost,sans-serif;font-style:normal;color:#98A2B3;white-space:nowrap;pointer-events:none}
html.v9:not(.tn-ciel) body #E#E#E#E#E .vue[data-p="ag"] .mjb-c>i{color:color-mix(in srgb,var(--v-doux,#6E7A8E) 72%,#fff)}
${V} .mjb-r{position:absolute;left:70px;width:calc(100% - 70px);box-sizing:border-box;min-width:0;min-height:0!important;margin:0!important;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;padding:4px 10px 0 14px!important;overflow:hidden;border:0!important;border-radius:6px!important;background:var(--mjb-c,var(--rv-fonce,#BFC8D5))!important;box-shadow:none!important;color:var(--rv-txt,#1F2B40)!important;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
${V} .mjb-r>.mjb-h{display:block;flex:none;font:400 11.5px/1.1 Jost,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;color:inherit}
${V} .mjb-r>b{display:block;font:500 15px/1.1 Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:inherit;padding-bottom:1px}
${V} .mjb-r>em{display:block;font:400 12.5px/1.15 Jost,sans-serif;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:inherit}
${V} .mjb-gl{width:1.05em;height:1.05em;margin-right:.4em;vertical-align:-.14em;color:var(--n9-bleu,#2F4C7A)}
${V} .mjb-du{display:inline-block;margin-left:6px;vertical-align:-2px;line-height:0;color:var(--n9-bleu,#2F4C7A)}
${V} .mjb-r.une{flex-direction:row;align-items:center;justify-content:flex-start;gap:8px;padding-top:0!important}
${V} .mjb-r.une>.mjb-h{font-size:14px;line-height:1.2}
${V} .mjb-r.une>b{flex:0 1 auto;min-width:0;padding:0;font-size:14px;line-height:1.2}
${V} .mjb-r.une>em{flex:1 1 0;min-width:0;font-size:12.5px;line-height:1.2}
${V} .mjb-r>*{flex-shrink:0}   /* 24/12 : une ligne garde sa hauteur, elle ne se tasse jamais */
${V} .mjb-r.deux{flex-flow:row wrap;align-content:center;align-items:baseline;gap:1px 8px;padding-top:0!important}
${V} .mjb-r.deux>.mjb-h{font-size:14px;line-height:1.2}
${V} .mjb-r.deux>b{flex:1 1 0;min-width:0;padding:0;font-size:14px;line-height:1.2}
${V} .mjb-r.deux>em{flex:0 0 100%;min-width:0;line-height:1.2}
${V} .mjb-r.perso{padding-left:10px!important;gap:5px}${V} .mjb-r.perso>.mjb-h{margin-right:1px}
${V} .mjb-cad{flex:none;opacity:.9}
${V} .mjb-r.passe{background:color-mix(in srgb,var(--mjb-c,var(--rv-clair,#EAEDF2)) 38%,#fff)!important;color:var(--rv-pale,#6E7A8E)!important}
${V} .mjb-r.passe:not([style*="--mjb-c"]){background:var(--rv-clair,#EAEDF2)!important}
${V} .mjb-r.suiv{box-shadow:inset 0 0 0 2px var(--rv-acc,#2F4C7A)!important}
/* 25/12 (D531) : comme en Jour, la cliente en cours en couleur pleine, le trait s'arrête à elle, pas de contour sur la suivante */
${V} .mjb-r.ici:not(.passe){background:var(--mjb-p,var(--rv-plein,#2F4C7A))!important;color:#fff!important;z-index:1}
${V} .mjb-r.ici:not(.passe) :is(.mjb-gl,.mjb-du){color:inherit}
${V} .mjb-g:has(>.mjb-r.ici)>.mjb-r.suiv{box-shadow:none!important}
${V} .mjb-pz{position:absolute;left:70px;right:0;display:flex;align-items:center;justify-content:center;border-radius:6px;overflow:hidden;pointer-events:none;font:500 12.5px/1 Jost,sans-serif;color:var(--v-acc,#2F4C7A);background:repeating-linear-gradient(135deg,var(--rvc-r1,color-mix(in srgb,var(--v-acc,#2F4C7A) 14%,#fff)) 0 7px,var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 30%,#fff)) 7px 14px)}
${V} .mjb-m{position:absolute;left:58px;right:0;height:0;border-top:1.5px solid var(--n9-nuit,#1C2B4B);pointer-events:none;z-index:3}
${V} .mjb-m::before{content:"";position:absolute;left:0;top:-5px;width:8px;height:8px;border-radius:50%;background:var(--n9-nuit,#1C2B4B)}
${V} .mjb-g:has(>.mjb-r.ici)>.mjb-m{right:auto;width:12px}
`;
  document.head.appendChild(st);
})();
