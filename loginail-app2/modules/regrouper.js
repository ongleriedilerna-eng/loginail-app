/* ===== 20/12 (Marie : « ça me gave si j'ai des clientes à partir de 15 h et si sur le site une fille réserve pour 8 h » ;
   maquette tel/regrouper-2012, « Ouais, en vrai, c'est bien » ; « tu peux le coder et tout ») : REGROUPER MES RENDEZ-VOUS (D358). =====
   Un réglage, ÉTEINT au départ (20/12 soir : ligne + flèche + fenêtre qui explique, plus d’interrupteur), dans Mon site › Mes réservations (et Réglages › Réservation en ligne), sous « Qui peut réserver ».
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
  /* 20/12 (Marie : « non pas mettre une pilule […] plutôt une flèche comme mes prestations ; elle clique dessus et il y a l'explication
     de qu'est-ce que c'est exactement et à quoi ça sert ; là, elle décide si ou non elle active ») :
     la ligne = nom + « Oui » / « Non » + flèche, comme « Qui peut réserver » ; la toucher ouvre la fenêtre qui explique, puis le choix. */
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const resume = () => on() ? "Oui" : "Non";
  const ligne = (cl = " mr-dep") => `<div class="v9l${cl}" data-rg="ligne" role="button"><div class="v9l-ico">${ICO}</div><div class="v9l-txt"><b>Regrouper mes rendez-vous</b></div><span class="v9l-val mr-v rg-v">${resume()}</span>${CHEV}</div>`;

  const COCHE = '<svg width="13" height="10" viewBox="0 0 13 10"><path d="M1.5 5l3.5 3.5L11.5 1.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const choix = (k, t, s, oui) => `<button class="qr-ch${oui ? " on" : ""}" data-rg="choix" data-k="${k}" role="radio" aria-checked="${oui}"><span class="qr-t"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span><span class="qr-co">${COCHE}</span></button>`;
  /* l'exemple : une cliente à 15 h, prestation d'1 h 30 */
  const heure = (h, t, cl) => `<div class="rg-h${cl ? " " + cl : ""}"><span class="rg-hh">${h}</span><span class="rg-ht">${t}</span></div>`;
  function feuille() {
    const oui = on();
    ouvre(`<h3>Regrouper mes rendez-vous</h3><div class="sous">Sur ton site</div>
<p class="rg-p">Quand tu as déjà une cliente dans la journée, ton site propose seulement les heures <b>juste avant</b> ou <b>juste après</b> elle. Plus de trou au milieu de ta journée.</p>
<div class="rg-ex"><div class="rg-ext">Exemple : Julie a rendez-vous à 15 h</div>
${heure("8 h 00", "N’est plus proposée", "rg-non")}${heure("13 h 30", "Proposée : finit quand Julie arrive")}${heure("15 h 00", "Julie", "rg-cl")}${heure("16 h 30", "Proposée : commence quand Julie part")}</div>
<p class="qr-note">Un jour sans rendez-vous, toutes tes heures sont proposées. Toi, dans l’appli, tu notes toujours ce que tu veux.</p>
<div class="qr-liste" role="radiogroup">${choix("non", "Non", "Toutes mes heures libres sont proposées", !oui)}${choix("oui", "Oui, regrouper", "Seulement les heures collées à mes rendez-vous", oui)}</div>`);
  }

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
    const t = e.target.closest && e.target.closest('[data-rg]'); if (!t) return;
    e.stopPropagation(); e.preventDefault();
    if (t.dataset.rg === "ligne") { if (t.classList.contains("mr-dep") && t.closest(".mr-off")) return dit("Ouvre d’abord la réservation en ligne"); return feuille(); }
    if (t.dataset.rg !== "choix") return;
    const v = t.dataset.k === "oui"; if (v === on()) return;
    ecrit(v);
    t.parentElement.querySelectorAll(".qr-ch").forEach(x => { const o = x === t; x.classList.toggle("on", o); x.setAttribute("aria-checked", String(o)); });
    E.querySelectorAll(".rg-v").forEach(x => x.textContent = resume());
    dit(v ? "Rendez-vous regroupés" : "Toutes tes heures sont proposées");
  }, true);

  const st = document.createElement("style");
  st.textContent = `#E .rg-p{margin:14px 6px 0;font-size:15px;line-height:1.45;color:var(--n9-nuit,#1C2B4B)}#E .rg-p b{font-weight:500}
#E .rg-ex{margin-top:14px;background:#fff;border-radius:18px;padding:12px 16px 6px}
#E .rg-ext{font-size:13px;color:var(--n9-gris,#6E7A8E);margin-bottom:4px}
#E .rg-h{display:flex;align-items:center;gap:12px;min-height:40px;border-top:1px solid rgba(30,28,27,.07)}
#E .rg-ext + .rg-h{border-top:0}
#E .rg-hh{flex:none;width:62px;font-size:15px;font-variant-numeric:tabular-nums;color:var(--n9-nuit,#1C2B4B)}
#E .rg-ht{flex:1;min-width:0;font-size:14px;line-height:1.3;color:var(--n9-nuit,#1C2B4B)}
#E .rg-non .rg-hh{text-decoration:line-through;color:var(--n9-gris,#6E7A8E)}#E .rg-non .rg-ht{color:var(--n9-gris,#6E7A8E)}
#E .rg-cl .rg-ht{align-self:stretch;margin:5px 0;padding:0 12px;display:flex;align-items:center;border-radius:10px;background:var(--n9-nuit,#1C2B4B);color:#fff;font-weight:500}`;
  document.head.appendChild(st);
})();
