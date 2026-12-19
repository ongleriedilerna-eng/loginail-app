/* ===== DEMANDER DES AVIS GOOGLE =====
   06/12 (D227, Marie : « je veux pas des trucs automatisés où il faut payer », puis « Oui, je valide ») : CHAQUE SOIR, remplace le « une fois par mois » de D158.
   Quand le dernier rendez-vous du jour est fini, la ligne « Demande des avis Google, 4 clientes aujourd’hui » passe en tête de « À faire »
   (v9.js). Sa fenêtre liste les clientes de la journée (avec un numéro, jamais sollicitées) ; 19/12 : seulement AUJOURD'HUI
   (avant : + les oubliées des 6 jours d'avant, « 5 clientes depuis jeudi »). « Envoyer » ouvre l'appli Messages de LA PRO avec le texte prêt : c'est elle qui envoie.
   JAMAIS automatique, rien n'est envoyé ni payé par Loginail (l'envoi de tous d'un seul bouton, payant, est refusé : ne pas le reproposer).
   Une cliente déjà sollicitée (date gardée dans ses notes : « av ») n'est plus jamais reproposée ; ce soir-là elle reste en « Envoyé ✓ ».
   19/12 : aussi gardé dans le téléphone par numéro (enregistrement raté, 2e fiche au même numéro : elle ne revient pas non plus).
   « Pas ce soir » (et la croix) cache la ligne jusqu'au lendemain soir. Réglages › Avis Google : interrupteur, lien, texte, « Comment ça marche » et la bulle du SMS.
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
#E .avg-b{flex:none;min-height:40px;padding:0 16px;border:0;border-radius:99px;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:13px;font-weight:500;cursor:pointer;transition:transform .12s}
#E .avg-b:active{transform:scale(.95)}
#E .avg-ok{flex:none;font-size:12.5px;color:var(--gris,#8A847E)}
#E .avg-pied{display:flex;justify-content:center;gap:18px;padding-top:4px}
#E .avg-pied button{border:0;background:none;padding:8px 2px;font:inherit;font-size:13px;color:var(--gris,#8A847E);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
/* 07/12 (Marie : « dans ma fiche Google, "le message", c'est trop petit le carré où on écrit ») : avant, la case faisait 46 px (une ligne) dans Réglages ;
   maintenant elle montre tout le message (au moins 6 lignes) et grandit toute seule quand elle écrit */
