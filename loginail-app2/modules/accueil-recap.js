/* ===== 17/12 (D333, Marie : « quand je clique sur demain, un joli truc avec le récapitulatif de ma journée » ; « pour demain j'aime le A, pour la journée finie j'aime bien le B ») =====
   Sur l'Accueil du soir, toucher une carte ouvre une fenêtre du bas :
   · la carte « Demain »       → « Heure par heure » (maquette A : 3 chiffres, la journée en liste avec la pause du midi et les places libres, « À savoir ») ;
   · la carte « Journée finie » → « Le chiffre d'abord » (maquette B : grand carré avec l'anneau et le montant encaissé, comparaison avec la semaine d'avant, ses clientes).
   · 24/12 (D506) : dans la journée, la carte « Aujourd'hui » → les 3 chiffres et le trait bleu (accueil-parties.js), puis « Heure par heure » ; ce qui est passé pâlit, une coche quand c'est encaissé.
   Maquette qui fait foi : site/idees/accueil-recap-1712/index.html (CONTENU.A.demain et CONTENU.B.fini). Les cartes et leurs touchers : accueil-parties.js (window.__apAide).
   RIEN D'INVENTÉ : « À savoir » ne montre que ce qui existe vraiment (acompte déjà versé, anniversaire de la cliente, 1re visite) ; la comparaison n'apparaît que
   s'il y a eu des clientes le même jour de la semaine d'avant ; « 1 cliente à encaisser » n'apparaît que s'il en reste une.
   La fenêtre : poignée, titre centré, × à DROITE (D248) qui ne bouge pas quand on fait défiler, voile CLAIR et flou (D217), bouton du bas fixe « Voir dans le Planning ».
   Elle monte du bas (courbe .2,.9,.25,1, 0,45 s, sans rebond) ; on la TIRE vers le bas avec le doigt comme les autres petites fenêtres (feuille-tirable.js : 1 pour 1,
   part à la vitesse du doigt ou revient) ; toucher à côté, la croix, Échap ferment aussi. UN seul effet : « Journée finie » = l'anneau se dessine puis la coche ; « Demain » = aucun.
   « Réduire les animations » : fondu seulement. Toutes les couleurs sont celles de l'appli (--n9-…), aucun trait jaune. Pour toutes les pros, les 3 styles. */
