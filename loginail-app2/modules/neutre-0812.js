/* ===== 08/12 (Marie : « il y a des gens non genrés, pas de il, elle à chaque fois » ; « un rond aussi sur la fiche, pas que sur le bas ») =====
   MAQUETTE (pas en ligne) :
   1. Les phrases sur UNE personne ne disent plus il/elle : on parle de la fiche, de la visite, de l'absence. L'onglet devient « Clientèle ».
   2. « Nouvelles fiches » en haut de la liste (au-dessus de « À relancer ») : les fiches créées par une réservation en ligne, avec le rond.
      Le même rond à côté de son nom sur ses rendez-vous (Accueil, Planning). Tout s'éteint quand la fiche est ouverte (nouvelle.js). */
(function () {
  const ACC = "var(--v-acc,#1C2B4B)";
  const st = document.createElement("style");
  st.textContent = `
#E .nf-k{margin:18px 0 6px -2px;font:500 13px Jost,sans-serif;color:var(--n9-gris,#7A8496);text-transform:none}
#E .nf-carte{margin:0 14px 0 -6px!important;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
#E .nf-carte .cli{position:relative}
#E .nf-carte .cli::after{content:"";position:absolute;right:38px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:${ACC}}
#E .nf-carte .cli .t span{color:var(--n9-nuit,#1F2B40)!important}
#E .nf-pt{display:inline-block;width:8px;height:8px;border-radius:50%;background:${ACC};margin-left:7px;vertical-align:2px;flex:none}
#E .v-cherche>.tris::before{content:"Trier"!important}`;
  document.head.appendChild(st);

  /* --- 1. les phrases --- */
  const MOTS = [
    [/^Clientes$/, "Clientèle"],
    [/^(\d+) clientes?$/, (m, n) => n + (n > 1 ? " fiches" : " fiche")],
    [/^(\d+) clientes?, de /, (m, n) => n + " rendez-vous, de "],
    [/^Ta prochaine cliente$/, "Ton prochain rendez-vous"],
    [/^Tes clientes, ton planning/, "Ta clientèle, ton planning"],
    [/(\d+) clientes? pas revenues? depuis/, (m, n) => n + (n > 1 ? " fiches" : " fiche") + " sans visite depuis"],
    [/Tu as (\d+) clientes au total, dont (\d+) pas venues? depuis/, (m, a, b) => `Tu as ${a} fiches au total, dont ${b} sans visite depuis`],
    [/^Pas encore venue$/, "Aucune visite"], [/^pas encore venue$/, "aucune visite"],
    [/^Pas venues depuis 2 mois$/, "Sans visite depuis 2 mois"],
    [/^Ajoutée le /, "Fiche créée le "], [/^Vue le /, "Dernière visite le "],
    [/^Nouvelle, a réservé en ligne$/, "Nouvelle fiche, réservé en ligne"], [/^A réservé en ligne/, "Réservé en ligne"],
    [/^Nouvelle cliente$/, "Nouvelle fiche"], [/^Ajouter une cliente$/, "Ajouter une fiche"],
    [/^Toutes mes clientes$/, "Toute ma clientèle"], [/^Trier mes clientes$/, "Trier"],
    [/^Pas encore de clientes$/, "Pas encore de fiche"],
    [/^Elle n’est pas venue$/, "Absence"], [/^Pas venue$/, "Absence"], [/^pas venue$/, "absence"], [/^Marquée pas venue$/, "Absence notée"],
    [/^Tes clientes pourront réserver toutes seules\./, "Ta clientèle pourra réserver en ligne."],
    [/^Ce que voient tes clientes$/, "Ce que voit ta clientèle"],
    [/^Tes clientes réservent sur ton site$/, "Ta clientèle réserve sur ton site"],
    [/^Aux clientes qui ont dit oui$/, "Aux personnes qui ont dit oui"],
    [/^Tes clientes l’offrent, tu l’encaisses$/, "On l’offre, tu l’encaisses"],
    [/^Pour les clientes pas revenues$/, "Pour les fiches sans visite"],
    [/^Importer mes clientes$/, "Importer mes contacts"],
    [/, elle marche dès que/, ", l’adresse marche dès que"],
    /* la fiche et le rendez-vous */
    [/^Elle me doit quelque chose$/, "Ajouter une somme due"], [/^Elle me doit autre chose$/, "Autre somme due"], [/^Elle te doit de l’argent/, "Somme due"],
    [/^Elle a dit oui \? /, "C’est oui ? "], [/^Elle a le même numéro\./, "Même numéro."], [/^Elle attend : /, "En attente : "],
    [/^Elle boit quoi \?/, "Sa boisson ?"], [/^Elle devrait revenir /, "Prochaine visite prévue "], [/^Elle paie comment \?/, "Moyen de paiement ?"],
    [/^Elle prend plus de temps \?/, "Ses rendez-vous durent plus longtemps ?"],
    [/^Elle reçoit ton SMS d’anniversaire aujourd’hui/, "SMS d’anniversaire envoyé aujourd’hui"],
    [/^Elle reçoit un e-mail pour la prévenir/, "Un e-mail part pour prévenir"], [/^Elle répond, et tu notes son rendez-vous\./, "Dès la réponse, tu notes le rendez-vous."],
    [/^Elle n’est pas encore venue/, "Aucune visite pour l’instant"], [/^Jamais venue/, "Aucune visite"], [/^Pas encore venue\./, "Aucune visite."],
    [/^Rendez-vous où elle n’est pas venue/, "Rendez-vous manqués"], [/^Pas revenues depuis/, "Sans visite depuis"],
    [/^inscrite /, "fiche créée "], [/ · (absente|pas venue)\b/, " · absence"], [/^absente$/, "absence"],
  ];
  const change = s => { let t = s; for (const [r, v] of MOTS) t = t.replace(r, v); return t; };
  const passe = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const v = n.nodeValue; if (!/[Cc]lient|venue|Nouvelle|Ajoutée|Vue le|Marquée|[Ee]lle |Jamais|inscrite|absente|revenues/.test(v)) continue; const t = change(v.trim()); if (t !== v.trim()) n.nodeValue = v.replace(v.trim(), t); }
    root.querySelectorAll && root.querySelectorAll("input[placeholder*='cliente'],[aria-label*='cliente']").forEach(i => {
      if (i.placeholder) i.placeholder = i.placeholder.replace("Rechercher une cliente", "Rechercher un nom").replace(/Nouvelle cliente/, "Nouvelle fiche");
      const a = i.getAttribute("aria-label"); if (a) i.setAttribute("aria-label", a.replace("Trier mes clientes", "Trier")); });
  };

  /* --- 2. les nouvelles fiches --- */
  const neuves = () => (S.clientes || []).filter(c => c.en_ligne_a_voir);
  const aVoir = id => neuves().some(c => c.id === id);
  const bloc = () => {
    const v = E.querySelector(".vue.on"); if (!v || S.onglet !== "cl") return;
    const L = neuves(), deja = v.querySelector(".nf-bloc");
    const cle = L.map(c => c.id).join(",");
    if (deja && deja.dataset.cle === cle) return; if (deja) deja.remove(); if (!L.length || S.cherche) return;
    const ap = v.querySelector(".su-rel") || v.querySelector(".k"); if (!ap) return;
    const lignes = L.map(c => { const o = v.querySelector(`.cli[data-cli="${c.id}"]:not(.nf-bloc .cli)`); if (!o) return ""; const x = o.cloneNode(true); x.removeAttribute("id");
      x.classList.remove("neuve"); x.querySelectorAll(".nv").forEach(e => e.remove()); const s = x.querySelector(".t span"); const w = (S.vis || {})[c.id];
      if (s) s.textContent = "Réservé en ligne" + (w && w.proch ? ", rendez-vous le " + jourCourt(w.proch) : ""); return x.outerHTML; }).join("");
    if (!lignes) return;
    const cls = (v.querySelector(`.cli[data-cli]:not(.nf-bloc .cli)`) || {}).parentElement?.className || "";
    ap.insertAdjacentHTML("beforebegin", `<div class="nf-bloc" data-cle="${cle}"><div class="nf-k">${L.length > 1 ? L.length + " nouvelles fiches" : "Nouvelle fiche"}</div><div class="nf-carte ${cls}">${lignes}</div></div>`);
  };
  const ronds = () => {
    const v = E.querySelector(".vue.on"); if (!v || S.onglet === "cl") return;
    v.querySelectorAll("[data-rdv]").forEach(el => { const r = (S.rdv || []).concat(S.tous || []).find(x => String(x.id) === el.dataset.rdv);
      const on = !!(r && r.cliente_id && aVoir(r.cliente_id)), pt = el.querySelector(".nf-pt");
      if (on && !pt) { const b = el.querySelector("b,strong"); if (b) b.insertAdjacentHTML("beforeend", '<i class="nf-pt" aria-label="Nouvelle fiche"></i>'); }
      else if (!on && pt) pt.remove(); });
  };

  let att = 0;
  const tout = () => { att = 0; try { bloc(); ronds(); passe(E); } catch (e) { console.warn(e); } };
  const go = () => { if (typeof E === "undefined" || !E) return setTimeout(go, 200);
    new MutationObserver(() => { if (!att) att = requestAnimationFrame(tout); }).observe(E, { childList: true, subtree: true, characterData: true }); tout(); };
  go();
})();
