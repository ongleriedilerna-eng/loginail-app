/* ===== 15/12 (Marie : « dans ma caisse, une ligne avec tous les trucs qu'elle a pas encore encaissés […] j'ai pas trop envie de leur faire peur ») =====
   Dans « Ma caisse », sous « Encaissé ce mois-ci » : UNE ligne « À encaisser » (nombre de rendez-vous + montant).
   Elle la touche : la liste s'ouvre dessous ; elle touche un rendez-vous : « Encaisser » s'ouvre, comme depuis le Planning.
   Comptés : rendez-vous de clientes FINIS ce mois-ci, sans ticket, ni annulés ni absences, avec un prix ; jamais les « Cliente d'exemple » (exemples.js).
   Ton neutre, un pense-bête : pas de rouge, pas d'URSSAF, pas de « oubli ». Rien à encaisser = pas de ligne. La liste repart à zéro chaque mois. */
(() => {
  if (typeof feuilleCaisse !== "function") return;
  const AE = { ouvert: false };
  const prixR = r => { const v = typeof prixDe === "function" ? prixDe(r.prix) : parseFloat(String(r.prix || "").replace(",", ".")); return v > 0 ? +v : 0; };
  const aEncaisser = () => {
    const now = new Date(), m0 = new Date(now.getFullYear(), now.getMonth(), 1), T = new Set((S.tickets || []).map(t => t.rendez_vous_id));
    const tous = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => tous.set(r.id, Object.assign({}, tous.get(r.id) || {}, r)));
    return [...tous.values()].filter(r => r.cliente_id && !r.exemple && String(r.id).indexOf("exemple-") !== 0 && r.statut !== "annule" && r.statut !== "absente" && !T.has(r.id)
      && new Date(r.debut) >= m0 && new Date(r.fin) <= now && prixR(r) > 0).sort((a, b) => new Date(b.debut) - new Date(a.debut));
  };
  const nomDe = r => { if (r.clientes) return nomCli(r.clientes); const c = (S.clientes || []).find(x => x.id === r.cliente_id); return c ? nomCli(c) : "Cliente"; };
  const quoiDe = r => r.titre || r.prestations?.nom || ((S.prestations || []).find(p => p.id === r.prestation_id) || {}).nom || "";
  const jourDe = r => new Date(r.debut).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric" });

  const bloc = () => {
    const L = aEncaisser(); if (!L.length) return "";
    const tot = L.reduce((s, r) => s + prixR(r), 0);
    return `<div class="liste ae-bloc" style="margin-top:10px"><div class="ligne" data-ae="tout" role="button" aria-expanded="${AE.ouvert}">
        <div class="t">À encaisser<span>${L.length} rendez-vous fini${L.length > 1 ? "s" : ""} ce mois-ci</span></div><em>${euros(tot)}</em><span class="fl ae-fl">›</span></div>
      <div class="ae-l"${AE.ouvert ? "" : " hidden"}>${L.map(r => `<div class="ligne" data-ae="rdv" data-id="${r.id}" role="button"><div class="t">${esc(nomDe(r))}<span>${esc([quoiDe(r), jourDe(r)].filter(Boolean).join(", "))}</span></div><em>${euros(prixR(r))}</em><span class="fl">›</span></div>`).join("")}</div></div>`;
  };

  const st = document.createElement("style");
  st.textContent = `.ae-bloc .ae-fl{transition:transform .2s ease}.ae-bloc [aria-expanded="true"] .ae-fl{transform:rotate(90deg)}
.ae-bloc>.ligne[aria-expanded="false"],.ae-bloc .ae-l .ligne:last-child{border-bottom-color:transparent!important}.ae-bloc .ae-l .ligne{padding-left:28px}.ae-bloc .ae-l .ligne .t{font-size:14px}
@media (prefers-reduced-motion:reduce){.ae-bloc .ae-fl{transition:none}}`;
  document.head.appendChild(st);

  const avant = feuilleCaisse;
  feuilleCaisse = function () {
    const x = avant.apply(this, arguments);
    try { if (CAISSE()) { const noire = E.querySelector(".feuille .fc .cs-noire"); if (noire && !E.querySelector(".ae-bloc")) noire.insertAdjacentHTML("afterend", bloc()); } } catch (e) {}
    return x;
  };

  E.addEventListener("click", async ev => {
    const a = ev.target.closest("[data-ae]"); if (!a) return; ev.stopPropagation();
    if (a.dataset.ae === "tout") { AE.ouvert = !AE.ouvert; a.setAttribute("aria-expanded", AE.ouvert); const l = a.parentNode.querySelector(".ae-l"); if (l) l.hidden = !AE.ouvert; return; }
    const id = a.dataset.id;
    if (!(S.rdv || []).some(r => r.id === id)) {   /* « Encaisser » lit S.rdv (la semaine affichée) : un rendez-vous plus ancien est lu d'abord */
      const { data, error } = await sb.from("rendez_vous").select("*, clientes(id,prenom,nom,telephone), prestations(id,nom)").eq("id", id).single();
      if (error || !data) return dit("Pas de réseau, réessaie");
      S.rdv = (S.rdv || []).concat([data]);
    }
    feuilleEncaisser(id);
  }, true);
})();
