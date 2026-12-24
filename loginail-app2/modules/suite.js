/* ===== 12/11 (Marie) La suite de l'appli : K l'accueil (ma journée, mes trous libres) · J « À relancer » (+ mon message, dans les Réglages) ·
   I mon bilan · H reprendre rendez-vous après « C'est fini » · G poser des congés · faire glisser un rendez-vous dans l'agenda. =====
   S.tous = tous les rendez-vous du salon (chargé par chargeVisites dans app2.js). */
(function () {
  const st = document.createElement("style");
  st.textContent = `.su-t3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 0;text-align:left}.su-t3 div{background:#fff;border-radius:16px;padding:11px 12px}.su-t3 small{display:block;font-size:9.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--v-doux,#8A847E);margin-bottom:4px}.su-t3 b{font-size:17px;font-weight:500}.su-t3 b em{font-style:normal;font-size:12px;font-weight:400;color:var(--v-doux,#8A847E)}
.su-carte{background:#fff;border-radius:20px;padding:4px 16px;text-align:left}.su-lg{display:flex;align-items:center;gap:10px;padding:12px 0;border-bottom:1px solid rgba(30,28,27,.08);font-size:14px}.su-lg:last-child{border-bottom:0}.su-lg>div{flex:1;min-width:0}.su-lg>div span{display:block;font-size:12px;color:var(--v-doux,#8A847E);margin-top:2px}
.su-b{flex:none;border:0;background:none;padding:8px 0 8px 8px;font:inherit;font-size:13px;font-weight:500;color:var(--v-fonce,#1E1C1B);white-space:nowrap}
.su-puces{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 0}.su-puces button{border:0;border-radius:999px;background:#fff;padding:10px 14px;font:inherit;font-size:13px;color:var(--v-fonce,#1E1C1B)}.su-puces button.on{background:var(--v-acc,#B5475E);color:#fff}
/* 23/11 (Marie) : « Bloquer » = 6 choix, 3 et 3 */.su-puces.bl-3x3{display:grid;grid-template-columns:repeat(3,1fr)}.su-puces.bl-3x3 button{padding:10px 4px;white-space:nowrap}.su-puces.bl-3x3 .bl-tj{grid-column:1/-1}#E .feuille h3.bl-t{padding:0 38px}
/* 20/12 (D368, Marie : « Oui, je la garde ») : « Mon bilan » dessiné exactement comme « Ma caisse » : le grand chiffre dans le bloc bleu nuit (.noire.cs-noire, .cs-tot),
   les carrés blancs comme ceux de Ma caisse (caisse-carres.js : coins 20 px, libellé gris 13 px, chiffre 22 px 600). Avant : carte blanche, chiffre en Jost fin, petites majuscules. */
.su-net{background:none;padding:0;border-radius:0}.su-net .cs-noire{text-align:center;margin-top:14px}
html body #E .fc .cs-noire .cs-lab{display:block}html body #E .fc .cs-noire .cs-lab.p{font-size:13.5px;margin-top:2px}
.su-b2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;text-align:left}html body #E .su-b2 div{background:#fff;border:0;border-radius:20px;padding:14px 14px 13px;box-shadow:0 1px 2px rgba(28,43,75,.06)}
html body #E .su-b2 small{display:block;font-size:13px;font-weight:400;letter-spacing:normal;text-transform:none;line-height:1.2;color:var(--gris,#6E7A8E);margin-bottom:6px}html body #E .su-b2 b{display:block;font-size:22px;font-weight:600;letter-spacing:-.01em;line-height:1.1;white-space:nowrap;color:var(--v-fonce,#1C2B4B)}
.su-rel{display:flex;align-items:center;justify-content:space-between;width:100%;margin-top:10px;border:0;border-radius:18px;background:#fff;padding:14px 16px;font:inherit;font-size:14px;text-align:left;color:var(--v-fonce,#1E1C1B)}.su-rel span{font-size:12px;color:var(--v-doux,#8A847E);display:block;margin-top:2px}
.su-champ{width:100%;min-width:0;box-sizing:border-box;-webkit-appearance:none;appearance:none;display:block;font-size:16px}

/* 17/12 (Marie) : « C'est fini » repensée avec la fiche : le fil de la fenêtre se range par ordre, le reste suit */
#E .fc.fn{display:flex;flex-direction:column}
#E .fc.fn>*{order:5}
#E .fc.fn>h3{order:0}#E .fc.fn>.sous{order:1}
#E .fc.fn .fn-rdv{order:2}#E .fc.fn .fn-act{order:3}#E .fc.fn .fn-fid{order:4}#E .fc.fn>.ph-bloc{order:6;margin-top:10px}#E .fc.fn>.ph-carte{display:none}#E .fc.fn>[data-su="rep-fin"]{order:9;margin-top:12px}
#E .fc.fn>.fe-x{order:-1}
#E .fc.fn .fn-fid .l1 b{font-weight:500}
.fn-fid-b{all:unset;cursor:pointer;font:500 14px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap}

#E .fc.fn .fp-car{margin:0 -16px;padding:0 16px}
#E .fc.fn .fp-car>.fi-noire{padding:16px 18px 16px}
#E .fc.fn .fn-rdv .fi-jour{font-size:25px}
#E .fc.fn .fn-act{display:flex;flex-direction:column;gap:8px;margin-top:10px}
#E .fc.fn .fn-row{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:18px;background:#fff;padding:12px 14px;font:inherit;font-size:16px;color:var(--n9-nuit,#1C2B4B);text-align:left;position:relative}
#E .fc.fn .fn-row .tx{flex:1;min-width:0}#E .fc.fn .fn-row i{font-style:normal;font-size:20px;opacity:.3}#E .fc.fn .fn-row:active{background:#F3F6FA}
/* petits iPhone : tout se resserre pour que la fenêtre tienne sans défiler */
@media (max-height:780px){
#E .fc.fn .fp-car>.fi-noire{padding:12px 16px 12px}
#E .fc.fn .fn-rdv .fi-jour{font-size:20px}html.v9 body #E .feuille:has(.fc.fn){padding-bottom:calc(env(safe-area-inset-bottom,0px) + 24px)!important}
#E .fc.fn .fn-act{margin-top:6px;gap:6px}#E .fc.fn .fn-row{padding:7px 12px}#E .fc.fn .fn-row .v9m-ic{width:28px;height:28px}
#E .fc.fn .fp-pts{margin:8px 0 0}
#E .fc.fn .v9-fid{padding:11px 14px;margin:6px 0 0}#E .fc.fn .v9-fid .pts{margin:10px 0 8px}
#E .fc.fn>.ph-bloc{margin-top:6px;padding:9px 12px}
#E .fc.fn>[data-su="rep-fin"]{margin-top:8px}
}

.pap .pr.su-tient{z-index:9;box-shadow:0 14px 28px -10px rgba(0,0,0,.45)!important;opacity:.95;transition:none}`;
  document.head.appendChild(st);
  const tel = t => String(t || "").replace(/[^\d+]/g, ""), p2 = n => String(n).padStart(2, "0"), hh = d => d.getHours() + "h" + p2(d.getMinutes());
  const tous = () => S.tous || [], bon = r => r.cliente_id && r.statut !== "annule";
  const brou = () => { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (e) { return {}; } };
  /* les heures d'ouverture du jour (celles de son site, sinon 9h–18h) */
  const ouvert = d => { const h0 = (brou().horaires || [])[(d.getDay() + 6) % 7], h = h0 && window.PS ? PS.h(h0, d) : h0 /* 14/12 pause souple */, m = t => +t.slice(0, 2) * 60 + +t.slice(3, 5); return h === null ? null : h && h.d && h.f ? [m(h.d), m(h.f)].concat(h.pd && h.pf ? [m(h.pd), m(h.pf)] : []) : [9 * 60, 18 * 60]; };
  const prisLe0 = (d, sauf) => prisLe(d, sauf);
  const prisLe = (d, sauf) => S.rdv.concat(tous()).filter((r, i, l) => r.id !== sauf && r.statut !== "annule" && memeJour(new Date(r.debut), d) && l.findIndex(x => x.id === r.id) === i);
  const libre = (deb, fin, sauf) => !prisLe(deb, sauf).some(r => !(!r.cliente_id && /^🔒 Complet/.test(r.titre || "")) && new Date(r.debut) < fin && new Date(r.fin) > deb);

  /* ---------- K · l'accueil : ma journée, mes trous libres ---------- */
  const acc0 = VUES.acc;
  VUES.acc = () => { let h = acc0(); const now = new Date(), auj = S.rdv.filter(r => memeJour(new Date(r.debut), now) && bon(r)).sort((a, b) => a.debut.localeCompare(b.debut)), o = ouvert(now);
    let bloc = "";
    { const pas = [["Ajouter mes prestations et mes prix", prestasDispo().length > 0, 'data-a="prestas"'], ["Créer mon site", !!S.site, 'data-go="si"'], ["Ajouter ma première cliente", S.clientes.length > 0, 'data-a="cli-nouv"'], ["Noter mon premier rendez-vous", tous().some(r => r.cliente_id) || S.rdv.some(r => r.cliente_id), 'data-a="nouveau"']], fait = pas.filter(x => x[1]).length;
      if (fait < pas.length) bloc += `<div class="k">Pour bien démarrer · ${fait} sur ${pas.length}</div><div class="su-carte">${pas.map(x => `<div class="su-lg" ${x[1] ? "" : x[2]} style="${x[1] ? "opacity:.45" : "cursor:pointer"}"><span style="flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;${x[1] ? "background:var(--v-acc,#B5475E);color:#fff" : "border:1.5px solid rgba(30,28,27,.3)"}">${x[1] ? "✓" : ""}</span><div>${x[0]}</div>${x[1] ? "" : '<span style="opacity:.5">›</span>'}</div>`).join("")}</div>`; }
    if (auj.length) { const tot = auj.filter(r => r.statut !== "absente").reduce((s, r) => s + (+r.prix || 0), 0), fin = new Date(Math.max(...auj.map(r => +new Date(r.fin))));
      bloc += `<div class="su-t3"><div><small>Aujourd’hui</small><b>${auj.length} <em>rdv</em></b></div><div><small>Prévu</small><b>${Math.round(tot)} <em>€</em></b></div><div><small>Fini à</small><b>${hh(fin)}</b></div></div>`; }
    if (o) { const mn = now.getHours() * 60 + now.getMinutes(), trous = []; let c = Math.max(o[0], Math.ceil(mn / 15) * 15);
      prisLe(now).map(r => [new Date(r.debut), new Date(r.fin)]).map(x => [x[0].getHours() * 60 + x[0].getMinutes(), x[1].getHours() * 60 + x[1].getMinutes()]).concat(o.length > 2 ? [[o[2], o[3]]] : []).sort((a, b) => a[0] - b[0]).forEach(x => { if (x[0] - c >= 30) trous.push([c, x[0]]); c = Math.max(c, x[1]); });
      if (o[1] - c >= 30) trous.push([c, o[1]]);
      const f = m => Math.floor(m / 60) + "h" + p2(m % 60), du = m => m >= 60 ? Math.floor(m / 60) + " h" + (m % 60 ? " " + p2(m % 60) : "") : m + " min";
      if (trous.length) bloc += `<div class="k">Encore libre aujourd’hui</div><div class="su-carte">${trous.slice(0, 4).map(t => `<div class="su-lg"><div>${f(t[0])} – ${f(t[1])}<span>${du(t[1] - t[0])}</span></div><button class="su-b" data-su="libre" data-m="${t[0]}">+ Rendez-vous</button></div>`).join("")}</div>`; }
    const rep = '<div class="k">Aujourd’hui'; return bloc && h.includes(rep) ? h.replace(rep, bloc + rep) : h + bloc; };

  /* ---------- J · à relancer ---------- */
  const MSG0 = "Bonjour {prénom}, ça fait un moment ! Envie de refaire vos ongles ? {lien}À très vite, {salon}";
  const litMsg = () => { try { return localStorage.getItem("loginail-msg-relance") || (S.site && S.site.donnees && S.site.donnees.msgRelance) || MSG0; } catch (e) { return MSG0; } };
  const lien = () => S.site && S.site.en_ligne && S.site.slug ? lienDuSite(S.site) : "";
  const texte = c => litMsg().replace(/\{prénom\}/g, c.prenom || "").replace(/\{salon\}/g, S.profil.nom_salon || S.profil.prenom || "").replace(/\{lien\}/g, lien() ? "Vous pouvez réserver ici : " + lien() + " " : "").replace(/\s+/g, " ").trim();
  const SEM = 6, aRelancer = () => { const V = S.vis || {}, lim = Date.now() - SEM * 7 * 864e5; return S.clientes.filter(c => { const v = V[c.id]; return v && v.n && !v.proch && v.der && +new Date(v.der) < lim; }).sort((a, b) => V[a.id].der.localeCompare(V[b.id].der)); };
  const depuis = d => { const s = Math.round((Date.now() - +new Date(d)) / (7 * 864e5)); return s >= 9 ? Math.round(s / 4.345) + " mois" : s + " semaines"; };
  const cl0 = VUES.cl;
  VUES.cl = () => { const h = cl0(), l = aRelancer(), rep = "Ajouter une fiche</button>"; if (!l.length || !h.includes(rep) || S.cherche.trim()) return h;
    return h.replace(rep, rep + `<button class="su-rel" data-su="relance"><div>À relancer<span>${l.length} fiche${l.length > 1 ? "s" : ""} sans visite depuis ${SEM} semaines</span></div><span style="font-size:16px;margin:0">›</span></button>`); };
  const feuilleRelance = () => { const l = aRelancer(), V = S.vis || {};
    ouvre(`<h3>À relancer</h3><div class="sous">Sans visite depuis ${SEM} semaines, et sans rendez-vous prévu. « Lui écrire » ouvre tes Messages avec un texte tout prêt.</div>
      <div class="su-carte" style="margin-top:14px">${l.length ? l.map(c => `<div class="su-lg"><div data-cli="${c.id}">${esc(nomCli(c))}<span>Sans visite depuis ${depuis(V[c.id].der)}</span></div>${c.telephone ? `<button class="su-b" data-href="sms:${tel(c.telephone)}?&body=${encodeURIComponent(texte(c))}">Lui écrire</button>` : `<span style="font-size:12px;color:var(--v-doux,#8A847E)">Pas de numéro</span>`}</div>`).join("") : `<div class="su-lg"><div>Personne à relancer<span>Tout le monde est revenu ou a un rendez-vous.</span></div></div>`}</div>
      <button class="su-rel" data-su="msg" style="background:none;padding:14px 2px"><div>Changer mon message<span>Le texte envoyé quand tu touches « Lui écrire »</span></div><span style="font-size:16px;margin:0">›</span></button>`); };
  const feuilleMsg = () => ouvre(`<h3>Mon message de relance</h3><div class="sous">{prénom} devient le prénom de la cliente, {salon} le nom de ton salon, {lien} l’adresse de ton site.</div>
    <textarea class="msg" id="su-msg" style="height:150px;margin-top:12px">${esc(litMsg())}</textarea><button class="btn" data-su="msg-ok" style="margin-top:12px">Enregistrer</button><button class="lien-t" data-su="msg-def">Remettre le message d’origine</button>`);

  /* ---------- I · mon bilan ---------- */
  const feuilleBilan = () => { const now = new Date(), m0 = new Date(now.getFullYear(), now.getMonth(), 1), m1 = new Date(now.getFullYear(), now.getMonth() + 1, 1), p0 = new Date(now.getFullYear(), now.getMonth() - 1, 1), l0 = lundiDe(now), l1 = plusJours(l0, 7);
    const entre = (a, b) => tous().filter(r => bon(r) && new Date(r.debut) >= a && new Date(r.debut) < b), fait = l => l.filter(r => r.statut !== "absente" && new Date(r.fin) <= now), som = l => Math.round(l.reduce((s, r) => s + (+r.prix || 0), 0));
    const mois = entre(m0, m1), av = (typeof avantEntre === "function" ? avantEntre(m0, m1) : 0), gm = som(fait(mois)) + Math.round(av), gp = som(fait(entre(p0, m0))) + Math.round((typeof avantEntre === "function" ? avantEntre(p0, m0) : 0)), d = gm - gp;   /* D241 : + « Déjà encaissé avant Loginail » */
    ouvre(`<h3>Mon bilan</h3><div class="sous" style="text-transform:capitalize">${MOIS[now.getMonth()]} ${now.getFullYear()}</div>
      <div class="su-carte su-net"><div class="noire cs-noire"><small class="cs-lab">Gagné ce mois-ci</small><div class="cs-tot">${gm} €</div><small class="cs-lab p" data-su-pt>${fait(mois).length} rendez-vous faits ce mois-ci${av ? ", et " + Math.round(av) + " € avant Loginail" : ""}</small>${gp ? `<small class="cs-lab p" data-su-pt>${Math.abs(d)} € de ${d >= 0 ? "plus" : "moins"} que le mois dernier</small>` : ""}</div></div>
      <div class="su-b2"><div><small>Cette semaine</small><b>${som(fait(entre(l0, l1)))} €</b></div><div><small>Encore prévu ce mois</small><b>${som(mois.filter(r => new Date(r.fin) > now && r.statut === "prevu"))} €</b></div>
        <div><small>Nouvelles fiches</small><b>${S.clientes.filter(c => c.cree_le && new Date(c.cree_le) >= m0).length}</b></div><div><small>Absences</small><b>${mois.filter(r => r.statut === "absente").length}</b></div>
        <div><small>Réservé en ligne</small><b>${mois.filter(r => r.source === "en_ligne").length}</b></div><div><small>À relancer</small><b>${aRelancer().length}</b></div></div>
      <div class="sous" style="margin-top:12px;font-size:12px">Compté d’après les prix de tes rendez-vous passés (sans les annulés ni les absentes).</div>`); };
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(), rep = '<div class="k">Ma caisse</div>', L = (t, s, a) => `<div class="ligne" data-su="${a}"><div class="t">${t}<span>${s}</span></div><span class="fl">›</span></div>`;
    const bloc = `<div class="k">Mon activité</div><div class="liste">${L("Mon bilan", "Ce que j’ai gagné ce mois-ci", "bilan")}${L("Mon message de relance", "Pour les fiches sans visite", "msg")}</div>`;
    return h.includes(rep) ? h.replace(rep, bloc + rep) : h + bloc; };

  /* ---------- H · reprendre rendez-vous après « C'est fini » ---------- */
  let REP = null;
  const creneaux = (r, sem) => { const d0 = new Date(r.debut), dur = new Date(r.fin) - d0, out = [];
    for (let j = 0; j < 6 && out.length < 3; j++) { const jour = plusJours(d0, sem * 7 + j), o = ouvert(jour); if (!o) continue;
      const base = d0.getHours() * 60 + d0.getMinutes(), essais = j ? [base, o[0], base - 60, base + 60] : [base, base - 30, base + 30, base - 60, base + 60, o[0]];
      for (const m of essais) { if (out.length >= 3) break; if (m < o[0] || m + dur / 60000 > o[1]) continue; const deb = new Date(jour); deb.setHours(0, m, 0, 0); const fin = new Date(+deb + dur);
        if (libre(deb, fin) && !out.some(x => +x === +deb)) out.push(deb); } }
    return out; };
  /* 10/12 (Marie : « quand j'appuie sur C'est fini, je veux que là aussi, en dessous des prochains rdv, il y ait "Prendre le suivant" ») :
     le même bouton que sur la fiche cliente (modules/le-suivant.js) : la fenêtre « Nouveau rendez-vous » s'ouvre déjà remplie, après son DERNIER rendez-vous prévu */
  const suivantFini = r => { const c = window.__suivantFiche && (S.clientes || []).find(x => x.id === r.cliente_id); if (!c) return "";
    const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(x => { if (x && x.cliente_id === r.cliente_id) m.set(x.id, x); });
    return window.__suivantFiche(c, [...m.values()]); };
  /* 10/12 (Marie : « où est prendre le suivant là ? ») : aussi quand elle n'a encore rien de prévu, au-dessus de « Plus tard » */
  const suivantRien = r => { const c = window.__suivantApres && (S.clientes || []).find(x => x.id === r.cliente_id); if (!c) return "";
    const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(x => { if (x && x.cliente_id === r.cliente_id) m.set(x.id, x); });
    return window.__suivantApres(c, r, [...m.values()]); };
  /* 10/12 soir (Marie : « je veux pas avoir à bouger l'écran ») : la fenêtre tient toujours dans l'écran, boutons compris.
     Si ses prochains rendez-vous ne rentrent pas (petit iPhone, photo de la pose ajoutée), c'est leur liste qui rétrécit et défile à l'intérieur. */
  const ajuste = () => { const f = E.querySelector(".feuille"), L = f && f.querySelector(".su-liste"); if (!L) return;
    L.style.maxHeight = ""; const trop = f.scrollHeight - f.clientHeight;
    if (trop > 0) Object.assign(L.style, { maxHeight: Math.max(96, L.offsetHeight - trop) + "px", overflowY: "auto", overscrollBehavior: "contain" }); };
  const colle = () => { requestAnimationFrame(() => requestAnimationFrame(ajuste)); setTimeout(ajuste, 500); setTimeout(ajuste, 1500); };

  /* 17/12 : morceaux communs de la fenêtre « C'est fini » repensée */
  const fnC = () => (S.clientes || []).find(x => x.id === REP.r.cliente_id);
  const fnJour = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : ""}`;
  const fnPresta = x => (x.prestations && x.prestations.nom) || x.titre || "";
  const fnFid = c => { if (!(window.__fid && __fid.on())) return ""; const e = __fid.etat(c), n = e.f.n, reste = n - e.fait, cad = String(e.f.cadeau || "").replace(/^[−-]\s?/, "moins ");
    const bt = c.telephone ? `data-ph="carte" data-cli="${c.id}"` : "";
    return `<div class="fn-fid"><div class="v9-fid"><div class="l1"><b>${e.fait} visite${e.fait > 1 ? "s" : ""} sur ${n}</b><span>${cad ? cad + " à la " + n + "e" : ""}</span></div><div class="pts" style="--c:${n > 10 ? Math.ceil(n / 2) : n}">${Array.from({ length: n - 1 }, (_, i) => `<i class="${i < e.fait ? "ok" : ""}"></i>`).join("")}${FN_GIFT}</div><div class="l2"><span>${reste > 0 ? "Encore " + reste + " visite" + (reste > 1 ? "s" : "") : "Son cadeau l’attend"}</span>${c.telephone ? `<button class="fn-fid-b" ${bt}>Lui envoyer sa carte</button>` : ""}</div></div></div>`; };
  const FN_GIFT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="8.5" width="17" height="11" rx="2"/><path d="M12 8.5v11M3.5 12.5h17M12 8.5c-1-3.5-5-3.5-4.5-1s3.5 1 4.5 1zm0 0c1-3.5 5-3.5 4.5-1s-3.5 1-4.5 1z"/></svg>';
  const fnPose = () => setTimeout(() => { const f = E.querySelector(".fc"); if (f && E.querySelector(".fc .su-liste, .fc .fn-rdv")) f.classList.add("fn"); }, 0);

  const feuilleReprendre = () => { const r = REP.r;
    /* 14/11 (Marie) : elle a déjà ses prochains rendez-vous ? on ne lui demande rien, on les affiche */
    const fut = (S.tous || S.rdv || []).filter(x => x.cliente_id && x.cliente_id === r.cliente_id && x.id !== r.id && x.statut === "prevu" && new Date(x.debut) > new Date()).sort((a, b) => a.debut.localeCompare(b.debut));
    if (fut.length) return void ouvre(`<h3>C’est fini ✓</h3><div class="sous">${esc(nomRdv(r))}${titreRdv(r) ? " · " + esc(titreRdv(r)) : ""}</div>
      <div class="fn-rdv">${Math.min(3, fut.length) > 1 ? `<div class="fp-car">${fut.slice(0, 3).map((x, i) => { const d = new Date(x.debut), reste = Math.min(3, fut.length) - 1 - i; return `<div class="fi-noire">${reste > 0 ? `<button class="fp-plus" data-fp-va="${i + 1}" aria-label="Voir le rendez-vous d’après">+${reste}</button>` : ""}<small>${i ? "Ensuite" : "Prochain rendez-vous"}</small><b class="fi-jour">${fnJour(d)}</b><span class="fi-h">à ${hh(d)}${fnPresta(x) ? " · " + esc(fnPresta(x)) : ""}</span></div>`; }).join("")}</div><div class="fp-pts" aria-hidden="true">${fut.slice(0, 3).map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("")}</div>` : `${fut.slice(0, 3).map((x, i) => { const d = new Date(x.debut), reste = Math.min(3, fut.length) - 1 - i; return `<div class="fi-noire">${reste > 0 ? `<button class="fp-plus" data-fp-va="${i + 1}" aria-label="Voir le rendez-vous d’après">+${reste}</button>` : ""}<small>${i ? "Ensuite" : "Prochain rendez-vous"}</small><b class="fi-jour">${fnJour(d)}</b><span class="fi-h">à ${hh(d)}${fnPresta(x) ? " · " + esc(fnPresta(x)) : ""}</span></div>`; }).join("")}`}${fut.length > 3 ? `<div class="sous" style="margin:8px 4px 0;font-size:12.5px">et ${fut.length - 3} autre${fut.length > 4 ? "s" : ""} déjà pris</div>` : ""}</div><div class="fn-act"><button class="fn-row" data-su="autre"><span class="v9m-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M12 12.5v5M9.5 15h5"/></svg></span><span class="tx">Prendre un autre rendez-vous</span><i>›</i></button><button class="fn-row" data-su="envoi"><span class="v9m-ic"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4c4.6 0 8.2 3 8.2 6.8s-3.6 6.8-8.2 6.8c-.9 0-1.8-.1-2.6-.4-1.1.8-2.5 1.4-4.2 1.6.7-.8 1.2-1.7 1.4-2.7C4.8 14.4 3.8 12.7 3.8 10.8 3.8 7 7.4 4 12 4z"/></svg></span><span class="tx">Lui envoyer ${fut.length > 1 ? "ses <b style=\"font-weight:500;white-space:nowrap\">rendez-vous</b>" : "son <b style=\"font-weight:500;white-space:nowrap\">rendez-vous</b>"}</span><i>›</i></button></div>${fnFid(fnC())}<button class="btn" data-su="rep-fin">Parfait</button>`), fnPose(), colle();
    /* 10/12 soir (Marie : « je veux pas avoir à bouger l'écran avec Plus tard ou Suivant ; déjà les semaines ça sert à quoi ? ») :
       plus de 2/3/4 sem. ni de 3 créneaux (en double avec « Prendre le suivant », qui ouvre les carrés et choisit déjà d'après son rythme) :
       tout tient dans l'écran, sans faire défiler */
    ouvre(`<h3>Son prochain <span style="white-space:nowrap">rendez-vous&nbsp;?</span></h3><div class="sous">${esc(nomRdv(r))}${titreRdv(r) ? " · " + esc(titreRdv(r)) : ""}</div>
      ${suivantRien(r)}<button class="btn clair" data-su="plustard" style="margin-top:10px">Plus tard</button>`); };

  /* ---------- G · poser des congés ---------- */
  let CG = { vue: "jour", moment: "jour", sel: new Set() };
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  /* 07/12 (Marie) : fermer un jour, une semaine ou un mois, le matin ou l'après-midi. Le matin = jusqu'à 13 h, l'après-midi = dès 13 h.
     Le bloc s'appelle « Fermé » : le site le voit comme pris (moments_pris), rien à changer côté serveur.
     07/12 soir (Marie, vidéo de la réglette « Durée » : « en cliquant sur Semaine ça affiche la semaine, on clique sur les jours qu'on veut en off,
     et le mois aussi ; on peut glisser sur les chiffres ») :
       Jour = Du / Au ; Semaine = les 7 jours ; Mois = le calendrier du mois. On touche un jour pour le choisir (ou l'enlever),
       ou on glisse le doigt sur les chiffres : les jours choisis se rejoignent en une pilule qui s'étire, comme la réglette.
     CG.sel = les jours choisis (AAAA-MM-JJ) ; c'est la même liste dans les 3 vues. Les jours passés et ceux où elle ne travaille jamais ne se choisissent pas. */
  const CG_MID = 13, horCG = d => ((S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || [])[(d.getDay() + 6) % 7];
  const auj0 = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  const okCG = x => x >= auj0() && horCG(x) !== null;
  /* Du / Au → les jours choisis (un seul jour : on le garde même si elle ne travaille pas ce jour-là) */
  const plageCG = (d, f) => { const L = new Set(); if (!d || !f || f < d) return L; const n = Math.round((new Date(f) - new Date(d)) / 864e5) + 1; if (n > 62) return L;
    for (let i = 0; i < n; i++) { const x = new Date(d + "T00:00:00"); x.setDate(x.getDate() + i); if (n > 1 && horCG(x) === null) continue; L.add(iso(x)); } return L; };
  const joursCG = () => [...CG.sel].sort().map(s => new Date(s + "T00:00:00"));
  const bornesCG = x => { const a = new Date(x), b = new Date(x); if (CG.moment === "ap") a.setHours(CG_MID, 0, 0, 0); if (CG.moment === "ma") b.setHours(CG_MID, 0, 0, 0); else b.setHours(23, 59, 0, 0); return [a, b]; };
  const libCG = n => !n ? "Choisis tes jours" : "Fermer " + (CG.moment === "ma" ? (n > 1 ? "ces " + n + " matins" : "ce matin-là") : CG.moment === "ap" ? (n > 1 ? "ces " + n + " après-midis" : "cet après-midi") : (n > 1 ? "ces " + n + " jours" : "ce jour"));
  /* 11/12 (Marie, version A) : si tous les jours choisis sont déjà fermés, le bouton les rouvre */
  const toutFermeCG = () => CG.sel.size > 0 && [...CG.sel].every(s => fermeCG(s));
  const motCG = () => toutFermeCG() ? (CG.sel.size > 1 ? "Rouvrir ces " + CG.sel.size + " jours" : "Rouvrir ce jour") : libCG(CG.sel.size);
  const MOIS_L = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  /* les jours déjà fermés en entier (pour les montrer barrés) */
  /* 23/12 : une page se dessine PENDANT que le doigt glisse : les rendez-vous sont rangés par jour une seule fois par page (IDX), pas relus 42 fois */
  let IDX = null;
  const rangeCG = () => { const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => { if (!r) return; const s = iso(new Date(r.debut)); m.has(s) ? m.get(s).push(r) : m.set(s, [r]); }); return m; };
  const duJourCG = s => IDX ? IDX.get(s) || [] : (S.tous || []).concat(S.rdv || []).filter(r => r && iso(new Date(r.debut)) === s);
  const fermeCG = s => duJourCG(s).some(r => !r.cliente_id && r.statut !== "annule" && /^Fermé/.test(r.titre || "") && new Date(r.fin) - new Date(r.debut) >= 20 * 36e5);
  /* 14/12 (Marie : « les jours déjà fermés, il faut qu'on sache qu'ils sont fermés : un cadenas ; les jours barrés = les jours complets ») :
     complet = elle y travaille, il n'est pas fermé, et le site ne peut plus y prendre personne : verrou « 🔒 Complet », maximum de clientes
     atteint, ou plus aucune place pour sa prestation la plus courte (dans ses horaires, hors pause, rien de pris pendant).
     L'heure qu'il est ne compte pas : aujourd'hui n'est pas « complet » juste parce que la journée avance. */
  const enMinCG = t => { const [h, m] = String(t || "").split(":").map(Number); return h * 60 + (m || 0); };
  const completCG = x => { const s = iso(x), h = horCG(x); if (!okCG(x) || fermeCG(s) || !h || !h.d || !h.f) return false;
    const vus = new Map(); duJourCG(s).forEach(r => { if (r.statut !== "annule") vus.set(r.id || r.debut + r.titre, r); });
    const du = [...vus.values()];
    if (du.some(r => !r.cliente_id && r.titre === "🔒 Complet")) return true;
    const m = S.profil && S.profil.max_clientes, mx = Array.isArray(m) && m.length === 7 ? m[(x.getDay() + 6) % 7] : null;
    if (mx != null && du.filter(r => r.cliente_id).length >= mx) return true;
    let dur = 0; try { const LP = window.LOGI_PRESTA; const l = (typeof prestasDispo === "function" ? prestasDispo() : []).filter(p => !(LP && LP.estPlus && LP.estPlus(p))).map(p => +p.duree).filter(d => d > 0); dur = l.length ? Math.min(...l) : 0; } catch (e) {}
    dur = Math.max(30, dur || 60);
    const ouv = enMinCG(h.d), fin = enMinCG(h.f), murs = du.map(r => [(new Date(r.debut) - x) / 6e4, (new Date(r.fin) - x) / 6e4]);
    { /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */ const hj = window.PS ? PS.h(h, x, null, murs.slice()) : h; if (hj.pd && hj.pf) murs.push([enMinCG(hj.pd), enMinCG(hj.pf)]); }
    for (let d = ouv; d + dur <= fin; d += 15) if (!murs.some(z => z[0] < d + dur && z[1] > d)) return false;
    return true; };
  const CAD_CG = '<svg class="cg-lk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  /* 23/12 (Marie : « que je puisse swiper à gauche et à droite et que ça passe les mois, pareil pour semaine », « que ça se voie en semaine
     comme sur l'agenda, en mode lundi mardi ») : le calendrier est fait de PAGES (un mois ou une semaine), qui se suivent sous le doigt.
     La Semaine est une petite semaine d'agenda : « lun. 21 », les heures, ses clientes à leur place ; toute la colonne se touche. */
  const enMois = () => CG.vue === "mois", refCG = () => CG.ref || iso(new Date());
  const lundiCG = d => { const a = new Date(d); a.setDate(a.getDate() - (a.getDay() + 6) % 7); return a; };
  /* la page n plus loin (n < 0 : avant), et le nombre de pages qu'on peut remonter (0 = on est déjà à aujourd'hui) */
  const decaleCG = (ref, n) => { const r = new Date(ref + "T00:00:00"); if (!n) return ref; if (enMois()) r.setMonth(r.getMonth() + n, 1); else r.setDate(r.getDate() + 7 * n); return iso(r); };
  const reculCG = ref => { const r = new Date(ref + "T00:00:00"), t = auj0(); return Math.min(0, enMois() ? (t.getFullYear() - r.getFullYear()) * 12 + t.getMonth() - r.getMonth() : Math.round((lundiCG(t) - lundiCG(r)) / 6048e5)); };
  const titreCG = ref => { const d = new Date(ref + "T00:00:00"); if (enMois()) return MOIS_L[d.getMonth()].replace(/^./, c => c.toUpperCase()) + " " + d.getFullYear();
    const a = lundiCG(d), b = new Date(a); b.setDate(b.getDate() + 6); return a.getMonth() === b.getMonth() ? `Du ${a.getDate()} au ${b.getDate()} ${MOIS_L[b.getMonth()]}` : `Du ${a.getDate()} ${MOIS_L[a.getMonth()]} au ${b.getDate()} ${MOIS_L[b.getMonth()]}`; };
  /* Semaine : les heures montrées = ses horaires (les mêmes pour toutes les semaines : rien ne change de hauteur en glissant) */
  const heuresCG = () => { let a = 1440, b = 0; for (let i = 0; i < 7; i++) { const x = new Date(2026, 0, 5 + i), h = horCG(x); if (h && h.d && h.f) { a = Math.min(a, enMinCG(h.d)); b = Math.max(b, enMinCG(h.f)); } }
    return a < b ? [Math.floor(a / 60) * 60, Math.ceil(b / 60) * 60] : [540, 1140]; };
  const colonneCG = (x, A, B) => { const s = iso(x), vus = new Map(); duJourCG(s).forEach(r => { if (r.statut !== "annule" && !(!r.cliente_id && /^🔒/.test(r.titre || "")) && new Date(r.fin) - new Date(r.debut) < 20 * 36e5) vus.set(r.id || r.debut + r.titre, r); });
    const L = [...vus.values()].sort((r, q) => new Date(r.debut) - new Date(q.debut));
    return { n: L.filter(r => r.cliente_id).length, h: L.map(r => { const m = t => { const d = new Date(t); return iso(d) === s ? d.getHours() * 60 + d.getMinutes() : 1440; };
      const u = Math.max(A, Math.min(B - 15, m(r.debut))), v = Math.max(u + 15, Math.min(B, m(r.fin))), c = r.cliente_id && (r.clientes || (S.clientes || []).find(y => y.id === r.cliente_id)), f = !r.cliente_id && /^Fermé/.test(r.titre || "");
      return `<i class="cg-r${r.cliente_id ? "" : f ? " f" : " p"}" style="top:${((u - A) / (B - A) * 100).toFixed(2)}%;height:calc(${((v - u) / (B - A) * 100).toFixed(2)}% - 1px)">${v - u >= 40 ? esc(f ? "" : c ? c.prenom || c.nom || "" : r.titre || "") : ""}</i>`; }).join("") }; };
  const pageCG = r0 => { const ref = new Date(r0 + "T00:00:00"), mois = enMois(), t = auj0(), nb = mois ? 42 : 7; /* 19/12 : un mois a toujours 6 lignes, comme le calendrier de l'iPhone : la fenêtre ne saute plus d'un mois à l'autre */
    const a = lundiCG(mois ? new Date(ref.getFullYear(), ref.getMonth(), 1) : ref), [A, B] = heuresCG(); let cases = ""; IDX = rangeCG();
    for (let i = 0; i < nb; i++) { const x = new Date(a); x.setDate(a.getDate() + i); const s = iso(x);
      if (mois && x.getMonth() !== ref.getMonth()) { cases += `<span class="cg-v"></span>`; continue; }
      const ok = okCG(x), f = fermeCG(s), co = !f && completCG(x), auj = memeJour(x, t), c = mois ? null : colonneCG(x, A, B);
      cases += `<button type="button" class="cg-c${ok ? "" : " non"}${f ? " ferme" : ""}${co ? " complet" : ""}${auj ? " auj" : ""}" data-cgd="${s}"${ok ? "" : " disabled"} aria-label="${c ? JOURS[(x.getDay() + 6) % 7] + " " : ""}${x.getDate()} ${MOIS_L[x.getMonth()]}${f ? ", déjà fermé" : co ? ", complet" : ""}${c && c.n ? `, ${c.n} rendez-vous` : ""}">${c ? `<small>${auj ? "auj" : ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"][i]}.</small>` : ""}<b>${x.getDate()}</b>${f ? CAD_CG : ""}${c ? `<span class="cg-col">${c.h}</span>` : ""}</button>`; }
    IDX = null; let hh = ""; if (!mois) for (let m = A + 60; m < B; m += 60) hh += `<i style="top:${((m - A) / (B - A) * 100).toFixed(2)}%"><em>${m / 60}</em></i>`;
    return `<div class="cg-page">${mois ? "" : `<div class="cg-hh" aria-hidden="true">${hh}</div>`}<div class="cg-g cg-jours">${cases}</div></div>`; };
  const grilleCG = () => { const mois = enMois(), mot = mois ? "Mois" : "Semaine", fl = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
    return `<div class="cg-cal ${mois ? "cg-30" : "cg-7"}"><div class="cg-nav"><button type="button" data-su="cg-nav" data-n="-1" aria-label="${mot} d’avant"${reculCG(refCG()) ? "" : " disabled"}>${fl("M15 5l-7 7 7 7")}</button><b aria-live="polite">${titreCG(refCG())}</b><button type="button" data-su="cg-nav" data-n="1" aria-label="${mot} d’après">${fl("M9 5l7 7-7 7")}</button></div>
      ${mois ? `<div class="cg-g cg-l">${["L", "M", "M", "J", "V", "S", "D"].map(l => `<i>${l}</i>`).join("")}</div>` : ""}<div class="cg-piste">${pageCG(refCG())}</div></div>`; };
  /* les jours choisis se rejoignent (même ligne) : une seule pilule, comme la réglette « Durée » */
  const peintCG = () => { const f = E.querySelector(".feuille"); if (!f) return; const cs = [...f.querySelectorAll(".cg-jours>*")];
    cs.forEach((c, i) => { const on = !!c.dataset.cgd && CG.sel.has(c.dataset.cgd), col = i % 7;
      const g = on && col > 0 && cs[i - 1].dataset.cgd && CG.sel.has(cs[i - 1].dataset.cgd), d = on && col < 6 && cs[i + 1] && cs[i + 1].dataset.cgd && CG.sel.has(cs[i + 1].dataset.cgd);
      c.classList.toggle("on", on); c.classList.toggle("jg", !!g); c.classList.toggle("jd", !!d); if (c.dataset.cgd) c.setAttribute("aria-pressed", on ? "true" : "false"); });
    /* 14/12 (Marie : « quand ils sont deux, trois, six à côté ? ») : comme le Calendrier d'Apple, les jours fermés qui se suivent sur une ligne
       forment une seule bande douce (fg / fd = collé à gauche / à droite). Marie a choisi B : un seul cadenas, au milieu de la bande (entre les deux jours quand ils sont deux). */
    /* un jour où elle ne travaille pas, entre deux jours fermés de la même ligne (« pont »), est dans la bande, sans cadenas */
    const fe0 = i => i >= 0 && i < cs.length && cs[i].classList.contains("ferme");
    const pont = i => { const col = i % 7; return col > 0 && col < 6 && cs[i].classList.contains("non") && !!cs[i].dataset.cgd && cs[i].dataset.cgd >= iso(auj0()) && fe0(i - 1) && fe0(i + 1); };
    const PT = cs.map((c, i) => pont(i)), fe = i => fe0(i) || (i >= 0 && i < cs.length && PT[i]);
    cs.forEach((c, i) => { const col = i % 7, f0 = fe(i); c.classList.toggle("cg-pont", PT[i]); if (PT[i] && !c.querySelector(".cg-lk")) c.insertAdjacentHTML("beforeend", CAD_CG); if (!PT[i] && c.classList.contains("non")) c.querySelector(".cg-lk")?.remove(); c.classList.toggle("fg", f0 && col > 0 && fe(i - 1)); c.classList.toggle("fd", f0 && col < 6 && fe(i + 1)); c.classList.remove("lk-cache", "lk-mi"); });
    for (let i = 0; i < cs.length; i++) { if (!fe(i) || (i % 7 > 0 && fe(i - 1))) continue;
      let j = i; while (j % 7 < 6 && fe(j + 1)) j++;
      const n = j - i + 1, m = i + Math.floor((n - 1) / 2);
      for (let k = i; k <= j; k++) if (k !== m) cs[k].classList.add("lk-cache");
      if (n % 2 === 0) cs[m].classList.add("lk-mi"); i = j; }
    const ok = f.querySelector('[data-su="cg-ok"]'), n = CG.sel.size; if (ok) { ok.textContent = motCG(); ok.disabled = !n; } };
  const feuilleConges = () => { const j = S.jour, sel = joursCG(), d = CG.du || (sel.length ? iso(sel[0]) : iso(j)), f = CG.au || (sel.length ? iso(sel[sel.length - 1]) : d);
    ouvre(`<h3 class="cg-t">Fermer mon salon</h3><div class="sous">Ton site ne prend aucune réservation ces jours-là. Tu peux toujours noter une cliente toi-même.</div>
      <div class="su-puces cg-p cg-sem">${[["jour", "Jour"], ["sem", "Semaine"], ["mois", "Mois"]].map(([k, x]) => `<button data-su="cg-vue" data-v="${k}" class="${CG.vue === k ? "on" : ""}">${x}</button>`).join("")}</div>
      ${CG.vue === "jour" ? `<div class="lab2">Du</div><input class="champ su-champ" id="cg-du" type="date" value="${d}"><div class="lab2">Au</div><input class="champ su-champ" id="cg-au" type="date" value="${f}">` : grilleCG()}
      <div class="lab2">Quel moment ?</div><div class="su-puces cg-p cg-mo">${[["jour", "La journée"], ["ma", "Le matin"], ["ap", "L’après-midi"]].map(([k, x]) => `<button data-su="cg-mo" data-m="${k}" class="${(CG.moment || "jour") === k ? "on" : ""}">${x}</button>`).join("")}</div>
      <button class="btn cg-b" data-su="cg-ok" style="margin-top:16px">${motCG()}</button>
      <div class="sous" style="margin-top:10px;font-size:12px">Pour rouvrir : touche un jour au cadenas ici, ou sa date dans ton planning.</div>`);
    peintCG(); };
  /* toucher / glisser sur les chiffres : le 1er jour touché dit si on ajoute ou si on enlève ; tout ce qui est entre lui et le doigt suit */
  const poseCG = async (jours, deja, a) => { const { error } = await sb.from("rendez_vous").insert(jours); if (error) { if (a) a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
    CG.attente = null; const fait = jours.length, mot = CG.moment === "ma" ? ["matin fermé", "matins fermés"] : CG.moment === "ap" ? ["après-midi fermé", "après-midis fermés"] : ["Jour fermé", "jours fermés"];
    const pv = { jours: jours.map(x => { const d = new Date(x.debut); d.setHours(0, 0, 0, 0); return d; }), moment: CG.moment };
    await chargeSemaine(); chargeVisites(); ferme(); rendu(); document.dispatchEvent(new CustomEvent("loginail-ferme", { detail: pv })); dit((fait > 1 ? fait + " " + mot[1] : mot[0].replace(/^./, c => c.toUpperCase())) + " ✓" + (deja ? ` (${deja} ${deja > 1 ? "l’étaient" : "l’était"} déjà)` : "")); };
  /* 23/12 : les doigts sur le calendrier.
     - toucher un jour : il se choisit (ou s'enlève) ;
     - glisser de côté : le mois / la semaine suit le doigt 1 pour 1, et se pose là où on le lance ; on peut le rattraper en route ;
       avant aujourd'hui il n'y a rien : ça résiste (élastique) ;
     - rester appuyée sur un jour, puis glisser : tous les jours traversés se choisissent (07/12 : avant, sans attendre) ;
     - vers le haut ou le bas : la fenêtre défile ou se ferme, comme partout (feuille-pouce.js). */
  const TENIR_CG = 260, RAIDE = 16, calmeCG = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const cranCG = () => { try { window.vibreCran && window.vibreCran(); } catch (e) {} };
  let P = null, D = null;   /* P = les pages qui glissent ; D = le doigt */
  const pisteCG = () => { const c = E.querySelector(".feuille .cg-piste"); if (!c) return P = null; if (P && P.piste === c) return P;
    if (P) cancelAnimationFrame(P.anim);
    return P = { piste: c, ref: refCG(), min: reculCG(refCG()), W: c.offsetWidth || 1, x: 0, but: 0, vu: 0, anim: 0, pages: new Map([[0, c.querySelector(".cg-page")]]) }; };
  const poseP = x => { P.x = x; const u = Math.floor(-x / P.W), neuf = [];
    for (const k of [u, u + 1]) if (k >= P.min && !P.pages.has(k) && Math.abs(k * P.W + x) < P.W) { P.piste.insertAdjacentHTML("beforeend", pageCG(decaleCG(P.ref, k))); const el = P.piste.lastElementChild; el.classList.add("cg-cote"); P.pages.set(k, el); neuf.push(el); }
    if (neuf.length) peintCG();
    P.pages.forEach((el, k) => { el.style.transform = `translateX(${(k * P.W + x).toFixed(2)}px)`; });
    voitP(Math.max(P.min, Math.round(-x / P.W))); };
  /* le titre et les flèches disent la page qu'on voit le plus */
  const voitP = k => { if (k === P.vu) return; P.vu = k; const n = P.piste.parentNode.querySelector(".cg-nav"), b = n.querySelector("b"); b.textContent = titreCG(decaleCG(P.ref, k)); n.querySelector('[data-n="-1"]').disabled = k <= P.min;
    if (D && D.mode === "page") cranCG(); };
  const finP = () => { cancelAnimationFrame(P.anim); voitP(P.but); const el = P.pages.get(P.but); P.pages.forEach(x => { if (x !== el) x.remove(); }); el.classList.remove("cg-cote"); el.style.transform = ""; P = null; };
  /* ressort sans rebond, parti à la vitesse du doigt ; CG.ref dit tout de suite où on va (Le matin, Jour… touchés en route : rien de perdu) */
  const vaP = (k, vit) => { P.but = Math.max(P.min, k); CG.ref = decaleCG(P.ref, P.but); cancelAnimationFrame(P.anim); const but = -P.but * P.W;
    if (calmeCG()) { poseP(but); const el = P.pages.get(P.but); finP(); try { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" }); } catch (e) {} return; }
    const p = P, x0 = P.x - but, t0 = performance.now();
    const pas = now => { if (P !== p) return; if (!p.piste.isConnected) { P = null; return; }
      const t = Math.max(0, now - t0) / 1000, e = Math.exp(-RAIDE * t), x = (x0 + (vit + RAIDE * x0) * t) * e, v = (vit - RAIDE * (vit + RAIDE * x0) * t) * e;
      if (Math.abs(x) < .5 && Math.abs(v) < 8) { poseP(but); return finP(); }
      poseP(but + x); p.anim = requestAnimationFrame(pas); };
    p.anim = requestAnimationFrame(pas); };
  const casesCG = () => { const p = P ? P.pages.get(P.but) : E.querySelector(".feuille .cg-page"); return p ? [...p.querySelectorAll("[data-cgd]")] : []; };
  const sousDoigt = (x, y) => D.cs.findIndex(c => { const r = c.getBoundingClientRect(); return x >= r.left && x < r.right && y >= r.top - 3 && y <= r.bottom + 3; });
  const appliqueCG = i => { if (i < 0 || i === D.vu) return; if (D.vu != null) cranCG(); D.vu = i; CG.sel = new Set(D.avant); const [a, b] = D.a <= i ? [D.a, i] : [i, D.a];
    for (let k = a; k <= b; k++) { const c = D.cs[k]; if (c.disabled) continue; D.ajoute ? CG.sel.add(c.dataset.cgd) : CG.sel.delete(c.dataset.cgd); } peintCG(); };
  const choisitCG = c => { D = D || {}; D.cs = casesCG(); D.a = D.cs.indexOf(c); D.ajoute = !CG.sel.has(c.dataset.cgd); D.avant = new Set(CG.sel); D.vu = null; CG.du = CG.au = null; CG.touche = true; appliqueCG(D.a); };
  document.addEventListener("pointerdown", e => { const cal = e.target.closest && e.target.closest("#E .feuille .cg-cal"); if (!cal || e.button || e.target.closest("[data-su]")) return;
    if (D) { const autre = e.pointerId !== D.id; lacheCG(null, true); if (autre) return; }   /* 2e doigt : on lâche ; le même : son « levé » s'est perdu, on repart */
    /* presque arrivée : elle se pose, et le toucher compte ; encore en route : le doigt la rattrape */
    if (P && P.anim && Math.abs(P.x + P.but * P.W) < 8) finP();
    const c = e.target.closest(".cg-page [data-cgd]:not(:disabled)"), vole = !!(P && P.anim);
    D = { id: e.pointerId, x0: e.clientX, y0: e.clientY, k: cal.offsetWidth / (cal.getBoundingClientRect().width || 1), c, mode: null, h: [[e.timeStamp, e.clientX]], souris: e.pointerType === "mouse" };
    if (vole) { cancelAnimationFrame(P.anim); P.anim = 0; D.mode = "page"; D.de = P.x; D.but = P.but; }
    else if (c) { const prevu = performance.now() + TENIR_CG, tenu = vrai => { if (!D || D.mode || !c.isConnected) return;
      /* l'appli s'est figée un instant : le doigt a peut-être déjà bougé, on lui laisse le temps de le dire */
      if (!vrai && performance.now() - prevu > 50 && !D.tard) { D.tard = true; D.t = setTimeout(() => tenu(), 120); return; }
      D.mode = "choix"; if (D.souris) dispatchEvent(new MouseEvent("mouseup")); cranCG(); choisitCG(c); }; D.tenu = tenu; D.t = setTimeout(() => tenu(), TENIR_CG); } }, true);
  const bougeCG = (x, y, t) => { const dx = x - D.x0, dy = y - D.y0, ax = Math.abs(dx), ay = Math.abs(dy);
    /* il avait bougé AVANT la fin de l'appui (l'heure du doigt fait foi) : c'était un glissement, on rend les jours comme ils étaient */
    if (D.mode === "choix" && !D.sur) { if (Math.hypot(dx, dy) < 8) return; D.sur = true; if (t - D.h[0][0] < TENIR_CG) { CG.sel = new Set(D.avant); peintCG(); D.mode = null; } }
    if (!D.mode && D.tenu && Math.hypot(dx, dy) >= 8 && t - D.h[0][0] >= TENIR_CG) { clearTimeout(D.t); D.tenu(true); D.sur = true; }   /* et l'inverse : appuyée assez longtemps */
    if (!D.mode) { if (Math.hypot(dx, dy) < 8) return; clearTimeout(D.t);
      /* un pouce qui descend en biais ferme la fenêtre (même règle que feuille-pouce.js) ; sinon, de côté = on change de page */
      const f = E.querySelector(".feuille"); if (ax <= ay * (dy > 0 && f && f.scrollTop <= 0 ? 1.75 : 1.1)) { D = null; return; }
      if (!pisteCG()) { D = null; return; } D.mode = "page"; D.x0 += Math.sign(dx) * Math.min(8, ax); D.de = P.x; D.but = P.but; }
    if (D.mode === "choix") return appliqueCG(sousDoigt(x, y));
    const max = -P.min * P.W; let n = D.de + (x - D.x0) * D.k; if (n > max) { const d = n - max; n = max + d * P.W * .55 / (P.W + .55 * d); }
    poseP(n); D.h.push([t, x]);   /* l'heure du doigt (pas celle du calcul) : la vitesse reste juste même si une image saute */
    while (D.h.length > 2 && t - D.h[0][0] > 100) D.h.shift(); };
  function lacheCG(e, coupe) { if (!D) return; const d = D; clearTimeout(d.t); D = null;
    if (!d.mode) { if (!coupe && d.c && d.c.isConnected) { choisitCG(d.c); D = null; } return; }
    if (d.mode !== "page" || !P) return;
    if (!P.piste.isConnected) { P = null; return; }
    const t = e ? e.timeStamp : 0, L = d.h.length - 1, h = t - d.h[L][0] < 100 ? d.h.filter((p, i) => i >= L - 1 || t - p[0] < 100) : [] /* doigt resté immobile = pas d'élan */, v = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) * d.k / Math.max(1, h[h.length - 1][0] - h[0][0]) * 1000 : 0;
    /* lancée : la page d'à côté ; posée doucement : elle passe si on l'a tirée d'au moins 40 % */
    const loin = -P.x / P.W - d.but;
    const k = coupe ? d.but : Math.abs(v) > 150 ? d.but - Math.sign(v) : d.but + (Math.abs(loin) > .4 ? Math.sign(loin) : 0);
    vaP(k, coupe ? 0 : v); }
  document.addEventListener("pointermove", e => { if (D && e.pointerId === D.id) bougeCG(e.clientX, e.clientY, e.timeStamp); }, true);
  document.addEventListener("pointerup", e => { if (D && e.pointerId === D.id) lacheCG(e); }, true);
  document.addEventListener("pointercancel", e => { if (D && e.pointerId === D.id) lacheCG(e, true); }, true);
  /* le geste est à nous : ni la page ni la fenêtre ne bougent en même temps (sur l'iPhone, Safari décide au tout premier mouvement) */
  document.addEventListener("touchmove", e => { if (!D) return; const t = e.touches[0]; if (D.mode) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); }
    else if (e.cancelable && Math.abs(t.clientX - D.x0) > 1.75 * Math.abs(t.clientY - D.y0)) e.preventDefault(); }, { capture: true, passive: false });
  document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest("#E .feuille .cg-cal")) e.preventDefault(); }, true);
  /* au clavier et avec VoiceOver (pas de doigt posé) */
  document.addEventListener("click", e => { const c = !e.detail && e.target.closest && e.target.closest("#E .feuille .cg-page [data-cgd]"); if (c && !c.disabled) { choisitCG(c); D = null; } }, true);
  window.__cgSel = () => [...CG.sel].sort();   /* egal-fermer.js : les dates du bloc bleu, même quand on regarde un autre mois */
  { const st = document.createElement("style"); st.id = "cg-cal-css";
    st.textContent = `#E .feuille .cg-cal{background:#fff;border-radius:18px;padding:10px 10px 12px;margin:0 0 16px;box-shadow:0 1px 2px rgba(28,43,75,.05)}
#E .feuille .cg-nav{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:0 0 6px}
#E .feuille .cg-nav b{font:500 15px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);text-align:center;flex:1}
#E .feuille .cg-nav button{width:36px;height:36px;border-radius:50%;border:0;background:var(--n9-fond,#EEF3F8);color:var(--n9-nuit,#1C2B4B);display:grid;place-items:center;padding:0;transition:transform .12s ease-out}
#E .feuille .cg-nav button:active{transform:scale(.9)}#E .feuille .cg-nav button:disabled{opacity:.3}
#E .feuille .cg-g{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));column-gap:0;row-gap:6px}
#E .feuille .cg-l i{font:500 11px/1 Jost,sans-serif;font-style:normal;text-align:center;color:var(--n9-gris,#6E7A8E);padding:4px 0 6px}
#E .feuille .cg-cal{position:relative;overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .feuille .cg-piste{position:relative;margin:0 -10px}
#E .feuille .cg-page{position:relative;box-sizing:border-box;width:100%;padding:0 10px}
#E .feuille .cg-page.cg-cote{position:absolute;top:0;left:0}
#E .feuille .cg-c:disabled{pointer-events:none}
#E .feuille .cg-c:active:not(.on) b{opacity:.5}
#E#E#E#E#E .feuille .cg-7 .cg-page{padding-left:28px}
#E#E#E#E#E .feuille .cg-7 .cg-c{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:0;height:auto;min-width:0;padding:7px 0 6px;overflow:hidden;text-align:center}
#E .feuille .cg-7 .cg-c{border-radius:14px}
#E#E#E#E#E .feuille .cg-7 .cg-c small{font:400 11.5px/1.2 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);pointer-events:none}
#E#E#E#E#E .feuille .cg-7 .cg-c b{font-size:17px;line-height:24px}
#E#E#E#E#E .feuille .cg-7 .cg-c.auj small{color:inherit;font-weight:500}
#E#E#E#E#E .feuille .cg-7 .cg-c.auj::after{content:none}
#E#E#E#E#E .feuille .cg-7 .cg-c .cg-lk{position:absolute;top:38px;left:calc(50% - 5.5px)}
#E#E#E#E#E .feuille .cg-7 .cg-c.lk-mi .cg-lk{left:calc(100% - 5.5px)}
#E#E#E#E#E .feuille .cg-7 .cg-c.lk-mi{overflow:visible;z-index:1}
#E#E#E#E#E .feuille .cg-7 .cg-col{position:relative;display:block;height:186px;margin-top:16px;pointer-events:none}
#E .feuille .cg-7 .cg-r{position:absolute;left:1.5px;right:1.5px;box-sizing:border-box;overflow:hidden;padding:0 2px;border-radius:4px;background:var(--rv-fonce,#BCC6D5);color:var(--rv-txt,#1F2B40);font:500 9.5px/12.5px Jost,sans-serif;font-style:normal;text-align:left;white-space:nowrap;letter-spacing:-.01em}
#E .feuille .cg-7 .cg-r.p{background:var(--rv-tres,#C9D1DD)}#E .feuille .cg-7 .cg-r.f{background:rgba(28,43,75,.1)}
#E .feuille .cg-7 .cg-c.on .cg-r{background:rgba(255,255,255,.2);color:#fff}
#E#E#E#E#E .feuille .cg-7 .cg-c.on small{color:rgba(255,255,255,.8)}
#E .feuille .cg-7 .cg-hh{position:absolute;left:10px;right:10px;bottom:6px;height:186px;pointer-events:none}
#E .feuille .cg-7 .cg-hh i{position:absolute;left:18px;right:0;border-top:1px solid rgba(28,43,75,.07)}
#E .feuille .cg-7 .cg-hh em{position:absolute;right:calc(100% + 4px);top:-6px;font:400 10px/12px Jost,sans-serif;font-style:normal;color:var(--n9-gris,#6E7A8E)}
#E .feuille .cg-c{height:42px;border:0;margin:0;padding:0;background:transparent;border-radius:21px;display:grid;place-items:center;color:var(--n9-nuit,#1C2B4B);font:400 16px/1 Jost,sans-serif;-webkit-tap-highlight-color:transparent;cursor:pointer;transition:background-color .15s ease-out,color .15s ease-out,border-radius .15s ease-out}
#E .feuille .cg-c b{font-weight:inherit;pointer-events:none}
#E .feuille .cg-c.auj b{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1.5px}
#E .feuille .cg-c.non{color:var(--n9-gris,#6E7A8E);opacity:.35;cursor:default}
#E .feuille .cg-c:is(.ferme,.cg-pont){grid-auto-flow:row;align-content:center;gap:1px}
#E .feuille .cg-c.cg-pont b{line-height:1}
#E .feuille .cg-c.ferme:not(.on){background:var(--n9-fond,#EEF3F8)}
#E .feuille .cg-c.ferme b{line-height:1}
#E .feuille .cg-c .cg-lk{width:11px;height:11px;pointer-events:none;opacity:.75;position:relative;left:0}
#E .feuille .cg-c.cg-pont{background:var(--n9-fond,#EEF3F8)}
#E .feuille .cg-c.non.cg-pont{opacity:1}#E .feuille .cg-c.cg-pont b{opacity:.35}
#E .feuille .cg-c:is(.ferme,.cg-pont).fg:not(.on){border-top-left-radius:0;border-bottom-left-radius:0}
#E .feuille .cg-c:is(.ferme,.cg-pont).fd:not(.on){border-top-right-radius:0;border-bottom-right-radius:0}
#E .feuille .cg-c.lk-cache .cg-lk{visibility:hidden}
#E .feuille .cg-c.lk-mi .cg-lk{left:50%}
#E .feuille .cg-c.complet:not(.on) b{text-decoration:line-through;text-decoration-thickness:1.5px;opacity:.45}
#E .feuille .cg-c.auj.complet:not(.on) b{text-decoration-line:underline line-through}
#E .feuille .cg-c.on{background:var(--n9-nuit,#1C2B4B);color:#fff}
#E .feuille .cg-c.on.jg{border-top-left-radius:0;border-bottom-left-radius:0}
#E .feuille .cg-c.on.jd{border-top-right-radius:0;border-bottom-right-radius:0}
#E .feuille [data-su="cg-ok"]:disabled{opacity:.45}
@media (max-width:350px){#E .feuille .cg-c{height:38px;font-size:15px}#E .feuille .cg-cal{padding:8px 6px 10px}}
@media (max-width:350px){#E#E#E#E#E .feuille .cg-7 .cg-page{padding-left:24px}#E .feuille .cg-7 .cg-hh i{left:14px}#E .feuille .cg-7 .cg-hh em{font-size:9px}#E .feuille .cg-7 .cg-r{font-size:8.5px;padding:0 1px;left:1px;right:1px}}
@media (prefers-reduced-motion:reduce){#E .feuille .cg-c,#E .feuille .cg-nav button{transition:none}}`;
    document.head.appendChild(st); }
  const ag0 = VUES.ag;
  VUES.ag = () => { const h = ag0().replace(/<strong>00:00 – 23:59<\/strong> /g, ""), rep = '<button data-a="mois"';
    return h.includes(rep) ? h.replace(rep, `<button data-su="conges" aria-label="Fermer mon salon (congés)" style="width:46px;height:46px;border-radius:50%;border:0;display:grid;place-items:center;padding:0;background:#fff"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6.5 17.5l11-11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>` + rep) : h; };

  document.addEventListener("loginail-reprendre", e => { REP = { r: e.detail, sem: 3 }; feuilleReprendre(); });
  /* ---------- les gestes ---------- */
  document.addEventListener("click", async e => { const t = e.target.closest ? e.target : null; if (!t) return;
    /* H : on retient le rendez-vous qu'elle vient de finir */
    const fini = t.closest('[data-a="statut"][data-s="fini"]'); if (fini) { const r = S.rdv.find(x => x.id === fini.dataset.id); if (r && r.cliente_id) setTimeout(() => { if (E.classList.contains("fe")) return; REP = { r, sem: 3 }; feuilleReprendre(); }, 900); return; }
    const a = t.closest("[data-su]"); if (!a) return; e.stopPropagation(); const k = a.dataset.su;
    if (k === "libre") { S.jour = new Date(); S.lundi = lundiDe(S.jour); feuilleNouveau(+a.dataset.m); libreDuo(); }
    else if (k === "relance") feuilleRelance();
    else if (k === "msg") feuilleMsg();
    else if (k === "msg-ok") { const v = ($("#su-msg", E).value || "").trim(); if (!v) return dit("Écris ton message"); try { localStorage.setItem("loginail-msg-relance", v); } catch (x) {} ferme(); dit("C’est enregistré ✓"); }
    else if (k === "msg-def") { try { localStorage.removeItem("loginail-msg-relance"); } catch (x) {} feuilleMsg(); }
    else if (k === "bilan") feuilleBilan();
    else if (k === "rep-sem") { REP.sem = Math.min(12, +a.dataset.n); feuilleReprendre(); }
    else if (k === "plustard") { ferme(); dit("D’accord : pense à la relancer plus tard"); }
    else if (k === "rep-fin") { ferme(); }
    else if (k === "autre") { const c = (S.clientes || []).find(x => x.id === REP.r.cliente_id); if (!c || !window.ouvreNouveauRdv) return; const b = (S.tous || []).concat(S.rdv || []).filter(x => x && x.cliente_id === c.id && x.statut === "prevu" && new Date(x.debut) > new Date()).sort((x, y) => y.debut.localeCompare(x.debut))[0];
      window.ouvreNouveauRdv("plus", null, null, { cli: c, titre: (b && b.titre) || REP.r.titre || "" }); }
    else if (k === "envoi") { const c = (S.clientes || []).find(x => x.id === REP.r.cliente_id); if (!c || !window.__messageRdv) return;
      const debuts = (S.tous || S.rdv || []).filter(x => x.cliente_id === c.id && x.id !== REP.r.id && x.statut === "prevu" && new Date(x.debut) > new Date()).sort((x, y) => x.debut.localeCompare(y.debut)).map(x => x.debut); if (!debuts.length) return;
      const txt = window.__messageRdv(c, debuts), num = tel(c.telephone);
      if (num) window.__fxOuvreLien(`sms:${num}?&body=${encodeURIComponent(txt)}`);
      else { try { navigator.clipboard.writeText(txt).then(() => dit("Copié ! Colle-le dans son Instagram ou son WhatsApp"), () => dit("Je n’arrive pas à copier le message")); } catch (x) { dit("Je n’arrive pas à copier le message"); } } }
    else if (k === "rep-ok") { const r = REP.r, deb = new Date(a.dataset.d), fin = new Date(+deb + (new Date(r.fin) - new Date(r.debut))); a.disabled = true;
      const { error } = await sb.from("rendez_vous").insert({ cliente_id: r.cliente_id, prestation_id: r.prestation_id || null, titre: r.titre || titreRdv(r) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: prixSuite(r.titre || titreRdv(r), r.prix ?? null, deb) });
      if (error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); } await chargeSemaine(); chargeVisites(); ferme(); rendu(); dit("Rendez-vous pris ✓"); }
    else if (k === "conges" && a.dataset.j) { /* 12/12 : depuis « Fermer ce jour » (fermer-site.js) : le mois, ce jour déjà choisi */
      CG = { vue: "mois", moment: "jour", ref: a.dataset.j, sel: new Set([a.dataset.j]), touche: true }; feuilleConges(); }
    else if (k === "conges" && a.dataset.mois) { /* 12/12 : depuis Mon site › Mes réservations › Fermer quelques jours (mes-reservations.js) : le mois, rien de choisi */
      CG = { vue: "mois", moment: "jour", ref: iso(new Date()), sel: new Set() }; feuilleConges(); }
    else if (k === "conges") { /* 07/12 soir : ouvert depuis le Planning, la fenêtre prend sa vue (Jour, Semaine, Mois) et son jour */
      const v = E.querySelector(".vue.on"), vue = v && v.querySelector(".av-m") ? "mois" : v && v.querySelector(".av-g") ? "sem" : "jour", j0 = S.jour && S.jour >= auj0() ? S.jour : new Date();
      CG = { vue, moment: "jour", ref: iso(j0), sel: vue === "jour" ? plageCG(iso(j0), iso(j0)) : new Set() }; feuilleConges(); }
    else if (k === "cg-vue") { CG.vue = a.dataset.v; CG.du = CG.au = null; if (!CG.touche && CG.vue !== "jour") CG.sel = new Set(); if (!CG.touche && CG.vue === "jour") CG.sel = plageCG(iso(S.jour), iso(S.jour)); const s0 = joursCG()[0]; CG.ref = iso(s0 && s0 >= auj0() ? s0 : new Date()); feuilleConges(); }
    else if (k === "cg-nav") { if (pisteCG()) vaP(P.but + +a.dataset.n, 0); }   /* 23/12 : les flèches font le même glissement que le doigt */
    else if (k === "cg-mo") { CG.moment = a.dataset.m; feuilleConges(); }
    else if (k === "cg-ok") { const L = joursCG(); if (!L.length) return dit("Choisis d’abord tes jours"); if (L.length > 62) return dit("2 mois au maximum");
      if (toutFermeCG()) { /* 11/12 : rouvrir les jours déjà fermés (tous les blocs « Fermé » de ces jours) */
        const R = (S.tous || []).concat(S.rdv || []).filter((r, i, l) => r && !r.cliente_id && r.statut !== "annule" && /^Fermé/.test(r.titre || "") && CG.sel.has(iso(new Date(r.debut))) && l.findIndex(x => x && x.id === r.id) === i), ids = R.map(r => r.id);
        const t = window.__rouvert && __rouvert.avant(R);   /* 24/12 : « Refermer » en bas (rouvert.js) */
        a.disabled = true; let { error } = await sb.from("rendez_vous").delete().in("id", ids);
        if (error) ({ error } = await sb.from("rendez_vous").update({ statut: "annule" }).in("id", ids));
        if (error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
        const n = L.length; await chargeSemaine(); chargeVisites(); ferme(); rendu(); return t ? __rouvert.montre(t) : dit((n > 1 ? n + " jours rouverts" : "Jour rouvert") + " sur ton site ✓"); }
      const jours = L.map(x => { const [deb, fin] = bornesCG(x); return { cliente_id: null, prestation_id: null, titre: "Fermé", debut: deb.toISOString(), fin: fin.toISOString(), prix: null }; });
      /* ce qui touche le moment choisi (et pas toute la journée) */
      const touche = (x, r) => new Date(r.debut) < new Date(x.fin) && new Date(r.fin) > new Date(x.debut);
      /* les jours dans 2 semaines ne sont pas forcément chargés : on demande à la base ce qui est déjà pris (sinon, ce qu'on a en mémoire) */
      let R = null; try { const q = await sb.from("rendez_vous").select("id,cliente_id,titre,debut,fin,statut,clientes(prenom,nom)").lt("debut", jours[jours.length - 1].fin).gt("fin", jours[0].debut).neq("statut", "annule"); if (!q.error && Array.isArray(q.data)) R = q.data; } catch (x) {}
      const prisLe = d => R ? R.concat(S.rdv || []).filter((r, i, l) => r.statut !== "annule" && memeJour(new Date(r.debut), d) && l.findIndex(y => y.id === r.id) === i) : prisLe0(d);
      /* P-58 (04/12) : un moment déjà fermé ne l'est pas une 2e fois (avant : 2 blocs « Fermé », à rouvrir 2 fois) */
      const dejaF = x => prisLe(new Date(x.debut)).some(r => !r.cliente_id && /^Fermé/.test(r.titre || "") && new Date(r.debut) <= new Date(x.debut) && new Date(r.fin) >= new Date(x.fin)), deja = jours.filter(dejaF).length;
      if (deja === jours.length) return dit(jours.length > 1 ? "C’est déjà fermé" : "C’est déjà fermé ce jour-là"); for (let i = jours.length - 1; i >= 0; i--) if (dejaF(jours[i])) jours.splice(i, 1);
      /* 07/12 (Marie : « une fois qu'on appuie sur Fermer ces jours, ça ne fait rien ») : avant, s'il y avait déjà des clientes, un petit message de 2 s
         disait « décale-les d'abord » et rien ne se passait. Maintenant un vrai écran : qui est déjà prise, et elle choisit
         (fermer quand même : ses clientes gardent leur rendez-vous, le site ne prend plus personne d'autre ; ou seulement les jours libres ; ou d'autres jours). */
      const conflits = jours.flatMap(x => prisLe(new Date(x.debut)).filter(r => r.cliente_id && touche(x, r))).filter((r, i, l) => l.findIndex(y => y.id === r.id) === i).sort((x, y) => String(x.debut).localeCompare(String(y.debut)));
      if (conflits.length) { const libres = jours.filter(x => !conflits.some(r => touche(x, r))); CG.attente = { jours, libres, deja };
        const nomC = r => { const c = r.clientes || (S.clientes || []).find(x => x.id === r.cliente_id); return c ? nomCli(c) : "Une cliente"; };
        const quand = r => { const d = new Date(r.debut); return `${JOURS[(d.getDay() + 6) % 7].toLowerCase()} ${d.getDate()} ${MOIS[d.getMonth()]} · ${d.getHours()} h${d.getMinutes() ? " " + p2(d.getMinutes()) : ""}`; };
        const n = conflits.length;
        return ouvre(`<h3 class="cg-t">${n > 1 ? n + " clientes ont déjà rendez-vous" : "Une cliente a déjà rendez-vous"}</h3><div class="sous">Ces jours-là, ${n > 1 ? "elles sont" : "elle est"} déjà dans ton planning.</div>
          <div class="su-carte cg-conf">${conflits.slice(0, 8).map(r => `<div class="su-lg"><div>${esc(nomC(r))}<span>${quand(r)}</span></div></div>`).join("")}${n > 8 ? `<div class="su-lg"><div>Et ${n - 8} de plus</div></div>` : ""}</div>
          <button class="btn" data-su="cg-force" style="margin-top:16px">Fermer quand même</button>
          <div class="sous" style="margin-top:8px;font-size:12.5px;text-align:center">${n > 1 ? "Tes clientes gardent leur rendez-vous" : "Ta cliente garde son rendez-vous"}. Ton site ne prend plus personne d’autre.</div>
          ${libres.length ? `<button class="btn clair" data-su="cg-libres" style="margin-top:12px">Fermer seulement ${libres.length > 1 ? "les " + libres.length + " jours libres" : "le jour libre"}</button>` : ""}
          <button class="btn clair" data-su="cg-retour" style="margin-top:8px">Choisir d’autres jours</button>`); }
      a.disabled = true; await poseCG(jours, deja, a); }
    else if (k === "cg-force" || k === "cg-libres") { const A = CG.attente; if (!A) return; a.disabled = true; await poseCG(k === "cg-force" ? A.jours : A.libres, A.deja, a); }
    else if (k === "cg-retour") { CG.attente = null; feuilleConges(); }
  }, true);
  document.addEventListener("change", e => { if (e.target.id === "cg-du" || e.target.id === "cg-au") { CG.du = $("#cg-du", E).value; CG.au = $("#cg-au", E).value; if (CG.au < CG.du) CG.au = CG.du; CG.sel = plageCG(CG.du, CG.au); CG.touche = true; feuilleConges(); } });

  /* ---------- la semaine coulisse : on glisse à gauche ou à droite sur les jours ---------- */
  /* 17/11 : un seul code pour le geste (plus bas, « la semaine suit le doigt ») ; ici on avale juste le clic qui suit un glissement */
  {
    document.addEventListener("click", e => { if (Date.now() - (window.__semAvale || 0) < 400 && e.target.closest && e.target.closest(".semaine")) { e.stopPropagation(); e.preventDefault(); } }, true); }
  let avale = 0;
  /* ---------- faire glisser un rendez-vous dans l'agenda (on reste appuyée, puis on monte ou on descend) ---------- */
  let G = null;
  const vd = k => { try { window.vibreDeplace && window.vibreDeplace(k); } catch (_) {} };   /* 17/12 (Marie : « quand on change l'heure dans l'iPhone, il y a des vibrations, on peut faire la même chose quand on déplace quelqu'un ? ») : apple.js, vibreDeplace */
  const GI = i => { if (window.__glisseInfo) window.__glisseInfo(i); };
  const debutG = (el, y, x) => { const r = S.rdv.find(x => x.id === el.dataset.rdv); if (!r || r.statut !== "prevu") return; G = { el, r, x, y, dy: 0, on: false, t: setTimeout(() => { if (!G) return; G.on = true; el.classList.add("su-tient"); vd("prend"); /* 13/11 (iPhone) : on bloque le défilement de la page pendant qu'on tient le rendez-vous */ const sc = el.closest(".vue"); if (sc) { G.sc = sc; G.ov = sc.style.overflowY; sc.style.overflowY = "hidden"; } /* 17/12 : le nom et l'heure en gros, hors du pouce (glisse-bulle.js) */ GI({ el: G.el, r, deb: r.debut, fin: r.fin, x, y }); }, 380) }; };
  const bougeG = (y, ev) => { if (!G) return; if (!G.on) { if (Math.abs(y - G.y) > 8) { clearTimeout(G.t); G = null; } return; } ev.preventDefault(); /* 22/11 : le doigt suit l'échelle dessinée (vernis.js : data-k), sinon l'heure enregistrée n'était pas celle montrée */
    G.ech = R * (+((G.el.closest(".pap") || { dataset: {} }).dataset.k) || 1); const pas = G.ech / 2; { const dy = Math.round((y - G.y) / pas) * pas; if (dy !== G.dy) vd("cran"); G.dy = dy; } G.el.style.transform = `translateY(${G.dy}px)`;
    const d = new Date(+new Date(G.r.debut) + Math.round(G.dy / G.ech * 30) * 60000); const f = new Date(+d + (new Date(G.r.fin) - new Date(G.r.debut))); let b = G.el.querySelector("strong"); if (b) b.textContent = hm(d) + " – " + hm(f);
    GI({ el: G.el, r: G.r, deb: d, fin: f, x: G.x, y }); };
  /* 22/11 : partir de côté = glisser la journée (jour-glisse.js), pas déplacer le rendez-vous */
  const coteG = x => { if (G && !G.on && Math.abs(x - G.x) > 6) { clearTimeout(G.t); G = null; } };
  E.addEventListener("touchmove", e => coteG(e.touches[0].clientX), { capture: true, passive: true });
  document.addEventListener("mousemove", e => coteG(e.clientX), true);
  /* 23/12 : un jour « Fermé… » ou « 🔒 … » ferme le site, pas son temps à elle : ses rendez-vous s'y déplacent (comme en Semaine, semaine-glisse.js) */
  const libreG = (deb, fin, sauf) => !prisLe(deb, sauf).some(r => !(!r.cliente_id && /^(Fermé|🔒)/.test(r.titre || "")) && new Date(r.debut) < fin && new Date(r.fin) > deb);
  const finG = async () => { if (!G) return; clearTimeout(G.t); GI(null); const g = G; G = null; if (g.sc) g.sc.style.overflowY = g.ov || ""; if (!g.on) return; avale = Date.now(); g.el.classList.remove("su-tient");
    if (!g.el.isConnected) { rendu(); return; }   /* 14/12 : la vue a changé sous le doigt (pincement) : on n'enregistre rien */
    const mn = Math.round(g.dy / (g.ech || R) * 30); if (!mn) { vd("lache"); g.el.style.transform = ""; return; } const deb = new Date(+new Date(g.r.debut) + mn * 60000), fin = new Date(+new Date(g.r.fin) + mn * 60000);
    if (!memeJour(deb, new Date(g.r.debut)) || deb.getHours() * 60 + deb.getMinutes() < OUV || !libreG(deb, fin, g.r.id)) { vd("non"); rendu(); return dit(libreG(deb, fin, g.r.id) ? "Trop tôt ou trop tard" : "Ce créneau est déjà pris"); }
    /* 17/12 : posée tout de suite, enregistrée derrière (deplaceVite, app2.js) ; avant, on attendait le serveur puis la relecture de la semaine */
    const deb0 = g.r.debut, id = g.r.id; vd("pose");
    deplaceVite(g.r, deb, fin, async () => { const { error } = await sb.from("rendez_vous").update({ debut: deb.toISOString(), fin: fin.toISOString() }).eq("id", id); return error ? "Oups, ça n’a pas marché. Réessaie." : null; });
    g.el.style.transform = ""; rendu();
    /* 11/12 (D263) : le bandeau « Déplacé à … » + « Annuler » (modules/historique.js) remplace « Décalé à … ✓ » */
    if (window.hiDeplace) hiDeplace(id, deb0, deb); else dit("Décalé à " + hh(deb) + " ✓"); };
  /* 14/12 (Marie : « quand elle pince l'écran, faut vraiment pas que ça clique sur un rendez-vous, des fois ça lui change le rendez-vous ») :
     un 2e doigt = elle pince, ce n'est plus un déplacement : le rendez-vous lâché revient à sa place, rien n'est enregistré.
     Avant, le rendez-vous restait « tenu » en cachette après le pincement (la vue redessinée l'avait enlevé, son lâcher n'arrivait plus) :
     le geste suivant, même pour faire défiler, le déplaçait pour de vrai. */
  const annuleG = () => { if (!G) return; clearTimeout(G.t); GI(null); const g = G; G = null; if (g.sc) g.sc.style.overflowY = g.ov || ""; if (g.on) { vd("lache"); avale = Date.now(); g.el.classList.remove("su-tient"); g.el.style.transform = ""; const b = g.el.querySelector("strong"); if (b) b.textContent = hm(new Date(g.r.debut)) + " – " + hm(new Date(g.r.fin)); } };
  window.__annuleGlisseJour = annuleG;
  addEventListener("touchstart", e => { if (e.touches.length > 1) annuleG(); }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (G && (e.touches.length > 1 || !G.el.isConnected)) annuleG(); }, { capture: true, passive: true });
  E.addEventListener("touchstart", e => { const el = e.target.closest(".pap .pr[data-rdv]"); if (el && e.touches.length === 1) debutG(el, e.touches[0].clientY, e.touches[0].clientX); }, { passive: true });
  E.addEventListener("touchmove", e => bougeG(e.touches[0].clientY, e), { passive: false });
  document.addEventListener("touchmove", e => { if (G && G.on && e.cancelable) e.preventDefault(); }, { passive: false });
  E.addEventListener("touchend", finG); E.addEventListener("touchcancel", finG);
  E.addEventListener("mousedown", e => { const el = e.target.closest(".pap .pr[data-rdv]"); if (el) debutG(el, e.clientY, e.clientX); });
  document.addEventListener("mousemove", e => { if (G) bougeG(e.clientY, e); }); document.addEventListener("mouseup", finG);
  document.addEventListener("click", e => { if (Date.now() - avale < 500 && e.target.closest && e.target.closest(".pap")) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest(".pap .pr")) e.preventDefault(); });
})();

