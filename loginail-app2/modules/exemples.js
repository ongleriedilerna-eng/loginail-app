/* ===== 03/12 (Marie : « on va faire la 2 », « commencer à 9h », « écris plutôt cliente d'exemple ») : LES 3 CLIENTES D'EXEMPLE =====
   Une pro toute neuve (compte de moins de 3 semaines, aucune vraie cliente) voit 3 « Cliente d'exemple » et leurs rendez-vous du jour
   (9:00, 11:00, 14:30) : l'appli n'est pas vide, elle se projette.
   RIEN n'est enregistré sur le serveur : elles vivent dans l'appli seulement. Donc : jamais sur son site (ses vraies heures libres restent libres),
   pas de numéro (aucun SMS), pas dans son bilan ni sa caisse, pas dans la story de ses dispos.
   Elle peut les ouvrir, les déplacer, les supprimer comme des vraies (gardé sur ce téléphone).
   Elles partent TOUTES SEULES dès sa 1re vraie cliente (et ne reviennent jamais : exemples_finis dans son compte).
   19/12 soir (Marie : « tu mets des faux numéros, tu remplis une fausse fiche, des anciennes visites… c'est plus rempli », + ses photos de poses) :
     chaque cliente d'exemple a un numéro (série réservée aux films et séries par l'ARCEP : 06 39 98 xx xx, personne ne l'a), « Ce que je sais » rempli,
     2 ou 3 anciennes visites (venues, dans son historique et sa fidélité) et ses poses en photo (loginail-app2/exemples/, jamais envoyées).
     Leurs rendez-vous gardent la couleur de l'appli (couleurs-presta.js : une seule couleur au début).
   19/12 soir : un prénom + « Exemple » (Clara, Léa, Inès), un rendez-vous à venir chacune (prix, un acompte payé), à 9 h, 10 h 45, 13 h 30 ;
     et plus aucun exemple dès qu'elle a une vraie cliente OU un vrai rendez-vous avec une cliente.
   Comment : on se glisse devant sb.from(...) pour « clientes », « rendez_vous », « tickets » et « photos_clientes » (+ les liens des photos) :
   lecture → on ajoute les exemples ; écriture sur un exemple → faite ici, jamais envoyée. */
