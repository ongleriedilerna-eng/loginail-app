/* Loginail · 04/12 (corrections « données », avant la v10). Chargé EN DERNIER. Voir aussi fix-donnees-memoire.js (chargé au tout début).
   1) Compte qui change sans recharger la page (déconnexion, connexion d'un autre compte) : les cases du téléphone suivent (T-51).
   2) Se déconnecter : ce qui attend de partir part d'abord, puis les données sensibles et la mémoire de l'appli sont effacées (T-51).
   3) Carte cadeau utilisée à l'encaissement : débitée depuis son solde RELU sur le serveur, une seule fois par ticket (T-47). */
(function () {
  if (typeof sb === "undefined" || typeof S === "undefined") return;
  const M = window.__memoire; if (!M) return;

  /* ---------- 1 · le compte change pendant que l'appli est ouverte ---------- */
  /* après une bascule, ce que l'appli avait déjà lu en mémoire au démarrage est relu (rendez-vous à effacer plus tard, tri) */
  const relitMemoire = () => {
    try { if (typeof SUPP === "object" && SUPP) { Object.keys(SUPP).forEach(k => delete SUPP[k]); Object.assign(SUPP, JSON.parse(localStorage.getItem("loginail-a-suppr") || "{}")); } } catch (e) {}
    try { S.tri = localStorage.getItem("loginail-tri") || "az"; } catch (e) {}
    try { if (window.__poseTeinte) window.__poseTeinte(); } catch (e) {}   /* 24/12 : l'écran prend tout de suite la couleur de CE compte (avant : celle du compte d'avant restait jusqu'à la fermeture de l'appli) */
  };
  if (!window.SB_DEMO && sb.auth && sb.auth.onAuthStateChange) {
    /* appelé dans le même tour que celui d'app2.js, qui ne démarre l'appli qu'au tour suivant : les cases sont prêtes avant */
    sb.auth.onAuthStateChange((ev, s) => { try { if (M.bascule(s && s.user ? String(s.user.id) : null)) relitMemoire(); } catch (e) { console.warn(e); } });
  }

  /* ---------- 2 · se déconnecter ---------- */
  if (!window.SB_DEMO && sb.auth && sb.auth.signOut) {
    const sortie = sb.auth.signOut.bind(sb.auth);
    sb.auth.signOut = async function () {
      const qui = S.user && S.user.id, avecSite = !!S.site;
      try { if (typeof envoieSite === "function") await envoieSite(); } catch (e) {}   /* une modification du site pas encore partie part d'abord */
      /* d’abord : les données sensibles quittent le téléphone (avant que Supabase annonce la déconnexion, qui range les cases du compte) */
      if (qui) try { M.oublieSensible(avecSite && !(typeof _aEnvoyer !== "undefined" && _aEnvoyer)); } catch (e) {}
      const r = await sortie.apply(this, arguments);
      if (qui && !(r && r.error)) {
        try { if (M.bascule(null)) relitMemoire(); } catch (e) {}
        /* la mémoire de l'appli : plus rien du compte d'avant (un 2e compte ne voit jamais les clientes du 1er, même un instant) */
        Object.assign(S, { profil: {}, prestations: [], clientes: [], rdv: [], tous: [], cloche: [], tickets: [], site: null, vis: {}, cherche: "" });
      }
      return r;
    };
  }

  /* ---------- 2 bis · une modification du site pas encore partie survit à la fermeture de l'appli (T-49) ---------- */
  /* avant : « ce qui attend de partir » n'était gardé qu'en mémoire ; l'appli fermée trop tôt (ou sans réseau), le démarrage suivant
     remplaçait le brouillon du téléphone par celui du serveur = modification perdue. Maintenant le téléphone note « à envoyer » (avec le
     compte), et au démarrage suivant l'appli garde le brouillon du téléphone et l'envoie dès que le site est chargé. */
  const AENV = "loginail-site-a-envoyer";
  try { const p = localStorage.getItem(AENV); if (p && !window.SB_DEMO && p === M.compteGarde() && typeof _aEnvoyer !== "undefined" && !_aEnvoyer) _aEnvoyer = p; } catch (e) {}
  { const s0 = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { s0.call(this, k, v);
      if (this === localStorage && k === "loginail-brouillon" && !window.__pasSync && !window.SB_DEMO && S.user && S.site) { try { s0.call(this, AENV, S.user.id); } catch (e) {} } }; }
  let essai = 0;
  setInterval(() => { try {
    if (typeof _aEnvoyer === "undefined") return;
    if (!_aEnvoyer) { if (localStorage.getItem(AENV) && !window.__pasSync) localStorage.removeItem(AENV); return; }   /* parti ✓ */
    if (S.user && S.site && _aEnvoyer === S.user.id && Date.now() - essai > 30000) { essai = Date.now(); envoieSite(); }   /* encore là : on réessaie (30 s) */
  } catch (e) {} }, 3000);

  /* ---------- 3 · la carte cadeau à l'encaissement ---------- */
  /* avant : reste = solde gardé dans le téléphone − montant → deux téléphones (ou une liste pas relue) = un seul débit.
     maintenant : on relit la carte, on ne débite pas deux fois pour le même ticket, et on écrit seulement si le solde n'a pas bougé
     entre la lecture et l'écriture (sinon on relit et on recommence, 3 fois au plus). Rend true / false. */
  const attendCartes = () => new Promise(r => { if (window.__ccEnc) return r(); let n = 0; const t = setInterval(() => { if (window.__ccEnc || ++n > 20) { clearInterval(t); r(); } }, 50); });
  attendCartes().then(() => {
    const C = window.__ccEnc; if (!C) return;
    C.utilise = async (c, montant, r, t) => {
      if (!c || !c.id || !(montant > 0)) return true;
      for (let i = 0; i < 3; i++) {
        const lu = await sb.from("cartes_cadeaux").select("*").eq("id", c.id).maybeSingle();
        if (lu.error || !lu.data) { console.error(lu.error); return false; }
        const v = lu.data, us = Array.isArray(v.utilisations) ? v.utilisations : [];
        if (t && us.some(u => u && u.ticket != null && String(u.ticket) === String(t.numero) && (!r || !u.rdv || u.rdv === r.id))) { Object.assign(c, v); return true; }   /* déjà débitée pour ce ticket */
        /* 14/12 (D283) : une carte « prestation » sert UNE fois, en entier : elle passe à 0 même si la prestation coûte moins
           (la différence n'est pas rendue) ; déjà utilisée = refusée (le serveur la refuse aussi : sql/61-carte-prestation.sql) */
        const P = !!v.presta;
        if (P && !(+v.reste > 0)) { Object.assign(c, v); if (typeof dit === "function") dit("Cette carte a déjà servi"); return false; }
        const m = Math.round((P ? montant : Math.min(+v.reste || 0, montant)) * 100) / 100; if (!(m > 0)) { Object.assign(c, v); return false; }
        const reste = P ? 0 : Math.round((+v.reste - m) * 100) / 100;
        const maj = { reste, utilisations: us.concat([{ le: new Date().toISOString(), montant: m, ticket: t && t.numero, rdv: r && r.id, qui: typeof nomRdv === "function" && r ? nomRdv(r) : "" }]), utilisee_le: reste <= 0 ? new Date().toISOString() : null };
        const w = await sb.from("cartes_cadeaux").update(maj).eq("id", c.id).eq("reste", v.reste).select("id");
        if (w.error) { console.error(w.error); return false; }
        if ((w.data || []).length) { Object.assign(c, v, maj); return true; }
        /* le solde a bougé entre-temps (autre téléphone) : on relit et on recommence */
      }
      return false;
    };
  });
})();