/* ===== 12/11 nuit (Marie) : le mois et le tri se ferment en touchant ailleurs · un créneau propose « nouveau rendez-vous » ou « bloquer » ·
   un petit dessin devant chaque ligne des Réglages · ajouter plusieurs clientes d'un coup (une par ligne) ===== */
(function () {
  const p2 = n => String(n).padStart(2, "0"), hM = m => Math.floor(m / 60) + "h" + p2(m % 60);
  /* 1 · toucher ailleurs ferme le mois / le tri */
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    /* seulement si le panneau est vraiment à l'écran (sinon l'état restait « ouvert » et tous les touchers étaient avalés) */
    if (S.moisOuvert && !E.querySelector(".vue.on .calm")) S.moisOuvert = false;
    if (S.triOuvert && !E.querySelector(".vue.on .tris")) S.triOuvert = false;
    if (S.moisOuvert && !t.closest(".calm,[data-a='mois']")) { S.moisOuvert = false; rendu(); e.stopPropagation(); e.preventDefault(); return; }
    if (S.triOuvert && !t.closest(".tris,[data-a='tri-menu']")) { S.triOuvert = false; rendu(); e.stopPropagation(); e.preventDefault(); } }, true);

  /* 2 · un créneau vide : nouveau rendez-vous, ou bloquer ce créneau */
  E.addEventListener("touchstart", e => { window.__s5t = e.target.closest ? e.target.closest(".pl") : null; window.__s5d = Date.now(); }, { passive: true, capture: true });
  let BL = { m: 0, d: 60 };
  /* 23/11 (Marie) : les rendez-vous tombent souvent à 10h15, 10h45. 1) Si la cliente d'avant finit dans la demi-heure touchée, on démarre juste après elle ;
     2) 4 boutons au quart d'heure (10h · 10h15 · 10h30 · 10h45) pour changer l'heure d'un seul geste (cases de 15 min = trop petites pour le doigt). */
  const hC = m => Math.floor(m / 60) + "h" + (m % 60 ? p2(m % 60) : "");
  /* 22/12 (Marie : « demain je finis à 17h30, je voulais mettre quelqu'un à 17h30 […] ça m'affiche 18h ») : sous un rendez-vous, l'heure où il finit
     n'avait que 12 px (Semaine) à 20 px (Jour) de haut. Toucher dans les 45 min qui suivent la fin d'un rendez-vous = juste après lui.
     t = l'heure exacte sous le doigt ; null = pas de rendez-vous juste au-dessus. */
  /* 24/12 (Marie : « je clique sur un carré pour mettre ma pause […] elle commence vers le bas […] on clique sur les deux carrés ») : 60 min = les DEUX carrés
     sous la cliente. Avec 45, toucher le bas du 2e carré d'un trou d'1 h donnait 12h30 au lieu de 12h ; l'autre heure reste dans les 4 boutons. */
  const APRES = 60;
  const justeApres = (t, jour) => {
    const R = S.rdv.filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), jour) && !(!r.cliente_id && /^(Fermé|🔒)/.test(r.titre || "")))
      .map(r => { const d = new Date(r.debut), f = new Date(r.fin); return [d.getHours() * 60 + d.getMinutes(), memeJour(d, f) ? f.getHours() * 60 + f.getMinutes() : 1440]; });
    const f = Math.max(-1, ...R.map(x => x[1]).filter(x => x <= t));
    return f >= 0 && t - f < APRES && !R.some(x => x[0] <= f && x[1] > f) ? f : null;
  };
  window.__justeApres = justeApres;   /* la même règle en 3 jours et en Semaine (agenda-vues.js) */
  /* 24/12 : l'heure que la fenêtre va proposer, calculée à part : la case foncée sous le doigt (heure-visee.js) montre exactement la même */
  const creneauVise = (m, t, j) => {
    if (t != null) { const f = justeApres(t, j); if (f != null) m = f; }
    const avant = S.rdv.filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), j)).map(r => { const f = new Date(r.fin); return { r, f: f.getHours() * 60 + f.getMinutes() }; })
      .filter(x => x.f >= m && x.f < m + 30).sort((a, b) => b.f - a.f)[0];
    return { m: avant ? avant.f : m, avant };
  };
  window.__creneauVise = creneauVise;
  const feuilleCreneau = (m, t) => { const j = S.jour, vise = creneauVise(m, t, j), avant = vise.avant; m = vise.m;
    BL = { m, d: 60, base: Math.floor(m / 60) * 60, apM: m, apres: avant && avant.r.cliente_id ? String(nomRdv(avant.r)).split(" ")[0] : "" };
    /* 22/12 : juste après un rendez-vous, les 4 boutons partent de sa fin (17h30 · 17h45 · 18h · 18h15) : les quarts d'heure d'avant sont pris par lui */
    const quarts = avant ? [m, ...[1, 2, 3].map(q => Math.floor(m / 15) * 15 + 15 * q)] : [0, 15, 30, 45].map(q => BL.base + q);
    /* 22/12 (Marie : « pour une fille qui coupe la réservation en ligne, le En prio, il sert à rien […] à la place, tu mets Bloquer, et Nouveau rendez-vous, tu le mets tout seul ») :
       réservation en ligne coupée → « Nouveau rendez-vous » seul sur sa ligne, « Bloquer » dans la 1re tuile à la place d'« En prio ».
       Pas de site en ligne : « En prio » reste, la toucher explique qu'il faut un site (en-prio.js) */
    const prio = !!(window.EnPrio && EnPrio.cas() !== "coupe");
    /* 25/11 (Marie, maquette site/idees/idee-creneau-date.html, version C) : en haut, la date en grand ; l'heure n'est que dans les 4 boutons */
    ouvre(`<h3 id="s5-h" class="s5-date">${JOURS[(j.getDay() + 6) % 7]} ${j.getDate()} ${MOIS[j.getMonth()]}</h3><div id="s5-ap" class="s5-ap">${BL.apres ? "juste après " + esc(BL.apres) : ""}</div>
      <div class="s5-quarts">${quarts.filter(q => q < 1440).map(q => `<button data-s5="quart" data-m="${q}" class="${q === m ? "on" : ""}">${hC(q)}</button>`).join("")}</div>
      <div class="s5-haut">${/* 20/12 (Marie : « si je veux juste bloquer, on fait comment ? » ; « Bloquer, on le met avant le bouton Nouveau rendez-vous ») : pilule blanche à gauche, ouvre « Rendez-vous perso » à l'heure touchée (nouveau-rdv.js, data-s5="perso") */""}${prio ? `<button class="btn clair s5-bloq" data-s5="perso" aria-label="Bloquer ce moment"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><span>Bloquer</span></button>` : ""}<button class="btn s5-nouv" data-s5="rdv">Nouveau rendez-vous</button></div>
      <div class="s5-deux s5-tuiles">${/* 20/12 (D353, Marie : « ça fait beaucoup d'écriture », « je préfère les tuiles » ; « En prio » à gauche pour le pouce, puis Enregistrer, Copier, Pause) : 4 tuiles, icône + un mot */""}${prio ? `<button class="s5-tu${window.EnPrio && EnPrio.est(j, m) ? " on" : ""}" data-s5p="prio" aria-pressed="${window.EnPrio && EnPrio.est(j, m) ? "true" : "false"}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg><span>En prio</span></button>` : `<button class="s5-tu" data-s5="perso" aria-label="Bloquer ce moment"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><span>Bloquer</span></button>`}<button class="s5-tu" data-s5p="image" aria-label="Enregistrer l’image"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5v11M7.5 10.5 12 15l4.5-4.5"/><path d="M4.5 15.5v2a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-2"/></svg><span>Enregistrer</span></button><button class="s5-tu" data-s5p="copie" aria-label="Copier la dispo"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="3"/><path d="M15.5 8.5V6.5a3 3 0 0 0-3-3h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h2"/></svg><span>Copier</span></button>${/* 22/12 (Marie : « je bosse pas le samedi normalement, sauf que ce jour-là, j'ai décidé de bosser ») : « Pause » tous les jours, même un jour de repos (avant : seulement un jour ouvert) */""}${window.PS ? `<button class="s5-tu" data-s5p="pause" aria-label="Prendre comme pause"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 9.5h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 11h1.3a2.6 2.6 0 0 1 0 5.2h-1.6"/><path d="M8.5 3.5c-.7.9.7 1.6 0 3M12 3.5c-.7.9.7 1.6 0 3"/></svg><span>Pause</span></button>` : ""}</div>`); };
  { const st = document.createElement("style"); st.textContent = `
#E .feuille h3.s5-date{font-size:24px;margin:6px 0 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .feuille .s5-ap{text-align:center;font-size:13px;color:var(--gris);margin-top:2px}#E .feuille .s5-ap:empty{display:none}
.s5-quarts{display:flex;gap:7px;margin-top:14px}
.s5-quarts button{flex:1;min-width:0;height:42px;border-radius:999px;border:1px solid rgba(30,28,27,.14);background:#fff;font:inherit;font-size:15px;font-weight:500;color:var(--v-fonce,#1E1C1B);padding:0;font-variant-numeric:tabular-nums;transition:transform .1s,background .15s,color .15s;-webkit-tap-highlight-color:transparent}
.s5-quarts button:active{transform:scale(.94)}
.s5-quarts button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:var(--v-fonce,#1E1C1B)}`; document.head.appendChild(st); }
  window.__feuilleCreneau = feuilleCreneau;   /* 22/11 : la même fenêtre quand on touche une heure en vue Semaine (agenda-vues.js) */
  /* 23/11 (Marie) : « jusqu'à la fin de la journée » = jusqu'à l'heure de fermeture du jour (ses horaires) ; sans horaires, ou si c'est déjà fermé : minuit */
  const finJour = () => { const hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && brouillon() || {}).horaires || [])[(S.jour.getDay() + 6) % 7], f = hor && hor.f ? +String(hor.f).slice(0, 2) * 60 + +String(hor.f).slice(3, 5) : 0; return f > BL.m ? f : 23 * 60 + 59; };
  const debJour = () => { const hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && brouillon() || {}).horaires || [])[(S.jour.getDay() + 6) % 7], d = hor && hor.d ? +String(hor.d).slice(0, 2) * 60 + +String(hor.d).slice(3, 5) : 0; return d || 0; };
  const feuilleBloquer = () => ouvre(`<h3 class="bl-t">${BL.tj ? "Bloquer la journée" : "Bloquer à partir de " + hM(BL.m)}</h3><div class="sous">Personne ne pourra réserver ${BL.tj ? "ce jour-là (tes rendez-vous déjà pris restent)" : "sur ce créneau"}.</div>
      <div class="su-puces bl-3x3">${[[30, "30 min"], [60, "1 h"], [90, "1 h 30"], [120, "2 h"]].map(x => `<button data-s5="bl-d" data-d="${x[0]}" class="${BL.d === x[0] && !BL.libre && !BL.fj && !BL.tj ? "on" : ""}">${x[1]}</button>`).join("")}<button data-s5="bl-fj" class="${BL.fj && !BL.tj ? "on" : ""}">${finJour() >= 23 * 60 + 59 ? "Jusqu’à minuit" : "Jusqu’à " + hM(finJour()).replace("h00", "h")}</button><button data-s5="bl-libre" class="${BL.libre ? "on" : ""}">Autre…</button><button data-s5="bl-tj" class="bl-tj${BL.tj ? " on" : ""}">Toute la journée</button></div>
      ${BL.libre ? `<div class="lab2">Jusqu’à</div><input class="champ" id="bl-fin" type="time" step="300" value="${hM(Math.min(23 * 60 + 55, BL.m + BL.d)).replace("h", ":").padStart(5, "0")}" style="font-size:16px;width:100%;box-sizing:border-box;-webkit-appearance:none;appearance:none;display:block">` : ""}
      <div class="lab2">Pourquoi ? <small style="text-transform:none;letter-spacing:0;opacity:.6">facultatif</small></div><input class="champ" id="bl-n" maxlength="40" placeholder="Pause, médecin, formation…" value="${esc(BL.n || "")}" style="font-size:16px;width:100%;box-sizing:border-box">
      <button class="btn" data-s5="bl-ok" style="margin-top:16px">Bloquer</button>`);

  /* 24/11 nuit (Marie) : « Partager cette dispo » → l'image « Nouvelle dispo · mardi 16 décembre · 10H30 » (dispos.js) */
  { const st = document.createElement("style"); st.textContent = `#E .s5-part{display:flex;align-items:center;justify-content:center;gap:8px}
/* 06/12 (Marie) : « Rendez-vous perso » écrit en bleu, « Partager cette dispo » en blanc */
html body #E#E .feuille .btn[data-s5="perso"]{color:var(--n9-bleu,#2F4C7A)!important;font-weight:500}
html body #E#E .feuille .btn.s5-part{background:#fff!important;box-shadow:none!important}
/* 09/12 (Marie : « à la place de Nouveau rendez-vous et Rendez-vous perso […] une pilule qui est longue ») : un seul bouton, en longue pilule ; Cliente / Perso se choisit dedans, avec la pilule à droite du champ (comme depuis le +) */
html body #E#E .feuille :is(.btn.s5-nouv,.btn.s5-part){border-radius:999px!important}
/* 20/12 : « Bloquer » | « Nouveau rendez-vous » sur une ligne, même hauteur */
#E .s5-haut{display:flex;gap:8px;margin-top:16px}
html body #E#E .feuille .s5-haut .btn{margin:0!important;border-radius:999px!important;white-space:nowrap;transition:transform .1s ease-out}
html body #E#E .feuille .s5-haut .btn:active{transform:scale(.97)}
html body #E#E .feuille .s5-haut .btn.s5-nouv{flex:1 1 auto;min-width:0}
html body #E#E .feuille .s5-haut .btn.s5-bloq{flex:none;width:auto;padding-left:18px!important;padding-right:18px!important;display:flex;align-items:center;justify-content:center;gap:6px;background:#fff!important;box-shadow:none!important;color:var(--n9-nuit,#1C2B4B)!important;font-weight:400}
#E .s5-haut .s5-bloq svg{flex:none}
@media (max-width:359px){html body #E#E .feuille .s5-haut .btn.s5-bloq{padding-left:14px!important;padding-right:14px!important}#E .s5-haut .s5-bloq svg{display:none}}
/* 11/12 : Copier la dispo | Enregistrer l’image, côte à côte, même hauteur ; appui = petit enfoncement */
#E .s5-deux{display:flex;gap:8px;margin-top:8px}
html body #E#E .feuille .s5-deux .btn.s5-part{flex:1 1 0;min-width:0;margin:0!important;padding-left:10px!important;padding-right:10px!important;gap:6px;font-size:15px;white-space:nowrap;transition:transform .1s ease-out}
html body #E#E .feuille .s5-deux .btn.s5-part:active{transform:scale(.97)}
#E .s5-deux .s5-part svg{flex:none}
#E .s5-deux .s5-part span{overflow:hidden;text-overflow:ellipsis}
/* 15/12 : « Prendre comme pause » en 2e ligne DANS .s5-deux (l'Ajout rapide se colle juste après .s5-deux, ajout-rapide.js) */
#E .s5-deux{flex-wrap:wrap}
html body #E#E .feuille .s5-deux .btn.s5-part.s5-pause{flex:1 1 100%}
/* petit iPhone (320) : sans le petit dessin, pour que « Enregistrer l’image » tienne en entier */
@media (max-width:359px){html body #E#E .feuille .s5-deux .btn.s5-part{font-size:14.5px!important;padding-left:6px!important;padding-right:6px!important}#E .s5-deux .s5-part svg{display:none}}
/* 20/12 (D353) : les 4 tuiles blanches, icône + un mot dedans (comme dans Plans) ; « En prio » allumée = bleu */
#E .s5-deux.s5-tuiles{display:flex;flex-wrap:nowrap;gap:8px;margin-top:8px}
#E .s5-tuiles .s5-tu{flex:1 1 0;min-width:0;height:66px;border:0;border-radius:18px;background:#fff;color:var(--n9-nuit,#1C2B4B);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:0 2px;font:inherit;font-size:12.5px;line-height:1.1;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,background .15s,color .15s;cursor:pointer}
#E .s5-tuiles .s5-tu:active{transform:scale(.96)}
#E .s5-tuiles .s5-tu svg{width:22px;height:22px;flex:none}
#E .s5-tuiles .s5-tu span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .s5-tuiles .s5-tu.on{background:var(--n9-bleu,#2F4C7A);color:#fff;font-weight:500}
#E .s5-tuiles .s5-tu[disabled]{opacity:.6}
@media (prefers-reduced-motion:reduce){#E .s5-tuiles .s5-tu{transition:none}}
@media (max-width:359px){#E .s5-tuiles .s5-tu{font-size:11.5px;height:62px}#E .s5-tuiles{gap:6px}}`; document.head.appendChild(st); }
  document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-s5p]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const q = E.querySelector('.fc [data-s5="quart"].on'), m = q ? +q.dataset.m : BL.m, d = new Date(S.jour); d.setHours(0, m, 0, 0);
    /* 11/12 : « Copier la dispo » = le même message que « Copier mes dispos » (mes-dispos.js, au « vous », D67), pour une seule heure ; copié dans le toucher */
    /* 15/12 : « Prendre comme pause » = sa pause du jour commence à l'heure choisie (12 h 15 aussi), posée à la main comme au doigt (PS.pose) */
    /* 15/12 nuit (Marie : « 30 minutes, 1 heure, 1 h 30, 2 heures ») : « Prendre comme pause » demande combien de temps (pause-souple.js) */
    /* 20/12 (D353) : « En prio » = cette heure proposée en haut de la réservation en ligne (en-prio.js) */
    if (b.dataset.s5p === "prio") { if (window.EnPrio) EnPrio.touche(b, d); return; }
    if (b.dataset.s5p === "pause") { if (window.PS && PS.feuillePrendre) PS.feuillePrendre(S.jour, m, m === BL.apM); return; }   /* 24/12 : l'heure proposée, pas changée → un petit trou se remplit d'un coup */
    if (b.dataset.s5p === "copie") { const jr = `${JOURS[(d.getDay() + 6) % 7].toLowerCase()} ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`,
        txt = `Bonjour ! Il me reste :\n• ${jr} à ${hC(m)}\nEst-ce que ça vous va ?`, fait = () => dit("Ta dispo est copiée ✓ Colle-la dans ton message");
      const vieux = () => { const z = document.createElement("textarea"); z.value = txt; z.setAttribute("readonly", ""); z.style.cssText = "position:fixed;opacity:0;top:0;left:0"; document.body.appendChild(z); z.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (x) {} z.remove(); ok ? fait() : dit("Je n’arrive pas à copier le message"); };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(fait, vieux); return; } } catch (x) {}
      return vieux(); }
    if (b.disabled || !window.__dispoUne) return;
    const avant = b.innerHTML; b.disabled = true; b.innerHTML = b.classList.contains("s5-tu") ? b.innerHTML.replace(/<span>[^<]*<\/span>/, "<span>Un instant…</span>") : "<span>Un instant…</span>";
    try { await __dispoUne.partage(d); } catch (x) { console.error(x); dit("Oups, l’image ne s’est pas faite. Réessaie."); }
    if (b.isConnected) { b.disabled = false; b.innerHTML = avant; } }, true);

  /* 3 · un petit dessin devant chaque ligne des Réglages */
  const sv = d => `<span class="s5-ic"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
  const IC = [["Mon appli à mes couleurs", '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>'], ["Afficher mon fond", '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 15l5-5 4 4 3-3 6 6"/>'],
    ["Mon salon", '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>'], ["Mes prestations", '<path d="M5 7h14M5 12h14M5 17h9"/>'], ["Réservation en ligne", '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'],
    ["Acompte", '<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9.5a3 3 0 1 0 0 5M8.5 11h4M8.5 13h4"/>'], ["Carte de fidélité", '<path d="M12 20s-7-4.4-9-8.6C1.6 8.3 3.4 5 6.6 5c2 0 3.6 1.1 5.4 3.2C13.8 6.1 15.4 5 17.4 5c3.2 0 5 3.3 3.6 6.4-2 4.2-9 8.6-9 8.6z"/>'],
    ["Rappel la veille", '<path d="M4 5h16v11H9l-5 4z"/>'], ["SMS d’anniversaire", '<path d="M4 10h16v10H4zM12 10v10M3 10V7h18v3"/><path d="M12 7c-2-4-6-2-3 0M12 7c2-4 6-2 3 0"/>'],
    ["Mon bilan", '<path d="M5 20V11M12 20V5M19 20v-6"/>'], ["Mon message de relance", '<path d="M4 12a8 8 0 1 0 3-6"/><path d="M4 5v4h4"/>'], ["Ma caisse", '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M3 10h18"/>'],
    ["Télécharger mes données", '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'], ["Supprimer mon compte", '<path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/>'], ["Besoin d’aide", '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2 1-1.2 1.9M12 17h.01"/>'],
    ["Mentions légales", '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/>'], ["Confidentialité", '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'], ["Se déconnecter", '<path d="M10 4H5v16h5M9 12h11M16 8l4 4-4 4"/>']];
  const dessin = h => h.replace(/(<div class="ligne[^"]*"[^>]*>)(<div class="t">)([^<]+)/g, (tout, a, b, titre) => { const i = IC.find(x => titre.trim().indexOf(x[0]) === 0); return i ? a + sv(i[1]) + b + titre : tout; });
  const re1 = VUES.re; VUES.re = () => dessin(re1());
  const st = document.createElement("style");
  st.textContent = `.s5-ic{flex:none;width:34px;height:34px;border-radius:11px;background:#EDE7E0;display:grid;place-items:center;margin-right:12px;color:var(--v-fonce,#1E1C1B)}.vue[data-p="re"] .ligne{display:flex;align-items:center}.vue[data-p="re"] .ligne>.t{flex:1;min-width:0}
.s5-ou{margin:18px 0 8px;font-size:13px;color:#8A817A;text-align:center}
.s5-srcs{display:flex;justify-content:center;flex-wrap:wrap;gap:7px}
.s5-srcs button{display:flex;align-items:center;gap:7px;height:38px;padding:0 13px;border-radius:999px;background:#fff;border:1px solid rgba(30,28,27,.12);font:inherit;font-size:13.5px;color:var(--v-fonce,#1E1C1B);transition:transform .12s,border-color .2s,background .2s,color .2s}
.s5-srcs button:active{transform:scale(.96)}.s5-srcs button.on{background:var(--v-acc,#B5475E);border-color:#1E1C1B;color:#fff}
.s5-srcs i{width:8px;height:8px;border-radius:50%;flex:none}.s5-srcs button.on i{background:#fff!important}.s5-srcs svg{width:13px;height:13px;flex:none}
.s5-aide.on{margin-top:12px;padding:6px;border-radius:18px;background:#F6F3EF}
.s5-gestes{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px;text-align:left}
.s5-gestes li{display:flex;gap:10px;align-items:flex-start;padding:9px 10px;border-radius:14px;font-size:14px;line-height:1.4;color:var(--v-fonce,#1E1C1B);animation:s5In .28s cubic-bezier(.2,.8,.2,1) both}
.s5-gestes li b{font-weight:500}.s5-gestes li i{flex:none;width:22px;height:22px;border-radius:50%;background:var(--v-acc,#B5475E);color:#fff;display:grid;place-items:center;font-size:11px;font-weight:500;font-style:normal}
.s5-mot{padding:14px 12px 8px;text-align:center;color:var(--v-fonce,#1E1C1B)}
.s5-mot b{display:block;font:700 18px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;text-wrap:balance}.s5-mot span{display:block;margin-top:6px;font-size:15px;line-height:1.35;text-wrap:balance}
html body #E .feuille .s5-net li b{font-weight:600!important}
.s5-note{margin:0;padding:6px 10px 10px;font-size:13px;line-height:1.45;color:var(--v-doux,#6B625C);text-align:left}
.s5-ecrire{display:block;width:calc(100% - 12px);margin:4px 6px 6px;height:42px;border-radius:999px;border:1px solid #1E1C1B;background:#fff;font:inherit;font-size:14px;color:var(--v-fonce,#1E1C1B)}
@keyframes s5In{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.s5-gestes li{animation:none}}
.s5-plus{display:block;width:100%;border:0;background:none;margin-top:8px;padding:6px;font:inherit;font-size:13px;color:var(--v-doux,#6B625C);text-decoration:underline;text-underline-offset:3px}`;
  document.head.appendChild(st);
  /* les lignes ajoutées après coup (SMS d'anniversaire) */
  new MutationObserver(() => document.querySelectorAll('.vue[data-p="re"] .ligne').forEach(l => { if (l.querySelector(".s5-ic")) return; const t = l.querySelector(".t"); if (!t || !t.firstChild) return; const i = IC.find(x => (t.firstChild.textContent || "").trim().indexOf(x[0]) === 0); if (i) l.insertAdjacentHTML("afterbegin", sv(i[1])); })).observe(document.body, { childList: true, subtree: true });

  /* 4 · ajouter plusieurs clientes d'un coup */
  /* 21/11 (Marie) : une majuscule au début de chaque mot, même si on l'a oubliée */
  const maj = s => String(s || "").replace(/(^|[\s'’-])(\p{Ll})/gu, (x, a, b) => a + b.toUpperCase());
  /* 21/11 (Marie) : « @lea.nails » sur une ligne = son Instagram ; une cliente avec seulement son Insta s'appelle « @lea.nails » (comme dans la fiche) */
  const lis = t => t.split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => { let ig = null; l = l.replace(/(^|\s)@([\w.]{2,30})(?=\s|$)/, (x, a, p) => { ig = p.toLowerCase().replace(/\.+$/, ""); return " "; }).trim();
    const m = l.match(/(\+?\d[\d .\-]{7,}\d)\s*$/), tel = m ? m[1].replace(/[.\-]/g, " ").replace(/\s+/g, " ").trim() : null, nom = (m ? l.slice(0, m.index) : l).replace(/[;,\t]+/g, " ").trim().split(/\s+/).filter(Boolean);
    const c = nom.length ? { prenom: maj(nom[0]), nom: maj(nom.slice(1).join(" ")) || null, telephone: tel } : ig ? { prenom: "@" + ig, nom: null, telephone: tel } : null; if (c && ig) c.instagram = ig; return c; }).filter(Boolean);
  /* 21/11 (Marie) : texte copié depuis une capture d'écran (iPhone : Photos › reste appuyée sur le texte › Copier).
     On enlève ce qui n'est pas une cliente (boutons d'Insta, heure, nombre d'abonnées…) et on met chaque pseudo avec le prénom écrit juste en dessous. */
  const BOUTONS = /^(suivre( en retour)?|suivi(\(e\)|e)?|abonn[ée]+(\(e\))?s?|abonnements?|supprimer|retirer|message|[ée]crire|rechercher|voir tout|tout voir|suggestions?( pour (vous|toi))?|cat[ée]gories|follow( back)?|following|followers|remove|search|partager|ajouter|modifier|annuler|ok)$/i;
  const deColle = t => { const L = String(t || "").split(/\r?\n/).map(l => l.replace(/[\p{Extended_Pictographic}‍️•·✓✔|]+/gu, " ")
        .replace(/\s+(suivre( en retour)?|suivi\(e\)|suivie?|abonn[ée]+(\(e\))?|supprimer|retirer|message)\s*$/i, "").replace(/\s+/g, " ").trim())
      .filter(l => l && /\p{L}/u.test(l) && !BOUTONS.test(l) && !/^\d{1,2}[:h]\d{2}\b/.test(l) && !/^[\d\s.,]+\s*(k|m|mille)?\s*(abonn|publication|follow|post)/i.test(l) && !/^[<>‹›←…\s]+$/.test(l));
    const pseudo = l => /^@?[a-z0-9._]{2,30}$/.test(l) && (/^@/.test(l) || /[._\d]/.test(l)), sortie = [];
    for (let i = 0; i < L.length; i++) { const l = L[i];
      if (pseudo(l)) { const p = "@" + l.replace(/^@/, ""), s = L[i + 1]; if (s && !pseudo(s)) { sortie.push(s + " " + p); i++; } else sortie.push(p); }
      else sortie.push(l); }
    const avecNom = new Set(sortie.filter(l => !/^@/.test(l)).map(l => (l.match(/@[\w.]+$/) || [""])[0]).filter(Boolean));
    return sortie.filter((l, i) => !(/^@[\w.]+$/.test(l) && avecNom.has(l)) && sortie.indexOf(l) === i).join("\n"); };
  /* les fichiers : une fiche contact de l'iPhone (.vcf) ou un tableau (.csv, Excel « enregistrer en CSV ») */
  const deVcf = t => t.replace(/\r?\n[ \t]/g, "").split(/BEGIN:VCARD/i).slice(1).map(c => { const v = k => { const m = c.match(new RegExp("^" + k + "(?:;[^:\\n]*)?:(.*)$", "im")); return m ? m[1].trim() : ""; };
      const n = v("N").split(";"), fn = v("FN"), tel = v("TEL"); let prenom = (n[1] || "").trim(), nom = (n[0] || "").trim(); if (!prenom && fn) { const w = fn.split(/\s+/); prenom = w.shift(); nom = w.join(" "); }
      return prenom ? `${prenom} ${nom}`.trim() + (tel ? " " + tel : "") : ""; }).filter(Boolean).join("\n");
  const deCsv = t => { const L = t.split(/\r?\n/).filter(x => x.trim()), sep = (L[0] || "").split(";").length > (L[0] || "").split(",").length ? ";" : ",", cols = L.map(l => l.split(sep).map(x => x.replace(/^"|"$/g, "").trim()));
      const h = (cols[0] || []).map(x => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")), i = r => h.findIndex(x => r.test(x)), ip = i(/prenom|first/), inn = i(/^nom|last|family/), it = i(/tel|phone|mobile|portable/), entete = ip >= 0 || inn >= 0 || it >= 0;
      return (entete ? cols.slice(1) : cols).map(c => entete ? [c[ip] || "", c[inn] || "", c[it] || ""].join(" ").trim() : c.join(" ").trim()).filter(Boolean).join("\n"); };
  /* 21/11 (Marie) : ce qu'elle a écrit dans « Importer » est gardé (fenêtre fermée, appli quittée pour Insta…) jusqu'à « Ajouter » */
  const BR = "loginail-import-brouillon", brLit = () => { try { return localStorage.getItem(BR) || ""; } catch (e) { return ""; } }, brEcrit = v => { try { v ? localStorage.setItem(BR, v) : localStorage.removeItem(BR); } catch (e) {} };
  const feuillePlusieurs = () => { pl0(); const z = E.querySelector("#s5-liste"); if (z && brLit()) { z.value = brLit(); z.dispatchEvent(new Event("input", { bubbles: true })); } };
  /* 21/11 (Marie) : comme sur loginail.fr « Créer mon site » : une pastille par appli, « Touche la tienne », et les étapes VRAIES de chaque appli
     (vérifiées le 21/11 dans leurs pages d'aide : Planity et Booksy n'ont pas de bouton pour la pro, il faut leur écrire ; Treatwell et Fresha, oui) */
  const IMP = {
    planity: { n: "Planity", c: "#1E1C1B", mail: "contact@planity.com", h: ["Écrire un mail ? La flemme.", "Du coup, on l’a fait à ta place."], bt: "Ouvrir le mail tout prêt",
      t: ["Envoie-le depuis <b>l’adresse mail de ton compte Planity</b>. Pas la peine d’appeler, ils disent non.", "Ils t’envoient ton fichier, ou ils activent pour toi le bouton <b>Clients › Fichier client › Gestion › Exporter</b>.", "Reviens ici avec le fichier, et on range tes clientes."],
      note: "On leur demande aussi tes rendez-vous à venir, pour que tu puisses les recopier. En attendant, écris déjà à la main tes clientes de cette semaine." },
    booksy: { n: "Booksy", c: "#2E7D74", mail: "info.fr@booksy.com", h: ["Booksy aussi veut un mail.", "T’inquiète, on l’a écrit aussi."], bt: "Ouvrir le mail tout prêt", t: ["Envoie-le depuis <b>l’adresse mail de ton compte Booksy</b>. Tu étais chez Kiute ? C’est pareil.", "Ils t’envoient <b>la liste de tes clientes</b> par mail.", "Reviens ici avec le fichier, et on range tes clientes."] },
    treatwell: { n: "Treatwell", c: "#E5674A", t: ["Sur un <b>ordinateur</b>, connecte-toi à Treatwell Connect avec le compte <b>propriétaire</b>.", "Onglet <b>Clients</b> en haut, puis <b>Exporter</b> en bas à droite : le fichier se télécharge.", "Sur cet ordinateur, ouvre <b>app.loginail.fr</b>, puis Clientèle › Importer › <b>Choisir un fichier</b>."] },
    fresha: { n: "Fresha", c: "#6B5CE7", h: ["Fresha ? Même pas de mail.", "Trois touches, et c’est plié."], t: ["Dans l’appli Fresha, touche <b>Clients</b> en bas.", "Touche les <b>3 points</b> en haut à droite, puis <b>CSV</b>.", "Enregistre-le dans <b>Fichiers</b>, reviens ici, et on range tes clientes."] },
    contacts: { n: "Mes contacts", ic: '<circle cx="8" cy="5.6" r="2.6"/><path d="M3 13.6c.6-2.6 2.6-3.9 5-3.9s4.4 1.3 5 3.9"/>', t: ["Ouvre <b>Contacts</b> sur ton iPhone et touche <b>Listes</b> en haut à gauche.", "Reste appuyée sur une liste (« Tous les contacts », ou une liste « Clientes »), puis touche <b>Exporter</b>.", "<b>Enregistrer dans Fichiers</b>, reviens ici et touche <b>Choisir un fichier</b>."] },
    autre: { n: "Autre appli", ic: '<path d="M6.5 9.5l3-3M7 4.5l1.2-1.2a2.8 2.8 0 0 1 4 4L11 8.5M9 11.5l-1.2 1.2a2.8 2.8 0 0 1-4-4L5 7.5"/>', t: ["Écris au <b>service client</b> de ton appli de réservation.", "Demande <b>l’export de ton fichier clients</b> (Excel ou CSV). Ce sont tes données : la loi (RGPD) l’oblige à te les donner.", "Enregistre le fichier, reviens ici et touche <b>Choisir un fichier</b>."] } };
  const MAILIMP = "Bonjour,%0A%0AJe souhaite récupérer mon fichier clients (prénoms, noms, téléphones) en fichier Excel ou CSV.%0A%0AMerci !";
  /* 24/12 (Marie : « Oui, améliore-le ») : un seul mail à Planity pour tout demander : le fichier, le bouton « Exporter » et les rendez-vous. Chez eux, les deux exports
     s'activent seulement sur demande, par mail, depuis l'adresse du compte (aide Planity du 14/09/2026 pour les clientes, du 02/11/2026 pour les rendez-vous).
     Rien n'est promis sur les rendez-vous à venir : leur aide ne dit pas s'ils y sont, donc on le demande clairement. */
  const mailPlanity = () => { const nom = String((typeof legal === "function" && legal().salon) || "").trim();
    return encodeURIComponent(`Bonjour,

Je suis responsable ${nom ? `de l’établissement « ${nom} »` : "de mon établissement"} et je vous écris depuis l’adresse e-mail de mon compte Planity.

Pouvez-vous, s’il vous plaît :

1. m’envoyer mon fichier clients complet (prénoms, noms, téléphones), en Excel ou CSV ;
2. activer le bouton « Exporter » dans Clients, Fichier client, Gestion ;
3. activer l’export des détails de mes rendez-vous, et me dire comment y avoir aussi ceux à venir.

Merci beaucoup !`); };
  const impAide = k => { const A = IMP[k]; return (A.h ? `<div class="s5-mot"><b>${A.h[0]}</b><span>${A.h[1]}</span></div>` : "") + `<ol class="s5-gestes${A.h ? " s5-net" : ""}">${A.t.map((x, i) => `<li style="animation-delay:${i * 60}ms"><i>${i + 1}</i><span>${x}</span></li>`).join("")}</ol>`
    + (A.mail ? `<button class="s5-ecrire" data-href="mailto:${A.mail}?subject=${encodeURIComponent(k === "planity" ? "Mon fichier clients et mes rendez-vous" : "Mon fichier clients")}&body=${k === "planity" ? mailPlanity() : MAILIMP}">${A.bt || "Écrire à " + A.n}</button>` : "")
    + (A.note ? `<p class="s5-note">${A.note}</p>` : ""); };
  const pl0 = () => ouvre(`<h3>Importer mes clientes</h3><div class="sous">Pour ne pas tout retaper quand tu commences.</div>
      <p class="s5-ou">Touche la tienne pour voir où trouver le fichier :</p>
      <div class="s5-srcs">${Object.keys(IMP).map(k => `<button type="button" data-s5i="${k}">${IMP[k].ic ? `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3">${IMP[k].ic}</svg>` : `<i style="background:${IMP[k].c}"></i>`}${IMP[k].n}</button>`).join("")}</div>
      <div class="s5-aide" id="s5-aide"></div>
      <label class="btn" style="display:block;margin-top:14px;text-align:center;cursor:pointer">Choisir un fichier<input type="file" id="s5-fic" accept=".vcf,.csv,.txt,.xlsx,.xls,text/vcard,text/csv,text/plain,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" hidden></label>
      <div class="lab2" style="margin-top:18px">Ou écris-les : une par ligne</div><div class="sous" style="text-align:left;margin:-2px 0 8px;font-size:12.5px">D’abord le prénom, puis le nom, puis le numéro. Le nom et le numéro ne sont pas obligatoires. Astuce : sur une capture d’écran, dans Photos, reste appuyée sur un mot, « Tout sélectionner », « Copier », puis colle ici.</div>
      <textarea class="msg" id="s5-liste" autocapitalize="words" style="height:150px" placeholder="Prénom Nom Téléphone&#10;&#10;Par exemple :&#10;Jade Martin 06 12 34 56 78&#10;Inès Moreau&#10;Sarah"></textarea>
      <button class="btn" data-s5="pl-ok" style="margin-top:12px" disabled>Ajouter</button>`);
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-s5i]"); if (!b) return; e.stopPropagation();
    const z = E.querySelector("#s5-aide"), on = !b.classList.contains("on"); E.querySelectorAll("[data-s5i]").forEach(x => x.classList.toggle("on", on && x === b));
    z.innerHTML = on ? impAide(b.dataset.s5i) : ""; z.classList.toggle("on", on); }, true);
  /* 21/11 : Planity et Treatwell donnent souvent un fichier Excel : on le lit aussi (le lecteur ne se charge que ce jour-là) */
  let XLP = null; const xlsx = () => XLP || (XLP = new Promise((ok, ko) => { if (window.XLSX) return ok(window.XLSX); const sc = document.createElement("script"); sc.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"; sc.onload = () => ok(window.XLSX); sc.onerror = () => { XLP = null; ko(); }; document.head.appendChild(sc); }));
  document.addEventListener("change", async e => { if (e.target.id !== "s5-fic") return; const f = e.target.files && e.target.files[0]; if (!f) return; e.target.value = "";
    const met = t => { const l = /BEGIN:VCARD/i.test(t) ? deVcf(t) : deCsv(t), z = E.querySelector("#s5-liste"); if (!l || !z) return dit("Aucune cliente trouvée dans ce fichier"); z.value = (z.value.trim() ? z.value.trim() + "\n" : "") + l; z.dispatchEvent(new Event("input", { bubbles: true })); dit("Vérifie la liste, puis touche « Ajouter »"); };
    if (/\.xlsx?$/i.test(f.name) || /sheet|excel/i.test(f.type)) { try { const X = await xlsx(), w = X.read(await f.arrayBuffer(), { type: "array" }); met(X.utils.sheet_to_csv(w.Sheets[w.SheetNames[0]], { FS: ";", blankrows: false })); } catch (x) { dit("Ce fichier Excel ne s’ouvre pas. Réessaie avec Internet."); } return; }
    const r = new FileReader(); r.onload = () => met(String(r.result || "")); r.readAsText(f); });
  const cl1 = VUES.cl; VUES.cl = () => { const h = cl1(), rep = "Ajouter une fiche</button>"; return h.includes(rep) && S.clientes.length < 10 && !S.cherche.trim() ? h.replace(rep, rep + `<button class="s5-plus" data-s5="plusieurs">J’ai déjà des clientes : les importer</button>`) : h; };
  const re2 = VUES.re; VUES.re = () => { const h = re2(), rep = '<div class="k">Mes données</div><div class="liste">'; return h.includes(rep) ? h.replace(rep, rep + `<div class="ligne" data-s5="plusieurs">${sv('<path d="M12 20V9M7 13l5-5 5 5M5 4h14"/>')}<div class="t">Importer mes clientes<span>Depuis mes contacts, un fichier ou une photo</span></div><span class="fl">›</span></div>`) : h; };
  document.addEventListener("paste", e => { if (e.target.id !== "s5-liste") return; const t = e.clipboardData && e.clipboardData.getData("text/plain"); if (!t || !/\n/.test(t)) return; e.preventDefault();
    const z = e.target, propre = deColle(t), a = z.selectionStart, b = z.selectionEnd; z.value = z.value.slice(0, a) + propre + z.value.slice(b); z.selectionStart = z.selectionEnd = a + propre.length; z.dispatchEvent(new Event("input", { bubbles: true })); if (propre) dit("Vérifie la liste, puis touche « Ajouter »"); });
  document.addEventListener("input", e => { if (e.target.id !== "s5-liste") return; brEcrit(e.target.value); const n = lis(e.target.value).length, b = E.querySelector('[data-s5="pl-ok"]'); if (b) { b.disabled = !n; b.textContent = n ? `Ajouter ${n} fiche${n > 1 ? "s" : ""}` : "Ajouter"; } });

  document.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    /* 13/11 (iPhone) : la fenêtre « 13h · nouveau rendez-vous · bloquer » ne s'ouvre que dans l'Agenda, sur la case vraiment touchée */
    const cr = t.closest('.vue.on .pap .pl[data-a="creneau"]'); if (cr && S.onglet === "ag" && !E.querySelector(".vue.on .calm") && (!window.__s5t || window.__s5t === cr || Date.now() - window.__s5d > 1500)) { e.stopPropagation(); e.preventDefault(); const b = cr.getBoundingClientRect(), m0 = +cr.dataset.m; return feuilleCreneau(m0, e.clientY && b.height ? m0 + Math.max(0, Math.min(.99, (e.clientY - b.top) / b.height)) * 30 : null); }
    const a = t.closest("[data-s5]"); if (!a) return; e.stopPropagation(); const k = a.dataset.s5;
    if (k === "quart") { BL.m = +a.dataset.m;
      E.querySelectorAll('[data-s5="quart"]').forEach(b => b.classList.toggle("on", b === a)); const ap = E.querySelector("#s5-ap"); if (ap) ap.textContent = BL.apres ? BL.m === BL.apM ? "juste après " + BL.apres : "\u00A0" : "";   /* 22/12 : la ligne garde sa place (la fenêtre ne change plus de hauteur) */ }
    else if (k === "rdv") feuilleNouveau(BL.m);
    else if (k === "bloquer") feuilleBloquer();
    else if (k === "bl-d") { BL.n = E.querySelector("#bl-n").value; BL.d = +a.dataset.d; BL.libre = false; BL.fj = false; BL.tj = false; feuilleBloquer(); }
    else if (k === "bl-fj") { BL.n = E.querySelector("#bl-n").value; BL.fj = true; BL.libre = false; BL.tj = false; feuilleBloquer(); }
    else if (k === "bl-libre") { BL.n = E.querySelector("#bl-n").value; BL.libre = true; BL.fj = false; BL.tj = false; feuilleBloquer(); }
    /* 02/12 (Marie : « Bloquer doit être aussi "toute la journée" ») : de l'ouverture à la fermeture du jour (sans horaires : de minuit à minuit) ;
       comme « jusqu'au soir », les rendez-vous déjà pris restent, seuls les trous sont bloqués */
    else if (k === "bl-tj") { BL.n = E.querySelector("#bl-n").value; BL.tj = true; BL.fj = true; BL.libre = false; feuilleBloquer(); }
    else if (k === "bl-ok") { if (BL.tj) { BL.m = debJour(); } if (BL.libre) { const v = (E.querySelector("#bl-fin").value || "").split(":").map(Number); const f = v[0] * 60 + (v[1] || 0); if (!(f > BL.m)) return dit("L’heure de fin doit être après " + hM(BL.m)); BL.d = f - BL.m; } else if (BL.fj) BL.d = finJour() - BL.m;
      const deb = new Date(S.jour); deb.setHours(0, BL.m, 0, 0); const fin = new Date(+deb + BL.d * 60000), note = (E.querySelector("#bl-n").value || "").trim();
      const genes = S.rdv.filter(r => r.statut !== "annule" && new Date(r.debut) < fin && new Date(r.fin) > deb).sort((x, y) => new Date(x.debut) - new Date(y.debut));
      /* 23/11 (Marie) : « jusqu'à la fin de journée » bloque tous les trous libres ; les rendez-vous déjà pris restent */
      let morceaux = [[deb, fin]];
      if (genes.length && !BL.fj) return dit("Il y a déjà un rendez-vous sur ce créneau");
      if (genes.length) { morceaux = []; let c = deb; genes.forEach(r => { const x = new Date(r.debut), y = new Date(r.fin); if (x > c) morceaux.push([c, x]); if (y > c) c = y; }); if (fin > c) morceaux.push([c, fin]); morceaux = morceaux.filter(m => m[1] - m[0] >= 5 * 60000); if (!morceaux.length) return dit("Ta journée est déjà pleine jusqu’au soir"); }
      a.disabled = true; const { error } = await sb.from("rendez_vous").insert(morceaux.map(m => ({ cliente_id: null, prestation_id: null, titre: note || "Bloqué", debut: m[0].toISOString(), fin: m[1].toISOString(), prix: null })));
      if (error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); } await chargeSemaine(); chargeVisites(); ferme(); rendu(); dit(BL.tj ? (genes.length ? "Journée bloquée ✓ Tes rendez-vous restent" : "Journée bloquée ✓") : BL.fj ? (genes.length ? "Bloqué jusqu’au soir ✓ Tes rendez-vous restent" : "Bloqué jusqu’au soir ✓") : "Créneau bloqué ✓"); }
    else if (k === "plusieurs") feuillePlusieurs();
    else if (k === "pl-ok") { const deja = new Set(S.clientes.map(c => nomCli(c).toLowerCase())), igDeja = new Set(S.clientes.map(c => c.instagram).filter(Boolean)), l = lis(E.querySelector("#s5-liste").value).filter((c, i, t) => !deja.has(nomCli(c).toLowerCase()) && !(c.instagram && igDeja.has(c.instagram)) && t.findIndex(x => nomCli(x).toLowerCase() === nomCli(c).toLowerCase()) === i); if (!l.length) return dit("Ces clientes sont déjà dans ta liste"); a.disabled = true; a.textContent = "Un instant…";
      const { data: neuves, error } = await sb.from("clientes").insert(l).select(); if (error) { a.disabled = false; a.textContent = "Ajouter"; return dit("Oups, ça n’a pas marché. Réessaie."); }
      const { data, error: e2 } = await sb.from("clientes").select("*").order("prenom"); if (!e2 && data) S.clientes = data; else S.clientes = S.clientes.concat(neuves || []);   /* 04/12 (T-46) : jamais vidée si la relecture rate */
      brEcrit(""); ferme(); rendu(); dit(l.length > 1 ? l.length + " fiches ajoutées ✓" : "Fiche ajoutée ✓"); }
  }, true);
})();

/* ===== 13/11 (Marie, essai sur iPhone) : « Réservé en ligne » en noir · le mois se change en glissant · la barre du bas rétrécit quand on descend ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.en-ligne{background:var(--v-acc,#B5475E)!important;color:#fff!important}.pr.ligne-en{box-shadow:inset 3px 0 0 #1E1C1B!important}
.ong.o1{transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s;transform-origin:50% 100%}.ong.o1.mini{transform:scale(.8);opacity:.94}`;
  document.head.appendChild(st);
  /* le mois : glisser à gauche = mois d'après, à droite = mois d'avant.
     18/11 (Marie : « le swipe du calendrier n'est pas joli ») : comme la semaine, le mois suit le doigt et le mois voisin arrive collé à côté
     (les flèches ‹ › font le même glissement). */
  const GM = 18;
  const grilleDe = dt => { const v = S.moisVu; S.moisVu = dt; const h = calMois(); S.moisVu = v; const d = document.createElement("div"); d.innerHTML = h; return d.querySelector(".calm>div:nth-child(2)"); };
  const prepMois = c => { const g = c.querySelector(":scope>div:nth-child(2)"); if (!g || g.querySelector(":scope>.mo-v")) return g;
    c.style.overflow = "hidden"; g.style.position = "relative"; const v = S.moisVu;
    [-1, 1].forEach(d => { const n = grilleDe(new Date(v.getFullYear(), v.getMonth() + d, 1)); if (!n) return; n.classList.add("mo-v"); n.setAttribute("aria-hidden", "true");
      n.style.cssText += `;position:absolute;top:0;left:calc(${d * 100}% + ${d * GM}px);width:100%;pointer-events:none`; g.appendChild(n); });
    return g; };
  let moAnim = false;
  const glisseMois = async (d, g) => { if (moAnim) return; moAnim = true; g = g || prepMois(E.querySelector(".vue.on .calm")); if (!g) { moAnim = false; return; }
    g.style.transition = "transform .28s cubic-bezier(.2,.8,.2,1)"; g.style.transform = `translateX(calc(${-d * 100}% - ${d * GM}px))`;
    await new Promise(r => setTimeout(r, 280)); S.moisVu = new Date(S.moisVu.getFullYear(), S.moisVu.getMonth() + d, 1); moAnim = false; rendu(); };
  let mx = null, my = 0, mBouge = false;
  E.addEventListener("touchstart", e => { mx = e.target.closest && e.target.closest(".calm") && e.touches.length === 1 && !moAnim ? e.touches[0].clientX : null; my = e.touches[0].clientY; mBouge = false; }, { passive: true });
  E.addEventListener("touchmove", e => { if (mx == null) return; const dx = e.touches[0].clientX - mx, dy = e.touches[0].clientY - my;
    if (!mBouge) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; if (Math.abs(dy) >= Math.abs(dx)) { mx = null; return; } mBouge = true; }
    if (e.cancelable) e.preventDefault(); const g = prepMois(E.querySelector(".vue.on .calm")); if (g) { g.style.transition = "none"; g.style.transform = `translateX(${dx}px)`; } }, { passive: false });
  E.addEventListener("touchend", e => { if (mx == null || !mBouge) { mx = null; return; } const dx = e.changedTouches[0].clientX - mx; mx = null; mBouge = false; window.__moAvale = Date.now();
    const g = E.querySelector(".vue.on .calm>div:nth-child(2)"); if (!g) return;
    if (Math.abs(dx) < 45) { g.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)"; g.style.transform = ""; return; }
    glisseMois(dx < 0 ? 1 : -1, g); }, { passive: true });
  document.addEventListener("click", e => { const t = e.target.closest && e.target.closest(".calm"); if (!t) return;
    if (Date.now() - (window.__moAvale || 0) < 400) { e.stopPropagation(); e.preventDefault(); return; }
    const b = e.target.closest('[data-a="mois-nav"]'); if (b) { e.stopPropagation(); e.preventDefault(); glisseMois(+b.dataset.n); } }, true);
  /* la barre du bas : plus petite quand on descend, normale quand on remonte ou tout en haut */
  /* 17/12 (vidéos de Marie : la barre rétrécissait et grandissait à chaque changement d'onglet, ou quand le Planning se plaçait tout seul sur
     la bonne heure) : elle ne change de taille que quand c'est son doigt qui fait défiler (ou l'élan juste après) ; changer d'onglet la remet
     en grand, comme sur l'iPhone. Chaque écran garde sa propre position (avant, une seule pour tous). */
  let dernier = 0, vueVue = null, doigtT = 0, doigtLa = false;
  const doigt = () => { doigtT = Date.now(); };
  E.addEventListener("touchstart", () => { doigtLa = true; doigt(); }, { passive: true, capture: true });
  E.addEventListener("touchmove", doigt, { passive: true, capture: true });
  E.addEventListener("touchend", () => { doigtLa = false; doigt(); }, { passive: true, capture: true });
  E.addEventListener("touchcancel", () => { doigtLa = false; doigt(); }, { passive: true, capture: true });
  E.addEventListener("wheel", doigt, { passive: true, capture: true });
  E.addEventListener("click", e => { if (e.target.closest && e.target.closest(".ong")) { const n = E.querySelector(".ong.o1"); if (n) n.classList.remove("mini"); vueVue = null; } }, true);
  E.addEventListener("scroll", e => { const v = e.target; if (!v.classList || !v.classList.contains("vue")) return; const y = v.scrollTop, n = E.querySelector(".ong.o1"); if (!n) return;
    if (v !== vueVue) { vueVue = v; dernier = y; if (y < 20) n.classList.remove("mini"); return; }   /* un autre écran : on repart de sa position, sans changer la barre */
    const parDoigt = doigtLa || Date.now() - doigtT < 1500;
    if (y < 20) n.classList.remove("mini"); else if (parDoigt && y > dernier + 6) n.classList.add("mini"); else if (parDoigt && y < dernier - 6) n.classList.remove("mini");
    dernier = y; }, true);
})();

/* ===== 13/11 (Marie, essai iPhone 2) : prestations alignées · bouton « Aujourd'hui » dans l'agenda · réglage « Mon agenda suit mes horaires » ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.fc .chips{display:grid!important;grid-template-columns:1fr 1fr;gap:8px}
.fc .chips .chip{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;min-height:52px;padding:9px 12px;border-radius:16px;font-size:13.5px;line-height:1.2;width:100%;box-sizing:border-box}
.fc .chips .chip span{font-size:11.5px;opacity:.6}
.su-auj2{height:42px;padding:0 15px 0 12px;display:inline-flex;align-items:center;gap:6px;border-radius:21px;border:0;background:#fff;color:var(--acc,#B5475E);font:400 14px Jost,sans-serif;white-space:nowrap;overflow:hidden;max-width:160px;cursor:pointer;flex:none;transition:transform .12s}.su-auj2 svg{flex:none}.su-auj2:active{transform:scale(.94)}.su-auj2.arrive{animation:suAuj .26s cubic-bezier(.2,.8,.2,1)}.su-auj2.part{animation:suAuj .2s cubic-bezier(.4,0,1,1) reverse forwards;pointer-events:none}@keyframes suAuj{from{opacity:0;transform:scale(.85);max-width:0;padding:0;margin-right:-8px}to{opacity:1;transform:none;max-width:160px;padding:0 15px 0 12px;margin-right:0}}@media (prefers-reduced-motion:reduce){.su-auj2.arrive{animation:none}.su-auj2.part{display:none}}`;
  document.head.appendChild(st);
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  /* Marie, 17/11 (maquettes/agenda-aujourdhui.html, version A) : le mot « Aujourd’hui » en toutes lettres, seulement quand on regarde un autre jour ;
     il arrive en glissant et repart en glissant (une seule fois, pas à chaque redessin) */
  let loin0 = false;
  const ag0 = VUES.ag; VUES.ag = () => { const h = ag0(), loin = !memeJour(S.jour, new Date()), avant = loin0; loin0 = loin;
    if (!loin && !avant) return h;
    const cl = loin ? (avant ? "" : " arrive") : " part";
    return h.replace('<button data-a="mois"', `<button data-su="auj" aria-label="Revenir à aujourd’hui" class="su-auj2${cl}"${loin ? "" : ' tabindex="-1" aria-hidden="true"'}><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>Aujourd’hui</button><button data-a="mois"`); };
  const re0 = VUES.re; VUES.re = () => { const h = re0(), on = localStorage.getItem("loginail-agenda-horaires") === "oui";
    const l = `<div class="ligne"><div class="t">Veux-tu que ton Planning suive tes horaires ?<span>${on ? "Oui : comme sur ton site" : "Non : de 8 h à 20 h"}</span></div><button class="sw${on ? " on" : ""}" data-su="ag-hor" aria-label="Le Planning suit mes horaires"></button></div>`;
    for (const rep of ['<div class="k">Mes réservations</div><div class="liste">', '<div class="k">Mon salon</div><div class="liste">', '<div class="k">Mes données</div><div class="liste">']) if (h.includes(rep)) return h.replace(rep, rep + l);
    return h; };
  document.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    if (t.closest('[data-su="auj"]')) { e.stopPropagation(); e.preventDefault(); const d = auj(); if (window.__agRevient && window.__agRevient(d)) return; S.jour = d; S.lundi = plusJours(d, -((d.getDay() + 6) % 7)); await chargeSemaine(); rendu(); return; }
    if (t.closest('[data-su="ag-hor"]')) { e.stopPropagation(); e.preventDefault(); const on = localStorage.getItem("loginail-agenda-horaires") === "oui"; localStorage.setItem("loginail-agenda-horaires", on ? "non" : "oui"); rendu(); dit(on ? "Ton Planning va de 8 h à 20 h" : "Ton Planning suit tes horaires"); } }, true);
})();

/* ===== 13/11 (Marie, essai iPhone 3) : heures bien centrées · cliente qu'on retrouve en tapant la 1re lettre · accueil : 5 rendez-vous puis « voir les autres »,
   les anniversaires du jour · « Mon site » : un vrai écran d'attente et une croix propre ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.ecran input[type=time],.ecran input[type=date]{-webkit-appearance:none!important;appearance:none!important;height:52px!important;min-height:52px;line-height:52px!important;padding-top:0!important;padding-bottom:0!important;box-sizing:border-box}
.ecran input[type=time]::-webkit-date-and-time-value,.ecran input[type=date]::-webkit-date-and-time-value{text-align:left;line-height:52px;margin:0;min-height:52px}
.n-sug{display:flex;flex-direction:column;gap:4px;margin-top:6px}.n-sug:empty{display:none}
.n-sug.n-sug-f{position:absolute;left:0;right:0;top:calc(100% + 6px);margin:0;z-index:8;background:#F6F3EF;border-radius:16px;padding:6px;box-shadow:0 18px 36px -14px rgba(30,20,22,.45);animation:nSug .16s ease-out}
.n-sug.n-sug-f button{box-shadow:0 1px 2px rgba(0,0,0,.05)}
.fc .n-sug.n-sug-f{margin:0!important;padding:6px!important;gap:6px!important}
@keyframes nSug{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.n-sug button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:#fff;border-radius:12px;padding:7px 10px;font:inherit;font-size:14px;text-align:left;color:inherit}
.n-sug button i{flex:none;width:26px;height:26px;border-radius:50%;background:#EFE9E2;display:grid;place-items:center;font-style:normal;font-size:11px;font-weight:500}
.n-sug button span{margin-left:auto;font-size:12px;opacity:.5}
.acc-plus{display:block;width:100%;border:0;background:none;padding:12px 0 4px;font:inherit;font-size:13.5px;text-decoration:underline;text-underline-offset:3px;color:var(--v-doux,#6B625C)}
.anv{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:12px 14px;margin:0 0 10px}
.anv .ic{flex:none;width:38px;height:38px;border-radius:50%;background:var(--acc,#B5475E);color:#fff;display:grid;place-items:center}
.anv .t{flex:1;min-width:0;font-size:14px;line-height:1.3}.anv .t span{display:block;font-size:12px;opacity:.6;margin-top:2px}
.anv a,.anv button{flex:none;border:0;background:var(--acc,#B5475E);color:#fff;border-radius:99px;padding:8px 13px;font:inherit;font-size:12.5px;text-decoration:none}
.ms2-grand{padding-top:env(safe-area-inset-top);box-sizing:border-box}
.ms2-grand.ms2-glisse{padding-top:0;background:var(--v-h2,#EEF6FD)}
.ms2-x{top:calc(env(safe-area-inset-top) + 10px)!important;right:12px!important;width:40px!important;height:40px!important;background:#fff!important;color:var(--v-fonce,#1E1C1B)!important;box-shadow:0 8px 20px -8px rgba(0,0,0,.45);font-size:24px!important;line-height:40px!important;z-index:5!important}
/* 29/11 (Marie : « encore le même souci » dans Partager mes dispos) : dans Personnaliser, la croix cachait « J'ai fini » ; la toucher fermait SANS enregistrer
   (le nouveau fond n'arrivait ni dans l'appli, ni sur le site, ni dans la story). La croix passe à gauche, sous LOGINAIL, à côté du téléphone (place vide). */
.ms2-pont .ms2-x{right:auto!important;left:12px!important;top:calc(env(safe-area-inset-top) + 58px)!important}
/* 02/12 (Marie : « la croix en haut à gauche ») : le studio n'a plus LOGINAIL en haut → la croix monte à sa place, à la hauteur de « J'ai fini » (même taille, 40 px),
   en verre comme sur iPhone, et elle réagit dès que le doigt se pose */
.ms2-pont .ms2-x{top:calc(env(safe-area-inset-top) + 9px)!important;background:rgba(255,255,255,.72)!important;-webkit-backdrop-filter:blur(16px) saturate(1.6);backdrop-filter:blur(16px) saturate(1.6);
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 8px 18px -10px rgba(0,0,0,.45)!important;font-size:0!important;display:grid;place-items:center;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
.ms2-pont .ms2-x::before{content:"";position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;background:linear-gradient(45deg,transparent calc(50% - .9px),#1E1C1B 0 calc(50% + .9px),transparent 0),linear-gradient(-45deg,transparent calc(50% - .9px),#1E1C1B 0 calc(50% + .9px),transparent 0)}
/* 14/12 (Marie : « à gauche, c'est toujours la flèche pour revenir en arrière » ; « Oui, une flèche ») : le rond de gauche du studio devient une flèche ‹
   (« J'ai fini » reste à droite, comme sur iPhone) ; même geste qu'avant : on revient à Mon site */
.ms2-pont .ms2-x::before{width:15px;height:15px;margin:-7.5px 0 0 -8.5px;background:#1E1C1B;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M9 1.8L3.8 7l5.2 5.2' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M9 1.8L3.8 7l5.2 5.2' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
.ms2-pont .ms2-x:active{transform:scale(.9)}
.ms2-pont .ms2-x{transition:transform .1s ease-out,opacity .2s ease}.ms2-pont.sansX .ms2-x{opacity:0;pointer-events:none}
@media (prefers-reduced-transparency:reduce){.ms2-pont .ms2-x{background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}}
.ms2-att{position:absolute;inset:0;z-index:4;background:#F6F3EF;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity .35s}
.ms2-att.parti{opacity:0;pointer-events:none}
.ms2-att i{width:62px;height:62px;display:block;animation:ms2p 1.1s ease-in-out infinite}.ms2-att i svg{width:100%;height:100%;display:block}
.ms2-att span{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#8C847D}
@keyframes ms2p{0%,100%{transform:scale(.92);opacity:.85}50%{transform:scale(1);opacity:1}}`;
  document.head.appendChild(st);
  const sansAcc = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  /* la cliente : on tape A → toutes celles dont le prénom ou le nom commence par A */
  /* 22/11 (Marie, iPhone : « quand je tape C, ça monte, puis ça redescend petit à petit ») : la liste des clientes FLOTTE sous la case,
     par-dessus les prestations ; la fenêtre garde toujours la même taille, quel que soit le nombre de clientes proposées */
  const propose = () => { const inp = E.querySelector("#n-cli"), z = E.querySelector("#n-sug"); if (!inp || !z) return; const q = sansAcc(inp.value);
    const rg = inp.parentElement; if (rg && z.parentElement !== rg) { rg.style.position = "relative"; rg.appendChild(z); z.classList.add("n-sug-f"); }
    if (!q) { z.innerHTML = ""; return; }
    /* 22/11 (Marie, iPhone : « une lettre au pif, ça m'a ouvert la page en super grand ») : avec UNE lettre, seulement les prénoms ;
       4 lignes au plus, petites, dans une boîte qui défile : la fenêtre ne grandit plus d'un coup */
    /* 23/11 (Marie : « quand j'ai que l'Insta, la recherche marche pas avec les premières lettres ») : une cliente venue par Insta
       s'appelle « @lea.nails » ; on oublie le « @ » des deux côtés et on cherche aussi dans son Instagram (« lea », « nails ») */
    const sa = t => sansAcc(t).replace(/^@+/, ""), qq = q.replace(/^@+/, "");
    if (!qq) { z.innerHTML = ""; return; }
    const mots = c => { const ig = sa(c.instagram); return [sa(c.prenom), sa(c.nom), sa(nomCli(c)), ig, ...ig.split(/[^a-z0-9]+/)].filter(Boolean); };
    const l = S.clientes.filter(c => qq.length < 2 ? [sa(c.prenom), sa(c.instagram)].some(m => m && m.startsWith(qq)) : mots(c).some(m => m.startsWith(qq)))
      .sort((a, b) => (sa(b.prenom).startsWith(qq) - sa(a.prenom).startsWith(qq)) || sa(nomCli(a)).localeCompare(sa(nomCli(b)), "fr"));
    if (l.length === 1 && sansAcc(nomCli(l[0])) === q) { z.innerHTML = ""; return; }
    z.innerHTML = l.slice(0, 4).map(c => `<button type="button" data-su="n-pick" data-n="${esc(nomCli(c))}"><i>${esc(((String(c.prenom || "").replace(/^@+/, ""))[0] || "") + ((c.nom || "")[0] || "")).toUpperCase()}</i>${esc(nomCli(c))}${c.telephone ? `<span>${esc(c.telephone)}</span>` : ""}</button>`).join("")
      + (l.length > 4 ? `<div class="sous" style="font-size:12px;margin:2px 0 0">+ ${l.length - 4} autre${l.length - 4 > 1 ? "s" : ""} : tape la suite du prénom</div>` : "")
      + (!l.length ? `<div class="sous" style="font-size:12.5px;text-align:left">Aucune cliente à ce nom : elle sera créée.</div>` : ""); };
  document.addEventListener("input", e => { if (e.target.id === "n-cli") propose(); });
  /* l'accueil : les anniversaires du jour, au-dessus de « Aujourd'hui » */
  const acc1 = VUES.acc; VUES.acc = () => { const h = acc1(), t = new Date(), md = String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    const l = S.clientes.filter(c => c.anniversaire && String(c.anniversaire).slice(5, 10) === md); if (!l.length) return h;
    const gateau = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M5 20v-6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6M5 16c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0M12 12V8M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5z"/></svg>';
    const salon = (S.profil && S.profil.nom_salon) || "votre salon";
    const b = l.map(c => { const tel = (c.telephone || "").replace(/\s/g, ""), txt = encodeURIComponent(`Joyeux anniversaire ${c.prenom || ""} ! Très belle journée de la part de ${salon}.`);
      return `<div class="anv"><div class="ic">${gateau}</div><div class="t">C’est l’anniversaire de <b>${esc(nomCli(c))}</b><span>${c.ok_sms_anniv ? "SMS d’anniversaire envoyé aujourd’hui ✓" : tel ? "Envoie-lui un petit mot, elle va adorer" : "Ajoute son numéro pour lui écrire"}</span></div>${!c.ok_sms_anniv && tel ? `<a href="sms:${esc(tel)}&body=${txt}">Lui écrire</a>` : ""}</div>`; }).join("");
    for (const rep of ['<div class="su-t3">', '<div class="k">Encore libre', '<div class="k">Aujourd’hui']) if (h.includes(rep)) return h.replace(rep, `<div style="margin-top:4px">${b}</div>` + rep); return h + b; };
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    const pk = t.closest('[data-su="n-pick"]'); if (pk) { e.stopPropagation(); e.preventDefault(); const inp = E.querySelector("#n-cli"); if (inp) { inp.value = pk.dataset.n; inp.dispatchEvent(new Event("change", { bubbles: true })); } E.querySelector("#n-sug").innerHTML = ""; return; }
    if (t.closest('[data-su="acc-plus"]')) { e.stopPropagation(); e.preventDefault(); S.accTout = !S.accTout; rendu(); } }, true);
  /* « Mon site » : écran d'attente propre jusqu'à ce que la page soit prête */
  /* 30/11 (Marie : « je veux mon chargement nouveau […] qu'il change de couleur, un peu pumpy, avec des charms », version « A · Pluie de charms »,
     maquette site/idees/chargement-perso-3011/) : plus l'ancien carré noir « UN INSTANT… » (ni les 2 écrans d'attente qui suivaient).
     Personnaliser = le logo de l'ouverture (D160) qui s'allume, change de vernis en rebondissant, et des charms qui jaillissent ;
     il reste jusqu'à ce que le studio dise « je suis prêt » (personnaliser.html, message studio-pret), 15 s au plus.
     Voir mon site = le même logo qui change de couleur, sans charms. modules/charge-perso.js
     06/12 : remplacé par l'animation de l'ouverture de l'appli (logo bleu nuit sur ciel qui s'allume puis monte), pour les deux. */
  const ORIG = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr" ? location.origin : "https://loginail.fr";
  new MutationObserver(() => document.querySelectorAll(".ms2-grand").forEach(o => { if (o._att) return; o._att = 1; const f = o.querySelector("iframe"); if (!f || !window.lgnCharge) return;
    const studio = o.classList.contains("ms2-pont"), t0 = Date.now();
    /* 15/12 nuit (Marie : « quand on clique sur le bouton, on va directement sur l'aperçu […] je veux pas de bouton d'animation ») :
       « Personnaliser mon look » n'a plus l'animation du logo et des charms : l'écran s'ouvre tout de suite sur son site. « Voir mon site » la garde. */
    if (studio) return;
    const c = lgnCharge(o, "L");
    const part = () => { if (o._parti) return; o._parti = 1; setTimeout(() => c.stop(), Math.max(0, (studio ? 1000 : 500) - (Date.now() - t0)));   /* 02/12 : 2,4 s → 1,5 s ; 06/12 (Marie : « trop longue » puis « Éclat, mais moins rapide ») : 1 s au moins, le temps de voir l’éclat des charms */ };   /* 30/11 soir (Marie) : le studio s'ouvre quand quelques charms sont sortis (≈ 7 à 2,4 s) */
    f.addEventListener("load", () => setTimeout(part, 650)); setTimeout(part, 9000); }))
    .observe(document.body, { childList: true, subtree: true });
  /* 02/12 : « Ta photo » (plein écran dans le studio) a son propre « Annuler » en haut à gauche → la croix s'efface le temps qu'il est ouvert */
  addEventListener("message", m => { if (m.origin !== ORIG || !m.data || m.data.loginail !== "croix") return;
    document.querySelectorAll(".ms2-pont").forEach(o => { const f = o.querySelector("iframe"); if (f && f.contentWindow === m.source) o.classList.toggle("sansX", !m.data.vue); }); });
  addEventListener("message", m => { if (m.origin !== ORIG || !m.data || m.data.loginail !== "studio-pret") return;
    document.querySelectorAll(".ms2-pont").forEach(o => { const f = o.querySelector("iframe"); if (o._lgc && f && f.contentWindow === m.source) setTimeout(o._lgc, 250); }); });
})();

/* ===== 13/11 (Marie) : le rappel de la veille se modifie (160 caractères au plus) · la caisse s'active ou s'arrête depuis l'accueil ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.rp-t{width:100%;min-height:96px;box-sizing:border-box;border:1px solid rgba(30,28,27,.15);border-radius:16px;padding:12px 14px;font:inherit;font-size:16px;line-height:1.45;background:#fff;resize:none;-webkit-appearance:none}
.rp-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.rp-tags button{border:1px solid rgba(30,28,27,.15);background:#fff;border-radius:99px;padding:6px 11px;font:inherit;font-size:12.5px;color:inherit}
.rp-apercu{background:#E9F3EC;border-radius:18px 18px 18px 6px;padding:11px 14px;font-size:14px;line-height:1.45;text-align:left}
#E .rp-apercu{overflow-wrap:anywhere}
.rp-n{font-size:12px;text-align:right;margin-top:4px;opacity:.6}.rp-n.trop{color:#B3261E;opacity:1;font-weight:500}
.rp-alerte{background:#FFF4E5;color:#7A4E00;border-radius:14px;padding:10px 12px;font-size:13px;text-align:left;margin-top:10px}
.acc-caisse{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:14px 34px 14px 14px;margin:0 0 10px;position:relative}
.acc-caisse .t{flex:1;font-size:14px;line-height:1.3}.acc-caisse .t span{display:block;font-size:12px;opacity:.6;margin-top:2px}
.acc-caisse .x{position:absolute;top:4px;right:6px;border:0;background:none;font-size:17px;opacity:.4;padding:4px 6px;color:inherit}`;
  document.head.appendChild(st);
  const DEF = "Bonjour {prénom} ! RDV demain {heure} chez {salon}, {adresse}. Tél {tél}.", DEF0 = "Bonjour {prénom} ! RDV demain {heure}, {adresse}. Tél {tél}.";
  const adr = () => [S.profil.adresse, [S.profil.code_postal, S.profil.ville].filter(Boolean).join(" ")].filter(Boolean).join(" ");
  /* 22/11 : le SMS part au nom de « Loginail » : le nom du salon doit rester dans le texte (même règle dans la fonction « sms ») */
  const GSM = "@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà^{}\\[~]|€";
  const net = t => { let o = ""; for (const c of String(t || "").replace(/[’‘`´]/g, "'").replace(/[«»“”]/g, '"').replace(/[–—]/g, "-").replace(/…/g, "...").replace(/\s+/g, " ")) { if (GSM.includes(c)) { o += c; continue; } const d = c.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); if ([...d].every(x => GSM.includes(x))) o += d; } return o.trim(); };
  const long = t => [...t].reduce((n, c) => n + ("^{}\\[~]|€".includes(c) ? 2 : 1), 0);
  const salonSms = () => net(S.profil.nom_salon);
  const rempli = m => { const s = salonSms(), r = corps(m);
    return r && s && !/\{salon\}/i.test(m) && !net(r).toLowerCase().includes(s.toLowerCase()) && long(`${r} - ${s}`) <= 160 ? `${r} - ${s}` : r; };
  const sansNom = m => { const s = salonSms(); return !!s && !!m.trim() && !net(rempli(m)).toLowerCase().includes(s.toLowerCase()); };
  const corps = m => m.replace(/\{salon\}/gi, () => salonSms() || "[ton salon]").replace(/\{pr[ée]nom\}/gi, "Jade").replace(/\{heure\}/gi, "9h00").replace(/\{adresse\}/gi, adr() || "[ton adresse]").replace(/\{t[ée]l\}/gi, S.profil.telephone || "[ton numéro]").replace(/\s+/g, " ").trim();
  const feuille = (val) => { const m = val != null ? val : (S.profil.msg_rappel || DEF), ex = rempli(m), n = long(ex), manque = [!adr() && "ton adresse", !S.profil.telephone && "ton numéro"].filter(Boolean);
    ouvre(`<h3>Rappel la veille</h3><div class="sous">La veille au soir, chaque cliente qui a rendez-vous le lendemain reçoit ce SMS. C’est automatique.</div>
      <div class="lab2">Ton message</div><textarea class="rp-t" id="rp-m" maxlength="200">${esc(m)}</textarea>
      <div class="rp-tags">${["{prénom}", "{heure}", "{salon}", "{adresse}", "{tél}"].map(t => `<button type="button" data-su="rp-tag" data-t="${t}">+ ${t.slice(1, -1)}</button>`).join("")}</div>
      <div class="sous" style="font-size:12px;text-align:left;margin-top:6px">Les mots entre { } changent pour chaque cliente : son prénom, l’heure de son rendez-vous, le nom de ton salon, ton adresse, ton numéro. Si tu oublies le nom de ton salon, il s’ajoute à la fin.</div><div class="rp-alerte" id="rp-nom"${sansNom(m) ? "" : " hidden"}>Pas de place pour le nom de ton salon : raccourcis, sinon ta cliente ne saura pas qui lui écrit.</div>
      <div class="lab2">Exemple : ce que reçoit Jade</div><div class="rp-apercu" id="rp-ap">${esc(ex)}</div><div class="rp-n${n > 160 ? " trop" : ""}" id="rp-n">${n} / 160 caractères${n > 160 ? " · trop long : raccourcis" : ""}</div>
      ${manque.length ? `<div class="rp-alerte">Il manque ${manque.join(" et ")} : ajoute-${manque.length > 1 ? "les" : "la"} dans Mon site › Le salon, sinon tes clientes ne sauront pas où venir.</div>` : ""}
      <button class="btn" data-su="rp-ok" style="margin-top:14px"${n > 160 ? " disabled" : ""}>Enregistrer</button>
      <button class="lien-t" data-su="rp-def" style="display:block;margin:10px auto 0">Remettre le message de Loginail</button>
      <button class="btn clair" data-a="sms-test" style="margin-top:16px">M’envoyer un essai</button>
      <div class="sous" style="margin-top:8px;font-size:12px">L’essai arrive seulement sur <b>ton</b> téléphone${S.profil.telephone ? " (" + esc(S.profil.telephone) + ")" : ""}, pour voir le SMS. Tes clientes, elles, reçoivent le vrai rappel la veille de leur rendez-vous. 3 essais par jour au plus.</div>`); };
  const maj = () => { const t = E.querySelector("#rp-m"); if (!t) return; const ex = rempli(t.value), n = long(ex), ap = E.querySelector("#rp-ap"), nn = E.querySelector("#rp-n"), ok = E.querySelector('[data-su="rp-ok"]');
    ap.textContent = ex; nn.textContent = n + " / 160 caractères" + (n > 160 ? " · trop long : raccourcis" : ""); nn.classList.toggle("trop", n > 160); if (ok) ok.disabled = n > 160 || !t.value.trim(); const z = E.querySelector("#rp-nom"); if (z) z.hidden = !sansNom(t.value); };
  document.addEventListener("input", e => { if (e.target.id === "rp-m") maj(); });
  /* l'accueil : « Ma caisse » tant qu'elle n'a pas choisi */
  const choisi = () => { try { return localStorage.getItem("loginail-caisse-choisi") === "1"; } catch (e) { return true; } };
  const acc2 = VUES.acc; VUES.acc = () => { const h = acc2(); if (choisi() || !S.profil) return h; const on = !!S.profil.caisse_active;
    const b = `<div class="acc-caisse"><div class="t">Ma caisse<span>${on ? "Activée : tu notes ce que tu encaisses. Tu fais surtout des espèces ? Tu peux l’arrêter." : "Arrêtée. Active-la pour suivre ce que tu encaisses."}</span></div><button class="sw${on ? " on" : ""}" data-su="acc-caisse" aria-label="Utiliser la caisse"></button><button class="x" data-su="acc-caisse-x" aria-label="Masquer">×</button></div>`;
    for (const rep of ['<div class="su-t3">', '<div class="k">Encore libre', '<div class="k">Aujourd’hui']) if (h.includes(rep)) return h.replace(rep, b + rep); return h + b; };
  document.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    if (t.closest('[data-a="sms-info"]')) { e.stopPropagation(); e.preventDefault(); return feuille(); }
    const tg = t.closest('[data-su="rp-tag"]'); if (tg) { e.stopPropagation(); const ta = E.querySelector("#rp-m"); const i = ta.selectionStart ?? ta.value.length; ta.value = ta.value.slice(0, i) + tg.dataset.t + ta.value.slice(ta.selectionEnd ?? i); maj(); return; }
    if (t.closest('[data-su="rp-def"]')) { e.stopPropagation(); return feuille(DEF); }
    const ok = t.closest('[data-su="rp-ok"]'); if (ok) { e.stopPropagation(); const v = E.querySelector("#rp-m").value.replace(/\s+/g, " ").trim(); ok.disabled = true;
      const { data, error } = await sb.from("profils").update({ msg_rappel: v === DEF || v === DEF0 ? null : v }).eq("id", S.user.id).select().single();
      if (error) { ok.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); } S.profil = data; ferme(); return dit("Ton rappel est enregistré ✓"); }
    if (t.closest('[data-su="acc-caisse"]')) { e.stopPropagation(); e.preventDefault(); const on = !S.profil.caisse_active;
      const { data, error } = await sb.from("profils").update({ caisse_active: on }).eq("id", S.user.id).select().single(); if (error) return dit("Oups, ça n’a pas marché. Réessaie.");
      S.profil = data; try { localStorage.setItem("loginail-caisse-choisi", "1"); } catch (x) {} rendu(); return dit(on ? "Caisse activée · elle reste dans Réglages › Ma caisse" : "Caisse arrêtée · tu pourras la remettre dans Réglages › Ma caisse"); }
    if (t.closest('[data-su="acc-caisse-x"]')) { e.stopPropagation(); e.preventDefault(); try { localStorage.setItem("loginail-caisse-choisi", "1"); } catch (x) {} rendu(); } }, true);
})();

/* ===== 13/11 (Marie) : l'étiquette « lapin » (rendez-vous où elle n'est pas venue) · un message clair quand il n'y a pas de réseau ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.lap{display:inline-flex;align-items:center;gap:4px;margin-left:7px;padding:2px 8px;border-radius:99px;background:#F6E3E1;color:#9A2E25;font-size:10.5px;font-weight:500;font-style:normal;letter-spacing:.02em;vertical-align:2px;white-space:nowrap}
h3 .lap{font-size:11px;vertical-align:4px}
.hors{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 34px);z-index:200;transform:translate(-50%,-60px);transition:transform .3s;display:flex;align-items:center;gap:7px;background:#fff;color:var(--v-fonce,#1E1C1B);border-radius:99px;padding:6px 13px 6px 11px;font-size:12px;letter-spacing:.02em;white-space:nowrap;box-shadow:0 6px 18px -8px rgba(0,0,0,.35)}
.hors.on{transform:translate(-50%,0)}.hors i{flex:none;width:7px;height:7px;border-radius:50%;background:#E5484D}.ecran.horsl .toast{top:calc(env(safe-area-inset-top) + 72px)!important}.ecran.horsl .vue{padding-top:calc(max(62px, env(safe-area-inset-top) + 40px) + 34px)!important;transition:padding-top .3s}`;
  document.head.appendChild(st);
  /* combien de fois elle n'est pas venue */
  const lapins = id => (S.tous || S.rdv || []).filter(r => r.cliente_id === id && r.statut === "absente").length;
  const tag = n => `<em class="lap" title="Rendez-vous manqués">${n > 1 ? n + " lapins" : "1 lapin"}</em>`;
  const pose = () => {
    E.querySelectorAll(".vue.on .cli[data-cli]").forEach(l => { if (l.dataset.lap) return; l.dataset.lap = "1"; const n = lapins(l.dataset.cli), b = l.querySelector(".t b"); if (n && b) b.insertAdjacentHTML("beforeend", tag(n)); });
    const fh = E.querySelector(".feuille .fi-haut h3"); if (fh && !fh.dataset.lap) { fh.dataset.lap = "1"; const id = (S.clientes.find(c => nomCli(c) === fh.textContent.trim()) || {}).id; const n = id ? lapins(id) : 0; if (n) fh.insertAdjacentHTML("beforeend", tag(n)); }
    const rh = E.querySelector(".feuille .fiche-t h3[data-cli]"); if (rh && !rh.dataset.lap) { rh.dataset.lap = "1"; const n = lapins(rh.dataset.cli); if (n) rh.insertAdjacentHTML("beforeend", tag(n)); } };
  new MutationObserver(pose).observe(E, { childList: true, subtree: true });
  /* pas de réseau : un bandeau en haut, et des messages qui disent vraiment pourquoi */
  const ban = document.createElement("div"); ban.className = "hors"; ban.innerHTML = "<i></i><span>Pas de connexion internet</span>";
  const montre = () => { if (!ban.isConnected) E.appendChild(ban); ban.classList.toggle("on", navigator.onLine === false); E.classList.toggle("horsl", navigator.onLine === false); };
  addEventListener("offline", montre); addEventListener("online", () => { montre(); if (S.user) { try { chargeSemaine().then(() => { chargeVisites(); rendu(); }); } catch (e) {} dit("La connexion est revenue ✓"); } });
  setTimeout(montre, 1500);
  const dit0 = dit; dit = t => dit0(navigator.onLine === false && /Oups|pas marché|Réessaie|Réessayez|Pas enregistré/i.test(t) ? "Pas de connexion : ce n’est pas enregistré. Réessaie quand le réseau revient." : t);
})();

/* ===== 13/11 (Marie) : les photos des ongles — après « C'est fini » et dans la fiche (privées : rangées dans photos-clientes/<sa pro>/<cliente>/) ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.ph-bloc{background:#fff;border-radius:20px;padding:12px;margin:14px 0 0}
.ph-bloc .t{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px}
.ph-bloc .t button,.ph-plus{flex:none;border:0;background:var(--acc,#B5475E);color:#fff;border-radius:99px;padding:8px 13px;font:inherit;font-size:12.5px;display:inline-flex;align-items:center;gap:6px}
.ph-rang{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin-top:10px}.ph-rang::-webkit-scrollbar{display:none}.ph-rang:empty{display:none}
.ph-rang button{flex:none;width:76px;height:76px;border:0;padding:0;border-radius:14px;overflow:hidden;background:#EFE9E2}
.ph-rang img{width:100%;height:100%;object-fit:cover;display:block}
.ph-rang .att{display:grid;place-items:center;font-size:11px;opacity:.6}
.ph-rang .att:has(img){opacity:1;position:relative}.ph-rang .att img{opacity:.45;transition:opacity .25s ease-out}.ph-rang .att.ok img{opacity:1}
.ph-vue{position:absolute;inset:0;z-index:300;background:rgb(15,14,13);overflow:hidden;touch-action:none;animation:pvIn .24s ease both}
@keyframes pvIn{from{opacity:0}to{opacity:1}}
.ph-vue .pv-piste{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 72px);bottom:calc(env(safe-area-inset-bottom) + 118px);display:flex;will-change:transform}
.ph-vue .pv-p{flex:none;width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:0 16px;box-sizing:border-box;overflow:hidden}
.ph-vue .pv-p img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;min-height:0;border-radius:16px;object-fit:contain;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.ph-vue .pv-haut{position:absolute;left:66px;right:66px;top:calc(env(safe-area-inset-top) + 14px);height:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;pointer-events:none;transition:opacity .2s}
.ph-vue .d{font:500 16px/1.2 Jost,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap}
.ph-vue .n{font:400 12.5px/1.3 Jost,system-ui,sans-serif;color:rgba(255,255,255,.62);margin-top:2px}
.ph-vue .x,.ph-vue .sup{position:absolute;width:44px;height:44px;border-radius:50%;border:0;padding:0;display:grid;place-items:center;background:rgba(255,255,255,.16);-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);color:#fff;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,opacity .2s}
.ph-vue .x{top:calc(env(safe-area-inset-top) + 14px);right:14px}
.ph-vue .pv-bas{position:absolute;left:18px;right:18px;bottom:calc(env(safe-area-inset-bottom) + 20px);height:50px;display:flex;align-items:center;transition:opacity .2s}
.ph-vue .pv-enr{display:flex;align-items:center;gap:8px;height:50px;border:0;background:#fff;color:var(--v-fonce,#1E1C1B);border-radius:99px;padding:0 22px 0 18px;font:500 15px Jost,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
.ph-vue .pv-enr svg{flex:none}.ph-vue .pv-enr.fait{background:#E7F4EA;color:#256B3A}
.ph-vue .sup{position:static;margin-left:auto;width:50px;height:50px;color:#FF9C92}
.ph-vue .pv-enr:active,.ph-vue .x:active,.ph-vue .sup:active{transform:scale(.94)}
.ph-vue .pv-q{position:absolute;inset:0;z-index:5;display:flex;align-items:flex-end;justify-content:center;padding:0 14px calc(env(safe-area-inset-bottom) + 14px);background:rgba(0,0,0,.35);animation:pvIn .18s ease both}
.ph-vue .pv-q-b{box-sizing:border-box;width:100%;max-width:380px;border-radius:26px;background:#fff;padding:22px 18px 16px;text-align:center;font:300 14px/1.5 Jost,system-ui,sans-serif;color:var(--v-doux,#6B625C);animation:pvQ .3s cubic-bezier(.2,.85,.25,1) both}
.ph-vue .pv-q-b b{display:block;margin-bottom:4px;font-weight:500;font-size:17px;line-height:1.3;color:var(--v-fonce,#1E1C1B)}
.ph-vue .pv-q-b p{margin:0}
.ph-vue .pv-q-bts{display:flex;gap:8px;margin-top:16px}.ph-vue .pv-q-bts button{flex:1;min-height:50px;border:0;border-radius:99px;font:400 15px/1.2 Jost,system-ui,sans-serif;background:#F3EEE9;color:var(--v-fonce,#1E1C1B);transition:transform .1s ease-out}
.ph-vue .pv-q-bts button.oui{background:#C0392B;color:#fff;font-weight:500}.ph-vue .pv-q-bts button:active{transform:scale(.96)}
.ph-vue .pv-bas{justify-content:center;gap:64px;height:auto}
.ph-vue .pv-act,.ph-vue .pv-act.sup{position:static;width:auto;height:auto;margin:0;padding:0;border:0;border-radius:0;background:none;-webkit-backdrop-filter:none;backdrop-filter:none;display:flex;flex-direction:column;align-items:center;gap:7px;color:#fff;font:400 13px Jost,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
.ph-vue .pv-act .r{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);-webkit-backdrop-filter:blur(20px) saturate(160%);backdrop-filter:blur(20px) saturate(160%);transition:transform .1s ease-out,background .2s}
.ph-vue .pv-act .r svg{width:22px;height:22px}
.ph-vue .pv-act.sup .r{color:#FF9C92}
.ph-vue .pv-act.fait .r{background:#E7F4EA;color:#256B3A}
.ph-vue .pv-act:active{transform:none}.ph-vue .pv-act:active .r{transform:scale(.92)}
.ph-vue.nu .pv-haut,.ph-vue.nu .pv-bas,.ph-vue.nu > .x{opacity:0!important;pointer-events:none}
@keyframes pvQ{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.ph-vue .pv-q-b{animation:pvIn .2s ease both}}`;
  document.head.appendChild(st);
  const ICO = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
  const BUCKET = "photos-clientes";
  let CIBLE = null; /* { cliente_id, rendez_vous_id, rangee } */
  const inp = document.createElement("input"); inp.type = "file"; inp.accept = "image/*"; inp.multiple = true; inp.style.display = "none"; document.body.appendChild(inp);
  /* une photo plus légère (1600 px au plus), en JPEG */
  const allege = async f => { try { const bm = await createImageBitmap(f); const k = Math.min(1, 1600 / Math.max(bm.width, bm.height)), c = document.createElement("canvas"); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
    c.getContext("2d").drawImage(bm, 0, 0, c.width, c.height); return await new Promise(r => c.toBlob(b => r(b || f), "image/jpeg", .85)); } catch (e) { return f; } };
  const liens = async chemins => { if (!chemins.length) return {}; const { data } = await sb.storage.from(BUCKET).createSignedUrls(chemins, 3600); const m = {}; (data || []).forEach(x => { if (x && x.signedUrl) m[x.path] = x.signedUrl; }); return m; };
  /* 20/12 (Marie : « le Photo ajoutée a été écrit avant que ma photo soit postée » ; « pour les clientes, un maximum de 12 photos ») :
     · 12 photos au plus par cliente (MAXPH) : pleine, « Ajouter » ne s'ouvre plus et dit pourquoi ; 5 choisies pour 2 places → 2 partent ;
     · la photo choisie s'affiche TOUT DE SUITE, pâle pendant l'envoi (son propre fichier, pas besoin de la retélécharger) ;
       elle devient nette quand elle est enregistrée, et « Photo ajoutée ✓ » vient seulement quand elle est vraiment là, nette, à l'écran.
       Avant : le message venait dès l'envoi, puis l'appli retéléchargeait la photo depuis le coffre → sur 4G, message d'abord, photo après. */
  const MAXPH = 12, LOC = {};   /* LOC : chemin dans le coffre → la photo du téléphone (déjà affichée, rien à retélécharger) */
  const nbPh = n => n === MAXPH ? MAXPH + " photos, le maximum" : n ? n + " photo" + (n > 1 ? "s" : "") : "Aucune photo pour l’instant";
  const plein = () => dit(`Déjà ${MAXPH} photos, le maximum`);
  const charge = async (cliente_id, rangee) => { if (!rangee) return; const { data } = await sb.from("photos_clientes").select("*").eq("cliente_id", cliente_id).order("cree_le", { ascending: false }).limit(30);
    const l = data || [], u = await liens(l.map(p => p.chemin).filter(ch => !LOC[ch])); l.forEach(p => { if (!u[p.chemin] && LOC[p.chemin]) u[p.chemin] = LOC[p.chemin]; }); const ok = l.filter(p => u[p.chemin]);
    rangee.innerHTML = ok.map(p => `<button data-ph="voir" data-id="${p.id}" data-c="${esc(p.chemin)}" data-u="${esc(u[p.chemin])}" data-d="${p.cree_le}"><img src="${esc(u[p.chemin])}" alt="Photo de la pose"${LOC[p.chemin] ? "" : ' loading="lazy"'}></button>`).join("");
    rangee.dataset.n = l.length;
    const n = rangee.closest(".ph-bloc")?.querySelector(".nb"); if (n) n.textContent = nbPh(l.length); };
  /* la photo est-elle vraiment dessinée à l'écran ? (3 s au plus : on n'attend pas indéfiniment) */
  const dessinee = im => !im ? Promise.resolve() : Promise.race([im.decode ? im.decode().catch(() => {}) : new Promise(r => { if (im.complete) r(); else { im.onload = im.onerror = r; } }), new Promise(r => setTimeout(r, 3000))]);
  inp.addEventListener("change", async () => { const tous = [...inp.files]; inp.value = ""; if (!tous.length || !CIBLE) return; const c = CIBLE;
    if (navigator.onLine === false) return dit("Pas de connexion : la photo n’est pas enregistrée.");
    if (c.rangee && c.rangee.dataset.n == null) await charge(c.cliente_id, c.rangee);
    const place = MAXPH - (+(c.rangee && c.rangee.dataset.n) || 0); if (place <= 0) return plein();
    const fs = tous.slice(0, place), trop = tous.length - fs.length;
    const cases = fs.map(f => { let u = ""; try { u = URL.createObjectURL(f); } catch (_) {} if (!c.rangee) return { u };
      const t = document.createElement("button"); t.className = "att"; t.setAttribute("aria-label", "Photo en cours d’envoi"); t.innerHTML = u ? `<img src="${u}" alt="">` : "<span>…</span>"; return { u, t }; });
    if (c.rangee) c.rangee.prepend(...cases.map(x => x.t).reverse()), c.rangee.scrollLeft = 0;
    let ok = 0;
    for (let k = 0; k < fs.length; k++) { const b = await allege(fs[k]), chemin = `${S.user.id}/${c.cliente_id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
      const { error } = await sb.storage.from(BUCKET).upload(chemin, b, { contentType: "image/jpeg", upsert: false });
      const r = error ? { error } : await sb.from("photos_clientes").insert({ cliente_id: c.cliente_id, rendez_vous_id: c.rendez_vous_id || null, chemin });
      if (r.error) { if (!error) sb.storage.from(BUCKET).remove([chemin]).catch(() => {}); if (cases[k].t) cases[k].t.remove(); continue; }
      ok++; if (cases[k].u) LOC[chemin] = cases[k].u; if (cases[k].t) cases[k].t.classList.add("ok"); }
    await charge(c.cliente_id, c.rangee);
    if (c.rangee) await Promise.all([...c.rangee.querySelectorAll("img")].filter(im => Object.values(LOC).includes(im.getAttribute("src"))).map(dessinee));
    const dejaLa = ok > 1 ? ok + " photos ajoutées ✓" : "Photo ajoutée ✓";
    dit(!ok ? "Oups, la photo n’est pas passée. Réessaie." : trop ? `${dejaLa.replace(" ✓", "")}, ${MAXPH} au maximum ✓` : dejaLa); });
  const bloc = (titre, cliente_id) => `<div class="ph-bloc" data-cli-ph="${cliente_id}"><div class="t"><div>${titre}<div class="nb" style="font-size:12px;opacity:.55;margin-top:2px">…</div></div><button data-ph="ajout">${ICO}Ajouter</button></div><div class="ph-rang"></div></div>`;
  /* 1 · juste après « C'est fini » : la feuille « Son prochain rendez-vous ? » propose la photo */
  let DERNIER = null; document.addEventListener("loginail-reprendre", e => { DERNIER = e.detail; });
  addEventListener("click", e => { const f = e.target.closest && e.target.closest('[data-s="fini"][data-id]'); if (f) DERNIER = S.rdv.find(x => x.id === f.dataset.id) || DERNIER; }, true);
  /* 2 · dans sa fiche, avant l'historique */
  new MutationObserver(() => {
    const h = E.querySelector(".feuille .fc h3"); if (!h) return;
    if (/Son prochain rendez-vous|C’est fini ✓/.test(h.textContent) && DERNIER && DERNIER.cliente_id && !E.querySelector(".fc .ph-bloc")) { const so = h.nextElementSibling;
      (so || h).insertAdjacentHTML("afterend", bloc("Une photo de la pose ?", DERNIER.cliente_id)); const z = E.querySelector(".fc .ph-bloc"); z.dataset.rdv = DERNIER.id; charge(DERNIER.cliente_id, z.querySelector(".ph-rang")); }
    const fh = E.querySelector(".feuille .fi-haut h3"), hist = [...E.querySelectorAll(".feuille .fi-k")].find(x => /Historique/.test(x.textContent));
    if (fh && hist && !E.querySelector(".fc .ph-bloc")) { const nom = fh.childNodes[0] ? fh.childNodes[0].textContent.trim() : fh.textContent.trim(), c = S.clientes.find(x => nomCli(x) === nom); if (!c) return;
      hist.insertAdjacentHTML("beforebegin", bloc("Ses poses en photo", c.id)); const z = E.querySelector(".fc .ph-bloc"); charge(c.id, z.querySelector(".ph-rang")); }
  }).observe(E, { childList: true, subtree: true });
  /* les clics : ajouter, voir en grand, supprimer */
  /* 22/11 (Marie : « il faut que ça fasse comme l'iPhone ») : les photos glissent sous le doigt (la voisine arrive collée),
     on descend avec le pouce pour fermer (le fond s'éclaircit), et « Enregistrer dans mon téléphone » */
  const vue = document.createElement("div"); vue.className = "ph-vue"; let LISTE = [], IDX = 0, piste = null;
  const MEDIA = () => { try { return Capacitor.isNativePlatform() && Capacitor.Plugins.Media && Capacitor.Plugins.Media.savePhoto ? Capacitor.Plugins.Media : null; } catch (e) { return null; } };
  const ICX = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>', ICP = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 7V4.8h4V7M6.5 7l.9 12.2h9.2L17.5 7M10.2 10.5v5.5M13.8 10.5v5.5"/></svg>';
  const ICE = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>';
  const infos = () => { const p = LISTE[IDX]; if (!p) return; const d = new Date(p.d), n = vue.querySelector(".n"); if (n) n.textContent = `${IDX + 1} sur ${LISTE.length}`;
    vue.querySelector(".d").textContent = `${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`; const su = vue.querySelector(".sup"); su.dataset.id = p.id; su.dataset.c = p.c; };
  const place = anim => { piste.style.transition = anim ? "transform .34s cubic-bezier(.22,1,.36,1)" : "none"; piste.style.transform = `translateX(${-IDX * 100}%)`; infos(); };
  const montreN = () => { vue.style.background = ""; vue.classList.remove("nu"); vue.innerHTML = `<div class="pv-haut"><div class="d"></div>${LISTE.length > 1 ? '<div class="n"></div>' : ""}</div><button class="x" data-ph="fermer" aria-label="Fermer">${ICX}</button><div class="pv-piste">${LISTE.map(p => `<div class="pv-p"><img src="${p.u}" alt="Photo de la pose" draggable="false"></div>`).join("")}</div>
      <div class="pv-bas"><button class="pv-act" data-ph="enr"><span class="r">${ICE}</span><span class="l">Enregistrer</span></button><button class="pv-act sup" data-ph="sup" aria-label="Supprimer cette photo"><span class="r">${ICP}</span><span class="l">Supprimer</span></button></div>`;
    piste = vue.querySelector(".pv-piste"); place(false); };
  const voile = o => vue.querySelectorAll(".pv-bas,.pv-haut,.ph-vue > .x").forEach(x => x.style.opacity = o);
  const fermeVue = (dy = 0) => { if (!piste) return vue.remove(); piste.style.transition = "transform .26s cubic-bezier(.4,0,1,1), opacity .26s"; piste.style.transform = `translateX(${-IDX * 100}%) translateY(${Math.max(dy, 0) + 260}px) scale(.85)`; piste.style.opacity = "0";
    vue.style.transition = "background .26s"; vue.style.background = "rgba(15,14,13,0)"; voile("0"); setTimeout(() => { vue.remove(); vue.style.transition = ""; }, 270); };
  { let x0 = null, y0 = 0, t0 = 0, mode = null;
    vue.addEventListener("touchstart", e => { if (e.target.closest("button,.pv-q") || e.touches.length !== 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now(); mode = null; }, { passive: true });
    vue.addEventListener("touchmove", e => { if (x0 == null || !piste) return; let dx = e.touches[0].clientX - x0; const dy = e.touches[0].clientY - y0;
      if (!mode) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; mode = Math.abs(dx) > Math.abs(dy) ? "h" : "v"; }
      if (e.cancelable) e.preventDefault();
      if (mode === "h") { if ((IDX === 0 && dx > 0) || (IDX === LISTE.length - 1 && dx < 0)) dx *= .3; piste.style.transition = "none"; piste.style.transform = `translateX(calc(${-IDX * 100}% + ${dx}px))`; }
      else { const d = Math.max(0, dy) + Math.min(0, dy) * .2, k = Math.min(1, Math.abs(d) / 420); piste.style.transition = "none"; piste.style.transform = `translateX(${-IDX * 100}%) translateY(${d}px) scale(${1 - k * .25})`;
        vue.style.background = `rgba(15,14,13,${1 - k * .85})`; voile(String(Math.max(0, 1 - k * 2))); } }, { passive: false });
    const fin = e => { if (x0 == null || !mode) { x0 = null; return; } const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0, v = Math.abs(mode === "h" ? dx : dy) / Math.max(1, Date.now() - t0); x0 = null;
      if (mode === "h") { if (Math.abs(dx) > 60 || v > .45) IDX = Math.max(0, Math.min(LISTE.length - 1, IDX + (dx < 0 ? 1 : -1))); place(true); return; }
      if (dy > 110 || (dy > 30 && v > .5)) return fermeVue(dy);
      piste.style.transition = "transform .3s cubic-bezier(.22,1,.36,1)"; piste.style.transform = `translateX(${-IDX * 100}%)`; vue.style.transition = "background .3s"; vue.style.background = ""; voile("");
      setTimeout(() => { vue.style.transition = ""; }, 320); };
    vue.addEventListener("touchend", fin, { passive: true }); vue.addEventListener("touchcancel", fin, { passive: true }); }
  const fait = b => { const t = b.querySelector(".l"); b.classList.add("fait"); if (t) t.textContent = "Enregistrée"; try { window.tic && tic("succes"); } catch (_) {}
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove("fait"); if (t) t.textContent = "Enregistrer"; }, 1800); };
  const enregistre = async b => { const p = LISTE[IDX]; if (!p) return; b.disabled = true;
    try { const blob = await (await fetch(p.u)).blob(), d = new Date(p.d), nom = `pose-${d.getDate()}-${MOIS[d.getMonth()]}-${d.getFullYear()}.jpg`.normalize("NFD").replace(/[\u0300-\u036f]/g, ""), M = MEDIA();
      if (M) { const u = await new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(blob); }); await M.savePhoto({ path: u, fileName: nom.replace(/\.jpg$/, "") }); fait(b); dit("Photo enregistrée dans tes photos ✓"); }
      else await partageFichier(blob, nom, "Photo enregistrée ✓"); }
    catch (err) { const m = String((err && err.message) || err || ""); dit(/denied|refus|permission|authori/i.test(m) ? "Autorise Loginail dans Réglages › Loginail › Photos" : "Oups, la photo n’a pas pu s’enregistrer. Réessaie."); }
    finally { b.disabled = false; } };
  document.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    const aj = t.closest('[data-ph="ajout"]'); if (aj) { e.stopPropagation(); e.preventDefault(); const z = aj.closest(".ph-bloc"); const rz = z.querySelector(".ph-rang"); if (rz && +rz.dataset.n >= MAXPH) return plein(); CIBLE = { cliente_id: z.dataset.cliPh, rendez_vous_id: z.dataset.rdv || null, rangee: z.querySelector(".ph-rang") }; inp.click(); return; }
    const vo = t.closest('[data-ph="voir"]'); if (vo) { e.stopPropagation(); e.preventDefault(); LISTE = [...vo.closest(".ph-rang").querySelectorAll('[data-ph="voir"]')].map(x => ({ ...x.dataset })); IDX = LISTE.findIndex(x => x.id === vo.dataset.id);
      vue.dataset.cli = vo.closest(".ph-bloc")?.dataset.cliPh || ""; montreN(); E.appendChild(vue); return; }
    const en = t.closest('[data-ph="enr"]'); if (en) { e.stopPropagation(); e.preventDefault(); enregistre(en); return; }
    if (t.closest('[data-ph="fermer"]')) { e.stopPropagation(); fermeVue(); return; }
    if (t.closest(".ph-vue .pv-piste")) { e.stopPropagation(); vue.classList.toggle("nu"); return; }
    const su = t.closest('[data-ph="sup"]'); if (su) { e.stopPropagation(); if (vue.querySelector(".pv-q")) return;
      vue.insertAdjacentHTML("beforeend", `<div class="pv-q" data-ph="garder"><div class="pv-q-b" role="alertdialog" aria-modal="true" aria-labelledby="pv-q-t"><b id="pv-q-t">Supprimer cette photo ?</b><p>Elle disparaît de sa fiche. Pense à l’enregistrer avant si tu veux la garder.</p>
        <div class="pv-q-bts"><button data-ph="garder">Garder</button><button class="oui" data-ph="oui" data-id="${esc(su.dataset.id)}" data-c="${esc(su.dataset.c)}">Supprimer</button></div></div></div>`); return; }
    const ga = t.closest('[data-ph="garder"]'); if (ga && (ga.tagName === "BUTTON" || t === ga)) { e.stopPropagation(); vue.querySelector(".pv-q")?.remove(); return; }
    const oui = t.closest('[data-ph="oui"]'); if (oui) { e.stopPropagation(); oui.disabled = true;
      await sb.storage.from(BUCKET).remove([oui.dataset.c]); const { error } = await sb.from("photos_clientes").delete().eq("id", oui.dataset.id);
      vue.querySelector(".pv-q")?.remove(); if (error) return dit("Pas de connexion : la photo n’est pas supprimée. Réessaie.");
      try { window.tic && tic("succes"); } catch (_) {}
      const z = E.querySelector(`.fc .ph-bloc[data-cli-ph="${vue.dataset.cli}"]`); if (z) charge(vue.dataset.cli, z.querySelector(".ph-rang"));
      LISTE = LISTE.filter(x => x.id !== oui.dataset.id); if (!LISTE.length) { fermeVue(); return dit("Photo supprimée"); }
      IDX = Math.min(IDX, LISTE.length - 1); montreN(); dit("Photo supprimée"); } }, true);
})();

/* ===== 13/11 (Marie) : dans l'agenda d'aujourd'hui, l'heure en cours (14h entre 14h00 et 14h59) en plus gras ===== */
(function () {
  const st = document.createElement("style"); st.textContent = `.pap .pl span.maint{font-weight:600;color:var(--v-fonce,#1E1C1B);opacity:1}`; document.head.appendChild(st);
  const marque = () => { const v = E.querySelector('.vue.on[data-p="ag"]'); if (!v) return; const now = new Date(), m = now.getHours() * 60;
    v.querySelectorAll(".pap .pl span.maint").forEach(s => { if (!memeJour(S.jour, now) || +s.parentElement.dataset.m !== m) s.classList.remove("maint"); });
    if (!memeJour(S.jour, now)) return; const s = v.querySelector(`.pap .pl[data-m="${m}"] span`); if (s && !s.classList.contains("maint")) s.classList.add("maint"); };
  new MutationObserver(marque).observe(E, { childList: true, subtree: true }); setInterval(marque, 60000);
})();

/* ===== 13/11 (Marie) : « Nouvelle réservation » sur l'iPhone — seulement dans l'appli installée (pas sur le web), et seulement si elle accepte ===== */
(function () {
  const PN = () => window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.PushNotifications;
  const CLE = "loginail-notif"; const lit = () => { try { return localStorage.getItem(CLE); } catch (e) { return null; } }, ecrit = v => { try { localStorage.setItem(CLE, v); } catch (e) {} };
  let jeton = null, branche = false;
  const brancher = () => { const p = PN(); if (!p || branche) return; branche = true;
    p.addListener("registration", async t => { jeton = t.value; if (!S.user) return; await sb.from("appareils").upsert({ jeton: t.value, pro_id: S.user.id, plateforme: "ios", maj_le: new Date().toISOString() }); });
    p.addListener("registrationError", () => dit("Les notifications n’ont pas pu s’activer. Réessaie plus tard."));
    /* 18/11 : appli fermée → l'iPhone donne le toucher AVANT que l'appli ait fini de charger. Avant, on ouvrait tout de suite,
       puis le chargement du démarrage (semaine en cours, Accueil) passait par-dessus → mauvais jour, rendez-vous pas ouvert.
       Maintenant on garde le rendez-vous de côté et on l'ouvre seulement quand l'appli est prête. */
    /* 15/12 (sql/64) : « Nouvelle demande » (une inconnue veut devenir cliente) → l'Accueil, puis la cloche ouverte (qui-reserve.js) */
    p.addListener("pushNotificationActionPerformed", a => { const d = a && a.notification && a.notification.data; attente = d && d.demande ? "demande" : (d && d.rdv) || "ag"; ouvreNotif(); }); };
  let attente = null, enCours = false;
  const ouvreNotif = async () => { if (!attente || enCours || !S.user || !S.pret) return;
    if (attente === "demande") { attente = null; S.onglet = "acc"; ferme(); rendu(); setTimeout(() => window.__qrOuvre && window.__qrOuvre(), 250); return; }
    const id = attente === "ag" ? null : attente; attente = null; enCours = true;
    try { let info = null;
      if (id) { try { const { data } = await sb.from("rendez_vous").select("debut, statut").eq("id", id).maybeSingle(); info = data; } catch (e) {} }
      if (info) { const d = new Date(info.debut); d.setHours(0, 0, 0, 0); S.jour = d; S.lundi = plusJours(d, -((d.getDay() + 6) % 7)); }
      try { await chargeSemaine(); } catch (e) {}
      S.onglet = "ag"; ferme(); rendu();
      if (info && info.statut === "annule") { const h = new Date(info.debut), m = h.getMinutes(); return dit(`Le créneau de ${h.getHours()} h${m ? " " + String(m).padStart(2, "0") : ""} est libre`); }
      if (id && S.rdv.some(x => x.id === id)) feuilleRdv(id); /* marche dans les 3 styles d'agenda */
    } finally { enCours = false; if (attente) ouvreNotif(); } };
  document.addEventListener("loginail-pret", ouvreNotif);
  brancher(); /* on écoute le toucher dès le lancement (pas besoin de l'autorisation pour écouter) */
  const activer = async () => { const p = PN(); if (!p) return false; brancher(); let perm = await p.checkPermissions();
    if (perm.receive === "prompt" || perm.receive === "prompt-with-rationale") perm = await p.requestPermissions();
    if (perm.receive !== "granted") { ecrit("non"); dit("Tu pourras les activer dans Réglages › Notifications de l’iPhone"); return false; }
    await p.register(); ecrit("oui"); return true; };
  const arreter = async () => { const p = PN(); ecrit("non"); if (jeton) await sb.from("appareils").delete().eq("jeton", jeton); try { await p.unregister(); } catch (e) {} };
  /* au démarrage : si elle a dit oui, on redonne le jeton (il peut changer) */
  const t0 = setInterval(() => { if (!S.user || !PN()) return; clearInterval(t0); if (lit() === "oui") activer(); }, 1500);
  /* Réglages : l'interrupteur */
  const re0 = VUES.re; VUES.re = () => { const h = re0(); if (!PN()) return h; const on = lit() === "oui";
    const l = `<div class="ligne"><div class="t">Être prévenue des réservations<span>Être prévenue quand une réservation est prise</span></div><button class="sw${on ? " on" : ""}" data-su="notif-sw" aria-label="Notifications de réservation"></button></div>`;
    for (const rep of ['<div class="k">Mes réservations</div><div class="liste">', '<div class="k">Mon salon</div><div class="liste">']) if (h.includes(rep)) return h.replace(rep, rep + l); return h; };
  /* l'accueil : une seule fois, on lui propose.
     13/12 (idées des vidéos, Marie : « Oui, l'appli ») : plus dès le 1er jour ; seulement juste après sa 1re VRAIE victoire,
     quand une cliente a réservé sur son site (réservation en ligne des 14 derniers jours, pas annulée) : « Léa a réservé sur ton site ! » */
  const victoire = () => (S.cloche || []).filter(r => r.source === "en_ligne" && r.statut !== "annule").sort((x, y) => new Date(y.cree_le) - new Date(x.cree_le))[0];
  const acc0 = VUES.acc; VUES.acc = () => { const h = acc0(); if (!PN() || lit()) return h; const v = victoire(); if (!v) return h;
    const qui = String((typeof nomRdv === "function" ? nomRdv(v) : "") || "").trim().split(/\s+/)[0] || "Une cliente";
    const b = `<div class="acc-caisse notif-vict"><div class="t">${esc(qui)} a réservé sur ton site !<span>Tu veux être prévenue sur ton iPhone la prochaine fois ?</span></div><button class="pil noir" data-su="notif-oui" style="flex:none;border:0;background:var(--acc,#B5475E);color:#fff;border-radius:99px;padding:8px 13px;font:inherit;font-size:12.5px">Oui</button><button class="x" data-su="notif-x" aria-label="Plus tard">×</button></div>`;
    for (const rep of ['<div class="su-t3">', '<div class="k">Encore libre', '<div class="k">Aujourd’hui']) if (h.includes(rep)) return h.replace(rep, b + rep); return h + b; };
  /* la carte « … a réservé sur ton site ! » se pose tout en haut, juste sous « Bonjour » (les autres modules la rangeaient en bas de l'Accueil) :
     on l'y remet après eux tous (les scripts « defer » sont tous passés au DOMContentLoaded) */
  document.addEventListener("DOMContentLoaded", () => { const fin = VUES.acc; VUES.acc = () => { const h = fin(); if (!h.includes("notif-vict")) return h;
    const f = document.createElement("div"); f.innerHTML = h; const c = f.querySelector(".notif-vict"), haut = f.querySelector(".v-haut") || f.querySelector(".tete");
    if (!c || !haut) return h; haut.after(c); c.style.margin = "4px 0 14px"; return f.innerHTML; }; });
  document.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    if (t.closest('[data-su="notif-sw"]')) { e.stopPropagation(); e.preventDefault(); if (lit() === "oui") { await arreter(); dit("Notifications arrêtées"); } else if (await activer()) dit("C’est activé ✓ Tu seras prévenue à chaque réservation"); rendu(); return; }
    if (t.closest('[data-su="notif-oui"]')) { e.stopPropagation(); e.preventDefault(); if (await activer()) dit("C’est activé ✓ Tu seras prévenue à chaque réservation"); rendu(); return; }
    if (t.closest('[data-su="notif-x"]')) { e.stopPropagation(); e.preventDefault(); ecrit("plus-tard"); rendu(); } }, true);
})();

/* ===== 14/11 (Marie) : heure en noir · « + » nouvelle cliente · le point de fidélité bien visible au-dessus de « C'est fini » ·
   « Envoyer à … sa carte de fidélité » sous la photo · la semaine suit le doigt ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.ecran input[type=time],.ecran input[type=date]{color:var(--v-fonce,#1E1C1B)!important;-webkit-text-fill-color:#1E1C1B}
.n-plus{flex:none;width:50px;height:50px;border-radius:50%;border:0;background:var(--acc,#B5475E);color:#fff;padding:0;display:grid;place-items:center}
.n-plus.on{background:#fff;color:var(--acc,#B5475E);box-shadow:inset 0 0 0 1.5px var(--acc,#B5475E)}
.rv-fid-n.gros{display:block;text-align:center;font-size:13px!important;opacity:1!important;color:var(--v-doux,#6B625C);margin:12px 0 0!important;line-height:1.35;text-wrap:balance;overflow-wrap:anywhere}
.rv-fid-n.gros b{font-weight:500;color:var(--v-fonce,#1E1C1B)}
.ph-carte{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;border-radius:20px;padding:10px 10px 10px 16px;background:#fff;font-size:14px}.ph-carte b{font-weight:500}
.ph-carte button{flex:none;border:0;border-radius:99px;background:var(--acc,#B5475E);color:#fff;padding:10px 16px;font:inherit;font-size:13px;display:flex;align-items:center;gap:6px}
.semaine,.nav-sem{touch-action:pan-y}.semaine.suit{transition:none!important}.semaine.glisse{transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .34s}`;
  document.head.appendChild(st);
  const tel = t => String(t || "").replace(/\s/g, "");
  new MutationObserver(() => {
    /* le petit texte « C'est fini ajoute aussi 1 point » : en grand, juste au-dessus du bouton */
    const n = E.querySelector(".fc .rv-fid-n:not(.gros)"), fini = E.querySelector('.fc [data-s="fini"]');
    if (n && fini) { n.classList.add("gros"); n.innerHTML = "En touchant « C’est fini » ou « Encaisser », <b>1 point</b> de fidélité s’ajoute tout seul sur sa fiche";   /* 22/11 (Marie : « sinon, on ne comprend pas ») */ fini.parentNode.insertBefore(n, fini); }
    /* sous « Une photo de la pose ? » : envoyer sa carte de fidélité */
    const z = E.querySelector(".fc .ph-bloc[data-rdv]"); if (z && !E.querySelector(".fc .ph-carte") && window.__fid && __fid.on()) { const c = S.clientes.find(x => x.id === z.dataset.cliPh);
      if (c && c.telephone) { const v = __fid.etat(c); z.insertAdjacentHTML("afterend", `<div class="ph-carte"><div class="t">Sa carte de fidélité<small><b class="fp">${v.fait}</b> sur ${v.f.n}</small>${window.__carteFid ? __carteFid.mini(v.fait, v.f.n) : ""}</div><button data-ph="carte" data-cli="${c.id}">Envoyer <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-2.5-6.5z"/></svg></button></div>`);
        setTimeout(async () => { try { await chargeVisites(); } catch (x) {} const b = E.querySelector(".fc .ph-carte .fp"); if (b) { const w = __fid.etat(c); b.textContent = w.fait; const mi = E.querySelector(".fc .ph-carte .cf-mini"); if (mi && window.__carteFid) mi.outerHTML = __carteFid.mini(w.fait, w.f.n); } }, 900); } }
  }).observe(E, { childList: true, subtree: true });
  /* 01/12 (D183) : « Envoyer » = l'image de sa carte + le texte (vouvoiement), par le menu de partage de l'iPhone (modules/cartes.js) */
  document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest('[data-ph="carte"]'); if (!b) return; e.stopPropagation(); e.preventDefault();
    const c = S.clientes.find(x => x.id === b.dataset.cli); if (c && window.__carteFid) __carteFid.envoie(c, true, b); }, true);
  /* la semaine suit le doigt, puis la nouvelle arrive du bon côté.
     17/11 (Marie) : un seul code décide (avant, deux codes avec des règles différentes : la semaine pouvait partir sans être remplacée → chiffres invisibles) ;
     dès que le doigt part sur le côté, la page ne défile plus (avant, elle descendait jusqu'en bas de l'agenda). */
  /* 18/11 (Marie : « les chiffres se suppriment puis se remettent ») : la semaine d'avant et celle d'après sont collées de chaque côté,
     comme sur le calendrier de l'iPhone ; on glisse directement sur la vraie semaine voisine, il n'y a plus jamais de trou. */
  let x0 = null, y0 = 0, bouge = false, enCours = false;
  const ECART = 22;
  const posee = s => { s.classList.remove("suit", "glisse"); s.style.transition = ""; s.style.transform = ""; s.style.opacity = ""; s.querySelectorAll(":scope>.sem-v").forEach(v => v.remove()); };
  const voisine = (s, d) => { const v = document.createElement("div"); v.className = "sem-v"; v.setAttribute("aria-hidden", "true");
    v.style.cssText = `position:absolute;top:0;bottom:0;width:100%;left:calc(${d > 0 ? 100 : -100}% + ${d * ECART}px);display:grid;grid-template-columns:repeat(7,1fr);gap:inherit;pointer-events:none`;
    const tous = S.tous && S.tous.length ? S.tous : S.rdv, auj = new Date();
    s.querySelectorAll(":scope>button").forEach((b, i) => { const c = b.cloneNode(true), dt = plusJours(S.lundi, 7 * d + i);
      const n = tous.filter(r => memeJour(new Date(r.debut), dt) && r.statut !== "annule").length;
      c.classList.toggle("plein", !!n); c.removeAttribute("data-jour");
      const bb = c.querySelector("b"), sm = c.querySelector("small"); if (bb) bb.textContent = dt.getDate();
      if (sm) sm.textContent = memeJour(dt, auj) ? "auj." : COURT[i].toLowerCase() + ".";
      v.appendChild(c); });
    s.appendChild(v); };
  const prepare = s => { if (s.querySelector(":scope>.sem-v")) return; if (getComputedStyle(s).position === "static") s.style.position = "relative"; voisine(s, -1); voisine(s, 1); };
  /* 21/11 soir (Marie : « on peut faire plus joli pour la glissade ») : le texte « Du … au … » et la journée en dessous suivent aussi le doigt
     (plus doucement, ils s'effacent), puis la nouvelle semaine arrive du bon côté (gestes-2111.js) ; un petit coup rapide suffit. */
  let t0 = 0; const suiveurs = () => [E.querySelector(".vue.on .nav-sem span"), E.querySelector(".vue.on .pap")].filter(Boolean);
  E.addEventListener("touchstart", e => { const z = !enCours && e.target.closest && e.target.closest(".semaine,.nav-sem"); x0 = z && e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; bouge = false; t0 = Date.now(); }, { passive: true });
  E.addEventListener("touchmove", e => { if (x0 == null) return; const dx = e.touches[0].clientX - x0, dy = e.touches[0].clientY - y0;
    if (!bouge) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; if (Math.abs(dy) >= Math.abs(dx)) { x0 = null; return; } bouge = true; }
    if (e.cancelable) e.preventDefault();
    const s = E.querySelector(".vue.on .semaine"); if (s) { prepare(s); s.classList.add("suit"); s.style.transform = `translateX(${dx}px)`; }
    suiveurs().forEach((el, i) => { el.style.transition = "none"; el.style.transform = `translateX(${dx * (i ? .12 : .45)}px)`; el.style.opacity = Math.max(i ? .35 : 0, 1 - Math.abs(dx) / (i ? 420 : 150)); }); }, { passive: false });
  const fin = async e => { if (x0 == null || !bouge) { x0 = null; return; } const dx = e.changedTouches[0].clientX - x0; x0 = null; bouge = false; window.__semAvale = Date.now();
    const s = E.querySelector(".vue.on .semaine"); if (!s) return;
    s.classList.remove("suit"); s.classList.add("glisse");
    const sv = suiveurs(), vite = Math.abs(dx) > 18 && Date.now() - t0 < 250;
    if (e.type === "touchcancel" || (Math.abs(dx) < 45 && !vite)) { s.style.transform = ""; sv.forEach(el => { el.style.transition = "transform .3s cubic-bezier(.22,1,.36,1),opacity .3s"; el.style.transform = ""; el.style.opacity = ""; }); setTimeout(() => posee(s), 340); return; }   /* pas assez loin : elle revient */
    const d = dx < 0 ? 1 : -1; enCours = true; s.style.transform = `translateX(calc(${-d * 100}% - ${d * ECART}px))`;
    sv.forEach((el, i) => { el.style.transition = "transform .22s cubic-bezier(.4,0,1,1),opacity .2s"; el.style.transform = `translateX(${-d * (i ? 30 : 60)}px)`; el.style.opacity = "0"; });
    window.__semArr = { t: Date.now(), d };
    S.lundi = plusJours(S.lundi, 7 * d); S.jour = plusJours(S.jour, 7 * d);
    try { await Promise.all([chargeSemaine(), new Promise(r => setTimeout(r, 340))]); } catch (x) {}
    rendu(); enCours = false; const n = E.querySelector(".vue.on .semaine"); if (n) posee(n); };
  E.addEventListener("touchend", fin, { passive: true }); E.addEventListener("touchcancel", fin, { passive: true });
})();

/* ===== 19/11 (Marie) : « Annuler le rendez-vous » demande d'abord « Voulez-vous vraiment annuler ? » (un toucher par erreur prévenait la cliente).
   La question remplace les petits boutons, dans la même fiche ; « Oui, annuler » fait exactement l'annulation d'avant.
   22/11 (Marie) : rendez-vous à venir avec une cliente → « Annuler le rendez-vous de X ? » + ce qui part, puis « Oui, c’est moi qui annule » / « Oui, c’est à sa demande » = elle a prévenu le salon (annule_par 'cliente_salon', sql/29) :
   son e-mail dit « à votre demande », plus « le salon a dû annuler ».
   15/12 nuit (D305) : la question ne s'affiche plus dans la fiche mais dans la bulle du bas (bulle-rdv.js). Les règles .an-conf ci-dessous
   servent encore à la question « Supprimer ce blocage / ces vacances ? » (gestes-2111.js). ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.an-conf{margin-top:14px;border-radius:20px;background:#fff;padding:16px 16px 14px;text-align:center;animation:anConf .22s cubic-bezier(.2,.8,.2,1)}
.an-conf b{display:block;font-weight:500;font-size:16px;color:var(--v-fonce,#1E1C1B)}.an-conf span{display:block;font-size:13px;color:var(--v-doux,#6B625C);margin-top:4px;line-height:1.4}
.an-conf .an-bts{display:flex;gap:8px;margin-top:14px}.an-conf .an-bts button{flex:1;border:0;border-radius:99px;padding:13px 10px;font:inherit;font-size:14px}
.an-conf .an-bts+.an-bts{margin-top:8px}
.an-conf .an-bts.an-col{flex-direction:column;gap:8px}.an-conf .an-bts.an-col button{flex:none;width:100%}
.an-conf span .an-sans{color:#A04A4A;font-weight:500}
#E .bl-q .qa-2{display:flex;gap:8px}
#E .bl-q .qa-c{flex:1 1 0;width:auto;min-width:0;min-height:64px;margin:0;padding:10px 8px;border:0;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;
  font-family:Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
#E .bl-q .qa-c:active{transform:scale(.97)}
#E .bl-q .qa-c b{max-width:100%;font:500 17px/1.2 Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .bl-q .qa-c small{max-width:100%;font:400 12.5px/1.25 Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .bl-q .qa-c.gar small{white-space:normal;text-wrap:balance}
#E .bl-q .qa-c.moi{background:rgba(28,43,75,.07);color:var(--n9-nuit,#1C2B4B)}#E .bl-q .qa-c.moi small{color:#6B778C}
#E .bl-q .qa-c.elle{background:rgba(178,58,58,.11);color:#B23A3A}#E .bl-q .qa-c.elle small{color:#9A4545}
#E .bl-q .qa-c:disabled{opacity:.6}
#E .bl-bt.qa-garder{min-height:44px;background:none;color:#6B778C;font-weight:500;font-size:15.5px}
.an-conf .an-oui{background:#A04A4A;color:#fff}.an-conf .an-non{background:#F3EEE9;color:var(--v-fonce,#1E1C1B)}
@keyframes anConf{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}`;
  document.head.appendChild(st);
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    const b = t.closest('.fc [data-a="statut"][data-s="annule"]:not([data-ok])');
    if (b) { e.stopPropagation(); e.preventDefault();
      const r = (S.rdv || []).concat(S.cloche || [], S.tous || []).find(x => x.id === b.dataset.id), c = r && r.cliente_id && (S.clientes || []).find(x => x.id === r.cliente_id);
      const d = r ? new Date(r.debut) : null, quand = d ? `${d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} à ${hm(d)}` : "";
      const futur = d && d > new Date(), mail = c && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((c.email || "").trim());
      const p = (c && String(c.prenom || "").trim()) || "", de = !p ? "de cette cliente" : /^[aeiouyhàâéèêëîïôöùûü]/i.test(p) ? `d’${p}` : `de ${p}`;
      const qui = c && futur, titre = c ? `Annuler le rendez-vous ${esc(de)}&nbsp;?` : "Rouvrir ce créneau ?";
      const info = !c ? esc(quand) : `${esc(quand)}${futur ? (mail ? "<br>Si tu l’annules, un e-mail part pour prévenir." : window.__smsAnnulPrevu && __smsAnnulPrevu(r) ? "<br>Pas d’e-mail dans sa fiche : si c’est toi qui annules, un SMS tout prêt te sera proposé." : '<br><strong class="an-sans">Pas d’e-mail dans sa fiche : préviens-la toi-même.</strong>') : ""}`;
      /* 15/12 nuit (D305) : la question s'affiche dans la bulle du bas (bulle-rdv.js), plus dans la fiche ; « Non, le garder » toujours en dernier.
         Les « Oui » sont les mêmes vrais boutons qu'avant (app2.js fait l'annulation, frais-annul.js voit « à sa demande »). */
      const oui = (mot, par) => `<button type="button" class="bl-bt rouge" data-a="statut" data-s="annule" data-ok="1" data-par="${par}" data-id="${b.dataset.id}">${mot}</button>`;
      const non = `<button type="button" class="bl-bt non" data-bl="non">Non, le garder</button>`;
      if (qui) {
        /* 16/12 (D313, Marie : « A ») : « Qui annule ? » + deux cases côte à côte, Moi (gris) / son prénom (rouge clair) ; la petite phrase dit ce qui va se passer :
           pour elle, « Frais : 25 € » seulement si c'est plus tard que la règle de la pro (frais-annul.js), sinon « Sans frais ».
           « Non, le garder » devient un texte gris. Ce sont les mêmes vrais boutons qu'avant (data-par pro / cliente_salon). */
        const fr = window.__fraisAnnul ? __fraisAnnul(r) : null, g = window.__acompteRecu ? __acompteRecu(r) : 0;   /* 16/12 (D316) : avec l'acompte reçu */
        const sms = !mail && window.__smsAnnulPrevu && __smsAnnulPrevu(r);
        const j0 = new Date(); j0.setHours(0, 0, 0, 0); const ec = Math.round((new Date(d).setHours(0, 0, 0, 0) - j0) / 864e5);
        const jour = ec === 0 ? "aujourd’hui" : ec === 1 ? "demain" : d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
        const case2 = (cl, par, mot, sous) => `<button type="button" class="bl-bt qa-c ${cl}" data-a="statut" data-s="annule" data-ok="1" data-par="${par}" data-id="${b.dataset.id}"><b>${mot}</b><small>${sous}</small></button>`;
        __bulle.question({ titre: "Qui annule&nbsp;?", texte: esc(`${p ? p + " · " : ""}${jour} à ${hm(d)}`),
          boutons: `<div class="qa-2">${case2("moi", "pro", "Moi", g ? (r.acompte_etat ? "Acompte rendu" : "Tu rends l’acompte") : mail ? "Un e-mail la prévient" : sms ? "Un SMS tout prêt" : "Préviens-la toi-même")}${case2(fr && fr.gar ? "elle gar" : "elle", "cliente_salon", esc(p || "Elle"), fr ? (fr.gar ? "Tu peux prélever " + fr.eu : fr.m ? (fr.ac ? "Acompte gardé + " + fr.eu : fr.nonRecu ? "Acompte dû : " + fr.eu : "Frais : " + fr.eu) : "Acompte gardé") : g ? "Acompte rendu" : "Sans frais")}</div>`
            + `<button type="button" class="bl-bt qa-garder" data-bl="non">Non, le garder</button>` });
        return;
      }
      __bulle.question({ titre, texte: info, boutons: oui("Oui, annuler", "pro") + non });
      return; }
  }, true);
})();

/* ===== 25/11 (Marie) : un créneau de « Encore libre aujourd'hui » → sous « Enregistrer », « Proposer ce créneau » (message prêt) et « Partager en story » ===== */
function libreDuo() {
  const ok = document.querySelector('#E .fc [data-a="nouveau-ok"]'); if (!ok || document.querySelector("#E .fc .lb-duo")) return;
  const SV = d => `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  ok.insertAdjacentHTML("afterend", `<div class="lb-ou">ou, s’il n’y a encore personne</div><div class="lb-duo">
    <button type="button" data-lb="msg">${SV('<path d="M4 5h16v11H9l-5 4z"/>')}Proposer ce créneau</button>
    <button type="button" data-lb="story">${SV('<rect x="5" y="3" width="14" height="18" rx="4"/><circle cx="12" cy="12" r="3.2"/>')}Partager en story</button></div>`);
}
{ const st = document.createElement("style"); st.textContent = `
#E .lb-ou{margin:14px 0 8px;text-align:center;font-size:12px;color:var(--v-doux,#776D64)}
#E .lb-duo{display:flex;gap:8px;animation:lbIn .25s ease-out both}
#E .lb-duo button{flex:1;min-width:0;height:46px;border-radius:999px;border:1px solid rgba(30,28,27,.14);background:#fff;color:var(--v-fonce,#1E1C1B);font:inherit;font-size:13.5px;font-weight:500;display:flex;align-items:center;justify-content:center;gap:7px;padding:0 8px;white-space:nowrap;cursor:pointer;transition:transform .1s;-webkit-tap-highlight-color:transparent}
#E .lb-duo button:active{transform:scale(.95)}
@keyframes lbIn{from{opacity:0;transform:translateY(6px)}}`; document.head.appendChild(st); }
document.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-lb]"); if (!b) return; e.stopPropagation(); e.preventDefault();
  const i = document.getElementById("n-h"), [h, m] = ((i && i.value) || "09:00").split(":").map(Number), d = new Date(); d.setHours(h, m, 0, 0);
  if (b.dataset.lb === "msg") {
    /* aux clientes : on les vouvoie (D67) */
    const salon = (S.profil && S.profil.nom_salon) || "", t = `Bonjour ! Une place vient de se libérer aujourd’hui à ${h}h${m ? String(m).padStart(2, "0") : ""}${salon ? " chez " + salon : ""}. Cela vous intéresse ? 💅`;
    location.href = "sms:" + (/iPhone|iPad|Mac/.test(navigator.userAgent) ? "&" : "?") + "body=" + encodeURIComponent(t); return; }
  if (b.disabled || !window.__dispoUne) return; const avant = b.innerHTML; b.disabled = true; b.textContent = "Un instant…";
  try { await __dispoUne.partage(d); } catch (x) { console.error(x); dit("Oups, l’image ne s’est pas faite. Réessaie."); }
  if (b.isConnected) { b.disabled = false; b.innerHTML = avant; } }, true);
