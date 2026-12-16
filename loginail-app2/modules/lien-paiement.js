/* ===== 16/12 (D315, idée d'une prothésiste relayée par Marie, « Oui, on garde ça » sur site/idees/reste-paypal-1612) =====
   PAYER LE RESTE AVEC LE LIEN DE LA PRO, PAR QR CODE SUR SON ÉCRAN.
   · Encaisser › « Elle paie » : un 4e choix « Par mon lien ».
   · « Encaisser 30 € » avec ce choix → fenêtre « Elle scanne » : un QR code fait avec le lien de la pro (même outil que les tickets,
     gratuit, sans internet), le montant en gros. Lien paypal.me / paypal.com/paypalme : le montant s'ajoute tout seul (/30EUR) ;
     autre lien (Lydia, Revolut…) : la cliente tape le montant.
   · « Oui, j'ai reçu 30 € » → l'encaissement normal (ticket, fête, QR du ticket). Jamais « payé » tout seul : c'est la pro qui le dit.
     Le serveur n'accepte que 4 moyens (sql/01, tickets.moyen) : le ticket est « en_ligne » + details.paye_par = "lien" (+ le nom : PayPal…).
   · « Elle est partie ? » → Message ou E-mail tout prêts (vous), c'est la pro qui touche Envoyer (comme D313) : Loginail n'envoie rien.
   · ‹ (en haut à gauche) : c'est fleche-retour.js (D248) qui la pose et revient à « Encaisser » ; × ferme tout.
   · Le lien est demandé UNE fois, puis gardé : profils.lien_paiement (sql/70) ; tant que la colonne n'existe pas, dans le téléphone.
   · Sous la case : un conseil, pas une obligation (compte PayPal pro). Loginail ne vérifie rien. */