html body #E .fc textarea#av-tx{display:block;width:100%;box-sizing:border-box;height:auto;min-height:178px!important;max-height:none;padding:14px 16px!important;resize:none;overflow:hidden;font:400 16px/1.45 Jost,sans-serif!important;border-radius:18px!important}
#E textarea.avg-tx{width:100%;box-sizing:border-box;height:150px;min-height:150px;padding-top:12px;padding-bottom:12px;resize:none;line-height:1.45;font:inherit;font-size:15px}
#E .avg-loi{font-size:12px;line-height:1.45;color:var(--gris,#8A847E);margin:10px 2px 0;text-align:left}
#E .avg>.avg-l:first-child{border-top:0}
#E .avg-l.avg-cache{display:none}
#E .avg-voir{display:block;width:100%;min-height:44px;margin:0;padding:10px 0;border:0;border-top:1px solid rgba(30,28,27,.08);background:none;font:500 14px Jost,sans-serif;color:var(--n9-bleu,var(--v-acc,#2F4C7A));cursor:pointer}
#E .avg-voir:active{opacity:.6}
#E .avg-fait{display:block;text-align:center;margin:14px 0 6px;font:500 17px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .avg-note{font:400 13px/1.45 Jost,sans-serif;color:var(--n9-gris,#6B7590);margin:10px 4px 0}
#E .avg-pas{display:block;margin:2px auto 0;border:0;background:none;font:400 15px Jost,sans-serif;color:var(--n9-gris,#6B7590);cursor:pointer;padding:8px 12px;min-height:44px}
#E .avg-lab{font:500 15px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);margin:18px 4px 8px}
#E .avg-sms{background:#E9E9EB;color:#111;border-radius:20px 20px 20px 6px;padding:11px 14px;font:400 15px/1.4 -apple-system,system-ui,sans-serif;max-width:88%;white-space:pre-line;overflow-wrap:anywhere}
#E .avg-exp{padding:6px 4px 0}
#E .avg-exp p{font:400 15px/1.5 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);margin:0 0 10px}
#E .avg-exp p b{font-weight:500}`;
  document.head.appendChild(st);

  const STAR = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7L12 16.6l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const TEXTE0 = "Bonjour {prénom}, merci pour votre visite ! Si vous avez une minute, votre avis sur Google m’aiderait beaucoup : {lien}";
  /* réduction, cadeau… contre un avis : interdit (Google + loi) */
  const ECHANGE = /r[ée]duc|remise|offert|cadeau|gratuit|promo|bon d.achat|concours|tirage|\d\s*%|€|\beuros?\b/i;
  /* le JOUR (AAAA-MM-JJ, heure du téléphone) : « Pas ce soir » cache jusqu'au lendemain ; « av » = le jour où on lui a demandé */
  const ilya = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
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
  const signature = () => [S.profil && S.profil.prenom, S.profil && S.profil.nom_salon].filter(Boolean).join(", ");   /* « Chloé, Nails by Drimf » (D227 : plus de « · ») */
  const message = c => { const o = lit(), l = lien(); let t = (o.texte || TEXTE0).replace(/\{pr[ée]nom\}/gi, String(c.prenom || "").trim()).replace(/\s+,/, ",");
    t = /\{lien\}/i.test(t) ? t.replace(/\{lien\}/gi, l) : t + (l ? " " + l : "");
    if (!o.texte && signature()) t += "\n" + signature(); return t.trim(); };

  /* ---------- qui proposer : les clientes venues AUJOURD'HUI, avec un numéro, jamais sollicitées ----------
     19/12 (Marie) : plus les « oubliées » des 6 jours d'avant (D227) : une cliente pas envoyée revenait 6 soirs de suite. */
  const N = () => window.__notes;
  const av = c => (N() ? N().lit(c).av : "") || "";
  /* 19/12 (Marie : une cliente à qui on a déjà demandé ne doit JAMAIS revenir) : en plus de « av » dans sa fiche,
     1) le téléphone garde les numéros déjà sollicités (si l'enregistrement a raté, sans réseau, elle ne revient pas, et on le refait) ;
     2) une 2e fiche au même numéro (la même cliente notée deux fois) ne revient pas non plus. */
  const num = t => { const d = tel(t).replace(/^(\+|00)33/, "0"); return d.length >= 6 ? d.slice(-9) : ""; };
  const cleF = () => "loginail-avis-faits-" + ((S.user && S.user.id) || "");
  const faitsLoc = () => { try { const a = JSON.parse(localStorage.getItem(cleF()) || "{}"); return a && typeof a === "object" ? a : {}; } catch (e) { return {}; } };
  const noteFait = (c, j) => { const n = num(c.telephone); if (!n) return; const a = faitsLoc(); if (!a[n]) { a[n] = j; try { localStorage.setItem(cleF(), JSON.stringify(a)); } catch (e) {} } };
  const REPARE = new Set();
  /* un rendez-vous est fini quand son heure de fin est passée, ou quand elle a touché « C'est fini » */
  const fini = (r, n) => r.statut === "fini" || new Date(r.fin) <= n;
  function liste() { const n = new Date(), t0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()), t1 = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), d1 = t0, auj = ilya(n), der = {};
    const ok = r => r && r.statut !== "annule" && r.statut !== "absente";
    /* la journée n’est pas finie tant qu’un rendez-vous d’aujourd’hui (avec une cliente : pas une pause) ne l’est pas */
    const encore = (S.tous || []).concat(S.rdv || []).some(r => ok(r) && r.cliente_id && r.debut && new Date(r.debut) >= t0 && new Date(r.debut) < t1 && !fini(r, n));
    (S.tous || []).forEach(r => { if (!r.cliente_id || !ok(r) || !fini(r, n)) return; const d = new Date(r.debut); if (d < d1 || d >= t1) return;
      const x = der[r.cliente_id] || (der[r.cliente_id] = { d: "", t: "" }); if (r.debut > x.d) { x.d = r.debut; x.t = r.titre || ""; } });
    /* le jour où on a demandé, par numéro : dans les fiches (toutes, doublons compris) + gardé dans le téléphone */
    const deja = faitsLoc(); S.clientes.forEach(c => { const d = av(c), k = num(c.telephone); if (d && k && (!deja[k] || d < deja[k])) deja[k] = d; });
    const quand = c => av(c) || deja[num(c.telephone)] || "";
    /* gardé dans le téléphone mais pas dans sa fiche (enregistrement raté) : on le réécrit une fois */
    S.clientes.forEach(c => { const d = deja[num(c.telephone)]; if (d && !av(c) && der[c.id] && !REPARE.has(c.id) && N()) { REPARE.add(c.id); const o = N().lit(c); o.av = d; N().ecrit(c.id, o).catch(() => {}); } });
    /* jamais sollicitée, ou sollicitée ce soir (elle reste affichée en « Envoyé ✓ ») */
    const cl = S.clientes.filter(c => der[c.id] && tel(c.telephone).length >= 6 && (!quand(c) || quand(c) === auj)).sort((a, b) => der[b.id].d.localeCompare(der[a.id].d));   /* 06/12 : la plus récente en haut */
    const reste = cl.filter(c => !quand(c)), p = reste.length && new Date(der[reste[reste.length - 1].id].d), hier = new Date(+t0 - 864e5);
    const depuis = !p || p >= t0 ? "aujourd’hui" : p >= hier ? "depuis hier" : "depuis " + JOURS[p.getDay()];
    return { cl, reste, der, encore, depuis, auj }; }

  const MAXV = 5;
  const plusBtn = k => k > 0 ? `<button class="avg-voir" data-av="plus">Voir plus (${k})</button>` : "";
  /* la ligne envoyée se replie et s'en va ; une cachée prend sa place ; plus personne : « C'est fait pour ce soir ✓ » */
  function enleveLigne(bx, l) {
    const fin = () => { l.remove(); if (!bx) return;
      const vis = bx.querySelectorAll(".avg-l:not(.avg-cache)").length, cache = [...bx.querySelectorAll(".avg-l.avg-cache")];
      if (vis < MAXV && cache.length && !bx.classList.contains("avg-tout")) { const c = cache[0]; c.classList.remove("avg-cache"); c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); }
      const reste = bx.querySelectorAll(".avg-l.avg-cache").length, v = bx.querySelector(".avg-voir");
      if (v) { if (reste) v.textContent = `Voir plus (${reste})`; else v.remove(); }
      /* 06/12 (Marie : « faut pas qu'il y ait écrit que c'est envoyé, juste qu'il n'y ait plus la cliente ») : plus de « C'est fait pour ce soir ✓ » ;
         la dernière envoyée → la fenêtre se ferme et la ligne « Demande des avis Google » s'en va de l'Accueil */
      if (!bx.querySelector('[data-av="dem"]') && bx.closest(".feuille")) ferme(); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !l.animate) return fin();
    const h = l.getBoundingClientRect().height; l.style.overflow = "hidden";
    l.animate([{ height: h + "px", opacity: 1 }, { height: "0px", opacity: 0, paddingTop: "0px", paddingBottom: "0px" }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" }).onfinish = fin; }
  function carte() { const o = lit(); if (!o.on || o.ferme === ilya() || !S.user || !N() || !S.tous) return "";
    const L = liste(); if (L.encore || !L.reste.length) return "";   /* 06/12 : plus personne à qui demander → rien du tout (avant : « C'est fait pour ce soir ✓ ») */
    const n = L.reste.length, sansLien = !lien();
    /* 06/12 (Marie : « il faut celles qui sont venues, genre max 5 clientes et après "voir plus", et que ça s'enlève quand on a cliqué sur envoyer ») :
       seulement celles à qui on n'a pas encore demandé, les 5 plus récentes ; les autres derrière « Voir plus » ; « Envoyer » touché → la ligne s'en va */
    const ligne = (c, k) => { const x = L.der[c.id];
      return `<div class="avg-l${k >= MAXV ? " avg-cache" : ""}"><div>${esc(nomCli(c))}<small>${esc(x.t || "Rendez-vous")}</small></div><button class="avg-b" data-av="dem" data-id="${esc(c.id)}">Envoyer</button></div>`; };
    /* sans lien de fiche Google : toucher la ligne ouvre directement le réglage (egal-accueil.js), comme avant */
    const corps = (sansLien && n ? `<div class="avg-l"><div>Ajoute d’abord le lien de ta fiche Google<small>On le met dans le message à ta place</small></div><button class="avg-b" data-av="reg">Ajouter</button></div>` : L.reste.map(ligne).join("") + plusBtn(n - MAXV)) + `<p class="avg-note">Tes Messages s’ouvrent avec le texte prêt : tu n’as plus qu’à l’envoyer.</p>`
      + (n ? `<button class="avg-pas" data-av="ferme">Pas ce soir</button>` : `<span class="avg-fait">C’est fait pour ce soir ✓</span>`);
    return `<div class="avg"><div class="avg-h"><span class="avg-e">${STAR}</span><div><b>Demande des avis Google</b><small>${n ? n + " fiche" + (n > 1 ? "s" : "") + " " + L.depuis : "C’est fait pour ce soir ✓"}</small></div><button class="avg-x" data-av="ferme" aria-label="Pas ce soir">×</button></div>${corps}</div>`; }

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
    const bloc = `<div class="k">Avis Google</div><div class="liste"><div class="ligne"><div class="t">Demander des avis<span>${o.on ? "Chaque soir, après ta dernière cliente" : "Désactivé"}</span></div><button class="sw${o.on ? " on" : ""}" data-av="on" aria-label="Demander des avis"></button></div>
      <div class="ligne" data-av="reg"><div class="t">Mon message et ma fiche Google<span>${lien() ? (o.lien ? "Lien collé par toi" : "Ta fiche Google est trouvée ✓") : "Ajoute le lien de ta fiche Google"}</span></div><span class="fl">›</span></div></div>
      <div class="avg-exp"><div class="avg-lab">Comment ça marche</div>
      <p>Le soir, quand ta dernière cliente est partie, ton Accueil te montre les clientes de ta journée.</p>
      <p>Tu appuies sur <b>Envoyer</b> à côté de son nom : tes Messages s’ouvrent avec le texte prêt et le lien de ta fiche Google. Tu n’as plus qu’à l’envoyer.</p>
      <p>Le SMS part de ton téléphone : c’est gratuit.</p>
      <p>Une cliente ne reçoit cette demande qu’une seule fois.</p>
      <div class="avg-lab">Ce que reçoit ta cliente</div><div class="avg-sms">${esc(message({ prenom: "Clara" }))}</div></div>`;
    const h = re0(); return h.includes(repere) ? h.replace(repere, bloc + repere) : h + bloc; };
  function feuille() { const o = lit(), auto = !o.lien && S.profil && S.profil.place_id;
    ouvre(`<h3>Avis Google</h3><div class="sous">Le message s’ouvre dans tes Messages : c’est toi qui l’envoies.</div>
      <div class="lab2">Le lien de ma fiche Google</div><input class="champ" id="av-lien" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${auto ? "Trouvé tout seul ✓" : "https://g.page/r/…/review"}" value="${esc(o.lien)}">${auto ? `<div class="sous" style="text-align:left">Ta fiche Google est trouvée : ne colle un lien que pour la changer.</div>` : `<div class="sous" style="text-align:left">Sur Google, ouvre ta fiche › « Demander des avis » › copie le lien.</div>`}
      <div class="lab2">Le message</div><textarea class="champ av-tx" id="av-tx" maxlength="400">${esc(o.texte || TEXTE0)}</textarea>
      <div class="sous" style="text-align:left">{prénom} = le prénom de ta cliente · {lien} = ta fiche Google${o.texte ? "" : " · ton prénom et ton salon s’ajoutent à la fin"}</div>
      <p class="avg-loi">Google et la loi interdisent d’offrir une réduction ou un cadeau contre un avis : ton message ne doit rien promettre en échange.</p>
      <button class="btn" data-av="ok" style="margin-top:14px">Enregistrer</button>${o.texte ? `<button class="lien-t" data-av="def">Remettre le message de départ</button>` : ""}`); }

  /* 07/12 : la case du message grandit avec le texte (on voit toujours tout, sans faire défiler dedans) */
  const grandit = x => { if (!x || !x.isConnected) return; x.style.height = "auto"; x.style.height = Math.max(178, x.scrollHeight + 2) + "px"; };
  document.addEventListener("input", e => { if (e.target && e.target.id === "av-tx") grandit(e.target); }, true);
  if (typeof E !== "undefined" && E) new MutationObserver(() => { const x = E.querySelector(".fc #av-tx"); if (x && !x.dataset.gr) { x.dataset.gr = "1"; requestAnimationFrame(() => grandit(x)); } }).observe(E, { childList: true, subtree: true });
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-av]"); if (!b) return;
    e.stopPropagation(); e.preventDefault(); const k = b.dataset.av;
    if (k === "dem") { const c = S.clientes.find(x => x.id === b.dataset.id); if (!c || !N()) return; const t = tel(c.telephone); if (!t) return dit("Pas de numéro dans la fiche");
      if (!lien()) return feuille();
      const url = `sms:${t}&body=${encodeURIComponent(message(c))}`, o = N().lit(c); o.av = ilya(); noteFait(c, o.av);
      /* la ligne devient « Envoyé ✓ » sans fermer la fenêtre ; la dernière : « C'est fait pour ce soir ✓ » */
      const bx = b.closest(".avg"), l = b.closest(".avg-l"); b.disabled = true; REDESSINE = true;
      if (l) enleveLigne(bx, l);
      N().ecrit(c.id, o).then(ok => { if (ok && S.onglet === "acc" && !E.classList.contains("fe")) { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; } });
      location.href = url; }
    else if (k === "plus") { const bx = b.closest(".avg"); if (bx) { bx.classList.add("avg-tout"); bx.querySelectorAll(".avg-l.avg-cache").forEach(l => { l.classList.remove("avg-cache"); l.animate([{ opacity: 0, transform: "translateY(-4px)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out" }); }); } b.remove(); }
    else if (k === "ferme") { ecrit({ ferme: ilya() }); if (b.closest(".feuille")) ferme(); rendu(); dit("À demain soir ✓"); }
    else if (k === "on") { const o = ecrit({ on: !lit().on }); b.classList.toggle("on", o.on); rendu(); }
    else if (k === "reg") feuille();
    else if (k === "def") { ecrit({ texte: "" }); feuille(); }
    else if (k === "ok") { const l = ($("#av-lien", E).value || "").trim(), t = ($("#av-tx", E).value || "").trim();
      if (l && !/^https:\/\/\S+\.\S+/.test(l)) return dit("Colle un lien qui commence par https://");
      if (ECHANGE.test(t)) return dit("Pas de réduction ni de cadeau contre un avis : c’est interdit");
      ferme(); ecrit({ lien: l, texte: t === TEXTE0 ? "" : t }, "C’est enregistré ✓"); rendu(); }
  }, true);
  /* la fenêtre refermée après un « Envoyer » : l'Accueil se redessine (sous-titre à jour, « C'est fait pour ce soir ✓ ») */
  let REDESSINE = false;
  new MutationObserver(() => { if (!REDESSINE || E.classList.contains("fe")) return; REDESSINE = false;
    if (S.onglet === "acc") { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; } }).observe(E, { attributes: true, attributeFilter: ["class"] });
})();
