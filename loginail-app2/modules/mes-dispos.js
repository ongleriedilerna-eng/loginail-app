/* ===== 24/11 (Marie, D111 : « pour l'instant, on met la version G ») : le rond « Mes dispos », refait en SEMAINE =====
   Remplace la liste du 22/11 (D106). Maquette qui fait foi : maquettes/dispos-refonte-2311/g.html.
   La semaine comme l'agenda : colonnes de jours, heures libres en blocs à leur vraie place, ‹ › pour changer de semaine,
   filtres Matin / Après-midi (28/11, Marie : « enlève le sur-mesure, il sert à rien »), rien de coché d'avance,
   UN bouton « Envoyer toute la semaine » ou « Envoyer N heures » → menu Partager du téléphone (SMS, WhatsApp, Instagram).
   RÈGLE : jamais une heure que le site refuserait. Le calcul suit loginail-creer/resa-simu.js (creneaux) et reserver() :
   pas de 30 min depuis l'ouverture, dans ses horaires, hors pause, 1 h de marge aujourd'hui, aucun chevauchement, 84 jours (le site en accepte 92).
   Si l'un des deux change, changer LIBRES ici. En plus, comme « Partager mes dispos » : deux heures proposées ne se chevauchent pas,
   et (27/11) elles se collent aux rendez-vous déjà pris (voir colle).
   26/11 (Marie : « fais voir aussi les créneaux qui sont pas libres, voir qui y a ») : les rendez-vous pris sont dessinés dans la grille
   (« Léa D. », comme l'agenda ; « Bloqué » pour un créneau bloqué), pour elle seule : jamais un prénom dans le message ni dans la story.
   28/11 (Marie : « comme quand j'ouvre 2026 avec les mois ») : en haut, la prestation écrite comme le mois de l'Agenda (majuscules espacées, D148) avec la même petite flèche ⌄ ;
   la toucher ouvre la liste des prestations dans un panneau de verre (le reste se floute), comme le panneau des mois de l'Agenda. */
