/* ===== 24/12 · « CRÉNEAU RÉOUVERT » + « REFERMER » (Marie : « quand j'appuie sur réouvrir, ça serait bien qu'en bas il y ait marqué créneau réouvert ;
   comme ça, on peut le refermer si on a besoin. Genre, elle a cliqué dessus sans faire exprès ») =====
   Avant : un petit mot en haut (« Mardi 22 rouvert ✓ »), 2 secondes, et plus rien pour revenir en arrière.
   Maintenant : le même bandeau que quand elle FERME un jour (fermer-prevenir.js, window.__bandeau), en bas, 10 secondes :
   « Créneau réouvert ✓ », le jour dessous (elle voit tout de suite si ce n'est pas le bon), et « Refermer » sous le pouce.
   Partout où on rouvre : la date ou un bloc « Fermé » du Planning et de Partager mes dispos (fermer-site.js), « Fermer mon salon » (suite.js) et sa liste
   « Déjà fermé » (deja-ferme.js), le mot « Fermé » de la vue Jour et la semaine (jour-complet.js), les vacances (gestes-2111.js),
   et « Rouvrir ce créneau ? » d'un rendez-vous perso (app2.js).
   Refermer remet EXACTEMENT ce qui était là : mêmes heures, même mot (« Fermé · Férié », « Fermé · Vacances »…), et le message « Le salon sera fermé… »
   de son site s'il y en avait un. Aucune question « Prévenir tes clientes ? » : elle n'a fait que revenir en arrière.
   Usage : const t = __rouvert.avant(blocs) AVANT d'effacer ; __rouvert.montre(t, apres) une fois rouvert (apres : redessiner la fenêtre restée ouverte). */
(function () {
  const JS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const MO = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const debutJ = x => { const d = new Date(x); d.setHours(0, 0, 0, 0); return d; };
  const n1 = d => d.getDate() === 1 ? "1er" : d.getDate();
  const hD = d => d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  const Maj = t => t.replace(/^./, c => c.toUpperCase());
  const jours = R => [...new Set(R.map(r => +debutJ(r.debut)))].sort((a, b) => a - b).map(t => new Date(t));

  /* « Jeudi 25 décembre », « Jeudi 25 décembre, l’après-midi », « Du 26 au 30 décembre », « 24, 26 et 31 décembre » */
  function quand(R) {
    const L = jours(R), a = L[0], b = L[L.length - 1];
    if (L.length === 1) {
      const deb = new Date(Math.min(...R.map(r => +new Date(r.debut)))), fin = new Date(Math.max(...R.map(r => +new Date(r.fin))));
      const m = fin - deb >= 20 * 36e5 ? "" : R[0].annule ? `, ${hD(deb)} à ${hD(fin)}` : deb.getHours() >= 12 ? ", l’après-midi" : fin.getHours() <= 13 ? ", le matin" : `, ${hD(deb)} à ${hD(fin)}`;
      return Maj(`${JS[a.getDay()]} ${n1(a)} ${MO[a.getMonth()]}${m}`);
    }
    const memeMois = a.getMonth() === b.getMonth(), suite = L.every((d, i) => !i || d - L[i - 1] <= 864e5 * 1.5);
    if (!suite && memeMois && L.length <= 4) return `${L.slice(0, -1).map(n1).join(", ")} et ${n1(b)} ${MO[b.getMonth()]}`;
    return `${suite ? "Du" : "Entre le"} ${n1(a)}${memeMois ? "" : " " + MO[a.getMonth()]} ${suite ? "au" : "et le"} ${n1(b)} ${MO[b.getMonth()]}`;
  }

  /* le message de fermeture de son site (fermer-prevenir.js l'enlève dès que le jour rouvre) */
  const br = () => (typeof brouillon === "function" && brouillon()) || {};
  const remetMessage = t => { if (!t.message) return; const b = br(); b.fermetures = JSON.parse(t.message);
    localStorage.setItem("loginail-brouillon", JSON.stringify(b)); if (S.site) S.site.donnees = Object.assign({}, S.site.donnees, b); };

  function avant(R, annule) {
    const rows = (R || []).filter(Boolean).map(r => ({ id: r.id, titre: r.titre, debut: r.debut, fin: r.fin, annule: !!annule }));
    if (!rows.length) return null;
    const f = br().fermetures; return { rows, message: Array.isArray(f) && f.length ? JSON.stringify(f) : "" };
  }

  async function remet(t) {
    const R = t.rows;
    if (R[0].annule) { const { error } = await sb.from("rendez_vous").update({ statut: "prevu" }).in("id", R.map(r => r.id)); if (error) throw error; return; }
    /* déjà refermé autrement entre-temps : pas de 2e bloc « Fermé » au même moment (il faudrait le rouvrir 2 fois) */
    const q = await sb.from("rendez_vous").select("id,cliente_id,titre,debut,statut").in("debut", R.map(r => r.debut)).neq("statut", "annule"); if (q.error) throw q.error;
    const la = new Set((q.data || []).filter(x => !x.cliente_id && /^(Fermé|🔒 Journée fermée)/.test(x.titre || "")).map(x => +new Date(x.debut)));
    const N = R.filter(r => !la.has(+new Date(r.debut))).map(r => ({ cliente_id: null, prestation_id: null, titre: r.titre, debut: r.debut, fin: r.fin, prix: null }));
    if (N.length) { const { error } = await sb.from("rendez_vous").insert(N); if (error) throw error; }
  }

  function montre(t, apres) {
    if (!t || !window.__bandeau) return dit("Créneau réouvert ✓");
    /* dit() garde la petite vibration de réussite et rend les boutons en attente ; son mot du haut, lui, ne se montre pas : le bandeau le dit déjà */
    dit("✓"); const z = E.querySelector(".toast"); if (z) z.classList.remove("on");
    const n = jours(t.rows).length;
    window.__bandeau.montre({ titre: n > 1 ? `${n} jours réouverts ✓` : "Créneau réouvert ✓", sous: quand(t.rows), bouton: "Refermer", ms: 10000, fait: async () => {
      try { await remet(t); } catch (x) { console.error(x); dit("Oups, ça n’a pas marché. Réessaie."); return false; }
      if (!t.rows[0].annule) document.dispatchEvent(new CustomEvent("loginail-ferme", { detail: { jours: jours(t.rows), refait: true } }));   /* un férié refermé (feries-fermes.js) */
      /* l'une APRÈS l'autre : en même temps, jour-complet.js perdait son verrou « 🔒 Journée fermée » et l'écran disait encore « Ouvert » */
      try { await chargeSemaine(); await chargeVisites(); } catch (x) { console.error(x); }
      try { remetMessage(t); } catch (x) { console.warn(x); }
      rendu(); if (apres) try { apres(); } catch (x) { console.warn(x); }
      dit(n > 1 ? `${n} jours refermés ✓` : "Créneau refermé ✓");
    } });
  }
  window.__rouvert = { avant, montre, quand };
})();
