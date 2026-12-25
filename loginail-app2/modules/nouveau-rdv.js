/* ===== 06/12 (Marie, D222 + D223 : « Ouais, je valide ») · UNE SEULE FICHE « NOUVEAU RENDEZ-VOUS » =====
   Maquettes qui font foi : site/idees/fiche-rdv-0612/sans-glisser.html (la fiche entière) et prestations.html, version A « Grille » (D223).
   Le « + » (partout : Planning, Accueil…) ET « Nouveau rendez-vous » du petit menu d'une heure touchée (Bloquer / Partager restent)
   ouvrent CETTE fiche. Ordre : la cliente → la prestation → le jour → l'heure.
   · Cliente : « Tape son prénom » (liste trouvée + « Nouvelle cliente « … » ») ; sans rien tapé : rien dessous (24/12 : « Devraient revenir »
     enlevé par Marie, pour que rien ne bouge entre Cliente et Perso). Choisie → une ligne (rond + nom + « devrait revenir vers le … ») + « Changer ».
   · Prestation : grille 2 colonnes, rien de choisi d'avance sauf son habituelle (« habituelle »). Choisie → la grille se range :
     « Prestation : Remplissage », « 1 h 15 · 45 € » + « Changer » (ni cadre ni logo) ; les petits plus en 3 cases dessous.
     D223 : 1 prestation → choisie toute seule, pas de « Changer » ; 2 à 6 → toutes (nombre impair : la dernière sur toute la largeur) ;
     plus de 6 → les 5 les plus faites (3 derniers mois) + « Autres prestations » : touchée, les autres s'ajoutent DANS la grille, sur place
     (Marie, 06/12, D231 : « il faut pas que ça s'ouvre dans une autre page, ça fait des clics pour rien » ; remplace « Voir les N → » et sa page à part).
   · Jour : « Autre date » en 1re case, puis lun. → sam. ; flèches ‹ › ; glisser le doigt sur les jours = semaine suivante / d'avant
     (suit le doigt, résiste vers le passé) ; sous chaque jour, dans combien de temps il tombe (« demain », « 5 jours », « 3 sem. ») / « complet » ; la semaine de son retour s'affiche seule, son jour marqué « retour ».
   · Heure : toute la journée en grille de 4, libres en vert (heures collées aux rendez-vous, comme « Mes dispos »), déjà prises en bleu avec le prénom ;
     « Une autre heure » = toutes les heures possibles au quart d'heure.
   · Depuis une heure touchée : « lun. 7 déc. à 15 h 30 · l'heure que tu as touchée » + « Changer ».
   · Bouton du bas : « Choisis la fiche / la prestation / le jour / l'heure », puis « Noter le rendez-vous » + le résumé. Aucun message ne part.
   Les couleurs suivent la teinte de l'appli (D220 : variables --n9-*).
   06/12 (suite de D222 : une seule fiche partout) : la fiche cliente (« Prendre un rendez-vous », et « Lui proposer » de « Elles devraient revenir »),
   la liste d'attente (« Elle a dit oui ») et Mes dispos (« Noter le RDV ») ouvrent AUSSI cette fiche, déjà remplie :
   ouvreNouveauRdv(depart, jour, minutes, { cli, presta, jourChoisi, note, apres }) ; voir dejaRempli().
   Chargé JUSTE APRÈS app2.js : son toucher du « + » passe avant celui de plus-quand.js et d'agenda-vues.js.
   16/12 (Marie, D318 « A 2 », remplace la grille de D223 / D231 et la ligne de D285) : la prestation = UNE carte blanche, toujours au même endroit,
   sous « Prestation ». Sans cliente : grisée, « D'abord la cliente ». Cliente déjà venue : elle se remplit sur place (sa dernière prestation).
   Nouvelle cliente : elle s'ouvre toute seule. Touchée : la liste se déplie DANS la carte (5 lignes : la sienne, la choisie, les plus faites ;
   puis « Autres prestations » qui ouvre sur place une recherche + le reste par Mains / Pieds / Dépose / Autres). Maquette :
   site/idees/presta-rdv-1612/choisie-A-icone2.html. */
