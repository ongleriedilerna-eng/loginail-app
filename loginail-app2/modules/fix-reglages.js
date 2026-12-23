/* ===== 04/12 · Corrections « Mon site » et « Réglages » (audit v10, docs/preuves/v10-audit-0412/reglages.md) =====
   Marie a choisi « Réparer d'abord » : on répare l'appli d'aujourd'hui (v9), sans la redessiner.
   Chargé en DERNIER (après v9-clientes.js). Ce fichier ne change aucune donnée : il contrôle, il prévient, il remet les boutons qui manquent.
   R-03 la fenêtre « Mes horaires » lisible · R-04 / R-05 rien d'accepté à l'envers, rien de corrigé en silence ·
   R-07 « Garder tes changements ? » avant de fermer · R-15 l'aperçu de Mon site en ligne · R-19 la barre du haut arrête les touchers ·
   R-26 « Supprimer … ? » avant d'effacer une prestation · R-27 la croix de la fiche prestation ramène à la liste · R-37 titres sous la croix */
(function () {
  if (typeof E === "undefined" || !E) return;
  const $q = (s, r) => (r || document).querySelector(s);
  const fc = () => E.querySelector(".feuille .fc");
  const ouverte = () => E.classList.contains("fe");

  const st = document.createElement("style");
  st.id = "fix-reglages";
  st.textContent = `
#E .fc .fx-pre{margin:0 0 4px 2px;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fc .fx-av{margin:2px 2px 10px;font:500 14px/1.35 Jost,sans-serif;color:#B3261E;text-align:left}
/* R-07 / R-26 / R-27 : la petite question posée dans la fenêtre */
#E .fc .fx-q{margin:12px 0 4px;padding:14px 16px;border-radius:18px;background:#fff;box-shadow:0 1px 2px rgba(28,43,75,.06),0 0 0 1px rgba(28,43,75,.06);text-align:left}
#E .fc .fx-q b{display:block;font:500 16px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .fc .fx-q p{margin:4px 0 0;font:400 14px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fc .fx-q .fx-bts{display:flex;gap:8px;margin-top:12px}
#E .fc .fx-q .fx-bts button{flex:1;min-height:44px;border-radius:99px;border:0;font:500 15px Jost,sans-serif;cursor:pointer;padding:0 12px}
#E .fc .fx-q .fx-plein{background:var(--n9-nuit,#1C2B4B);color:#fff}
#E .fc .fx-q .fx-clair{background:var(--n9-past,#E6F1FB);color:var(--n9-nuit,#1C2B4B)}
#E .fc .fx-q .fx-rouge{background:#B3261E;color:#fff}
/* R-37 : un titre centré ne passe plus sous la croix */
#E .fc>h3.fx-h3c{padding-left:40px!important;padding-right:40px!important;box-sizing:border-box}
/* R-15 : site en ligne, « Partager » était posé sur le nom ; on partage avec le rond en haut à droite (même action) */
html.v9 #E .vue[data-p="si"] .v-apercu [data-v-partage]{display:none!important}
/* R-19 : quand la barre du haut se voit, elle arrête les touchers : fait par gestes-iphone.js (classe .gi-vu, D329), sur les 4 écrans */
`;
  document.head.appendChild(st);

  /* ================= la fenêtre « Mes horaires » (sa liste : horaires-epures.js ; une heure de fin avant le début n'y existe plus) ================= */
  const estH = f => !!(f && f.querySelector('[data-cs-ok="horaires"]') && __horaires.de(f));
  /* ce qui a été choisi (pour savoir si quelque chose a changé) */
  const etatH = f => JSON.stringify(__horaires.lire(__horaires.de(f)));

  /* ================= R-27 : la fiche d'une prestation ================= */
  const estP = f => !!(f && f.querySelector('[data-cs-ok="presta"]'));
  const etatP = f => JSON.stringify([...f.querySelectorAll("input,textarea,select")].filter(i => i.type !== "file").map(i => i.value)
    /* 23/12 : ce qui est choisi, lu sur le bouton, jamais sur ses classes : le bouton qui gonfle sous le doigt (barre-doigt.js) passait pour un changement, et le retour au pouce repartait en arrière */
    .concat([...f.querySelectorAll(".on")].map(x => [...x.attributes].filter(a => /^data-(cs|pf)-/.test(a.name)).map(a => a.name + "=" + a.value).join()).filter(Boolean))
    .concat([...f.querySelectorAll(".pf-ph img")].map(x => x.getAttribute("src"))));   /* une photo ajoutée ou retirée compte aussi */

  /* chaque fois que la fenêtre change, on prépare ce qu'il faut */
  function prepare() {
    const f = fc(); if (!f) return;
    /* R-37 : un titre centré laisse la place de la croix */
    const h3 = f.querySelector(":scope>h3"); if (h3 && !h3.classList.contains("fx-h3c") && f.querySelector(":scope>.fe-x") && getComputedStyle(h3).textAlign === "center") h3.classList.add("fx-h3c");
    /* R-22 : la fenêtre porte le nom de sa ligne */
    /* 08/12 : le titre est posé directement dans legal.js ; « Bon à savoir » est maintenant la fenêtre des toilettes, du parking… (bon-a-savoir.js) */
    /* R-18 : l'adresse web : « loginail.fr/ » devant le champ, et prévenir que l'ancien lien ne marchera plus */
    const sl = f.querySelector("#site-slug");
    if (sl && !sl.hasAttribute("data-fx")) { sl.setAttribute("data-fx", ""); if (h3) h3.textContent = "Mon adresse web";
      sl.insertAdjacentHTML("beforebegin", '<div class="fx-pre" aria-hidden="true">loginail.fr/</div>');
      if (S.site && S.site.en_ligne) { const v0 = sl.value; sl.addEventListener("input", () => { const w = f.querySelector(".fx-av"); if (sl.value.trim() !== v0 && !w) sl.insertAdjacentHTML("afterend", '<p class="fx-av" role="note">Si tu changes ton adresse, ton ancien lien (Instagram, cartes de visite) ne marchera plus.</p>'); else if (sl.value.trim() === v0 && w) w.remove(); }); } }
    if (estH(f)) {
      const ok = f.querySelector('[data-cs-ok="horaires"]');
      if (!ok.hasAttribute("data-fx")) { ok.setAttribute("data-fx", "");
        f.__fxH = etatH(f); f.__fxFini = false; }
    }
    if (estP(f)) {
      const ok = f.querySelector('[data-cs-ok="presta"]');
      if (!ok.hasAttribute("data-fx")) { ok.setAttribute("data-fx", ""); f.__fxP = null;
        /* « Mon site » refait la fenêtre sans sa croix : on la remet (comme prestations.js le fait pour la liste) */
        if (!f.querySelector(":scope>.fe-x")) f.insertAdjacentHTML("afterbegin", '<button class="fe-x" data-a="fermer" aria-label="Revenir à la liste">×</button>');
        setTimeout(() => { if (f.contains(ok)) f.__fxP = etatP(f); }, 350); }
    }
  }
  let rafP = 0;
  new MutationObserver(() => { if (!rafP) rafP = requestAnimationFrame(() => { rafP = 0; prepare(); }); }).observe(E, { childList: true, subtree: true });

  /* ---------- la question dans la fenêtre ---------- */
  function question(f, titre, texte, boutons, ancre) {
    const v = f.querySelector(".fx-q"); if (v) v.remove();
    const h = `<div class="fx-q" role="alertdialog" aria-label="${esc(titre)}"><b>${esc(titre)}</b>${texte ? `<p>${esc(texte)}</p>` : ""}<div class="fx-bts">${boutons.map(b => `<button type="button" class="${b[1]}" data-fx-q="${b[0]}">${esc(b[2])}</button>`).join("")}</div></div>`;
    if (ancre) ancre.insertAdjacentHTML("afterend", h); else { const t = f.querySelector(":scope>.sous") || f.querySelector(":scope>h3"); if (t) t.insertAdjacentHTML("afterend", h); else f.insertAdjacentHTML("afterbegin", h); }
    const q = f.querySelector(".fx-q"); if (q && q.scrollIntoView) q.scrollIntoView({ block: "nearest" });
    return q;
  }
  const versListe = f => { f.innerHTML = MSF["ms-presta"](); const z = f.closest(".feuille"); if (z) z.scrollTop = 0; };

  /* 23/12 : le retour au pouce demande d'abord si elle a écrit quelque chose (fleche-retour.js) */
  window.__fxPrestaChange = () => { const f = fc(); return estP(f) && !!f.__fxP && etatP(f) !== f.__fxP; };

  /* les touchers : sur window, AVANT contenu.js et app2.js (qui écoutent sur document) */
  window.addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    const f = fc(); if (!f || !f.contains(t) && !t.closest('.voile,[data-a="fermer"]')) return;
    const stop = () => { e.stopPropagation(); e.preventDefault(); };

    /* réponses aux questions */
    const r = t.closest("[data-fx-q]");
    if (r && f.contains(r)) { stop(); const k = r.dataset.fxQ, q = r.closest(".fx-q");
      if (k === "reste") { q.remove(); return; }
      if (k === "garde") { q.remove(); const ok = f.querySelector('[data-cs-ok="horaires"]'); if (ok) ok.click(); return; }
      if (k === "jette") { f.__fxFini = true; q.remove(); ferme(); return; }
      if (k === "liste") { versListe(f); return; }
      if (k === "suppr") { const b = f.querySelector("[data-cs-sup]"); if (b) { b.setAttribute("data-fx-oui", ""); b.click(); } return; }
      return; }

    /* horaires enregistrés : plus de question en fermant */
    const ok = t.closest('[data-cs-ok="horaires"]');
    if (ok && f.contains(ok)) { f.__fxFini = true; return; }

    /* R-26 : supprimer une prestation demande d'abord */
    const sup = t.closest("[data-cs-sup]");
    if (sup && f.contains(sup)) { if (sup.hasAttribute("data-fx-oui")) return;
      stop(); const nom = (f.querySelector(":scope>h3") || {}).textContent || "", plus = /petit plus|cette option/.test(sup.textContent);
      question(f, `Supprimer ${nom.trim() ? "« " + nom.trim() + " »" : plus ? "cette option" : "cette prestation"} ?`, "Elle disparaît de ton Planning et de ton site. Tes anciens rendez-vous restent.",
        [["reste", "fx-clair", "Annuler"], ["suppr", "fx-rouge", "Supprimer"]], sup);
      return; }

    /* fermer (croix, ou toucher à côté) */
    const x = t.closest('[data-a="fermer"],.voile'); if (!x || !ouverte()) return;
    if (estH(f) && !f.__fxFini && f.__fxH && etatH(f) !== f.__fxH) { stop();   /* R-07 */
      question(f, "Garder tes changements ?", "Tu as changé tes horaires sans enregistrer.", [["jette", "fx-clair", "Ne pas garder"], ["garde", "fx-plein", "Enregistrer"]]);
      return; }
    if (estP(f)) { stop();   /* R-27 : retour à la liste, et une question si elle a écrit quelque chose */
      if (f.__fxP && etatP(f) !== f.__fxP) question(f, "Quitter sans enregistrer ?", "Ce que tu as changé sera perdu.", [["reste", "fx-clair", "Continuer"], ["liste", "fx-plein", "Quitter"]]);
      else versListe(f);
      return; }
  }, true);

  /* R-07 : fermée autrement (glissée vers le bas, ou depuis le bord) alors que des horaires n'étaient pas enregistrés → on la remonte et on demande */
  let avant = ouverte();
  new MutationObserver(() => { const o = ouverte(); if (o === avant) return; avant = o; if (o) return;
    const f = fc(); if (!f || !estH(f) || f.__fxFini || !f.__fxH || etatH(f) === f.__fxH) return;
    setTimeout(() => { if (ouverte() || !estH(f)) return; E.classList.add("fe");
      question(f, "Garder tes changements ?", "Tu as changé tes horaires sans enregistrer.", [["jette", "fx-clair", "Ne pas garder"], ["garde", "fx-plein", "Enregistrer"]]);
      const z = f.closest(".feuille"); if (z) z.scrollTop = 0; }, 120);
  }).observe(E, { attributes: true, attributeFilter: ["class"] });
})();
