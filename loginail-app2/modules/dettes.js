/* ===== 24/11 (Marie : « parfois il y a des clientes qui doivent de l'argent… elle me dit je peux te payer la prochaine fois ») =====
   Version 2 en plus doux (maquettes/retours-2411/dette-3.html) :
   · sur sa fiche : « ＋ Ajouter une somme due » → combien, pour quoi → une ligne blanche « À récupérer : 20 € » avec « Payé » ;
   · en haut de Clientes : « À récupérer · 2 clientes · 45 € », touche pour voir la liste, « Payé » sur chaque ligne.
   Rangé avec ses notes (clientes.notes, champ d : [{ m: montant, q: pour quoi, j: date }]) : rien à changer sur le serveur, jamais sur le site. */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .dt-l{display:flex;align-items:center;gap:10px;margin-top:12px;padding:12px 14px;border-radius:18px;background:#fff;text-align:left}
#E .dt-l>div{flex:1;min-width:0}
#E .dt-l b{display:block;font-weight:400;font-size:14.5px;color:var(--v-acc,#9A5B62)}
#E .dt-l small{display:block;font-size:12.5px;color:var(--v-doux,#776D64);margin-top:1px;overflow-wrap:anywhere}
#E .dt-p{flex:none;height:34px;padding:0 13px;border-radius:99px;border:1px solid color-mix(in srgb,var(--v-acc,#B5475E) 30%,transparent);background:#fff;color:var(--v-acc,#B5475E);font:inherit;font-size:13px;cursor:pointer;transition:transform .12s}
#E .dt-p:active{transform:scale(.95)}
#E .dt-plus{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:12px;height:44px;border-radius:999px;border:1.5px dashed rgba(30,28,27,.22);background:none;color:#4F4643;font:inherit;font-size:14px;cursor:pointer}
#E .dt-plus.petit{height:auto;border:0;margin-top:6px;font-size:12.5px;color:var(--v-doux,#776D64);text-decoration:underline;text-underline-offset:3px}
#E .dt-qd{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0 2px;padding:12px 14px;border:0;border-radius:18px;background:#fff;color:var(--v-fonce,#1E1C1B);font:inherit;text-align:left;cursor:pointer}
#E .dt-qd::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:var(--v-acc,#B5475E)}
#E .dt-qd>div{flex:1}#E .dt-qd b{display:block;font-weight:500;font-size:15px;color:var(--v-acc,#B5475E)}#E .dt-qd small{font-size:12.5px;color:var(--v-doux,#776D64)}
#E .dt-qd em{font-style:normal;font-size:15px;color:var(--v-acc,#9A5B62)}
#E .dt-li{margin-top:6px;border-radius:18px;background:#fff;animation:dt-in .22s ease-out}
#E .dt-li>div{display:flex;align-items:center;gap:11px;padding:11px 14px;border-bottom:1px solid #F1ECE7}
#E .dt-li>div:last-child{border:0}
#E .dt-li .av{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);font-weight:500;font-size:14px}
#E .dt-li .n{flex:1;min-width:0;border:0;background:none;padding:0;font:inherit;font-size:14.5px;color:inherit;text-align:left;cursor:pointer}
#E .dt-li .n small{display:block;font-size:12px;color:var(--v-doux,#776D64);overflow-wrap:anywhere}
#E .dt-li em{font-style:normal;color:var(--v-acc,#9A5B62);font-size:14px}
/* 20/12 (D371, Marie : « Version B ») : le montant en grand, en écriture Loginail, le € collé au chiffre, plus de trait dessous.
   La règle générale « .ecran input{font-size:16px!important} » (pour que l'iPhone ne zoome pas) l'écrasait à 16 px : d'où #E#E et !important.
   La case prend la largeur du chiffre et rapetisse pour tenir (cale(), plus bas : 64 px au plus, 34 px au moins ; jamais sous 16 px, donc pas de zoom). */
#E .dt-mt{position:relative;display:flex;align-items:baseline;justify-content:center;gap:6px;margin:26px 0 10px}
html body #E#E .dt-mt input{width:40px;min-width:0;max-width:100%;height:74px!important;min-height:0;padding:0!important;border:0!important;border-radius:0;background:none!important;box-shadow:none!important;font:700 64px/1 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em;text-align:right;outline:0;color:var(--v-fonce,#1C2B4B);-webkit-text-fill-color:var(--v-fonce,#1C2B4B);caret-color:var(--v-acc,#2F4C7A)}
html body #E#E .dt-mt input::placeholder{color:#B9C3D3;-webkit-text-fill-color:#B9C3D3;opacity:1}
#E .dt-mt .dt-eu{font:700 40px/1 LoginailTitre,Jost,sans-serif;color:#8C99AF}
#E .dt-mt .dt-mes{position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none;font:700 64px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em}
/* le bouton : une pilule de 56 px qui dit la somme (« Noter 55 € »), petite ombre de la couleur de l'appli, il s'enfonce sous le doigt */
html body #E#E .fc .btn[data-dt="ok"]{display:flex;align-items:center;justify-content:center;width:100%;height:56px;min-height:56px;margin:24px 0 0!important;padding:0 20px;border:0;border-radius:999px!important;font:700 17px/1 LoginailTitre,Jost,sans-serif!important;letter-spacing:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  box-shadow:0 8px 22px color-mix(in srgb,var(--v-acc,#2F4C7A) 28%,transparent)!important;transition:transform .16s cubic-bezier(.3,.7,.3,1),box-shadow .2s;-webkit-tap-highlight-color:transparent}
html body #E#E .fc .btn[data-dt="ok"]:active{transform:scale(.97);box-shadow:0 3px 10px color-mix(in srgb,var(--v-acc,#2F4C7A) 22%,transparent)!important}
#E .dt-pq{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}
#E .dt-pq button{min-height:38px;padding:6px 13px;border-radius:999px;border:1px solid rgba(30,28,27,.14);background:#fff;font:inherit;font-size:13px;color:inherit;cursor:pointer}
#E .dt-pq button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:transparent}
/* 07/12 (Marie : « quand une cliente doit de l'argent ça fait un bug ») : « À récupérer » monte en haut de la fiche (v9.js)
   mais restait COLLÉE à la carte du rendez-vous dessous. Un vrai espace sous la dernière ligne. */
#E .fc>.dt-l:not(:has(+ .dt-l)){margin-bottom:12px}
#E .fc>.dt-l + .dt-l{margin-top:8px}
@keyframes dt-in{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){#E .dt-li{animation:none}}`;
  document.head.appendChild(st);

  const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const court = d => `${new Date(d).getDate()} ${MC[new Date(d).getMonth()]}`;
  const N = () => window.__notes;
  const dettes = c => (N() ? N().lit(c).d : []);
  const eu = v => (Math.round(v * 100) % 100 ? (+v).toFixed(2).replace(".", ",") : String(Math.round(v))) + " €";
  const total = l => l.reduce((s, x) => s + +x.m, 0);
  const prenom = c => c.prenom || nomCli(c);
  const montant = v => { const s = String(v || "").replace(/[\s€]/g, "").replace(",", "."); return /^\d+(\.\d{1,2})?$/.test(s) && +s > 0 ? Math.min(+s, 9999) : null; };
  /* sa dernière visite passée (pas annulée, pas absente) */
  const derniere = c => { const now = new Date().toISOString(); return (S.tous || []).concat(S.rdv || []).filter(r => r.cliente_id === c.id && r.debut < now && r.statut !== "annule" && r.statut !== "absente").sort((a, b) => b.debut.localeCompare(a.debut))[0]; };

  /* ---------- sur sa fiche ---------- */
  window.__detteFiche = c => {
    const l = dettes(c);
    return l.map((x, i) => `<div class="dt-l"><div><b>À récupérer : ${esc(eu(+x.m))}</b><small>${esc(x.q || "")}${x.j ? (x.q ? " · " : "") + "noté le " + court(x.j) : ""}</small></div><button class="dt-p" data-dt="paye" data-c="${esc(c.id)}" data-i="${i}">Payé</button></div>`).join("")
      + `<button class="dt-plus${l.length ? " petit" : ""}" data-dt="ajout" data-c="${esc(c.id)}">${l.length ? "Autre somme due" : "＋ Ajouter une somme due"}</button>`;
  };
  let SA = null;   /* la saisie : { c, pour, v } */
  function saisie() {
    const c = SA.c, r = SA.r || derniere(c), d = r ? `${titreRdv(Object.assign({ clientes: c }, r)) || "Son rendez-vous"} du ${court(r.debut)}` : null;
    if (!SA.pour) SA.pour = d || "Autre chose";
    ouvre(`<h3>${esc(prenom(c))} te doit</h3><div class="dt-mt"><input data-dt-m inputmode="decimal" placeholder="0" value="${esc(SA.v || (r && prixDe(r.prix) != null && !SA.touche ? String(Math.max(0, prixDe(r.prix) - (SA.r && r.acompte_paye ? +r.acompte || 0 : 0))).replace(".", ",") : ""))}" aria-label="Montant en euros" autocomplete="off"><span class="dt-eu">€</span><i class="dt-mes" aria-hidden="true"></i></div>
      <div class="dt-pq">${[d, "Autre chose"].filter(Boolean).map(p => `<button data-dt="pour" data-p="${esc(p)}" class="${p === SA.pour ? "on" : ""}">${esc(p)}</button>`).join("")}</div>
      <button class="btn" data-dt="ok">Écris la somme</button><button class="dt-plus petit" data-dt="retour" style="margin:10px auto 0">${SA.r ? "Retour au rendez-vous" : "Retour à sa fiche"}</button>`);
    cale(); requestAnimationFrame(cale);
  }
  /* 20/12 (D371) : la case prend la largeur du chiffre (mesurée dans .dt-mes, même écriture) et rapetisse pour tenir
     dans la fenêtre ; le bouton dit ce qu'on va noter : « Noter 55 € » (« … et finir » depuis la fin d'un rendez-vous),
     « Écris la somme » si la case est vide (jamais grisé : le toucher met le curseur dans la case). */
  function cale() {
    if (typeof E === "undefined" || !E) return;
    const i = E.querySelector("[data-dt-m]"), b = E.querySelector('.fc [data-dt="ok"]'); if (!i) return;
    const z = i.parentElement, mes = z.querySelector(".dt-mes"), eur = z.querySelector(".dt-eu");
    if (mes) {
      mes.textContent = i.value || i.placeholder || "0";
      const w64 = mes.offsetWidth, place = z.clientWidth - (eur ? eur.offsetWidth : 26) - 6 - 8;
      if (w64 && place > 0) {
        const fs = Math.max(34, Math.min(64, Math.floor(64 * place / (w64 + 4))));
        i.style.setProperty("font-size", fs + "px", "important");
        i.style.width = Math.ceil(w64 * fs / 64 + 4) + "px";
      }
    }
    if (b && !b.disabled) { const m = montant(i.value), t = m == null ? "Écris la somme" : `Noter ${eu(m).replace(" €", "\u00a0€")}${SA && SA.r ? " et finir" : ""}`; if (b.textContent !== t) b.textContent = t; }
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(cale);
  addEventListener("resize", cale);
  async function change(c, f) {
    const o = N().lit(c); o.d = f(o.d.slice()); const ok = await N().ecrit(c.id, o);
    return ok;
  }

  /* ---------- 23/12 (tour complet du 23/12, G4 : « une dette marquée Payé n'entre jamais dans la caisse ») ----------
     Avant : « Payé » / « C'est payé » effaçait seulement la somme due. L'argent reçu n'était ni dans « Ma caisse », ni dans le livre
     des recettes, ni dans le total à déclarer à l'URSSAF. Maintenant, caisse allumée, « Payé » ouvre une petite fenêtre
     « Camille te paie 25 € · Payé comment ? », puis « Encaisser 25 € » : un ticket du jour est écrit, PUIS la somme due s'efface.
     - La somme due est le reste à payer d'un rendez-vous resté sans ticket (« À payer la prochaine fois ? ») : elle retient ce
       rendez-vous (r). Payée, c'est le ticket DE ce rendez-vous, par le même chemin que « Encaisser » : il quitte « À encaisser »,
       sa fiche dit « Encaissé ✓ », l'acompte payé en ligne est compté. S'il a déjà son ticket (elle a touché « Encaisser » entre-temps) :
       pas de 2e ticket, la somme due s'efface seulement.
     - Sinon (somme notée à la main, frais d'annulation, une partie du prix) : un ticket à part, sans rendez-vous.
     - Jamais deux fois : chaque somme due porte le numéro interne de SON ticket (t), écrit avant le ticket. Un envoi coupé puis
       refait retombe sur le même ticket (ecritTicket, app2.js).
     Caisse éteinte : comme avant, rien à écrire. Le glissé (glisse-paye.js) « touche » le même bouton : il ouvre la même fenêtre. */
  const cleD = x => JSON.stringify(x);
  const caisseOn = () => { try { return typeof CAISSE === "function" && !!CAISSE(); } catch (e) { return false; } };
  /* une « Cliente d'exemple » (exemples.js) n'existe que dans l'appli : rien d'elle n'entre dans la caisse. Sa somme due s'efface comme avant, sans ticket. */
  const vraie = c => !!c && !c.exemple && String(c.id).indexOf("exemple-") !== 0;
  /* fix-clientes.js : sa barre « Camille t'a payé 25 € ✓ · Annuler » ne vaut que quand « Payé » efface la somme tout de suite (caisse éteinte,
     cliente d'exemple). Avec la caisse, un ticket est écrit : on ne l'annule pas en remettant la dette (au prochain « Payé », elle ferait un 2e ticket).
     C'est la fenêtre « Payé comment ? » qui sert de confirmation : la barre ne doit pas sortir. */
  window.__sommePayeeParLaCaisse = c => caisseOn() && vraie(c);
  const numInterne = () => (typeof numeroSecret === "function" ? numeroSecret() : null);   /* tiré au hasard, jamais devinable (app2.js) */
  /* « Par mon lien » (lien-paiement.js, D315) : le serveur n'accepte que 4 façons de payer (espèces, carte, virement, en ligne).
     Comme pour « Encaisser », le ticket est « en_ligne » + details.paye_par (le nom du lien : PayPal, Lydia…) : c'est ce que lisent
     le carré « Par mon lien » de Ma caisse et le livre des recettes. Ici pas de QR code à scanner : elle vient de dire que c'est payé. */
  const facon = m => { if (m !== "lien") return { moyen: m, par: null };
    let l = "", nom = "";
    try { l = (S.profil && S.profil.lien_paiement) || localStorage.getItem("loginail-lien-paiement") || ""; } catch (e) {}
    try { if (!l) { const g = (S.site && S.site.donnees && S.site.donnees.regles) || {}; if (g.paypal) l = "paypal.me/" + g.paypal; } } catch (e) {}
    try { const p = l && window.__lienPaiement ? __lienPaiement.propre(l) : ""; if (p) nom = __lienPaiement.nomDuLien(p); } catch (e) {}
    return { moyen: "en_ligne", par: nom ? { par: "lien", nom } : { par: "lien" } }; };
  const resteRdv = r => Math.round(Math.max(0, (prixDe(r.prix) || 0) - (r.acompte_paye ? +r.acompte || 0 : 0)) * 100) / 100;
  const debutFenetre = () => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 1); d.setHours(0, 0, 0, 0); return d; };   /* depuis quand l'appli a tous les tickets en tête (chargeSemaine) */
  /* la somme notée est-elle le reste à payer de ce rendez-vous, encore sans ticket ? */
  const regle = (r, m, pour) => !!r && !!pour && !r.exemple && caisseOn() && r.statut !== "annule" && r.statut !== "absente" && prixDe(r.prix) > 0 && Math.abs(m - resteRdv(r)) < 0.005
    && new Date(r.debut) >= debutFenetre() && !(typeof ticketDe === "function" && ticketDe(r));
  /* le rendez-vous qu'une somme due règle, relu en entier (acompte compris) ; false = pas de réseau (elle l'a lu) */
  async function rdvRegle(id, c) {
    let r = (S.rdv || []).find(y => y.id === id);
    if (!r) { const q = await deuxFois(() => sb.from("rendez_vous").select("*, clientes(id,prenom,nom,telephone), prestations(id,nom)").eq("id", id).limit(1));
      if (q.error) { dit("Pas de réseau, réessaie"); return false; } r = (q.data || [])[0] || null; }
    return r && r.cliente_id === c.id && r.statut !== "annule" && r.statut !== "absente" ? r : null;
  }
  /* UNE somme due payée → son ticket, puis elle s'efface. Rend { t, repris, montre } ou null (elle a lu pourquoi). */
  async function paieUne(c, x, moyen) {
    let t = null, repris = false, montre = false; const f = facon(moyen);
    const r = x.r ? await rdvRegle(x.r, c) : null; if (r === false) return null;
    if (r) {
      const dej = await ticketDuRdv(r.id); if (dej.error) { dit("Pas de réseau, réessaie"); return null; }
      if ((dej.data || [])[0]) { t = dej.data[0]; repris = true; }   /* ce rendez-vous a été encaissé entre-temps : l'argent est déjà dans la caisse */
      else if (Math.abs(+x.m - resteRdv(r)) < 0.005) {
        K = Object.assign({ r, moyen: f.moyen, envoi: "qr", cc: null }, f.par ? { paye_par: f.par } : {});
        t = await encaisser(Math.round((+x.m + (r.acompte_paye ? +r.acompte || 0 : 0)) * 100) / 100); if (!t) return null; montre = true; }
    }
    if (!t) {
      const neuf = x.t ? null : numInterne();   /* une somme notée avant le 23/12 n'a pas encore son numéro : on l'écrit d'abord */
      if (neuf) { const k0 = cleD(x), x2 = Object.assign({}, x, { t: neuf });
        if (!(await change(c, l => { const i = l.findIndex(y => cleD(y) === k0); if (i >= 0) l[i] = x2; return l; }))) return null; x = x2; }
      const tid = x.t || null, m = Math.round(+x.m * 100) / 100;
      const details = Object.assign({}, typeof legal === "function" ? legal() : {}, { cliente: nomCli(c), date_presta: new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }), lignes: [{ nom: x.q || "Somme due", prix: m, qte: 1 }] }, f.par ? { paye_par: f.par } : {});
      const w = await ecritTicket(tid, tid ? () => deuxFois(() => sb.from("tickets").select("*").eq("id", tid).limit(1)) : async () => ({ data: [] }), { rendez_vous_id: null, total: m, acompte_deduit: 0, paye_au_salon: m, moyen: f.moyen, envoye_par: "qr", details });
      if (!w.t) { if (sansReseau(w.error)) dit(tid ? "Pas de réseau. Touche Encaisser à nouveau : rien ne sera compté deux fois." : "Pas de réseau, réessaie"); else oups(w.error || new Error("ticket")); return null; }
      t = w.t; repris = !!w.repris; S.tickets = [t].concat((S.tickets || []).filter(y => y.id !== t.id));
    }
    /* le ticket existe : la somme due s'efface (si cet envoi rate, la retoucher retrouve le même ticket, sans en refaire) */
    const k1 = cleD(x);
    if (!(await change(c, l => { const i = l.findIndex(y => cleD(y) === k1); if (i >= 0) l.splice(i, 1); return l; }))) { dit(`Ticket n° ${t.numero} enregistré ✓ mais la somme due est restée : touche Payé à nouveau`); return null; }
    return { t, repris, montre };
  }
  /* cette somme règle un rendez-vous qui a DÉJÀ son ticket (elle a touché « Encaisser » entre-temps) : rien à encaisser, elle s'efface */
  async function dejaEnCaisse(c, x, t, ou) {
    const k1 = cleD(x); if (!(await change(c, l => { const i = l.findIndex(y => cleD(y) === k1); if (i >= 0) l.splice(i, 1); return l; }))) return;
    try { N().montre(); } catch (e) {} rendu();
    if (ou && ou !== "fiche" && ou !== "liste" && E.classList.contains("fe") && E.querySelector(".fc .fiche-t")) feuilleRdv(ou);   /* le rendez-vous ouvert : sa ligne « À récupérer » s'en va */
    dit(`Déjà dans ta caisse : ticket n° ${t.numero} ✓`);
  }
  let PA = null;   /* la fenêtre « … te paie » : { c, cle, l: les sommes, moyen, ou: d'où elle vient } */
  /* cle = la somme touchée (vide = toutes celles de la cliente) ; ou = "fiche", "liste" (Clientèle) ou le numéro du rendez-vous ouvert.
     Son nom commence par « feuille » : la flèche ‹ sait la rouvrir (fleche-retour.js). Rouverte une fois la somme réglée (‹ depuis le
     ticket), elle dit « C'est réglé » : jamais un bouton « Encaisser » pour une somme qui n'est plus due. */
  window.feuilleSommePayee = function (cid, cle, ou) {
    const c = S.clientes.find(y => y.id === cid); if (!c) return;
    const tous = dettes(c), l = cle ? tous.filter(y => cleD(y) === cle).slice(0, 1) : tous;
    if (!l.length) { PA = null; return ouvre(`<h3>C’est réglé ✓</h3><div class="sous">${esc(prenom(c))} ne te doit plus cette somme.</div><button class="btn" data-a="fermer" style="margin-top:16px">C’est bon</button>`); }
    if (l.length === 1 && l[0].r && typeof ticketDe === "function") { const t0 = ticketDe({ id: l[0].r }); if (t0) return dejaEnCaisse(c, l[0], t0, ou); }
    PA = { c, cle, l, ou, moyen: (PA && PA.c === c && PA.moyen) || "especes" };
    const pour = l.map(y => y.q).filter(Boolean), s = esc(eu(total(l))).replace(" €", "\u00a0€");
    ouvre(`<h3>${esc(prenom(c))} te paie ${s}</h3>${pour.length ? `<div class="sous">${esc(pour.join(" · "))}</div>` : ""}
      <div class="lab2" style="text-align:center">Payé comment ?</div><div class="pc-g" style="justify-content:center">${MOYENS.map(m => `<button class="chip${m[0] === PA.moyen ? " on" : ""}" data-dtm="${m[0]}">${m[1]}</button>`).join("")}</div>
      <button class="btn" data-dtp="ok" style="margin-top:16px">Encaisser ${s}</button>
      <div style="text-align:center;font-size:12.5px;color:var(--v-doux,#776D64);margin-top:10px;line-height:1.45">Ça entre dans ta caisse d’aujourd’hui, avec son ticket.</div>`);
  };
  document.addEventListener("click", async e => {
    const m = e.target.closest && e.target.closest("[data-dtm]");
    if (m) { e.stopPropagation(); e.preventDefault(); if (PA) PA.moyen = m.dataset.dtm; m.parentElement.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b === m)); return; }
    const b = e.target.closest && e.target.closest("[data-dtp]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    if (!PA || b.disabled) return;
    const pa = PA, c = pa.c, mot = b.textContent; b.disabled = true; b.textContent = "Un instant…";
    let fait = [], rate = false;
    try { for (const x of pa.l) {
      if (!dettes(c).some(y => cleD(y) === cleD(x))) continue;   /* déjà réglée entre-temps */
      const res = await paieUne(c, x, pa.moyen); if (!res) { rate = true; break; } fait.push(Object.assign(res, { m: +x.m })); } }
    catch (x) { console.error(x); rate = true; dit("Pas enregistré, réessaie"); }
    if (b.isConnected) { b.disabled = false; b.textContent = mot; }
    if (!fait.length) { if (!rate) window.feuilleSommePayee(c.id, pa.cle, pa.ou); return; }   /* tout était déjà réglé (un autre appareil) : « C'est réglé » */
    PA = null; try { N().montre(); } catch (x) {} rendu();
    if (rate) return window.feuilleSommePayee(c.id, pa.cle, pa.ou);   /* une partie est encaissée, le reste est encore à l'écran */
    const der = fait[fait.length - 1];
    if (!der.montre) montreQR(der.t, !der.repris);   /* « 25 € encaissés » (un ticket repris : sans la fête) */
    if (fait.length > 1) dit(`${prenom(c)} t’a payé ${eu(fait.reduce((s, f) => s + f.m, 0))} ✓`);
    else if (der.repris && !der.montre) dit(`Déjà dans ta caisse : ticket n° ${der.t.numero} ✓`);
  }, true);

  /* ---------- en haut de Clientes ---------- */
  let VOIR = false;
  const qui = () => S.clientes.map(c => ({ c, l: dettes(c) })).filter(x => x.l.length);
  const cl0 = VUES.cl;
  VUES.cl = () => {
    const h = cl0(), q = qui(); if (!q.length || (S.cherche || "").trim()) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const apres = f.querySelector(".v-cherche") || f.querySelector("label.cherche")?.parentElement; if (!apres) return h;
    const t = total(q.flatMap(x => x.l));
    apres.insertAdjacentHTML("afterend", `<button class="dt-qd" data-dt="voir" aria-expanded="${VOIR}"><div><b>À récupérer</b></div><em>${esc(eu(t))}</em></button>`
      + (VOIR ? `<div class="dt-li">${q.flatMap(x => x.l.map((d, i) => `<div><span class="av">${esc(String(prenom(x.c)).charAt(0).toUpperCase())}</span><button class="n" data-cli="${esc(x.c.id)}">${esc(nomCli(x.c))}<small>${esc(d.q || "")}</small></button><em>${esc(eu(+d.m))}</em><button class="dt-p" data-dt="paye" data-c="${esc(x.c.id)}" data-i="${i}">Payé</button></div>`)).join("")}</div>` : ""));
    return f.innerHTML;
  };

  /* 20/12 (Marie : « le À récupérer, il faut revoir quand ça glisse, c'est pas assez Apple ») : en haut de Clientèle, la liste
     apparaissait d'un coup (tout le reste sautait vers le bas), disparaissait d'un coup, et la flèche sautait.
     Maintenant, comme une liste qu'on déplie sur l'iPhone : la flèche tourne, la liste s'ouvre en douceur en poussant le reste vers le bas,
     et se replie pareil. On peut la retoucher en route : elle repart dans l'autre sens, de là où elle est. */
  /* 20/12 (2e tour, Marie : « ça saute bizarre ») : 1) ouvrir ou fermer redessinait TOUT Clientèle, et les ronds du haut, redessinés,
     mesuraient 4 px de moins pendant une image : le titre, la recherche et la case sautaient. Maintenant la liste est posée sous la case
     et enlevée ensuite, sans rien redessiner d'autre. 2) La courbe partait trop vite (presque toute la hauteur dès la 1re image = un saut) :
     c'est maintenant un ressort d'Apple qui part du repos (sans rebond, 0,35 s), dessiné point par point. */
  const RESSORT = (() => { const T = 0.45, w = 2 * Math.PI / 0.35, p = []; for (let i = 0; i <= 24; i++) { const t = T * i / 24; p.push(i === 24 ? "1" : (1 - (1 + w * t) * Math.exp(-w * t)).toFixed(4)); } return `linear(${p.join(",")})`; })();
  const COURBE = (window.CSS && CSS.supports && CSS.supports("transition-timing-function", RESSORT)) ? RESSORT : "cubic-bezier(.25,.1,.25,1)", DUREE = 450;
  let ANIM = 0;
  const imp = (el, k, v) => el.style.setProperty(k, v, "important");   /* plus fort que les !important d'egal-clientes.js */
  const roule = el => { el.style.transition = `height ${DUREE}ms ${COURBE}, margin-top ${DUREE}ms ${COURBE}, opacity ${Math.round(DUREE * 0.55)}ms ease-out`; };
  const quand = (id, f) => setTimeout(() => { if (ANIM === id) f(); }, DUREE + 40);
  const liste = () => { const f = document.createElement("div"); f.innerHTML = VUES.cl(); const l = f.querySelector(".dt-li"); return l ? l.outerHTML : ""; };
  function deroule(btn) {
    const id = ++ANIM, doux = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let li = btn.nextElementSibling; if (li && !li.classList.contains("dt-li")) li = null;
    if (doux) { VOIR = !VOIR; return rendu(); }
    if (VOIR && li) {   /* replier, depuis là où elle est, puis l'enlever */
      VOIR = false; btn.setAttribute("aria-expanded", "false");
      if (!li.dataset.m) li.dataset.m = getComputedStyle(li).marginTop;
      li.style.transition = "none"; li.style.animation = "none"; li.style.overflow = "hidden";
      imp(li, "height", li.offsetHeight + "px"); imp(li, "margin-top", getComputedStyle(li).marginTop); void li.offsetHeight;
      roule(li); imp(li, "height", "0px"); imp(li, "margin-top", "0px"); imp(li, "opacity", "0");
      return quand(id, () => li.remove());
    }
    VOIR = true; btn.setAttribute("aria-expanded", "true");   /* la flèche tourne (la case n'est pas redessinée) */
    if (!li) {
      const h0 = liste(); if (!h0) return rendu();
      btn.insertAdjacentHTML("afterend", h0); li = btn.nextElementSibling;
      li.style.animation = "none"; li.style.overflow = "hidden"; li.dataset.m = getComputedStyle(li).marginTop;
      imp(li, "height", "0px"); imp(li, "margin-top", "0px"); imp(li, "opacity", "0"); void li.offsetHeight;
    }
    roule(li); imp(li, "height", li.scrollHeight + "px"); imp(li, "margin-top", li.dataset.m || "8px"); imp(li, "opacity", "1");
    quand(id, () => { li.style.cssText = "animation:none"; delete li.dataset.m; });   /* garder « animation:none » : sinon la vieille apparition (dt-in) se rejouait à la fin = la liste s'effaçait et revenait */
  }
  const st4 = document.createElement("style");
  st4.textContent = `#E .dt-qd{transition:transform .12s ease-out}#E .dt-qd:active{transform:scale(.985)}
html body #E .vue .dt-qd em::after{transition:rotate ${DUREE}ms ${COURBE}!important}
@media (prefers-reduced-motion:reduce){#E .dt-qd{transition:none}html body #E .vue .dt-qd em::after{transition:none!important}}`;
  document.head.appendChild(st4);

  document.addEventListener("click", async e => {
    const a = e.target.closest && e.target.closest("[data-dt]"); if (!a) return;
    e.stopPropagation(); e.preventDefault();
    const k = a.dataset.dt;
    if (k === "voir") return deroule(a);
    if (k === "ajout") { const c = S.clientes.find(x => x.id === a.dataset.c); if (!c) return; SA = { c }; return saisie(); }
    if (k === "pour" && SA) { SA.pour = a.dataset.p; SA.v = E.querySelector("[data-dt-m]")?.value || ""; SA.touche = true; return saisie(); }
    if (k === "retour" && SA) { const c = SA.c, r = SA.r; SA = null; return r ? feuilleRdv(r.id) : feuilleCliente(c.id); }
    if (k === "ok" && SA) {
      const m = montant(E.querySelector("[data-dt-m]")?.value); if (m == null) { E.querySelector("[data-dt-m]")?.focus(); return dit("Écris la somme due"); }
      const c = SA.c, pour = SA.pour === "Autre chose" ? "" : SA.pour; a.disabled = true;
      /* 23/12 (G4) : la somme retient le numéro interne de son futur ticket (t) et, si elle est le reste à payer d'un rendez-vous sans ticket, ce rendez-vous (r) */
      const r0 = SA.r || derniere(c), nt = numInterne(), neuve = Object.assign({ m, q: pour, j: new Date().toISOString().slice(0, 10) }, nt ? { t: nt } : {}, regle(r0, m, pour) ? { r: r0.id } : {});
      if (!(await change(c, l => l.concat(neuve)))) { a.disabled = false; return; }
      /* 01/12 (Marie) : depuis la fin du rendez-vous → on revient au rendez-vous et on le termine (« C'est fini » : fidélité, le suivant…) */
      if (SA.r) { const id = SA.r.id; SA = null; feuilleRdv(id); rendu(); dit(`Noté : ${prenom(c)} te doit ${eu(m)}`);
        const fin = E.querySelector(`.fc [data-a="statut"][data-s="fini"][data-id="${id}"]`); if (fin) setTimeout(() => fin.click(), 350); return; }
      SA = null; feuilleCliente(c.id); rendu(); return dit(`Noté : ${prenom(c)} te doit ${eu(m)}`);
    }
    if (k === "paye") {
      const c = S.clientes.find(x => x.id === a.dataset.c); if (!c) return; const i = +a.dataset.i, x = dettes(c)[i]; if (!x) return;
      if (caisseOn() && vraie(c)) return window.feuilleSommePayee(c.id, cleD(x), a.closest(".dt-li") ? "liste" : "fiche");   /* 23/12 (G4) : l'argent entre dans la caisse */
      a.disabled = true;
      if (!(await change(c, l => { l.splice(i, 1); return l; }))) { a.disabled = false; return; }
      N().montre(); rendu(); dit(`${prenom(c)} t’a payé ${eu(+x.m)} ✓`);
    }
  }, true);
  /* ---------- 24/11 (Marie : « faut que ça le mette quelque part d'autre pour que je m'en souvienne ») : le jour où elle revient ----------
     Maquette maquettes/retours-2411/dette-annul.html. « 💸 15 € à récupérer » sur son rendez-vous (Accueil, agenda Jour, Semaine) et en haut du rendez-vous ouvert,
     avec « Elle m'a payé ». La somme n'est PAS ajoutée à « Encaisser » : le ticket détaille ce qui a été fait ce jour-là. */
  /* 24/12 (Marie : « je préfère qu'il n'y ait pas d'emoji ») : plus de billet 💸 devant « À récupérer », nulle part. */
  const st2 = document.createElement("style");
  st2.textContent = `#E .dt-pi{display:inline-block;margin-top:4px;padding:2px 9px;border-radius:99px;background:var(--v-h2,#F7E9EC);color:var(--v-acc,#9A5B62);font-size:12px;font-weight:400;line-height:1.5;white-space:nowrap}
#E .dt-ban{display:flex;align-items:center;gap:10px;margin-top:12px;padding:11px 13px;border-radius:16px;background:var(--v-h2,#F7E9EC);text-align:left}
#E .dt-ban>div{flex:1;min-width:0}#E .dt-ban b{display:block;font-weight:500;color:var(--v-acc,#9A5B62);font-size:14.5px}#E .dt-ban small{display:block;font-size:12.5px;color:var(--v-doux,#776D64);overflow-wrap:anywhere}
#E .dt-ban button{flex:none;height:34px;padding:0 12px;border-radius:99px;border:1px solid color-mix(in srgb,var(--v-acc,#B5475E) 30%,transparent);background:#fff;color:var(--v-acc,#B5475E);font:inherit;font-size:12.5px;cursor:pointer}
#E .dt-ag{margin-left:4px;font-style:normal}
#E .vue .pr span .dt-rap,#E .pr .dt-rap{font-weight:700!important;color:var(--v-acc,#9A5B62);white-space:nowrap}`;
  document.head.appendChild(st2);
  const cliDe = r => r && r.cliente_id && S.clientes.find(c => c.id === r.cliente_id);
  const duPour = r => { const c = cliDe(r); return c && r.statut !== "annule" ? total(dettes(c)) : 0; };
  window.__duPour = duPour;   /* 22/12 : le billet « Somme due » dans la journée sous le calendrier du Mois (mois-journee.js) */
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(), f = document.createElement("div"); f.innerHTML = h; let n = 0;
    f.querySelectorAll(".v-l[data-rdv]").forEach(l => { const r = (S.rdv || []).find(x => x.id === l.dataset.rdv), m = duPour(r); if (!m) return; const t = l.querySelector(".v-t"); if (t) { t.insertAdjacentHTML("beforeend", `<span class="dt-pi">${eu(m)} à récupérer</span>`); n++; } });
    return n ? f.innerHTML : h; };
  const ag1 = VUES.ag;
  VUES.ag = () => { const h = ag1(), f = document.createElement("div"); f.innerHTML = h; let n = 0;
    /* 24/11 nuit (Marie : « après "Remplissage", en gras, RAP 25 ») : en vue Jour, à la suite de la prestation ; en Semaine (étroit), un 💸 */
    f.querySelectorAll(".pr[data-rdv], .av-b[data-rdv]").forEach(el => { const r = (S.rdv || []).find(x => x.id === el.dataset.rdv), m = duPour(r); if (!m) return;
      const z = el.classList.contains("pr") ? (el.querySelector(":scope > span") || el.querySelector(":scope > b")) : el.querySelector(".av-n"); if (!z) return;
      z.insertAdjacentHTML("beforeend", el.classList.contains("pr") ? ` · <b class="dt-rap">À récup. ${esc(eu(m))}</b>` : '<i class="dt-ag" title="À récupérer">€</i>'); n++; });
    return n ? f.innerHTML : h; };
  /* 18/12 (Marie : « quand je swipe la semaine, le petit carré quand les clientes te doivent de l'argent vient toujours après ») :
     la semaine qui glisse (agenda-vues.js, voisin) est dessinée par grille(), sans passer par VUES.ag : le billet n'arrivait
     qu'au 2e dessin, une fois la semaine posée. Il est maintenant posé dès le glissé, le même dessin que v9.js (.v9-billet). */
  (window.__voisinDeco = window.__voisinDeco || []).push((f, j, rdv) => {
    const l = rdv || [];
    f.querySelectorAll(".av-b[data-rdv]").forEach(el => { const z = el.querySelector(".av-n"); if (!z || z.querySelector(".v9-billet,.dt-ag")) return;
      const r = l.find(x => x.id === el.dataset.rdv) || (S.rdv || []).find(x => x.id === el.dataset.rdv); if (!duPour(r)) return;
      z.insertAdjacentHTML("beforeend", document.documentElement.classList.contains("v9")
        ? '<i class="v9-billet" title="Somme due" aria-label="Somme due"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg></i>'
        : '<i class="dt-ag" title="À récupérer">€</i>'); });
  });
  const fr0 = feuilleRdv;
  feuilleRdv = function (id) { const v = fr0.apply(this, arguments);
    try { const r = S.rdv.find(x => x.id === id) || (S.cloche || []).find(x => x.id === id), c = cliDe(r), l = c ? dettes(c) : [], z = E.querySelector(".fc .fiche-t");
      if (l.length && z && r.statut !== "annule") z.insertAdjacentHTML("afterend", l.map((d, i) => `<div class="dt-ban"><div><b>À récupérer : ${esc(eu(+d.m))}</b><small>${esc(d.q || "")}${d.j ? (d.q ? " · " : "") + "noté le " + court(d.j) : ""}</small></div><button data-dtb="${i}" data-c="${esc(c.id)}" data-r="${esc(r.id)}">C’est payé</button></div>`).join("")); } catch (e) { console.error(e); }
    return v; };
  document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-dtb]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const c = S.clientes.find(x => x.id === b.dataset.c), i = +b.dataset.dtb, x = c && dettes(c)[i]; if (!x) return;
    if (caisseOn() && vraie(c)) return window.feuilleSommePayee(c.id, cleD(x), b.dataset.r || "fiche");   /* 23/12 (G4) */
    b.disabled = true;
    if (!(await change(c, l => { l.splice(i, 1); return l; }))) { b.disabled = false; return; }
    const ban = b.closest(".dt-ban"); if (ban) ban.remove(); E.querySelectorAll(".fc [data-dtb]").forEach((y, k) => { y.dataset.dtb = k; });
    rendu(); dit(`${prenom(c)} t’a payé ${eu(+x.m)} ✓`); }, true);

  /* ---------- 26/11 (Marie : « quand elles doivent de l'argent, on l'ait aussi quand on a le truc "C'est fini" ») ----------
     Dans la barre du bas du rendez-vous ouvert (« C'est fini » / « Encaisser »), toujours visible : « 💸 Elle te doit aussi 25 € » + « Payé ».
     La barre est redessinée par prestations-rdv.js (petits plus) : on la surveille et on remet la ligne. Toujours PAS ajouté à « Encaisser ». */
  const st3 = document.createElement("style");
  st3.textContent = `#E .dt-bas{display:flex;align-items:center;gap:8px;margin:0 0 8px;padding:8px 10px 8px 12px;border-radius:14px;background:var(--v-h2,#F7E9EC);animation:dt-in .22s ease-out}
#E .dt-bas>span{flex:1;min-width:0;font-size:14px;color:var(--v-acc,#9A5B62);line-height:1.3}#E .dt-bas>span b{font-weight:500}#E .dt-bas>span small{display:block;font-size:12px;color:var(--v-doux,#776D64);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .dt-bas button{flex:none;min-height:36px;padding:0 14px;border-radius:99px;border:1px solid color-mix(in srgb,var(--v-acc,#B5475E) 30%,transparent);background:#fff;color:var(--v-acc,#B5475E);font:inherit;font-size:13px;cursor:pointer;transition:transform .12s}
#E .dt-bas button:active{transform:scale(.95)}
#E .dt-plt{display:block;margin:0 auto 6px;padding:8px 14px;border:0;background:none;font:inherit;font-size:13.5px;color:var(--v-acc,#9A5B62);text-decoration:underline;text-underline-offset:3px;cursor:pointer;transition:transform .12s}
#E .dt-plt:active{transform:scale(.96)}`;
  document.head.appendChild(st3);
  const basDette = () => {
    const btns = E.querySelector(".fc .fr-btns"); if (!btns) return;
    const id = (btns.querySelector("[data-id]") || {}).dataset?.id, r = id && ((S.rdv || []).find(x => x.id === id) || (S.cloche || []).find(x => x.id === id));
    const c = cliDe(r), l = c && r.statut !== "annule" ? dettes(c) : [], ex = E.querySelector(".fc .dt-bas");
    if (!l.length) { if (ex) ex.remove();
      /* 01/12 (Marie : « quand elle me doit de l'argent, si jamais elle paye la prochaine fois, quand on met fini le rdv ») */
      const px = E.querySelector(".fc .dt-plt"), ok = c && r.statut === "prevu" && prixDe(r.prix);
      if (!ok) { if (px) px.remove(); return; }
      /* 02/12 (Marie : « met pas "elle" paiera la prochaine, t'as des clients hommes aussi » + « au-dessus de "C'est fini" ») */
      if (!px) btns.insertAdjacentHTML("beforebegin", `<button class="dt-plt" data-dtplt="${esc(r.id)}">À payer la prochaine fois ?</button>`);
      return; }
    { const px = E.querySelector(".fc .dt-plt"); if (px) px.remove(); }
    /* 15/12 (Marie : « y a 2 fois, donc c'est un bug ») : la fiche montre déjà « À récupérer : 25 € · C'est payé » juste au-dessus
       (feuilleRdv, plus haut). Cette ligne-ci ne sert plus que si ce bandeau n'est pas là : jamais les deux à la fois. */
    if (E.querySelector(".fc .dt-ban")) { if (ex) ex.remove(); return; }
    const pour = l.map(d => d.q).filter(Boolean).join(" · "), h = `<span>À récupérer aussi : <b>${esc(eu(total(l)))}</b>${pour ? `<small>${esc(pour)}</small>` : ""}</span><button data-dtall="${esc(c.id)}" data-r="${esc(r.id)}">Payé</button>`;
    if (ex) { if (ex._h !== h) { ex.innerHTML = h; ex._h = h; } return; }
    const d = document.createElement("div"); d.className = "dt-bas"; d.innerHTML = h; d._h = h; btns.parentElement.insertBefore(d, btns);
  };
  new MutationObserver(() => { if (E.querySelector(".fc .fr-btns")) basDette(); }).observe(E, { childList: true, subtree: true });
  document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-dtall]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const c = S.clientes.find(x => x.id === b.dataset.dtall), l = c ? dettes(c) : []; if (!l.length) return;
    if (caisseOn() && vraie(c)) return window.feuilleSommePayee(c.id, l.length > 1 ? "" : cleD(l[0]), b.dataset.r || "fiche");   /* 23/12 (G4) */
    b.disabled = true;
    if (!(await change(c, () => []))) { b.disabled = false; return; }
    E.querySelectorAll(".fc .dt-ban, .fc .dt-bas").forEach(x => x.remove());
    rendu(); dit(`${prenom(c)} t’a payé ${eu(total(l))} ✓`); }, true);

  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-dtplt]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const r = (S.rdv || []).find(x => x.id === b.dataset.dtplt) || (S.cloche || []).find(x => x.id === b.dataset.dtplt), c = cliDe(r); if (!c) return;
    SA = { c, r, pour: `${titreRdv(Object.assign({ clientes: c }, r)) || "Son rendez-vous"} du ${court(r.debut)}` }; saisie(); }, true);

  document.addEventListener("input", e => { if (e.target.matches && e.target.matches("[data-dt-m]") && SA) { SA.v = e.target.value; SA.touche = true; cale(); } });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches && e.target.matches("[data-dt-m]")) { e.preventDefault(); E.querySelector('[data-dt="ok"]')?.click(); } });
})();

