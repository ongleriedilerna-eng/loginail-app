/* 22/12 (Marie, retour de Lylian) — TANT QU'ELLE N'A PAS MIS SON SITE EN LIGNE : SON SITE, EN GRAND, PARTOUT.
   Marie : « quand j'appuie sur C'est enregistré, c'est nul. On n'a pas d'effet waouh, son site, il y est plus. Il y a juste Mettre mon site en ligne avec le
   petit Plus comme ça. Ça donne pas envie de cliquer […] dans Accueil, au lieu de mettre Ton site pour Noël […] il y ait son site […] faut qu'elle y pense […]
   Et quand je suis dans Mon site, quand il est payé, c'est bon. Mais quand il n'est pas payé, il faut qu'il y ait vraiment un moyen pour qu'elle voie son look,
   ou qu'elle voie tous les looks qu'il y a, et surtout qu'elle voie son site […] Le but, c'est quand même qu'elle finisse par acheter. »

   UNE SEULE IDÉE : son site ne quitte plus jamais l'écran. Le défilé des looks (D391, validé : « Oui, on garde ») continue, mais avec SON site dans chaque carte.
   1) « J'ai fini » dans Personnaliser → son site (le vrai, vivant) rétrécit et devient la grande carte du milieu ; tout l'écran prend la couleur de son look ;
      un reflet de vernis passe une fois ; « Regarde-moi ça. » ; « Mettre mon site en ligne » ; « Plus tard ».
   2) « Mon site » (brouillon) → la même carte, au même endroit ; à gauche et à droite, SON site dans les autres looks (sa photo, son nom) ; elle fait glisser.
      Sur son look : « Mettre mon site en ligne ». Sur un autre : « Essayer ce look » (la fenêtre qui existe déjà : son vrai site qui bouge, « Le mettre sur mon site »).
   0) (22/12 soir, Marie : « là tu l'habilles en cyber machin […] j'ai pas demandé ça ») « Choisir mon look », à la fin de la création → « Lequel te ressemble ? » : SON site dans
      chaque look, avec ou sans charms, ou tout simple. Celui qu'elle prend grandit jusqu'à remplir l'écran : c'est déjà Personnaliser.
   3) Accueil → « Mettre mon site en ligne » : son site en entier au milieu, SES charms qui flottent autour (22/12 soir, Marie : « le rectangle, il est pas bien dans le rectangle […]
      ce serait mieux […] mettre mon site en ligne, les trucs qui bougent un petit peu ») ; à la place de « Ton site pour Noël » (qui revient quand son site est en ligne).
   Dès que son site est en ligne : rien de tout ça, « Mon site » comme avant (D289, D340, D392).

   Change D340 (18/12, « La 1, la ligne ») SEULEMENT en brouillon : la ligne blanche « Mettre mon site en ligne [Plus] » devient un vrai bouton, à la taille de
   « Créer mon site » (pas le gros bouton de 66 px qu'elle avait trouvé « énorme »), sous son site.
   LES IMAGES : celles de « Choisir mon look » (choisir-look.js : le premier écran de SON site, figé, gardé dans le téléphone). En attendant une image : la couleur
   du look et son nom, jamais le salon d'une autre. LE GESTE : la rangée du défilé (site-defile.js), la même.
   Pas de vibration (jamais demandée ici). « Réduire les animations » : fondus, rien ne rétrécit, pas de reflet. */
