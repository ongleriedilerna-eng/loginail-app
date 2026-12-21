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
    if (!C.relie || !C.peut_encaisser) return (C.relie ? petit("Stripe n’a pas fini de vérifier ton compte.") : "")
      + `<button class="btn clair" data-ac="relier" style="width:100%;margin-top:10px">${C.relie ? "Continuer avec Stripe" : "Relier mon compte (10 min)"}</button>`
      + petit("L’argent va sur ton compte Stripe, puis sur ta banque. 0 % de commission Loginail. Frais de carte : environ 1,5 % + 0,25 € par paiement.");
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

  /* 15/12 (D297) : le bloc Stripe vit dans le choix « Carte ou Apple Pay » de la fenêtre Acompte (legal.js pose la place vide) */
  ["ms-acannul"].forEach(k => {   /* 16/12 (D316) : la page unique ; ms-bon, ms-acompte et ms-annul y mènent */
    const avant = MSF[k]; if (typeof avant !== "function") return;
    MSF[k] = function () {
      const h = avant.apply(this, arguments);
      choix = false; if (C) { delete C.message; if (C.panne) C = null; }
      setTimeout(lit, 0);
      return h.replace("<div data-ac-bloc></div>", `<div data-ac-bloc>${dessin()}</div>`);
    };
  });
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
      /* 21/12 (Marie : « il faut que ça marche » dans l'appli iPhone) : dans l'appli, la page Stripe s'ouvre PAR-DESSUS
         Loginail (fenêtre Safari intégrée, bouton OK pour revenir) : window.open ne marche pas dans l'appli.
         Dans Safari, la fenêtre s'ouvre pendant le toucher, sinon l'iPhone la bloque. */
      const NAV = window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.Browser;
      const w = NAV ? null : window.open("about:blank", "_blank");
      a.disabled = true; a.textContent = "Un instant…";
      try {
        const { url } = await appelle({ action: "relier" });
        if (!/^https:\/\/([a-z0-9-]+\.)*stripe\.com\//.test(url || "")) throw new Error("adresse");
        if (NAV) {
          try { NAV.removeAllListeners?.(); NAV.addListener?.("browserFinished", () => { if (document.querySelector("[data-ac-bloc]")) lit(); }); } catch (e) {}
          await NAV.open({ url, presentationStyle: "popover" });
        } else if (w) { w.opener = null; w.location.href = url; } else window.open(url, "_blank", "noopener");
        C = Object.assign({}, C, { relie: true }); pose();
      } catch (e) { if (w) w.close(); pose(); dit("Stripe ne s’est pas ouvert. Réessaie."); }
    } else if (k === "carte") {
      if (C.message) delete C.message;
      if (choix) { choix = false; return pose(); }
      if (!C.actif && !C.frais_acceptes) { choix = true; return pose(); }
      a.disabled = true; await allume(!C.actif);
    } else if (k === "accepte") {
      a.disabled = true; await allume(true, true);
    } else if (k === "pp-recu") {
      a.disabled = true; a.textContent = "Un instant…";
      const { error } = await sb.from("rendez_vous").update({ acompte_paye: true }).eq("id", a.dataset.id);
      if (error) { a.disabled = false; a.textContent = "Oui, reçu"; return oups(error); }
      let r0 = null; [S.rdv, S.cloche].forEach(l => (l || []).forEach(r => { if (r.id === a.dataset.id) { r.acompte_paye = true; r0 = r; } }));
      /* la fiche se redessine : « Encaisser » enlève l'acompte reçu */
      try { if (r0) feuilleRdv(r0.id); rendu(); } catch (e) {}
      dit("Acompte reçu ✓");
    } else if (k === "pp-rendu") {
      a.disabled = true; a.textContent = "Un instant…";
      const { error } = await sb.from("rendez_vous").update({ acompte_paye: false }).eq("id", a.dataset.id);
      if (error) { a.disabled = false; a.textContent = "C’est rendu"; return oups(error); }
      [S.rdv, S.cloche, S.tous].forEach(l => (l || []).forEach(r => { if (r.id === a.dataset.id) r.acompte_paye = false; }));
      a.closest("[data-ac-fiche]").innerHTML = petit("Acompte rendu ✓");
      dit("C’est noté ✓");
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

  /* 15/12 (D297) : la fiche d'un rendez-vous réservé en ligne quand la pro prend l'acompte par PayPal.
     L'appli ne sait pas si l'argent est arrivé : c'est la pro qui le dit (« Oui, reçu »). Rien n'est marqué « payé » tout seul. */
  const regles = () => (window.__reglesAcompte ? __reglesAcompte() : {});
  const quandCourt = d => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + " à " + d.getHours() + " h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
  function lienPaypal(r) { const g = regles(); return g.paypal ? `https://paypal.me/${encodeURIComponent(g.paypal)}/${String(Math.round(+r.acompte * 100) / 100).replace(/\.0+$/, "")}EUR` : ""; }
  function fichePaypal(r) {
    const s = euros(+r.acompte), p = ((r.clientes && r.clientes.prenom) || nomRdv(r) || "").trim().split(/\s+/)[0];
    if (r.acompte_paye) return `<div data-ac-fiche><span class="ac-pp ok">✓ Acompte reçu · ${s}</span></div>`;
    const t = r.clientes?.telephone?.replace(/\s/g, ""), l = lienPaypal(r);
    const sms = t ? `sms:${t}${/iPhone|iPad|Mac/.test(navigator.userAgent) ? "&" : "?"}body=${encodeURIComponent(`Bonjour ${p}, pour confirmer votre rendez-vous du ${quandCourt(new Date(r.debut))}, pensez à régler l’acompte de ${s}${l ? " : " + l : ""}. Merci !`)}` : "";
    return `<div data-ac-fiche><span class="ac-pp">Acompte PayPal à vérifier · ${s}</span>${petit(`Regarde ton PayPal : tu as reçu ${s} de ${esc(p || "ta cliente")} ?`)}
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-ac="pp-recu" data-id="${r.id}" style="flex:1;margin:0">Oui, reçu</button>${sms ? `<button class="btn clair" data-href="${esc(sms)}" style="flex:1;margin:0">Lui rappeler</button>` : ""}</div></div>`;
  }
  /* 16/12 (D316) : rendez-vous annulé ou absence, acompte PayPal reçu : gardé (trop tard, absence) ou à lui rendre (à temps, ou annulé par la pro).
     PayPal ne passe pas par Loginail : c'est la pro qui le rend, puis touche « C'est rendu ». */
  function fichePaypalFin(r) {
    if (!r.acompte_paye) return "";
    const s = euros(+r.acompte), h = parseInt(String(regles().annulation || "48").replace(/\D/g, ""), 10) || 48;
    const lim = new Date(new Date(r.debut).getTime() - h * 36e5);
    const garde = r.statut === "absente" || (r.annule_par === "cliente_salon" && (!r.annule_le || new Date(r.annule_le) >= lim));
    if (garde) return `<div data-ac-fiche><span class="ac-pp ok">✓ Acompte gardé · ${s}</span></div>`;
    return `<div data-ac-fiche><span class="ac-pp">Acompte à lui rendre · ${s}</span>${petit("Dans ton appli PayPal, ouvre son paiement, puis « Rembourser ».")}
      <button class="btn clair" data-ac="pp-rendu" data-id="${r.id}" style="width:100%;margin-top:10px">C’est rendu</button></div>`;
  }
  if (!document.getElementById("ac-pp-css")) { const st = document.createElement("style"); st.id = "ac-pp-css";
    st.textContent = `.ac-pp{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 11px;border-radius:999px;font-size:13px;font-weight:500;background:#FFF1DC;color:#8A5300}
      .ac-pp.ok{background:#E2F5EA;color:#1D6B3F}`; document.head.appendChild(st); }

  /* appelé par feuilleRdv (app2.js) */
  window.LOGI_ACOMPTE = {
    /* 20/12 (sql/82) : Mon site › Ma carte cadeau › « Paiement en ligne » a besoin du même compte Stripe */
    compte: () => C,
    lit: () => lit(),
    /* elle choisit PayPal ou « pas en ligne » : le serveur arrête d'encaisser par carte */
    eteindre() { if (C && C.actif && sb.rpc) allume(false); },
    paypal: r => !r.acompte_etat && +r.acompte > 0 && r.source === "en_ligne" && regles().acompte !== false && regles().paiement === "paypal",
    /* 15/12 (Marie : « vas-y, on va coder ça ») : d'où vient un acompte REÇU, pour le ticket et le livre des recettes (app2.js) :
       « carte » = payé par carte, le serveur le sait (acompte_etat) ; « paypal » = la pro a touché « Oui, reçu » sur un acompte PayPal. */
    par: r => !(r.acompte_paye && +r.acompte > 0) ? null : r.acompte_etat ? "carte" : (r.source === "en_ligne" && regles().paiement === "paypal" ? "paypal" : null),
    fiche(r) {
      const e = r.acompte_etat; if (!e) return !this.paypal(r) ? "" : r.statut === "annule" || r.statut === "absente" ? fichePaypalFin(r) : fichePaypal(r);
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
