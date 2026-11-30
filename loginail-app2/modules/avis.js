/* ===== 29/11 (D158, Marie : « sur l'accueil une fois par mois », version A) — DEMANDER DES AVIS GOOGLE =====
   Le mois suivant leurs visites, une carte sur l'Accueil liste les clientes venues le mois d'avant (avec un numéro)
   à qui on n'a jamais demandé d'avis. « Demander » ouvre l'appli Messages de LA PRO avec le texte prêt : c'est elle
   qui envoie. JAMAIS automatique, rien n'est envoyé ni payé par Loginail.
   Une cliente déjà sollicitée (date gardée dans ses notes : « av ») n'est plus jamais reproposée.
   La croix × cache la carte jusqu'au mois suivant ; une seule cliente, « Voir plus » pour les autres (Marie, 29/11). Réglages › Avis Google : interrupteur, lien, texte.
   Texte à la cliente au « vous » (D67) ; jamais de réduction ni de cadeau contre un avis (interdit par Google et la loi).
   Rien sur le serveur : réglages dans le compte (user_metadata.avis), comme l'ordre des carrés de la fiche.
   À charger après fiche.js (window.__notes) et vernis.js (dessin de l'Accueil). */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .avg{box-sizing:border-box;width:100%;margin:14px 0 4px;padding:14px 16px 6px;border-radius:20px;background:#fff;color:var(--v-fonce,#1E1C1B);text-align:left}
#E .avg-h{display:flex;align-items:center;gap:12px;margin-bottom:4px}#E .avg-h>div{flex:1;min-width:0}
#E .avg-x{flex:none;align-self:flex-start;width:32px;height:32px;margin:-6px -8px 0 0;border:0;background:none;color:var(--gris,#8A847E);font-size:22px;line-height:1;cursor:pointer;opacity:.75}
#E .avg-e{flex:none;width:40px;height:40px;border-radius:12px;background:var(--v-rose,#EDE7E0);display:grid;place-items:center;color:var(--v-fonce,#1E1C1B)}
#E .avg-h b{display:block;font-size:15px;font-weight:500}#E .avg-h small{display:block;font-size:12.5px;color:var(--gris,#8A847E);margin-top:1px}
#E .avg-l{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid rgba(30,28,27,.08);font-size:14px}
#E .avg-l>div{flex:1;min-width:0;overflow-wrap:anywhere}#E .avg-l small{display:block;font-size:12px;color:var(--gris,#8A847E);margin-top:1px}
#E .avg-b{flex:none;min-height:40px;padding:0 16px;border:0;border-radius:99px;background:var(--v-fonce,#1E1C1B);color:#fff;font:inherit;font-size:13px;font-weight:500;cursor:pointer;transition:transform .12s}
#E .avg-b:active{transform:scale(.95)}
#E .avg-ok{flex:none;font-size:12.5px;color:var(--gris,#8A847E)}
#E .avg-pied{display:flex;justify-content:center;gap:18px;padding-top:4px}
#E .avg-pied button{border:0;background:none;padding:8px 2px;font:inherit;font-size:13px;color:var(--gris,#8A847E);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E textarea.avg-tx{width:100%;box-sizing:border-box;height:150px;min-height:150px;padding-top:12px;padding-bottom:12px;resize:none;line-height:1.45;font:inherit;font-size:15px}
#E .avg-loi{font-size:12px;line-height:1.45;color:var(--gris,#8A847E);margin:10px 2px 0;text-align:left}`;
  document.head.appendChild(st);

  const STAR = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const MOISN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const TEXTE0 = "Bonjour {prénom}, merci pour votre visite ! Si vous avez une minute, votre avis sur Google m’aiderait beaucoup : {lien}";
  /* réduction, cadeau… contre un avis : interdit (Google + loi) */
  const ECHANGE = /r[ée]duc|remise|offert|cadeau|gratuit|promo|bon d.achat|concours|tirage|\d\s*%|€|\beuros?\b/i;
  const ilya = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  const tel = t => String(t || "").replace(/[^\d+]/g, "");

  /* ---------- les réglages : dans son compte (et le téléphone en secours) ---------- */
  const cle = () => "loginail-avis-" + ((S.user && S.user.id) || "");
  const lit = () => { let o = S.user && S.user.user_metadata && S.user.user_metadata.avis; if (!o || typeof o !== "object") try { o = JSON.parse(localStorage.getItem(cle()) || "null"); } catch (e) {}
    return Object.assign({ on: true, lien: "", texte: "", ferme: "" }, o || {}); };
  const ecrit = (chg, msg) => { const o = Object.assign(lit(), chg); try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {}
    if (S.user) { S.user.user_metadata = Object.assign({}, S.user.user_metadata, { avis: o });
      try { if (sb.auth && sb.auth.updateUser) sb.auth.updateUser({ data: { avis: o } }).then(r => { if (r && r.error) dit("Pas enregistré, réessaie"); else if (msg) dit(msg); }).catch(() => {}); else if (msg) dit(msg); } catch (e) { if (msg) dit(msg); } }
    return o; };
  /* le lien pour laisser un avis : celui qu'elle a collé, sinon celui de sa fiche Google trouvée à l'inscription */
  const lien = () => { const o = lit(); if (o.lien) return o.lien; const p = S.profil && S.profil.place_id; return p ? "https://search.google.com/local/writereview?placeid=" + encodeURIComponent(p) : ""; };
  const signature = () => [S.profil && S.profil.prenom, S.profil && S.profil.nom_salon].filter(Boolean).join(" · ");
  const message = c => { const o = lit(), l = lien(); let t = (o.texte || TEXTE0).replace(/\{pr[ée]nom\}/gi, String(c.prenom || "").trim()).replace(/\s+,/, ",");
    t = /\{lien\}/i.test(t) ? t.replace(/\{lien\}/gi, l) : t + (l ? " " + l : "");
    if (!o.texte && signature()) t += "\n" + signature(); return t.trim(); };

  /* ---------- qui proposer : les clientes venues le mois d'avant, avec un numéro, jamais sollicitées ---------- */
  const N = () => window.__notes;
  const av = c => (N() ? N().lit(c).av : "") || "";
  function liste() { const n = new Date(), d1 = new Date(n.getFullYear(), n.getMonth() - 1, 1), d2 = new Date(n.getFullYear(), n.getMonth(), 1), now = n.toISOString(), der = {};
    (S.tous || []).forEach(r => { if (!r.cliente_id || r.statut === "annule" || r.statut === "absente" || r.statut === "prevu" && r.fin >= now) return; const d = new Date(r.debut); if (d < d1 || d >= d2) return;
      const x = der[r.cliente_id] || (der[r.cliente_id] = { n: 0, d: "", t: "" }); x.n++; if (r.debut > x.d) { x.d = r.debut; x.t = r.titre || ""; } });
    const cl = S.clientes.filter(c => der[c.id] && tel(c.telephone).length >= 6).sort((a, b) => der[b.id].d.localeCompare(der[a.id].d));
    return { reste: cl.filter(c => !av(c)), faites: cl.filter(c => av(c).slice(0, 7) === ilya()), der, mois: MOISN[d1.getMonth()] }; }

  let TOUT = false;
  function carte() { const o = lit(); if (!o.on || o.ferme === ilya() || !S.user || !N() || !S.tous) return "";
    const L = liste(); if (!L.reste.length && !L.faites.length) return "";
    const tous = L.reste.concat(L.faites), vus = TOUT ? tous : tous.slice(0, 1), n = L.reste.length, sansLien = !lien();
    const ligne = c => { const x = L.der[c.id], fait = !!av(c);
      return `<div class="avg-l"><div>${esc(nomCli(c))}<small>${esc(x.t || "Rendez-vous")}${x.n > 1 ? " · " + x.n + " fois" : ""}</small></div>${fait ? `<span class="avg-ok">demandé ✓</span>` : `<button class="avg-b" data-av="dem" data-id="${esc(c.id)}">Demander</button>`}</div>`; };
    return `<div class="avg"><div class="avg-h"><span class="avg-e">${STAR}</span><div><b>Demande des avis Google</b><small>${n ? (L.reste.length + L.faites.length) + " cliente" + (L.reste.length + L.faites.length > 1 ? "s" : "") + " venue" + (L.reste.length + L.faites.length > 1 ? "s" : "") + " en " + L.mois : "C’est fait pour ce mois-ci ✓"}</small></div><button class="avg-x" data-av="ferme" aria-label="Enlever jusqu’au mois prochain">×</button></div>
      ${sansLien ? `<div class="avg-l"><div>Ajoute d’abord le lien de ta fiche Google<small>On le met dans le message à ta place</small></div><button class="avg-b" data-av="reg">Ajouter</button></div>` : vus.map(ligne).join("")}
      ${tous.length > 1 && !sansLien ? `<div class="avg-pied"><button data-av="tout">${TOUT ? "Voir moins" : "Voir plus (" + (tous.length - 1) + ")"}</button></div>` : ""}</div>`; }

  /* la liste des visites (S.tous) arrive après le 1er dessin de l'Accueil : on redessine une fois si la carte a quelque chose à montrer */
  const vis0 = chargeVisites;
  chargeVisites = async function () { const r = await vis0.apply(this, arguments);
    try { if (S.onglet === "acc" && S.pret && !E.classList.contains("fe") && !E.querySelector(".avg") && carte()) { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; } } catch (e) {}
    return r; };

  window.__avis = { message: c => message(c), lien: () => lien() };   /* pour les essais */
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(), c = carte(); if (!c) return h;
    const f = document.createElement("div"); f.innerHTML = h; const ap = f.querySelector(".v-chiffres") || f.querySelector(".v-haut");
    if (ap) ap.insertAdjacentHTML("afterend", c); else f.insertAdjacentHTML("beforeend", c); return f.innerHTML; };

  /* ---------- Réglages › Avis Google ---------- */
  const re0 = VUES.re;
  VUES.re = () => { const o = lit(), repere = '<div class="k">SMS à mes clientes</div>';
    const bloc = `<div class="k">Avis Google</div><div class="liste"><div class="ligne"><div class="t">Demander des avis<span>${o.on ? "Chaque mois, sur l’Accueil : les clientes du mois d’avant" : "Désactivé"}</span></div><button class="sw${o.on ? " on" : ""}" data-av="on" aria-label="Demander des avis"></button></div>
      <div class="ligne" data-av="reg"><div class="t">Mon message et ma fiche Google<span>${lien() ? (o.lien ? "Lien collé par toi" : "Ta fiche Google est trouvée ✓") : "Ajoute le lien de ta fiche Google"}</span></div><span class="fl">›</span></div></div>`;
    const h = re0(); return h.includes(repere) ? h.replace(repere, bloc + repere) : h + bloc; };
  function feuille() { const o = lit(), auto = !o.lien && S.profil && S.profil.place_id;
    ouvre(`<h3>Avis Google</h3><div class="sous">Le message s’ouvre dans tes Messages : c’est toi qui l’envoies.</div>
      <div class="lab2">Le lien de ma fiche Google</div><input class="champ" id="av-lien" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${auto ? "Trouvé tout seul ✓" : "https://g.page/r/…/review"}" value="${esc(o.lien)}">${auto ? `<div class="sous" style="text-align:left">Ta fiche Google est trouvée : ne colle un lien que pour la changer.</div>` : `<div class="sous" style="text-align:left">Sur Google, ouvre ta fiche › « Demander des avis » › copie le lien.</div>`}
      <div class="lab2">Le message</div><textarea class="champ av-tx" id="av-tx" maxlength="400">${esc(o.texte || TEXTE0)}</textarea>
      <div class="sous" style="text-align:left">{prénom} = le prénom de ta cliente · {lien} = ta fiche Google${o.texte ? "" : " · ton prénom et ton salon s’ajoutent à la fin"}</div>
      <p class="avg-loi">Google et la loi interdisent d’offrir une réduction ou un cadeau contre un avis : ton message ne doit rien promettre en échange.</p>
      <button class="btn" data-av="ok" style="margin-top:14px">Enregistrer</button>${o.texte ? `<button class="lien-t" data-av="def">Remettre le message de départ</button>` : ""}`); }

  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-av]"); if (!b) return;
    e.stopPropagation(); e.preventDefault(); const k = b.dataset.av;
    if (k === "dem") { const c = S.clientes.find(x => x.id === b.dataset.id); if (!c || !N()) return; const t = tel(c.telephone); if (!t) return dit("Pas de numéro pour elle");
      if (!lien()) return feuille();
      const url = `sms:${t}&body=${encodeURIComponent(message(c))}`, o = N().lit(c); o.av = new Date().toISOString().slice(0, 10);
      N().ecrit(c.id, o).then(ok => { if (ok && S.onglet === "acc" && !E.classList.contains("fe")) { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; } });
      location.href = url; }
    else if (k === "tout") { TOUT = !TOUT; const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; }
    else if (k === "ferme") { ecrit({ ferme: ilya() }); TOUT = false; rendu(); dit("À dans un mois ✓"); }
    else if (k === "on") { const o = ecrit({ on: !lit().on }); b.classList.toggle("on", o.on); rendu(); }
    else if (k === "reg") feuille();
    else if (k === "def") { ecrit({ texte: "" }); feuille(); }
    else if (k === "ok") { const l = ($("#av-lien", E).value || "").trim(), t = ($("#av-tx", E).value || "").trim();
      if (l && !/^https:\/\/\S+\.\S+/.test(l)) return dit("Colle un lien qui commence par https://");
      if (ECHANGE.test(t)) return dit("Pas de réduction ni de cadeau contre un avis : c’est interdit");
      ferme(); ecrit({ lien: l, texte: t === TEXTE0 ? "" : t }, "C’est enregistré ✓"); rendu(); }
  }, true);
})();
