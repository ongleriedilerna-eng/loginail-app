/* ===== 22/11 (Marie, D77 + D97) · l'acompte payé par carte, comme Planity =====
   1 · Bon à savoir : relier SON compte Stripe, puis allumer « Faire payer par carte » (éteint par défaut).
   2 · La fiche d'un rendez-vous : payé, gardé, rendu… et « Rendre l'acompte ».
   Rien n'est décidé ici : l'argent est décidé par le serveur (sql/35, fonction « acompte »). */
(function () {
  let C = null, lecture = null, choix = false;   /* C = { relie, peut_encaisser, actif, frais_acceptes } */

  const appelle = async corps => {
    const { data, error } = await sb.functions.invoke("acompte", { body: corps });
    if (!error) return data;
    let m = "";
    try { m = (await error.context.json()).erreur; } catch (e) {}
    throw new Error(m || "panne");
  };
  const petit = (t, rouge) => `<div class="sous" style="text-align:left;margin:8px 0 0;font-size:12px;line-height:1.5${rouge ? ";color:#A04A4A" : ""}">${t}</div>`;
  const ligne = (titre, sous, droite) => `<div class="liste" style="margin-top:12px"><div class="ligne"><div class="t">${titre}<span>${sous}</span></div>${droite || ""}</div></div>`;

  function dessin() {
    if (!sb.functions) return petit("Le paiement par carte ne se règle pas dans la démonstration.");
    if (!C) return petit("Paiement par carte : un instant…");
    if (C.panne) return "";   /* serveur pas encore prêt : Bon à savoir reste comme avant */
    if (!C.relie || !C.peut_encaisser) return ligne("Paiement par carte", C.relie ? "Stripe n’a pas fini de vérifier ton compte" : "Ta cliente paie l’acompte en réservant")
      + petit("L’argent va directement sur ton compte Stripe. 0 % de commission Loginail.")
      + `<button class="btn clair" data-ac="relier" style="width:100%;margin-top:10px">${C.relie ? "Continuer avec Stripe" : "Relier mon compte Stripe"}</button>`;
    let h = ligne("Faire payer par carte", C.actif ? "Ta cliente paie l’acompte en réservant" : "Éteint : tu t’arranges avec ta cliente",
      `<button class="sw${C.actif ? " on" : ""}" data-ac="carte" aria-label="Faire payer l’acompte par carte"></button>`);
    if (choix) h += petit("À savoir : Stripe te prend environ 1,5 % + 0,25 € par paiement (plus pour certaines cartes). Ces frais ne te sont pas rendus si tu rembourses. Une contestation à la banque coûte 20 €. Tu ne peux pas les faire payer à ta cliente.")
      + `<button class="btn" data-ac="accepte" style="width:100%;margin-top:10px">J’ai compris, j’allume</button>`;
    else if (C.actif) h += petit("Rendu tout seul si elle annule à temps, ou si c’est toi qui annules.");
    if (C.message) h += petit(C.message, true);
    return h;
  }
  const pose = () => document.querySelectorAll("[data-ac-bloc]").forEach(z => { z.innerHTML = dessin(); });

  async function lit() {
    if (!sb.functions) return pose();
    if (lecture) return lecture;
    lecture = appelle({ action: "compte" }).then(d => { C = d; }).catch(() => { if (!C) C = { panne: true }; });
    await lecture; lecture = null; pose();
  }

  const avant = MSF["ms-bon"];
  MSF["ms-bon"] = function () {
    const h = avant.apply(this, arguments);
    choix = false; if (C) { delete C.message; if (C.panne) C = null; }
    setTimeout(lit, 0);
    /* juste sous le montant de l'acompte, avant « Retard accepté » */
    return h.replace(/<div class="lab"[^>]*>Retard accepté<\/div>/, m => `<div data-ac-bloc>${dessin()}</div>${m}`);
  };
  /* retour de Stripe : on revient dans l'appli, l'état se met à jour tout seul */
  document.addEventListener("visibilitychange", () => { if (!document.hidden && document.querySelector("[data-ac-bloc]")) lit(); });

  async function allume(on, frais) {
    const { error } = await sb.rpc("acompte_activer", { p_actif: on, p_frais: !!frais });
    if (error) {
      const m = error.message || "";
      if (/frais/.test(m)) { choix = true; return pose(); }
      choix = false;
      C.message = /infos_legales/.test(m) ? "Complète d’abord « Mes infos légales » : ton nom, ton SIRET et ton médiateur."
        : /compte/.test(m) ? "Ton compte Stripe n’est pas encore prêt." : "Ça n’a pas marché. Réessaie.";
      return pose();
    }
    choix = false; C.actif = on; if (on) C.frais_acceptes = true;
    pose();
    dit(on ? "C’est allumé ✓" : "C’est éteint");
  }

  document.addEventListener("click", async ev => {
    const a = ev.target.closest("[data-ac]"); if (!a) return;
    ev.preventDefault(); ev.stopPropagation();
    if (a.disabled) return;
    const k = a.dataset.ac;
    if (k === "relier") {
      /* la fenêtre s'ouvre pendant le toucher, sinon l'iPhone la bloque */
      const w = window.open("about:blank", "_blank");
      a.disabled = true; a.textContent = "Un instant…";
      try {
        const { url } = await appelle({ action: "relier" });
        if (!/^https:\/\/([a-z0-9-]+\.)*stripe\.com\//.test(url || "")) throw new Error("adresse");
        if (w) { w.opener = null; w.location.href = url; } else window.open(url, "_blank", "noopener");
        C = Object.assign({}, C, { relie: true }); pose();
      } catch (e) { if (w) w.close(); pose(); dit("Stripe ne s’est pas ouvert. Réessaie."); }
    } else if (k === "carte") {
      if (C.message) delete C.message;
      if (choix) { choix = false; return pose(); }
      if (!C.actif && !C.frais_acceptes) { choix = true; return pose(); }
      a.disabled = true; await allume(!C.actif);
    } else if (k === "accepte") {
      a.disabled = true; await allume(true, true);
    } else if (k === "rendre") {
      a.dataset.ac = "rendre-oui"; a.textContent = "Oui, lui rendre " + a.dataset.somme;
    } else if (k === "rendre-oui") {
      a.disabled = true; a.textContent = "Un instant…";
      const { error } = await sb.rpc("acompte_rendre", { p_rdv: a.dataset.id });
      if (error) { a.disabled = false; a.dataset.ac = "rendre"; a.textContent = "Rendre l’acompte"; return oups(error); }
      [S.rdv, S.cloche].forEach(l => (l || []).forEach(r => { if (r.id === a.dataset.id) { r.acompte_etat = "a_rembourser"; r.acompte_paye = true; } }));
      a.closest("[data-ac-fiche]").innerHTML = petit("Le remboursement part sur sa carte.");
      dit("Remboursement demandé ✓");
    }
  }, true);

  /* appelé par feuilleRdv (app2.js) */
  window.LOGI_ACOMPTE = {
    fiche(r) {
      const e = r.acompte_etat; if (!e) return "";
      const s = euros(+r.acompte), lim = r.annul_limite ? new Date(r.annul_limite) : null;
      const quand = lim ? `${lim.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })} à ${hm(lim)}` : "";
      const phrase = {
        paye: `Acompte de ${s} payé par carte.` + (r.statut === "prevu" && lim ? (lim > new Date() ? ` Rendu si elle annule avant le ${quand}, ou si c’est toi qui annules.` : " Son délai est passé : gardé si c’est elle qui annule, rendu si c’est toi.") : ""),
        garde: `Acompte de ${s} gardé.`,
        a_rembourser: `Acompte de ${s} : le remboursement part dans quelques minutes.`,
        remb_cours: `Acompte de ${s} : remboursement en cours chez Stripe.`,
        rembourse: `Acompte de ${s} rendu sur sa carte.`,
        echec: `Le remboursement de ${s} n’a pas marché. Réessaie, ou regarde dans ton compte Stripe.`,
        conteste: `Acompte de ${s} contesté à sa banque : réponds dans ton compte Stripe.`
      }[e] || "";
      return `<div data-ac-fiche>${petit(phrase, e === "echec" || e === "conteste")}${["paye", "garde", "echec"].includes(e)
        ? `<button class="btn clair" data-ac="rendre" data-id="${r.id}" data-somme="${s}" style="width:100%;margin-top:10px">Rendre l’acompte</button>` : ""}</div>`;
    }
  };
})();
