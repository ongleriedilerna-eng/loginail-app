/* ===== 16/12 (D298, dessin validé par Marie le 15/12 au soir : « Parfait, ce que je vois, c'est impeccable ») =====
   « La prochaine cliente » sur l'écran verrouillé de l'iPhone et dans l'île (activité en direct d'Apple).
   UNE ligne : ● Julie M. / Pose gel · « encore » / 1 h 10 · Inès R. / Semi-permanent ●, dessous la barre bleu nuit 9 h 30 · 11 h.
   Pause entre deux clientes : « Pause » · « arrive dans » / 2 min · Inès. Dernière cliente : « Fin de journée » à droite.
   RIEN avant l'arrivée de la 1re cliente de la journée, et rien après la dernière.
   Le rond = la couleur de la prestation dans le Planning (couleurs-presta.js, D300) ; bleu nuit si l'appli ne la connaît pas.

   Ici : on calcule l'étape en cours (et celle d'après) à partir des rendez-vous du jour, et on l'envoie au petit outil
   ProchaineCliente de l'appli iPhone (loginail-iphone : natif/ProchaineClientePlugin.swift, dessin dans natif/ProchaineCliente).
   Le temps et la barre avancent SEULS sur l'iPhone. Quand l'étape finit sans que l'appli soit ouverte, l'iPhone montre
   tout seul l'étape d'après (« ensuite ») ; au-delà, il faut ouvrir l'appli (v1, sans serveur ; la suite par notification Apple
   est décrite dans docs/A-INTEGRER.md).
   21/12 (Marie : « ok … et le 2 ok créer le ») : la carte avance SEULE, appli fermée. Ici on « relie » l'iPhone : une ligne dans
   cartes_iphone (serveur/sql/84-carte-iphone.sql) avec les couleurs des prestations (comme le Planning), et sa clé donnée à
   l'outil, qui envoie lui-même ses adresses Apple à la fonction serveur « carte ». Le serveur refait ensuite le même calcul
   que etapes() ci-dessous, chaque minute, et met la carte à jour (ou l'allume à l'arrivée de la 1re cliente).
   Sur app.loginail.fr (navigateur) et dans une appli iPhone qui n'a pas l'outil : rien ne se passe. */
