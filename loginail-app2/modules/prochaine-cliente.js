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
   Sur app.loginail.fr (navigateur) et dans une appli iPhone qui n'a pas l'outil : rien ne se passe. */
(function () {
  const NUIT = "#1C2B4B";
  const natif = () => { try { const c = window.Capacitor; return !!(c && c.isNativePlatform && c.isNativePlatform()); } catch (e) { return false; } };
  let OUTIL = null, ABSENT = false, DERNIER = null, OCCUPE = false;
  const outil = () => { if (OUTIL || ABSENT) return OUTIL; try { const c = window.Capacitor;
      OUTIL = (c.Plugins && c.Plugins.ProchaineCliente) || (c.registerPlugin && c.registerPlugin("ProchaineCliente")) || null; } catch (e) { OUTIL = null; }
    if (!OUTIL) ABSENT = true; return OUTIL; };
  const S_ = () => { try { return S; } catch (e) { return null; } };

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

  /* ---------- les rendez-vous de la journée (comme l'Accueil, accueil-parties.js) : clientes prévues, sans les annulées ni les finies ---------- */
  function journee(maint) {
    const s = S_(); if (!s) return [];
    const m = new Map(); (s.tous || []).forEach(r => m.set(r.id, r)); (s.rdv || []).forEach(r => m.set(r.id, r));
    const memeJ = d => d.getFullYear() === maint.getFullYear() && d.getMonth() === maint.getMonth() && d.getDate() === maint.getDate();
    return [...m.values()]
      .filter(r => r && r.cliente_id && r.statut === "prevu" && r.debut && r.fin && memeJ(new Date(r.debut)) && !(window.__estVerrou && window.__estVerrou(r)))
      .map(r => ({ debut: +new Date(r.debut), fin: +new Date(r.fin), r }))
      .filter(x => x.fin > x.debut)
      .sort((a, b) => a.debut - b.debut || a.fin - b.fin);
  }

  /* ---------- l'étape du moment, et celle d'après (heures en secondes depuis 1970) ---------- */
  function etapes(L, t, qui) {
    qui = qui || (x => cliente(x.r));
    const sec = ms => Math.round(ms / 1000);
    const E = (g, d, debut, fin) => ({ gauche: g ? qui(g) : null, droite: d ? qui(d) : null, debut: sec(debut), fin: sec(fin) });
    if (!L.length || t < L[0].debut) return null;                     /* avant la 1re cliente : rien */
    const i = L.findIndex(x => x.debut <= t && t < x.fin);
    if (i >= 0) {                                                      /* une cliente est au salon */
      const c = L[i], n = L[i + 1] || null, n2 = L[i + 2] || null;
      const ensuite = !n ? null : n.debut > c.fin ? E(null, n, c.fin, n.debut) : E(n, n2, n.debut, n.fin);
      return { maintenant: E(c, n, c.debut, c.fin), ensuite };
    }
    const k = L.findIndex(x => x.debut > t);
    if (k < 0) return null;                                            /* après la dernière : rien */
    const n = L[k], finPrec = Math.max(L[0].debut, ...L.slice(0, k).map(x => x.fin).filter(f => f <= t));
    return { maintenant: E(null, n, finPrec, n.debut), ensuite: E(n, L[k + 1] || null, n.debut, n.fin) };   /* pause */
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
      try {
        dit(texte); const z = document.querySelector(".toast.on");
        if (z) {   /* sur 2 lignes si besoin (le message habituel tient sur une ligne) */
          const av = z.getAttribute("style") || ""; z.style.whiteSpace = "normal"; z.style.textAlign = "center"; z.style.lineHeight = "1.3";
          clearTimeout(z._t); z._t = setTimeout(() => { z.classList.remove("on"); setTimeout(() => z.setAttribute("style", av), 400); }, 5000);
        }
      } catch (e) {}
    }, 2500);
  };
  const raison = err => String((err && (err.message || err.code)) || err || "inconnue").slice(0, 90);

  async function maj() {
    if (!natif() || ABSENT || OCCUPE) return;
    const P = outil(); if (!P) { dire("absent", "Carte de l'écran verrouillé : outil absent de l'appli"); return; }
    const s = S_(), e = s && s.user ? etapes(journee(new Date()), Date.now()) : null;
    const json = e ? JSON.stringify(e) : "";
    if (json === DERNIER) return;
    OCCUPE = true;
    try {
      if (e) {
        const r = await P.montrer({ json });
        const comment = String((r && r.comment) || "");
        if (/sactiv/i.test(comment)) dire("coupee", "Pour voir ta cliente sur l'écran verrouillé : Réglages › Loginail › Activités en direct");
        else if (r && r.montre === false) dire("refus", "Carte de l'écran verrouillé : " + (comment || "refusée"));
        else { const q = e.maintenant.gauche || e.maintenant.droite; dire("ok", (q ? q.nom : "Ta journée") + " est sur ton écran verrouillé"); }
      } else await P.arreter();
      DERNIER = json;
    } catch (err) {
      if (/UNIMPLEMENTED|not implemented|n'est pas/i.test(String((err && (err.code || err.message)) || err))) {
        ABSENT = true;   /* appli iPhone sans l'outil (dépôt d'avant) */
        dire("absent", "Carte de l'écran verrouillé : outil absent de l'appli");
      } else dire("erreur", "Carte de l'écran verrouillé refusée : " + raison(err));
    } finally { OCCUPE = false; }
  }

  const go = () => { maj(); };
  document.addEventListener("visibilitychange", go);   /* effacée en glissant : elle revient seulement à l'étape suivante (comme la maquette) */
  setInterval(() => { if (!document.hidden) go(); }, 30000);
  setTimeout(go, 1500); setTimeout(go, 6000);
  window.__prochaineCliente = { etapes, journee, cliente, maj };
})();
