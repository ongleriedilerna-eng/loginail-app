/* ===== 27/11 (Marie, version A de maquettes/reprendre-rdv-2711) : « Le suivant » sur la fiche cliente =====
   Sous « Prendre un rendez-vous », quand elle a déjà un rendez-vous prévu : un bouton qui montre DÉJÀ le rendez-vous d'après
   (« Le suivant : mar. 12 janv., 9 h 30 »), calculé sur SON rythme (2, 3, 4 semaines… d'après ses visites ; 3 semaines si on ne sait pas encore),
   à la même heure, seulement si c'est libre (horaires du site, pause, congés, jours fériés, autres rendez-vous).
   09/12 (Marie : « quand on clique dessus […] je préférais qu'on puisse voir que ça s'ouvre et qu'on voit en fait les carrés ») :
   un toucher ouvre la fenêtre « Nouveau rendez-vous » (nouveau-rdv.js, la même que « Prendre un rendez-vous »), DÉJÀ REMPLIE :
   elle, sa prestation et ses petits plus (ceux de son dernier rendez-vous prévu), la semaine du suivant, le jour et l'heure choisis
   dans les carrés ; elle peut tout changer (autre jour, autre semaine, autre heure), puis « Noter le rendez-vous ».
   Avant : un rideau sous le bouton (2 / 3 / 4 / 5 semaines + 3 heures « Noter »), qu'on ne voyait pas s'ouvrir en bas de l'écran.
   09/12 soir (Marie) : le bouton est le MÊME que « Prendre un rendez-vous » (« Prendre le suivant », sans date écrite ni ligne rose),
   et la fenêtre s'ouvre sans phrase en haut : exactement comme « Prendre un rendez-vous », seulement déjà remplie.
   Pour tous les salons, les 3 styles. Rien à changer sur le serveur. Branché dans fiche.js par window.__suivantFiche(c, RDV). */
