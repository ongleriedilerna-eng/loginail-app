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
/* ---------- R-03 : une ligne par jour (le nom « cs-h » servait aussi à un grand titre de creer-site.js) ---------- */
#E .fc .cs-h[data-cs-j]{display:grid!important;grid-template-columns:1fr auto!important;align-items:center!important;gap:8px 10px!important;padding:12px 16px!important;margin:0!important;border:0!important;border-bottom:.5px solid rgba(31,43,64,.1)!important;font:400 16px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;text-transform:none!important;letter-spacing:0!important;text-align:left!important}
#E .fc .cs-h[data-cs-j]:last-child{border-bottom:0!important}
#E .fc .cs-h[data-cs-j]>b{font:500 16px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;margin:0!important}
#E .fc .cs-h[data-cs-j]>span{justify-self:end}
#E .fc .cs-h[data-cs-j] .cs-f{font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fc :is(.cs-h[data-cs-j],.cs-p) .cs-hr{grid-column:1/-1;display:flex!important;align-items:center;gap:10px;font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin:0}
#E .fc .cs-p .cs-hr{margin-top:10px}
#E .fc .cs-p:not(.on) .cs-hr,#E .fc .cs-h[data-cs-j].ferme .cs-hr{display:none!important}
#E .fc :is(.cs-h[data-cs-j],.cs-p) .cs-hr :is(input,select){flex:1;min-width:0;height:44px;box-sizing:border-box;border:0;border-radius:12px;background:var(--n9-past,#E6F1FB)!important;padding:0 10px;font:500 16px Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;-webkit-text-fill-color:currentColor;text-align:center;text-align-last:center;-webkit-appearance:none;appearance:none;line-height:44px!important;cursor:pointer}
#E .fc :is(.cs-h[data-cs-j],.cs-p) .cs-hr select.fx-faux{box-shadow:inset 0 0 0 1.5px #B3261E}
#E .fc :is(.cs-h[data-cs-j],.cs-p) .sw:not(.on){background:#E3E8EF!important}   /* plus de beige sur l'interrupteur éteint */
#E .fc .fx-pre{margin:0 0 4px 2px;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fc .fx-av{margin:2px 2px 10px;font:500 14px/1.35 Jost,sans-serif;color:#B3261E;text-align:left}
#E .fc .fx-err{grid-column:1/-1;margin:2px 0 0;font:500 14px/1.35 Jost,sans-serif;color:#B3261E}
#E .fc .fx-note{grid-column:1/-1;margin:2px 0 0;font:400 13.5px/1.35 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fc .fx-bloque{margin:12px 4px 0;text-align:center;font:500 14px/1.35 Jost,sans-serif;color:#B3261E}
#E .fc [data-cs-ok][disabled]{opacity:.45}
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

  /* ================= les heures : « 9 h », « 9 h 30 » (jamais « 09:00 ») ================= */
  const hh = v => { const m = /^(\d{1,2}):(\d{2})/.exec(v || ""); return m ? +m[1] + " h" + (m[2] === "00" ? "" : " " + m[2]) : ""; };
  const QUARTS = []; for (let m = 5 * 60; m <= 23 * 60 + 45; m += 15) QUARTS.push(String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"));
  /* le champ d'heure du téléphone (écrit « 09:00 ») devient une liste « 9 h, 9 h 15… » ; contenu.js lit toujours .value (« 09:00 ») */
  function enListe(inp) {
    const v = /^\d{2}:\d{2}$/.test(inp.value) ? inp.value : "", L = QUARTS.slice(); if (v && !L.includes(v)) { L.push(v); L.sort(); }
    const s = document.createElement("select");
    [...inp.attributes].forEach(a => { if (!["type", "value"].includes(a.name)) s.setAttribute(a.name, a.value); });
    s.innerHTML = (v ? "" : '<option value="" selected>Choisir</option>') + L.map(x => `<option value="${x}"${x === v ? " selected" : ""}>${hh(x)}</option>`).join("");
    if (!s.getAttribute("aria-label")) s.setAttribute("aria-label", inp.hasAttribute("data-cs-de") ? "Ouverture" : inp.hasAttribute("data-cs-a") ? "Fermeture" : inp.hasAttribute("data-cs-pd") ? "Début de la pause" : "Fin de la pause");
    inp.replaceWith(s);
  }

  /* ================= R-04 / R-05 : contrôle de la fenêtre « Mes horaires » ================= */
  const estH = f => !!(f && f.querySelector('[data-cs-ok="horaires"]'));
  const allume = el => !!(el && el.classList.contains("on"));
  function controle(f) {
    f.querySelectorAll(".fx-err,.fx-note,.fx-bloque").forEach(x => x.remove());
    f.querySelectorAll(".fx-faux").forEach(x => x.classList.remove("fx-faux"));
    let faux = 0;
    const P = f.querySelector("[data-cs-midi]"), pOn = allume(P), pd = pOn ? (f.querySelector("[data-cs-pd]") || {}).value : "", pf = pOn ? (f.querySelector("[data-cs-pf]") || {}).value : "";
    const dit = (ou, cl, t, champs) => { ou.insertAdjacentHTML("beforeend", `<p class="${cl}" role="${cl === "fx-err" ? "alert" : "note"}">${t}</p>`); (champs || []).forEach(c => c && c.classList.add("fx-faux")); };
    let pauseOk = false;
    if (pOn) {
      if (!pd || !pf) { faux++; dit(P, "fx-err", "Choisis le début et la fin de la pause.", [f.querySelector("[data-cs-pd]"), f.querySelector("[data-cs-pf]")]); }
      else if (pf <= pd) { faux++; dit(P, "fx-err", "La fin de la pause doit être après son début.", [f.querySelector("[data-cs-pf]")]); }
      else pauseOk = true;
    }
    f.querySelectorAll("[data-cs-j]").forEach(r => {
      if (!allume(r.querySelector("[data-cs-sw]"))) return;
      const de = r.querySelector("[data-cs-de]"), a = r.querySelector("[data-cs-a]"), d = de && de.value, fi = a && a.value;
      if (!d || !fi) { faux++; return dit(r, "fx-err", "Choisis l’heure d’ouverture et de fermeture.", [!d && de, !fi && a]); }
      if (fi <= d) { faux++; return dit(r, "fx-err", "La fermeture doit être après l’ouverture.", [a]); }
      /* contenu.js ne pose la pause que si elle tient dans la journée : on le dit, au lieu de la jeter sans rien dire */
      if (pauseOk && !(pd > d && pf < fi)) dit(r, "fx-note", `Pas de pause ce jour-là : ${hh(pd)} – ${hh(pf)} ne tient pas entre ${hh(d)} et ${hh(fi)}.`);
    });
    const ok = f.querySelector('[data-cs-ok="horaires"]');
    if (ok) { ok.disabled = faux > 0; if (faux) ok.insertAdjacentHTML("afterend", '<p class="fx-bloque">Corrige ce qui est en rouge pour enregistrer.</p>'); }
    return faux === 0;
  }
  /* ce qui a été choisi (pour savoir si quelque chose a changé) */
  const etatH = f => JSON.stringify([...f.querySelectorAll("[data-cs-j],[data-cs-midi]")].map(r => [allume(r.matches("[data-cs-midi]") ? r : r.querySelector("[data-cs-sw]")), ...[...r.querySelectorAll("select,input")].map(i => i.value)]));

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
        f.querySelectorAll('input[type="time"]:is([data-cs-de],[data-cs-a],[data-cs-pd],[data-cs-pf])').forEach(enListe);
        f.__fxH = etatH(f); f.__fxFini = false; controle(f); }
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

  /* un choix dans les horaires : on recontrôle tout de suite (le mot rouge apparaît ou part) */
  const recontrole = e => { const f = e.target.closest && e.target.closest(".fc"); if (f && estH(f)) setTimeout(() => controle(f)); };
  document.addEventListener("change", recontrole, true);
  document.addEventListener("input", recontrole, true);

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
      if (k === "garde") { q.remove(); const ok = f.querySelector('[data-cs-ok="horaires"]'); if (ok && controle(f)) ok.click(); return; }
      if (k === "jette") { f.__fxFini = true; q.remove(); ferme(); return; }
      if (k === "liste") { versListe(f); return; }
      if (k === "suppr") { const b = f.querySelector("[data-cs-sup]"); if (b) { b.setAttribute("data-fx-oui", ""); b.click(); } return; }
      return; }

    /* R-04 : jamais d'horaires à l'envers enregistrés */
    const ok = t.closest('[data-cs-ok="horaires"]');
    if (ok && f.contains(ok)) { if (!controle(f)) return stop(); f.__fxFini = true; return; }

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
