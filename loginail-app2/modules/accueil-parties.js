/* ===== 15/12 (D295, Marie : « on lit pas de suite ce que c'est » pour « prévus demain » / « fin de journée », puis « Oui, c'est bon ») =====
   L'ACCUEIL SE LIT DANS L'ORDRE DU TEMPS, EN PARTIES TITRÉES. Maquette qui fait foi : maquettes/accueil-moments-1512/index.html.
   1 · le haut : « LUNDI » petit au-dessus, « 14 décembre » en gros (la cloche et les ronds restent à droite)
   2 · « En ce moment » (seulement si une cliente est au salon) : point vert, nom, prestation, « encore 40 min », barre qui avance, heures dessous
   3 · « Ensuite » + « dans 1 h 10 » : l'heure en gros, la cliente, Appeler / Message (plus de rond « 15 h 24 »)
   4 · « Aujourd'hui » : « 4 clientes » (en journée « 2 sur 4 »), « à encaisser » (après encaissement « encaissés »), « tu finis » + la frise de la journée
   5 · le soir (plus personne aujourd'hui) : « Journée finie » (bilan), puis « Demain » (ou le jour : « Jeudi ») avec sa 1re cliente et ses 3 chiffres
   6 · « À faire » : les cartes du bas (Bravo, Une place pour…, mois fermé, URSSAF) deviennent des lignes de la liste (icône carrée, titre, phrase, ›)
   Aucun trait jaune (D294). Couleurs de l'appli (--n9-…). Chargé EN DERNIER : il a le dernier mot sur l'Accueil (après rappel-sms.js, qui
   pose son propre dessin à DOMContentLoaded : on se pose après lui). Les touchers réutilisent ceux d'avant (data-rdv, data-href, data-pa, data-pl, data-v9…). */