(function () {
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5"/></svg>';
  const jourPlus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

  /* ses horaires (ceux de son site, comme suite.js) : null = fermé ce jour-là ; [début, fin, début pause, fin pause] en minutes */
  /* 20/12 (Marie : « le suivant, c'est un jour que j'ai fermé […] je suis en vacances, et ça me l'a quand même proposé ») :
     les horaires viennent de la MÊME source que la fenêtre « Nouveau rendez-vous » (son site d'abord, puis le brouillon) ;
     avant, seulement le brouillon du téléphone : s'il manquait, tous les jours étaient « ouverts 9 h - 18 h ». */
  const brou = () => { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (e) { return {}; } };
  const horaires = () => { try { return ((S.site && S.site.donnees) || (typeof brouillon === "function" && brouillon()) || brou() || {}).horaires || []; } catch (e) { return []; } };
  const ouvert = d => { const hor = horaires(), h0 = hor[(d.getDay() + 6) % 7], h = h0 && window.PS ? PS.h(h0, d) : h0 /* 14/12 pause souple */, m = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
    if (hor.length && !(h && h.d && h.f)) return null;   /* comme nouveau-rdv.js : un jour sans horaires = fermé */
    return h && h.d && h.f ? [m(h.d), m(h.f)].concat(h.pd && h.pf ? [m(h.pd), m(h.pf)] : []) : [9 * 60, 18 * 60]; };
  const tousRdv = () => { const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => m.set(r.id, r)); return [...m.values()].filter(r => r.statut !== "annule"); };
  /* un jour fermé : « Fermer mon salon » (congés, vacances) ou « Fermer ce jour sur mon site » = un bloc « Fermé » sans cliente qui couvre ses heures */
  const fermeBloc = r => !r.cliente_id && /^(Fermé|🔒)/.test(String(r.titre || ""));
  const PORTEE = 182;   /* on cherche jusqu'à 6 mois (22/12, Marie : « j'ai pas de disponibilité pendant plus de 2 mois ») */

  /* son rythme en semaines : l'écart du milieu entre ses 4 derniers rendez-vous (venue ou prévue), 3 si on ne sait pas encore.
     22/12 (Marie : « les remplissages, c'est 2, 3 ou 4 semaines […] je la mets 7 semaines après, je peux pas faire autrement ») :
     seuls les écarts de 2 à 4 semaines disent son rythme ; un écart plus long (ou plus court : un ongle cassé) est un dépannage, il ne compte pas.
     sur = « comme d'habitude » est vrai : on connaît son rythme ET son dernier écart n'était pas un dépannage */
  const MINI = 14, MAXI = 28, normal = j => j >= MINI - 3 && j <= MAXI + 3;   /* à 3 jours près : 25 jours, c'est 4 semaines */
  function rythme(rdvs) { const l = (rdvs || []).filter(r => r.statut !== "annule" && r.statut !== "absente").map(r => new Date(r.debut)).sort((a, b) => a - b);
    const tous = l.slice(1).map((d, i) => Math.round((d - l[i]) / 864e5)).filter(j => j >= 5), ec = tous.filter(normal).slice(-4).sort((a, b) => a - b);
    if (!ec.length) return { sem: 3, sur: false };
    return { sem: Math.max(2, Math.min(4, Math.round(ec[Math.floor(ec.length / 2)] / 7))), sur: normal(tous[tous.length - 1]) }; }

  /* le 1er créneau libre : le même jour de la semaine à la même heure d'abord, puis d'autres heures ce jour-là, puis les jours d'après.
     22/12 : toujours entre 2 et 4 semaines : de son rythme jusqu'à 4 semaines, sinon plus tôt (jusqu'à 2 semaines), d'abord vers son heure,
     puis à n'importe quelle heure ; plus loin seulement si tout est fermé ou complet entre les deux : la 1re place libre, jusqu'à 6 mois */
  function creneau(base, sem) { const d0 = new Date(base.debut), dur = new Date(base.fin) - d0, mn = d0.getHours() * 60 + d0.getMinutes(), jours = [], loin = [], maintenant = Date.now();
    for (let j = sem * 7; j <= MAXI; j++) jours.push(j);
    for (let j = sem * 7 - 1; j >= MINI; j--) jours.push(j);
    for (let j = MAXI + 1; j <= PORTEE; j++) loin.push(j);
    /* les rendez-vous lus UNE fois (la recherche regarde jusqu'à 6 mois) */
    const pris = tousRdv().map(r => ({ a: +new Date(r.debut), b: +new Date(r.fin), f: fermeBloc(r) })).filter(x => x.b > +d0);
    const pres = [mn, mn - 30, mn + 30, mn - 60, mn + 60, mn - 120, mn + 120];
    const cherche = (j, toutes) => { const jour = jourPlus(d0, j), o = ouvert(jour); if (!o) return null;
      if (window.jourFerie && window.jourFerie(jour)) return null;
      const a = new Date(jour), z = new Date(jour); a.setHours(0, o[0], 0, 0); z.setHours(0, o[1], 0, 0);
      const duJour = pris.filter(x => x.a < +z && x.b > +a); if (duJour.some(x => x.f && x.a <= +a && x.b >= +z)) return null;   /* 20/12 : jamais un jour de vacances ou fermé */
      const L = pres.concat(o[0]); if (toutes) for (let m = o[0]; m <= o[1]; m += 15) L.push(m);
      for (const m of L) { const f = m + dur / 60000;
        if (m < o[0] || f > o[1]) continue; if (o[2] != null && m < o[3] && f > o[2]) continue;   /* pas sur sa pause */
        const deb = new Date(jour); deb.setHours(0, m, 0, 0);
        if (+deb > maintenant && !duJour.some(x => x.a < +deb + dur && x.b > +deb)) return deb; }
      return null; };
    for (const j of jours) { const d = cherche(j, false); if (d) return d; }
    for (const j of jours.concat(loin)) { const d = cherche(j, true); if (d) return d; }
    return null; }

  /* 22/12 (Marie : « est-ce qu'on peut pas mettre le prévenir dès qu'une place se libère là-dedans ? ») : les jours où elle devrait revenir
     (de 2 à 4 semaines après, salon ouvert, au plus 92 jours : la limite du serveur, sql/73) = les jours où la mettre en liste d'attente */
  function joursAttente(base) { const d0 = new Date(base.debut), auj = new Date(), out = []; auj.setHours(0, 0, 0, 0);
    for (let j = MINI; j <= MAXI; j++) { const jour = jourPlus(d0, j); jour.setHours(0, 0, 0, 0); const o = ouvert(jour), k = Math.round((jour - auj) / 864e5);
      if (!o || k < 1 || k > 91 || (window.jourFerie && window.jourFerie(jour))) continue;
      const a = new Date(jour), z = new Date(jour); a.setHours(0, o[0], 0, 0); z.setHours(0, o[1], 0, 0);
      if (!tousRdv().some(r => fermeBloc(r) && new Date(r.debut) <= a && new Date(r.fin) >= z)) out.push(jour); }
    return out; }

  /* ce que la fenêtre « Nouveau rendez-vous » reçoit quand on touche le bouton */
  let PROP = null;
  function bloc(c, rdvs) {
    const now = new Date().toISOString(), proch = (rdvs || []).filter(r => r.statut === "prevu" && r.fin >= now).sort((a, b) => a.debut.localeCompare(b.debut));
    if (!proch.length) { PROP = null; return ""; }
    const BASE = proch[proch.length - 1], RY = rythme(rdvs);   /* on compte depuis son DERNIER rendez-vous prévu */
    const sem = RY.sem, d0 = new Date(BASE.debut), c1 = creneau(BASE, sem);
    PROP = { id: c.id, titre: BASE.titre || "", jour: c1 || jourPlus(d0, sem * 7), heure: c1 ? c1.getHours() * 60 + c1.getMinutes() : null };
    /* 09/12 soir (Marie : « prendre un rendez-vous et le suivant, ça soit pareil […] pas affiché en ligne avec noté ») :
       le même bouton que « Prendre un rendez-vous », sans date écrite ; la fenêtre s'ouvre sans phrase en haut, comme pour « Prendre un rendez-vous » */
    return `<button class="fi-prdv" data-sv="ouvre" aria-haspopup="dialog">${IC}Prendre le suivant</button>`; }
  /* 14/12 (D285, Marie) : plus de bouton « Prendre le suivant » sur la fiche : « Le suivant, comme d'habitude » est dans la fenêtre
     « Prendre un rendez-vous » (nouveau-rdv.js, ligneSuivant) ; elle demande le calcul ici, pour la cliente choisie */
  window.__suivantFiche = () => "";
  window.__suivantPour = c => { try {
    const rdvs = tousRdv().filter(r => r.cliente_id === c.id), now = new Date().toISOString();
    const proch = rdvs.filter(r => r.statut === "prevu" && r.fin >= now).sort((a, b) => a.debut.localeCompare(b.debut));
    /* 25/12 (Marie : « il y avait comme d'habitude, 3 semaines […] je sais pas où est ce truc ») : la proposition n'apparaissait que si elle avait
       déjà un rendez-vous prévu ; sans rien de prévu (c'est là qu'on en prend un), on compte depuis sa dernière visite, comme après « C'est fini » */
    const BASE = proch.length ? proch[proch.length - 1] : rdvs.filter(r => r.statut !== "absente" && r.debut < now).sort((a, b) => a.debut.localeCompare(b.debut)).pop(); if (!BASE) return null;
    const RY = rythme(rdvs), sem = RY.sem, d0 = new Date(BASE.debut), c1 = creneau(BASE, sem), jour = c1;
    if (!c1) return { vide: true, loin: true, attente: joursAttente(BASE) };   /* rien de libre en 6 mois : pas de proposition (avant : un jour fermé, sans heure) */
    const aMinuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()), ecart = Math.round((aMinuit(jour) - aMinuit(d0)) / 864e5);   /* le VRAI écart, en jours */
    return { jour, heure: c1.getHours() * 60 + c1.getMinutes(), sem, ecart, loin: ecart > MAXI, attente: ecart > MAXI ? joursAttente(BASE) : [], habitude: RY.sur && Math.round(ecart / 7) === sem, titre: BASE.titre || "" };
  } catch (e) { console.error(e); return null; } };
  /* 10/12 (Marie, sur « Son prochain rendez-vous ? » après « C'est fini », quand elle n'a encore rien de prévu : « où est prendre le suivant là ? ») :
     le même bouton ; on compte depuis le rendez-vous qui vient de finir, avec SON rythme (3 semaines si on ne sait pas encore) */
  window.__suivantApres = (c, base, rdvs) => { try { const sem = rythme(rdvs).sem, c1 = creneau(base, sem);
    PROP = { id: c.id, titre: base.titre || "", jour: c1, heure: c1 ? c1.getHours() * 60 + c1.getMinutes() : null };
    return `<button class="fi-prdv" data-sv="ouvre" aria-haspopup="dialog">${IC}Prendre le suivant</button>`; } catch (e) { console.error(e); return ""; } };

  /* le toucher : la fenêtre « Nouveau rendez-vous » monte, déjà remplie, le jour et l'heure choisis dans les carrés */
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest('[data-sv="ouvre"]'); if (!a || !PROP || !window.ouvreNouveauRdv) return;
    const c = (S.clientes || []).find(x => x.id === PROP.id); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    window.ouvreNouveauRdv("plus", null, null, { cli: c, titre: PROP.titre, jourChoisi: PROP.jour, heure: PROP.heure }); }, true);
})();
