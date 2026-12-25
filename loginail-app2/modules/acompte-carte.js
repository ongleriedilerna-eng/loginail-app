/* ===== 22/11 (Marie, D77 + D97) · l'acompte payé par carte, comme Planity =====
   1 · Bon à savoir : relier SON compte Stripe, puis allumer « Faire payer par carte » (éteint par défaut).
   2 · La fiche d'un rendez-vous : payé, gardé, rendu… et « Rendre l'acompte ».
   Rien n'est décidé ici : l'argent est décidé par le serveur (sql/35, fonction « acompte »). */
(function () {
  let C = null, lecture = null, choix = false;   /* C = { relie, peut_encaisser, actif, frais_acceptes } */
  /* 22/12 (défaut n° 8 de l'essai de l'acompte, Marie : « à demander sur place, sans faire sortir la pro ») :
     le serveur refuse d'allumer sans son nom et son SIRET (14 chiffres) (« infos_legales » ; le médiateur ne bloque plus : sql/85).
     Avant : l'interrupteur revenait éteint, une phrase rouge renvoyait vers « Mes infos légales » (ailleurs), et un 2e toucher
     effaçait la phrase et reposait l'avertissement des frais, en boucle. Maintenant : la ligne dit ce qui manque (« Il manque juste… », D103)
     et les cases qui manquent s'ouvrent ICI, avec le look de « Mes infos légales » ; un seul bouton enregistre, envoie au serveur, puis allume.
     forme = les cases ouvertes (ce qui manquait au toucher) ; saisie = ce qu'elle a écrit (gardé si l'écran se redessine) ; faute = la phrase d'erreur. */
  let forme = null, saisie = {}, faute = "";
  /* 22/12 (Marie : « le médiateur, faut pas que ça nous bloque : beaucoup ne l'ont pas ») : son nom et son SIRET manquent → l'interrupteur attend ;
     son médiateur manque → la case est proposée dans le même panneau (jamais écrit « facultatif », « la loi en demande un »), mais elle allume sans.
     exige = vrai seulement si le serveur le réclame encore (version d'avant sql/85) : alors on le demande vraiment, sans boucle. */
  let exige = false;
  const dur = m => exige ? m : m.filter(k => k !== "mediateur");
  /* même lecture que legal.js : sur un téléphone sans brouillon complet, on part du site rangé dans le compte */
  const litB = () => { let b = {}; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (_) {}
    const d = typeof S === "object" && S.site && S.site.donnees; return d && !b.nom ? Object.assign(JSON.parse(JSON.stringify(d)), b) : b; };
  const chiffres = v => String(v || "").replace(/\s/g, "");
  const manque = () => { const L = litB().legal || {}, m = [];
    if (!String(L.nomComplet || "").trim()) m.push("nom"); if (!/^\d{14}$/.test(chiffres(L.siret))) m.push("siret"); if (!String(L.mediateur || "").trim()) m.push("mediateur"); return m; };
  const MOTS = { nom: "ton nom", siret: "ton SIRET", mediateur: "ton médiateur" };
  const enumere = m => { const l = m.map(k => MOTS[k]); return l.length > 1 ? l.slice(0, -1).join(", ") + " et " + l[l.length - 1] : l[0]; };
  const ech = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  /* le brouillon part dans le coffre 0,7 s après chaque changement (app2.js) : ici on l'envoie tout de suite et on ATTEND, le serveur lit le coffre.
     Vrai seulement si le coffre a bien reçu ces infos. */
  const envoie = async L => { if (typeof S !== "object" || !S.site) return false;
    try { pousseSite(); await envoieSite(); } catch (e) { return false; }
    const l = (S.site && S.site.donnees && S.site.donnees.legal) || {};
    return ["nomComplet", "siret", "mediateur"].every(k => String(l[k] || "") === String(L[k] || "")); };

  const appelle = async corps => {
    const { data, error } = await sb.functions.invoke("acompte", { body: corps });
    if (!error) return data;
    let m = "";
    try { m = (await error.context.json()).erreur; } catch (e) {}
    throw new Error(m || "panne");
  };
  const petit = (t, rouge) => `<div class="sous" style="text-align:left;margin:8px 0 0;font-size:12px;line-height:1.5${rouge ? ";color:#A04A4A" : ""}">${t}</div>`;
  const ligne = (titre, sous, droite) => `<div class="liste" style="margin-top:12px"><div class="ligne"><div class="t">${titre}<span>${sous}</span></div>${droite || ""}</div></div>`;

  /* les cases qui manquent, comme dans « Mes infos légales » (mêmes mots, mêmes cases) ; vide = le dessin sans ce qu'elle a écrit (pour comparer) */
  const cases = vide => { const v = k => vide ? "" : ech(saisie[k]), G = "font-size:16px;width:100%;box-sizing:border-box";
    /* la phrase d'erreur se pose entre le mot et la case : au-dessus, le clavier de l'iPhone ne la cache jamais */
    const c = (k, mot, reste) => `<label><span>${mot}</span><span data-ac-f="${k}" role="alert" hidden style="font-size:12.5px;line-height:1.4;letter-spacing:0;text-transform:none;color:#A04A4A"></span><input data-ac-i="${k}" value="${v(k)}" ${reste} style="${G}"></label>`;
    return (dur(forme).some(k => k !== "mediateur") ? petit("Pour encaisser par carte, ton site doit les montrer. Écris-les ici, c’est tout.") : "")
      + `<div class="form" data-ac-form style="margin-top:10px">`
      + (forme.includes("nom") ? c("nomComplet", "Prénom et nom", 'placeholder="Prénom Nom" autocomplete="name" autocapitalize="words" enterkeyhint="next"') : "")
      + (forme.includes("siret") ? c("siret", "SIRET", 'placeholder="14 chiffres" inputmode="numeric" autocomplete="off" enterkeyhint="next"') : "")
      + (forme.includes("mediateur") ? c("mediateur", "Nom du médiateur", 'placeholder="Nom du médiateur" autocomplete="off" enterkeyhint="next"')
        + c("mediateurSite", "Son site", 'placeholder="www.exemple.fr" inputmode="url" autocapitalize="off" autocomplete="off" enterkeyhint="done"') : "")
      + `</div>` + (forme.includes("mediateur") ? petit("Ton médiateur aide si un souci avec une cliente ne se règle pas entre vous. La loi en demande un." + (exige ? "" : " Pas encore choisi ? Pas de souci, tu peux allumer sans.")) : ""); };
  const efface = z => { faute = ""; if (!z) return; z.querySelectorAll("[data-ac-f]").forEach(f => { f.textContent = ""; f.hidden = true; }); const g = z.querySelector("[data-ac-faute]"); if (g) g.innerHTML = ""; };
  const FRAIS = "À savoir : Stripe te prend environ 1,5 % + 0,25 € par paiement (plus pour certaines cartes). Ces frais ne te sont pas rendus si tu rembourses. Si elle conteste à sa banque : 20 €, plus 20 € si tu réponds ; tu les récupères si tu gagnes. Tu ne peux pas les faire payer à ta cliente.";

  function dessin(vide) {
    if (!sb.functions) return petit("Le paiement par carte ne se règle pas dans la démonstration.");
    if (!C) return petit("Paiement par carte : un instant…");
    if (C.panne) return "";   /* serveur pas encore prêt : Bon à savoir reste comme avant */
    if (!C.relie || !C.peut_encaisser) return (C.relie ? petit("Stripe n’a pas fini de vérifier ton compte.") : "")
      + `<button class="btn clair" data-ac="relier" style="width:100%;margin-top:10px">${C.relie ? "Continuer avec Stripe" : "Relier mon compte (10 min)"}</button>`
      + petit("L’argent va sur ton compte Stripe, puis sur ta banque. 0 % de commission Loginail. Frais de carte : environ 1,5 % + 0,25 € par paiement.");
    let h = ligne("Faire payer par carte", C.actif ? "Ta cliente paie l’acompte en réservant" : forme && dur(forme).length ? "Il manque juste " + enumere(dur(forme)) : choix || forme ? "Avant d’allumer : une chose à savoir" : "Éteint : tu t’arranges avec ta cliente",
      `<button class="sw${C.actif ? " on" : ""}" data-ac="carte" aria-label="Faire payer l’acompte par carte"></button>`);
    /* rien ne manque pour allumer (seul le médiateur est proposé) : la « chose à savoir », les frais, passe en premier */
    if (forme) h += (dur(forme).length ? cases(vide) + (C.frais_acceptes ? "" : petit(FRAIS)) : (C.frais_acceptes ? "" : petit(FRAIS)) + cases(vide)) + `<div data-ac-faute role="alert">${faute && !vide ? petit(faute, true) : ""}</div>`
      + `<button class="btn" data-ac="infos" style="width:100%;margin-top:10px">${C.frais_acceptes ? "Enregistrer et allumer" : "J’ai compris, j’allume"}</button>`;
    else if (choix) h += petit(FRAIS)
      + `<button class="btn" data-ac="accepte" style="width:100%;margin-top:10px">J’ai compris, j’allume</button>`;
    else if (C.actif) h += petit("Rendu tout seul si elle annule à temps, ou si c’est toi qui annules.");
    if (C.message) h += petit(C.message, true);
    return h;
  }
  /* 22/12 (D402) : « Sa carte en garantie ». Pas d'interrupteur : la choisir puis « Enregistrer » l'allume. Les frais sont écrits juste au-dessus du bouton. */
  const FRAIS_GAR = "Si tu prélèves, Stripe te prend environ 1,5 % + 0,25 €. Si elle conteste à sa banque : 20 €, plus 20 € si tu réponds. Tu les récupères si tu gagnes.";
  function dessinGar(vide) {
    if (!sb.functions) return petit("Dans la démonstration, aucune carte n’est demandée.");
    if (!C) return petit("Un instant…");
    if (C.panne) return petit("Impossible de lire ton compte Stripe. Regarde ta connexion, puis reviens ici.", true);
    if (!C.relie || !C.peut_encaisser) return (C.relie ? petit("Stripe n’a pas fini de vérifier ton compte.") : "")
      + `<button class="btn clair" data-ac="relier" style="width:100%;margin-top:12px">${C.relie ? "Continuer avec Stripe" : "Relier mon compte (10 min)"}</button>`
      + petit("Il faut ton SIRET. L’argent va sur ton compte Stripe, puis sur ta banque. 0 % de commission Loginail. " + FRAIS_GAR);
    const m = manqueGar();
    return `<div class="g-ok"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><span>Ton compte Stripe est relié</span></div>`
      + petit(FRAIS_GAR) + (m.length ? casesGar(m, vide) : "") + `<div data-ac-faute role="alert"></div>`;
  }
  /* les cases restent ouvertes tant que ce n'est pas arrivé au serveur (GF = ce qui manquait quand la page s'est ouverte) */
  let GF = null; const manqueGar = () => GF || (GF = manque().filter(k => k !== "mediateur"));
  const casesGar = (m, vide) => { const f = forme, x = exige; forme = m; exige = false; const h = cases(vide); forme = f; exige = x; return h.replace("Pour encaisser par carte, ton site doit les montrer.", "Il manque ton nom ou ton SIRET : ton site doit les montrer."); };
  /* rien n'est redessiné si rien n'a changé : une relecture (retour dans l'appli après avoir cherché son SIRET) n'enlève ni ce qu'elle écrit ni le clavier */
  const pose = () => { document.querySelectorAll("[data-ac-bloc]").forEach(z => { const g = dessin(true); if (z._g === g) return; z._g = g; z.innerHTML = dessin(); });
    document.querySelectorAll("[data-ac-gar]").forEach(z => { const g = dessinGar(true); if (z._g === g) return; z._g = g; z.innerHTML = dessinGar(); }); };
  /* le panneau vient de s'ouvrir sous l'interrupteur : on le montre en entier s'il tient dans la fenêtre, sinon l'interrupteur (qui dit pourquoi) reste en haut */
  const montre = () => { const z = document.querySelector("[data-ac-bloc]"), fe = z && z.closest(".feuille"); if (!z || !fe) return;   /* c'est la fenêtre (.feuille) qui défile */
    const doux = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    requestAnimationFrame(() => { const r = z.getBoundingClientRect(), f = fe.getBoundingClientRect(), haut = f.top + 76, bas = Math.min(f.bottom, innerHeight) - 16;   /* 76 : sous la croix */
      if (r.top >= haut && r.bottom <= bas) return;
      fe.scrollBy({ top: r.height <= bas - haut ? r.bottom - bas : r.top - haut, behavior: doux }); }); };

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
      choix = false; forme = null; exige = false; faute = ""; GF = null; if (C) { delete C.message; if (C.panne) C = null; }
      setTimeout(lit, 0);
      return h.replace("<div data-ac-bloc></div>", `<div data-ac-bloc>${dessin()}</div>`).replace("<div data-ac-gar></div>", `<div data-ac-gar>${dessinGar()}</div>`);
    };
  });
  /* retour de Stripe : on revient dans l'appli, l'état se met à jour tout seul */
  document.addEventListener("visibilitychange", () => { if (!document.hidden && document.querySelector("[data-ac-bloc]")) lit(); });

  async function allume(on, frais, encore) {
    const { error } = await sb.rpc("acompte_activer", { p_actif: on, p_frais: !!frais });
    if (error) {
      const m = error.message || "";
      if (/frais/.test(m)) { choix = true; return pose(); }
      if (/infos_legales/.test(m)) {
        /* le serveur ne les a pas : elles manquent ici aussi → les cases s'ouvrent ; elles sont ici mais pas encore parties → on les envoie et on réessaie une fois */
        const q = manque();
        if (dur(q).length) { choix = false; forme = q; faute = ""; pose(); return montre(); }
        if (!encore && await envoie(litB().legal || {})) return allume(on, frais, true);
        /* tout est arrivé au serveur et il refuse encore : c'est lui qui réclame le médiateur (version d'avant sql/85) → on le demande ici */
        if (encore && q.includes("mediateur")) { exige = true; choix = false; forme = ["mediateur"]; faute = ""; pose(); return montre(); }
        choix = false; forme = null;
        C.message = typeof S === "object" && !S.site ? "Crée d’abord ton site, dans « Mon site » : c’est lui qui prend les réservations."
          : "Tes infos ne sont pas encore arrivées. Regarde ta connexion, puis réessaie.";
        return pose();
      }
      choix = false; forme = null;
      C.message = /compte/.test(m) ? "Ton compte Stripe n’est pas encore prêt." : "Ça n’a pas marché. Réessaie.";
      return pose();
    }
    choix = false; forme = null; exige = false; faute = ""; C.actif = on; if (on) { C.frais_acceptes = true; saisie = {}; }
    pose();
    dit(on ? "C’est allumé ✓" : "C’est éteint");
  }

  /* 22/12 : bouton « Revenir dans Loginail » de la page de retour de Stripe (loginail://) : l'iPhone envoie « retourStripe »,
     on ferme la fenêtre posée par-dessus (close() la libère : Stripe pourra se rouvrir) et on relit l'état du compte */
  window.addEventListener("retourStripe", async () => {
    try { await window.Capacitor?.Plugins?.Browser?.close?.(); } catch (e) {}   /* déjà fermée : rien à faire */
    if (document.querySelector("[data-ac-bloc]")) lit();
  });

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
        /* 22/12 : « appli » dit au serveur que la page s'ouvre par-dessus l'appli iPhone : la page de retour de Stripe
           (loginail.fr/encaisser.html) ferme alors la fenêtre (loginail://) au lieu d'ouvrir Loginail version internet dedans */
        const { url } = await appelle(NAV ? { action: "relier", appli: true } : { action: "relier" });
        if (!/^https:\/\/([a-z0-9-]+\.)*stripe\.com\//.test(url || "")) throw new Error("adresse");
        if (NAV) {
          try { NAV.removeAllListeners?.(); NAV.addListener?.("browserFinished", () => { if (document.querySelector("[data-ac-bloc]")) lit(); }); } catch (e) {}
          await NAV.open({ url, presentationStyle: "popover" });
        } else if (w) { w.opener = null; w.location.href = url; } else window.open(url, "_blank", "noopener");
        C = Object.assign({}, C, { relie: true }); pose();
      } catch (e) { if (w) w.close(); pose(); dit("Stripe ne s’est pas ouvert. Réessaie."); }
    } else if (k === "carte") {
      if (C.message) delete C.message;
      if (choix || forme) { choix = false; forme = null; exige = false; faute = ""; return pose(); }
      if (!C.actif) {
        /* ce qui manque se demande ICI, avant même d'appeler le serveur ; l'avertissement des frais est dans le même panneau : un seul bouton.
           Le médiateur seul n'ouvre pas de panneau : il est proposé quand un panneau s'ouvre de toute façon (nom, SIRET, ou les frais la 1re fois). */
        const q = manque();
        if (dur(q).length || (q.length && !C.frais_acceptes)) { forme = q; faute = ""; pose(); return montre(); }
        if (!C.frais_acceptes) { choix = true; pose(); return montre(); }
      }
      a.disabled = true; await allume(!C.actif);
    } else if (k === "infos") {
      const z = a.closest("[data-ac-bloc]"), v = n => String(saisie[n] || "").trim();
      z.querySelectorAll("[data-ac-i]").forEach(i => { saisie[i.dataset.acI] = i.value; });
      /* une case fausse : la phrase se pose au-dessus d'elle, la case prend le curseur (encore dans le toucher : l'iPhone ouvre le clavier) et vient au milieu ;
         autre chose (réseau) : la phrase est au-dessus du bouton */
      const non = (t, champ) => { efface(z); const f = z.querySelector(champ ? `[data-ac-f="${champ}"]` : "[data-ac-faute]"), i = champ && z.querySelector(`[data-ac-i="${champ}"]`);
        if (champ) { if (f) { f.textContent = t; f.hidden = false; } } else { faute = t; if (f) f.innerHTML = petit(t, true); }
        if (i) { i.focus({ preventScroll: true }); i.closest("label").scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } };
      if (forme.includes("nom") && !v("nomComplet")) return non("Écris ton prénom et ton nom.", "nomComplet");
      if (forme.includes("siret") && !/^\d{14}$/.test(chiffres(v("siret")))) return non(!v("siret") ? "Écris ton SIRET : 14 chiffres." : `Ton SIRET a 14 chiffres${/^\d+$/.test(chiffres(v("siret"))) ? " : tu en as écrit " + chiffres(v("siret")).length : ", sans lettres"}.`, "siret");
      if (exige && forme.includes("mediateur") && !v("mediateur")) return non("Écris le nom de ton médiateur.", "mediateur");
      if (typeof S === "object" && !S.site) return non("Crée d’abord ton site, dans « Mon site » : c’est lui qui prend les réservations.", "");
      const mot = a.textContent; a.disabled = true; a.textContent = "Un instant…";
      /* elle n'a rien écrit de nouveau (médiateur laissé pour plus tard) : rien à ranger, on allume */
      if (!forme.includes("nom") && !forme.includes("siret") && !v("mediateur") && !v("mediateurSite")) { faute = ""; return allume(true, true); }
      const b = litB(), L = Object.assign({}, b.legal || {});
      if (forme.includes("nom")) L.nomComplet = v("nomComplet");
      if (forme.includes("siret")) L.siret = chiffres(v("siret"));
      if (forme.includes("mediateur")) { if (v("mediateur")) L.mediateur = v("mediateur"); if (v("mediateurSite")) L.mediateurSite = v("mediateurSite"); }
      b.legal = L;
      let ok = true; try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (e) { ok = false; }
      if (!ok || !(await envoie(L))) { a.disabled = false; a.textContent = mot; return non("Tes infos ne sont pas parties. Regarde ta connexion, puis réessaie.", ""); }
      faute = ""; await allume(true, true);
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
    } else if (k === "pp-libere") {
      const f = a.closest(".fc"), b = f && f.querySelector('.petits>[data-s="annule"]'); if (b) b.click();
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

  /* ce qu'elle écrit est gardé (l'écran peut se redessiner) ; la phrase d'erreur part dès qu'elle corrige ; « Suivant » du clavier passe à la case d'après */
  document.addEventListener("input", ev => { const i = ev.target; if (!i.matches || !i.matches("[data-ac-i]")) return;
    saisie[i.dataset.acI] = i.value; efface(i.closest("[data-ac-bloc],[data-ac-gar]")); }, true);
  document.addEventListener("keydown", ev => { const i = ev.target; if (ev.key !== "Enter" || !i.matches || !i.matches("[data-ac-i]")) return;
    ev.preventDefault(); const l = [...i.closest("[data-ac-form]").querySelectorAll("[data-ac-i]")], s = l[l.indexOf(i) + 1];
    if (s) s.focus(); else i.blur(); }, true);

  /* 15/12 (D297) : la fiche d'un rendez-vous réservé en ligne quand la pro prend l'acompte par PayPal.
     L'appli ne sait pas si l'argent est arrivé : c'est la pro qui le dit (« Oui, reçu »). Rien n'est marqué « payé » tout seul. */
  const regles = () => (window.__reglesAcompte ? __reglesAcompte() : {});
  const quandCourt = d => d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + " à " + d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  function lienPaypal(r) { const g = regles(); return g.paypal ? `https://paypal.me/${encodeURIComponent(g.paypal)}/${String(Math.round(+r.acompte * 100) / 100).replace(/\.0+$/, "")}EUR` : ""; }
  /* 25/12 (sql/88, Marie : « Rappel après 24 h ») : l'e-mail de rappel est parti tout seul et toujours rien reçu → elle peut libérer la place.
     Rien ne s'annule tout seul ; le bouton touche le vrai « Annuler » de la fenêtre (« Qui annule ? », puis le message). */
  const rappel = r => !r.rappel_acompte || r.statut !== "prevu" ? "" : petit(`Rappel envoyé par e-mail le ${quandCourt(new Date(r.rappel_acompte))}.`) + `<button type="button" class="ac-libere" data-ac="pp-libere">Toujours rien ? Libérer la place</button>`;
  function fichePaypal(r) {
    const s = euros(+r.acompte), p = ((r.clientes && r.clientes.prenom) || nomRdv(r) || "").trim().split(/\s+/)[0];
    if (r.acompte_paye) return `<div data-ac-fiche><span class="ac-pp ok">✓ Acompte reçu · ${s}</span></div>`;
    const t = r.clientes?.telephone?.replace(/\s/g, ""), l = lienPaypal(r);
    const sms = t ? `sms:${t}${/iPhone|iPad|Mac/.test(navigator.userAgent) ? "&" : "?"}body=${encodeURIComponent(`Bonjour ${p}, pour confirmer votre rendez-vous du ${quandCourt(new Date(r.debut))}, pensez à régler l’acompte de ${s}${l ? " : " + l : ""}. Merci !`)}` : "";
    return `<div data-ac-fiche><span class="ac-pp">Acompte PayPal à vérifier · ${s}</span>${petit(`Regarde ton PayPal : tu as reçu ${s} de ${esc(p || "ta cliente")} ?`)}
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" data-ac="pp-recu" data-id="${r.id}" style="flex:1;margin:0">Oui, reçu</button>${sms ? `<button class="btn clair" data-href="${esc(sms)}" style="flex:1;margin:0">Lui rappeler</button>` : ""}</div>${rappel(r)}</div>`;
  }
  /* 16/12 (D316) : rendez-vous annulé ou absence, acompte PayPal reçu : gardé (trop tard, absence) ou à lui rendre (à temps, ou annulé par la pro).
     PayPal ne passe pas par Loginail : c'est la pro qui le rend, puis touche « C'est rendu ». */
  function fichePaypalFin(r) {
    if (!r.acompte_paye) return "";
    const s = euros(+r.acompte), h = parseInt(String(regles().annulation || "48").replace(/\D/g, ""), 10) || 48;
    const lim = new Date(new Date(r.debut).getTime() - h * 36e5);
    /* 25/12 : « cliente » = elle a annulé elle-même avec le lien ; trop tard, l'acompte est gardé aussi (avant : « à lui rendre » par erreur) */
    const garde = r.statut === "absente" || (["cliente", "cliente_salon"].includes(r.annule_par) && (!r.annule_le || new Date(r.annule_le) >= lim));
    if (garde) return `<div data-ac-fiche><span class="ac-pp ok">✓ Acompte gardé · ${s}</span></div>`;
    return `<div data-ac-fiche><span class="ac-pp">Acompte à lui rendre · ${s}</span>${petit("Dans ton appli PayPal, ouvre son paiement, puis « Rembourser ».")}
      <button class="btn clair" data-ac="pp-rendu" data-id="${r.id}" style="width:100%;margin-top:10px">C’est rendu</button></div>`;
  }
  if (!document.getElementById("ac-pp-css")) { const st = document.createElement("style"); st.id = "ac-pp-css";
    st.textContent = `.ac-pp{display:inline-flex;align-items:center;gap:6px;margin-top:10px;padding:6px 11px;border-radius:999px;font-size:13px;font-weight:500;background:#FFF1DC;color:#8A5300}
      .ac-libere{display:block;width:100%;min-height:44px;margin-top:6px;border:0;background:none;color:var(--n9-nuit,#1C2B4B);font:500 15px Jost,sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
      .ac-libere:active{opacity:.55}
      .ac-pp.ok{background:#E2F5EA;color:#1D6B3F}
      #E .g-ok{display:flex;align-items:center;gap:10px;margin-top:12px;padding:13px 16px;border-radius:18px;background:#fff;font-size:15.5px;color:var(--n9-nuit,#1C2B4B)}
      #E .g-ok svg{flex:none;color:var(--n9-bleu,#2F4C7A)}
      /* la case où elle écrit : comme sur l'iPhone, pas de cadre ajouté (sur ordinateur, le navigateur posait son trait orange : D294, jamais de jaune) */
      html body #E .fc [data-ac-i], html body #E .fc [data-ac-i]:focus{outline:none}`; document.head.appendChild(st); }

  /* appelé par feuilleRdv (app2.js) */
  /* 22/12 (D402) : appelé par « Enregistrer » (legal.js) quand elle a choisi la garantie. Vrai = le serveur l'a allumée ; sinon la phrase à montrer ("" = déjà dite). */
  async function allumeGarantie(fc) {
    if (!sb.functions) return true;   /* la démonstration : rien à allumer */
    const z = fc.querySelector("[data-ac-gar]"), doux = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", voir = x => x && x.scrollIntoView({ block: "center", behavior: doux });
    if (!C || C.panne) { C = null; await lit(); }
    if (!C || C.panne) return "Pas de connexion. Réessaie dans un instant.";
    if (!C.peut_encaisser) { voir(z); return C.relie ? "Termine d’abord avec Stripe" : "Relie d’abord ton compte Stripe"; }
    if (typeof S === "object" && !S.site) return "Crée d’abord ton site, dans « Mon site »";
    const non = (t, champ) => { efface(z); const f = z.querySelector(`[data-ac-f="${champ}"]`), i = z.querySelector(`[data-ac-i="${champ}"]`); if (f) { f.textContent = t; f.hidden = false; }
      if (i) { i.focus({ preventScroll: true }); voir(i.closest("label")); } return ""; };
    const v = n => String((z.querySelector(`[data-ac-i="${n}"]`) || {}).value || "").trim(), m = manqueGar();
    if (m.includes("nom") && !v("nomComplet")) return non("Écris ton prénom et ton nom.", "nomComplet");
    if (m.includes("siret") && !/^\d{14}$/.test(chiffres(v("siret")))) return non("Ton SIRET a 14 chiffres.", "siret");
    const b = litB(), L = Object.assign({}, b.legal || {});
    if (m.length) { if (m.includes("nom")) L.nomComplet = v("nomComplet"); if (m.includes("siret")) L.siret = chiffres(v("siret")); b.legal = L;
      try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (e) { return "Ça n’a pas marché. Réessaie."; }
      if (!(await envoie(L))) return "Tes infos ne sont pas parties. Regarde ta connexion."; }
    let r = await sb.rpc("garantie_activer", { p_actif: true, p_frais: true });
    /* son nom et son SIRET sont dans le téléphone mais pas encore au serveur : on les envoie, puis on réessaie une fois */
    if (r.error && /infos_legales/.test(r.error.message || "") && await envoie(L)) r = await sb.rpc("garantie_activer", { p_actif: true, p_frais: true });
    if (r.error) return /compte/.test(r.error.message || "") ? "Ton compte Stripe n’est pas encore prêt" : "Ça n’a pas marché. Réessaie.";
    C.garantie = true; C.actif = false; C.frais_acceptes = true; saisie = {}; GF = [];
    return true;
  }

  window.LOGI_ACOMPTE = {
    garantie: fc => allumeGarantie(fc).catch(() => "Ça n’a pas marché. Réessaie."),
    /* elle revient à l'acompte ou à « Rien » : le serveur arrête de demander les cartes ; les cartes déjà données restent valables pour LEUR rendez-vous */
    eteindreGarantie() { if (C && C.garantie && sb.rpc) sb.rpc("garantie_activer", { p_actif: false, p_frais: false }).then(r => { if (!r.error) C.garantie = false; }); },
    appelle,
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
      if (r.garantie_etat && window.__garantie) return __garantie.fiche(r);   /* 22/12 (D402) : carte-garantie.js */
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
