/* ===== 03/12 (Marie : « on va faire la 2 », « commencer à 9h », « écris plutôt cliente d'exemple ») : LES 3 CLIENTES D'EXEMPLE =====
   Une pro toute neuve (compte de moins de 3 semaines, aucune vraie cliente) voit 3 « Cliente d'exemple » et leurs rendez-vous du jour
   (9:00, 11:00, 14:30) : l'appli n'est pas vide, elle se projette.
   RIEN n'est enregistré sur le serveur : elles vivent dans l'appli seulement. Donc : jamais sur son site (ses vraies heures libres restent libres),
   pas de numéro (aucun SMS), pas dans son bilan ni sa caisse, pas dans la story de ses dispos.
   Elle peut les ouvrir, les déplacer, les supprimer comme des vraies (gardé sur ce téléphone).
   Elles partent TOUTES SEULES dès sa 1re vraie cliente (et ne reviennent jamais : exemples_finis dans son compte).
   Comment : on se glisse devant sb.from(...) pour « clientes », « rendez_vous » et « tickets » :
   lecture → on ajoute les exemples ; écriture sur un exemple → faite ici, jamais envoyée. */
(function () {
  const PFX = "exemple-", est = x => typeof x === "string" && x.indexOf(PFX) === 0;
  const uid = () => (S.user && S.user.id) || "";
  const cle = () => "loginail-exemples-" + uid();
  const lit = () => { try { return JSON.parse(localStorage.getItem(cle()) || "{}"); } catch (e) { return {}; } };
  const ecrit = o => { try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {} };
  let finiIci = false;
  const neuf = () => { const c = S.user && S.user.created_at; return !c || Date.now() - new Date(c).getTime() < 21 * 864e5; };
  const actif = () => !!S.user && !finiIci && !lit().fini && !(S.user.user_metadata && S.user.user_metadata.exemples_finis) && neuf();
  function finit() { if (finiIci) return; finiIci = true;
    if (!window.SB_DEMO) { const o = lit(); o.fini = 1; ecrit(o); try { sb.auth.updateUser({ data: { exemples_finis: true } }).catch(() => {}); } catch (e) {} }
    ["clientes", "rdv", "tous"].forEach(k => { if (S[k]) S[k] = S[k].filter(x => !x.exemple); }); }
  window.exemplesActifs = () => actif();

  /* ---------- les exemples ---------- */
  const H = [[9, 0, 90, "Pose gel", 55], [11, 0, 75, "Remplissage", 45], [14, 30, 45, "Semi-permanent mains", 30]];
  const parties = o => o.parties || [];
  function clientes() { const o = lit(), l = [];
    for (let i = 1; i <= 3; i++) { const id = PFX + i; if (parties(o).includes(id)) continue;
      l.push(Object.assign({ id, pro_id: uid(), prenom: "Cliente", nom: "d’exemple " + i, telephone: null, email: null, anniversaire: null,
        notes: "Une cliente pour te montrer l’appli. Elle part toute seule dès ta 1re vraie cliente.", cree_le: new Date().toISOString(), exemple: true }, (o.cl || {})[id] || {})); }
    return l; }
  function rdvs() { const o = lit(), l = [], j = new Date(), cl = clientes();
    H.forEach(([h, m, d, t, p], k) => { const id = PFX + "r" + (k + 1), cid = PFX + (k + 1); if (parties(o).includes(id) || parties(o).includes(cid)) return;
      const deb = new Date(j); deb.setHours(h, m, 0, 0);
      l.push(Object.assign({ id, pro_id: uid(), cliente_id: cid, prestation_id: null, titre: t, debut: deb.toISOString(), fin: new Date(deb.getTime() + d * 6e4).toISOString(),
        prix: p, statut: "prevu", source: null, acompte: null, acompte_paye: false, note: null, cree_le: deb.toISOString(), exemple: true }, (o.rv || {})[id] || {})); });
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

  const from0 = sb.from.bind(sb);
  sb.from = function (table) { const b = from0(table);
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
    if (c.table === "tickets") return reel();
    const base = () => c.table === "clientes" ? clientes() : rdvs();
    if (c.ex.length && !c.reel) return rep(trie(base().filter(r => passe(r, c.f)), c.ordre), c);
    const r = await reel();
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
