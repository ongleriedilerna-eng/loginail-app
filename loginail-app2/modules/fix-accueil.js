/* ===== 04/12 (Marie : « Réparer d'abord ») · CORRECTIONS DE L'ACCUEIL (audit v10, docs/preuves/v10-audit-0412/accueil.md) =====
   Chargé EN DERNIER (après v9-clientes.js). Ne redessine rien : l'Accueil garde le dessin v9.
   On reprend ce que v9.js a posé et on répare :
   A-03 « Écrire » n'ouvre que Messages · A-04 / A-25 plusieurs anniversaires = la liste, une ligne par cliente · A-08 pas de SMS le dimanche
   A-05 le chiffre de « À faire » baisse tout de suite · A-06 la bande du haut s'efface en quittant l'Accueil · A-09 la fête du jour (liste, Messages, s'enlève)
   A-11 la cliente au salon passe en haut · A-12 les chiffres disent « demain » · A-13 / A-14 plus d'ancien bloc « Toute la journée / Demain · … Planning › »
   A-16 la fin de l'essai tout en haut · A-19 la croix des fenêtres reste à l'écran · A-23 la cloche ne sonne plus chaque minute
   A-24 Mes infos légales gardent ce qui est tapé · A-27 l'Accueil garde sa place · A-35 toucher les chiffres ouvre le Planning du jour */
