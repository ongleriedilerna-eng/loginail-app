/* ===== 25/11 (D123) : l'abonnement Loginail se prend DANS l'appli iPhone, payé par Apple. Pas payé = pas d'accès. =====
   · Dans l'appli iPhone : écran « Ton 1er mois est offert » → achat Apple (outil @capgo/native-purchases, dépôt loginail-iphone) ;
     le reçu signé par Apple part au serveur (fonction apple-abonnement) qui le vérifie et ouvre le compte.
     « Restaurer mes achats » (obligatoire pour Apple), « Gérer mon abonnement » (réglages Apple), reçus renvoyés en silence
     à l'ouverture si le compte paraît fermé (renouvellement que le serveur n'aurait pas encore reçu).
   · Sur app.loginail.fr (ordinateur, Safari) : on ne vend RIEN (règle Apple) ; on dit d'ouvrir l'appli iPhone.
   · Au retour dans l'appli (plus de 30 min après) : on revérifie ; un abonnement arrêté en cours de route ferme l'accès.
   Le serveur bloque aussi l'ajout et la modification des données (serveur/sql/43-abonnement-apple.sql). */
(function () {
  const PRODUIT = "fr.loginail.abonnement.mensuel";   /* le même nom dans App Store Connect et dans la fonction apple-abonnement */
  const PRIX = "49,99 €";
  const CGU_APPLE = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
  const NP = () => { try { return window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.NativePurchases || null; } catch (e) { return null; } };
  const A = { ligne: null, produit: null, verifie: 0, occupe: false };

  const st = document.createElement("style");
  st.textContent = `#E .abt{text-align:left;padding-bottom:40px}
#E .abt .marque{text-align:center}
#E .abt h1{margin-top:18px}
#E .abt-pts{margin:16px 0 20px;padding:4px 16px;border-radius:20px;background:#fff}
#E .abt-pts div{display:flex;gap:10px;align-items:baseline;padding:10px 0;border-bottom:1px solid #F1ECE7;font-size:14.5px;line-height:1.35}
#E .abt-pts div:last-child{border:0}#E .abt-pts i{font-style:normal;color:var(--v-acc,#B5475E)}
#E .abt-prix{margin:12px 2px 0;font-size:12.5px;line-height:1.55;color:var(--v-doux,#6B625C)}
#E .abt-prix b{font-weight:500;color:var(--v-fonce,#1E1C1B)}
#E .abt-liens{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin-top:16px;font-size:12px;opacity:.75}
#E .abt-liens a{text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .abt .lien-t{display:block;margin:14px auto 0}
#E .abt .btn[disabled]{opacity:.6}`;
  document.head.appendChild(st);

  const date = iso => { try { return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); } catch (e) { return ""; } };
  async function lisLigne() { try { const { data } = await sb.from("abonnements").select("statut,periode_fin,essai_fin,arret_prevu,offert,apple_original_id").maybeSingle(); A.ligne = data || null; } catch (e) {} return A.ligne; }
  async function actif() { const { data, error } = await sb.rpc("compte_actif"); if (error) throw error; A.verifie = Date.now(); return data === true; }

  /* envoie au serveur les reçus Apple ; renvoie la réponse ({ actif, statut } ou { erreur, code }) */
  async function envoie(jws) {
    jws = (jws || []).filter(Boolean); if (!jws.length) return { actif: false, aucun: true };
    const { data, error } = await sb.functions.invoke("apple-abonnement", { body: { jws } });
    if (error) { let c = null; try { c = await error.context.json(); } catch (e) {} if (c && c.code) return c; throw error; }
    return data || {};
  }
  async function recusDeLiPhone() {
    const np = NP(); if (!np) return [];
    try { const { purchases } = await np.getPurchases(); return (purchases || []).filter(p => /^fr\.loginail\.abonnement\./.test(p.productIdentifier || "") && p.jwsRepresentation).map(p => p.jwsRepresentation); } catch (e) { console.error(e); return []; }
  }
  /* sans rien demander : les reçus déjà dans l'iPhone (renouvellement, réinstallation) */
  async function synchroSilencieuse() { const j = await recusDeLiPhone(); if (!j.length) return false; try { const r = await envoie(j); return !!r.actif; } catch (e) { console.error(e); return false; } }

  /* utilisée par demarre() : vrai = on ferme l'appli et on montre l'écran d'abonnement */
  /* 28/11 (Marie : « il faut qu'elles puissent avoir accès à l'application, même si elles n'ont pas encore payé ») : GRATUIT.
     Pas payé = l'appli est ouverte (agenda, clientes, caisse, son site en brouillon) ; ce qui part chez les clientes
     (site en ligne, réservations, SMS) demande l'abonnement. ?avant = l'ancienne règle « pas payé = pas d'accès ». */
  const LIBRE = !/[?&]avant/.test(location.search);
  async function bloque() {
    if (window.SB_DEMO) return false;
    try {
      const ligne = lisLigne();   /* 15/12 : lue EN MÊME TEMPS que le contrôle (avant : après lui = une attente de plus à l'ouverture) */
      if (await actif()) { A.paye = true; return false; }
      /* 15/12 (Marie, vidéo : « c'est encore trop long ») : sur l'iPhone, quand le serveur ne la voit pas abonnée, l'appli demandait d'abord
         à Apple ses achats, puis les envoyait au serveur, puis redemandait : 3 attentes AVANT de charger son agenda, à CHAQUE ouverture
         (le logo restait ≈ 3 s). L'appli est gratuite (LIBRE) : rien n'est fermé en attendant. Ce contrôle se fait maintenant DERRIÈRE,
         l'appli déjà affichée ; s'il trouve un abonnement, tout se met à jour. Juste après la création du compte (1re ouverture), on attend comme avant. */
      if (LIBRE && NP() && !(window.__po && window.__po.justeApresCompte && window.__po.justeApresCompte())) {
        A.paye = false; const qui = S.user && S.user.id;
        synchroSilencieuse().then(async ok => { if (!ok || !(await actif()) || !S.user || S.user.id !== qui) return; A.paye = true; await lisLigne();
          if (S.pret) try { rendu(); } catch (e) {} }).catch(e => console.error(e));
        await ligne; return false; }
      if (NP() && await synchroSilencieuse() && await actif()) { A.paye = true; lisLigne(); return false; }
      if (NP()) await lisLigne(); else await ligne;   /* sans iPhone (Safari) : la ligne lue au début suffit (rien n'a pu la changer) */
      A.paye = false;
      if (LIBRE) return !!(window.__po && await window.__po.aCreer());   /* seulement juste après le compte : « Colle ton lien » */
      return true;
    } catch (e) { console.error(e); return false; }   /* serveur injoignable : on n'enferme personne dehors (le serveur bloque déjà les écritures) */
  }

  async function chargeProduit() {
    const np = NP(); if (!np || A.produit) return A.produit;
    try { const { products } = await np.getProducts({ productIdentifiers: [PRODUIT], productType: "subs" }); A.produit = (products || [])[0] || null; } catch (e) { console.error(e); }
    return A.produit;
  }

  function ecran(opt) {
    S.bloque = true; opt = opt || {};
    const np = NP() || (opt.simule ? {} : null), l = A.ligne || {}, deja = !!(l.apple_original_id || ["arrete", "impaye"].includes(l.statut));
    const prix = (A.produit && A.produit.priceString) || PRIX, offre = !deja;   /* 03/12 (D208) : 7 jours gratuits pour un 1er abonnement (offre de lancement Apple) ; remplace D154 */
    const feuille = '<div class="voile" data-a="fermer"></div><div class="feuille"><div class="poig"></div><div class="fc"></div></div><div class="toast"></div>';
    const bas = `<button class="lien-t" data-a="export">Télécharger mes données</button><button class="lien-t" data-a="suppr">Supprimer mon compte</button><button class="lien-t" data-a="deco">Se déconnecter</button>`;
    /* 27/11 · D128 (Marie : « ok top ») : la 1re fois, c'est la dernière étape de la création de son site : « Mets ton site en ligne »
       (maquette premiere-ouverture.html, étape 6). « Plus tard » = son site reste un brouillon, l'appli reste fermée (modules/premiere-ouverture.js). */
    if (!deja && l.statut !== "impaye") {
      /* « Voir l'appli d'abord » (Marie, 27/11) : pas encore de site → « Ton 1er mois offert », puis l'appli */
      const sansSite = !!(window.__po && !window.__po.brouillon() && window.__po.lis().voir);
      const prog = `<div class="po-prog">${[1, 2, 3, 4, 5].map(() => '<i class="on"></i>').join("")}</div>`;
      const T = !/[?&]avant/.test(location.search);   /* version de la table (27/11) : même titre nacré et même bouton que les autres écrans */
      E.innerHTML = `<div class="po po-abo abt${T ? " po-aboT" : ""}">${T ? "" : prog}<h2${T ? ' class="po-n"' : ""} style="margin-top:22px">${sansSite ? "Découvre<br><em>ton appli.</em>" : "Mets ton site<br><em>en ligne</em>"}</h2>
        <div class="po-prix"><b>${offre ? "7 jours gratuits" : esc(prix) + " par mois"}</b><span>${offre ? "puis " + esc(prix) + " par mois · " : ""}sans engagement</span></div>
        ${!/[?&]avant/.test(location.search) && offre ? `<div class="po-frise"><div><b>Aujourd’hui</b>Tout est ouvert : ton site, ton Planning, tes clientes.</div><div><b>Dans 5 jours</b>Tu peux arrêter en 2 touches dans les réglages de ton iPhone.</div><div><b>Dans 7 jours</b>${esc(prix)} par mois, sauf si tu arrêtes avant. Sans engagement.</div></div>`
          : `<div class="po-inclus"><i>·</i>Ton site en ligne, vu par tes clientes<br><i>·</i>Tes réservations 24 h/24<br><i>·</i>Tes rappels SMS illimités</div><p class="po-gratuits" style="margin:12px 0 0;font-size:13.5px;color:#5F5751;text-align:center">Le prix d’une pose. Le Planning, tes clientes et ta caisse restent gratuits.</p>`}
        <div class="po-bas">${np ? `<button class="po-btn${T ? " nacre" : ""}" data-a="abo-acheter">${offre ? "Essayer 7 jours gratuits" : "M’abonner · " + esc(prix) + " par mois"}</button>
          <div class="po-legal">${offre ? `Gratuit pendant 7 jours, puis ${esc(prix)} par mois. ` : ""}L’abonnement se renouvelle tout seul chaque mois, sauf si tu l’arrêtes au moins 24 h avant la fin de la période en cours, dans Réglages › ton nom › Abonnements. Le paiement est prélevé sur ton compte Apple.<br><a data-a="abo-cgu">Conditions d’utilisation</a> · <a data-a="lien2">Confidentialité</a></div>
          <button class="po-lien" data-a="abo-restaurer">Restaurer mes achats</button>`
          : `<div class="po-legal" style="font-size:13px;color:#4F4643">L’abonnement se prend dans l’appli Loginail sur ton iPhone. Ouvre-la, connecte-toi avec <b>${esc(S.user.email)}</b> : ton site t’y attend.</div>
          <button class="po-btn" data-a="reessayer" style="margin-top:14px">C’est fait, réessayer</button>`}
          ${sansSite ? `<button class="po-lien" data-po="pas-maintenant">Pas maintenant</button>` : `<button class="po-lien" data-po="plustard">Plus tard (ton site reste un brouillon)</button>`}</div></div>${feuille}`;
      if (np && !opt.simule && !A.produit) chargeProduit().then(p => { if (p && E.querySelector(".po-abo")) ecran(); });
      return;
    }
    if (!np) {   /* navigateur : on ne vend rien ici */
      E.innerHTML = `<div class="vue on"><div class="cx abt"><div class="marque">LOGINAIL</div>
        <h1>${deja ? "Ton abonnement est arrêté." : "Ton compte n’est pas encore actif."}</h1>
        <p>L’abonnement se prend dans l’appli Loginail sur ton iPhone. Ouvre-la, connecte-toi avec <b>${esc(S.user.email)}</b>, puis reviens ici : tout sera là.</p>
        <button class="btn" data-a="reessayer">C’est fait, réessayer</button>${bas}</div></div>${feuille}`;
      return;
    }
    const impaye = l.statut === "impaye";
    E.innerHTML = `<div class="vue on"><div class="cx abt"><div class="marque">LOGINAIL</div>
      <h1>${impaye ? "Ton paiement n’est pas passé." : deja ? "Ton abonnement est arrêté." : "Mets ton site en ligne."}</h1>
      <p>${impaye ? "Apple n’a pas réussi à prélever ton abonnement. Vérifie ton moyen de paiement : tout revient dès que c’est réglé." : deja ? "Reprends quand tu veux : ton site, ton Planning et tes clientes t’attendent." : "Ton site, ton Planning, tes clientes et tes rappels SMS, au même endroit. Rien à écrire."}</p>
      <div class="abt-pts"><div><i>·</i>Sans engagement : tu arrêtes quand tu veux</div><div><i>·</i>0 % de commission sur tes rendez-vous</div><div><i>·</i>Paiement simple par ton compte Apple</div></div>
      ${impaye ? `<button class="btn" data-a="abo-gerer">Vérifier mon paiement</button>` : `<button class="btn" data-a="abo-acheter">${offre ? "Commencer mes 7 jours gratuits" : "Me réabonner · " + esc(prix) + " par mois"}</button>`}
      <div class="abt-prix">${offre ? `<b>Gratuit pendant 7 jours, puis ${esc(prix)} par mois.</b> ` : `<b>${esc(prix)} par mois.</b> `}L’abonnement se renouvelle tout seul chaque mois, sauf si tu l’arrêtes au moins 24 h avant la fin de la période en cours, dans Réglages › ton nom › Abonnements. Le paiement est prélevé sur ton compte Apple.</div>
      <button class="lien-t" data-a="abo-restaurer">Restaurer mes achats</button>
      ${bas}
      <div class="abt-liens"><a data-a="abo-cgu">Conditions d’utilisation</a><a data-a="lien2">Confidentialité</a></div>
      </div></div>${feuille}`;
    if (!A.produit) chargeProduit().then(p => { if (p && E.querySelector(".abt")) ecran(); });
  }

  /* les boutons */
  E.addEventListener("click", async ev => {
    const a = ev.target.closest("[data-a^='abo-']"); if (!a || A.occupe) return; const k = a.dataset.a, np = NP();
    if (k === "abo-cgu") { window.open(CGU_APPLE, "_blank", "noopener"); return; }
    if (k === "abo-gerer") { try { await np.manageSubscriptions(); } catch (e) { dit("Ouvre Réglages › ton nom › Abonnements"); } return; }
    if (!np) return;
    /* 17/12 (Marie : « j'ai appuyé sur Restaurer mes achats […] j'ai plus le carré avec la flèche qui tourne ») : dans Réglages, la ligne
       a une icône ; on écrivait « Recherche… » sur TOUTE la ligne puis on remettait le texte seul → l'icône disparaissait.
       Maintenant seul le titre de la ligne change, l'icône et la flèche restent. */
    const lab = a.querySelector(".v9l-txt b") || a, t0 = lab.textContent; A.occupe = true; a.disabled = true;
    try {
      if (k === "abo-acheter") {
        lab.textContent = "Un instant…";
        let t; try { t = await np.purchaseProduct({ productIdentifier: PRODUIT, productType: "subs", appAccountToken: S.user.id }); }
        catch (e) { const m = String(e && (e.message || e)); if (/cancel/i.test(m)) return; if (/pending/i.test(m)) return dit("Achat en attente de validation"); throw e; }
        const r = await envoie([t && t.jwsRepresentation]);
        if (r.actif) { dit("Bienvenue"); const { data } = await sb.auth.getSession(); S.user = null; return demarre(data.session); }
        if (r.code === "deja_utilise") return dit("Cet abonnement Apple sert déjà à un autre compte Loginail");
        return dit("L’achat n’est pas encore confirmé : touche « Restaurer mes achats » dans un instant");
      }
      if (k === "abo-restaurer") {
        lab.textContent = "Recherche…";
        try { await np.restorePurchases(); } catch (e) { console.error(e); }
        const j = await recusDeLiPhone(); if (!j.length) return dit("Aucun abonnement trouvé sur ce compte Apple");
        const r = await envoie(j);
        if (r.actif) { dit("Abonnement retrouvé ✓"); const { data } = await sb.auth.getSession(); S.user = null; return demarre(data.session); }
        if (r.code === "deja_utilise") return dit("Cet abonnement Apple sert déjà à un autre compte Loginail");
        return dit("Ton abonnement Apple est arrêté");
      }
    } catch (e) { oups(e); }
    finally { A.occupe = false; if (a.isConnected) { a.disabled = false; lab.textContent = t0; } }
  });

  /* Réglages › Mon abonnement */
  function texteReglages() {
    const l = A.ligne; if (!l) return "";
    if (l.offert) return "Offert";
    if (l.statut === "essai") return "Essai gratuit" + (l.periode_fin ? " jusqu’au " + date(l.periode_fin) : "") + (l.arret_prevu ? " · s’arrête ensuite" : "");
    if (l.statut === "actif") return (l.arret_prevu ? "S’arrête le " : PRIX + " par mois · prochain le ") + date(l.periode_fin);
    return "";
  }
  window.__abo = {
    bloque, ecran, envoie, paye: () => !!A.paye,
    /* 27/11 (D128) : 1er abonnement (ni arrêté, ni impayé) → la 1re ouverture passe d'abord par son prénom et son site (modules/premiere-ouverture.js) */
    premiere: () => { const l = A.ligne || {}; return !(l.apple_original_id || ["arrete", "impaye"].includes(l.statut)); },
    ligneReglages: L => NP() ? L("Mon abonnement", esc(texteReglages() || "Gérer dans les réglages Apple"), "abo-gerer") + L("Restaurer mes achats", "", "abo-restaurer", "")
      : (texteReglages() ? L("Mon abonnement", esc(texteReglages()) + "<br>Se gère dans l’appli iPhone", "", "") : ""),
  };

  /* retour dans l'appli : on revérifie au plus une fois toutes les 30 min */
  const retour = async () => {
    if (document.hidden || !S.user || !S.pret || window.SB_DEMO || Date.now() - A.verifie < 30 * 60000) return;
    A.verifie = Date.now();
    try { if (await bloque()) { S.pret = false; ecran(); } } catch (e) {}
  };
  document.addEventListener("visibilitychange", retour);
  try { window.Capacitor?.Plugins?.App?.addListener?.("appStateChange", s => { if (s && s.isActive) retour(); }); } catch (e) {}
  /* un renouvellement arrive pendant que l'appli est ouverte : on le passe au serveur */
  try { const np = NP(); if (np && np.addListener) np.addListener("transactionUpdated", t => { if (S.user && t && /^fr\.loginail\.abonnement\./.test(t.productIdentifier || "") && t.jwsRepresentation) envoie([t.jwsRepresentation]).catch(() => {}); }); } catch (e) {}
})();
