/* ===== 15/12 (Marie : « qu'elle puisse choisir si c'est uniquement pour les clientes qu'elle a déjà, ou pour tout le monde » ; « Oui, code-le ») =====
   Maquette qui fait foi : tel/qui-reserve-1512.html (4 téléphones). Serveur : sql/64-qui-reserve.sql (+ fonction notif-demande).
   1) Mon site › Mes réservations (et Réglages › Réservation en ligne) : « Qui peut réserver » → Tout le monde / Seulement mes clientes.
      Rangé dans le brouillon du site (resaClientes), comme moisFermes : il part tout seul au serveur (app2.js pousseSite).
      « Mes clientes » = une fiche de sa Clientèle AVEC un numéro (le serveur compare les 9 derniers chiffres : 06… = +33 6…).
   2) Une inconnue « demande un rendez-vous » sur le site → notification « Nouvelle demande » + en haut de la cloche « Réservations en ligne »,
      avec la pilule « Demande » (et le chiffre de la cloche).
   3) La demande : Appeler · Message · Accepter · Refuser. Marie : « jamais de la vie » un SMS payé par Loginail → Accepter (sa fiche est créée)
      et Refuser ouvrent SON appli Messages avec le texte déjà écrit : elle touche Envoyer (son forfait, gratuit).
   Sans le serveur à jour (table absente) : rien ne s'affiche, rien ne casse. */
