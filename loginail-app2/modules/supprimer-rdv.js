/* ===== 22/11 (Marie : « si je veux juste supprimer un rendez-vous, je fais comment ? », puis « Oui, code-le ») =====
   Annuler = prévenir la cliente. Supprimer = effacer une erreur de saisie, sans message pour elle.
   Tout est relu dans le coffre au moment de la question, puis au moment du « Oui » :
   - encaissé : jamais (ticket de caisse), même annulé ensuite ;
   - acompte payé : à venir → annuler d'abord ; passé → on le garde (preuve) ;
   - réservé en ligne, à venir → annuler d'abord ;
   - le reste → effacé après une question (SMS de rappel déjà parti et liste d'attente : on le dit).
   Un rendez-vous annulé garde son « Supprimer le créneau ». Les blocs et vacances ont leur fiche (gestes-2111.js). */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .fc .petits.sr-p{flex-wrap:wrap;row-gap:4px}
#E .fc .petits .sr-b{flex-basis:100%;min-height:44px;text-decoration:none;color:#A04A4A;font-size:14px}
#E .fc .petits .sr-b:active{opacity:.55}
`;
  document.head.appendChild(st);

  new MutationObserver(() => {
    const s = E.querySelector('.fc .petits [data-a="statut"]'); if (!s) return;
    const z = s.closest(".petits"); if (z.querySelector(".sr-b")) return;
    z.classList.add("sr-p");
    z.insertAdjacentHTML("beforeend", `<button class="sr-b" data-sr="demande" data-id="${esc(s.dataset.id)}">Supprimer le rendez-vous</button>`);
  }).observe(document.body, { childList: true, subtree: true });

  const rate = () => dit("Oups, ça n’a pas marché. Réessaie.");
  const lit = async id => {
    const [a, b] = await Promise.all([sb.from("rendez_vous").select("*").eq("id", id), sb.from("tickets").select("id").eq("rendez_vous_id", id).limit(1)]);
    if (a.error || b.error || !a.data) throw a.error || b.error || new Error("lecture");
    return { r: a.data[0], ticket: !!(b.data && b.data.length) };
  };
  const regle = ({ r, ticket }) => {
    const futur = new Date(r.debut) > new Date();
    if (ticket) return "ticket";
    if (["prel_cours", "preleve", "refuse", "a_rembourser", "remb_cours", "rembourse", "echec", "conteste"].includes(r.garantie_etat)) return "garantie-passe";   /* 22/12 (D402) */
    if (r.acompte_paye) return futur ? "acompte" : "acompte-passe";
    return futur && r.source === "en_ligne" ? "en-ligne" : "oui";
  };
  /* facultatif : si la liste ne se lit pas, la suppression reste possible */
  const attendue = async r => {
    if (new Date(r.debut) - Date.now() <= 36e5) return false;
    try {
      const jour = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(r.debut));
      const { data } = await sb.from("liste_attente").select("id").or(`jour.eq.${jour},jour.is.null`).limit(1);   /* 17/12 (D320) : + celles de « n'importe quel jour » */
      return !!(data && data.length);
    } catch (e) { return false; }
  };
  /* 22/11 : « rappel_envoye » veut dire « traité », pas « arrivé » : la vérité est dans le journal des SMS (facultatif, comme la liste) */
  const motRappel = async r => {
    if (!r.rappel_envoye || new Date(r.debut) <= new Date()) return "";
    try {
      const { data, error } = await sb.from("sms_envois").select("*").eq("rdv_id", r.id).order("envoye_le");   /* le dernier = le 2e essai s'il y en a eu un */
      if (error || !data) throw error;
      if (!data.length) return "Aucun SMS de rappel n’est parti : préviens-la toi-même.";
      const x = data[data.length - 1], e = x.etat || (x.ok ? "envoye" : "echec");
      if (e === "echec" || e === "sans_numero") return "Le SMS de rappel n’est pas arrivé : préviens-la toi-même.";
      if (e === "incertain") return "Le SMS de rappel n’est pas confirmé : préviens-la toi-même.";
    } catch (e) {}
    return "Le SMS de rappel est déjà parti : préviens-la toi-même.";
  };
  /* 15/12 nuit (D305) : la question s'affiche dans la bulle du bas (bulle-rdv.js), plus dans la fiche ; « Non, le garder » toujours en dernier */
  const question = (r, cas, attente, rappel) => {
    const c = (S.clientes || []).find(x => x.id === r.cliente_id), p = esc(String((c && c.prenom) || "").trim()), elle = p || "Ta cliente";
    const de = !p ? "de cette cliente" : /^[aeiouyhàâéèêëîïôöùûü]/i.test(p) ? `d’${p}` : `de ${p}`;
    const d = new Date(r.debut), futur = d > new Date();
    const quand = esc(`${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${hm(d)}`);
    const fort = t => `<br><strong class="an-sans">${t}</strong>`;
    let titre, info, oui = "", non = "Non, le garder";
    if (cas === "oui") {
      titre = `Supprimer le rendez-vous ${de}&nbsp;?`;
      info = "Il disparaît de ton Planning et de sa fiche.";
      if (futur) info += fort(rappel || `Aucun message ne part.`);
      if (attente) info += window.__attAuto && window.__attAuto.on() ? "<br>Ta liste d’attente sera prévenue qu’une place se libère." : "<br>Une cliente attend une place : l’Accueil te la proposera.";   /* 17/12 (D320) : rien ne part si l'interrupteur est éteint */
      oui = `<button type="button" class="bl-bt rouge" data-sr="oui" data-id="${esc(r.id)}">Oui, supprimer</button>`;
    } else if (cas === "en-ligne" || cas === "acompte") {
      titre = cas === "acompte" ? `Acompte payé` : `Réservé en ligne`;
      info = (cas === "acompte" ? "Annule d’abord le rendez-vous, pour appliquer ta règle d’acompte." : `Si tu le supprimes sans rien dire, la personne risque de venir. Annule-le d’abord.`) + " Tu pourras le supprimer ensuite.";
      oui = `<button type="button" class="bl-bt rouge" data-sr="annuler" data-id="${esc(r.id)}">Annuler son rendez-vous</button>`;
    } else {
      titre = cas === "ticket" ? "Ce rendez-vous est encaissé" : cas === "garantie-passe" ? "Un prélèvement a été demandé" : "Un acompte a été payé";
      info = cas === "ticket" ? "Il a un ticket de caisse : il ne peut pas être supprimé." : cas === "garantie-passe" ? "On garde ce rendez-vous : c’est la preuve, si elle conteste." : "On garde ce rendez-vous : c’est la trace de l’acompte.";
      non = "D’accord";
    }
    __bulle.question({ titre, texte: `${quand}<br>${info}`, boutons: `${oui}<button type="button" class="bl-bt ${oui ? "non" : "nuit non"}" data-bl="non">${non}</button>` });
  };

  let enCours = false;
  document.addEventListener("click", async e => {
    if (!e.target.closest) return;
    const creneau = e.target.closest('.fc [data-a="rdv-suppr"]:not([data-sr-ok])'), a = creneau || e.target.closest(".fc [data-sr], .bl-boite [data-sr]");
    if (!a) return;
    e.stopPropagation(); e.preventDefault();
    const k = creneau ? "creneau" : a.dataset.sr, id = a.dataset.id;
    if (k === "annuler") {   /* la question « Annuler » de D83 (suite.js), même si le rendez-vous était marqué fini : elle remplace celle-ci dans la bulle */
      const fc = E.querySelector(".feuille .fc"), z = fc && (fc.querySelector(".petits") || fc); if (!z) return __bulle.ferme();
      let b = z.querySelector('[data-s="annule"]');
      if (!b) { b = document.createElement("button"); b.hidden = true; Object.assign(b.dataset, { a: "statut", s: "annule", id }); z.appendChild(b); }
      b.click(); return;
    }
    if (enCours) return;
    if (k === "demande" && window.__bulle) __bulle.patiente();   /* la ligne « Supprimer le rendez-vous » de la bulle : la question arrive après la lecture du coffre */
    enCours = true; a.disabled = true;
    const mot = a.textContent; if (k === "oui") a.textContent = "Suppression…";
    const la = () => a.isConnected && E.classList.contains("fe");   /* la fiche a pu être fermée pendant la lecture */
    try {
      const lu = await lit(id), r = lu.r;
      if (!r) { ferme(); await chargeSemaine(); await chargeVisites(); rendu(); return dit("Ce rendez-vous était déjà supprimé"); }
      if (k === "creneau") {
        if (!la()) return;
        if (lu.ticket) return question(r, "ticket");
        a.disabled = false; a.dataset.srOk = "1"; a.click(); delete a.dataset.srOk; return;
      }
      const cas = regle(lu);
      if (k === "demande" || cas !== "oui") {
        const attente = cas === "oui" && await attendue(r);
        const rappel = cas === "oui" ? await motRappel(r) : "";
        if (la()) question(r, cas, attente, rappel); else __bulle.ferme();
        return;
      }
      /* seulement s'il n'a pas changé depuis la lecture (annulé par la cliente, déplacé sur un autre appareil) */
      const { data, error } = await sb.from("rendez_vous").delete().eq("id", id).eq("statut", r.statut).eq("debut", r.debut).select("id");
      if (error) return rate();
      if (!data || !data.length) { ferme(); await chargeSemaine(); rendu(); return dit("Ce rendez-vous vient de changer : regarde-le avant"); }
      for (const l of ["rdv", "tous", "cloche"]) if (S[l]) S[l] = S[l].filter(x => x.id !== id);
      ferme(); rendu(); dit("Rendez-vous supprimé ✓");
      try { await chargeSemaine(); await chargeVisites(); rendu(); } catch (x) {}   /* effacé : un réseau coupé ici n'est pas un échec */
    } catch (x) { if (k === "demande") __bulle.ferme(); rate(); }
    finally { enCours = false; if (a.isConnected) { a.disabled = false; if (k === "oui") a.textContent = mot; } }
  }, true);
})();
