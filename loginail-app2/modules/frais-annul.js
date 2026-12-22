/* ===== 24/11 (Marie : « les annulations c'est 25 €… et si je l'annule et qu'elle me dit 2 minutes après "ah non c'est bon", je veux pouvoir le remettre ») =====
   Maquette maquettes/retours-2411/frais.html. Règle dans Réglages › Bon à savoir (regles.frais, legal.js) ; affichée sur le site avant de réserver (legal-site.js, resa-simu.js).
   · « C'est elle qui me l'a demandé » moins de [sa règle] avant, ou « Pas venue » → « Frais : 25 € ? » → Oui = ajouté à « À récupérer » (dettes.js, avec le rendez-vous).
   · Un rendez-vous annulé a « Remettre le rendez-vous » (si la place est encore libre) ; remis = ses frais s'enlèvent. Idem « Remettre comme prévu » après « Pas venue ». */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .fa-box{margin-top:12px;padding:13px 14px;border-radius:18px;background:var(--v-h2,#F7E9EC);text-align:left}
#E .fa-box b{display:block;font-weight:500;color:var(--v-acc,#9A5B62);font-size:15px}#E .fa-box small{display:block;font-size:12.5px;color:var(--v-doux,#776D64);margin-top:3px;line-height:1.4}`;
  document.head.appendChild(st);
  const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const court = d => `${d.getDate()} ${MC[d.getMonth()]}`;
  const regles = () => Object.assign({ annulation: "48 h avant", frais: "Rien" }, ((typeof brouillon === "function" && brouillon()) || {}).regles || (S.site && S.site.donnees && S.site.donnees.regles) || {});
  const fraisDe = () => { const m = String(regles().frais || "").match(/(\d+(?:[.,]\d+)?)/); return m ? +m[1].replace(",", ".") : 0; };
  const delaiH = () => { const m = String(regles().annulation || "").match(/(\d+)/); return m ? +m[1] : 48; };
  const eu = v => (Math.round(v * 100) % 100 ? (+v).toFixed(2).replace(".", ",") : String(Math.round(v))) + " €";
  const N = () => window.__notes;
  const rdvDe = id => (S.rdv || []).concat(S.tous || [], S.cloche || []).find(x => x.id === id);
  const cliDe = r => r && r.cliente_id && S.clientes.find(c => c.id === r.cliente_id);

  /* 16/12 (D316) : acompte et frais ensemble. L'acompte REÇU : par carte, seulement si le serveur le dit (payé ou gardé) ;
     par PayPal ou autrement, quand la pro a touché « Oui, reçu ». Rendu, en cours de remboursement, échoué : rien de gardé. */
  const acompteRecu = r => { if (!r || !(+r.acompte > 0)) return 0; const e = r.acompte_etat;
    return e ? (e === "paye" || e === "garde" ? +r.acompte : 0) : (r.acompte_paye ? +r.acompte : 0); };
  window.__acompteRecu = acompteRecu;
  /* ce qu'elle doit si elle annule trop tard ou ne vient pas : les frais (sans acompte) ou l'acompte de ce rendez-vous (avec) ; jamais les deux */
  const acOn = () => regles().acompte !== false;
  /* 22/12 (Marie : « si elle annule ou ne vient pas, elle prend l'acompte, donc les deux lignes c'est bizarre ») : un acompte sur ce rendez-vous = c'est LUI, les frais ; jamais une différence en plus */
  const du = r => acompteRecu(r) || (acOn() && +r.acompte > 0 ? +r.acompte : fraisDe());
  /* trop tard ? la limite figée à la réservation (acompte par carte, sql/35) fait foi, sinon la règle d'aujourd'hui */
  const tard = r => r.annul_limite ? Date.now() >= new Date(r.annul_limite).getTime() : (new Date(r.debut) - Date.now()) / 36e5 < delaiH();
  const calc = r => { const g = acompteRecu(r), m = Math.max(0, du(r) - g); return { m, eu: eu(m), ac: g, acEu: g ? eu(g) : "", delai: delaiH() + " h", nonRecu: !g && acOn() && +r.acompte > 0 && m > 0 && m <= +r.acompte }; };
  /* l'acompte allumé ou éteint, partout pareil (création du site, premier jour, Réglages) : allumé, les frais se rangent dans fraisSans ; éteint, ils reviennent */
  /* 22/12 : sans rien entre parenthèses, elle rend les règles du salon (legal.js), comme avant : la fiche d'un rendez-vous réservé en ligne en a besoin */
  const lisRegles = window.__reglesAcompte;
  window.__reglesAcompte = (r, oui) => { if (!r) return (lisRegles && lisRegles()) || {}; const n = Object.assign({}, r, { acompte: !!oui });
    if (oui) { if (/\d/.test(n.frais || "")) n.fraisSans = n.frais; n.frais = "Rien"; } else if (r.acompte) n.frais = /\d/.test(n.frais || "") ? n.frais : n.fraisSans || "Rien";
    return n; };
  window.__fraisCalc = r => r ? calc(r) : null;
  /* 16/12 (D313) : pour « Qui annule ? » (suite.js) et le message tout prêt (message-frais.js) : ce qui se passe si elle annule maintenant, sinon null
     { m: frais à noter (0 si l'acompte gardé suffit), ac: acompte gardé } */
  /* 22/12 (D402) : sa carte est en garantie : le montant accepté en réservant, jamais des frais en plus */
  const gar = r => !!r && ["carte", "du"].includes(r.garantie_etat) && +r.garantie > 0;
  window.__fraisAnnul = r => { if (!r || !r.cliente_id || !tard(r)) return null; if (gar(r)) return { m: +r.garantie, eu: eu(+r.garantie), ac: 0, acEu: "", delai: delaiH() + " h", gar: true }; const f = calc(r); return f.m || f.ac ? f : null; };

  let ATT = null, Q = null;
  /* on note ce qu'elle touche ; app2.js fait l'annulation comme d'habitude, puis on pose la question */
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-a="statut"][data-id]'); if (!a) return;
    const r = rdvDe(a.dataset.id); if (!r) return;
    const s = a.dataset.s;
    if (s === "prevu") {
      /* remettre : seulement si la place est encore libre */
      if (r.statut === "annule") {
        const d = new Date(r.debut), f = new Date(r.fin);
        const pris = (S.rdv || []).some(x => x.id !== r.id && x.statut !== "annule" && !(window.__estVerrou && __estVerrou(x)) && new Date(x.debut) < f && new Date(x.fin) > d);
        if (pris) { e.stopPropagation(); e.preventDefault(); return dit("La place est prise maintenant : prends-lui un autre rendez-vous"); }
      }
      ATT = { id: r.id, s, t: Date.now() }; return;
    }
    if (s !== "annule" && s !== "absente") return;
    if (!r.cliente_id) return;
    if (gar(r)) { if (s === "absente" || a.dataset.par === "cliente_salon") ATT = { id: r.id, s, t: Date.now(), gar: true }; return; }   /* D402 : carte-garantie.js pose sa question */
    const h = (new Date(r.debut) - Date.now()) / 36e5, g = acompteRecu(r);
    /* 16/12 (D316) : annulée par la pro, ou à temps : son acompte reçu lui est rendu (carte : tout seul ; PayPal : la pro le rend) */
    if (s === "annule" && (a.dataset.par !== "cliente_salon" || !tard(r))) { if (g) ATT = { id: r.id, s, h, t: Date.now(), rendre: g, carte: !!r.acompte_etat }; return; }
    if (!du(r) && !g) return;
    ATT = { id: r.id, s, h, t: Date.now() };
  }, true);

  /* l'annulation est faite (la feuille est fermée, l'agenda relu) : on pose la question, ou on enlève les frais */
  setInterval(() => {
    if (!ATT) return;
    if (Date.now() - ATT.t > 8000) { ATT = null; return; }
    const r = (S.rdv || []).find(x => x.id === ATT.id);
    if (!r || r.statut !== ATT.s || E.classList.contains("fe")) return;
    const a = ATT; ATT = null;
    if (a.s === "prevu") { if (r.garantie_etat && window.__garantie) __garantie.remis(r); return enleve(r); }
    if (a.gar) return window.__garantie && __garantie.demande(r, true);
    if (a.rendre) return rendre(r, a);
    question(r, a);
  }, 150);

  /* annulée à temps ou par la pro, acompte reçu : carte = rendu tout seul par le serveur ; PayPal = la pro le rend elle-même, on le lui dit */
  function rendre(r, a) {
    const c = cliDe(r), p = (c && (c.prenom || nomCli(c))) || "ta cliente";
    if (a.carte) return setTimeout(() => dit(`Son acompte de ${eu(a.rendre)} lui est rendu sur sa carte`), 2400);
    const t0 = Date.now(), attend = () => {
      if (window.__bulle && !E.classList.contains("fe") && !__bulle.ouverte())
        return __bulle.question({ titre: `Rends-lui ses ${eu(a.rendre)}`, texte: esc(`${p} avait payé son acompte par PayPal. Dans ton appli PayPal, ouvre son paiement, puis « Rembourser ».`),
          boutons: `<button type="button" class="bl-bt nuit" data-bl="non">J’ai compris</button>` });
      if (Date.now() - t0 < 20000) setTimeout(attend, 200); else dit(`Pense à rendre ses ${eu(a.rendre)} à ${p} sur PayPal`); };
    setTimeout(attend, 450);
  }
  function question(r, a) {
    const c = cliDe(r); if (!c) return;
    const f = calc(r), m = f.m, d = new Date(r.debut), qui = c.prenom || nomCli(c);
    /* 16/12 (D316) : acompte reçu qui suffit = rien à noter ; il est gardé, et après une annulation trop tard le message tout prêt le dit */
    if (!m) {
      if (!f.ac) return;
      if (a.s === "absente") return dit(`Absence : tu gardes son acompte de ${f.acEu}`);
      dit(`Tu gardes son acompte de ${f.acEu}`);
      if (window.__messageFrais) __messageFrais(r, c, f);
      return;
    }
    Q = { id: r.id, c: c.id, m, f, q: a.s === "absente" ? `Absence le ${court(d)}` : `Annulation tardive du ${court(d)}` };
    const quand = a.s === "absente" ? `Absence : ${qui}` : a.h < 1 ? `${qui} annule moins d’1 h avant` : a.h < 24 ? `${qui} annule ${Math.round(a.h)} h avant` : `${qui} annule ${Math.round(a.h / 24)} jour${a.h >= 48 ? "s" : ""} avant`;
    const box = f.nonRecu ? `<b>Son acompte : ${eu(m)}</b><small>Tu ne l’as pas reçu : il s’ajoute à « À récupérer », sur sa fiche, en haut de Clientes, et sur son prochain rendez-vous.</small>`
      : `<b>Frais : ${eu(m)}</b><small>Ils s’ajoutent à « À récupérer » : sur sa fiche, en haut de Clientes, et sur son prochain rendez-vous.</small>`;
    ouvre(`<h3>${esc(quand)}</h3><div class="sous">Ta règle : annulation gratuite jusqu’à ${esc(regles().annulation)}</div>
      <div class="fa-box">${box}</div>
      <button class="btn" data-fa="oui" style="margin-top:14px;width:100%">${f.nonRecu ? "Oui, noter " + eu(m) : "Oui, " + eu(m) + " de frais"}</button>
      <button class="btn clair" data-fa="non" style="margin-top:8px;width:100%">Pas de frais cette fois</button>`);
  }
  async function enleve(r) {
    const c = cliDe(r); if (!c || !N()) return;
    const o = N().lit(c), avant = o.d.length; o.d = o.d.filter(x => x.rdv !== r.id); if (o.d.length === avant) return;
    if (await N().ecrit(c.id, o)) { rendu(); setTimeout(() => dit("Rendez-vous remis · les frais sont enlevés ✓"), 400); }
  }

  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-fa]"); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    const q = Q; Q = null; if (!q) return ferme();
    if (b.dataset.fa === "non") { ferme(); return dit("Sans frais cette fois"); }
    const c = S.clientes.find(x => x.id === q.c); if (!c || !N()) return ferme();
    b.disabled = true;
    const o = N().lit(c); o.d = o.d.filter(x => x.rdv !== q.id).concat({ m: q.m, q: q.q, j: new Date().toISOString().slice(0, 10), rdv: q.id });
    if (!(await N().ecrit(c.id, o))) { b.disabled = false; Q = q; return; }
    ferme(); rendu(); dit(`Noté : ${c.prenom || nomCli(c)} te doit ${eu(q.m)}`);
    /* 16/12 (D313) : annulation tardive → le message tout prêt pour la prévenir des frais (message-frais.js) ; la pro le change si elle veut, et c'est elle qui l'envoie */
    if (!/^Absence/.test(q.q) && window.__messageFrais) { const r = rdvDe(q.id); if (r) __messageFrais(r, c, q.f || { m: q.m, eu: eu(q.m), delai: delaiH() + " h" }); }
  }, true);

  /* un rendez-vous annulé : « Remettre le rendez-vous » */
  const fr0 = feuilleRdv;
  feuilleRdv = function (id) {
    const v = fr0.apply(this, arguments);
    try { const r = rdvDe(id), s = E.querySelector(`.fc [data-a="rdv-suppr"][data-id="${id}"]`);
      if (r && r.statut === "annule" && s && !E.querySelector(".fc [data-fa-remet]")) {
        const p = s.closest(".petits") || s;
        p.insertAdjacentHTML("beforebegin", `<button class="btn" data-fa-remet data-a="statut" data-s="prevu" data-id="${esc(id)}" style="margin-top:14px;width:100%">Remettre le rendez-vous</button><div class="sous" style="margin-top:6px;font-size:12px">Changement d’avis ? Le rendez-vous revient${(() => { const c = cliDe(r); return c && N() && N().lit(c).d.some(x => x.rdv === id) ? ", et les frais s’enlèvent" : ""; })()}.</div>`);
      } } catch (e) { console.error(e); }
    return v;
  };
})();
