/* ===== 05/12 · « Mon site » et « Réglages » IDENTIQUES à la maquette v9 (maquettes/v9-apple-2027-0312, docs/preuves/egal-0512/BRIEF.md) =====
   Marie : « tu m'as toujours pas mis la maquette v9 comme je la vois dans mon téléphone ».
   Ce fichier ne change que le DESSIN et quelques petits textes fixes ; chaque ligne garde ses data-… (mêmes clics, mêmes écrans).
   Chargé après v9-ecrans.js et fix-reglages.js, juste avant fix-planning.js (qui reste le dernier).
   Gardé exprès (validé par Marie, 05/12) : « Heures de mon agenda » et « Seulement pour toi, tes clientes ne voient pas ce réglage ». */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof VUES === "undefined") return;
  const dom = h => { const t = document.createElement("template"); t.innerHTML = h; return t.content; };
  const enHtml = f => { const d = document.createElement("div"); d.appendChild(f); return d.innerHTML; };
  const B = () => { try { return (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees) || {}; } catch (x) { return {}; } };
  const echappe = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  /* une ligne : changer le titre, enlever le petit texte, poser une valeur à droite (comme la maquette) */
  const titre = (l, t) => { const b = l && l.querySelector(".v9l-txt b"); if (b) b.textContent = t; };
  const sansSous = l => { const s = l && l.querySelector(".v9l-txt span"); if (s) s.remove(); };
  const sous = (l, t) => { if (!l) return; let s = l.querySelector(".v9l-txt span"); if (!s) { s = document.createElement("span"); l.querySelector(".v9l-txt").appendChild(s); } s.textContent = t; };
  const valeur = (l, v, fort) => { if (!l || !v) return; let s = l.querySelector(".v9l-val");
    if (!s) { s = document.createElement("span"); const c = l.querySelector(".v9l-chev"); c ? c.before(s) : l.appendChild(s); }
    s.className = "v9l-val" + (fort ? " fort" : ""); s.textContent = v; };

  /* ---------- MON SITE ---------- */
  const NOMC = { bleup: "Bleu pastel", peche: "Pêche", bleunuit: "Bleu nuit" };
  const nomLook = b => { if (b.univers) return b.univers; const c = b.couleur || ""; return NOMC[c] || (c ? c[0].toUpperCase() + c.slice(1) : ""); };
  const si0 = VUES.si;
  VUES.si = () => {
    const h = si0(), f = dom(h); if (!f.querySelector(".v9l")) return h;
    const b = B(), q = s => f.querySelector(s);
    /* « Mon look » : le nom du look à droite (maquette « Cerise »), plus de petit texte dessous */
    const look = q('.v9l[data-ms2="nouveau"]'); if (look) { sansSous(look); valeur(look, nomLook(b)); }
    /* « Horaires » : le nombre de jours à droite, rien dessous */
    const hor = q('.v9l[data-a="ms-horaires"]'); if (hor) { titre(hor, "Horaires"); sansSous(hor); }
    /* « Acompte et annulation » : le montant à droite */
    const bon = q('.v9l[data-a="ms-bon"]');
    if (bon) { const r = b.regles || {}; titre(bon, "Acompte et annulation"); sansSous(bon); valeur(bon, r.acompte === false ? (r.protege === "garantie" ? "Garantie" : "Sans") : (r.montant || "15 €")); }
    /* « Mes infos légales » : « À remplir » en bleu tant que le nom et le SIRET manquent */
    const lg = q('.v9l[data-a="ms-legal"]');
    if (lg) { const L = b.legal || {}; if (!L.nomComplet || !/^\d{14}$/.test(String(L.siret || "").replace(/\s/g, ""))) valeur(lg, "À remplir", true); }
    return enHtml(f);
  };

  /* ---------- RÉGLAGES ---------- */
  const fid = () => { let o = null; try { o = (JSON.parse(localStorage.getItem("loginail-brouillon") || "null") || {}).fidelite || (S.site && S.site.donnees && S.site.donnees.fidelite) || JSON.parse(localStorage.getItem("loginail-fidelite")); } catch (x) {} return Object.assign({ on: false, n: 10 }, o || {}); };
  const caisseJour = () => { const n = new Date(); return (S.tickets || []).filter(t => { const d = new Date(t.cree_le); return d.toDateString() === n.toDateString(); }).reduce((a, t) => a + (+t.total || 0), 0); };
  const re0 = VUES.re;
  VUES.re = () => {
    const h = re0(), f = dom(h); if (!f.querySelector(".v9l")) return h;
    const q = s => f.querySelector(s);
    /* « Mes horaires » : seulement le nombre de jours à droite */
    sansSous(q('.v9l[data-rt="horaires"]'));
    /* « L'agenda suit mes horaires » : une ligne simple avec son interrupteur */
    const ag = q('.v9l [data-su="ag-hor"]'); if (ag) sansSous(ag.closest(".v9l"));
    /* « Carte de fidélité » : l'interrupteur à droite (comme la maquette) ; toucher la ligne ouvre toujours ses réglages */
    const fl = q('.v9l[data-v9f="fid"]');
    if (fl) { const o = fid(), c = fl.querySelector(".v9l-chev"); sous(fl, o.on ? `Un cadeau après ${o.n} visites` : "Éteinte");
      if (c) c.outerHTML = `<span class="v9l-sw"><button class="sw${o.on ? " on" : ""}" data-fi="fid-on" aria-label="Carte de fidélité"></button></span>`; }
    /* « Ma caisse » : ce qui est encaissé aujourd'hui */
    const ca = q('.v9l[data-a="caisse"]'); if (ca) sous(ca, `${typeof euros === "function" ? (euros(caisseJour()) || "0 €") : Math.round(caisseJour()) + " €"} encaissés aujourd’hui`);
    /* la flèche de la carte « Chloé » : la même que celle des lignes (maquette) */
    const cv = q(".v9-compte .v9-chev"); if (cv) cv.outerHTML = CHEV;
    /* le dernier groupe s'appelle « Aide », comme la maquette */
    f.querySelectorAll(".v9l-k").forEach(k => { if (k.textContent.trim() === "Aide et compte") k.textContent = "Aide"; });
    return enHtml(f);
  };

  /* ---------- le dessin : mêmes marges, mêmes espaces que la maquette ---------- */
  const F = 'html.v9 #E:is(:has(>.vue.on:is([data-p="si"],[data-p="re"])),.c1-coul)>.feuille';   /* 09/12 : .c1-coul = le Nuancier ouvert sur l'Accueil au 1er passage (couleur-1er.js) */
  const st = document.createElement("style");
  st.id = "egal-site-reglages";
  st.textContent = `
/* cartes à 16 px du bord, textes à 20 px (maquette : .liste{margin:0 16px}, h1/h2/petits textes padding 20px) */
html.v9 body #E .vue[data-p]:is([data-p="si"],[data-p="re"]){padding-left:16px!important;padding-right:16px!important}
html.v9 body #E .vue[data-p]:is([data-p="si"],[data-p="re"]) .v-haut .tete>div:first-child{padding-left:4px}
html.v9 body #E .vue[data-p]:is([data-p="si"],[data-p="re"]) .v-haut .tete>:is(.v-btns,.v-ronds){margin-right:4px}
html.v9 #E .vue[data-p]:is([data-p="si"],[data-p="re"]) .v9l-k{padding:30px 4px 10px!important}
/* Mon site : l'aperçu 32 px sous « Brouillon » (maquette 194 px du haut), rien de plus sous la petite phrase */
html.v9 #E .vue[data-p="si"] .v-apercu{margin-top:32px!important}
html.v9 #E .vue[data-p="si"] .v-haut.v-haut-si{padding-bottom:0!important}
/* Réglages : la carte Loginail Plus, titre sur une ligne de 32 px (maquette 218 px de haut) */
html.v9 body #E .vue[data-p="re"] .pro-carte.v9-plus h3{font-size:20px!important;line-height:32px!important}
html.v9 #E .vue[data-p="re"] .v9-compte{margin-top:20px}
/* « Heures de mon agenda » (gardée, validée par Marie) : les mêmes petites cases grises que « Mes horaires » de la maquette */
html.v9 #E .vue[data-p="re"] .v9l-mes .ag-sel{text-transform:lowercase}
html.v9 #E .vue[data-p="re"] .v9l-mes select{flex:0 0 92px!important;height:34px!important;border-radius:10px!important;background:rgba(31,43,64,.06)!important;font:400 16px Jost,sans-serif!important}
/* coins ronds comme la maquette (pas l'arrondi « squircle », absent de la maquette) */
html.v9 #E .vue[data-p]:is([data-p="si"],[data-p="re"]) :is(.v9l-liste,.v9-compte,.pro-carte,.v-apercu){corner-shape:round!important}
/* ---------- les fenêtres qui montent du bas, ouvertes depuis Mon site ou Réglages (maquette .feuille) ----------
   titre à gauche en gras, petit texte gris dessous, rond gris pour fermer, contenu à 16 px du bord, gros bouton nuit */
${F}{padding-left:16px!important;padding-right:16px!important}
${F} .fe-x{width:36px!important;height:36px!important;top:22px!important;right:16px!important;background:rgba(31,43,64,.07)!important;box-shadow:none!important;color:var(--n9-nuit,#1F2B40)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;font-size:0!important;color:var(--n9-nuit,#1F2B40)!important;display:grid!important;place-items:center!important;padding:0!important}
/* 05/12 (Marie : « la croix, on dirait qu'il y a 2 croix dessus ») : ici la croix était encore la lettre « × » de l'écriture (24 px), ailleurs un X dessiné.
   Même X dessiné partout, seul, au centre exact du rond. */
${F} .fe-x::before{content:""!important;position:absolute!important;inset:0!important;margin:auto!important;width:14px!important;height:14px!important;background:currentColor!important;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat!important;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat!important}
${F} .fe-x:active{transform:scale(.88)}
${F} .fc>h3,${F} .fc>.v9sh>h3{text-align:left!important;font:700 20px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:var(--n9-nuit,#1F2B40)!important;padding:0 48px 0 4px!important;margin:0!important}
${F} .fc>h3+:is(.sous,p),${F} .v9sh-s{text-align:left!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;padding:0 48px 0 4px!important;margin:3px 0 14px!important}
${F} .fc :is(.vb-btn,.btn.plein){height:54px!important;min-height:54px!important;border-radius:27px!important;background:var(--n9-nuit,#1F2B40)!important;color:#fff!important;font:500 17px Jost,sans-serif!important}
/* 07/12 (Marie : « il y a trois petites bulles sur le bouton où on clique ») : le blanc forcé ci-dessus laissait « Enregistrer » visible SOUS les ••• puis sous « ✓ Enregistré » (mots mélangés) ;
   pendant l'enregistrement, le mot se cache : seuls les ••• puis « ✓ Enregistré » se voient (le texte des calques reste blanc) */
${F} .fc .vb-btn:is(.vb-att,.vb-ok){color:transparent!important}
${F} .fc .form label{padding-left:4px}
${F} .fc :is(.form input,.form textarea,textarea){border:0!important;border-radius:18px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;background:#fff!important}
${F} .fc .liste{border:0!important;border-radius:22px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important}
`;
  document.head.appendChild(st);

  /* ---------- dans les fenêtres : ce que le style seul ne peut pas faire ---------- */
  const JOURS = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"], MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const hFin = d => d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
  /* « Couleur de mon appli » : le petit aperçu de l'appli au-dessus des couleurs (maquette), avec sa vraie prochaine cliente */
  const apercu = () => {
    const n = new Date(), r = (S.rdv || []).filter(x => x.statut !== "annule" && x.clientes && new Date(x.debut) >= n).sort((a, b) => new Date(a.debut) - new Date(b.debut))[0];
    const nom = r ? (typeof nomRdv === "function" ? nomRdv(r) : "") : "", pr = r ? String((r.prestations && r.prestations.nom) || r.titre || "").toLowerCase() : "";
    const ini = nom ? nom.split(/\s+/).map(m => m[0] || "").join("").slice(0, 2).toUpperCase() : "";
    const d = r ? new Date(r.debut) : null, j = d || n;
    return `<div class="eg-ap"><div class="eg-ap-t">${JOURS[j.getDay()]} ${j.getDate()} ${MOIS[j.getMonth()]}</div><div class="eg-ap-c">${ini ? `<div class="eg-ap-i">${echappe(ini)}</div>` : ""}<div><b>${d ? hFin(d) : "Ta journée"}</b><span>${nom ? echappe(nom + (pr ? ", " + pr : "")) : "Prochain rendez-vous se verra ici"}</span></div></div><div class="eg-ap-b"><i></i><i></i></div></div>`;
  };
  const NOMS_SALON = { "s-p": "Prénom", "s-s": "Salon", "s-v": "Ville", "s-t": "Téléphone", "s-g": "Fiche Google" };
  /* 06/12 (Marie : « quand il n'y a pas une info, il faut écrire quelque chose, pour qu'elle comprenne qu'elle peut écrire ») : un texte gris dans chaque case vide */
  const AIDE_SALON = { "s-p": "Ton prénom", "s-s": "Nom de ton salon", "s-v": "Ta ville", "s-t": "Ton numéro", "s-g": "Colle ton lien Google Maps" };
  const natif = () => { try { const c = window.Capacitor; return !!(c && c.isNativePlatform && c.isNativePlatform()); } catch (e) { return false; } };   /* dans l'appli iPhone (pas sur app.loginail.fr) */
  /* 16/12 (Marie : « à droite, on met l'icône, tout simplement, et on écrit juste : l'icône de ton téléphone change également ») :
     dans l'appli iPhone, l'icône de l'écran d'accueil dessinée à droite de la phrase, à la couleur choisie (même dessin que loginail-iphone
     resources/icones-couleurs : l'ongle blanc sur la couleur des boutons ; Ciel = le bleu de l'icône de base #7AA7D3). Elle change vraiment à la fermeture (vernis.js). */
  const iconeTel = () => { let t = "ciel"; try { t = localStorage.getItem("loginail-appli-teinte") || "ciel"; } catch (e) {}
    const c = t === "ciel" ? "#7AA7D3" : (getComputedStyle(E).getPropertyValue("--v-acc").trim() || "#7AA7D3");
    /* 17/12 (D318, Marie : « on va prendre la version retouchée ») : la même retouche que l'icône du téléphone (loginail-iphone resources/) :
       dessin plus grand, fond dégradé (plus clair en haut, plus foncé en bas), ongle un peu plus foncé avec un petit reflet blanc. */
    const mix = (h, v, k) => { const a = (h.replace("#", "").match(/../g) || ["7A", "A7", "D3"]).map(x => parseInt(x, 16));
      return "#" + a.map(x => Math.round(x + (v - x) * k).toString(16).padStart(2, "0")).join(""); };
    const ciel = /^#7aa7d3$/i.test(c), haut = ciel ? "#93BBE2" : mix(c, 255, .16), bas = ciel ? "#5A8CC2" : mix(c, 0, .22), ongle = ciel ? "#6E9ACB" : mix(c, 0, .08);
    return `<svg class="eg-ico" viewBox="0 0 200 200" aria-label="L’icône de ton téléphone" role="img"><defs><linearGradient id="egIcoF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${haut}"/><stop offset="1" stop-color="${bas}"/></linearGradient></defs><rect width="200" height="200" fill="url(#egIcoF)"/><g transform="translate(19.6 62.9) scale(.57)"><rect x="0" y="5" width="225" height="120" rx="60" fill="#fff"/><path d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z" fill="#fff"/><path d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z" fill="${ongle}"/><path d="M186 45C206 39 238 40 256 52" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".9"/></g></svg>`; };
  let PAGE_COUL = { de: 0, vers: null, t: 0 };   /* 06/12 : la page de ronds où elle est (Couleur de mon appli) */
  const retouche = () => {
    const fc = E.querySelector(".feuille .fc"); if (fc) fc.classList.toggle("eg-salon", !!fc.querySelector(".form #s-p"));   /* voir « Mon salon » plus bas */
    if (!fc || !(E.querySelector(':scope>.vue.on:is([data-p="si"],[data-p="re"])') || E.classList.contains("c1-coul"))) return;
    const coul = fc.querySelector('.v9sh[data-v9sh="couleur"]');
    if (coul && !coul.querySelector(".eg-ap")) { const pal = coul.querySelector(".v9sh-pal"); if (pal) { pal.insertAdjacentHTML("beforebegin", apercu()); pal.insertAdjacentHTML("afterend", natif()
        ? `<div class="eg-astuce eg-ico-l"><p>Toute l’appli change tout de suite, regarde derrière. L’icône de ton téléphone change également.</p>${iconeTel()}</div>`
        : '<p class="eg-astuce">Toute l’appli change tout de suite, regarde derrière. Ton site garde ses propres couleurs.</p>');
      /* 06/12 (Marie : « il faut qu'elle puisse voir, il faut que le carré soit toujours là ») : avec 21 couleurs, le titre et l'aperçu restent en haut, seuls les ronds défilent dessous */
      const haut = [coul.querySelector(":scope>h3"), coul.querySelector(":scope>.v9sh-s"), coul.querySelector(":scope>.eg-ap")].filter(Boolean);
      if (haut.length) { const h = document.createElement("div"); h.className = "eg-haut"; haut[0].before(h); haut.forEach(x => h.appendChild(x)); } } }
    /* 06/12 (Marie : « il faudrait que je mette 4 et 4 et qu'il y ait un point avec un trait et un point, pour voir les autres, pour que ça reste sur une page petite ») :
       les ronds par pages de 8 (2 lignes de 4) qu'on fait glisser ; dessous, un trait pour la page ouverte et un point pour chaque autre */
    const palP = coul && coul.querySelector(".v9sh-pal");
    if (palP && !palP.querySelector(".eg-page")) {
      const ronds = [...palP.children], pages = [];
      for (let i = 0; i < ronds.length; i += 8) { const pg = document.createElement("div"); pg.className = "eg-page"; ronds.slice(i, i + 8).forEach(x => pg.appendChild(x)); palP.appendChild(pg); pages.push(pg); }
      coul.querySelectorAll(".eg-points").forEach(x => x.remove());
      if (pages.length > 1) {
        const pts = document.createElement("div"); pts.className = "eg-points";
        pts.innerHTML = pages.map((_, i) => `<button type="button" aria-label="Couleurs, page ${i + 1} sur ${pages.length}"></button>`).join("");
        palP.after(pts);
        const marque = () => { const n = Math.round(palP.scrollLeft / Math.max(1, palP.clientWidth)); [...pts.children].forEach((b, i) => { b.classList.toggle("on", i === n); b.setAttribute("aria-current", i === n ? "true" : "false"); });
          if (!PAGE_COUL.vers || Date.now() - PAGE_COUL.t > 900) PAGE_COUL = { de: n, vers: null, t: Date.now() }; };
        palP.addEventListener("scroll", marque, { passive: true });
        pts.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation();
          const de = Math.round(palP.scrollLeft / Math.max(1, palP.clientWidth)), vers = [...pts.children].indexOf(b); PAGE_COUL = { de, vers, t: Date.now() }; glisse(vers); });
        const glisse = n => palP.scrollTo({ left: n * palP.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        /* la fenêtre se redessine après chaque toucher : on reste sur la page où elle était (et on finit le glissé commencé) ; sinon on ouvre sur la page de sa couleur */
        const recent = Date.now() - PAGE_COUL.t < 4000, sa = Math.max(0, pages.findIndex(p => p.querySelector(".v9sh-c.on")));
        const ici = recent ? Math.min(pages.length - 1, PAGE_COUL.de) : sa, but = recent && PAGE_COUL.vers != null ? PAGE_COUL.vers : null;
        palP.scrollLeft = ici * palP.clientWidth;
        requestAnimationFrame(() => { palP.scrollLeft = ici * palP.clientWidth; if (but != null && but !== ici) { PAGE_COUL.t = Date.now(); glisse(but); } else marque(); });
      }
    }
    /* « Mon message de relance » : petit texte « Pour les fiches sans visite », les 3 boutons « + son prénom… », l'explication dessous (maquette) */
    const msg = fc.querySelector("textarea#su-msg");
    if (msg && !fc.querySelector(".eg-mots")) {
      const so = fc.querySelector(":scope>h3+.sous"), expl = so ? so.textContent : "";
      if (so) so.textContent = "Pour les fiches sans visite";
      msg.insertAdjacentHTML("afterend", `<div class="eg-mots"><button type="button" data-eg-m="{prénom}">+ son prénom</button><button type="button" data-eg-m="{salon}">+ ton salon</button><button type="button" data-eg-m="{lien}">+ ton site</button></div>${expl ? `<p class="eg-astuce">${echappe(expl)}</p>` : ""}`);
      fc.querySelectorAll("[data-eg-m]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); e.stopPropagation();
        const p = msg.selectionStart != null ? msg.selectionStart : msg.value.length; msg.value = msg.value.slice(0, p) + b.dataset.egM + msg.value.slice(msg.selectionEnd != null ? msg.selectionEnd : p);
        msg.dispatchEvent(new Event("input", { bubbles: true })); msg.focus(); msg.setSelectionRange(p + b.dataset.egM.length, p + b.dataset.egM.length); }));
    }
    const chP = fc.querySelector('input[placeholder="Rechercher une prestation"]'); if (chP) chP.placeholder = "Rechercher";   /* maquette */
    const sp = fc.querySelector(".form #s-p");
    /* 06/12 : la fenêtre (.fc) sert à toutes les feuilles ; avant, « eg-salon » y restait collé après la 1re ouverture → à la 2e ouverture de Mon salon, plus de noms courts ni de « Ce que voient tes clientes »
       (titre collé sur la carte), et les autres feuilles prenaient son habillage. Maintenant la marque est sur la case, et la classe suit la feuille ouverte. */
    if (sp && !sp.dataset.egSalon) {
      sp.dataset.egSalon = "1";
      Object.keys(NOMS_SALON).forEach(id => { const i = fc.querySelector("#" + id), l = i && i.closest("label"); if (!l) return;
        const t = [...l.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()); if (t) t.textContent = NOMS_SALON[id];
        if (!i.placeholder) i.placeholder = AIDE_SALON[id]; });
      const h = fc.querySelector(":scope>h3"); if (h && !h.nextElementSibling.classList.contains("sous")) h.insertAdjacentHTML("afterend", '<div class="sous">Ce que voient tes clientes</div>');
    }
  };
  if (typeof E !== "undefined" && E) new MutationObserver(retouche).observe(E, { childList: true, subtree: true });
  st.textContent += `
${F} .eg-ap{border-radius:24px;background:var(--n9-past,#E6F1FB);padding:14px 14px 12px;margin:0 0 12px}
${F} .eg-haut{position:sticky;top:-12px;z-index:2;background:var(--v-c,#EEF3F8);margin-top:-12px;padding-top:12px}
${F} .eg-ap-t{font:700 17px LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit,#1F2B40)}
${F} .eg-ap-c{margin-top:10px;background:#fff;border-radius:18px;padding:12px 14px;display:flex;align-items:center;gap:12px}
${F} .eg-ap-c b{display:block;font:700 22px/1 LoginailTitre,Jost,sans-serif;color:var(--n9-nuit,#1F2B40);letter-spacing:-.03em}
${F} .eg-ap-c span{display:block;font:400 13px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin-top:3px}
${F} .eg-ap-i{width:36px;height:36px;border-radius:50%;background:var(--n9-ciel,#D7EAFA);display:grid;place-items:center;font:500 14px Jost,sans-serif;color:var(--n9-nuit,#1F2B40);flex:none}
${F} .eg-ap-b{display:flex;gap:8px;margin-top:10px}
${F} .eg-ap-b i{flex:1;height:34px;border-radius:17px;background:var(--n9-nuit,#1F2B40)}
${F} .eg-ap-b i+i{background:#fff}
${F} .v9sh-c:has([data-v-t="ciel"]){order:-1}
${F} .v9sh-pal [data-v-t]{background-image:none!important;color:transparent!important;border:0!important;width:48px!important;height:48px!important}
${F} .v9sh-c.on [data-v-t]{box-shadow:0 0 0 2.5px #fff,0 0 0 4px var(--n9-nuit,#1F2B40)!important}
${F} .v9sh-pal [data-v-t]>*,${F} .v9sh-pal [data-v-t]::before,${F} .v9sh-pal [data-v-t]::after{display:none!important}
/* 14/12 (vidéos : « choix = coche + contour, pas seulement une couleur ») : la couleur choisie a un contour ET une coche blanche au milieu */
${F} .v9sh-pal .v9sh-c.on [data-v-t]{position:relative!important}
${F} .v9sh-pal .v9sh-c.on [data-v-t]::after{content:""!important;display:block!important;position:absolute!important;inset:0!important;margin:auto!important;width:24px!important;height:24px!important;background:#fff!important;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat!important;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23000' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat!important;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.35))!important}
${F} .v9sh-pal [data-v-t="ciel"]{background-color:#7FB6E8!important}${F} .v9sh-pal [data-v-t="nuit"]{background-color:#1E2A55!important}${F} .v9sh-pal [data-v-t="lagon"]{background-color:#1D6F6C!important}${F} .v9sh-pal [data-v-t="sauge"]{background-color:#4F6E55!important}${F} .v9sh-pal [data-v-t="kaki"]{background-color:#5F5B3A!important}${F} .v9sh-pal [data-v-t="sable"]{background-color:#8F7A58!important}${F} .v9sh-pal [data-v-t="terracotta"]{background-color:#A4502F!important}${F} .v9sh-pal [data-v-t="mandarine"]{background-color:#D9601C!important}${F} .v9sh-pal [data-v-t="rouge"]{background-color:#C0202E!important}${F} .v9sh-pal [data-v-t="cerise"]{background-color:#A8173A!important}${F} .v9sh-pal [data-v-t="bordeaux"]{background-color:#7E2236!important}${F} .v9sh-pal [data-v-t="poudre"]{background-color:#B9707F!important}${F} .v9sh-pal [data-v-t="bonbon"]{background-color:#D64A8A!important}${F} .v9sh-pal [data-v-t="fuchsia"]{background-color:#B8185A!important}${F} .v9sh-pal [data-v-t="lilas"]{background-color:#9268B0!important}${F} .v9sh-pal [data-v-t="mauve"]{background-color:#8E6088!important}${F} .v9sh-pal [data-v-t="prune"]{background-color:#6A2A55!important}${F} .v9sh-pal [data-v-t="aubergine"]{background-color:#4B1F4A!important}${F} .v9sh-pal [data-v-t="taupe"]{background-color:#7A6A60!important}${F} .v9sh-pal [data-v-t="chocolat"]{background-color:#4A2A1E!important}${F} .v9sh-pal [data-v-t="pervenche"]{background-color:#5A6FC4!important}${F} .v9sh-pal [data-v-t="roi"]{background-color:#1F4FB8!important}${F} .v9sh-pal [data-v-t="turquoise"]{background-color:#0E8C93!important}${F} .v9sh-pal [data-v-t="menthe"]{background-color:#2E8B6A!important}${F} .v9sh-pal [data-v-t="sapin"]{background-color:#1F5A3D!important}${F} .v9sh-pal [data-v-t="moutarde"]{background-color:#A97B12!important}${F} .v9sh-pal [data-v-t="peche"]{background-color:#D0784E!important}${F} .v9sh-pal [data-v-t="corail"]{background-color:#C24A35!important}${F} .v9sh-pal [data-v-t="pistache"]{background-color:#6E8F2E!important}${F} .v9sh-pal [data-v-t="vieuxrose"]{background-color:#9C5A66!important}${F} .v9sh-pal [data-v-t="moka"]{background-color:#5E3B2E!important}${F} .v9sh-pal [data-v-t="graphite"]{background-color:#4A4E55!important}
${F} .v9sh-pal.v9sh-pal{display:flex!important;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;padding:16px 0 14px!important;gap:0!important}
${F} .v9sh-pal::-webkit-scrollbar{display:none}
${F} .eg-page{flex:0 0 100%;box-sizing:border-box;padding:0 6px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 2px;justify-items:center;align-content:start;scroll-snap-align:start;scroll-snap-stop:always}
${F} .eg-page .v9sh-c{min-width:0;max-width:100%}${F} .eg-page .v9sh-c span{display:block;text-align:center;line-height:1.15;font-size:12px!important;white-space:nowrap;letter-spacing:-.01em}
${F} .eg-points{display:flex;justify-content:center;align-items:center;margin:8px 0 0}
${F} .eg-points button{width:16px;height:24px;border:0;padding:0;background:none;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:width .3s cubic-bezier(.2,.8,.2,1)}
${F} .eg-points button::after{content:"";width:8px;height:8px;border-radius:4px;background:rgba(31,43,64,.2);transition:width .3s cubic-bezier(.2,.8,.2,1),background-color .3s}
${F} .eg-points button.on{width:32px}${F} .eg-points button.on::after{width:22px;background:var(--n9-nuit,#1F2B40)}
${F} .v9sh-c span{color:var(--n9-nuit,#1F2B40)!important;font-size:13px!important}
${F} .eg-ico-l{display:flex;align-items:center;gap:14px}
${F} .eg-ico-l p{margin:0;flex:1;font:inherit;color:inherit}
${F} .eg-ico{flex:none;width:48px;height:48px;border-radius:11px;box-shadow:0 2px 8px rgba(28,43,75,.14)}
${F} .eg-mots{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
${F} .eg-mots button{border:0;border-radius:16px;background:var(--n9-past,#E6F1FB);color:var(--n9-nuit,#1F2B40);font:400 14px Jost,sans-serif;padding:7px 12px;cursor:pointer}
${F} .fc .lien-t{text-decoration:none!important;color:var(--n9-gris,#6E7A8E)!important;font:400 15px Jost,sans-serif!important;display:block;margin:16px auto 0!important}
${F} .fc textarea#su-msg{padding:14px 16px!important;font:400 16px/1.45 Jost,sans-serif!important}
${F} .eg-astuce{font:400 14px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin:10px 4px 0}
${F} .v9sh-pal{background:#fff;border-radius:22px;padding:18px 8px 16px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)}
/* « Mon salon » : une seule carte blanche, le nom à gauche, la valeur à droite (maquette .form-l) */
${F} .fc.eg-salon .form{display:flex;flex-direction:column;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04);margin-top:0!important}
${F} .fc.eg-salon .form label{display:grid;grid-template-columns:112px 1fr;align-items:center;height:52px;box-sizing:border-box;padding:0 16px!important;margin:0!important;font:400 16px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important;position:relative}
${F} .fc.eg-salon .form label+label::before{content:"";position:absolute;top:0;left:16px;right:0;border-top:.5px solid rgba(31,43,64,.08)}
${F} .fc.eg-salon .form label:has(#s-v){order:3}${F} .fc.eg-salon .form label:has(#s-t){order:4}${F} .fc.eg-salon .form label:has(#s-g){order:5}
${F} .fc.eg-salon .form input{height:50px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;box-shadow:none!important;background:none!important;border-radius:0!important;font:400 16px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important}
${F} .fc.eg-salon>.vb-btn{margin-top:16px!important}
${F} .fc.eg-salon .form input::placeholder{color:var(--n9-gris,#6E7A8E)!important;opacity:.75!important}
/* « Mes horaires » : petites cases grises « de … à … » (maquette), les heures restent écrites « 9 h » (règle Loginail) */
${F} .fc :is(.cs-h[data-cs-j],.cs-p) .cs-hr{text-transform:lowercase;gap:10px!important}
${F} .fc :is(.cs-h[data-cs-j],.cs-p) .cs-hr :is(input,select){flex:0 0 92px!important;height:34px!important;line-height:34px!important;border-radius:10px!important;background:rgba(31,43,64,.06)!important;font:400 16px Jost,sans-serif!important}
`;
  /* l'écran déjà dessiné avant ce fichier : on le redessine une fois */
  try { if (S && (S.onglet === "si" || S.onglet === "re") && typeof rendu === "function") rendu(); } catch (x) {}
})();
