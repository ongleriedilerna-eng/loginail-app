/* ===== 20/12 (Marie : « ça me gave si j'ai des clientes à partir de 15 h et si sur le site une fille réserve pour 8 h » ;
   maquette tel/regrouper-2012, « Ouais, en vrai, c'est bien » ; « tu peux le coder et tout ») : REGROUPER MES RENDEZ-VOUS (D358). =====
   Un interrupteur, ÉTEINT au départ, dans Mon site › Mes réservations (et Réglages › Réservation en ligne), sous « Qui peut réserver ».
   Allumé : un jour où elle a déjà des clientes, le site ne propose que les heures COLLÉES à elles (finir juste quand une cliente arrive,
   ou commencer juste quand une cliente part). Un jour vide : toutes les heures, comme avant.
   Rangé dans le brouillon du site (regrouper: true), comme resaClientes : il part tout seul au serveur (app2.js pousseSite).
   LA MÊME RÈGLE sur le site (loginail-creer/resa-simu.js) et au serveur (sql/79-regrouper.sql). Elle-même, dans l'appli, note ce qu'elle veut. */
(function () {
  const br = () => (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees ? Object.assign({}, S.site.donnees) : {});
  const on = () => { const b = br(); return "regrouper" in b ? b.regrouper === true : !!(S.site && S.site.donnees && S.site.donnees.regrouper === true); };
  const pro = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  const ecrit = v => { const b = br(); if (v) b.regrouper = true; else delete b.regrouper;
    localStorage.setItem("loginail-brouillon", JSON.stringify(b));
    if (S.site) { S.site.donnees = Object.assign({}, S.site.donnees); if (v) S.site.donnees.regrouper = true; else delete S.site.donnees.regrouper; } };

  /* deux rendez-vous collés l'un à l'autre */
  const ICO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="7" rx="2.5"/><rect x="4" y="13" width="16" height="7" rx="2.5"/></svg>';
  const ligne = (cl = " mr-dep") => `<div class="v9l${cl}" data-rg="ligne"><div class="v9l-ico">${ICO}</div><div class="v9l-txt"><b>Regrouper mes rendez-vous</b><span>Pas d’heure isolée quand tu as déjà des clientes</span></div><span class="v9l-sw"><button class="sw${on() ? " on" : ""}" data-rg="sw" role="switch" aria-checked="${on()}" aria-label="Regrouper mes rendez-vous"></button></span></div>`;
  /* après « Qui peut réserver » s'il est là, sinon juste après la ligne « Réservation en ligne » */
  const place = f => f.querySelector('.mr-l [data-qr="regle"]') || f.querySelector(".mr-l .v9l.fixe");

  const si0 = VUES.si;
  VUES.si = () => { const h = si0(); if (!S.user || !S.site || !pro() || h.includes('data-rg="ligne"')) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const p = place(f); if (!p) return h;
    p.insertAdjacentHTML("afterend", ligne()); return f.innerHTML; };
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(), F = window.V9FEN; if (!S.user || !pro() || !S.site || !F) return h;
    const w = F["fl-resa-sw"]; if (w && typeof w[2] === "string" && !w[2].includes('data-rg="ligne"')) {
      const f = document.createElement("div"); f.innerHTML = w[2];
      const q = f.querySelector('[data-qr="regle"]');
      if (q) { q.insertAdjacentHTML("afterend", ligne("")); w[2] = f.innerHTML; } else w[2] = w[2].replace(/<\/div>\s*$/, ligne("") + "</div>"); }
    return h; };

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest('[data-rg="ligne"]'); if (!t) return;
    e.stopPropagation(); e.preventDefault();
    if (t.classList.contains("mr-dep") && t.closest(".mr-off")) return dit("Ouvre d’abord la réservation en ligne");
    const v = !on(); ecrit(v);
    E.querySelectorAll('[data-rg="sw"]').forEach(s => { s.classList.toggle("on", v); s.setAttribute("aria-checked", String(v)); });
    dit(v ? "Tes clientes ne verront que les heures collées à tes rendez-vous" : "Toutes tes heures libres sont proposées");
  }, true);
})();