(function () {
  const PFX = "exemple-", est = x => typeof x === "string" && x.indexOf(PFX) === 0;
  const uid = () => (S.user && S.user.id) || "";
  const cle = () => "loginail-exemples-" + uid();
  const lit = () => { try { return JSON.parse(localStorage.getItem(cle()) || "{}"); } catch (e) { return {}; } };
  const ecrit = o => { try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {} };
  let finiIci = false, pause = null;
  const neuf = () => { const c = S.user && S.user.created_at; return !c || Date.now() - new Date(c).getTime() < 21 * 864e5; };
  const actif = () => !pause && !!S.user && !finiIci && !lit().fini && !(S.user.user_metadata && S.user.user_metadata.exemples_finis) && neuf();
  function finit() { if (finiIci) return; finiIci = true;
    if (!window.SB_DEMO) { const o = lit(); o.fini = 1; ecrit(o); try { sb.auth.updateUser({ data: { exemples_finis: true } }).catch(() => {}); } catch (e) {} }
    ["clientes", "rdv", "tous"].forEach(k => { if (S[k]) S[k] = S[k].filter(x => !x.exemple); });
    if (window.__agOublieAvance) window.__agOublieAvance(); }   /* 24/12 : les semaines lues à l'avance les gardaient */
  window.exemplesActifs = () => actif();
  /* 24/12 (Marie : « je suis allée à droite, il y a un rendez-vous […] Carla, j'avais un rendez-vous déjà écrit ») : pendant qu'elle recopie SES rendez-vous
     (ecrire-planning.js), aucun exemple : Clara, Léa et Inès passaient pour de vraies clientes. Ils reviennent en sortant, si elle n'a encore rien noté. */
  window.__exemplesPause = oui => {
    if (oui) { if (pause) return; pause = (S.clientes || []).filter(x => x.exemple); ["clientes", "rdv", "tous"].forEach(k => { if (S[k]) S[k] = S[k].filter(x => !x.exemple); }); if (window.__agOublieAvance) window.__agOublieAvance(); return; }
    const c = pause; pause = null; if (c && c.length && actif() && !(S.clientes || []).some(x => !x.exemple)) S.clientes = (S.clientes || []).concat(c); };
  /* 23/12 : « Encaisser » sur un exemple se fait pour de faux (app2.js, encaisseExemple). On retient seulement, dans ce téléphone, que cet
     exemple a été « encaissé » : sa fiche dit « Encaissé ✓ ». Ce n'est pas un ticket : rien dans la caisse, le bilan ni l'URSSAF. */
  window.__exempleEncaisse = (id, oui) => { if (!est(id)) return false; const o = lit(); if (oui === undefined) return !!(o.enc && o.enc[id]);
    o.enc = o.enc || {}; if (oui) o.enc[id] = 1; else delete o.enc[id]; ecrit(o); return !!oui; };

  /* ---------- les exemples ---------- */
  /* 19/12 soir (Marie : « que ça s'affiche dès 8 h, elle voit les 3 d'un coup ») : 9 h, 10 h 45, 13 h 30 (le Planning s'ouvre à 8 h, fix-planning.js) */
  const H = [[9, 0, 90, "Pose gel", 55], [10, 45, 75, "Remplissage", 45], [13, 30, 45, "Semi-permanent mains", 30]];
  /* 19/12 soir (Marie : « donne-leur des noms, pas 1 2 3 ») : un prénom + « Exemple » */
  const PRENOMS = ["Clara", "Léa", "Inès"];
  /* (Marie : « note-leur des rendez-vous, prix, à l'avance ») : [cliente, dans … jours, heure, minutes, durée, prestation, prix, acompte payé en ligne] */
  const APRES = [[1, 6, 10, 0, 75, "Remplissage", 45, 15], [2, 9, 15, 30, 75, "Remplissage", 45, 0], [3, 13, 17, 30, 45, "Semi-permanent mains", 30, 0]];
  /* leurs fiches : [téléphone, anniversaire, « Ce que je sais »] (le format de fiche.js : {v, s:[{q, r, p}]}) */
  const FICHE = [
    ["06 39 98 00 11", "1994-03-12", [["travail", "Infirmière"], ["animal", "oui", "chat, Mochi"], ["boisson", "Café"], ["papote", "oui"], ["forme", "Amande"], ["longueur", "Longs"], ["paillettes", "oui"], ["connue", "Instagram"]]],
    ["06 39 98 00 22", "1988-07-02", [["couple", "oui", "Thomas"], ["enfants", "oui", "Inès et Léo"], ["boisson", "Thé"], ["creneau", "Samedi"], ["forme", "Carrée"], ["couleur", "Rouge"], ["paiement", "Carte"], ["connue", "Une amie"]]],
    ["06 39 98 00 33", "2001-11-25", [["travail", "Étudiante"], ["vacances", "oui", "Grèce en août"], ["sport", "oui", "yoga"], ["boisson", "Eau"], ["forme", "Ronde"], ["longueur", "Courts"], ["nailart", "oui"], ["connue", "TikTok"]]]];
  /* leurs anciennes visites : [cliente, il y a … jours, heure, minutes, durée, prestation, prix] */
  const AVANT = [[1, 21, 10, 0, 75, "Remplissage", 45], [1, 42, 10, 0, 75, "Remplissage", 45], [1, 63, 9, 30, 90, "Pose gel", 55],
    [2, 28, 15, 0, 75, "Remplissage", 45], [2, 56, 14, 0, 90, "Pose gel", 55], [3, 30, 17, 30, 45, "Semi-permanent mains", 30], [3, 61, 18, 0, 45, "Semi-permanent mains", 30]];
  /* leurs poses en photo : [cliente, image, il y a … jours] */
  const POSES = [[1, 1, 21], [1, 3, 42], [1, 7, 63], [2, 2, 28], [2, 8, 56], [3, 4, 30], [3, 5, 30], [3, 6, 61]];
  const IMGEX = "loginail-app2/exemples/", PH = "exemple/";
  const ilya = (j, h, m) => { const d = new Date(); d.setDate(d.getDate() - j); d.setHours(h || 12, m || 0, 0, 0); return d; };
  const parties = o => o.parties || [];
  function clientes() { const o = lit(), l = [];
    for (let i = 1; i <= 3; i++) { const id = PFX + i; if (parties(o).includes(id)) continue;
      const [tel, anniv, sais] = FICHE[i - 1];
      l.push(Object.assign({ id, pro_id: uid(), prenom: PRENOMS[i - 1], nom: "Exemple", telephone: tel, email: null, anniversaire: anniv,
        notes: JSON.stringify({ v: 1, t: "", s: sais.map(([q, r, p]) => Object.assign({ q, r }, p ? { p } : {})), fp: 0, d: [], av: "" }), cree_le: ilya(70).toISOString(), exemple: true }, (o.cl || {})[id] || {})); }
    return l; }
  function rdvs() { const o = lit(), l = [], j = new Date(), cl = clientes();
    H.forEach(([h, m, d, t, p], k) => { const id = PFX + "r" + (k + 1), cid = PFX + (k + 1); if (parties(o).includes(id) || parties(o).includes(cid)) return;
      const deb = new Date(j); deb.setHours(h, m, 0, 0);
      l.push(Object.assign({ id, pro_id: uid(), cliente_id: cid, prestation_id: null, titre: t, debut: deb.toISOString(), fin: new Date(deb.getTime() + d * 6e4).toISOString(),
        prix: p, statut: "prevu", source: null, acompte: null, acompte_paye: false, note: null, cree_le: deb.toISOString(), exemple: true }, (o.rv || {})[id] || {})); });
    AVANT.forEach(([c, j, h, m, d, t, p], k) => { const id = PFX + "v" + (k + 1), cid = PFX + c; if (parties(o).includes(id) || parties(o).includes(cid)) return;
      const deb = ilya(j, h, m);
      l.push(Object.assign({ id, pro_id: uid(), cliente_id: cid, prestation_id: null, titre: t, debut: deb.toISOString(), fin: new Date(deb.getTime() + d * 6e4).toISOString(),
        prix: p, statut: "fini", source: null, acompte: null, acompte_paye: false, note: null, cree_le: deb.toISOString(), exemple: true }, (o.rv || {})[id] || {})); });
    APRES.forEach(([c, j, h, m, d, t, p, ac], k) => { const id = PFX + "a" + (k + 1), cid = PFX + c; if (parties(o).includes(id) || parties(o).includes(cid)) return;
      const deb = ilya(-j, h, m); while (deb.getDay() === 0 || /^(0?1\/0?1|25\/12)$/.test(`${deb.getDate()}/${deb.getMonth() + 1}`)) deb.setDate(deb.getDate() + 1);   /* jamais un dimanche, ni Noël, ni le 1er janvier */
      l.push(Object.assign({ id, pro_id: uid(), cliente_id: cid, prestation_id: null, titre: t, debut: deb.toISOString(), fin: new Date(deb.getTime() + d * 6e4).toISOString(),
        prix: p, statut: "prevu", source: ac ? "en_ligne" : null, acompte: ac || null, acompte_paye: !!ac, note: null, cree_le: ilya(2).toISOString(), exemple: true }, (o.rv || {})[id] || {})); });
    (o.neufs || []).forEach(r => { if (!parties(o).includes(r.id) && !parties(o).includes(r.cliente_id)) l.push(Object.assign({}, r, (o.rv || {})[r.id] || {})); });
    l.forEach(r => { const c = cl.find(x => x.id === r.cliente_id); r.clientes = c ? { id: c.id, prenom: c.prenom, nom: c.nom, telephone: null } : null; r.prestations = null; });
    return l; }

  /* ---------- les filtres de Supabase, appliqués aux exemples ---------- */
  const passe = (row, f) => f.every(([op, col, v]) => { const x = row[col];
    switch (op) { case "eq": return String(x) === String(v); case "neq": return String(x) !== String(v);
      case "gt": return x != null && String(x) > String(v); case "gte": return x != null && String(x) >= String(v);
      case "lt": return x != null && String(x) < String(v); case "lte": return x != null && String(x) <= String(v);
      case "in": return (v || []).map(String).includes(String(x)); case "is": return v === null ? x == null : x === v; default: return false; } });
  const trie = (l, ordre) => { if (!ordre.length) return l; const [col, asc] = ordre[0]; return l.slice().sort((a, b) => (String(a[col] || "") < String(b[col] || "") ? -1 : String(a[col] || "") > String(b[col] || "") ? 1 : 0) * (asc ? 1 : -1)); };
  const rep = (rows, c) => ({ data: c.un ? (rows[0] || null) : rows, error: null, count: null, status: 200, statusText: "OK" });
  const OPS = ["eq", "neq", "gt", "gte", "lt", "lte", "in", "is"], REFS = ["id", "cliente_id", "rendez_vous_id"];

  /* leurs poses en photo : lues ici, jamais envoyées ; « Supprimer » une photo d'exemple l'enlève de ce téléphone seulement */
  function photos(cid) { const o = lit(); return POSES.filter(([c, im, j], k) => PFX + c === cid && !parties(o).includes(PFX + "ph" + (k + 1)))
    .map(([c, im, j]) => ({ id: PFX + "ph" + (POSES.findIndex(x => x[1] === im) + 1), pro_id: uid(), cliente_id: cid, rendez_vous_id: null, chemin: PH + "pose-" + im + ".webp", cree_le: ilya(j, 18).toISOString(), exemple: true })); }
  function photosEx(b) { const f = [];
    return new Proxy(b, { get(t, k) {
      if (k === "then") { const cid = (f.find(x => x[0] === "cliente_id") || [])[1], id = (f.find(x => x[0] === "id") || [])[1];
        if (actif() && est(cid) && f.op !== "delete" && f.op !== "insert") return (ok, ko) => Promise.resolve({ data: photos(cid), error: null }).then(ok, ko);
        if (est(id) && f.op === "delete") { const o = lit(); o.parties = parties(o).concat([id]); ecrit(o); return (ok, ko) => Promise.resolve({ data: null, error: null }).then(ok, ko); }
        if (f.op === "insert" && est(cid)) return (ok, ko) => Promise.resolve({ data: null, error: null }).then(ok, ko);
        return t.then.bind(t); }
      const v = t[k]; if (typeof v !== "function") return v;
      return (...a) => { if (k === "eq") f.push([a[0], a[1]]); if (k === "delete") f.op = "delete";
        if (k === "insert") { f.op = "insert"; const r0 = Array.isArray(a[0]) ? a[0][0] : a[0]; if (r0 && est(r0.cliente_id)) f.push(["cliente_id", r0.cliente_id]); }
        const r = v.apply(t, a); return r && typeof r === "object" && typeof r.then === "function" ? new Proxy(r, this) : r; }; } }); }
  if (sb.storage && sb.storage.from) { const st0 = sb.storage.from.bind(sb.storage);
    sb.storage.from = function (bucket) { const o = st0(bucket), cs = o.createSignedUrls && o.createSignedUrls.bind(o), rm = o.remove && o.remove.bind(o), ex = x => String(x || "").indexOf(PH) === 0;
      if (cs) o.createSignedUrls = async (ch, tps) => { const l = ch || [], vrais = l.filter(x => !ex(x)), r = vrais.length ? await cs(vrais, tps) : { data: [], error: null };
        return Object.assign({}, r, { data: (r.data || []).concat(l.filter(ex).map(x => ({ path: x, signedUrl: IMGEX + x.slice(PH.length), error: null }))) }); };
      if (rm) o.remove = async l => { const v = (l || []).filter(x => !ex(x)); return v.length ? rm(v) : { data: [], error: null }; };
      return o; }; }

  const from0 = sb.from.bind(sb);
  sb.from = function (table) { const b = from0(table);
    if (table === "photos_clientes") return photosEx(b);
    if (table !== "clientes" && table !== "rendez_vous" && table !== "tickets") return b;
    return enveloppe(b, { table, op: null, sel: "", f: [], ex: [], reel: true, autres: false, un: null, ordre: [], payload: null }); };
  function enveloppe(b, c) {
    return new Proxy(b, { get(t, k) {
      if (k === "then") return (ok, ko) => resultat(t, c).then(ok, ko);
      const v = t[k]; if (typeof v !== "function") return v;
      return (...a) => {
        let args = a;
        if (k === "select") { if (!c.op) c.op = "select"; if (!c.sel) c.sel = String(a[0] == null ? "*" : a[0]); }
        else if (k === "insert" || k === "upsert" || k === "update") { c.op = k; c.payload = a[0]; }
        else if (k === "delete") c.op = "delete";
        else if (OPS.includes(k)) { c.f.push([k, a[0], a[1]]);
          if (REFS.includes(a[0]) && (k === "eq" || k === "in")) { const vals = k === "eq" ? [a[1]] : (a[1] || []), exv = vals.filter(est), vrais = vals.filter(x => !est(x));
            if (exv.length) { c.ex.push(...exv); if (!vrais.length) c.reel = false; else if (k === "in") args = [a[0], vrais]; } } }
        else if (k === "match") Object.keys(a[0] || {}).forEach(x => { c.f.push(["eq", x, a[0][x]]); if (REFS.includes(x) && est(a[0][x])) { c.ex.push(a[0][x]); c.reel = false; } });
        else if (k === "order") c.ordre.push([a[0], !(a[1] && a[1].ascending === false)]);
        else if (k === "single" || k === "maybeSingle") c.un = k;
        else if (!["limit", "range", "abortSignal", "returns", "throwOnError", "csv"].includes(k)) c.autres = true;
        const r = v.apply(t, args);
        return r && typeof r === "object" && typeof r.then === "function" ? enveloppe(r, c) : r; }; } }); }
  const sansEx = f => f.filter(([op, col, v]) => !(REFS.includes(col) && (op === "eq" ? est(v) : op === "in" ? (v || []).some(est) : false)));

  async function resultat(t, c) {
    const reel = () => new Promise((ok, ko) => t.then(ok, ko));
    const lignes = (c.payload == null ? [] : Array.isArray(c.payload) ? c.payload : [c.payload]);
    /* une écriture qui vise un exemple : jamais envoyée */
    if (c.op && c.op !== "select") {
      const o = lit();
      if (c.table === "tickets") { if (lignes.some(r => est(r.rendez_vous_id)) || (c.ex.length && !c.reel)) return rep([], c); return reel(); }
      if ((c.op === "insert" || c.op === "upsert") && c.table === "rendez_vous" && lignes.length && lignes.every(r => est(r.cliente_id))) {
        const n = lignes.map((r, i) => Object.assign({ statut: "prevu", prix: null, note: null }, r, { id: PFX + "n" + Date.now() + i, exemple: true, cree_le: new Date().toISOString() }));
        o.neufs = (o.neufs || []).concat(n); ecrit(o); return rep(n, c); }
      if (c.ex.length) {
        const base = c.table === "clientes" ? clientes() : rdvs(), vise = base.filter(r => passe(r, c.f.map(x => x[0] === "in" ? [x[0], x[1], x[2].concat(c.ex)] : x)));
        if (c.op === "delete") { o.parties = parties(o).concat(vise.map(r => r.id)); }
        else if (c.op === "update") { const k = c.table === "clientes" ? "cl" : "rv"; o[k] = o[k] || {};
          vise.forEach(r => { o[k][r.id] = Object.assign(o[k][r.id] || {}, c.payload); const nf = (o.neufs || []).find(x => x.id === r.id); if (nf) Object.assign(nf, c.payload); }); }
        ecrit(o); if (!c.reel) return rep(vise.map(r => Object.assign({}, r, c.op === "update" ? c.payload : {})), c); }
      const r = await reel();
      if (c.table === "clientes" && (c.op === "insert" || c.op === "upsert") && r && !r.error) finit();
      return r; }
    /* une lecture */
    /* 23/12 (Marie : « Corrige-le ») : un exemple n'a jamais de ticket, on ne le demande donc pas au serveur. Avant, « le ticket du
       rendez-vous exemple-r1 ? » partait quand même : le serveur refusait ce numéro (ce n'en est pas un), « Encaisser » répondait
       « Pas de réseau » et « Supprimer le rendez-vous » « Oups, ça n'a pas marché ». */
    if (c.table === "tickets") return c.ex.length && !c.reel ? rep([], c) : reel();
    const base = () => c.table === "clientes" ? clientes() : rdvs();
    if (c.ex.length && !c.reel) return rep(trie(base().filter(r => passe(r, c.f)), c.ordre), c);
    const r = await reel();
    /* 19/12 soir (Marie : « pas de cliente d'exemple si elle a déjà noté ses clientes et ses rendez-vous ») : un vrai rendez-vous avec une cliente = les exemples partent */
    if (actif() && c.table === "rendez_vous" && r && !r.error && (r.data || []).some(x => x && !x.exemple && x.cliente_id && !est(x.cliente_id))) { finit(); return r; }
    if (!actif() || !r || r.error || c.autres || c.un) return r;
    if (c.table === "clientes") {
      if (!c.f.length && c.sel.trim().charAt(0) === "*") { if ((r.data || []).some(x => !x.exemple)) { finit(); return r; } return Object.assign({}, r, { data: trie((r.data || []).concat(clientes()), c.ordre) }); }
      if (c.ex.length) return Object.assign({}, r, { data: (r.data || []).concat(clientes().filter(x => passe(x, sansEx(c.f)) && c.ex.includes(x.id))) });
      return r; }
    /* rendez-vous : seulement l'agenda, l'Accueil et les fiches (« * ») ; jamais les heures libres, la story, le bilan */
    if (c.sel.trim().charAt(0) === "*" || c.ex.length) {
      const plus = rdvs().filter(x => passe(x, c.ex.length ? sansEx(c.f) : c.f) && (!c.ex.length || c.ex.includes(x.id) || c.ex.includes(x.cliente_id)));
      if (plus.length) return Object.assign({}, r, { data: trie((r.data || []).concat(plus), c.ordre) }); }
    return r; }
})();