(function () {
  if (typeof MOYENS === "undefined" || typeof feuilleEncaisser !== "function" || typeof encaisser !== "function") return;
  if (!MOYENS.some(m => m[0] === "lien")) MOYENS.push(["lien", "Par mon lien"]);
  const CLE = "loginail-lien-paiement";

  const st = document.createElement("style");
  st.textContent = `#E .lp-qr{width:210px;margin:6px auto 0;background:#fff;border-radius:18px;padding:12px;box-shadow:0 2px 12px rgba(28,43,75,.08)}
#E .lp-qr svg{display:block;width:100%;height:auto}
#E .lp-somme{font:700 30px/1.1 "General Sans",Jost,sans-serif;letter-spacing:-.02em;color:var(--noir,#1C2B4B);text-align:center;margin:14px 0 4px}
#E .lp-aide{text-align:center;font-size:14px;line-height:1.45;color:var(--v-doux,#5d6b80)}
#E .lp-chez{text-align:center;font-size:12.5px;color:var(--v-doux,#8a93a3);margin-top:6px;word-break:break-all}
#E .lp-champ{display:block;margin-top:14px;font-size:13px;color:var(--v-doux,#6E7A8E);text-align:left}
#E .lp-champ input{display:block;width:100%;margin-top:6px;height:48px;border:1.5px solid #CFDDEB;border-radius:14px;padding:0 14px;font:inherit;font-size:16px;color:var(--noir,#1C2B4B);background:#fff;outline:0;box-sizing:border-box}
#E .lp-champ input:focus{border-color:var(--acc,#2F4C7A)}
#E .lp-conseil{font-size:12.5px;line-height:1.45;color:var(--v-doux,#6E7A8E);margin-top:8px;text-align:left}
#E .lp-err{font-size:13px;color:#A04A4A;margin-top:6px;text-align:left;min-height:1px}
#E .lp-deux{display:flex;gap:10px;margin-top:10px}
#E .lp-deux .btn{flex:1;margin:0}
#E .lp-partie{margin-top:14px;text-align:center}`;
  document.head.appendChild(st);

  const escH = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const eu = v => (typeof euros === "function" ? euros(v) : "") || (String(Math.round(v * 100) / 100).replace(".", ",") + " €");

  /* le lien : une adresse web (https), sans espace ; « paypal.me/nom » collé sans https est accepté */
  function propre(v) {
    v = String(v || "").trim(); if (!v) return "";
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    let u; try { u = new URL(v); } catch (e) { return ""; }
    if (!/^https?:$/.test(u.protocol) || !/\./.test(u.hostname) || /\s/.test(v) || v.length > 300) return "";
    return u.href;
  }
  const estPaypal = l => /(^|\.)paypal\.(me|com)$/i.test(hote(l)) && /paypal\.me\/[^/]+|paypal\.com\/paypalme\/[^/]+/i.test(l);
  function hote(l) { try { return new URL(l).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  function nomDuLien(l) { const h = hote(l);
    if (/paypal/i.test(h)) return "PayPal"; if (/lydia|sumeria/i.test(h)) return "Lydia"; if (/revolut/i.test(h)) return "Revolut";
    if (/sumup/i.test(h)) return "SumUp"; if (/wise/i.test(h)) return "Wise"; return h || "lien"; }
  /* PayPal : on enlève un montant déjà collé (…/15EUR) et on met celui du jour */
  function avecMontant(l, m) {
    if (!estPaypal(l)) return l;
    const u = new URL(l), p = u.pathname.replace(/\/+$/, "").replace(/\/\d+([.,]\d+)?(EUR)?$/i, "");
    const s = (Math.round(m * 100) % 100 ? (Math.round(m * 100) / 100).toFixed(2) : String(Math.round(m)));
    return u.origin + p + "/" + s + "EUR";
  }

  function lienGarde() {
    const p = (typeof S !== "undefined" && S.profil && S.profil.lien_paiement) || "";
    if (p) return propre(p);
    try { const l = localStorage.getItem(CLE); if (l) return propre(l); } catch (e) {}
    /* l'acompte PayPal (D297) a peut-être déjà son nom PayPal */
    try { const g = (S.site && S.site.donnees && S.site.donnees.regles) || {}; if (g.paypal) return propre("paypal.me/" + g.paypal); } catch (e) {}
    return "";
  }
  async function garde(l) {
    try { localStorage.setItem(CLE, l); } catch (e) {}
    if (typeof S === "undefined" || !S.user || window.SB_DEMO) { if (typeof S !== "undefined" && S.profil) S.profil.lien_paiement = l; return; }
    try { const { data, error } = await sb.from("profils").update({ lien_paiement: l }).eq("id", S.user.id).select().single();
      if (!error && data) S.profil = data; else if (S.profil) S.profil.lien_paiement = l;   /* colonne pas encore là (sql/70) : gardé dans le téléphone */
    } catch (e) { if (S.profil) S.profil.lien_paiement = l; }
  }

  let P = null;   /* { r, total, montant, prix } : l'encaissement en cours */

  /* le lien et le QR code = UNE seule fenêtre dont le contenu change (même croix) : pour fleche-retour.js, ‹ ramène à « Encaisser » */
  function dessine(h) { let z = E.querySelector(".feuille .fc #lp-zone"); if (!z) { ouvre('<div id="lp-zone"></div>'); z = E.querySelector(".feuille .fc #lp-zone"); } z.innerHTML = h; }
  function feuilleLien(erreur, valeur) {
    const l = lienGarde();
    if (!l || erreur != null) {
      dessine(`<h3>Ton lien de paiement</h3><div class="sous">Colle-le une seule fois : PayPal, Lydia, Revolut… L’argent arrive directement chez toi.</div>
        <label class="lp-champ">Ton lien<input id="lp-l" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="paypal.me/tonnom" value="${escH(valeur != null ? valeur : l.replace(/^https:\/\//, ""))}"></label>
        <div class="lp-err" id="lp-err">${escH(erreur || "")}</div>
        <div class="lp-conseil">Conseil : passe ton PayPal en compte professionnel. Sinon, PayPal peut bloquer ton argent si tes clientes te paient souvent.</div>
        <button class="btn" data-lp="garder" style="margin-top:16px">Enregistrer</button>`);
      return;
    }
    const lm = avecMontant(l, P.montant), pp = estPaypal(l), m = eu(P.montant);
    let svg = ""; try { const q = qrcode(0, "M"); q.addData(lm); q.make(); svg = q.createSvgTag({ cellSize: 6, margin: 0, scalable: true }); } catch (e) {}
    dessine(`<h3>Elle scanne et elle paie</h3>
      <div class="lp-qr" role="img" aria-label="QR code de ton lien de paiement">${svg}</div>
      <div class="lp-somme">${m}</div>
      <div class="lp-aide">Tourne ton téléphone vers ${escH(P.prenom || "ta cliente")} : elle scanne avec son appareil photo.<br>${pp ? "PayPal s’ouvre avec " + m + " déjà écrit." : "Son appli s’ouvre, elle tape " + m + "."}</div>
      <div class="lp-chez">${escH(nomDuLien(l))} · <button data-lp="changer" style="border:0;background:none;font:inherit;color:inherit;text-decoration:underline;cursor:pointer;padding:0">changer mon lien</button></div>
      <button class="btn" data-lp="recu" style="margin-top:18px">Oui, j’ai reçu ${m}</button>
      <div class="lp-partie"><div class="lp-aide" style="font-size:13px">Elle est déjà partie ? Envoie-lui le lien :</div>
        <div class="lp-deux">${P.tel ? `<button class="btn clair" data-lp="sms">Message</button>` : ""}<button class="btn clair" data-lp="mail">E-mail</button></div></div>`);
  }

  function texte() {
    const l = avecMontant(lienGarde(), P.montant), lg = typeof legal === "function" ? legal() : {};
    return `Bonjour${P.prenom ? " " + P.prenom : ""},\n\nmerci pour votre visite ! Il reste ${eu(P.montant)} à régler${P.titre ? " pour « " + P.titre + " »" : ""}. Vous pouvez payer ici :\n${l}\n\nMerci et à bientôt !\n${lg.salon || ""}`.trim();
  }

  /* « Encaisser 30 € » avec « Par mon lien » : on s'arrête avant le ticket (capture : passe avant app2.js) */
  document.addEventListener("click", async e => {
    const t = e.target && e.target.closest ? e.target : null; if (!t) return;
    const ok = t.closest('[data-a="encaisser-ok"]');
    if (ok && K && K.moyen === "lien" && K.r) {
      const f = finalDe(); if (f == null) return;   /* app2.js dit « Écris le prix final » */
      const montant = aPayer(K.r, f); if (!(montant > 0)) { K.moyen = "especes"; return; }   /* rien à payer : encaissement normal */
      e.stopImmediatePropagation(); e.preventDefault();
      const r = K.r, c = (S.clientes || []).find(x => x.id === r.cliente_id) || {};
      P = { r, total: f, montant, prixTape: $("#k-prix", E)?.value, prenom: (r.clientes && r.clientes.prenom) || c.prenom || "", tel: ((r.clientes && r.clientes.telephone) || c.telephone || "").replace(/\s/g, ""), mail: c.email || "", titre: typeof titreRdv === "function" ? titreRdv(r) : "", K: Object.assign({}, K) };
      ouvre('<div id="lp-zone"></div>'); feuilleLien(); return;
    }
    const b = t.closest("[data-lp]"); if (!b || !P) return;
    e.stopImmediatePropagation();
    const k = b.dataset.lp;
    if (k === "changer") return feuilleLien("", lienGarde().replace(/^https:\/\//, ""));
    if (k === "garder") { const v = $("#lp-l", E)?.value || "", l = propre(v);
      if (!l) return feuilleLien(v.trim() ? "Ce n’est pas un lien. Exemple : paypal.me/tonnom" : "Colle ton lien ici", v);
      b.disabled = true; b.textContent = "Un instant…"; await garde(l); return feuilleLien(); }
    if (k === "sms" || k === "mail") {
      const tx = texte();
      location.href = k === "sms" ? `sms:${P.tel}?&body=${encodeURIComponent(tx)}`
        : `mailto:${encodeURIComponent(P.mail)}?subject=${encodeURIComponent("Votre prestation · " + ((typeof legal === "function" && legal().salon) || ""))}&body=${encodeURIComponent(tx)}`;
      ferme(); dit(k === "sms" ? "Ton message s’ouvre : touche Envoyer" : "Ton e-mail s’ouvre : touche Envoyer"); P = null; return;
    }
    if (k === "recu") {
      Object.assign(K, P.K); const l = lienGarde();
      K.moyen = "en_ligne"; K.paye_par = { par: "lien", nom: nomDuLien(l) };
      b.disabled = true; b.textContent = "Un instant…";
      const p = P; P = null;
      try { await encaisser(p.total); } finally { if (K) delete K.paye_par; if (b.isConnected) { b.disabled = false; b.textContent = "Oui, j’ai reçu " + eu(p.montant); P = p; } }
    }
  }, true);

  /* ‹ depuis le QR code rouvre « Encaisser » (fleche-retour.js) : on y remet le prix tapé et « Par mon lien » */
  const fe0 = window.feuilleEncaisser;
  window.feuilleEncaisser = feuilleEncaisser = function (id) {
    const p = P && P.r && P.r.id === id && E.querySelector(".feuille .fc #lp-zone") ? P : null;
    const v = fe0.apply(this, arguments);
    if (p) { try { const i = $("#k-prix", E); if (i && p.prixTape != null) { i.value = p.prixTape; majFinal(); }
      E.querySelectorAll("[data-km]").forEach(x => x.classList.toggle("on", x.dataset.km === "lien")); K.moyen = "lien"; } catch (e) {} }
    return v;
  };

  /* pour les essais (outils/essais/lien-paiement-1612.py) */
  window.__lienPaiement = { propre, avecMontant, estPaypal, nomDuLien };
})();