(function () {
  if (typeof VUES === "undefined" || !VUES.acc) return;
  const p2 = n => String(n).padStart(2, "0");
  const hFr = d => d.getMinutes() ? `${d.getHours()} h ${p2(d.getMinutes())}` : `${d.getHours()} h`;
  const duree = mn => { mn = Math.max(0, Math.round(mn)); if (mn < 60) return mn + " min"; const h = Math.floor(mn / 60), m = mn % 60; return h + " h" + (m ? " " + p2(m) : ""); };
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const presta = t => String(t || "").replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase());
  const CHEV = '<svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const SV = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = { agenda: SV('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'), coche: SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    cadenas: SV('<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'), doc: SV('<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 13h5M10 16.5h5"/>'), story: SV('<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>') };

  /* ---------- les rendez-vous (comme vernis.js : S.rdv + S.tous, la fiche cliente remise depuis S.clientes) ---------- */
  const tous = () => { const m = new Map(); (S.tous || []).forEach(r => m.set(r.id, r)); (S.rdv || []).forEach(r => m.set(r.id, r));
    return [...m.values()].map(r => r.clientes || !r.cliente_id ? r : Object.assign({}, r, { clientes: (S.clientes || []).find(c => c.id === r.cliente_id) || null })); };
  const duJour = (L, d) => L.filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), d) && !(window.__estVerrou && __estVerrou(r))).sort((a, b) => a.debut.localeCompare(b.debut));
  const ticket = r => { try { return typeof ticketDe === "function" ? ticketDe(r) : null; } catch (e) { return null; } };
  const horaires = d => { const HO = ((S.site && S.site.donnees && S.site.donnees.horaires) || ((typeof brouillon === "function" && brouillon()) || {}).horaires || [])[(d.getDay() + 6) % 7];
    const mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5); return HO && HO.d && HO.f ? { d: mn(HO.d), f: mn(HO.f) } : null; };
  const initiales = r => { const c = r.clientes || {}, p = String(c.prenom || "").replace(/^@+/, "").trim(), n = String(c.nom || "").trim();
    return ((p[0] || "") + (n[0] || "")).toUpperCase() || String(nomRdv(r) || "?").trim().slice(0, 1).toUpperCase(); };
  const sousCli = r => { const t = presta(titreRdv(r)), px = prixDe(r.prix); return [t, px != null ? euros(px).replace(" €", " €") : ""].filter(Boolean).join(", "); };

  /* les 3 chiffres d'un jour ; « 2 sur 4 » quand la journée est commencée ; « encaissés » dès qu'un ticket existe */
  function chiffres(L, now, bilan) {
    const venues = L.filter(r => r.statut !== "absente"), finies = L.filter(r => new Date(r.fin) <= now || r.statut === "fini" || r.statut === "absente").length;
    const enc = venues.map(ticket).filter(Boolean).reduce((s, t) => s + (+t.total || 0) + (+t.acompte_deduit || 0), 0);
    const prevu = venues.reduce((s, r) => s + (prixDe(r.prix) || 0), 0);
    const deb = Math.min(...L.map(r => +new Date(r.debut))), fin = Math.max(...L.map(r => +new Date(r.fin)));
    const n = bilan ? `${venues.length}` : finies && finies < L.length ? `${finies} <small>sur ${L.length}</small>` : `${L.length}`;
    const mot = (bilan ? venues.length : L.length) > 1 ? "clientes" : "cliente";
    const argent = enc > 0 ? [euros(Math.round(enc)), enc > 1 ? "encaissés" : "encaissé"] : [euros(Math.round(prevu)) || "0 €", "à encaisser"];
    const trois = bilan ? [duree((fin - deb) / 60000), "de travail"] : [hFr(new Date(fin)), "tu finis"];
    return `<div><b>${n}</b><span>${mot}</span></div><div><b>${esc(argent[0]).replace(" €", " €")}</b><span>${argent[1]}</span></div><div><b>${esc(trois[0])}</b><span>${trois[1]}</span></div>`;
  }

  /* la frise de la journée : passés grisés, en cours plein, à venir ciel ; un trait « maintenant » */
  function frise(L, now) {
    const j = minuit(now), H = horaires(now), mnDe = d => (new Date(d) - j) / 60000;
    let a = Math.min(H ? H.d : 1440, ...L.map(r => mnDe(r.debut))), b = Math.max(H ? H.f : 0, ...L.map(r => mnDe(r.fin)));
    a = Math.floor(a / 60) * 60; b = Math.ceil(b / 60) * 60; if (b - a < 120) b = a + 120;
    const pc = m => ((m - a) / (b - a) * 100).toFixed(2), n = (b - a) / 60;
    const blocs = L.map(r => { const d = mnDe(r.debut), f = mnDe(r.fin), cls = new Date(r.fin) <= now || r.statut === "fini" ? "fait" : new Date(r.debut) <= now ? "la" : "";
      return `<i class="${cls}" style="left:${pc(d)}%;width:calc(${pc(f) - pc(d)}% - 2px)"></i>`; }).join("");
    const nm = mnDe(now), mt = nm >= a && nm <= b ? `<span class="ap-now" style="left:${pc(nm)}%"></span>` : "";
    const heures = [0, 1, 2, 3].map(i => a / 60 + Math.round(i * n / 3)).filter((h, i, t) => t.indexOf(h) === i)
      .map((h, i, t) => `<span style="left:${pc(h * 60)}%"${i === 0 ? ' class="g"' : i === t.length - 1 ? ' class="d"' : ""}>${h} h</span>`).join("");
    return `<div class="ap-frise" aria-hidden="true">${blocs}${mt}</div><div class="ap-heures" aria-hidden="true">${heures}</div>`;
  }

  const boutons = r => { const tel = String((r.clientes && r.clientes.telephone) || "").replace(/\s/g, "");
    return tel ? `<div class="ap-btns"><button class="ap-btn" data-href="tel:${esc(tel)}">Appeler</button><button class="ap-btn plein" data-href="sms:${esc(tel)}">Message</button></div>` : ""; };
  const cliente = r => `<div class="ap-cli"><span class="ap-av">${esc(initiales(r))}</span><div><b>${esc(nomRdv(r))}</b><small>${esc(sousCli(r))}</small></div></div>`;
  const sec = (t, d) => `<div class="ap-sec"><h2>${t}</h2>${d ? `<span>${d}</span>` : ""}</div>`;

  /* ---------- 16/12 (Marie : « en haut à droite, un tout petit réveil… un tout petit rond avec écrit comme un minuteur ; la cliente, elle arrive dans le temps ») ----------
     « Ensuite » : à droite du « 13 h », un petit minuteur (le « dans 1 h 10 » du titre est enlevé, Marie : « tu peux enlever »). Minuteur d'1 h : plein tant qu'elle
     arrive dans plus d'1 h, il se vide pendant la dernière heure, vide à son arrivée. Mis à jour toutes les 30 s.
     3 dessins à choisir par Marie (MIN_V) : « a » le réveil, « b » le minuteur plein, « c » la pilule. On gardera le seul choisi. */
  const MIN_V = "a";
  const resteMin = (d, now) => Math.max(0, Math.ceil((d - now) / 60000));
  const part = mn => Math.min(1, mn / 60);
  const hm = mn => mn < 60 ? mn + " min" : Math.floor(mn / 60) + " h" + (mn % 60 ? " " + p2(mn % 60) : "");
  const anneau = (cx, cy, r, mn) => { const c = 2 * Math.PI * r; return `<circle class="f" cx="${cx}" cy="${cy}" r="${r}"/><circle class="a" cx="${cx}" cy="${cy}" r="${r}" transform="rotate(-90 ${cx} ${cy})" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - part(mn))).toFixed(2)}"/>`; };
  const DESSIN = {
    /* a · le réveil : 2 clochettes, 2 petits pieds ; dedans le chiffre en gros (« 70 », « 45 ») et « min » dessous */
    a: mn => `<svg viewBox="0 0 60 60" aria-hidden="true"><path class="cl" d="M8.5 18.5A9.5 9.5 0 0 1 20 7.6Z"/><path class="cl" d="M51.5 18.5A9.5 9.5 0 0 0 40 7.6Z"/><path class="pd" d="M17.5 50.5l-3.5 5M42.5 50.5l3.5 5"/>${anneau(30, 33, 19.5, mn)}</svg>`
      + `<span class="ap-min-t">${mn < 100 ? `<b>${mn}</b><small>min</small>` : `<b>${Math.floor(mn / 60)} h</b><small>${mn % 60 ? p2(mn % 60) : ""}</small>`}</span>`,
    /* b · le minuteur plein (comme les minuteurs de cuisine) : « arrive dans / 1 h 10 » à gauche, le disque qui se vide à droite */
    b: mn => `<span class="ap-min-t"><small>arrive dans</small><b>${hm(mn)}</b></span><span class="ap-disque" style="--p:${(part(mn) * 100).toFixed(1)}%" aria-hidden="true"></span>`,
    /* c · la pilule (comme le minuteur de l'iPhone en haut de l'écran) : petit anneau + « 1 h 10 » */
    c: mn => `<svg viewBox="0 0 22 22" aria-hidden="true">${anneau(11, 11, 8.5, mn)}</svg><b>${hm(mn)}</b>`
  };
  const minuteur = (d, now) => { const mn = resteMin(d, now);
    return `<span class="ap-min ap-min-${MIN_V}" data-t="${+d}" role="timer" aria-label="arrive dans ${duree(mn)}">${DESSIN[MIN_V](mn)}</span>`; };
  setInterval(() => { const now = new Date();
    document.querySelectorAll("#E .ap-min[data-t]").forEach(m => { const mn = resteMin(new Date(+m.dataset.t), now), html = DESSIN[MIN_V](mn);
      if (m.dataset.mn !== String(mn)) { m.innerHTML = html; m.dataset.mn = mn; m.setAttribute("aria-label", "arrive dans " + duree(mn)); } }); }, 30000);

  /* ---------- les parties, de haut en bas ---------- */
  function parties(now) {
    const T = tous(), auj = duJour(T, now);
    const ici = auj.find(r => new Date(r.debut) <= now && new Date(r.fin) > now && r.statut === "prevu");
    const proch = auj.find(r => r !== ici && new Date(r.debut) > now && r.statut === "prevu");
    const reste = auj.some(r => new Date(r.fin) > now && r.statut === "prevu");
    const jourD = d => d.toISOString();
    let h = "", autreJour = false;
    if (ici) { const d = new Date(ici.debut), f = new Date(ici.fin), p = Math.max(0, Math.min(1, (now - d) / Math.max(60000, f - d)));
      h += sec("En ce moment") + `<div class="ap-carte ap-tap" data-rdv="${esc(ici.id)}"><div class="ap-live"><span class="ap-point" aria-hidden="true"></span><div class="ap-qui"><b>${esc(nomRdv(ici))}</b><small>${esc(presta(titreRdv(ici)))}</small></div><div class="ap-reste">encore<br><b>${duree((f - now) / 60000)}</b></div></div>
        <div class="ap-barre" role="progressbar" aria-valuenow="${Math.round(p * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${(p * 100).toFixed(1)}%"></i></div><div class="ap-h2"><span>${hFr(d)}</span><span>${hFr(f)}</span></div></div>`; }
    if (proch) { const d = new Date(proch.debut);
      h += sec("Ensuite") + `<div class="ap-carte ap-tap" data-rdv="${esc(proch.id)}"><div class="ap-quand ap-quand-min"><span class="ap-h">${hFr(d)}</span>${minuteur(d, now)}</div>${cliente(proch)}${boutons(proch)}</div>`; }
    if (auj.length && reste) {
      h += sec("Aujourd’hui") + `<div class="ap-carte ap-tap" data-ap-jour="${jourD(minuit(now))}" role="button" aria-label="Voir aujourd’hui dans le planning"><div class="ap-res">${chiffres(auj, now)}</div>${frise(auj, now)}</div>`;
    } else {
      if (auj.length) { const soir = now.getHours() >= 17;
        h += `<div class="ap-carte ap-tap ap-fini-c" data-ap-jour="${jourD(minuit(now))}" role="button"><div class="ap-fini"><span class="ap-coche" aria-hidden="true">${IC.coche.replace('width="18" height="18"', 'width="22" height="22"').replace('stroke-width="1.8"', 'stroke-width="2.4"')}</span><div><b>Journée finie</b><small>${soir ? "Bonne soirée" : "Plus de cliente aujourd’hui"}</small></div></div><div class="ap-res">${chiffres(auj, now, true)}</div></div>`; }
      else { const ferme = !horaires(now) && ((S.site && S.site.donnees && S.site.donnees.horaires) || []).length > 0; h += sec("Aujourd’hui") + `<div class="ap-carte ap-vide">${ferme ? "<b>Salon fermé aujourd’hui</b><small>Profite de ta journée</small>" : "<b>Pas de cliente aujourd’hui</b><small>Une cliente appelle ? Note-la ici.</small>"}<button class="ap-btn plein ap-ajout" data-a="nouveau">Ajouter un rendez-vous</button></div>`; }
      /* la prochaine cliente, un autre jour : « Demain » (ou « Jeudi ») */
      const fut = T.filter(r => r.cliente_id && r.statut === "prevu" && new Date(r.debut) > now && !memeJour(new Date(r.debut), now)).sort((a, b) => a.debut.localeCompare(b.debut))[0];
      autreJour = true;
      if (fut) { const d = new Date(fut.debut), L = duJour(T, d), dm = plusJours(minuit(now), 1), demain = memeJour(d, dm);
        const dans = Math.round((minuit(d) - minuit(now)) / 864e5);
        const titre = demain ? "Demain" : dans < 7 ? JOURS[(d.getDay() + 6) % 7] : `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()}`;
        const droite = demain ? `${JL[d.getDay()]} ${d.getDate()}` : dans < 7 ? `${d.getDate()} ${MOIS[d.getMonth()]}` : `dans ${dans} jours`;
        h += sec(titre, droite) + `<div class="ap-carte ap-tap" data-rdv="${esc(fut.id)}"><div class="ap-quand"><span class="ap-h">${hFr(d)}</span><span class="ap-d">${L.length > 1 ? "ta première cliente" : "ta cliente"}</span></div>${cliente(fut)}${boutons(fut)}
          <div class="ap-res ap-trait" data-ap-jour="${jourD(minuit(d))}" role="button" aria-label="Voir ce jour dans le planning">${chiffres(L, now)}</div></div>`; }
    }
    /* app2.js (chargeVisites) redessine l'Accueil quand S.tous arrive, si la carte dépend d'un autre jour : on lui laisse le repère qu'il cherche */
    if (autreJour) h += '<i class="v-prochain v-demain" style="display:none!important"></i>';
    return { html: `<div class="ap">${h}</div>`, autreJour };
  }

  /* ---------- une carte du bas → une ligne de « À faire » ---------- */
  const ligne = (o) => `<div class="v9-r ap-l"${o.x ? " data-v9x" : ""}><div class="v9-av"${o.attr || ""} role="button" tabindex="0"><span class="v9-ic">${o.ic}</span><div class="v9-tx"><b>${o.t}</b>${o.s ? `<span>${o.s}</span>` : ""}</div>${o.lien || ""}<span class="v9-chev">${CHEV}</span></div>${o.x ? `<button class="v9-enl" data-v9="enlever">Enlever</button>${o.x}` : ""}</div>`;
  const txt = (el, s) => { const x = el && el.querySelector(s); return x ? x.textContent.replace(/\s+/g, " ").trim() : ""; };
  const attrs = (el, garde) => [...el.attributes].filter(a => garde.test(a.name)).map(a => ` ${a.name}="${esc(a.value)}"`).join("");
  function versLignes(f) {
    const L = [];
    /* « Tu as une place pour Sarah » (place-attente.js) : toucher = le SMS ; glisser = « Pas cette fois » */
    f.querySelectorAll(".pl-c.pa-c").forEach(c => { const b = c.querySelector(".pl-b"), non = c.querySelector(".pl-non");
      const q = txt(c, ".q").replace(/ h 00\b/, " h").replace(/(\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) à/, "$1 à"), t = txt(c, ":scope>b").replace(/^Tu as une place/, "Une place");
      L.push(ligne({ ic: IC.agenda, t: esc(t), s: esc(q ? q + ", propose-lui" : "Propose-lui"), lien: b ? `<a class="ap-couvre" href="${esc(b.getAttribute("href"))}"${attrs(b, /^data-/)} aria-label="Lui proposer par SMS"></a>` : "",
        x: non ? `<button class="v9-cache"${attrs(non, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Une place s'est libérée » (place-liberee.js) : toucher = partager en story */
    f.querySelectorAll(".pl-c").forEach(c => { const b = c.querySelector(".pl-b"), non = c.querySelector(".pl-non");
      L.push(ligne({ ic: IC.story, t: esc(txt(c, ":scope>b") || "Une place s’est libérée"), s: esc([txt(c, ".q"), "partage-la en story"].filter(Boolean).join(", ")), attr: b ? attrs(b, /^data-/) : "",
        x: non ? `<button class="v9-cache"${attrs(non, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Bravo ! » (premiers-pas.js) : glisser = l'enlever (sa croix) */
    f.querySelectorAll(".pp-bravo").forEach(c => { const x = c.querySelector(".pp-x");
      L.push(ligne({ ic: IC.coche, t: "Bravo !", s: "Ta clientèle, ton planning et ton site sont prêts", attr: x ? ' data-ap-x="1"' : "",
        x: x ? `<button class="v9-cache"${attrs(x, /^data-/)} hidden></button>` : "" })); c.remove(); });
    /* « Janvier est fermé sur ton site » (mes-reservations.js), URSSAF (urssaf.js) */
    f.querySelectorAll(".urs-w").forEach(w => { const b = w.querySelector(".urs"), x = w.querySelector(".urs-x"); if (!b) return;
      L.push(ligne({ ic: w.classList.contains("mr-acc") ? IC.cadenas : IC.doc, t: esc(txt(b, ".t b") || txt(b, "b")), s: esc(txt(b, ".t small") || txt(b, "small")), attr: attrs(b, /^data-/),
        x: x ? `<button class="v9-cache"${attrs(x, /^data-/)} hidden></button>` : "" })); w.remove(); });
    return L;
  }

  /* ---------- l'Accueil ---------- */
  function refait(h) {
    const f = document.createElement("div"); f.innerHTML = h;
    const haut = f.querySelector(".v-haut"); if (!haut || !S.user) return h;
    const now = new Date();
    /* 1 · le haut : « LUNDI » petit, « 14 décembre » en gros ; l'espace garde « Lundi 14 décembre » pour la bande du haut (gestes-iphone.js) */
    const h1 = haut.querySelector(".tete h1");
    if (h1 && !h1.querySelector(".ap-k")) h1.innerHTML = `<small class="ap-k">${JOURS[(now.getDay() + 6) % 7]} </small><em>${now.getDate()} ${MOIS[now.getMonth()]}</em>`;
    /* l'ancien dessin s'en va : carte « Prochain rendez-vous », chiffres, « En ce moment au salon » */
    f.querySelectorAll(".v-prochain, .v-chiffres, .fa-maint, .v-maint").forEach(x => x.remove());
    const P = parties(now);
    haut.insertAdjacentHTML("afterend", P.html);
    const ap = f.querySelector(".ap");
    /* le rappel SMS pas parti (rappel-sms.js) : juste sous les parties */
    f.querySelectorAll(".rs-liste").forEach(x => ap.after(x));
    /* 6 · « À faire » : après les parties ; les cartes du bas deviennent des lignes */
    const lignes = versLignes(f);
    let liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)"), titre = liste && liste.previousElementSibling && liste.previousElementSibling.classList.contains("v9-h2") ? liste.previousElementSibling : null;
    if (!liste && lignes.length) { ap.insertAdjacentHTML("afterend", '<div class="v9-h2">À faire <small></small></div><div class="v9-liste" data-v9-glisse></div>'); liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)"); titre = liste.previousElementSibling; }
    if (liste) { liste.insertAdjacentHTML("beforeend", lignes.join(""));
      const apres = f.querySelector(".rs-liste") || ap; if (titre) apres.after(titre); (titre || apres).after(liste);
      const sm = titre && titre.querySelector("small"); if (sm) sm.textContent = liste.querySelectorAll(".v9-r").length; }
    /* le soir : la partie « Demain » est déjà en haut ; l'ancienne ligne « Demain » des raccourcis s'en va */
    if (P.autreJour) f.querySelectorAll('.v9-av[data-v9="demain"]').forEach(a => { const l = a.closest(".v9-liste"); if (!l) return;
      const t = l.previousElementSibling; a.closest(".v9-r").remove(); if (!l.querySelector(".v9-r")) { if (t && t.classList.contains("v9-h2")) t.remove(); l.remove(); } });
    return f.innerHTML;
  }

  const pose = () => { if (pose.fait) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); try { return refait(h); } catch (e) { console.error(e); return h; } }; };
  /* rappel-sms.js se pose à DOMContentLoaded : on se pose juste après lui (les écouteurs passent dans l'ordre) */
  if (window.__dcl) pose(); else document.addEventListener("DOMContentLoaded", pose);

  /* ---------- les touchers ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#E [data-ap-jour]"); if (!b) return;
    const dedans = e.target.closest("button,a,[data-href],[data-rdv]"); if (dedans && b.contains(dedans) && dedans !== b) return;   /* un bouton dans la carte garde son toucher */
    e.stopPropagation(); const d = new Date(b.dataset.apJour), L = lundiDe(d); S.jour = d; S.onglet = "ag";
    if (+L !== +S.lundi) { S.lundi = L; chargeSemaine().then(() => rendu()).catch(console.warn); } rendu();
  }, true);
  /* « Bravo ! » : toucher la ligne l'enlève aussi (rien d'autre à ouvrir) */
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest('#E .v9-av[data-ap-x]'); if (!a || a.closest(".v9-r.ouvre")) return;
    const r = a.closest(".v9-r"), en = r && r.querySelector(".v9-enl"); if (en) { e.stopPropagation(); en.click(); } }, true);

  /* ---------- le dessin : la maquette (General Sans = LoginailTitre, grossie de 120 % : 26,67 px ici = 32 px) ---------- */
  const A = 'html body #E .vue[data-p="acc"]';
  const st = document.createElement("style"); st.id = "accueil-parties-css";
  st.textContent = `
${A} .v-haut .tete h1 .ap-k{display:block;font:500 13px/1.3 Jost,sans-serif!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:var(--n9-gris)!important;-webkit-text-fill-color:currentColor;margin-bottom:2px}
${A} .v-haut .tete h1 em{font:700 26.67px/1.1 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.025em!important}
${A} .ap{color:var(--n9-nuit)}
${A} .ap-sec{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:22px 4px 10px}
${A} .ap>.ap-sec:first-child{margin-top:26px}${A} .ap>.ap-fini-c:first-child{margin-top:22px}
${A} .ap-sec h2{margin:0;font:700 15px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:var(--n9-nuit)}
${A} .ap-sec span{font:400 14px Jost,sans-serif;color:var(--n9-gris);white-space:nowrap}
${A} .ap-carte{background:#fff;border-radius:24px;padding:18px;box-shadow:0 1px 0 var(--n9-trait),0 14px 34px -26px rgba(28,43,75,.35);transition:transform .45s cubic-bezier(.2,.9,.3,1)}
${A} .ap-tap{cursor:pointer;-webkit-tap-highlight-color:transparent}
${A} .ap-tap:active:not(:has(.ap-btn:active,[data-ap-jour]:active)){transform:scale(.98);transition:transform .1s ease-out}
${A} .ap-live{display:flex;gap:12px;align-items:center}
${A} .ap-point{width:10px;height:10px;border-radius:50%;background:#3E8E63;box-shadow:0 0 0 5px rgba(62,142,99,.14);flex:none;margin:0 4px}
${A} .ap-qui{flex:1;min-width:0}
${A} .ap-qui b,${A} .ap-cli b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${A} .ap-qui small,${A} .ap-cli small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-reste{text-align:right;font:400 13px/1.25 Jost,sans-serif;color:var(--n9-gris);white-space:nowrap}
${A} .ap-reste b{font:700 13.75px/1.1 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-barre{height:6px;border-radius:3px;background:var(--n9-past);margin-top:14px;overflow:hidden}
${A} .ap-barre i{display:block;height:100%;background:var(--n9-nuit);border-radius:3px}
${A} .ap-h2{display:flex;justify-content:space-between;font:400 12px Jost,sans-serif;color:var(--n9-gris);margin-top:5px}
${A} .ap-quand{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
${A} .ap-h{font:700 33.33px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:var(--n9-nuit);white-space:nowrap}
${A} .ap-d{font:400 15px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-cli{display:flex;align-items:center;gap:12px;margin:14px 0 16px}
${A} .ap-cli>div{min-width:0}
${A} .ap-carte .ap-cli:last-child{margin-bottom:0}
${A} .ap-av{width:44px;height:44px;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);display:grid;place-items:center;font:500 15px Jost,sans-serif;flex:none}
${A} .ap-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${A} .ap-btn{height:48px;border-radius:24px;border:0;background:var(--n9-past);color:var(--n9-nuit);font:500 16px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.3,1)}
${A} .ap-btn.plein{background:var(--n9-nuit);color:#fff}
${A} .ap-btn:active{transform:scale(.97);transition:transform .1s ease-out}
${A} .ap-res{display:grid;grid-template-columns:repeat(3,1fr)}
${A} .ap-res>div{min-width:0}
${A} .ap-res>div+div{border-left:1px solid var(--n9-trait);padding-left:14px}
${A} .ap-res b{display:block;font:700 16.67px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit);white-space:nowrap}
${A} .ap-res b small{font:500 15px Jost,sans-serif;letter-spacing:0;color:var(--n9-gris)}
${A} .ap-res span{display:block;font:400 13px/1.25 Jost,sans-serif;color:var(--n9-gris);margin-top:3px}
${A} .ap-res.ap-trait{margin-top:16px;padding-top:14px;border-top:1px solid var(--n9-trait);cursor:pointer}
${A} .ap-frise{position:relative;height:30px;border-radius:9px;background:var(--n9-past);margin:14px 0 6px}
${A} .ap-frise i{position:absolute;top:4px;bottom:4px;border-radius:6px;background:var(--n9-ciel);min-width:4px}
${A} .ap-frise i.fait{background:var(--n9-nuit);opacity:.35}
${A} .ap-frise i.la{background:var(--n9-nuit)}
${A} .ap-now{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:var(--n9-nuit);border-radius:1px}
${A} .ap-now::before{content:"";position:absolute;top:-4px;left:-3px;width:8px;height:8px;border-radius:50%;background:var(--n9-nuit)}
${A} .ap-heures{position:relative;height:15px;font:400 12px/15px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-heures span{position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}
${A} .ap-heures span.g{transform:none}${A} .ap-heures span.d{transform:translateX(-100%)}
${A} .ap-fini{display:flex;align-items:center;gap:12px;margin-bottom:16px}
${A} .ap-coche{width:44px;height:44px;border-radius:50%;background:var(--n9-nuit);color:#fff;display:grid;place-items:center;flex:none}
${A} .ap-fini b{display:block;font:700 15.83px/1.15 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-fini small{font:400 14px Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-vide b{display:block;font:700 15.83px/1.2 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit)}
${A} .ap-vide small{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris);margin:4px 0 16px}
${A} .ap-vide .ap-ajout{width:100%}
/* les autres titres de l'Accueil (« À faire », « À revoir bientôt », « Raccourcis ») : la même écriture que les parties (la maquette) */
html.v9 body #E .vue[data-p="acc"] :is(.v9-h2,.rv2-k b){font:700 15px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.015em!important;margin:26px 4px 10px!important}
html.v9 body #E .vue[data-p="acc"] :is(.v9-h2,.rv2-k) small{font:400 14px Jost,sans-serif!important;letter-spacing:0!important;color:var(--n9-gris)}
/* « À faire » : l'icône dans un carré ciel clair, la flèche à droite */
${A} .ap-l .v9-av{position:relative}
${A} .ap-l .v9-ic{border-radius:10px!important;background:var(--n9-past)!important;color:var(--n9-nuit)!important}
${A} .ap-couvre{position:absolute;inset:0;z-index:1;border-radius:inherit;-webkit-tap-highlight-color:transparent}
${A} .ap-tap,${A} .ap-btn,${A} .ap-l .v9-av{touch-action:manipulation}
/* « Tu veux changer la couleur de ton appli ? » : on peut toujours descendre jusqu'à la dernière ligne au-dessus de la bulle */
html body #E:has(>.c1-bulle) .vue[data-p="acc"]::after{content:"";display:block;height:84px}
@media (max-width:359px){${A} .ap-carte{padding:16px}${A} .ap-res>div+div{padding-left:10px}${A} .ap-res b{font-size:15px}${A} .ap-res span{font-size:12.5px}${A} .ap-h{font-size:30px}${A} .ap-btn{font-size:15px}}
${A} .ap-quand-min{align-items:center;flex-wrap:nowrap}
${A} .ap-min{margin-left:auto;flex:none;color:var(--n9-nuit)}
${A} .ap-min circle{fill:none}
${A} .ap-min circle.f{stroke:var(--n9-past)}
${A} .ap-min circle.a{stroke:var(--n9-nuit);stroke-linecap:round}
${A} .ap-min-a{position:relative;width:60px;height:60px;margin:-10px -4px -8px auto}
${A} .ap-min-a svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
${A} .ap-min-a circle{stroke-width:3.4}
${A} .ap-min-a .cl{fill:var(--n9-nuit)}
${A} .ap-min-a .pd{stroke:var(--n9-nuit);stroke-width:3.4;stroke-linecap:round;fill:none}
${A} .ap-min-a .ap-min-t{position:absolute;left:0;right:0;top:13.5px;height:39px;display:flex;flex-direction:column;align-items:center;justify-content:center;white-space:nowrap}
${A} .ap-min-a b{font:700 17px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
${A} .ap-min-a small{font:500 9.5px/1 Jost,sans-serif;color:var(--n9-gris);margin-top:1px}
${A} .ap-min-b{display:flex;align-items:center;gap:10px}
${A} .ap-min-b .ap-min-t{display:flex;flex-direction:column;align-items:flex-end;white-space:nowrap}
${A} .ap-min-b small{font:400 12.5px/1.2 Jost,sans-serif;color:var(--n9-gris)}
${A} .ap-min-b b{font:700 17px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em}
${A} .ap-disque{position:relative;width:42px;height:42px;border-radius:50%;background:conic-gradient(var(--n9-nuit) 0 var(--p),var(--n9-past) var(--p) 100%);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.6)}
${A} .ap-disque::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#fff;box-shadow:0 0 0 1.5px var(--n9-nuit)}
${A} .ap-min-c{display:flex;align-items:center;gap:7px;height:36px;padding:0 13px 0 9px;border-radius:18px;background:var(--n9-ciel)}
${A} .ap-min-c svg{width:20px;height:20px}
${A} .ap-min-c circle{stroke-width:3}
${A} .ap-min-c circle.f{stroke:rgba(255,255,255,.75)}
${A} .ap-min-c b{font:700 16px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;white-space:nowrap}
@media (prefers-reduced-motion:reduce){${A} .ap-min circle.a{transition:none}${A} .ap-carte,${A} .ap-btn{transition:none!important}${A} .ap-tap:active,${A} .ap-btn:active{transform:none!important;opacity:.85}}
`;
  document.head.appendChild(st);
})();
