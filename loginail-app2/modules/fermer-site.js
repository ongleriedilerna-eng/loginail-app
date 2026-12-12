/* ===== 11/12 · « Fermer mon salon » = fermer ses dispos SUR LE SITE (Marie, version A) =====
   Marie : « quand j'appuie sur le chiffre du calendrier, en jour / 3 jours / semaine, il faut que ça me propose si je veux fermer
   ce jour de mon salon sur le site, pour pas qu'on puisse réserver ».
   - 3 jours et Semaine : toucher la date en haut d'une colonne = petite fenêtre « Fermer ce jour sur mon site » (ou « Rouvrir »)
     + « Voir ma journée » (ce que faisait le toucher avant).
   - Jour : toucher le chiffre du jour DÉJÀ choisi (le rond foncé) = la même fenêtre ; toucher un autre chiffre change de jour, comme avant.
   - Toucher un bloc « Fermé » du planning = la même fenêtre, avec « Rouvrir ce jour sur mon site » (avant : « Annuler le rendez-vous »).
   Fermer = un bloc « Fermé » sur toute la journée (exactement comme la grande fenêtre « Fermer mon salon », suite.js) :
   le site voit la journée prise, ses clientes gardent leur rendez-vous, elle peut toujours en noter à la main.
   Rouvrir = on retire tous les blocs « Fermé » de ce jour (et l'ancien verrou « 🔒 Journée fermée » de jour-complet.js).
   Les jours passés ne se ferment pas : le toucher garde son ancien geste.
   Chargé TÔT (juste après demo-salon.js) : son toucher passe avant ceux du Planning. Tout le reste (E, S, sb, ouvre…) est lu au moment du toucher. */
