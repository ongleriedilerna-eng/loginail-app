/* ===== 22/12 (D402, Marie : « Oui, on la garde », « Maintenant ») · LA CARTE EN GARANTIE, côté pro =====
   Elle n'a rien payé en réservant. Absence, ou annulation après la limite : « Prélever 25 € à Léa ? ». Jamais tout seul, jamais plus que le montant accepté :
   le serveur revérifie tout (sql/86, fonction « acompte » : action prelever). Maquette : site/idees/garantie-2212/garantie.js.
   r.garantie = le montant (euros) ; r.garantie_etat = carte | du | prel_cours | preleve | refuse | efface | a_rembourser | remb_cours | rembourse | echec | conteste. */
(function () {
  const st = document.createElement("style"); st.textContent = `
  #E .g-fiche{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;padding:13px 16px;border-radius:18px;background:#fff;font-size:15.5px;text-align:left}
  #E .g-fiche small{display:block;font-size:13px;line-height:1.35;opacity:.7;margin-top:2px}
  #E .g-fiche.g-non{color:#A04A4A}
  #E .g-fiche button{flex:none;min-height:44px;margin:-8px 0;border:0;background:none;color:var(--n9-bleu,#2F4C7A);font:500 15px Jost,sans-serif;padding:0 4px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  #E .g-fiche button:active{transform:scale(.95)}
  #E .g-tour{display:block;width:26px;height:26px;margin:18px auto 6px;border-radius:50%;border:3px solid rgba(28,43,75,.15);border-top-color:var(--n9-nuit,#1C2B4B);animation:gtour .8s linear infinite}@keyframes gtour{to{transform:rotate(1turn)}}
  @media (prefers-reduced-motion:reduce){#E .g-tour{animation-duration:2.4s}}`; document.head.appendChild(st);
  const eu = v => (Math.round(v * 100) % 100 ? (+v).toFixed(2).replace(".", ",") : String(Math.round(v))) + " €";
  const rdvDe = id => (S.rdv || []).concat(S.tous || [], S.cloche || []).find(x => x.id === id && x.garantie_etat);
  const cli = r => (S.clientes || []).find(c => c.id === r.cliente_id) || r.clientes || {};
  const prenom = r => String(cli(r).prenom || "").trim() || "ta cliente";
  const a = p => p === "ta cliente" ? "à ta cliente" : "à " + p;
  const change = (id, etat) => [S.rdv, S.tous, S.cloche].forEach(l => (l || []).forEach(r => { if (r.id === id && "garantie_etat" in r) r.garantie_etat = etat; }));
  const passe = r => new Date(r.debut) <= new Date();
  const N = () => window.__notes;

  /* ---------- la ligne dans la fiche du rendez-vous ---------- */
  const carte = (titre, sous, bouton, non) => `<div class="g-fiche${non ? " g-non" : ""}" data-g-fiche><div>${titre}<small>${sous}</small></div>${bouton || ""}</div>`;
  const b = (mot, k, r) => `<button type="button" data-g="${k}" data-id="${esc(r.id)}">${mot}</button>`;
  function fiche(r) {
    const m = eu(+r.garantie || 0), e = r.garantie_etat, lim = r.annul_limite ? new Date(r.annul_limite) : null;
    if (e === "preleve") regle(r);
    return e === "carte" ? carte("Sa carte est en garantie", r.statut !== "prevu" ? "Rien n’a été prélevé" : passe(r) ? `Pas venue ? Note son absence : tu pourras prélever ${m}` : lim && lim > new Date() ? `${m} si elle ne vient pas, ou annule après le ${lim.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })} à ${hm(lim)}` : `${m} si elle annule ou ne vient pas`)
      : e === "du" ? carte("Sa carte est en garantie", passe(r) || r.statut === "annule" ? "Rien n’a été prélevé" : `Tu pourras prélever ${m} après l’heure du rendez-vous`, passe(r) || r.statut === "annule" ? b("Prélever", "demande", r) : "")
      : e === "prel_cours" ? carte(`${m} : on attend sa banque`, "La réponse arrive dans quelques minutes")
      : e === "preleve" ? carte(`${m} prélevés`, "Ils arrivent sur ton compte Stripe", b("Lui rendre", "rend", r))
      : e === "refuse" ? carte("Sa banque a refusé", `${m} n’ont pas été prélevés`, b("Que faire ?", "banque", r))
      : e === "efface" ? carte("Rien n’a été prélevé", "Sa carte est effacée")
      : e === "a_rembourser" || e === "remb_cours" ? carte(`${m} : c’est en train d’être rendu`, "Sur sa carte, en quelques jours")
      : e === "rembourse" ? carte(`${m} rendus`, "Sur sa carte, en quelques jours")
      : e === "echec" ? carte("Le remboursement n’a pas marché", "Réessaie, ou regarde dans ton compte Stripe", b("Réessayer", "rend", r), true)
      : e === "conteste" ? carte(`${m} contestés à sa banque`, "Réponds dans ton compte Stripe", "", true) : "";
  }
  /* elle a payé par le lien alors que c'était noté dans « À récupérer » : la note s'enlève, on ne lui demande jamais deux fois */
  async function regle(r) { const c = cli(r); if (!N() || !c.id) return; const o = N().lit(c), n = o.d.length; o.d = o.d.filter(x => x.rdv !== r.id); if (o.d.length === n) return;
    if (await N().ecrit(c.id, o)) setTimeout(() => dit(`${prenom(r)} a payé : enlevé de « À récupérer »`), 500); }

  /* ---------- les questions, dans la bulle du bas ---------- */
  const bt = (t, k, r, c) => `<button type="button" class="bl-bt ${c || "nuit"}" data-g="${k}" data-id="${esc(r.id)}">${t}</button>`, non = t => `<button type="button" class="bl-bt mf-non" data-bl="non">${t}</button>`;
  const delai = r => { const h = r.annul_limite ? Math.round((new Date(r.debut) - new Date(r.annul_limite)) / 36e5) : 0; return h ? h + " h" : "le délai"; };
  const question = (titre, texte, boutons) => __bulle.question({ titre, texte, boutons });
  const Q = {
    demande(r) { const m = eu(+r.garantie), p = prenom(r); question(`Prélever ${m} ${esc(a(p))}&nbsp;?`,
      r.statut === "annule" ? `Elle annule moins de ${delai(r)} avant, et elle l’avait accepté en réservant.` : "Elle l’a accepté en réservant.", bt(`Oui, prélever ${m}`, "oui", r) + non("Non, pas cette fois")); },
    banque(r) { const m = eu(+r.garantie), p = prenom(r), c = cli(r); question("Sa banque a refusé",
      `Rien n’a été prélevé. Envoie ${esc(a(p))} un lien pour payer ${m}, ou note-le pour sa prochaine visite.`,
      (r.jeton_annul && (c.telephone || c.email) ? bt("Lui envoyer le lien", "lien", r) : "") + bt("Réessayer sa carte", "oui", r, "mf-clair") + bt("Noter dans « À récupérer »", "note", r, "mf-clair") + non("Laisser tomber")); },
    rend(r) { const m = eu(+r.garantie); question(`Lui rendre ${m}&nbsp;?`, `${esc(prenom(r))} les reçoit sur sa carte, en quelques jours. Les frais de Stripe ne te sont pas rendus.`, bt(`Oui, lui rendre ${m}`, "rend-oui", r) + non("Non, les garder")); }
  };
  /* on attend que la fiche soit fermée et la bulle libre (comme message-frais.js) */
  const quandLibre = f => { const t0 = Date.now(), va = () => { if (!E.classList.contains("fe") && !__bulle.ouverte()) return f(); if (Date.now() - t0 < 6000) setTimeout(va, 120); }; setTimeout(va, 400); };
  /* apres : juste après « Absence » ou « Léa » (frais-annul.js). C'est le SERVEUR qui dit si c'est dû (« du ») : à temps, rien n'est demandé. */
  function demande(r, apres) { if (!r) return; if (!apres) return Q.demande(r);
    if (r.garantie_etat !== "du" || (r.statut === "absente" && !passe(r))) return; quandLibre(() => Q.demande(r)); }
  /* absence notée par erreur alors que c'est déjà prélevé : on propose de rendre */
  function remis(r) { if (r.garantie_etat === "preleve") quandLibre(() => Q.rend(r)); }

  async function relire(id) { try { const { data } = await sb.from("rendez_vous").select("garantie_etat").eq("id", id).maybeSingle(); if (data) { change(id, data.garantie_etat); return data.garantie_etat; } } catch (e) {} return null; }
  const redessine = () => { try { rendu(); } catch (e) {} };
  let EN = false;
  async function preleve(r) {
    if (EN) return; EN = true; const m = eu(+r.garantie), p = prenom(r);
    question("Un instant…", `<span class="g-tour" role="status" aria-label="On demande à sa banque"></span>`, "");
    let x = null, mot = "";
    try { x = await LOGI_ACOMPTE.appelle({ action: "prelever", rdv: r.id }); } catch (e) { mot = String(e.message || ""); }
    EN = false; let etat = x && x.etat; if (etat) change(r.id, etat); else etat = await relire(r.id); redessine();
    if (etat === "preleve") return question(x && x.par === "lien" ? "Elle avait déjà payé" : `${m} prélevés`, x && x.par === "lien" ? `${esc(p)} a payé ${m} avec ton lien. Sa carte n’a pas été prélevée en plus.` : `Ils arrivent sur ton compte Stripe. ${esc(p)} est prévenue par e-mail.`, `<button type="button" class="bl-bt nuit" data-bl="non">C’est noté</button>`);
    if (etat === "refuse" && x) return Q.banque(r);
    if (mot === "carte_effacee") return question("Sa carte est déjà effacée", "Elle est gardée 7 jours après le rendez-vous, pas plus. Rien n’a été prélevé.", bt("Noter dans « À récupérer »", "note", r) + non("Laisser tomber"));
    if (mot === "trop_tot") return question("C’est trop tôt", "Tu pourras prélever après l’heure du rendez-vous.", non("D’accord"));
    if (etat === "du" || /^etat_/.test(mot)) return question("Ça n’a pas marché", etat === "du" ? "Rien n’a été prélevé. Réessaie dans un instant." : "Ouvre la fiche de ce rendez-vous : elle dit où ça en est.", (etat === "du" ? bt("Réessayer", "oui", r) : "") + non("Plus tard"));
    /* pas d'internet : on ne sait pas si la demande est partie. Le serveur ne prélève jamais deux fois : elle peut réessayer sans crainte */
    if (!etat) return question("Pas de connexion", `On ne sait pas encore si c’est passé. Regarde la fiche de ce rendez-vous dans un instant : elle te le dira. ${esc(p)} ne peut pas être prélevée deux fois.`, bt("Réessayer", "oui", r) + non("Plus tard"));
    question("On attend sa banque", `La réponse arrive dans quelques minutes, sur la fiche de ce rendez-vous. ${esc(p)} ne peut pas être prélevée deux fois.`, `<button type="button" class="bl-bt nuit" data-bl="non">D’accord</button>`);
  }
  /* le lien : la page « Mon rendez-vous » de la cliente (annuler.html), avec « Payer 25 € ». C'est la pro qui touche Envoyer. */
  function lien(r) {
    const c = cli(r), m = eu(+r.garantie), g = (window.__reglesAcompte ? __reglesAcompte() : {}), tu = g.tutoie === "Tu", salon = String((S.profil && S.profil.nom_salon) || "").trim(), d = new Date(r.debut);
    const quand = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + " à " + hm(d), url = "https://loginail.fr/annuler.html?j=" + r.jeton_annul, p = String(c.prenom || "").trim(), fait = r.statut === "annule" ? "a été annulé après la date limite" : "a été manqué";
    const t = tu ? `Coucou${p ? " " + p : ""}, ton rendez-vous du ${quand}${salon ? " chez " + salon : ""} ${fait}. Comme tu l’avais accepté en réservant, il y a ${m} à régler ici : ${url} Merci !`
      : `Bonjour${p ? " " + p : ""}, votre rendez-vous du ${quand}${salon ? " chez " + salon : ""} ${fait}. Comme accepté en réservant, ${m} sont à régler ici : ${url} Merci.`;
    const tel = String(c.telephone || "").replace(/[^\d+]/g, "");
    location.href = tel.length >= 6 ? `sms:${tel}?&body=${encodeURIComponent(t)}` : `mailto:${encodeURIComponent(c.email || "")}?subject=${encodeURIComponent("Votre rendez-vous")}&body=${encodeURIComponent(t)}`;
  }
  async function note(r) { const c = (S.clientes || []).find(x => x.id === r.cliente_id); if (!c || !N()) return dit("Ça n’a pas marché. Réessaie.");
    const d = new Date(r.debut), MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], jour = `${d.getDate()} ${MC[d.getMonth()]}`, o = N().lit(c);
    o.d = o.d.filter(x => x.rdv !== r.id).concat({ m: +r.garantie, q: r.statut === "annule" ? `Annulation tardive du ${jour}` : `Absence le ${jour}`, j: new Date().toISOString().slice(0, 10), rdv: r.id });
    if (await N().ecrit(c.id, o)) { redessine(); dit(`Noté : ${prenom(r)} te doit ${eu(+r.garantie)}`); } }
  async function rend(r, a) { a.disabled = true; a.textContent = "Un instant…"; const { error } = await sb.rpc("garantie_rendre", { p_rdv: r.id });
    if (error) { __bulle.ferme(); return oups(error); } change(r.id, "a_rembourser"); __bulle.ferme(); redessine();
    const z = document.querySelector("#E .fc [data-g-fiche]"); if (z && E.classList.contains("fe")) z.outerHTML = fiche(r); dit("Le remboursement part sur sa carte ✓"); }

  addEventListener("click", ev => { const x = ev.target.closest && ev.target.closest("[data-g][data-id]"); if (!x) return; ev.stopPropagation(); ev.preventDefault(); if (x.disabled) return;
    const r = rdvDe(x.dataset.id), k = x.dataset.g; if (!r) return;
    if (Q[k]) return Q[k](r);
    if (k === "oui") return preleve(r);
    if (k === "rend-oui") return rend(r, x);
    __bulle.ferme(); if (k === "lien") return lien(r); if (k === "note") return note(r); }, true);

  window.__garantie = { fiche, demande, remis };
})();
