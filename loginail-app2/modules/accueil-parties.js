/* ===== 15/12 (D295, Marie : « on lit pas de suite ce que c'est » pour « prévus demain » / « fin de journée », puis « Oui, c'est bon ») =====
   L'ACCUEIL SE LIT DANS L'ORDRE DU TEMPS, EN PARTIES TITRÉES. Maquette qui fait foi : maquettes/accueil-moments-1512/index.html.
   1 · le haut : « LUNDI » petit au-dessus, « 14 décembre » en gros (la cloche et les ronds restent à droite)
   22/12 (Marie : « il faut qu'on le mette en premier et qu'ensuite on mette le 16 h 45, arrive dans 1 heure ») : « Aujourd'hui » passe TOUT EN HAUT, à la même place toute la journée
   2 · « Aujourd'hui » : « 4 clientes » (en journée « 2 sur 4 »), « à encaisser » (après encaissement « encaissés »), « tu finis » + la frise de la journée
   3 · « En ce moment » (seulement si une cliente est au salon) : point vert, nom, prestation, « encore 40 min », barre qui avance, heures dessous
   4 · « Ensuite » + « dans 1 h 10 » : l'heure en gros, la cliente, Appeler / Message (plus de rond « 15 h 24 »)
   5 · le soir (plus personne aujourd'hui) : « Journée finie » (bilan), puis « Demain » (ou le jour : « Jeudi ») avec sa 1re cliente et ses 3 chiffres
   6 · « À faire » : les cartes du bas (Bravo, Une place pour…, mois fermé, URSSAF) deviennent des lignes de la liste (icône carrée, titre, phrase, ›)
   24/12 (D509) : « Aujourd'hui » = le soleil à l'heure qu'il est ; ses 3 chiffres et sa frise sont dans la fenêtre qui s'ouvre
   Aucun trait jaune (D294). Couleurs de l'appli (--n9-…). Chargé EN DERNIER : il a le dernier mot sur l'Accueil (après rappel-sms.js, qui
   pose son propre dessin à DOMContentLoaded : on se pose après lui). Les touchers réutilisent ceux d'avant (data-rdv, data-href, data-pa, data-pl, data-v9…). */