(function () {
  const FERME_RE = /^(Fermé|🔒 Journée fermée)/;
  const debutJ = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const lendemain = d => { const x = debutJ(d); x.setDate(x.getDate() + 1); return x; };
  const nomJ = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOIS[d.getMonth()]}`;
  const court = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()}`;
  const entier = r => new Date(r.fin) - new Date(r.debut) >= 20 * 36e5;
  let ICI = null, passe = false, occupe = false;

  /* ce jour-là : les blocs « Fermé » et le nombre de clientes (on demande à la base : un jour dans 3 semaines n'est pas forcément chargé) */
  async function lireJour(d) {
    const a = debutJ(d), b = lendemain(d);
    let L = null;
    try { const q = await sb.from("rendez_vous").select("id,cliente_id,titre,debut,fin,statut").lt("debut", b.toISOString()).gt("fin", a.toISOString()).neq("statut", "annule"); if (!q.error && Array.isArray(q.data)) L = q.data; } catch (x) {}
    L = (L || []).concat(S.tous || [], S.rdv || [])
      .filter((r, i, l) => r && r.statut !== "annule" && new Date(r.debut) < b && new Date(r.fin) > a && l.findIndex(y => y && y.id === r.id) === i);
    return { fermes: L.filter(r => !r.cliente_id && FERME_RE.test(r.titre || "")), n: L.filter(r => r.cliente_id).length };
  }

  async function feuille(d, voir) {
    const { fermes, n } = await lireJour(d);
    ICI = { d, voir, fermes };
    const tout = fermes.some(entier), partiel = !tout && fermes.length > 0;
    const moment = partiel ? (fermes.every(r => new Date(r.debut).getHours() >= 12) ? "l’après-midi" : fermes.every(r => new Date(r.fin).getHours() <= 13) ? "le matin" : "une partie de la journée") : "";
    const qui = n ? `${n} rendez-vous` : "Personne pour l’instant";
    const garde = n ? (n > 1 ? " Tes clientes gardent leur rendez-vous." : " Ta cliente garde son rendez-vous.") : "";
    const VOIR = voir ? `<button class="btn clair fs-b" data-fs="voir">Voir ma journée</button>` : "";
    /* 11/12 (autre session, Marie : « même si ce jour-là est fermé, je devrais pouvoir noter des rdv à la main ») : gardé ici aussi */
    const NOTER = typeof window.ouvreNouveauRdv === "function" ? `<button class="btn clair fs-b" data-fs="noter">Noter un rendez-vous ce jour-là</button>` : "";
    /* 12/12 (Marie : « fermer ce jour et 2-3 jours à côté ») : la grande fenêtre « Fermer mon salon » (suite.js), en Mois, ce jour déjà choisi ;
       elle touche ou glisse sur les jours d'à côté. data-plus : jour-complet.js ne cache pas ce bouton. */
    const dj = debutJ(d), PLUS = `<button class="btn clair fs-b" data-su="conges" data-plus="1" data-j="${dj.getFullYear()}-${String(dj.getMonth() + 1).padStart(2, "0")}-${String(dj.getDate()).padStart(2, "0")}">Fermer plusieurs jours</button>`;
    let corps;
    if (tout) corps = `<div class="sous">Fermé sur ton site</div>
      <div class="jc-note fs-t">Ton site ne prend aucune réservation ce jour-là. Toi, tu peux toujours noter une cliente.</div>
      <button class="btn fs-b" data-fs="rouvre">Rouvrir ce jour sur mon site</button>${NOTER}${VOIR}`;
    else if (partiel) corps = `<div class="sous">${qui} · fermé ${moment} sur ton site</div>
      <div class="jc-note fs-t">Ton site ne prend personne ${moment}.${garde}</div>
      <button class="btn fs-b" data-fs="ferme">Fermer toute la journée sur mon site</button>
      <button class="btn clair fs-b" data-fs="rouvre">Rouvrir ${moment} sur mon site</button>${PLUS}${NOTER}${VOIR}`;
    else corps = `<div class="sous">${qui}</div>
      <div class="jc-note fs-t">Si tu le fermes, ton site ne prend plus de réservation ce jour-là.${garde} Toi, tu peux toujours noter une cliente.</div>
      <button class="btn fs-b" data-fs="ferme">Fermer ce jour sur mon site</button>${PLUS}${VOIR}`;
    ouvre(`<h3 class="fs-titre">${esc(nomJ(d))}</h3>${corps}`);
  }

  async function recharge(msg) {
    ferme();
    try { await chargeSemaine(); } catch (x) { console.error(x); }
    try { chargeVisites(); } catch (x) {}
    rendu(); dit(msg);
  }

  async function fermerJour(d, btn) {
    const a = debutJ(d), b = new Date(a); b.setHours(23, 59, 0, 0);
    const { error } = await sb.from("rendez_vous").insert({ cliente_id: null, prestation_id: null, titre: "Fermé", debut: a.toISOString(), fin: b.toISOString(), prix: null });
    if (error) { console.error(error); btn.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
    document.dispatchEvent(new CustomEvent("loginail-ferme", { detail: { jours: [a], moment: "jour" } }));
    await recharge(`${court(d)} fermé sur ton site ✓`);
  }

  async function rouvrirJour(d, btn) {
    const ids = (ICI && ICI.fermes || []).map(r => r.id);
    if (ids.length) {
      let { error } = await sb.from("rendez_vous").delete().in("id", ids);
      if (error) ({ error } = await sb.from("rendez_vous").update({ statut: "annule" }).in("id", ids));   /* si l'effacement est refusé : on l'annule */
      if (error) { console.error(error); btn.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
    }
    await recharge(`${court(d)} rouvert sur ton site ✓`);
  }

  /* les touchers (avant le Planning, agenda-vues.js, et avant la fiche du rendez-vous) */
  addEventListener("click", e => {
    if (passe || typeof S === "undefined" || typeof E === "undefined" || !E || S.onglet !== "ag") return;
    const t = e.target; if (!t || !t.closest || t.closest(".feuille")) return;
    const tj = t.closest('.vue.on[data-p="ag"] .av-tj[data-av-j]');
    const sj = !tj && t.closest('.vue.on[data-p="ag"] .semaine button[data-jour].on');
    const bl = !tj && !sj && t.closest('.vue.on[data-p="ag"] [data-rdv]');
    let d = null, voir = false;
    if (tj) { d = new Date(tj.dataset.avJ); voir = true; }
    else if (sj) d = new Date(sj.dataset.jour);
    else if (bl) {
      const r = (S.tous || []).concat(S.rdv || []).find(x => x && String(x.id) === bl.dataset.rdv);
      if (!r || r.cliente_id || !FERME_RE.test(r.titre || "")) return;
      d = new Date(r.debut); voir = !E.querySelector('.vue.on[data-p="ag"] .pap');
    }
    else return;
    if (isNaN(d) || debutJ(d) < debutJ(new Date())) return;   /* un jour passé : le geste d'avant */
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    feuille(d, voir).catch(x => { console.error(x); dit("Oups, ça n’a pas marché. Réessaie."); });
  }, true);

  document.addEventListener("click", async e => {
    const a = e.target.closest && e.target.closest("[data-fs]"); if (!a || !ICI) return;
    e.stopPropagation(); e.preventDefault();
    const k = a.dataset.fs, d = ICI.d;
    if (k === "voir") {
      ferme(); passe = true;
      try { const iso0 = debutJ(d).getTime(), b = [...E.querySelectorAll('.vue.on[data-p="ag"] .av-tj[data-av-j]')].find(x => debutJ(new Date(x.dataset.avJ)).getTime() === iso0); if (b) b.click(); else { S.jour = new Date(d); rendu(); } }
      finally { passe = false; }
      return;
    }
    if (k === "noter") { ICI = null; ferme(); return window.ouvreNouveauRdv(null, null, null, { jourChoisi: debutJ(d) }); }
    if (occupe) return; occupe = true; a.disabled = true;
    try { if (k === "ferme") await fermerJour(d, a); else if (k === "rouvre") await rouvrirJour(d, a); }
    finally { occupe = false; }
  }, true);

  const st = document.createElement("style"); st.id = "fermer-site-css";
  st.textContent = `#E .feuille .fs-titre{text-transform:none}
#E .feuille .fs-t{margin:12px 2px 4px;text-align:center}
#E .feuille .fs-b{display:block;width:100%;margin-top:12px}
#E .feuille .fs-b+.fs-b{margin-top:8px}`;
  document.head.appendChild(st);
})();