(function () {
  const H = window.__apAide; if (!H || typeof E === "undefined" || !E) return;
  const NB = "\u00a0";
  const p2 = n => String(n).padStart(2, "0");
  const nb = s => String(s).replace(/(\d) h( \d\d)?(?!\w)/g, (m, a, b) => a + NB + "h" + (b ? NB + b.trim() : ""));
  const eur = n => euros(Math.round(n * 100) / 100).replace(" €", NB + "€");
  const hmn = m => { const h = Math.floor(m / 60), mm = Math.round(m % 60); return h + " h" + (mm ? " " + p2(mm) : ""); };
  const pluriel = (n, un, plus) => n > 1 ? plus : un;
  const prixR = r => prixDe(r.prix) || 0;
  const prenomDe = r => { const c = r.clientes || {}; return String(c.prenom || "").replace(/^@+/, "").trim().split(/\s+/)[0] || nomRdv(r); };
  const jourLong = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOIS[d.getMonth()]}`;
  const maj1 = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- les petits dessins ---------- */
  const CROIX = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>';
  const COCHE = (w, s) => `<svg width="${w}" height="${w}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>`;
  const pic = c => `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg>`;
  const P = {
    acompte: pic('<rect x="3" y="5" width="14" height="10" rx="2"/><path d="M3 9h14"/>'),
    nouvelle: pic('<circle cx="10" cy="7" r="3"/><path d="M4 17c.5-3 3-4.5 6-4.5s5.5 1.5 6 4.5"/>'),
    gateau: pic('<rect x="3" y="9" width="14" height="8" rx="2"/><path d="M10 9V5M10 3.2V4"/>')
  };

  /* ---------- la pause du jour : la même que le Planning et « Partager mes dispos » (pause-souple.js) ; rien si elle n'existe pas ce jour-là ---------- */
  function pauseDu(d) {
    try { if (!window.PS) return null; const h = PS.hor(d); if (!PS.regleJ(h, d)) return null;   /* 22/12 : aussi un jour de repos (h vide) */
      const R = PS.occ(d), p = PS.place(h, d, R, PS.score1h(h, R, d)); return p && p[1] > p[0] ? { a: p[0], b: p[1] } : null; } catch (e) { return null; }
  }

  /* ---------- « Demain » : Heure par heure ---------- */
  function lignesJour(L, d) {
    const j = H.minuit(d), ev = L.map(r => ({ r, a: (new Date(r.debut) - j) / 60000, b: (new Date(r.fin) - j) / 60000 })).sort((x, y) => x.a - y.a);
    if (!ev.length) return "";
    let pz = pauseDu(d);   /* seulement si elle tombe dans la journée, entre le 1er et le dernier rendez-vous, sans en couper un */
    if (pz && (pz.a < ev[0].a || pz.b > ev[ev.length - 1].b || ev.some(x => x.a < pz.b && x.b > pz.a))) pz = null;
    const items = ev.map(x => ({ t: x.a, k: "rdv", x }));
    if (pz) items.push({ t: pz.a, k: "pause", pz });
    /* les trous d'au moins 30 min entre deux rendez-vous (la pause en est retirée) */
    for (let i = 0; i < ev.length - 1; i++) {
      let seg = [[ev[i].b, ev[i + 1].a]];
      if (pz) seg = seg.flatMap(([s, e]) => pz.b <= s || pz.a >= e ? [[s, e]] : [[s, Math.min(e, pz.a)], [Math.max(s, pz.b), e]].filter(([u, v]) => v > u));
      seg.filter(([s, e]) => e - s >= 30).forEach(([s, e]) => items.push({ t: s, k: "libre", s, e }));
    }
    items.sort((u, v) => u.t - v.t);
    const passe = m => +j + m * 60000 <= Date.now() ? " ar-passe" : "";   /* aujourd'hui : ce qui est derrière elle pâlit */
    return items.map(it => {
      if (it.k === "pause") { const midi = it.pz.a >= 660 && it.pz.a < 900;
        return `<div class="ar-tr ar-vide ar-pause${passe(it.pz.b)}"><span class="ar-th">${nb(hmn(it.pz.a))}</span><span class="ar-pt ar-o"></span><div class="ar-tq"><b>${midi ? "Pause du midi" : "Ta pause"}</b><small>${nb(hmn(it.pz.a))} à ${nb(hmn(it.pz.b))}</small></div></div>`; }
      if (it.k === "libre") return `<div class="ar-tr ar-vide ar-libre${passe(it.e)}"><span class="ar-th">${nb(hmn(it.s))}</span><span class="ar-pt ar-o"></span><div class="ar-tq"><b>Place libre</b><small>${nb(H.duree(it.e - it.s))}, jusqu’à ${nb(hmn(it.e))}</small></div></div>`;
      const r = it.x.r, pr = prixDe(r.prix);
      return `<div class="ar-tr ar-rdv${passe(it.x.b)}" data-rdv="${esc(r.id)}" role="button" tabindex="0"><span class="ar-th">${nb(H.hFr(new Date(r.debut)))}</span><span class="ar-pt"></span><div class="ar-tq"><b>${esc(nomRdv(r))}</b><small>${esc(H.presta(titreRdv(r)))}</small></div>${r.statut === "absente" ? `<em class="ar-pas">Pas venue</em>` : pr != null ? `<span class="ar-px">${eur(pr)}${H.ticket(r) ? COCHE(16, 2.4) : ""}</span>` : "<span></span>"}</div>`;
    }).join("");
  }

  /* « À savoir » : seulement ce qui existe vraiment */
  const savoirLigne = (ic, b, s) => `<div class="ar-ligne"><span class="ar-ic">${ic}</span><div class="ar-tx"><b>${b}</b>${s ? `<span>${s}</span>` : ""}</div></div>`;
  function savoir(L, d) {
    L = L.filter(r => new Date(r.fin) > new Date() && r.statut !== "absente");   /* aujourd'hui : seulement celles qui arrivent */
    const T = H.tous(), out = [], md = p2(d.getMonth() + 1) + "-" + p2(d.getDate());
    L.forEach(r => { const a = +r.acompte || 0;   /* acompte déjà versé (acompte_paye) */
      if (r.acompte_paye && a > 0) out.push([1, savoirLigne(P.acompte, `${esc(prenomDe(r))} a déjà versé ${eur(a)}`, prixDe(r.prix) != null ? `Il te restera ${eur(Math.max(0, prixR(r) - a))} à encaisser` : "")]); });
    L.forEach(r => { const c = (S.clientes || []).find(x => x.id === r.cliente_id) || r.clientes || {};   /* anniversaire */
      if (c.anniversaire && String(c.anniversaire).slice(5, 10) === md) out.push([2, savoirLigne(P.gateau, `${esc(prenomDe(r))} fête son anniversaire`, `À ${nb(H.hFr(new Date(r.debut)))}, un petit mot ?`)]); });
    if (Array.isArray(S.tous)) L.forEach(r => { if (!r.cliente_id) return;   /* 1re visite : aucun rendez-vous avant */
      if (!T.some(x => x.cliente_id === r.cliente_id && x.id !== r.id && x.statut !== "annule" && x.debut < r.debut)) out.push([3, savoirLigne(P.nouvelle, `${esc(prenomDe(r))} vient pour la première fois`, `Rendez-vous de ${nb(H.hFr(new Date(r.debut)))}`)]); });
    return out.length ? `<div class="ar-k">À savoir</div><div class="ar-lignes">${out.sort((u, v) => u[0] - v[0]).map(x => x[1]).join("")}</div>` : "";
  }
  const trois = (a, b, c) => `<div class="ar-trois">${[a, b, c].map(x => `<div><b>${x[0]}</b>${x[1]}</div>`).join("")}</div>`;

  function demain(d, now) {
    const L = H.duJour(H.tous(), d), auj = memeJour(d, now), t = auj ? "Aujourd’hui" : H.titreJour(d, now);
    if (!L.length) return { t, s: jourLong(d), d, L, html: `<div class="ar-vide-j">Rien de prévu ce jour-là.</div>` };
    const fin = Math.max(...L.map(r => +new Date(r.fin))), prevu = L.reduce((s, r) => s + prixR(r), 0);
    return { t, s: jourLong(d), d, L, html: (auj ? `<div class="ar-jour"><div class="ap-res">${H.chiffres(L, now)}</div>${H.frise(L, now)}</div>` : trois([L.length, pluriel(L.length, "cliente", "clientes")], [eur(prevu), "à encaisser"], [nb(H.hFr(new Date(fin))), "tu finis"])) +
      `<div class="ar-k">Heure par heure</div><div class="ar-tl">${lignesJour(L, d)}</div><div class="ar-sav">${savoir(L, d)}</div>` };
  }

  /* ---------- « Journée finie » : Le chiffre d'abord ---------- */
  /* 23/12 (tour complet, G1) : le total d'un ticket contient déjà l'acompte payé en ligne ; il n'est plus ajouté une 2e fois (comme « Ma caisse ») */
  const encDe = L => L.filter(r => r.statut !== "absente").map(H.ticket).filter(Boolean).reduce((s, t) => s + (+t.total || 0), 0);
  function fini(d) {
    const L = H.duJour(H.tous(), d), venues = L.filter(r => r.statut !== "absente");
    const caisse = typeof CAISSE === "function" ? !!CAISSE() : true;
    const prevu = venues.reduce((s, r) => s + prixR(r), 0), enc = encDe(L);
    const reste = caisse ? venues.filter(r => !H.ticket(r) && prixR(r) > 0) : [];
    const grand = caisse ? enc : prevu, n = venues.length;
    const deb = Math.min(...L.map(r => +new Date(r.debut))), fn = Math.max(...L.map(r => +new Date(r.fin)));
    const travail = L.length ? H.duree((fn - deb) / 60000) : "0 min";
    /* le même jour de la semaine d'avant : seulement s'il y a eu des clientes ce jour-là */
    const dl = plusJours(d, -7), Ll = H.duJour(H.tous(), dl).filter(r => r.statut !== "absente");
    let cmp = "";
    if (Ll.length) {
      const derniere = caisse && Ll.some(H.ticket) ? encDe(Ll) : Ll.reduce((s, r) => s + prixR(r), 0), jr = H.JL[dl.getDay()];
      const diff = Math.round((grand - derniere) * 100) / 100, max = Math.max(grand, derniere, 1), neutre = `${maj1(jr)} dernier : ${eur(derniere)}`;
      const titre = diff > 0 ? `${eur(diff)} de plus` : diff < 0 ? `${eur(-diff)} de moins` : `Pareil que ${jr} dernier`;
      /* jamais de bravo quand c'est moins, quand c'est 0 €, ou qu'il reste encore à encaisser */
      const phrase = diff > 0 && grand > 0 && !reste.length ? "Une belle journée, bravo." : diff === 0 ? "" : neutre;
      const w = v => Math.max(v > 0 ? 3 : 0, v / max * 100).toFixed(1);
      cmp = `<div class="ar-k">Par rapport à ${jr} dernier</div><div class="ar-cmp"><b>${titre}</b>${phrase ? `<span>${phrase}</span>` : ""}
        <div class="ar-ba"><span>${maj1(jr)} dernier</span><i style="width:${w(derniere)}%"></i><em>${eur(derniere)}</em></div>
        <div class="ar-ba ar-a"><span>Aujourd’hui</span><i style="width:${w(grand)}%"></i><em>${eur(grand)}</em></div></div>`;
    }
    const sans = reste.length ? `<div class="ar-reste"><div><b>${reste.length} ${pluriel(reste.length, "cliente", "clientes")} à encaisser, ${eur(reste.reduce((s, r) => s + prixR(r), 0))}</b></div><button class="ar-enc" data-ar="encaisser" data-id="${esc(reste[0].id)}">Encaisser</button></div>` : "";
    const rangs = L.map(r => { const pr = prixDe(r.prix), abs = r.statut === "absente", ok = !abs && (caisse ? !!H.ticket(r) : true);
      return `<div class="ar-rg" data-rdv="${esc(r.id)}" role="button" tabindex="0"><span class="ar-ini">${esc(H.initiales(r))}</span><div><b>${esc(nomRdv(r))}</b><small>${esc(H.presta(titreRdv(r)))}</small></div>
        <span class="ar-dr">${abs ? `<em class="ar-pas">Pas venue</em>` : (pr != null ? eur(pr) : "") + (ok ? COCHE(16, 2.4) : "")}</span></div>`; }).join("");
    return { t: "Journée finie", s: jourLong(d), d, L, html: `<div class="ar-hero"><svg class="ar-ring" width="72" height="72" viewBox="0 0 72 72" fill="none" stroke-width="5" stroke-linecap="round" aria-hidden="true"><circle class="ar-fd" cx="36" cy="36" r="30"/><circle class="ar-av" cx="36" cy="36" r="30" transform="rotate(-90 36 36)"/><path class="ar-co" d="M25 37l8 8 15-17" stroke-width="4.5" stroke-linejoin="round"/></svg>
      <div class="ar-hk">${caisse ? "encaissés aujourd’hui" : "prévus aujourd’hui"}</div><div class="ar-hn">${eur(grand)}</div><div class="ar-hs">${n} ${pluriel(n, "cliente", "clientes")}, ${nb(travail)} de travail</div></div>${sans}${cmp}
      <div class="ar-k">Tes clientes <span>${L.length}</span></div><div class="ar-lignes">${rangs}</div>` };
  }

  /* ---------- le style ---------- */
  const A = "html body #E ";
  const st = document.createElement("style"); st.id = "accueil-recap-css";
  st.textContent = `
${A}.ar-voile{position:absolute;inset:0;z-index:9000;background:rgba(238,243,248,.38);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);opacity:0;transition:opacity .3s ease;-webkit-tap-highlight-color:transparent}
${A}.ar-voile.on{opacity:1}
${A}.ar-f{position:absolute;left:0;right:0;bottom:0;z-index:9001;max-height:91%;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none;box-sizing:border-box;background:var(--n9-fond,#EEF3F8);color:var(--n9-nuit,#1C2B4B);
  border-radius:34px 34px 0 0;box-shadow:0 -10px 40px rgba(28,43,75,.14);transform:translateY(105%);transition:transform .45s cubic-bezier(.2,.9,.25,1);font-family:Jost,sans-serif;text-align:left;outline:none;-webkit-user-select:none;user-select:none}
${A}.ar-f::-webkit-scrollbar{display:none}
${A}.ar-f.on{transform:none}
${A}.ar-tete{position:sticky;top:0;z-index:5;padding:22px 64px 12px;text-align:center;background:var(--n9-fond,#EEF3F8)}
${A}.ar-tete::after{content:"";position:absolute;left:0;right:0;top:100%;height:12px;background:linear-gradient(var(--n9-fond,#EEF3F8),transparent);pointer-events:none;opacity:0;transition:opacity .2s ease}
${A}.ar-f.ar-defile .ar-tete::after{opacity:1}
${A}.ar-gr{position:absolute;top:8px;left:50%;width:40px;height:5px;margin-left:-20px;border-radius:3px;background:rgba(28,43,75,.18)}
${A}.ar-tete h3{margin:0 0 -6px;padding-bottom:6px;font:700 22px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:var(--n9-nuit,#1C2B4B);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${A}.ar-tete p{margin:3px 0 0;font:400 14.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${A}.ar-x{position:absolute;right:16px;top:20px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:#fff;color:var(--n9-nuit,#1C2B4B);display:grid;place-items:center;box-shadow:0 1px 2px rgba(28,43,75,.06);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.25,1)}
${A}.ar-x:active{transform:scale(.92);transition:transform .1s ease-out}
${A}.ar-cor{padding:6px 16px 0}
${A}.ar-bas{position:sticky;bottom:0;z-index:5;margin-top:14px;padding:12px 16px calc(28px + env(safe-area-inset-bottom,0px));background:var(--n9-fond,#EEF3F8)}
${A}.ar-bas::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:22px;background:linear-gradient(transparent,var(--n9-fond,#EEF3F8));pointer-events:none}
${A}.ar-btn{display:block;width:100%;height:54px;margin:0;padding:0;border:0;border-radius:27px;background:var(--n9-past,#E3EFFB);color:var(--n9-nuit,#1C2B4B);font:500 17px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.25,1)}
${A}.ar-btn:active{transform:scale(.97);transition:transform .1s ease-out}
${A}.ar-k{display:flex;justify-content:space-between;align-items:baseline;margin:20px 4px 10px;font:700 16px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,#1C2B4B)}
${A}.ar-k span{font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);letter-spacing:0}
${A}.ar-trois{display:flex;margin-top:4px;padding:16px 18px;border-radius:22px;background:#fff}
${A}.ar-trois div{flex:1;min-width:0;font-size:13px;line-height:1.25;color:var(--n9-gris,#6E7A8E)}
${A}.ar-trois div+div{border-left:1px solid var(--n9-trait,rgba(28,43,75,.08));padding-left:14px}
${A}.ar-trois b{display:block;font:700 21px/1.2 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap}
/* A · heure par heure */
${A}.ar-tl{padding:6px 16px;border-radius:22px;background:#fff}
${A}.ar-tr{display:grid;grid-template-columns:50px 18px 1fr auto;column-gap:10px;align-items:center;min-height:64px;position:relative;text-align:left;-webkit-tap-highlight-color:transparent}
${A}.ar-tr::before{content:"";position:absolute;left:68px;top:0;bottom:0;width:2px;background:var(--n9-past,#E3EFFB)}
${A}.ar-tr:first-child::before{top:50%}${A}.ar-tr:last-child::before{bottom:50%}
${A}.ar-th{font:700 15px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;text-align:right;white-space:nowrap}
${A}.ar-pt{position:relative;z-index:1;justify-self:center;width:10px;height:10px;border-radius:50%;background:var(--n9-nuit,#1C2B4B);box-shadow:0 0 0 4px #fff}
${A}.ar-pt.ar-o{background:#fff;box-shadow:0 0 0 2px var(--n9-ciel,#D7EAFA) inset,0 0 0 4px #fff}
${A}.ar-tq{min-width:0;padding:10px 0}
${A}.ar-tq b{display:block;font:500 16px/1.25 Jost,sans-serif;overflow-wrap:anywhere}
${A}.ar-tq small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${A}.ar-px{font:500 16px Jost,sans-serif;white-space:nowrap}
${A}.ar-vide .ar-th,${A}.ar-vide .ar-tq b{color:var(--n9-gris,#6E7A8E)}
${A}.ar-vide .ar-tq b{font-weight:400}
${A}.ar-pause::after{content:"";position:absolute;left:84px;right:-2px;top:8px;bottom:8px;border-radius:12px;background:repeating-linear-gradient(135deg,rgba(28,43,75,.05) 0 6px,transparent 6px 12px);z-index:0}
${A}.ar-pause .ar-tq{position:relative;z-index:1;padding-left:10px}
${A}.ar-libre .ar-tq b{color:var(--n9-bleu,#2F4C7A)}
${A}.ar-rdv{cursor:pointer}
${A}.ar-vide-j{padding:26px 8px;text-align:center;font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
/* 24/12 : aujourd'hui */
${A}.ar-jour{margin-top:4px;padding:18px;border-radius:22px;background:#fff}
${A}.ar-passe>*{opacity:.55}
${A}.ar-px svg{vertical-align:-3px;margin-left:6px}
/* À savoir / lignes avec icône carrée */
${A}.ar-lignes{overflow:hidden;border-radius:22px;background:#fff}
${A}.ar-ligne{display:flex;align-items:center;gap:12px;position:relative;min-height:56px;padding:13px 16px;text-align:left}
${A}.ar-ligne+.ar-ligne::before{content:"";position:absolute;top:0;left:66px;right:0;height:1px;background:var(--n9-trait,rgba(28,43,75,.08))}
${A}.ar-ic{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:11px;background:var(--n9-past,#E3EFFB);color:var(--n9-bleu,#2F4C7A)}
${A}.ar-tx{flex:1;min-width:0}
${A}.ar-tx b{display:block;font:500 16px/1.25 Jost,sans-serif;overflow-wrap:anywhere}
${A}.ar-tx span{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
/* B · le chiffre d'abord */
${A}.ar-hero{padding:22px 20px 20px;border-radius:28px;background:var(--n9-nuit,#1C2B4B);color:#fff;text-align:center}
${A}.ar-hk{font:500 13px/1.2 Jost,sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.7}
${A}.ar-hn{margin-top:6px;font:700 58px/1.05 LoginailTitre,Jost,sans-serif;letter-spacing:-.035em;white-space:nowrap}
${A}.ar-hs{margin-top:4px;font:400 15px/1.3 Jost,sans-serif;opacity:.8}
${A}.ar-ring{display:block;margin:0 auto 10px}
${A}.ar-fd{stroke:rgba(255,255,255,.16)}
/* 22/12 (Marie : « il fait un petit trait avant de faire un validé ») : la coche mesure 34 et le code disait 30, le bout qui dépassait se voyait tout de suite */
${A}.ar-av{stroke:#fff;stroke-dasharray:190;stroke-dashoffset:190}
${A}.ar-co{stroke:#fff;stroke-dasharray:36;stroke-dashoffset:36}
${A}.ar-f.on .ar-av{animation:ar-anneau .8s .3s cubic-bezier(.3,.7,.2,1) forwards}
${A}.ar-f.on .ar-co{animation:ar-coche .35s 1s ease-out forwards}
@keyframes ar-anneau{to{stroke-dashoffset:0}}
@keyframes ar-coche{to{stroke-dashoffset:0}}
${A}.ar-reste{display:flex;align-items:center;gap:12px;margin-top:12px;padding:12px 12px 12px 18px;border-radius:22px;background:#fff}
${A}.ar-reste>div{flex:1;min-width:0}
${A}.ar-reste b{display:block;font:500 15.5px/1.3 Jost,sans-serif}
${A}.ar-enc{flex:none;height:40px;margin:0;padding:0 18px;border:0;border-radius:20px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 15px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.25,1)}
${A}.ar-enc:active{transform:scale(.96);transition:transform .1s ease-out}
${A}.ar-cmp{padding:16px 18px;border-radius:22px;background:#fff}
${A}.ar-cmp>b{display:block;font:700 18px/1.25 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em}
${A}.ar-cmp>span{display:block;margin-top:2px;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${A}.ar-ba{display:grid;grid-template-columns:96px 1fr auto;align-items:center;column-gap:10px;margin-top:12px;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${A}.ar-ba i{display:block;height:10px;border-radius:5px;background:var(--n9-ciel,#D7EAFA)}
${A}.ar-ba.ar-a i{background:var(--n9-nuit,#1C2B4B)}
${A}.ar-ba em{font:500 14px Jost,sans-serif;font-style:normal;color:var(--n9-nuit,#1C2B4B);white-space:nowrap}
${A}.ar-rg{display:grid;grid-template-columns:42px 1fr auto;column-gap:12px;align-items:center;position:relative;min-height:62px;padding:10px 16px;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
${A}.ar-rg+.ar-rg::before{content:"";position:absolute;top:0;left:70px;right:0;height:1px;background:var(--n9-trait,rgba(28,43,75,.08))}
${A}.ar-ini{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--n9-ciel,#D7EAFA);color:var(--n9-nuit,#1C2B4B);font:500 14px Jost,sans-serif}
${A}.ar-rg b{display:block;font:500 16px/1.25 Jost,sans-serif;overflow-wrap:anywhere}
${A}.ar-rg small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${A}.ar-dr{display:flex;align-items:center;gap:8px;font:500 16px Jost,sans-serif;white-space:nowrap}
${A}.ar-pas{font:400 14px Jost,sans-serif;font-style:normal;color:var(--n9-gris,#6E7A8E)}
${A}.ar-f :focus-visible{outline:2px solid var(--n9-bleu,#2F4C7A);outline-offset:2px}
@media (max-width:359px){
  ${A}.ar-tl{padding:4px 12px}${A}.ar-tr{grid-template-columns:46px 16px 1fr auto;column-gap:8px}${A}.ar-tr::before{left:59px}${A}.ar-th{font-size:14px}${A}.ar-tq b{font-size:15.5px}${A}.ar-px{font-size:15px}${A}.ar-pause::after{left:72px}
  ${A}.ar-jour{padding:16px}${A}.ar-hn{font-size:50px}${A}.ar-trois b{font-size:18px}${A}.ar-trois div+div{padding-left:10px}${A}.ar-ba{grid-template-columns:84px 1fr auto}${A}.ar-reste{padding-left:14px}
}
@media (prefers-reduced-transparency:reduce){${A}.ar-voile{background:rgba(238,243,248,.9);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-reduced-motion:reduce){
  ${A}.ar-f{transform:none;opacity:0;transition:opacity .2s ease}${A}.ar-f.on{opacity:1}
  ${A}.ar-av,${A}.ar-co{animation:none!important;stroke-dashoffset:0}
  ${A}.ar-btn,${A}.ar-x,${A}.ar-enc{transition:none}
}`;
  document.head.appendChild(st);

  /* ---------- ouvrir / fermer ---------- */
  let O = null;
  function ouvre(k, d, source) {
    if (O || !(d instanceof Date) || isNaN(d)) return;
    const now = new Date(), c = k === "fini" ? fini(d) : demain(d, now);
    const v = document.createElement("div"), f = document.createElement("section");
    v.className = "ar-voile"; f.className = "ar-f"; f.tabIndex = -1; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", c.t + ", " + c.s);
    f.innerHTML = `<div class="ar-tete"><i class="ar-gr"></i><h3>${esc(c.t)}</h3><p>${esc(c.s)}</p><button class="ar-x" data-ar="x" aria-label="Fermer">${CROIX}</button></div>
      <div class="ar-cor">${c.html}</div><div class="ar-bas"><button class="ar-btn" data-ar="planning">Voir dans le Planning</button></div>`;
    E.append(v, f);
    O = { v, f, k, d, apres: null, source: source || null };
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!O || O.f !== f) return; v.classList.add("on"); f.classList.add("on"); try { f.focus({ preventScroll: true }); } catch (e) {} }));
    const fin = () => { const o = O; v.remove(); f.remove(); if (o && o.f === f) O = null; if (o && o.apres) o.apres();
      else if (o && o.source && o.source.isConnected) try { o.source.focus({ preventScroll: true }); } catch (e) {} };
    /* on la tire vers le bas comme les autres petites fenêtres (feuille-tirable.js) ; sans lui : un simple fondu */
    O.ferme = window.__tirable ? window.__tirable(v, f, { enleve: fin }) : () => { v.classList.remove("on"); f.classList.remove("on"); setTimeout(fin, 320); };
    v.addEventListener("click", () => O && O.ferme());
    f.addEventListener("scroll", () => f.classList.toggle("ar-defile", f.scrollTop > 2), { passive: true });   /* le léger fondu sous le titre : seulement quand ça défile dessous */
    f.addEventListener("click", e => {
      if (!O || O.f !== f) return;
      const b = e.target.closest("[data-ar]"), r = e.target.closest("[data-rdv]");
      if (b) { e.stopPropagation();
        if (b.dataset.ar === "x") return O.ferme();
        if (b.dataset.ar === "planning") { O.ferme(); return H.versPlanning(c.d); }
        if (b.dataset.ar === "encaisser") { const id = b.dataset.id; O.apres = () => { try { feuilleEncaisser(id); } catch (x) { console.warn(x); } }; return O.ferme(); } }
      else if (r) O.ferme();   /* toucher la ligne d'une cliente : la fenêtre part, sa fiche s'ouvre (le toucher habituel data-rdv d'app2.js) */
    });
    f.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-rdv]")) { e.preventDefault(); e.target.click(); } });
    /* l'acompte d'un rendez-vous qu'on n'a pas lu en entier (« tous » n'a pas cette colonne) : on le demande, puis « À savoir » se complète */
    if (k !== "fini" && c.L.length && typeof sb !== "undefined") { const ids = c.L.filter(r => !("acompte_paye" in r)).map(r => r.id);
      if (ids.length) Promise.resolve().then(() => sb.from("rendez_vous").select("id,acompte,acompte_paye").in("id", ids)).then(res => { const data = res && res.data; if (!data || !O || O.f !== f) return;
        data.forEach(x => [S.tous, S.rdv].forEach(l => (l || []).forEach(r => { if (r.id === x.id) { r.acompte = x.acompte; r.acompte_paye = x.acompte_paye; } })));
        const z = f.querySelector(".ar-sav"); if (z) z.innerHTML = savoir(H.duJour(H.tous(), d), d); }).catch(() => {}); }
  }
  window.__apRecap = { ouvre, pauseDu, ferme: () => O && O.ferme(), ouvert: () => !!O };
})();