(function () {
  const n9 = t => { const d = String(t || "").replace(/\D/g, ""); return d.length >= 9 ? d.slice(-9) : ""; };
  const br = () => (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees ? Object.assign({}, S.site.donnees) : {});
  const seul = () => { const b = br(); return "resaClientes" in b ? b.resaClientes === true : !!(S.site && S.site.donnees && S.site.donnees.resaClientes === true); };
  const pro = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  const ecrit = on => { const b = br(); if (on) b.resaClientes = true; else delete b.resaClientes;
    localStorage.setItem("loginail-brouillon", JSON.stringify(b));
    if (S.site) { S.site.donnees = Object.assign({}, S.site.donnees); if (on) S.site.donnees.resaClientes = true; else delete S.site.donnees.resaClientes; } };
  const sansNum = () => (S.clientes || []).filter(c => !n9(c.telephone)).length;
  const salon = () => (S.profil && S.profil.nom_salon) || (S.site && S.site.donnees && S.site.donnees.nom) || "ton salon";
  const lien = () => S.site && S.site.slug ? "loginail.fr/" + S.site.slug : "";
  const prenom1 = p => String(p || "").trim().split(/\s+/)[0] || "";
  const ilya = d => { const m = Math.max(1, Math.round((Date.now() - new Date(d)) / 60000)); return m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} jour${Math.round(m / 1440) > 1 ? "s" : ""}`; };
  const telLien = t => String(t || "").replace(/[^\d+]/g, "");
  const smsLien = (t, txt) => `sms:${telLien(t)}&body=${encodeURIComponent(txt)}`;
  /* ouvrir un lien sms: comme tous les boutons de l'appli (app2.js, [data-href]) */
  const ouvreLien = u => { const a = document.createElement("button"); a.hidden = true; a.dataset.href = u; E.appendChild(a); a.click(); a.remove(); };

  /* ---------- les lignes du réglage (mêmes habits que mes-reservations.js) ---------- */
  const ICO = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8"/><path d="M15.5 11.5l2 2 3.5-3.5"/></svg>';
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const resume = () => seul() ? "Mes clientes" : "Tout le monde";
  const ligne = (cl = " mr-dep") => `<div class="v9l${cl}" data-qr="regle" role="button"><div class="v9l-ico">${ICO}</div><div class="v9l-txt"><b>Qui peut réserver</b></div><span class="v9l-val mr-v qr-v">${resume()}</span>${CHEV}</div>`;

  const si0 = VUES.si;
  VUES.si = () => { const h = si0(); if (!S.user || !S.site || !pro() || h.includes('data-qr="regle"')) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const fixe = f.querySelector(".mr-l .v9l.fixe"); if (!fixe) return h;
    fixe.insertAdjacentHTML("afterend", ligne()); return f.innerHTML; };
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(), F = window.V9FEN; if (!S.user || !pro() || !S.site || !F) return h;
    const w = F["fl-resa-sw"]; if (w && typeof w[2] === "string" && !w[2].includes('data-qr="regle"')) w[2] = w[2].replace(/<\/div>\s*$/, ligne("") + "</div>");
    return h; };

  const COCHE = '<svg width="13" height="10" viewBox="0 0 13 10"><path d="M1.5 5l3.5 3.5L11.5 1.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const choix = (k, t, s, on) => `<button class="qr-ch${on ? " on" : ""}" data-qr="choix" data-k="${k}" role="radio" aria-checked="${on}"><span class="qr-t"><b>${t}</b>${s ? `<small>${s}</small>` : ""}</span><span class="qr-co">${COCHE}</span></button>`;
  /* 20/12 (Marie : « le Sur ton site sert à rien » ; « être explicite que c'est grâce au numéro de téléphone » ;
     « quand tu cliques sur 15 de tes clientes qui n'ont pas de numéro […] ça ouvre la fiche ») :
     plus de sous-titre ; on dit que la cliente est reconnue à son numéro ; « N de tes clientes n'ont pas de numéro » est une ligne
     à toucher → la liste de ces clientes → sa fiche ouverte sur le numéro → « Enregistrer » ramène à la liste (une de moins). */
  const bas = () => { if (!seul()) return `<p class="qr-note">N’importe qui peut réserver, même une personne qui n’est pas dans ta Clientèle.</p>`;
    const n = sansNum();
    return `<p class="qr-note">Pour réserver, ta cliente tape son numéro de téléphone. S’il est dans sa fiche, elle réserve tout de suite. Sinon, elle te fait une demande : tu acceptes ou tu refuses.</p>`
      + (n ? `<div class="qr-liste qr-sn-l"><button class="qr-ch qr-sn" data-qr="sansnum"><span class="qr-t"><b>${n} de tes clientes n’${n > 1 ? "ont" : "a"} pas de numéro</b><small>Ajoute-le pour qu’${n > 1 ? "elles puissent" : "elle puisse"} réserver</small></span>${CHEV}</button></div>` : ""); };
  function feuilleRegle() {
    const on = seul();
    ouvre(`<h3>Qui peut réserver en ligne ?</h3>
<div class="qr-liste" role="radiogroup">${choix("tous", "Tout le monde", "", !on)}${choix("miennes", "Seulement mes clientes", "Reconnues grâce à leur numéro de téléphone", on)}</div>
<div class="qr-bas">${bas()}</div>`);
  }
  window.feuilleQuiReserve = feuilleRegle;   /* (global : la flèche ‹ de la fenêtre d'après la rouvre à jour, fleche-retour.js) */

  /* ---------- 20/12 : les clientes sans numéro ---------- */
  const nomC = c => (typeof nomCli === "function" ? nomCli(c) : [c.prenom, c.nom].filter(Boolean).join(" ")) || "Cliente";
  const initC = c => ((String(c.prenom || "").trim().replace(/^@/, "").charAt(0) || "?") + String(c.nom || "").trim().charAt(0)).toUpperCase();
  function feuilleSansNum() {
    const L = (S.clientes || []).filter(c => !n9(c.telephone)).sort((a, b) => nomC(a).localeCompare(nomC(b), "fr"));
    if (!L.length) return ouvre(`<h3>Clientes sans numéro</h3><div class="qr-f"><div class="qr-ok">${COCHE}</div><b class="qr-fin">Toutes tes clientes ont leur numéro</b><p class="qr-p">Elles peuvent toutes réserver en ligne.</p></div>`);
    ouvre(`<h3>Clientes sans numéro</h3><div class="sous">${L.length} cliente${L.length > 1 ? "s" : ""}</div>
<div class="v9-liste eg-liste qr-sn-liste">${L.map(c => `<div class="v9-r"><div class="v9-av eg-cl" data-qr-num="${esc(c.id)}" role="button" tabindex="0"><span class="eg-init">${esc(initC(c))}</span><div class="v9-tx"><b>${esc(nomC(c))}</b><span>Ajouter son numéro</span></div><span class="v9-chev">${CHEV.replace(' class="v9l-chev"', "")}</span></div></div>`).join("")}</div>`);
  }
  window.feuilleSansNumero = feuilleSansNum;
  /* sa fiche s'ouvre déjà sur « Téléphone » (fiche.js, ficheNumero) ; « Enregistrer » ramène ici au lieu de l'Accueil */
  let QR_NUM = null, QR_OK = null, QR_T = 0;
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-a="cli-ok"]');
    if (b && QR_NUM && b.dataset.id === QR_NUM) { QR_OK = QR_NUM; QR_T = Date.now(); } }, true);
  const fcli0 = feuilleCliente;
  feuilleCliente = function (id) {
    if (id && QR_OK === id && Date.now() - QR_T < 15e3) { QR_NUM = QR_OK = null; return window.feuilleSansNumero(); }
    QR_NUM = QR_OK = null; return fcli0.apply(this, arguments); };
  new MutationObserver(() => { if (!E.classList.contains("fe")) QR_NUM = QR_OK = null; }).observe(E, { attributes: true, attributeFilter: ["class"] });

  /* ---------- les demandes ---------- */
  S.demandes = S.demandes || [];
  let absente = 0, enCharge = null;
  async function charge(force) {
    if (!S.user || typeof sb === "undefined" || !sb.from) return;
    if (!force && absente > Date.now()) return;
    if (enCharge) return enCharge;
    return enCharge = (async () => { try {
      const { data, error } = await sb.from("demandes_clientes").select("*").eq("statut", "nouvelle").order("cree_le", { ascending: false }).limit(30);
      if (error) { absente = Date.now() + 5 * 60e3; return; }   /* serveur pas encore à jour : on réessaie dans 5 min */
      const avant = S.demandes.map(d => d.id).join();
      S.demandes = data || [];
      if (S.demandes.map(d => d.id).join() !== avant) majBadge(true);
    } catch (e) {} finally { enCharge = null; } })();
  }
  document.addEventListener("loginail-pret", () => charge(true));
  document.addEventListener("visibilitychange", () => { if (!document.hidden) charge(); });
  setInterval(() => { if (!document.hidden) charge(); }, 60e3);
  setTimeout(() => charge(true), 2500);

  /* 19/12 (Marie, sql/78) : la cliente donne aussi son nom ; les anciennes demandes n'en ont pas */
  const nomDem = d => [d.prenom, d.nom].map(x => String(x || "").trim()).filter(Boolean).join(" ");
  const initDem = d => ((prenom1(d.prenom).charAt(0) || "?") + String(d.nom || "").trim().charAt(0)).toUpperCase();
  /* le chiffre de la cloche : ses nouvelles réservations + les demandes pas encore traitées */
  function majBadge(force) {
    const b = E.querySelector("[data-v-cloche]"); if (!b) return; const n = S.demandes.length;
    if (!force && b.dataset.qr === String(n)) return;
    let bd = b.querySelector(".v-badge");
    if (b.dataset.qrBase == null) b.dataset.qrBase = bd ? (+bd.textContent || 0) : 0;
    const tot = +b.dataset.qrBase + n; b.dataset.qr = n;
    if (!tot) { if (bd) bd.remove(); return; }
    if (!bd) { bd = document.createElement("span"); bd.className = "v-badge"; b.appendChild(bd); }
    bd.textContent = tot; b.setAttribute("aria-label", `Réservations en ligne : ${tot} nouveauté${tot > 1 ? "s" : ""}`);
  }
  /* dans la fenêtre « Réservations en ligne » : les demandes en premier */
  const ligneDem = d => `<div class="v9-r"><div class="v9-av eg-cl qr-d" data-qr-d="${esc(d.id)}" role="button" tabindex="0"><span class="eg-init qr-init">${esc(initDem(d))}</span><div class="v9-tx"><b>${esc(nomDem(d))}<i class="qr-pil">Demande</i></b><span>Voudrait devenir ta cliente · ${ilya(d.cree_le)}</span></div><span class="v9-chev">${CHEV.replace(' class="v9l-chev"', "")}</span></div></div>`;
  function dansCloche() {
    const fc = E.querySelector(".feuille .fc"); if (!fc || !E.classList.contains("fe")) return;
    const h3 = fc.querySelector(":scope>h3"); if (!h3 || h3.textContent.trim() !== "Réservations en ligne") return;
    const L = S.demandes, deja = fc.querySelector(".qr-dem");
    if (deja && deja.dataset.ids === L.map(d => d.id).join()) return;
    if (deja) deja.remove();
    const sous = fc.querySelector(":scope>.sous");
    if (sous) { if (sous.dataset.qrAvant == null) sous.dataset.qrAvant = sous.textContent; const a = sous.dataset.qrAvant;
      sous.textContent = L.length ? `${L.length} demande${L.length > 1 ? "s" : ""}` + (/^\d/.test(a) ? ", " + a : "") : a; }
    if (!L.length) return;
    const vide = fc.querySelector(".blanche.vide"); if (vide) vide.remove();
    (sous || h3).insertAdjacentHTML("afterend", `<div class="v9-liste eg-liste qr-dem" data-ids="${esc(L.map(d => d.id).join())}">${L.map(ligneDem).join("")}</div>`);
  }
  let rafD = 0;
  new MutationObserver(() => { if (rafD) return; rafD = requestAnimationFrame(() => { rafD = 0; try { majBadge(); dansCloche(); } catch (e) { console.error(e); } }); })
    .observe(E, { childList: true, subtree: true });

  /* la fiche d'une demande */
  function feuilleDemande(id) {
    const d = S.demandes.find(x => String(x.id) === String(id)); if (!d) return;
    const t = telLien(d.telephone);
    ouvre(`<h3>${esc(nomDem(d))}</h3><div class="sous">Voudrait devenir ta cliente · ${ilya(d.cree_le)}</div>
<div class="qr-f" data-id="${esc(d.id)}"><div class="qr-num">${esc(d.telephone)}</div>
<div class="qr-duo"><button class="qr-b2" data-href="tel:${esc(t)}">Appeler</button><button class="qr-b2" data-href="sms:${esc(t)}">Message</button></div>
<button class="qr-acc" data-qr="acc">Accepter</button><button class="qr-ref" data-qr="ref">Refuser</button></div>`);
  }
  const fini = (f, html) => { f.innerHTML = html; const s = f.closest(".fc") && f.closest(".fc").querySelector(":scope>.sous"); if (s) s.remove(); };
  async function accepte(b) {
    const f = b.closest(".qr-f"), d = S.demandes.find(x => String(x.id) === f.dataset.id); if (!d || b.disabled) return;
    b.disabled = true; b.textContent = "Un instant…";
    try {
      let c = (S.clientes || []).find(x => n9(x.telephone) && n9(x.telephone) === n9(d.telephone));
      if (!c) { const { data, error } = await sb.from("clientes").insert({ prenom: String(d.prenom).trim(), nom: String(d.nom || "").trim() || null, telephone: d.telephone }).select().single();
        if (error) throw error; c = data; (S.clientes = S.clientes || []).push(data); }
      const { error: e2 } = await sb.from("demandes_clientes").update({ statut: "acceptee", traitee_le: new Date().toISOString() }).eq("id", d.id);
      if (e2) throw e2;
    } catch (e) { console.error(e); b.disabled = false; b.textContent = "Accepter"; return dit("Pas enregistré, réessaie"); }
    S.demandes = S.demandes.filter(x => x !== d); majBadge(true);
    const p = prenom1(d.prenom), sms = smsLien(d.telephone, `Bonjour ${p}, c’est ${salon()} ! C’est d’accord, vous pouvez réserver ici : ${lien()}`);
    fini(f, `<div class="qr-ok">${COCHE}</div><b class="qr-fin">${esc(p)} est dans ta Clientèle</b><p class="qr-p">Elle peut maintenant réserver toute seule sur ton site. Envoie-lui le lien :</p><button class="qr-acc" data-href="${esc(sms)}">Lui écrire</button>`);
    setTimeout(() => ouvreLien(sms), 450);   /* son appli Messages s'ouvre, le texte est déjà écrit */
  }
  async function refuse(b) {
    const f = b.closest(".qr-f"), d = S.demandes.find(x => String(x.id) === f.dataset.id); if (!d || b.disabled) return;
    b.disabled = true;
    const { error } = await sb.from("demandes_clientes").update({ statut: "refusee", traitee_le: new Date().toISOString() }).eq("id", d.id);
    if (error) { b.disabled = false; return dit("Pas enregistré, réessaie"); }
    S.demandes = S.demandes.filter(x => x !== d); majBadge(true);
    const p = prenom1(d.prenom), sms = smsLien(d.telephone, `Bonjour ${p}, c’est ${salon()}. Merci pour votre demande ! Je ne prends pas de nouvelles clientes pour le moment, désolée.`);
    fini(f, `<b class="qr-fin qr-fin-r">Demande refusée</b><p class="qr-p">${esc(p)} n’est pas ajoutée à ta Clientèle. Tu peux lui envoyer un petit mot :</p><button class="qr-b2 qr-seul" data-href="${esc(sms)}">Lui écrire</button>`);
  }
  /* toucher la notification « Nouvelle demande » (suite.js) : l'Accueil, puis la cloche ouverte */
  window.__qrOuvre = async () => { await charge(true); const b = E.querySelector("[data-v-cloche]"); if (b) b.click(); };

  /* ---------- les touchers ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-qr],[data-qr-d],[data-qr-num]"); if (!t) return;
    if (t.hasAttribute("data-qr-d")) { e.stopPropagation(); e.preventDefault(); return feuilleDemande(t.dataset.qrD); }
    if (t.hasAttribute("data-qr-num")) { e.stopPropagation(); e.preventDefault(); const id = t.dataset.qrNum;
      if (typeof window.ficheNumero === "function") { window.ficheNumero(id); QR_NUM = id; } else feuilleCliente(id); return; }
    const k = t.dataset.qr; e.stopPropagation(); e.preventDefault();
    if (k === "regle") { if (t.classList.contains("mr-dep") && t.closest(".mr-off")) return dit("Ouvre d’abord la réservation en ligne"); return window.feuilleQuiReserve(); }
    if (k === "sansnum") return window.feuilleSansNumero();
    if (k === "choix") { const on = t.dataset.k === "miennes"; if (on === seul()) return;
      ecrit(on); t.parentElement.querySelectorAll(".qr-ch").forEach(x => { const o = x === t; x.classList.toggle("on", o); x.setAttribute("aria-checked", String(o)); });
      const n = t.closest(".fc").querySelector(".qr-bas"); if (n) n.innerHTML = bas();
      E.querySelectorAll(".qr-v").forEach(x => x.textContent = resume());
      return dit(on ? "Seulement tes clientes peuvent réserver" : "Tout le monde peut réserver"); }
    if (k === "acc") return accepte(t);
    if (k === "ref") return refuse(t);
  }, true);
  /* la cloche s'ouvre : on relit les demandes (une arrivée pendant qu'elle regardait l'Accueil) */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-v-cloche]")) charge(true).then(() => { try { dansCloche(); } catch (x) {} }); }, true);

  const st = document.createElement("style");
  st.textContent = `#E .qr-liste{margin-top:16px;border-radius:18px;background:#fff;overflow:hidden}
#E .qr-ch{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:12px 16px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .qr-ch + .qr-ch{border-top:1px solid rgba(30,28,27,.07)}
#E .qr-t{flex:1;min-width:0}#E .qr-t b{display:block;font-weight:500;font-size:16px}#E .qr-t small{display:block;font-size:13px;opacity:.6;margin-top:2px;line-height:1.35}
#E .qr-co{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid rgba(28,43,75,.25);display:grid;place-items:center;transition:background-color .2s,border-color .2s}
#E .qr-co svg{opacity:0;transform:scale(.6);transition:opacity .2s,transform .25s cubic-bezier(.2,.8,.2,1)}
#E .qr-ch.on .qr-co{background:var(--n9-nuit,#1C2B4B);border-color:var(--n9-nuit,#1C2B4B)}#E .qr-ch.on .qr-co svg{opacity:1;transform:none}
#E .qr-ch:active{background:rgba(28,43,75,.04)}
#E .qr-note{margin:14px 6px 0;font-size:13.5px;line-height:1.45;color:var(--n9-gris,#6E7A8E)}#E .qr-note b{font-weight:500;color:var(--n9-nuit,#1C2B4B)}
#E .qr-sn-l{margin-top:12px}
#E .feuille .qr-sn-liste .eg-init{width:40px;height:40px;border-radius:50%;background:var(--n9-ciel,#CFE3F7);display:grid;place-items:center;flex:none;font:500 15px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .qr-sn .v9l-chev{flex:none;color:rgba(28,43,75,.35)}
#E .qr-sn .qr-t b{color:var(--n9-nuit,#1C2B4B)}
#E .qr-pil{display:inline-block;margin-left:7px;padding:1px 9px;border-radius:99px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 11px/1.6 Jost,sans-serif;font-style:normal;vertical-align:2px}
#E .feuille .qr-d .qr-init{background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important}
#E .qr-f{text-align:center;padding-top:6px}
#E .qr-num{margin:16px 0 0;background:#fff;border-radius:18px;padding:14px 16px;font-size:17px;letter-spacing:.03em;color:var(--n9-nuit,#1C2B4B)}
#E .qr-duo{display:flex;gap:10px;margin-top:10px}
#E .qr-b2{flex:1;height:48px;border:0;border-radius:24px;background:var(--n9-ciel-p,#E6F1FB);color:var(--n9-nuit,#1C2B4B);font:500 15.5px Jost,sans-serif;cursor:pointer}
#E .qr-acc{display:block;width:100%;height:52px;margin-top:22px;border:0;border-radius:26px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer}
#E .qr-acc:disabled{opacity:.6}
#E .qr-ref{display:block;margin:14px auto 0;padding:8px 16px;border:0;background:none;color:#D93A3F;font:400 15px Jost,sans-serif;cursor:pointer}
#E .qr-b2:active,#E .qr-acc:active{transform:scale(.97)}
#E .qr-ok{width:60px;height:60px;border-radius:50%;background:var(--n9-nuit,#1C2B4B);margin:22px auto 14px;display:grid;place-items:center}#E .qr-ok svg{width:24px;height:18px}
#E .qr-fin{display:block;font:700 20px/1.25 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}#E .qr-fin-r{margin-top:26px}
#E .qr-p{margin:8px 6px 0;font-size:14.5px;line-height:1.45;color:var(--n9-gris,#6E7A8E)}
#E .qr-seul{display:block;width:100%;flex:none;margin-top:20px}
@media (prefers-reduced-motion:reduce){#E .qr-co,#E .qr-co svg{transition:none}}`;
  document.head.appendChild(st);
})();