(function () {
  if (typeof VUES === "undefined" || !VUES.acc) return;
  const p2 = n => String(n).padStart(2, "0");
  const hFr = d => d.getMinutes() ? `${d.getHours()} h ${p2(d.getMinutes())}` : `${d.getHours()} h`;
  const duree = mn => { mn = Math.max(0, Math.round(mn)); if (mn < 60) return mn + " min"; const h = Math.floor(mn / 60), m = mn % 60; return h + " h" + (m ? " " + p2(m) : ""); };
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const presta = t => String(t || "").replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase());
  const CHEV = '<svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const SV = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = { agenda: SV('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'), coche: SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cadenas: SV('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'), doc: SV('<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 13h5M10 16.5h5"/>'), story: SV('<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>') };

  /* ---------- les rendez-vous (comme vernis.js : S.rdv + S.tous, la fiche cliente remise depuis S.clientes) ---------- */
  /* 25/12 (Marie : « ta journée est à refaire ») : pendant la visite d'une nouvelle pro, une journée d'exemple (visite-camera.js) ; seulement montrée, jamais dans S ni enregistrée */
  const tous = () => { if (window.__journeeExemple) return window.__journeeExemple; const m = new Map(); (S.tous || []).forEach(r => m.set(r.id, r)); (S.rdv || []).forEach(r => m.set(r.id, r));
    return [...m.values()].map(r => r.clientes || !r.cliente_id ? r : Object.assign({}, r, { clientes: (S.clientes || []).find(c => c.id === r.cliente_id) || null })); };
  const duJour = (L, d) => L.filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), d) && !(window.__estVerrou && __estVerrou(r))).sort((a, b) => a.debut.localeCompare(b.debut));
  const ticket = r => { try { return typeof ticketDe === "function" ? ticketDe(r) : null; } catch (e) { return null; } };
  const horaires = d => { const HO = ((S.site && S.site.donnees && S.site.donnees.horaires) || ((typeof brouillon === "function" && brouillon()) || {}).horaires || [])[(d.getDay() + 6) % 7];
    const mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5); return HO && HO.d && HO.f ? { d: mn(HO.d), f: mn(HO.f) } : null; };
  const initiales = r => { const c = r.clientes || {}, p = String(c.prenom || "").replace(/^@+/, "").trim(), n = String(c.nom || "").trim();
    return ((p[0] || "") + (n[0] || "")).toUpperCase() || String(nomRdv(r) || "?").trim().slice(0, 1).toUpperCase(); };
  const sousCli = r => { const t = presta(titreRdv(r)), px = prixDe(r.prix); return [t, px != null ? euros(px).replace(" €", " €") : ""].filter(Boolean).join(", "); };

  /* les 3 chiffres d'un jour ; « 2 sur 4 » quand la journée est commencée ; « encaissés » dès qu'un ticket existe */
  function chiffres(L, now, bilan) {
    const venues = L.filter(r => r.statut !== "absente"), finies = L.filter(r => new Date(r.fin) <= now || r.statut === "fini" || r.statut === "absente").length;
    /* 23/12 (tour complet, G1) : le total d'un ticket CONTIENT déjà l'acompte payé en ligne (total = payé au salon + acompte).
       Avant, l'acompte était ajouté une 2e fois : l'Accueil disait 75 € quand « Ma caisse » disait 55 €. Même calcul partout : la somme des totaux. */
    const enc = venues.map(ticket).filter(Boolean).reduce((s, t) => s + (+t.total || 0), 0);
    const prevu = venues.reduce((s, r) => s + (prixDe(r.prix) || 0), 0);
    const deb = Math.min(...L.map(r => +new Date(r.debut))), fin = Math.max(...L.map(r => +new Date(r.fin)));
    const n = bilan ? `${venues.length}` : finies && finies < L.length ? `${finies} <small>sur ${L.length}</small>` : `${L.length}`;
    /* 20/12 (Marie : « mettre en haut Clientes, ensuite Encaissé et ensuite Fin de journée, et ensuite écrire les chiffres ») : le titre au-dessus, le chiffre dessous */
    const mot = (bilan ? venues.length : L.length) > 1 ? "Clientes" : "Cliente";
    const argent = enc > 0 ? [euros(Math.round(enc)), "Encaissé"] : [euros(Math.round(prevu)) || "0 €", "À encaisser"];
    const trois = bilan ? [duree((fin - deb) / 60000), "Travaillé"] : [hFr(new Date(fin)), "Fin de journée"];
    return `<div><span>${mot}</span><b>${n}</b></div><div><span>${argent[1]}</span><b>${esc(argent[0]).replace(" €", " €")}</b></div><div><span>${trois[1]}</span><b>${esc(trois[0])}</b></div>`;
  }

  /* 17/12 (D329, « le titre qui monte ») : la ligne utile sous « Jeudi 17 décembre » dans la bande du haut (gestes-iphone.js),
     les mêmes chiffres que la carte du jour : « 7 clientes, 280 € à encaisser » (ou « encaissés » dès qu'un ticket existe) */
  window.__ligneHautAcc = () => {
    const L = duJour(tous(), new Date()), venues = L.filter(r => r.statut !== "absente");
    if (!venues.length) return "Pas de cliente aujourd’hui";
    const enc = venues.map(ticket).filter(Boolean).reduce((s, t) => s + (+t.total || 0), 0);   /* 23/12 (G1) : l'acompte est déjà dans le total */
    const prevu = venues.reduce((s, r) => s + (prixDe(r.prix) || 0), 0);
    const argent = enc > 0 ? `${euros(Math.round(enc))} ${enc > 1 ? "encaissés" : "encaissé"}` : prevu > 0 ? `${euros(Math.round(prevu))} à encaisser` : "";
    return `${venues.length} ${venues.length > 1 ? "clientes" : "cliente"}` + (argent ? ", " + argent : "");
  };

  /* 17/12 (D333) : « Voir dans le Planning » (le toucher d'avant des cartes) et le titre d'un autre jour (« Demain », « Jeudi »…), partagés avec la fenêtre du récap (accueil-recap.js) */
  const versPlanning = d => window.__agOuvre(d);   /* 24/12 : agenda-vues.js, la bonne semaine du premier coup */
  const titreJour = (d, now) => { const demain = memeJour(d, plusJours(minuit(now), 1)), dans = Math.round((minuit(d) - minuit(now)) / 864e5);
    return demain ? "Demain" : dans < 7 ? JOURS[(d.getDay() + 6) % 7] : `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()}`; };
  window.__apAide = { chiffres, frise, tous, duJour, ticket, initiales, presta, hFr, duree, minuit, versPlanning, titreJour, JL };

  /* la frise de la journée : passés grisés, en cours plein, à venir ciel ; un trait « maintenant » */
  function frise(L, now) {
    const j = minuit(now), H = horaires(now), mnDe = d => (new Date(d) - j) / 60000;
    let a = Math.min(H ? H.d : 1440, ...L.map(r => mnDe(r.debut))), b = Math.max(H ? H.f : 0, ...L.map(r => mnDe(r.fin)));
    a = Math.floor(a / 60) * 60; b = Math.ceil(b / 60) * 60; if (b - a < 120) b = a + 120;
    const pc = m => ((m - a) / (b - a) * 100).toFixed(2), n = (b - a) / 60;
    const blocs = L.map(r => { const d = mnDe(r.debut), f = mnDe(r.fin), cls = new Date(r.fin) <= now || r.statut === "fini" ? "fait" : new Date(r.debut) <= now ? "la" : "";
      return `<i class="${cls}" style="left:${pc(d)}%;width:calc(${pc(f) - pc(d)}% - 2px)"></i>`; }).join("");
    const nm = mnDe(now), mt = nm >= a && nm <= b ? `<span class="ap-now" style="left:${pc(nm)}%"></span>` : "";
    const heures = [0, 1, 2, 3].map(i => a / 60 + Math.round(i * n / 3)).filter((h, i, t) => t.indexOf(h) === i)
      .map((h, i, t) => `<span style="left:${pc(h * 60)}%"${i === 0 ? ' class="g"' : i === t.length - 1 ? ' class="d"' : ""}>${h} h</span>`).join("");
    return `<div class="ap-frise" aria-hidden="true">${blocs}${mt}</div><div class="ap-heures" aria-hidden="true">${heures}</div>`;
  }

  const boutons = r => { const tel = String((r.clientes && r.clientes.telephone) || "").replace(/\s/g, "");
    return tel ? `<div class="ap-btns"><button class="ap-btn" data-href="tel:${esc(tel)}">Appeler</button><button class="ap-btn plein" data-href="sms:${esc(tel)}">Message</button></div>` : ""; };
  const cliente = r => `<div class="ap-cli"><span class="ap-av">${esc(initiales(r))}</span><div><b>${esc(nomRdv(r))}</b><small>${esc(sousCli(r))}</small></div></div>`;
  const sec = (t, d) => `<div class="ap-sec"><h2>${t}</h2>${d ? `<span>${d}</span>` : ""}</div>`;

  /* ---------- 16/12 (Marie : « en haut à droite, un tout petit réveil… avec écrit comme un minuteur ; la cliente, elle arrive dans le temps »,
     puis « arrive dans, il faut le laisser… le rond, il sert à rien ») ----------
     « Ensuite » : en face du « 14 h 30 », à droite : « arrive dans » puis le temps en gros (« 40 min », « 1 h 10 »). Le « dans 1 h 10 » du titre est enlevé.
     Mis à jour toutes les 30 s ; quand le temps change, le nouveau chiffre monte doucement à sa place (comme un minuteur).
     Petit réveil devant « arrive dans » (Marie : « j'aime bien le délire du réveil »). Le temps reste FIN et discret (Marie : « plus élégant, plus fin…
     là c'est trop gros, il y a deux horaires grosses qu'on regarde ») : seul le « 14 h 30 » est en gros. */
  const resteMin = (d, now) => Math.max(1, Math.ceil((d - now) / 60000));
  const hm = mn => mn < 60 ? mn + " min" : Math.floor(mn / 60) + " h" + (mn % 60 ? " " + p2(mn % 60) : "");
  const REVEIL = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.3 1.6M3.8 6.6l3-2.8M20.2 6.6l-3-2.8M7 19.6l-1.6 1.8M17 19.6l1.6 1.8"/></svg>';
  const minuteur = (d, now) => { const mn = resteMin(d, now);
    return `<span class="ap-min" data-t="${+d}" data-mn="${mn}" role="timer" aria-label="arrive dans ${duree(mn)}"><small>${REVEIL}arrive dans</small><b>${hm(mn)}</b></span>`; };
  setInterval(() => { const now = new Date(), doux = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("#E .ap-min[data-t]").forEach(m => { const mn = resteMin(new Date(+m.dataset.t), now); if (m.dataset.mn === String(mn)) return;
      const b = m.querySelector("b"); b.textContent = hm(mn); m.dataset.mn = mn; m.setAttribute("aria-label", "arrive dans " + duree(mn));
      if (b.animate) b.animate(doux ? [{ transform: "translateY(45%)", opacity: 0 }, { transform: "none", opacity: 1 }] : [{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1)" }); }); }, 30000);

  /* ---------- les parties, de haut en bas ---------- */
  function parties(now) {
    const T = tous(), auj = duJour(T, now);
    const ici = auj.find(r => new Date(r.debut) <= now && new Date(r.fin) > now && r.statut === "prevu");
    const proch = auj.find(r => r !== ici && new Date(r.debut) > now && r.statut === "prevu");
    const reste = auj.some(r => new Date(r.fin) > now && r.statut === "prevu");
    const jourD = d => d.toISOString();
    let h = "", autreJour = false;
    if (reste) {   /* 22/12 (Marie) : la journée d'abord, puis la cliente au salon et la suivante */
      /* 24/12 (D509, Marie : « un peu dans le même délire de la journée de demain ») : le soleil de « Demain », à l'heure qu'il est (demain-soleil.js) ; toucher la carte ouvre
         sa journée : les 3 chiffres et le trait bleu, puis « Heure par heure » (accueil-recap.js). Sans l'un des deux, la carte d'avant, qui ouvre le Planning. */
      let sol = ""; try { sol = window.__demainSoleil && window.__apRecap ? __demainSoleil(auj, now, true) : ""; } catch (e) { console.error(e); }
      h += sec("Aujourd’hui") + (sol ? `<div class="ap-carte ap-tap" data-ap-jour="${jourD(minuit(now))}" data-ap-recap="jour" data-ap-d="${jourD(minuit(now))}" role="button" tabindex="0" aria-label="Voir ma journée heure par heure">${sol}</div>` : `<div class="ap-carte ap-tap" data-ap-jour="${jourD(minuit(now))}" role="button" aria-label="Voir aujourd’hui dans le planning"><div class="ap-res">${chiffres(auj, now)}</div>${frise(auj, now)}</div>`);
    }
    if (ici) { const d = new Date(ici.debut), f = new Date(ici.fin), p = Math.max(0, Math.min(1, (now - d) / Math.max(60000, f - d)));
      h += sec("En ce moment") + `<div class="ap-carte ap-tap" data-rdv="${esc(ici.id)}"><div class="ap-live"><span class="ap-point" aria-hidden="true"></span><div class="ap-qui"><b>${esc(nomRdv(ici))}</b><small>${esc(presta(titreRdv(ici)))}</small></div><div class="ap-reste">encore<br><b>${duree((f - now) / 60000)}</b></div></div>
        <div class="ap-barre" role="progressbar" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${(p * 100).toFixed(1)}%"></i></div><div class="ap-h2"><span>${hFr(d)}</span><span>${hFr(f)}</span></div></div>`; }
    if (proch) { const d = new Date(proch.debut);
      h += sec("Ensuite") + `<div class="ap-carte ap-tap" data-rdv="${esc(proch.id)}"><div class="ap-quand ap-quand-min"><span class="ap-h">${hFr(d)}</span>${minuteur(d, now)}</div>${cliente(proch)}${boutons(proch)}</div>`; }
    if (!reste) {
      if (auj.length) { const soir = now.getHours() >= 17;
        h += `<div class="ap-carte ap-tap ap-fini-c" data-ap-recap="fini" data-ap-d="${jourD(minuit(now))}" role="button" tabindex="0" aria-label="Voir le bilan de ma journée"><div class="ap-fini"><span class="ap-coche" aria-hidden="true">${IC.coche.replace('width="18" height="18"', 'width="22" height="22"').replace('stroke-width="1.8"', 'stroke-width="2.4"')}</span><div><b>Journée finie</b><small>${soir ? "Bonne soirée" : "Plus de cliente aujourd’hui"}</small></div><span class="ap-vers" aria-hidden="true">${CHEV}</span></div><div class="ap-res">${chiffres(auj, now, true)}</div></div>`; }
      else { const ferme = !horaires(now) && ((S.site && S.site.donnees && S.site.donnees.horaires) || []).length > 0; h += sec("Aujourd’hui") + `<div class="ap-carte ap-vide">${ferme ? "<b>Salon fermé aujourd’hui</b><small>Profite de ta journée</small>" : "<b>Pas de cliente aujourd’hui</b><small>Une cliente appelle ? Note-la ici.</small>"}<button class="ap-btn plein ap-ajout" data-a="nouveau">Ajouter un rendez-vous</button></div>`; }
      /* la prochaine cliente, un autre jour : « Demain » (ou « Jeudi ») */
      const fut = T.filter(r => r.cliente_id && r.statut === "prevu" && new Date(r.debut) > now && !memeJour(new Date(r.debut), now)).sort((a, b) => a.debut.localeCompare(b.debut))[0];
      autreJour = true;
      /* 24/12 (Marie : « si vendredi je bosse pas, ne me mets pas la journée de samedi ») : demain est un jour de repos → sa carte à lui (demain-repos.js), jamais la journée d'après */
      let repos = ""; try { repos = window.__demainRepos ? __demainRepos(now, sec) : ""; } catch (e) { console.error(e); }
      if (repos) h += repos; else
      if (fut) { const d = new Date(fut.debut), L = duJour(T, d), dm = plusJours(minuit(now), 1), demain = memeJour(d, dm);
        const dans = Math.round((minuit(d) - minuit(now)) / 864e5);
        const titre = titreJour(d, now);
        const droite = demain ? `${JL[d.getDay()]} ${d.getDate()}` : dans < 7 ? `${d.getDate()} ${MOIS[d.getMonth()]}` : `dans ${dans} jours`;
        /* 17/12 (D333) : toucher la carte ouvre « Heure par heure » (accueil-recap.js) ; elle garde data-rdv pour la note de la cliente (notes.js) mais n'ouvre plus sa fiche (la fiche : toucher sa ligne dans le récap) ; le trait des 3 chiffres ne mène plus au Planning */
        /* 22/12 (D424, Marie : « Le soleil ») : toute la journée sur un arc (demain-soleil.js) ; sans lui, la carte d'avant (1re cliente, Appeler / Message, 3 chiffres) */
        let soleil = ""; try { soleil = window.__demainSoleil ? __demainSoleil(L, d) : ""; } catch (e) { console.error(e); }
        h += sec(titre, droite) + `<div class="ap-carte ap-tap" data-rdv="${esc(fut.id)}" data-ap-recap="demain" data-ap-d="${jourD(minuit(d))}" role="button" tabindex="0" aria-label="Voir la journée : ${esc(titre)}">${soleil || `<div class="ap-quand"><span class="ap-h">${hFr(d)}</span><span class="ap-d">${L.length > 1 ? "ta première cliente" : "ta cliente"}</span><span class="ap-vers" aria-hidden="true">${CHEV}</span></div>${cliente(fut)}${boutons(fut)}
          <div class="ap-res ap-trait">${chiffres(L, now)}</div>`}</div>`; }
    }
    /* app2.js (chargeVisites) redessine l'Accueil quand S.tous arrive, si la carte dépend d'un autre jour : on lui laisse le repère qu'il cherche */
    if (autreJour) h += '<i class="v-prochain v-demain" style="display:none!important"></i>';
    return { html: `<div class="ap">${h}</div>`, autreJour };
  }

  /* ---------- une carte du bas → une ligne de « À faire » ---------- */
  const ligne = (o) => `<div class="v9-r ap-l"${o.x ? " data-v9x" : ""}><div class="v9-av"${o.attr || ""} role="button" tabindex="0"><span class="v9-ic">${o.ic}</span><div class="v9-tx"><b>${o.t}</b>${o.s ? `<span>${o.s}</span>` : ""}</div>${o.lien || ""}<span class="v9-chev">${CHEV}</span></div>${o.x ? `<button class="v9-enl" data-v9="enlever">Enlever</button>${o.x}` : ""}</div>`;
  const txt = (el, s) => { const x = el && el.querySelector(s); return x ? x.textContent.replace(/\s+/g, " ").trim() : ""; };
  const attrs = (el, garde) => [...el.attributes].filter(a => garde.test(a.name)).map(a => ` ${a.name}="${esc(a.value)}"`).join("");
  function versLignes(f) {
    const L = [];
    /* « Tu as une place pour Sarah » (place-attente.js) : toucher = le SMS ; glisser = « Pas cette fois » */
    f.querySelectorAll(".pl-c.pa-c").forEach(c => { const b = c.querySelector(".pl-b"), non = c.querySelector(".pl-non");
      const q = txt(c, ".q").replace(/ h 00\b/, " h").replace(/(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) à/, "$1 à"), t = txt(c, ":scope>b").replace(/^Tu as une place/, "Une place");
      L.push(ligne({ ic: IC.agenda, t: esc(t), s: esc(q ? q + ", propose-lui" : "Propose-lui"), lien: b ? `<a class="ap-couvre" href="${esc(b.getAttribute("href"))}"${attrs(b, /^data-/)} aria-label="Lui proposer par SMS"></a>` : "",
        x: non ? `<button class="v9-cache"${attrs(non, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Une place s'est libérée » (place-liberee.js) : toucher = partager en story ; « Ton site pour Noël » (choisir-look.js, cl-fe) passe aussi ici : sa phrase seule */
    f.querySelectorAll(".pl-c").forEach(c => { const b = c.querySelector(".pl-b"), non = c.querySelector(".pl-non");
      L.push(ligne({ ic: IC.story, t: esc(txt(c, ":scope>b") || "Une place s’est libérée"), s: esc(c.classList.contains("cl-fe") ? txt(c, ".q") : [txt(c, ".q"), "partage-la en story"].filter(Boolean).join(", ")), attr: b ? attrs(b, /^data-/) : "",
        x: non ? `<button class="v9-cache"${attrs(non, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Bravo ! » (premiers-pas.js) : glisser = l'enlever (sa croix) */
    f.querySelectorAll(".pp-bravo").forEach(c => { const x = c.querySelector(".pp-x");
      L.push(ligne({ ic: IC.coche, t: "Bravo !", s: "Ta clientèle, ton planning et ton site sont prêts", attr: x ? ' data-ap-x="1"' : "",
        x: x ? `<button class="v9-cache"${attrs(x, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Janvier est fermé sur ton site » (mes-reservations.js), URSSAF (urssaf.js) */
    f.querySelectorAll(".urs-w").forEach(w => { const b = w.querySelector(".urs"), x = w.querySelector(".urs-x"); if (!b) return;
      L.push(ligne({ ic: w.classList.contains("mr-acc") ? IC.cadenas : IC.doc, t: esc(txt(b, ".t b") || txt(b, "b")), s: esc(txt(b, ".t small") || txt(b, "small")), attr: attrs(b, /^data-/),
        x: x ? `<button class="v9-cache"${attrs(x, /^data-/)} hidden></button>` : "" })); w.remove(); });
    return L;
  }

  /* ---------- l'Accueil ---------- */
  function refait(h) {
    const f = document.createElement("div"); f.innerHTML = h;
    const haut = f.querySelector(".v-haut"); if (!haut || !S.user) return h;
    const now = new Date();
    /* 1 · le haut : « LUNDI » petit, « 14 décembre » en gros ; l'espace garde « Lundi 14 décembre » pour la bande du haut (gestes-iphone.js) */
    const h1 = haut.querySelector(".tete h1");
    if (h1 && !h1.querySelector(".ap-k")) h1.innerHTML = `<small class="ap-k">${JOURS[(now.getDay() + 6) % 7]} </small><em>${now.getDate()} ${MOIS[now.getMonth()]}</em>`;
    /* l'ancien dessin s'en va : carte « Prochain rendez-vous », chiffres, « En ce moment au salon » */
    f.querySelectorAll(".v-prochain, .v-chiffres, .fa-maint, .v-maint").forEach(x => x.remove());
    const P = parties(now);
    haut.insertAdjacentHTML("afterend", P.html);
    const ap = f.querySelector(".ap");
    /* le rappel SMS pas parti (rappel-sms.js) : à la fin des parties, donc sous « Ensuite » et AVANT « En attente » (attente-accueil.js l'ajoute après) ; 23/12 : avant, sous « En attente » */
    f.querySelectorAll(".rs-liste").forEach(x => ap.appendChild(x));
    /* 6 · « À faire » : après les parties ; les cartes du bas deviennent des lignes */
    const lignes = versLignes(f);
    let liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)"), titre = liste && liste.previousElementSibling && liste.previousElementSibling.classList.contains("v9-h2") ? liste.previousElementSibling : null;
    if (!liste && lignes.length) { ap.insertAdjacentHTML("afterend", '<div class="v9-h2">À faire <small></small></div><div class="v9-liste" data-v9-glisse></div>'); liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)"); titre = liste.previousElementSibling; }
    if (liste) { liste.insertAdjacentHTML("beforeend", lignes.join(""));
      if (titre) ap.after(titre); (titre || ap).after(liste);
      const sm = titre && titre.querySelector("small"); if (sm) sm.textContent = liste.querySelectorAll(".v9-r").length; }
    /* le soir : la partie « Demain » est déjà en haut ; l'ancienne ligne « Demain » des raccourcis s'en va
       20/12 (Marie : « en dessous de ce carré-là, tu mets un autre carré avec le numéro de Anissa, mais tu réécris pas demain ») : les lignes « Le numéro de … »
       (v9.js, clientes de ce jour-là sans numéro) montent en carré JUSTE SOUS la carte du jour ; avant, elles restaient plus bas sous un 2e titre « Demain ».
       Seulement si c'est bien le même jour que la carte ; sinon rien ne bouge (comme avant). */
    /* 23/12 (Marie : « faut que ça soit pas un « demain » mais plutôt un truc à part […] après le « ensuite » et avant le en attente […] quand y a pas de num c'est important ») :
       dans la journée, le carré foncé sort de la liste « Demain » du bas : seul, sans titre, sous « Ensuite » et avant « En attente » ; le jour passe dans sa phrase (« Demain à 14 h, … »). Le soir : sous la carte du jour, comme avant. */
    f.querySelectorAll('.v9-av[data-v9="demain"]').forEach(a => { const l = a.closest(".v9-liste"); if (!l) return;
      const t = l.previousElementSibling, carte = ap.querySelector('.ap-carte[data-ap-recap="demain"]'), num = [...l.querySelectorAll(".v9-av[data-num-cli]")].map(x => x.closest(".v9-r")).filter(Boolean);
      if (num.length) { const c = document.createElement("div"), j = a.dataset.d ? new Date(a.dataset.d) : null; c.className = "v9-liste ap-num"; num.forEach(x => c.appendChild(x));
        if (P.autreJour && carte && j && carte.dataset.apD && memeJour(j, new Date(carte.dataset.apD))) carte.after(c);
        else { c.classList.add("ap-num-seul"); if (j) c.querySelectorAll(".v9-tx span").forEach(x => { x.textContent = `${memeJour(j, plusJours(minuit(now), 1)) ? "Demain" : JOURS[(j.getDay() + 6) % 7]} à ${x.textContent}`; }); ap.appendChild(c); } }
      if (P.autreJour) a.closest(".v9-r").remove(); if (!l.querySelector(".v9-r")) { if (t && t.classList.contains("v9-h2")) t.remove(); l.remove(); } });
    return f.innerHTML;
  }

  const pose = () => { if (pose.fait) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); try { return refait(h); } catch (e) { console.error(e); return h; } }; };
  /* rappel-sms.js se pose à DOMContentLoaded : on se pose juste après lui (les écouteurs passent dans l'ordre) */
  if (window.__dcl) pose(); else document.addEventListener("DOMContentLoaded", pose);

  /* ---------- les touchers ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#E [data-ap-jour]:not([data-ap-recap])"); if (!b) return;
    const dedans = e.target.closest("button,a,[data-href],[data-rdv]"); if (dedans && b.contains(dedans) && dedans !== b) return;   /* un bouton dans la carte garde son toucher */
    e.stopPropagation(); versPlanning(new Date(b.dataset.apJour));
  }, true);
  /* 17/12 (D333) : la carte « Journée finie » ouvre « Le chiffre d'abord », la carte « Demain » ouvre « Heure par heure » (accueil-recap.js).
     « Appeler » / « Message » (boutons) et la note de la cliente gardent leur toucher. Sans la fenêtre : « Journée finie » ouvre le Planning, « Demain » la fiche. */
  const recap = (e, b) => { const dedans = e.target.closest && e.target.closest("button,a,[data-href],[data-nt]"); if (dedans && b.contains(dedans) && dedans !== b) return false;
    if (!window.__apRecap) { if (b.dataset.apRecap === "fini") { e.stopPropagation(); versPlanning(new Date(b.dataset.apD)); } return false; }
    e.stopPropagation(); e.preventDefault(); window.__apRecap.ouvre(b.dataset.apRecap, new Date(b.dataset.apD), b); return true; };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("#E [data-ap-recap]"); if (b) recap(e, b); }, true);
  document.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const b = e.target.closest && e.target.closest("#E [data-ap-recap]"); if (b && e.target === b) recap(e, b); }, true);
  /* « Bravo ! » : toucher la ligne l'enlève aussi (rien d'autre à ouvrir) */
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest('#E .v9-av[data-ap-x]'); if (!a || a.closest(".v9-r.ouvre")) return;
    const r = a.closest(".v9-r"), en = r && r.querySelector(".v9-enl"); if (en) { e.stopPropagation(); en.click(); } }, true);

  /* ---------- le dessin : la maquette (General Sans = LoginailTitre, grossie de 120 % : 26,67 px ici = 32 px) ---------- */
  /* 18/12 (Marie : « Ta journée… on a changé, il faut que tu le recodes ») : les mêmes styles servent aussi à la fausse page Accueil de la visite (visite.js) */
  /* 24/12 (D509) : les 3 chiffres et le trait bleu, à part : la fenêtre « Aujourd'hui » (accueil-recap.js) porte exactement le même habit */
  const RES = A => `${A} .ap-res{display:grid;grid-template-columns:repeat(3,1fr)}
${A} .ap-res>div{min-width:0}
${A} .ap-res>div+div{border-left:1px solid var(--n9-trait);padding-left:14px}
${A} .ap-res b{display:block;font:700 16.67px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit);white-space:nowrap}
${A} .ap-res b small{font:500 15px Jost,sans-serif;letter-spacing:0;color:var(--n9-gris)}
${A} .ap-res span{display:block;font:400 13px/1.25 Jost,sans-serif;color:var(--n9-gris);margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${A} .ap-res.ap-trait{margin-top:16px;padding-top:14px;border-top:1px solid var(--n9-trait)}
${A} .ap-frise{position:relative;height:30px;border-radius:9px;background:var(--n9-past);margin:14px 0 6px}
${A} .ap-frise i{position:absolute;top:4px;bottom:4px;border-radius:6px;background:var(--n9-ciel);min-width:4px}
${A} .ap-frise i.fait{background:var(--n9-nuit);opacity:.35}
${A} .ap-frise i.la{background:var(--n9-nuit)}
${A} .ap-now{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:var(--n9-nuit);border-radius:1px}
${A} .ap-now::before{content:"";position:absolute;top:-4px;left:-3px;width:8px;height:8px;border-radius:50%;background:var(--n9-nuit)}
${A} .ap-heures{position:relative;height:15px;font:400 12px/15px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-heures span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
${A} .ap-heures span.g{transform:none}${A} .ap-heures span.d{transform:translateX(-100%)}
@media (max-width:359px){${A} .ap-res>div+div{padding-left:10px}${A} .ap-res b{font-size:15px}${A} .ap-res span{font-size:12.5px}${A} .ap-res{grid-template-columns:auto auto 1fr;column-gap:10px}}
`;
  const CSS = A => `
${A} .v-haut .tete h1 .ap-k{display:block;font:500 13px/1.3 Jost,sans-serif!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:var(--n9-gris)!important;-webkit-text-fill-color:currentColor;margin-bottom:2px}
${A} .v-haut .tete h1 em{font:700 26.67px/1.1 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.025em!important}
/* 16/12 (Marie : « 16 décembre toujours aligné avec Clientèle, Mon site, Réglages et le mois du Planning ») : « MERCREDI » remonte à côté des ronds du haut, le gros « 16 décembre » tombe sur la même ligne que les autres titres */
html.v9 body #E#E#E#E .vue[data-p="acc"] .v-haut .tete>div>h1{margin-top:-22px!important}
${A} .ap{color:var(--n9-nuit)}
${A} .ap-sec{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:22px 4px 10px}
${A} .ap>.ap-sec:first-child{margin-top:26px}${A} .ap>.ap-fini-c:first-child{margin-top:22px}
${A} .ap-sec h2{margin:0;font:700 15px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:var(--n9-nuit)}
${A} .ap-sec span{font:400 14px Jost,sans-serif;color:var(--n9-gris);white-space:nowrap}
${A} .ap-carte{background:#fff;border-radius:24px;padding:18px;box-shadow:0 1px 0 var(--n9-trait),0 14px 34px -26px rgba(28,43,75,.35);transition:transform .45s cubic-bezier(.2,.9,.3,1)}
${A} .ap-tap{cursor:pointer;-webkit-tap-highlight-color:transparent}
${A} .ap-tap:active:not(:has(.ap-btn:active,[data-ap-jour]:active)){transform:scale(.98);transition:transform .1s ease-out}
${A} .ap-live{display:flex;gap:12px;align-items:center}
${A} .ap-point{width:10px;height:10px;border-radius:50%;background:#3E8E63;box-shadow:0 0 0 5px rgba(62,142,99,.14);flex:none;margin:0 4px}
${A} .ap-qui{flex:1;min-width:0}
${A} .ap-qui b,${A} .ap-cli b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${A} .ap-qui small,${A} .ap-cli small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-reste{text-align:right;font:400 13px/1.25 Jost,sans-serif;color:var(--n9-gris);white-space:nowrap}
${A} .ap-reste b{font:700 13.75px/1.1 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-barre{height:6px;border-radius:3px;background:var(--n9-past);margin-top:14px;overflow:hidden}
${A} .ap-barre i{display:block;height:100%;background:var(--n9-nuit);border-radius:3px}
${A} .ap-h2{display:flex;justify-content:space-between;font:400 12px Jost,sans-serif;color:var(--n9-gris);margin-top:5px}
${A} .ap-quand{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
${A} .ap-h{font:700 33.33px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:var(--n9-nuit);white-space:nowrap}
${A} .ap-d{font:400 15px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-cli{display:flex;align-items:center;gap:12px;margin:14px 0 16px}
${A} .ap-cli>div{min-width:0}
${A} .ap-carte .ap-cli:last-child{margin-bottom:0}
${A} .ap-av{width:44px;height:44px;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);display:grid;place-items:center;font:500 15px Jost,sans-serif;flex:none}
${A} .ap-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${A} .ap-btn{height:48px;border-radius:24px;border:0;background:var(--n9-past);color:var(--n9-nuit);font:500 16px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.3,1)}
${A} .ap-btn.plein{background:var(--n9-nuit);color:#fff}
${A} .ap-btn:active{transform:scale(.97);transition:transform .1s ease-out}
${RES(A)}/* 20/12 : « Le numéro de … » en carré juste sous la carte du jour : même arrondi et même ombre que la carte, 10 px d'écart (comme entre un titre et sa carte) */
${A} .ap .ap-num{margin-top:10px;border-radius:24px!important;box-shadow:0 1px 0 var(--n9-trait),0 14px 34px -26px rgba(28,43,75,.35)!important}
${A} .ap .ap-num.ap-num-seul,${A} .ap>.rs-liste{margin-top:22px}${A} .ap .ap-num-seul .v9-tx span{text-wrap:balance}
/* la ligne s'aligne sur le dedans de la carte du dessus (18 px ; 16 px sur les petits écrans, comme la carte) : l'icône sous le rond de la cliente, « Ajouter » au bord des chiffres */
@media (min-width:360px){${A} .ap .ap-num .v9-av{padding-left:18px;padding-right:18px}${A} .ap .ap-num .v9-r+.v9-r .v9-av::before{left:66px}}
/* 22/12 (D418, Marie : « quand il manque un numéro, c'est important […] le mettre en foncé », puis « A, le carré foncé ») : « Le numéro de … » en foncé (la couleur foncée de l'appli choisie), « Ajouter » en blanc ; pareil dans la journée, quand la ligne est dans la liste « Demain » */
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli]),html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli])>.v9-av{background:var(--n9-nuit)!important}
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli]) .v9-tx b{color:#fff!important}
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli]) .v9-tx span{color:rgba(255,255,255,.82)!important}
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli]) .v9-ic{background:rgba(255,255,255,.16)!important;color:#fff!important}
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli]) .v9-agir{background:#fff!important;color:var(--n9-nuit)!important}
html.v9 body #E#E#E .v9-r:has(>.v9-av[data-num-cli])+.v9-r:has(>.v9-av[data-num-cli])>.v9-av::before{border-top-color:rgba(255,255,255,.22)!important}
/* 17/12 (D333) : le petit chevron › qui dit « touche-moi » à droite du titre de la carte (gris très clair) */
${A} .ap-vers{margin-left:auto;align-self:center;flex:none;display:flex;align-items:center;color:#B7C0CD}
${A} .ap-fini{display:flex;align-items:center;gap:12px;margin-bottom:16px}
${A} .ap-coche{width:44px;height:44px;border-radius:50%;background:var(--n9-nuit);color:#fff;display:grid;place-items:center;flex:none}
${A} .ap-fini b{display:block;font:700 15.83px/1.15 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-fini small{font:400 14px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-vide b{display:block;font:700 15.83px/1.2 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-vide small{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris);margin:4px 0 16px}
${A} .ap-vide .ap-ajout{width:100%}
/* les autres titres de l'Accueil (« À faire », « À revoir bientôt », « Raccourcis ») : la même écriture que les parties (la maquette) */
html.v9 body #E .vue[data-p="acc"] :is(.v9-h2,.rv2-k b){font:700 15px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.015em!important;margin:26px 4px 10px!important}
html.v9 body #E .vue[data-p="acc"] :is(.v9-h2,.rv2-k) small{font:400 14px Jost,sans-serif!important;letter-spacing:0!important;color:var(--n9-gris)}
/* « À faire » : l'icône dans un carré ciel clair, la flèche à droite */
${A} .ap-l .v9-av{position:relative}
${A} .ap-l .v9-ic{border-radius:10px!important;background:var(--n9-past)!important;color:var(--n9-bleu)!important}   /* 17/12 (Marie : « la couleur, c'est pas la même ») : même bleu que les autres lignes de « À faire » (v9.js), plus le --n9-nuit plus foncé */
${A} .ap-couvre{position:absolute;inset:0;z-index:1;border-radius:inherit;-webkit-tap-highlight-color:transparent}
${A} .ap-tap,${A} .ap-btn,${A} .ap-l .v9-av{touch-action:manipulation}
/* « Tu veux changer la couleur de ton appli ? » : on peut toujours descendre jusqu'à la dernière ligne au-dessus de la bulle */
html body #E:has(>.c1-bulle) .vue[data-p="acc"]::after{content:"";display:block;height:84px}
@media (max-width:359px){${A} .ap-carte{padding:16px}${A} .ap-h{font-size:30px}${A} .ap-btn{font-size:15px}}
${A} .ap-quand-min{align-items:center;flex-wrap:nowrap}
${A} .ap-min{margin-left:auto;flex:none;display:flex;flex-direction:column;align-items:flex-end;text-align:right;white-space:nowrap;color:var(--n9-nuit)}
${A} .ap-min small{display:flex;align-items:center;gap:5px;font:400 13.5px/1.2 Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-min small svg{flex:none;width:14px;height:14px;color:var(--n9-gris);margin-top:-1px}
${A} .ap-min b{display:block;margin-top:2px;font:500 16.5px/1.2 Jost,sans-serif;letter-spacing:.005em;color:var(--n9-nuit);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){${A} .ap-carte,${A} .ap-btn{transition:none!important}${A} .ap-tap:active,${A} .ap-btn:active{transform:none!important;opacity:.85}}
`;
  const st = document.createElement("style"); st.id = "accueil-parties-css";
  st.textContent = CSS('html body #E .vue[data-p="acc"]') + CSS('html body #E .vis .vz-page[data-p="acc"]') + RES('html body #E .ar-jour');
  document.head.appendChild(st);
})();