/* 12/12 (D278, Marie : « le petit icône dans semaine, jour… ça fait un gros carré dégueulasse », puis « Je garde A (billet) »).
   Planning (Jour, 3 jours, Semaine) : le petit billet « somme due » (.v9-billet, posé par v9.js) n'a plus de fond plein.
   Le même dessin, en simple trait de la couleur de l'appli. Il reste en couleur sur un rendez-vous passé (l'argent est toujours
   à récupérer) : la règle qui pâlit les rendez-vous passés (D250, « .av-b.eg-passe * », 4 #E) ne doit pas l'atteindre,
   d'où les 5 #E, et le svg + son rect et son circle (sinon currentColor les rend gris). Ici et pas dans v9.js : v9.js est
   en travail dans une autre session (12/12). Maquette : maquettes/billet-planning-1212/. */
(() => {
  const st = document.createElement("style");
  /* !important : le style de v9.js est posé après celui-ci (v9.js se charge plus tard) */
  st.textContent = `html.v9 #E .v9-billet,html.v9 #E .v9-suiv .v9-billet{background:none!important;width:auto!important;height:auto!important;border-radius:0!important;margin-left:6px!important;vertical-align:-2px!important;line-height:0!important}
html.v9 #E .v9-billet svg{width:17px!important;height:17px!important;stroke-width:1.9!important}
html.v9 #E .av-b .v9-billet{top:3px!important;right:3px!important;margin:0!important}
html.v9 #E .av-b .v9-billet svg{width:12px!important;height:12px!important;stroke-width:2.2!important}
html.v9 body #E#E#E#E#E .v9-billet,html.v9 body #E#E#E#E#E .v9-billet svg,html.v9 body #E#E#E#E#E .v9-billet svg *{color:var(--n9-bleu,#B5475E)!important;stroke:currentColor!important}`;
  document.head.appendChild(st);
})();
