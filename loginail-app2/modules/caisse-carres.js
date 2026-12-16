/* ===== 15/12 (Marie : « espèces, carte, virement et acompte en ligne […] faire 4 carrés ») =====
   Dans « Ma caisse » : les 4 lignes (Espèces, Carte, Virement, Acomptes en ligne) deviennent 4 carrés, 2 par 2.
   Mêmes montants qu'avant (tickets du mois). « Acomptes en ligne » = tous les acomptes payés en ligne, par carte comme par PayPal (D297). */
(() => {
  if (typeof feuilleCaisse !== "function") return;
  const st = document.createElement("style");
  st.textContent = `#E .cc4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
#E .cc4>div{background:#fff;border-radius:20px;padding:14px 14px 13px;display:flex;flex-direction:column;gap:6px;min-width:0;box-shadow:0 1px 2px rgba(28,43,75,.06)}
#E .cc4 small{font-size:13px;color:var(--gris,#776D64);line-height:1.2}
#E .cc4 b{font-size:22px;font-weight:600;letter-spacing:-.01em;line-height:1.1;white-space:nowrap}`;
  document.head.appendChild(st);
  const avant = feuilleCaisse;
  feuilleCaisse = function () {
    const x = avant.apply(this, arguments);
    try {
      const fc = E.querySelector(".feuille .fc"), lignes = fc ? [...fc.querySelectorAll(".liste .ligne")] : [];
      const esp = lignes.find(l => /^Espèces/.test((l.querySelector(".t") || {}).textContent || "")); if (!esp || fc.querySelector(".cc4")) return x;
      const liste = esp.parentNode, L = duMois();
      const par = k => L.filter(t => t.moyen === k).reduce((a, t) => a + (+t.paye_au_salon || 0), 0), enl = L.reduce((a, t) => a + (+t.acompte_deduit || 0), 0);
      const c = [["Espèces", par("especes")], ["Carte", par("carte")], ["Virement", par("virement")], ["Acomptes en ligne", enl]];
      /* 16/12 (D315) : payé avec son lien (PayPal…) : un 5e carré, seulement s'il y en a ce mois-ci */
      const li = L.filter(t => t.details && t.details.paye_par && t.details.paye_par.par === "lien").reduce((a, t) => a + (+t.paye_au_salon || 0), 0);
      if (li > 0) c.push(["Par mon lien", li]);
      lignes.filter(l => l.parentNode === liste && !l.dataset.a).forEach(l => l.remove());   /* « Avant Loginail » (data-a="avant") reste une ligne */
      const g = `<div class="cc4">${c.map(([t, v]) => `<div><small>${t}</small><b>${euros(v) || "0 €"}</b></div>`).join("")}</div>`;
      if (liste.children.length) liste.insertAdjacentHTML("afterend", g); else { liste.insertAdjacentHTML("afterend", g); liste.remove(); }
    } catch (e) {}
    return x;
  };
})();