(function () {
  if (typeof VUES === "undefined" || !VUES.acc) return;
  const DOC = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  const IC = { gateau: DOC + '<path d="M4 21h16M5 21v-7h14v7M8 14v-3M12 14v-3M16 14v-3M8 8V7M12 8V6M16 8V7"/></svg>', coeur: DOC + '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>' };
  const hFr = d => d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
  const telDe = c => String((c && c.telephone) || "").replace(/\s/g, "");
  const prenomDe = c => String((c && c.prenom) || "").replace(/^@+/, "").trim() || nomCli(c);
  const de = x => /^[aeiouyhàâéèêîïôûœ]/i.test(x) ? "d’" + x : "de " + x;   /* A-37 : « d’Elsa », « de Lina » */
  const et = l => l.length > 1 ? l.slice(0, -1).join(", ") + " et " + l[l.length - 1] : l[0] || "";
  const salon = () => (S.profil && S.profil.nom_salon) || "votre salon";

  /* ---------- les anniversaires du jour (même règle que annivHaut, vernis.js) ---------- */
  function anniv() {
    const now = new Date(), md = anvJour(now).slice(5), an = String(now.getFullYear());
    const L = (S.clientes || []).filter(c => c.anniversaire && String(c.anniversaire).slice(5, 10) === md);
    const off = !!(window.__annivCoupe && window.__annivCoupe()), dim = now.getDay() === 0, avant11 = now.getHours() < 11;
    return L.map(c => {
      const auto = !off && !!c.ok_sms_anniv, recu = auto && String(c.anniv_sms_annee || "") === an;
      /* le serveur n'envoie jamais le dimanche (serveur/…/sms : « jamais le dimanche ») : ce jour-là, elle écrit elle-même */
      const etat = recu ? "recu" : auto && !dim ? (avant11 ? "a11" : "jour") : auto && dim ? "dim" : "main";
      return { c, etat, tel: telDe(c), sms: telDe(c) ? `sms:${telDe(c)}&body=${encodeURIComponent(`Joyeux anniversaire ${c.prenom || ""} ! Très belle journée de la part de ${salon()}.`)}` : "" };
    });
  }
  const sousAnniv = (A, off) => {
    const auto = A.filter(a => a.etat !== "main"), main = A.filter(a => a.etat === "main"), n = l => et(l.map(a => prenomDe(a.c)));
    if (off) return "SMS d’anniversaire coupés";
    if (auto.some(a => a.etat === "dim")) return A.length > 1 ? "Pas de SMS le dimanche, écris-leur" : "Pas de SMS le dimanche, écris-lui";
    if (!auto.length) return A.length > 1 ? "Envoie-leur un petit mot" : "Envoie-lui un petit mot, ça fait toujours plaisir";
    const r = auto.filter(a => a.etat === "recu"), a11 = auto.filter(a => a.etat === "a11"), j = auto.filter(a => a.etat === "jour");
    const t = [];
    if (r.length) t.push(r.length === 1 && A.length === 1 ? "Son SMS est parti" : `SMS parti pour ${n(r)}`);
    if (a11.length) t.push(a11.length === 1 && A.length === 1 ? `${n(a11)} reçoit son SMS à 11 h` : `SMS à 11 h pour ${n(a11)}`);
    if (j.length) t.push(j.length === 1 && A.length === 1 ? "Son SMS part tout seul" : `SMS automatique pour ${n(j)}`);   /* après 11 h : on ne sait pas encore s'il est parti (la fiche n'est relue qu'à l'ouverture) */
    /* celles à qui écrire : le bouton « Écrire à Manon » le dit déjà */
    return t.join(", ");
  };
  /* ce qu'on peut écrire : celles sans SMS automatique (ou le dimanche), avec un numéro */
  const aEcrire = A => A.filter(a => (a.etat === "main" || a.etat === "dim") && a.tel);

  /* ---------- l'Accueil, après v9.js ---------- */
  let derBadge = null, sonneJusqua = 0;
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); let f;
    try { f = document.createElement("div"); f.innerHTML = h; } catch (e) { return h; }
    try {
      const q = s => f.querySelector(s), haut = q(".v-haut");
      /* A-03 / A-04 / A-08 / A-25 / A-37 : la ligne d'anniversaire */
      const la = q('[data-v9-glisse] .v9-av[data-a="ms-anniv"]');
      if (la) { const A = anniv(), off = !!(window.__annivCoupe && window.__annivCoupe());
        if (A.length) {
          const pr = A.map(a => prenomDe(a.c)), b = la.querySelector(".v9-tx b"), s = la.querySelector(".v9-tx span"), w = aEcrire(A);
          if (b) b.textContent = A.length > 2 ? `${A.length} anniversaires aujourd’hui` : `Anniversaire ${de(pr[0])}${pr.length > 1 ? " et " + pr[1] : ""}`;
          const sous = sousAnniv(A, off); if (s) s.textContent = sous; else la.querySelector(".v9-tx").insertAdjacentHTML("beforeend", `<span>${esc(sous)}</span>`);
          la.querySelectorAll(".v9-agir").forEach(x => x.remove());
          const fin = w.length === 1 ? `<a class="v9-agir" href="${esc(w[0].sms)}">${A.length > 1 ? `Écrire<span class="facc-qui"> à ${esc(prenomDe(w[0].c))}</span>` : "Écrire"}</a>` : w.length > 1 ? `<button class="v9-agir" data-facc="anniv">Écrire</button>` : "";
          if (fin) la.insertAdjacentHTML("beforeend", fin);
          /* petit écran (320) : le prénom passe du bouton à la phrase, sinon le texte s'écrase sur 6 lignes */
          if (w.length === 1 && A.length > 1) { const sp = la.querySelector(".v9-tx span"); if (sp) sp.insertAdjacentHTML("beforeend", `<i class="facc-qui2">, écris à ${esc(prenomDe(w[0].c))}</i>`); }
          /* toucher la ligne : la liste des clientes du jour (plus les réglages des SMS directement) */
          la.removeAttribute("data-a"); la.dataset.facc = "anniv";
        }
      }
      /* A-16 : « Ton essai finit demain » tout en haut, juste sous la date */
      const pf = q(".pro-fin"), te = haut && haut.querySelector(".tete");
      if (pf && te) { te.after(pf); pf.classList.add("fa-haut"); }
      /* A-11 / A-28 : la cliente au salon juste sous la carte (avant, tout en bas), heure « 10 h 15 » */
      const vm = q(".v-maint");
      if (vm && haut) { const k = vm.previousElementSibling; if (k && k.classList.contains("k")) k.remove();
        const jq = vm.querySelector(".v-jq"), r = (S.rdv || []).find(x => x.id === vm.dataset.rdv); if (jq && r) jq.innerHTML = "jusqu’à<br>" + hFr(new Date(r.fin));
        const pc0 = haut.querySelector(".v-prochain"); if (pc0) pc0.after(vm); else haut.append(vm);
        vm.classList.add("fa-maint"); vm.insertAdjacentHTML("beforebegin", '<div class="v9-h2 fa-maint">En ce moment au salon</div>'); }
      /* A-12 / A-35 : les chiffres de la carte disent de quel jour ils parlent ; les toucher ouvre ce jour dans le Planning */
      const pc = q(".v-prochain"), ch = pc && pc.querySelector(".v-chiffres");
      if (pc && ch) { const r = (S.rdv || []).concat(S.tous || []).find(x => x.id === pc.dataset.rdv), d = r ? new Date(r.debut) : new Date();
        ch.dataset.facc = "jour"; ch.dataset.d = new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString();
        if (pc.classList.contains("v-demain")) { const dm = plusJours(new Date(new Date().setHours(0, 0, 0, 0)), 1), sp = ch.querySelectorAll("span")[1];
          if (sp) sp.textContent = memeJour(d, dm) ? "prévus demain" : "prévus " + JOURS[(d.getDay() + 6) % 7].toLowerCase(); } }
      /* A-29 : « Pose gel - Remplissage, 45 € » (plus de « · ») */
      /* A-01 : la cliente d'un autre jour vient de S.tous : ses initiales comme les autres (« FM ») */
      if (pc) { const av = pc.querySelector(".v-cli .v-av"), r = (S.tous || []).find(x => x.id === pc.dataset.rdv), c = r && (S.clientes || []).find(x => x.id === r.cliente_id);
        if (av && c && av.textContent.length < 2) av.textContent = ((String(c.prenom || "").replace(/^@+/, "")[0] || "") + (String(c.nom || "")[0] || "")).toUpperCase() || av.textContent; }
      if (pc) pc.querySelectorAll(".v-cli small").forEach(s => { s.textContent = s.textContent.replace(/\s·\s/g, ", ").replace(/(\d) €/g, "$1 €");   /* A-36 : « 45 € » ne se coupe plus */ });
      /* A-13 / A-14 : l'ancien bloc du bas (« Toute la journée Planning › », « Demain · samedi 5 Planning › », « Pas de rendez-vous ») s'en va : « Demain » est déjà plus haut */
      f.querySelectorAll(".k").forEach(k => { if (!k.querySelector('a[data-go="ag"]')) return; let n = k.nextElementSibling;
        while (n && (n.matches(".vide2, .blanche.vide2, .liste.v-liste, .acc-plus"))) { const s = n.nextElementSibling; n.remove(); n = s; } k.remove(); });
      f.querySelectorAll(".vide2").forEach(x => x.remove());
      /* A-13 : personne de prévu → une carte simple, avec un grand bouton pour noter un rendez-vous */
      if (!pc && haut && S.user) haut.insertAdjacentHTML("beforeend", `<div class="v-prochain fa-vide"><div class="v-lab">Prochain rendez-vous</div><div class="fa-vide-t">Personne de prévu pour l’instant</div><button class="fa-vide-b" data-a="nouveau">Ajouter un rendez-vous</button></div>`);
      /* A-23 : la cloche sonne quand une NOUVELLE réservation arrive, pas à chaque fois que l'Accueil se redessine (chaque minute) */
      const cl = q(".v-cloche"), bd = cl && cl.querySelector(".v-badge"), nb = bd ? +bd.textContent || 0 : 0;
      if (derBadge === null || nb > derBadge) sonneJusqua = Date.now() + 3000;
      if (cl && Date.now() > sonneJusqua) cl.classList.remove("sonne");
      derBadge = nb;
      /* A-45 : la pastille ne dépasse pas « 99+ » */
      if (bd && nb > 99) bd.textContent = "99+";
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };

  /* ---------- une petite fenêtre : les clientes du jour (anniversaires, fête) ---------- */
  function liste(k, ids) {
    if (k === "anniv") {
      const A = anniv(); if (!A.length) return;
      const off = !!(window.__annivCoupe && window.__annivCoupe()), dim = new Date().getDay() === 0;
      const etat = a => ({ recu: "Son SMS est parti", a11: "Reçoit son SMS à 11 h", jour: "SMS automatique", dim: "Pas de SMS le dimanche", main: off ? "SMS d’anniversaire coupés" : "Pas de SMS automatique" })[a.etat];
      ouvre(`<h3>${A.length > 1 ? "Anniversaires du jour" : "Anniversaire " + esc(de(prenomDe(A[0].c)))}</h3><div class="sous">${dim ? "Le dimanche, aucun SMS ne part tout seul" : "Le SMS automatique part à 11 h, sauf le dimanche"}</div>
        <div class="v9-liste fa-liste">${A.map(a => `<div class="v9-r"><div class="v9-av" data-cli="${a.c.id}" role="button" tabindex="0"><span class="v9-ic">${IC.gateau}</span><div class="v9-tx"><b>${esc(nomCli(a.c))}</b><span>${esc(a.tel ? etat(a) : "Pas de numéro")}</span></div>${a.tel ? `<a class="v9-agir" href="${esc(a.sms)}">Écrire</a>` : ""}</div></div>`).join("")}</div>
        <button class="fa-lien" data-a="ms-anniv">Régler le SMS d’anniversaire</button>`);
      return;
    }
    if (k === "fete") {
      const L = String(ids || "").split(",").map(id => (S.clientes || []).find(c => c.id === id)).filter(Boolean); if (!L.length) return;
      const pr = [...new Set(L.map(prenomDe))];
      ouvre(`<h3>${pr.length === 1 ? "C’est la fête des " + esc(pr[0]) : "La fête du jour"}</h3><div class="sous">${L.length} de tes clientes</div>
        <div class="v9-liste fa-liste">${L.map(c => { const t = telDe(c), sms = t ? `sms:${t}&body=${encodeURIComponent(`Bonne fête ${prenomDe(c)} ! Très belle journée de la part de ${salon()}.`)}` : "";
          return `<div class="v9-r"><div class="v9-av" data-cli="${c.id}" role="button" tabindex="0"><span class="v9-ic">${IC.coeur}</span><div class="v9-tx"><b>${esc(nomCli(c))}</b>${t ? "" : "<span>Pas de numéro</span>"}</div>${sms ? `<a class="v9-agir" href="${esc(sms)}">Écrire</a>` : ""}</div></div>`; }).join("")}</div>`);
    }
  }

  /* ---------- les touchers ---------- */
  /* A-03 : « Écrire » ouvre Messages, et rien d'autre (avant, le toucher passait aussi à la ligne : réglages des SMS, fiche…) */
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("#E a.v9-agir[href]"); if (!a) return;
    if (a.closest(".v9-r.ouvre")) return;   /* ligne ouverte en glissant : v9.js la referme */
    e.stopPropagation();
  }, true);
  /* les lignes et boutons de cette correction ; un doigt qui a glissé (pour ouvrir « Enlever ») n'ouvre rien */
  let p0 = null, glisse = 0;
  addEventListener("pointerdown", e => { p0 = [e.clientX, e.clientY]; }, true);
  addEventListener("pointerup", e => { glisse = p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 10 ? Date.now() : 0; }, true);
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#E [data-facc]"); if (!b) return;
    const k = b.dataset.facc;
    if (k === "fdj-x") { try { const d = new Date(); localStorage.setItem("loginail-fdj-vu", d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate()); } catch (x) {} return; }
    if (k !== "anniv" && k !== "fete") return;
    if (b.closest(".v9-r.ouvre") || Date.now() - glisse < 400) return;   /* v9.js referme la ligne / avale le toucher */
    if (e.target.closest("a.v9-agir[href]")) return;
    e.stopPropagation(); liste(k, b.dataset.ids);
  }, true);
  /* A-35 : les chiffres (à la capture : sinon la carte, autour, ouvre le rendez-vous de la cliente) */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('#E .v-chiffres[data-facc="jour"]'); if (!b) return;
    e.stopPropagation(); const d = new Date(b.dataset.d), L = lundiDe(d); S.jour = d; S.onglet = "ag";
    if (+L !== +S.lundi) { S.lundi = L; chargeSemaine().then(() => rendu()).catch(console.warn); } rendu();
  }, true);
  /* A-05 : « Enlever » → la ligne part ET le chiffre de « À faire » baisse tout de suite ; plus de ligne → le titre et l'astuce s'en vont */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('#E [data-v9="enlever"]'); if (!b) return;
    const r = b.closest(".v9-r"), l = r && r.closest("[data-v9-glisse]"); if (!l) return;
    setTimeout(() => {
      if (r.isConnected) r.remove();
      if (!l.isConnected) return;
      const n = l.querySelectorAll(".v9-r").length, t = l.previousElementSibling, sm = t && t.classList.contains("v9-h2") && t.querySelector("small");
      if (n) { if (sm) sm.textContent = n; if (!l.querySelector(".v9-r[data-v9x]")) { const a = l.nextElementSibling; if (a && a.classList.contains("v9-astuce")) a.remove(); } return; }
      const a = l.nextElementSibling; if (a && a.classList.contains("v9-astuce")) a.remove();
      if (t && t.classList.contains("v9-h2")) t.remove(); l.remove();
    }, 330);
  }, true);

  /* ---------- A-06 + A-27 : en changeant d'écran ---------- */
  /* A-06 : la bande du haut (gestes-iphone.js) ne se recalcule qu'au défilement ou en touchant la barre du bas ; en allant au Planning par
     « Demain » (ou tout autre chemin), elle restait sur « Vendredi 4 décembre ». On lui fait recalculer dès que l'écran change.
     A-27 : en revenant sur l'Accueil, on retrouve l'endroit où on était (avant : tout en haut). */
  let pAvant = null, posAcc = 0, raf = 0;
  const verifie = () => { raf = 0;
    const v = E.querySelector(":scope>.vue.on"), p = v ? v.dataset.p : null; if (p === pAvant) return;
    const de = pAvant; pAvant = p; if (!v) return;
    if (p === "acc" && de && posAcc) v.scrollTop = posAcc;
    v.dispatchEvent(new Event("scroll"));
  };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(verifie); }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "data-p"] });
  document.addEventListener("scroll", e => { const v = e.target; if (v && v.classList && v.classList.contains("vue") && v.classList.contains("on") && v.dataset.p === "acc" && pAvant === "acc") posAcc = v.scrollTop; }, true);
  /* toucher l'onglet Accueil quand on y est déjà : on remonte tout en haut (comme sur iPhone) */
  document.addEventListener("click", e => { const o = e.target.closest && e.target.closest('#E .ong [data-go="acc"]'); if (!o) return;
    const v = E.querySelector(":scope>.vue.on"); if (v && v.dataset.p === "acc") { posAcc = 0; v.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); } }, true);

  /* ---------- A-19 : la croix des fenêtres reste en haut à droite quand on descend dans une longue fenêtre ---------- */
  window.__feXFixe = true;
  /* 05/12 (Marie : « quand je clique sur Oui ou Non dans les notes, la croix saute, elle descend ») : deux causes.
     1) on la poussait avec « transform », que apple.css fait glisser en 0,25 s sur TOUS les boutons : elle traînait derrière le doigt ;
        maintenant c'est « translate » (une autre propriété, pas animée) : elle reste collée, et l'appui (transform: scale) marche toujours.
     2) un Oui / Non redessine la fenêtre : la nouvelle croix naissait tout en haut, puis redescendait ; maintenant elle est remise
        à sa place AVANT que l'écran ne se dessine (dès que le contenu de la fenêtre change). */
  const colle = f => { const x = f.querySelector(":scope>.fc>.fe-x"); if (!x) return;
    if (f.scrollTop <= 0 && !x.style.translate) return;
    if (getComputedStyle(x).position !== "absolute") { x.style.translate = ""; return; }
    x.style.translate = f.scrollTop > 0 ? `0 ${f.scrollTop}px` : ""; x.style.zIndex = "9"; };
  document.addEventListener("scroll", e => { const f = e.target; if (f && f.classList && f.classList.contains("feuille")) colle(f); }, true);
  new MutationObserver(ms => { const vus = new Set(); ms.forEach(m => { const f = m.target.closest && m.target.closest(".feuille"); if (f && !vus.has(f)) { vus.add(f); colle(f); } }); })
    .observe(E, { childList: true, subtree: true });

  /* ---------- A-24 : Mes infos légales gardent ce qu'elle a tapé tant que ce n'est pas enregistré ---------- */
  const BROU = {};
  document.addEventListener("input", e => { const i = e.target; if (i && i.matches && i.matches("#E .feuille input[data-lg]")) BROU[i.dataset.lg] = i.value; }, true);
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest('#E [data-lg-ok="legal"]')) Object.keys(BROU).forEach(k => delete BROU[k]); }, true);
  new MutationObserver(() => { if (!Object.keys(BROU).length) return;
    E.querySelectorAll(".feuille input[data-lg]:not([data-fa-vu])").forEach(i => { i.dataset.faVu = "1"; const v = BROU[i.dataset.lg]; if (v != null && v !== i.value) i.value = v; }); }).observe(E, { childList: true, subtree: true });

  /* ---------- le dessin (rien de nouveau : les valeurs de la v9) ---------- */
  const st = document.createElement("style");
  st.textContent = `
/* 05/12 : une fenêtre redessinée (Oui / Non des notes…) remet elle-même sa position ; le recalage automatique de Safari la faisait sauter de ~190 px */
html #E .feuille{overflow-anchor:none}
/* 05/12 (Marie : « la croix n'est pas en plein milieu du rond ») : le X dessiné (::before) et l'ancien « × » en texte invisible
   se rangeaient l'un au-dessus de l'autre dans le rond → X 6 px trop haut, dans toutes les fenêtres. Le X est posé au centre exact. */
html #E .fe-x::before{position:absolute!important;inset:0!important;margin:auto!important}
html.v9 #E .pro-fin.fa-haut{margin-top:14px}
html #E .v-haut-acc>.pro-fin.fa-haut{order:1}html #E .v-haut-acc>.fa-maint{order:2}   /* apple.css range la carte en « order:2 » et le reste en 3 */
html.v9 #E .v-maint{border-radius:22px!important}
html.v9 #E .v-prochain .v-chiffres[data-facc]{cursor:pointer}
html.v9 #E .v-prochain.fa-vide .fa-vide-t{font:300 28px/1.15 Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit);margin:10px 0 18px}
html.v9 #E .v-prochain.fa-vide .fa-vide-b{display:block;width:100%;height:48px;border:0;border-radius:24px;background:var(--n9-nuit);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;transition:transform .12s ease-out}
html.v9 #E .v-prochain.fa-vide .fa-vide-b:active{transform:scale(.97)}
html.v9 #E .fa-liste{margin-top:14px}
html.v9 #E .facc-qui2{display:none;font-style:normal}
@media (max-width:359px){html.v9 #E .facc-qui{display:none}html.v9 #E .facc-qui2{display:inline}}
html.v9 #E .fa-lien{display:block;margin:14px auto 0;min-height:44px;padding:0 14px;border:0;background:none;color:var(--n9-bleu);font:500 15px Jost,sans-serif;cursor:pointer}
`;
  document.head.appendChild(st);
})();
