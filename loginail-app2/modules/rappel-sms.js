/* ===== 22/11 (alerte reçue par Marie : un rappel SMS pas arrivé, et la prothésiste ne le savait pas ; « Oui, prépare ») =====
   L'Accueil dit quels rappels ne sont pas arrivés (ou pas confirmés) et propose d'écrire à la cliente depuis son téléphone.
   La carte part toute seule si le SMS arrive, si le rendez-vous est passé, annulé ou déplacé, ou avec « C'est fait ».
   Rien n'est renvoyé automatiquement. Si le journal ne se lit pas, l'Accueil reste comme avant.
   À charger après rappel-legal.js : cette carte passe au-dessus. */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .rs{position:relative;z-index:1;box-sizing:border-box;width:100%;margin:16px 0 4px;padding:12px 14px;border-radius:20px;background:#fff;color:var(--v-fonce);text-align:left}
#E .rs-l+.rs-l{margin-top:12px;padding-top:12px;border-top:1px solid var(--v-rose)}
#E .rs b{display:block;margin-bottom:2px;font-size:14px;font-weight:400;overflow-wrap:anywhere}
#E .rs small{display:block;font-size:12.5px;line-height:1.35;color:var(--gris);overflow-wrap:anywhere}
#E .rs-b{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
#E .rs-b>*{box-sizing:border-box;flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 14px;border:0;border-radius:99px;background:var(--v-rose);color:var(--v-fonce);font:inherit;font-size:13px;text-decoration:none;white-space:nowrap;cursor:pointer}
#E .rs-b>a{background:var(--v-acc,#B5475E);color:#fff}
#E .rs-b>*:active{opacity:.6}
html.v9 #E .rs-liste{margin:12px 0}
html #E .v-haut-acc>.rs-liste{order:2;margin:12px 0 0}`;
  document.head.appendChild(st);

  let liste = [], qui = null;
  const cle = () => `loginail-rappels-vus-${S.user && S.user.id}`;
  const vus = () => { try { return JSON.parse(localStorage.getItem(cle()) || "[]"); } catch (e) { return []; } };
  async function lit() {
    if (!S.user) return;
    const u = S.user.id;
    try {
      const j = await sb.from("sms_envois").select("id,rdv_id,etat,pour").in("etat", ["echec", "incertain", "sans_numero"]).gt("envoye_le", new Date(Date.now() - 3 * 864e5).toISOString());
      if (j.error) return;
      const l = (j.data || []).filter(x => x.rdv_id); let neuf = [];
      if (l.length) {
        const r = await sb.from("rendez_vous").select("id,debut,statut,cliente_id,clientes(prenom,telephone)").in("id", l.map(x => x.rdv_id));
        if (r.error) return;
        neuf = l.map(x => ({ ...x, r: (r.data || []).find(y => y.id === x.rdv_id) }))
          .filter(x => x.r && x.r.statut === "prevu" && +new Date(x.r.debut) === +new Date(x.pour))
          .sort((a, b) => a.r.debut.localeCompare(b.r.debut));
      }
      neuf = neuf.concat(await pasPartis(u)).sort((a, b) => +new Date(a.r.debut) - +new Date(b.r.debut));
      if (!S.user || S.user.id !== u) return;
      const change = qui !== u || JSON.stringify(neuf) !== JSON.stringify(liste);
      liste = neuf; qui = u;
      if (change && S.onglet === "acc" && !E.classList.contains("fe") && E.querySelector(".vue.on")) {
        const v = E.querySelector(".vue.on"), y = v.scrollTop; rendu(); v.scrollTop = y;
      }
    } catch (e) {}
  }
  /* 14/12 (Marie : « quand un rappel SMS n'a pas été envoyé, il faut qu'il soit dans l'Accueil ») : les rappels qui ne sont
     PAS PARTIS DU TOUT ne laissaient aucune trace (crédits SMS épuisés, serveur en panne, cliente sans numéro) : seule Loginail
     recevait un mail. (Cliente sans numéro : déjà dit sous « Demain », v9.js, 07/12.) Le serveur envoie les rappels la veille entre 17 h et 21 h (Paris) : passé 21 h la veille, si le
     rendez-vous de la cliente n'a ni rappel marqué ni ligne dans le journal, on le dit à la pro.
     Seulement si elle a Loginail Plus (sinon pas de SMS, D140), rappel allumé, rendez-vous pris AVANT 21 h la veille. */
  const heureParis = d => +new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Paris", hour: "2-digit", hourCycle: "h23" }).format(d);
  const limite = debut => {   /* la veille du rendez-vous, 21 h à Paris */
    const j = new Date(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date(debut)) + "T21:00:00Z");
    j.setUTCDate(j.getUTCDate() - 1);
    return new Date(+j - (heureParis(j) - 21 + 24) % 24 * 36e5);
  };
  async function pasPartis(u) {
    try {
      /* 15/12 : à l'ouverture, la semaine se lit en même temps que le profil (app2.js chargeTout) : on attend le profil pour lire « rappel_off » */
      if (!(S.profil && S.profil.id) && !S.pret) await new Promise(ok => document.addEventListener("loginail-pret", ok, { once: true }));
      if (S.profil && S.profil.rappel_off) return [];
      const a = await sb.from("abonnements").select("statut,offert").eq("pro_id", u).maybeSingle();
      if (a.error || !a.data || !(a.data.offert === true || ["essai", "actif"].includes(a.data.statut))) return [];
      const n = new Date();
      const r = await sb.from("rendez_vous").select("id,debut,statut,cliente_id,rappel_envoye,cree_le,clientes(prenom,telephone)")
        .eq("pro_id", u).eq("statut", "prevu").not("cliente_id", "is", null).gt("debut", n.toISOString()).lt("debut", new Date(+n + 2 * 864e5).toISOString());
      if (r.error) return [];
      const dus = (r.data || []).filter(x => { const t = limite(x.debut); return n >= t && new Date(x.cree_le || 0) < t; });
      if (!dus.length) return [];
      const j = await sb.from("sms_envois").select("rdv_id").in("rdv_id", dus.map(x => x.id));
      if (j.error) return [];
      const notes = new Set((j.data || []).map(x => x.rdv_id));
      return dus.filter(x => !notes.has(x.id) && String((x.clientes && x.clientes.telephone) || "").replace(/\D/g, "").length >= 6)
        .map(x => ({ id: "pp-" + x.id, rdv_id: x.id, pour: x.debut, etat: "pas_parti", r: x }));
    } catch (e) { return []; }
  }
  /* relu avec l'agenda : à l'ouverture, au retour dans l'appli, en tirant, et chaque minute (sans faire attendre l'agenda) */
  const charge0 = chargeSemaine;
  chargeSemaine = async function () { const r = await charge0.apply(this, arguments); lit(); return r; };

  const jour = d => {
    const n = new Date(), m = new Date(n); m.setDate(n.getDate() + 1);
    return memeJour(d, n) ? "aujourd’hui" : memeJour(d, m) ? "demain" : d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  };
  const ligne = x => {
    const d = new Date(x.r.debut), c = x.r.clientes || {}, p = String(c.prenom || "").trim(), salon = (S.profil && S.profil.nom_salon) || "";
    const titre = { echec: "Rappel pas arrivé", incertain: "Rappel pas confirmé", sans_numero: "Rappel pas parti", pas_parti: "Rappel pas parti" }[x.etat];
    const aide = { echec: "Préviens ta cliente toi-même.", incertain: "On ne sait pas si le SMS est arrivé : écris-lui.", sans_numero: "Son numéro n’est pas un portable : corrige sa fiche et préviens-la.",
      pas_parti: "Le SMS n’a pas pu partir : préviens ta cliente toi-même." }[x.etat];
    const tel = x.etat === "sans_numero" ? "" : String(c.telephone || "").replace(/[^\d+]/g, "");
    const mot = `Bonjour${p ? " " + p : ""}, petit rappel de votre rendez-vous ${jour(d)} à ${hm(d)}${salon ? " chez " + salon : ""}. À bientôt !`;
    return `<div class="rs-l"><b>${titre}${p ? " · " + esc(p) : ""}</b><small>Rendez-vous ${esc(jour(d))} à ${hm(d)}. ${aide}</small>
      <div class="rs-b">${tel ? `<a href="sms:${esc(tel)}&amp;body=${esc(encodeURIComponent(mot))}">Lui écrire</a>` : ""}<button type="button" data-rs="${esc(x.id)}">C’est fait</button></div></div>`;
  };
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); if (!S.user || qui !== S.user.id) return h;
    const v = vus(), l = liste.filter(x => new Date(x.r.debut) > new Date() && !v.includes(x.id + x.etat)); if (!l.length) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const t = f.querySelector(".tete"); if (!t) return h;
    t.insertAdjacentHTML("afterend", `<div class="rs" role="status">${l.map(ligne).join("")}</div>`);
    return f.innerHTML;
  };
  /* 14/12 (Marie : « il faut qu'il soit dans l'Accueil ») : avec l'Accueil « version 9 », la carte ci-dessus finissait tout en bas,
     cachée sous les autres cartes et la barre du bas. Elle devient une ligne comme celles de « À faire », JUSTE SOUS la carte du jour
     (avant « Tu as une place », « À faire », « Demain ») :
     « Écrire » ouvre Messages avec le texte prêt, toucher la ligne ouvre le rendez-vous, glisser à gauche puis « Enlever » = « C'est fait ».
     Fait ici, après tous les scripts (v9.js n'est pas touché) ; sans la version 9, la carte d'avant reste. */
  const ICO_TEL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';
  const hFr = d => d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
  const ligneV9 = x => {
    const d = new Date(x.r.debut), c = x.r.clientes || {}, p = String(c.prenom || "").replace(/^@+/, "").trim(), salon = (S.profil && S.profil.nom_salon) || "";
    const titre = { echec: "Rappel SMS pas arrivé", incertain: "Rappel SMS pas confirmé", sans_numero: "Rappel SMS pas parti", pas_parti: "Rappel SMS pas parti" }[x.etat];
    const sous = `${p ? esc(p) + ", " : ""}${esc(jour(d))} à ${hFr(d)}${x.etat === "sans_numero" ? ", son numéro n’est pas un portable" : ""}`;
    const tel = x.etat === "sans_numero" ? "" : String(c.telephone || "").replace(/[^\d+]/g, "");
    const mot = `Bonjour${p ? " " + p : ""}, petit rappel de votre rendez-vous ${jour(d)} à ${hm(d)}${salon ? " chez " + salon : ""}. À bientôt !`;
    const fin = tel ? `<a class="v9-agir" href="sms:${esc(tel)}&amp;body=${esc(encodeURIComponent(mot))}">Écrire</a>`
      : x.r.cliente_id ? `<button class="v9-agir" data-num-cli="${esc(x.r.cliente_id)}">Corriger</button>` : "";
    return `<div class="v9-r rs-v9" data-v9x><div class="v9-av" data-rdv="${esc(x.rdv_id)}" role="button" tabindex="0"><span class="v9-ic">${ICO_TEL}</span><div class="v9-tx"><b>${titre}</b><span>${sous}</span></div>${fin}</div>`
      + `<button class="v9-enl" data-v9="enlever">Enlever</button><button class="v9-cache" data-rs="${esc(x.id)}" hidden></button></div>`;
  };
  document.addEventListener("DOMContentLoaded", () => {
    const fin0 = VUES.acc;
    VUES.acc = () => {
      const h = fin0(); if (!document.documentElement.classList.contains("v9") || !h.includes('class="rs"')) return h;
      try {
        const f = document.createElement("div"); f.innerHTML = h;
        const rs = f.querySelector(".rs"); if (!rs) return h; rs.remove();
        const v = vus(), l = liste.filter(x => new Date(x.r.debut) > new Date() && !v.includes(x.id + x.etat)); if (!l.length) return f.innerHTML;
        const bloc = `<div class="v9-liste rs-liste" data-v9-glisse role="status">${l.map(ligneV9).join("")}</div>`, haut = f.querySelector(".v-haut");
        /* dans le haut de l'Accueil, juste après la carte du jour (même rang « order:2 » qu'elle, apple.css) : avant « Bravo ! » et le reste (rang 3) */
        const carte = haut && haut.querySelector(":scope>.v-prochain, :scope>.pj");
        if (carte) carte.insertAdjacentHTML("afterend", bloc); else if (haut) haut.insertAdjacentHTML("afterend", bloc); else f.insertAdjacentHTML("afterbegin", bloc);
        return f.innerHTML;
      } catch (e) { return h; }
    };
  });
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-rs]"); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    const x = liste.find(y => y.id === b.dataset.rs); if (!x) return;
    try { localStorage.setItem(cle(), JSON.stringify([...vus(), x.id + x.etat].slice(-100))); } catch (er) {}
    liste = liste.filter(y => y !== x); rendu();
  }, true);
  lit();
})();