(function () {
  const PAS = 30, MARGE = 60, TRANCHE = 28, CLE = "loginail-dispos-presta";
  /* 29/11 (Marie : « je veux que tout le calendrier s'affiche, là il n'y a que de 8h à 13h, il faut que je descende pour voir jusqu'à 18h ») :
     la hauteur d'une heure n'est plus fixe (38 px) : elle se règle pour que TOUTE la journée tienne dans la fenêtre (voir ajuste).
     Jamais moins de HMIN (sinon les heures deviennent trop petites pour le doigt : là seulement, on descend), jamais plus de HMAX. */
  /* 07/12 (Marie : « jusqu'à 2 mois si on le souhaite, sur 2 mois parfois je suis complète ») : on va jusqu'au bout du mois d'après le suivant
     (le 7 décembre : jusqu'au 28 février), au lieu de 84 jours tout ronds ; « Tout mon mois » suit le mois regardé, jusqu'à celui-là */
  /* 07/12 soir (Marie : « dans 11 semaines, il faut pouvoir aller bien plus loin, au moins 6 mois au total ») : jusqu'au bout du 6e mois
     (le 7 décembre : jusqu'au 31 mai, 25 semaines) */
  /* … et jusqu'au dimanche de cette dernière semaine (sinon ses jours du mois d'après sont hachurés) */
  const HORIZON0 = () => { const a = new Date(); a.setHours(0, 0, 0, 0); const f = new Date(a.getFullYear(), a.getMonth() + 6, 0);
    f.setDate(f.getDate() + (7 - f.getDay()) % 7); return Math.round((f - a) / 864e5) + 1; };
  let HORIZON = HORIZON0();
  const HMIN = 24, HMAX = 46;
  /* 14/12 (Marie : « écrire le jour et l'heure, c'est pas ouf, faut voir comment on fait autrement », puis « mets ça en ligne ») :
     dans « Déplacer », plus de lien « Une autre heure » : en bas, comme le Calendrier de l'iPhone, une ligne « Nouvelle heure »
     avec le jour et l'heure à toucher (les roulettes de l'iPhone), même hors des horaires ; une case verte touchée les remplit.
     On garde « Déplacer au … » pour valider : déplacer envoie un e-mail à la cliente (un doigt qui glisse ne doit pas la prévenir).
     Essayés et laissés : toucher n'importe où dans l'agenda (imprécis sur un petit iPhone), une seule case jour + heure (pas aimée). */
  let H = 38;
  const JR = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"], JC = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];
  let D = null;   /* ce que montre la fenêtre */

  /* ---------- 1 · les heures libres (inchangé depuis D106) ---------- */
  const enMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  /* 23/12 : « L'agenda suit mes horaires » éteint = 8 h → 20 h ici aussi (horairesPro, app2.js) ; h.site = les horaires du site */
  const horaires = () => horairesPro(((S.site && S.site.donnees) || brouillon() || {}).horaires || []);
  const ouvert = h => !!(h && h.d && h.f);
  /* 24/12 (Marie : « tu m'as pas mis le samedi parce que c'est fermé, mais des fois j'ouvre quand même des créneaux le samedi ») : UN jour de repos
     ouvert exceptionnellement, juste pour partager ses heures (ce samedi-là, pas les autres). Gardé sur le téléphone (par compte), les jours passés s'effacent.
     Le site, lui, ne change pas : il reste fermé ce jour-là (ses heures sont donc en vert clair, comme la pause). Les heures = celles de sa semaine
     (la plus tôt, la plus tard). __horDispo : le même calcul pour l'image (dispos.js). */
  const CLE_OUV = "loginail-dispos-ouverts";
  const isoJ = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const ouvertsLus = () => { try { const o = JSON.parse(localStorage.getItem(CLE_OUV) || "null"); return o && o.u === memQui() && Array.isArray(o.j) ? o.j : []; } catch (e) { return []; } };
  const ouvertsPose = (d, on) => { const k = isoJ(d), auj = isoJ(new Date()), j = ouvertsLus().filter(x => x >= auj && x !== k); if (on) j.push(k);
    try { localStorage.setItem(CLE_OUV, JSON.stringify({ u: memQui(), j: j.sort() })); return true; } catch (e) { return false; } };
  const horJour = (d, hor) => { const h = hor[(d.getDay() + 6) % 7]; if (ouvert(h) || !ouvertsLus().includes(isoJ(d))) return h;
    const O = hor.filter(ouvert); if (!O.length) return h;
    const p = (x, y) => enMin(x) <= enMin(y) ? x : y, g = (x, y) => enMin(x) >= enMin(y) ? x : y;
    return { d: O.map(x => x.d).reduce(p), f: O.map(x => x.f).reduce(g), exc: true }; };
  const repos = d => !ouvert(horaires()[(d.getDay() + 6) % 7]);   /* un jour où elle ne travaille pas d'habitude */
  const ouvertExc = d => { const h = horJour(d, horaires()); return !!(h && h.exc); };
  window.__horDispo = horJour;
  /* 27/11 (Marie : « quelqu'un de 10h à midi, pose américaine 1h30 : ça me met 8h, alors que le mieux c'est 8h30 ») :
     les heures libres se COLLENT aux rendez-vous, pour ne pas laisser de trou. Dans chaque moment libre :
     un rendez-vous juste APRÈS (et rien de pris juste avant) → les heures finissent pile quand il commence (8h30 → 10h) ;
     sinon → elles commencent pile à la fin de ce qui précède (12h → 13h30). Toujours sur le pas de 30 min depuis l'ouverture :
     le site accepte donc chaque heure. Même calcul dans dispos.js (la story) : si l'un change, changer l'autre. */
  function colle(ouv, fin, dur, murs, rdv) {
    const B = murs.map(z => [z[0], z[1], 0]).concat(rdv.map(z => [z[0], z[1], 1])).filter(z => z[1] > ouv && z[0] < fin).sort((x, y) => x[0] - y[0]);
    const pas = Math.ceil(dur / PAS) * PAS, out = [];
    const range = (a, b, g, d) => {
      const s0 = ouv + Math.ceil((a - ouv) / PAS) * PAS, sN = ouv + Math.floor((b - dur - ouv) / PAS) * PAS;
      if (sN < s0) return;
      const n = Math.floor((sN - s0) / pas) + 1;
      for (let k = 0; k < n; k++) out.push(d && !g ? sN - (n - 1 - k) * pas : s0 + k * pas);
    };
    /* 29/11 (Marie : « 8h-14h d'affilée, Léana à 16h45, pose américaine : tu me proposes 14h, la logique c'est 15h ») :
       après 4 h ou plus de clientes d'affilée (moins de 30 min entre deux = d'affilée), si une cliente arrive ensuite,
       les heures se collent à CELLE D'APRÈS (15h → 16h45) : la pro souffle après sa grosse matinée. Sinon, rien ne change. */
    const LONGUE = 240;
    let cur = ouv, g = 0, deb = ouv;
    B.forEach(z => {
      if (z[0] > cur) range(cur, z[0], g && !(z[2] && cur - deb >= LONGUE), z[2]);
      if (z[1] > cur) { if (!(g && z[2] && z[0] - cur < PAS)) deb = z[0]; cur = z[1]; g = z[2]; }
      else if (z[1] === cur && z[2]) { if (!g) deb = z[0]; g = 1; }
    });
    if (fin > cur) range(cur, fin, g, 0);
    return out;
  }
  window.colleDispos = colle;   /* 27/11 : le « + » › « Quand ? » (plus-quand.js) colle ses heures de la même façon */
  /* 29/11 (Marie, « Toutes mes dispos » : « ya 8h 8h30 9h dans mardi 5 ») : sans prestation, on montre TOUTES les heures où elle
     peut commencer (toutes les 30 min depuis l'ouverture), pas seulement les heures collées bout à bout : 8h, 8h30, 9h avant
     une cliente à 10h (durée habituelle 1h). Mêmes règles que le site : dans ses horaires, hors pause, rien de pris pendant. */
  function chaque(ouv, fin, dur, murs, rdv) {
    const B = murs.concat(rdv), out = [];
    for (let s = ouv; s + dur <= fin; s += PAS) if (!B.some(z => z[0] < s + dur && z[1] > s)) out.push(s);
    return out;
  }
  function LIBRES(jour, dur, occ, hor, now, tout) {
    /* 15/12 (Marie : « même si c'est fermé sur mon site, je veux quand même partager mes dispos ») : un mois fermé (Mon site › Mes mois ouverts)
       ferme seulement la réservation en ligne (sql/60) ; Mes dispos montre et partage quand même ses heures libres. */
    const h = horJour(jour, hor);
    if (!ouvert(h)) return [];
    const ouv = enMin(h.d), fin = enMin(h.f);
    let pd = h.pd && h.pf ? enMin(h.pd) : null, pf = pd != null ? enMin(h.pf) : null;
    const deja = memeJour(jour, now) ? now.getHours() * 60 + now.getMinutes() + MARGE : -1;
    const R = occ.map(z => { const m = [(z[0] - +jour) / 60000, (z[1] - +jour) / 60000]; return z[2] && !z[2].cliente_id && m[0] < 1440 && m[1] > 0 ? blocPro(h, m, z[2].titre) : m; });
    /* 14/12 PAUSE SOUPLE (pause-souple.js, même règle que le site et sql/62) : la pause du jour est placée là où elle laisse le plus d'heures libres pour CETTE prestation */
    if (window.PS && (PS.regle(h) || PS.jourP(jour))) { /* 15/12 nuit : aussi la pause d'un jour */ const hs = h.site || h, o1 = enMin(hs.d), f1 = enMin(hs.f), avant = deja > o1 ? [[o1, deja]] : [], p = PS.place(hs, jour, R, w => (tout ? chaque : colle)(o1, f1, dur, avant.concat([w]), R).length);   /* 23/12 : sur les horaires du SITE, la même pause que lui */ pd = p ? p[0] : null; pf = p ? p[1] : null; }
    /* 07/12 (Marie : « même si je ferme le midi, c'est pour le site et les résa en ligne ; il faut que dans Planning ET Partager mes dispos
       il y ait mes dispos entre midi et deux ») : les heures qui touchent la pause sont marquées « hors » (L.hors) ; le site, lui, ne les propose pas.
       17/12 (Marie : « le lundi 8 j'ai 8h, 9h30, midi, 14h… pourquoi pas 8h, 9h30, 11h ? » puis « la pause, c'est uniquement pour mon site ;
       mon planning, personne ne le voit ») : la pause ne COUPE plus ses heures, elle les colore seulement. Avant : deux calculs séparés
       (hors pause, puis seulement à l'intérieur de la pause) → 11 h (11 h – 12 h 30, à cheval sur la pause) n'était dans aucun des deux.
       Maintenant : un seul calcul sur toute la journée (8 h, 9 h 30, 11 h, 12 h 30, 14 h…), et « hors » = celles qui touchent la pause du jour
       (placée comme sur le site, voir PS.place plus haut : ce sont exactement celles que le site refuserait à cause de la pause). */
    const L = (tout ? chaque : colle)(ouv, fin, dur, deja > ouv ? [[ouv, deja]] : [], R);
    L.hors = new Set(pd != null && pf > pd ? L.filter(t => t < pf && t + dur > pd) : []);
    L.hh = new Set(h.exc ? L : h.site ? L.filter(t => t < enMin(h.site.d) || t + dur > enMin(h.site.f)) : []);   /* 23/12 : hors des horaires du site, en vert clair comme la pause : à elle seule de les proposer */
    L.pz = pd != null && pf > pd ? [pd, pf] : null;   /* 20/12 : la pause du jour, dessinée et déplaçable (plus bas, « la pause se déplace ici aussi ») */
    return L;
  }
  /* 29/11 (Marie : « il faut qu'on puisse avoir toutes les dispos et horaires sans avoir à choisir pose américaine ou autre » ; version B choisie :
     « les heures, comme sur Instagram ») : « Toutes mes dispos », en 1er dans la liste, = les heures libres pour sa durée HABITUELLE
     (la médiane de ses prestations, au moins 30 min) : exactement le même calcul que la story sans prestation (dureeMin dans dispos.js). */
  const TOUTES = "*toutes";   /* gardé dans loginail-dispos-presta (jamais le nom d'une vraie prestation) */
  /* 13/12 (Marie : « le partage des dispos doit uniquement pouvoir contenir des prestations et pas des options ») :
     une option (nail art, chrome, strass…) s'ajoute à une prestation, elle ne fait jamais un rendez-vous seule :
     elle n'est ni dans la liste, ni dans la durée habituelle. Même règle que le site des clientes (LOGI_PRESTA.estPlus). */
  const estOption = p => { const LP = window.LOGI_PRESTA; return !!(LP && LP.estPlus && LP.estPlus(p)); };
  const habituelle = () => { const l = prestasDispo().filter(p => !estOption(p)).map(p => +p.duree).filter(x => x > 0).sort((a, b) => a - b); return Math.max(PAS, l.length ? l[Math.floor(l.length / 2)] : 60); };
  const toutes = () => !!(D && D.P[D.p] && D.P[D.p].toutes);
  const dur = () => { const p = D.P[D.p]; return p && p.toutes ? habituelle() : (p && p.duree) || 60; };
  function calcule() {
    const now = new Date(), auj = new Date(now), hor = horaires();
    HORIZON = HORIZON0();
    auj.setHours(0, 0, 0, 0);
    D.auj = auj; D.L = [];
    /* 20/12 (Marie : « mercredi 23, 5 clientes, ça m'affiche complet […] je peux quand même prendre de midi à 14h ») : le verrou « 🔒 Complet »
       (maximum de clientes atteint, sql/40) couvre toute la journée pour fermer le SITE ; ici, comme pour la pause (17/12) et les mois fermés (15/12),
       il ne compte pas : la pro voit et partage ses vraies heures libres. « 🔒 Journée fermée » (posé par elle) bloque toujours. */
    const occ = D.occ.filter(o => !(o[2] && ((D.dep && o[2].id === D.dep.id) || (!o[2].cliente_id && /^🔒 Complet/.test(o[2].titre || "")))));   /* 29/11 : en « Déplacer », sa propre place compte comme libre */
    for (let i = 0; i < HORIZON; i++) { const d = plusJours(auj, i), t = LIBRES(d, dur(), occ, hor, now, toutes()); D.L.push({ d, i, t, h: t.hors, hh: t.hh, pz: t.pz }); }
  }
  const cle = (d, t) => +d + ":" + t;
  /* par tranches : au-delà de 1 000 lignes, le serveur ne rend pas tout et une heure prise semblerait libre */
  async function lit() {
    const de = new Date(); de.setHours(0, 0, 0, 0);
    const R = await Promise.all(Array.from({ length: Math.ceil(HORIZON / TRANCHE) }, (_, i) => sb.from("rendez_vous").select("id,debut,fin,statut,titre,cliente_id,prestation_id,clientes(prenom,nom)")
      .lt("debut", plusJours(de, (i + 1) * TRANCHE).toISOString()).gt("fin", plusJours(de, i * TRANCHE).toISOString())));
    if (R.some(r => r.error || !r.data || r.data.length >= 1000)) throw new Error("agenda illisible");
    const L = R.flatMap(r => r.data).filter(r => r.statut !== "annule"), vus = new Set();
    /* une fois chacun (un rendez-vous à cheval sur deux tranches revient deux fois) */
    return L.filter(r => { const k = r.id; if (vus.has(k)) return false; vus.add(k); return true; })
      .map(r => [+new Date(r.debut), +new Date(r.fin), r]);
  }
  /* ce qui est coché et qui n'est plus libre s'en va */
  function verifie() {
    const bon = new Set(); D.L.forEach(j => j.t.forEach(t => bon.add(cle(j.d, t))));
    let change = false;
    D.sel.forEach((v, k) => { if (!bon.has(k)) { D.sel.delete(k); change = true; } });
    return change;
  }
  /* 18/12 (Marie : « quand j'appuie sur Partager mes dispos, il y a quand même 0,1 seconde où il n'y a rien qui s'affiche ») :
     la page attendait la lecture de l'agenda (7 petites demandes au serveur) en montrant seulement « Je regarde ton agenda… ».
     Maintenant : 1) la dernière lecture est gardée (MEM) et dessinée dès la 1re image, puis relue en silence (ce qui a changé se redessine) ;
     2) la lecture part quand le Planning s'affiche et dès que le doigt se pose sur le rond (pas au lâcher) ;
     3) sans rien en mémoire, la grille (jours, heures) est là tout de suite, vide ; les heures libres arrivent dedans. */
  let MEM = null, MEMp = null, MEMt = 0;
  const memJour = () => { const d = new Date(); return d.getFullYear() * 1e4 + d.getMonth() * 100 + d.getDate(); };
  const memQui = () => (S.user && S.user.id) || "";
  const memBon = () => MEM && MEM.j === memJour() && MEM.u === memQui() ? MEM : null;
  /* recent = une lecture déjà en route depuis moins de 1,5 s (doigt posé sur le rond) sert ; sinon une nouvelle */
  function lecture(recent) {
    if (MEMp && recent && Date.now() - MEMt < 1500) return MEMp;
    MEMt = Date.now(); const u = memQui();
    const p = MEMp = lit().then(occ => { MEM = { occ, j: memJour(), u, t: Date.now() }; return occ; }).finally(() => { if (MEMp === p) MEMp = null; });
    return p;
  }
  window.__mdPrechauffe = () => { if (typeof sb === "undefined" || !S.user || MEMp || (memBon() && Date.now() - MEM.t < 60000)) return; lecture(false).catch(() => {}); };
  const sigOcc = L => L.map(o => o[0] + ":" + o[1] + ":" + (o[2].id || "") + ":" + (o[2].titre || "") + ":" + (o[2].clientes ? (o[2].clientes.prenom || "") + (o[2].clientes.nom || "") : "")).join("|");
  function pose(d, occ) {
    d.occ = occ; d.etat = "ok"; calcule(); verifie();
    /* à l'ouverture : si plus rien de libre cette semaine, on montre la suivante */
    /* 13/12 : en Jour / 3 jours ouverts sur aujourd'hui (le soir, plus rien) : on avance jusqu'au premier jour qui a des heures libres */
    if (!d.pret && !sem7() && !d.b0 && !semaine().length) { const w0 = d.wk; while (d.wk < derniere() && !semaine().length) d.wk++; if (!semaine().length) d.wk = w0; }
    if (!d.pret) { d.pret = true; if (sem7() && !d.cible && !semaine().length && d.L.some(j => j.i >= 7 - (d.auj.getDay() + 6) % 7 && j.t.length)) d.wk = 1; }
  }
  async function charge() {
    const d = D, n = ++d.lecture, m = !d.pret ? memBon() : null;
    if (m) pose(d, m.occ); else d.etat = "charge";
    dessine();
    try {
      const occ = await lecture(!d.pret);
      if (D !== d || n !== d.lecture) return;
      if (m && (occ === m.occ || sigOcc(occ) === sigOcc(m.occ))) { d.occ = occ; return; }   /* rien n'a bougé : on ne redessine pas */
      pose(d, occ);
    } catch (e) {
      if (D !== d || n !== d.lecture) return;
      console.error(e); d.etat = "erreur";   /* sans agenda à jour, on ne propose rien */
    }
    dessine();
  }

  /* ---------- 2 · les filtres : Matin, Après-midi (« Sur mesure » enlevé le 28/11 : Marie, « il sert à rien ») ---------- */
  const garde = t => !D.f || (D.f === 1 ? t < 720 : t >= 720);
  const hh = m => Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : "");

  /* ---------- 3 · la semaine affichée ---------- */
  /* 13/12 (Marie : « si la fille a son planning en jour, il faut que le partage soit en jour ») : la page « Partager mes dispos »
     montre autant de jours que son Planning (loginail-agenda-vue, agenda-vues.js) : Jour = 1, 3 jours = 3, Semaine = la semaine.
     Le Mois n'a pas d'heures : là, on garde la semaine. D.n = 1, 3 ou 7 ; D.wk = la page (0 = celle d'où elle vient, ‹ › ou le glisser = ±1).
     En Jour / 3 jours, la page 0 commence au jour regardé dans le Planning (D.b0 jours après aujourd'hui), jamais avant aujourd'hui. */
  const lundi0 = () => plusJours(D.auj, -((D.auj.getDay() + 6) % 7));
  const sem7 = () => !D.n || D.n === 7;
  /* 16/12 (D306, Marie : « quand on pince Partager mes dispos, que ça fasse exactement comme quand on est dans le planning classique ») :
     la page va aussi jusqu'au MOIS (D.n = 30) ; là, D.wk = le mois regardé (0 = ce mois-ci), jusqu'au dernier mois qu'on peut partager */
  const moisV = () => !!D && D.n === 30;
  const moisFin = () => { const f = plusJours(D.auj, HORIZON - 1); return (f.getFullYear() - D.auj.getFullYear()) * 12 + f.getMonth() - D.auj.getMonth(); };
  const debut = () => moisV() ? new Date(D.auj.getFullYear(), D.auj.getMonth() + D.wk, 1) : sem7() ? plusJours(lundi0(), 7 * D.wk) : plusJours(D.auj, Math.max(0, Math.min(HORIZON - D.n, D.b0 + D.n * D.wk)));
  const premiere = () => sem7() || moisV() ? 0 : -Math.ceil(D.b0 / D.n);
  const derniere = () => moisV() ? moisFin() : sem7() ? Math.floor((HORIZON - 1 + (D.auj.getDay() + 6) % 7) / 7) : Math.ceil((HORIZON - D.n - D.b0) / D.n);
  const moisDe = d => Math.max(0, Math.min(moisFin(), (d.getFullYear() - D.auj.getFullYear()) * 12 + d.getMonth() - D.auj.getMonth()));
  const semDe = d => Math.max(0, Math.min(Math.floor((HORIZON - 1 + (D.auj.getDay() + 6) % 7) / 7), Math.round((+lundiDe(d) - +lundi0()) / (7 * 864e5))));
  /* 15/12 nuit (D306, Marie : « si elle a ouvert le dimanche dans son site, il faut le dimanche ; si elle a pas mis le jeudi, le jeudi tu lui mets pas ») :
     en Semaine, seulement les jours ouverts dans ses horaires (Mon site) ; une fermeture d'un jour (« Fermer mon salon ») reste visible, grisée.
     Sans aucun horaire : du lundi au samedi (l'écran dit alors « Mettre mes horaires »). */
  const joursOuverts = () => { const h = horaires(), J = [0, 1, 2, 3, 4, 5, 6].filter(i => ouvert(h[i])); return J.length ? J : [0, 1, 2, 3, 4, 5]; };
  /* 24/12 : + les jours de repos qu'elle a ouverts cette semaine-là */
  const joursSem = l => { const J = joursOuverts(); return [0, 1, 2, 3, 4, 5, 6].filter(i => J.includes(i) || ouvertExc(plusJours(l, i))); };
  const colonnes = () => { const l = debut(); if (moisV()) return Array.from({ length: new Date(l.getFullYear(), l.getMonth() + 1, 0).getDate() }, (_, i) => plusJours(l, i));
    return sem7() ? joursSem(l).map(i => plusJours(l, i)) : Array.from({ length: D.n }, (_, i) => plusJours(l, i)); };
  /* 24/12 : en Semaine, sur la page, ses jours de repos à venir : une colonne fine « Ouvrir » (avant : ils n'étaient nulle part) */
  const finesSem = () => { if (!sem7() || !enPage() || D.un || D.dep) return []; const l = debut(), J = joursSem(l);
    return [0, 1, 2, 3, 4, 5, 6].filter(i => !J.includes(i)).map(i => plusJours(l, i)).filter(d => +d >= +D.auj && jourL(d)); };
  const milieu = () => { const C = colonnes(); return C[Math.floor((C.length - 1) / 2)]; };
  const jourL = d => D.L[Math.round((d - D.auj) / 864e5)];
  /* toutes les heures libres de la semaine affichée, filtre compris */
  const semaine = () => colonnes().flatMap(d => { const j = jourL(d); return j ? j.t.filter(garde).map(t => ({ d: j.d, t })) : []; });
  /* 15/12 (Marie : « j'appuie sur février : avant d'enregistrer l'image, ça me met le planning de février, à partir du 1er février, ensuite je peux choisir ») :
     un mois choisi dans « Autre période » = D.mo (0 = ce mois-ci). Tant que la page montre un jour de ce mois, « Copier » et « l'image » prennent TOUT le mois. */
  const moisD = k => new Date(D.auj.getFullYear(), D.auj.getMonth() + k, 1);
  const memeMois = (d, m) => d.getFullYear() === m.getFullYear() && d.getMonth() === m.getMonth();
  const dansMois = () => D.mo != null && colonnes().some(d => memeMois(d, moisD(D.mo)));
  const duMois = () => { const m = moisD(D.mo); return D.L.filter(j => j && memeMois(j.d, m)).flatMap(j => j.t.filter(garde).map(t => ({ d: j.d, t }))); };
  /* plage0 = ses horaires seuls (sert à dire si une fermeture couvre toute sa journée) ; plage = ce que la grille montre */
  const plage0 = site => {
    const H0 = [], H1 = []; horaires().forEach(x => { const h = (site && x && x.site) || x; if (ouvert(h)) { H0.push(Math.floor(enMin(h.d) / 60)); H1.push(Math.ceil(enMin(h.f) / 60)); } });
    /* 14/12 : en « Déplacer », une heure choisie à la main avant ou après les horaires agrandit l'agenda : elle se voit en entier */
    if (D && D.dep && D.sel) choisies().forEach(x => { if (x.perso) { H0.push(Math.floor(x.t / 60)); H1.push(Math.min(24, Math.ceil((x.t + D.dep.dur) / 60))); } });
    return H0.length ? [Math.min(...H0), Math.max(...H1)] : null;
  };
  /* 21/12 (Marie : « j'ai une cliente jusqu'à 20h, mon créneau va jusqu'à 17h : elle s'affiche pas, j'ai failli mettre une dispo à 13h30 alors que
     j'avais trop de clientes en bas ») : la grille s'arrêtait à la fermeture de ses horaires, un rendez-vous posé après (ou avant l'ouverture) était coupé.
     Maintenant elle va jusqu'au bout de chaque rendez-vous des jours affichés (cliente ou rendez-vous perso ; pas les fermetures ni les verrous) :
     la pro voit TOUTE sa journée avant de partager. Les heures libres, elles, ne changent pas (toujours dans ses horaires). */
  const plage = () => {
    const P = plage0(); if (!P) return [9, 19];
    let [H0, H1] = P;
    if (D && D.occ && D.occ.length && !moisV()) colonnes().forEach(d => { const a0 = +d, b0 = a0 + 864e5;
      D.occ.forEach(o => { const r = o[2]; if (!r || o[0] >= b0 || o[1] <= a0 || /^🔒/.test(r.titre || "") || estFerm(r)) return;
        H0 = Math.min(H0, Math.floor(Math.max(0, (o[0] - a0) / 6e4) / 60)); H1 = Math.max(H1, Math.ceil(Math.min(1440, (o[1] - a0) / 6e4) / 60)); }); });
    return [H0, H1];
  };

  /* ---------- 4 · les prestations : celles qu'elle fait le plus d'abord ---------- */
  function prestations() {
    const N = {}, depuis = Date.now() - 120 * 864e5;
    (S.tous || []).forEach(r => { if (r.cliente_id && r.titre && r.statut !== "annule" && +new Date(r.debut) > depuis) N[r.titre] = (N[r.titre] || 0) + 1; });
    return prestasDispo().map((p, i) => ({ i, nom: String(p.nom), duree: +p.duree || 60, n: N[p.nom] || 0, opt: estOption(p) })).filter(p => !p.opt).sort((a, b) => b.n - a.n || a.i - b.i);
  }

  /* ---------- 5 · le message (au « vous », D67) ---------- */
  const nomJour = d => `${JOURS[(d.getDay() + 6) % 7].toLowerCase()} ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
  const choisies = () => [...D.sel.values()].sort((a, b) => a.d - b.d || a.t - b.t);
  function message() {
    const l = D.sel.size ? choisies() : dansMois() ? duMois() : semaine(), G = new Map();
    if (!l.length) return "";
    l.forEach(({ d, t }) => { const k = nomJour(d); G.set(k, (G.get(k) || []).concat(hh(t))); });
    const lignes = [...G].map(([j, h]) => `• ${j} à ${h.length > 1 ? h.slice(0, -1).join(", ") + " ou " + h[h.length - 1] : h[0]}`);
    /* 29/11 (Marie) : le message envoyé = juste les dates, jamais le nom de la prestation */
    return `Bonjour ! Il me reste :\n${lignes.join("\n")}\n${l.length > 1 ? "Qu’est-ce qui vous arrange ?" : "Est-ce que ça vous va ?"}`;
  }

  /* ---------- 6 · la fenêtre ---------- */
  const z = q => E.querySelector(".fc .md " + q);
  const enPage = () => !!E.querySelector(".fc .md.page");
  const ouverte = () => !!(D && E.classList.contains("fe") && E.querySelector(".fc .md"));
  const rien = () => moisV() ? "Plus rien de libre ce mois-ci" : D.n === 1 ? "Plus rien de libre ce jour-là" : D.n === 3 ? "Plus rien de libre ces 3 jours" : "Plus rien de libre cette semaine";
  const IC = {
    chev: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>',
    env: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>',
    sol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
    lune: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17h18M6.5 17a5.5 5.5 0 0 1 11 0M12 6.5v2M5 9.5l1.4 1.4M19 9.5l-1.4 1.4"/></svg>',
    copie: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="3"/><path d="M15.5 8.5V6.5a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 15.5v2a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-2"/></svg>',
    mois: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6M8 13.5h.01M12 13.5h.01M16 13.5h.01M8 17h.01M12 17h.01"/></svg>',
    enleve: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
    story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="12" r="3.2"/></svg>',
    haut: '<svg class="md-perfl" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l4-4 4 4"/></svg>',
    /* D306 : la barre à 5 boutons (Semaine et Mois : la MÊME flèche « enregistrer », Marie veut qu'on comprenne que les deux font l'image) */
    flacon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="3" width="4" height="5" rx="1"/><rect x="6.5" y="8" width="11" height="12.5" rx="3.5"/></svg>',
    enreg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v9M8 9l4 4 4-4"/><path d="M4.5 14.5v2.5a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-2.5"/></svg>',
    aller: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14.5" rx="3.5"/><path d="M4 10.2h16M8.5 3.5v3.6M15.5 3.5v3.6"/><path d="M8.6 13.4h.01M12 13.4h.01M15.4 13.4h.01M8.6 16.6h.01M12 16.6h.01" stroke-width="2.1"/></svg>',   /* 25/12 (Marie : « mets pas une flèche, trouve un autre truc ») : un petit calendrier */
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>',
    ret: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>' };
  const FILTRES = [[1, "Matin", IC.sol], [2, "Après-midi", IC.lune]];
  const ab = d => MOISC[d.getMonth()];
  /* 26/11 : les rendez-vous de ce jour, à leur vraie place, sous les heures libres (qui ne les chevauchent jamais) */
  /* 15/12 nuit (D306, Marie : « c'est tellement blanc, c'est bizarre ») : chaque rendez-vous pris dans SA couleur du Planning (couleurs-presta.js) ;
     « Une couleur par prestation » éteint (ou module absent) = rien : la couleur de l'appli, comme le Planning */
  const cpDe = r => { try { const C = window.__couleursPresta; return C && C.pour ? C.pour(r) || "" : ""; } catch (e) { return ""; } };
  const quiC = r => (r.clientes ? (r.clientes.prenom ? r.clientes.prenom + ((r.clientes.nom || "").trim() ? " " + r.clientes.nom.trim()[0].toUpperCase() + "." : "") : nomCli(r.clientes)) : "") || (r.cliente_id ? "Cliente" : (r.titre || "Bloqué"));
  /* 07/12 soir (Marie : « quand les jours sont fermés, ça me fait tout un trait bleu bizarre ») : un jour fermé (cadenas « 🔒 Journée fermée »,
     ou « Fermé · … » qui couvre toutes les heures affichées) n'est pas un rendez-vous : pas de trait, la colonne est grisée comme un jour non travaillé.
     « 🔒 Complet » ne se dessine jamais (les vraies clientes sont déjà là). Une fermeture d'une partie du jour reste hachurée. */
  /* 20/12 : sauf « 🔒 Complet » (maximum de clientes) : il ferme le site, pas sa journée (la colonne reste ouverte, ses heures libres dedans) */
  const estFerm = r => r && !r.cliente_id && !/^🔒 Complet/.test(r.titre || "") && (/^🔒/.test(r.titre || "") || /^Fermé/.test(r.titre || ""));
  const fermeTout = d => { const [H0, H1] = plage0(true) || [9, 19], a0 = +d, A = a0 + H0 * 36e5, B = a0 + H1 * 36e5;   /* 21/12 : sur ses horaires, pas sur la grille agrandie par un rendez-vous tardif */
    return (D.occ || []).some(o => o[2] && estFerm(o[2]) && (/^🔒 Journée/.test(o[2].titre || "") ? o[0] < a0 + 864e5 && o[1] > a0 : o[0] <= A && o[1] >= B)); };
  function pris(d, H0, H1) {
    const a0 = +d, b0 = a0 + 864e5, A = H0 * 60, B = H1 * 60, tout = fermeTout(d, H0, H1);
    return D.occ.filter(o => o[2] && o[0] < b0 && o[1] > a0 && !/^🔒/.test(o[2].titre || "") && !(tout && estFerm(o[2]))).map(([a, b, r]) => {
      const de = Math.max(A, (a - a0) / 6e4), fi = Math.min(B, (b - a0) / 6e4);
      if (fi <= de) return "";
      const h = (fi - de) / 60 * H - 2, nom = quiC(r), bloc = !r.cliente_id, perso = bloc && !estFerm(r),   /* 07/12 (Marie : « le dentiste n'est pas dans la couleur du rdv perso ») : comme le Planning (agenda-vues.js) */ court = !bloc && D.n !== 1 && r.clientes && r.clientes.prenom ? r.clientes.prenom : nom;   /* la colonne est étroite : le prénom seul */
      const ici = D.dep && r.id === D.dep.id, cp = ici || estFerm(r) ? "" : cpDe(r);   /* 29/11 : le rendez-vous qu'on déplace, en pointillés (« avant ») */
      return `<div class="md-pr${bloc && !ici ? (perso ? " perso" : " bloc") : ""}${ici ? " ici" : ""}${h < 30 ? " bas" : ""}" aria-label="${esc(`${ici ? "Sa place actuelle" : "Pris"} : ${nom}, ${hh(Math.round((a - a0) / 6e4))} – ${hh(Math.round((b - a0) / 6e4))}`)}" style="${cp ? `--cp:${cp};` : ""}top:${(de / 60 - H0) * H}px;height:${Math.max(h, 15)}px"><b>${esc(court)}</b>${h >= 30 ? `<small>${ici ? "avant" : hh(Math.round((a - a0) / 6e4))}</small>` : ""}</div>`;
    }).join("");
  }
  /* 15/12 (Marie : « quand on regarde un jour, mettre tout simplement la date en entier au lieu de "jeu." avec 17 ») :
     en Jour, une seule colonne, donc la date en entier (« Jeudi 17 décembre », « Aujourd'hui, mardi 15 décembre »), même texte que sous le titre ;
     en 3 jours et Semaine, on garde « jeu. » + le chiffre */
  const teteJour = (d, auj) => {
    if (D.n !== 1) return `${auj ? "auj." : JC[(d.getDay() + 6) % 7]}<b>${d.getDate()}</b>`;
    const k = Math.round((d - D.auj) / 864e5), j = JOURS[(d.getDay() + 6) % 7].toLowerCase(), le = `${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
    return `<span>${k === 0 ? `Aujourd’hui, ${j} ${le}` : k === 1 ? `Demain, ${j} ${le}` : `${j[0].toUpperCase() + j.slice(1)} ${le}`}</span>`;
  };
  const squelette = () => D.etat === "charge" && !D.pret;
  /* 20/12 (Marie : « il faut que je puisse déplacer ma pause si j'ai besoin dans toutes mes dispos ») : la pause du jour, une bande INVISIBLE
     derrière ses heures vert clair (elles restent dessus et se touchent comme avant ; 20/12 soir : on ne la voit pas, comme avant) ; RESTER APPUYÉE 0,4 s dessus (sur la bande ou sur une
     heure vert clair) = elle se soulève et suit le doigt, comme dans le Planning (pause-souple.js). Pas sur un jour passé ni dans « Déplacer ». */
  const pzBande = (d, j, ferme, H0) => { if (!j || !j.pz || ferme || D.dep || !window.PS || squelette()) return "";
    const [a, b] = j.pz;
    return `<div class="md-pzb" data-d="${+d}" data-a="${a}" data-z="${b - a}" aria-label="Ta pause, ${hh(a)} – ${hh(b)} : reste appuyée puis glisse pour la déplacer" style="top:${(a / 60 - H0) * H}px;height:${(b - a) / 60 * H}px"><span>Pause</span></div>`; };
  const ditOuvre = d => `Ouvrir le ${nomJour(d)}, juste pour partager tes heures`;
  function grille() {
    /* 18/12 : plus de « Je regarde ton agenda… » sur une page vide : pendant la 1re lecture, la grille est déjà là (jours, heures), sans rien dedans (sq) */
    if (D.etat === "erreur") return '<div class="md-vide" role="alert">Je n’arrive pas à lire ton Planning. Vérifie ta connexion.<button class="md-lien" data-md="encore">Réessayer</button></div>';
    /* 14/12 (idées des vidéos : « un écran vide dit quoi faire ») : avant, seulement « Ajoute tes horaires dans Mon site » (sans bouton) */
    if (!horaires().some(ouvert)) return '<div class="md-vide">Tu n’as pas encore mis tes horaires : je ne peux pas te dire ce qu’il te reste.<button type="button" class="md-btn" data-a="ms-horaires">Mettre mes horaires</button></div>';
    if (moisV()) return grilleMois();
    const C = colonnes(), l = C[0], f = C[C.length - 1], [H0, H1] = plage(), hor = horaires(), dm = dur(), hb = toutes() ? PAS : Math.max(dm, PAS);   /* « Toutes » : une heure toutes les 30 min → pastilles de 30 min */
    let g = ligneSt();
    g += `<div class="md-sg"><div class="md-ax">${Array.from({ length: H1 - H0 + 1 }, (_, i) => `<span style="top:${i * H}px">${H0 + i}${enPage() ? "" : "h"}</span>`).join("")}</div>`;
    /* 15/12 nuit (Marie) : sur la PAGE, la date en haut d'une colonne se touche (aujourd'hui et après) = fermer / rouvrir ce jour (fermer-site.js) */
    const fj = enPage() && !D.dep && !D.un && !!window.fsJour, sq = squelette();
    /* 24/12 : les jours de repos, à leur place dans la semaine, en colonne fine ; en Jour / 3 jours, le bouton est dans la colonne grise */
    const F = finesSem(), col = d => {
      const hj = ouvert(horJour(d, hor)), j = jourL(d), ferme = sq ? !hj || +d < +D.auj : !j || !hj || fermeTout(d, H0, H1), auj = memeJour(d, D.auj);
      const tj = fj && +d >= +D.auj ? ` data-md="jour" data-d="${+d}" role="button" tabindex="0" aria-label="${nomJour(d)} : fermer ou rouvrir ce jour"` : "";
      const T = j ? j.t.filter(garde) : [];
      const P = D.dep ? choisies().filter(x => x.perso && memeJour(x.d, d) && !T.includes(x.t)) : [];
      const ouvre = !hj && enPage() && !D.dep && !D.un && j && +d >= +D.auj ? `<button class="md-cfo" data-md="ouvrej" data-d="${+d}" aria-label="${ditOuvre(d)}">${IC.plus}<span>${D.n === 1 ? "Ouvrir ce " + JOURS[(d.getDay() + 6) % 7].toLowerCase() : "Ouvrir"}</span></button>` : "";
      return `<div class="md-cj${ferme ? " gris" : ""}" data-col="${+d}"><div class="md-cjt${auj ? " auj" : ""}${D.n === 1 ? " long" : ""}"${tj}>${teteJour(d, auj)}</div><div class="md-cjc" style="height:${(H1 - H0) * H}px">${Array.from({ length: H1 - H0 }, (_, i) => `<i style="top:${i * H}px"></i>`).join("")}${pris(d, H0, H1)}${pzBande(d, j, ferme, H0)}${T.map(t => {
        const on = D.sel.has(cle(j.d, t)), pz = j.h && j.h.has(t), hh1 = !pz && j.hh && j.hh.has(t), hs = pz || hh1;
        return `<button data-md="heure" data-j="${j.i}" data-t="${t}" class="md-bl${on ? " on" : ""}${hs ? " md-midi" : ""}${hh1 ? " md-hh" : ""}${hb / 60 * H < 20 ? " mini" : ""}${hb / 60 * H < 15 ? " micro" : ""}" aria-pressed="${on}" aria-label="${nomJour(d)} à ${hh(t)}${pz ? ", pendant ta pause, pas sur le site" : hh1 ? ", hors de tes horaires, pas sur le site" : ""}" style="top:${(t / 60 - H0) * H}px;height:${hb / 60 * H - 2}px">${hh(t)}${!toutes() && dm >= 60 && dm / 60 * H >= 36 ? `<small>${duree(dm)}</small>` : ""}</button>`; }).join("")}${P.map(x => `<button data-md="perso-x" class="md-bl on md-perso" aria-label="Nouvelle heure : ${nomJour(d)} à ${hh(x.t)}" style="top:${Math.max(0, x.t / 60 - H0) * H}px;height:${hb / 60 * H - 2}px">${hh(x.t)}</button>`).join("")}${ouvre}</div></div>`;
    }, fine = d => `<button class="md-cf" data-md="ouvrej" data-d="${+d}" data-col="${+d}" aria-label="${ditOuvre(d)}"><span class="md-cft">${JC[(d.getDay() + 6) % 7]}<b>${d.getDate()}</b></span><span class="md-cfc" style="height:${(H1 - H0) * H}px">${IC.plus}<span>Ouvrir</span></span></button>`;
    g += C.map(d => [d, col]).concat(F.map(d => [d, fine])).sort((a, b) => a[0] - b[0]).map(([d, f]) => f(d)).join("") + "</div>";
    return g;
  }
  /* 16/12 (D306) : le Mois du partage = le Mois du Planning (même dessin, même place : v9-planning.js) ; sous chaque date, à la place des petits points,
     le nombre de places libres ce jour-là pour la prestation choisie (même calcul que la grille), « complet » quand il n'y en a plus.
     Jour fermé (horaires, « Fermer mon salon ») ou passé : gris. Toucher un jour (ou écarter les doigts dessus) = sa semaine. */
  function grilleMois() {
    const C = colonnes(), m = C[0], hor = horaires(), [H0, H1] = plage(), J = ["L", "M", "M", "J", "V", "S", "D"].map(x => `<small>${x}</small>`).join("");
    const btn = (d, hors) => {
      const j = jourL(d), ferme = !ouvert(horJour(d, hor)) || fermeTout(d, H0, H1), auj = memeJour(d, D.auj), passe = +d < +D.auj;
      const sq = squelette(), n = j && !ferme ? j.t.filter(garde).length : 0, gris = ferme || passe || (!j && !sq);
      const sous = gris || sq ? "" : n ? `<i class="md-mn">${n}</i>` : `<i class="md-mc">complet</i>`;
      const dit = `${nomJour(d)} : ${gris ? (passe ? "passé" : "fermé") : n ? n + (n > 1 ? " places libres" : " place libre") : "complet"}`;
      return `<button data-md="mjour" data-d="${+d}" class="${hors ? "md-hors" : ""}${gris ? " gris" : ""}${auj ? " auj" : ""}" aria-label="${esc(dit)}"><b>${d.getDate()}</b>${sous}</button>`; };
    let h = J; const av = (m.getDay() + 6) % 7;
    for (let k = av; k > 0; k--) h += btn(plusJours(m, -k), true);
    C.forEach(d => { h += btn(d, false); });
    const f = C[C.length - 1], ap = 6 - (f.getDay() + 6) % 7;
    for (let k = 1; k <= ap; k++) h += btn(plusJours(f, k), true);
    return ligneSt() + `<div class="md-sg md-mo">${h}</div>`;
  }
  /* 20/12 (Marie : « il y a pas marqué le mois, je sais pas où je suis ») : sur la PAGE, la ligne ‹ titre › est cachée et le grand titre
     est la prestation ; le mois n'était écrit qu'en petit gris (« déc. »), et disparaissait dès qu'on touchait une heure.
     Maintenant le mois est écrit en toutes lettres juste au-dessus des jours (« Décembre », « Décembre – Janvier » quand la semaine
     change de mois, l'année si ce n'est pas celle d'aujourd'hui), toujours là. En Jour, la date en entier est déjà en haut de la colonne. */
  /* 25/12 (Marie : « revois la structure de Partager mes dispos, vu qu'en bas il y a Prestation pour le choix ») : le nom de la prestation ne tient plus
     la place du grand titre (« Partager mes dispos » puis « Toutes mes dispos » : deux fois la même chose). Le grand titre est le MOIS, comme dans le
     Planning ; la prestation choisie est écrite sur son bouton, en bas ; la période en gris n'y est plus (les jours sont juste dessous). */
  function moisL(C) {
    const l = C[0], f = C[C.length - 1], nom = d => { const n = MOIS[d.getMonth()]; return n[0].toUpperCase() + n.slice(1); };
    const an = f.getFullYear() !== D.auj.getFullYear() ? " " + f.getFullYear() : "";
    return moisV() || l.getMonth() === f.getMonth() ? nom(l) + an : (t => t[0].toUpperCase() + t.slice(1))(ab(l)) + " – " + ab(f);
  }
  /* la ligne ‹ titre › en haut de la fenêtre (cachée sur la page) ; 16/12 : elle suit la vue (Jour, 3 jours, Semaine, Mois), le pincement de « Déplacer » change la vue */
  function ligneSt() {
    const C = colonnes(), l = C[0], f = C[C.length - 1], k = Math.round((l - D.auj) / 864e5);
    let titre, sous, av, ap;
    if (moisV()) { const n = MOIS[l.getMonth()]; titre = n[0].toUpperCase() + n.slice(1) + (l.getFullYear() !== D.auj.getFullYear() ? " " + l.getFullYear() : "");
      sous = D.wk === 0 ? "ce mois-ci" : D.wk === 1 ? "le mois prochain" : "dans " + D.wk + " mois"; av = "Mois d’avant"; ap = "Mois d’après"; }
    else if (sem7()) { titre = l.getMonth() === f.getMonth() ? `${l.getDate()} – ${f.getDate()} ${MOIS[f.getMonth()]}` : `${l.getDate()} ${ab(l)} – ${f.getDate()} ${ab(f)}`;
      sous = D.wk === 0 ? "cette semaine" : D.wk === 1 ? "semaine prochaine" : "dans " + D.wk + " semaines"; av = "Semaine d’avant"; ap = "Semaine d’après"; }
    else { const jl = JOURS[(l.getDay() + 6) % 7].toLowerCase();   /* en Jour, la date en entier ici ; la colonne n'a pas de titre (pas deux fois) */
      titre = D.n === 1 ? `${jl[0].toUpperCase() + jl.slice(1)} ${l.getDate() === 1 ? "1er" : l.getDate()} ${MOIS[l.getMonth()]}` : l.getMonth() === f.getMonth() ? `${l.getDate()} – ${f.getDate()} ${MOIS[f.getMonth()]}` : `${l.getDate()} ${ab(l)} – ${f.getDate()} ${ab(f)}`;
      sous = k === 0 ? "aujourd’hui" : k === 1 ? "demain" : "dans " + k + " jours"; av = D.n === 1 ? "Jour d’avant" : "Jours d’avant"; ap = D.n === 1 ? "Jour d’après" : "Jours d’après"; }
    return `<div class="md-st"><button class="md-fl" data-md="sav" ${D.wk <= premiere() ? "disabled" : ""} aria-label="${av}">‹</button><div><b>${titre}</b><small>${sous}</small></div><button class="md-fl" data-md="sap" ${D.wk >= derniere() ? "disabled" : ""} aria-label="${ap}">›</button></div>`;
  }
  /* toucher un jour du mois : sa semaine (comme le Planning) */
  function versSemaineDe(d) { D.n = 7; D.wk = semDe(d); z(".md-liste").scrollTop = 0; dessine(); }
  /* 29/11 : la place qui reste sous les jours, partagée entre les heures d'ouverture ; vrai = il faut redessiner */
  function ajuste(li) {
    const c = li.querySelector(".md-cjc");
    if (!c || !li.clientHeight) return false;
    const [H0, H1] = plage(), haut = c.getBoundingClientRect().top - li.getBoundingClientRect().top + li.scrollTop;
    /* 29/11 : en « Toutes mes dispos », une heure toutes les 30 min : au moins 44 px l’heure, sinon les pastilles se chevauchent (là, on descend) */
    /* 06/12 (Marie : « ça sert à rien que ça bouge le calendrier, hormis quand je swipe pour la prochaine semaine ») :
       plus de minimum qui obligeait à descendre (44 px en « Toutes », HMIN ailleurs) : la journée tient TOUJOURS dans la place,
       même sur un petit iPhone ; le calendrier ne défile plus du tout, seul le glisser de côté (semaine suivante) le fait bouger. */
    const n = Math.max(10, Math.min(enPage() || (D && D.dep) ? 64 : HMAX,   /* 16/12 : « Déplacer » aussi peut avoir de grandes heures */ Math.floor((li.clientHeight - haut - (parseFloat(getComputedStyle(li).paddingBottom) || 0) - 2) / (H1 - H0) * 2) / 2));
    if (Math.abs(n - H) < .5) return false;
    H = n; return true;
  }
  /* 25/12 (Marie : « à chaque fois qu'on clique sur les créneaux, il y a un bug, ça saute ») : toucher une heure refaisait TOUTE la grille ; l'heure
     gonflée sous le doigt (barre-doigt.js) était remplacée par une neuve, à sa taille : un coup sec à chaque appui. Maintenant la grille reste,
     seules les heures choisies changent de couleur, et l'heure dégonfle doucement. Faux = il faut redessiner (heure choisie à la main dans « Déplacer »). */
  function coche(li) {
    const g = li.querySelector(".md-sg"); if (!g || D.etat !== "ok" || g.querySelector(".md-perso") || choisies().some(x => x.perso)) return false;
    g.querySelectorAll(".md-bl[data-md=heure]").forEach(b => { const j = D.L[+b.dataset.j], on = !!j && D.sel.has(cle(j.d, +b.dataset.t));
      if (b.classList.contains("on") !== on) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); } });
    return true;
  }
  function dessine(surPlace) {
    if (!ouverte()) return;
    /* 15/12 soir : le rond « Revenir à aujourd'hui » (en bas à droite) n'apparaît que quand on regarde un autre jour (comme dans le Planning) */
    const ra = z(".md-auj"); if (ra) { const voir = sem7() || moisV() ? D.wk !== 0 : +debut() !== +D.auj; 
      if (voir) { if (ra.hidden || ra.classList.contains("md-auj-out")) { ra.classList.remove("md-auj-in", "md-auj-out"); void ra.offsetWidth; ra.classList.add("md-auj-in"); } ra.hidden = false; }
      else if (!ra.hidden && !ra.classList.contains("md-auj-out")) { if (matchMedia("(prefers-reduced-motion:reduce)").matches) ra.hidden = true;   /* 24/12 : elle rentre d'où elle est sortie */
        else { ra.classList.remove("md-auj-in"); ra.classList.add("md-auj-out"); setTimeout(() => { if (ra.classList.contains("md-auj-out")) { ra.classList.remove("md-auj-out"); ra.hidden = true; } }, 300); } } }
    /* 28/11 (Marie) : la prestation en grand avec la petite flèche (comme « Novembre ⌄ ») ; la toucher = la liste de verre */
    const pb = z(enPage() ? ".md-b-presta" : ".md-presta");
    if (pb && pb.dataset.p !== String(D.p)) { pb.dataset.p = D.p;
      const p = D.P[D.p], seule = D.P.length < 2;
      if (enPage()) {   /* 25/12 : le bouton dit la prestation choisie ; « Pose gel - Remplissage » devient « Remplissage » si aucune autre ne finit pareil */
        const bout = x => x.nom.split(/ [-–] /).pop(), c = p && !p.toutes && !seule, t = !c ? "Prestation" : D.P.filter(x => bout(x) === bout(p)).length > 1 ? p.nom : bout(p);
        pb.querySelector("span").textContent = t; pb.classList.toggle("choisie", !!c); pb.setAttribute("aria-label", c ? "Prestation : " + p.nom + ". Changer" : "Choisir une prestation");
      } else pb.innerHTML = `<b>${esc(p ? p.nom : "Pour un trou d’une heure")}</b>`;
      pb.disabled = seule; pb.classList.toggle("seule", seule);
      z(".md-dur").textContent = p ? (p.toutes ? "toutes mes heures libres" : duree(p.duree)) : "";
      z(".md-menu").innerHTML = D.P.map((x, i) => `<button role="option" data-md="choix" data-i="${i}" class="${i === D.p ? "on" : ""}${x.toutes ? " tt" : ""}" aria-selected="${i === D.p}"><b>${esc(x.nom)}</b><small>${x.toutes ? "sans prestation" : duree(x.duree)}</small></button>`).join(""); }
    z(".md-filtres").innerHTML = FILTRES.map(([i, t, ic]) => `<button data-md="filtre" data-i="${i}" class="${i === D.f ? "on" : ""}" aria-pressed="${i === D.f}">${ic}<span>${t}</span></button>`).join("");
    const ok = D.etat === "ok", n = ok ? D.sel.size : 0, T = ok ? semaine().length : 0;
    /* 27/11 soir : les heures choisies peuvent venir de plusieurs semaines ; au-delà de 3, on compte (la ligne ne mange pas la grille) */
    const nbSem = n ? new Set(choisies().map(x => +lundiDe(x.d))).size : 0;
    z(".md-choisi").textContent = n > 3 ? `${n} heures choisies${nbSem > 1 ? ", sur " + nbSem + " semaines" : ""}` : n ? choisies().map(x => `${JR[(x.d.getDay() + 6) % 7]} ${x.d.getDate()}${nbSem > 1 ? " " + ab(x.d) : ""} à ${hh(x.t)}`).join("  ·  ") : !ok ? "" : T ? "Touche des heures pour en partager quelques-unes" : rien();
    const e = z("[data-md=envoie]");
    /* 06/12 (Marie : « j'aime les deux boutons en bas avec partager ma semaine et tout mon mois », « partager ces heures », « les chiffres du nombre d'heures ne servent à rien ») :
       rien de touché = « Partager ma semaine » + « Tout mon mois » ; des heures touchées = « Partager ces heures » + « Tout enlever » */
    const pg = enPage();
    if (pg) {   /* 06/12 : la barre du bas (icône + mot), comme les onglets */
      if (D.mo != null && !dansMois()) D.mo = null;   /* 15/12 : sortie du mois choisi (glisser, ‹ ›) : les boutons reviennent à la page regardée */
      const mo = !n && D.mo != null ? MOIS[moisD(D.mo).getMonth()] : "";
      /* D306 : 5 boutons, un mot chacun. « Copier » dit « Copier ces heures » quand des heures sont touchées (un mois choisi dans « Aller à » : tout le mois) */
      /* 17/12 : « Copier ces heures » était coupé (« Copier ces h… », même en 393) : le mot reste « Copier », le détail est pour VoiceOver */
      const c = z("[data-md=copie]"), ct = n ? (n === 1 ? "Copier cette heure" : "Copier ces heures") : "Copier";
      if (c.querySelector("span").textContent !== "Copier") c.querySelector("span").textContent = "Copier";
      c.setAttribute("aria-label", n ? ct : mo ? "Copier mes dispos de " + mo : "Copier mes dispos"); c.disabled = !n && !(mo ? duMois().length : T);
      /* 17/12 (Marie : « il faut que la semaine se remplace par créneau quand on clique sur des heures au pif ») :
         des heures touchées = « Créneau » / « Créneaux » (l'image ne montre qu'elles), sinon « Semaine » */
      { const et = n ? (n === 1 ? "Créneau" : "Créneaux") : "Semaine", s = e.querySelector("span");
        if (s && s.textContent !== et) s.textContent = et;
        e.setAttribute("aria-label", n ? (n === 1 ? "Enregistrer l’image de ce créneau" : "Enregistrer l’image de ces créneaux") : "Enregistrer l’image de la semaine"); }
      { const pr = z(".md-barre [data-md=presta]"); if (pr) pr.disabled = D.P.length < 2; }
      { const mb = z(".md-barre [data-md=mois]"); if (mb && !mb.classList.contains("att")) mb.disabled = !ok; }
      /* 14/12 → D306 : « Aller à » ouvre la liste (cette semaine, la semaine prochaine, chaque mois jusqu'au 6e) ; « Tout enlever » quand des heures sont touchées */
      const m = z("[data-md=story]"), mt = n ? "Tout enlever" : "Aller à";
      if (m.dataset.t !== mt) { m.dataset.t = mt; m.innerHTML = (n ? IC.enleve : IC.aller) + `<span>${mt}</span>`; m.setAttribute("aria-label", n ? "Tout enlever" : "Aller à une autre semaine ou un autre mois"); }
      if (n) per(false);
      { const mt = z(".md-mt"), t = moisL(colonnes()); if (mt.textContent !== t) mt.textContent = t; }
      z(".md-choisi").textContent = n > 1 ? n + " choisies" : n ? "" : z(".md-b-presta.choisie") ? z(".md-b-presta span").textContent : "Toutes mes dispos";   /* 25/12 (Marie : « à droite de décembre, tu écris juste remplissage, en petit, comme il y avait écrit cette semaine ») */   /* une seule : « Noter le RDV » prend la place */   /* 18/12 : la période est là dès la 1re image */   /* 15/12 : en Jour, la date est en entier en haut de la colonne : pas deux fois */
    } else {
    e.textContent = n ? (n === 1 ? "Partager cette heure" : "Partager ces heures") : "Partager ma semaine";
    { const m = z("[data-md=story]"); if (m) m.textContent = n ? "Tout enlever" : "Tout mon mois"; }
    }   /* 29/11 (Marie, version 1) : le bouton dit ce qu'il fait ; les heures choisies sont écrites juste au-dessus */
    if (!e.classList.contains("att")) e.disabled = pg ? !n && !(ok && semEntiere().length) : !n && !T;
    z("[data-md=noter]").hidden = n !== 1;
    if (D.dep) { const x = choisies()[0], b = z(".md-dep");
      quandDessine(x);
      b.disabled = !x || D.depEnCours; b.textContent = x ? `Déplacer au ${JC[(x.d.getDay() + 6) % 7]} ${x.d.getDate()} ${ab(x.d)} à ${hh(x.t)}` : "Déplacer ici"; }
    /* 29/11 : la grille en dernier, quand le bas (heures choisies, « Noter le RDV ») a pris sa place : la journée entière tient dans ce qui reste */
    const li = z(".md-liste"), y = li.scrollTop;
    /* 16/12 : la fenêtre peut changer de hauteur après coup (« Déplacer » arrive depuis la petite fenêtre, qui grandit) : on recalcule alors la hauteur des heures */
    if (RO && !li.__ro) { li.__ro = 1; RO.observe(li); }
    if (surPlace !== true || li.__haut !== li.clientHeight || !coche(li)) { li.innerHTML = grille(); if (ajuste(li)) li.innerHTML = grille(); li.scrollTop = y; li.__haut = li.clientHeight; }
    if (pg) {
      cale(); placeAuj();
      /* 20/12 (Marie : « le truc vert, il se met mais pas tout de suite […] c'est mieux si ça se met d'un coup ») : les heures libres ne s'allument
         plus une à une (jusqu'à 1,4 s pour la dernière) ; elles sont là d'un coup, avec la page (fondu 0,2 s). Remplace l'apparition une à une de D306. */
      if (D.entre && ok) D.entre = false;
    }
  }
  /* 24/12 : petit téléphone en Mois : au-dessus du rond, la flèche cacherait la dernière ligne des jours → sur la ligne du rond, à sa gauche (comme vitre-bas.js) */
  const placeAuj = () => { const b = z(".md-auj"), m = z(".md-mo"); if (!b) return; let cote = false;
    if (m && m.lastElementChild) { const k = ech() || 1, R = E.getBoundingClientRect().bottom, br = z(".md-barre").getBoundingClientRect(); cote = m.lastElementChild.getBoundingClientRect().bottom > br.top - (12 + 58 + 46 - 2) * k && R > 0; }
    b.classList.toggle("cote", cote); };
  let tRo = 0;
  const RO = window.ResizeObserver ? new ResizeObserver(() => { clearTimeout(tRo); tRo = setTimeout(() => { const li = ouverte() && D && D.etat === "ok" && !PZ && z(".md-liste"); if (li && ajuste(li)) dessine(); }, 60); }) : null;
  /* téléphone tourné, barre de Safari qui apparaît : on recalcule la hauteur des heures */
  let tRe = 0;
  addEventListener("resize", () => { clearTimeout(tRe); tRe = setTimeout(() => { if (ouverte()) dessine(); }, 120); });
  /* 23/11 : aussi depuis la fiche d'une cliente (fiche.js, bouton « Prendre un rendez-vous ») : UNE heure (toucher une autre la remplace), « Noter le RDV » */
  window.mesDispos = un => { ouvrir(null, null, !!un); if (un && D) { D.un = true; const h = E.querySelector(".fc .md h3"); if (h) { h.textContent = "Mes dispos"; h.classList.remove("md-titre"); } } };
  /* 15/12 nuit : la page, à part : elle se rouvre telle quelle après « Fermer plusieurs jours », « Prévenir tes clientes ? » ou « Noter » (voir revenir) */
  /* 15/12 nuit (D306, idée de Marie : « j'appuie sur Partager mes dispos, c'est tout simplement le planning ; en haut Partager mes dispos à la place de Décembre ;
     en bas 5 trucs ») : plus de page qui monte. Le Planning se transforme sur place, comme « Sélectionner » dans Photos de l'iPhone :
     le titre prend la place de « Décembre » (même hauteur), la prestation (« Pose américaine ⌄ », se touche) celle du sous-titre, suivie de la période en gris,
     la × celle du cadenas ; la barre du bas garde sa place et sa forme et devient 5 boutons : Prestation · Copier · Semaine · Mois · Aller à.
     La page apparaît en fondu (0,2 s), les heures libres avec elle, d'un coup (20/12) ; le rond « Partager mes dispos » reste en bas à gauche (le retoucher = le Planning). */
  const PAGE = () => `<div class="md page"><div class="md-tete"><h3 class="md-titre">Partager mes dispos</h3><span class="md-dur"></span><div class="md-ligne"><p class="md-mt" aria-live="polite"></p><p class="md-choisi" aria-live="polite"></p><button class="md-noter" data-md="noter" aria-label="C’est oui ? Noter le RDV" hidden>Noter le RDV</button></div></div>
      <div class="md-menu" role="listbox" aria-label="Pour quelle prestation ?"></div>
      <div class="md-filtres"></div>
      <div class="md-liste"></div>
      <button class="md-auj" data-md="auj" aria-label="Revenir à aujourd’hui" hidden>${IC.ret}</button>
      <nav class="md-barre" aria-label="Partager"><button data-md="story" aria-haspopup="menu" aria-expanded="false" aria-label="Aller à une autre semaine ou un autre mois">${IC.aller}<span>Aller à</span></button><button data-md="copie" aria-label="Copier mes dispos">${IC.copie}<span>Copier</span></button><button data-md="envoie" aria-label="Enregistrer l’image de la semaine">${IC.enreg}<span>Semaine</span></button><button data-md="mois" aria-label="Enregistrer l’image du mois">${IC.enreg}<span>Mois</span></button><button data-md="presta" class="md-b-presta" aria-haspopup="listbox" aria-expanded="false" aria-label="Changer de prestation">${IC.flacon}<span>Prestation</span></button></nav>
      <div class="md-per" role="menu" aria-label="Aller à quelle période ?"></div></div>`;
  /* 25/12 (Marie) : « Aller à » à gauche, « Prestation » à droite, chaque liste s'ouvre de son côté */
  /* la barre du bas : exactement à la place (et de la forme) de la barre Accueil / Planning… qui est dessous */
  /* 18/12 (Marie : « la première fois que j'appuie sur Partager mes dispos, ça bug : le trait en bas, Prestation, Copier, Semaine, Mois… il se met au milieu ») :
     la barre se mesurait sur la page elle-même, au moment du toucher, quand la page n'était pas encore à sa place (encore une petite fenêtre
     posée sous l'écran : la barre partait au milieu, plus large que l'écran, jusqu'à la fin de la lecture de l'agenda). Maintenant elle se mesure
     sur l'écran (E), qui ne bouge jamais : la page finit toujours à l'écran entier, la barre est juste dès la 1re image. */
  function cale() {
    const nv = E.querySelector(".ong.o1"), br = z(".md-barre"), m = E.querySelector(".fc .md.page");
    if (!nv || !br || !m || !nv.offsetHeight || E.classList.contains("bas-petit")) return;
    const r = nv.getBoundingClientRect(), R = E.getBoundingClientRect(), k = ech() || 1, px = v => Math.round(v / k * 10) / 10 + "px";
    const v = { left: px(r.left - R.left), right: px(R.right - r.right), bottom: px(R.bottom - r.bottom), height: px(r.height), borderRadius: getComputedStyle(nv).borderRadius };
    Object.keys(v).forEach(c => { if (br.style[c] !== v[c]) br.style[c] = v[c]; });
  }
  /* la semaine regardée (en Jour et 3 jours aussi : la semaine du 1er jour affiché) : son numéro et ses heures libres */
  const lundiVu = () => { const d = colonnes()[0]; return lundiDe(moisV() && +d < +D.auj ? D.auj : d); };
  const wkVu = () => Math.max(0, Math.round((+lundiVu() - +lundi0()) / (7 * 864e5)));
  const semEntiere = () => joursSem(lundiVu()).flatMap(i => { const j = jourL(plusJours(lundiVu(), i)); return j ? j.t.filter(garde).map(t => ({ d: j.d, t })) : []; });
  function ouvrir(cible, dep, un) {
    /* 29/11 (Marie) : « Toutes mes dispos » en premier, sans prestation ; c'est le choix de départ (sinon la dernière choisie est gardée) */
    const P = dep ? [{ i: -1, nom: dep.titre, duree: dep.dur }] : [{ i: -2, nom: "Toutes mes dispos", duree: 0, toutes: true }].concat(prestations());
    let garde0 = null; try { garde0 = localStorage.getItem(CLE); } catch (e) {}
    D = { P, p: P.length ? Math.max(0, P.findIndex(p => (p.toutes ? TOUTES : p.nom) === garde0)) : -1, f: 0, wk: 0, sel: new Map(), L: [], occ: [], auj: new Date(new Date().setHours(0, 0, 0, 0)), etat: "charge", pret: false, lecture: 0 };
    if (dep) { D.dep = dep; D.un = true; }
    /* 13/12 : la page suit la vue de son Planning (Jour, 3 jours, Semaine ; Mois → Semaine). La fiche cliente reste en semaine. */
    /* 16/12 (Marie : « si mon planning, je le lis en 3, je veux que quand je veux déplacer une cliente, ça s'affiche en 3 ») : « Déplacer » aussi suit la vue
       du Planning (Jour, 3 jours, Semaine), sur le jour du rendez-vous ; Planning en Mois → Déplacer en Semaine (il faut des heures pour choisir). */
    const page = !dep && !un;
    if (page || dep) { let v = "jour"; try { v = window.__agMode ? window.__agMode() : localStorage.getItem("loginail-agenda-vue") || "jour"; } catch (e) {}   /* la vue que montre le Planning (Jour par défaut, comme agenda-vues.js) */
      D.n = v === "jour" ? 1 : v === "3j" ? 3 : v === "mois" ? (dep ? 7 : 30) : 7;   /* 16/12 (D306) : Mois → le Mois du partage */
      if (D.n === 30) { D.wk = cible ? moisDe(new Date(cible)) : 0; D.cible = !!cible; }
      if (D.n < 7 && D.n !== 30) { D.b0 = cible ? Math.max(0, Math.min(HORIZON - D.n, Math.round((+new Date(new Date(cible).setHours(0, 0, 0, 0)) - +D.auj) / 864e5))) : 0; D.cible = !!cible; } }
    /* 27/11 : la semaine regardée dans l'Agenda (pas avant cette semaine, pas après les 84 jours) ; sinon, cette semaine */
    if (cible && sem7()) { D.wk =Math.max(0, Math.min(derniere(), Math.round((+lundiDe(new Date(cible)) - +lundi0()) / (7 * 864e5)))); D.cible = true; }
    /* 06/12 (Marie : « il faut que ça s'ouvre exactement comme le planning ; en bas, au lieu d'avoir accueil, planning, clientes, il y a marqué copier mes dispos, enregistrer l'image et le reste ») :
       depuis l'Accueil et le Planning, « Partager mes dispos » est une PAGE entière dessinée comme le Planning (pilule en haut à gauche, grand titre, la semaine dans la carte blanche),
       et la barre du bas porte les actions à la place des onglets. La fiche cliente (« Prendre un rendez-vous ») et « Déplacer » gardent la fenêtre. */
    /* 15/12 soir (Marie : « je voulais la flèche retour à aujourd'hui […] en bas à droite, à la place du + ») : sur la PAGE, le rond foncé
       « Revenir à aujourd'hui » du Planning (aujourdhui.js), à la place du « + » ; seulement quand on regarde un autre jour ; un appui = la page revient
       sur aujourd'hui, à l'heure qu'il est (elle ne se ferme pas). La flèche en haut à gauche du matin est enlevée. */
    /* 18/12 : la fenêtre prend sa forme de page TOUT DE SUITE (avant, l'observateur plus bas le faisait juste après : la 1re grille était
       mesurée dans une petite fenêtre, les heures écrasées, puis elles grandissaient d'un coup) */
    /* 23/12 : depuis le Planning, il se transforme sur place ; d'ailleurs (Accueil), la page monte du bas (ouvertures-accueil.js) */
    if (page) { const pl = S.onglet === "ag"; E.classList.toggle("md-place", pl); E.classList.toggle("md-monte", !pl); }
    else E.classList.remove("md-place", "md-monte");
    if (page) { ouvre(PAGE()); D.entre = true; const f = E.querySelector(".feuille"); if (f && f.querySelector(".fc>.md.page")) f.classList.add("md-f", "md-page"); }
    else ouvre(`<div class="md"><div class="md-tete"><h3 class="md-titre">Partager mes dispos</h3><button class="md-presta" data-md="presta" aria-haspopup="listbox" aria-expanded="false" aria-label="Changer de prestation"></button><span class="md-dur"></span></div>
      <div class="md-menu" role="listbox" aria-label="Pour quelle prestation ?"></div>
      <div class="md-filtres"></div>
      <div class="md-liste"></div>
      <div class="md-bas"><div class="md-ligne"><p class="md-choisi" aria-live="polite"></p><button class="md-noter" data-md="noter" aria-label="C’est oui ? Noter le RDV" hidden>Noter le RDV</button></div><div class="md-boutons"><button class="md-envoi" data-md="envoie"></button><button class="md-story" data-md="story">Enregistrer l’image</button></div></div></div>`);
    if (dep) {   /* 29/11 : « Déplacer » — un seul bouton en bas ; 14/12 : au-dessus, la ligne « Nouvelle heure » (jour + heure à la main) */
      const m = E.querySelector(".fc .md"); m.classList.add("dep"); m.querySelector("h3").textContent = "Déplacer"; m.querySelector("h3").classList.remove("md-titre");
      m.querySelector("h3").insertAdjacentHTML("afterend", `<div class="md-pour"><b>${esc(dep.nom)}</b></div>`);
      m.querySelector(".md-bas").insertAdjacentHTML("beforeend", `<button class="md-envoi md-dep" data-md="deplace" disabled>Déplacer ici</button>`);
      /* 16/12 : plus de ligne « Nouvelle heure » ici : le jour et l'heure à la main sont dans la petite fenêtre d'avant (deuxChoix) */
    }
    charge();
  }

  function envoyer() {
    calcule();
    if (verifie()) { dessine(); return dit("Une heure n’est plus libre : regarde à nouveau"); }
    const txt = message(); if (!txt) return;
    const copie = () => {
      const fait = () => dit("Tes dispos sont copiées ✓ Colle-les dans ton message");
      /* 15/12 (Marie : « je peux plus partager mes dispos ») : quand le téléphone refuse la copie moderne, on essaie l'ancienne (même méthode que « Copier la dispo », suite.js) au lieu d'abandonner */
      const vieux = () => { let ok = false; try { const z = document.createElement("textarea"); z.value = txt; z.setAttribute("readonly", ""); z.style.cssText = "position:fixed;opacity:0;top:0;left:0"; document.body.appendChild(z); z.select(); z.setSelectionRange(0, txt.length); ok = document.execCommand("copy"); z.remove(); } catch (x) {} ok ? fait() : dit("Je n’arrive pas à copier le message"); };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(fait, vieux); return; } } catch (e) {}
      vieux();
    };
    /* 29/11 (Marie : « envoyer, ça copie-colle juste » ; bouton « Copier mes dispos ») : plus de menu Partager, le message est copié ; elle le colle où elle veut */
    copie();
  }

  /* 26/11 (Marie : « si je swipe à gauche ou à droite ça change la semaine ») : la semaine suit le doigt, puis la suivante arrive de l'autre côté */
  function versSemaine(sens) {
    const n = Math.max(premiere(), Math.min(derniere(), D.wk + sens)), sg = z(".md-sg");
    if (n === D.wk) { if (sg) { sg.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)"; sg.style.transform = ""; } return; }
    /* 27/11 soir (Marie : « quand je change de semaine, ça m'enlève ceux de la semaine d'avant ») : les heures touchées restent,
       d'une semaine à l'autre ; « Envoyer N heures » les envoie toutes, dans l'ordre des jours */
    D.wk = n; z(".md-liste").scrollTop = 0; dessine();
    const s2 = z(".md-sg"); if (!s2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    s2.style.transition = "none"; s2.style.transform = `translateX(${sens * 40}%)`; s2.style.opacity = "0"; s2.getBoundingClientRect();
    s2.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1),opacity .22s"; s2.style.transform = ""; s2.style.opacity = "";
  }
  /* 15/12 : aller d'un coup à un jour (« Autre période ») : la semaine qui le contient, ou en Jour / 3 jours, ce jour en premier ; même arrivée que le glisser */
  function allerA(d) {
    const k = Math.max(0, Math.round((+d - +D.auj) / 864e5)), av = +colonnes()[0];
    if (moisV()) D.wk = moisDe(d);
    else if (sem7()) D.wk = Math.max(premiere(), Math.min(derniere(), Math.floor((k + (D.auj.getDay() + 6) % 7) / 7)));
    else { D.b0 = Math.max(0, Math.min(HORIZON - D.n, k)); D.wk = 0; }
    z(".md-liste").scrollTop = 0; dessine();
    const sens = Math.sign(+colonnes()[0] - av), s2 = z(".md-sg"); if (!sens || !s2 || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    s2.style.transition = "none"; s2.style.transform = `translateX(${sens * 40}%)`; s2.style.opacity = "0"; s2.getBoundingClientRect();
    s2.style.transition = "transform .3s cubic-bezier(.2,.8,.2,1),opacity .22s"; s2.style.transform = ""; s2.style.opacity = "";
  }
  /* 24/12 (Marie : « la flèche, elle fait pas le même effet que sur le planning classique […] ça revient au jour même et ça fait joli quand ça revient ») :
     mêmes mesures que le Planning (agenda-vues.js, __agRevient) : la page d'avant part, celle d'aujourd'hui arrive collée derrière elle, du bon côté,
     0,38 s, même courbe. Un doigt posé pendant ce temps : elle se pose tout de suite, rien n'est bloqué. */
  let GL = null;
  const glFini = () => { const g = GL; if (!g) return; GL = null; clearTimeout(g.t); g.a.forEach(a => a.cancel()); g.vieux.remove(); if (g.li) g.li.classList.remove("md-gl"); };
  function revient() {
    glFini(); const li = z(".md-liste"), sg = z(".md-sg"), av = +colonnes()[0], calme = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const k = ech() || 1, R = sg && sg.getBoundingClientRect(), L = li.getBoundingClientRect(), vieux = !calme && sg ? sg.cloneNode(true) : null;
    D.mo = null; D.wk = 0; if (!sem7()) D.b0 = 0; li.scrollTop = 0; dessine();
    const neuf = z(".md-sg"), sens = Math.sign(+colonnes()[0] - av); if (!vieux || !neuf || !sens) return;
    vieux.classList.add("md-vieux"); vieux.setAttribute("aria-hidden", "true"); vieux.querySelectorAll("button").forEach(b => { b.tabIndex = -1; });
    vieux.style.cssText = `position:absolute;margin:0;transform:none;opacity:1;left:${(R.left - L.left) / k}px;top:${(R.top - L.top) / k}px;width:${R.width / k}px;pointer-events:none`;
    li.classList.add("md-gl"); li.appendChild(vieux);
    const pas = R.width / k + 12, o = { duration: 380, easing: RESSORT, fill: "both" };
    const a = [vieux.animate([{ transform: "none" }, { transform: `translateX(${-sens * pas}px)` }], o), neuf.animate([{ transform: `translateX(${sens * pas}px)` }, { transform: "none" }], o)];
    const g = GL = { a, vieux, li }; const fin = () => { if (GL === g) glFini(); }; a[1].onfinish = fin; g.t = setTimeout(fin, 700);
  }
  E.addEventListener("pointerdown", e => { if (GL && e.target.closest && e.target.closest(".md .md-liste")) glFini(); }, true);
  /* 24/12 : un jour de repos ouvert (ou refermé) : ses heures arrivent, les autres colonnes se serrent en glissant (jamais d'un coup) */
  /* 25/12 : l'étiquette des colonnes est data-col, plus data-c : pour apple.css, data-c = un bouton « cliente » ; toucher une heure rétrécissait (0,96) et pâlissait TOUTE la colonne d'un coup */
  function bougeCols(change) {
    glFini(); const k = ech() || 1, lit = () => new Map([...E.querySelectorAll(".fc .md .md-sg [data-col]")].map(c => [c.dataset.col, { r: c.getBoundingClientRect(), c }])), av = lit();
    change(); if (matchMedia("(prefers-reduced-motion:reduce)").matches || !av.size) return;
    lit().forEach(({ r, c }, d) => { const a = av.get(d); if (!a || !r.width || (Math.abs(a.r.left - r.left) < .5 && Math.abs(a.r.width - r.width) < .5)) return;
      const neuf = a.c.className.split(" ")[0] !== c.className.split(" ")[0]; c.style.transformOrigin = "0 0";
      c.animate([{ transform: `translateX(${(a.r.left - r.left) / k}px) scaleX(${a.r.width / r.width})`, opacity: neuf ? 0 : 1 }, { transform: "none", opacity: 1 }], { duration: 340, easing: RESSORT }); });
  }
  const recalc = () => { if (D && D.etat === "ok") { calcule(); verifie(); } dessine(); };
  function ouvreJ(d) {
    if (!ouvertsPose(d, true)) return dit("Oups, ça n’a pas marché. Réessaie.");
    bougeCols(recalc);
    if (fermeTout(d)) return jourMenu(d);   /* en plus fermé à la main (vacances, férié) : la fenêtre « Rouvrir » */
    const n = `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ouvert ✓`;
    if (!window.__bandeau) return dit(n);
    window.__bandeau.montre({ titre: n, sous: "Ton site, lui, reste fermé.", bouton: "Refermer", ms: 6000, fait: () => { refermeJ(d); } });
    BO = [...E.children].filter(x => x.classList.contains("fp-band")).pop() || null;
  }
  /* la page fermée : ce bandeau part avec elle (il restait sur le Planning et cachait le « + ») */
  let BO = null;
  new MutationObserver(() => { if (!BO || E.classList.contains("fe")) return; const b = BO; BO = null; if (b.isConnected && window.__bandeau) window.__bandeau.fin(); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  function refermeJ(d) { ouvertsPose(d, false); if (window.__bandeau) window.__bandeau.fin(); if (ouverte()) bougeCols(recalc); }
  { let x0 = null, y0 = 0, dx = 0, hor = null, pid = null;
    E.addEventListener("pointerdown", e => { if (!ouverte() || !e.target.closest || !e.target.closest(".md .md-liste") || E.querySelector(".md.menu-on")) return; x0 = e.clientX; y0 = e.clientY; dx = 0; hor = null; pid = e.pointerId; }, true);
    E.addEventListener("pointermove", e => { if (x0 == null || e.pointerId !== pid) return; if (PZ) { x0 = null; return; }
      if (!hor && window.__feuilleTiree && window.__feuilleTiree()) { x0 = null; tiree = true; return; }   /* 23/12 : la page descend avec le pouce (feuille-pouce.js) */
      if (document.documentElement.classList.contains("gi-tenu")) { x0 = null; const sg = z(".md-sg"); if (sg) { sg.style.transition = "none"; sg.style.transform = ""; } return; }   /* 14/12 : la page part avec le doigt (gestes-iphone.js) */
      dx = e.clientX - x0; const dy = e.clientY - y0;
      if (hor == null && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) hor = Math.abs(dx) > Math.abs(dy) * 1.2;
      if (!hor) return; e.preventDefault(); const sg = z(".md-sg"), bord = (D.wk <= premiere() && dx > 0) || (D.wk >= derniere() && dx < 0) ? .3 : 1;
      if (sg) { sg.style.transition = "none"; sg.style.transform = `translateX(${dx * bord}px)`; } }, { capture: true, passive: false });
    let tiree = false;   /* tirée puis lâchée : le clic qui suit (souris) ne choisit pas une heure */
    ["pointerup", "pointercancel"].forEach(k => E.addEventListener(k, () => { if (tiree) { tiree = false; glisse = Date.now(); } }, true));
    const fin = e => { if (x0 == null || e.pointerId !== pid) return; const d = dx, h = hor; x0 = null; if (!h) return;
      glisse = Date.now(); versSemaine(d < -50 ? 1 : d > 50 ? -1 : 0); };
    E.addEventListener("pointerup", fin, true); E.addEventListener("pointercancel", fin, true); }
  /* 24/12 : ordinateur, deux doigts de côté sur le pavé tactile = changer de semaine (un seul pas par geste, l'élan qui suit ne compte pas) */
  { let W = null, t = 0;
    E.addEventListener("wheel", e => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2 || !ouverte() || !e.target.closest || !e.target.closest(".fc .md .md-liste") || E.querySelector(".md.menu-on")) return;
      e.preventDefault(); if (!W) { glFini(); W = { x: 0, fait: false }; }
      clearTimeout(t); t = setTimeout(() => { const w = W; W = null; if (w && !w.fait && ouverte()) versSemaine(Math.abs(w.x) < 45 ? 0 : Math.sign(w.x)); }, W.fait ? 160 : 320);
      if (W.fait) return; W.x += e.deltaX; const s = Math.sign(W.x), sg = z(".md-sg"), bord = (s < 0 && D.wk <= premiere()) || (s > 0 && D.wk >= derniere());
      if (sg) { sg.style.transition = "none"; sg.style.transform = `translateX(${-W.x * (bord ? .3 : 1)}px)`; }
      if (Math.abs(W.x) > 70) { W.fait = true; versSemaine(s); } }, { passive: false }); }
  let glisse = 0;   /* après un glisser, le « clic » qui suit ne choisit pas une heure */
  /* 14/12 (Marie : « quand j'ouvre Partager mes dispos, si je glisse le pouce à droite, ça referme ») : sur la PAGE, glisser vers la droite
     la referme de partout (pas seulement depuis le bord gauche) : en haut, sur la barre du bas, et sur le calendrier quand il n'y a rien avant
     (le jour ou la semaine d'où on est partie). Sur le calendrier, si on a avancé, glisser à droite revient d'abord en arrière, comme avant.
     Le geste lui-même (la page suit le doigt, ressort au lâcher, l'écran de derrière revient) est celui du bord gauche : gestes-iphone.js. */
  window.__mdGlisseFerme = t => {
    if (!ouverte() || !enPage() || !D || D.dep || PZ || E.querySelector(".fc .md:is(.menu-on,.per-on)") || z(".md-fs")) return false;
    if (!t || !t.closest || t.closest(".md-menu,.md-per")) return false;
    /* rien avant = la 1re page, ou plus aucune heure libre avant (ouverte le soir sur demain : aujourd'hui est plein) */
    if (t.closest(".md-liste")) { if (D.etat !== "ok" || D.wk <= premiere()) return true; const d0 = +debut(); return !D.L.some(j => +j.d < d0 && j.t.some(garde)); }
    return true; };

  /* ---------- 13/12 (Marie : « il faut qu'on puisse aussi l'agrandir et le rétrécir ») : pincer, comme le Planning (pincer-vues.js) ----------
     Écarter les doigts : moins de jours, plus grands (Mois → Semaine → 3 jours → Jour) ; les rapprocher : le chemin inverse, jusqu'au Mois
     (16/12, D306 : avant, on s'arrêtait à la Semaine ; Marie : « je pince, ça me met rien du tout »). Pendant le geste, la grille suit les doigts 1 pour 1 ; une marche passée, la nouvelle vue arrive sous les doigts
     et continue de les suivre ; au lâcher, un ressort sans rebond la remet en place ; aux deux bouts, ça résiste (élastique).
     En écartant, on entre LÀ OÙ SONT LES DOIGTS (la colonne touchée). Sur la page et (16/12, Marie : « quand je pince, là aussi je peux faire en grand, en petit »)
     dans « Déplacer » ; pas dans la fiche cliente.
     Le Planning, lui, garde sa vue. Ordinateur : pincer sur le pavé tactile (Ctrl + molette) fait pareil. « Réduire les animations » : pas de ressort. */
  const VUES_N = [1, 3, 7, 30], RAPPROCHE = .75, ECARTE = 1.3, ARRIVE_PETIT = 1.18, ARRIVE_GRAND = .85, doux = matchMedia("(prefers-reduced-motion: reduce)");
  let PZ = null, pzAnim = 0;
  const ecart = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const milieuT = t => [(t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2];
  const ech = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const pzOrigine = (g, x, y) => { const r = g.getBoundingClientRect(), k = ech(); g.style.transformOrigin = `${((x - r.left) / k).toFixed(1)}px ${((y - r.top) / k).toFixed(1)}px`; };
  const pzDessine = (g, s) => { if (!g) return; g.style.transition = "none"; g.style.transform = `scale(${s.toFixed(4)})`; g.style.opacity = Math.max(.5, 1 - Math.abs(Math.log(s)) * 1.6).toFixed(3); };
  const pzNettoie = g => { if (g) { g.style.transform = ""; g.style.opacity = ""; g.style.transformOrigin = ""; g.style.willChange = ""; g.style.transition = ""; } };
  const pzStop = () => { if (pzAnim) cancelAnimationFrame(pzAnim); pzAnim = 0; };
  const pzRevient = (g, s) => {   /* ressort à amortissement critique (aucune force donnée : pas de rebond) */
    pzStop(); if (!g || !g.isConnected) return;
    if (doux.matches || Math.abs(s - 1) < .002) return pzNettoie(g);
    let x = s, v = 0, t0 = performance.now(); const k = 420, am = 2 * Math.sqrt(k);
    const pas = now => { const dt = Math.min(.032, (now - t0) / 1000); t0 = now; v += (-k * (x - 1) - am * v) * dt; x += v * dt;
      if (!g.isConnected) { pzAnim = 0; return; }
      if (Math.abs(x - 1) < .002 && Math.abs(v) < .02) { pzNettoie(g); pzAnim = 0; return; }
      pzDessine(g, x); pzAnim = requestAnimationFrame(pas); };
    pzAnim = requestAnimationFrame(pas);
  };
  const pinceOk = () => ouverte() && D && (enPage() || D.dep) && D.etat === "ok" && !E.querySelector(".fc .md.menu-on");
  /* la colonne sous les doigts : sa place (i) parmi les colonnes affichées */
  const colSous = x => { const C = [...E.querySelectorAll(".fc .md .md-cj")]; if (!C.length) return 0;
    let i = C.findIndex(c => { const r = c.getBoundingClientRect(); return x >= r.left && x <= r.right; });
    if (i >= 0) return i; const e = c => { const r = c.getBoundingClientRect(); return Math.max(r.left - x, x - r.right); };   /* 24/12 : sur une colonne fine, le jour d'à côté */
    return C.reduce((m, c, k) => e(c) < e(C[m]) ? k : m, 0); };
  /* change le nombre de jours ; dir = +1 : plus de jours (rapprocher), −1 : moins (écarter) */
  function pzVue(dir, x, y) {
    const k = VUES_N.indexOf(moisV() ? 30 : sem7() ? 7 : D.n) + dir; if (k < 0 || k >= VUES_N.length) return false;
    const n = VUES_N[k];
    /* 16/12 (D306) : Semaine → Mois (le mois du milieu de la semaine) ; Mois → la semaine du jour sous les doigts */
    if (n === 30) { D.wk = moisDe(milieu()); D.n = 30; D.mo = null; dessine(); return true; }
    if (moisV()) { const el = y != null && document.elementFromPoint(x, y), b = el && el.closest && el.closest(".md-mo [data-d]");
      const d = b ? new Date(+b.dataset.d) : +debut() < +D.auj && memeMois(D.auj, debut()) ? D.auj : debut(); D.n = 7; D.wk = semDe(d); dessine(); return true; }
    const C = colonnes(), i = Math.min(C.length - 1, colSous(x)), touche = C[i];
    let jour;
    if (dir < 0) jour = n === 3 && C.length >= 6 ? plusJours(touche, -Math.round(i / (C.length - 1) * 2)) : touche;   /* la colonne touchée reste à peu près sous le doigt */
    else jour = n === 7 ? milieu() : C[0];
    if (n === 7) { D.n = 7; D.wk = Math.max(0, Math.min(derniere(), Math.round((+lundiDe(jour) - +lundi0()) / (7 * 864e5)))); }
    else { D.n = n; D.wk = 0; D.b0 = Math.max(0, Math.min(HORIZON - n, Math.round((+new Date(new Date(jour).setHours(0, 0, 0, 0)) - +D.auj) / 864e5))); }
    dessine(); return true;
  }
  /* le toucher reste attaché à l'élément touché au départ ; la grille redessinée l'a enlevé de la page : on l'écoute sur lui */
  const pzRelaie = L => (L || []).forEach(el => { if (!el || el.isConnected || el.__pzmd) return; el.__pzmd = 1;
    el.addEventListener("touchmove", pzBouge, { passive: false }); el.addEventListener("touchend", pzFin); el.addEventListener("touchcancel", pzFin); });
  function pzCommence(t, s) { const g = z(".md-sg"), [x, y] = milieuT(t);
    if (g) { pzOrigine(g, x, y); g.style.willChange = "transform"; }
    PZ = { d0: ecart(t), s0: s, s, g, cibles: [...new Set([...((PZ && PZ.cibles) || []), ...[...t].map(a => a.target)])] }; }
  window.addEventListener("touchstart", e => {
    if (PZ && e.touches.length === 2) { pzNettoie(PZ.g); PZ = null; }   /* un lâcher perdu ne bloque jamais le geste suivant */
    if (e.touches.length !== 2 || !pinceOk()) return;
    const [x, y] = milieuT(e.touches), el = document.elementFromPoint(x, y);
    if (!el || !el.closest || !el.closest(".fc .md .md-liste")) return;
    pzStop(); const g = z(".md-sg"); if (g) { pzNettoie(g); g.style.transform = ""; }
    pzCommence(e.touches, 1);
  }, { capture: true, passive: true });
  function pzBouge(e) {
    if (!PZ) return;
    e.preventDefault(); e.stopImmediatePropagation();   /* ni défilement, ni semaine qui glisse pendant qu'elle pince */
    if (e.touches.length < 2) return;
    const brut = PZ.s0 * ecart(e.touches) / PZ.d0, [x, y] = milieuT(e.touches), dir = brut < RAPPROCHE ? 1 : brut > ECARTE ? -1 : 0;
    if (dir && pzVue(dir, x, y)) {
      pzRelaie(PZ.cibles);
      const s = dir > 0 ? ARRIVE_PETIT : ARRIVE_GRAND; pzCommence(e.touches, s); pzDessine(PZ.g, s); return;
    }
    const k = VUES_N.indexOf(moisV() ? 30 : sem7() ? 7 : D.n);   /* au bout (Semaine en rapprochant, Jour en écartant) : ça résiste */
    PZ.s = brut < 1 && k === VUES_N.length - 1 ? 1 - (1 - brut) * .25 : brut > 1 && k === 0 ? 1 + (brut - 1) * .25 : brut;
    if (PZ.g && PZ.g.isConnected) pzDessine(PZ.g, PZ.s);
  }
  function pzFin(e) {
    if (!PZ) return;
    if (e.touches && e.touches.length) { e.stopImmediatePropagation(); return; }   /* un doigt reste posé : on attend qu'il se lève */
    const p = PZ; PZ = null; glisse = Date.now(); pzRevient(p.g, p.s);
  }
  window.addEventListener("touchmove", pzBouge, { capture: true, passive: false });
  window.addEventListener("touchend", pzFin, true);
  window.addEventListener("touchcancel", pzFin, true);
  /* Safari : pas de zoom de toute la page par-dessus */
  ["gesturestart", "gesturechange"].forEach(n => document.addEventListener(n, e => { if (PZ || (e.target.closest && e.target.closest(".fc .md .md-liste"))) e.preventDefault(); }, { passive: false }));
  /* ordinateur : pavé tactile (Ctrl + molette) */
  { let W = null, fW = 0;
    E.addEventListener("wheel", e => {
      if (!e.ctrlKey || !pinceOk() || !e.target.closest || !e.target.closest(".fc .md .md-liste")) return;
      e.preventDefault();
      const g = z(".md-sg"); if (!g) return;
      if (!W || W.g !== g) { pzStop(); pzOrigine(g, e.clientX, e.clientY); W = { g, s: 1 }; }
      const brut = W.s * Math.exp(-e.deltaY * .01), dir = brut < RAPPROCHE ? 1 : brut > ECARTE ? -1 : 0;
      clearTimeout(fW);
      if (dir && pzVue(dir, e.clientX, e.clientY)) { const g2 = z(".md-sg"), s = dir > 0 ? ARRIVE_PETIT : ARRIVE_GRAND; if (g2) { pzOrigine(g2, e.clientX, e.clientY); pzDessine(g2, s); W = { g: g2, s }; } else W = null; }
      else { W.s = Math.max(.6, Math.min(1.6, brut)); pzDessine(g, W.s); }
      fW = setTimeout(() => { if (W) pzRevient(W.g, W.s); W = null; }, 160);
    }, { passive: false }); }

  let pasDeux = 0;
  async function noter() {
    const x = choisies()[0]; if (!x || D.noteEnCours) return;
    const d = D, p = d.P[d.p], avant = { jour: S.jour, lundi: S.lundi };
    d.noteEnCours = true;
    S.jour = new Date(x.d); S.lundi = lundiDe(x.d); S.papY = null;
    try { await chargeSemaine(); }   /* « Ce créneau est déjà pris » se vérifie dans la semaine de ce jour-là */
    catch (e) { console.error(e); S.jour = avant.jour; S.lundi = avant.lundi; d.noteEnCours = false; return dit("Pas de réseau : réessaie dans un instant"); }
    d.noteEnCours = false; rendu();
    if (D !== d || !ouverte()) return;
    pasDeux = Date.now();
    /* 06/12 (D222 partout) : la nouvelle fiche « Nouveau rendez-vous » (nouveau-rdv.js), ce jour, cette heure et cette prestation déjà choisis */
    if (window.ouvreNouveauRdv) return window.ouvreNouveauRdv("heure", new Date(x.d), x.t, { presta: p && !p.toutes && p.i >= 0 ? p.i : null });
    feuilleNouveau(x.t);
    if (p && !p.toutes) setTimeout(() => { const b = E.querySelector(`.fc .chips [data-np="${p.i}"], .fc .pr-z [data-np="${p.i}"]`); if (b && !b.classList.contains("on")) b.click(); }, 0);
  }

  /* ---------- 29/11 (Marie : « quand on clique sur Déplacer, il faut que l'agenda s'ouvre, comme quand on appuie sur Mes dispos ») ----------
     « Déplacer » (fenêtre du rendez-vous, fiche cliente, créneau bloqué) ouvre Mes dispos sur la semaine du rendez-vous :
     les heures libres pour SA durée (sa place actuelle compte comme libre, dessinée en pointillés), les autres rendez-vous dessinés.
     Une heure touchée → « Déplacer au jeu. 4 déc. à 10h » ; même vérification « déjà pris » que l'ancienne fenêtre.
     « Une autre heure » rouvre l'ancienne fenêtre (jour + heure à la main, même hors de ses horaires). */
  /* 14/12 : une heure choisie à la main (pas une case verte). Refusée seulement si quelqu'un est déjà là (sa propre place compte comme libre). */
  const p2 = n => String(n).padStart(2, "0");
  function choisitMain(d, t) {
    d = new Date(d); d.setHours(0, 0, 0, 0);
    const deb = +d + t * 6e4, fin = deb + D.dep.dur * 6e4;
    const g = (D.occ || []).find(o => o[2] && o[2].id !== D.dep.id && !/^🔒 Complet/.test(o[2].titre || "") && o[0] < fin && o[1] > deb);
    if (g) { D.sel.clear(); dit(g[2].cliente_id ? `${quiC(g[2])} est déjà là à cette heure` : `Cette heure est prise : ${quiC(g[2])}`); dessine(); return; }
    D.sel.clear(); const j = jourL(d), c = cle(j ? j.d : d, t);
    D.sel.set(c, { d: j ? j.d : d, t, perso: !(j && j.t.includes(t)) });
    if (moisV()) { D.n = 7; D.wk = semDe(d); }   /* 16/12 : en Mois, pas d'heures : on montre la semaine de ce jour */
    if (sem7()) D.wk = Math.max(premiere(), Math.min(derniere(), Math.round((+lundiDe(d) - +lundi0()) / (7 * 864e5))));
    else if (!colonnes().some(c => memeJour(c, d))) { D.wk = 0; D.b0 = Math.max(0, Math.min(HORIZON - D.n, Math.round((+d - +D.auj) / 864e5))); }   /* 16/12 : Jour / 3 jours */
    dessine();
  }
  /* la date et l'heure écrites dans les deux pastilles grises ; sans choix, celles du rendez-vous */
  function quandDessine(x) {
    const r = (S.rdv || []).find(y => y.id === D.dep.id), d0 = r ? new Date(r.debut) : new Date();
    /* sans choix : ce qu'elle vient d'écrire (même pris : elle change l'heure juste après), sinon l'heure du rendez-vous */
    const m = !x && D.qd, d = x ? new Date(x.d) : m ? m.d : d0, t = x ? x.t : m ? m.t : d0.getHours() * 60 + d0.getMinutes();
    const q = z(".md-quand"); if (!q) return; q.classList.toggle("on", !!x);
    z(".md-q-j").textContent = `${JC[(d.getDay() + 6) % 7]} ${d.getDate()} ${ab(d)}`;
    z(".md-q-h").textContent = hh(t);
    const ij = z(".md-in-j"), ih = z(".md-in-h");
    if (document.activeElement !== ij) ij.value = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    if (document.activeElement !== ih) ih.value = `${p2(Math.floor(t / 60))}:${p2(t % 60)}`;
  }
  document.addEventListener("change", e => {
    if (!D || !D.dep || !e.target.closest || !e.target.closest(".fc .md.dep .md-quand")) return;
    const j = z(".md-in-j").value, h = z(".md-in-h").value; if (!j || !h) return;
    const [y, mo, da] = j.split("-").map(Number), [hr, mi] = h.split(":").map(Number);
    D.qd = { d: new Date(y, mo - 1, da), t: hr * 60 + Math.round(mi / 15) * 15 };
    choisitMain(D.qd.d, D.qd.t);
  }, true);
  /* sur ordinateur, toucher la pastille ouvre tout de suite le calendrier ou l'heure (sur iPhone, c'est déjà comme ça) */
  document.addEventListener("click", e => { const i = e.target.closest && e.target.closest(".fc .md.dep .md-chip input"); if (i && i.showPicker) try { i.showPicker(); } catch (x) {} }, true);
  async function deplace() {
    const x = choisies()[0], d = D; if (!x || !d.dep || d.depEnCours) return;
    const r = (S.rdv || []).find(y => y.id === d.dep.id); if (!r) return dit("Je ne retrouve plus ce rendez-vous");
    const deb = new Date(x.d); deb.setHours(0, x.t, 0, 0);
    const fin = new Date(+deb + d.dep.dur * 6e4), j0 = new Date(deb); j0.setHours(0, 0, 0, 0);
    d.depEnCours = true; dessine();
    const lache = m => { d.depEnCours = false; if (D === d && ouverte()) dessine(); if (m) dit(m); };
    const { data: autres, error: e1 } = await sb.from("rendez_vous").select("id,debut,fin,statut,titre,cliente_id").lt("debut", plusJours(j0, 1).toISOString()).gt("fin", j0.toISOString());
    if (e1 || !autres) return lache("Pas de réseau : réessaie dans un instant"); /* 21/12 (Marie : « je la déplace à 19h40, j'arrive pas ») : le verrou « 🔒 Complet » (maximum de clientes, 0 h → 24 h) ne ferme que le site : il ne gêne jamais un déplacement */
    if (autres.some(y => y.id !== r.id && y.statut !== "annule" && !(!y.cliente_id && /^🔒 Complet/.test(y.titre || "")) && new Date(y.debut) < fin && new Date(y.fin) > deb)) { charge(); return lache("Cette heure vient d’être prise : choisis-en une autre"); }
    const deb0 = r.debut;
    const { error } = await sb.from("rendez_vous").update({ debut: deb.toISOString(), fin: fin.toISOString() }).eq("id", r.id);
    if (error) { lache(); return oups(error); }
    /* dans l'Agenda, il se met sur le nouveau jour : elle voit le rendez-vous à sa nouvelle place (ailleurs, rien ne bouge) */
    if (S.onglet === "ag") { S.jour = new Date(j0); S.lundi = lundiDe(j0); S.papY = null; }
    try { await chargeSemaine(); } catch (e) {}
    try { chargeVisites(); } catch (e) {}
    /* 11/12 (D263) : le bandeau « Déplacé … » + « Annuler » (modules/historique.js) remplace « Rendez-vous déplacé au … ✓ » */
    /* 21/12 : parti de « Modifier » avec des changements pas enregistrés : Modifier revient avec eux (rdv.js, rvApresDeplace) */
    const mod = !!window.rvApresDeplace && await window.rvApresDeplace(r.id, deb0, deb);
    d.depEnCours = false; if (!mod) ferme(); rendu(); if (mod) { /* Modifier est revenue */ } else if (window.hiDeplace) hiDeplace(r.id, deb0, deb); else dit(`Rendez-vous déplacé au ${nomJour(x.d)} à ${hh(x.t)} ✓`);
  }
  /* 14/12 : un rendez-vous ouvert depuis la cloche (réservation en ligne) ou le « Prochain rendez-vous » de l'Accueil, hors de la semaine chargée,
     est dans S.cloche mais pas dans S.rdv : « Déplacer » (ici et l'ancienne fenêtre d'app2.js) ne trouvait rien et ne faisait RIEN.
     Comme fiche.js : on le met dans S.rdv avant les autres écouteurs (la prochaine lecture de la semaine le range à sa place). */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-a="decaler"],[data-a="decaler-ok"]'); if (!a || !a.dataset.id || !S.rdv) return;
    if (S.rdv.some(y => y.id === a.dataset.id)) return;
    const c = (S.cloche || []).find(y => y.id === a.dataset.id); if (c) S.rdv.push(Object.assign({}, c));
  }, true);
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-a="decaler"]'); if (!a || a.hasAttribute("data-dep-main")) return;
    /* chargé après fiche.js : son écouteur a déjà mis le rendez-vous de la fiche dans S.rdv */
    const r = (S.rdv || []).find(y => y.id === a.dataset.id); if (!r) return;
    e.preventDefault(); e.stopPropagation();
    window.feuilleDeplacerRdv(r.id);
  }, true);
  /* sur window, avec un nom en « feuille… » : la flèche ‹ du grand agenda sait rouvrir cette petite fenêtre (fleche-retour.js) */
  window.feuilleDeplacerRdv = id => { const r = (S.rdv || []).find(y => y.id === id); if (r) deuxChoix(r); };
  const depDe = r => ({ id: r.id, dur: Math.max(PAS, Math.round((new Date(r.fin) - new Date(r.debut)) / 6e4)) || 60, nom: nomRdv(r), titre: titreRdv(r) || (r.cliente_id ? "Rendez-vous" : "Rendez-vous perso") });
  const ouvreAgenda = r => ouvrir(new Date(r.debut) < new Date() ? new Date() : new Date(r.debut), depDe(r));

  /* ---------- 16/12 (Marie : « quand on appuie sur Déplacer, il faut 2 propositions : un jour, je l'écris à la main, ou alors choisir un autre jour,
     et quand je mets choisir un autre jour, ça m'affiche l'agenda ») ----------
     « Déplacer » ouvre d'abord une petite fenêtre : le jour et l'heure à toucher (les roulettes de l'iPhone, comme le Calendrier ; même hors des horaires),
     « Déplacer au … » pour valider (la même vérification « déjà pris » et le même bandeau « Annuler » qu'avant : app2.js, decaler-ok) ;
     dessous, « Choisir dans mon agenda » = le grand agenda (Mes dispos en « Déplacer »), qui n'a plus la ligne « Nouvelle heure ».
     Sans horaires (pas d'heures libres à montrer) : seulement le jour et l'heure. */
  const p2d = n => String(n).padStart(2, "0");
  const jCourt = d => `${JC[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOISC[d.getMonth()]}`;
  const IC_AG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6"/></svg>';
  function deuxChoix(r) {
    const d = new Date(r.debut), t = d.getHours() * 60 + d.getMinutes(), vj = `${d.getFullYear()}-${p2d(d.getMonth() + 1)}-${p2d(d.getDate())}`, vh = `${p2d(d.getHours())}:${p2d(d.getMinutes())}`;
    ouvre(`<h3>Déplacer le rendez-vous</h3><div class="sous dq-sous">${esc(nomRdv(r))}${titreRdv(r) && r.cliente_id ? " · " + esc(titreRdv(r)) : ""}<br>prévu ${jCourt(d)} à ${hh(t)}</div>
      <div class="dq" data-v0="${vj} ${vh}">
        <div class="dq-l"><span>Quand</span><span class="dq-2"><label class="dq-chip"><b class="dq-jt">${jCourt(d)}</b><input id="dc-j" type="date" value="${vj}" aria-label="Nouveau jour"></label><label class="dq-chip"><b class="dq-ht">${hh(t)}</b><input id="dc-h" type="time" step="300" value="${vh}" aria-label="Nouvelle heure"></label></span></div>
      </div>
      <button class="btn dq-ok" data-a="decaler-ok" data-id="${r.id}" disabled>Déplacer</button>
      ${horaires().some(ouvert) ? `<button class="btn clair dq-ag" data-dq="agenda" data-id="${r.id}">${IC_AG}<span>Choisir dans mon Planning</span></button>` : ""}`);
  }
  /* le jour ou l'heure changés : les pastilles et le bouton le disent (« Déplacer au ven. 18 déc. à 10h ») */
  function dqMaj() {
    const q = E.querySelector(".fc .dq"); if (!q) return;
    const j = q.querySelector("#dc-j").value, h = q.querySelector("#dc-h").value, b = E.querySelector(".fc .dq-ok"); if (!j || !h) { if (b) b.disabled = true; return; }
    const [y, mo, da] = j.split("-").map(Number), [hr, mi] = h.split(":").map(Number), d = new Date(y, mo - 1, da), t = hr * 60 + mi;
    q.querySelector(".dq-jt").textContent = jCourt(d); q.querySelector(".dq-ht").textContent = hh(t);
    const change = `${j} ${h}` !== q.dataset.v0;
    q.classList.toggle("on", change); E.querySelector(".fc .dq-conf")?.remove();   /* l'heure change : la question « quand même ? » ne vaut plus */
    if (b) { b.disabled = !change; b.textContent = change ? `Déplacer au ${jCourt(d)} à ${hh(t)}` : "Déplacer"; }
  }
  ["input", "change"].forEach(n => document.addEventListener(n, e => { if (e.target.closest && e.target.closest(".fc .dq")) dqMaj(); }, true));
  /* sur ordinateur, toucher la pastille ouvre tout de suite le calendrier ou l'heure (sur iPhone, c'est déjà comme ça) */
  document.addEventListener("click", e => { const i = e.target.closest && e.target.closest(".fc .dq-chip input"); if (i && i.showPicker) try { i.showPicker(); } catch (x) {} }, true);
  /* avant d'aller voir la base : quelqu'un déjà là à cette heure (dans ce que l'appli connaît) → on le dit avec son prénom */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".fc .dq-ok"); if (!b) return;
    const r = (S.rdv || []).find(y => y.id === b.dataset.id), j = (E.querySelector("#dc-j") || {}).value, h = (E.querySelector("#dc-h") || {}).value; if (!r || !j || !h) return;
    const deb = +new Date(j + "T" + h + ":00"), fin = deb + (new Date(r.fin) - new Date(r.debut));
    const gene = (S.rdv || []).filter(y => y.id !== r.id && y.statut !== "annule" && !/^🔒 Complet/.test(y.titre || "") && +new Date(y.debut) < fin && +new Date(y.fin) > deb), g = gene.find(y => y.cliente_id);
    if (g) { e.preventDefault(); e.stopPropagation(); dit(`${quiC(g)} est déjà là à cette heure`); return; }
    /* 21/12 (Marie : « ça me met encore cette heure est prise : Fermé ») : un moment fermé ou bloqué (pas une cliente) ne refuse plus :
       on demande « Tu veux la déplacer quand même ? », comme pour un nouveau rendez-vous (prestations-rdv.js, nc-conf) */
    if (gene.length && window.__forceDep !== `${r.id} ${j} ${h}`) { e.preventDefault(); e.stopPropagation(); dqDemande(gene[0], r.id, j, h); }
  }, true);
  function dqDemande(g, id, j, h) {
    const b = E.querySelector(".fc .dq-ok"); if (!b) return dit("Cette heure est fermée sur ton planning");
    E.querySelector(".fc .dq-conf")?.remove(); b.disabled = false;
    const [y, mo, da] = j.split("-").map(Number), [hr, mi] = h.split(":").map(Number), t = (g.titre || "").replace(/^🔒\s*/, "");
    b.insertAdjacentHTML("beforebegin", `<div class="nc-conf dq-conf" role="alert"><b>Tu veux la déplacer quand même ?</b><small>${jCourt(new Date(y, mo - 1, da))} à ${hh(hr * 60 + mi)}, ton planning est fermé${t ? " (« " + esc(t) + " »)" : ""}.</small><div><button type="button" class="oui" data-dqf="oui" data-k="${esc(id + " " + j + " " + h)}">Oui, déplacer</button><button type="button" data-dqf="non">Non</button></div></div>`);
  }
  window.__dqDemande = dqDemande;   /* app2.js (decaler-ok) : un moment fermé que seule la base connaissait */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".fc [data-dqf]"); if (!b) return; e.preventDefault(); e.stopPropagation();
    const z = b.closest(".dq-conf"); if (z) z.remove();
    if (b.dataset.dqf === "oui") { window.__forceDep = b.dataset.k; const ok = E.querySelector(".fc .dq-ok"); if (ok) ok.click(); }
  }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('.fc [data-dq="agenda"]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const r = (S.rdv || []).find(y => y.id === b.dataset.id); if (r) ouvreAgenda(r);
  }, true);

  /* ---------- 14/12 : « Autre période » : la liste des périodes, un panneau au-dessus de la barre (le reste se floute, comme la liste des prestations) ----------
     Une ligne touchée = l'image de cette période dans Photos, en un toucher (comme « Tout décembre » avant) :
     « Cette semaine », « La semaine prochaine » (l'image de la semaine), puis « Tout décembre », « Tout janvier »… jusqu'au 6e mois (le bout de ce qu'on peut partager). */
  function perListe() {
    const a0 = new Date(), le = d => d.getDate() === 1 ? "1er" : d.getDate();
    const sem = k => { const J = joursSem(plusJours(lundi0(), 7 * k)), l = plusJours(lundi0(), 7 * k + J[0]), f = plusJours(lundi0(), 7 * k + J[J.length - 1]); return l.getMonth() === f.getMonth() ? `${le(l)} – ${le(f)} ${ab(f)}` : `${le(l)} ${ab(l)} – ${le(f)} ${ab(f)}`; };
    const L = [["sem", 0, "Cette semaine", sem(0)], ["sem", 1, "La semaine prochaine", sem(1)]];
    for (let k = 0; k < 6; k++) { const d = new Date(a0.getFullYear(), a0.getMonth() + k, 1), fin = new Date(d.getFullYear(), d.getMonth() + 1, 0);
      L.push(["mois", k, MOIS[d.getMonth()][0].toUpperCase() + MOIS[d.getMonth()].slice(1), k === 0 ? `du ${le(a0)} au ${le(fin)}` : ""]); }   /* 15/12 (Marie : « il faut pas écrire tout décembre, tout janvier ») */
    return `<p class="md-per-t">Aller à…</p>` + L.map(([t, k, nom, sous], i) => `${i === 2 ? '<i class="md-per-sep" aria-hidden="true"></i>' : ""}<button role="menuitem" data-md="perch" data-t="${t}" data-k="${k}"><b>${nom}</b>${sous ? `<small>${sous}</small>` : ""}</button>`).join("");
  }
  const per = on => { const m = E.querySelector(".fc .md.page"); if (!m || m.classList.contains("per-on") === on) return;
    if (on) { menu(false); z(".md-per").innerHTML = perListe(); z(".md-per").scrollTop = 0; }
    m.classList.toggle("per-on", on); const b = z(".md-barre [data-md=story]"); if (b) b.setAttribute("aria-expanded", on); };
  /* la liste des prestations : un panneau de verre sous la prestation, le reste flouté (comme le panneau des mois) */
  const menu = on => { const m = E.querySelector(".fc .md"); if (!m || m.classList.contains("menu-on") === on) return; const t = z(".md-tete"), l = z(".md-menu"); if (on && t && l && !m.classList.contains("page")) l.style.top = t.offsetTop + t.offsetHeight + 4 + "px"; m.classList.toggle("menu-on", on);
    const b = z("button[data-md=presta]"); if (b) b.setAttribute("aria-expanded", on); if (on) { const o = z(".md-menu .on"); if (o) o.scrollIntoView({ block: "nearest" }); } };
  /* ---------- 15/12 nuit (Marie : « quand je clique en haut du chiffre du jour, je peux fermer le jour, comme quand je clique sur un jour classique ») ----------
     Toucher la date d'une colonne (aujourd'hui et après) = la même fenêtre que dans le Planning (fermer-site.js : Fermer ce jour sur mon site,
     Fermer plusieurs jours, Rouvrir, Noter un rendez-vous), mais posée PAR-DESSUS la page : la page reste dessous, assombrie.
     Fermer / Rouvrir : la fenêtre redescend, la colonne se grise (ou revient) tout de suite. Ce qui ouvre une autre grande fenêtre
     (Fermer plusieurs jours, Prévenir tes clientes ?, Noter) prend la place de la page ; quand elle se ferme, la page revient telle quelle (revenir). */
  const RESSORT = "cubic-bezier(.32,.72,0,1)";
  let RET = null;
  const fsFerme = vite => { const o = z(".md-fs"); if (!o || o.classList.contains("out")) return;
    if (vite || matchMedia("(prefers-reduced-motion:reduce)").matches) { o.remove(); return; }
    if (o.__ferme) { o.__ferme(); o.classList.add("out"); return; }   /* 17/12 : le même chemin que le doigt (feuille-tirable.js), elle part d'où elle est */
    o.classList.add("out"); setTimeout(() => o.remove(), 380); };
  async function jourMenu(d) {
    const m = E.querySelector(".fc .md.page"); if (!m || z(".md-fs") || !window.fsJour) return;
    const o = document.createElement("div"); o.className = "md-fs"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", nomJour(d));
    /* elle s'ouvre TOUT DE SUITE avec le jour en titre ; le reste arrive quand la base a répondu (combien de rendez-vous, déjà fermé ?) */
    o.innerHTML = `<div class="md-fs-v" data-md="fs-x"></div><div class="md-fs-c"><button class="md-fs-x" data-md="fs-x" aria-label="Fermer">×</button>${fsJour.titre(d)}<div class="md-fs-in"><p class="sous md-fs-att">Un instant…</p></div></div>`;
    m.appendChild(o); void o.offsetWidth; o.classList.add("on");
    /* 17/12 (Marie, pour « Ta story est prête » : « j'arrive pas à descendre avec le pouce pour enlever le truc ») : celle-ci aussi se tire vers le bas,
       elle suit le pouce, se ferme ou remonte (feuille-tirable.js) ; ×, toucher à côté et Échap passent par le même chemin */
    if (window.__tirable) o.__ferme = window.__tirable(o.querySelector(".md-fs-v"), o.querySelector(".md-fs-c"), { echap: false, enleve: () => o.remove() });
    if (ouvertExc(d) && !fermeTout(d)) {   /* 24/12 : un jour de repos ouvert juste pour partager : on le referme ici, le site n'est pas concerné */
      o.querySelector(".md-fs-in").innerHTML = `<div class="sous">Ouvert juste pour partager tes heures</div><div class="jc-note fs-t">Ton site, lui, reste fermé ce jour-là.</div><button class="btn fs-b" data-md="refermej" data-d="${+d}">Refermer ce ${JOURS[(d.getDay() + 6) % 7].toLowerCase()}</button>`; return; }
    const ici = { fin: () => { fsFerme(); charge(); }, quitte: () => fsFerme(true) };
    try { const h = await fsJour.contenu(d, ici); if (!o.isConnected) return; o.querySelector(".md-fs-in").innerHTML = h; }
    catch (x) { console.error(x); fsFerme(); dit("Oups, ça n’a pas marché. Réessaie."); }
  }
  /* un bouton de la petite fenêtre touché : si une grande fenêtre prend la place de la page dans les 3 s, la page reviendra après elle */
  addEventListener("click", e => { const b = e.target.closest && e.target.closest(".fc .md.page .md-fs-c :is([data-fs],[data-su])"); if (!b || !D) return;
    const r = RET = { D, parti: false }; setTimeout(() => { if (RET === r && !r.parti) RET = null; }, 3000); }, true);
  function revenir(s) {
    if (E.classList.contains("fe")) return;
    ouvre(PAGE()); D = s; D.lecture++; charge();   /* les heures touchées restent ; charge() enlève celles qui ne sont plus libres */
  }
  new MutationObserver(() => {
    if (!RET) return;
    const fe = E.classList.contains("fe"), pg = !!E.querySelector(".feuille .fc>.md.page");
    if (fe) { if (!pg) RET.parti = true; return; }
    if (!RET.parti) { RET = null; return; }   /* la page a été fermée par elle : rien à rouvrir */
    if (RET.att) return; RET.att = true; const r = RET;
    /* « Fermer plusieurs jours » se referme, puis « Prévenir tes clientes ? » s'ouvre 450 ms après : on attend de voir */
    setTimeout(() => { if (RET !== r) return; r.att = false; if (E.classList.contains("fe")) return; RET = null; revenir(r.D); }, 600);
  }).observe(E, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });

  addEventListener("click", e => {
    if (!e.target.closest) return;
    /* un double toucher sur « Noter le RDV » tombait sur « Enregistrer » de la fenêtre suivante : créneau bloqué sans cliente */
    if (Date.now() - pasDeux < 700 && e.isTrusted && e.target.closest(".feuille")) { e.preventDefault(); e.stopPropagation(); return; }
    const b = e.target.closest("[data-md]");
    if (!b) { if (ouverte() && !e.target.closest(".md-menu")) menu(false); if (ouverte() && !e.target.closest(".md-per")) per(false); return; }
    const k = b.dataset.md;
    if (k === "ouvre" && E.querySelector(".vue.on .calm,.av-menu")) return;   /* toucher ailleurs ferme d'abord le calendrier ou le menu */
    e.preventDefault(); e.stopPropagation();
    if (k === "ouvre") return ouvrir(S.jour || S.lundi);   /* 27/11 (Marie) : depuis l'Agenda, Mes dispos ouvre LA semaine qu'elle regarde */
    if (!ouverte()) return;
    if (k === "fs-x") return fsFerme();
    if (k === "mjour") { if (Date.now() - glisse < 350 || PZ) return; menu(false); per(false); return versSemaineDe(new Date(+b.dataset.d)); }
    if (k === "jour") { if (Date.now() - glisse < 350 || PZ) return; menu(false); per(false); { const d = new Date(+b.dataset.d); return repos(d) && !ouvertExc(d) && !fermeTout(d) ? ouvreJ(d) : jourMenu(d); } }
    /* 15/12 soir : le rond « Revenir à aujourd'hui » →la page revient sur aujourd'hui (ou cette semaine), en haut de la liste = l'heure qu'il est */
    if (k === "auj") { menu(false); per(false); return revient(); }
    if (k === "ouvrej") { if (Date.now() - glisse < 350 || PZ) return; menu(false); per(false); return ouvreJ(new Date(+b.dataset.d)); }
    if (k === "refermej") { const d = new Date(+b.dataset.d); fsFerme(); return refermeJ(d); }
    if (k === "presta") { per(false); return menu(!E.querySelector(".fc .md.menu-on")); }
    menu(false);
    if (k === "story" && enPage() && !D.sel.size) return per(!E.querySelector(".fc .md.per-on"));   /* 14/12 : « Autre période » ouvre / referme la liste */
    per(false);
    /* 15/12 (Marie) : une ligne touchée n'enregistre plus l'image tout de suite : la page va à cette semaine, ou au 1er du mois (aujourd'hui pour ce mois-ci) ;
       ensuite elle choisit : « Copier février », « Image de février », ou des heures touchées */
    if (k === "perch") { const t = b.dataset.t, n = +b.dataset.k || 0;
      let c; if (t === "sem") { D.mo = null; if (moisV()) D.n = 7; c = n ? plusJours(lundi0(), 7 * n) : D.auj; }   /* une semaine choisie depuis le Mois : on passe en Semaine */ else { D.mo = n; c = moisD(n); }
      return allerA(+c < +D.auj ? D.auj : c); }
    if (k === "encore") return charge();
    if (k === "copie") { if (!b.disabled) envoyer(); return; }
    /* 06/12 : « Partager ma semaine » / « Partager ces heures » = l'image (la semaine regardée, ou seulement les heures touchées) */
    /* 13/12 : en Jour / 3 jours, l'image = ces jours-là (pas toute la semaine) */
    /* D306 : « Semaine » = l'image de la semaine regardée (en Jour et 3 jours : la semaine de ce jour-là), ou des heures touchées */
    if (k === "envoie" && enPage()) { const p = D.P[D.p]; if (!window.__dispoEnregistre || b.disabled) return;
      b.disabled = true; b.classList.add("att"); window.__dispoEnregistre(wkVu(), p && (p.toutes ? TOUTES : p.nom), D.sel.size ? choisies() : null, null).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; b.classList.remove("att"); }); return; }
    /* D306 : « Mois » = l'image du mois regardé (celui choisi dans « Aller à », sinon le mois du jour du milieu), même flèche que « Semaine » */
    if (k === "mois") { const p = D.P[D.p]; if (!window.__dispoPartage || b.disabled) return;
      try { localStorage.setItem(CLE, p && p.toutes ? TOUTES : p ? p.nom : ""); } catch (x) {}
      const j = milieu(), a0 = new Date(), mo = D.mo != null && dansMois() ? D.mo : (j.getFullYear() - a0.getFullYear()) * 12 + j.getMonth() - a0.getMonth();
      b.disabled = true; b.classList.add("att"); window.__dispoPartage("mois", Math.max(0, Math.min(5, mo))).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; b.classList.remove("att"); }); return; }
    if (k === "envoie" && !D.sel.size && dansMois()) { const p = D.P[D.p]; if (!window.__dispoPartage || b.disabled) return;   /* 15/12 : « Image de février » = l'image du mois entier (comme « Tout février » avant) */
      try { localStorage.setItem(CLE, p && p.toutes ? TOUTES : p ? p.nom : ""); } catch (x) {}
      b.disabled = true; window.__dispoPartage("mois", D.mo).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); return; }
    if (k === "envoie") { const p = D.P[D.p]; if (!window.__dispoEnregistre || b.disabled) return;
      b.disabled = true; window.__dispoEnregistre(D.wk, p && (p.toutes ? TOUTES : p.nom), D.sel.size ? choisies() : null, sem7() ? null : { d0: +colonnes()[0], nb: colonnes().length }).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); return; }
    /* 06/12 : « Tout enlever » quand des heures sont touchées ; sinon « Tout mon mois » = l'image du mois de la semaine regardée (ce mois-ci ou le suivant) */
    if (k === "story" && D.sel.size) { D.sel.clear(); return dessine(true); }
    if (k === "story") { const p = D.P[D.p]; if (!window.__dispoPartage || b.disabled) return;
      try { localStorage.setItem(CLE, p && p.toutes ? TOUTES : p ? p.nom : ""); } catch (x) {}
      const j = milieu(), a0 = new Date(), mo = (j.getFullYear() - a0.getFullYear()) * 12 + j.getMonth() - a0.getMonth();
      b.disabled = true; window.__dispoPartage("mois", Math.max(0, Math.min(6, mo))).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); return; }
    if (k === "story") { const p = D.P[D.p]; if (!window.__dispoEnregistre || b.disabled) return;   /* 29/11 (Marie) : « Enregistrer l’image » = l'image dans Photos, en un toucher ; avec les heures touchées seulement, sinon toute la semaine */
      b.disabled = true; window.__dispoEnregistre(D.wk, p && (p.toutes ? TOUTES : p.nom), D.sel.size ? choisies() : null).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); return; }
    if (k === "noter") return noter();
    if (k === "deplace") return deplace();
    if (k === "choix") { if (+b.dataset.i === D.p) return; D.p = +b.dataset.i; D.sel.clear(); try { localStorage.setItem(CLE, D.P[D.p].toutes ? TOUTES : D.P[D.p].nom); } catch (x) {} if (D.etat === "ok") calcule(); }
    if (k === "filtre") { const i = +b.dataset.i; D.f = D.f === i ? 0 : i; D.sel.clear(); }
    if (k === "sav" || k === "sap") return versSemaine(k === "sap" ? 1 : -1);
    if (k === "heure") { if (Date.now() - glisse < 350) return;
      const d = D.L[+b.dataset.j].d, t = +b.dataset.t, c = cle(d, t);
      if (D.sel.has(c)) D.sel.delete(c); else { if (D.un) D.sel.clear(); D.sel.set(c, { d, t }); }
      D.qd = null;
      return dessine(true);
    }
    dessine();
  }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && z(".md-fs")) { e.stopPropagation(); return fsFerme(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".fc .md [data-md=jour]")) { e.preventDefault(); e.target.click(); return; }
    if (e.key === "Escape" && E.querySelector(".fc .md.menu-on")) { e.stopPropagation(); menu(false); } if (e.key === "Escape" && E.querySelector(".fc .md.per-on")) { e.stopPropagation(); per(false); } }, true);
  /* elle revient d'Instagram : une cliente a pu réserver entre-temps */
  document.addEventListener("visibilitychange", () => { if (!document.hidden && ouverte()) charge(); });

  /* ---------- 7 · le rond, à la place du calendrier ---------- */
  const ROND = '<button class="v-rondb md-rond" data-md="ouvre" aria-label="Mes dispos"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><path class="md-coche" d="M9 14.7l2.2 2.1 4-4"/></svg></button>';
  const ag0 = VUES.ag;
  VUES.ag = () => { setTimeout(window.__mdPrechauffe, 600); return ag0().replace(/<button[^>]*\bdata-a="mois"[^>]*>[\s\S]*?<\/button>/, ROND); };
  /* 18/12 : la lecture de l'agenda part dès que le doigt se pose (rond du Planning, raccourci de l'Accueil), 0,1 à 0,2 s avant le lâcher */
  addEventListener("pointerdown", e => { const t = e.target.closest && e.target.closest('[data-md="ouvre"],[data-v9="dispos"]');
    if (t && typeof sb !== "undefined" && S.user && !(MEMp && Date.now() - MEMt < 1500)) lecture(false).catch(() => {}); }, true);

  /* la fenêtre garde sa forme jusqu'à ce qu'une autre prenne sa place (sinon elle saute en se fermant) */
  new MutationObserver(() => {
    const f = E.querySelector(".feuille"); if (!f) return;
    const on = !!f.querySelector(".fc>.md"), pg = !!f.querySelector(".fc>.md.page");
    if (f.classList.contains("md-f") !== on) f.classList.toggle("md-f", on);
    if (f.classList.contains("md-page") !== pg) f.classList.toggle("md-page", pg);
  }).observe(E, { childList: true, subtree: true });

  const st = document.createElement("style");
  st.textContent = `#E .md-rond .md-coche{stroke:var(--v-acc);stroke-width:2}
#E .feuille.md-f{height:88%;max-height:88%;overflow:hidden;padding:12px 0 0!important;display:flex;flex-direction:column}
#E .feuille.md-f>.poig{flex:none}
#E .feuille.md-f>.fc{flex:1;min-height:0;display:flex;flex-direction:column}
#E .md{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}
#E .md>:not(.md-liste){flex:none}
html.v9 #E .feuille .md h3.md-titre,html.v9 #E .feuille.v9r-f .md h3.md-titre{font:700 20px/1.2 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--n9-nuit)!important}
@media (max-width:350px){html.v9 #E .feuille .md h3.md-titre,html.v9 #E .feuille.v9r-f .md h3.md-titre{font-size:17px!important;white-space:nowrap}}
#E .md-tete{display:flex;flex-direction:column;align-items:center;padding:4px 52px 2px;text-align:center}
#E .md h3{margin:0;font:500 11.5px/1.2 Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gris)}
#E .md-tete .md-pour{margin:4px 0 0!important;font-size:13.5px}
#E .md button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .md-presta{max-width:100%;margin-top:8px;padding:4px!important;font:500 19px/1.25 Jost,sans-serif!important;color:var(--v-acc,#B5475E)!important;letter-spacing:.16em;text-transform:uppercase;text-wrap:balance;-webkit-user-select:none;user-select:none;transition:opacity .12s}
#E .md-presta:active{opacity:.55}
#E .md-presta b{font-weight:500}
#E .md-presta b::after{content:"";display:inline-block;width:11px;height:11px;margin-left:4px;vertical-align:.1em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .2s}
#E .md.menu-on .md-presta b::after{transform:rotate(180deg)}
#E .md-presta.seule b::after{display:none}
#E .md-presta:disabled{cursor:default;opacity:1}
/* 29/11 (Marie : « pas besoin de toutes mes heures libres ou 1h30 dessous, ça prend de la place ») : plus de ligne sous la prestation, l'agenda est plus grand (la durée reste dans le menu des prestations) */
#E .md-dur{display:none!important}
#E .md-menu{position:absolute;left:12px;right:12px;top:110px;z-index:6;max-height:min(62%,400px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:8px;border-radius:26px;background:#FFFDFC;border:1px solid rgba(255,255,255,.95);box-shadow:0 30px 60px -24px rgba(80,30,40,.45),0 0 0 1px rgba(30,28,27,.05);transform-origin:50% 0;opacity:0;transform:translateY(-8px) scale(.96);visibility:hidden;pointer-events:none;transition:opacity .16s ease-in,transform .16s ease-in,visibility 0s .16s}
#E .md-menu::-webkit-scrollbar{display:none}
#E .md.menu-on .md-menu{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .22s cubic-bezier(.2,.9,.25,1),transform .22s cubic-bezier(.2,.9,.25,1)}
#E .md-menu button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 16px!important;border-radius:18px;font-size:15.5px!important;line-height:1.2;text-align:left;transition:background .15s,transform .1s}
#E .md-menu button b{min-width:0;font-weight:500;color:var(--v-fonce)}
#E .md-menu button small{flex:none;font-size:13px;color:#7A716B}
#E .md-menu button.on{background:var(--v-h2,#F6E1E5)}
#E .md-menu button.on b,#E .md-menu button.on small{color:var(--v-acc,#B5475E)}
#E .md-menu button:active{transform:scale(.97)}
#E .md>.md-filtres,#E .md>.md-liste,#E .md>.md-bas{transition:filter .2s,opacity .2s}
#E .md.menu-on>.md-filtres,#E .md.menu-on>.md-liste,#E .md.menu-on>.md-bas{filter:blur(3px);opacity:.5;pointer-events:none}
#E .md-bl{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px}
#E .md-bl small{font-size:10.5px;font-weight:400;opacity:.75;line-height:1}
#E .md-boutons{display:flex;gap:8px;align-items:stretch}
#E .md-story{flex:1;min-width:0;height:46px;white-space:nowrap;border-radius:999px;box-shadow:inset 0 0 0 1.5px var(--v-fonce);font-size:15px!important;font-weight:500!important;color:var(--v-fonce)!important;transition:transform .12s,opacity .15s}
#E .md-story:disabled{opacity:.5}
/* 29/11 (Marie : « ce n'est pas noir, c'est la couleur qu'elle a choisie pour l'appli ») : les deux boutons dans la couleur de SON appli (vernis.js, 7 teintes) */
#E .md-boutons .md-envoi{background:var(--v-acc,#B5475E)!important}
#E .md-boutons .md-story{box-shadow:inset 0 0 0 1.5px var(--v-acc,#B5475E);color:var(--v-acc,#B5475E)!important}
#E .md-story:active{transform:scale(.94)}
#E .md-sg{will-change:transform}
#E .md-filtres{display:flex;justify-content:center;gap:26px;margin:2px 20px 0}
#E .md-filtres button{display:flex;align-items:center;gap:6px;height:40px;font-size:15.5px;color:var(--gris);white-space:nowrap}
#E .md-filtres svg{width:18px;height:18px;flex:none}
#E .md-filtres .on{color:var(--v-acc);font-weight:500}
#E .md-filtres .on span{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:5px}
#E .md-liste{flex:1;min-height:0;overflow:hidden;overscroll-behavior:none;scrollbar-width:none;padding:0 12px 10px;border-top:1px solid var(--v-trait);touch-action:none}
/* 06/12 : petites pastilles (petit iPhone, « Toutes mes dispos ») : elles ne se chevauchent plus et le texte tient dedans */
#E .md-bl.mini{min-height:0!important}
#E .md-bl.micro{font-size:10px!important}
#E .md-liste::-webkit-scrollbar{display:none}
#E .md-st{display:flex;align-items:center;justify-content:space-between;padding:2px 0 0}
#E .md-st div{text-align:center;line-height:1.15}
#E .md-st b{display:block;font-size:17px;font-weight:500}
#E .md-st small{color:var(--v-acc);font-size:13px}
#E .md-fl{width:42px;height:42px;border-radius:50%;font-size:26px!important;line-height:1}
#E .md-fl:disabled{opacity:.25;cursor:default}
#E .md-sg{display:flex;padding-top:2px}
#E .md-ax{position:relative;flex:none;width:28px;margin-top:38px}
#E .md-ax span{position:absolute;right:4px;transform:translateY(-50%);font-size:11px;color:#9A8F88}
#E .md-cj{flex:1;min-width:0}
#E .md-cjt{height:38px;text-align:center;font-size:12px;color:var(--gris);line-height:1.1}
#E .md-cjt b{display:block;font-size:16px;font-weight:500;color:var(--v-fonce)}
#E .md-cjt.auj,#E .md-cjt.auj b{color:var(--v-acc)}
#E .md-cj.gris .md-cjt b{color:#C9BFB9}
#E .md-cjc{position:relative;border-left:1px solid var(--v-trait)}
#E .md-cjc i{position:absolute;left:0;right:0;border-top:1px solid rgba(30,28,27,.05)}
#E .md-cj.gris .md-cjc{background:repeating-linear-gradient(135deg,rgba(30,28,27,.035) 0 6px,transparent 6px 12px)}
#E .md-bl{position:absolute;left:2px;right:2px;min-height:14px;border-radius:4px;background:var(--v-h1)!important;color:var(--v-acc)!important;font-size:13px!important;font-weight:500!important;font-variant-numeric:tabular-nums;line-height:1;overflow:hidden;transition:background .18s,color .18s,transform .12s}
#E .md-pr{position:absolute;left:2px;right:2px;display:flex;flex-direction:column;justify-content:center;gap:1px;padding:0 4px;border-radius:4px;background:#fff;box-shadow:inset 0 0 0 1px rgba(30,28,27,.10);color:var(--gris);overflow:hidden;pointer-events:none;line-height:1.05}
#E .md-pr b{font-size:11.5px;font-weight:500;color:var(--v-fonce);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .md-pr small{font-size:10.5px;font-variant-numeric:tabular-nums;white-space:nowrap}
#E .md-pr.bloc{background:repeating-linear-gradient(135deg,rgba(30,28,27,.06) 0 5px,rgba(255,255,255,.7) 5px 10px);box-shadow:none}
#E .md-pr.bloc b{font-weight:400;color:var(--gris)}
/* 09/12 (D250) : privé = très foncé (la couleur de l'appli pleine, écriture blanche), comme le Planning. Avant : 18 % → 32 %. 07/12 soir (Marie : « encore trop foncés ») : bleu très clair, écriture bleu nuit, comme le Planning (agenda-vues.js) */html body #E#E .md-pr.perso{background:color-mix(in srgb,var(--v-acc,#2F4C7A) 26%,#fff)!important;box-shadow:none!important;color:var(--v-fonce,#1F2B40)!important}html body #E#E .md-pr.perso *{color:var(--v-fonce,#1F2B40)!important}html body #E#E .md-pr.perso span,html body #E#E .md-pr.perso small{opacity:.75}
#E .md-pr.bas{flex-direction:row;align-items:center}
#E .md-pr.ici{background:none;box-shadow:none;border:1.5px dashed color-mix(in srgb,var(--v-acc,#B5475E) 60%,transparent);color:var(--v-acc,#B5475E)}
#E .md-pr.ici b{color:var(--v-acc,#B5475E)}
#E .md.dep .md-envoi:not(.md-dep),#E .md.dep .md-story,#E .md.dep .md-noter{display:none!important}
#E .md.dep .md-dep:disabled{opacity:.45}
#E .md.dep>.md-filtres{display:none}#E .md.dep .md-tete{padding-bottom:8px}
/* 14/12 : la ligne « Nouvelle heure » de « Déplacer » (jour + heure comme le Calendrier de l'iPhone) */
#E .md.dep .md-quand{display:flex;align-items:center;gap:8px;margin:0 0 10px}
#E .md.dep .md-quand>span{flex:1;min-width:0;font-size:15px;color:var(--v-fonce,#1F2B40);white-space:nowrap}
#E .md.dep .md-chip{position:relative;display:flex;align-items:center;height:38px;padding:0 13px;border-radius:9px;background:rgba(118,118,128,.12);font-size:16px;color:var(--v-fonce,#1F2B40);font-variant-numeric:tabular-nums;white-space:nowrap;transition:background .15s,color .15s}
#E .md.dep .md-chip b{font-weight:400}
#E .md.dep .md-quand.on .md-chip{color:var(--v-acc,#2F4C7A)}
#E .md.dep .md-chip:active{background:rgba(118,118,128,.22)}
#E .md.dep .md-chip input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0;padding:0;margin:0;-webkit-appearance:none;appearance:none}
#E .md.dep .md-ligne{display:none}
#E .md-bl.md-perso{z-index:2;box-shadow:0 0 0 2px #fff}
@media (max-width:360px){#E .md.dep .md-quand>span{font-size:14px}#E .md.dep .md-chip{padding:0 10px;font-size:15px}}
#E .md-menu button.tt b{color:var(--v-acc,#B5475E)}
#E .md-bl.mini{font-size:11.5px!important}
#E .md-bl.on{background:var(--v-acc)!important;color:#fff!important}
/* 07/12 : pendant la pause du midi (pas sur le site). 11/12 (Marie) : inversé : hors heures du site = vert CLAIR, heures du site = vert foncé (v9-rdv.js) */
#E .md-bl.md-midi,html.v9 #E .feuille.v9r-f .md-bl.md-midi{background:#E5F3EA!important;color:#2F7A52!important}
#E .md-bl.md-midi.on,html.v9 #E .feuille.v9r-f .md-bl.md-midi.on{background:#2F7A52!important;color:#fff!important}
#E .md-bl:active{transform:scale(.96)}
#E .md-vide{margin:0;padding:28px 8px 8px;color:var(--gris);font-size:14.5px;line-height:1.45;text-align:center}
#E .md-btn{display:block;width:auto;min-height:48px;margin:16px auto 0;padding:0 28px!important;white-space:nowrap;border-radius:999px;background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important;font-weight:500;font-size:15px}#E .md-btn:active{transform:scale(.97);transition:transform .1s ease-out}
#E .md-lien{display:block;width:100%;min-height:44px;margin-top:6px;color:var(--gris)!important;font-size:14px!important;text-decoration:underline;text-underline-offset:3px}
#E .md-bas{padding:8px 16px calc(env(safe-area-inset-bottom,0px) + 12px);border-top:1px solid var(--v-trait)}
#E .md-choisi{min-height:20px;margin:0 0 8px;text-align:center;font-size:14.5px;line-height:1.3;color:var(--gris)}
#E .md-envoi{display:block;width:100%;flex:1;min-width:0;height:46px;white-space:nowrap;border-radius:999px;background:var(--v-acc,#B5475E)!important;color:#fff!important;font-size:15px!important}
/* 29/11 (Marie : « fais-les un peu plus petits, le planning est plus grand et moins tassé ») : Copier / Enregistrer l'image 56 → 46 px */
#E .md-envoi svg{width:18px;height:18px;vertical-align:-3px;margin-right:8px}
#E .md-envoi:disabled{opacity:.35;cursor:default}
/* 29/11 : « Noter le RDV » sur la ligne de l'heure choisie (avant : une ligne de plus, la grille rapetissait sous le doigt) */
#E .md-ligne{display:flex;justify-content:center;align-items:baseline;gap:10px;height:20px;margin:0 0 8px}
#E .md-ligne .md-choisi{margin:0;min-height:0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .md-noter{flex:none;padding:12px 2px!important;margin:-12px 0;font-size:14.5px!important;color:var(--gris)!important;text-decoration:underline;text-underline-offset:3px}
#E .md-noter[hidden]{display:none}
#E .feuille.md-f .fe-x{z-index:8}
#E .md :is(.md-filtres button,.md-envoi,.md-fl):active{transform:scale(.96)}
#E .md :is(.md-filtres button,.md-envoi,.md-fl,.md-menu button){transition:color .15s,background .15s,transform .12s}
@media (max-height:700px){html.plein #E .feuille.md-f{height:calc(100% - 20px);max-height:calc(100% - env(safe-area-inset-top,0px) - 12px)}html.plein #E .md-presta{font-size:17.5px!important;margin-top:4px}html.plein #E :is(.md-envoi,.md-story){height:44px}}
@media (max-height:640px){html.plein #E :is(.md-envoi,.md-story){height:42px}#E .md-choisi{min-height:0;margin-bottom:6px;font-size:13px}#E .md-bas{padding-top:8px}#E .md-filtres button{height:38px}}
@media (max-width:360px){#E :is(.md-envoi,.md-story){font-size:13.5px!important;padding:0 4px!important;letter-spacing:-.1px}#E .md-boutons{gap:6px}#E .md-bas{padding-left:10px;padding-right:10px}#E .md-filtres{gap:14px}#E .md-filtres button{font-size:14.5px}}
@media (prefers-reduced-motion:reduce){#E .md button,#E .md-menu,#E .md>*{transition:none!important}}
/* ---------- 06/12 : la PAGE « Partager mes dispos », dessinée comme le Planning ---------- */
html body #E#E .feuille.md-f.md-page{top:0!important;height:100%!important;max-height:100%!important;border-radius:0!important;box-shadow:none!important;padding:0!important;background:var(--fond-appli,#EEF3F8)}
html body #E#E .feuille.md-page>.poig{display:none!important}
html body #E#E .feuille.md-page .fe-x{top:max(62px,calc(env(safe-area-inset-top,0px) + 40px))!important;right:22px!important;width:40px!important;height:40px!important;background:rgba(255,255,255,.7)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 2px 10px rgba(28,43,75,.08)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:var(--n9-nuit,#1C2B4B)!important}
html body #E#E .md.page{padding-top:max(62px,calc(env(safe-area-inset-top,0px) + 40px))}
html body #E#E .md.page .md-tete{align-items:flex-start;text-align:left;padding:0 22px 0}
/* 15/12 soir : le rond « Revenir à aujourd'hui », en bas à droite à la place du « + » : même taille, même ligne et même dessin que dans le Planning (vitre-bas.js) : BLANC, flèche foncée (règle D165 : seul ce qui est principal est dans la couleur de l'appli, comme le « + ») */
#E .md-auj{display:none}
/* 24/12 (Marie : « le rond bleu, il faudrait qu'il soit là où il y a la flèche, et que la flèche, elle soit en haut […] toujours au même endroit ») :
   le rond « Partager mes dispos » (vitre-bas.js) glisse à la place du « + », et la flèche est AU-DESSUS, exactement où elle est dans le Planning.
   Même effet sous le doigt que les ronds du Planning (le rond grossit, le dessin garde sa taille) ; elle sort du rond en montant et y rentre. */
html body #E#E .md.page .md-auj{position:absolute;z-index:9;right:max(20px,calc((100% - 560px)/2 + 20px));bottom:calc(max(24px,env(safe-area-inset-bottom)) + 140px);display:grid;place-items:center;width:46px;height:46px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--v-fonce,#1E1C1B);box-shadow:0 6px 16px -6px rgba(28,43,75,.3);cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transition:transform .32s cubic-bezier(.34,1.3,.5,1),box-shadow .2s ease-out,opacity .2s}
html body #E#E .md.page .md-auj.cote{right:calc(max(20px,calc((100% - 560px)/2 + 20px)) + 58px);bottom:calc(max(24px,env(safe-area-inset-bottom)) + 82px)}
html body #E#E.bas-petit .md.page .md-auj{translate:0 18px}
html body #E#E .md.page .md-auj[hidden]{display:none}
html body #E#E .md.page .md-auj svg{width:20px;height:20px;transition:scale .32s cubic-bezier(.34,1.3,.5,1)}
html body #E#E .md.page .md-auj:active{transform:scale(1.32);box-shadow:0 8px 18px -6px rgba(28,43,75,.34);transition:transform .11s cubic-bezier(.3,1.25,.5,1),box-shadow .11s ease-out}
html body #E#E .md.page .md-auj:active svg{scale:.7576;transition:scale .11s cubic-bezier(.3,1.25,.5,1)}
html body #E#E .md.page .md-auj::before{content:"";position:absolute;inset:-5px;border-radius:50%}
html body #E#E .md.page .md-auj.md-auj-in{animation:mdAujIn .3s cubic-bezier(.32,.72,0,1)}
html body #E#E .md.page .md-auj.md-auj-out{pointer-events:none;animation:mdAujIn .26s cubic-bezier(.32,.72,0,1) reverse forwards}
html body #E#E .md.page .md-auj.cote:is(.md-auj-in,.md-auj-out){animation-name:mdAujCote}
@keyframes mdAujIn{from{opacity:0;transform:translateY(58px) scale(.6)}to{opacity:1;transform:none}}
@keyframes mdAujCote{from{opacity:0;transform:translateX(58px) scale(.6)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html body #E#E .md.page .md-auj,html body #E#E .md.page .md-auj svg{transition:none}html body #E#E .md.page .md-auj:is(.md-auj-in,.md-auj-out){animation:none}html body #E#E .md.page .md-auj:active{transform:none}html body #E#E .md.page .md-auj:active svg{scale:none}}
/* 24/12 : la page qui revient (flèche) : l'ancienne et la nouvelle glissent ensemble jusqu'aux bords de l'écran */
html body #E#E .md.page .md-liste{position:relative}
html body #E#E .md.page .md-liste.md-gl{overflow:visible}
/* 24/12 : un jour de repos = une colonne fine, grise comme « Fermé » dans le Planning ; la toucher l'ouvre */
html body #E#E .md.page .md-cf{flex:none;width:30px;display:flex;flex-direction:column;text-align:center}
/* 6 ou 7 jours : colonnes étroites, le petit cadenas passe en bas (il couvrait la fin du nom) */
html body #E#E#E#E#E#E .md.page .md-sg:has(>.md-cf,>.md-cj:nth-child(7)) .md-pr.perso:not(.bas)::after{top:auto!important;bottom:4px!important}
html body #E#E .md.page .md-cft{display:block;height:54px;padding-top:4px;box-sizing:border-box;font:400 11.5px/13.8px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);white-space:nowrap}
html body #E#E .md.page .md-cft b{display:block;margin-top:2px;font:500 15px/28px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html body #E#E .md.page .md-cfc{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:6px;box-sizing:border-box;padding-top:14px;margin:0 2px;border-radius:9px;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 13%,transparent);color:var(--v-acc,#2F4C7A);transition:background-color .15s,transform .12s ease-out}
html body #E#E .md.page .md-cfc svg{width:18px;height:18px;flex:none}
html body #E#E .md.page .md-cfc span{writing-mode:vertical-rl;transform:rotate(180deg);font:500 13.5px/1 Jost,sans-serif;letter-spacing:.02em}
html body #E#E .md.page .md-cf:active .md-cfc{background:color-mix(in srgb,var(--v-acc,#2F4C7A) 26%,transparent);transform:scale(.97)}
html body #E#E .md.page .md-cfo{position:absolute;z-index:2;top:12px;left:50%;transform:translateX(-50%);display:flex;align-items:center;justify-content:center;gap:4px;height:44px;padding:0 18px 0 13px!important;border-radius:22px;background:#fff!important;box-shadow:0 6px 16px -6px rgba(28,43,75,.3);color:var(--v-acc,#2F4C7A)!important;font:500 15px/1 Jost,sans-serif!important;white-space:nowrap;transition:transform .12s ease-out}
html body #E#E .md.page .md-cfo svg{width:18px;height:18px;flex:none}
html body #E#E .md.page .md-cfo:active{transform:translateX(-50%) scale(.96)}
@media (max-width:350px){html body #E#E .md.page .md-cf{width:26px}html body #E#E .md.page .md-cfo{padding:0 12px 0 8px!important;font-size:14px!important}}
/* D306 : la prestation, sous le titre, à la place du sous-titre du Planning (« 25 rendez-vous cette semaine ») : du texte avec sa petite flèche, suivi de la période en gris */
html body #E#E .md.page .md-presta{flex:none;margin:0;height:21px;max-width:60%;display:flex;align-items:center;padding:0!important;border-radius:0;background:none!important;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;font:500 15px/21px Jost,sans-serif!important;letter-spacing:0;text-transform:none;color:var(--n9-nuit,#1C2B4B)!important;white-space:nowrap}
html body #E#E .md.page .md-presta b{overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;min-width:0}
html body #E#E .md.page .md-presta b::after{width:12px;height:12px;margin-left:6px;flex:none}
/* D306 : « Partager mes dispos » à la place de « Décembre », à la même hauteur ; assez petit pour ne jamais toucher la × (min(26 px, 6vw)) */
html body #E#E .feuille .md.page h3.md-titre{margin:0;max-width:calc(100% - 50px);font:700 min(26px,6vw)/37px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;white-space:nowrap}
html body #E#E .md.page .md-presta.seule{display:none}
html body #E#E .md.page .md-ligne{justify-content:flex-start;align-items:center;flex-wrap:nowrap;height:auto;min-height:21px;min-width:0;margin:10px 0 11px;width:100%;gap:10px}
html body #E#E .md.page .md-choisi{min-width:0;font-size:14px;color:var(--n9-gris,#6E7A8E);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #E#E .md.page .md-noter{color:var(--v-acc,#1C2B4B)!important;font-weight:500}
html body #E#E .md.page>.md-filtres{display:none}
/* 24/12 (Marie : « à gauche il y a marqué Prestation, j'ai juste à cliquer là-dessus si je veux voir d'autres prestations ») : la liste s'ouvre seulement par
   « Prestation », en bas à gauche, et sort de ce bouton (comme « Aller à » à droite) ; en haut, le nom dit seulement ce qu'on regarde */
html body #E#E .md.page .md-menu{left:auto;right:18px;top:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 88px);width:min(320px,calc(100% - 36px));max-height:calc(100% - 210px);transform-origin:88% 100%;transform:translateY(8px) scale(.96);z-index:8}
html body #E#E .md.page.menu-on .md-menu{transform:none}
html body #E#E .md.page.menu-on>.md-tete{filter:blur(3px);opacity:.5;transition:filter .2s,opacity .2s}
html body #E#E .md.page .md-liste{margin:0 12px calc(env(safe-area-inset-bottom,0px) + 90px);padding:0 3px 5px 0;background:none;border:0;border-radius:0;box-shadow:none}   /* 14/12 (D287) : sans le cadre blanc, comme le Planning */
html body #E#E .md.page .md-st{display:none}
html body #E#E .md.page .md-moisl{margin:2px 0 0 26px;font:700 17px/22px LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,#1C2B4B)}
html body #E#E .md.page .v9r-leg{display:none}
html body #E#E .md.page .md-ligne.v9r-indice .md-choisi{display:block}
html body #E#E .md.page .md-sg{padding:0;background:none;border-radius:0}
html body #E#E .md.page .md-ax{width:26px;margin-top:54px}
html body #E#E .md.page .md-ax span{right:3px;font-size:11px;color:#98A2B3}
html body #E#E .md.page .md-cjt{border-bottom:0;height:54px;padding-top:4px;font-size:11.5px;line-height:13.8px;color:var(--n9-gris,#6E7A8E)}
html body #E#E .md.page .md-cjt b{display:grid;place-items:center;width:28px;height:28px;margin:2px auto 0;border-radius:50%;font:500 16px/28px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html body #E#E .md.page .md-cjt.auj{color:var(--n9-gris,#6E7A8E)}
html body #E#E .md.page .md-cjt.auj b{background:var(--n9-nuit,#1C2B4B);color:#fff}
html body #E#E .md.page .md-cj.gris .md-cjt b{color:#C3CAD5}
#E .md-cjt.long{display:flex;align-items:center;justify-content:center;padding:0 6px}
/* 16/12 : dans la fenêtre (« Déplacer ») en Jour, la date est déjà en entier dans la ligne ‹ › : la colonne n'a pas de titre */
#E .md:not(.page) .md-cjt.long{display:none}
#E .md:not(.page) .md-sg:has(.md-cjt.long) .md-ax{margin-top:0}
#E .md-cjt.long span{font-size:16px;font-weight:500;line-height:1.2;color:var(--v-fonce);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #E#E .md.page .md-cjt.long{padding-top:0;font:500 16px/1.2 Jost,sans-serif}
html body #E#E .md.page .md-cjt.long span{color:var(--n9-nuit,#1C2B4B)}
html body #E#E .md.page .md-cj.gris .md-cjt.long span{color:#9AA4B5}
html body #E#E .md.page .md-cjc{border-left:0}
html body #E#E .md.page .md-cj+.md-cj .md-cjc{border-left:1px solid rgba(28,43,75,.06)}
html body #E#E .md.page .md-pr{border-radius:4px;background:#F3F5F8;box-shadow:none}
/* D306 (Marie : « le carré avec les prénoms des clientes, ses rendez-vous perso, faut qu'ils aient la même couleur que son appli de base ») :
   clientes ET perso dans leur couleur du Planning (--cp, couleurs-presta.js ; sans : la couleur de l'appli comme le Planning), écriture bleu nuit,
   SANS trait à gauche (Marie : « je sais pas pourquoi tu m'as mis des traits devant ») ; le cadenas des perso reste (perso-visible.js) */
html body #E#E#E#E#E#E .md.page .md-pr:not(.bloc):not(.ici),html body #E#E#E#E#E#E .md.dep .md-pr:not(.bloc):not(.ici){background:var(--cp,var(--rv-fonce,color-mix(in srgb,var(--v-acc,#2F4C7A) 32%,#fff)))!important;box-shadow:none!important;padding-left:6px;border-radius:5px!important}
html body #E#E#E#E#E#E .md.page .md-pr.perso[style*="--cp"],html body #E#E#E#E#E#E .md.dep .md-pr.perso[style*="--cp"]{background:var(--cp)!important}
html body #E#E .md.page .md-pr.bas{justify-content:flex-start}
html body #E#E#E#E#E#E .md.page .md-pr:not(.bloc):not(.ici) b,html body #E#E#E#E#E#E .md.dep .md-pr:not(.bloc):not(.ici) b{color:var(--rv-txt,#1F2B40)!important;font-weight:600}
html body #E#E#E#E#E#E .md.page .md-pr:not(.bloc):not(.ici) small,html body #E#E#E#E#E#E .md.dep .md-pr:not(.bloc):not(.ici) small{color:color-mix(in srgb,var(--rv-txt,#1F2B40) 72%,transparent)!important}
html body #E#E .md.page .md-bl{border-radius:4px!important}
/* 25/12 : doigt posé, l'heure gonfle depuis sa taille (avant : une image à 96 %, pâle, puis elle gonflait) */
html body #E#E#E .md .md-bl:active:not(.bd-pop){transform:none;opacity:1}
html body #E#E .md-barre{position:absolute;left:18px;right:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px);z-index:7;display:flex;height:62px;padding:6px;box-sizing:border-box;border-radius:31px;background:rgba(255,255,255,.82);border:.8px solid rgba(0,0,0,.08);box-shadow:0 8px 28px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.04);-webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8)}
html body #E#E .md-barre button{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:0!important;border-radius:22px;color:var(--n9-nuit,#1C2B4B);transition:background .15s,transform .12s,opacity .15s}
html body #E#E .md-barre svg{width:22px;height:22px;flex:none}
html body #E#E .md-barre span{font-size:10.5px;font-weight:500;line-height:1.1;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}
html body #E#E .md-barre button:active{background:rgba(28,43,75,.07);transform:scale(.95)}
html body #E#E .md-barre button:disabled{opacity:.35;cursor:default}
/* 14/12 : « Autre période ⌃ » et sa liste, au-dessus de la barre, sous le pouce */
html body #E#E .md-barre .md-perfl{display:inline-block;width:10px;height:10px;margin-left:3px;vertical-align:.05em;transition:transform .2s}
html body #E#E .md.per-on .md-barre .md-perfl{transform:rotate(180deg)}
html body #E#E .md-per{position:absolute;left:18px;bottom:calc(env(safe-area-inset-bottom,0px) + 88px);z-index:8;width:min(300px,calc(100% - 36px));max-height:calc(100% - 210px);box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:6px 8px 8px;border-radius:26px;background:#FFFDFC;border:1px solid rgba(255,255,255,.95);box-shadow:0 30px 60px -24px rgba(28,43,75,.45),0 0 0 1px rgba(30,28,27,.05);transform-origin:15% 100%;opacity:0;transform:translateY(8px) scale(.96);visibility:hidden;pointer-events:none;transition:opacity .16s ease-in,transform .16s ease-in,visibility 0s .16s}
html body #E#E .md-per::-webkit-scrollbar{display:none}
html body #E#E .md.per-on .md-per{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .22s cubic-bezier(.2,.9,.25,1),transform .22s cubic-bezier(.2,.9,.25,1)}
html body #E#E .md-per-t{margin:6px 16px 4px;font-size:13px;color:var(--n9-gris,#6E7A8E)}
html body #E#E .md-per-sep{display:block;height:1px;margin:4px 16px;background:rgba(30,28,27,.08)}
html body #E#E .md-per button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:48px;padding:6px 16px!important;border-radius:18px;font-size:15.5px!important;line-height:1.2;text-align:left;transition:background .15s,transform .1s}
html body #E#E .md-per button b{min-width:0;font-weight:500;color:var(--n9-nuit,#1C2B4B)}
html body #E#E .md-per button small{flex:none;font-size:13px;color:var(--n9-gris,#6E7A8E)}
html body #E#E .md-per button:active{background:rgba(28,43,75,.06);transform:scale(.97)}
html body #E#E .md.page.per-on>:is(.md-tete,.md-liste){filter:blur(3px);opacity:.5;pointer-events:none;transition:filter .2s,opacity .2s}
html body #E#E .md.page.per-on .md-barre button:not([data-md=story]){opacity:.4}
@media (max-height:640px){html body #E#E .md-per button{min-height:44px}}
html body #E#E .md.page.menu-on .md-barre button:not([data-md=presta]){opacity:.4}
/* une liste ouverte : les 2 ronds s'effacent, ils la cachaient ; pareil pendant le bandeau « ouvert · Refermer » */
html.v9 body #E#E#E#E.md-ouverte:has(.md.page:is(.per-on,.menu-on))>.md-bas,html.v9 body #E#E#E#E.md-ouverte:has(.md.page .md-fs:not(.out))>.md-bas,html body #E#E .md.page:is(.per-on,.menu-on) .md-auj,html body #E#E:has(>.fp-band.on) .md.page .md-auj{opacity:0!important;pointer-events:none!important}
/* 15/12 nuit : la date d'une colonne se touche (fermer / rouvrir ce jour) ; elle s'enfonce sous le doigt */
html body #E#E .md.page .md-cjt[data-md=jour]{cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html body #E#E .md.page .md-cjt[data-md=jour] b{transition:transform .12s ease-out,background-color .12s}
html body #E#E .md.page .md-cjt[data-md=jour]:active b{transform:scale(.86);background-color:rgba(28,43,75,.1)}
html body #E#E .md.page .md-cjt.auj[data-md=jour]:active b{background-color:var(--n9-nuit,#1C2B4B)}
/* en Jour, la date en entier : le fond gris arrondi est sur la ligne (pas sur le texte : « Aujourd'hui, mercredi 31 décembre » doit tenir en 320 px) */
html body #E#E .md.page .md-cjt.long[data-md=jour]{border-radius:14px;transition:background-color .12s}
html body #E#E .md.page .md-cjt.long[data-md=jour] span{display:inline-block;max-width:100%;transition:transform .12s ease-out}
html body #E#E .md.page .md-cjt.long[data-md=jour]:active{background-color:rgba(28,43,75,.08)}
html body #E#E .md.page .md-cjt.long[data-md=jour]:active span{transform:scale(.96)}
/* la petite fenêtre « Fermer ce jour », posée sur la page (la page reste dessous, assombrie) ; monte et redescend par le même chemin */
/* mêmes mesures que la fenêtre du Planning (fond, petite barre, titre, croix à droite, boutons), relevées le 15/12 */
html body #E#E .md-fs{position:absolute;inset:0;z-index:30}
html body #E#E .md-fs-v{position:absolute;inset:0;background:rgba(246,238,236,.5);-webkit-backdrop-filter:blur(8px) saturate(1.15);backdrop-filter:blur(8px) saturate(1.15);opacity:0;transition:opacity .3s ease}
html body #E#E .md-fs-c{position:absolute;left:0;right:0;bottom:0;max-height:86%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;box-sizing:border-box;padding:12px 24px max(34px,calc(env(safe-area-inset-bottom,0px) + 24px));background:var(--fond-appli,#EEF3F8);color:var(--n9-nuit,#1C2B4B);font:16px Jost,sans-serif;text-align:left;border-radius:30px 30px 0 0;box-shadow:0 -12px 40px -16px rgba(80,30,40,.28);transform:translateY(105%);transition:transform .42s cubic-bezier(.32,.72,0,1)}
html body #E#E .md-fs-c{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
html body #E#E .md-fs-c::before{content:"";display:block;width:40px;height:4px;margin:0 auto 14px;border-radius:2px;background:rgba(30,28,27,.2)}
html body #E#E .md-fs.on .md-fs-v{opacity:1}
html body #E#E .md-fs.on .md-fs-c{transform:none}
html body #E#E .md-fs.out .md-fs-v{opacity:0}
html body #E#E .md-fs.out .md-fs-c{transform:translateY(105%);transition-duration:.34s}
html body #E#E .md-fs-c h3.fs-titre{margin:4px 0!important;padding:0 40px!important;font:650 17px/18.7px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--n9-nuit,#1C2B4B)!important;text-align:center!important;white-space:normal!important}
html body #E#E .md-fs-c .sous{margin:0 0 16px;font:13px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);text-align:center}
html body #E#E .md-fs-c .jc-note{margin:12px 2px 4px;font:12.5px/17.5px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);text-align:center}
html body #E#E .md-fs-c .btn{display:flex!important;align-items:center;justify-content:center;width:100%!important;height:48px!important;margin:12px 0 0!important;padding:0 18px!important;border:0!important;border-radius:14px!important;background:var(--v-acc,#2F4C7A)!important;color:#fff!important;font:15px Jost,sans-serif!important;letter-spacing:normal!important;text-transform:none!important;box-shadow:none!important;cursor:pointer;transition:transform .1s ease-out}
html body #E#E .md-fs-c .btn.clair{background:var(--n9-past,#E6F1FB)!important;color:var(--n9-nuit,#1C2B4B)!important}
html body #E#E .md-fs-c .btn+.btn{margin-top:8px!important}
html body #E#E .md-fs-c .btn:active{transform:scale(.97)}
html body #E#E .md-fs-c .btn:disabled{opacity:.55}
html body #E#E .md-fs-x{position:absolute;top:12px;right:16px;width:34px;height:34px;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#fff;color:var(--n9-nuit,#1C2B4B);font:20px/20px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out}
html body #E#E .md-fs-x:active{transform:scale(.9)}
html body #E#E .md-fs-c .md-fs-att{margin:8px 0 6px}
@media (prefers-reduced-motion:reduce){html body #E#E .md-fs-c{transition:none}html body #E#E .md-fs-v{transition:opacity .2s}}
@media (prefers-reduced-transparency:reduce){html body #E#E .md-fs-v{-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(238,243,248,.85)}}
@media (max-width:360px){html body #E#E .md-barre span{font-size:10px;letter-spacing:-.1px}}
/* ---------- D306 : le Planning qui se transforme sur place ---------- */
/* la page apparaît en fondu (0,2 s) PAR-DESSUS le Planning, à la même place (plus de page qui monte, plus de zoom depuis le rond) ; elle s'en va en fondu (0,18 s) */
html.v9 body #E#E.v9-md .feuille.md-page{box-shadow:none!important}
html.v9 body #E#E.v9-md.fe .feuille.md-page{transform:none!important;animation:md-fondu .2s ease-out backwards!important}
html.v9 body #E#E.v9-md:not(.fe) .feuille.md-page{transform:none!important;opacity:0!important;pointer-events:none!important;animation:none!important;transition:opacity .18s ease-in!important}
/* 25/12 (vidéo de Marie : « quand je glisse pour fermer, dans mon Planning je peux pas retourner en arrière ») : fermée avec « Aller à » ou « Prestation »
   ouvert, la liste devenait invisible mais gardait le doigt (pointer-events:auto) : elle bloquait la moitié du Planning. Page fermée = plus rien ne se touche dedans. */
html.v9 body #E#E#E.v9-md:not(.fe) .feuille.md-page *{pointer-events:none!important}
@keyframes md-fondu{from{opacity:0}}
/* le « + » et la flèche du Planning se cachent pendant le partage ; le rond « Partager mes dispos » reste (allumé, vitre-bas.js) */
html.v9 body #E#E#E#E#E.md-ouverte>:is(.v-fab,.jc-rond){opacity:0!important;pointer-events:none!important}
/* 16/12 (D306) : le Mois, dessiné comme le Mois du Planning (v9-planning.js) ; sous la date, les places libres en vert, ou « complet » */
html body #E#E :is(.md.page,.md.dep) .md-mo{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:auto;row-gap:4px;padding:0 0 8px;margin:6px -6px 0}
html body #E#E :is(.md.page,.md.dep) .md-mo>small{display:block;text-align:center;padding:10px 0 6px;font:500 13px/1 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html body #E#E :is(.md.page,.md.dep) .md-mo>button{height:60px;min-width:0;margin:0;padding:6px 0 0!important;border-top:.5px solid var(--n9-trait,rgba(31,43,64,.08))!important;border-radius:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;color:var(--n9-nuit,#1F2B40)!important;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
html body #E#E :is(.md.page,.md.dep) .md-mo>button:active{transform:scale(.9)}
html body #E#E :is(.md.page,.md.dep) .md-mo>button>b{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:500 17px/1 Jost,sans-serif;color:var(--n9-nuit,#1F2B40)}
html body #E#E :is(.md.page,.md.dep) .md-mo>button.md-hors>b{color:#C2C9D4}
html body #E#E :is(.md.page,.md.dep) .md-mo>button.gris:not(.md-hors)>b{color:#B4BDCA}
html body #E#E :is(.md.page,.md.dep) .md-mo>button.auj>b{background:var(--n9-nuit,#1C2B4B);color:#fff}
html body #E#E :is(.md.page,.md.dep) .md-mo>button>i{display:block;height:13px;font:600 11.5px/13px Jost,sans-serif;font-style:normal;font-variant-numeric:tabular-nums;white-space:nowrap}
html body #E#E :is(.md.page,.md.dep) .md-mo>button>i.md-mn{color:#2F7A52}
html body #E#E :is(.md.page,.md.dep) .md-mo>button.md-hors>i.md-mn{color:color-mix(in srgb,#2F7A52 55%,#fff)}
html body #E#E :is(.md.page,.md.dep) .md-mo>button>i.md-mc{font-weight:500;font-size:10px;color:#9AA4B5}
@media (max-width:350px){html body #E#E :is(.md.page,.md.dep) .md-mo{margin:6px -4px 0}html body #E#E :is(.md.page,.md.dep) .md-mo>button{height:54px}html body #E#E :is(.md.page,.md.dep) .md-mo>button>b{width:32px;height:32px;font-size:16px}}
@media (max-height:700px){html body #E#E :is(.md.page,.md.dep) .md-mo>button{height:50px;gap:2px}html body #E#E :is(.md.page,.md.dep) .md-mo>small{padding:6px 0 4px}}
/* 24/12 : tout petit iPhone (SE 1re génération) : le mois passait sous la barre, ses dernières places étaient cachées */
@media (max-height:600px){html body #E#E .md.page .md-mo{row-gap:0}html body #E#E .md.page .md-mo>button{height:42px;padding-top:2px!important;gap:0}html body #E#E .md.page .md-mo>button>b{width:26px;height:26px;font-size:15px}}
@media (prefers-reduced-motion:reduce){html body #E#E :is(.md.page,.md.dep) .md-mo>button{transition:none}}
/* 16/12 : la petite fenêtre « Déplacer » à 2 choix (deuxChoix) : le jour et l'heure dans une carte blanche, comme les réglages de l'iPhone */
@media (max-width:360px){html body #E#E#E#E .feuille .fc:has(>.dq)>h3{font-size:20px!important;white-space:nowrap;padding-left:0!important;padding-right:0!important;text-align:center}}
html body #E#E .feuille .dq-sous{margin-bottom:14px;line-height:1.45}
html body #E#E .feuille .dq{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 0 0 .5px rgba(28,43,75,.06)}
html body #E#E .feuille .dq-l{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:52px;padding:0 10px 0 16px;font-size:16px;color:var(--v-fonce,#1F2B40)}
html body #E#E .feuille .dq-l+.dq-l{border-top:.5px solid rgba(28,43,75,.1)}
html body #E#E .feuille .dq-chip{position:relative;display:flex;align-items:center;height:36px;padding:0 13px;border-radius:9px;background:rgba(118,118,128,.12);font-size:16px;font-variant-numeric:tabular-nums;white-space:nowrap;transition:background .15s,color .15s}
html body #E#E .feuille .dq-chip b{font-weight:400}
html body #E#E .feuille .dq.on .dq-chip{color:var(--v-acc,#2F4C7A)}
html body #E#E .feuille .dq-chip:active{background:rgba(118,118,128,.22)}
html body #E#E .feuille .dq-chip input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;border:0;padding:0;margin:0;-webkit-appearance:none;appearance:none}
html body #E#E .feuille .dq-ok{margin-top:14px}
/* 20/12 (Marie : « j'aime pas que jour et heure soient pas sur une ligne. Et enlève le « ou », ça sert à rien ») : UNE ligne « Quand », le jour et l'heure côte à côte
   (comme « Début » dans le Calendrier de l'iPhone) ; plus de « ou » entre les deux boutons */
html body #E#E .feuille .dq-2{display:flex;align-items:center;gap:6px;min-width:0}
html body #E#E .feuille .dq-ag{margin-top:10px}
html body #E#E .feuille .dq-ag{gap:8px}
html body #E#E .feuille .dq-ag svg{flex:none}
@media (prefers-reduced-motion:reduce){html body #E#E .feuille .dq-chip{transition:none}}
/* 16/12 (Marie : « quand on déplace quelqu'un, le carré de l'agenda, il est trop petit, il faut qu'il soit plus grand ») :
   « Déplacer » serré en haut et en bas, pour que l'agenda prenne presque tout l'écran :
   1re ligne « DÉPLACER Diane Bonnet », 2e la prestation en petit ; la ligne ‹ 17 – 19 décembre demain › sur une seule ligne ;
   « Nouvelle heure » et le bouton plus bas ; les heures grandissent jusqu'à 64 px (voir ajuste). */
html body #E#E .md.dep .md-tete{flex-direction:row;flex-wrap:wrap;justify-content:center;align-items:baseline;column-gap:8px;padding:6px 56px 0}
html body #E#E .md.dep .md-tete .md-pour{margin:0!important;font-size:15.5px;line-height:1.2}
html body #E#E .md.dep .md-presta{flex-basis:100%;margin-top:3px;padding:0 4px!important;font:500 12.5px/1.3 Jost,sans-serif!important;letter-spacing:.12em;color:var(--gris)!important}
html body #E#E .md.dep .md-st{padding:2px 4px 2px}
html body #E#E .md.dep .md-st div{display:flex;align-items:baseline;justify-content:center;gap:7px;min-width:0;white-space:nowrap}
html body #E#E .md.dep .md-st b{display:inline;font-size:16.5px}
html body #E#E .md.dep .md-st small{font-size:13px}
html body #E#E .md.dep .md-fl{width:38px;height:38px;flex:none}
html body #E#E .md.dep .md-liste{padding-bottom:6px}
html body #E#E .md.dep .md-bas{padding-top:8px;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 10px)}
html body #E#E .md.dep .md-quand{margin-bottom:8px}
html body #E#E .md.dep .md-chip{height:36px}
@media (max-width:360px){html body #E#E .md.dep .md-st b{font-size:15px}html body #E#E .md.dep .md-st small{font-size:12px}html body #E#E .md.dep .md-tete{padding:4px 50px 0}}
@media (max-height:640px){html body #E#E .md.dep .md-chip{height:32px}html body #E#E .md.dep .md-quand{margin-bottom:6px}html body #E#E .md.dep .md-dep{height:42px}}
/* 18/12 (Marie : « Partager mes dispos, l'écriture, il faut qu'on la mette en toute petite, et que ce soit plus grand le fait de pouvoir descendre :
   Semi renforcé, Toutes mes dispos… ») : le titre devient le petit titre centré d'une fenêtre d'iPhone (17 px, sur la ligne de la ×, comme
   « Fermer ce jour ») ; la prestation (le menu qui descend) prend la place du grand titre, comme « Décembre ⌄ » dans le Planning ; la période dessous, en gris. */
html body #E#E#E .md.page .md-tete{padding:0 22px}
html body #E#E#E .feuille .md.page h3.md-titre{align-self:center;height:40px;max-width:calc(100% - 92px);margin:0;overflow:hidden;text-overflow:ellipsis;font:650 clamp(15px,4.7vw,17px)/40px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.01em!important;text-align:center;white-space:nowrap}
html body #E#E#E .md.page .md-ligne{display:grid;grid-template-columns:minmax(0,1fr) auto;justify-items:start;align-items:center;column-gap:10px;row-gap:1px;margin:4px 0 8px}
html body #E#E#E .md.page .md-presta{grid-column:1/-1;max-width:100%;height:auto;min-height:40px;margin:0;font:700 min(27px,6.6vw)/1.2 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em;-webkit-tap-highlight-color:transparent;transition:opacity .12s}
html body #E#E#E .md.page .md-presta b{display:block;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}
html body #E#E#E .md.page .md-presta b::after{display:none}
html body #E#E#E .md.page .md-presta{cursor:default}
html body #E#E#E .md.page .md-choisi{grid-column:1;font-size:14.5px;line-height:20px;min-height:20px}
html body #E#E#E .md.page .md-noter{grid-column:2}
/* 25/12 : le mois en grand titre, et à droite sur la même ligne ce qui est choisi */
html body #E#E#E .md.page .md-ligne{grid-template-columns:minmax(0,1fr) auto;align-items:baseline;margin:4px 0 6px}
html body #E#E#E .md.page .md-mt{grid-column:1;grid-row:1;max-width:100%;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 min(27px,6.6vw)/40px LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit,#1C2B4B);font-variant-numeric:tabular-nums}
html body #E#E#E .md.page :is(.md-choisi,.md-noter){grid-column:2;grid-row:1}
html body #E#E#E .md.page .md-choisi:empty{display:none}
/* le bouton « Prestation » prend la largeur du nom choisi ; choisi = la pastille des onglets */
html body #E#E#E .md-barre button{flex:1 1 0;min-width:50px}html body #E#E#E .md-barre button[data-t="Tout enlever"]{min-width:61px}
html body #E#E#E .md-barre .md-b-presta{flex:0 1 auto;min-width:68px;padding:0 10px!important}
html body #E#E#E .md-barre .md-b-presta.choisie{background:var(--v-h2,#EAF4FD);color:var(--v-acc,#2F4C7A)}
html body #E#E#E .md-barre .md-b-presta.choisie span{font-weight:600}
@media (max-width:389px){html body #E#E#E .md-barre .md-b-presta{padding:0 4px!important}}
@media (max-width:360px){html body #E#E#E .md-barre button{min-width:48px}html body #E#E#E .md-barre button[data-t="Tout enlever"]{min-width:56px}html body #E#E#E .md-barre .md-b-presta{min-width:0;flex:0 1 auto;padding:0 6px!important}html body #E#E#E .md.page .md-mt{font-size:18px}html body #E#E#E .md.page .md-choisi{font-size:13px}}
@media (prefers-reduced-motion:reduce){html.v9 body #E#E.v9-md.fe .feuille.md-page{animation:none!important}html.v9 body #E#E.v9-md:not(.fe) .feuille.md-page{transition:none!important}}
/* 20/12 : la pause du jour dans Mes dispos (rayée à la couleur de l'appli, comme la pause du Planning), derrière les heures vert clair qui restent dessus */
#E .md-pzb{position:absolute;left:0;right:0;z-index:0;display:flex;align-items:flex-start;justify-content:center;border-radius:5px;box-sizing:border-box;
  background:repeating-linear-gradient(135deg,var(--rvc-r1,color-mix(in srgb,var(--v-acc,#2F4C7A) 10%,#fff)) 0 5px,var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 18%,#fff)) 5px 10px);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--v-acc,#2F4C7A) 30%,transparent);color:var(--v-acc,#2F4C7A);font:500 10.5px/1 Jost,sans-serif;padding-top:3px;
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;cursor:grab;transition:transform .24s cubic-bezier(.2,.9,.25,1),box-shadow .2s ease,scale .22s ease}
#E .md-pzb span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;padding:0 2px}
#E .md-cjc>.md-bl,#E .md-cjc>.md-pr{z-index:1}
#E .md-cjc>.md-bl.md-midi{left:4px;right:4px;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .md-pzb.tenu{z-index:5;cursor:grabbing;scale:1.04;transition:scale .22s cubic-bezier(.3,1.5,.5,1),box-shadow .22s ease;align-items:center;padding-top:0;font-weight:600;font-variant-numeric:tabular-nums;
  box-shadow:0 10px 22px -8px rgba(28,43,75,.45),0 0 0 1.5px var(--v-acc,#2F4C7A)}
#E .md-pzb.sur{opacity:.6}
/* 20/12 soir (Marie : « je trouve pas ça joli », « quand je vais dans Partager mes dispos, les pauses, elles s'affichaient pas ») : comme avant, la pause
   NE SE VOIT PAS (seules ses heures vert clair la montrent) ; elle n'apparaît, rayée, que tenue sous le doigt (.tenu). Essayé et laissé : un fond à peine plus foncé. */
#E .md-cjc>.md-bl.md-midi{left:2px;right:2px}
#E .md-pzb:not(.tenu){background:none;box-shadow:none}
#E .md-pzb:not(.tenu) span{display:none}
@media (prefers-reduced-motion:reduce){#E .md-pzb,#E .md-pzb.tenu{transition:none;scale:1}}
`;

  /* ---------- 20/12 : la pause se déplace ici aussi (Marie : « il faut que je puisse déplacer ma pause si j'ai besoin dans toutes mes dispos ») ----------
     Comme dans le Planning : rester appuyée 0,4 s sur la bande « Pause » (ou une heure vert clair) → elle se soulève (vibration), suit le doigt
     vers le haut ou le bas (freinée au-delà des horaires), ses heures suivent au quart d'heure, EN GRAND au-dessus du pouce (glisse-bulle.js) ;
     lâchée, elle va à la place libre la plus proche (PS.libres, aucune cliente dessous) et c'est gardé pour ce jour-là (PS.pose → son site, le Planning).
     Les heures libres se recalculent aussitôt. Un toucher court = choisir l'heure, comme avant ; bouger avant 0,4 s = changer de semaine. */
  { const TENIR = 400, BOUGE = 8, vd = k => { try { window.vibreDeplace && window.vibreDeplace(k); } catch (_) {} };
    const GI = i => { try { window.__glisseInfo && window.__glisseInfo(i); } catch (_) {} };
    const JRS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
    const aJ = (j, m) => { const x = new Date(j); x.setHours(0, 0, 0, 0); x.setMinutes(Math.round(m)); return x; };
    const caou = d => Math.sign(d) * (Math.abs(d) * 60 * .55) / (60 + .55 * Math.abs(d));
    let G = null, avale = 0;
    const lache = (e, annule) => { if (!G || (e && e.pointerId !== G.id)) return; clearTimeout(G.tm); const g = G; G = null; window.__mdPauseTenue = false;
      if (!g.on) return;
      if (e) { e.stopPropagation(); e.preventDefault(); } avale = glisse = Date.now(); GI(null);   /* glisse : le clic qui suit ne choisit pas l'heure (écouteur sur window, avant celui-ci) */
      g.b.classList.remove("tenu", "sur"); g.cache.forEach(x => { x.style.visibility = ""; });
      const remet = () => { g.b.style.transform = ""; g.b.innerHTML = "<span>Pause</span>"; };
      if (annule || !g.bouge || !g.V.length || g.s === g.a) { remet(); vd(g.bouge && !g.V.length ? "non" : "lache");
        if (g.bouge && !g.V.length && typeof dit === "function") dit("Pas d'autre place libre pour ta pause ce jour-là"); return; }
      g.b.style.transform = `translateY(${(g.s - g.a) / 60 * H}px)`;
      if (!PS.pose(g.j, g.s)) { vd("non"); remet(); return; }
      vd("pose"); if (typeof dit === "function") dit(`Ta pause : ${hh(g.s)} – ${hh(g.s + g.z)} ✓`);
      setTimeout(() => { if (!D || !D.occ) return; pose(D, D.occ); dessine(); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 240); };
    document.addEventListener("pointerdown", e => {
      if (!ouverte() || (e.pointerType === "mouse" && e.button)) return;
      const t = e.target.closest && e.target.closest(".fc .md .md-pzb, .fc .md .md-bl.md-midi:not(.md-hh)"); if (!t) return;
      const col = t.closest(".md-cjc"), b = col && col.querySelector(".md-pzb"); if (!b) return;
      if (G) lache(null, true);
      const j = new Date(+b.dataset.d), h = PS.hor(j), g = PS.regleJ(h, j); if (!g) return;
      const d0 = +j, R = (D.occ || []).filter(o => o[1] > d0 && o[0] < d0 + 864e5).map(o => [(o[0] - d0) / 6e4, (o[1] - d0) / 6e4]);
      const a = +b.dataset.a, z = +b.dataset.z;
      G = { b, col, j, id: e.pointerId, x0: e.clientX, y0: e.clientY, a, z, s: a, t: a, R, V: PS.libres(h, R, j), lo: Math.ceil(g.ouv / PS.quart) * PS.quart, hi: g.fer - z, on: false, bouge: false, vu: null, cache: [] };
      G.tm = setTimeout(() => { if (!G || G.b !== b || !b.isConnected) return; G.on = true; window.__mdPauseTenue = true;
        G.cache = [...col.querySelectorAll(".md-bl.md-midi:not(.md-hh)")]; G.cache.forEach(x => { x.style.visibility = "hidden"; });
        b.classList.add("tenu"); b.innerHTML = `<span>${hh(a)} – ${hh(a + z)}</span>`; vd("prend");
        GI({ el: b, deb: aJ(j, a), fin: aJ(j, a + z), x: G.x0, y: G.y0, nom: "Ta pause", ligne2: JRS[j.getDay()] + "\u00a0" + j.getDate() });
        try { b.setPointerCapture(G.id); } catch (x) {} }, TENIR);
    }, true);
    document.addEventListener("pointermove", e => {
      if (!G || e.pointerId !== G.id) return;
      const dy = e.clientY - G.y0, dx = e.clientX - G.x0;
      /* 24/12 (Marie : « j'arrive pas à swiper ma semaine ») : un doigt posé un instant sur la pause (qu'on ne voit pas) la prenait, la semaine ne bougeait plus.
         La pause ne va que de haut en bas : si le doigt part de côté, on la rend et c'est la semaine qui glisse. */
      if (G.on && !G.bouge && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy) * 1.2) { lache(null, true); return; }
      if (!G.on) { if (Math.hypot(e.clientX - G.x0, dy) > BOUGE) { clearTimeout(G.tm); G = null; } return; }
      e.preventDefault(); e.stopPropagation();
      if (!G.bouge && Math.abs(dy) < 4) return; G.bouge = true;
      let t = G.a + dy / H * 60;
      if (t < G.lo) t = G.lo + caou(t - G.lo); else if (t > G.hi) t = G.hi + caou(t - G.hi);
      G.t = t; G.b.style.transform = `translateY(${(t - G.a) / 60 * H}px)`;
      const q = Math.max(G.lo, Math.min(G.hi, Math.round(t / PS.quart) * PS.quart)), V = G.V;
      G.s = V.length ? V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]) : G.a;
      const r = PS.touche(q, G.z, G.R) && (D.occ || []).find(o => { const d0 = +G.j; return (o[0] - d0) / 6e4 < q + G.z && (o[1] - d0) / 6e4 > q; });
      const qui = r && r[2] ? (r[2].cliente_id ? String(nomRdv(r[2])).split(" ")[0] + " est là" : "Plus de place libre") : "";
      GI({ el: G.b, deb: aJ(G.j, q), fin: aJ(G.j, q + G.z), x: e.clientX, y: e.clientY, non: !!r, nom: "Ta pause", ligne2: qui || JRS[G.j.getDay()] + "\u00a0" + G.j.getDate() });
      if (q === G.vu) return; if (G.vu != null) vd(r ? "non" : "cran"); G.vu = q;
      G.b.classList.toggle("sur", !!r); G.b.innerHTML = `<span>${r ? esc(qui) : hh(q) + " – " + hh(q + G.z)}</span>`;
    }, { capture: true, passive: false });
    document.addEventListener("touchmove", e => { if (G && G.on && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
    document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest(".fc .md .md-pzb, .fc .md .md-bl.md-midi")) e.preventDefault(); }, true);
    document.addEventListener("pointerup", e => lache(e), true);
    document.addEventListener("pointercancel", e => lache(e, true), true);
    /* le « clic » qui suit le glissé ne choisit pas une heure */
    document.addEventListener("click", e => { if (Date.now() - avale < 450 && e.target.closest && e.target.closest(".fc .md .md-liste")) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  document.head.appendChild(st);
})();
