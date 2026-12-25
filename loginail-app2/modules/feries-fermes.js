/* ===== 18/12 · LES JOURS FÉRIÉS FERMÉS TOUT SEULS SUR LE SITE (Marie : « les jours qui sont fériés, il faudrait qu'automatiquement
   ils soient déjà fermés sur le site […] elle clique dessus, et comme ça elle réouvre » ; « Oui, code-le ») =====
   1) Une fois par jour, à l'ouverture de l'appli : chaque jour férié des 12 mois à venir (à partir de demain) reçoit un bloc « Fermé · Férié »
      sur toute la journée (le même bloc que « Fermer ce jour sur mon site », fermer-site.js : le site voit la journée prise), SI :
      c'est un jour où elle travaille (ses horaires), aucune cliente n'y a déjà rendez-vous, le jour n'est pas déjà fermé, et elle ne l'a pas rouvert.
      Seulement avec Loginail Plus et un site (sinon, rien à fermer). Aucun message ne part (pas de « Prévenir », fermer-prevenir.js).
   2) « Rouvrir ce jour sur mon site » sur un férié (fermer-site.js, évènement « loginail-rouvre ») : la date est notée dans
      sites.donnees.feriesOuverts → il ne se referme plus. Le refermer à la main l'enlève de la liste.
   3) Mon site › Mes réservations : « Je travaille les jours fériés » (éteint de base). Allumé = sites.donnees.feriesTravail = true :
      tous les blocs « Fermé · Férié » à venir sont enlevés, plus rien ne se ferme tout seul. Éteint = on referme tout de suite.
   Rangé dans le brouillon du site comme moisFermes (mes-reservations.js) : il part tout seul au serveur avec le site. Chargé après mes-reservations.js. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const TITRE = "Fermé · Férié", AUTO_RE = /^Fermé · Férié$/;
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const debutJ = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const br = () => (typeof brouillon === "function" && brouillon()) || {};
  const donnee = nom => { const b = br(); return nom in b ? b[nom] : S.site && S.site.donnees ? S.site.donnees[nom] : undefined; };
  const ouverts = () => { const l = donnee("feriesOuverts"); return Array.isArray(l) ? l : []; };
  const travaille = () => donnee("feriesTravail") === true;
  const ecrit = o => { const b = br(), D = S.site ? (S.site.donnees = Object.assign({}, S.site.donnees)) : {}, min = iso(new Date());
    for (const [nom, v] of Object.entries(o)) {
      if (Array.isArray(v)) { const L = [...new Set(v)].filter(k => k >= min).sort(); if (L.length) b[nom] = D[nom] = L; else { delete b[nom]; delete D[nom]; } }
      else b[nom] = D[nom] = v; }
    try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (e) {} };
  const pro = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  const horaires = () => (S.site && S.site.donnees && S.site.donnees.horaires) || br().horaires || [];
  const travailleLe = d => { const h = horaires()[(d.getDay() + 6) % 7]; return !!(h && h.d && h.f); };

  /* les fériés des 12 mois à venir, à partir de demain */
  function aVenir() {
    if (typeof window.jourFerie !== "function") return [];
    const L = [], d = debutJ(new Date()); d.setDate(d.getDate() + 1);
    const fin = new Date(d); fin.setFullYear(fin.getFullYear() + 1);
    for (; d < fin; d.setDate(d.getDate() + 1)) if (window.jourFerie(d)) L.push(new Date(d));
    return L;
  }
  async function lireJour(d) {
    const a = debutJ(d), b = new Date(a); b.setDate(b.getDate() + 1);
    const q = await sb.from("rendez_vous").select("id,cliente_id,titre,debut,fin,statut").lt("debut", b.toISOString()).gt("fin", a.toISOString()).neq("statut", "annule");
    if (q.error || !Array.isArray(q.data)) throw q.error || new Error("lecture");
    return q.data.filter(r => r && r.statut !== "annule");
  }

  let enCours = false;
  /* 25/12 : une erreur (pas de réseau…) remonte : l'interrupteur revient et le dit, au lieu d'afficher « fermés ✓ » alors que rien n'est fait */
  async function fermeTout() {
    if (enCours || !S.user || !S.site || !pro() || travaille()) return 0;
    enCours = true; let n = 0, rate = null;
    try {
      const deja = new Set(ouverts());
      for (const d of aVenir()) {
        if (deja.has(iso(d)) || !travailleLe(d)) continue;
        const L = await lireJour(d);
        if (L.some(r => r.cliente_id) || L.some(r => !r.cliente_id && /^(Fermé|🔒 Journée fermée)/.test(r.titre || ""))) continue;
        const a = debutJ(d), b = new Date(a); b.setHours(23, 59, 0, 0);
        const { error } = await sb.from("rendez_vous").insert({ cliente_id: null, prestation_id: null, titre: TITRE, debut: a.toISOString(), fin: b.toISOString(), prix: null });
        if (error) { rate = error; break; }
        n++;
      }
    } catch (e) { rate = e; }
    enCours = false;
    if (n) { try { await chargeSemaine(); rendu(); } catch (e) {} }
    if (rate) throw rate;
    return n;
  }
  async function rouvreTout() {
    const a = debutJ(new Date()); a.setDate(a.getDate() + 1);
    const q = await sb.from("rendez_vous").select("id,titre,cliente_id").gte("debut", a.toISOString()).eq("titre", TITRE);
    if (q.error || !Array.isArray(q.data)) throw q.error || new Error("lecture");
    const ids = q.data.filter(r => !r.cliente_id && AUTO_RE.test(r.titre || "")).map(r => r.id);
    if (ids.length) { let { error } = await sb.from("rendez_vous").delete().in("id", ids);
      if (error) ({ error } = await sb.from("rendez_vous").update({ statut: "annule" }).in("id", ids));
      if (error) throw error; }
    try { await chargeSemaine(); rendu(); } catch (e) {}
  }

  /* 1 · une fois par jour, quand l'appli a fini de charger (le site et le profil sont là) */
  const CLE = () => "loginail-feries-passe-" + ((S.user && S.user.id) || "");
  const tente = () => {
    if (typeof S === "undefined" || !S.user || !S.site || typeof sb === "undefined") return false;
    let jour = ""; try { jour = localStorage.getItem(CLE()); } catch (e) {}
    if (jour === iso(new Date())) return true;
    fermeTout().then(() => { try { localStorage.setItem(CLE(), iso(new Date())); } catch (e) {} }).catch(e => console.warn("feries", e));   /* raté : pas noté, on réessaie au retour dans l'appli */
    return true;
  };
  let essais = 0; const t = setInterval(() => { if (tente() || ++essais > 60) clearInterval(t); }, 2000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tente(); });

  /* 2 · rouvert à la main → noté ; refermé à la main → enlevé de la liste */
  document.addEventListener("loginail-rouvre", e => { const d = e.detail && e.detail.jour; if (!d || !window.jourFerie || !window.jourFerie(d)) return;
    ecrit({ feriesOuverts: ouverts().concat(iso(debutJ(d))) }); });
  document.addEventListener("loginail-ferme", e => { const L = ((e.detail && e.detail.jours) || []).map(d => iso(debutJ(d))); if (!L.length) return;
    const O = ouverts(); if (O.some(k => L.includes(k))) ecrit({ feriesOuverts: O.filter(k => !L.includes(k)) }); });

  /* 3 · Mon site › Mes réservations : l'interrupteur, sous « Fermer quelques jours » */
  const ICO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/><circle cx="12" cy="14.8" r="2"/></svg>';
  const ligne = () => { const on = travaille();
    return `<div class="v9l mr-dep ff-l"><div class="v9l-ico">${ICO}</div><div class="v9l-txt"><b>Je travaille les jours fériés</b></div><span class="v9l-sw"><button class="sw${on ? " on" : ""}" data-ff="sw" role="switch" aria-checked="${on}" aria-label="Je travaille les jours fériés"></button></span></div>`; };
  const si0 = VUES.si;
  VUES.si = () => { const h = si0(); if (!S.user || !pro() || !S.site || h.includes("ff-l")) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const j = f.querySelector('.mr-l [data-mr="jours"]'); if (!j) return h;
    j.insertAdjacentHTML("afterend", ligne()); return f.innerHTML; };

  let occupe = false;
  document.addEventListener("click", async e => {
    const a = e.target.closest && e.target.closest('[data-ff="sw"]'); if (!a) return;
    e.stopPropagation(); e.preventDefault();
    if (a.closest(".mr-off")) return dit("Ouvre d’abord la réservation en ligne");
    if (occupe) return; occupe = true;
    const on = !travaille(), avant = ouverts();
    a.classList.toggle("on", on); a.setAttribute("aria-checked", String(on));   /* l'interrupteur bouge tout de suite */
    ecrit({ feriesTravail: on });
    try {
      if (on) { await rouvreTout(); dit("Tes jours fériés sont ouverts sur ton site ✓"); }
      else { ecrit({ feriesOuverts: [] }); const n = await fermeTout(); dit(n ? `${n} jour${n > 1 ? "s" : ""} férié${n > 1 ? "s" : ""} fermé${n > 1 ? "s" : ""} sur ton site ✓` : "Tes jours fériés sont fermés sur ton site ✓"); }
    } catch (x) { console.error(x); ecrit({ feriesTravail: !on, feriesOuverts: avant }); a.classList.toggle("on", !on); a.setAttribute("aria-checked", String(!on)); dit("Ça n’a pas marché. Vérifie ta connexion et réessaie."); }
    occupe = false;
  }, true);
})();