(function () {
  const J = 864e5, PAS = 30, GARDE = 5;
  const JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const ML = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const GROUPES = ["Mains", "Pieds", "Dépose", "Autres"];
  const ico = {
    loupe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>',
    ga: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    dr: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    /* 16/12 (D318, icône n° 2) : le flacon de vernis redessiné : bouchon haut et fin, col, flacon arrondi */
    vernis: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="10" y="2.5" width="4" height="7" rx="1.2"/><path d="M8.5 9.5h7v2h-7z"/><rect x="6" y="11.5" width="12" height="10" rx="3.2"/></svg>',
    bas: '<svg class="nr-fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>',
    coche: '<svg class="nr-ok" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
    cloche: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.5a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4s2-1.5 2-6.5M10 19.5a2.2 2.2 0 0 0 4 0"/></svg>',
    suivant: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    perso: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.3-3.4 4-5 7-5s5.7 1.6 7 5"/></svg>',
    crayon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>'
  };
  const hDit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const dur = m => m < 60 ? m + " min" : hDit(m);
  const court = d => `${JC[d.getDay()]} ${d.getDate()} ${MC[d.getMonth()]}`;
  const jourDe = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const auj0 = () => jourDe(new Date());
  const pj = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  /* 25/12 (Marie : « j'ai voulu reprendre un rendez-vous pour elle, et ça m'a proposé à partir du « 21 passé » au lieu d'à partir d'aujourd'hui ») :
     la bande des jours allait toujours du lundi au samedi : un jeudi, elle commençait par trois jours « passé » qu'on ne peut pas toucher.
     Maintenant elle commence AUJOURD'HUI et montre 6 jours (le dimanche se prend dans « Autre date », comme avant) ; glisser = les 7 jours d'après.
     debutDe(d) = le premier jour de la bande où tombe d (jamais avant aujourd'hui) ; V.lundi garde son nom, mais c'est ce premier jour. */
  const debutDe = d => { let a = auj0(); if (!a.getDay()) a = pj(a, 1); return pj(a, 7 * Math.max(0, Math.floor(Math.round((jourDe(d) - a) / J) / 7))); };
  const meme = (a, b) => !!a && !!b && a.toDateString() === b.toDateString();
  const sansAcc = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const enMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  const prenomDe = c => String((c && c.prenom) || "").replace(/^@+/, "").trim() || nomCli(c);
  const LP = () => window.LOGI_PRESTA || null;
  const estPlus = p => { const l = LP(); return !!(l && l.estPlus && l.estPlus(p)); };
  const euro = n => n == null ? "sur devis" : euros(n);
  const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- les données (les vraies : S.clientes, S.tous, S.rdv, prestasDispo()) ---------- */
  /* 06/12 (Marie : « quand je tape son prénom, ça met du temps ») : la liste est faite UNE fois par dessin (avant : refaite des centaines de fois,
     pour chaque jour, chaque cliente trouvée…) ; elle se refait toute seule au dessin suivant */
  let cacheRdv = null;
  function tousRdv() {
    if (cacheRdv) return cacheRdv;
    const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => r && r.id && m.set(r.id, r));
    cacheRdv = [...m.values()].filter(r => r.statut !== "annule");
    Promise.resolve().then(() => { cacheRdv = null; });
    return cacheRdv;
  }
  const horaires = () => { try { return ((S.site && S.site.donnees) || (typeof brouillon === "function" && brouillon()) || {}).horaires || []; } catch (e) { return []; } };
  /* « Fermer mon salon » (titre « Fermé… ») et les verrous du serveur (« 🔒 … ») : des jours fermés, pas des rendez-vous */
  const estFermeBloc = r => !!r && !r.cliente_id && /^(Fermé|🔒)/.test(String(r.titre || ""));
  /* 11/12 (Marie : « même si ce jour-là est fermé, je devrais pouvoir quand même, si je le veux, noter des rdv à la main ») :
     un jour fermé (horaires ou « Fermer mon salon ») reste fermé pour le site, mais la pro peut le choisir ici.
     Ses heures ce jour-là : celles du jour s'il en a, sinon de sa 1re ouverture à sa dernière fermeture de la semaine (9 h – 19 h sans horaires). */
  const largeur = hor => { const o = hor.filter(x => x && x.d && x.f); if (!o.length) return null;
    const d = Math.min(...o.map(x => enMin(x.d))), f = Math.max(...o.map(x => enMin(x.f))); return f > d ? { d0: d, f } : null; };
  /* les heures d'un jour : null = fermé (horaires, congés) ou passé ; quandMeme = un jour fermé s'ouvre quand même pour la pro (ferme: true) */
  function heuresDu(jour, quandMeme) {
    if (jour < auj0()) return null;
    const hor = horaires(); let h = hor[(jour.getDay() + 6) % 7], ferme = false;
    if (hor.length && !(h && h.d && h.f)) { if (!quandMeme) return null; ferme = true; h = null; }
    const l = ferme ? largeur(hor) : null;
    const d0 = l ? l.d0 : h && h.d ? enMin(h.d) : 9 * 60, f = l ? l.f : h && h.f ? enMin(h.f) : 19 * 60;
    /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */ if (h && window.PS) h = PS.h(h, jour);
    const pd = h && h.pd && h.pf ? enMin(h.pd) : null, pf = pd != null ? enMin(h.pf) : null;
    const now = new Date(), deja = meme(jour, now) ? now.getHours() * 60 + now.getMinutes() : -1;
    const j1 = +jour + J, occ = [], pris = [];
    tousRdv().forEach(r => { const a = +new Date(r.debut), b = +new Date(r.fin); if (b <= +jour || a >= j1) return;
      if (quandMeme && estFermeBloc(r)) return;   /* le jour fermé ne prend pas la place des rendez-vous qu'elle note quand même */
      const z = [(a - jour) / 6e4, (b - jour) / 6e4]; occ.push(z); if (a >= +jour) pris.push({ r, m: z[0], f: z[1] }); });
    /* « Fermer mon salon » / « Journée fermée » : un blocage sans cliente qui couvre toute la journée */
    const couvre = r => !r.cliente_id && +new Date(r.debut) <= +jour + d0 * 6e4 && +new Date(r.fin) >= +jour + f * 6e4;
    if (tousRdv().some(r => couvre(r) && !(quandMeme && estFermeBloc(r)))) return null;
    if (tousRdv().some(r => couvre(r) && estFermeBloc(r))) ferme = true;
    /* 22/12 : aujourd'hui, après sa fermeture, la pro peut encore noter un rendez-vous (« Une autre heure ») ; le jour reste « passé » pour le reste */
    if (deja >= f && !quandMeme) return null;
    return { d0, f, pd, pf, deja, occ, pris, ferme };
  }
  /* les heures libres pour cette durée : collées aux rendez-vous (comme « Mes dispos ») ; toutes = chaque quart d'heure possible */
  /* 22/12 (Marie : « mardi 22 décembre, il y avait de la place à 9h30 et ça l'a pas pris en compte », puis « il y a et 9h30 et 8h30 qui sont
     possibles […] c'est pas très grave si des créneaux se chevauchent, il faut qu'on trouve une alternative ») — ICI SEULEMENT (la pro note à la main ;
     le site et « Partager mes dispos » ne changent pas) :
     · une heure d'aujourd'hui DÉJÀ COMMENCÉE reste proposée tant qu'elle n'est pas finie (à 9 h 40, « 9 h 30 → 11 h » se note encore ;
       avant : retirée dès 9 h 31, en vert comme dans « Une autre heure ») ; « Une autre heure » garde toute sa journée, heures passées comprises ;
     · LES DEUX BOUTS de chaque trou : l'heure collée à ce qui précède ET celle collée à ce qui suit (trou 14 h – 16 h 45, 1 h 30 : 14 h et 15 h 15).
       Elles se chevauchent : on n'en note qu'une, l'autre s'en va toute seule. Pas ajoutée à moins de 30 min d'une heure déjà proposée. */
  const ECART = 30;
  function libres(jour, duree, toutes, quandMeme) {
    const H = heuresDu(jour, quandMeme); if (!H) return null;
    const pause = H.pd != null ? [[H.pd, H.pf]] : [], murs = pause.slice(); if (H.deja > H.d0) murs.push([H.d0, H.deja]);
    const pris = (t, M) => M.concat(H.occ).some(z => t < z[1] && t + duree > z[0]);
    if (toutes) { const out = []; for (let t = H.d0; t + duree <= H.f; t += 15) if (!pris(t, pause)) out.push(t); return out; }
    const d = Math.max(PAS, duree), enCours = t => t + duree > H.deja;   /* pas encore finie (un autre jour : deja = -1, toujours vrai) */
    let out;
    if (window.colleDispos) out = window.colleDispos(H.d0, H.f, d, murs, H.occ).filter(t => !pris(t, murs));
    else { out = []; for (let t = H.d0; t + duree <= H.f; t += PAS) if (!pris(t, murs)) out.push(t); }
    const ajoute = t => { if (t >= H.d0 && t + duree <= H.f && enCours(t) && !pris(t, pause) && !out.some(x => Math.abs(x - t) < ECART)) out.push(t); };
    /* l'heure déjà commencée : les mêmes heures collées, calculées sans le mur de « maintenant » */
    if (H.deja > H.d0 && window.colleDispos) window.colleDispos(H.d0, H.f, d, pause, H.occ).forEach(t => { if (t < H.deja) ajoute(t); });
    /* les deux bouts de chaque trou (les trous de la vraie journée : ouverture, pause, rendez-vous, fermeture) */
    const B = pause.concat(H.occ).filter(z => z[1] > H.d0 && z[0] < H.f).sort((x, y) => x[0] - y[0]); let cur = H.d0;
    const trou = (a, b) => { if (b - a < duree) return; ajoute(Math.ceil(a / 5) * 5); ajoute(Math.floor((b - duree) / 5) * 5); };
    B.forEach(z => { if (z[0] > cur) trou(cur, z[0]); if (z[1] > cur) cur = z[1]; }); if (H.f > cur) trou(cur, H.f);
    return out.sort((x, y) => x - y);
  }
  /* 22/12 (Marie : « admettons, ma cliente, elle peut que à 8h30. Il faut quand même que je puisse la mettre à 8h30 ») : dans « Une autre heure »,
     les heures HORS de ses horaires (avant l'ouverture, après la fermeture), de 7 h à 22 h : chaque demi-heure, et les heures collées à ses rendez-vous
     (18 h 15 après une cliente qui finit à 18 h 15). En pastel, comme sa pause : fermées sur son site, proposées à elle seule. */
  function horsLibres(jour, duree, quandMeme) {
    const H = heuresDu(jour, quandMeme); if (!H) return [];
    const T0 = Math.min(H.d0, 7 * 60), T1 = Math.max(H.f, 22 * 60), C = new Set();
    for (let t = Math.ceil(T0 / 30) * 30; t + duree <= T1; t += 30) C.add(t);
    H.occ.forEach(z => { C.add(Math.ceil(z[1] / 5) * 5); C.add(Math.floor((z[0] - duree) / 5) * 5); });
    return [...C].filter(t => t >= T0 && t + duree <= T1 && (t < H.d0 || t + duree > H.f) && !H.occ.some(z => t < z[1] && t + duree > z[0])).sort((x, y) => x - y);
  }
  /* 20/12 (Marie : « ça m'affiche pas les créneaux entre midi et 2 […] il faut quand même que ça puisse me les proposer […]
     une couleur un petit peu différente, beaucoup plus pastel, parce que c'est normalement des créneaux qui sont fermés sur le site ») :
     les places qui commencent pendant SA pause du jour. Proposées à la pro seulement (le site, lui, garde la pause fermée) ;
     en pastel dans le petit planning et dans « Une autre heure ». Les rendez-vous déjà pris et l'heure passée restent des murs. */
  function pauseLibres(jour, duree, toutes, quandMeme) {
    const H = heuresDu(jour, quandMeme); if (!H || H.pd == null || !(H.pf > H.pd)) return [];
    /* 22/12 : aujourd'hui, une place déjà commencée reste tant qu'elle n'est pas finie ; « Une autre heure » (toutes) garde tout */
    const bloque = t => (!toutes && t + duree <= H.deja) || H.occ.some(z => t < z[1] && t + duree > z[0]);
    const out = []; for (let t = H.pd; t < H.pf && t + duree <= H.f; t += toutes ? 15 : PAS) if (!bloque(t)) out.push(t);
    return out;
  }
  /* 22/12 (Marie : « j'ai voulu ajouter le créneau à 17h30 et j'ai pas pu […] tu ne me le proposes pas ») : le jour choisi, l'heure juste après
     son DERNIER rendez-vous est toujours proposée dans le petit planning, même si elle dépasse ses horaires ou si le salon est fermé ce jour-là
     (avant : seulement dans « Une autre heure », en bas). En pastel, comme sa pause : fermée sur son site, proposée à elle seule. */
  function apresDernier(jour, duree) {
    const H = heuresDu(jour, true); if (!H || !H.pris.length) return [];
    const m = Math.ceil(Math.max(...H.occ.map(z => z[1])) / 5) * 5;
    return m + duree > H.deja && horsLibres(jour, duree, true).includes(m) ? [m] : [];
  }
  /* une heure qui tombe sur la pause du jour (pour la dessiner en pastel) */
  const surPause = (jour, m, d) => { const H = heuresDu(jour, true); return !!H && H.pd != null && m < H.pf && m + d > H.pd; };
  /* 22/12 : une heure hors de ses horaires (avant l'ouverture, ou qui finit après la fermeture) : en pastel aussi */
  const horsHoraires = (jour, m, d) => { const H = heuresDu(jour, true); return !!H && (m < H.d0 || m + d > H.f); };
  const pastel = (jour, m, d) => surPause(jour, m, d) || horsHoraires(jour, m, d);

  /* la cliente : son rythme, son habituelle, son retour (même règle que « Elles devraient revenir », reviennent.js) */
  function visites(c) { const now = new Date(); return tousRdv().filter(r => r.cliente_id === c.id && r.statut !== "absente" && new Date(r.debut) < now).sort((a, b) => a.debut.localeCompare(b.debut)); }
  function retourDe(c) {
    if (!c || !c.id) return null;
    const now = new Date(), a0 = auj0();
    if (tousRdv().some(r => r.cliente_id === c.id && r.statut === "prevu" && new Date(r.fin) > now)) return null;   /* elle a déjà son rendez-vous */
    const v = visites(c); if (v.length < 2) return null;
    const ec = v.slice(1).map((r, i) => Math.round((new Date(r.debut) - new Date(v[i].debut)) / J)).filter(x => x >= 5).slice(-4).sort((a, b) => a - b);
    if (!ec.length) return null;
    const ry = ec[Math.floor(ec.length / 2)], d0 = jourDe(v[v.length - 1].debut), dep = Math.round((a0 - d0) / J);
    if (dep > Math.max(120, ry * 2.5)) return null;
    const attendu = new Date(+d0 + ry * J); attendu.setHours(0, 0, 0, 0);
    /* le jour marqué « retour » : le 1er jour ouvert à partir du jour prévu (un dimanche → le lundi) */
    let jour = attendu < a0 ? a0 : attendu; for (let k = 0; k < 14 && !heuresDu(jour); k++) jour = pj(jour, 1);
    return { attendu, jour, reste: ry - dep };
  }
  const dateCourte = d => `${d.getDate() === 1 ? "1er" : d.getDate()} ${MC[d.getMonth()]}`;
  function sousCliente(c) {
    if (!c) return "";
    if (c.neuve) return "nouvelle cliente";
    const r = retourDe(c); if (!r) return "";
    return r.reste < 0 ? "en retard" : r.reste === 0 ? "devrait revenir aujourd’hui" : "devrait revenir vers le " + dateCourte(r.attendu);
  }

  /* les prestations : bases (dans la grille) et petits plus (jamais dans la grille) */
  /* 23/12 : les prix du jour choisi (tarifs préparés pour le 1er janvier) ; midi : jamais le mauvais jour */
  const P = () => (typeof prestasDispo === "function" ? prestasDispo(V && V.jour ? +V.jour + 432e5 : null) : []) || [];
  const bases = () => P().map((p, i) => i).filter(i => !estPlus(P()[i]));
  const plusL = () => P().map((p, i) => i).filter(i => estPlus(P()[i]));
  /* ---------- 18/12 (Marie, D338 : « l'option, en fait, tu les affiches pas […] on peut faire mieux » ; idée 2 « la fenêtre » choisie sur 3 téléphones) ----------
     Avant : 3 cases « + French / + Nail art / + Chrome » sous la prestation, les 3 plus prises ; les autres options étaient introuvables ici.
     Maintenant : rien d'affiché, seulement le lien « + Ajouter une option ». Il ouvre une fenêtre du bas avec TOUTES les options en cases sur 2 colonnes
     (comme « Fin du rendez-vous »), les plus prises d'abord, une recherche dès 9 options, croix à droite (D248), « OK · + 18 € » ; elle se tire vers le bas
     (feuille-tirable.js). Choisies : « Options : French, Foil · + 18 €   Changer ». La carte de la prestation ne montre plus que la prestation. */
  const icoPlus = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;
  const icoX = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
  const nomOpt = n => String(n).replace(/\s*\(par ongle\)/i, "");
  const optTriees = () => { const L = P(), NC = compte(); return plusL().slice().sort((a, b) => (NC[L[b].nom] || 0) - (NC[L[a].nom] || 0) || a - b); };
  const optTotal = () => V.plus.reduce((t, i) => t + (+P()[i].prix || 0), 0);
  function blocOpt() {
    if (!plusL().length) return "";
    const ch = V.plus.map(i => nomOpt(P()[i].nom));
    return `<div class="nr-petits nr-opt${V.prestaOuverte ? " nr-cache" : ""}"><button type="button" class="nr-optlien${ch.length ? " a" : ""}" data-nr="opt-feuille" aria-haspopup="dialog">${ch.length
      ? `<span>Options : <b>${esc(ch.join(", "))}</b> · + ${esc(euro(optTotal()))}</span><u>Changer</u>` : `${icoPlus}<span>Ajouter une option</span>`}</button></div>`;
  }
  function ouvreFeuilleOpt() {
    if (!fiche() || E.querySelector(".nr-ofeuille")) return;   /* posée dans #E (comme place-liberee.js) : sur ordinateur, elle reste dans le faux téléphone */
    const L = P(), T = optTriees(), w = document.createElement("div"); w.className = "nr-ofeuille";
    const okT = () => V.plus.length ? `OK · + ${euro(optTotal())}` : "OK";
    /* 20/12 (Marie : « en carré comme ça j'ai peur que les options y en ai trop ») : des LIGNES (nom, prix, rond coché) au lieu des cases sur 2 colonnes ;
       les 4 plus prises, puis « Voir les X autres » (ouvert d'office si une option choisie est dans les autres, ou pendant une recherche). Maquette : tel/options-2012.html */
    const VUES = T.length > 5 ? 4 : T.length, ouvre = T.slice(VUES).some(i => V.plus.includes(i));
    const cases = T.map((i, k) => { const on = V.plus.includes(i);
      return `<button type="button" class="nr-oc${on ? " on" : ""}${k >= VUES ? " nr-oautre" : ""}" data-o="plus" data-i="${i}" data-n="${esc(sansAcc(L[i].nom))}" aria-pressed="${on}"><span>${esc(nomOpt(L[i].nom))}</span><small>+ ${esc(euro(L[i].prix))}${/par ongle/i.test(L[i].nom) ? " / ongle" : ""}</small><i class="nr-orond" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>`; }).join("");
    const voir = T.length > VUES ? `<button type="button" class="nr-ovoir" data-o="voir">Voir ${T.length - VUES > 1 ? `les ${T.length - VUES} autres` : "l’autre"}</button>` : "";
    const ch = T.length > 8 ? `<label class="nr-cp">${ico.loupe}<input id="nr-cherche-o" type="text" placeholder="Chercher : foil, ombré…" autocomplete="off" autocapitalize="off" enterkeyhint="search" aria-label="Chercher une option"></label>` : "";
    w.innerHTML = `<div class="nr-ofond"></div><div class="nr-opan" role="dialog" aria-modal="true" aria-label="Options"><div class="nr-opoig"></div><div class="nr-ohaut"><b>Options</b><button type="button" class="nr-ox" data-o="ferme" aria-label="Fermer">${icoX}</button></div>${ch}<div class="nr-ogrille${ouvre ? " tout" : ""}">${cases}<p class="nr-orien" hidden>Aucune option trouvée</p></div>${voir}<div class="nr-obas"><button type="button" class="nr-ook" data-o="ferme">${okT()}</button></div></div>`;
    E.appendChild(w);
    const fond = w.querySelector(".nr-ofond"), pan = w.querySelector(".nr-opan");
    const ferme = typeof window.__tirable === "function" ? window.__tirable(fond, pan, { enleve: () => { w.remove(); sortHeure(); dessine(); } }) : () => { w.remove(); sortHeure(); dessine(); };
    requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add("vu")));
    fond.addEventListener("click", () => ferme());
    w.addEventListener("click", e => { const b = e.target.closest("[data-o]"); if (!b) return; e.stopPropagation(); e.preventDefault();
      if (b.dataset.o === "ferme") { const a = document.activeElement; if (a && a.id === "nr-cherche-o") a.blur(); ferme(); return; }
      if (b.dataset.o === "voir") { w.querySelector(".nr-ogrille").classList.add("tout"); return; }
      const i = +b.dataset.i; V.plus = V.plus.includes(i) ? V.plus.filter(x => x !== i) : V.plus.concat(i);
      const on = V.plus.includes(i); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); w.querySelector(".nr-ook").textContent = okT(); });
  }
  function compte() {   /* combien de fois chaque prestation, ces 3 derniers mois */
    const N = {}, depuis = Date.now() - 92 * J, l = LP();
    tousRdv().forEach(r => { if (!r.cliente_id || !r.titre || +new Date(r.debut) < depuis) return;
      (l && l.morceaux ? l.morceaux(r.titre).map(m => m.nom) : [r.titre]).forEach(n => N[n] = (N[n] || 0) + 1); });
    return N;
  }
  const morceaux = t => { const l = LP(); return l && l.morceaux ? l.morceaux(t) : [{ nom: String(t || ""), n: 1 }]; };
  /* 20/12 (Marie : « dans "Votre prestation", mets en premier les prestations que la prothésiste fait le plus ») : le site des clientes range
     « Votre prestation » et « Une option avec ça ? » des plus demandées aux moins demandées (3 derniers mois, même compte que ci-dessus).
     L'appli lui donne seulement l'ORDRE, des noms (sites.donnees.populaires), jamais les chiffres ni les clientes ; il part avec le site (pousseSite).
     Rien de compté (salon neuf, rendez-vous pas encore chargés) → on ne touche à rien : le site garde l'ordre de sa liste. */
  function populaires() {
    if (window.SB_DEMO || !S.site || !S.user || typeof brouillon !== "function" || typeof pousseSite !== "function" || !tousRdv().length) return;
    const b = brouillon(); if (!b) return;
    const N = compte(), noms = new Set(P().map(p => String(p.nom)));
    const L = Object.keys(N).filter(n => noms.has(n) && N[n] > 0).sort((x, y) => N[y] - N[x] || x.localeCompare(y)).slice(0, 60);
    if (!L.length || JSON.stringify(b.populaires || []) === JSON.stringify(L)) return;
    b.populaires = L; localStorage.setItem("loginail-brouillon", JSON.stringify(b)); pousseSite();
  }
  document.addEventListener("loginail-pret", () => setTimeout(populaires, 5000));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(populaires, 5000); });

  /* 12/12 (Marie : « si elle est déjà venue […] c'est comme avant, on connaît déjà sa prestation ») : c'est SA DERNIÈRE VISITE qui se remplit
     (sa prestation ET ses petits plus), plus « la plus prise » ; et ça se dit : « Comme la dernière fois, le 21 nov. ».
     Sa dernière visite d'abord ; si son nom ne se retrouve plus dans les prestations (renommée, supprimée), celle d'avant (5 au plus) : alors « Comme le … ».
     Le nom est cherché dans le titre (« Remplissage + French »), sinon par le numéro de la prestation. */
  /* 25/12 (Marie : « ses rendez-vous, c'est toujours pose américaine […] au lieu de faire choisir la prestation, que directement il y ait marqué
     pose américaine ») : le nom était cherché à la lettre près. Une prestation renommée depuis (« Pose américaine » → « Pose américaine/ Gelx »)
     n'était plus reconnue, et la fenêtre redemandait de choisir. Maintenant : le nom exact, puis le même nom sans accents, majuscules ni ponctuation,
     puis celle qui a tous ses mots (ou l'inverse). Jamais une dépose pour une pose, une option pour une prestation, ni les pieds pour les mains ;
     s'il y en a deux possibles, on ne devine pas : elle choisit. */
  const motsNom = n => sansAcc(n).replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\bgel x\b/g, "gelx").trim().split(" ").filter(Boolean);
  function retrouve(nom, L) {
    const n = String(nom || ""); let k = L.findIndex(p => String(p.nom) === n); if (k >= 0) return k;
    const a = motsNom(n); if (!a.length) return null;
    const l = LP(), genre = (x, plus) => [!!plus, !!(l && l.estDepose && l.estDepose({ nom: x })), /\bpieds?\b/.test(sansAcc(x))].join();
    const g = genre(n, l && l.estPlusNom && l.estPlusNom(n)), C = L.map((p, i) => ({ i, m: motsNom(p.nom), g: genre(p.nom, estPlus(p)) })).filter(x => x.m.length && x.g === g);
    const pareil = C.filter(x => x.m.join(" ") === a.join(" ")); if (pareil.length) return pareil[0].i;
    const proche = C.filter(x => a.every(m => x.m.includes(m)) || x.m.every(m => a.includes(m)));
    return proche.length === 1 ? proche[0].i : null;
  }
  /* un rendez-vous → sa prestation et ses options dans la liste d'aujourd'hui (b null : on ne la retrouve pas) */
  function dansListe(r, L) {
    const ms = morceaux(r.titre).map(m => retrouve(m.nom, L)).filter(k => k != null);
    let b = ms.find(k => !estPlus(L[k]));
    if (b == null && r.prestation_id != null) { let k = L.findIndex(p => p && p.id != null && p.id === r.prestation_id);
      if (k < 0) { const v = (S.prestations || []).find(p => p.id === r.prestation_id), q = v ? retrouve(v.nom, L) : null; if (q != null) k = q; }
      if (k >= 0 && !estPlus(L[k])) b = k; }
    return { b: b == null ? null : b, plus: [...new Set(ms.filter(k => estPlus(L[k])))] };
  }
  window.__saPresta = (r, L) => r && L ? dansListe(r, L).b : null;   /* aussi pour « Sur mon planning » (ecrire-planning.js) */
  function habituelleDe(c) {
    if (!c || !c.id) return null;
    const L = P(), v = visites(c).slice(-5).reverse();
    for (let n = 0; n < v.length; n++) {
      const r = v[n], x = dansListe(r, L);
      if (x.b != null) return { i: x.b, plus: x.plus, quand: new Date(r.debut), derniere: n === 0 };
    }
    /* 19/12 (Marie, story « Un rendez-vous en 3 gestes » : « sa prestation habituelle devrait déjà être remplie ») : pas encore venue
       (ex. son 1er rendez-vous pris sur le site) mais un rendez-vous prévu → c'est SA prestation (celle de son dernier rendez-vous prévu,
       le même que « Le suivant » prend comme base) ; la carte « Le suivant, comme d'habitude » s'affiche tout de suite. Nouvelle cliente : rien. */
    const now = new Date(), pv = tousRdv().filter(r => r.cliente_id === c.id && r.statut === "prevu" && new Date(r.debut) >= now)
      .sort((a, b) => b.debut.localeCompare(a.debut));
    for (const r of pv) {
      const x = dansListe(r, L);
      if (x.b != null) return { i: x.b, plus: x.plus, quand: new Date(r.debut), derniere: false, prevu: true };
    }
    return null;
  }
  /* la prestation choisie est-elle exactement « comme avant » (même prestation, mêmes petits plus) ? → la phrase verte du résumé */
  function commeAvant() {
    const hb = V && V.cli && !V.cli.neuve && habituelleDe(V.cli); if (!hb || V.p !== hb.i) return "";
    const a = hb.plus.slice().sort().join(), b = V.plus.slice().sort().join(); if (a !== b) return "";
    return (hb.derniere ? "Comme la dernière fois, le " : "Comme le ") + dateCourte(hb.quand);
  }
  function groupe(p) {
    const l = LP(), n = sansAcc(p && p.nom);
    if (/pied/.test(n)) return "Pieds";
    if ((l && l.estDepose && l.estDepose(p)) || /depose|retrait/.test(n)) return "Dépose";
    if (/main|gel|semi|capsul|pose|remplissage|chablon|manucure|rallong|americaine|acryl|polygel|french|vernis/.test(n)) return "Mains";
    return "Autres";
  }

  /* ---------- l'état de la fiche ---------- */
  let V = null;
  function neuf(depart, jour, m) {
    const lundi = debutDe(auj0());
    V = { depart, cli: null, cherche: "", p: null, plus: [], prestaOuverte: false, lundi, jour: null, heure: null, cal: false, calMois: null,
      autreHeure: false, rouvre: false, conflit: false, enCours: false, autres: false, q: "", note: "", apres: null, perso: false, pd: null, quoi: "", pv: false };
    if (depart === "heure" && jour) { V.jour = jourDe(jour); V.heure = m; V.lundi = debutDe(V.jour); }
    const b = bases(); if (b.length === 1) V.p = b[0];   /* D223 : une seule prestation → choisie toute seule */
  }
  /* la cliente choisie : son habituelle (et ses petits plus) se cochent, la semaine de son retour s'ouvre (si aucun jour n'est encore choisi) */
  function choisitCli(c) {
    V.cli = c; V.cherche = "";
    const hb = habituelleDe(c); if (hb && bases().length > 1 && !V.prestaFixe) { V.p = hb.i; V.plus = hb.plus.slice(); V.prestaOuverte = false; }
    const r = retourDe(c); if (r && !V.jour) V.lundi = debutDe(r.jour);
  }
  /* une prestation donnée par son numéro (Mes dispos) ou par son nom (liste d'attente : « Remplissage », « remplissage gel »…) */
  function trouvePresta(x) {
    if (x == null || x === "") return null;
    const L = P(); if (typeof x === "number") return x >= 0 && L[x] && !estPlus(L[x]) ? x : null;
    const q = sansAcc(x).replace(/\s+/g, " "); if (!q) return null;
    const b = bases(), nom = i => sansAcc(L[i].nom).replace(/\s+/g, " ");
    const k = b.find(i => nom(i) === q); if (k != null) return k;
    const k2 = b.find(i => nom(i).includes(q) || q.includes(nom(i))); return k2 != null ? k2 : null;
  }
  /* 06/12 : la fiche ouverte depuis la fiche cliente, la liste d'attente ou Mes dispos arrive déjà remplie */
  function dejaRempli(o) {
    if (!o) return;
    if (o.cli) { if (o.cli.neuve) { V.cli = o.cli; V.cherche = ""; } else choisitCli(o.cli); }
    /* la prestation donnée (Mes dispos : l'heure a été cherchée pour SA durée ; liste d'attente : celle qu'elle attend) reste, même quand on choisit la cliente ensuite */
    const k = trouvePresta(o.presta); if (k != null) { V.p = k; V.plus = []; V.prestaOuverte = false; V.prestaFixe = true; }
    /* 09/12 (« Le suivant » de la fiche cliente) : le titre exact de son rendez-vous (« Remplissage + French ») = sa prestation ET ses petits plus */
    if (o.titre) { const x = dansListe({ titre: o.titre }, P()); if (x.b != null) { V.p = x.b; V.plus = x.plus; V.prestaOuverte = false; V.prestaFixe = true; } }
    if (o.jourChoisi) { const j = jourDe(o.jourChoisi); V.lundi = debutDe(j);
      if (libres(j, duree(), false, true)) V.jour = j; }   /* un jour passé : seulement sa semaine (11/12 : un jour fermé se choisit quand même) */
    if (o.heure != null && V.jour) { V.heure = o.heure; if (!heureOk()) V.heure = null; }   /* 09/12 : l'heure déjà choisie, seulement si elle est libre */
    if (o.semaine && debutDe(o.semaine) > V.lundi) V.lundi = debutDe(o.semaine);   /* 24/12 : le « + » de « Sur mon planning » s'ouvre sur la semaine qu'elle regarde */
    V.avant = o.avant || null; V.note = o.note || ""; V.apres = typeof o.apres === "function" ? o.apres : null;
  }
  const laP = () => V.p == null ? null : P()[V.p];
  const duree = () => { if (V.perso) return typeof V.pd === "number" ? V.pd : 30; const p = laP(); return p ? (+p.duree || 60) + V.plus.reduce((t, i) => t + (+(P()[i] || {}).duree || 0), 0) : 60; };
  const prix = () => { const p = laP(); if (!p) return null; const l = [p].concat(V.plus.map(i => P()[i])); return l.every(x => x.prix == null) ? null : l.reduce((t, x) => t + (+x.prix || 0), 0); };
  const titre = () => { const p = laP(); return p ? [p].concat(V.plus.map(i => P()[i])).map(x => x.nom).join(" + ") : null; };
  const heureOk = () => V.jour && V.heure != null && ((libres(V.jour, duree(), true, true) || []).includes(V.heure) || pauseLibres(V.jour, duree(), true, true).includes(V.heure) || horsLibres(V.jour, duree(), true).includes(V.heure));   /* 20/12 : une place de sa pause aussi ; 22/12 : hors de ses horaires aussi */

  /* ---------- le dessin ---------- */
  function blocCliente() {
    if (V.perso) return blocPerso();
    const c = V.cli;
    if (c) return `<div class="nr-sous"><b>La cliente</b></div>
      <div class="nr-res nr-ap"><span class="nr-rond">${esc((prenomDe(c)[0] || "?").toUpperCase())}</span><b>${esc(c.neuve ? c.nom : nomCli(c))}<small>${esc(sousCliente(c))}</small></b><button type="button" class="nr-lien" data-nr="autre-cli">Changer</button></div>`;
    return `<div class="nr-rang"><label class="nr-champ">${ico.loupe}<input id="nr-cli" type="text" placeholder="Tape son prénom" value="${esc(V.cherche)}" autocomplete="off" autocapitalize="words" enterkeyhint="done" aria-label="Ta cliente"></label>${pilule()}</div>
      <div class="nr-cli-l">${clientesTrouvees()}</div>`;
  }
  /* 06/12 : seulement ce qui est sous le champ ; à chaque lettre tapée, on ne redessine QUE ça (le champ et le clavier ne bougent plus) */
  function clientesTrouvees() {
    const q = sansAcc(V.cherche);
    let h = "";
    if (q) {
      const res = (S.clientes || []).filter(x => sansAcc(nomCli(x)).split(/[\s-]+/).some(m => m.startsWith(q)) || sansAcc(nomCli(x)).startsWith(q))
        .sort((a, b) => nomCli(a).localeCompare(nomCli(b))).slice(0, 5);
      /* 17/12 (Marie : « Markolaine » au lieu de « Marjolaine ») : personne trouvé → « Tu voulais dire ? » + les fiches presque pareilles (app2.js presque) ;
         ça évite surtout de créer une 2e fiche pour la même cliente */
      const pres = !res.length && typeof presque === "function" ? presque(V.cherche, S.clientes) : [];
      if (pres.length) { res.push(...pres); h += `<div class="nr-tvd">Tu voulais dire ?</div>`; }
      h += `<div class="nr-trouvees">${res.map(x => { const hb = habituelleDe(x); return `<button type="button" data-nr="cli" data-id="${esc(x.id)}"><span class="nr-rond">${esc((prenomDe(x)[0] || "?").toUpperCase())}</span><span class="nr-nom">${esc(nomCli(x))}</span><small>${hb ? esc(P()[hb.i].nom) : ""}</small></button>`; }).join("")}
        <button type="button" data-nr="nouvelle"><span class="nr-rond">+</span><span class="nr-nom">Nouvelle fiche « ${esc(V.cherche.trim())} »</span></button></div>`;
    }
    /* 24/12 (Marie : « j'aime pas qu'il y ait marqué Devraient revenir […] quand je change, je veux que ce soit au même endroit ») : rien sous la case tant qu'elle n'a rien tapé.
       La rangée poussait « Prestation » plus bas que « Combien de temps ». Les clientes à relancer restent sur l'Accueil (reviennent.js). */
    /* 06/12 (Marie) : « Bloquer ce créneau » devient un rendez-vous perso, ici, sous les clientes */
    /* 06/12 (Marie : « la version 1, avec en dessous Rendez-vous perso, tout simplement ») : un simple bouton, sans rond ni dessin */
    /* 09/12 (4e retouche, Marie : « tu fais une pilule […] quand elle active la pilule, il n'y a pas marqué cliente, mais il y a marqué perso ») : une pilule-interrupteur sous le titre (.nr-pil, statique, suit V.perso dans entete()) : « Cliente » (rond blanc à gauche) → touchée, le rond glisse à droite, elle devient foncée et dit « Perso » ; (3e retouche « Comme Apple » = Cliente | Perso, remplacée) ; la partie Perso devient du très foncé des rendez-vous perso du Planning (D250) ; « La cliente » et « Plutôt une fiche » enlevés (l'interrupteur fait l'aller-retour) */
    /* 09/12 (2e retouche : « un peu plus carré, un peu plus foncé […] la même couleur que le perso » = très foncé des rendez-vous privés du Planning, D250, écriture blanche) */
    /* 09/12 (Marie : « un petit carré avec écrit Perso, à côté de Tape son prénom […] ça évite qu'il y ait 2 traits ») : le bouton est maintenant dans blocCliente, à droite du champ */
    return h;
  }
  /* le rendez-vous perso : ce que c'est (facultatif) + combien de temps */
  const DUREES = [[30, "30 min"], [60, "1 h"], [90, "1 h 30"], [120, "2 h"], ["soir", "Jusqu’au soir"], ["jour", "Toute la journée"]];
  const pdNom = () => (DUREES.find(x => x[0] === V.pd) || [0, typeof V.pd === "number" ? (V.pd < 60 ? V.pd + " min" : hDit(V.pd)) : ""])[1];
  /* 25/12 (Marie : « bloquer un créneau […] faudrait que ça fasse le même rond de pause, c'est stylé ») : l'heure est déjà touchée → les 6 boutons
     deviennent le cadran de la pause (PS.cadran, pause-souple.js) : un tour = jusqu'à la prochaine cliente ou la fermeture. Dessous, seulement ce que
     le cadran ne sait pas dire : « Toute la journée », et « Jusqu'au soir » s'il y a quelqu'un après (ses rendez-vous restent).
     Par le « + » (Marie, 25/12 : « la nouveauté dans perso n'a pas été mise »), l'heure n'est pas encore choisie : le même cadran, plus petit pour que
     le jour reste à l'écran, un tour = 4 h ; « Jusqu'au soir » et « Toute la journée » à côté ; les heures libres dessous suivent la durée (aLibre). */
  const aCadran = () => !!(V.perso && V.depart === "heure" && !V.rouvre && V.jour && V.heure != null && window.PS && PS.cadran && PS.cadran.place(V.jour, V.heure).z >= 5);
  const aLibre = () => !!(V.perso && !aCadran() && window.PS && PS.cadran && PS.cadran.libre);
  const plusLong = () => { if (aLibre()) return DUREES.filter(x => typeof x[0] === "string"); const l = PS.cadran.place(V.jour, V.heure).apres ? ["soir", "jour"] : ["jour"]; return DUREES.filter(x => l.includes(x[0])); };
  const DIT = { soir: ["Jusqu’au soir", "tes rendez-vous restent"], jour: ["Toute la journée", "de l’ouverture à la fermeture"] };
  const quandDit = () => V.perso && V.pd === "jour" ? `${esc(court(V.jour))}<small>${DIT.jour[1]}</small>` : `${esc(court(V.jour))} à ${hDit(V.heure)}<small>l’heure que tu as touchée</small>`;
  const quandHTML = () => `<div class="nr-sous"><b>Quand</b></div><div class="nr-res">${ico.cal}<b class="nr-qd">${quandDit()}</b><button type="button" class="nr-lien" data-nr="rouvre">Changer</button></div>`;
  /* le cadran juste au-dessus du bouton, là où le pouce arrive (comme la pause) : « Quand » passe avant lui ; sur un petit iPhone il reste dessous, sinon le cadran serait coupé */
  const rondBas = () => aCadran() && Math.max(innerHeight, screen.height * .8) > 640;   /* screen : le clavier ouvert ne change pas l'ordre */
  function poseCadran() {
    const c = fiche() && fiche().querySelector(".pz-cad"); if (c && aLibre()) return poseLibre(); if (!c || !aCadran()) return;
    const suit = z => { const avant = V.pd; V.pd = V.pz = z; V.conflit = false; if (typeof avant === "string") { const q = fiche().querySelector(".nr-qd"); if (q) q.innerHTML = quandDit(); } fiche().querySelectorAll(".nr-plong button").forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); }); fiche().querySelector(".nr-bas").innerHTML = basPerso(); };
    const z = PS.cadran.monte(V.jour, V.heure, V.pz || 60, suit);
    if (typeof V.pd !== "string") V.pd = V.pz = z; else PS.cadran.plein(...DIT[V.pd]);
  }
  /* le cadran sans heure : la durée change → le bouton du bas suit tout de suite ; le jour et les heures libres se redessinent sous lui, sans le toucher */
  let tLibre = 0;
  function poseLibre() {
    const suit = z => { V.pd = V.pz = z; V.conflit = false; const f = fiche(); f.querySelectorAll(".nr-plong button").forEach(b => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); });
      f.querySelector(".nr-bas .nr-noter,.nr-bas .nr-q").outerHTML = basPerso(); clearTimeout(tLibre); tLibre = setTimeout(suitQuand, 140); };
    const dit = z => V.jour && V.heure != null ? `de ${hDit(V.heure)} à ${hDit(V.heure + z)}` : "tourne avec<br>ton pouce";
    const z = PS.cadran.libre(V.pz || 60, suit, dit);
    if (typeof V.pd !== "string") V.pd = V.pz = z; else PS.cadran.plein(...DIT[V.pd]);
  }
  function suitQuand() {
    const f = fiche(), r = f && V && aLibre() && f.querySelector(".nr-rondt"); if (!r) return;
    const sc = E.querySelector(".feuille"), haut = sc ? sc.scrollTop : 0, h0 = V.heure; sortHeure();
    if (V.depart === "heure" && !V.rouvre) return;
    while (r.nextSibling) r.nextSibling.remove();
    r.insertAdjacentHTML("afterend", blocJours() + blocJournee());
    f.querySelectorAll(".nr-corps .nr-ap").forEach(x => { x.style.animation = "none"; });
    if (h0 !== V.heure) { f.querySelector(".nr-bas .nr-noter,.nr-bas .nr-q").outerHTML = basPerso(); const d = f.querySelector(".pz-de"); if (d && typeof V.pd === "number") d.innerHTML = "choisis<br>une autre heure"; }
    if (sc) sc.scrollTop = haut;
  }
  /* 09/12 (5e retouche, Marie : « tu vas le mettre à droite de Tape son prénom […] au même endroit, comme ça il n'y a rien qui change […] elle a juste à écrire, au lieu d'écrire le nom de la cliente, elle écrit le rendez-vous […] on enlève l'écriture C'est quoi ») :
     la pilule est sur la ligne du champ, à droite ; touchée, c'est le même champ au même endroit qui dit « C'est quoi ? ».
     Le champ est redessiné : la pilule naît dans son ancien état (V.pv) et entete() la bascule après coup, pour que le rond glisse. */
  /* 23/12 (tour « plus intuitive », Marie : « ok ») : les DEUX mots se voient, « Cliente │ Perso », au même endroit et sur la même ligne.
     Avant, l'interrupteur n'écrivait qu'un mot : une nouvelle ne savait pas que « Perso » existait. Le côté Perso garde la couleur des rendez-vous perso du Planning (D250). */
  const pilule = () => `<div class="nr-seg${V.pv ? " on" : ""}" role="group" aria-label="Rendez-vous avec une cliente, ou perso"><i></i><button type="button" class="c" data-nr="mode-cli" aria-pressed="${!V.perso}">Cliente</button><button type="button" class="p" data-nr="perso" aria-pressed="${!!V.perso}">Perso</button></div>`;
  function blocPerso() {
    const libre = aLibre(), rond = libre || aCadran();
    return `<div class="nr-rang"><label class="nr-champ nr-quoi">${ico.crayon}<input id="nr-quoi" type="text" maxlength="40" placeholder="C’est quoi ?" value="${esc(V.quoi)}" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" aria-label="C’est quoi ? (facultatif)"></label>${pilule()}</div>${rondBas() ? quandHTML() : ""}
      <div class="nr-sous"><b>Combien de temps</b></div>
      ${rond ? `<div class="nr-rondt${libre ? " nr-libre" : ""}">${PS.cadran.html()}<div class="nr-plong">${plusLong().map(x => `<button type="button" class="nr-case${V.pd === x[0] ? " on" : ""}" data-nr="pd" data-v="${x[0]}" aria-pressed="${V.pd === x[0]}">${x[1]}</button>`).join("")}</div></div>` : `<div class="nr-durees">${DUREES.map(x => `<button type="button" class="nr-case${V.pd === x[0] ? " on" : ""}" data-nr="pd" data-v="${x[0]}">${x[1]}</button>`).join("")}</div>`}`;
  }

  /* 16/12 (D318) : la liste courte = 5 lignes : sa dernière prestation, puis celle qui est choisie (si autre), puis les plus faites (3 derniers mois) ;
     le reste (« Autres prestations ») dans l'ordre des plus faites. 5 prestations ou moins : toutes, sans « Autres prestations ». */
  function listes() {
    const N = compte(), L = P(), hb = V.cli && !V.cli.neuve ? habituelleDe(V.cli) : null;
    const tous = bases().slice().sort((a, b) => (N[L[b].nom] || 0) - (N[L[a].nom] || 0) || a - b);
    const court = []; if (hb) court.push(hb.i); if (V.p != null && !court.includes(V.p)) court.push(V.p);
    tous.forEach(i => { if (court.length < GARDE && !court.includes(i)) court.push(i); });
    return { court, reste: tous.filter(i => !court.includes(i)), hb };
  }
  /* 14/12 (idées des vidéos de Marie, « un écran vide dit quoi faire ») : aucune prestation → avant, « Ajoute tes prestations dans Réglages. »
     (une impasse : c'est la 1re chose que fait une pro toute neuve avec « Ajouter un rendez-vous » de l'Accueil). Maintenant elle écrit
     sa 1re prestation ICI (nom, prix, durée ; le nom au-dessus du champ), « Ajouter cette prestation » : elle est gardée et choisie,
     le rendez-vous continue. Avec un site (sa liste unique est celle du site) : un bouton qui ouvre ses prestations. */
  const PD1 = [30, 45, 60, 90, 120];
  function blocPremiere() {
    const t = `<div class="nr-sous"><b>La prestation</b></div>`;
    if (typeof listeUnique === "function" && listeUnique()) return t + `<div class="nr-p1"><p class="nr-p1-t">Tu n’as pas encore de prestation.</p><button type="button" class="nr-p1-ok" data-nr="p1-site">Ajouter mes prestations</button></div>`;
    const f = V.p1 || (V.p1 = { nom: "", prix: "", d: 60, err: "", enCours: false });
    return t + `<div class="nr-p1"><p class="nr-p1-t">Ta liste est vide : écris ta 1re prestation, elle sera gardée pour la prochaine fois.</p>
      <label class="nr-p1-l" for="nr-p1-nom">Nom</label><div class="nr-champ"><input id="nr-p1-nom" type="text" placeholder="Ex. : Pose gel" value="${esc(f.nom)}" autocomplete="off" autocapitalize="sentences" enterkeyhint="next"></div>
      <div class="nr-p1-2"><div><label class="nr-p1-l" for="nr-p1-prix">Prix</label><div class="nr-champ"><input id="nr-p1-prix" type="text" inputmode="decimal" placeholder="Ex. : 45" value="${esc(f.prix)}" autocomplete="off" enterkeyhint="done"><em>€</em></div></div></div>
      <div class="nr-p1-l">Durée</div><div class="nr-p1-d" role="radiogroup" aria-label="Durée">${PD1.map(m => `<button type="button" role="radio" aria-checked="${f.d === m}" class="${f.d === m ? "on" : ""}" data-nr="p1-d" data-i="${m}">${f.d === m ? ico1 : ""}${esc(dur(m))}</button>`).join("")}</div>
      <p class="nr-p1-err" role="alert"${f.err ? "" : " hidden"}>${esc(f.err)}</p>
      <button type="button" class="nr-p1-ok" data-nr="p1-ok">${f.enCours ? "Un instant…" : "Ajouter cette prestation"}</button></div>`;
  }
  const ico1 = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  async function premiere() {
    const f = V && V.p1; if (!f || f.enCours) return;
    const nr = fiche(), ni = nr && nr.querySelector("#nr-p1-nom"), pi = nr && nr.querySelector("#nr-p1-prix");
    if (ni) f.nom = ni.value; if (pi) f.prix = pi.value;
    const nom = f.nom.trim(), prix = prixDe(f.prix);
    if (!nom) { f.err = "Écris le nom de ta prestation, par exemple « Pose gel »."; dessine(); const q = fiche() && fiche().querySelector("#nr-p1-nom"); if (q) q.focus({ preventScroll: true }); return; }
    if (String(f.prix).trim() && (prix == null || prix < 0)) { f.err = "Pour le prix, écris seulement le nombre, par exemple 45."; dessine(); const q = fiche() && fiche().querySelector("#nr-p1-prix"); if (q) q.focus({ preventScroll: true }); return; }
    f.err = ""; f.enCours = true; dessine();
    const v = { nom: nom.charAt(0).toUpperCase() + nom.slice(1), prix, duree_min: f.d };
    let r = await sb.from("prestations").insert(v);
    if (r.error && r.error.code === "23502" && v.prix === null) { v.prix = 0; r = await sb.from("prestations").insert(v); }   /* même règle que Réglages (app2.js) */
    if (!V || V.p1 !== f) return;
    f.enCours = false;
    if (r.error) { f.err = "Oups, ça n’a pas marché. Vérifie ta connexion et réessaie."; dessine(); return; }
    const { data, error } = await sb.from("prestations").select("*").order("ordre").order("cree_le"); if (!error && data) S.prestations = data;
    if (!V || V.p1 !== f) return;
    V.p1 = null;
    const k = P().findIndex(x => x.nom === v.nom); if (k >= 0) { V.p = k; V.prestaFixe = true; V.plus = []; V.prestaOuverte = false; sortHeure(); }
    dessine(); if (typeof dit === "function") dit("C’est enregistré ✓");
    if (typeof rendu === "function") try { rendu(); } catch (e) {}
  }
  function blocPresta() {
    const L = P(), n = bases().length;
    if (!L.length) return blocPremiere();
    /* les options sous la carte (D338, 18/12) : plus de cases, seulement « + Ajouter une option » qui ouvre leur fenêtre ; cachées pendant que la liste est ouverte */
    const petits = V.p != null && V.cli ? blocOpt() : "";
    if (!n) return petits;
    return `<div class="nr-sous nr-pt-t"><b>Prestation</b></div>${carte()}${petits}`;
  }
  /* 16/12 (D318) : LA carte de la prestation (toujours au même endroit) : son en-tête (icône flacon + nom + « durée · prix · comme la dernière fois »
     + ⌄), et dessous la liste qui se déplie DANS la carte (grid-template-rows 0fr → 1fr). */
  const ouvrable = () => !!V.cli && bases().length > 1;
  function carte() {
    const L = P(), seule = bases().length === 1, fixe = !V.cli && V.p != null && V.prestaFixe;
    const vide = !V.cli && !fixe, ouv = ouvrable() && V.prestaOuverte;
    let t;
    if (vide) t = `<b>D’abord la cliente</b>`;
    else if (V.p == null) t = `<b>Choisis la prestation</b><small>touche celle qu’elle veut</small>`;
    else { const ca = commeAvant(), der = /^Comme la dernière/.test(ca);
      const lp = laP();   /* D338 : les options ont leur ligne à elles, la carte ne montre que la prestation (sa durée et son prix) */
      t = `<b>${esc(nomPresta(lp.nom))}</b><small>${esc(dur(+lp.duree || 60))} · ${esc(euro(lp.prix))}${der ? " · <em>comme la dernière fois</em>" : ""}</small>`; }
    const fondu = V.anime ? " nr-fondu" : "";
    const tete = `<span class="nr-ic">${ico.vernis}</span><span class="t${fondu}">${t}</span>${ouvrable() ? ico.bas : ""}`;
    const haut = ouvrable() ? `<button type="button" class="nr-choix" data-nr="presta-carte" aria-expanded="${ouv}">${tete}</button>`
      : `<div class="nr-choix"${vide ? ' aria-disabled="true"' : ""}>${tete}</div>`;
    return `<div class="nr-carte${V.cli ? "" : " sanscli"}${ouv ? " ouverte" : ""}${vide ? " vide" : ""}${seule ? " seule" : ""}">${haut}${ouvrable() ? `<div class="nr-depli"><div><div class="nr-pl">${listeCarte()}</div></div></div>` : ""}</div>`;
  }
  /* une ligne de la liste : nom + durée dessous (« · la dernière fois » en vert pour la sienne), prix à droite, coche sur la choisie */
  function lignePresta(i, hb) {
    const p = P()[i], on = V.p === i, sienne = hb && hb.i === i;
    return `<button type="button" class="nr-l${on ? " on" : ""}" data-nr="presta" data-i="${i}" aria-pressed="${on}"><span class="n"><b>${esc(nomPresta(p.nom))}</b><small>${esc(dur(+p.duree || 60))}${sienne ? ` · <em>${hb.derniere ? "la dernière fois" : "le " + esc(dateCourte(hb.quand))}</em>` : ""}</small></span><span class="p">${esc(euro(p.prix))}</span>${ico.coche}</button>`;
  }
  /* la liste dans la carte : les 5 + « Autres prestations » ; ouverte : la case « Chercher une prestation » à sa place, puis le reste par famille */
  function listeCarte() {
    const { court, reste, hb } = listes(), cherche = V.autres && sansAcc(V.q);
    let h = `<div class="nr-cinq"${cherche ? " hidden" : ""}>${court.map(i => lignePresta(i, hb)).join("")}</div>`;
    if (!reste.length) return h;
    if (!V.autres) return h + `<button type="button" class="nr-autres" data-nr="autres" aria-expanded="false"><span>Autres prestations</span>${ico.bas}</button>`;
    return h + `<label class="nr-cp nr-ap">${ico.loupe}<input id="nr-cherche-p" type="text" placeholder="Chercher une prestation" value="${esc(V.q)}" autocomplete="off" autocapitalize="off" enterkeyhint="search" aria-label="Chercher une prestation"></label><div class="nr-tl nr-ap">${listeTout()}</div>`;
  }

  function blocJours() {
    const r = V.cli && retourDe(V.cli), ret = r ? r.jour : null;
    const lundi = V.lundi, jours = [0, 1, 2, 3, 4, 5, 6].map(k => pj(lundi, k)).filter(d => d.getDay()), fin = jours[5];   /* 6 jours, sans le dimanche */
    const t = lundi.getMonth() === fin.getMonth() ? `${lundi.getDate()} – ${fin.getDate()} ${MC[fin.getMonth()]}` : `${lundi.getDate()} ${MC[lundi.getMonth()]} – ${fin.getDate()} ${MC[fin.getMonth()]}`;
    return `<div class="nr-sous"><b>Le jour</b><span class="nr-sem"><button type="button" data-nr="sem" data-v="-1" aria-label="Semaine d’avant"${peutReculer() ? "" : " disabled"}>${ico.ga}</button><span>${t}</span><button type="button" data-nr="sem" data-v="1" aria-label="Semaine suivante">${ico.dr}</button></span></div>
      <div class="nr-bande"><button type="button" class="nr-j autre${V.cal ? " on" : ""}" data-nr="cal" aria-expanded="${V.cal}">${ico.cal}Autre<br>date</button>${jours.map(d => carteJour(d, ret)).join("")}</div>
      <div class="nr-indice">fais glisser pour changer de semaine</div>${V.cal ? calendrier() : ""}${ligneCompte()}`;
  }
  function carteJour(d, ret) {
    const L = libres(d, duree()), n = L ? L.length : 0, ferme = !L, r = meme(d, ret);
    /* 11/12 : un jour fermé (pas passé) se touche quand même : la pro peut y noter un rendez-vous à la main */
    const passe = ferme && !heuresDu(d, true);
    /* 17/12 (Marie, version A : « au lieu de 3 libres, qu'il y ait écrit 2 sem., 3 semaines ») : sous chaque jour, dans combien de temps il tombe
       (arrondi à la semaine la plus proche : 18 jours = « 3 sem. ») ; le nombre de places se voit en touchant le jour. « complet » et « fermé » restent. */
    const e = Math.round((d - auj0()) / J), p = avantCeJour(d), k = p ? Math.round((d - p) / J) : e,   /* 23/12 : depuis son rendez-vous précédent, comme la ligne sous les jours */
      loin = e <= 0 ? "auj." : e === 1 ? "demain" : k < 7 ? k + (k > 1 ? " jours" : " jour") : Math.round(k / 7) + " sem.";
    const oral = e <= 0 ? "aujourd’hui" : e === 1 ? "demain" : (p ? "" : "dans ") + (k < 7 ? k + (k > 1 ? " jours" : " jour") : Math.round(k / 7) + " semaine" + (Math.round(k / 7) > 1 ? "s" : "")) + (p ? " après son rendez-vous" : "");
    const quoi = ferme ? (d < auj0() ? "passé" : "fermé") : n ? loin : "complet", lu = ferme || !n ? quoi : oral;
    return `<button type="button" class="nr-j${meme(d, V.jour) ? " on" : ""}${!ferme && !n ? " plein" : ""}${ferme && !passe ? " nr-ferme" : ""}${r ? " retour" : ""}" data-nr="jour" data-t="${+d}"${passe ? " disabled" : ""} aria-label="${esc(court(d))}, ${lu}">${r ? '<span class="nr-marque">retour</span>' : ""}<small>${JC[d.getDay()]}</small><b>${d.getDate()}</b><i>${quoi}</i></button>`;
  }
  /* 20/12 (Marie : « le bouton autre date, il faut tout simplement que ça affiche le mois […] avec le pouce, je peux aller à gauche, aller à droite ») :
     « Autre date » montre UN seul mois (avant : deux mois l'un sous l'autre). Il suit le pouce : vers la gauche = le mois d'après, vers la droite =
     celui d'avant (comme le calendrier de l'iPhone) ; les mois d'à côté sont déjà dessinés, collés à 12 px ; un mois passé résiste (élastique).
     Les flèches ‹ › font le même glissé. Toujours 6 rangées : le calendrier ne saute pas d'un mois à l'autre. */
  const moisCal = () => V.calMois || new Date(V.lundi.getFullYear(), V.lundi.getMonth(), 1);
  const peutMoisAvant = () => { const a0 = auj0(); return moisCal() > new Date(a0.getFullYear(), a0.getMonth(), 1); };
  function grilleMois(m, cote) {
    if (!m) return '<div class="nr-cg" aria-hidden="true"></div>';
    const a0 = auj0(), an = m.getFullYear(), mo = m.getMonth(), dec = (new Date(an, mo, 1).getDay() + 6) % 7, nb = new Date(an, mo + 1, 0).getDate();
    let h = "";
    for (let i = 0; i < dec; i++) h += '<span class="nr-cc v"></span>';
    for (let n = 1; n <= nb; n++) { const d = new Date(an, mo, n), L = libres(d, duree()), ok = L && L.length, va = ok || heuresDu(d, true);   /* 11/12 : fermé ou complet, il se touche quand même */
      h += `<button type="button" class="nr-cc${ok ? "" : " off"}${meme(d, V.jour) ? " on" : ""}${meme(d, a0) ? " auj" : ""}" data-nr="jour" data-t="${+d}"${va ? "" : " disabled"}${cote ? ' tabindex="-1"' : ""}>${n}</button>`; }
    for (let i = dec + nb; i < 42; i++) h += '<span class="nr-cc v"></span>';
    return `<div class="nr-cg"${cote ? ' aria-hidden="true" inert' : ""}>${h}</div>`;
  }
  function calendrier() {
    const m0 = moisCal(), an = m0.getFullYear(), mo = m0.getMonth(), avant = peutMoisAvant();
    return `<div class="nr-cal nr-ap"><span class="nr-cm"><button type="button" data-nr="cal-m" data-v="-1" aria-label="Mois d’avant"${avant ? "" : " disabled"}>${ico.ga}</button><b>${ML[mo]} ${an}</b><button type="button" data-nr="cal-m" data-v="1" aria-label="Mois d’après">${ico.dr}</button></span>`
      + `<div class="nr-cjs">${["L", "M", "M", "J", "V", "S", "D"].map(j => `<span class="nr-cj">${j}</span>`).join("")}</div>`
      + `<div class="nr-cvue"><div class="nr-cpiste">${grilleMois(avant ? new Date(an, mo - 1, 1) : null, true)}${grilleMois(m0)}${grilleMois(new Date(an, mo + 1, 1), true)}</div></div></div>`;
  }
  function blocJournee() {
    if (V.perso && V.pd === "jour") return V.jour ? `<div class="nr-sous"><b>L’heure · ${esc(court(V.jour))}</b></div><div class="nr-vide">Toute la journée, de l’ouverture à la fermeture.</div>` : `<div class="nr-sous"><b>L’heure</b></div><div class="nr-vide">Touche un jour.</div>`;
    if (!V.jour) return `<div class="nr-sous"><b>L’heure</b></div><div class="nr-vide">Touche un jour : toute sa journée s’affiche ici.</div>`;
    const H = heuresDu(V.jour, true), lib = (libres(V.jour, duree(), false, true) || []).slice();
    if (V.heure != null && !lib.includes(V.heure) && heureOk() && !pastel(V.jour, V.heure, duree())) lib.push(V.heure);   /* 20/12 : une heure de sa pause ne compte pas dans « X places libres » ; 22/12 : hors horaires non plus */
    const tout = (H ? H.pris : []).map(x => ({ m: x.m, pris: x.r })).concat(lib.map(m => ({ m }))).sort((a, b) => a.m - b.m || (a.pris ? -1 : 1));
    const nomC = V.cli ? (V.cli.neuve ? String(V.cli.nom).split(" ")[0] : prenomDe(V.cli)) : null;
    const qui = r => { const c = r.cliente_id && (S.clientes || []).find(x => x.id === r.cliente_id); return c ? prenomDe(c) : String(r.titre || "Pris").replace(/^🔒\s*/, ""); };
    let h = `<div class="nr-sous"><b>L’heure · ${esc(court(V.jour))}</b><span>${H && H.ferme ? "salon fermé" : lib.length ? lib.length + " place" + (lib.length > 1 ? "s" : "") + " libre" + (lib.length > 1 ? "s" : "") : "complet"}</span></div>`;
    /* 11/12 : jour fermé : elle peut quand même noter un rendez-vous ; ses clientes, elles, ne peuvent toujours pas réserver ce jour-là */
    if (H && H.ferme) h += `<div class="nr-ferme-mot">Ton salon est fermé ce jour-là. Tu peux quand même y noter un rendez-vous : tes clientes, elles, ne peuvent pas réserver.</div>`;
    /* 18/12 : plus de grille de cases : le petit planning (voir planning() plus bas) */
    /* 20/12 : un jour où il ne reste que sa pause s'affiche aussi (les places de pause, en pastel) */
    h += tout.length || pauseLibres(V.jour, duree(), false, true).length || nbCol() > 1 ? planning(nomC, qui) + `<div class="nr-leg"><span><i class="l"></i>libre</span><span><i class="p"></i>déjà prise</span>${dePause || deHors ? `<span><i class="z"></i>${dePause && deHors ? "ta pause ou hors de tes horaires, fermé sur ton site" : dePause ? "ta pause, fermée sur ton site" : "hors de tes horaires, fermé sur ton site"}</span>` : ""}</div>` : `<div class="nr-vide">Rien d’ouvert ce jour-là.</div>`;
    const toutes = (libres(V.jour, duree(), true, true) || []).concat(pauseLibres(V.jour, duree(), true, true), horsLibres(V.jour, duree(), true)).filter((m, i, a) => a.indexOf(m) === i).sort((x, y) => x - y);
    if (toutes.length) h += `<button type="button" class="nr-autre-h" data-nr="autre-heure" aria-expanded="${V.autreHeure}">Une autre heure</button>`;
    if (V.autreHeure) h += `<div class="nr-minutes nr-ap">${toutes.map(m => `<button type="button" class="${pastel(V.jour, m, duree()) ? "pz" : ""}${V.heure === m ? " on" : ""}" data-nr="heure" data-m="${m}">${hDit(m)}</button>`).join("")}</div>`;
    return h;
  }
  /* 18/12 (Marie : « faut pas que ça s'affiche en ligne. Faut que ça s'affiche comme un planning […] en semaine […] en 3 […] en 1 ») :
     sous « Le jour », l'heure se choisit dans un petit planning qui suit la vue de SON Planning (agenda-vues.js, « loginail-agenda-vue ») :
     Jour = 1 colonne (le jour touché) ; 3 jours = le jour touché et les 2 suivants ; Semaine (et Mois) = la semaine du jour touché, lundi → dimanche.
     Les heures de haut en bas ; ses rendez-vous en bleu avec le prénom ; les places libres en vert, de la durée de la prestation
     (coupées à la place libre suivante pour qu'on puisse toucher chacune). Une place libre d'une autre colonne choisit aussi ce jour-là ;
     la date en haut d'une colonne choisit le jour. Avant : une grille de cases de 4 (« 9 h Fanny », « 10 h 30 libre »…). */
  /* 20/12 : V.pgVue = la vue choisie en pinçant (pour ce rendez-vous seulement) ; sinon celle de son Planning */
  const nbCol = () => { if (V && V.pgVue) return V.pgVue; let m = ""; try { m = localStorage.getItem("loginail-agenda-vue") || ""; } catch (e) {} return m === "3j" ? 3 : m === "semaine" || m === "mois" ? 7 : 1; };
  const joursPg = n => n === 1 ? [V.jour] : n === 3 ? [0, 1, 2].map(i => pj(V.jour, i)) : [0, 1, 2, 3, 4, 5, 6].map(i => pj(lundiDe(V.jour), i));
  let dePause = false, deHors = false;   /* 20/12 : le dernier petit planning montre au moins une place de pause → la légende le dit ; 22/12 : ou une heure hors horaires */
  function planning(nomC, qui) {
    const n = nbCol(), a0 = auj0(), d = duree(); dePause = false; deHors = false;
    const jours = joursPg(n);
    let A = 24 * 60, B = 0;
    const C = jours.map(j => {
      const choisi = meme(j, V.jour), passe = j < a0, H = passe ? null : heuresDu(j, choisi);
      const lib = H ? (libres(j, d, false, choisi) || []).slice() : [];
      if (H) pauseLibres(j, d, false, choisi).forEach(m => { if (!lib.includes(m)) lib.push(m); });   /* 20/12 : + les places de sa pause (pastel) */
      if (H && choisi) apresDernier(j, d).forEach(m => { if (!lib.includes(m)) lib.push(m); });   /* 22/12 : + juste après sa dernière cliente */
      if (choisi && V.heure != null && !lib.includes(V.heure) && heureOk()) lib.push(V.heure);
      lib.sort((x, y) => x - y);
      if (H && lib.some(m => surPause(j, m, d))) dePause = true;
      if (H && lib.some(m => horsHoraires(j, m, d))) { deHors = true; lib.forEach(m => { A = Math.min(A, m); B = Math.max(B, m + d); }); }   /* 22/12 : 8 h 30 choisie avant l'ouverture : le planning commence plus tôt */
      const j1 = +j + J;
      const rd = tousRdv().filter(r => { const a = +new Date(r.debut); return a >= +j && a < j1 && !estFermeBloc(r); })
        .map(r => ({ r, a: (+new Date(r.debut) - j) / 6e4, b: Math.min(1440, (+new Date(r.fin) - j) / 6e4) }))
        .filter(x => x.b > x.a && x.b - x.a < 20 * 60).sort((x, y) => x.a - y.a || y.b - x.b);
      if (H) { A = Math.min(A, H.d0); B = Math.max(B, H.f); }
      rd.forEach(x => { A = Math.min(A, x.a); B = Math.max(B, x.b); });
      /* deux rendez-vous en même temps : côte à côte, comme dans le Planning */
      let g = [], fin = -1; const clot = () => { const k = Math.max(1, ...g.map(x => x.c + 1)); g.forEach(x => { x.k = k; }); g = []; };
      rd.forEach(x => { if (x.a >= fin) clot(); let c = 0; while (g.some(y => y.c === c && y.b > x.a)) c++; x.c = c; g.push(x); fin = Math.max(fin, x.b); }); clot();
      return { j, choisi, passe, ferme: !H, lib, rd };
    });
    if (B <= A) { A = 9 * 60; B = 19 * 60; }
    A = Math.floor(A / 60) * 60; B = Math.ceil(B / 60) * 60;
    const hc = n === 7 ? m => Math.floor(m / 60) + "h" + (Math.round(m % 60) ? String(Math.round(m % 60)).padStart(2, "0") : "") : m => hDit(Math.round(m));   /* Semaine : « 10h30 », comme la Semaine du Planning (7 colonnes, petit iPhone) */
    const PXH = n === 1 ? 56 : n === 3 ? 50 : 44, y = m => ((m - A) / 60 * PXH).toFixed(1), haut = m => Math.max(15, m / 60 * PXH - 2).toFixed(1);
    const heures = []; for (let m = A + 60; m < B; m += 60) heures.push(m);
    const traits = heures.map(m => `<u style="top:${y(m)}px"></u>`).join("");
    let h = `<div class="nr-journee nr-pg nr-pg${n} nr-ap" style="--nr-pg-n:${n}">`;
    if (n > 1) h += `<div class="nr-pg-t"><i></i>${C.map(c => `<button type="button" class="nr-pg-j${c.choisi ? " on" : ""}" data-nr="jour" data-t="${+c.j}"${c.passe ? " disabled" : ""} aria-label="${esc(court(c.j))}">${JC[c.j.getDay()]}<b>${c.j.getDate()}</b></button>`).join("")}</div>`;
    h += `<div class="nr-pg-g" style="height:${((B - A) / 60 * PXH).toFixed(0)}px"><div class="nr-pg-hh">${heures.map(m => `<i style="top:${y(m)}px">${m / 60} h</i>`).join("")}</div>`;
    h += C.map(c => `<div class="nr-pg-c${c.choisi && n > 1 ? " on" : ""}${c.ferme ? " ferme" : ""}">${traits}${c.rd.map(x => {
      const a = Math.max(A, x.a), b = Math.min(B, x.b);
      return `<span class="nr-pb pris" style="top:${y(a)}px;height:${haut(b - a)}px;left:calc(${(x.c / x.k * 100).toFixed(2)}% + 2px);width:calc(${(100 / x.k).toFixed(2)}% - 4px)" aria-label="${esc(hDit(Math.round(x.a)))}, ${esc(qui(x.r))}, déjà pris"><b>${hc(x.a)}</b> <small>${esc(qui(x.r))}</small></span>`; }).join("")}${c.lib.map((m, i) => {
      const suiv = c.lib[i + 1], long = Math.min(d, suiv != null ? suiv - m : d, B - m), on = c.choisi && V.heure === m, pz = pastel(c.j, m, d), hh = pz && !surPause(c.j, m, d);
      return `<button type="button" class="nr-pb libre${pz ? " pz" : ""}${on ? " on" : ""}" data-nr="heure" data-m="${m}" data-t="${+c.j}" aria-pressed="${on}" aria-label="${esc(court(c.j))}, ${esc(hDit(m))}, ${hh ? "libre hors de tes horaires, fermé sur ton site" : pz ? "libre sur ta pause, fermé sur ton site" : "libre"}" style="top:${y(m)}px;height:${haut(long)}px"><b>${hc(m)}</b>${on && nomC ? ` <small>${esc(nomC)}</small>` : ""}</button>${on && Math.min(d, B - m) - long >= 10 ? `<i class="nr-suite" aria-hidden="true" style="top:${(+y(m + long) - 9).toFixed(1)}px;height:${((Math.min(d, B - m) - long) / 60 * PXH + 7).toFixed(1)}px"></i>` : ""}`; }).join("")}</div>`).join("");
    return h + "</div></div>";
  }
  /* 06/12 (Marie : « quand il y a marqué le nom de la cliente, je m'attends à mieux » ; « Version 1 ») : la cliente choisie, tout tient dans un résumé */
  const ESSAI = "1";
  const nbVisites = c => c && !c.neuve ? visites(c).length : 0;
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], MLc = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const nomPlein = c => c.neuve ? c.nom : nomCli(c);
  const rondDe = c => esc(((c.neuve ? c.nom : prenomDe(c))[0] || "?").toUpperCase());
  /* 14/12 (Marie : « le nom de la personne, juste en grand, sans truc blanc derrière », puis « 1 · Nom en grand », D285) :
     son nom en grand posé sur le fond (on le touche, ou « Changer », pour changer de cliente) ; dessous, avec de l'air,
     la prestation seule dans sa ligne blanche, comme « Le suivant » : « Pose gel, remplissage » / « 1 h 15, 45 €, comme la dernière fois ».
     Avant : un seul billet blanc (nom + « 1re visite faite », puis la prestation sous une petite phrase verte). */
  const nomPresta = t => String(t || "").replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase());   /* « Pose gel - Remplissage » → « Pose gel, remplissage » */
  function carteResume() {
    /* 16/12 (D318) : la prestation n'est plus ici : c'est la carte de blocPresta(), sous « Prestation », la même qu'avant la cliente */
    const c = V.cli;
    return `<div class="nr-haut nr-ap"><button type="button" class="nr-qui" data-nr="autre-cli"><span class="t"><b class="nr-nomg">${esc(nomPlein(c))}</b>${c.neuve ? "<small>Nouvelle cliente</small>" : ""}</span><span class="nr-chg">Changer</span></button></div>`;
  }
  /* 14/12 (Marie : « quand tu cliques sur prendre un rendez-vous, directement […] prendre le suivant comme à ses habitudes, 3 semaines jour pour jour », D285) :
     quand elle a déjà un rendez-vous prévu, « Le suivant, comme d'habitude » au-dessus du jour (calcul de modules/le-suivant.js : son rythme, même heure si libre) ;
     un toucher choisit la semaine, le jour et l'heure ; la ligne s'efface quand c'est déjà ce jour et cette heure. Remplace le bouton « Prendre le suivant » de la fiche. */
  /* 22/12 : 45 jours → « 6 semaines et 3 jours » (moins d'une semaine : rien à traduire) */
  const enSemaines = j => { const s = Math.floor(j / 7), r = j % 7; return [s ? s + " semaine" + (s > 1 ? "s" : "") : "", r ? r + " jour" + (r > 1 ? "s" : "") : ""].filter(Boolean).join(" et "); };
  /* 22/12 (Marie : « pour le jour, en bas, tu mets à partir d'aujourd'hui, et quand je clique dessus, que ça m'écrive combien de jours ») :
     sous les jours, une ligne qui dit d'où l'on compte ; un jour touché → le nombre exact de jours */
  /* 23/12 (Marie : « à partir de son précédent rendez-vous […] soit si elle en a pas, à partir d'aujourd'hui ») : on compte depuis son rendez-vous
     juste avant le jour touché (venu ou prévu, celui d'aujourd'hui compris, jamais une absence) ; pas de jour touché : depuis son dernier.
     Aucun avant : à partir d'aujourd'hui, comme avant. */
  function avantCeJour(jour) {
    if (!V.cli || V.cli.neuve || V.perso) return null;
    const L = tousRdv().filter(r => r.cliente_id === V.cli.id && r.statut !== "absente" && r.statut !== "annule").map(r => +jourDe(r.debut)).filter(t => !jour || t < +jour);
    return L.length ? new Date(Math.max(...L)) : null;
  }
  function ligneCompte() {
    const p = avantCeJour(V.jour);
    if (p) {
      const n = V.jour ? Math.round((V.jour - p) / J) : 0, an = p.getFullYear() < new Date().getFullYear() ? " " + p.getFullYear() : "",
        d = +p === +auj0() ? "d’aujourd’hui" : `du ${an ? dateCourte(p) + an : (p.getDate() === 1 ? "1er" : p.getDate()) + " " + MLc[p.getMonth()]}`.replace(/ /g, "\u00a0");
      return `<div class="nr-compte" role="status">À partir de son rendez-vous ${d}${n ? ` <span><b>${n} jour${n > 1 ? "s" : ""}</b>${n >= 7 ? ", soit " + enSemaines(n) : ""}</span>` : ""}</div>`;
    }
    if (!V.jour) return `<div class="nr-compte">À partir d’aujourd’hui</div>`;
    const j = Math.round((V.jour - auj0()) / J); if (j < 0) return "";
    return `<div class="nr-compte" role="status">${j === 0 ? "C’est aujourd’hui" : `À partir d’aujourd’hui : <b>${j} jour${j > 1 ? "s" : ""}</b>${j >= 7 ? ` <span>soit ${enSemaines(j)}</span>` : ""}`}</div>`;
  }
  const suivantDe = () => V.cli && !V.cli.neuve && !V.perso && window.__suivantPour ? window.__suivantPour(V.cli) : null;
  function ligneSuivant() {
    const s = suivantDe(); if (!s || s.vide) return "";
    const j = jourDe(s.jour); if (V.jour && +V.jour === +j && (s.heure == null || V.heure === s.heure)) return "";
    const jl = JL[j.getDay()], nb = x => String(x).replace(/ /g, "\u00a0"),   /* « 6 janvier » et « 11 h » ne se coupent jamais en deux lignes */
      t = jl.charAt(0).toUpperCase() + jl.slice(1) + " " + nb(j.getDate() + " " + MLc[j.getMonth()]) + (s.heure != null ? ", " + nb(hDit(s.heure)) : "");
    return `<div class="nr-sous nr-sv-t nr-ap"><b>Le suivant${s.habitude ? ", comme d’habitude" : ""}</b></div><button type="button" class="nr-lg nr-sv nr-ap" data-nr="suivant"><span class="nr-ic">${ico.suivant}</span><span class="t"><b>${esc(t)}</b><small>${s.loin ? "1re place libre, " + Math.round(s.ecart / 7) + " semaines après" : s.ecart % 7 ? enSemaines(s.ecart) + " après" : enSemaines(s.ecart) + " jour pour jour"}</small></span>${ico.dr}</button>`;
  }
  /* 22/12 (Marie : « est-ce qu'on peut pas mettre le prévenir dès qu'une place se libère là-dedans ? ») : pas de place entre 2 et 4 semaines →
     sous « Le suivant », une ligne qui la met dans la liste d'attente existante (D187, D320), seulement pour les jours où elle devrait revenir.
     Une place se libère un de ces jours : l'Accueil la propose, ou Loginail prévient tout seul si l'interrupteur est allumé. Un 2e toucher la retire. */
  const ymdA = d => window.__att.ymd(d);
  const enAttente = s => { const J = new Set(s.attente.map(ymdA)); return window.__att.liste().filter(a => a.cliente_id === V.cli.id && a.origine === "pro" && J.has(String(a.jour).slice(0, 10))); };
  function ligneAttente() {
    const s = suivantDe(); if (!s || !s.loin || !(s.attente || []).length || !window.__att) return "";
    const a = s.attente[0], z = s.attente[s.attente.length - 1], n = d => d.getDate() === 1 ? "1er" : d.getDate(), nb = x => String(x).replace(/ /g, "\u00a0");
    const dates = +a === +z ? nb("le " + n(a) + " " + MLc[a.getMonth()]) : "entre " + nb("le " + n(a) + (a.getMonth() === z.getMonth() ? "" : " " + MLc[a.getMonth()])) + " et " + nb("le " + n(z) + " " + MLc[z.getMonth()]);
    const on = enAttente(s).length > 0, auto = window.__attAuto && window.__attAuto.on();
    return `<button type="button" class="nr-lg nr-att nr-ap${on ? " on" : ""}" data-nr="attente" aria-pressed="${on}"><span class="nr-ic">${on ? ico.coche : ico.cloche}</span><span class="t"><b>${on ? esc(prenomDe(V.cli)) + " est en attente" : "Prévenir dès qu’une place se libère"}</b><small>${on ? (auto ? "Elle aura un SMS, " : "Ton Accueil te le dira, ") + dates : dates.charAt(0).toUpperCase() + dates.slice(1)}</small></span>${on ? '<span class="nr-ret">Retirer</span>' : ""}</button>`;
  }
  let attEnvoi = false;
  async function attendre() {
    const s = suivantDe(); if (attEnvoi || !s || !(s.attente || []).length) return; const c = V.cli, deja = enAttente(s), prenom = prenomDe(c);
    if (!deja.length && String(c.telephone || "").replace(/\D/g, "").length < 10) return dit("Ajoute son numéro dans sa fiche");
    attEnvoi = true;
    try {
      let r;
      if (deja.length) r = await sb.from("liste_attente").delete().in("id", deja.map(a => a.id));
      else { const p = laP(), pris = new Set(window.__att.liste().filter(a => a.cliente_id === c.id).map(a => String(a.jour).slice(0, 10)));
        r = await sb.from("liste_attente").insert(s.attente.map(ymdA).filter(j => !pris.has(j)).map(jour => ({ pro_id: S.user.id, jour, prenom: String(c.prenom || "").replace(/^@+/, "").trim().slice(0, 60) || prenom, telephone: String(c.telephone).slice(0, 30), email: c.email || null,
          presta: String((p && p.nom) || "Rendez-vous").slice(0, 120), duree: duree(), origine: "pro", cliente_id: c.id }))); }
      if (r.error) throw r.error;
      await window.__att.charge(true); if (navigator.vibrate) navigator.vibrate(4);
      if (V && V.cli === c) dessine();
    } catch (e) { console.error(e); dit("Oups, ça n’a pas marché. Réessaie."); }
    finally { attEnvoi = false; }
  }
  /* elle a sa place : un rendez-vous noté dans la période où elle attendait → elle n'attend plus (les autres jours s'effacent aussi) */
  async function finAttente(id, jour) {
    try { if (!window.__att) return; const L = window.__att.liste().filter(a => a.cliente_id === id && a.origine === "pro" && a.jour !== "tous"), J = L.map(a => String(a.jour).slice(0, 10)).sort(), j = ymdA(jour);
      if (!J.length || j < J[0] || j > J[J.length - 1]) return;
      const { error } = await sb.from("liste_attente").delete().in("id", L.map(a => a.id)); if (!error) await window.__att.charge(true); } catch (e) { console.warn("fin d'attente", e); }
  }
  function quandBillet() {
    const f = V.heure + duree();
    return `<div class="nr-billet nr-quand nr-ap"><button type="button" class="nr-bl" data-nr="rouvre"><span class="nr-qcal">${ico.cal}</span><span class="t"><small>Quand</small><b>${JL[V.jour.getDay()]} ${V.jour.getDate()} ${MLc[V.jour.getMonth()]}, ${hDit(V.heure)}</b><small>jusqu’à ${hDit(f)}</small></span>${ico.dr}</button></div>`;
  }

  function entete() {   /* le titre suit : « Nouveau rendez-vous » ou « Rendez-vous perso » */
    const t = fiche() && fiche().querySelector(":scope > .nr-tete h3"); if (t) t.textContent = V.perso ? "Rendez-vous perso" : "Nouveau rendez-vous"; const pl = fiche() && fiche().querySelector(".nr-corps .nr-seg"); if (pl && pl.classList.contains("on") !== !!V.perso) { void pl.offsetWidth; pl.classList.toggle("on", !!V.perso); } V.pv = !!V.perso;
  }


  function bas() {
    if (V.perso) return basPerso();
    const ok = V.cli && (V.p != null || !bases().length) && V.jour && V.heure != null;
    if (V.conflit) return `<div class="nr-q"><b>Cette heure vient d’être prise.</b><span>Tu veux noter ce rendez-vous quand même ?</span><div><button type="button" data-nr="conflit-non">Non</button><button type="button" class="oui" data-nr="conflit-oui">Oui, le noter</button></div></div>`;
    const t = !V.cli ? "Choisis la cliente" : V.p == null && bases().length ? "Choisis la prestation" : !V.jour ? "Choisis le jour" : V.heure == null ? "Choisis l’heure" : "";
    if (!ok) return `<button type="button" class="nr-noter attend" data-nr="noter" aria-disabled="true">${t}</button>`;
    const nom = V.cli.neuve ? String(V.cli.nom).split(" ")[0] : prenomDe(V.cli), p = laP();
    return `<button type="button" class="nr-noter" data-nr="noter">${V.enCours ? "Un instant…" : "Noter le rendez-vous"}${ESSAI === "1" ? "" : `<small>${esc([nom, p && p.nom, court(V.jour) + " à " + hDit(V.heure)].filter(Boolean).join(" · "))}</small>`}</button>`;
  }
  function basPerso() {
    const tj = V.pd === "jour", ok = V.pd != null && V.jour && (tj || V.heure != null);
    if (V.conflit) return `<div class="nr-q"><b>Cette heure vient d’être prise.</b><span>Tu veux le noter quand même ?</span><div><button type="button" data-nr="conflit-non">Non</button><button type="button" class="oui" data-nr="conflit-oui">Oui, le noter</button></div></div>`;
    if (!ok) return `<button type="button" class="nr-noter attend" data-nr="noter" aria-disabled="true">${V.pd == null ? "Choisis combien de temps" : !V.jour ? "Choisis le jour" : "Choisis l’heure"}</button>`;
    return `<button type="button" class="nr-noter" data-nr="noter">${V.enCours ? "Un instant…" : "Noter le rendez-vous perso"}<small>${esc([V.quoi.trim() || "Perso", court(V.jour) + (tj ? "" : " à " + hDit(V.heure)), pdNom().toLowerCase()].join(" · "))}</small></button>`;
  }
  /* « Autres prestations » ouvert (D318) : rien de tapé = le reste rangé par Mains / Pieds / Dépose / Autres ;
     quelque chose de tapé = TOUTES les prestations qui vont (sans accents), les 5 du haut comprises */
  function listeTout() {
    const L = P(), q = sansAcc(V.q), { reste, hb } = listes(), N = compte();
    if (q) {
      const res = bases().filter(i => sansAcc(L[i].nom).split(/[\s\-’',]+/).some(m => m.startsWith(q)) || sansAcc(L[i].nom).includes(q))
        .sort((a, b) => (N[L[b].nom] || 0) - (N[L[a].nom] || 0) || a - b);
      return res.length ? res.map(i => lignePresta(i, hb)).join("") : `<div class="nr-rien">Aucune prestation « ${esc(V.q.trim())} »</div>`;
    }
    return GROUPES.map(g => { const l = reste.filter(i => groupe(L[i]) === g); if (!l.length) return "";
      return `<div class="nr-groupe">${g}</div>${l.map(i => lignePresta(i, hb)).join("")}`; }).join("");
  }

  const fiche = () => E.querySelector(".feuille .fc > .nr");
  /* 24/12 (Marie : « le clavier, il faut le laisser ouvert […] pour écrire directement dans client ou perso […] des fois quand je vais dans perso, il est un petit peu buggé ») :
     Cliente <-> Perso remplaçait la case par une autre : l'iPhone baissait puis remontait le clavier. Maintenant c'est LA MÊME case qui change de nom
     (« Tape son prénom » / « C'est quoi ? ») : le curseur ne la quitte jamais, le clavier ne bouge pas. Seul ce qui est dessous est redessiné. */
  const enEcrit = () => { const a = document.activeElement; return a && (a.id === "nr-cli" || a.id === "nr-quoi") ? a : null; };
  /* poser le doigt sur « Cliente » ou « Perso » retirait déjà le curseur de la case, avant même le toucher : ici il y reste */
  document.addEventListener("mousedown", e => { if (enEcrit() && e.target.closest && e.target.closest("#E .nr .nr-seg")) e.preventDefault(); }, true);
  function memeCase(corps, h) {
    const rang = corps.querySelector(":scope > .nr-rang"), i = enEcrit(); if (!rang || !i || !rang.contains(i)) return false;
    const t = document.createElement("div"); t.innerHTML = h;
    const r2 = t.querySelector(":scope > .nr-rang"), i2 = r2 && r2.querySelector("input"); if (!i2) return false;
    ["id", "placeholder", "maxlength", "autocapitalize", "enterkeyhint", "aria-label"].forEach(k => i2.hasAttribute(k) ? i.setAttribute(k, i2.getAttribute(k)) : i.removeAttribute(k));
    if (i.value !== i2.value) i.value = i2.value;
    const l = i.closest("label"), l2 = i2.closest("label"), d = l.querySelector("svg"), d2 = l2.querySelector("svg"); l.className = l2.className; if (d && d2) d.replaceWith(d2);
    const b2 = r2.querySelectorAll(".nr-seg button"); rang.querySelectorAll(".nr-seg button").forEach((b, n) => b2[n] && b.setAttribute("aria-pressed", b2[n].getAttribute("aria-pressed")));
    r2.remove(); [...corps.childNodes].forEach(n => { if (n !== rang) n.remove(); }); rang.after(...t.childNodes);
    return true;
  }
  function dessine(focus, garde) {
    const nr = fiche(); if (!nr || !V) return; finRetrecit();
    const corps = nr.querySelector(".nr-corps"), sc = E.querySelector(".feuille"), haut = sc ? sc.scrollTop : 0;
    const petite0 = V.depart === "heure" && !V.rouvre && V.jour && V.heure != null;
    let h;
    if (ESSAI === "1" && V.cli && !V.perso) h = carteResume() + blocPresta() + (petite0 ? quandBillet() : "");
    else h = blocCliente() + (V.perso ? "" : blocPresta());
    /* 06/12 (Marie : « quand je clique déjà sur le jour, ça sert à rien de l'ouvrir en grand ») : le jour et l'heure sont déjà choisis →
       la fenêtre prend seulement la hauteur de ce qu'elle contient (comme la liste d'attente vide) ; « Changer » → elle redevient grande */
    const petite = V.depart === "heure" && !V.rouvre && V.jour && V.heure != null;
    if (sc) sc.classList.toggle("nr-court", !!petite);
    /* 16/12 (Marie, vidéo 12 h 31 : « quand je tape le prénom […] ça se met tout en haut et puis après ça se remet en bas […] quand il y en a beaucoup,
       la recherche, elle est à un certain endroit ; quand il y en a moins, elle est beaucoup plus basse ») : la petite fenêtre suivait la hauteur de
       la liste trouvée, donc la case montait et descendait à chaque lettre. Pendant qu'elle cherche, la fenêtre est GRANDE (comme Plans ou Contacts) :
       la case reste fixe en haut, seule la liste sous elle change. La cliente choisie → la fenêtre redevient petite. */
    if (V.cli) V.rech = false;   /* 24/12 : « Perso » aussi garde la grande fenêtre tant qu'elle écrit (avant : la case tombait derrière le clavier) */
    if (sc) sc.classList.toggle("nr-cherche", !!(petite && V.rech));
    if (petite && ESSAI === "1" && V.cli && !V.perso) {}
    else if (petite) h += V.perso && rondBas() ? "" : quandHTML();
    else h += (laP() ? ligneSuivant() + ligneAttente() : "") + blocJours() + blocJournee();
    /* 20/12 (Marie : « quand on swipe […] il y a le prénom le nom et l'écriture changée qui saute ») : chaque redessin (changer de semaine,
       toucher un jour, une heure…) refaisait apparaître TOUT ce qui était déjà là (fondu + 4 px vers le bas) : le nom de la cliente
       sautait à chaque semaine glissée. Seul ce qui arrive vraiment apparaît ; ce qui était déjà affiché reste immobile. */
    const deja = new Set([...corps.querySelectorAll(".nr-ap")].map(x => x.className));
    if (!(garde && memeCase(corps, h))) {
      /* la case va disparaître : le clavier se ferme d'abord proprement (sinon l'iPhone garde l'écran poussé, voir fermeClavier) */
      const a = enEcrit(); if (a && !focus && corps.contains(a)) a.blur();
      corps.innerHTML = h; }
    poseCadran(); entete(); V.anime = false;
    if (deja.size) corps.querySelectorAll(".nr-ap").forEach(x => { if (deja.has(x.className)) x.style.animation = "none"; });
    nr.querySelector(".nr-bas").innerHTML = bas();
    /* 24/12 (Marie : « quand est-ce qu'on l'enlève ? ») : ouverte par le +, tant qu'elle n'a pas choisi de cliente, « En noter plusieurs d'un coup »
       collée sous le bouton (visible sans descendre, même dans Safari), mène à « Écrire mes rendez-vous ». 30 jours sans s'en servir : la ligne s'en va toute seule (rdv-lignes.js). */
    /* 24/12 : en Perso elle garde sa place, vide : le bouton du bas ne bouge pas entre Cliente et Perso */
    if (V.depart === "plus" && !V.cli && window.rdvLignes && window.rdvLignes.proposee && window.rdvLignes.proposee())
      nr.querySelector(".nr-bas").insertAdjacentHTML("beforeend", `<button type="button" class="nr-plusieurs" data-plusieurs${V.perso ? ' style="visibility:hidden" tabindex="-1" aria-hidden="true"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>En noter plusieurs d’un coup</button>`);
    const no = nr.querySelector(".nr-note"); if (no) { no.hidden = !V.note; no.textContent = V.note; }
    if (sc) sc.scrollTop = haut;
    if (focus) { const i = nr.querySelector("#nr-cli"); if (i && vaMonter()) poseCurseur("nr-cli"); else if (i) { i.focus({ preventScroll: true }); const n = i.value.length; try { i.setSelectionRange(n, n); } catch (e) {} } }
  }
  /* ---------- 16/12 (D318) : la carte de la prestation s'ouvre et se ferme SUR PLACE (sans tout redessiner : la liste se déplie sous le doigt) ---------- */
  const laCarte = () => fiche() && fiche().querySelector(".nr-carte");
  /* la liste dépasse en bas (sous le bouton « Noter ») : la fenêtre défile doucement pour la montrer, sans faire sortir le haut de la carte */
  function montreCarte(quoi) {
    const c = laCarte(), sc = E.querySelector(".feuille.nr-f"); if (!c || !sc) return;
    const choix = c.querySelector(".nr-choix"), dedans = c.querySelector(".nr-depli>div"), b = fiche().querySelector(".nr-bas");
    const rc = c.getBoundingClientRect(), rs = sc.getBoundingClientRect();
    const fin = quoi ? quoi.getBoundingClientRect().bottom : rc.top + choix.offsetHeight + (dedans ? dedans.scrollHeight : 0);
    const limite = Math.min(rs.bottom, b ? b.getBoundingClientRect().top + 8 : rs.bottom);
    if (fin <= limite) return;
    const d = Math.min(fin - limite + 12, rc.top - rs.top - 56);   /* le haut de la carte reste visible */
    if (d > 0) sc.scrollBy({ top: d, behavior: reduit() ? "auto" : "smooth" });
  }
  function bascule(ouvre, apres) {
    const c = laCarte(); if (!c || !ouvrable()) return;
    V.prestaOuverte = ouvre;
    if (ouvre) { const pl = c.querySelector(".nr-pl"); if (pl) pl.innerHTML = listeCarte(); }   /* la liste repart des 5 (ou de la recherche gardée) */
    c.classList.toggle("ouverte", ouvre);
    const ch = c.querySelector(".nr-choix"); if (ch) ch.setAttribute("aria-expanded", ouvre);
    const pe = fiche().querySelector(".nr-petits"); if (pe) pe.classList.toggle("nr-cache", ouvre);
    /* après le gros du dépliage (sinon la fenêtre ne peut pas encore défiler assez : la liste n'a pas sa hauteur) */
    if (ouvre) setTimeout(() => { if (V && V.prestaOuverte) montreCarte(); }, apres || (reduit() ? 0 : 200));
    else { const a = document.activeElement; if (a && a.id === "nr-cherche-p") a.blur(); V.autres = false; V.q = ""; }
  }
  /* la cliente vient d'être choisie et rien n'est encore choisi (nouvelle cliente, ou pas de dernière visite) : la carte s'ouvre toute seule, en se dépliant */
  function ouvreSiRien() {
    if (!V || V.perso || !V.cli || V.p != null || !ouvrable()) return;
    V.prestaOuverte = false; dessine();
    /* le défilement attend que remetVue() ait remis la fenêtre en haut (clavier fermé, 350 ms) */
    requestAnimationFrame(() => requestAnimationFrame(() => { if (V && V.p == null) bascule(true, 420); }));
  }
  /* une ligne touchée : la coche tout de suite, puis 0,16 s après la carte se referme et montre la nouvelle prestation */
  function choisitPresta(i) {
    const c = laCarte(); if (!c) return;
    c.querySelectorAll(".nr-l").forEach(l => { const on = +l.dataset.i === i; l.classList.toggle("on", on); l.setAttribute("aria-pressed", on); });
    const a = document.activeElement; if (a && a.id === "nr-cherche-p") a.blur();
    if (V.attendChoix) clearTimeout(V.attendChoix);
    V.attendChoix = setTimeout(() => {
      if (!V) return; V.attendChoix = 0;
      V.prestaFixe = false; V.p = i; V.plus = []; sortHeure();
      V.prestaOuverte = true; V.anime = true; dessine();   /* dessinée encore ouverte… */
      const n = laCarte(); V.prestaOuverte = false; V.autres = false; V.q = "";
      if (!n) return;
      void n.offsetHeight; n.classList.remove("ouverte");   /* …puis elle se referme (0,3 s) */
      const ch = n.querySelector(".nr-choix"); if (ch) ch.setAttribute("aria-expanded", "false");
      const pe = fiche().querySelector(".nr-petits"); if (pe) { pe.classList.remove("nr-cache"); pe.classList.add("nr-ap"); }
    }, reduit() ? 0 : 160);
  }
  /* « Autres prestations » : la case « Chercher une prestation » à sa place, puis le reste par famille (la carte grandit sur place) */
  function ouvreAutres() {
    const c = laCarte(), pl = c && c.querySelector(".nr-pl"); if (!pl) return;
    V.autres = true; V.q = ""; pl.innerHTML = listeCarte();
    const cp = pl.querySelector(".nr-cp"); if (cp) setTimeout(() => montreCarte(cp.nextElementSibling && cp.nextElementSibling.querySelector(".nr-l") || cp), 30);
  }
  /* une lettre tapée : seule la liste sous la case change (la case et le clavier ne bougent pas) ; la case reste à sa place à l'écran si possible */
  function chercheP(v) {
    const c = laCarte(), pl = c && c.querySelector(".nr-pl"), i = pl && pl.querySelector("#nr-cherche-p"), sc = E.querySelector(".feuille.nr-f");
    V.q = v; if (!pl || !i) return;
    const y0 = i.getBoundingClientRect().top;
    const cinq = pl.querySelector(".nr-cinq"); if (cinq) cinq.hidden = !!sansAcc(V.q);
    const tl = pl.querySelector(".nr-tl"); if (tl) tl.innerHTML = listeTout();
    const d = i.getBoundingClientRect().top - y0; if (sc && d) sc.scrollTop += d;
  }
  /* 14/12 (Marie : « j'ai appuyé sur un prénom, mon téléphone s'est mis en grand et je ne vois plus le prénom ») : sur iPhone, le clavier
     était encore ouvert quand la case « Tape son prénom » disparaissait (remplacée par la carte de la cliente) → l'iPhone gardait l'écran
     poussé / agrandi pour la case qui n'existait plus. On ferme d'abord le clavier proprement, puis on remet l'écran à sa place :
     page en haut, fenêtre en haut (la cliente choisie est tout en haut), échelle 1 si l'iPhone avait agrandi. */
  function fermeClavier() { const q = document.activeElement; if (q && q.id === "nr-cli") q.blur(); }
  function remetVue() {
    const remet = () => {
      if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
      const sc = E.querySelector(".feuille.nr-f"); if (sc) sc.scrollTop = 0;
      const vv = window.visualViewport, m = document.querySelector('meta[name="viewport"]');
      if (vv && vv.scale > 1.01 && m) { const c = m.content; m.content = c + ",maximum-scale=1.0"; requestAnimationFrame(() => { m.content = c; }); }
    };
    remet(); setTimeout(remet, 350);   /* encore une fois quand le clavier a fini de descendre */
  }
  function ouvrir(depart, jour, m, o) {
    /* 09/12 soir : ouverte depuis la fiche d'une cliente → la flèche de retour ramène à SA fiche (sinon elle ferme, comme la croix) */
    const deFiche = o && o.cli && !o.cli.neuve && E.classList.contains("fe") && E.querySelector('.feuille .fc [data-fi="prdv"]') ? o.cli.id : null;
    neuf(depart, jour, m); dejaRempli(o); V.retourFiche = deFiche;
    ouvre(`<div class="nr"><div class="nr-tete"><h3>Nouveau rendez-vous</h3></div><p class="nr-note" hidden></p><div class="nr-corps"></div><div class="nr-bas"></div></div>`);
    const f = E.querySelector(".feuille"); if (f) f.classList.add("nr-f");
    /* 09/12 soir (Marie : « une flèche en haut à gauche, exactement comme font Apple ») : la croix devient une flèche de retour, en haut à gauche */
    /* 14/12 (Marie : « à gauche, c'est toujours la flèche pour revenir en arrière, et à droite, c'est la croix ») : la croix RESTE une croix, à droite ;
       la flèche ‹ à gauche est posée par fleche-retour.js seulement quand on vient d'une autre fenêtre (fiche d'une cliente, « Une place pour… »),
       et elle y ramène. Ouverte depuis le Planning ou l'Accueil : la croix seule. (Avant : la croix devenait une flèche et il n'y avait plus de croix.) */
    dessine();
    if (o && o.cli) ouvreSiRien();   /* 16/12 (D318) : sa fiche, sans dernière prestation : la carte s'ouvre toute seule */
  }
  window.ouvreNouveauRdv = ouvrir;
  /* 16/12 (Marie : « quand je fais retour, ça doit me remettre sur Nouveau rendez-vous, [la cliente], la prestation, et Quand ») :
     « Quand » (ou « Changer ») déplie les créneaux DANS la même fenêtre ; la flèche ‹ les replie d'abord et ramène au résumé
     (cliente, prestation, quand). L'heure choisie entre-temps est gardée ; sans heure choisie, on remet celle d'avant.
     Un 2e ‹ ramène à la fenêtre d'avant (le créneau du Planning). fleche-retour.js demande ces deux fonctions. */
  window.__nrSousEtape = () => !!(V && V.rouvre && V.avantRouvre && fiche());
  window.__nrReplie = () => {
    if (!window.__nrSousEtape()) return false;
    const a = V.avantRouvre;
    if (!(V.jour && V.heure != null && heureOk())) { V.jour = a.jour; V.heure = a.heure; V.lundi = a.lundi; }
    V.rouvre = false; V.avantRouvre = null; V.cal = false; V.calMois = null; V.autreHeure = false; V.conflit = false;
    dessine();
    const sc = E.querySelector(".feuille"); if (sc) sc.scrollTop = 0;
    return true;
  };

  /* ---------- la semaine suit le doigt (glisser à gauche = semaine suivante) ---------- */
  const peutReculer = () => V && V.lundi > debutDe(auj0());   /* la bande d'avant commencerait avant aujourd'hui */
  function ressort(b) { b.style.transition = "transform .3s cubic-bezier(.2,.9,.25,1.2)"; b.style.transform = "translateX(0)"; }
  function changeSemaine(sens) {
    const nr = fiche(), b = nr && nr.querySelector(".nr-bande");
    if (sens < 0 && !peutReculer()) { if (b) ressort(b); return; }
    const pose = () => { V.lundi = pj(V.lundi, 7 * sens); V.calMois = null; dessine(); };
    if (!b || reduit()) return pose();
    const w = b.offsetWidth + 12;
    b.style.transition = "transform .18s cubic-bezier(.3,.6,.4,1), opacity .18s ease-in"; b.style.transform = `translateX(${-sens * w}px)`; b.style.opacity = "0";
    setTimeout(() => { pose(); const nb = fiche() && fiche().querySelector(".nr-bande"); if (!nb) return;
      nb.style.transition = "none"; nb.style.transform = `translateX(${sens * w}px)`; nb.style.opacity = "0"; void nb.offsetWidth;
      nb.style.transition = "transform .28s cubic-bezier(.2,.9,.25,1), opacity .2s ease-out"; nb.style.transform = "translateX(0)"; nb.style.opacity = "1"; }, 170);
  }
  let G = null;
  document.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest("#E .nr .nr-bande"); if (!b || !V) return;
    G = { x: e.clientX, y: e.clientY, dx: 0, parti: false, b, id: e.pointerId, hist: [[e.timeStamp, e.clientX]] }; });
  document.addEventListener("pointermove", e => {
    if (!G || e.pointerId !== G.id) return;
    const dx = e.clientX - G.x, dy = e.clientY - G.y;
    if (!G.parti) { if (Math.abs(dx) < 8) return; if (Math.abs(dy) > Math.abs(dx)) { G = null; return; }
      G.parti = true; try { G.b.setPointerCapture(e.pointerId); } catch (x) {} G.b.style.transition = "none"; }
    let x = dx; if (dx > 0 && !peutReculer()) x = dx * 60 / (60 + Math.abs(dx)) * 1.2;   /* résiste : pas de semaine passée */
    G.dx = dx; G.b.style.transform = `translateX(${x}px)`;
    G.hist.push([e.timeStamp, e.clientX]); if (G.hist.length > 5) G.hist.shift();
  });
  const lache = e => {
    if (!G || e.pointerId !== G.id) return; const g = G; G = null; if (!g.parti) return;
    const bloque = ev => { ev.stopPropagation(); ev.preventDefault(); };
    addEventListener("click", bloque, true); setTimeout(() => removeEventListener("click", bloque, true), 80);
    const [t0, x0] = g.hist[0], [t1, x1] = g.hist[g.hist.length - 1], v = (x1 - x0) / Math.max(1, t1 - t0), w = g.b.offsetWidth;
    if (g.dx < -w * .25 || v < -.35) changeSemaine(1); else if (g.dx > w * .25 || v > .35) changeSemaine(-1); else ressort(g.b);
  };
  document.addEventListener("pointerup", lache); document.addEventListener("pointercancel", lache);
  /* 17/12 (Marie : « quand mon doigt est sur le jour dans Nouveau rendez-vous, ça fait bouger l'écran et ça me gonfle ») :
     un doigt jamais tout à fait droit faisait AUSSI défiler la fenêtre vers le haut ou le bas pendant qu'elle changeait de semaine.
     Dès que le geste part sur le côté, la fenêtre ne défile plus (comme les pages de l'iPhone) ; un geste vers le haut ou le bas défile comme avant. */
  document.addEventListener("touchmove", e => {
    if (!G || !e.cancelable || e.touches.length !== 1) return;
    const t = e.touches[0], dx = Math.abs(t.clientX - G.x), dy = Math.abs(t.clientY - G.y);
    if (G.parti || (dx >= 3 && dx >= dy)) e.preventDefault();
  }, { capture: true, passive: false });

  /* ---------- 20/12 : « Autre date » : le mois suit le pouce (voir calendrier()) ----------
     Le doigt est suivi 1 pour 1 dès 8 px de côté (un geste surtout vertical fait défiler la fenêtre comme avant).
     Au lâcher : plus de 30 % de la largeur, ou un petit coup rapide → le mois d'à côté arrive (ressort sans rebond, parti à la vitesse du doigt) ;
     sinon il revient. Rattrapé en plein vol : on y est tout de suite, et on repart de là. « Réduire les animations » : pas de glissé, le mois change. */
  const W3 = 17, ECART_M = 12;
  let CM = null, RM = 0, finM = null, avaleM = 0;
  /* le doigt (ou la souris) qui vient de faire glisser le mois ne choisit pas le jour sous lui ; posé AVANT la réception des touchers de la fiche */
  addEventListener("click", e => { if (Date.now() - avaleM < 80 && e.target.closest && e.target.closest("#E .nr .nr-cal")) { avaleM = 0; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  const pisteM = () => { const nr = fiche(); return nr && nr.querySelector(".nr-cal .nr-cpiste"); };
  function arriveM(sens) {
    const m0 = moisCal(); V.calMois = new Date(m0.getFullYear(), m0.getMonth() + sens, 1);
    dessine();
    const nr = fiche(); if (nr) nr.querySelectorAll(".nr-ap").forEach(x => { x.style.animation = "none"; });   /* rien ne réapparaît */
  }
  /* ressort sans rebond (amortissement critique, ~0,35 s) ; x = décalage depuis le mois du milieu */
  function ressortM(p, x, cible, v0, pas, apres) {
    cancelAnimationFrame(RM); const x0 = x - cible, t0 = performance.now();
    if (x0 && (v0 + W3 * x0) * x0 < 0) v0 = -W3 * x0;   /* un lancer très fort ne dépasse pas sa place */
    const pose = xx => { p.style.transform = `translateX(${xx - pas}px)`; };
    finM = () => { cancelAnimationFrame(RM); RM = 0; finM = null; pose(cible); apres(); };
    const pas1 = now => {
      if (!p.isConnected) { RM = 0; finM = null; return; }
      const t = (now - t0) / 1000, e = Math.exp(-W3 * t), xx = cible + (x0 + (v0 + W3 * x0) * t) * e, vv = (v0 - W3 * (v0 + W3 * x0) * t) * e;
      if (Math.abs(xx - cible) < .5 && Math.abs(vv) < 12) { finM(); return; }
      pose(xx); RM = requestAnimationFrame(pas1);
    };
    RM = requestAnimationFrame(pas1);
  }
  const libereM = p => { p.style.transform = ""; p.style.willChange = ""; };
  /* les flèches ‹ › : le même glissé */
  function glisseMois(sens) {
    if (finM) finM();
    if (sens < 0 && !peutMoisAvant()) return;
    const p = pisteM(); if (!p || reduit()) return arriveM(sens);
    const pas = p.offsetWidth + ECART_M; p.style.willChange = "transform";
    ressortM(p, 0, -sens * pas, 0, pas, () => arriveM(sens));
  }
  document.addEventListener("pointerdown", e => {
    if (!V || !e.isPrimary || (e.pointerType === "mouse" && e.button)) return;
    if (!(e.target.closest && e.target.closest("#E .nr .nr-cal .nr-cvue"))) return;
    if (finM) finM();
    const p = pisteM(); if (!p) return;
    CM = { x0: e.clientX, sx: e.clientX, y0: e.clientY, id: e.pointerId, p, on: false, x: 0, tot: 0, pas: p.offsetWidth + ECART_M, h: [[e.timeStamp, e.clientX]] };
  });
  document.addEventListener("pointermove", e => {
    const g = CM; if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (!g.on) {
      if (Math.abs(dx) < 8) return; if (Math.abs(dy) > Math.abs(dx)) { CM = null; return; }
      g.on = true; g.x0 = e.clientX; try { g.p.setPointerCapture(e.pointerId); } catch (x) {} g.p.style.willChange = "transform";
    }
    let x = e.clientX - g.x0;
    if (x > 0 && !peutMoisAvant()) x = x * 60 / (60 + x) * 1.2;   /* résiste : pas de mois passé */
    g.x = x; g.tot = e.clientX - g.sx; g.p.style.transform = `translateX(${x - g.pas}px)`;
    g.h.push([e.timeStamp, e.clientX]); if (g.h.length > 6) g.h.shift();
  });
  const lacheM = e => {
    const g = CM; if (!g || e.pointerId !== g.id) return; CM = null; if (!g.on) return;
    avaleM = Date.now();
    const t1 = g.h[g.h.length - 1][0], h = g.h.filter(s => t1 - s[0] <= 100), [ta, xa] = h[0], [tb, xb] = h[h.length - 1];
    const v = e.type === "pointercancel" ? 0 : (xb - xa) / Math.max(16, tb - ta) * 1000;   /* px/s, sur les 100 dernières ms */
    /* 20/12 (Marie : « je dois swipe avec le pouce ») : décidé sur TOUT le trajet du pouce (les 8 premiers px comptent) ; un petit coup de pouce suffit (300 px/s) */
    let sens = g.tot < -g.pas * .25 || v < -300 ? 1 : g.tot > g.pas * .25 || v > 300 ? -1 : 0;
    if (sens < 0 && !peutMoisAvant()) sens = 0;
    if (reduit()) { libereM(g.p); if (sens) arriveM(sens); return; }
    ressortM(g.p, g.x, -sens * g.pas, sens ? v : v * .3, g.pas, () => sens ? arriveM(sens) : libereM(g.p));
  };
  document.addEventListener("pointerup", lacheM); document.addEventListener("pointercancel", lacheM);
  document.addEventListener("touchmove", e => {
    const g = CM; if (!g || !e.cancelable || e.touches.length !== 1) return;
    const t = e.touches[0], dx = Math.abs(t.clientX - g.x0), dy = Math.abs(t.clientY - g.y0);
    if (g.on || (dx >= 3 && dx >= dy)) e.preventDefault();
  }, { capture: true, passive: false });

  /* ---------- 18/12 (Marie : « quand j'ai cliqué sur le jour pour prendre un nouveau rendez-vous, c'est très bien, je veux juste pouvoir swiper
     avec mon pouce à gauche et à droite et que ça me change mes semaines si je suis sur Semaine. Et également si je suis sur Jour ») :
     le petit planning de l'heure glisse comme son Planning (agenda-vues.js) et le Calendrier de l'iPhone.
     Vers la gauche = la période suivante, vers la droite = celle d'avant (Jour : 1 jour ; 3 jours : 3 jours ; Semaine et Mois : 1 semaine).
     Il suit le doigt 1 pour 1 dès 10 px de côté (un geste surtout vertical fait défiler la fenêtre comme avant) ; la période d'à côté est
     déjà dessinée, collée à 12 px. Au lâcher : plus de 30 % de la largeur, ou un petit coup rapide → elle arrive (ressort sans rebond,
     à la vitesse du doigt) ; sinon tout revient. Une période toute passée ne vient pas : ça résiste (élastique).
     Le jour choisi avance d'autant (la bande « Le jour » et « L'heure · … » suivent) ; l'heure reste si elle est libre ce jour-là.
     Rattrapé en plein vol : on y est tout de suite, et on repart de là. « Réduire les animations » : le doigt est suivi, au lâcher un court fondu. ---------- */
  const pasP = () => { const n = nbCol(); return n === 3 ? 3 : n === 7 ? 7 : 1; };
  /* le jour choisi de la période d'à côté (null = elle est toute passée) */
  function jourVoisin(d) {
    const a0 = auj0(), n = pasP(); let j = pj(V.jour, n * d);
    if ((n === 7 ? pj(lundiDe(j), 6) : pj(j, n - 1)) < a0) return null;
    return j < a0 ? a0 : j;   /* la période d'aujourd'hui : le jour choisi devient aujourd'hui (pas un jour passé) */
  }
  /* dessine « L'heure » d'un autre jour sans toucher à ce qui est choisi */
  function avecJour(j, fn) {
    const s = { jour: V.jour, lundi: V.lundi, heure: V.heure, autreHeure: V.autreHeure };
    try { V.jour = j; V.lundi = debutDe(j); V.autreHeure = false; if (!heureOk()) V.heure = null; return fn(); } finally { Object.assign(V, s); }
  }
  const sousDe = z => { let s = z.previousElementSibling; while (s && !s.classList.contains("nr-sous")) s = s.previousElementSibling; return s; };
  /* la voisine reçoit sa place AVANT d'être posée (comme la semaine voisine du Planning, 17/12) : jamais une image au mauvais endroit */
  function voisinP(g, d) {
    const j = jourVoisin(d); if (!j) return null;
    const t = document.createElement("div"); t.innerHTML = avecJour(j, blocJournee);
    const el = t.querySelector(".nr-journee.nr-pg"); if (!el) return null;
    const s = t.querySelector(".nr-sous");
    el.classList.remove("nr-ap"); el.classList.add("nr-pg-v"); el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, { position: "absolute", left: g.z.offsetLeft + "px", top: g.z.offsetTop + "px", width: g.z.offsetWidth + "px", boxSizing: "border-box", margin: "0", animation: "none", pointerEvents: "none", transform: `translateX(${g.x + d * g.pas}px)` });
    g.z.after(el);
    /* même place que le planning, au pixel près (marges, parent) */
    const dt = g.z.offsetTop - el.offsetTop, dl = g.z.offsetLeft - el.offsetLeft;
    if (dt || dl) { el.style.top = (g.z.offsetTop + dt) + "px"; el.style.left = (g.z.offsetLeft + dl) + "px"; }
    return { el, j, sous: s ? s.innerHTML : null };
  }
  let P2 = null, R2 = 0, fin2 = null, avale2 = 0;
  const poseP = (g, x) => { g.x = x; g.z.style.transform = `translateX(${x}px)`; [1, -1].forEach(s => { const n = g.v[s]; if (n) n.el.style.transform = `translateX(${x + s * g.pas}px)`; }); };
  const rangeP = g => { [1, -1].forEach(s => { const n = g.v[s]; if (n) n.el.remove(); }); g.v = {}; Object.assign(g.z.style, { transform: "", transition: "", willChange: "", animation: "" }); if (g.sc) g.sc.style.overflowX = g.ox; };
  function arriveP(g, d, fondu) {
    const j = g.v[d].j; rangeP(g);
    V.jour = j; V.lundi = debutDe(j); V.calMois = null; V.autreHeure = false; if (!heureOk()) V.heure = null;
    dessine();
    /* la nouvelle période est déjà à sa place : rien ne réapparaît (pas d'apparition « nr-ap ») */
    const nr = fiche(); if (!nr) return;
    nr.querySelectorAll(".nr-ap").forEach(x => { x.style.animation = "none"; });
    const z = nr.querySelector(".nr-journee.nr-pg");
    if (fondu && z) { z.style.opacity = "0"; void z.offsetWidth; z.style.transition = "opacity .16s ease-out"; z.style.opacity = "1"; setTimeout(() => { z.style.transition = z.style.opacity = ""; }, 200); }
  }
  /* ressort sans rebond (amortissement critique, ~0,35 s), parti à la vitesse du doigt (px/s) ; calculé à l'heure exacte */
  const W2 = 17;
  function ressortP(g, cible, v0, apres) {
    cancelAnimationFrame(R2); const x0 = g.x - cible, t0 = performance.now();
    if (x0 && (v0 + W2 * x0) * x0 < 0) v0 = -W2 * x0;   /* un lancer très fort ne dépasse pas sa place (pas de rebond) */
    const pas = now => {
      if (!g.z.isConnected) { R2 = 0; fin2 = null; return; }
      const t = (now - t0) / 1000, e = Math.exp(-W2 * t), x = cible + (x0 + (v0 + W2 * x0) * t) * e, vv = (v0 - W2 * (v0 + W2 * x0) * t) * e;
      if (Math.abs(x - cible) < .5 && Math.abs(vv) < 12) { R2 = 0; poseP(g, cible); apres(); return; }
      poseP(g, x); R2 = requestAnimationFrame(pas);
    };
    R2 = requestAnimationFrame(pas);
  }
  document.addEventListener("pointerdown", e => {
    if (!V || !e.isPrimary || (e.pointerType === "mouse" && e.button)) return;
    let z = e.target.closest && e.target.closest("#E .nr .nr-journee.nr-pg");
    if (fin2) {   /* elle reprend pendant que la période finit d'arriver : on y est tout de suite, et on repart de là */
      if (!(e.target.closest && e.target.closest("#E .feuille"))) return;
      fin2(); avale2 = Date.now();
      z = fiche() && fiche().querySelector(".nr-journee.nr-pg");
      const r = z && z.getBoundingClientRect(); if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
    }
    if (!z || z.classList.contains("nr-pg-v")) return;
    P2 = { x0: e.clientX, y0: e.clientY, id: e.pointerId, z, on: false, v: {}, x: 0, h: [] };
  });
  document.addEventListener("pointermove", e => {
    const g = P2; if (!g || e.pointerId !== g.id) return;
    if (!g.on) {
      const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      if (Math.abs(dy) >= Math.abs(dx) || !g.z.isConnected) { P2 = null; return; }   /* elle fait défiler les heures (ou tire la fenêtre) */
      g.on = true; g.x0 = e.clientX;   /* à partir d'ici, le planning est le doigt (pas de saut des 10 px) */
      g.ech = innerWidth >= 700 ? +getComputedStyle(document.documentElement).getPropertyValue("--z") || 1 : 1;   /* le téléphone dessiné sur ordinateur est réduit */
      g.w = g.z.offsetWidth; g.pas = g.w + 12;
      g.sc = E.querySelector(".feuille"); g.ox = g.sc ? g.sc.style.overflowX : ""; if (g.sc) g.sc.style.overflowX = "hidden";
      Object.assign(g.z.style, { transition: "none", animation: "none", willChange: "transform" });
      try { g.z.setPointerCapture(e.pointerId); } catch (x) {}
    }
    if (e.cancelable) e.preventDefault();
    const brut = (e.clientX - g.x0) / g.ech, d = brut < 0 ? 1 : -1;
    if (!(d in g.v)) g.v[d] = voisinP(g, d);
    /* une période toute passée : ça résiste, comme un bord de l'iPhone */
    const x = g.v[d] ? brut : -d * (Math.abs(brut) * g.w * .55) / (g.w + .55 * Math.abs(brut));
    [1, -1].forEach(s => { const n = g.v[s]; if (n) n.el.style.visibility = s === d ? "" : "hidden"; });
    poseP(g, x);
    g.h.push([e.timeStamp, x]); while (g.h.length > 2 && e.timeStamp - g.h[0][0] > 100) g.h.shift();
  }, { passive: false });
  const lacheP = e => {
    const g = P2; if (!g || e.pointerId !== g.id) return; P2 = null; if (!g.on) return;
    avale2 = Date.now();   /* le « clic » qui suit le glissé n'appuie pas sur une place verte */
    const h = g.h.filter(p => e.timeStamp - p[0] < 100);   /* doigt resté immobile avant de lâcher = pas d'élan */
    const vit = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) / Math.max(1, h[h.length - 1][0] - h[0][0]) : 0;   /* px/ms */
    const d = g.x < 0 ? 1 : -1, vd = -vit * d, loin = Math.abs(g.x);
    const va = e.type !== "pointercancel" && !!g.v[d] && ((loin > g.w * .3 && vd > -.2) || (vd > .35 && loin > 12));
    if (va) { g.v[d].el.style.visibility = ""; const s = sousDe(g.z); if (s && g.v[d].sous != null) s.innerHTML = g.v[d].sous; }   /* « L'heure · … » change dès qu'elle lâche */
    if (reduit()) { if (va) arriveP(g, d, true); else rangeP(g); return; }
    fin2 = () => { cancelAnimationFrame(R2); R2 = 0; fin2 = null; if (va) arriveP(g, d); else rangeP(g); };
    ressortP(g, va ? -d * g.pas : 0, vit * 1000, () => { if (fin2) fin2(); });
  };
  document.addEventListener("pointerup", lacheP); document.addEventListener("pointercancel", lacheP);
  addEventListener("click", e => { if (Date.now() - avale2 < 400 && e.target.closest && e.target.closest("#E .nr")) { e.stopPropagation(); e.preventDefault(); avale2 = 0; } }, true);
  /* sur l'iPhone : dès que le planning part de côté, la fenêtre ne défile plus (touch-action: pan-y fait le reste, voir le style) */
  document.addEventListener("touchmove", e => { if (P2 && P2.on && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });

  /* ---------- 20/12 (Marie : « le planning, moi, je l'ai mis par semaine […] il faut quand même que si je pince, je puisse voir […] jour
     […] et que je puisse glisser de gauche à droite aussi ») : pincer le petit planning de l'heure change de vue, comme son Planning (pincer-vues.js).
     Rapprocher les doigts : Jour → 3 jours → Semaine ; les écarter : le chemin inverse, jusqu'au Jour, LÀ OÙ SONT LES DOIGTS
     (le jour sous les doigts devient le jour choisi ; un jour passé ne se choisit pas). Pas de Mois ici : une heure ne se choisit pas dans un mois.
     Pour ce rendez-vous seulement : son Planning garde sa vue, la prochaine fenêtre repart de là. Le glisser (période d'à côté) suit la vue pincée.
     Pendant le geste la vue suit les doigts 1 pour 1 (compétence « gestures ») ; une marche = la nouvelle vue arrive sous les doigts et continue
     de les suivre ; au bout (Jour, Semaine) ça résiste ; au lâcher, ressort sans rebond. « Réduire les animations » : la vue se pose tout de suite.
     Chaque marche fait un petit cran, comme le Planning. Sur ordinateur : pincer sur le pavé tactile (Ctrl + molette) fait pareil. ---------- */
  const VUES = [1, 3, 7], PRAP = .75, PECA = 1.3;
  const zPg = () => { const nr = fiche(); return nr && nr.querySelector(".nr-journee.nr-pg:not(.nr-pg-v)"); };
  const ecartT = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const milT = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  const echE = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const origP = (z, x, y) => { const r = z.getBoundingClientRect(), k = echE(); z.style.transformOrigin = `${((x - r.left) / k).toFixed(1)}px ${((y - r.top) / k).toFixed(1)}px`; };
  const dessineP = (z, s) => { z.style.transform = `scale(${s.toFixed(4)})`; z.style.opacity = Math.max(.5, 1 - Math.abs(Math.log(s)) * 1.6).toFixed(3); };
  const nettoieP = z => { if (z) Object.assign(z.style, { transform: "", opacity: "", transformOrigin: "", willChange: "" }); };
  const elastP = (s, n) => n === 1 && s > 1 ? 1 + (s - 1) * .25 : n === 7 && s < 1 ? 1 - (1 - s) * .25 : s;   /* au bout : ça résiste */
  const cranP = () => { try { window.vibreCran && window.vibreCran(); } catch (x) {} };
  let AP = 0;
  const stopAP = () => { if (AP) cancelAnimationFrame(AP); AP = 0; };
  /* au lâcher : ressort à amortissement critique (aucune force donnée : pas de rebond) */
  function revientP(z, s) {
    stopAP();
    if (!z || !z.isConnected) return;
    if (reduit() || Math.abs(s - 1) < .002) return nettoieP(z);
    let x = s, v = 0, t0 = performance.now();
    const k = 420, am = 2 * Math.sqrt(k);
    const pas = now => {
      const dt = Math.min(.032, (now - t0) / 1000); t0 = now;
      v += (-k * (x - 1) - am * v) * dt; x += v * dt;
      if (!z.isConnected) { AP = 0; return; }
      if (Math.abs(x - 1) < .002 && Math.abs(v) < .02) { nettoieP(z); AP = 0; return; }
      dessineP(z, x); AP = requestAnimationFrame(pas);
    };
    AP = requestAnimationFrame(pas);
  }
  /* le jour de la colonne sous les doigts (null : passé, ou rien dessous) */
  function jourSousP(x) {
    const z = zPg(); if (!z) return null;
    const cols = [...z.querySelectorAll(".nr-pg-c")], js = joursPg(nbCol());
    if (!cols.length || cols.length !== js.length) return null;
    let i = cols.findIndex(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right; });
    if (i < 0) i = x < cols[0].getBoundingClientRect().left ? 0 : cols.length - 1;
    return js[i] < auj0() ? null : js[i];
  }
  /* une marche : la nouvelle vue est dessinée tout de suite et arrive sous les doigts, un peu plus grande (ou petite) pour continuer le geste */
  function marcheP(n, jour, x, y, dir) {
    stopAP();
    V.pgVue = n;
    if (jour && !meme(jour, V.jour)) { V.jour = jour; V.lundi = debutDe(jour); V.calMois = null; V.autreHeure = false; if (!heureOk()) V.heure = null; }
    dessine();
    const nr = fiche(); if (nr) nr.querySelectorAll(".nr-ap").forEach(el => { el.style.animation = "none"; });
    cranP();
    const z = zPg(); if (!z) return null;
    if (reduit()) return { z, s: 1 };
    origP(z, x, y); z.style.willChange = "transform";
    const s = dir > 0 ? 1.18 : .85; dessineP(z, s);
    return { z, s };
  }
  let PZ = null, avaleZ = 0;
  const pasDe = (n, dir) => { const k = VUES.indexOf(n) + dir; return dir && k >= 0 && k < VUES.length ? VUES[k] : 0; };
  /* le toucher reste attaché à l'élément touché au départ ; la vue redessinée l'a enlevé de la page, ses touchers n'arrivent plus
     au document : on les écoute sur lui (comme pincer-vues.js) */
  const relaieP = t => [...t].forEach(x => { const el = x.target; if (!el || el.__nrPz) return; el.__nrPz = 1;
    el.addEventListener("touchmove", bougeP, { passive: false }); el.addEventListener("touchend", finP); el.addEventListener("touchcancel", finP); });
  document.addEventListener("touchstart", e => {
    if (PZ && e.touches.length === 2) { nettoieP(PZ.z); PZ = null; }   /* un lâcher perdu ne bloque jamais le geste suivant */
    if (!V || e.touches.length !== 2) return;
    const [x, y] = milT(e.touches), z = zPg(); if (!z) return;
    const r = z.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;
    if (P2 && P2.on) return;   /* elle fait déjà glisser la période : on la laisse finir */
    P2 = null; if (fin2) fin2();
    stopAP(); nettoieP(z); origP(z, x, y); z.style.willChange = "transform";
    PZ = { d0: ecartT(e.touches), s0: 1, s: 1, z };
    relaieP(e.touches);
  }, { capture: true, passive: true });
  let dernierZ = null;
  function bougeP(e) {
    if (!PZ || e === dernierZ) return; dernierZ = e;   /* le même toucher arrive au document ET à l'élément touché */
    if (e.cancelable) e.preventDefault();   /* ni défilement de la fenêtre, ni zoom de la page pendant qu'elle pince */
    if (e.touches.length < 2) return;
    const [x, y] = milT(e.touches), n = nbCol(), brut = PZ.s0 * ecartT(e.touches) / PZ.d0;
    const dir = brut < PRAP ? 1 : brut > PECA ? -1 : 0, vers = pasDe(n, dir);
    if (vers) {
      const r = marcheP(vers, dir < 0 ? jourSousP(x) : null, x, y, dir);
      if (!r) { PZ = null; return; }
      PZ = { d0: ecartT(e.touches), s0: r.s, s: r.s, z: r.z };
      relaieP(e.touches);
      return;
    }
    PZ.s = elastP(brut, n);
    if (PZ.z.isConnected) dessineP(PZ.z, PZ.s);
  }
  function finP(e) {
    if (!PZ) return;
    if (e.touches && e.touches.length) return;   /* un doigt reste posé : on attend qu'il se lève */
    const p = PZ; PZ = null; avaleZ = Date.now();
    revientP(p.z, p.s);
  }
  document.addEventListener("touchmove", e => { if (PZ) bougeP(e); }, { capture: true, passive: false });
  document.addEventListener("touchend", finP, true); document.addEventListener("touchcancel", finP, true);
  /* juste après un pincement, pas de « toucher » qui choisirait une heure */
  addEventListener("click", e => { if (Date.now() - avaleZ < 400 && e.target.closest && e.target.closest("#E .nr")) { e.stopPropagation(); e.preventDefault(); avaleZ = 0; } }, true);
  /* Safari : pas de zoom de toute la page par-dessus */
  ["gesturestart", "gesturechange"].forEach(t => document.addEventListener(t, e => { if (PZ || (e.target.closest && e.target.closest("#E .nr .nr-pg"))) e.preventDefault(); }, { passive: false }));
  /* ordinateur : pincer sur le pavé tactile = molette + Ctrl */
  let WZ = null, fWZ = 0;
  document.addEventListener("wheel", e => {
    if (!e.ctrlKey || !V || !(e.target.closest && e.target.closest("#E .nr .nr-journee.nr-pg"))) return;
    e.preventDefault();
    const z = zPg(); if (!z) return;
    if (!WZ || WZ.z !== z) { stopAP(); nettoieP(z); origP(z, e.clientX, e.clientY); WZ = { z, s: 1 }; }
    const n = nbCol(), brut = WZ.s * Math.exp(-e.deltaY * .01), dir = brut < PRAP ? 1 : brut > PECA ? -1 : 0, vers = pasDe(n, dir);
    clearTimeout(fWZ);
    if (vers) { const r = marcheP(vers, dir < 0 ? jourSousP(e.clientX) : null, e.clientX, e.clientY, dir); WZ = r ? { z: r.z, s: r.s } : null; }
    else { WZ.s = Math.max(.6, Math.min(1.6, brut)); dessineP(z, elastP(WZ.s, n)); }
    fWZ = setTimeout(() => { if (WZ) revientP(WZ.z, elastP(WZ.s, nbCol())); WZ = null; }, 160);
  }, { capture: true, passive: false });

  /* ---------- « Noter le rendez-vous » (comme « Enregistrer » d'avant : cliente retrouvée ou créée, temps en plus, « déjà pris » vérifié juste avant) ---------- */
  /* le rendez-vous perso = un moment sans cliente (comme l'ancien « Bloquer ») : la réservation en ligne ne le propose jamais */
  async function noterPerso(force) {
    /* 16/12 (Marie : « samedi c'est fermé, mais si moi je veux l'écrire, laisse-moi l'écrire ») : comme pour une cliente (11/12),
       un jour fermé (horaires, « Fermer mon salon ») s'ouvre quand même pour son rendez-vous perso ; reste refusé : un jour passé */
    const H = heuresDu(V.jour, true), j0 = jourDe(V.jour), a = m => new Date(+j0 + m * 6e4);
    if (!H) return dit(V.jour < auj0() ? "Ce jour-là est déjà passé" : "Plus d’heure libre ce jour-là");
    const tj = V.pd === "jour", d = tj ? H.d0 : V.heure, f = typeof V.pd === "number" ? V.heure + V.pd : H.f > d ? H.f : 24 * 60 - 1;
    V.enCours = true; V.conflit = false; dessine();
    const lache = msg => { V.enCours = false; dessine(); if (msg) dit(msg); };
    try {
      const { data: autres, error: e1 } = await sb.from("rendez_vous").select("id,debut,fin,statut").lt("debut", pj(j0, 1).toISOString()).gt("fin", j0.toISOString());
      if (e1 || !autres) return lache("Pas de réseau : réessaie dans un instant");
      const deb = a(d), fin = a(f), genes = autres.filter(y => y.statut !== "annule" && !estFermeBloc(y) && new Date(y.debut) < fin && new Date(y.fin) > deb).sort((x, y) => new Date(x.debut) - new Date(y.debut));
      let morceaux = [[deb, fin]];
      if (genes.length && typeof V.pd === "number" && !force) { V.enCours = false; V.conflit = true; dessine(); return; }
      /* jusqu'au soir / toute la journée : seulement les trous ; les rendez-vous déjà pris restent */
      if (genes.length && typeof V.pd !== "number") { morceaux = []; let c = deb; genes.forEach(r => { const x = new Date(r.debut), y = new Date(r.fin); if (x > c) morceaux.push([c, x]); if (y > c) c = y; }); if (fin > c) morceaux.push([c, fin]); morceaux = morceaux.filter(m => m[1] - m[0] >= 5 * 6e4); if (!morceaux.length) return lache("Ta journée est déjà pleine"); }
      const titre = V.quoi.trim() || "Perso";
      const { error } = await sb.from("rendez_vous").insert(morceaux.map(m => ({ cliente_id: null, prestation_id: null, titre, debut: m[0].toISOString(), fin: m[1].toISOString(), prix: null })));
      if (error) { lache(); return oups(error); }
      V = null; ferme(); S.jour = new Date(j0); S.lundi = lundiDe(j0); S.papY = null;
      try { await chargeSemaine(); } catch (x) {}
      rendu(); try { chargeVisites(); } catch (x) {}
      dit(genes.length && morceaux.length > 1 ? "Rendez-vous perso noté ✓ Tes rendez-vous restent" : "Rendez-vous perso noté ✓");
    } catch (x) { console.error(x); lache("Oups, ce n’est pas enregistré. Réessaie."); }
  }
  async function noter(force) {
    if (V.enCours) return;
    if (V.perso) return noterPerso(force);
    const p = laP(), deb = new Date(V.jour); deb.setHours(0, V.heure, 0, 0);
    const j0 = jourDe(V.jour); V.enCours = true; V.conflit = false; dessine();
    const lache = msg => { V.enCours = false; dessine(); if (msg) dit(msg); };
    try {
      if (V.avant) await V.avant();   /* 24/12 : ce qu'elle vient d'écrire sur son planning finit d'abord de s'enregistrer (sa cliente a alors son vrai numéro) */
      let cli = V.cli.neuve ? null : V.cli; const neuve = !cli;
      let fin = new Date(+deb + duree() * 6e4);
      let autres = tousRdv();
      if (!force) {
        const { data, error: e1 } = await sb.from("rendez_vous").select("id,debut,fin,statut,cliente_id,titre").lt("debut", pj(j0, 1).toISOString()).gt("fin", j0.toISOString());
        if (e1 || !data) return lache("Pas de réseau : réessaie dans un instant");
        autres = data;
        /* 11/12 : un jour fermé (« Fermé… », « 🔒 … ») ne compte pas comme une heure prise : la pro y note son rendez-vous quand même */
        if (autres.some(y => y.statut !== "annule" && !estFermeBloc(y) && new Date(y.debut) < fin && new Date(y.fin) > deb)) { V.enCours = false; V.conflit = true; dessine(); return; }
      }
      /* 24/11 (D114) : son temps en plus ; 16/12 : seulement ce qui tient avant la cliente suivante (temps-plus.js, plusQuiTient) :
         la prestation tient → le rendez-vous est noté, jamais « Cette heure vient d'être prise » à cause du temps en plus */
      const tpVoulu = cli && window.plusCliente ? plusCliente(cli) : 0;
      const tp = tpVoulu && window.plusQuiTient ? plusQuiTient(fin, tpVoulu, autres) : tpVoulu; if (tp) fin = new Date(+fin + tp * 6e4);
      if (!cli) { const mots = String(V.cli.nom).trim().split(/\s+/), prenom = mots.shift();
        const { data, error } = await sb.from("clientes").insert({ prenom, nom: mots.join(" ") || null, telephone: V.cli.tel || null }).select().single();
        if (error) { lache(); return oups(error); } cli = data; S.clientes.push(data); V.cli = data; }
      const pr = prix();
      const { error } = await sb.from("rendez_vous").insert({ cliente_id: cli.id, prestation_id: (p && p.id) || null, titre: titre(), debut: deb.toISOString(), fin: fin.toISOString(), prix: pr, note: null });
      if (error) { lache(); return oups(error); }
      finAttente(cli.id, deb);
      /* le planning se met sur ce jour : elle voit le rendez-vous à sa place */
      V.enCours = false; const nom = prenomDe(cli), apres = V.apres, ecrit = V.depart === "ecrire"; V = null;
      ferme(); S.jour = new Date(j0); S.lundi = lundiDe(j0); S.papY = null;
      try { await chargeSemaine(); } catch (x) {}
      rendu(); try { chargeVisites(); } catch (x) {}
      /* 12/12 (Marie) : une nouvelle fiche → la fenêtre se ferme, et en bas « Rendez-vous noté · Compléter la fiche de Léa ? » */
      if (neuve && !apres) finFiche(cli);
      else if (!ecrit) dit(tp ? `Rendez-vous enregistré ✓, + ${tp} min pour ${nom || "elle"}` : "Rendez-vous enregistré ✓");      if (apres) try { apres(cli); } catch (x) { console.error(x); }
    } catch (x) { console.error(x); lache("Oups, ce n’est pas enregistré. Réessaie."); }
  }

  /* ---------- 12/12 (Marie : « une fois que le rendez-vous est noté, que ça se finisse et qu'il y ait un petit truc : souhaitez-vous compléter la fiche de la cliente ») ----------
     Seulement pour une NOUVELLE fiche (elle n'a que son prénom) : le bandeau du bas, au-dessus de la barre (à la place de « Déplacé à … · Annuler »),
     une coche qui rebondit + « Rendez-vous noté » + « Compléter la fiche de Léa ? » + le bouton « Compléter » sous le pouce.
     « Compléter » → sa fiche s'ouvre (prénom, nom, téléphone…). Rien touché : il s'en va seul après 8 s (pas tant que le doigt est dessus). */
  let FB = null, fbMin = 0;
  const fbCache = () => { clearTimeout(fbMin); if (FB) FB.classList.remove("on"); };
  function finFiche(cli) {
    if (!cli || !cli.id) return dit("Rendez-vous enregistré ✓");
    if (!FB) {
      FB = document.createElement("div"); FB.className = "nr-fin"; FB.setAttribute("role", "status");
      FB.innerHTML = '<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6.5 12.5l3.6 3.6 7.4-8"/></svg></i><span class="t"><b>Rendez-vous noté</b><span></span></span><button type="button">Compléter</button>';
      FB.addEventListener("pointerdown", () => clearTimeout(fbMin));
      FB.addEventListener("pointerup", () => { clearTimeout(fbMin); fbMin = setTimeout(fbCache, 3000); });
    }
    if (FB.parentNode !== E) E.appendChild(FB);
    const nav = E.querySelector("nav.ong") || E.querySelector("nav");
    let haut = 0, n = nav; while (n && n !== E) { haut += n.offsetTop; n = n.offsetParent; }
    FB.style.bottom = (nav && n === E ? Math.round(E.clientHeight - haut + 12) : 24) + "px";
    FB.querySelector(".t>span").textContent = `Compléter la fiche de ${prenomDe(cli) || "ta cliente"} ?`;
    FB.querySelector("button").onclick = ev => { ev.stopPropagation(); fbCache();
      if (typeof feuilleCliente !== "function" || !(S.clientes || []).some(x => x.id === cli.id)) return;
      feuilleCliente(cli.id);
      /* sa fiche s'ouvre directement sur les cases à remplir (le crayon « Modifier la fiche » touché pour elle) */
      const m = E.querySelector('.feuille [data-fi="modifier"]'); if (m) m.click(); };
    FB.classList.remove("on"); void FB.offsetWidth;
    requestAnimationFrame(() => FB.classList.add("on"));
    if (navigator.vibrate) navigator.vibrate(8);
    clearTimeout(fbMin); fbMin = setTimeout(fbCache, 8000);
  }
  /* une fenêtre qui s'ouvre ou un autre onglet : le bandeau s'en va */
  document.addEventListener("click", e => { if (FB && FB.classList.contains("on") && !e.target.closest(".nr-fin") && e.target.closest("[data-go], nav, [data-a]")) fbCache(); }, true);

  /* 24/12 (Marie : « quand j'ouvre nouveau rendez-vous, le trait de clavier va d'abord dans la cliente avant d'aller dans Tape son prénom ») :
     la case recevait le curseur pendant que la fenêtre montait encore, et l'iPhone dessine le trait là où est la case à ce moment-là.
     Même méthode que la feuille du compte (premiere-ouverture.js) : une case invisible, posée là où la vraie va arriver, ouvre le clavier PENDANT
     le toucher ; la fenêtre arrivée, le curseur passe dans la vraie case, avec les lettres déjà tapées. */
  let RELAIS = null;
  /* 25/12 (suite de la photo de Marie, le trait bleu plus bas que sa case) : la petite fenêtre va monter (cherche) → le trait passe par la case cachée,
     quel que soit le chemin : la case touchée, « Cliente », « Perso », la cliente changée. */
  const vaMonter = () => { const sc = E.querySelector(".feuille.nr-f.nr-court"); return !!(V && !V.cli && sc && (RT || !sc.classList.contains("nr-cherche"))); };
  let ATTEND = false;   /* la case a été touchée, le trait attend la fin du toucher */
  function poseCurseur(id = "nr-cli") {
    const q = fiche() && fiche().querySelector("#" + id), f = E.querySelector(".feuille"); if (!q || !f) return;
    if (RELAIS) { RELAIS.remove(); RELAIS = null; }
    if (reduit()) { cherche(true); q.focus({ preventScroll: true }); const n = q.value.length; try { q.setSelectionRange(n, n); } catch (x) {} return; }
    cherche(true);   /* ouverte par une heure : elle prend sa grande taille tout de suite, comme quand la case est touchée */
    const r = q.getBoundingClientRect(), e = E.getBoundingClientRect(), z = (e.width / E.offsetWidth) || 1, px = q.cloneNode(false);
    px.removeAttribute("id"); px.removeAttribute("placeholder"); px.tabIndex = -1; px.value = "";
    px.style.cssText = `position:absolute;z-index:59;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;color:transparent;caret-color:transparent;opacity:0;pointer-events:none;outline:0;font-size:16px;left:${(r.left - e.left) / z}px;top:${(r.top - e.top) / z - enY(f)}px;width:${r.width / z}px;height:${r.height / z}px`;
    E.appendChild(px); RELAIS = px; px.focus({ preventScroll: true });
    const t0 = performance.now(); let y0 = null, fixe = 0;
    const suit = () => {
      if (RELAIS !== px) return;
      const la = document.activeElement === px, ouverte = V && E.classList.contains("fe");
      /* arrivée = tout en haut de sa course ET immobile 3 images de suite (le + relance la montée juste après l'ouverture : v9-rdv.js) ;
         tant qu'elle bouge ou que le pouce la tient, on attend, même si le téléphone rame (4 s au plus sans le pouce) */
      const y = f.getBoundingClientRect().top; fixe = y === y0 && Math.abs(enY(f)) < .5 ? fixe + 1 : 0; y0 = y;
      if (la && ouverte && (tenue() || (fixe < 3 && performance.now() - t0 < 4000))) { requestAnimationFrame(suit); return; }
      RELAIS = null; const c = ouverte && fiche() && fiche().querySelector("#" + id);
      if (la && c) { if (px.value) { c.value += px.value; c.dispatchEvent(new Event("input", { bubbles: true })); }
        c.focus({ preventScroll: true }); const n = c.value.length; try { c.setSelectionRange(n, n); } catch (x) {} }
      else if (la) px.blur();   /* fermée ou cliente touchée en route : le clavier s'en va */
      px.remove(); if (!la && ouverte && !enEcrit() && !String(V.cherche || "").trim()) cherche(false); };   /* clavier rangé en route : elle redevient petite */
    requestAnimationFrame(suit);
  }

  /* ---------- les touchers ---------- */
  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  const sortHeure = () => { if (V.jour && V.heure != null && V.depart === "plus" && !heureOk()) V.heure = null; if (V.depart === "heure" && V.rouvre && V.heure != null && !heureOk()) V.heure = null; };
  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    /* les deux entrées : le « + » (hors d'une fenêtre) et « Nouveau rendez-vous » du petit menu d'une heure touchée */
    if (t.closest('[data-a="nouveau"]') && !t.closest(".feuille") && typeof S !== "undefined" && S.user) {
      stop(e); ouvrir("plus");
      /* 15/12 (Marie : « quand on clique sur plus, je veux que direct le clavier s'ouvre pour juste avoir à taper le prénom ») :
         le curseur va dans « Tape son prénom » PENDANT le toucher (sinon l'iPhone refuse d'ouvrir le clavier) */
      poseCurseur();
      return;
    }
    /* 06/12 : la fiche cliente, « Prendre un rendez-vous » : la cliente est déjà choisie (avant : Mes dispos, puis l'ancienne fenêtre) */
    const fi = t.closest('#E .fc [data-fi="prdv"]');
    if (fi) { const id = window.__ficheId && window.__ficheId(), c = id != null && (S.clientes || []).find(x => x.id === id); if (!c) return;
      stop(e); return ouvrir("plus", null, null, { cli: c }); }
    const rt = t.closest("#E .feuille.nr-f>.fc>.fe-retour");
    if (rt && V && V.retourFiche != null && typeof feuilleCliente === "function") { stop(e); feuilleCliente(V.retourFiche); return; }
    const s5 = t.closest('#E .feuille [data-s5="rdv"], #E .feuille [data-s5="perso"]');
    if (s5) { const q = E.querySelector('.feuille [data-s5="quart"].on'), m = q ? +q.dataset.m : null; if (m == null) return;
      stop(e); ouvrir("heure", S.jour, m); if (s5.dataset.s5 === "perso") { V.perso = true; dessine(); return; }
      /* 20/12 (Marie : « quand je clique sur un jour et une heure et que j'appuie sur Nouveau rdv, que ça me mette direct le clavier pour écrire dans "Tape son prénom" ») :
         comme le « + » (15/12) : le curseur va dans le champ PENDANT le toucher, sinon l'iPhone refuse d'ouvrir le clavier */
      if (!V.cli) poseCurseur();
      return; }
    const nr = t.closest("#E .nr"); if (!nr || !V) return;
    /* la case touchée (ou son petit dessin à gauche) : la fenêtre se range d'abord, le trait se pose ensuite, dans le même toucher (le clavier s'ouvre) */
    const ca = t.closest(".nr-champ"), qi = ca && ca.querySelector("#nr-cli,#nr-quoi"), att = ATTEND; ATTEND = false;
    if (qi && !t.closest("[data-nr]") && qi !== document.activeElement && (att || vaMonter())) { e.preventDefault(); poseCurseur(qi.id); return; }
    const b = t.closest("[data-nr]"); if (!b) return;
    stop(e); if (b.disabled) return;
    const a = b.dataset.nr, i = +b.dataset.i;
    if (a === "cli") {
      const c = (S.clientes || []).find(x => String(x.id) === b.dataset.id); if (!c) return;
      fermeClavier(); choisitCli(c); sortHeure(); V.anime = V.p != null; dessine(); remetVue(); ouvreSiRien(); return;
    }
    if (a === "nouvelle") { const nom = V.cherche.trim(); if (!nom) return; fermeClavier(); V.cli = { neuve: true, nom: nom.charAt(0).toUpperCase() + nom.slice(1) }; V.cherche = ""; dessine(); remetVue(); ouvreSiRien(); return; }
    /* 12/12 : changer de cliente efface la prestation qui venait d'elle (« comme avant ») ; celle que la pro a choisie elle-même reste */
    if (a === "autre-cli") { if (!V.prestaFixe && V.cli && commeAvant() && bases().length > 1) { V.p = null; V.plus = []; } V.prestaOuverte = false; V.autres = false; V.q = ""; V.cli = null; V.cherche = ""; V.perso = false; V.pd = null; V.conflit = false; sortHeure(); dessine(true); return; }
    if (a === "mode-cli") { if (!V.perso) return; V.perso = false; V.pd = null; V.conflit = false; sortHeure(); dessine(false, true); const q = nr.querySelector("#nr-cli"); if (q && q !== document.activeElement && b.closest(".nr-seg")) vaMonter() ? poseCurseur("nr-cli") : q.focus({ preventScroll: true }); return; }
    if (a === "perso" || a === "mode-perso") { if (V.perso) return; V.perso = true; V.cli = null; V.cherche = ""; dessine(false, true); const q = nr.querySelector("#nr-quoi"); if (q && q !== document.activeElement) vaMonter() ? poseCurseur("nr-quoi") : q.focus({ preventScroll: true }); return; }
    if (a === "pd") { const v = b.dataset.v; V.pd = /^\d+$/.test(v) ? +v : v; V.conflit = false; if (V.pd !== "jour") sortHeure(); dessine(); return; }
    if (a === "p1-d") { if (V.p1) { V.p1.d = i; dessine(); } return; }
    if (a === "p1-ok") { premiere(); return; }
    if (a === "p1-site") { if (typeof feuillePrestas === "function") feuillePrestas(); return; }
    /* 16/12 (D318) : toucher la carte l'ouvre ; retouchée ouverte, elle se referme */
    if (a === "presta-carte") { bascule(!V.prestaOuverte); return; }
    if (a === "presta") { choisitPresta(i); return; }
    if (a === "autres") { ouvreAutres(); return; }
    if (a === "opt-feuille") { fermeClavier(); ouvreFeuilleOpt(); return; }
    if (a === "plus") { V.plus =V.plus.includes(i) ? V.plus.filter(x => x !== i) : V.plus.concat(i); sortHeure(); dessine(); return; }
    if (a === "sem") { changeSemaine(+b.dataset.v); return; }
    if (a === "cal") { V.cal = !V.cal; V.calMois = null; dessine(); return; }
    if (a === "cal-m") { glisseMois(+b.dataset.v); return; }
    if (a === "jour") {
      /* 20/12 (Marie : « quand je réappuie dessus, il faudrait que ça me ferme le planning ») : le jour déjà choisi, retouché dans la bande des jours,
         referme le petit planning (comme la carte de la prestation) ; avant, il refaisait descendre la fenêtre jusqu'au planning */
      if (b.classList.contains("nr-j") && V.jour && meme(new Date(+b.dataset.t), V.jour)) { V.jour = null; V.heure = null; V.autreHeure = false; dessine(); return; }
      V.jour = new Date(+b.dataset.t); V.lundi = debutDe(V.jour); V.cal = false; V.calMois = null; V.autreHeure = false;
      if (!heureOk()) V.heure = null;
      dessine();
      const j = nr.querySelector(".nr-journee"), sc = E.querySelector(".feuille");
      if (j && sc) sc.scrollTo({ top: sc.scrollTop + j.getBoundingClientRect().top - sc.getBoundingClientRect().top - 90, behavior: reduit() ? "auto" : "smooth" });
      return;
    }
    if (a === "heure") { if (b.dataset.t && !meme(new Date(+b.dataset.t), V.jour)) { V.jour = new Date(+b.dataset.t); V.lundi = debutDe(V.jour); V.autreHeure = false; }   /* 18/12 : une place d'une autre colonne du petit planning */
      V.heure = +b.dataset.m; if (navigator.vibrate) navigator.vibrate(4); dessine(); return; }
    if (a === "autre-heure") { V.autreHeure = !V.autreHeure; dessine(); return; }
    if (a === "rouvre") { V.avantRouvre = { jour: V.jour, heure: V.heure, lundi: V.lundi }; V.rouvre = true; if (!heureOk()) V.heure = null; dessine(); return; }
    if (a === "attente") { attendre(); return; }
    if (a === "suivant") { const s = suivantDe(); if (s && !s.vide) { const j = jourDe(s.jour); V.lundi = debutDe(j);
      if (libres(j, duree(), false, true)) { V.jour = j; V.heure = s.heure; if (V.heure == null || !heureOk()) V.heure = null; } else V.jour = null; }
      if (navigator.vibrate) navigator.vibrate(4); dessine(); return; }
    if (a === "conflit-non") { V.conflit = false; V.heure = null; dessine(); return; }
    if (a === "conflit-oui") { noter(true); return; }
    if (a === "noter") {
      if (b.classList.contains("attend")) { const z = nr.querySelector(V.perso ? (V.pd == null ? ".nr-durees" : !V.jour ? ".nr-bande" : ".nr-journee") : !V.cli ? ".nr-champ,.nr-res" : V.p == null ? ".nr-carte" :!V.jour ? ".nr-bande" : ".nr-journee");
        if (z) { z.classList.remove("nr-secoue"); void z.offsetWidth; z.classList.add("nr-secoue"); z.scrollIntoView({ block: "center", behavior: reduit() ? "auto" : "smooth" }); } return; }
      noter(false); return;
    }
  }, true);
  document.addEventListener("input", e => {
    if (!V) return;
    if (e.target.id === "nr-cli") { V.cherche = e.target.value; const l = fiche() && fiche().querySelector(".nr-cli-l"); if (l) l.innerHTML = clientesTrouvees(); else dessine(true); }
    else if (e.target.id === "nr-quoi") { V.quoi = e.target.value; const nb = fiche() && fiche().querySelector(".nr-bas"); if (nb) nb.innerHTML = bas(); }
    else if (e.target.id === "nr-p1-nom" || e.target.id === "nr-p1-prix") { if (!V.p1) return; V.p1[e.target.id === "nr-p1-nom" ? "nom" : "prix"] = e.target.value; if (V.p1.err) { V.p1.err = ""; const m = fiche() && fiche().querySelector(".nr-p1-err"); if (m) m.hidden = true; } }
    else if (e.target.id === "nr-cherche-p") chercheP(e.target.value);
    else if (e.target.id === "nr-cherche-o") { const q = sansAcc(e.target.value), w = e.target.closest(".nr-opan"); if (!w) return; let n = 0;
      if (q) w.querySelector(".nr-ogrille").classList.add("tout"); w.querySelectorAll(".nr-oc").forEach(x => { x.hidden = !!q && !x.dataset.n.includes(q); if (!x.hidden) n++; }); const r = w.querySelector(".nr-orien"); if (r) r.hidden = n > 0; }
  });
  /* 16/12 : la case « Tape son prénom » touchée → la petite fenêtre s'ouvre en grand (elle monte, 0,28 s) ; quittée sans rien d'écrit → elle redevient petite */
  /* 23/12 (Marie : « je ferme le clavier puis je descends le pouce pour fermer le nouveau rdv, ça s'ouvre encore et ça se referme ») : 0,3 s après le
     clavier, la fenêtre passait de grande à petite D'UN COUP (331 px), même tenue par le pouce : elle lui échappait, puis se fermait.
     Maintenant elle redescend en douceur (l'inverse de sa montée), et jamais sous le doigt : tenue ou en train de partir, elle attend ; relâchée,
     elle redevient petite ; fermée, elle ne change plus. Attrapée pendant qu'elle redescend, elle s'arrête là et suit le pouce. */
  const RAPIDE = { duration: 280, easing: "cubic-bezier(.2,.9,.25,1)", fill: "forwards" };
  const enY = el => { try { return new DOMMatrixReadOnly(getComputedStyle(el).transform).m42 || 0; } catch (e) { return 0; } };
  const tenue = () => !!(window.__feuilleTenue && window.__feuilleTenue()) || !!E.querySelector(".feuille .pz-cad.tenu");   /* 25/12 : le pouce sur le cadran aussi */
  let RT = null;   /* le rétrécissement en cours ou en attente : { f, bas, a: [animations], t: minuterie, y: décalage gardé du bouton du bas } */
  function finRetrecit() { if (!RT) return; const r = RT; RT = null; clearTimeout(r.t); r.a.forEach(x => x.cancel()); if (r.bas) r.bas.style.transform = r.bas.style.transition = ""; }
  /* de combien elle doit descendre pour être petite (d), et de combien « Noter » change de place dedans (db) */
  const mesureR = (sc, bas) => { const t = bas ? bas.style.transform : "", ou = () => bas ? bas.getBoundingClientRect().bottom - sc.getBoundingClientRect().top : 0;
    if (bas) bas.style.transform = ""; const h0 = sc.offsetHeight, b0 = ou(); sc.classList.remove("nr-cherche"); const d = h0 - sc.offsetHeight, db = ou() - b0;
    sc.classList.add("nr-cherche"); if (bas) bas.style.transform = t; return { d, db }; };
  /* le pouce la relâche sans la fermer alors qu'elle devait redevenir petite : elle va DIRECTEMENT à sa petite place (pas tout en haut puis en bas) ;
     feuille-pouce.js la demande au lâcher, l'y amène avec son ressort, et appelle fini() une fois arrivée */
  window.__feuilleRepos = () => {
    const sc = E.querySelector(".feuille.nr-f.nr-court.nr-cherche");
    if (!sc || !V || enEcrit() || RELAIS || String(V.cherche || "").trim()) return null;
    const bas = sc.querySelector(".nr-bas"), m = mesureR(sc, bas);
    return { d: m.d, part() { if (bas) { bas.style.transition = `transform .28s ${RAPIDE.easing}`; bas.style.transform = `translateY(${m.db}px)`; } },
      fini() { V && (V.rech = false); sc.classList.remove("nr-cherche"); if (RT) finRetrecit(); if (bas) bas.style.transform = bas.style.transition = ""; } };
  };
  function retrecit(sc) {
    if (RT) return; RT = { f: sc, bas: sc.querySelector(".nr-bas"), a: [], y: 0 }; const r = RT;
    const essaie = () => {
      if (RT !== r) return;
      if (!V || !sc.classList.contains("nr-cherche") || !E.classList.contains("fe")) { finRetrecit(); return; }
      if (tenue()) { r.t = setTimeout(essaie, 50); return; }
      const bas = r.bas, { d, db } = mesureR(sc, bas);
      if (d <= 4 || reduit() || !sc.animate) { sc.classList.remove("nr-cherche"); finRetrecit(); return; }
      r.a = [sc.animate([{ transform: "translateY(0)" }, { transform: `translateY(${d}px)` }], RAPIDE)];
      if (bas) r.a.push(bas.animate([{ transform: `translateY(${r.y}px)` }, { transform: `translateY(${db}px)` }], RAPIDE));   /* « Noter » reste au bord de l'écran */
      r.a[0].onfinish = () => { if (RT !== r) return; sc.classList.remove("nr-cherche"); finRetrecit(); };
      const guette = () => { if (RT !== r || !r.a.length) return;
        if (!sc.style.transform) { requestAnimationFrame(guette); return; }   /* le pouce vient de l'attraper (feuille-pouce.js la pose elle-même) */
        r.y = bas ? enY(bas) : 0; if (bas) bas.style.transform = `translateY(${r.y}px)`; r.a.forEach(x => { x.onfinish = null; x.cancel(); }); r.a = []; r.t = setTimeout(essaie, 50); };
      requestAnimationFrame(guette);
    };
    essaie();
  }
  function cherche(on) {
    if (!V) return; V.rech = !!on && !V.cli;
    const sc = E.querySelector(".feuille.nr-f"); if (!sc) return;
    const vrai = V.rech && sc.classList.contains("nr-court");
    if (vrai && RT) { const y = tenue() ? 0 : enY(sc); finRetrecit(); if (y > 1 && sc.animate) sc.animate([{ transform: `translateY(${y}px)` }, { transform: "translateY(0)" }], { duration: 280, easing: RAPIDE.easing }); return; }   /* la case retouchée en route : elle remonte d'où elle est */
    if (sc.classList.contains("nr-cherche") === vrai) return;
    if (!vrai) { if (sc.classList.contains("nr-court")) retrecit(sc); else sc.classList.remove("nr-cherche"); return; }
    const h0 = sc.offsetHeight; sc.classList.add("nr-cherche");
    const d = sc.offsetHeight - h0;
    if (d > 4 && !reduit() && sc.animate) sc.animate([{ transform: `translateY(${d}px)` }, { transform: "translateY(0)" }], { duration: 280, easing: RAPIDE.easing });
  }
  document.addEventListener("mousedown", e => { const t = e.target; ATTEND = !e.button && !!V && (t.id === "nr-cli" || t.id === "nr-quoi") && t !== document.activeElement && vaMonter(); if (ATTEND) e.preventDefault(); }, true);
  document.addEventListener("focusin", e => { if (V && e.target && (e.target.id === "nr-cli" || e.target.id === "nr-quoi")) cherche(true); });
  document.addEventListener("focusout", e => { if (!V || !e.target || (e.target.id !== "nr-cli" && e.target.id !== "nr-quoi")) return;
    setTimeout(() => { if (V && !enEcrit() && !RELAIS && !String(V.cherche || "").trim()) cherche(false); }, 300); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "nr-p1-nom") { e.preventDefault(); const q = fiche() && fiche().querySelector("#nr-p1-prix"); if (q) q.focus(); return; }
    if (e.key === "Enter" && e.target && (e.target.id === "nr-p1-prix" || e.target.id === "nr-cli" || e.target.id === "nr-quoi" || e.target.id === "nr-cherche-p")) { e.preventDefault(); e.target.blur(); } });
  /* la feuille garde sa forme tant que la fiche est là ; fermée → on oublie tout */
  const obs = new MutationObserver(() => { const f = E.querySelector(".feuille"); if (!f) return; const on = !!f.querySelector(".fc > .nr");
    if (f.classList.contains("nr-f") !== on) f.classList.toggle("nr-f", on); if (!on && V && !E.classList.contains("fe")) V = null; });
  const lance = () => { if (typeof E !== "undefined" && E) obs.observe(E, { childList: true, subtree: true }); else setTimeout(lance, 200); };
  lance();

  /* ---------- le style (valeurs de la maquette ; couleurs de la teinte, D220) ---------- */
  const VERT = "#2F6B45", VERT_F = "#E4F2E7";
  const st = document.createElement("style"); st.id = "nouveau-rdv-css";
  st.textContent = `
#E .feuille.nr-f{top:auto!important;height:calc(100% - max(46px, env(safe-area-inset-top,0px) + 8px))!important;max-height:none!important;border-radius:28px 28px 0 0!important;background:var(--n9-fond,#F8FBFE)!important;padding:8px 16px 0!important;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:none}
#E .feuille.nr-f.nr-court{height:auto!important;max-height:calc(100% - max(46px, env(safe-area-inset-top,0px) + 8px))!important}
#E .feuille.nr-f.nr-court.nr-cherche{height:calc(100% - max(46px, env(safe-area-inset-top,0px) + 8px))!important}
#E .feuille.nr-f::-webkit-scrollbar{display:none}
#E .feuille.nr-f>.poig{width:38px;height:5px;border-radius:3px;background:rgba(31,43,64,.18)}
#E .feuille.nr-f .fe-x{width:34px!important;height:34px!important;top:22px!important;right:16px!important;border-radius:50%!important;border:0!important;background:var(--n9-past,#E6F1FB)!important;box-shadow:none!important;color:var(--n9-nuit,#1C2B4B)!important;font-size:0!important;display:grid;place-items:center;z-index:8}
#E .feuille.nr-f .fe-x::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
#E .feuille.nr-f .fe-x:active{transform:scale(.88)}
/* 09/12 soir : la flèche de retour en haut à gauche (Apple) ; le titre se pousse à droite de la flèche */
html body #E#E .feuille.nr-f>.fc>.fe-x.fe-retour{left:16px!important;right:auto!important}
html body #E#E .feuille.nr-f>.fc>.fe-x.fe-retour::before{width:15px;height:15px;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M9 1.8L3.8 7l5.2 5.2' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M9 1.8L3.8 7l5.2 5.2' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
#E .feuille.nr-f .nr>.nr-tete{padding:0 56px 0 2px;min-height:34px}
/* 14/12 : la croix est à droite (place gardée à droite du titre) ; la flèche ‹ à gauche seulement si on vient d'une autre fenêtre : le titre se pousse alors */
#E .feuille.nr-f>.fc:has(>.rf-ret) .nr>.nr-tete{padding-left:56px}
/* 12/12 (Marie, capture : le rond ‹ 7 px plus haut que « Nouveau rendez-vous ») : la ligne du titre a la hauteur du rond (34 px, sans marge en haut),
   le titre est donc centré sur lui ; tout ce qui suit remonte de 7 px, la case de la cliente garde 13 px d'air sous le rond.
   12/12 (Marie : « ça touche l'écriture Nouveau, la flèche ») : le titre commençait à 0,3 px du rond → 12 px d'air (marge 44 → 56 px) */
/* 10/12 (Marie, capture : le rond ‹ mordait de 3 px sur la case de la cliente) : la case commence sous le rond, avec 10 px d'air */
#E .nr>.nr-tete{margin-bottom:12px}
#E .nr{text-align:left;color:var(--n9-nuit,#1C2B4B);font-family:Jost,system-ui,sans-serif}
#E .nr button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out,background-color .15s,color .15s}
#E .nr button:active{transform:scale(.97)}
#E .nr svg,#E .nr-ofeuille svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
#E .nr-tete{display:flex;align-items:center;justify-content:space-between;min-height:42px;padding:6px 44px 0 2px}
#E .nr h3{margin:0!important;font:700 21px/1.15 LoginailTitre,"General Sans",Jost,sans-serif!important;letter-spacing:-.015em!important;text-transform:none!important;text-align:left!important;color:var(--n9-nuit,#1C2B4B)!important}
#E .nr-corps{padding-bottom:8px}
#E .nr-note{margin:2px 2px 0;font-size:13px;line-height:1.3;color:var(--n9-gris,#7A8699)}
#E .nr-sous{font-size:12.5px;color:var(--n9-gris,#7A8699);margin:14px 2px 7px;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
#E .nr-sous b{font-weight:500;color:var(--n9-nuit,#1C2B4B);font-size:14.5px;white-space:nowrap}
#E .nr-sous>span{text-align:right}
#E .nr-pt-t b{white-space:normal}#E .nr-pt-t strong{font-weight:500}#E .nr-pt-t>span{white-space:nowrap}
#E .nr-ap{animation:nr-ap .26s ease-out}
@keyframes nr-ap{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#E .nr-secoue{animation:nr-sec .35s}
@keyframes nr-sec{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
#E .nr-lien{font-size:13.5px!important;color:var(--n9-bleu,#2F4C7A)!important;text-decoration:underline;text-underline-offset:3px;padding:6px 2px!important;margin-left:6px;white-space:nowrap}
#E .nr-rond{width:32px;height:32px;border-radius:50%;background:var(--n9-past,#E6F1FB);display:grid;place-items:center;font-weight:500;font-size:13.5px;flex:none;color:var(--n9-nuit,#1C2B4B)}
#E .nr-champ{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:0 12px;height:44px;margin:0}
#E .nr-champ svg{width:16px;height:16px;color:var(--n9-gris,#7A8699);stroke-width:2;flex:none}
#E .nr-champ input{flex:1;min-width:0;height:100%;border:0!important;outline:0;background:none!important;box-shadow:none!important;padding:0!important;margin:0!important;font:400 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-appearance:none;appearance:none}
#E .nr-champ input::placeholder{color:#B9C3D0}
#E .nr-trouvees{background:#fff;border-radius:14px;margin-top:6px;overflow:hidden}
#E .nr-tvd{font-size:13px;color:var(--n9-gris,#7A8699);margin:12px 4px 0}   /* 17/12 : « Tu voulais dire ? » */
#E .nr-trouvees button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:9px 12px;border-top:1px solid var(--n9-trait,#E3EAF2);font-size:15px;min-height:46px}
#E .nr-trouvees button:first-child{border-top:0}
#E .nr-trouvees .nr-rond{width:28px;height:28px;font-size:13px}
#E .nr-trouvees .nr-nom{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .nr-trouvees small{color:var(--n9-gris,#7A8699);font-size:12.5px;white-space:nowrap;max-width:40%;overflow:hidden;text-overflow:ellipsis}
#E .nr-res{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px}
#E .nr-res>svg{width:19px;height:19px;color:var(--n9-bleu,#2F4C7A);stroke-width:2;flex:none}
#E .nr-res>b{flex:1;min-width:0;font-weight:500;font-size:15.5px;line-height:1.2;overflow:hidden;text-overflow:ellipsis}
#E .nr-res>b small{display:block;font-weight:400;font-size:12.5px;color:var(--n9-gris,#7A8699)}
#E .nr-grille{display:grid;grid-template-columns:1fr 1fr;gap:6px}
#E .nr-case{position:relative;background:#fff!important;border-radius:12px;padding:10px 12px;font-size:14px;text-align:left;line-height:1.2;min-height:44px;overflow-wrap:anywhere}
#E .nr-case.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}
#E .nr-case.large{grid-column:1/-1}
/* 24/12 : « Combien de temps » (Perso) et la carte « Prestation » (Cliente) ont la même hauteur, 94 px : en passant de l'un à l'autre, « Le jour » reste au même endroit */
#E .nr-durees{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:44px;gap:6px}#E .nr-durees .nr-case{text-align:center;padding:4px;line-height:1.15;display:grid;place-items:center;box-sizing:border-box;min-height:0;height:44px}
#E .nr-rondt.nr-libre{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px}#E .feuille .nr-rondt.nr-libre .pz-cad{width:172px;height:172px;margin:0;flex:none}#E .nr-rondt.nr-libre .pz-val{font-size:28px}#E .nr-rondt.nr-libre .pz-de{margin-top:5px;max-width:100px;font-size:12.5px;line-height:1.25}#E .nr-rondt.nr-libre .pz-cad.plein .pz-val{font-size:18px;max-width:104px}#E .nr-rondt.nr-libre .pz-cad.plein .pz-de{font-size:11.5px;max-width:96px;margin-top:4px}#E .nr-rondt.nr-libre .nr-plong{flex:1;min-width:0;flex-direction:column;margin-top:0;align-items:stretch}#E .nr-rondt.nr-libre .nr-plong .nr-case{min-width:0;min-height:44px;white-space:normal;line-height:1.2;padding:8px 10px}@media (max-width:350px){#E .feuille .nr-rondt.nr-libre .pz-cad{width:158px;height:158px}#E .nr-rondt.nr-libre{gap:8px;padding:10px 8px}#E .nr-rondt.nr-libre .pz-val{font-size:25px}}
#E .nr-rondt{background:#fff;border-radius:18px;padding:14px 12px 12px;margin-top:0}#E .nr-rondt .pz-cad{margin:0 auto}#E .nr-rondt .pz-cad.plein .pz-val{font-size:23px;line-height:1.12;max-width:130px}#E .nr-rondt .pz-cad.plein .pz-de{margin-top:6px;max-width:120px}#E .nr-plong{display:flex;gap:8px;justify-content:center;margin-top:12px}#E .nr-plong .nr-case{flex:0 1 auto;min-width:132px;text-align:center;border-radius:999px;background:var(--n9-ciel,#EEF6FD)!important;padding:10px 16px}#E .nr-plong .nr-case.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}#E .nr-plong .nr-case{white-space:nowrap}@media (max-height:700px){#E .nr-rondt{padding:8px 8px 10px}#E .feuille .nr-rondt .pz-cad{width:192px;height:192px}#E .nr-plong{margin-top:6px}}@media (max-height:640px){#E .nr-rondt{padding:4px 6px 8px}#E .feuille .nr-rondt .pz-cad{width:172px;height:172px}#E .nr-rondt .pz-cad.plein .pz-val{font-size:20px}#E .nr-plong .nr-case{min-width:0;padding:10px 14px}}
#E .nr-rond.nr-rp{background:var(--n9-nuit,#1C2B4B);color:#fff}#E .nr-rond.nr-rp svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#E .nr-perso-l{margin-top:10px}#E .nr-perso-l button{font-weight:500}#E .nr-quoi{margin-top:8px}#E .nr-quoi svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round}
#E .nr-billet{background:#fff;border-radius:18px;overflow:hidden}
#E .nr-bl{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border-top:1px solid var(--n9-trait,#E3EAF2);min-height:56px}
#E .nr-bl:first-child{border-top:0}#E .nr-bl:active{background:var(--n9-fond,#EEF3F8)}
#E .nr-bl .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
#E .nr-bl b{font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}#E .nr-bl.qui b{font-size:18px}
#E .nr-bl small{font-size:12.5px;color:var(--n9-gris,#7A8699);line-height:1.3}
#E .nr-bl small.nr-ca{color:${VERT};font-weight:500}
/* 12/12 : le bandeau « Rendez-vous noté · Compléter la fiche de … ? » (même place et même allure que « Déplacé à … · Annuler », historique.js)
   14/12 (Marie : « il est bleu alors que je suis pas en bleu dans l'appli ») : mêmes couleurs que lui, celles de l'appli (plus de bleu écrit en dur) */
.nr-fin{position:absolute;left:50%;z-index:9999;display:flex;align-items:center;gap:10px;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;
  padding:7px 7px 7px 10px;border-radius:24px;background:var(--v-acc,#B5475E);color:#fff;font:400 13.5px/1.25 Jost,system-ui,sans-serif;
  box-shadow:0 10px 30px rgba(20,25,40,.18),0 2px 6px rgba(20,25,40,.1);transform:translate(-50%,12px) scale(.96);opacity:0;
  transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .2s ease,translate .42s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.nr-fin.on{transform:translate(-50%,0) scale(1);opacity:1;pointer-events:auto}
#E.bas-petit .nr-fin{translate:0 13.28px}
.nr-fin>i{flex:none;width:30px;height:30px;border-radius:50%;background:${VERT_F};display:grid;place-items:center;transform:scale(.4);opacity:0}
.nr-fin.on>i{animation:nr-coche .45s cubic-bezier(.34,1.56,.64,1) .08s forwards}
.nr-fin>i svg{width:18px;height:18px;fill:none;stroke:${VERT};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20}
.nr-fin.on>i svg{animation:nr-trait .3s ease-out .22s forwards}
@keyframes nr-coche{to{transform:scale(1);opacity:1}}@keyframes nr-trait{to{stroke-dashoffset:0}}
.nr-fin .t{flex:1;min-width:0;display:flex;flex-direction:column}
.nr-fin .t b{font-weight:600;font-size:14.5px}
.nr-fin .t span{color:rgba(255,255,255,.86);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
.nr-fin button{flex:none;min-height:40px;padding:0 16px;border:0;border-radius:999px;background:color-mix(in srgb,var(--v-acc,#B5475E) 16%,#fff);color:var(--v-fonce,#1C2B4B);font:600 15px Jost,system-ui,sans-serif;
  cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
.nr-fin button:active{transform:scale(.95)}
@media (prefers-reduced-motion:reduce){.nr-fin{transform:translate(-50%,0);transition:opacity .2s ease}.nr-fin>i,.nr-fin.on>i{animation:none;transform:none;opacity:1}.nr-fin>i svg,.nr-fin.on>i svg{animation:none;stroke-dashoffset:0}}
#E .nr-bl>svg{width:16px;height:16px;flex:none;fill:none;stroke:#B9C3D0;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#E .nr-bl.qui .nr-rond{width:44px;height:44px;font-size:17px}
#E .nr-billet+.nr-petits,#E .nr-billet+.nr-billet,#E .nr-petits+.nr-billet{margin-top:8px}
/* 14/12 (Marie : « Carte blanche et Autres prestations, il est trop collé à Quand ») : la grille des prestations garde 14 px avant « Quand », comme entre la cliente et « La prestation » */
#E .nr-grille+.nr-billet{margin-top:14px}
#E .nr-quand .nr-qcal{width:44px;height:44px;border-radius:50%;background:var(--n9-past,#E6F1FB);display:grid;place-items:center;flex:none}
#E .nr-quand .nr-qcal svg{width:20px;height:20px;fill:none;stroke:var(--n9-bleu,#2F4C7A);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
#E .nr-rang{display:flex;gap:8px;align-items:center;margin:12px 0 0;padding:0!important}#E .nr-rang .nr-champ{flex:1;min-width:0}#E .nr-rang .nr-quoi{margin-top:0}
#E .nr-seg{position:relative;display:flex;flex:none;width:136px;height:44px;margin:0;padding:3px;box-sizing:border-box;border-radius:22px;background:rgba(118,118,128,.14)}
#E .nr-seg i{position:absolute;top:3px;left:3px;width:65px;height:38px;border-radius:19px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.06);transition:transform .3s cubic-bezier(.32,.72,0,1)}
#E .nr-seg button{position:relative;flex:1;min-width:0;height:38px;min-height:0;margin:0;padding:0!important;border:0!important;border-radius:19px;background:none!important;box-shadow:none!important;font:500 15px Jost,sans-serif;color:#5B6B85;transition:color .2s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#E .nr-seg button::after{content:"";position:absolute;inset:-6px -1px}
#E .nr-seg:not(.on) .c{color:var(--n9-nuit,#1C2B4B);font-weight:600}
#E .nr-seg.on i{transform:translateX(65px)}
#E .nr-seg.on .p{color:var(--n9-nuit,#1C2B4B);font-weight:600}
#E .nr-seg button:active{opacity:.55}
@media (max-width:360px){#E .nr-seg{width:122px}#E .nr-seg i{width:58px}#E .nr-seg.on i{transform:translateX(58px)}#E .nr-seg button{font-size:14px}#E #nr-cli::placeholder{font-size:14px}}
@media (prefers-reduced-motion:reduce){#E .nr-seg i{transition:none}}
#E .nr-petits{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:6px}
#E .nr-pe{border-radius:12px;padding:8px 4px;font-size:13px;text-align:center;background:var(--n9-past,#E6F1FB)!important;line-height:1.2;min-height:44px;overflow-wrap:anywhere}
#E .nr-pe em{display:block;font-style:normal;color:var(--n9-gris,#7A8699);font-size:11.5px;margin-top:1px}
#E .nr-pe.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}#E .nr-pe.on em{color:rgba(255,255,255,.75)}
#E .nr-sem{display:flex;align-items:center;gap:6px;color:var(--n9-nuit,#1C2B4B);font-size:13px;white-space:nowrap}
#E .nr-sem button{width:30px;height:30px;border-radius:50%;background:var(--n9-past,#E6F1FB)!important;display:grid;place-items:center;position:relative}
#E .nr-sem button::after{content:"";position:absolute;inset:-7px}
#E .nr-sem button[disabled]{opacity:.35;pointer-events:none}
#E .nr-sem svg{width:12px;height:12px;stroke-width:2.4}
#E .nr-bande{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;padding-top:8px;touch-action:pan-y;-webkit-user-select:none;user-select:none;will-change:transform}
#E .nr-j{position:relative;background:#fff!important;border-radius:15px;padding:7px 0 6px;text-align:center;line-height:1.15;border:1.5px solid transparent!important;min-width:0}
#E .nr-j small{display:block;font-size:11px;color:var(--n9-gris,#7A8699)}
#E .nr-j b{display:block;font-size:17px;font-weight:500}
#E .nr-j i{display:block;font-style:normal;font-size:9.5px;color:${VERT};margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .nr-j.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}#E .nr-j.on small,#E .nr-j.on i{color:rgba(255,255,255,.75)}
#E .nr-j.plein i,#E .nr-j.plein b{color:#B9C3D0}
#E .nr-j.retour{border-color:#8CC29C!important}
#E .nr-j[disabled]{opacity:.4;pointer-events:none}#E .nr-j[disabled] i{color:var(--n9-gris,#7A8699)}
#E .nr-j.nr-ferme:not(.on){opacity:.55}#E .nr-j.nr-ferme:not(.on) i{color:var(--n9-gris,#7A8699)}
#E .nr-ferme-mot{margin:2px 2px 10px;font-size:12.5px;line-height:1.4;color:var(--n9-gris,#7A8699)}
#E .nr-marque{position:absolute;top:-8px;left:50%;transform:translateX(-50%);background:${VERT};color:#fff;font-size:9.5px;font-weight:500;border-radius:999px;padding:1px 6px;white-space:nowrap}
#E .nr-j.autre{background:var(--n9-past,#E6F1FB)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11.5px;line-height:1.15;padding:6px 0}
#E .nr-j.autre svg{width:17px;height:17px;color:var(--n9-bleu,#2F4C7A);stroke-width:2;margin:0 auto 3px;display:block}
#E .nr-j.autre.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}#E .nr-j.autre.on svg{color:#fff}
#E .nr-indice{font-size:11px;color:#B9C3D0;text-align:center;margin-top:5px}
#E .nr-compte{font-size:14px;line-height:1.35;color:var(--n9-gris,#7A8699);text-align:center;margin-top:10px;min-height:38px;font-variant-numeric:tabular-nums}
#E .nr-compte b{font-weight:500;color:var(--n9-nuit,#1C2B4B)}
#E .nr-compte span{display:block}
#E .nr-cal{display:block;text-align:center;background:#fff;border-radius:16px;padding:8px 6px;margin-top:8px}
#E .nr-cjs{display:grid;grid-template-columns:repeat(7,1fr)}
#E .nr-cm b{font:inherit}
#E .nr-cvue{overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none}   /* 20/12 : un seul mois, il glisse au pouce */
#E .nr-cpiste{display:flex;gap:12px;transform:translateX(calc(-100% - 12px))}
#E .nr-cg{flex:0 0 100%;display:grid;grid-template-columns:repeat(7,1fr);row-gap:2px}
#E .nr-cj{font-size:11px;color:var(--n9-gris,#7A8699);padding-bottom:3px}
#E .nr-cm{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;font:600 14px LoginailTitre,"General Sans",Jost,sans-serif;padding:6px 2px 4px}
#E .nr-cm button,#E .nr-cm i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center}
#E .nr-cm button{background:var(--n9-past,#E6F1FB)!important}#E .nr-cm button[disabled]{opacity:.3;pointer-events:none}
#E .nr-cm svg{width:12px;height:12px;stroke-width:2.4}
#E .nr-cc{height:36px;width:36px;border-radius:50%!important;margin:0 auto;font-size:14px!important;font-weight:500}
#E .nr-cc.off{color:#C8D0DA!important}#E .nr-cc[disabled]{pointer-events:none}#E .nr-cc.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important}#E .nr-cc.v{visibility:hidden}
#E .nr-cc.auj{box-shadow:inset 0 0 0 1.5px var(--n9-nuit,#1C2B4B)}
#E .nr-journee{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
#E .nr-h{border-radius:13px;padding:7px 2px 6px;text-align:center;line-height:1.15;min-width:0;min-height:46px;box-sizing:border-box}
#E .nr-h b{display:block;font-weight:500;font-size:14.5px}
#E .nr-h small{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 3px}
#E .nr-h.pris{background:var(--n9-ciel,#D3E9FB);color:var(--n9-nuit,#3B5878)}
#E .nr-h.libre{background:${VERT_F}!important;color:${VERT}}
#E .nr-h.libre.on{background:${VERT}!important;color:#fff}
#E .nr-journee.nr-pg{display:block;background:#fff;border-radius:18px;padding:6px 4px 8px 0;overflow:hidden}
#E .nr-journee.nr-pg{touch-action:pan-y;-webkit-user-select:none;user-select:none}   /* 18/12 : il glisse de côté (période d'à côté), les heures défilent toujours */
#E .nr-pg-t,#E .nr-pg-g{display:grid;grid-template-columns:30px repeat(var(--nr-pg-n,1),minmax(0,1fr))}
#E .nr-pg-t{padding:0 0 6px}
#E .nr-pg-j{min-width:0;min-height:0;margin:0 1px;padding:4px 0 3px;border-radius:10px;background:none;font-size:10.5px;line-height:1.15;color:var(--n9-gris,#7A8699);text-align:center}
#E .nr-pg-j b{display:block;font-size:14px;font-weight:500;color:var(--n9-nuit,#1C2B4B)}
#E .nr-pg-j.on{background:var(--n9-nuit,#1C2B4B)!important;color:rgba(255,255,255,.75)}#E .nr-pg-j.on b{color:#fff}
#E .nr-pg-j[disabled]{opacity:.4;pointer-events:none}
#E .nr-pg-g{position:relative;margin-top:7px}
#E .nr-pg-hh{position:relative}
#E .nr-pg-hh i{position:absolute;right:5px;transform:translateY(-50%);font:400 10px Jost,sans-serif;font-style:normal;color:var(--n9-gris,#7A8699);white-space:nowrap}
#E .nr-pg-c{position:relative;min-width:0;border-left:1px solid rgba(28,43,75,.07)}
#E .nr-pg-c.on{background:rgba(28,43,75,.035)}
#E .nr-pg-c.ferme{background:repeating-linear-gradient(135deg,rgba(28,43,75,.04) 0 6px,transparent 6px 12px)}
#E .nr-pg-c u{position:absolute;left:0;right:0;height:1px;background:rgba(28,43,75,.07);pointer-events:none}
#E .nr-pb{position:absolute;left:2px;right:2px;box-sizing:border-box;min-width:0;min-height:0;margin:0;overflow:hidden;border:0;border-radius:8px;padding:3px 6px 0;text-align:left;font-size:11.5px;line-height:1.2;white-space:nowrap;text-overflow:ellipsis;display:block}
#E .nr-pb b{font-weight:500;font-size:12.5px}
#E .nr-pb.pris{background:var(--n9-ciel,#D3E9FB);color:var(--n9-nuit,#3B5878)}
#E .nr-pb.libre{background:${VERT_F}!important;color:${VERT};cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s}
#E .nr-pb.libre:active{transform:scale(.96)}
#E .nr-pb.libre.on{background:${VERT}!important;color:#fff;box-shadow:0 3px 10px rgba(47,107,69,.3);z-index:1}
/* 22/12 : l'heure choisie est coupée à la place libre suivante (pour qu'on puisse encore toucher l'autre) : un voile montre jusqu'où va VRAIMENT le rendez-vous (8 h 30 → 10 h) ; il ne prend pas les touchers */
#E .nr-suite{position:absolute;left:2px;right:2px;z-index:1;pointer-events:none;border-radius:0 0 8px 8px;background:color-mix(in srgb,${VERT} 20%,transparent);box-shadow:inset 0 0 0 1.5px ${VERT}}
#E .nr-pb.libre.on{z-index:2}
/* 20/12 : une place sur sa pause (fermée sur le site) : le même vert, en beaucoup plus pastel, bord en pointillés ; touchée = le vert plein comme les autres */
#E .nr-pb.libre.pz:not(.on){background:#F4FAF5!important;color:#7FA88C;border:1px dashed #C3DFCB}
#E .nr-pb.libre.pz:not(.on) b{font-weight:400}
#E .nr-minutes button.pz:not(.on){background:#F4FAF5!important;color:#7FA88C;border:1px dashed #C3DFCB}
#E .nr-pg3 .nr-pb,#E .nr-pg7 .nr-pb{padding:2px 3px 0;border-radius:6px;font-size:9.5px;line-height:1.15;white-space:normal}
#E .nr-pg3 .nr-pb b,#E .nr-pg7 .nr-pb b{display:block;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:clip}
#E .nr-pg3 .nr-pb small,#E .nr-pg7 .nr-pb small{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .nr-pg7 .nr-pb{padding:2px 1px 0 2px;font-size:8.5px;border-radius:5px}#E .nr-pg7 .nr-pb b{font-size:9px;letter-spacing:-.02em}
#E .nr-pg7 .nr-pg-j{font-size:9.5px}#E .nr-pg7 .nr-pg-j b{font-size:13px}
@media (prefers-reduced-motion:reduce){#E .nr-pb.libre{transition:none}}
#E .nr-leg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11.5px;color:var(--n9-gris,#7A8699);margin:8px 2px 0}
#E .nr-leg i{display:inline-block;width:9px;height:9px;border-radius:3px;margin-right:4px;vertical-align:-1px}
#E .nr-leg i.l{background:${VERT_F}}#E .nr-leg i.p{background:var(--n9-ciel,#D3E9FB)}#E .nr-leg i.z{background:#F4FAF5;box-shadow:inset 0 0 0 1px #C3DFCB}
#E .nr-autre-h{display:block;margin:10px auto 0;font-size:13.5px!important;color:var(--n9-bleu,#2F4C7A)!important;text-decoration:underline;text-underline-offset:3px;padding:8px 6px!important}
#E .nr-minutes{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}
#E .nr-minutes button{background:#fff!important;border-radius:12px;padding:8px 0;font-weight:500;font-size:14px;min-height:40px}
#E .nr-minutes button.on{background:${VERT}!important;color:#fff}
#E .nr-p1{background:#fff;border-radius:18px;padding:14px 14px 14px}
#E .nr-p1-t{font-size:13.5px;line-height:1.4;color:var(--n9-gris,#7A8699);margin:0 0 4px}
#E .nr-p1-l{display:block;font-size:13px;font-weight:500;color:var(--n9-nuit,#1C2B4B);margin:12px 2px 6px}
#E .nr-p1 .nr-champ{background:var(--n9-fond,#F3F7FB);box-shadow:inset 0 0 0 1px var(--n9-trait,#E3EAF2)}
#E .nr-p1 .nr-champ:focus-within{box-shadow:inset 0 0 0 1.5px var(--n9-bleu,#2F4C7A)}
#E .nr-p1 .nr-champ em{font-style:normal;color:var(--n9-gris,#7A8699);font-size:15px}
#E .nr-p1-2{width:50%;min-width:140px}
#E .nr-p1-d{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
#E .nr-p1-d button{display:flex;align-items:center;justify-content:center;gap:3px;min-height:44px;border-radius:12px;background:var(--n9-fond,#F3F7FB)!important;box-shadow:inset 0 0 0 1px var(--n9-trait,#E3EAF2);font-size:13px;font-weight:500;white-space:nowrap;padding:0 2px;color:var(--n9-nuit,#1C2B4B)}
#E .nr-p1-d button.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff;box-shadow:inset 0 0 0 1.5px var(--n9-nuit,#1C2B4B)}
#E .nr-p1-d svg{width:12px;height:12px;flex:none}
#E .nr-p1-err{font-size:13px;color:#B3261E;margin:10px 2px 0;line-height:1.35}
#E .nr-p1-ok{display:block;width:100%;min-height:48px;margin-top:14px;border-radius:999px;background:var(--n9-past,#E6F1FB)!important;color:var(--n9-nuit,#1C2B4B)!important;font-weight:500;font-size:15px}
#E .nr-p1-ok:active,#E .nr-p1-d button:active{transform:scale(.97);transition:transform .1s ease-out}
@media (max-width:359px){#E .nr-p1-d{grid-template-columns:repeat(3,minmax(0,1fr))}#E .nr-p1-2{width:100%}}
#E .nr-vide{font-size:13px;color:var(--n9-gris,#7A8699);padding:6px 2px}#E .nr-vide.c{text-align:center;padding:20px 4px}
#E .nr-bas{position:sticky;bottom:0;z-index:5;margin:6px -16px 0;padding:14px 16px calc(env(safe-area-inset-bottom,0px) + 18px);background:linear-gradient(color-mix(in srgb,var(--n9-fond,#F8FBFE) 0%,transparent),var(--n9-fond,#F8FBFE) 30%)}
#E .nr-plusieurs{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:46px;margin:6px 0 -10px;padding:0 12px;border:0;background:none;color:var(--n9-nuit,#1C2B4B);font-weight:500;font-size:16px;line-height:1.25;-webkit-user-select:none;user-select:none;touch-action:manipulation;transition:transform .14s cubic-bezier(.23,1,.32,1),opacity .14s}
#E .nr-bas:has(.nr-plusieurs){background:linear-gradient(color-mix(in srgb,var(--n9-fond,#F8FBFE) 0%,transparent),var(--n9-fond,#F8FBFE) 11px)}
#E .nr-plusieurs svg{flex:none;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#E .nr-plusieurs:active{transform:scale(.97);opacity:.65}
#E .nr:has(#nr-cli:not(:placeholder-shown)) .nr-plusieurs{visibility:hidden}
#E .nr-noter{display:block;width:100%;min-height:56px;border-radius:999px;background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important;font-weight:500;font-size:15.5px;padding:6px 18px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 8px 24px -10px rgba(28,43,75,.45)}
#E .nr-noter small{display:block;font-weight:400;font-size:12.5px;color:rgba(255,255,255,.78);white-space:normal;line-height:1.3}
#E .nr-noter.attend{background:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 22%,#fff)!important;box-shadow:none}
#E .nr-q{background:#fff;border-radius:18px;padding:12px 14px;box-shadow:0 8px 24px -12px rgba(28,43,75,.35);text-align:center}
#E .nr-q b{display:block;font-weight:500;font-size:15px}#E .nr-q span{display:block;font-size:13.5px;color:var(--n9-gris,#7A8699);margin-top:2px}
#E .nr-q div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
#E .nr-q button{height:46px;border-radius:23px;background:var(--n9-past,#E6F1FB)!important;font-weight:500}
#E .nr-q button.oui{background:var(--n9-nuit,#1C2B4B)!important;color:#fff}
@media (max-width:359px){#E .nr h3{font-size:19px!important}#E .nr-bande{gap:3px}#E .nr-j b{font-size:15px}#E .nr-j i{font-size:8.5px}#E .nr-j.autre{font-size:10px}#E .nr-journee{gap:5px}#E .nr-h b{font-size:13.5px}#E .nr-sem{font-size:12px;gap:4px}}
@media (prefers-reduced-motion:reduce){#E .nr-ap,#E .nr-secoue{animation:none}}`;
  st.textContent += `
/* 14/12 (D285) : le nom en grand, la prestation et « Le suivant » en lignes blanches séparées (!important : la règle générale des boutons de la fenêtre les rendait transparents, Marie : « faut que ce soit en blanc ») */
#E .nr-haut{margin:16px 0 0}
#E .nr-qui{display:flex;align-items:flex-start;gap:12px;width:100%;padding:2px;border:0;background:none;text-align:left;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .1s ease-out}
#E .nr-qui:active{opacity:.55}
#E .nr-qui .t{flex:1;min-width:0}
#E .nr-nomg{padding-bottom:6px;margin-bottom:-6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere;font:700 30px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit,#1C2B4B)}
#E .nr-qui small{display:block;margin-top:4px;font:400 14px/1.35 Jost,sans-serif;color:var(--n9-gris,#6B7588)}
#E .nr-chg{flex:none;margin-top:12px;font:500 15px Jost,sans-serif;color:var(--n9-bleu,#2F4C7A)}
#E .nr-lg{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:12px 16px;border:0;border-radius:18px;background:#fff!important;box-shadow:0 1px 2px rgba(28,43,75,.04);text-align:left;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,background-color .1s ease-out}
#E .nr-lg:active{transform:scale(.97);background:#F1F4F8!important}
#E .nr-lg .t{flex:1;min-width:0}
#E .nr-lg b{display:block;font:500 17px/1.3 Jost,sans-serif;overflow-wrap:break-word}
#E .nr-lg small{display:block;margin-top:3px;font:400 14px/1.35 Jost,sans-serif;color:var(--n9-gris,#6B7588)}
#E .nr-lg>svg{width:16px;height:16px;flex:none;fill:none;stroke:#B4BDCB;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#E .nr-ic{flex:none;width:36px;height:36px;border-radius:10px;background:var(--n9-past,#E6F1FB);display:grid;place-items:center}
#E .nr-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#E .nr-sous.nr-sv-t{margin:26px 2px 8px}
#E .nr-sv{margin-bottom:12px}
/* 22/12 : « Prévenir dès qu'une place se libère », sous « Le suivant » */
#E .nr-att{margin:16px 0 12px}#E .nr-sv+.nr-att{margin-top:0}#E .nr-att.on .nr-ic{background:var(--n9-nuit,#1C2B4B);color:#fff}#E .nr-att.on .nr-ic svg{display:block;width:20px;height:20px;opacity:1;fill:none;stroke:#fff!important;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;transform:none}
#E .nr-ret{flex:none;font:400 15px Jost,sans-serif;color:var(--n9-bleu,#2F4C7A)}
@media (prefers-reduced-motion:reduce){#E .nr-lg,#E .nr-qui{transition:none}#E .nr-lg:active{transform:none}}
/* 16/12 (D318) : LA carte de la prestation (maquette site/idees/presta-rdv-1612/choisie-A-icone2.html) */
#E .nr-haut+.nr-sous{margin-top:22px}
#E .nr-carte{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
#E .nr .nr-choix{display:flex;align-items:center;gap:12px;width:100%;min-height:66px;padding:13px 14px;text-align:left;color:var(--n9-nuit,#1C2B4B);box-sizing:border-box}
#E .nr .nr-carte.sanscli .nr-choix{min-height:94px}
#E .nr button.nr-choix:active{transform:none;background:#F4F7FA}
#E .nr-carte .nr-ic{width:34px;height:34px;border-radius:10px;background:var(--n9-past,#E6F1FB);color:var(--n9-nuit,#1C2B4B)}
#E .nr-carte .nr-ic svg{width:18px;height:18px;stroke-width:1.7}
#E .nr-choix .t{flex:1;min-width:0}
#E .nr-choix .t b{display:block;font:500 17px/1.25 Jost,sans-serif;overflow-wrap:break-word}
#E .nr-choix .t small{display:block;margin-top:1px;font:400 14px/1.35 Jost,sans-serif;color:var(--n9-gris,#6B7588)}
#E .nr-carte em{font-style:normal;color:${VERT};white-space:nowrap}
#E .nr-fl{width:16px;height:16px;flex:none;color:#9AA4B4;stroke-width:2.4!important;transition:transform .28s cubic-bezier(.2,.9,.25,1)}
#E .nr-carte.ouverte .nr-choix .nr-fl{transform:rotate(180deg)}
#E .nr-carte.vide .nr-choix .t b{color:#9AA4B4;font-weight:400}
#E .nr-carte.vide .nr-ic{background:#EEF2F7}#E .nr-carte.vide .nr-ic svg{opacity:.35}
#E .nr-fondu{animation:nr-fondu .22s ease-out}
@keyframes nr-fondu{from{opacity:0}to{opacity:1}}
#E .nr-depli{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.2,.9,.25,1)}
#E .nr-carte.ouverte .nr-depli{grid-template-rows:1fr}
#E .nr-depli>div{overflow:hidden;min-height:0;visibility:hidden;transition:visibility 0s .3s}
#E .nr-carte.ouverte .nr-depli>div{visibility:visible;transition:visibility 0s}
#E .nr-pl{border-top:1px solid var(--n9-trait,#E3EAF2);padding:4px 0}
#E .nr .nr-l{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:9px 14px 9px 16px;text-align:left;box-sizing:border-box}
#E .nr .nr-l:active{transform:none;background:#F4F7FA}
#E .nr-l .n{flex:1;min-width:0}
#E .nr-l .n b{display:block;font:400 16px/1.25 Jost,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .nr-l .n small{display:block;font-size:13px;line-height:1.3;color:var(--n9-gris,#6B7588)}
#E .nr-l .p{flex:none;font-size:15px;color:var(--n9-gris,#6B7588);white-space:nowrap}
#E .nr-ok{width:18px;height:18px;flex:none;stroke-width:2.6!important;color:var(--n9-nuit,#1C2B4B);opacity:0}
#E .nr-l.on .n b,#E .nr-l.on .p{color:var(--n9-nuit,#1C2B4B);font-weight:500}#E .nr-l.on .nr-ok{opacity:1}
#E .nr .nr-autres{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:50px;padding:12px 14px 12px 16px;border-top:1px solid var(--n9-trait,#E3EAF2)!important;color:var(--n9-bleu,#2F4C7A);font-size:16px;box-sizing:border-box}
#E .nr .nr-autres .nr-fl{color:currentColor}
#E .nr .nr-autres:active{transform:none;background:#F4F7FA}
#E .nr-cp{display:flex;align-items:center;gap:8px;margin:8px 14px 4px;height:42px;padding:0 12px;border-radius:12px;background:var(--n9-fond,#F3F7FB)}
#E .nr-cp svg{width:16px;height:16px;flex:none;color:var(--n9-gris,#7A8699);stroke-width:2}
#E .nr-cp input{flex:1;min-width:0;height:100%;border:0!important;outline:0;background:none!important;box-shadow:none!important;padding:0!important;margin:0!important;font:400 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-appearance:none;appearance:none}
#E .nr-cp input::placeholder{color:#9AA4B4}
#E .nr-groupe{font-size:12px;letter-spacing:.02em;color:var(--n9-gris,#7A8699);padding:10px 14px 2px 16px}
#E .nr-rien{padding:14px 16px;font-size:15px;color:var(--n9-gris,#7A8699)}
#E .nr-petits.nr-cache{display:none}
#E .nr-carte+.nr-petits{margin-top:8px}
#E .nr-carte+.nr-billet,#E .nr-petits+.nr-billet{margin-top:14px}
@media (prefers-reduced-motion:reduce){#E .nr-depli,#E .nr-fl,#E .nr-depli>div{transition:none}#E .nr-fondu{animation:none}}
/* 18/12 (D338) : les options : le lien sous la carte, puis leur fenêtre du bas */
#E .nr-petits.nr-opt{display:block}
#E .nr-petits.nr-opt.nr-cache{display:none}
#E .nr .nr-optlien{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin:0;padding:6px 4px;border:0;background:none;box-shadow:none;text-align:left;color:var(--n9-bleu,#2F4C7A);font:400 16px/1.3 Jost,sans-serif}
#E .nr .nr-optlien:active{transform:none;opacity:.6}
#E .nr-optlien svg{width:18px;height:18px;flex:none}
#E .nr-optlien.a>span{flex:1;min-width:0;font-size:15px;color:var(--n9-gris,#6B7588)}
#E .nr-optlien.a b{font-weight:500;color:var(--n9-nuit,#1C2B4B)}
#E .nr-optlien u{flex:none;font-size:15px;text-underline-offset:3px}
#E .nr-ofond{position:absolute;inset:0;z-index:9000;background:rgba(15,23,42,.32);opacity:0;transition:opacity .28s ease}
#E .nr-opan{position:absolute;left:0;right:0;bottom:0;z-index:9001;max-height:82%;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:8px 16px 0;box-sizing:border-box;background:var(--n9-fond,#F3F7FB);border-radius:22px 22px 0 0;transform:translateY(100%);transition:transform .32s cubic-bezier(.2,.9,.25,1)}
#E .nr-ofeuille.vu .nr-ofond{opacity:1}#E .nr-ofeuille.vu .nr-opan{transform:none}
#E .nr-opoig{width:36px;height:5px;margin:0 auto 6px;border-radius:3px;background:#C9D2DE}
#E .nr-ohaut{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 12px}
#E .nr-ohaut b{font:700 21px/1.2 "General Sans",Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .nr-ofeuille .nr-ox{display:grid;place-items:center;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--n9-nuit,#1C2B4B)}
#E .nr-ox svg{width:16px;height:16px}
#E .nr-opan .nr-cp{margin:0 0 10px;background:#fff}
/* 20/12 : les options en lignes, dans un bloc blanc (comme les Réglages de l'iPhone) */
#E .nr-ogrille{display:flex;flex-direction:column;border-radius:16px;background:#fff;overflow:hidden;margin-bottom:4px}
#E .nr-ofeuille .nr-oc{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:8px 12px 8px 16px;border:0;border-top:1px solid rgba(28,43,75,.07);border-radius:0;background:none;color:var(--n9-nuit,#1C2B4B);text-align:left;font:400 16px/1.25 Jost,sans-serif;transition:background .15s}
#E .nr-ofeuille .nr-oc:first-child{border-top:0}
#E .nr-ofeuille .nr-oc:active{background:rgba(28,43,75,.05)}
#E .nr-oc>span{flex:1;min-width:0;overflow-wrap:anywhere}
#E .nr-oc small{flex:none;font-size:14px;color:var(--n9-gris,#6B7588)}
#E .nr-orond{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1.5px solid #C9D2DE;color:#fff;transition:background .15s,border-color .15s}
#E .nr-orond svg{width:13px;height:13px;opacity:0;transform:scale(.5);transition:opacity .15s,transform .18s}
#E .nr-ofeuille .nr-oc.on{font-weight:500}
#E .nr-oc.on .nr-orond{background:var(--n9-nuit,#1C2B4B);border-color:var(--n9-nuit,#1C2B4B)}
#E .nr-oc.on .nr-orond svg{opacity:1;transform:none}
#E .nr-ogrille:not(.tout) .nr-oautre{display:none}
#E .nr-ogrille.tout+.nr-ovoir{display:none}
#E .nr-ovoir{display:block;width:100%;min-height:44px;margin:0 0 8px;padding:0;border:0;background:none;color:var(--n9-nuit,#1C2B4B);font:400 15px Jost,sans-serif;text-decoration:underline;text-underline-offset:3px}
#E .nr-oc[hidden],#E .nr-orien[hidden]{display:none}
#E .nr-orien{margin:12px 16px;font-size:15px;color:var(--n9-gris,#6B7588)}
#E .nr-obas{position:sticky;bottom:0;margin:0 -16px;padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 16px);background:var(--n9-fond,#F3F7FB)}
#E .nr-ofeuille .nr-ook{display:block;width:100%;min-height:52px;border:0;border-radius:999px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 17px Jost,sans-serif}
@media (prefers-reduced-motion:reduce){#E .nr-opan,#E .nr-ofond,#E .nr-orond,#E .nr-orond svg{transition:none}}`;
  document.head.appendChild(st);
})();