(function () {
  "use strict";
  if (typeof VUES === "undefined" || !VUES.si || !window.__siteDefile || !window.__choisirLook) return;
  const DF = window.__siteDefile, CL = window.__choisirLook, doux = matchMedia("(prefers-reduced-motion: reduce)");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- la couleur de l'écran : le fond choisi dit de quel look il vient ---------- */
  const FOND = { "Rayures roses": "Gelée rose", "Nuages qui passent": "Tête dans les nuages", "Reflets disco": "Cyber disco", "Léopard rose": "Léopard rose", "Rayures citron": "Été au Brésil",
    "Nacre irisée": "Princesse nacrée", "Cœurs de verre": "Baladeur rose", "Marbrure holographique irisée scintillante": "Tropical holo", "Muguet et nœuds marine": "Piercings marine",
    "Boules disco sur velours": "Disco cerisier", "Coquillages et perles": "Sirène gothique", "Bisous rouges": "Saint-Valentin", "Dentelle noire": "Halloween", "Mer et soleil": "Été",
    "Printemps": "Printemps", "Tricot rouge et menthe": "Noël",
    /* 23/12 */ "Collage disco rétro, fleurs et chrome": "Miami", "Rubans chromés sur fond jaune beurre": "Citron chrome", "Satin bleu aux fleurs de perles": "Baddie bleue", "Fleurs crème sur bleu": "Sunny", "Satin rose aux fleurs de perles": "Zèbre fuchsia", "Vichy bleu et cœurs": "Vichy bleu", "Dentelle Chantilly sur satin bleu poudré": "Perles et strass", "Peinture bleue et jaune": "Rio", "Reflets holographiques aux papillons argentés": "Chrome glacé", "Étoiles chrome cobalt sur bleu glacé": "Après-ski", "Papillons et hibiscus en gelée brillante": "Vert acide", "Damier rose et chrome": "Damier rose", "Vichy rouge": "Cerise coquette", "Cerises sur léopard gris": "Rubis léopard", "Rubans fluides pourpres et magenta": "Orchidée", "Damier ondulé bleu et noir": "Strass et damier", "Chrome liquide": "Chrome noir", "Fourrure zébrée bleu nuit et bleu glacier": "Zèbre glacier", "Fourrure léopard lilas aux teintes prune": "Léopard lilas", "Cœurs chromés dans une brume lavande": "Cœurs chromés" };
  /* 1 = fond sombre (textes blancs) ; sinon le voile blanc qui laisse lire les textes (0 = aucun) */
  const SOMBRE = { "Cyber disco": 1, "Disco cerisier": 1, "Noël": 1, "Halloween": 1, "Damier rose": 1, "Orchidée": 1, "Strass et damier": 1, "Chrome noir": 1, "Zèbre glacier": 1, "Disco vinyle": 1, "Léopard lilas": 1 };
  const VOILE = { "Léopard rose": .5, "Princesse nacrée": .3, "Baladeur rose": .3, "Tropical holo": .45, "Piercings marine": .4, "Été": .35, "Miami": .95, "Rio": 1, "Cerise coquette": .6, "Cœurs chromés": .6, "Papillon holo": .55, "Zèbre fuchsia": .45, "Vert acide": .4, "Chrome glacé": .4, "Perles et strass": .35, "Citron chrome": .35, "Rubis léopard": .35, "Baddie bleue": .25, "Sunny": .25, "Fleurs de verre": .25 };
  const VIDE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  /* un fond choisi par elle (plus de 100) : sa couleur moyenne, lue sur son site (dans l'image figée, ou envoyée par Personnaliser à « J'ai fini ») et retenue ici */
  const KT = "loginail-teintes"; let TE = {}; try { TE = JSON.parse(localStorage.getItem(KT) || "{}") || {}; } catch (e) {}
  const RGB = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/g;
  const retiens = (fond, x) => { if (!fond || FOND[fond] || !x || typeof x.c !== "string") return false; const g = typeof x.g === "string" && /^(repeating-)?(linear|radial|conic)-gradient\([\w\s(),.%#-]+\)$/.test(x.g) ? x.g : "", l = [...(g || x.c).matchAll(RGB)].map(m => [+m[1], +m[2], +m[3]]); if (!l.length) return false;
    const c = [0, 1, 2].map(i => Math.round(l.reduce((a, k) => a + k[i], 0) / l.length)), n = { c, g }; if (JSON.stringify(TE[fond]) === JSON.stringify(n)) return false;
    delete TE[fond]; TE[fond] = n; const k = Object.keys(TE); if (k.length > 20) delete TE[k[0]]; try { localStorage.setItem(KT, JSON.stringify(TE)); } catch (e) {} return true; };
  const deLaCouleur = x => { const [r, g, b] = x.c, L = .3 * r + .59 * g + .11 * b, cl = x.c.map(v => Math.round(v + (255 - v) * .34)); return { n: "", s: L < 135 ? 1 : 0, v: L < 135 ? 0 : L < 200 ? .4 : .1, img: VIDE, css: `background:${x.g || `linear-gradient(170deg,rgb(${cl}),rgb(${x.c}))`}` }; };
  const teinte = (b, fond) => b ? { n: b, s: SOMBRE[b] || 0, v: VOILE[b] || 0, img: DF.img(b, true) } : TE[fond] ? deLaCouleur(TE[fond]) : { n: "", s: 0, v: 0, img: VIDE };
  const image = t => `<img src="${t.img}" alt="" draggable="false"${t.n ? "" : t.css ? ` style="${esc(t.css)}"` : ' class="sv-neutre"'}>`;

  /* ---------- où elle en est ---------- */
  const brouillonSeul = () => !!(typeof S === "object" && S && S.site && !S.site.en_ligne);
  /* 24/12 : elle s'est arrêtée au milieu des questions (premiere-ouverture.js) : ses réponses, et le look qu'elle regardait */
  const enCours = () => { try { return !S.site && window.__po && window.__po.cours ? window.__po.cours() : null; } catch (e) { return null; } };
  const plus = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  /* le prix vient d'Apple (LP_PRO), jamais écrit en dur ici */
  const prixTxt = () => { try { if (plus()) return "Il devient visible tout de suite."; return LP_PRO.essai() ? `7 jours gratuits, puis ${LP_PRO.prix()} par mois. Sans engagement.` : `${LP_PRO.prix()} par mois. Sans engagement.`; } catch (e) { return ""; } };
  const nomSalon = d => (d && d.nom) || (S.site && S.site.donnees && S.site.donnees.nom) || "Mon site";

  /* ---------- les cartes : son look d'abord, puis tout ce que « Choisir mon look » lui montre ---------- */
  const cartes = () => { const e = CL.etat(), d = e.d || {};
    const une = (k, cle, n, b, o, fond) => { const t = teinte(b, fond); return { k, fond, cle, n, s: t.s, v: t.v, t, c: k === "pret" ? DF.charms(b) : [], o }; };
    const L = [une("sur", "sur", e.nom || "Ton look", FOND[d.fond] || (d.fond ? "" : e.base) || "", { k: "sur" }, d.fond)];
    CL.liste(e).forEach(x => { if (x.k === "pret") L.push(une("pret", "pret:" + x.n, x.n, x.n, { k: "pret", n: x.n }));
      else { const g = e.looks.find(l => l.id === x.id), f = g && g.s && g.s.fond; L.push(une("moi", "moi:" + x.id, x.t || "Mon look", FOND[f] || (f ? "" : x.base) || "", { k: "moi", id: x.id }, f)); } });
    return L; };

  /* le bouton qui met en ligne : le chemin qui existe déjà (data-pro-ligne, pro.js) : « Mes horaires » d'abord s'il n'y en a pas, puis Loginail Plus ;
     déjà abonnée : la fenêtre qui le met en ligne */
  const lance = () => { const v = E.querySelector(".vue.on"); if (!v) return; const w = document.createElement("div"); w.hidden = true; w.innerHTML = "<i data-pro-ligne></i>"; v.appendChild(w); w.firstChild.click(); w.remove(); };

  /* ---------- pas encore d'image de son site dans ce look (elle met 1 à 2 s à se faire) ? le MODÈLE du look (looks-modeles.js), avec son nom et sa photo, tout de suite ----------
     22/12 (Marie, devant des cartes où il n'y avait que « Nails by Léa » sur des couleurs : « que directement elle puisse avoir toute la vision »).
     SON look à elle : seulement si c'est encore exactement un des looks prêts (sinon on montrerait un autre site que le sien) ; ses charms, seulement si elle n'y a pas touché. */
  const MO = window.__modele, DESS = ["fond", "police", "couleur", "entete"], tableL = () => (window.__lookTable && window.__lookTable.T) || {};
  const memeCh = (a, b) => (a || []).length === (b || []).length && (a || []).every((x, i) => x.n === b[i].n && Math.abs(x.x - b[i].x) < 2 && Math.abs(x.y - b[i].y) < 12);
  const modele = (l, br, o) => { if (!MO || !l) return ""; if (l.cle.startsWith("pret:")) return MO.html(l.n, br, o);
    let d = br; if (l.k === "moi") { const g = CL.etat().looks.find(x => "moi:" + x.id === l.cle); if (!g || !g.s) return ""; d = Object.assign({}, br, g.s); }
    if (DESS.every(k => !d[k])) return MO.html("nu", d, o);   /* 24/12 : pas encore de look : son site tout simple */
    const T = tableL(), n = Object.keys(T).find(x => DESS.every(k => (T[x][k] || "") === (d[k] || ""))); return n ? MO.html(n, d, { sans: !memeCh(d.stickers, T[n].stickers) }) : ""; };
  const poseModele = (ou, l, br, glisse) => { const w = ou.clientWidth, h = w && !ou._html ? modele(l, br) : ""; if (!h || ou._mo === h) return; ou._mo = h; ou.querySelectorAll(":scope>.mo").forEach(x => x.remove()); ou.insertAdjacentHTML("beforeend", glisse ? h.replace(/<img /g, '<img decoding="async" ') : h);   /* glisse : la rangée bouge peut-être, une image qui s'ouvre ne doit pas la retenir */
    const m = ou.lastElementChild; m.style.setProperty("--mo-z", (w / 393).toFixed(4)); ou.classList.add("sv-la"); MO.regle(m); };
  /* la table des looks (pour reconnaître le sien) arrive juste après : on repasse une fois */
  const avecTable = fn => { if (avecTable.vu || !window.__lookTable) return; avecTable.vu = 1; window.__lookTable().then(fn).catch(() => {}); };

  /* ---------- son image dans une carte : la nouvelle passe par-dessus l'ancienne, puis l'ancienne part ---------- */
  /* 25/12 : jamais pendant qu'elle fait glisser les photos (son geste était perdu, le look ne changeait pas) : on attend que la rangée soit posée, 8 secondes au plus */
  const redessine = (n = 0) => setTimeout(() => { const D = E.querySelector(".vue.on>.sv .sf-deck"); if (D && D.dataset.repos === "0" && n < 20) return redessine(n + 1); if (S.onglet === "si" || S.onglet === "acc") rendu(); }, 400);
  function pose(ou, html, L, fond) { const w = ou.clientWidth; if (!w || !html || ou._html === html) return; ou._html = html;
    const v = document.createElement("iframe"), vieux = [...ou.querySelectorAll(":scope>iframe,:scope>.mo")]; v.className = "sv-if"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.title = "Ton site"; v.setAttribute("sandbox", "allow-same-origin");
    v.style.transform = `scale(${(w / 393).toFixed(4)})`; if (L) v.style.height = L + "px";
    v.onload = () => { if (fond && !FOND[fond]) try { const t = v.contentDocument.querySelector(".f100 .tuile"), s = v.contentWindow.getComputedStyle(t); if (retiens(fond, { c: s.backgroundColor, g: /url\(/.test(s.backgroundImage) ? "" : s.backgroundImage })) redessine(); } catch (e) {}
      v.classList.add("vu"); ou.classList.add("sv-la"); setTimeout(() => vieux.forEach(x => x.remove()), 320); };
    v.srcdoc = html; ou.appendChild(v); }

  /* ==================== Mon site ==================== */
  const O1 = { sel: ".vue.on>.sv", looks: [], avance: false, sansBarre: true, ecart: .93, touche: false, ici: 0, deja: false, auto: 0, courant: null,
    devant(l, R) { const n = R.querySelector(".sf-nom span"), b = R.querySelector(".sv-go"), p = R.querySelector(".sv-prix"); n.innerHTML = esc(l.n) + (l.k === "sur" ? "<small>Sur ton site</small>" : ""); R.dataset.autre = l.k === "sur" ? "" : "1";
      const t = l.k === "sur" ? "Mettre mon site en ligne" : "Essayer ce look", q = l.k === "sur" ? prixTxt() : "Rien ne change tant que tu ne dis pas oui."; if (b.textContent !== t) b.textContent = t; if (p.textContent !== q) p.textContent = q; },
    va(R, l) { if (!l) return; if (l.k !== "sur") return CL.apercu(l.o); const vo = R.parentNode.querySelector(".v-apercu .vf-voir"); if (vo) vo.click(); },
    repos(R) { habille(R); CL.planifie(); } }, O = O1;
  /* quelles images fabriquer d'abord : celles qu'elle a sous les yeux (choisir-look.js) */
  window.__svRang = k => { const O = O1, i = O.looks.findIndex(l => l.cle === k), N = O.looks.length; if (i < 0) return 99; const d = Math.abs(i - O.ici); return Math.min(d, N - d); };
  /* son site dans les cartes proches (3 de chaque côté) ; les autres rendent leur place (le téléphone ne doit pas s'essouffler) */
  /* 25/12 (vidéo de Marie, appli iPhone : elle fait glisser les looks vite → cartes vides, puis écran blanc, le logo, l'Accueil) : « Lequel te ressemble ? » était trop lourd, l'iPhone coupait la page.
     Il y avait jusqu'à 9 cartes habillées, dont de vraies images de son site (une petite page chacune), ET son site entier, caché, qui les fabriquait. Ici, seulement les MODÈLES (looks-modeles.js :
     sa photo, son nom, aux mêmes mesures), pour la carte de devant et 2 de chaque côté (on n'en voit jamais plus), et dès qu'une carte approche, sans attendre que la rangée s'arrête. */
  function habilleCx(R, ici) { const C = R.querySelectorAll(".sf-c"), N = C.length;
    C.forEach((c, i) => { const e = Math.abs(i - ici), d = Math.min(e, N - e); if (d <= 2) return poseModele(c, OC.looks[i], OC.br, true); if (c._mo) { c._mo = ""; c.classList.remove("sv-la"); c.querySelectorAll(".mo").forEach(x => x.remove()); } }); }
  function habille(R) { const O = O1, C = [...R.querySelectorAll(".sf-c")], N = C.length;
    C.forEach((c, i) => { const d = Math.min(Math.abs(i - O.ici), N - Math.abs(i - O.ici)), l = O.looks[i]; if (!l) return;
      if (d > 4) { if (c._html || c._mo) { c._html = c._mo = ""; c.classList.remove("sv-la"); c.querySelectorAll("iframe,.mo").forEach(x => x.remove()); } return; }
      if (d <= 3) { const v = CL.image(l.cle); if (v) pose(c, v, 0, l.fond); else poseModele(c, l, CL.etat().d); } });
    avecTable(() => { const X = E.querySelector(O1.sel); if (X && O1.looks.length) habille(X); }); }

  const cle = (L, nom) => JSON.stringify([nom, L.map(l => [l.cle, l.n, l.t.n || l.t.css || ""])]);
  const hero = () => { const L = cartes(), nom = nomSalon(CL.etat().d);
    return `<section class="sv sf" data-cle="${esc(cle(L, nom))}" aria-label="Ton site"><div class="sf-amb" aria-hidden="true">${L.map(l => image(l.t)).join("")}<i class="sf-v1"></i><i class="sf-v2"></i></div>
      <h1 class="sv-h">${esc(nom)}</h1><p class="sv-p">Toi seule le vois pour l’instant.</p>
      <div class="sd-scene sf-scene"><div class="sf-deck" role="group" aria-label="Ton site dans chaque look, à faire glisser">${L.map((l, i) => `<div class="sf-c" data-i="${i}">${image(l.t)}<b class="sv-nom${l.s ? " s" : ""}">${esc(nom)}</b></div>`).join("")}
        <span class="sf-ch" data-k="0"></span><span class="sf-ch" data-k="1"></span><span class="sf-ch" data-k="2"></span><div class="sf-nom" aria-live="polite"><span></span></div></div></div>
      <div class="sv-bas"><button type="button" class="sv-go" data-sv="go">Mettre mon site en ligne</button><p class="sv-prix"></p></div></section>`; };

  const si0 = VUES.si;
  VUES.si = () => { const h = si0(); if (!brouillonSeul() || !h || h.indexOf("v-haut-si") < 0) return h;
    try { const t = document.createElement("template"); t.innerHTML = h; const f = t.content, haut = f.querySelector(".v-haut-si"); if (!haut) return h;
      f.querySelectorAll(".v9-photo").forEach(x => x.remove()); haut.classList.add("sv-cache"); haut.setAttribute("aria-hidden", "true"); haut.insertAdjacentHTML("beforebegin", hero()); return t.innerHTML;
    } catch (e) { console.error(e); return h; } };

  /* la hauteur : du haut de l'écran jusqu'à la barre du bas ; ce qui suit (Choisir mon look, Mes réservations…) commence juste dessous */
  function taille(R) { const v = R.closest(".vue"), nav = E.querySelector(":scope>nav.ong") || E.querySelector("nav.ong"); if (!v || !v.offsetWidth) return; const k = v.getBoundingClientRect().width / v.offsetWidth || 1, cs = getComputedStyle(v);
    const bas = nav ? (nav.getBoundingClientRect().top - v.getBoundingClientRect().top) / k : v.clientHeight - 90;
    R.style.margin = `-${cs.paddingTop} -${cs.paddingRight} 0 -${cs.paddingLeft}`; R.style.height = Math.max(440, Math.round(bas - 8)) + "px"; }
  /* 22/12 (Marie : « quand elle revient sur Mon site, faut qu'il y ait marqué encore Mettre mon site en ligne, faut qu'il y ait son site tout le temps ») : dès qu'elle change d'onglet
     et qu'elle revient, c'est SON site qui est devant. Tant qu'elle reste sur « Mon site » (elle essaie un look, elle ferme), le look qu'elle regardait ne bouge pas. */
  let der = "", partie = false;
  function monteSi() { if (S.onglet !== "si") partie = true; const R = E.querySelector('.vue.on[data-p="si"]>.sv'); if (!R) return; const revient = partie && S.onglet === "si"; if (revient) partie = false;
    if (R.querySelector(".sf-deck:not([data-ok])")) { if (revient) O.ici = 0; const L = cartes(), s = L[0].n + "|" + L[0].t.n; if (der && der !== s) O.ici = 0; der = s; if (O.ici >= L.length) O.ici = 0; O.looks = L; taille(R); DF.monte(O); habille(R); CL.planifie(); }
    else { if (revient && O.ici && O.saute) O.saute(0); const p = R.querySelector(".sv-prix"); if (p && !R.dataset.autre) { const q = prixTxt(); if (p.textContent !== q) p.textContent = q; } } }
  addEventListener("resize", () => { const R = E.querySelector('.vue.on[data-p="si"]>.sv'); if (R) { taille(R); R.querySelectorAll(".sf-c").forEach(c => { const f = c.querySelector("iframe"), m = c.querySelector(".mo"), z = (c.clientWidth / 393).toFixed(4); if (f) f.style.transform = `scale(${z})`; if (m) m.style.setProperty("--mo-z", z); }); } });

  /* ==================== l'Accueil ==================== */
  /* 24/12 : la même carte, avec « Finir mon site » : son nom et sa photo dans le look qu'elle regardait en répondant */
  const lookCours = c => MO && c.devant && MO.a(c.devant) ? c.devant : "nu";
  const carteCours = c => { const t = teinte(c.devant || "", ""), nom = nomSalon(c.b);
    return `<section class="sv-acc sv-nu${t.s ? " s" : ""}" data-cle="${esc(JSON.stringify(["cours", nom, c.devant, c.k]))}" aria-label="Ton site"><div class="sv-acc-f" aria-hidden="true">${image(t)}<i style="--voile:${t.v}"></i></div>
      <b class="sv-acc-h">Tes clientes ne le voient pas encore.</b><button type="button" class="sv-acc-x" data-sv="acc-x" aria-label="Cacher">×</button>
      <div class="sv-acc-sc"><button type="button" class="sv-acc-im" data-po="site-creer" aria-label="Finir ton site"><b class="sv-nom${t.s ? " s" : ""}">${esc(nom)}</b></button></div>
      <button type="button" class="sv-go" data-po="site-creer">Finir mon site</button></section>`; };
  /* 24/12 (D502, Marie : « un peu putaclic, en mode elle veut trop cliquer ») : la carte cache sa story, « N'appuie pas. », puis « Ta story est prête » (ta-story.js), aux mêmes moments. 25/12 : seulement si son site est créé, et plus tard (un vendredi, notre-pub.js) ; avant, cette carte simple */
  const carteAcc = () => { const co = enCours(), TS = window.__taStory; if (co) return carteCours(co); const ts = TS && TS.carte.brouillon(); if (ts) return ts; const e = CL.etat(), t = teinte(FOND[e.d.fond] || "", e.d.fond), nom = nomSalon(e.d);
    return `<section class="sv-acc${t.s ? " s" : ""} sv-attend-sur" data-cle="${esc(JSON.stringify([nom, e.d.fond || "", t.css || "", plus()]))}" aria-label="Ton site"><div class="sv-acc-f" aria-hidden="true">${image(t)}<i style="--voile:${t.v}"></i></div>
      <b class="sv-acc-h">Tes clientes ne le voient pas encore.</b><button type="button" class="sv-acc-x" data-sv="acc-x" aria-label="Cacher">×</button>
      <div class="sv-acc-sc"><button type="button" class="sv-acc-im" data-sv="monsite" aria-label="Voir ton site"><b class="sv-nom${t.s ? " s" : ""}">${esc(nom)}</b></button><span class="sv-acc-ch" aria-hidden="true"></span></div>
      <button type="button" class="sv-go" data-sv="go">Mettre mon site en ligne</button></section>`; };
  /* 22/12 (Marie : « ça me dérange pas que tu lui mettes tous les jours, mais il faut une petite croix en haut pour qu'elle puisse l'enlever »)
     24/12 (Marie : « une fois par jour […] à partir de 19 h », « le premier jour tu lui mets dès qu'elle arrive, et quand elle met la croix on lui met à 19 h ») :
     le premier jour, la carte est là dès qu'elle arrive ; après, seulement le soir (de 19 h à 5 h du matin). La croix la range jusqu'au prochain 19 h
     (croix touchée après 17 h : celui du lendemain, sinon elle reviendrait tout de suite). Rangé par compte : j = son premier jour, r = quand elle peut revenir. */
  const KX = "loginail-acc-site", SOIR = 19, NUIT = 5, jourX = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  let memX = null;   /* le téléphone refuse de garder quelque chose : au moins jusqu'à la fermeture de l'appli */
  const litX = u => { if (memX && memX.u === u) return memX; try { const v = localStorage.getItem(KX) || ""; if (v[0] === "{") { const o = JSON.parse(v); return o.u === u ? o : null; } if (v && v.split("|")[0] === u) return { u, j: "", r: 0 }; } catch (e) {} return null; };   /* « compte|jour » : ce que la croix gardait avant le 24/12 */
  const noteX = o => { memX = o; try { localStorage.setItem(KX, JSON.stringify(o)); } catch (e) {} };
  const montrable = () => { const u = S.user && S.user.id; if (!u || S.poFete || !(brouillonSeul() || enCours())) return false;   /* S.poFete : « Ton site est en ligne » est déjà là */
    try { if (window.__laSuite && window.__laSuite.quoi() === "tour") return false; } catch (e) {}   /* 24/12 (D502) : jamais deux grandes cartes ; « Tu veux un tour de l'appli ? » d'abord */ const n = new Date(), h = n.getHours(); let o = litX(u); if (!o) noteX(o = { u, j: jourX(n), r: 0 });
    if (jourSecret()) return o.s !== jourX(n);   /* 25/12 : « N'appuie pas. », toute la journée du vendredi ; sa croix la range jusqu'au lendemain */
    return +n >= o.r && (o.j === jourX(n) || h >= SOIR || h < NUIT); };
  const jourSecret = () => { try { return !!(brouillonSeul() && window.__notrePub && window.__notrePub.secret()); } catch (e) { return false; } };
  const range19 = () => { const n = new Date(), t = new Date(n.getFullYear(), n.getMonth(), n.getDate(), SOIR); if (t - n < 2 * 3600000) t.setDate(t.getDate() + 1); noteX({ u: S.user.id, j: "", r: +t }); };
  const enleve = c => { if (c.classList.contains("ts-secret")) noteX(Object.assign({ r: 0 }, litX(S.user.id), { u: S.user.id, s: jourX(new Date()) })); else range19(); const fin = () => { if (typeof rendu === "function") rendu(); if (c.isConnected) c.remove(); }; if (doux.matches || !c.animate) return fin();
    c.style.pointerEvents = "none"; const h = c.offsetHeight, s = getComputedStyle(c), a = c.animate([{ height: h + "px", opacity: 1, marginTop: s.marginTop, marginBottom: s.marginBottom, paddingTop: s.paddingTop, paddingBottom: s.paddingBottom }, { opacity: 0, offset: .45 }, { height: "0px", opacity: 0, marginTop: "0px", marginBottom: "0px", paddingTop: "0px", paddingBottom: "0px" }], { duration: 300, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" }); a.onfinish = fin; a.oncancel = fin; };
  const poseAcc = () => { if (!VUES.acc || poseAcc.fait) return; poseAcc.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); if (!montrable() || !h || h.indexOf("v-haut-acc") < 0) return h;
      try { const t = document.createElement("template"); t.innerHTML = h; const a = t.content.querySelector(".v-haut-acc"); if (!a) return h; a.insertAdjacentHTML("afterend", carteAcc()); return t.innerHTML; } catch (e) { console.error(e); return h; } };
    try { if (document.querySelector('#E .vue.on[data-p="acc"]') && (brouillonSeul() || enCours()) && typeof rendu === "function") rendu(); } catch (e) {} };
  /* 24/12 : posée APRÈS tous les autres (accueil-parties.js refait l'Accueil au DOMContentLoaded). Avant, sur un réseau un peu lent, elle se posait trop tôt et finissait tout en bas, sous « À faire ». */
  if (window.__dcl || document.readyState === "complete") setTimeout(poseAcc, 0); else document.addEventListener("DOMContentLoaded", () => setTimeout(poseAcc, 0));
  /* l'appli était restée ouverte : quand elle y revient, la carte est là (ou n'y est plus) selon l'heure ; jamais pendant qu'elle regarde l'Accueil, il sauterait */
  document.addEventListener("visibilitychange", () => { try { if (document.hidden || S.onglet !== "acc" || E.classList.contains("fe")) return; const v = E.querySelector('.vue.on[data-p="acc"]'); if (v && v.querySelector(".v-haut-acc") && !!v.querySelector(":scope>.sv-acc") !== montrable()) rendu(); } catch (e) { console.error(e); } });
  /* l'Accueil se redessine souvent : la carte reste dans la page si elle n'a pas changé (sinon son site clignoterait) */
  const gb0 = window.__gardeBloc;
  window.__gardeBloc = (v, h) => { try {
    if (v && v.dataset.p === "acc" && h) { const vieux = [...v.children].find(x => x.classList.contains("sv-acc")); if (vieux) { const t = document.createElement("template"); t.innerHTML = h; const neuf = [...t.content.children].find(x => x.classList.contains("sv-acc"));
      if (neuf && neuf.dataset.cle === vieux.dataset.cle) { const avant = [], apres = []; let vu = false; [...t.content.childNodes].forEach(n => { if (n === neuf) vu = true; else (vu ? apres : avant).push(n); });
        [...v.childNodes].forEach(n => { if (n !== vieux) n.remove(); }); vieux.before(...avant); vieux.after(...apres); return true; } } }
  } catch (e) { console.error(e); } return gb0 ? gb0(v, h) : false; };
  /* ses charms à elle, lus sur l'image de son site (toujours ceux qu'elle voit dessus) : les 5 plus grands, posés autour de la carte, qui flottent doucement.
     Pas de charms sur son site : rien autour, c'est son site qui flotte (rien n'est ajouté qu'elle n'a pas choisi). */
  const FLOTTE = [[10, 14, 74, -10, 5.2], [73, 4, 62, 12, 6.1], [76, 52, 78, 8, 5.6], [7, 60, 60, 9, 6.6], [27, 79, 46, -8, 4.8]];   /* gauche %, haut %, taille, penché, durée du flottement */
  const flottent = (c, D) => { const z = c.querySelector(".sv-acc-ch"), L = [], vus = new Set();
    [...D.querySelectorAll(".lgn-sticker")].forEach(x => { const i = x.tagName === "IMG" ? x : x.querySelector("img"); if (!i || !i.src || vus.has(i.src)) return; vus.add(i.src); const w = x.getBoundingClientRect().width; if (w) L.push([i.src, w]); });
    const S5 = L.sort((a, b) => b[1] - a[1]).slice(0, 5), cle = S5.map(x => x[0]).join("|"); c.classList.toggle("sv-nu", !S5.length); if (z._cle === cle) return; z._cle = cle;
    z.innerHTML = S5.map(([u], i) => { const [g, h, t, r, d] = FLOTTE[i]; return `<span style="left:${g}%;top:${h}%;width:${t}px;height:${t}px;--i:${i}"><img src="${esc(u)}" alt="" draggable="false" style="--r:${r}deg;--d:${d}s;--a:${(-i * 1.3).toFixed(1)}s"></span>`; }).join("");
    z.querySelectorAll("img").forEach(i => { i.onerror = () => i.parentNode.remove(); }); };
  function monteAcc() { const c = E.querySelector('.vue.on[data-p="acc"]>.sv-acc'); if (!c) return;
    if (c.classList.contains("ts-c")) { const quoi = localStorage.getItem("loginail-brouillon") || ""; if (c._demande !== quoi) { c._demande = quoi; CL.planifie(); } return; }   /* « Ta story » se dessine toute seule ; ici on demande seulement l'image de son site */
    const co = enCours();
    if (co) { const im = c.querySelector(".sv-acc-im"), w = im.clientWidth; if (!MO || !w || im._mo) return; im._mo = MO.html(lookCours(co), co.b); im.insertAdjacentHTML("beforeend", im._mo); const m = im.lastElementChild; m.style.setProperty("--mo-z", (w / 393).toFixed(4)); im.classList.add("sv-la"); MO.regle(m); return; }
    const im = c.querySelector(".sv-acc-im"), html = CL.image("sur"), quoi = localStorage.getItem("loginail-brouillon") || "";
    /* pas encore d'image, ou son site a changé depuis (sans repasser par « Mon site ») : choisir-look.js la refait, seulement s'il le faut (.sv-attend-sur) */
    if (c._demande !== quoi) { c._demande = quoi; CL.planifie(); } if (!html && !im._html && !im._mo) { poseModele(im, { cle: "sur", k: "sur" }, CL.etat().d); if (!im._mo) avecTable(monteAcc); } if (!html || im._html === html) return; pose(im, html, 770, CL.etat().d.fond); const f = im.lastElementChild; if (!f || f.tagName !== "IFRAME") return;
    const l0 = f.onload; f.onload = () => { try { flottent(c, f.contentDocument); } catch (e) {} l0(); }; }

  /* ==================== « Lequel te ressemble ? » : elle choisit son look, sur SON site ==================== */
  /* 22/12 soir. L'ordre : ceux que Marie a cités d'abord. Rien n'avance tout seul : c'est elle qui choisit. « Partir de zéro » : son site sans aucun look, elle le fait dans Personnaliser
     (Marie : « le Tout simple, tu me l'enlèves, et en bas : je pars de zéro […] pour pas que ça fasse 3 lignes »).
     « Sans charms » : le look garde son fond, ses couleurs et son écriture ; les charms s'effacent sous ses yeux (elle n'a pas à les enlever un par un après). */
  /* 23/12 : les 25 modèles acceptés par Marie d'abord, dans l'ordre du défilé ; la rangée tourne en rond, donc les 10 d'avant sont au milieu : des deux côtés, elle voit d'abord les nouveaux */
  const ORDRE = ["Miami", "Citron chrome", "Baddie bleue", "Zèbre fuchsia", "Vert acide", "Disco vinyle", "Chrome glacé", "Rio", "Baladeur rose", "Chrome noir", "Sunny", "Cerise coquette", "Papillon holo",
    "Sirène gothique", "Disco cerisier", "Princesse nacrée", "Piercings marine", "Cyber disco", "Gelée rose", "Léopard rose", "Tête dans les nuages", "Été au Brésil", "Tropical holo",
    "Damier rose", "Après-ski", "Léopard lilas", "Fleurs de verre", "Strass et damier", "Orchidée", "Perles et strass", "Rubis léopard", "Zèbre glacier", "Printemps", "Vichy bleu", "Cœurs chromés"];
  let avecCh = true;
  const OC = { sel: ".po-look>.sv-cx", looks: [], avance: false, sansBarre: true, ecart: .93, touche: false, ici: 0, deja: false, auto: 0, courant: null,
    devant(l, R) { R.querySelector(".sf-nom span").textContent = l.n; R.querySelector(".sv-go").textContent = "Je prends " + l.n; R.querySelector('[data-sv="cx-ch"]').disabled = !l.ch; },
    bouge: habilleCx,
    va(R) { R.querySelector('[data-sv="cx-ok"]').click(); }, repos() { if (OC.note) OC.note(OC.looks[OC.ici].n); } };
  /* o = { ecran (.po-look), br (son site, sans look), devant (le look qu'elle avait mis devant dans le défilé), retour, ferme, prend(nom, charms, couvre), note(nom) : la rangée s'est arrêtée sur ce look } */
  function prepare(br, devant) {   /* la liste des looks et celui de devant */
    const fe = CL.feteIci(), noms = ORDRE.slice(); if (fe) { const k = noms.indexOf(fe.n); if (k >= 0) noms.splice(k, 1); noms.splice(4, 0, fe.n); }
    OC.looks = noms.map(n => { const t = teinte(n); return { cle: "pret:" + n, n, s: t.s, v: t.v, t, c: DF.charms(n), ch: n !== "Léopard rose" }; }); OC.br = br;
    OC.ici = Math.max(0, noms.indexOf(devant)); if (MO) MO.avance(["nu"]); }
  /* pendant la création, sans se presser : les modèles des looks, en commençant par celui qu'elle a devant elle */
  const avance = devant => { if (!MO) return; const fe = CL.feteIci(), l = ORDRE.concat(fe ? fe.n : []), i = Math.max(0, l.indexOf(devant)), N = l.length, d = k => Math.min(Math.abs(k - i), N - Math.abs(k - i)); const P = l.map((n, k) => [n, d(k)]).sort((a, b) => a[1] - b[1]).slice(0, 11).map(x => x[0]); P.splice(1, 0, "nu"); MO.avance(P); };   /* 23/12 : 35 looks : les 11 plus proches d'avance, les autres quand elle s'en approche */
  /* 24/12 (vidéo de Marie, appli iPhone : « Partir de zéro » → écran blanc, le logo, puis l'Accueil) : Personnaliser se chargeait PAR-DESSUS les 36 cartes, leurs fonds et la page cachée
     qui fabrique les images ; trop lourd, l'iPhone coupait la page et l'appli repartait de zéro. Maintenant on rend d'abord tout ce qu'elle ne voit pas : il reste la carte de devant et ses deux voisines. */
  const allege = R => { const N = OC.looks.length; R.querySelectorAll(".sf-c").forEach((c, i) => { const d = Math.abs(i - OC.ici); if (Math.min(d, N - d) > 1) { c._html = c._mo = ""; c.textContent = ""; } }); R.querySelectorAll(".sf-amb img").forEach(x => { if (x.style.visibility !== "visible") x.remove(); }); };
  function choix(o) {
    prepare(o.br, o.devant); OC.note = o.note; OC.deja = false; OC.touche = false; avecCh = true;
    const nom = nomSalon(o.br);
    o.ecran.insertAdjacentHTML("beforeend", `<section class="sv sf sv-cx" aria-label="Choisis ton look"><div class="sf-amb" aria-hidden="true">${OC.looks.map(l => image(l.t)).join("")}<i class="sf-v1"></i><i class="sf-v2"></i></div>
      <div class="sv-cxt"><button type="button" class="cr-r" data-sv="cx-retour" aria-label="Retour">‹</button><button type="button" class="cr-x" data-sv="cx-x" aria-label="Fermer">×</button></div>
      <h1 class="sv-h">Lequel te ressemble ?</h1><p class="sv-p">Fais glisser. Tu pourras tout changer après.</p>
      <div class="sd-scene sf-scene"><div class="sf-deck" role="group" aria-label="Ton site dans chaque look, à faire glisser">${OC.looks.map((l, i) => `<div class="sf-c" data-i="${i}">${image(l.t)}<b class="sv-nom${l.s ? " s" : ""}">${esc(nom)}</b></div>`).join("")}
        <span class="sf-ch" data-k="0"></span><span class="sf-ch" data-k="1"></span><span class="sf-ch" data-k="2"></span><div class="sf-nom" aria-live="polite"><span></span></div></div></div>
      <div class="sv-bas"><button type="button" class="sv-charms" role="switch" aria-checked="true" data-sv="cx-ch">Charms<i aria-hidden="true"></i></button><button type="button" class="sv-go" data-sv="cx-ok">Je prends celui-là</button>
        <button type="button" class="sv-rien" data-sv="cx-zero">Partir de zéro</button></div></section>`);
    const R = o.ecran.querySelector(".sv-cx"); let pris = false;
    DF.monte(OC);
    R.addEventListener("click", async e => { const b = e.target.closest("[data-sv]"); if (!b) return; e.stopPropagation(); if (pris) return; const k = b.dataset.sv;
      if (k === "cx-retour") return o.retour(); if (k === "cx-x") return o.ferme();
      if (k === "cx-ch") { avecCh = !avecCh; b.setAttribute("aria-checked", avecCh); R.classList.toggle("sv-ss", !avecCh); return; }
      /* 24/12 (Marie : « ça me met un écran petit et après l'écran grand, au lieu que ça fasse exactement comme sur un site déjà prêt ») : « Partir de zéro » = le même mouvement,
         avec son site SANS look (son image est fabriquée en premier, choisir-look.js) ; avant : le petit site d'attente au milieu, puis Personnaliser en grand */
      const zero = k === "cx-zero"; if (!zero && k !== "cx-ok") return; pris = true; const l = zero ? { cle: "sur", n: "" } : OC.looks[OC.ici], n = l.n, ch = zero || avecCh, haut = { h: Math.ceil(R.offsetHeight / (R.offsetWidth / 393)), sans: !avecCh };
      const mo = zero ? MO ? MO.html("nu", o.br, haut) : "" : modele(l, o.br, haut);
      CL.arrete(); if (!mo) return o.prend(n, ch, null); allege(R);
      /* son site, à la vraie taille, posé exactement sur la carte ; il grandit et remplit l'écran. Personnaliser arrive dessous et prend la place, au même endroit */
      const c = R.querySelector(`.sf-c[data-i="${OC.ici}"]`), rR = R.getBoundingClientRect(), z = rR.width / R.offsetWidth || 1, r = c.getBoundingClientRect(), W = R.offsetWidth, H = R.offsetHeight, k0 = r.width / z / W;
      const G = document.createElement("div"); G.className = "sv-grand" + (zero ? " sv-zero" : ""); if (zero) R.classList.add("sv-pzero"); G.setAttribute("aria-hidden", "true");
      G.innerHTML = mo; G.firstElementChild.style.setProperty("--mo-z", (W / 393).toFixed(4)); G.insertAdjacentHTML("beforeend", '<span class="sv-outils" role="status">Je prépare tes outils…</span>');
      const bas = Math.max(0, H - r.height / z / k0), depart = `translate(${((r.left - rR.left) / z).toFixed(1)}px,${((r.top - rR.top) / z).toFixed(1)}px) scale(${k0.toFixed(4)})`; G.style.transform = depart; G.style.clipPath = `inset(0 0 ${bas.toFixed(0)}px 0 round ${(W * .11).toFixed(0)}px)`;
      R.appendChild(G); MO.regle(G.firstElementChild); await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.classList.add("sv-la"); R.classList.add("sv-parti"); G.offsetWidth; G.style.transform = "none"; G.style.clipPath = "inset(0 0 0 0 round 0px)"; setTimeout(() => G.classList.add("sv-attente"), 1500);
      /* son site couvre tout l'écran : les cartes et les fonds, dessous, s'en vont ; Personnaliser ne se charge qu'après (crPrend attend _pose) */
      R._pose = new Promise(ok => setTimeout(() => { R.querySelectorAll(".sf-amb,.sd-scene").forEach(x => x.remove()); setTimeout(ok, 60); }, 660));
      o.prend(n, ch, R); }); }

  /* ==================== « J'ai fini » : son site devient la carte ==================== */
  /* o = { ecran (.po-prep), br (son site), range (une promesse : on range son site), fini (affiche « Mon site ») } */
  async function moment(o) {
    const P = o.ecran, pont = P.querySelector(".po-pont"), f = pont.querySelector("iframe"), t = (retiens(o.br.fond, o.teinte), teinte(FOND[o.br.fond] || "", o.br.fond));
    E.classList.add("sv-moment"); P.classList.add("sv-pose"); P.insertAdjacentHTML("afterbegin", `<section class="sv sf sv-mo sv-attend-sur${t.s ? " sf-sombre" : ""}" style="--voile:${t.v}"><div class="sf-amb" aria-hidden="true">${image(t)}<i class="sf-v1"></i><i class="sf-v2"></i></div>
      <h1 class="sv-h">Regarde-moi ça.</h1><p class="sv-p">Ton site est prêt. Toi seule le vois pour l’instant.</p>
      <div class="sd-scene sf-scene"><div class="sf-deck"><div class="sf-c sv-cible"></div></div></div>
      <div class="sv-bas"><button type="button" class="sv-go" data-sv="mo-go">Mettre mon site en ligne</button><p class="sv-prix">${esc(prixTxt())}</p><button type="button" class="sv-tard" data-sv="mo-tard">Plus tard</button></div></section>`);
    const M = P.querySelector(".sv-mo"), cible = M.querySelector(".sv-cible"), rc = cible.getBoundingClientRect(), rp = pont.getBoundingClientRect(), z = rp.width / pont.offsetWidth || 1;
    const W = pont.offsetWidth, k = rc.width / rp.width, x = (rc.left - rp.left) / z, y = (rc.top - rp.top) / z, hc = rc.height / z / k;
    f.style.height = Math.ceil(Math.max(pont.offsetHeight, hc)) + "px"; f.style.pointerEvents = "none"; pont.classList.add("sv-pont"); pont.style.height = hc.toFixed(1) + "px"; pont.style.borderRadius = (W * .11).toFixed(1) + "px"; pont.style.setProperty("--bord", (3 / k).toFixed(1) + "px");
    M.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => { M.classList.add("sv-la"); pont.classList.add("sv-la"); pont.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(4)})`; }));
    if (!doux.matches) { const r = document.createElement("i"); r.className = "sv-reflet"; pont.appendChild(r); }
    /* son site a changé dans Personnaliser : l'image d'avant ne ressort pas dans « Mon site » ni sur l'Accueil ; la vraie se fabrique derrière, le modèle de son look attend à sa place */
    if (o.image) o.image().then(k => { if (k === null) return; CL.surSite(""); }).catch(() => {});
    let erreur = null; const range = o.range().catch(e => { erreur = e || 1; }); setTimeout(() => range.then(() => CL.planifie()), 1500);
    const choix = await new Promise(ok => M.addEventListener("click", e => { const b = e.target.closest("[data-sv]"); if (!b) return; e.stopPropagation(); ok(b.dataset.sv); }));
    const b = M.querySelector(`[data-sv="${choix}"]`); M.classList.add("sv-prend"); const at = setTimeout(() => { b.textContent = "Un instant…"; }, 250); await range; clearTimeout(at); E.classList.remove("sv-moment");
    if (erreur) return o.fini(erreur);
    O.deja = true; O.ici = 0; o.fini(); if (choix === "mo-go") setTimeout(lance, 60);
  }

  /* ---------- branchements ---------- */
  E.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-sv]"); if (!b) return; const k = b.dataset.sv;
    if (k === "go") { const R = b.closest(".sv"); if (R && R.dataset.autre) return CL.apercu(O.looks[O.ici].o); return lance(); }
    if (k === "acc-x") { e.stopPropagation(); return enleve(b.closest(".sv-acc")); }
    if (k === "monsite") { O.ici = 0; const n = E.querySelector('nav.ong [data-go="si"]'); if (n) n.click(); } });
  const maj = () => { monteSi(); monteAcc(); };
  new MutationObserver(maj).observe(E, { childList: true, subtree: true });
  document.addEventListener("lgn-look-image", () => { const R = E.querySelector('.vue.on[data-p="si"]>.sv'); if (R) habille(R); monteAcc(); });
  window.__siteMoi = { moment, choix, avance, lance };

  /* ---------- les styles ---------- */
  const st = document.createElement("style");
  st.textContent = `
html #E .sv{position:relative;box-sizing:border-box;display:flex;flex-direction:column;align-items:stretch;padding:calc(env(safe-area-inset-top,0px) + 62px) 0 0;color:#1C2B4B;text-align:center;border-radius:0 0 40px 40px;overflow:hidden;background:#EEF2F7;isolation:isolate}
html #E .sv[hidden]{display:none}
html #E .vue[data-p="si"]>.sv-cache{display:none!important}
html #E .sv .sv-neutre,html #E .sv-acc .sv-neutre{background:linear-gradient(170deg,var(--n9-ciel,#D9E7F5),#fff)}
html #E .sv .sv-h{margin:0;padding:0 20px;font:700 30px/1.06 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:#1C2B4B;-webkit-text-fill-color:currentColor;text-wrap:balance;transition:color .35s ease}
html #E .sv .sv-p{margin:8px 0 0;padding:0 24px;font:400 14.5px/1.3 Jost,sans-serif;color:#2C3A57;transition:color .35s ease}
html #E .sv .sd-scene{flex:1;min-height:0;margin:14px 0 0;width:100%}
html #E .sv .sf-deck{padding:0}
html #E .sv .sf-c{aspect-ratio:393/770;top:calc(50% - 24px);height:calc(100% - 60px)}
html #E .sv .sf-c img{object-fit:cover}
/* son site dans la carte : figé, à sa vraie taille puis réduit ; dessous, la couleur du look et son nom en attendant */
html #E .sv-if{position:absolute;left:0;top:0;width:393px;height:770px;border:0;transform-origin:0 0;opacity:0;transition:opacity .28s ease;pointer-events:none}
html #E .sv-if.vu{opacity:1}
/* une vitre par-dessus : sinon c'est l'image (une petite page) qui reçoit le doigt au moteur Safari, même avec pointer-events:none, et la rangée ne glisse plus */
html #E .sv .sf-c::after,html #E .sv-acc-im::after{content:"";position:absolute;inset:0;z-index:4}
html #E .sv-nom{position:absolute;left:10px;right:10px;top:44%;font:700 21px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:#1C2B4B;text-align:center;text-wrap:balance;transition:opacity .28s ease}
html #E .sv-nom.s{color:#fff}
html #E .sv-la>.sv-nom{opacity:0}
html #E .sv .sf-nom{height:44px}
html #E .sv .sf-nom small{display:block;font:400 13px/18px Jost,sans-serif;letter-spacing:0;opacity:.8}
html #E .sv .sv-bas{flex:none;position:relative;padding:12px 18px 18px}
html #E#E .sv-go{display:block;width:100%;height:54px;border:0;border-radius:27px;background:var(--v-acc,#2F4C7A);color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:0 14px 28px -14px rgba(20,24,50,.55);transition:background-color .35s ease,color .35s ease,transform .12s cubic-bezier(.23,1,.32,1)}
html #E#E .sv-go:active{transform:scale(.97)}
html #E#E .sv.sf-sombre .sv-go,html #E#E .sv-acc.s .sv-go{background:#fff;color:#1C2B4B}
html #E .sv .sv-prix{margin:9px 0 0;min-height:18px;font:400 14px/18px Jost,sans-serif;color:#2C3A57;transition:color .35s ease}
html #E .sv.sf-sombre .sv-h{color:#fff}
html #E .sv.sf-sombre :is(.sv-p,.sv-prix,.sv-tard){color:rgba(255,255,255,.92)}
html #E .sv+.sv-cache+*{margin-top:0}
/* ---- le moment (après « J'ai fini ») ---- */
html #E.sv-moment>.toast{display:none!important}
html #E .po-prep.sv-pose{background:#EEF2F7}
html #E .sv-mo{position:absolute;inset:0;z-index:0;border-radius:0;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 8px)}
html #E .sv-mo .sf-deck{opacity:1}
html #E .sv-mo .sf-amb img{opacity:1!important;visibility:visible!important}
html #E .sv-mo .sf-c.sv-cible{visibility:hidden;top:calc(50% - 4px);height:calc(100% - 20px);transform:translate(-50%,-50%)}
html #E .sv-mo .sv-tard{display:block;width:100%;height:44px;margin-top:4px;border:0;background:none;font:500 16px Jost,sans-serif;color:#2C3A57;cursor:pointer;-webkit-tap-highlight-color:transparent}
html #E .sv-mo .sv-tard:active{opacity:.6}
html #E .sv-mo :is(.sv-h,.sv-p,.sv-bas){opacity:0;transform:translateY(10px);transition:opacity .4s ease,transform .5s cubic-bezier(.23,1,.32,1)}
html #E .sv-mo.sv-la :is(.sv-h,.sv-p,.sv-bas){opacity:1;transform:none}
html #E .sv-mo.sv-la .sv-h{transition-delay:.34s}html #E .sv-mo.sv-la .sv-p{transition-delay:.42s}html #E .sv-mo.sv-la .sv-bas{transition-delay:.52s}
html #E .sv-mo.sv-prend .sv-bas{pointer-events:none}
html #E .po-pont.sv-pont{inset:0 auto auto 0;width:100%;overflow:hidden;transform-origin:0 0;z-index:1;box-shadow:0 0 0 var(--bord,5px) rgba(255,255,255,.95),0 60px 90px -50px rgba(16,20,48,.6);will-change:transform;transition:transform .72s cubic-bezier(.32,.72,0,1)}
/* le reflet de vernis : une seule fois, quand la carte est posée */
html #E .sv-reflet{position:absolute;top:-10%;bottom:-10%;left:0;width:55%;z-index:3;pointer-events:none;background:linear-gradient(100deg,transparent,rgba(255,255,255,.1) 30%,rgba(255,255,255,.62) 50%,rgba(255,255,255,.1) 70%,transparent);transform:translateX(-240%) skewX(-14deg);animation:svReflet 1s cubic-bezier(.45,.05,.3,1) .74s 1 both}
@keyframes svReflet{to{transform:translateX(320%) skewX(-14deg)}}
/* ---- « Lequel te ressemble ? » ---- */
html #E .po-look{padding:0;background:#EEF2F7;overflow:hidden}
html #E .sv-cx{position:absolute;inset:0;border-radius:0;padding:calc(env(safe-area-inset-top,0px) + 12px) 0 env(safe-area-inset-bottom,0px)}
html #E .sv-cx.cr-attend{display:flex;gap:0;padding:calc(env(safe-area-inset-top,0px) + 12px) 0 env(safe-area-inset-bottom,0px);align-items:stretch;justify-content:flex-start;background:none}
html #E .sv-cxt{position:relative;z-index:6;display:flex;justify-content:space-between;padding:0 18px;height:40px;margin-bottom:6px}
html #E .sv-cx .sv-bas{padding-top:8px}html #E#E .sv-cx:not(.sf-sombre) .sv-go{background:#2F4C7A}   /* 24/12 : comme « Suivant » juste avant, pas la couleur de l'appli */
/* 24/12 (Marie : « avec les charms et partir de zéro, on le voit pas assez », puis « sur l'iPhone, il y a un rond noir », puis « La 2 ») : « Partir de zéro » = un grand bouton, de la taille de « Je prends… » ;
   les charms = un interrupteur sur la ligne du nom du look (nom à gauche, charms à droite). Jamais tout en haut, près du rond noir. Look sans charms : il s'efface, rien ne bouge. */
html #E .sv-cx .sf-nom{padding-left:22px;text-align:left;line-height:36px}
html #E .sv-charms{--sw-ici:#2F4C7A;position:absolute;right:18px;top:-44px;z-index:5;display:flex;align-items:center;gap:9px;height:36px;margin:0;padding:0 5px 0 15px;border:0;border-radius:18px;background:rgba(255,255,255,.72);font:500 15px Jost,sans-serif;color:#1C2B4B;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out,opacity .2s ease,background-color .35s ease,color .35s ease}
html #E .sv-charms::after{content:"";position:absolute;inset:-4px 0}html #E :is(.sv-charms,.sv-rien):active{transform:scale(.97)}html #E .sv-charms:disabled{opacity:0;pointer-events:none}
html #E .sv-charms i{position:relative;width:44px;height:26px;border-radius:13px;background:#C3CAD6;transition:background-color .25s ease}
html #E .sv-charms i::after{content:"";position:absolute;left:2px;top:2px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(20,24,50,.25);transition:transform .28s cubic-bezier(.32,.72,0,1),background-color .35s ease}
html #E .sv-charms[aria-checked="true"] i{background:var(--v-acc,#2F4C7A)}html #E .sv-charms[aria-checked="true"] i::after{transform:translateX(18px)}
/* 24/12 (Marie : « parfois c'est pas bleu foncé, c'est bleu clair ») : le même interrupteur bleu foncé partout ; sur un look foncé, seule sa pastille devient plus blanche */
html #E .sv.sf-sombre .sv-charms{background:rgba(255,255,255,.92)}
html #E#E .sv-rien{display:block;width:100%;height:54px;margin:10px 0 0;padding:0;border:0;border-radius:27px;background:#fff;box-shadow:0 14px 28px -14px rgba(20,24,50,.4);font:500 17px Jost,sans-serif;color:#1C2B4B;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s cubic-bezier(.23,1,.32,1),background-color .35s ease,color .35s ease}
html #E#E .sv.sf-sombre .sv-rien{background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.85);color:#fff}
@media (max-width:360px){html #E .sv-cx .sf-nom{padding-left:18px;font-size:13.2px}html #E .sv-charms{right:16px;gap:7px;padding-left:12px;font-size:14px}}
@media (max-height:720px){html #E#E .sv-rien{height:50px}}@media (max-height:620px){html #E#E .sv-cx .sv-go,html #E#E .sv-rien{height:46px}html #E#E .sv-rien{margin-top:8px}}
@media (prefers-reduced-motion:reduce){html #E .sv-charms i::after{transition:none}}
html #E .sv-acc-x{position:absolute;right:6px;top:6px;z-index:5;width:44px;height:44px;border:0;padding:0;background:none;font:400 21px/1 Jost,sans-serif;color:#1C2B4B;cursor:pointer;-webkit-tap-highlight-color:transparent}
html #E .sv-acc-x::before{content:"";position:absolute;inset:7px;z-index:-1;border-radius:50%;background:rgba(255,255,255,.62);transition:transform .12s ease-out}html #E .sv-acc-x:active::before{transform:scale(.92)}
html #E .sv-acc.s .sv-acc-x{color:#fff}html #E .sv-acc.s .sv-acc-x::before{background:rgba(255,255,255,.22)}
html #E .sv-ss .sf-ch,html #E .sv-ss .mo>.mo-ch{opacity:0!important}
html #E .sv-grand{position:absolute;left:0;top:0;width:100%;height:100%;z-index:20;transform-origin:0 0;overflow:hidden;opacity:0;will-change:transform}
html #E .sv-grand.sv-la{opacity:1;transition:transform .62s cubic-bezier(.32,.72,0,1),clip-path .62s cubic-bezier(.32,.72,0,1)}
/* « Partir de zéro » : le look de la carte s'efface sous son site sans look, pendant qu'il grandit */
html #E .sv-grand.sv-zero.sv-la{transition:transform .62s cubic-bezier(.32,.72,0,1),clip-path .62s cubic-bezier(.32,.72,0,1),opacity .18s ease}
html #E .sv-cx.sv-pzero .sf-ch{opacity:0!important;transition:opacity .15s ease!important}
html #E .sv-grand iframe{display:block;border:0;transform-origin:0 0;pointer-events:none}
html #E .sv-outils{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 26px);transform:translate(-50%,8px);padding:11px 20px;border-radius:99px;background:rgba(255,255,255,.95);box-shadow:0 10px 26px -10px rgba(16,20,48,.45);font:500 15px/1.2 Jost,sans-serif;color:#1C2B4B;white-space:nowrap;opacity:0;transition:opacity .3s ease,transform .3s cubic-bezier(.23,1,.32,1)}
html #E .sv-attente .sv-outils{opacity:1;transform:translate(-50%,0)}
html #E .sv-cx.sv-parti :is(.sv-cxt,.sv-h,.sv-p,.sv-bas){opacity:0;pointer-events:none;transition:opacity .2s ease}
/* ---- l'Accueil ---- */
html #E .sv-acc{position:relative;margin:14px 0 6px;padding:16px 14px 14px;border-radius:28px;overflow:hidden;isolation:isolate;box-shadow:0 18px 34px -26px rgba(28,43,75,.6);text-align:center}
html #E .sv-acc-f{position:absolute;inset:0;z-index:-1}html #E .sv-acc-f img{width:100%;height:100%;object-fit:cover;display:block}
html #E .sv-acc-f i{position:absolute;inset:0;background:rgba(255,255,255,calc(.1 + var(--voile,0)*.7))}html #E .sv-acc.s .sv-acc-f i{background:rgba(14,10,34,.18)}
html #E .sv-acc-h{display:block;padding:0 34px;font:700 17px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:#1C2B4B;text-wrap:balance}
html #E .sv-acc.s .sv-acc-h{color:#fff}
/* son site, en entier, au milieu : la même carte que dans « Mon site », en petit */
html #E .sv-acc-sc{position:relative;height:194px;margin:12px 0 14px}
html #E .sv-acc-im{position:absolute;left:50%;top:0;height:100%;aspect-ratio:393/770;margin:0;padding:0;border:0;border-radius:11%/5.6%;transform:translateX(-50%);background:none;overflow:hidden;box-shadow:0 0 0 2.5px rgba(255,255,255,.95),0 20px 30px -18px rgba(16,20,48,.6);cursor:pointer;-webkit-tap-highlight-color:transparent}
html #E .sv-acc-im .sv-nom{font-size:15px}
html #E .sv-acc-ch{position:absolute;inset:0;max-width:360px;margin:0 auto;pointer-events:none}
html #E .sv-acc-ch>span{position:absolute;animation:svPose .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*60ms) backwards}
html #E .sv-acc-ch img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(16,20,48,.22));transform:rotate(var(--r));animation:svFlotte var(--d) ease-in-out var(--a) infinite alternate}
html #E .sv-acc.sv-nu .sv-acc-im{animation:svBerce 5.5s ease-in-out infinite alternate}
@keyframes svPose{from{opacity:0;transform:scale(.8)}}
@keyframes svFlotte{from{transform:translateY(5px) rotate(calc(var(--r) - 4deg))}to{transform:translateY(-7px) rotate(calc(var(--r) + 5deg))}}
@keyframes svBerce{from{transform:translateX(-50%) translateY(2px)}to{transform:translateX(-50%) translateY(-4px)}}
@media (prefers-reduced-motion:reduce){html #E .sv-acc-ch>span,html #E .sv-acc-ch img,html #E .sv-acc.sv-nu .sv-acc-im{animation:none}}
@media (max-height:620px){html #E .sv-acc-sc{height:176px;margin:12px 0 14px}}
html #E#E .sv-acc .sv-go{height:48px;border-radius:24px}
@media (max-width:385px){html #E .sv .sv-prix{font-size:13.2px;letter-spacing:-.01em}}
@media (max-width:360px){html #E .sv .sv-prix{min-height:36px}}   /* petit iPhone : le prix sur 2 lignes, la même place pour tous les looks (sinon la carte change de taille) */
@media (max-height:720px){html #E .sv{padding-top:calc(env(safe-area-inset-top,0px) + 30px)}html #E .sv .sv-h{font-size:27px}html #E .sv .sd-scene{margin-top:10px}html #E .sv .sv-bas{padding:10px 16px 14px}html #E#E .sv-go{height:50px}}
@media (max-height:620px){html #E .sv-cxt{margin-bottom:-34px}html #E .sv{padding-top:calc(env(safe-area-inset-top,0px) + 18px)}html #E .sv .sv-h{font-size:24px}html #E .sv .sv-p{margin-top:4px;font-size:13.5px}html #E .sv .sv-prix{font-size:13px;margin-top:6px}html #E .sv-mo .sv-tard{height:38px;margin-top:0}}
@media (prefers-reduced-motion:reduce){html #E .po-pont.sv-pont,html #E .sv-grand.sv-la,html #E .sv-grand.sv-zero.sv-la{transition:none}html #E .sv-mo :is(.sv-h,.sv-p,.sv-bas){transform:none;transition:opacity .25s ease!important;transition-delay:0s!important}html #E#E .sv-go{transition:none}}
`;
  document.head.appendChild(st);
  maj();
})();