(function () {
  const NUIT = "#1C2B4B";
  const natif = () => { try { const c = window.Capacitor; return !!(c && c.isNativePlatform && c.isNativePlatform()); } catch (e) { return false; } };
  let OUTIL = null, ABSENT = false, DERNIER = null, OCCUPE = false, ENCORE = false;
  const outil = () => { if (OUTIL || ABSENT) return OUTIL; try { const c = window.Capacitor;
      OUTIL = (c.Plugins && c.Plugins.ProchaineCliente) || (c.registerPlugin && c.registerPlugin("ProchaineCliente")) || null; } catch (e) { OUTIL = null; }
    if (!OUTIL) ABSENT = true; return OUTIL; };
  const S_ = () => { try { return S; } catch (e) { return null; } };

  /* 23/12 (Marie : « activer ou désactiver le truc de l'écran verrouillé ») : Réglages › Mon appli › Écran verrouillé. Allumé au départ ; le choix est
     gardé dans CET iPhone (comme les notifications). Éteint : la carte s'en va tout de suite ET la ligne de cet iPhone est effacée du serveur
     (cartes_iphone), sinon il la rallumerait tout seul le lendemain. Pas de réseau à ce moment-là : on réessaie tant que ce n'est pas fait. */
  const COUPE = "pc-coupe";
  let NON = false; try { NON = localStorage.getItem(COUPE) === "1"; } catch (e) {}
  const coupe = () => NON;
  const dispo = () => natif() && !ABSENT;

  /* ---------- qui, quoi, quelle couleur ---------- */
  const initiale = n => { const t = String(n || "").trim(); return t ? t.charAt(0).toUpperCase() + "." : ""; };
  function cliente(r) {
    const s = S_(), c = r.clientes || (s && (s.clientes || []).find(x => x.id === r.cliente_id)) || {};
    const prenom = String(c.prenom || "").trim(), nom = String(c.nom || "").trim();
    const p = s && (s.prestations || []).find(x => x.id === r.prestation_id);
    let titre = ""; try { titre = typeof titreRdv === "function" ? titreRdv(r) : ""; } catch (e) {}
    titre = String(titre || r.titre || (r.prestations && r.prestations.nom) || (p && p.nom) || "").replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase());
    let couleur = NUIT;
    try { const CP = window.__couleursPresta, n = (p && p.nom) || r.titre;   /* comme le Planning (couleurs-presta.js, nomDe) */
      if (CP && CP.couleur && n && !document.documentElement.classList.contains("cp-sans-c")) couleur = CP.couleur(n) || NUIT; } catch (e) {}
    return { nom: prenom ? (nom ? prenom + " " + initiale(nom) : prenom) : (nom || "Ta cliente"), prenom: prenom || nom || "Cliente", presta: titre, couleur };
  }

  /* ---------- 24/12 : la vitre à la couleur de l'appli ----------
     Marie : « j'ai mis rose bonbon, par exemple, et que ce soit pas du rose bonbon, mais en mode vitre […] et que l'écriture elle soit rose foncé », puis
     « la numéro 1 » (vitre claire). fond = la vitre, encre = tout ce qui est écrit, trait = la ligne entre les deux heures ; calculés depuis --v-acc (la
     couleur choisie, vernis.js) : une couleur ajoutée un jour suit toute seule. L'encre est foncée jusqu'à se lire (4,5) même sur un fond d'écran tout noir.
     voile = 0,74 (0 = transparent, 1 = plein) : il part d'ici, donc il se règle sans nouveau dépôt. Maquette : maquettes/ecran-verrouille-couleur-2412. */
  const VOILE = .74;
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), hexa = c => "#" + c.map(v => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
  const tsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; if (!d) return [0, 0];
    return [60 * (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4), d / (1 - Math.abs(2 * l - 1))]; };
  const deTsl = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))); }; return [f(0), f(8), f(4)]; };
  const clarte = c => { const [r, g, b] = c.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const lisible = (a, b) => { const x = clarte(a), y = clarte(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  function teinte(acc) {
    acc = String(acc || getComputedStyle(document.documentElement).getPropertyValue("--v-acc")).trim();
    if (!/^#[0-9a-f]{6}$/i.test(acc) || acc.toUpperCase() === "#2F4C7A") return { fond: "#C8E6FC", encre: NUIT, trait: NUIT, voile: VOILE };   /* Ciel : le bleu ciel et le bleu nuit de Loginail */
    const [h, s] = tsl(rgb(acc)), fond = deTsl(h, s > .2 ? Math.min(.88, s * 1.25) : s, .87), pire = fond.map(v => v * VOILE);
    const fonce = (but, l) => { let c; do { c = deTsl(h, Math.min(s, .8), l); l -= .01; } while (l > .02 && lisible(c, pire) < but); return hexa(c); };
    return { fond: hexa(fond), encre: fonce(4.6, .27), trait: fonce(3, .5), voile: VOILE };
  }

  /* ---------- les rendez-vous de la journée (comme l'Accueil, accueil-parties.js) : sans les annulées ; passee = encaissée ou absente ---------- */
  function journee(maint) {
    const s = S_(); if (!s) return [];
    const m = new Map(); (s.tous || []).forEach(r => m.set(r.id, r)); (s.rdv || []).forEach(r => m.set(r.id, r));
    const memeJ = d => d.getFullYear() === maint.getFullYear() && d.getMonth() === maint.getMonth() && d.getDate() === maint.getDate();
    return [...m.values()]
      .filter(r => r && r.cliente_id && r.statut !== "annule" && r.debut && r.fin && memeJ(new Date(r.debut)) && !(window.__estVerrou && window.__estVerrou(r)))
      .map(r => ({ debut: +new Date(r.debut), fin: +new Date(r.fin), r, passee: r.statut !== "prevu" }))
      .filter(x => x.fin > x.debut)
      .sort((a, b) => a.debut - b.debut || a.fin - b.fin);
  }

  /* ---------- 22/12 : les pauses qu'elle a posées et les créneaux bloqués du jour (les blocs « Fermé » ne ferment que le site : ignorés) ---------- */
  function trous(maint) {
    const s = S_(); if (!s) return [];
    const m = new Map(); (s.tous || []).forEach(r => m.set(r.id, r)); (s.rdv || []).forEach(r => m.set(r.id, r));
    const y = maint.getFullYear(), mo = maint.getMonth(), j = maint.getDate(), T = [];
    m.forEach(r => { if (!r || r.cliente_id || r.statut === "annule" || !r.debut || !r.fin || /^(Fermé|🔒)/.test(r.titre || "")) return;
      if (new Date(r.debut).toDateString() === maint.toDateString()) T.push({ debut: +new Date(r.debut), fin: +new Date(r.fin), mot: /pause/i.test(r.titre || "") ? "Pause" : "Bloqué" }); });
    try { const PS = window.PS, o = PS && PS.jourP(maint), g = PS && PS.regle(PS.hor(maint)), z = o && !o.non ? o.z || (g && g.z) : 0;
      if (z) T.push({ debut: +new Date(y, mo, j, 0, o.s), fin: +new Date(y, mo, j, 0, o.s + z), mot: "Pause" }); } catch (e) {}
    return T;
  }

  /* ---------- l'étape du moment, et celle d'après (heures en secondes depuis 1970) ---------- */
  /* 22/12 (Marie : une cliente de 12 h 30 à 14 h, sa pause, puis Anna à 16 h 45 : « ça m'a mis que ma prochaine cliente arrivait à 14 h »,
     « j'ai l'impression que je n'ai pas de pause », puis « quand elle a pas activé sa pause, le créneau il sera vide, donc qu'est-ce qu'on met ? ») :
     à droite, au-dessus de l'heure de FIN de l'étape, la carte dit ce qui commence à cette heure-là :
     · une cliente collée → « Anna D. / Semi-permanent » ;  · une pause qu'ELLE a posée → « Pause / puis Anna » ;
     · un créneau bloqué → « Bloqué / puis Anna » (jamais sa note : l'écran verrouillé se voit) ;  · rien de prévu → « Anna D. / à 16 h 45 ».
     Et une fois la cliente partie : « Pause » (carte calme) ou « Libre, encore ». T = trous(…), les pauses et créneaux bloqués du jour.
     « Je ferme le midi » ne compte pas : c'est pour le site seulement (D312). Le même calcul est dans la fonction serveur « carte ». */
  function etapes(L, t, qui, T) {
    qui = qui || (x => cliente(x.r));
    const sec = ms => Math.round(ms / 1000), GRIS = "#C5CCD8", COURT = 15 * 6e4;
    const heure = ms => { const [h, m] = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(ms)).split(":");
      return Number(h) + " h" + (m === "00" ? "" : " " + m); };
    const mot = (nom, presta) => ({ nom, prenom: nom, presta, couleur: GRIS });
    const puis = x => { const q = qui(x); return "puis " + (q.nom === "Ta cliente" ? "ta cliente" : q.prenom); };
    /* le temps entre deux clientes, coupé en morceaux « Pause », « Bloqué » et « Libre » ; un petit bout libre (moins de 15 min) collé à une pause en fait partie */
    const morceaux = (a, b) => {
      const M = []; let c = a;
      (T || []).slice().sort((x, y) => x.debut - y.debut).forEach(x => {
        let d = Math.max(x.debut, c); const f = Math.min(x.fin, b); if (f - d < 5 * 6e4) return;
        if (d - c >= COURT) M.push({ mot: "Libre", debut: c, fin: d }); else d = c;
        M.push({ mot: x.mot, debut: d, fin: f }); c = f; });
      if (!M.length || b - c >= COURT) M.push({ mot: "Libre", debut: c, fin: b }); else M[M.length - 1].fin = b;
      return M; };
    /* à droite de la carte : ce qui commence quand l'étape finit. m = le morceau, n = la cliente suivante */
    const annonce = (m, n) => m.mot === "Libre" ? Object.assign({}, qui(n), { presta: "à " + heure(n.debut) }) : mot(m.mot, puis(n));
    const E = (gauche, droite, debut, fin) => ({ gauche, droite, debut: sec(debut), fin: sec(fin) });
    /* 22/12 : une cliente encaissée (« C'est fini ») ou absente n'est plus au salon, mais la journée a commencé : la carte reste allumée */
    const A = L.filter(x => !x.passee);
    const etat = t => {
      if (!L.length || t < L[0].debut) return null;                   /* avant la 1re cliente : rien */
      const i = A.findIndex(x => x.debut <= t && t < x.fin);
      if (i >= 0) {                                                    /* une cliente est au salon */
        const c = A[i], n = A[i + 1] || null;
        return E(qui(c), !n ? null : n.debut > c.fin ? annonce(morceaux(c.fin, n.debut)[0], n) : qui(n), c.debut, c.fin);
      }
      const k = A.findIndex(x => x.debut > t);
      if (k < 0) return null;                                          /* après la dernière : rien */
      const n = A[k], av = L.filter(x => x.debut <= t), a = Math.max(...av.map(x => x.fin));
      /* encaissée avant l'heure et la suivante collée : pas de trou à montrer, on part du début de celle qui est finie */
      const M = morceaux(a < n.debut ? a : av[av.length - 1].debut, n.debut);
      const j = M.findIndex(x => t < x.fin), m = M[j], s = M[j + 1];
      /* sa pause (Marie, 22/12 : « il faut vraiment qu'elle souffle ») : pause: true = la carte calme, « Pause » en grand et « Anna arrive à
         16 h 45 », sans compte à rebours (dessin de l'iPhone, prochain dépôt) ; d'ici là l'iPhone écrit « Pause, encore 2h 40min, Anna » */
      /* 23/12 (Marie : « 10 min avant… pause, et puis l'heure, et puis la cliente ») : les 10 dernières minutes avant la cliente,
         la carte redevient « Pause · encore 10min · Anna D. » : elle sait qu'il faut se remettre en place */
      if (m.mot === "Pause") { const p = E(mot("Pause", ""), qui(n), m.debut, n.debut); return t < n.debut - 10 * 6e4 ? Object.assign(p, { pause: true }) : p; }
      return E(mot(m.mot, ""), s ? annonce(s, n) : qui(n), m.debut, m.fin);
    };
    const maintenant = etat(t);
    return maintenant && { maintenant, ensuite: etat(maintenant.fin * 1000) };
  }

  /* ---------- envoyer à l'iPhone (seulement quand ça change) ---------- */
  /* 19/12 (Marie : « pas de carte » sur son iPhone, version 131) : l'appli DIT ce qui s'est passé, une fois par jour et par cas,
     dans le petit message du bas : allumée (« Julie M. est sur ton écran verrouillé »), coupée dans Réglages, ou refusée (et pourquoi).
     Sans ce message pendant une cliente : l'appli n'a pas vu de cliente au salon. */
  const dire = (cle, texte) => {
    try {
      const k = "pc-dit-" + cle, j = new Date().toDateString();
      if (localStorage.getItem(k) === j) return;
      localStorage.setItem(k, j);
    } catch (e) {}
    /* un peu après (l'écran d'ouverture est parti), et 5 s à l'écran pour avoir le temps de lire */
    setTimeout(() => {
      if (NON) return;   /* 23/12 : éteint entre-temps */
      try {
        dit(texte); const z = document.querySelector(".toast.on");
        if (z) {   /* sur 2 lignes si besoin (le message habituel tient sur une ligne) */
          const av = z.getAttribute("style") || ""; z.style.whiteSpace = "normal"; z.style.textAlign = "center"; z.style.lineHeight = "1.3";
          clearTimeout(z._t); z._t = setTimeout(() => { z.classList.remove("on"); setTimeout(() => z.setAttribute("style", av), 400); }, 5000);
        }
      } catch (e) {}
    }, 2500);
  };
  /* 23/12 (Marie : « ça m'a mis comme quoi la carte, je sais pas quoi, c'était verrouillé ») : la 154 a été fabriquée SANS la carte, et l'appli l'annonçait
     avec des mots techniques. Une panne ne s'affiche plus jamais à la prothésiste : seulement dans le journal. */
  const muet = t => { try { console.warn("Carte de l'écran verrouillé :", t); } catch (e) {} };
  const raison = err => String((err && (err.message || err.code)) || err || "inconnue").slice(0, 90);

  async function maj() {
    if (OCCUPE) { ENCORE = true; return; }
    if (!natif() || ABSENT) return;
    const P = outil(); if (!P) return;
    const s = S_(), e = s && s.user && !NON ? etapes(journee(new Date()), Date.now(), null, trous(new Date())) : null;
    if (e) e.teinte = teinte();
    const json = e ? JSON.stringify(e) : "";
    if (json === DERNIER) return;
    OCCUPE = true;
    try {
      if (e) {
        const r = await P.montrer({ json });
        const comment = String((r && r.comment) || "");
        if (/sactiv/i.test(comment)) dire("coupee", "Pour voir ta cliente sur l'écran verrouillé : Réglages › Loginail › Activités en direct");
        else if (r && r.montre === false) muet(comment || "refusée");
        else { const q = [e.maintenant.gauche, e.maintenant.droite].find(x => x && !/^(Pause|Libre|Bloqué)$/.test(x.nom)); dire("ok", (q ? q.nom : "Ta journée") + " est sur ton écran verrouillé"); }
      } else await P.arreter();
      DERNIER = json;
    } catch (err) {
      if (/UNIMPLEMENTED|not implemented|n'est pas/i.test(String((err && (err.code || err.message)) || err))) {
        ABSENT = true;   /* appli iPhone sans l'outil (dépôt d'avant) */
      } else muet("refusée : " + raison(err));
    } finally { OCCUPE = false; if (ENCORE) { ENCORE = false; maj(); } }   /* le choix a pu changer pendant l'envoi */
  }

  /* ---------- 21/12 : relier cet iPhone au serveur (une fois par ouverture, et quand les couleurs changent) ---------- */
  const FONCTION = "https://scfhaombuptmrlkdhcsl.supabase.co/functions/v1/carte";
  const PUBLIQUE = "sb_publishable_lYx1ZH0k3EFrUhZ3v0W8gw_yhGPOhbq";   /* la clé publique de l'appli (déjà dans app2.js), pas un secret */
  let RELIE = "", RELIE_EN_COURS = false;
  const platN = t => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  function couleurs() {   /* comme le Planning : « Une couleur par prestation » éteint = tout en bleu nuit */
    const s = S_(), CP = window.__couleursPresta, o = { sans: document.documentElement.classList.contains("cp-sans-c"), n: {}, r: {}, t: teinte() };   /* t : la vitre, que le serveur renvoie avec chaque étape */
   
    if (!s || !CP || !CP.couleur || o.sans) return o;
    try { (s.prestations || []).forEach(p => { if (p && p.nom) o.n[platN(p.nom)] = CP.couleur(p.nom); }); } catch (e) {}
    try { const t0 = Date.now() - 864e5, t1 = Date.now() + 8 * 864e5;   /* les rendez-vous d'hier à dans 8 jours */
      [...(s.tous || []), ...(s.rdv || [])].forEach(r => { const d = r && r.debut ? +new Date(r.debut) : 0;
        if (r && r.id && r.cliente_id && d > t0 && d < t1) { const c = cliente(r).couleur; if (c && c !== NUIT) o.r[r.id] = c; } }); } catch (e) {}
    return o;
  }
  async function relie() {
    if (NON) return delie();
    const s = S_(); if (RELIE_EN_COURS || !s || !s.user || typeof sb === "undefined" || ABSENT) return;
    const P = outil(); if (!P) return;
    const c = couleurs(), cj = JSON.stringify(c), k = "pc-cle-" + s.user.id;
    if (RELIE === cj) return;
    RELIE_EN_COURS = true;
    try {
      let cle = ""; try { cle = localStorage.getItem(k) || ""; } catch (e) {}
      if (cle) {
        const { data, error } = await sb.from("cartes_iphone").update({ couleurs: c, vu_le: new Date().toISOString() }).eq("id", cle).select("id");
        if (error) throw error;
        if (!data || !data.length) cle = "";   /* ligne effacée (ou autre compte) : on en refait une */
      }
      if (!cle) {
        const { data, error } = await sb.from("cartes_iphone").insert({ pro_id: s.user.id, couleurs: c }).select("id").single();
        if (error) throw error;
        cle = data.id; try { localStorage.setItem(k, cle); } catch (e) {}
      }
      await P.relier({ cle, adresse: FONCTION, apikey: PUBLIQUE });
      RELIE = cj;
    } catch (err) {
      /* appli iPhone d'avant (outil sans « relier ») ou table pas encore créée : la carte marche comme avant, appli ouverte */
      if (/UNIMPLEMENTED|not implemented/i.test(String((err && (err.code || err.message)) || err))) RELIE = cj;
    } finally { RELIE_EN_COURS = false; if (NON) delie(); }
  }
  /* 23/12 : l'inverse, quand elle éteint : la ligne de cet iPhone s'en va du serveur ; la clé n'est oubliée qu'une fois la ligne effacée */
  async function delie() {
    const s = S_(); if (RELIE_EN_COURS || !s || !s.user || typeof sb === "undefined") return;
    const k = "pc-cle-" + s.user.id; let cle = ""; try { cle = localStorage.getItem(k) || ""; } catch (e) {}
    if (!cle) { RELIE = ""; return; }
    RELIE_EN_COURS = true;
    try {
      const { error } = await sb.from("cartes_iphone").delete().eq("id", cle);
      if (!error) { RELIE = ""; try { localStorage.removeItem(k); } catch (e) {} }
    } catch (e) {} finally { RELIE_EN_COURS = false; if (!NON) relie(); }
  }
  /* l'outil de la carte est-il vraiment dans cette appli iPhone ? (carte-proposee.js) */
  async function presente() { if (!natif() || ABSENT || !outil()) return false; try { await outil().etat(); return true; } catch (e) { return false; } }
  async function regle(on, mot) {
    NON = !on; try { on ? localStorage.removeItem(COUPE) : localStorage.setItem(COUPE, "1"); } catch (e) {}
    DERNIER = null; maj(); relie();
    if (!on) return dit(mot || "Plus rien sur ton écran verrouillé");
    /* coupé dans l'iPhone lui-même : l'appli ne peut pas le rallumer à sa place, elle dit où aller */
    let possible = true; try { const r = await outil().etat(); possible = !(r && r.possible === false); } catch (e) {}
    dit(possible ? "C’est activé ✓" : "Active aussi « Activités en direct » dans Réglages › Loginail");
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('[data-pc="ecran"]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const on = NON; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); regle(on);
    try { rendu(); } catch (x) {}   /* la ligne derrière passe à « Oui » ou « Non » */
  }, true);

  const go = () => { maj(); if (natif()) relie(); };
  document.addEventListener("visibilitychange", go);   /* effacée en glissant : elle revient seulement à l'étape suivante (comme la maquette) */
  setInterval(() => { if (!document.hidden) go(); }, 30000);
  setTimeout(go, 1500); setTimeout(go, 6000);
  /* 24/12 : elle change la couleur de son appli : la carte suit, une seule fois, 1,2 s après la dernière couleur touchée (elle en essaie plusieurs) */
  let ACC = null, ACC_T = 0; const acc = () => document.documentElement.style.getPropertyValue("--v-acc").trim(); ACC = acc();
  new MutationObserver(() => { const a = acc(); if (a === ACC) return; ACC = a; clearTimeout(ACC_T); ACC_T = setTimeout(go, 1200); }).observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
  window.__prochaineCliente = { teinte, etapes, journee, trous, cliente, maj, relie, couleurs, coupe, dispo, presente, regle };
})();
