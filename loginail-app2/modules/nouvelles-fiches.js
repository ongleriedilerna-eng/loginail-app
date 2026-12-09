/* ===== 08/12 (Marie : « il faut qu'on puisse savoir qu'on a une nouvelle fiche : un rond aussi sur la fiche, pas que sur le bas ») =====
   Une fiche créée par une réservation sur le site (en_ligne_a_voir, voir nouvelle.js) :
   · tout en haut de Clientèle (au-dessus de « À relancer ») : « Nouvelle fiche » (ou « 3 nouvelles fiches »), sa ligne avec un rond,
     « Rendez-vous le 17 déc., pris en ligne » ; avant, elle restait à sa lettre (E pour Emma) et seul le rond du bas se voyait ;
   · le même rond à côté de son nom sur ses rendez-vous (Accueil, Planning).
   Tout s'éteint dès que la fiche est ouverte (nouvelle.js remet en_ligne_a_voir à faux). Pas pendant une recherche. */
(function () {
  const ACC = "var(--v-acc,#1C2B4B)";
  const st = document.createElement("style");
  st.textContent = `
#E .nf-k{margin:18px 0 6px -2px;font:500 13px Jost,sans-serif;color:var(--n9-gris,#7A8496)}
#E .nf-carte{margin:0 14px 0 -6px!important;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
#E .nf-carte .cli{position:relative}
#E .nf-carte .cli::after{content:"";position:absolute;right:38px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:${ACC}}
#E .nf-carte .cli .t span{color:var(--n9-nuit,#1F2B40)!important}
#E .nf-pt{display:inline-block;width:8px;height:8px;border-radius:50%;background:${ACC};margin-left:7px;vertical-align:2px;flex:none}
#E .pr.v9-suiv .nf-pt,#E .v-l.v9-suiv .nf-pt{background:#fff}`;
  document.head.appendChild(st);

  const neuves = () => (S.clientes || []).filter(c => c.en_ligne_a_voir);
  const bloc = () => {
    const v = E.querySelector(".vue.on"); if (!v || S.onglet !== "cl") return;
    const L = S.cherche ? [] : neuves(), deja = v.querySelector(".nf-bloc"), cle = L.map(c => c.id).join(",");
    if (deja && deja.dataset.cle === cle) return; if (deja) deja.remove(); if (!L.length) return;
    const ap = v.querySelector(".su-rel") || v.querySelector(".k"); if (!ap) return;
    const lignes = L.map(c => { const o = v.querySelector(`.cli[data-cli="${c.id}"]:not(.nf-bloc .cli)`); if (!o) return "";
      const x = o.cloneNode(true); x.removeAttribute("id"); x.classList.remove("neuve"); x.querySelectorAll(".nv").forEach(e => e.remove());
      const s = x.querySelector(".t span"), w = (S.vis || {})[c.id];
      if (s) s.textContent = w && w.proch ? "Rendez-vous le " + jourCourt(w.proch) + ", pris en ligne" : "Réservé en ligne"; return x.outerHTML; }).join("");
    if (!lignes) return;
    const cls = ((v.querySelector(".cli[data-cli]:not(.nf-bloc .cli)") || {}).parentElement || {}).className || "";
    ap.insertAdjacentHTML("beforebegin", `<div class="nf-bloc" data-cle="${cle}"><div class="nf-k">${L.length > 1 ? L.length + " nouvelles fiches" : "Nouvelle fiche"}</div><div class="nf-carte ${cls}">${lignes}</div></div>`);
  };
  const ronds = () => {
    const v = E.querySelector(".vue.on"); if (!v || S.onglet === "cl") return;
    const ids = new Set(neuves().map(c => c.id)), tous = (S.rdv || []).concat(S.tous || []);
    v.querySelectorAll("[data-rdv]").forEach(el => { const r = tous.find(x => String(x.id) === el.dataset.rdv);
      const on = !!(r && r.cliente_id && ids.has(r.cliente_id)), pt = el.querySelector(".nf-pt");
      /* le rond va juste après son NOM (jamais après l'heure : on aurait dit un point final) */
      if (on && !pt) { const nom = nomCli((S.clientes || []).find(c => c.id === r.cliente_id) || {}).trim();
        const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let t, ici = null;
        while ((t = w.nextNode())) { const v = t.nodeValue.trim(); if (v && (v === nom || (!ici && v.startsWith(nom)))) { ici = t; if (v === nom) break; } }
        if (ici) { const i = document.createElement("i"); i.className = "nf-pt"; i.setAttribute("role", "img"); i.setAttribute("aria-label", "Nouvelle fiche"); ici.after(i); } }
      else if (!on && pt) pt.remove(); });
  };
  let att = 0;
  const tout = () => { att = 0; try { bloc(); ronds(); } catch (e) { console.warn(e); } };
  const go = () => { if (typeof E === "undefined" || !E) return setTimeout(go, 200);
    new MutationObserver(() => { if (!att) att = requestAnimationFrame(tout); }).observe(E, { childList: true, subtree: true }); tout(); };
  go();
})();
