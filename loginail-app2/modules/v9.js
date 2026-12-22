/* ===== 04/12 (D210, Marie : « on garde la version 9 », « Coder la v9 d'abord ») · L'APPLI « VERSION 9 » =====
   Maquette : site/idees/apple-2027-0312/index.html (téléphone « Version 9 », SANS le verre).
   Chargé EN DERNIER. Ne change QUE l'apparence et la place des choses : les données, le serveur, Loginail Plus, les SMS,
   les réservations, Mes dispos, Fermer mon salon gardent leur code (chaque bouton garde ses data-… d'avant, les clics passent par
   les mêmes écouteurs). Les couleurs restent celles choisies par la pro (Couleur de mon appli) :
   nuit = --v-fonce, bleu = --v-acc, pastille = --v-rose, fond = --v-c, gris = --v-doux. */
(function () {
  document.documentElement.classList.add("v9");
  const ICO = {
    coeur: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    gateau: '<path d="M4 21h16M5 21v-7h14v7M8 14v-3M12 14v-3M16 14v-3M8 8V7M12 8V6M16 8V7"/>',
    etoile: '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z"/>',
    doc: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    sablier: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
    dispos: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8.5 15l2.5 2.5 4.5-5"/>',
    bilan: '<path d="M4 20h16M7 16v-5M12 16V8M17 16v-8"/>',
    chev: '<path d="M9 6l6 6-6 6"/>',
    billet: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'
  };
  const svg = (k, t) => `<svg viewBox="0 0 24 24" width="${t || 18}" height="${t || 18}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
  const CHEV = `<span class="v9-chev">${svg("chev", 16)}</span>`;
  const dom = h => { const f = document.createElement("div"); f.innerHTML = h; return f; };
  const hFin = d => d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;   /* « 10 h 45 », « 18 h » */

  /* ---------- le style (valeurs de la maquette) ---------- */
  const css = `
html.v9{--n9-fond:var(--v-c,#EEF3F8);--n9-nuit:var(--v-fonce,#1F2B40);--n9-bleu:var(--v-acc,#2F4C7A);--n9-past:var(--v-rose,#E6F1FB);--n9-gris:var(--v-doux,#6E7A8E);--n9-ciel:var(--v-h1,#D7EAFA);--n9-trait:rgba(31,43,64,.08);--n9-ressort:cubic-bezier(.2,.9,.3,1)}
/* pas de verre, pas de taches de couleur derrière (D210) : un fond uni, des cartes blanches pleines */
html.v9 body #E .vue{background:var(--n9-fond)!important}
html.v9 body #E .vue :is(.liste,.v-prochain,.anh,.avg,.at-ac,.pro-site,.dsp-ouvre,.rl,.v-apercu,.cf,.v-cr,.v-maint,.blanche){background:#fff!important;border:0!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.v9 body #E .vue .pap{background:none!important;border:0!important;box-shadow:none!important}
html.v9 body #E .vue label.cherche{background:rgba(31,43,64,.06)!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;height:40px!important;border-radius:12px!important}
/* l'en-tête : les boutons ronds en haut à droite, le grand titre dessous, à gauche (Accueil, Clientes, Réglages) */
html.v9 body #E .vue[data-p]:is([data-p="acc"],[data-p="cl"],[data-p="re"]) .v-haut>.tete{display:flex;flex-direction:column-reverse;align-items:stretch;gap:6px}
html.v9 body #E .vue[data-p] .v-haut>.tete>:is(.v-btns,.v-ronds){align-self:flex-end;display:flex;gap:10px;position:static!important;transform:none!important}
html.v9 body #E .vue[data-p] .v-haut .tete h1{font-family:LoginailTitre,Jost,sans-serif!important;font-weight:700!important;font-size:28px!important;line-height:1.15!important;letter-spacing:-.02em!important;color:var(--n9-nuit)!important;white-space:normal!important}
html.v9 body #E .vue[data-p] .v-haut .tete h1 em{font-style:normal;color:inherit!important}
html.v9 body #E .vue[data-p] .v-haut .tete small{display:block!important;order:2;font:400 16px Jost,sans-serif!important;color:var(--n9-gris)!important;margin-top:6px!important;text-transform:none!important;letter-spacing:0!important}
html.v9 body #E .vue[data-p]:is([data-p="cl"],[data-p="re"]) .v-haut .tete>div:first-child{display:flex;flex-direction:column}
html.v9 body #E .vue[data-p] .v-haut .tete>div:first-child h1{order:1}
html.v9 body #E .vue[data-p="re"] .v-haut .tete small{display:none}
/* 12/12 (Marie) : plus « 70 fiches » sous « Clientèle » ; « Tu as 70 fiches au total » reste en bas */
html.v9 body #E .vue[data-p="cl"] .v-haut .tete small{display:none!important}
html.v9 #E :is(.v-btns .ai-b,.v-rondb){width:40px!important;height:40px!important;min-width:40px}
html.v9 #E :is(.v-btns .ai-b,.v-rondb) svg{width:20px;height:20px}
/* ---------- Accueil ---------- */
html.v9 #E .vue[data-p="acc"] .v-haut{padding-bottom:0}
html.v9 #E .v9-h2{display:flex;justify-content:space-between;align-items:baseline;font:500 20px Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit);margin:30px 4px 10px}
html.v9 #E .v9-h2 small{font:400 15px Jost,sans-serif;color:var(--n9-gris);letter-spacing:0}
html.v9 #E .v9-liste{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .v9-r{position:relative;overflow:hidden}
html.v9 #E .v9-av{position:relative;display:flex;align-items:center;gap:14px;padding:12px 16px;min-height:60px;background:#fff;cursor:pointer;-webkit-user-select:none;user-select:none;transition:background .15s,transform .32s var(--n9-ressort);touch-action:pan-y;text-align:left}
html.v9 #E .v9-av:active{background:#F1F5FA;transition:none}
html.v9 #E .v9-r+.v9-r .v9-av::before{content:"";position:absolute;top:0;left:64px;right:0;border-top:.5px solid var(--n9-trait)}
html.v9 #E .v9-ic{width:34px;height:34px;border-radius:10px;background:var(--n9-past);display:grid;place-items:center;flex:none;color:var(--n9-bleu)}
html.v9 #E .v9-tx{flex:1;min-width:0}
html.v9 #E .v9-tx b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .v9-tx span{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris);margin-top:2px}
html.v9 #E .v9-val{font:400 15px Jost,sans-serif;color:var(--n9-gris);flex:none}
html.v9 #E .v9-chev{color:#B4BDCA;flex:none;display:grid}
html.v9 #E .v9-agir{flex:none;border:0;background:var(--n9-past);color:var(--n9-bleu);font:500 15px Jost,sans-serif;border-radius:16px;padding:7px 14px;cursor:pointer;text-decoration:none;transition:transform .12s ease-out}
html.v9 #E .v9-agir:active{transform:scale(.94)}
html.v9 #E .v9-enl{position:absolute;top:0;bottom:0;right:0;width:96px;border:0;background:#E5484D;color:#fff;font:500 15px Jost,sans-serif;cursor:pointer;visibility:hidden}
html.v9 #E .v9-r.ouvre .v9-enl{visibility:visible}
html.v9 #E .v9-r .v9-cache{display:none!important}
html.v9 #E .v9-astuce{font:400 13px Jost,sans-serif;color:var(--n9-gris);padding:8px 8px 0}
/* la carte « Ta prochaine cliente » */
html.v9 #E .v-prochain{background:#fff!important;border-radius:26px!important;padding:20px 20px 18px!important;box-shadow:0 1px 2px rgba(28,43,75,.04),0 8px 24px -12px rgba(28,43,75,.12)!important;margin-top:22px!important;color:var(--n9-nuit)}
html.v9 #E .v-prochain .v-lab{font:500 15px Jost,sans-serif!important;color:var(--n9-gris)!important;letter-spacing:0!important;text-transform:none!important}
html.v9 #E .v-prochain .v-grand b{font:300 44px/1 Jost,sans-serif!important;letter-spacing:-.02em!important;color:var(--n9-nuit)!important}
html.v9 #E .v-prochain .v-cli .v-av{width:44px;height:44px;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);font:500 17px Jost,sans-serif!important}
html.v9 #E .v-prochain .v-cli>div{font:500 19px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .v-prochain .v-cli small{font:400 15px Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .v-prochain .v-actions .v-btn{height:44px;border-radius:22px;font:500 16px Jost,sans-serif;background:var(--n9-past);color:var(--n9-nuit);border:0}
html.v9 #E .v-prochain .v-actions .v-btn.plein{background:var(--n9-nuit);color:#fff}
html.v9 #E .v-prochain .v-chiffres{display:flex;margin:18px 0 0!important;padding:14px 0 0!important;border-top:.5px solid var(--n9-trait);background:none!important;box-shadow:none!important;border-radius:0!important}
html.v9 #E .v-prochain .v-chiffres>div{flex:1;background:none!important;padding:0!important;box-shadow:none!important;text-align:left}
html.v9 #E .v-prochain .v-chiffres b{display:block;font:500 22px Jost,sans-serif!important;letter-spacing:-.02em;color:var(--n9-nuit)}
html.v9 #E .v-prochain .v-chiffres span{font:400 13px Jost,sans-serif;color:var(--n9-gris)}
html.v9 body #E .vue[data-p="acc"] .v-haut .tete h1{white-space:nowrap!important;font-size:min(28px,calc((100vw - 44px) / (var(--n,19) * .64)))!important}
html.v9 #E .vue[data-p="acc"] .rv2-k{display:flex;justify-content:space-between;align-items:baseline;margin:30px 4px 10px!important;padding:0!important}
html.v9 #E .vue[data-p="acc"] .rv2-k b{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em;color:var(--n9-nuit)!important;text-transform:none!important}
html.v9 #E .vue[data-p="acc"] .rv2-k small{font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important;text-transform:none!important;letter-spacing:0!important}
html.v9 body #E .vue[data-p="acc"] .rv2-p{background:none!important;box-shadow:none!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.v9 #E .vue[data-p="acc"] .rv2-p b{font:500 14px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .vue[data-p="acc"] .rv2-p small{font:400 13px Jost,sans-serif;color:var(--n9-gris)}
`;
  const st = document.createElement("style"); st.id = "v9-css"; st.textContent = css; document.head.appendChild(st);

  /* ---------- Accueil ---------- */
  let AVIS = "";   /* le détail « Demande des avis Google » (cartes d'avant), ouvert dans une fenêtre qui monte du bas */
  const ligne = o => `<div class="v9-r"${o.x ? " data-v9x" : ""}><div class="v9-av"${o.attr || ""} role="button" tabindex="0"><span class="v9-ic">${svg(o.ic)}</span><div class="v9-tx"><b>${o.t}</b>${o.s ? `<span>${o.s}</span>` : ""}</div>${o.fin || ""}</div>${o.x ? `<button class="v9-enl" data-v9="enlever">Enlever</button>${o.x}` : ""}</div>`;
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); let f;
    try { f = dom(h); } catch (e) { return h; }
    try {
      const q = s => f.querySelector(s), enleve = el => { if (!el) return; const p = el.previousElementSibling; if (p && p.classList.contains("k")) p.remove(); el.remove(); };
      const faire = [];
      /* la fête du jour : SEULEMENT si une de ses clientes porte ce prénom */
      const fdj = q(".fdj");
      /* 04/12 (corrections A-09) : TOUTES ses clientes fêtées (fete-du-jour.js les donne dans data-ids ; avant, seulement les 2 premières),
         « la fête des Barbara », le bon nombre ; « Écrire » ouvre Messages (une seule) ou la liste (plusieurs, fix-accueil.js) ; la ligne s'enlève en glissant */
      if (fdj) { const ids = fdj.dataset.ids ? fdj.dataset.ids.split(",") : [...fdj.querySelectorAll("b[data-cli]")].map(b => b.dataset.cli), cl = ids.map(id => (S.clientes || []).find(c => c.id === id)).filter(Boolean);
        let vu = ""; try { vu = localStorage.getItem("loginail-fdj-vu") || ""; } catch (x) {}
        const auj = new Date(), jour = auj.getFullYear() + "-" + (auj.getMonth() + 1) + "-" + auj.getDate();
        if (cl.length && vu !== jour) { const pr = [...new Set(cl.map(c => String(c.prenom || "").replace(/^@+/, "").trim()))], n = cl.length, de = x => /^[aeiouyhàâéèêîïôûœ]/i.test(x) ? "d’" + x : "de " + x;
          const tel = n === 1 && String(cl[0].telephone || "").replace(/\s/g, ""), salon = (S.profil && S.profil.nom_salon) || "";
          const sms = tel ? `sms:${tel}&body=${encodeURIComponent(`Bonne fête ${pr[0]} ! Très belle journée${salon ? " de la part de " + salon : ""}.`)}` : "";
          const titre = pr.length === 1 ? (n > 1 ? `C’est la fête des ${pr[0]}` : `C’est la fête ${de(pr[0])}`) : pr.length === 2 ? `C’est la fête ${de(pr[0])} et ${pr[1]}` : `C’est la fête de ${n} clientes`;
          faire.push(ligne({ ic: "coeur", t: esc(titre), s: n === 1 ? `${esc(nomCli(cl[0]))}, une de tes clientes` : `${n} de tes clientes`, attr: n === 1 ? ` data-cli="${cl[0].id}"` : ` data-facc="fete" data-ids="${esc(cl.map(c => c.id).join(","))}"`,
            fin: sms ? `<a class="v9-agir" href="${esc(sms)}">Écrire</a>` : n === 1 ? `<button class="v9-agir" data-cli="${cl[0].id}">Écrire</button>` : `<button class="v9-agir" data-facc="fete" data-ids="${esc(cl.map(c => c.id).join(","))}">Écrire</button>`,
            x: `<button class="v9-cache" data-facc="fdj-x" hidden></button>` })); }
        fdj.remove(); }
      /* les anniversaires (anniv.js) */
      f.querySelectorAll(".anh").forEach(a => { const b = a.querySelector(".anh-t>b"), sm = a.querySelector(".anh-t>small"), e = a.querySelector(".anh-e"), x = a.querySelector(".anh-x");
        let t = b ? b.textContent.replace(/^Aujourd’hui, c’est l’anniversaire/, "Anniversaire") : "Anniversaire";
        faire.push(ligne({ ic: "gateau", t: esc(t), s: sm ? esc(sm.textContent) : "", attr: ` data-a="${a.dataset.a || "ms-anniv"}"`, fin: e ? `<a class="v9-agir" href="${esc(e.getAttribute("href"))}">Écrire</a>` : "", x: x ? (x.classList.add("v9-cache"), x.outerHTML) : "" }));
        a.remove(); });
      /* les avis Google (avis.js) : une ligne ; le détail dans une fenêtre */
      const avg = q(".avg");
      if (avg) { const b = avg.querySelector(".avg-h b"), sm = avg.querySelector(".avg-h small"), x = avg.querySelector(".avg-x"); const c = avg.cloneNode(true); c.querySelector(".avg-h")?.remove(); AVIS = c.innerHTML;
        /* 06/12 (D227) : chaque soir, EN PREMIER dans « À faire » */
        faire.unshift(ligne({ ic: "etoile", t: esc(b ? b.textContent : "Demande des avis Google"), s: sm ? esc(sm.textContent) : "", attr: ' data-v9="avis"', fin: CHEV, x: x ? (x.classList.add("v9-cache"), x.outerHTML) : "" }));
        avg.remove(); }
      /* le nom et le SIRET (rappel-legal.js) */
      const rl = q(".rl");
      if (rl) { const b = rl.querySelector("b"), sm = rl.querySelector("small");
        faire.push(ligne({ ic: "doc", t: "Ton nom et ton SIRET", s: sm ? esc(sm.textContent) : "", attr: ` data-a="${rl.dataset.a || "ms-legal"}"`, fin: CHEV }));
        rl.remove(); }
      /* la carte « Ta prochaine cliente » : la journée (4 rendez-vous, 150 €, fin) DANS la carte */
      const pc = q(".v-prochain"), ch = q(".v-chiffres");
      if (pc && ch) pc.appendChild(ch); else if (ch) ch.remove();   /* 04/12 (corrections A-02) : sans carte, les chiffres ne restent pas seuls en bas */
      if (pc) { const g = pc.querySelector(".v-grand b"); if (g && /^\d{1,2}:\d{2}$/.test(g.textContent.trim())) { const [hh, mm] = g.textContent.trim().split(":"); g.textContent = +mm ? `${+hh} h ${mm}` : `${+hh} h`; }
        const lab = pc.querySelector(".v-lab"); if (lab && /^Prochaine? (cliente|rendez-vous)$/i.test(lab.textContent.trim())) lab.textContent = "Prochain rendez-vous";
        const av = pc.querySelector(".v-cli .v-av"), r = (S.rdv || []).find(x => x.id === pc.dataset.rdv);
        if (av && r && r.clientes) av.textContent = ((String(r.clientes.prenom || "").replace(/^@+/, "")[0] || "") + (String(r.clientes.nom || "")[0] || "")).toUpperCase() || av.textContent; }
      /* ce qui n'est plus sur l'Accueil (Marie, v9) : les places libres, la liste du jour (dans le Planning), Mon site (son onglet) */
      enleve(q(".v-creneaux")); enleve(q(".v-liste")); enleve(q(".pro-site"));
      /* « En attente d'une place », « Mon bilan », « Partager mes dispos » deviennent des raccourcis */
      const at = q(".at-ac"), nAtt = at ? [...at.querySelectorAll(".at-l i")].reduce((s, i) => s + (+i.textContent || 0), 0) : 0, qui = at ? [...at.querySelectorAll(".at-tx span")].map(s => s.textContent).join(", ").split(", ") : [];
      enleve(at);
      const dp = q(".dp-acc"), dsp = q(".dsp-ouvre");
      if (dp) dp.remove(); if (dsp) dsp.remove();
      /* « Demain » */
      const dem = plusJours(new Date(new Date().setHours(0, 0, 0, 0)), 1), rd = (S.rdv || []).filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), dem)).sort((a, b) => new Date(a.debut) - new Date(b.debut));
      /* 04/12 (corrections A-15) : demain fermé (ses horaires) et personne → « Demain, tu es fermée », puis son prochain jour ouvert */
      let titreDem = "Demain", dem2 = dem, rd2 = rd;
      { const HO = ((S.site && S.site.donnees && S.site.donnees.horaires) || ((typeof brouillon === "function" && brouillon()) || {}).horaires || []), ouvert = d => { const h = HO[(d.getDay() + 6) % 7]; return !HO.length || !!(h && h.d && h.f); };
        if (!rd.length && HO.length && !ouvert(dem)) { const tous = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => tous.set(r.id, r));
          for (let i = 1; i <= 14; i++) { const d = plusJours(dem, i), l = [...tous.values()].filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), d)).sort((a, b) => new Date(a.debut) - new Date(b.debut));
            if (l.length || ouvert(d)) { titreDem = "Demain, tu es fermée"; dem2 = d; rd2 = l; break; } } } }
      const demain = rd2 !== rd ? ligne({ ic: "agenda", t: `${JOURS[(dem2.getDay() + 6) % 7]} ${dem2.getDate()} ${MOIS[dem2.getMonth()]}`, s: rd2.length ? `${rd2.length} rendez-vous, de ${hFin(new Date(rd2[0].debut))} à ${hFin(new Date(Math.max(...rd2.map(r => +new Date(r.fin)))))}` : "Personne pour l’instant", attr: ` data-v9="demain" data-d="${dem2.toISOString()}"`, fin: CHEV })
        : ligne({ ic: "agenda", t: `${JOURS[(dem.getDay() + 6) % 7]} ${dem.getDate()} ${MOIS[dem.getMonth()]}`, s: rd.length ? `${rd.length} rendez-vous, de ${hFin(new Date(rd[0].debut))} à ${hFin(new Date(Math.max(...rd.map(r => +new Date(r.fin)))))}` : "Personne pour l’instant", attr: ` data-v9="demain" data-d="${dem.toISOString()}"`, fin: CHEV });
      /* 07/12 (Marie : « pense à leur demander leur numéro ; pour les filles qui ont la version à 49,99, c'est leur rappel auto, donc en haut de "Demain" carrément ») :
         avec Loginail Plus, chaque cliente de ce jour-là SANS numéro a sa ligne sous « Demain » (sans numéro, pas de SMS la veille) ; un toucher ouvre sa fiche
         20/12 (Marie : « mets-le plutôt en dessous de la journée de demain […] en dessous de ce carré-là, tu mets un autre carré avec le numéro de Anissa, mais tu réécris pas demain ») :
         la ligne passe SOUS la journée (avant : en premier) ; le soir, accueil-parties.js la pose en carré juste sous la carte « Demain », sans 2e titre « Demain » ;
         « Le numéro d’Anissa » (d’ devant une voyelle ou un h ; « de Yasmine » : y + voyelle ne s'élide pas) */
      let numDem = "";
      try { if (window.LP_PRO && LP_PRO.est()) { const vu = {};
        numDem = (rd2 || []).filter(r => !r.exemple).map(r => { if (vu[r.cliente_id]) return ""; vu[r.cliente_id] = 1;
          const c = (S.clientes || []).find(x => x.id === r.cliente_id) || r.clientes;
          if (!c || String(c.telephone || "").replace(/\D/g, "").length >= 6) return "";
          const p = String(c.prenom || "").replace(/^@+/, "").trim() || nomCli(c) || "ta cliente";
          const dp = /^([aeiouhàâäéèêëîïôöûüœ]|y(?![aeiouàâéèêîïôûœ]))/i.test(p) ? "d’" + esc(p) : "de " + esc(p);
          return ligne({ ic: "tel", t: `Le numéro ${dp}`, s: `${hFin(new Date(r.debut))}, sinon pas de rappel SMS`, attr: ` data-cli="${esc(r.cliente_id)}" data-num-cli="${esc(r.cliente_id)}"`, fin: `<button class="v9-agir" data-cli="${esc(r.cliente_id)}" data-num-cli="${esc(r.cliente_id)}">Ajouter</button>` }); }).join(""); } } catch (x) { console.warn(x); }
      const racc = [ligne({ ic: "dispos", t: "Partager mes dispos", s: "Ta story de la semaine ou du mois",   /* 04/12 (corrections A-38) : on ne « clique » pas sur un téléphone */ attr: ' data-v9="dispos"', fin: CHEV })];
      if (at) racc.push(ligne({ ic: "sablier", t: "En attente d’une place", s: esc(qui.length > 1 ? qui.slice(0, -1).join(", ") + " et " + qui[qui.length - 1] : qui[0] || ""), attr: ' data-atp="voir"', fin: `<span class="v9-val">${nAtt}</span>${CHEV}` }));
      if (dp) racc.push(ligne({ ic: "bilan", t: "Mon bilan", s: esc((dp.querySelector("span") || {}).textContent || "Ce que tu as gagné ce mois-ci"),   /* 04/12 (corrections A-26) : le texte de depenses.js (avec Plus : « Pour toi ce mois-ci : 432 € ») */ attr: ' data-su="bilan"', fin: CHEV }));
      /* on range : la carte, À faire, Elles devraient revenir (déjà là), Demain, Raccourcis */
      const haut = q(".v-haut");
      let bloc = faire.length ? `<div class="v9-h2">À faire <small>${faire.length}</small></div><div class="v9-liste" data-v9-glisse>${faire.join("")}</div>` : "";   /* 14/12 (Marie) : plus la phrase « Glisse une ligne vers la gauche pour l’enlever » sous À faire ; le geste reste */
      if (haut) haut.insertAdjacentHTML("afterend", bloc); else f.insertAdjacentHTML("afterbegin", bloc);
      const rv = q(".rv2-o") || q(".rv2-l"), apres = `<div class="v9-h2">${titreDem}</div><div class="v9-liste">${demain}${numDem}</div><div class="v9-h2">Raccourcis</div><div class="v9-liste">${racc.join("")}</div>`;
      if (rv) rv.insertAdjacentHTML("afterend", apres); else { const fin = f.querySelector(".v9-astuce") || f.querySelector("[data-v9-glisse]") || haut;   /* 04/12 (corrections A-13) : « :last-of-type » ne trouvait rien */ if (fin) fin.insertAdjacentHTML("afterend", apres); else f.insertAdjacentHTML("beforeend", apres); }
      f.querySelectorAll(".rv2-p small").forEach(x => { x.textContent = x.textContent.replace(/(\d+) j$/, (m, n) => n + (n === "1" ? " jour" : " jours")); });
      /* « Toute la journée Planning › » restait seul */
      f.querySelectorAll(".k").forEach(k => { if (!k.nextElementSibling || k.nextElementSibling.classList.contains("k") || k.nextElementSibling.classList.contains("v9-h2")) k.remove(); });
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };

  /* ---------- Planning ---------- */
  const BILLET = `<i class="v9-billet" title="Somme due" aria-label="Somme due">${svg("billet", 12)}</i>`;
  const hFr = t => t.replace(/\b(\d{1,2}):(\d{2})\b/g, (m, h, mn) => +mn ? `${+h} h ${mn}` : `${+h} h`);
  const ag0 = VUES.ag;
  VUES.ag = () => {
    const h = ag0(); let f;
    try { f = dom(h); } catch (e) { return h; }
    try {
      /* jamais d'argent dans le planning : le montant à récupérer devient un petit billet, l'acompte et le total du jour s'en vont */
      f.querySelectorAll(".dt-rap").forEach(b => { const p = b.previousSibling; if (p && p.nodeType === 3) p.textContent = p.textContent.replace(/\s·\s$/, ""); const pr = b.closest(".pr"), n = pr && pr.querySelector(":scope > b"); b.remove(); if (n && !n.querySelector(".v9-billet")) n.insertAdjacentHTML("beforeend", BILLET); });
      f.querySelectorAll(".dt-ag").forEach(b => { b.outerHTML = BILLET; });
      f.querySelectorAll(".pr > span, .pr > b").forEach(s => { s.innerHTML = s.innerHTML.replace(/\s·\sacompte\s[\d.,]+\s€/g, ""); });
      /* « 9:00 – 10:15 · Pose gel » → « 9 h, Pose gel » (comme la maquette : l'heure du début) */
      f.querySelectorAll(".pr strong").forEach(s => { const t = s.textContent.split(/\s[–-]\s/)[0]; s.textContent = hFr(t); const n = s.nextSibling; if (n && n.nodeType === 3) n.textContent = n.textContent.replace(/^\s·\s/, ", "); });
      /* 12/12 (Marie : « en Jour, l'heure en premier, comme en Semaine et en 3 jours ») : la prestation à part (em.v9-presta),
         pour l'ordre heure → prénom → prestation (le style est dans egal-planning.js) */
      f.querySelectorAll(".pap .pr > span > strong").forEach(s => { const sp = s.parentNode, reste = []; let x = s.nextSibling; while (x) { reste.push(x); x = x.nextSibling; }
        if (!reste.length) return; const em = document.createElement("em"); em.className = "v9-presta"; reste.forEach(y => em.appendChild(y));
        const p = em.firstChild; if (p && p.nodeType === 3) p.textContent = p.textContent.replace(/^\s*(,|·)\s*/, "");
        if (em.textContent.trim()) sp.appendChild(em); });
      f.querySelectorAll(".pap .pl span").forEach(s => { s.textContent = s.textContent.replace(/^(\d+)h$/, "$1 h"); });
      /* la prochaine cliente du jour en foncé */
      const now = Date.now(), suiv = (S.rdv || []).filter(r => r.cliente_id && r.statut === "prevu" && memeJour(new Date(r.debut), new Date()) && +new Date(r.debut) > now).sort((a, b) => new Date(a.debut) - new Date(b.debut))[0];
      if (suiv) { const el = f.querySelector(`.pr[data-rdv="${suiv.id}"]`); if (el) el.classList.add("v9-suiv"); }
      /* les jours : L M M J V S D */
      f.querySelectorAll(".semaine button[data-jour] small").forEach(s => { const d = new Date(s.parentNode.dataset.jour); s.textContent = "LMMJVSD"[(d.getDay() + 6) % 7]; });
      /* la ligne du jour : « Vendredi 4 décembre » à gauche, « 4 clientes » à droite */
      const k = f.querySelector(".pap") && (f.querySelector(".k.d118-k") || [...f.querySelectorAll(".k")].find(x => /rendez-vous|cliente/.test(x.textContent)));
      if (k) { const j = S.jour, n = (S.rdv || []).filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), j)).length;
        k.className = "k v9-jour"; k.innerHTML = `<b>${JOURS[(j.getDay() + 6) % 7]} ${j.getDate()} ${MOIS[j.getMonth()]}</b><span>${n ? n + " rendez-vous" : "Personne"}</span>`; }
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
  st.textContent += `
/* ---------- Planning ---------- */
html.v9 #E .vue[data-p="ag"] .av-titre{height:40px;border-radius:20px;padding:0 12px 0 16px;display:inline-flex;align-items:center;gap:6px;font:500 16px Jost,sans-serif!important;letter-spacing:0!important;color:var(--n9-nuit)!important;background:#fff;box-shadow:0 2px 10px rgba(28,43,75,.08)}
html.v9 #E .vue[data-p="ag"] .av-titre svg{width:12px;height:12px}
html.v9 body #E .vue[data-p="ag"] .v-haut .tete h1{font-size:16px!important;line-height:1!important}
html.v9 #E .vue[data-p="ag"] .nav-sem{justify-content:flex-start;margin:6px 0 0}
html.v9 #E .vue[data-p="ag"] .nav-sem>button{display:none}
html.v9 #E .vue[data-p="ag"] .nav-sem>span{text-align:left;flex:1}
html.v9 #E .vue[data-p="ag"] .nav-sem.av-ng b,html.v9 #E .vue[data-p="ag"] .nav-sem>span>b{font:700 28px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--n9-nuit)!important}
html.v9 #E .vue[data-p="ag"] .nav-sem.av-ng>span>b::after,html.v9 #E .vue[data-p="ag"] .nav-sem:not(.av-ng)>span::after{display:none!important}
html.v9 #E .vue[data-p="ag"] .nav-sem small{display:none!important}
html.v9 #E .vue[data-p="ag"] .semaine{background:none!important;box-shadow:none!important;padding:12px 0 0!important}
html.v9 #E .vue[data-p="ag"] .semaine button{background:none!important;box-shadow:none!important;border-radius:0!important;display:flex;flex-direction:column;align-items:center;gap:6px;color:var(--n9-nuit)!important}
html.v9 #E .vue[data-p="ag"] .semaine button small{font:500 13px Jost,sans-serif!important;color:var(--n9-gris)!important;text-transform:none!important;opacity:1!important}
html.v9 #E .vue[data-p="ag"] .semaine button b{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:500 16px Jost,sans-serif!important;color:var(--n9-nuit)!important;margin:0!important;transition:background .2s,color .2s}
html.v9 #E .vue[data-p="ag"] .semaine button.d118-auj b{color:var(--n9-bleu)!important}
html.v9 #E .vue[data-p="ag"] .semaine button:is(.jc-off,.fj) b{color:#B4BDCA!important}
html.v9 #E .vue[data-p="ag"] .semaine button.on b{background:var(--n9-nuit)!important;color:#fff!important}
html.v9 #E .vue[data-p="ag"] .semaine button i{width:5px!important;height:5px!important;border-radius:50%;background:transparent!important}
html.v9 #E .vue[data-p="ag"] .semaine button.plein i{background:#B4BDCA!important}
html.v9 body #E .vue[data-p="ag"] .k.v9-jour{text-transform:none;letter-spacing:0;padding:0;background:none;border:0;display:flex;justify-content:space-between;align-items:baseline;margin:22px 4px 4px}
html.v9 body #E .vue[data-p="ag"] .k.v9-jour b{font:500 17px Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit)}
html.v9 body #E .vue[data-p="ag"] .k.v9-jour span{font:400 15px Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .vue[data-p="ag"] .pap{background:none!important;box-shadow:none!important}
html.v9 #E .vue[data-p="ag"] .pap .pl span{font:400 12px Jost,sans-serif!important;color:#98A2B3!important}
html.v9 #E .vue[data-p="ag"] .pap .pr{border-radius:6px!important;background:var(--n9-past)!important;border:0!important;box-shadow:none!important;padding:7px 10px 0 14px!important}
/* 14/12 (D286, Marie : « Ça sert à quoi les traits ? », « A, petit arrondi ») : plus de barre à gauche des rendez-vous en Jour (comme 3 jours et Semaine) ; le texte garde son retrait de 14 px. Arrondi 12 → 6 px, comme Apple, Google Agenda, Planity. */
html.v9 #E .vue[data-p="ag"] .pap .pr>b{font:500 15px/1.2 Jost,sans-serif!important;color:var(--n9-nuit)!important}
html.v9 #E .vue[data-p="ag"] .pap .pr>span{font:400 13px/1.3 Jost,sans-serif!important;color:var(--n9-gris)!important}
html.v9 #E .vue[data-p="ag"] .pap .pr strong{font-weight:400!important;color:inherit!important}
html.v9 #E .vue[data-p="ag"] .pap .pr.v9-suiv{background:var(--n9-bleu)!important}
html.v9 #E .vue[data-p="ag"] .pap .pr.v9-suiv>b{color:#fff!important}
html.v9 #E .vue[data-p="ag"] .pap .pr.v9-suiv>span{color:rgba(255,255,255,.78)!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme){background:var(--n9-nuit)!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme)>b{color:#fff!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme)>span{color:rgba(255,255,255,.72)!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme) strong{color:rgba(255,255,255,.72)!important}
/* 07/12 (Marie : « un rendez-vous pris en ligne, il faut qu'il soit différent des autres » + « une couleur qui aille à chaque fois qu'elle change de couleur de l'app ») : fond = teinte claire de la couleur de l'appli, étiquette « en ligne » dans son foncé ; suit les 32 couleurs (--v-h1 / --v-fonce) */
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.ligne-en:not(.v9-suiv):not(.barre){background:color-mix(in srgb,var(--n9-ciel) 55%,#fff)!important;box-shadow:inset 0 0 0 1px var(--n9-ciel)!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr .en-ligne{display:inline-block!important;margin-left:8px!important;padding:2px 8px!important;border-radius:99px!important;background:var(--n9-nuit)!important;color:#fff!important;font:500 11px/1.35 Jost,sans-serif!important;font-style:normal!important;vertical-align:1px!important}
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v9-suiv .en-ligne{background:#fff!important;color:var(--n9-nuit)!important}
html.v9 #E .v9-billet{display:inline-grid;place-items:center;width:20px;height:14px;border-radius:4px;background:var(--n9-bleu);color:#fff;margin-left:6px;vertical-align:1px;font-style:normal}
html.v9 #E .v9-suiv .v9-billet{background:#fff;color:var(--n9-bleu)}
html.v9 #E .av-b .v9-billet{position:absolute;top:2px;right:2px;margin:0;width:15px;height:11px;border-radius:3px}
html.v9 #E .av-b .v9-billet svg{width:9px;height:9px}
`;

  /* ---------- Mon site : la photo du site en haut de l'écran (D289), « Mettre mon site en ligne », « Personnaliser mon look » dessous ---------- */
  const PARTAGE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>';
  const si0 = VUES.si;
  VUES.si = () => {
    const h = si0(); let f;
    try { f = dom(h); } catch (e) { return h; }
    try {
      const te = f.querySelector(".v-haut .tete"), ap = f.querySelector(".v-apercu");
      if (!te || !ap) return h;
      const enL = !!(S.site && S.site.en_ligne), sm = te.querySelector("small");
      /* 12/12 (Marie : « En ligne, tes clientes réservent, ça sert à rien ») : plus rien sous « Mon site » quand il est en ligne ; « Brouillon » reste */
      if (sm) { if (enL) sm.remove(); else sm.textContent = "Brouillon, toi seule le vois"; }
      const msh = te.querySelector(".msh"); if (msh) msh.remove();
      te.insertAdjacentHTML("beforeend", `<div class="v-ronds"><button class="v-rondb" data-a="bio" aria-label="Partager mon site">${PARTAGE}</button></div>`);
      const b = brouillon() || {}, slug = (S.site && S.site.slug) || (b.nom ? enSlug(b.nom) : "");
      /* 21/12 (Marie : « je veux pas que quand elle clique sur son nom […] ça lui ouvre son site en grand ») : le nom, l'adresse et la zone autour
         ne se touchent plus. « Voir mon site » = seulement le rond avec l'œil, en haut. */
      const zi = ap.querySelector(".v-img"); if (zi) { zi.removeAttribute("data-ms2"); zi.removeAttribute("role"); zi.removeAttribute("aria-label"); }
      const bas = ap.querySelector(".v-bas"); if (bas) bas.insertAdjacentHTML("afterbegin", `<div class="v9-adr">${slug ? "loginail.fr/" + esc(slug) : ""}</div>`);
      const ps = f.querySelector(".psi-gros"); if (ps) { ps.classList.add("v9-perso"); ps.innerHTML = "Personnaliser mon look";   /* 06/12 (Marie) : « mon look », plus « mon site » */ if (!enL) ps.insertAdjacentHTML("afterend", '<p class="v9-sous">Tes clientes pourront réserver toutes seules.</p>'); }
      f.querySelectorAll(".k").forEach(k => { if (k.textContent.trim() === "Mon contenu") k.textContent = "Ce que voient tes clientes"; });
      /* 14/12 (D289) : la photo du site part du haut de l'écran (même image que l'aperçu, qui garde son adresse : fermer-prevenir.js la lit).
         Elle n'apparaît en fondu qu'en arrivant sur Mon site, pas à chaque fois que l'écran se redessine. */
      const img = ap.querySelector(".v-img"), url = img ? img.style.backgroundImage : "", ph = document.createElement("div");
      ph.className = "v9-photo"; ph.setAttribute("aria-hidden", "true");
      if (url && !/url\(["']?["']?\)/.test(url)) ph.style.backgroundImage = url; else ph.classList.add("sans");
      if (E.querySelector(':scope>.vue.on[data-p="si"]>.v9-photo')) ph.classList.add("deja");
      f.prepend(ph);
      const vh = f.querySelector(".v-haut"); if (vh && !ph.classList.contains("sans")) vh.classList.add("v9-blanc");
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
  /* 14/12 (D289) : l'heure et la batterie de l'iPhone en blanc sur la photo de Mon site ; en foncé partout ailleurs,
     dès que la bande du haut revient en descendant, ou qu'une fenêtre passe par-dessus.
     Passe par le module StatusBar de Capacitor : rien dans Safari ; dans l'appli iPhone, il faut @capacitor/status-bar (au prochain dépôt).
     html[data-v9-barre] dit où on en est (« blanche » / « foncee »). */
  const BARRE = () => { const c = window.Capacitor; return c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.StatusBar; };
  let barreRaf = 0;
  const barre = () => {
    barreRaf = 0;
    const v = E.querySelector(':scope>.vue.on[data-p="si"]'), ph = v && v.querySelector(":scope>.v9-photo:not(.sans)");
    let x = "foncee";
    const sv = v && v.querySelector(":scope>.sv:not([hidden])");   /* 22/12 : son site en grand (site-a-toi.js) : l'heure en blanc sur un look sombre */
    if (sv && sv.classList.contains("sf-sombre") && !E.classList.contains("fe") && v.scrollTop < 60) { const el = document.elementFromPoint(innerWidth / 2, 6); if (el && v.contains(el)) x = "blanche"; }
    if (ph && !E.classList.contains("fe") && v.scrollTop < 260) { const el = document.elementFromPoint(innerWidth / 2, 6); if (el && v.contains(el)) x = "blanche"; }
    if (document.documentElement.dataset.v9Barre === x) return;
    document.documentElement.dataset.v9Barre = x;
    const sb = BARRE(); if (sb) sb.setStyle({ style: x === "blanche" ? "DARK" : "LIGHT" }).catch(() => {});   /* DARK = écriture blanche (pour un fond sombre) */
  };
  const barreVoir = () => { if (!barreRaf) barreRaf = requestAnimationFrame(barre); };
  new MutationObserver(barreVoir).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  E.addEventListener("scroll", barreVoir, { capture: true, passive: true });
  st.textContent += `
/* ---------- Mon site ---------- */
html.v9 body #E .vue[data-p="si"] .v-haut>.tete{display:flex;flex-direction:column-reverse;align-items:stretch;gap:6px}
html.v9 body #E .vue[data-p="si"] .v-haut .tete>div:first-child{display:flex;flex-direction:column}
/* 14/12 (D289, Marie : « Oui, on le garde ») : plus de rectangle arrondi. La photo du site part du haut de l'écran, derrière « Mon site »,
   et se fond dans la couleur de fond de l'appli (celle de chaque pro). Le fondu est un voile de la couleur du fond posé sur la photo
   (avec mask-image, elle ne s'affichait pas). Elle défile avec l'écran. Sans photo : un dégradé doux de la couleur de l'appli. */
html.v9 #E .vue[data-p="si"]>.v9-photo{position:absolute;left:0;right:0;top:0;height:430px;z-index:0;pointer-events:none;background:var(--n9-fond) center 45%/cover no-repeat;animation:v9-photo .45s cubic-bezier(.2,.8,.2,1) both}
html.v9 #E .vue[data-p="si"]>.v9-photo.sans{background-image:linear-gradient(var(--n9-ciel),var(--n9-fond))}
html.v9 #E .vue[data-p="si"]>.v9-photo.deja{animation:none}
html.v9 #E .vue[data-p="si"]>.v9-photo::before{content:"";position:absolute;left:0;right:0;top:0;height:190px;background:linear-gradient(rgba(0,0,0,.42),rgba(0,0,0,.14) 55%,transparent)}
html.v9 #E .vue[data-p="si"]>.v9-photo.sans::before{content:none}
html.v9 #E .vue[data-p="si"]>.v9-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 28%,color-mix(in srgb,var(--n9-fond) 12%,transparent) 38%,color-mix(in srgb,var(--n9-fond) 34%,transparent) 48%,color-mix(in srgb,var(--n9-fond) 60%,transparent) 58%,color-mix(in srgb,var(--n9-fond) 82%,transparent) 67%,color-mix(in srgb,var(--n9-fond) 95%,transparent) 76%,var(--n9-fond) 84%)}
@keyframes v9-photo{from{opacity:0}}
@media (prefers-reduced-motion:reduce){html.v9 #E .vue[data-p="si"]>.v9-photo{animation:none}}
html.v9 #E .vue[data-p="si"] .v-haut{position:relative;z-index:1}
/* « Mon site » et « Brouillon, toi seule le vois » en blanc sur la photo */
html.v9 body #E .vue[data-p="si"] .v-haut.v9-blanc .tete :is(h1,small){color:#fff!important;-webkit-text-fill-color:#fff;text-shadow:0 1px 14px rgba(0,0,0,.25)}
/* sous la photo : le nom du salon et son adresse collés à gauche (alignés avec « Mon site »), Voir et Partager à droite (partager-site.js) */
html.v9 #E .vue[data-p="si"] .v-apercu{height:226px!important;min-height:0!important;position:relative;margin-top:10px!important;padding:0!important;background:none!important;border-radius:0!important;box-shadow:none!important;overflow:visible}
html.v9 #E .vue[data-p="si"] .v-apercu .v-img{position:absolute!important;inset:0!important;height:auto!important;border-radius:0!important;background:none!important;pointer-events:none}   /* la photo est dans .v9-photo ; 21/12 : cette zone ne se touche plus */
html.v9 #E .vue[data-p="si"] .v-apercu .v-img::after{content:none}
html.v9 body #E .vue[data-p="si"].vf-si .v-apercu .v-nomsite{display:block!important;position:absolute!important;left:4px!important;right:124px!important;bottom:26px!important;top:auto!important;z-index:2;font:700 22px/1.1 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em;color:var(--n9-nuit)!important;text-align:left!important;text-shadow:none!important;transform:none!important}
html.v9 body #E .vue[data-p="si"].vf-si .v-apercu .v-bas{display:block!important;position:absolute!important;left:4px;right:124px;bottom:4px;z-index:2;background:none!important;padding:0!important;pointer-events:none}
html.v9 #E .vue[data-p="si"] .v-apercu .v-voir{display:none!important}
html.v9 #E .vue[data-p="si"] .v9-adr{font:400 14px Jost,sans-serif;color:color-mix(in srgb,var(--n9-nuit) 62%,transparent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v9 #E .vue[data-p="si"] .v-apercu .vf-etat{display:none!important}
html.v9 #E .vue[data-p="si"] .v-apercu .vf-voir{position:absolute!important;right:16px!important;bottom:14px!important;left:auto!important;top:auto!important;z-index:3;height:36px;padding:0 14px!important;border-radius:18px!important;background:rgba(255,255,255,.28)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff!important;font:500 15px Jost,sans-serif!important;border:0!important;box-shadow:inset 0 .5px 0 rgba(255,255,255,.6)!important}
html.v9 #E .vue[data-p="si"] .vf-duo{margin-top:16px!important;display:block!important}
html.v9 #E .vue[data-p="si"] .vf-duo .vf-1{width:100%;height:54px!important;border-radius:27px!important;background:var(--n9-nuit)!important;color:#fff!important;font:500 17px Jost,sans-serif!important;box-shadow:none!important}
html.v9 #E .vue[data-p="si"] .psi-gros.v9-perso{display:block!important;width:100%;height:54px!important;min-height:0!important;margin-top:10px!important;padding:0!important;border-radius:27px!important;background:#fff!important;color:var(--n9-bleu)!important;font:500 17px Jost,sans-serif!important;text-align:center!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n9-bleu) 25%,transparent)!important;border:0!important}
html.v9 #E .vue[data-p="si"] .v9-sous{text-align:center;font:400 14px Jost,sans-serif;color:var(--n9-gris);padding:10px 20px 0;margin:0}
/* les titres des listes (Mon site, Réglages) */
html.v9 #E .vue:is([data-p="si"],[data-p="re"]) .k{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--n9-nuit)!important;margin:30px 4px 10px!important;padding:0!important;opacity:1!important}
`;

  /* ---------- Réglages : son compte tout en haut, puis l'encadré Loginail Plus ---------- */
  const re0 = VUES.re;
  VUES.re = () => {
    const h = re0(); let f;
    try { f = dom(h); } catch (e) { return h; }
    try {
      const haut = f.querySelector(".v-haut"); if (!haut) return h;
      /* 17/12 soir (Marie : « dans Réglages il y a Marie, prénom, salon, ville, téléphone ; dans Mon site, la même chose : ça sert à rien ») :
         la carte ne rouvre plus « Le salon » (il reste dans Mon site). Elle devient « Mon compte », comme la carte du haut des Réglages de l'iPhone :
         le prénom + l'adresse mail ; elle ouvre la fenêtre Mon compte (v9-ecrans.js, FEN.compte). */
      const p = S.profil || {}, pr = String(p.prenom || "").trim(), mail = (S.user && S.user.email) || "";
      haut.insertAdjacentHTML("afterend", `<div class="v9-compte" data-v9f="compte" role="button" tabindex="0"><div class="v9-init">${esc((pr[0] || mail[0] || "?").toUpperCase())}</div><div class="v9-tx"><b>${esc(pr || "Mon compte")}</b><span>${esc(mail)}</span></div>${CHEV}</div>`);
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
  st.textContent += `
/* ---------- fiche cliente ---------- */
html.v9 #E .fc.v9-fc .fi-haut{display:flex;align-items:flex-start;gap:10px}
html.v9 #E .fc.v9-fc .fi-nom{font:700 24px/1.3 LoginailTitre,Jost,sans-serif!important;overflow:visible!important;padding-bottom:2px;text-overflow:clip!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--n9-nuit)!important;display:flex;align-items:center;flex-wrap:wrap;gap:8px}
html.v9 #E .fc.v9-fc .fi-g>small{font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important;letter-spacing:0!important;margin-top:3px;display:block}
/* 14/12 (Marie : « je peux plus mettre l’Instagram ? ») : son @ en petit sous le nom ; le toucher ouvre son Instagram */
html.v9 #E .fi-g .fi-ig{display:block;margin:2px 0 0;padding:4px 0;border:0;background:none;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6B7280);text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.v9 #E .fi-g .fi-ig:active{opacity:.6}
html.v9 #E .v9-fa{display:flex;gap:10px;margin:12px 0 0}
html.v9 #E .v9-fa button{flex:1;height:44px;border:0;border-radius:22px;background:var(--n9-past);color:var(--n9-nuit);font:500 15px Jost,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;transition:transform .12s}
html.v9 #E .v9-fa button:active{transform:scale(.96)}
html.v9 #E .fc.v9-fc .fi-sw{background:#fff!important;border-radius:22px!important;padding:4px!important;box-shadow:0 1px 2px rgba(28,43,75,.05)!important;margin-top:14px}
html.v9 #E .fc.v9-fc .fi-sw button{height:38px!important;border-radius:18px!important;font:500 15px Jost,sans-serif!important;color:var(--n9-nuit)!important;background:none!important}
html.v9 #E .fc.v9-fc .fi-sw button.on{background:var(--n9-nuit)!important;color:#fff!important}
html.v9 #E .fc.v9-fc .fi-noire{background:var(--n9-nuit)!important;border-radius:24px!important;padding:18px 18px 16px!important;color:#fff}
html.v9 #E .fc.v9-fc .fi-noire small{font:400 14px Jost,sans-serif!important;color:rgba(255,255,255,.7)!important}
html.v9 #E .fc.v9-fc .fi-noire .fi-jour{display:block;font:300 30px/1.1 Jost,sans-serif!important;letter-spacing:-.01em!important;color:#fff!important;margin-top:6px}
html.v9 #E .fc.v9-fc .fi-noire .fi-h{display:block;font:400 15px Jost,sans-serif!important;color:rgba(255,255,255,.85)!important;margin-top:4px}
html.v9 #E .fc.v9-fc .fi-noire .fi-bts button{height:42px!important;border:0!important;border-radius:21px!important;background:rgba(255,255,255,.16)!important;color:#fff!important;font:500 15px Jost,sans-serif!important}
html.v9 #E .fc.v9-fc :is(.fp-env,.fi-prdv,.sv-b){display:flex!important;align-items:center;justify-content:flex-start!important;gap:12px;width:100%;margin:10px 0 0!important;border:0!important;border-radius:18px!important;background:#fff!important;padding:12px 14px!important;font:500 16px Jost,sans-serif!important;color:var(--n9-nuit)!important;text-align:left;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;min-height:58px;height:auto!important}
html.v9 #E .fc.v9-fc :is(.fp-env,.fi-prdv)>svg{flex:none;width:34px!important;height:34px!important;padding:8px;border-radius:10px;background:var(--n9-past);color:var(--n9-bleu);box-sizing:border-box}
/* 20/12 (Marie : « Prendre un rendez-vous, plus sombre, pas blanc, mais pas aussi foncé que le prochain rendez-vous en haut ») : bleu moyen tiré de la couleur de l'appli, texte blanc */
html.v9 #E .fc.v9-fc .fi-prdv{background:color-mix(in srgb,var(--n9-bleu) 80%,#fff)!important;color:#fff!important;transition:transform .12s,filter .15s}
html.v9 #E .fc.v9-fc .fi-prdv:active{filter:brightness(.92)}
html.v9 #E .fc.v9-fc .fi-prdv>svg{background:rgba(255,255,255,.2)!important;color:#fff!important}
html.v9 #E .fc.v9-fc .sv-b{background:var(--n9-past)!important}
html.v9 #E .fc.v9-fc .dt-plus{border:0!important;height:auto!important;margin-top:8px!important;padding:8px 14px!important;justify-content:flex-start!important;color:var(--n9-bleu)!important;font:500 15px Jost,sans-serif!important;background:none!important}
html.v9 #E .fc.v9-fc .fi-k{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--n9-nuit)!important;margin:26px 4px 10px!important}
html.v9 #E .fc.v9-fc:not(.v9-notes) #tpl{display:none!important}
html.v9 #E .fc.v9-notes #tpl{margin:6px 0 4px}
html.v9 #E .fc.v9-fc .tpl-ch button.on{background:var(--n9-nuit)!important;color:#fff!important}

/* ---------- Réglages ---------- */
html.v9 #E .v9-compte{display:flex;align-items:center;gap:14px;margin-top:20px;padding:12px 16px;min-height:60px;box-sizing:border-box;background:#fff;border-radius:22px;box-shadow:0 1px 2px rgba(28,43,75,.04);cursor:pointer;transition:background .15s}
html.v9 #E .v9-compte:active{background:#F1F5FA}
/* 06/12 (Marie : « Mon salon est super grand comparé aux autres, ça sert à rien ; plus petit, l’écriture plus fine, comme les autres ») : même taille qu’une ligne de Réglages */
html.v9 #E .v9-init{width:34px;height:34px;border-radius:50%;background:var(--n9-ciel);display:grid;place-items:center;font:400 16px Jost,sans-serif;color:var(--n9-nuit);flex:none}
html.v9 #E .v9-compte .v9-tx b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .v9-compte .v9-tx span{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris);margin-top:2px}
html.v9 body #E .vue[data-p="re"] .pro-carte.v9-plus{visibility:visible!important;display:block!important;margin-top:16px!important;border-radius:44px!important;padding:22px 20px 20px!important;background:linear-gradient(160deg,color-mix(in srgb,var(--n9-ciel) 45%,#fff),var(--n9-ciel))!important;border:0!important;box-shadow:none!important;text-align:left!important}
html.v9 body #E .pro-carte.v9-plus .vf-pro-ic{display:none!important}
html.v9 body #E .pro-carte.v9-plus h3{font:700 24px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:var(--n9-nuit)!important;margin:0!important}
html.v9 body #E .vue .pro-carte.v9-plus p{display:block!important;font:400 15px/1.4 Jost,sans-serif!important;color:color-mix(in srgb,var(--n9-nuit,#1F2B40) 90%,#fff)!important;margin:6px 0 0!important}
html.v9 body #E .pro-carte.v9-plus .pro-prix{font:500 15px Jost,sans-serif!important;color:var(--n9-nuit)!important;margin-top:12px!important}
/* 06/12 (Marie : « quand elles ont Loginail Plus, ça sert à rien de le mettre ») : avec Plus, plus de grande carte en haut de Réglages ;
   « Gérer mon abonnement » reste (loi : arrêter un abonnement doit être facile ; Apple aussi) : c'est la 1re ligne de « Avec Loginail Plus » */
html.v9 body #E#E .vue[data-p="re"] .pro-carte.est{display:none!important}
html.v9 body #E .pro-carte.v9-plus .pro-b{position:static!important;display:block!important;margin-top:14px!important;width:100%!important;height:48px!important;border:0!important;border-radius:24px!important;background:var(--n9-nuit)!important;color:#fff!important;font:500 16px Jost,sans-serif!important;transform:none!important}
/* 22/12 (Marie, retour de Lylian : « remets mieux le carré Loginail Plus, faut qu'on le voie mieux et que ça claque plus parce que ça va pas là ») :
   la carte était bleu très pâle sur fond pâle, au milieu de cartes blanches. Elle passe en PLEINE COULEUR, la même que l'écran d'après achat
   « Tu as Loginail Plus » (D393) : le bleu de l'icône en Ciel, la couleur de son appli sinon ; le vrai logo allumé en haut à droite ;
   textes blancs, bouton blanc. Contraste mesuré sur les 32 couleurs d'appli : titre (grand) 3,2 au pire, petits textes 4,8 au pire (Pêche).
   Même hauteur qu'avant (elle voit toujours « Mon appli » dessous). Pas d'animation : Réglages s'ouvre des dizaines de fois par jour. */
html.v9 body #E#E .vue[data-p="re"] .pro-carte.v9-plus.pcc{position:relative!important;overflow:hidden!important;background:var(--v-acc,#2F4C7A)!important;background:linear-gradient(165deg,var(--v-acc,#2F4C7A) 0%,color-mix(in oklab,var(--v-acc,#2F4C7A) 76%,var(--v-fonce,#1C2B4B)) 30%,color-mix(in oklab,var(--v-acc,#2F4C7A) 48%,var(--v-fonce,#1C2B4B)) 100%)!important;box-shadow:0 18px 30px -18px color-mix(in srgb,var(--v-acc,#2F4C7A) 85%,transparent),inset 0 1px 0 rgba(255,255,255,.28)!important}
html.v9 body #E#E .vue[data-p="re"] .pro-carte.v9-plus.pcc.ciel{background:linear-gradient(165deg,#6090C8 0%,#4672AB 26%,#2F4C7A 72%,#263F68 100%)!important}
html.v9 body #E .vue[data-p="re"] .pro-carte.v9-plus.pcc h3{display:flex!important;align-items:center!important;min-height:36px!important;margin:0 96px 0 0!important;font:700 28px/1.1 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:#fff!important}
html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo{position:absolute;top:22px;right:20px;width:84px;pointer-events:none}
html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo svg{display:block;width:100%;overflow:visible}
html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo .pil,html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo .bord{fill:#fff}
html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo .int{fill:var(--v-acc,#2F4C7A);fill:color-mix(in oklab,var(--v-acc,#2F4C7A) 72%,#fff)}
html.v9 body #E .pro-carte.v9-plus.pcc.ciel .pcc-logo .int{fill:#6F9BCB}
html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo .ref{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;opacity:.9}
html.v9 body #E .pro-carte.v9-plus.pcc .p7{margin-top:14px!important}
html.v9 body #E .pro-carte.v9-plus.pcc .p7 li{color:#fff!important}
html.v9 body #E .pro-carte.v9-plus.pcc .p7 i{background:rgba(255,255,255,.2)!important;color:#fff!important}
html.v9 body #E .pro-carte.v9-plus.pcc .pro-prix{color:#fff!important}
html.v9 body #E .pro-carte.v9-plus.pcc .pro-b{height:50px!important;border-radius:25px!important;background:#fff!important;color:var(--v-fonce,#1C2B4B)!important;font:600 16px Jost,sans-serif!important;transition:transform .1s ease-out!important}
html.v9 body #E .pro-carte.v9-plus.pcc .pro-b:active{transform:scale(.97)!important}
@media (max-width:350px){html.v9 body #E .vue[data-p="re"] .pro-carte.v9-plus.pcc h3{font-size:24px!important;margin-right:78px!important}html.v9 body #E .pro-carte.v9-plus.pcc .pcc-logo{width:68px;top:24px}}
`;

  /* ---------- ce que d'autres fichiers posent APRÈS l'affichage (plus-fin.js : la carte Loginail Plus, « Voir mon site ») ---------- */
  const TEL = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
  const BULLE = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z"/></svg>';
  function fiche9() {
    const fc = E.querySelector(".fc"), ha = fc && fc.querySelector(":scope>.fi-haut"); if (!ha) return;
    const notes = !!fc.querySelector('.fi-sw [data-o="notes"].on');
    fc.classList.add("v9-fc"); fc.classList.toggle("v9-notes", notes);
    if (!ha.dataset.v9) {
      ha.dataset.v9 = "1";
      const g = ha.querySelector(".fi-g"), nom = g && g.querySelector(".fi-nom");
      /* 18/12 (Marie, D337) : plus de crayon rond à côté du prénom (il gênait près de la croix) ; toucher le prénom = « Modifier [prénom] »
         (même action que l'ancien crayon, data-fi="modifier", qui partait avec .fi-carre) ; en bas, « Modifier sa fiche » fait pareil */
      if (nom) { nom.dataset.fi = "modifier"; nom.setAttribute("role", "button"); nom.tabIndex = 0; nom.setAttribute("aria-label", "Modifier la fiche"); nom.classList.add("v9-nom-touche");
        nom.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); nom.click(); } }); }
      /* 05/12 (Marie) : plus de « 4 visites » sous le nom : le nombre de visites est déjà en bas de la fiche */
      const sm = g && g.querySelector(":scope>small"); if (sm) sm.remove();
      const tel = ha.querySelector('.fi-carre [data-href^="tel:"]'), sms = ha.querySelector('.fi-carre [data-href^="sms:"]');
      if (tel || sms) ha.insertAdjacentHTML("afterend", `<div class="v9-fa">${tel ? `<button data-href="${esc(tel.dataset.href)}">${TEL}Appeler</button>` : ""}${sms ? `<button data-href="${esc(sms.dataset.href)}">${BULLE}Message</button>` : ""}</div>`);
      const ca = ha.querySelector(".fi-carre"); if (ca) ca.remove();
    }
    const fh = fc.querySelector(".fi-noire .fi-h"); if (fh && /\d:\d\d|\s·\s/.test(fh.textContent)) fh.textContent = hFr(fh.textContent.replace(/(\d{1,2})h(\d{2})/g, "$1:$2")).replace(/\s·\s/g, ", ");
    if (notes) {   /* « Le temps qu'il lui faut » tout en haut de Notes (temps-plus.js le pose après .fi-t3) */
      const sw = fc.querySelector(":scope>.fi-sw"); if (sw && !fc.querySelector(".fi-t3")) sw.insertAdjacentHTML("afterend", '<div class="fi-t3 v9-ancre" hidden></div>');
      return;
    }
    /* Fiche : « À récupérer » tout en haut, puis le prochain rendez-vous, ses boutons, puis fidélité, visites, poses ; « Ce que je sais » en bas */
    if (fc.dataset.v9r === String(fc.childElementCount)) return;
    const sw = fc.querySelector(":scope>.fi-sw"); if (!sw) return;
    let apres = sw;
    const mets = el => { if (el && el.parentNode === fc && el !== apres) { apres.after(el); apres = el; } else if (el && el.parentNode === fc) apres = el; };
    fc.querySelectorAll(":scope>.dt-l, :scope>.dt-ban").forEach(mets);
    const fidK = [...fc.querySelectorAll(":scope>.fi-k")].find(k => /fidélité/i.test(k.textContent)), cf = fc.querySelector(":scope>.cf"), cfe = fc.querySelector(":scope>.cf-env");
    const t3 = fc.querySelector(":scope>.fi-t3"), an = fc.querySelector(":scope>.an-ok, :scope>.an-ko"), ph = fc.querySelector(":scope>.ph-bloc");
    const dt = fc.querySelector(":scope>.dt-plus");
    if (dt && fidK) { fidK.before(dt); }
    if (fidK && cf) { let a = dt || fidK.previousElementSibling; [fidK, cf, cfe, t3, an, ph].forEach(x => { if (x && x.parentNode === fc && a) { a.after(x); a = x; } }); }
    fc.dataset.v9r = String(fc.childElementCount);
  }
  /* Réglages, avec Plus : la ligne « Mon abonnement » (ouvre la gestion de l'abonnement, comme l'ancienne carte) */
  const CB = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/></svg>';
  const CHEV9 = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  /* 22/12 : le vrai logo, allumé (celui de « Tu as Loginail Plus », pro.js) */
  const LOGO9 = '<svg viewBox="-4 0 290 130" aria-hidden="true"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/><path class="ref" d="M186 45C206 39 238 40 256 52"/></svg>';
  function abo9(v) {
    const pc = v.querySelector(".pro-carte.est"), l = v.querySelector("[data-v9abo]");
    if (!pc) { if (l) l.remove(); return; }
    if (l) return;
    const k = [...v.querySelectorAll("h2.v9l-k")].find(h => /Avec Loginail Plus/.test(h.textContent)), li = k && k.nextElementSibling;
    if (!li || !li.classList.contains("v9l-liste")) return;
    li.insertAdjacentHTML("afterbegin", `<div class="v9l" data-v9abo data-pro-gerer role="button"><div class="v9l-ico">${CB}</div><div class="v9l-txt"><b>Mon abonnement</b></div>${CHEV9}</div>`);
  }
  function apres9() {
    raf9 = 0;
    try { fiche9(); } catch (e) { console.error(e); }
    const v = E.querySelector(":scope>.vue.on"); if (!v) return;
    if (v.dataset.p === "si") { const vo = v.querySelector(".v-apercu .vf-voir"); if (vo && vo.textContent !== "Voir") vo.textContent = "Voir"; }
    if (v.dataset.p === "re") abo9(v);
    if (v.dataset.p === "re") { const pc = v.querySelector(".pro-carte"); if (pc && !pc.classList.contains("v9-plus")) {
      pc.classList.add("v9-plus");
      if (!pc.classList.contains("est")) {   /* 22/12 : la carte en pleine couleur (voir le style .pcc) ; Ciel = le bleu de l'icône, comme l'écran d'après achat */
        let ciel = true; try { const acc = getComputedStyle(E).getPropertyValue("--v-acc").trim().toUpperCase(); ciel = !acc || acc === "#2F4C7A"; } catch (e) {}
        pc.classList.add("pcc"); pc.classList.toggle("ciel", ciel);
        if (!pc.querySelector(".pcc-logo")) pc.insertAdjacentHTML("afterbegin", `<span class="pcc-logo" aria-hidden="true">${LOGO9}</span>`); }
      const bt = pc.querySelector(".pro-b"), px = pc.querySelector(".pro-prix"), pp = pc.querySelector("p");
      if (bt && px && /7 jours gratuits/.test(px.textContent) && /Activer/.test(bt.textContent)) {
        px.innerHTML = "49,99 € par mois, <b>sans engagement</b>"; bt.textContent = "Essayer 7 jours gratuits"; }
      /* 17/12 soir (Marie : « 4 fonctions, c'est vraiment pas assez » ; puis « Oui, code tout ») : la carte disait seulement « Ton site en ligne,
         les réservations, les rappels par SMS et les cartes cadeaux », on croyait que Plus = 4 choses. Elle montre maintenant les 7 choses de Plus,
         chacune avec l'icône de sa ligne dans l'appli. Pas sur la carte « Tu as Loginail Plus » (.est). */
      if (!pc.classList.contains("est") && !pc.querySelector(".p7")) {
        const I = window.V9ICO || (() => "");
        /* 19/12 soir (Marie : « elle voit pas direct Mon appli, mes SMS… il faut qu'il soit plus petit, peut-être 3 et 3 ») :
           les 7 en 2 colonnes, avec des mots plus courts ; la carte fait moins de la moitié de sa hauteur d'avant */
        const SEPT = [["globe", "Ton site en ligne"], ["agenda", "Résas 24 h/24"], ["euro", "L’acompte"],
          ["message", "Le rappel SMS"], ["gateau", "SMS d’anniversaire"], ["cadeau", "Cartes cadeaux"], ["bilan", "Ce qu’il te reste"]];
        const ul = `<ul class="p7">${SEPT.map(([i, t]) => `<li><i aria-hidden="true">${I(i, 17)}</i>${t}</li>`).join("")}</ul>`;
        if (pp) { pp.insertAdjacentHTML("afterend", ul); pp.remove(); } else { const h3 = pc.querySelector("h3"); if (h3) h3.insertAdjacentHTML("afterend", ul); }
      } } }
  }
  let raf9 = 0;
  new MutationObserver(() => { if (!raf9) raf9 = requestAnimationFrame(apres9); }).observe(E, { childList: true, subtree: true });

  /* ---------- Clientes : rester appuyée → le menu a aussi « Liste d'attente » (elle s'ouvre avec la cliente déjà choisie) ---------- */
  const SAB = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICO.sablier + "</svg>";
  new MutationObserver(() => {
    const m = document.querySelector(".ep-menu"); if (!m || m.querySelector("[data-v9ep]")) return;
    const s = m.querySelector('[data-ep="suppr"]'), id = s && s.dataset.id; if (!s || !id) return;
    s.insertAdjacentHTML("beforebegin", `<button data-v9ep="att" data-id="${esc(id)}">${SAB}Liste d’attente</button>`);
  }).observe(document.body, { childList: true });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-v9ep]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const id = b.dataset.id, c = (S.clientes || []).find(x => x.id === id);
    document.querySelectorAll(".ep-voile,.ep-menu").forEach(x => x.remove()); document.querySelectorAll(".ep-appui").forEach(x => x.classList.remove("ep-appui"));
    const x = document.createElement("button"); x.dataset.atp = "ajout"; x.hidden = true; E.appendChild(x); x.click(); x.remove();
    setTimeout(() => { const q = E.querySelector("#atp-q"); if (q && c) { q.value = nomCli(c); q.dispatchEvent(new Event("input", { bubbles: true })); }
      const ch = E.querySelector(`.fc [data-atc="${CSS.escape(id)}"]`); if (ch && !ch.classList.contains("on")) ch.click(); }, 60);
  }, true);

  /* ---------- les clics de la v9 (les autres gardent leurs écouteurs d'avant) ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-v9]"); if (!b || !E.contains(b)) return;
    const k = b.dataset.v9;
    if (k === "enlever") { e.stopPropagation(); const r = b.closest(".v9-r"), x = r && r.querySelector(".v9-cache"); if (x) { r.style.height = r.offsetHeight + "px"; r.offsetHeight; r.style.transition = "height .3s cubic-bezier(.2,.9,.3,1),opacity .2s"; r.style.height = "0px"; r.style.opacity = "0"; setTimeout(() => x.click(), 280); } return; }
    if (b.closest(".v9-r.ouvre")) { e.stopPropagation(); ferme9(b.closest(".v9-r")); return; }
    if (k === "avis") { ouvre(`<h3>Demande des avis Google</h3><div class="avg v9-avis">${AVIS}</div>`); return; }
    if (k === "demain") { const d = new Date(b.dataset.d), L = lundiDe(d); S.jour = d; S.onglet = "ag"; if (+L !== +S.lundi) { S.lundi = L; chargeSemaine().then(() => rendu()).catch(console.warn); } rendu(); const v = E.querySelector(".vue.on"); if (v) v.scrollTop = 0; return; }
    if (k === "dispos") { menuDispos(b); return; }
  }, true);

  /* « Partager mes dispos » : Cette semaine / Ce mois-ci / Je choisis (= Mes dispos) */
  function menuDispos() {
    ouvre(`<h3>Partager mes dispos</h3><div class="sous">Ta story Instagram, prête en 1 clic</div><div class="v9-liste v9-dm">
      ${ligne({ ic: "agenda", t: "Cette semaine", s: "Les places libres de la semaine", attr: ' data-v9d="sem"', fin: CHEV })}
      ${ligne({ ic: "agenda", t: "Ce mois-ci", s: "Les places libres du mois", attr: ' data-v9d="mois"', fin: CHEV })}
      ${ligne({ ic: "dispos", t: "Je choisis", s: "Je touche les heures à proposer", attr: ' data-v9d="choix"', fin: CHEV })}</div>`);
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-v9d]"); if (!b) return; e.stopPropagation();
    const k = b.dataset.v9d; ferme();
    setTimeout(() => {
      if (k === "choix") { const x = document.createElement("button"); x.dataset.md = "ouvre"; x.hidden = true; E.appendChild(x); x.click(); x.remove(); return; }
      if (typeof window.__dispoStory !== "function") return;
      window.__dispoStory(0);
      if (k === "mois") setTimeout(() => { const m = E.querySelector('.fc [data-dsp="mode"][data-m="mois"]') || [...E.querySelectorAll(".fc [data-m]")].find(x => x.dataset.m === "mois"); if (m) m.click(); }, 60);
    }, 320);
  }, true);

  /* ---------- glisser une ligne de « À faire » vers la gauche pour l'enlever (suit le doigt, s'ouvre ou se referme selon l'élan) ---------- */
  const OUV = -96; let G = null;
  const ferme9 = r => { const a = r.querySelector(".v9-av"); a.style.transition = ""; a.style.transform = ""; setTimeout(() => r.classList.remove("ouvre"), 320); };
  E.addEventListener("pointerdown", e => {
    const a = e.target.closest && e.target.closest("[data-v9-glisse] .v9-r[data-v9x] .v9-av"); if (!a || e.button) return;
    document.querySelectorAll("#E .v9-r.ouvre").forEach(r => { if (!r.contains(a)) ferme9(r); });
    const r = a.parentNode, x0 = r.classList.contains("ouvre") ? OUV : 0;
    G = { a, r, x: e.clientX, y: e.clientY, x0, dx: x0, sens: 0, h: [[e.clientX, e.timeStamp]] };
  }, { passive: true });
  E.addEventListener("pointermove", e => {
    if (!G) return; const dx = e.clientX - G.x, dy = e.clientY - G.y;
    if (!G.sens) { if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return; G.sens = Math.abs(dx) > Math.abs(dy) ? "x" : "y"; if (G.sens === "x") { try { G.a.setPointerCapture(e.pointerId); } catch (x) {} G.r.classList.add("ouvre"); G.a.style.transition = "none"; } }
    if (G.sens !== "x") return;
    let v = G.x0 + dx; if (v > 0) v = v * .25; if (v < OUV * 1.6) v = OUV * 1.6 + (v - OUV * 1.6) * .25;   /* un peu de résistance aux bords */
    G.dx = v; G.a.style.transform = `translateX(${v}px)`; G.h.push([e.clientX, e.timeStamp]); if (G.h.length > 5) G.h.shift();
  }, { passive: true });
  const lache = () => {
    if (!G) return; const g = G; G = null; if (g.sens !== "x") return;
    const [p0, p1] = [g.h[0], g.h[g.h.length - 1]], vit = p1[1] > p0[1] ? (p1[0] - p0[0]) / (p1[1] - p0[1]) * 1000 : 0;
    const fin = g.dx + (vit / 1000) * .99 / (1 - .99);   /* là où l'élan l'emmène */
    g.a.style.transition = ""; const ouvert = fin < OUV / 2;
    g.a.style.transform = ouvert ? `translateX(${OUV}px)` : ""; if (!ouvert) setTimeout(() => g.r.classList.remove("ouvre"), 320);
    const mange = ev => { ev.stopPropagation(); ev.preventDefault(); }; g.a.addEventListener("click", mange, { capture: true, once: true }); setTimeout(() => g.a.removeEventListener("click", mange, { capture: true }), 50);
  };
  E.addEventListener("pointerup", lache); E.addEventListener("pointercancel", lache);

  /* ---------- Liste d'attente : « Proposer » (v9) ----------
     Sur chaque personne en attente : un bouton « Proposer » qui ouvre une fenêtre
     avec le message modifiable, « Lui envoyer » (SMS), Instagram (copie) / L'appeler,
     puis « Elle a dit oui » (nouveau rendez-vous), « Proposer à la suivante », « C’est non ». */
  const PROP = { i: -1 };
  const ajoutePropose = () => {
    document.querySelectorAll(".at-ecran .at-p").forEach((p, i) => {
      if (p.querySelector(".v9-prop")) return;
      const tx = p.querySelector(".at-tx"); if (!tx || !p.querySelector(".at-rv")) return;
      tx.insertAdjacentHTML("beforeend", `<button class="v9-prop" data-v9p="${i}">Proposer</button>`);
    });
  };
  new MutationObserver(() => requestAnimationFrame(ajoutePropose)).observe(E, { childList: true, subtree: true });
  const propose = i => {
    const L = [...document.querySelectorAll(".at-ecran .at-p")]; const p = L[i]; if (!p) { ferme(); dit && dit("Plus personne dans la liste"); return; }
    PROP.i = i;
    const nom = (p.querySelector(".at-tx b") || {}).textContent || "", presta = (p.querySelector(".at-tx span") || {}).textContent || "";
    const liens = [...p.querySelectorAll(".at-rv")].map(a => a.getAttribute("href"));
    const sms = liens.find(h => /^sms:/.test(h)), tel = liens.find(h => /^tel:/.test(h)), ig = liens.find(h => /ig\.me/.test(h));
    let msg = ""; if (sms) { const m = /body=(.*)$/.exec(sms); try { msg = m ? decodeURIComponent(m[1]) : ""; } catch (x) { msg = ""; } }
    const num = sms ? sms.replace(/^sms:/, "").split("?")[0] : "";
    PROP.num = num; PROP.ig = ig;
    ouvre(`<div class="v9-pr"><h3>Proposer la place à ${esc(nom)}</h3><p class="v9-pr-s">${esc(presta)}</p>`
      + `<label class="v9-pr-k">Ton message</label><textarea class="v9-pr-m" rows="5">${esc(msg)}</textarea>`
      + (num ? `<a class="v9-pr-env" data-v9pe href="sms:${esc(num)}?&body=${encodeURIComponent(msg)}">Lui envoyer</a>` : `<p class="v9-pr-s">Pas de numéro dans la fiche.</p>`)
      + `<div class="v9-pr-2">${ig ? `<button data-v9pa="ig">Instagram</button>` : ""}${tel ? `<a href="${esc(tel)}">L'appeler</a>` : ""}</div>`
      + `<div class="v9-pr-fin"><button class="oui" data-v9pa="oui">C’est oui : je note le rendez-vous</button>`
      + `<button data-v9pa="suiv">Proposer à la suivante</button><button data-v9pa="non">C’est non</button></div></div>`);
  };
  document.addEventListener("input", e => {
    if (!e.target.matches || !e.target.matches(".v9-pr-m")) return;
    const a = document.querySelector("[data-v9pe]"); if (a) a.href = `sms:${PROP.num}?&body=${encodeURIComponent(e.target.value)}`;
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-v9p],[data-v9pa]"); if (!b) return;
    if (b.dataset.v9p != null) { e.preventDefault(); e.stopPropagation(); propose(+b.dataset.v9p); return; }
    const a = b.dataset.v9pa; e.preventDefault(); e.stopPropagation();
    if (a === "ig") { const t = (document.querySelector(".v9-pr-m") || {}).value || "";
      try { navigator.clipboard.writeText(t); } catch (x) {}
      dit && dit("Message copié, colle-le dans Instagram"); if (PROP.ig) window.open(PROP.ig, "_blank", "noopener"); return; }
    if (a === "suiv") { propose(PROP.i + 1); return; }
    if (a === "non") { ferme(); return; }
    if (a === "oui") { ferme(); S.onglet = "ag"; rendu();
      setTimeout(() => { const n = E.querySelector('[data-a="nouveau"]'); if (n) n.click(); }, 80); }
  }, true);
  st.textContent += `
html.v9 .v9-prop{margin-top:8px;align-self:flex-start;height:32px;padding:0 16px;border-radius:16px;border:0;background:var(--n9-nuit,#1d2433);color:#fff;font:600 14px Jost,sans-serif}
html.v9 .v9-pr h3{font:700 22px LoginailTitre,Jost,sans-serif;margin:4px 34px 2px 0;line-height:1.15;white-space:normal!important;overflow:visible!important;text-overflow:clip!important;text-align:left}
html.v9 .v9-pr-s{color:#6b7280;margin:0 0 14px;font-size:15px}
html.v9 .v9-pr-k{display:block;font-size:13px;color:#6b7280;margin-bottom:6px}
html.v9 .v9-pr-m{width:100%;box-sizing:border-box;border:1px solid #e5e7eb;border-radius:14px;padding:12px;font:400 16px Jost,sans-serif;resize:vertical;background:#fff}
html.v9 .v9-pr-env{display:flex;align-items:center;justify-content:center;height:52px;margin:12px 0 10px;border-radius:26px;background:var(--n9-nuit,#1d2433);color:#fff;font:600 17px Jost,sans-serif;text-decoration:none}
html.v9 .v9-pr-2{display:flex;gap:10px}
html.v9 .v9-pr-2>*{flex:1;display:flex;align-items:center;justify-content:center;height:46px;border-radius:23px;border:1px solid #e5e7eb;background:#fff;color:inherit;font:500 16px Jost,sans-serif;text-decoration:none}
html.v9 .v9-pr-fin{display:flex;flex-direction:column;gap:8px;margin-top:18px;padding-top:14px;border-top:1px solid #eef0f3}
html.v9 .v9-pr-fin button{height:46px;border-radius:23px;border:0;background:#f3f4f6;color:inherit;font:500 16px Jost,sans-serif}
html.v9 .v9-pr-fin button.oui{background:#e7f6ec;color:#1c7a3e;font-weight:600}
`;

  /* ---------- 04/12 (Marie : « ajoute les ») : coins « à la Apple » (squircle) ----------
     Seulement sur les cartes, fenêtres et carrés arrondis ; les ronds et les pilules restent ronds.
     Un téléphone qui ne connaît pas corner-shape garde simplement l'arrondi normal. */
  st.textContent += `
@supports (corner-shape: squircle){
html.v9 body #E .vue :is(.liste,.v-prochain,.anh,.avg,.rl,.v-apercu,.cf,.v-cr,.v-maint,.blanche,.at-carte),
html.v9 #E :is(.v9-liste,.v9-ic,.v9-compte,.pro-carte,.cartes,.carte),
html.v9 #E .vue[data-p="ag"] .pap .pr, html.v9 body #E .vue label.cherche,
html.v9 #E .fc.v9-fc :is(.fi-noire,.fp-env,.fi-prdv,.sv-b,.dt-plus,.dt-l,.dt-ban), html.v9 #E .fc.v9-fc :is(.fp-env,.fi-prdv)>svg,
html.v9 #E .feuille, html.v9 .v9-pr-m, html.v9 #E .ep-menu, html.v9 #E .av-menu
{corner-shape:squircle}
}
html.v9 body #E .vue.jg-voisine{background:none!important}   /* 04/12 (Marie : « un trait blanc quand on passe dans les jours ») : la journée voisine reste transparente, comme avant */
/* 17/12 (D329, « le titre qui monte ») : la bande pleine sans verre du 04/12 est remplacée par la bande en verre de gestes-iphone.js */
html.v9 #E .vue[data-p="ag"] .pap{padding-top:10px!important}   /* 04/12 : la 1re heure (« 7 h ») n'est plus coupée en haut des heures */
`;
})();
