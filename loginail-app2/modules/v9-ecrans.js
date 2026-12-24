/* ===== 04/12 (D210, Marie : « Réglages, on avait pris celle de la maquette v9 donc on a un souci » ; « pour Mon site aussi je préfère la v9 ») =====
   Réglages et Mon site sont REDESSINÉS comme la maquette site/idees/apple-2027-0312 (téléphone « Version 9 ») : des lignes simples,
   groupées comme dans la maquette. Rien n'est enlevé : chaque ligne garde les data-… de la ligne d'avant (mêmes clics, mêmes écrans) ;
   ce qui était posé en grand dans la page (couleurs, carte de fidélité, avis Google) s'ouvre maintenant dans une fenêtre qui monte du bas.
   Chargé APRÈS v9.js. */
(function () {
  if (!document.documentElement.classList.contains("v9")) return;
  const P = {"palette": "<path d=\"M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1-2 0-3s2.5 0 4-1 3-3 3-5c0-4-4-7-9-7z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"11\" cy=\"7.5\" r=\"1\"/><circle cx=\"15.5\" cy=\"8.5\" r=\"1\"/>", "fond": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"4\"/><path d=\"M3 9h18\"/>", "salon": "<path d=\"M3 10l9-6 9 6M5 9v11h14V9M10 20v-6h4v6\"/>", "liste": "<path d=\"M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01\"/>", "horloge": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>", "agenda": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>", "message": "<path d=\"M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z\"/>", "euro": "<path d=\"M17 6.5A7 7 0 1 0 17 17.5M4 10h9M4 14h9\"/>", "gateau": "<path d=\"M4 21h16M5 21v-7h14v7M8 14v-3M12 14v-3M16 14v-3M8 8V7M12 8V6M16 8V7\"/>", "cadeau": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zM12 8s2-5 4.5-3.5S15 8 12 8z\"/>", "carte": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"3\"/><path d=\"M2.5 10h19M6 15h4\"/>", "etoile": "<path d=\"M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16.2 6.6 19.2l1.3-6-4.5-4 6-.6z\"/>", "bilan": "<path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/>", "caisse": "<rect x=\"3\" y=\"6\" width=\"18\" height=\"13\" rx=\"2.5\"/><circle cx=\"12\" cy=\"12.5\" r=\"2.5\"/><path d=\"M6 9.5h.01M18 15.5h.01\"/>", "relance": "<path d=\"M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4\"/>", "urssaf": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 10h18M8 3v4M16 3v4M12 13v3M12 18.5h.01\"/>", "import": "<path d=\"M7.5 8H6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3h-1.5\"/><path d=\"M12 2.5v12M8 10.5l4 4 4-4\"/>", "dl": "<path d=\"M12 3v12M7 10l5 5 5-5M4 21h16\"/>", "poubelle": "<path d=\"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14\"/>", "bulle": "<path d=\"M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 8h.01\"/>", "cadenas": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>", "photo": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><circle cx=\"9\" cy=\"10\" r=\"2\"/><path d=\"M21 16l-5-5-9 9\"/>", "coeur": "<path d=\"M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z\"/>", "lieu": "<path d=\"M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z\"/><circle cx=\"12\" cy=\"10\" r=\"2.5\"/>", "lien": "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", "balance": "<path d=\"M12 4v16M7 20h10M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z\"/>"};
  P.annul = '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9.5 13.5l5 5M14.5 13.5l-5 5"/>';   /* 09/12 soir : la ligne « Annulation gratuite » des Réglages */
  P.ecran = '<rect x="6" y="2.5" width="12" height="19" rx="3"/><rect x="9.5" y="11" width="5" height="4" rx="1"/><path d="M10.5 11V9.7a1.5 1.5 0 0 1 3 0V11"/>';   /* 23/12 : un téléphone et son cadenas */
  P.nom = '<path d="M5 7V5h14v2M12 5v14M9 19h6"/>';   /* 23/12 (D446) : « Nom du salon » */
  P.insta = '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><path d="M16.5 7.5h.01"/>';
  P.cloche = '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>';   /* 04/12 (R-14) */
  P.tour = '<circle cx="12" cy="12" r="8.5"/><path d="M15.4 8.6l-1.9 4.9-4.9 1.9 1.9-4.9z"/>';   /* 23/12 : une boussole, « Revoir le tour de l’appli » */
  const ico = (n, t) => `<svg width="${t || 18}" height="${t || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg>`;
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const dom = h => { const t = document.createElement("template"); t.innerHTML = h; return t.content; };
  const txt = el => el ? el.textContent.replace(/\s+/g, " ").trim() : "";
  const attrs = el => el ? [...el.attributes].filter(a => a.name.startsWith("data-")).map(a => ` ${a.name}="${esc(a.value)}"`).join("") : "";
  const sousDe = el => { const s = el && el.querySelector(".t span, .t small, .v-t small, span"); return txt(s); };
  /* une ligne de la maquette : icône, titre, petit texte, à droite une valeur / un interrupteur / « Plus » / la flèche */
  const ligne = o => {
    const droite = o.inter ? o.inter : o.plus ? `<span class="v9l-plus">${ico("cadenas", 13)}Plus</span>`
      : `${o.val ? `<span class="v9l-val${o.fort ? " fort" : ""}">${esc(o.val)}</span>` : ""}${o.chev === false ? "" : CHEV}`;
    return `<div class="v9l${o.fixe ? " fixe" : ""}"${o.at || ""}><div class="v9l-ico">${ico(o.ico)}</div><div class="v9l-txt"><b>${esc(o.t)}</b>${o.s ? `<span>${esc(o.s)}</span>` : ""}</div>${droite}</div>`;
  };
  const groupe = (t, l, grand) => { l = l.filter(Boolean); return l.length ? `<h2 class="v9l-k${grand ? " v9l-grand" : ""}">${t}</h2><div class="v9l-liste">${l.join("")}</div>` : ""; };
  const inter = sw => sw ? `<span class="v9l-sw">${sw.outerHTML}</span>` : "";

  /* ---------- les fenêtres qui montent du bas (contenu d'avant, mêmes boutons) ---------- */
  const FEN = {};   /* clé → [titre, sous-titre, html], refait à chaque dessin de l'écran */
  window.V9FEN = FEN;   /* 09/12 soir : fleches-reglages.js y ajoute les fenêtres des interrupteurs */
  window.V9ICO = ico;   /* 17/12 soir : v9.js s'en sert pour les 7 choses de la carte Loginail Plus (les mêmes icônes que les lignes) */
  let OUV = null;
  const montre = k => { const f = FEN[k]; if (!f) return; OUV = k;
    ouvre(`<div class="v9sh" data-v9sh="${k}"><h3>${f[0]}</h3>${f[1] ? `<p class="v9sh-s">${f[1]}</p>` : ""}${f[2]}</div>`); };
  /* un réglage touché dans la fenêtre redessine l'écran : on remet la fenêtre à jour, au même endroit */
  document.addEventListener("click", e => {
    const r = e.target.closest && e.target.closest("[data-v9f]");
    if (r && !e.target.closest(".v9l-sw")) { e.preventDefault(); e.stopPropagation(); montre(r.dataset.v9f); return; }
    /* 14/12 (vidéo de Marie, Carte de fidélité : le clavier s'ouvrait et se refermait aussitôt) : toucher une case à écrire ne redessine rien
       (sinon la case est remplacée 0,12 s plus tard et le clavier se ferme) ; et tant qu'une case de la fenêtre est en train d'être écrite, on attend */
    if (e.target.closest && e.target.closest(".fc .v9sh") && !e.target.closest("input,textarea,select")) rafraichit();
  }, true);
  const ecrit = sh => { const a = document.activeElement; return !!(a && sh.contains(a) && a.matches("input,textarea,select")); };
  function rafraichit() {
    const k = OUV; setTimeout(() => { const sh = E.querySelector(".fc .v9sh"); if (!sh || sh.dataset.v9sh !== k || ecrit(sh)) return;
      if (S.onglet === "re" || k === "couleur" || k === "fid") VUES.re(); else if (S.onglet === "si") VUES.si();   /* 09/12 : le Nuancier peut aussi être ouvert sur l'Accueil (couleur-1er.js) */
      const f = FEN[k], c = E.querySelector(".feuille"), y = c ? c.scrollTop : 0;
      if (f) { sh.innerHTML = `<h3>${f[0]}</h3>${f[1] ? `<p class="v9sh-s">${f[1]}</p>` : ""}${f[2]}`; if (c) c.scrollTop = y; } }, 120);
  }
  /* 14/12 : ce qu'elle a écrit (« Ou écris le tien ») apparaît sur la carte dessinée en haut, une fois le clavier fermé */
  document.addEventListener("change", e => { if (e.target.closest && e.target.closest(".fc .v9sh") && e.target.matches("input,textarea")) rafraichit(); });

  const B = () => { try { return (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees) || {}; } catch (x) { return {}; } };
  const jours = b => { const n = (b.horaires || []).filter(Boolean).length; return n ? n + " jour" + (n > 1 ? "s" : "") : "À remplir"; };
  /* 04/12 (R-10) : le résumé des horaires, écrit « 9 h – 18 h » (jamais « 09:00 ») */
  const hh = t => { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] + " h" + (m[2] === "00" ? "" : " " + m[2]) : ""; };
  const resumeH = b => { const h = (b.horaires || []).filter(x => x && x.d && x.f); if (!h.length) return "";
    return h.every(x => x.d === h[0].d && x.f === h[0].f) ? hh(h[0].d) + " – " + hh(h[0].f) : "Pas les mêmes heures chaque jour"; };
  const nbPresta = () => { try { return String(prestasDispo().length); } catch (x) { return String((B().prestations || []).length); } };
  /* ---------- RÉGLAGES ---------- */
  const NOMS = { ciel: "Ciel", nuit: "Bleu nuit", lagon: "Lagon", sauge: "Sauge", kaki: "Kaki", sable: "Sable", terracotta: "Terracotta", mandarine: "Mandarine", rouge: "Rouge", cerise: "Cerise", bordeaux: "Bordeaux", poudre: "Rose poudré", bonbon: "Rose bonbon", fuchsia: "Fuchsia", lilas: "Lilas", mauve: "Mauve", prune: "Prune", aubergine: "Aubergine", taupe: "Taupe", chocolat: "Chocolat", graphite: "Graphite", pervenche: "Pervenche", roi: "Bleu roi", turquoise: "Turquoise", menthe: "Menthe", sapin: "Vert sapin", moutarde: "Moutarde", peche: "Pêche", corail: "Corail", pistache: "Pistache", vieuxrose: "Vieux rose", moka: "Moka" };
  const re1 = VUES.re;
  VUES.re = () => {
    const h = re1(), f = dom(h), k1 = f.querySelector(".k"); if (!k1) return h;
    const q = s => f.querySelector(s), pris = new Set(), prends = el => { if (el) pris.add(el); return el; };
    /* les sections d'avant : titre → ce qui suit jusqu'au titre suivant */
    const sec = {}; let cur = null;
    [...k1.parentNode.children].slice([...k1.parentNode.children].indexOf(k1)).forEach(n => { if (n.classList.contains("k")) { cur = txt(n); sec[cur] = []; } else if (cur) sec[cur].push(n); });
    const html = t => (sec[t] || []).map(n => n.outerHTML).join("");
    const L = (sel, o) => { const el = prends(q(sel)); if (!el) return ""; const lg = el.closest(".ligne") || el; return ligne(Object.assign({ at: attrs(el), s: sousDe(lg) }, o)); };
    let teinte = "ciel"; try { teinte = localStorage.getItem("loginail-appli-teinte") || "ciel"; teinte = {"rose": "poudre", "lavande": "lilas", "nude": "sable"}[teinte] || teinte; } catch (x) {}
    const pal = q("[data-v-t]") && q("[data-v-t]").parentNode;
    FEN.couleur = ["Nuancier de mon appli", "Il change seulement pour toi", pal ? `<div class="v9sh-pal">${[...pal.querySelectorAll("[data-v-t]")].map(b => `<div class="v9sh-c${b.dataset.vT === teinte ? " on" : ""}">${b.outerHTML}<span>${NOMS[b.dataset.vT] || ""}</span></div>`).join("")}</div>` : ""];
    FEN.fid = ["Carte de fidélité", "", html("Fidélité")];
    FEN.avis = ["Avis Google", "", html("Avis Google")];
    const fidOn = q('[data-fi="fid-on"]'), avOn = q('[data-av="on"]');
    const fidS = fidOn && /\bon\b/.test(fidOn.className) ? (txt(fidOn.closest(".ligne") && fidOn.closest(".ligne").querySelector(".t span")) || "Un cadeau après quelques visites") : "Éteinte";
    const nb = (sel, re) => { const el = q(sel); const m = el && re.exec(txt(el.closest(".ligne") || el)); return m ? m[1] : ""; };
    const agSw = q('[data-su="ag-hor"]'), agL = agSw && agSw.closest(".ligne"), agMes = q("select[data-ag]") && q("select[data-ag]").closest(".ligne");
    /* 04/12 (R-01, R-02) : « Heures de mon agenda ». La ligne garde le nom « ag-h » : retours-2211.js en a besoin pour enregistrer le choix
       (sans lui, chaque choix faisait une erreur et rien n'était gardé). Les heures s'écrivent « 9 h ». */
    const agendaH = l => { const de = l.querySelector('[data-ag="de"]'), a = l.querySelector('[data-ag="a"]'); if (!de || !a) return "";
      return `<div class="v9l fixe v9l-mes ag-h"><div class="v9l-ico">${ico("horloge")}</div><div class="v9l-txt"><b>Heures de mon Planning</b><span>Seulement pour toi, tes clientes ne voient pas ce réglage</span></div><div class="ag-sel"><span>De</span>${de.outerHTML}<span>à</span>${a.outerHTML}</div></div>`; };
    /* 04/12 (R-13) : abonnée, les 4 interrupteurs qu'elle paie (pro.js) restent là, sans cadenas ; gratuite, les lignes « Plus » ouvrent l'écran Loginail Plus */
    const plusEls = [...new Set([...f.querySelectorAll(".pro-liste > .ligne, .ligne[data-pro-ouvre], [data-cc]")])];
    const plusL = plusEls.map(el => { prends(el); const sw = el.querySelector("button.sw"); if (sw) prends(sw);
      const t = txt(el.querySelector(".t") ? el.querySelector(".t").firstChild : el).replace(/Plus$/, "").trim();
      const ic = /Réservation/.test(t) ? "globe" : /Rappel SMS/.test(t) ? "message" : /Acompte/.test(t) ? "euro" : /anniversaire/i.test(t) ? "gateau" : /cadeau/i.test(t) ? "cadeau" : "info";
      const SS = { globe: "Tes clientes réservent sur ton site", message: "Moins de lapins", euro: "15 €, déduit du prix le jour J", gateau: "Aux clientes fidèles qui ont dit oui", cadeau: "Tes clientes l’offrent, tu l’encaisses", info: "" };
      const verrou = el.hasAttribute("data-pro-ouvre") || !!el.querySelector(".pro-cad");
      if (sw) return ligne({ ico: ic, t: t || txt(el), s: sousDe(el) || SS[ic], inter: inter(sw), fixe: 1 });
      return ligne({ ico: ic, t: t || txt(el).replace(/Plus$/, ""), s: sousDe(el) || SS[ic], at: attrs(el), plus: verrou }); });
    /* abonnée : ce qui se règle derrière ces interrupteurs (avant, rangé dans « Autres réglages », et le SMS d'anniversaire n'était nulle part) */
    /* 09/12 soir (Marie : « c'est pas ce que je voulais », « un par un ») : plus de 2e ligne « Acompte » sous « Acompte à la réservation » ;
       le montant reste rattaché à son interrupteur, et Retard et Annulation ont CHACUN leur ligne, à part (ils comptent même sans acompte). */
    const R9 = Object.assign({ acompte: true, montant: "15 €", retard: "10 min", annulation: "48 h avant" }, B().regles || {});
    if (q("[data-pro-sw]")) prends(q('[data-a="ms-bon"]'));
    if (q("[data-pro-sw]")) plusL.push(ligne({ ico: "euro", t: "Montant de l’acompte", val: R9.acompte === false ? (R9.protege === "garantie" ? "Garantie" : "Sans") : R9.montant, at: ' data-a="ms-acompte"' }),
      ligne({ ico: "horloge", t: "Retard accepté", val: R9.retard, at: ' data-a="ms-retard"' }),
      ligne({ ico: "annul", t: "Annulation gratuite", val: String(R9.annulation).replace(" avant", "") + " avant", at: ' data-a="ms-annul"' }), L('[data-a="sms-info"]', { ico: "message", t: "Mon message de rappel", s: "Voir le message et recevoir un essai" }),
      ligne({ ico: "gateau", t: "Mon SMS d’anniversaire", s: "Le message envoyé le jour J", at: ' data-a="ms-anniv"' }), L(".ligne[data-jc]", { ico: "agenda", t: "Clientes par jour, au maximum" }));
    /* 07/12 (Marie : « acompte à la réservation et acompte, retard, annulation, c'est similaire, faut pas qu'ils soient ensemble ? » ; « rappel SMS la veille
       et mon message de rappel, SMS d'anniversaire et mon SMS d'anniversaire, les deux similaires » ; « carte cadeau et carte fidélité peuvent être à côté ») :
       chaque réglage juste SOUS son interrupteur, en ligne rattachée (sans pastille, décalée) ; la carte cadeau part à côté de la carte de fidélité. */
    let cadeau7 = "";
    { const pris7 = new Set(), pr = re => { const i = plusL.findIndex((h, k) => !pris7.has(k) && re.test(h)); if (i < 0) return ""; pris7.add(i); return plusL[i]; };
      const sous = h => h ? h.replace('<div class="v9l', '<div class="v9l v9l-sous') : "";
      const res = pr(/<b>Réservation en ligne/), jc = pr(/<b>Clientes par jour/), ac = pr(/<b>Acompte à la réservation/), bon = pr(/<b>Montant de l’acompte/), rt = pr(/<b>Retard accepté/), au = pr(/<b>Annulation gratuite/),
        rs = pr(/<b>Rappel SMS la veille/), mr = pr(/<b>Mon message de rappel/), an = pr(/<b>SMS d’anniversaire/), ma = pr(/<b>Mon SMS d’anniversaire/);
      cadeau7 = pr(/<b>Carte cadeau/);
      const reste7 = plusL.filter((h, k) => !pris7.has(k));
      /* 09/12 soir (Marie : « je veux pas qu'il y ait écrit 15 € déduit du prix […] juste une flèche ; pareil pour le rappel SMS, l'anniversaire », choix « Garder l'interrupteur ») :
         plus de petite phrase grise sous Acompte, Rappel SMS, SMS d'anniversaire ni sous leurs lignes rattachées ; l'interrupteur ou la flèche suffit. */
      const nu = h => h ? h.replace(/(<div class="v9l-txt"><b>[^<]*<\/b>)<span>[\s\S]*?<\/span>/, "$1") : "";
      /* 17/12 soir (Marie : « deux fois Acompte, deux fois Réservation… il faut trier tout ça » ; « j'adore comment ça trie ») : ce que voient les clientes
         ou qui change leur réservation est SEULEMENT dans Mon site (Réservation en ligne et Clientes par jour › Mes réservations ; Acompte, Retard,
         Annulation › Infos pratiques ; Carte cadeau › Sur mon site). Ces lignes restent « prises » ici (pas de retour dans « Autres réglages »).
         Il ne reste que des SMS : le groupe s'appelle « Mes SMS » (Marie : « en mode SMS »), et « Mon message de relance » le rejoint. */
      void res, jc, ac, bon, rt, au; cadeau7 = "";
      plusL.splice(0, plusL.length, nu(rs), sous(nu(mr)), nu(an), sous(nu(ma)), ...reste7); }
    const groupes = [
      /* 09/12 soir (Marie : « en premier, tu mets mon fond en haut et après tu mets nuancier de mon appli ») */
      groupe("Mon appli", [q("[data-v-ban]") ? ligne({ ico: "fond", t: "Mon fond en haut", inter: inter(prends(q("[data-v-ban]"))), fixe: 1 }) : "",
        ligne({ ico: "palette", t: "Nuancier de mon appli", val: NOMS[teinte] || "Ciel", at: ' data-v9f="couleur"' }),
        /* 15/12 soir (Marie : « mon fond en haut, ensuite nuancier, ensuite notification, après mes prestations, puis l'agenda sur mes horaires ») :
           l'ordre de Mon appli = Mon fond en haut · Nuancier · Notifications · Mes prestations · L'agenda suit mes horaires. */
        /* 09/12 (Marie) : « Mon fond en haut » sans phrase dessous ; Notifications sans le mot « cliente » */
        /* 04/12 (R-14) : sur iPhone, l'interrupteur des notifications (suite.js) n'était plus repris */
        q('[data-su="notif-sw"]') ? ligne({ ico: "cloche", t: "Notifications", s: "Être prévenue quand une réservation est prise", inter: inter(prends(q('[data-su="notif-sw"]'))), fixe: 1 }) : "",
        /* 23/12 (Marie : « si elle va dans Réglages, qu'elle puisse activer ou désactiver le truc de l'écran verrouillé ») : appli iPhone seulement (prochaine-cliente.js) */
        window.__prochaineCliente && __prochaineCliente.dispo() ? ligne({ ico: "ecran", t: "Écran verrouillé", inter: `<span class="v9l-sw"><button class="sw${__prochaineCliente.coupe() ? "" : " on"}" data-pc="ecran" role="switch" aria-checked="${!__prochaineCliente.coupe()}" aria-label="Écran verrouillé"></button></span>`, fixe: 1 }) : "",
        /* 15/12 (Marie : « dans Réglages, là où il y a Mon appli, faut que tu mettes mes prestations […] je les vois dans l'appli ») :
           « Mes prestations » revient dans Réglages › Mon appli (agenda, nouveau rendez-vous, caisse s'en servent, même sans site en ligne).
           Même fenêtre que Mon site › Sur mon site (feuillePrestas → MSF["ms-presta"]), qui la garde aussi. Remplace D280. */
        L('[data-a="prestas"]', { ico: "liste", t: "Mes prestations", s: "" }),
        /* 15/12 (Marie : « l'agenda suit les horaires […] je veux que ça soit avec mon appli ») : l'interrupteur et les heures de l'agenda
           sont rangés dans « Mon appli », sous Mes prestations. Le groupe « Mon salon » n'existe plus dans Réglages. */
        agSw ? ligne({ ico: "agenda", t: "Le Planning suit mes horaires", s: agSw.classList.contains("on") ? "Oui : tes heures d’ouverture" : "Non : de 8 h à 20 h", inter: inter(prends(agSw)), fixe: 1 }) : "",
        agMes ? (prends(agMes), agendaH(agMes)) : ""]),
      /* 15/12 (Marie : « mon salon, avec prénom, salon, ville, téléphone, ben ça faut que ce soit sur le site ») : la ligne « Mon salon » part dans
         Mon site › Sur mon site (VUES.si plus bas). Elle est « prise » ici pour ne pas retomber dans « Autres réglages ». */
      (prends(q('[data-a="salon"].ligne, .ligne[data-a="salon"]')), ""),
      /* 13/12 (D280, remplacée le 15/12 : « Mes prestations » est de nouveau dans Réglages › Mon appli, plus haut).
         13/12 (D281) : « Mes horaires » n'est PLUS dans Réglages, seulement dans Mon site › Infos pratiques › Horaires. Lignes « prises ». */
      (prends(q('[data-rt="horaires"]')), ""),
      groupe("Mes SMS", [...plusL, L('[data-su="msg"]', { ico: "relance", t: "Mon message de relance", s: "Pour les fiches sans visite" })]),
      groupe("Fidélité et avis", [fidOn ? ligne({ ico: "carte", t: "Carte de fidélité", s: fidS, at: ' data-v9f="fid"' }) : "",
        (avOn || sec["Avis Google"]) ? ligne({ ico: "etoile", t: "Avis Google", s: avOn && /\bon\b/.test(avOn.className) ? "Tu demandes des avis chaque soir" : "Ajoute le lien de ta fiche Google", at: ' data-v9f="avis"' }) : ""]),
      groupe("Mon activité", [L('[data-su="bilan"]', { ico: "bilan", t: "Mon bilan", s: "Ce que j’ai gagné ce mois-ci" }), L('[data-a="caisse"]', { ico: "caisse", t: "Ma caisse", s: "Ce que j’encaisse" }),
        /* 11/12 (D263) : l'historique des rendez-vous, juste après Ma caisse (modules/historique.js) */
        ligne({ ico: "horloge", t: "Historique", at: ' data-hi="ouvre"' }),
        q('[data-urs="re-sw"]') ? ligne({ ico: "urssaf", t: "Rappel URSSAF", s: "Quelques jours avant ta déclaration", inter: inter(prends(q('[data-urs="re-sw"]'))), fixe: 1 }) : ""]),
      groupe("Mes données", [L('[data-s5="plusieurs"]', { ico: "import", t: "Importer mes clientes", s: "Depuis mes contacts ou un fichier" }), L('[data-a="export"]', { ico: "dl", t: "Télécharger mes données" })]),
      /* 17/12 soir : « Mon abonnement », « Restaurer mes achats » (Apple les demande), « Se déconnecter » et « Supprimer mon compte »
         sont rangés ensemble dans « Mon compte » (la carte du haut, FEN.compte plus bas), comme la carte du haut des Réglages de l'iPhone */
      /* 23/12 (tour « plus intuitive », Marie : « ok ») : le tour de l'appli ne se retrouvait que 7 jours, en bas de l'Accueil. Il est ici pour toujours
         (data-vis="revoir" : visite.js l'ouvre, dans sa vraie appli, sans rien y changer). */
      groupe("Aide", [L('[data-a="aide"]', { ico: "bulle", t: "Besoin d’aide ?", s: "Écrire à Loginail sur WhatsApp" }),
        window.__visite ? ligne({ ico: "tour", t: "Revoir le tour de l’appli", at: ' data-vis="revoir"' }) : "",
        L('[data-a="lien"]', { ico: "info", t: "Mentions légales", s: "" }), L('[data-a="lien2"]', { ico: "cadenas", t: "Confidentialité", s: "" }),
        ligne({ ico: "info", t: "Conditions d’abonnement", at: ' data-a="lien3"' })])
    ];
    /* 17/12 soir (Marie : « Oui, code tout ») : la carte du haut (v9.js, prénom + adresse mail) ouvre « Mon compte ». Le salon (prénom, salon, ville,
       téléphone, photo) n'est plus ici : il est seulement dans Mon site › Sur mon site › Le salon (ce que voient les clientes). */
    { const aboL = L('[data-a="abo-gerer"]', { ico: "carte", t: "Mon abonnement" })   /* iPhone : abonnement.js (gérer chez Apple) */
        || (window.LP_PRO && LP_PRO.est() ? ligne({ ico: "carte", t: "Mon abonnement", val: "Loginail Plus", at: ' data-pro-gerer role="button"' })
          : ligne({ ico: "carte", t: "Mon abonnement", val: "Pas encore", at: ' data-pro-ouvre role="button"' }));
      const restoL = L('[data-a="abo-restaurer"]', { ico: "relance", t: "Restaurer mes achats", s: "" });
      const supprL = L('[data-a="suppr"]', { ico: "poubelle", t: "Supprimer mon compte", s: "" });
      FEN.compte = ["Mon compte", esc((S.user && S.user.email) || ""),
        `<div class="v9l-liste">${aboL}${restoL}</div><div class="v9l-liste v9-mc-bas"><button class="v9-mc-b" data-a="deco">Se déconnecter</button></div>`
        + (supprL ? `<div class="v9l-liste v9-mc-bas v9-mc-rouge">${supprL}</div>` : "")]; }
    /* ce que la maquette n'a pas prévu mais qui marche aujourd'hui : on le garde, tout en bas */
    const fid = new Set([...(sec["Fidélité"] || []), ...(sec["Avis Google"] || [])].flatMap(n => [n, ...n.querySelectorAll("*")]));
    const reste = [...f.querySelectorAll(".k ~ * [data-a], .k ~ * [data-su], .k ~ * [data-s5], .k ~ * [data-rt], .k ~ [data-a], .k ~ * [data-cc], .k ~ * [data-pro-ouvre]")]
      .filter(el => !pris.has(el) && !fid.has(el) && !el.closest("[data-v-t]") && el.dataset.a !== "deco" && !el.closest("select") && !pris.has(el.closest(".ligne")) && el.closest(".ligne") === el);
    const autres = reste.map(el => ligne({ ico: "info", t: txt(el.querySelector(".t") ? el.querySelector(".t").firstChild : el), s: sousDe(el), at: attrs(el) }));
    /* on enlève tout ce qui venait après le 1er titre, et on pose les groupes de la maquette */
    const par = k1.parentNode, enfants = [...par.children], i0 = enfants.indexOf(k1);
    enfants.slice(i0).forEach(n => n.remove());
    par.appendChild(dom(groupes.join("") + groupe("Autres réglages", autres)));   /* 17/12 : « Se déconnecter » est dans Mon compte */
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML;
  };

  /* ---------- MON SITE ---------- */
  const si1 = VUES.si;
  VUES.si = () => {
    const h = si1(), f = dom(h), k1 = f.querySelector(".k"); if (!k1) return h;
    const q = s => f.querySelector(s);
    const L = (sel, o) => { const el = q(sel); if (!el) return ""; return ligne(Object.assign({ at: attrs(el), s: sousDe(el) }, o)); };
    const nb = (sel, re) => { const m = q(sel) && re.exec(txt(q(sel))); return m ? m[1] : ""; };
    const slug = (S.site && S.site.slug) || (S.profil && S.profil.slug) || "", b = B();
    /* 08/12 (Marie : « dans l'ordre du site et les mêmes écritures ») : les lignes suivent les parties du site, avec leurs noms :
       Mes prestations, Mes réalisations, À propos de moi, Le salon, Avant le rendez-vous, Bon à savoir, Horaires (et l'adresse, sous les horaires sur le site).
       « Bon à savoir » (toilettes, parking, accès…) et « Avant le rendez-vous » se changent ici (contenu.js). */
    const sav = b.apropos || {}, nbSav = ["toilettes", "accessibilite", "parking", "paiement", "enfants", "animaux"].filter(k => { const v = sav[k]; return v === true || v === false || (v && typeof v === "object" && Object.values(v).some(x => x === true || x === false)); }).length;
    const avant = Array.isArray(b.avantRdv) ? b.avantRdv : null;
    /* 09/12 (Marie) : plus de nombre sur Mes prestations, Mes réalisations, Avant le rendez-vous ; plus de petit texte sous À propos de moi ni Ma photo */
    const voient = [
      /* 06/12 (Marie) : plus de ligne « Mon look » ici, elle ne servait à rien : le gros bouton « Personnaliser mon look » au-dessus fait la même chose */
      L('[data-a="ms-presta"]', { ico: "liste", t: "Mes prestations", s: "" }),
      L('[data-a="ms-photos"]', { ico: "photo", t: "Mes réalisations", s: "" }),
      L('[data-a="ms-apropos"]', { ico: "coeur", t: "À propos de moi", s: "" }),
      "",   /* 23/12 (Marie : « les deux peuvent être réunis ») : plus de ligne « Ma photo », elle est dans « À propos de moi » ; la place vide garde les numéros de G(…) */
      L('[data-a="ms-salon"]', { ico: "salon", t: "Le salon", s: "" }),   /* 09/12 (Marie : « enlève aussi la phrase ») : plus de « La photo de ton salon » ; 04/12 (R-22) : plus « Mon salon », qui voulait dire autre chose dans Réglages */
      ligne({ ico: "liste", t: "Avant le rendez-vous", s: avant && !avant.length ? "Caché sur ton site" : "Tes conseils avant de venir", val: "", at: ' data-a="ms-avant"' }),
      ligne({ ico: "info", t: "Bon à savoir", s: "Toilettes, parking, accès, paiement", val: nbSav ? "" : "À remplir", fort: !nbSav, at: ' data-a="ms-savoir"' }),
      L('[data-a="ms-horaires"]', { ico: "horloge", t: "Horaires", s: resumeH(b), val: jours(b) }),
      L('[data-a="ms-adresse"]', { ico: "lieu", t: "Adresse", s: "", val: b.ville || "À remplir" })];
    /* 09/12 (Marie : « sur son site, si elle veut, elle active la vente de sa carte cadeau », choix « par message ») :
         allumé = une partie « Carte cadeau » sur son site, la cliente la commande par SMS ou WhatsApp (loginail-creer/carte-cadeau-site.js).
         Carte cadeau = Loginail Plus (D184) : sans Plus, le cadenas ouvre l'écran Loginail Plus.
         Rangée dans « Ce que je propose », À PART de « voient » (les groupes prennent les lignes de voient par leur place). */
    /* 11/12 (Marie : « carte cadeau, faut que ça clique dessus et le on/off soit dans le truc, mais pas visible ») :
       la ligne s'ouvre comme les autres (fenêtre « Ma carte cadeau », MSF["ms-ccsite"] plus bas) ; l'interrupteur est dedans, plus sur la liste. */
    const cc = (window.LP_PRO && LP_PRO.est())
        ? ligne({ ico: "cadeau", t: "Ma carte cadeau", at: ' data-a="ms-ccsite" role="button"' })
        : ligne({ ico: "cadeau", t: "Ma carte cadeau", plus: 1, at: ' data-pro-ouvre role="button"' });
    const infos = [
      L('[data-a="ms-bon"]', { ico: "euro", t: "Acompte, retard, annulation", s: "Montrés avant chaque réservation" }),
      /* 04/12 (R-17) : l'adresse prévue, et quand elle marchera (avant, « Pas encore en ligne » puis l'écran Loginail Plus sans explication) */
      L('[data-a="site"]', { ico: "lien", t: "Mon adresse web", s: (slug || b.nom ? "loginail.fr/" + (slug || enSlug(b.nom)) : "") + (S.site && S.site.en_ligne ? "" : (slug || b.nom ? ", " : "") + "l’adresse marche dès que ton site est en ligne") }),
      ligne({ ico: "balance", t: "Mes infos légales", at: ' data-a="ms-legal"' })];
    const par = k1.parentNode, enfants = [...par.children], i0 = enfants.indexOf(k1);
    enfants.slice(i0).forEach(n => n.remove());
    /* 09/12 (Marie : « on va classer les choses […] que ce soit dans l'ordre et plus élégant ; à propos de moi, ma photo, le salon à part, horaires et adresse à part ») :
       plus de « Ce que voient tes clientes » ni « Infos pratiques » ; des petits groupes, dans l'ordre des parties du site. */
    const G = i => voient[i], ac = infos[0];
    /* 15/12 (Marie) : « Mon salon » (prénom, nom du salon, ville, téléphone) est ici, en tête de « Moi et mon salon », plus dans Réglages */
    /* 17/12 (Marie : « Mon salon et Le salon, les deux sont trop similaires ; mets Mon salon à l'intérieur de Le salon ») : plus de ligne « Mon salon ».
       « Le salon » ouvre UNE fenêtre : la photo du salon en haut, puis prénom, nom du salon, ville, téléphone (app2.js feuilleSalon). */
    const leSalon = ligne({ ico: "salon", t: "Le salon", s: "", at: ' data-a="salon" role="button"' });
    /* 23/12 (D446, Marie : « que ça soit la même genre : si je commence par le nom, bah le nom, puis les presta […] ») : les lignes dans l'ordre EXACT du site,
       de haut en bas (le même pour les 6 styles, relevé sur pret.html + designs-site.js) : Nom, Mes prestations, Mes réalisations, À propos de moi, Le salon et son adresse,
       Carte cadeau, puis « Infos pratiques » (Horaires ; Bon à savoir commence par l'acompte, l'annulation et le retard ; Avant le rendez-vous), puis tout en bas les infos légales.
       Ce qui ne se voit pas sur le site (adresse web, Google) finit la liste. Le site change d'ordre → changer ici aussi. mes-reservations.js se pose avant « Sur mon site ». */
    const leNom = ligne({ ico: "nom", t: "Nom du salon", val: typeof nomSalon === "function" ? nomSalon() : b.nom, at: ' data-a="nom-salon" role="button"' });
    /* 23/12 (Marie : « Oui, ajoute-la ») : sur le site, l'Instagram vient juste après Infos pratiques */
    const monIg = ligne({ ico: "insta", t: "Mon Instagram", val: b.insta || "À remplir", at: ' data-a="mon-insta" role="button"' });
    /* 24/12 (Marie : « mets-le en plus grand et en gras, comme ça on garde des catégories, parce qu'Infos pratiques c'est sur [mon] site ») :
       « Sur mon site » est le GRAND titre ; « Infos pratiques » et « Mes liens… » sont ses catégories, en plus petit dessous. */
    par.appendChild(dom(groupe("Sur mon site", [leNom, G(0), G(1), G(2), leSalon, G(8), cc], true)
      + groupe("Infos pratiques", [G(7), ac, G(6), G(5)])   /* legal.js coupe « ac » en 2 lignes : Acompte et annulation, Retard */
      + groupe("Mes liens et mes infos légales", [monIg, infos[2], infos[1]])));
    /* 07/12 soir (Marie : « le bouton pour fermer les jours ou semaines doit être dans le planning plutôt ») : plus de ligne ni de rond « Fermer des jours » ici ; le rond est en haut du Planning (plus bas) */
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML;
  };


  /* 11/12 : « Ma carte cadeau » (Mon site › Ce que je propose) : la fenêtre, avec l'interrupteur et les montants proposés sur son site.
     Rangé dans le site : b.carteCadeau = { on, montants } (loginail-creer/carte-cadeau-site.js lit les deux ; 30, 50, 80 € si rien). */
  const CC_M = [20, 30, 40, 50, 80, 100, 150], CC_MAX = 4, CC_DEF = [30, 50, 80];
  /* 14/12 (D283) : « Les prestations proposées » (3 au plus), rangées dans b.carteCadeau.prestations = [{ id, nom, prix }] ;
     le site les montre sous les montants (« Ou une prestation »). Le prix rangé = celui du jour où elle enregistre. */
  const CC_PMAX = 3;
  const ccLit = () => { let b = {}; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (x) {}
    const d = S.site && S.site.donnees; return d && !b.nom ? Object.assign(JSON.parse(JSON.stringify(d)), b) : b; };
  { const st = document.createElement("style");
    st.textContent = `#E .ccs-q{margin-top:16px;text-align:left}#E .ccs-q .lab{margin:0 2px 8px}
#E .ccs-q .bs-ch{justify-content:flex-start}
#E .fc:has([data-ccs-sw]:not(.on)) .ccs-q{opacity:.4;pointer-events:none}
#E .ccs-autre{display:flex;align-items:center;gap:8px;margin-top:10px}
#E .ccs-autre[hidden]{display:none}
#E .fc .ccs-autre label{display:flex!important;flex-direction:row!important;align-items:center;gap:6px;flex:1 1 auto!important;width:auto!important;min-width:0;height:44px;margin:0!important;padding:0 14px!important;border:1px solid rgba(30,28,27,.16);border-radius:14px;background:#fff;box-sizing:border-box}
#E .fc .ccs-autre input{flex:1 1 auto!important;width:100%!important;min-width:0;height:auto!important;border:0!important;outline:0;background:none!important;box-shadow:none!important;font:inherit;font-size:16px!important;color:inherit;padding:0!important;margin:0!important}
#E .fc .ccs-autre .btn{flex:none!important;width:auto!important;min-width:0!important;height:44px!important;padding:0 18px!important;margin:0!important}
#E .bs-ch button.ccs-plus{border-style:dashed}
#E .ccs-aide{margin:8px 2px 0;font-size:12.5px;line-height:1.45;color:var(--v-doux,#776D64);text-align:left}
#E .fc:has([data-ccs-sw]:not(.on)) .ccs-el{opacity:.4;pointer-events:none}
#E .ccs-el .ligne .t span{display:block;margin-top:2px;font-size:12.5px;line-height:1.4;color:var(--v-doux,#776D64);font-weight:400;white-space:normal}
#E .ccs-el-i{margin:8px 2px 0;font-size:12.5px;line-height:1.5;color:var(--v-doux,#776D64);text-align:left}
#E .ccs-el-i.rouge{color:#A04A4A}
#E .ccs-el-i[hidden]{display:none}
#E .ccs-el .btn{width:100%;margin-top:10px}
/* 20/12 (Marie : « plus élégant, et juste appuyer sur Voir plus au lieu de toutes ces prestations ») : les montants en grille régulière (4 par ligne) ;
   les prestations en LIGNES (nom, prix, rond coché), comme les options d'un rendez-vous (nouveau-rdv.js, même jour) : les 4 premières, puis « Voir les X autres » */
#E .ccs-q .bs-ch.ccs-mt{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
#E .ccs-q .bs-ch.ccs-mt>button{width:100%;min-width:0;margin:0;padding-left:4px;padding-right:4px;justify-content:center;text-align:center;white-space:nowrap}
#E .ccs-pl{display:flex;flex-direction:column;border-radius:16px;background:#fff;overflow:hidden}
#E .ccs-pl .ccs-p{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin:0;padding:8px 12px 8px 16px;border:0;border-top:1px solid rgba(28,43,75,.07);border-radius:0;background:none;box-shadow:none;color:var(--n9-nuit,#1C2B4B);text-align:left;font:400 16px/1.25 Jost,sans-serif;transition:background .15s}
#E .ccs-pl .ccs-p:first-child{border-top:0}
#E .ccs-pl .ccs-p:active{background:rgba(28,43,75,.05)}
#E .ccs-p>span{flex:1;min-width:0;overflow-wrap:anywhere}
#E .ccs-p small{flex:none;font-size:14px;color:var(--n9-gris,#6B7588)}
#E .ccs-p .nr-orond{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1.5px solid #C9D2DE;color:#fff;transition:background .15s,border-color .15s}
#E .ccs-p .nr-orond svg{width:13px;height:13px;opacity:0;transform:scale(.5);transition:opacity .15s,transform .18s}
#E .ccs-pl .ccs-p.on{font-weight:500;background:none}
#E .ccs-p.on .nr-orond{background:var(--n9-nuit,#1C2B4B);border-color:var(--n9-nuit,#1C2B4B)}
#E .ccs-p.on .nr-orond svg{opacity:1;transform:none}
#E .ccs-pl:not(.tout) .ccs-pa{display:none}
#E .ccs-pl.tout .ccs-pa{animation:ccsIn .22s cubic-bezier(.2,.8,.2,1) both}
@keyframes ccsIn{from{opacity:0;transform:translateY(-6px)}}
#E .ccs-pl.tout+.ccs-voir{display:none}
#E .ccs-voir{display:block;width:100%;min-height:44px;margin:2px 0 0;padding:0;border:0;background:none;color:var(--n9-nuit,#1C2B4B);font:400 15px Jost,sans-serif;text-decoration:underline;text-underline-offset:3px}
#E .ccs-vide{margin:0 2px;font-size:14px;color:var(--v-doux,#776D64);text-align:left}
@media (prefers-reduced-motion:reduce){#E .ccs-pl.tout .ccs-pa{animation:none}#E .ccs-p .nr-orond,#E .ccs-p .nr-orond svg{transition:none}}`;
    document.head.appendChild(st); }
  /* 14/12 (Marie : « elle doit pouvoir aussi proposer ce qu'elle veut ») : en plus des montants tout faits, « Autre montant » = le sien,
     en euros ronds de 1 à 999 € (ce que lit le site : carte-cadeau-site.js) ; toujours 4 au plus */
  const ccPuce = pris => m => `<button type="button" data-ccs-m="${m}" class="${pris.includes(m) ? "on" : ""}" aria-pressed="${pris.includes(m)}">${m} €</button>`;
  const ccDit = txt => { const z = E.querySelector(".toast"); if (z) { z.textContent = txt; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 2200); } };
  const ccAjoute = fc => { const i = fc.querySelector("[data-ccs-v]"), f = fc.querySelector(".ccs-q .bs-ch"); if (!i || !f) return;
    const v = i.value.replace(/\D/g, ""), n = +v;
    if (!v || n < 1 || n > 999) { ccDit("Écris un montant entre 1 et 999 €"); i.focus(); return; }
    let b = f.querySelector(`[data-ccs-m="${n}"]`);
    if (!(b && b.classList.contains("on")) && f.querySelectorAll(".on").length >= CC_MAX) { ccDit(CC_MAX + " montants au plus : enlève-en un d’abord"); return; }
    if (!b) { const t = document.createElement("div"); t.innerHTML = ccPuce([])(n); b = t.firstChild;
      const apres = [...f.querySelectorAll("[data-ccs-m]")].find(x => +x.dataset.ccsM > n); f.insertBefore(b, apres || f.querySelector("[data-ccs-autre]")); }
    b.classList.add("on"); b.setAttribute("aria-pressed", "true");
    i.value = ""; const z = fc.querySelector(".ccs-autre"); if (z) z.hidden = true; const a = f.querySelector("[data-ccs-autre]"); if (a) a.setAttribute("aria-expanded", "false"); };
  document.addEventListener("keydown", e => { if (e.key !== "Enter" || !e.target.matches || !e.target.matches("[data-ccs-v]")) return; e.preventDefault(); ccAjoute(e.target.closest(".fc")); }, true);
  /* 20/12 (sql/82, Marie : « il y a des clientes qui veulent quand même l'acheter en ligne… c'est important ») : « Paiement en ligne ».
     Allumé : « Payer en ligne » sur son site (même paiement par carte que l'acompte, sur SON compte Stripe) ; la carte se crée toute seule
     dans Réglages › Carte cadeau et la vente va dans sa caisse. Rangé dans b.carteCadeau.enLigne ; le serveur revérifie tout (carte_salon).
     Il faut le compte Stripe de l'acompte (relié et vérifié) et ses infos légales complètes : sinon on lui dit quoi faire, rien ne s'allume. */
  const ccAide = el => el ? "Ta cliente paie en ligne (ou t’envoie un message). Payée en ligne : la carte se crée toute seule dans Réglages › Carte cadeau, et la vente va dans ta caisse."
    : "Ta cliente choisit un montant ou une prestation et t’envoie un message pour la commander. Tu l’encaisses comme d’habitude, puis tu la crées dans Réglages › Carte cadeau.";
  const CC_FRAIS = "Frais de carte Stripe, payés par toi : environ 1,5 % + 0,25 € (1 € sur une carte de 50 €). 0 % pour Loginail. 300 € au plus par carte. L’acheteuse a 14 jours pour changer d’avis tant que la carte n’a pas servi : elle est remboursée, les frais ne te sont pas rendus.";
  const ccEnLigne = c => `<div class="liste ccs-el" style="margin-top:10px"><div class="ligne"><div class="t">Paiement en ligne<span>Ta cliente paie par carte sur ton site</span></div><button type="button" class="sw${c.enLigne ? " on" : ""}" data-ccs-el role="switch" aria-checked="${!!c.enLigne}" aria-label="Paiement en ligne de la carte cadeau"></button></div></div>
      <div class="ccs-el-i" data-ccs-el-i${c.enLigne ? "" : " hidden"}>${CC_FRAIS}</div>`;
  /* ce qui manque pour encaisser en ligne : null = rien, sinon la phrase et, s'il y a lieu, le bouton qui y mène */
  const ccManque = async () => {
    const L = (ccLit().legal) || {};
    /* 22/12 (Marie) : le médiateur ne bloque plus le paiement par carte (sql/85) ; son nom et son SIRET, si */
    if (!String(L.nomComplet || "").trim() || !/^\d{14}$/.test(String(L.siret || "").replace(/\s/g, "")))
      return ["Complète d’abord « Mes infos légales » : ton nom et ton SIRET. Ils sont écrits sur le reçu de ta cliente.", ""];
    const A = window.LOGI_ACOMPTE; if (!A || !A.compte) return ["Le paiement par carte ne se règle pas ici pour l’instant.", ""];
    if (!A.compte() && A.lit) { try { await A.lit(); } catch (x) {} }
    const C = A.compte();
    if (!C || C.panne) return ["Le paiement par carte ne répond pas. Réessaie dans un instant.", ""];
    if (!C.relie || !C.peut_encaisser) return [C.relie ? "Stripe n’a pas fini de vérifier ton compte." : "Relie d’abord ton compte Stripe : c’est le même que pour l’acompte par carte.", "ms-acannul"];
    return null;
  };
  /* 20/12 : ses prestations en lignes ; plus de 5 → les 4 premières, puis « Voir les X autres » (ouvert d'office si une prestation choisie est dans les autres) */
  const CC_OK = '<i class="nr-orond" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>';
  const ccPrestas = prisP => {
    const L = (S.prestations || []).filter(p => !(window.LOGI_PRESTA && LOGI_PRESTA.estPlus && LOGI_PRESTA.estPlus(p))).sort((x, y) => (x.ordre || 0) - (y.ordre || 0));
    if (!L.length) return `<p class="ccs-vide">Ajoute tes prestations dans Réglages pour en proposer une.</p>`;
    const VUES = L.length > 5 ? 4 : L.length, ouvre = L.slice(VUES).some(p => prisP.includes(p.id)), reste = L.length - VUES;
    return `<div class="ccs-pl${ouvre ? " tout" : ""}" data-ccs-pz>${L.map((p, k) => { const on = prisP.includes(p.id);
      return `<button type="button" data-ccs-p="${p.id}" class="ccs-p${on ? " on" : ""}${k >= VUES ? " ccs-pa" : ""}" aria-pressed="${on}"><span>${esc(p.nom)}</span><small>${String(+p.prix).replace(".", ",")} €</small>${CC_OK}</button>`; }).join("")}</div>`
      + (reste ? `<button type="button" class="ccs-voir" data-ccs-voir>Voir ${reste > 1 ? `les ${reste} autres` : "l’autre"}</button>` : "");
  };
  MSF["ms-ccsite"] = () => {
    const b = ccLit(), c = b.carteCadeau || {}, on = !!c.on;
    const prisP = (Array.isArray(c.prestations) ? c.prestations : []).map(q => q && q.id);
    const pris = (Array.isArray(c.montants) && (c.montants.length || prisP.length) ? c.montants : CC_DEF).map(Number);
    return (typeof croix === "string" ? croix : "") + `<h3>Ma carte cadeau</h3><div class="sous">Tes clientes l’offrent depuis ton site</div>
      <div class="liste" style="margin-top:14px"><div class="ligne"><div class="t">Montrer sur mon site</div><button type="button" class="sw${on ? " on" : ""}" data-ccs-sw role="switch" aria-checked="${on}" aria-label="Montrer ma carte cadeau sur mon site"></button></div></div>
      ${ccEnLigne(c)}
      <div class="ccs-q"><div class="lab">Les montants proposés <small>${CC_MAX} au plus</small></div>
        <div class="bs-ch ccs-mt">${[...new Set(CC_M.concat(pris))].sort((x, y) => x - y).map(ccPuce(pris)).join("")}<button type="button" class="ccs-plus" data-ccs-autre aria-expanded="false" aria-label="Autre montant">Autre</button></div>
        <div class="ccs-autre" hidden><label><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" placeholder="Par exemple 60" data-ccs-v aria-label="Autre montant, en euros"><span>€</span></label><button type="button" class="btn" data-ccs-aj>Ajouter</button></div>
      </div>
      <div class="ccs-q"><div class="lab">Les prestations proposées <small>${CC_PMAX} au plus</small></div>
        ${ccPrestas(prisP)}
        <div class="ccs-aide" data-ccs-aide>${ccAide(!!c.enLigne)}</div></div>
      <button class="btn" data-ccs-ok style="width:100%;margin-top:16px">Enregistrer</button>`;
  };
  document.addEventListener("click", e => { const t = e.target.closest ? e.target : null; if (!t) return;
    const sw = t.closest("[data-ccs-sw]"); if (sw) { e.stopPropagation(); const on = !sw.classList.contains("on"); sw.classList.toggle("on", on); sw.setAttribute("aria-checked", on); return; }
    const el = t.closest("[data-ccs-el]"); if (el) { e.stopPropagation(); if (el.disabled) return;
      const fc = el.closest(".fc"), i = fc.querySelector("[data-ccs-el-i]"), aide = fc.querySelector("[data-ccs-aide]"), on = !el.classList.contains("on");
      const pose = v => { el.classList.toggle("on", v); el.setAttribute("aria-checked", v); i.classList.remove("rouge"); i.hidden = !v; i.textContent = CC_FRAIS; if (aide) aide.textContent = ccAide(v); };
      if (!on) return pose(false);
      el.disabled = true;
      ccManque().then(m => { el.disabled = false;
        if (!m) return pose(true);
        i.hidden = false; i.classList.add("rouge"); i.innerHTML = esc(m[0]) + (m[1] ? `<button type="button" class="btn clair" data-a="${m[1]}">Relier mon compte Stripe</button>` : ""); });
      return; }
    const au = t.closest("[data-ccs-autre]"); if (au) { e.stopPropagation(); const z = au.closest(".fc").querySelector(".ccs-autre"); if (!z) return;
      z.hidden = !z.hidden; au.setAttribute("aria-expanded", String(!z.hidden)); if (!z.hidden) z.querySelector("input").focus(); return; }
    const vo = t.closest("[data-ccs-voir]"); if (vo) { e.stopPropagation(); const l = vo.previousElementSibling; if (l) l.classList.add("tout"); return; }
    const aj = t.closest("[data-ccs-aj]"); if (aj) { e.stopPropagation(); ccAjoute(aj.closest(".fc")); return; }
    const pz = t.closest("[data-ccs-p]"); if (pz) { e.stopPropagation(); const f = pz.parentElement, on = !pz.classList.contains("on");
      if (on && f.querySelectorAll(".on").length >= CC_PMAX) { ccDit(CC_PMAX + " prestations au plus"); return; }
      pz.classList.toggle("on", on); pz.setAttribute("aria-pressed", on); return; }
    const m = t.closest("[data-ccs-m]"); if (m) { e.stopPropagation(); const f = m.parentElement, on = !m.classList.contains("on");
      if (on && f.querySelectorAll(".on").length >= CC_MAX) { const z = E.querySelector(".toast"); if (z) { z.textContent = CC_MAX + " montants au plus : enlève-en un d’abord"; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 2200); } return; }
      m.classList.toggle("on", on); m.setAttribute("aria-pressed", on); return; }
    const ok = t.closest("[data-ccs-ok]"); if (!ok) return; e.stopPropagation();
    const fc = ok.closest(".fc"), on = fc.querySelector("[data-ccs-sw]").classList.contains("on");
    const montants = [...fc.querySelectorAll("[data-ccs-m].on")].map(x => +x.dataset.ccsM).sort((x, y) => x - y);
    const prestations = [...fc.querySelectorAll("[data-ccs-p].on")].map(x => (S.prestations || []).find(p => p.id === x.dataset.ccsP)).filter(Boolean)
      .slice(0, CC_PMAX).map(p => ({ id: p.id, nom: p.nom, prix: +p.prix }));
    if (on && !montants.length && !prestations.length) { ccDit("Choisis au moins un montant ou une prestation"); return; }
    /* que des prestations : plus de montant sur le site (un tableau vide) ; rien du tout (carte cachée) : les montants de départ */
    const enLigne = !!(fc.querySelector("[data-ccs-el]") && fc.querySelector("[data-ccs-el]").classList.contains("on"));
    const b = ccLit(); b.carteCadeau = Object.assign({}, b.carteCadeau, { on, montants: montants.length || prestations.length ? montants : CC_DEF, prestations, enLigne });
    try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (x) { return; }
    /* comme les autres fenêtres de Mon site : l'écran et l'aperçu se remettent à jour (bon-a-savoir.js) */
    document.querySelectorAll('.vue.on[data-p="si"]').forEach(vu => { const y = vu.scrollTop; vu.innerHTML = VUES.si(); vu.scrollTop = y; });
    document.querySelectorAll(".ms2-apercu iframe").forEach(f => { f.src = "loginail-creer/pret.html?public&appli=" + Date.now(); });
    if (typeof ferme === "function") ferme();
    const z = E.querySelector(".toast"); if (z) { z.textContent = on ? (enLigne ? "Enregistré ✓ · ta carte cadeau se paie en ligne sur ton site" : b.telephone ? "Enregistré ✓ · ta carte cadeau est sur ton site" : "Enregistré ✓ · ajoute ton numéro : c’est là que tes clientes la commandent") : "Enregistré ✓ · plus de carte cadeau sur ton site"; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 2400); }
  }, true);

  /* ---------- FERMER DES JOURS (07/12 soir, Marie : « le bouton pour fermer les jours ou semaines doit être dans le planning plutôt ») ----------
     Un rond cadenas en haut du Planning, avec les autres ronds (avant « Mes dispos ») : il ouvre « Fermer mon salon » (suite.js),
     déjà sur la vue où elle est (Jour, Semaine ou Mois). L'ancien cadenas de jour-complet.js reste caché. */
  { const st = document.createElement("style");
    /* avec 3 ronds (attente, cadenas, dispos), ils touchaient les 3 traits : un peu plus petits et serrés  */
    const A = 'html.v9 body #E .vue[data-p="ag"] .tete .v-ronds';
    st.textContent = `${A}:has(>.cg-cad):has(>.at-rond){gap:6px!important}${A}:has(>.cg-cad):has(>.at-rond)>button.v-rondb{width:36px!important;height:36px!important;min-width:36px!important}
${A}:has(>.cg-cad):has(>.at-rond)>button.v-rondb>svg{width:18px!important;height:18px!important}
@media (max-width:350px){${A}:has(>.cg-cad):has(>.at-rond){gap:4px!important}${A}:has(>.cg-cad):has(>.at-rond)>button.v-rondb{width:34px!important;height:34px!important;min-width:34px!important}}`;
    document.head.appendChild(st); }
  const agF = VUES.ag;
  VUES.ag = () => { const h = agF(); if (h.includes("cg-cad") || !h.includes('<div class="v-ronds">')) return h;
    const r = '<button class="v-rondb cg-cad" data-su="conges" data-plus="1" aria-label="Fermer des jours"></button>', m = h.search(/<button[^>]*data-md="ouvre"/);
    return m >= 0 ? h.slice(0, m) + r + h.slice(m) : h.replace('<div class="v-ronds">', '<div class="v-ronds">' + r); };

  /* ---------- PLANNING (Marie : « si on a le rond dans Jour sur les chiffres, je veux le rond aussi dans Semaine et Mois ») ---------- */
  /* 12/12 : le rond du jour choisi aussi sur la semaine voisine qu'on fait glisser (agenda-vues.js) ; j = le jour qui sera choisi en arrivant */
  (window.__voisinDeco = window.__voisinDeco || []).push((f, j) => f.querySelectorAll("button.av-tj[data-av-j]").forEach(b => { if (memeJour(new Date(b.dataset.avJ), j)) b.classList.add("v9-sel"); }));
  const ag1 = VUES.ag;
  VUES.ag = () => {
    const h = ag1(); if (!/data-av-j/.test(h)) return h;
    const f = dom(h), sel = S.jour ? new Date(S.jour) : new Date();
    f.querySelectorAll("button[data-av-j]").forEach(b => {
      const d = new Date(b.dataset.avJ); if (memeJour(d, sel)) b.classList.add("v9-sel");
      if (b.classList.contains("av-tj")) return;
      /* Mois : le chiffre dans un rond, les rendez-vous en petits points (comme la maquette) */
      const i = b.querySelector("i"), n = i ? parseInt(i.textContent, 10) || 0 : 0, num = [...b.childNodes].find(x => x.nodeType === 3 && x.textContent.trim());
      if (num) { const bb = document.createElement("b"); bb.textContent = num.textContent.trim(); num.replaceWith(bb); }
      if (i) { i.className = "v9-pts"; i.setAttribute("aria-label", n ? n + " rendez-vous" : ""); i.textContent = n ? "•".repeat(Math.min(n, 3)) : ""; }
    });
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML;
  };

  /* ---------- « Ajout rapide » (Marie : « met les filles en ligne et on swipe comme les rdv des clientes pour voir le reste ») ----------
     Les clientes qui devraient revenir sont posées sur UNE ligne qu'on fait glisser ; la cliente touchée s'entoure,
     et « Ajouter Camille à 10 h » s'ouvre en dessous, sur toute la largeur. Mêmes boutons qu'avant (data-ar, data-ar-ok). */
  new MutationObserver(() => {
    const z = E.querySelector(".fc .ar-z"); if (!z) return;
    const tous = z.querySelector("[data-ar-tous]"); if (tous) { tous.click(); return; }
    const ar = z.querySelector(":scope>.ar"); if (!ar) return;
    z.classList.add("v9-ar");
    const ok = ar.querySelector(".ar-ok.on"), deja = z.querySelector(":scope>.ar-ok");
    if (!ok) { if (deja && !ar.querySelector(".ar-c.on")) deja.remove(); return; }
    if (deja) deja.remove();
    { ar.after(ok); const c = ar.querySelector(".ar-c.on"); if (c) c.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" }); }
  }).observe(E, { childList: true, subtree: true });

  /* ---------- les bulles du haut (Marie : « cloche, point d'interrogation, place en attente… je préfère celles de la maquette ») ----------
     Même taille (40 px), blanches, ombre légère, icônes au trait de la maquette (20 px) ; le « ? » écrit ; le + des Clientes blanc comme les autres. */
  const PB = {"cloche": "<path d=\"M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8\"/><path d=\"M10.3 20a1.9 1.9 0 0 0 3.4 0\"/>", "sablier": "<path d=\"M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9\"/>", "bloquer": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M5.6 5.6l12.8 12.8\"/>", "dispos": "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4\"/>", "import": "<path d=\"M7.5 8H6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3h-1.5\"/><path d=\"M12 2.5v12M8 10.5l4 4 4-4\"/>", "plus": "<path d=\"M12 5v14M5 12h14\"/>", "partage": "<path d=\"M12 3v12M7.5 7.5L12 3l4.5 4.5\"/><path d=\"M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1\"/>", "trier": "<path d=\"M4 7.5h16M4 12h11M4 16.5h6\"/>", "cadenas": "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2.5\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>"};
  const ICB = [['[data-v-cloche]', "cloche"], ['[data-at="voir"],[data-atp="voir"]', "sablier"], ['.cg-cad[data-su="conges"]', "cadenas"], ['[data-su="conges"]', "bloquer"], ['[data-md="ouvre"]', "dispos"],
    ['[data-s5="plusieurs"]', "import"], ['[data-a="cli-nouv"]', "plus"], ['[data-a="bio"]', "partage"]];
  const bulles = () => {
    E.querySelectorAll(".vue :is(.v-ronds,.v-btns)>button:not([data-v9b])").forEach(b => {
      b.dataset.v9b = "1"; b.classList.add("v9-bulle");
      if (b.matches('[data-ai="ouvrir"]')) { const s = b.querySelector("svg"); if (s) s.outerHTML = '<span class="v9-q" aria-hidden="true">?</span>'; return; }
      const m = ICB.find(([sel]) => b.matches(sel)); if (!m) return;
      const s = b.querySelector("svg"); const n = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="${m[1] === "trier" ? 1.6 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PB[m[1]]}</svg>`;   /* 07/12 (Marie) : « trier » = les 3 traits en escalier du Planning, même trait */
      if (s) s.outerHTML = n; else b.insertAdjacentHTML("afterbegin", n);
      b.classList.remove("plein");
    });
  };
  /* 23/12 : tout de suite, avant que l'écran se dessine (avant : à l'image d'après, le rond se voyait vide un instant) */
  new MutationObserver(bulles).observe(E, { childList: true, subtree: true });

  /* ---------- Planning Jour : le haut se replie quand on descend (Marie : « si je descends dans Jour, je veux que ça ferme le haut ») ----------
     Comme le Calendrier d'Apple : le titre et le mois s'effacent, la semaine et le jour restent ; on remonte tout en haut = tout revient.
     Seulement quand c'est son doigt qui fait défiler (pas le placement automatique sur l'heure). */
  let doigt = 0;
  ["touchmove", "wheel", "pointermove"].forEach(t => E.addEventListener(t, ev => { if (ev.type !== "pointermove" || ev.buttons) doigt = Date.now(); }, { capture: true, passive: true }));
  E.addEventListener("scroll", ev => {
    const pap = ev.target; if (!(pap instanceof Element) || !pap.matches(".vue[data-p=ag] .pap")) return;
    const v = pap.closest(".vue"), y = pap.scrollTop;
    if (y > 24 && Date.now() - doigt < 700) v.classList.add("v9-replie");
    else if (y < 4) v.classList.remove("v9-replie");
  }, { capture: true, passive: true });

  /* ---------- Fiche cliente et « Modifier » comme la maquette v9 (Marie, 04/12 : « met le modifier de la maquette v9, pareil pour la fiche ») ---------- */
  const MOIS = { "janv.": 0, "févr.": 1, "mars": 2, "avr.": 3, "mai": 4, "juin": 5, "juil.": 6, "août": 7, "sept.": 8, "oct.": 9, "nov.": 10, "déc.": 11 };
  const jourLong = t => { const m = /^(\d{1,2}) (\S+) (\d{4})$/.exec((t || "").trim()); if (!m || !(m[2] in MOIS)) return t;
    const d = new Date(+m[3], MOIS[m[2]], +m[1]); let x = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    if (d.getFullYear() !== new Date().getFullYear()) x += " " + d.getFullYear(); return x.charAt(0).toUpperCase() + x.slice(1); };
  const fiche = fc => {
    if (!fc.querySelector(".fi-haut")) return;
    // « Lui envoyer son rendez-vous », comme la maquette
    const env = fc.querySelector(".fp-env:not([data-v9m])");
    if (env) { env.dataset.v9m = "1"; const sv = env.querySelector("svg"); if (sv) sv.outerHTML = `<span class="v9m-ic">${ico("message", 18)}</span>`;
      const sp = env.querySelector(":scope>span:last-child"); if (sp) sp.innerHTML = "Lui envoyer son rendez-vous"; }   /* 09/12 (Marie) : plus de « Par SMS, avec l’adresse du salon » */
    // Carte de fidélité compacte : « 3 visites sur 10 », une barre, « Lui envoyer sa carte »
    const cf = fc.querySelector(".cf:not([data-v9m])");
    if (cf) { cf.dataset.v9m = "1"; const pts = cf.querySelectorAll(".cf-p"), n = cf.querySelectorAll(".cf-p.ok").length, tot = pts.length || 10;
      const sm = cf.querySelector(".cf-txt small"), cad = sm && (/[−-]\s?\d+[^:]*$/.exec(sm.textContent) || [""])[0].replace(/^[−-]\s?/, "moins ").trim();
      const bt = fc.querySelector(".cf-env"), reste = tot - n;
      const d = dom(`<div class="v9-fid"><div class="l1"><b>${n} visite${n > 1 ? "s" : ""} sur ${tot}</b><span>${cad ? cad + " à la " + tot + "e" : ""}</span></div>
        <div class="pts" style="--c:${tot > 10 ? Math.ceil(tot / 2) : tot}">${Array.from({ length: tot - 1 }, (_, i) => `<i class="${i < n ? "ok" : ""}"></i>`).join("")}${ico("cadeau", 16)}</div>
        <div class="l2"><span>${reste > 0 ? `Encore ${reste} visite${reste > 1 ? "s" : ""}` : "Son cadeau l’attend"}</span></div></div>`);
      if (bt) { bt.classList.add("v9-fid-env"); bt.innerHTML = "Lui envoyer sa carte"; d.querySelector(".l2").appendChild(bt); }
      cf.after(d); }
    // Les deux chiffres : le chiffre d'abord, le mot dessous
    const t3 = fc.querySelector(".fi-t3:not(.v9-ancre):not([data-v9m])");
    if (t3) { t3.dataset.v9m = "1"; const [a, b] = t3.querySelectorAll(":scope>div"); if (a) { const v = +txt(a.querySelector("b")) || 0; a.querySelector("small").textContent = v > 1 ? "visites" : "visite"; }
      if (b) { const v = txt(b.querySelector("b")); b.querySelector("small").textContent = v === "—" ? "aucune visite" : "dernière visite"; } }
    // Ses poses : titre + nombre, puis la case « Ajouter la pose » en pointillés et les photos à côté
    const ph = fc.querySelector(".ph-bloc:not([data-v9m])");
    if (ph) { ph.dataset.v9m = "1"; const t = ph.querySelector(".t>div"); if (t) { const nb = t.querySelector(".nb"); const k = nb ? nb.textContent : ""; t.innerHTML = `Ses poses<small>${/aucune/i.test(k) ? "" : k}</small>`; t.className = "v9-ph-t"; }
      const aj = ph.querySelector('[data-ph="ajout"]'); if (aj) aj.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg><span>Ajouter<br>la pose</span>`; }
    // Historique → « Ses visites », avec la date en entier et une icône
    fc.querySelectorAll(".fi-k:not([data-v9m])").forEach(k => { k.dataset.v9m = "1"; const x = k.textContent.trim();
      if (x === "Historique") { k.textContent = "Ses visites"; const c = k.nextElementSibling; if (c && c.classList.contains("fi-carte")) { c.classList.add("v9-vis");
        c.querySelectorAll(".fi-lg[data-rdv]").forEach(l => { const dv = l.querySelector(":scope>div"); if (dv && dv.firstChild && dv.firstChild.nodeType === 3) dv.firstChild.textContent = jourLong(dv.firstChild.textContent);
          l.insertAdjacentHTML("afterbegin", `<span class="v9m-ic">${ico("agenda", 18)}</span>`); }); } }
      else if (x === "Ce que je sais") k.textContent = "Ce que je sais"; });
  };
  const modifier = fc => {
    const f = fc.querySelector(".form:not([data-v9m])"), ok = fc.querySelector('[data-a="cli-ok"]'); if (!f || !ok || !fc.querySelector("#c-p")) return;
    f.dataset.v9m = "1"; fc.classList.add("v9-mod");
    const pr = fc.querySelector("#c-p"), h = fc.querySelector(":scope>h3"); if (h) h.textContent = "Modifier " + (pr.value || "sa fiche");
    const so = fc.querySelector(":scope>.sous"); if (so) so.remove();
    const row = (lab, id) => { const i = fc.querySelector("#" + id); if (!i) return ""; const l = document.createElement("label"); l.className = "v9m-l"; l.innerHTML = `<span>${lab}</span>`; l.appendChild(i); return l; };
    const g1 = document.createElement("div"), g2 = document.createElement("div"); g1.className = g2.className = "v9m-g";
    [row("Prénom", "c-p"), row("Nom", "c-n"), row("Téléphone", "c-t")].forEach(x => x && g1.appendChild(x));
    /* 14/12 (Marie) : la case Instagram revient (la liste reste sans Insta) */
    [row("Instagram", "c-ig"), row("E-mail", "c-e"), row("Anniversaire", "c-a")].forEach(x => x && g2.appendChild(x));
    f.innerHTML = ""; f.style.marginTop = "0"; f.append(g1, g2);
    const oka = fc.querySelector("#c-oka"); if (oka) { const l = oka.closest("label"); l.removeAttribute("style"); l.className = "v9m-l v9m-ok"; const g3 = document.createElement("div"); g3.className = "v9m-g"; g3.appendChild(l); f.appendChild(g3); }
    const id = ok.dataset.id;
    if (id && typeof feuilleCliente === "function") { const r = dom(`<button class="v9m-ret" type="button">Revenir à sa fiche</button>`).firstChild; r.onclick = () => feuilleCliente(id); ok.after(r); }
    const sup = fc.querySelector("[data-sup]"); if (sup) sup.removeAttribute("style"), sup.classList.add("v9m-sup");
  };
  new MutationObserver(() => requestAnimationFrame(() => { const fc = E.querySelector(".feuille .fc"); if (fc) { fiche(fc); modifier(fc); } })).observe(E, { childList: true, subtree: true });
  /* 09/12 (couleur-1er.js) : ouvrir le Nuancier de n'importe quel écran (la liste des couleurs est fabriquée avec Réglages) */
  window.__nuancier = () => { try { VUES.re(); } catch (x) {} if (!FEN.couleur) return false; montre("couleur"); return true; };
  window.__v9Modif = () => { const fc = E.querySelector(".feuille .fc"); if (fc) { fiche(fc); modifier(fc); } };   /* 07/12 : « Ajouter » le numéro (fiche.js) habille tout de suite, pour garder le curseur dans « Téléphone » */

  /* ---------- Mes prestations comme la maquette v9 : recherche + rond « + », Tout / Prestations / Petits plus, le prix à droite ---------- */
  let prFrais = false;
  const FORME_PR = "couleur";   /* 10/12 soir : Marie a choisi B (« B, en couleur »). seg = A (gris, pastille blanche, comme l'iPhone) · couleur = B · puces = C · texte = D · pil = l'interrupteur */
  document.addEventListener("click", e => { const t = e.target; if (t.closest && !t.closest(".feuille") && t.closest("[data-a]")) prFrais = true; }, true);
  const prestas = fc => {
    const ong = fc.querySelector(".cs-ong"), haut = fc.querySelector(".pr-haut"); if (!ong || !haut) return;
    if (!fc.dataset.v9pr) { fc.dataset.v9pr = "1"; fc.classList.add("v9-pr2");
      const h = fc.querySelector(":scope>h3"); if (h) h.textContent = "Mes prestations";
      const so = fc.querySelector(":scope>.sous"); if (so) so.textContent = "Le prix et le temps de chaque prestation"; }
    /* 10/12 (Marie : « Prestations et prix, mets pas "Tout", mets comme les pilules on/off qu'on aime bien, et juste Prestations et Options ») :
       plus de « Tout » ; la pilule-interrupteur de Nouveau rendez-vous (Cliente → Perso, nouveau-rdv.js) : « Prestations » (rond blanc à gauche)
       → touchée, le rond glisse à droite, elle prend la couleur de l'appli et dit « Options ». Les onglets d'origine restent (cachés) : la pilule les touche. */
    if (ong.dataset.cur !== "presta" && ong.dataset.cur !== "plus") { const b = ong.querySelector('[data-cs-ong="presta"]'); if (b) b.click(); }
    /* 10/12 soir (Marie : « non, prestations ça va pas, propose d'autres formes ») : la forme se choisit ici (FORME_PR, plus haut) ;
       « pil » = la pilule-interrupteur ci-dessous ; les autres gardent les 2 onglets d'origine (Prestations 6 · Options 2), dessinés en CSS (pr-f-…) */
    if (FORME_PR !== "pil") { if (!ong.classList.contains("pr-f-" + FORME_PR)) ong.classList.add("pr-f-" + FORME_PR); }
    let pil = FORME_PR === "pil" ? ong.querySelector(".pr-pil") : true;
    if (!pil) { ong.classList.add("pr-pilon");
      pil = dom(`<button type="button" class="pr-pil" role="switch" aria-label="Voir les options"><i></i><span class="c">Prestations</span><span class="p">Options</span></button>`).firstChild;
      pil.onclick = e => { e.stopPropagation(); const b = ong.querySelector(`[data-cs-ong="${ong.dataset.cur === "plus" ? "presta" : "plus"}"]`); if (b) b.click(); };
      ong.appendChild(pil); }
    const opt = ong.dataset.cur === "plus";
    if (FORME_PR === "pil") { if (pil.classList.contains("on") !== opt) { void pil.offsetWidth; pil.classList.toggle("on", opt); }
      pil.setAttribute("aria-checked", opt); }
    /* 20/12 : on regarde si elle est DÉJÀ juste après la recherche (avant : « parentElement !== haut », toujours vrai après haut.after → la barre
       était redéplacée à chaque image, sans fin, tant que Mes prestations était ouverte : la fenêtre ramait, 7 images/s au lieu de 60 dans Edge) */
    if (haut.nextElementSibling !== ong) haut.after(ong);   // sous la recherche, comme la maquette
    const plus = haut.querySelector(".pr-plus"), rang = haut.querySelector(".pr-rang");
    if (plus && rang && !rang.querySelector(".v9-pr-plus")) { const b = dom(`<button type="button" class="v9-pr-plus" aria-label="Ajouter une prestation"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`).firstChild;
      /* 17/12 (Marie, D322) : le « + » ouvre un petit menu « Une prestation / Une option » (au lieu du choix dans la fiche) */
      b.setAttribute("aria-haspopup", "menu"); b.setAttribute("aria-expanded", "false");
      b.onclick = e => { e.stopPropagation(); if (rang.querySelector(".v9-nv:not(.part)")) return nvFerme();
        const m = dom(`<div class="v9-nv" role="menu"><button type="button" role="menuitem" data-v9-nv="presta">Une prestation</button><button type="button" role="menuitem" data-v9-nv="plus">Une option</button></div>`).firstChild;
        m.onclick = ev => { const c = ev.target.closest("[data-v9-nv]"); if (!c) return; ev.stopPropagation(); m.remove(); b.setAttribute("aria-expanded", "false");
          const o = fc.querySelector(".cs-ong"), f = c.dataset.v9Nv, t = o && o.querySelector(`[data-cs-ong="${f}"]`); if (t && o.dataset.cur !== f) t.click();
          const p = fc.querySelector(".pr-haut .pr-plus"); if (p) p.click(); };
        rang.appendChild(m); b.setAttribute("aria-expanded", "true"); };
      rang.appendChild(b); }
    const pp = fc.querySelector('[data-cs-sec="plus"]>.cs-st'); if (pp && !pp.querySelector("small")) pp.insertAdjacentHTML("beforeend", "<small>avec une prestation</small>");
    fc.querySelectorAll(".ligne[data-cs-p]:not([data-v9pr])").forEach(l => { l.dataset.v9pr = "1"; const sp = l.querySelector(".t>span"); if (!sp) return;
      const parts = sp.textContent.split("·").map(x => x.trim()), prix = parts.find(x => /€/.test(x)), em = l.querySelector(":scope>em");
      sp.textContent = parts.filter(x => x !== prix).join(" · ");
      const val = em ? em.textContent.replace(/^\+\s*/, "") : prix; if (em) em.remove();
      if (val) l.querySelector(".t").insertAdjacentHTML("afterend", `<em class="v9-prix">${val}</em>`); });
    if (prFrais && ong.dataset.cur !== "presta") { prFrais = false; const b = ong.querySelector('[data-cs-ong="presta"]'); if (b) b.click(); } else prFrais = false;   /* 10/12 : chaque ouverture repart sur Prestations */
  };
  const nvFerme = () => { const m = E.querySelector(".v9-nv:not(.part)"); if (!m) return; m.classList.add("part"); setTimeout(() => m.remove(), 130);
    const b = E.querySelector(".v9-pr-plus"); if (b) b.setAttribute("aria-expanded", "false"); };
  /* menu ouvert : toucher à côté le referme, sans ouvrir ce qui est dessous */
  addEventListener("click", e => { const t = e.target; if (!t.closest || !E.querySelector(".v9-nv:not(.part)") || t.closest(".v9-nv,.v9-pr-plus")) return;
    e.preventDefault(); e.stopPropagation(); nvFerme(); }, true);
  new MutationObserver(() => requestAnimationFrame(() => { const fc = E.querySelector(".feuille .fc"); if (fc) prestas(fc); })).observe(E, { childList: true, subtree: true });
  const st = document.createElement("style"); st.id = "v9-ecrans-css";
  st.textContent = `
html.v9 #E .vue[data-p="ag"] .av-tj{background:none!important;box-shadow:none!important;color:var(--n9-gris,#6E7A8E)!important}
html.v9 #E .vue[data-p="ag"] .av-tj b{display:grid;place-items:center;width:32px;height:32px;margin:4px auto 0;border-radius:50%;font:500 16px Jost,sans-serif}
html.v9 #E .vue[data-p="ag"] .av-tj.auj b{color:var(--n9-bleu,#2F4C7A)}
html.v9 #E .vue[data-p="ag"] .av-tj.v9-sel b{background:var(--n9-nuit,#1C2B4B);color:#fff}
html.v9 #E .vue[data-p="ag"] button[data-av-j]:not(.av-tj){background:none!important;color:var(--n9-nuit,#1C2B4B)!important;box-shadow:none!important;border-radius:0!important;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding-top:6px!important}
html.v9 #E .vue[data-p="ag"] button[data-av-j]:not(.av-tj)>b{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font:500 16px Jost,sans-serif}
html.v9 #E .vue[data-p="ag"] button[data-av-j].auj:not(.av-tj)>b{color:var(--n9-bleu,#2F4C7A)}
html.v9 #E .vue[data-p="ag"] button[data-av-j].v9-sel:not(.av-tj)>b{background:var(--n9-nuit,#1C2B4B);color:#fff}
html.v9 #E .vue[data-p="ag"] button[data-av-j] .v9-pts{font:700 11px/1 Jost,sans-serif;letter-spacing:1px;color:#7D889A;font-style:normal;height:10px}
html.v9 #E .v9-ar .ar-t{margin:22px 0 10px}
html.v9 #E .v9-ar .ar-t b{font:500 17px Jost,sans-serif;letter-spacing:0;text-transform:none;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .v9-ar .ar-t small{font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html.v9 #E .v9-ar .ar{flex-direction:row;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scroll-padding:0 16px;padding:2px 16px 10px;margin:0 -16px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
html.v9 #E .v9-ar .ar::-webkit-scrollbar{display:none}
html.v9 #E .v9-ar .ar>div{flex:none;scroll-snap-align:start}
html.v9 #E .v9-ar .ar-c{width:116px;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:14px 8px 12px;border:1.5px solid transparent;border-radius:20px;background:#fff;box-shadow:0 1px 2px rgba(28,43,75,.06)}
html.v9 #E .v9-ar .ar-c .av{width:52px;height:52px;font-size:19px;background:var(--n9-past,#E6F1FB);color:var(--n9-bleu,#2F4C7A)}
html.v9 #E .v9-ar .ar-c .tx{width:100%}
html.v9 #E .v9-ar .ar-c .tx b{font:500 14.5px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .v9-ar .ar-c .tx span{font:400 12px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html.v9 #E .v9-ar .ar-c .tx span+span{display:none}
html.v9 #E .v9-ar .ar-c .plus{display:none}
html.v9 #E .v9-ar .ar-c.on{border-color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .v9-ar .ar>div>.ar-ok{display:none}
html.v9 #E .v9-ar>.ar-ok p{background:var(--n9-past,#E6F1FB)}
html.v9 #E .v9-ar>.ar-ok .btn{background:var(--n9-nuit,#1C2B4B);color:#fff;border-radius:26px}
html.v9 #E .v9-ar .ar-note{font-size:12.5px;color:var(--n9-gris,#6E7A8E)}
/* 05/12 (Marie : « les ronds en mode transparent, juste les ronds, pas quand on clique dessus ») : tous les ronds du haut transparents comme ceux du Planning (Fermer mon salon, Mes dispos) */
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle{width:40px!important;height:40px!important;border-radius:50%!important;border:0!important;background:rgba(255,255,255,.7)!important;color:var(--n9-nuit,#1C2B4B)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 2px 10px rgba(28,43,75,.08)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;display:grid!important;place-items:center;position:relative;padding:0!important;transition:transform .12s ease-out}
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle:active{transform:scale(.9)}
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle>svg{width:20px!important;height:20px!important}
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle::before,html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle::after{display:none!important}
html.v9 #E .v9-q{font:500 20px/1 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.v9-bulle>:is(i,.v-badge){position:absolute!important;top:-3px!important;right:-3px!important;left:auto!important;bottom:auto!important;min-width:18px!important;height:18px!important;border-radius:9px!important;background:#5B7AAA!important;color:#fff!important;font:500 11px/18px Jost,sans-serif!important;font-style:normal!important;text-align:center;padding:0 5px!important;box-sizing:border-box;box-shadow:0 0 0 2px var(--n9-fond,#EEF3F8)!important;display:block!important}
html.v9 #E .vue[data-p=ag] .v-haut-ag>:is(.tete,.nav-sem){max-height:120px;overflow:hidden;transition:max-height .32s cubic-bezier(.32,.72,0,1),opacity .2s ease-out,margin .32s cubic-bezier(.32,.72,0,1),padding .32s cubic-bezier(.32,.72,0,1)}
html.v9 #E .vue[data-p=ag].v9-replie .v-haut-ag>:is(.tete,.nav-sem){max-height:0!important;opacity:0;margin-top:0!important;margin-bottom:0!important;padding-top:0!important;padding-bottom:0!important;pointer-events:none}
@media (prefers-reduced-motion:reduce){html.v9 #E .vue[data-p=ag] .v-haut-ag>:is(.tete,.nav-sem){transition:opacity .2s}}
html.v9 #E .fc:has(.fi-sw [data-o=fiche].on) #tpl{display:none!important}
html.v9 #E .fc .v9m-ic{width:32px;height:32px;border-radius:9px;background:var(--n9-past,#E6F1FB);color:var(--n9-nuit,#1C2B4B);display:grid;place-items:center;flex:none}
html.v9 #E .fc .v9m-ic svg{width:18px!important;height:18px!important}
html.v9 #E .fc .fp-env[data-v9m]{display:flex!important;align-items:center;gap:12px;text-align:left}
html.v9 #E .fc .fp-env[data-v9m]>span:last-child{display:flex;flex-direction:column;font-size:16px}
html.v9 #E .fc .fp-env[data-v9m] small{font-size:12.5px;color:var(--n9-gris,#6B7A90);margin-top:2px}
html.v9 #E .fc .cf[data-v9m]{display:none!important}
html.v9 #E .fc .v9-fid{background:#fff;border-radius:18px;padding:16px;margin:8px 0 12px}
html.v9 #E .fc .v9-fid .l1,html.v9 #E .fc .v9-fid .l2{display:flex;justify-content:space-between;align-items:baseline;gap:10px}
html.v9 #E .fc .v9-fid .l1 b{font:400 16px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc .v9-fid .l1 span,html.v9 #E .fc .v9-fid .l2>span{font-size:13px;color:var(--n9-gris,#6B7A90)}
/* 19/12 (Marie : « au lieu de petits tirets, je pense qu'on devrait faire des ronds ») : les visites en petits ronds, comme l'image envoyée à la cliente
   (cartes.js) : rond vide au trait fin ; visite faite = rond pâle + petit point ; le dernier = le cadeau dans un rond. Une ligne jusqu'à 10, deux au-delà. */
html.v9 #E .fc .v9-fid .pts{display:grid;grid-template-columns:repeat(var(--c,10),minmax(0,1fr));gap:8px 6px;justify-items:center;align-items:center;margin:16px 0 14px;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc .v9-fid .pts i,html.v9 #E .fc .v9-fid .pts svg{width:100%;max-width:26px;height:auto;aspect-ratio:1;border-radius:50%;box-sizing:border-box;border:1px solid #DCE2EA;background:#fff;transition:none;position:relative}
html.v9 #E .fc .v9-fid .pts i.ok{background:var(--n9-past,#E6F1FB);border-color:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 28%,var(--n9-past,#E6F1FB))}
html.v9 #E .fc .v9-fid .pts i.ok:after{content:"";position:absolute;inset:0;margin:auto;width:28%;height:28%;border-radius:50%;background:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc .v9-fid .pts svg{padding:4px;border-color:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 45%,#fff);stroke-width:1.6}
html.v9 #E .fc .v9-fid .v9-fid-env{all:unset;cursor:pointer;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc .fi-t3[data-v9m]>div{display:flex!important;flex-direction:column-reverse;gap:4px;padding:16px!important;border-radius:18px}
html.v9 #E .fc .fi-t3[data-v9m] b{font:400 24px/1.1 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc .fi-t3[data-v9m] small{font-size:12.5px!important;color:var(--n9-gris,#6B7A90)!important;text-transform:none!important;letter-spacing:0!important}
html.v9 #E .fc .ph-bloc[data-v9m]{background:none!important;padding:0!important;display:flex!important;flex-wrap:wrap;gap:10px;box-shadow:none!important}
html.v9 #E .fc .ph-bloc[data-v9m]>.t{display:contents!important}
html.v9 #E .fc .v9-ph-t{flex:0 0 100%;display:flex;justify-content:space-between;align-items:baseline;font:400 20px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);margin:14px 2px 0}
html.v9 #E .fc .v9-ph-t small{font-size:13px;color:var(--n9-gris,#6B7A90)}
html.v9 #E .fc .ph-bloc[data-v9m] [data-ph="ajout"]{all:unset;cursor:pointer;flex:none;width:96px;height:128px;border-radius:16px;border:1.5px dashed var(--n9-ciel,#B8C6DA);background:rgba(255,255,255,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:var(--n9-nuit,#1C2B4B);font:400 13px/1.25 Jost,sans-serif;text-align:center;box-sizing:border-box}
html.v9 #E .fc .ph-bloc[data-v9m] .ph-rang{flex:1;min-width:0;display:flex;gap:10px;overflow-x:auto;margin:0!important;padding:0!important}
html.v9 #E .fc .ph-bloc[data-v9m] .ph-rang:empty{display:none}
html.v9 #E .fc .ph-bloc[data-v9m] .ph-rang>*{flex:none;width:96px!important;height:128px!important;border-radius:16px!important;overflow:hidden}
html.v9 #E .fc .ph-bloc[data-v9m] .ph-rang img{width:100%;height:100%;object-fit:cover}
html.v9 #E .fc .v9-vis .fi-lg[data-rdv]{display:flex!important;align-items:center;gap:12px}
html.v9 #E .fc .v9-vis .fi-lg[data-rdv]>div{flex:1;font-size:16px}
html.v9 #E .fc .v9-vis .fi-lg em{font-style:normal!important}
html.v9 #E .fc.v9-mod .v9m-g{display:block!important;width:100%!important;background:#fff;border-radius:18px;margin:12px 0 0;overflow:hidden}
html.v9 #E .fc.v9-mod .v9m-l{display:flex!important;flex-direction:row!important;width:100%!important;flex:none!important;float:none!important;height:auto!important;max-width:none!important;box-sizing:border-box;text-align:left!important;align-items:center;gap:12px;min-height:52px;padding:0 16px;margin:0!important;font:400 15px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;text-transform:none!important;letter-spacing:0!important;position:relative}
html.v9 #E .fc.v9-mod .v9m-g .duo2{display:contents!important}
html.v9 #E .fc.v9-mod .v9m-l::before{content:"";position:absolute;left:16px;right:0;top:0;height:.5px;background:#E3E8EF}
html.v9 #E .fc.v9-mod .v9m-g>.v9m-l:first-child::before,html.v9 #E .fc.v9-mod .v9m-g>.duo2:first-child>.v9m-l:first-child::before{display:none}
html.v9 #E .fc.v9-mod .v9m-l>span{flex:0 0 104px;height:auto!important;margin:0!important;padding:0!important;font:inherit!important;color:inherit!important}
html.v9 #E .fc.v9-mod .v9m-l input:not([type=checkbox]){width:auto!important;height:auto!important;text-align:left!important}
html.v9 #E .fc.v9-mod .v9m-l input:not([type=checkbox]){flex:1;min-width:0;border:0!important;background:none!important;box-shadow:none!important;padding:14px 0!important;margin:0!important;font:400 16px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;outline:none;-webkit-appearance:none;appearance:none;min-height:0}
html.v9 #E .fc.v9-mod .v9m-l input::placeholder{color:#AEB8C6}
html.v9 #E .fc.v9-mod .v9m-ok{padding:12px 16px;font-size:14px!important}
html.v9 #E .fc.v9-mod .v9m-ok input{width:22px;height:22px;flex:none;accent-color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc.v9-mod [data-a="cli-ok"]{margin-top:16px!important;width:100%;border-radius:999px!important;background:var(--n9-nuit,#1C2B4B)!important;min-height:54px}
html.v9 #E .fc.v9-mod .v9m-ret{all:unset;cursor:pointer;display:block;margin:14px auto 0;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris,#6B7A90)}
html.v9 #E .fc.v9-mod .v9m-sup{display:block;margin:18px auto 0;color:#A33A2E;font-size:13.5px;text-decoration:none!important;background:none;border:0}
html.v9 #E .fc.v9-mod>h3{text-align:left!important;font:700 24px/1.2 LoginailTitre,Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;margin:2px 44px 0 0!important}
html.v9 #E .fc.v9-pr2>h3{text-align:left!important;font:700 24px/1.2 LoginailTitre,Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;margin:2px 44px 0 0!important}
html.v9 #E .fc.v9-pr2>.sous{text-align:left!important;margin:4px 0 0!important;font-size:14px;color:var(--n9-gris,#6B7A90)}
html.v9 #E .fc.v9-pr2 .pr-haut .pr-plus{display:none!important}
html.v9 #E .fc.v9-pr2 .pr-rang{display:flex;align-items:center;gap:10px;margin-top:16px}
html.v9 #E .fc.v9-pr2 .pr-rang .cherche{flex:1;background:rgba(118,128,150,.12)!important;box-shadow:none!important;border:0!important;border-radius:12px!important;min-height:40px}
html.v9 #E .fc.v9-pr2 .pr-rang .cherche input::placeholder{color:#7D8799}
/* 10/12 (Marie : « le rond + doit changer de couleur selon l'appli ») : ce « + » aussi prend la couleur de l'appli (--v-acc), comme celui du Planning */
html.v9 #E .fc.v9-pr2 .v9-pr-plus{all:unset;cursor:pointer;flex:none;width:40px;height:40px;border-radius:50%;background:var(--v-acc,#2F4C7A);color:#fff;display:grid;place-items:center;transition:transform .12s ease-out}
html.v9 #E .fc.v9-pr2 .v9-pr-plus:active{transform:scale(.9)}
html.v9 #E .fc.v9-pr2 .pr-rang{position:relative}
html.v9 #E .v9-nv{position:absolute;right:0;top:calc(100% + 8px);z-index:30;width:200px;padding:5px;box-sizing:border-box;background:#fff;border-radius:16px;box-shadow:0 16px 36px -12px rgba(20,32,56,.34),0 0 0 .5px rgba(20,32,56,.1);transform-origin:top right;animation:v9-nv .18s cubic-bezier(.2,.8,.2,1) both}
html.v9 #E .v9-nv.part{animation:v9-nv-part .12s ease-in both;pointer-events:none}
html.v9 #E .v9-nv button{all:unset;box-sizing:border-box;display:block;width:100%;min-height:46px;padding:13px 14px;border-radius:11px;font:inherit;font-size:15px;line-height:20px;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9-nv button{position:relative}
html.v9 #E .v9-nv button+button::before{content:"";position:absolute;left:14px;right:14px;top:0;height:1px;transform:scaleY(.5);background:rgba(20,32,56,.16)}
html.v9 #E .v9-nv button:active{background:rgba(118,128,150,.14)}
html.v9 #E .v9-nv button:active::before,html.v9 #E .v9-nv button:active+button::before{opacity:0}
@keyframes v9-nv{from{opacity:0;transform:scale(.92)}}
@keyframes v9-nv-part{to{opacity:0;transform:scale(.96)}}
@media (prefers-reduced-motion:reduce){html.v9 #E .v9-nv,html.v9 #E .v9-nv.part{animation-name:v9-nv-fondu}@keyframes v9-nv-fondu{from{opacity:0}}}
html.v9 #E .fc.v9-pr2 .cs-ong{background:rgba(118,128,150,.12)!important;border-radius:11px!important;padding:3px!important;margin:14px 0 6px!important}
html.v9 #E .fc.v9-pr2 .cs-ong>i{display:none!important}
html.v9 #E .fc.v9-pr2 .cs-ong button{border-radius:9px!important;padding:8px 0!important;font:400 14px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;transition:background .2s,box-shadow .2s}
html.v9 #E .fc.v9-pr2 .cs-ong button.on{background:#fff!important;box-shadow:0 1px 4px rgba(28,43,75,.12)}
html.v9 #E .fc.v9-pr2 .cs-ong button small{display:none}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-pilon{display:flex!important;background:none!important;padding:0!important;border-radius:0!important;margin:12px 0 6px!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-pilon>button[data-cs-ong]{display:none!important}
html.v9 #E .fc.v9-pr2:has(.pr-pilon,.cs-ong[class*="pr-f-"]) :is([data-cs-sec="presta"],[data-cs-sec="plus"])>.cs-st{display:none!important}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil{position:relative;display:block;flex:none;width:140px;height:44px;margin:0;padding:0!important;border:0;border-radius:22px!important;background:rgba(118,118,128,.14)!important;box-shadow:none!important;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .25s ease}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil::after{content:"";position:absolute;inset:-4px -6px}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil i{position:absolute;top:3px;left:3px;width:38px;height:38px;border-radius:19px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.06);transform-origin:left center;transition:transform .38s cubic-bezier(.25,1,.35,1)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil span{position:absolute;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font:500 15px Jost,sans-serif;transition:opacity .2s ease,transform .34s cubic-bezier(.25,1,.35,1)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil .c{left:44px;right:8px;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil .p{left:8px;right:44px;color:#fff;opacity:0;transform:translateX(-10px)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil.on{background:var(--v-acc,#2F4C7A)!important}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil.on i{transform:translateX(96px);transform-origin:right center}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil.on .c{opacity:0;transform:translateX(10px)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil.on .p{opacity:1;transform:none}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil:active i{transform:scaleX(1.18)}
html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil.on:active i{transform:translateX(96px) scaleX(1.18)}
@media (prefers-reduced-motion:reduce){html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil i,html.v9 #E .fc.v9-pr2 .cs-ong .pr-pil span{transition:opacity .2s ease}}
/* 10/12 soir : les formes au choix de Prestations / Options (FORME_PR) ; les 2 onglets d'origine avec leur nombre, la pastille <i> glisse (contenu.js) */
html.v9 #E .fc.v9-pr2 .cs-ong[class*="pr-f-"] button small{display:inline!important;font-size:12px;font-weight:400;opacity:.55;margin-left:5px}
html.v9 #E .fc.v9-pr2 .cs-ong:is(.pr-f-seg,.pr-f-couleur)>i{display:block!important;top:3px!important;bottom:3px!important;left:3px!important;width:calc(50% - 3px)!important;border-radius:9px!important;transition:transform .32s cubic-bezier(.32,.72,0,1)!important}
html.v9 #E .fc.v9-pr2 .cs-ong:is(.pr-f-seg,.pr-f-couleur) button{background:none!important;box-shadow:none!important;padding:9px 0!important;font:500 15px/1.3 Jost,sans-serif!important;transition:color .2s!important}
/* A · comme l'iPhone : rail gris, pastille blanche */
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-seg{background:rgba(118,118,128,.12)!important;border-radius:12px!important;padding:3px!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-seg>i{background:#fff!important;box-shadow:0 3px 8px rgba(0,0,0,.12),0 1px 1px rgba(0,0,0,.04)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-seg button{color:var(--n9-nuit,#1C2B4B)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-seg button:not(.on){color:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 60%,transparent)!important}
/* B · rail blanc, pastille de la couleur de l'appli */
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-couleur{background:rgba(255,255,255,.75)!important;border-radius:23px!important;padding:3px!important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 4px 14px color-mix(in srgb,var(--v-acc,#2F4C7A) 10%,transparent)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-couleur>i{border-radius:20px!important;background:var(--v-acc,#2F4C7A)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-couleur button{border-radius:20px!important;color:var(--n9-nuit,#1C2B4B)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-couleur button.on{color:#fff!important}
/* C · deux puces séparées : celle choisie pleine (couleur de l'appli), l'autre en verre */
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-puces{background:none!important;padding:0!important;gap:8px;border-radius:0!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-puces>i{display:none!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-puces button{flex:none!important;height:40px;padding:0 18px!important;border-radius:20px!important;font:500 15px/1 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;background:rgba(255,255,255,.8)!important;box-shadow:inset 0 0 0 1px rgba(28,43,75,.08)!important;transition:background-color .2s,color .2s,transform .12s!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-puces button.on{background:var(--v-acc,#2F4C7A)!important;color:#fff!important;box-shadow:none!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-puces button:active{transform:scale(.96)}
/* D · deux titres : celui choisi en foncé, l'autre en gris */
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-texte{background:none!important;padding:0!important;gap:22px;border-radius:0!important;margin:16px 2px 8px!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-texte>i{display:none!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-texte button{flex:none!important;padding:4px 0!important;background:none!important;box-shadow:none!important;border-radius:0!important;font:700 21px/1.2 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.01em;color:color-mix(in srgb,var(--n9-nuit,#1C2B4B) 32%,transparent)!important;transition:color .2s!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-texte button.on{color:var(--n9-nuit,#1C2B4B)!important}
html.v9 #E .fc.v9-pr2 .cs-ong.pr-f-texte button small{font:400 13px Jost,sans-serif;letter-spacing:0}
@media (prefers-reduced-motion:reduce){html.v9 #E .fc.v9-pr2 .cs-ong[class*="pr-f-"]>i{transition:none!important}}
html.v9 #E .fc.v9-pr2 [data-cs-sec]>.cs-sp{display:none!important}
html.v9 #E .fc.v9-pr2 :is([data-cs-sec="presta"],[data-cs-sec="plus"])>.cs-st{display:flex!important;justify-content:space-between;align-items:baseline;font:400 20px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;text-transform:none!important;letter-spacing:0!important;margin:22px 4px 10px!important}
html.v9 #E .fc.v9-pr2 .cs-st small{font-size:13px;color:var(--n9-gris,#6B7A90)}
html.v9 #E .fc.v9-pr2 .ligne[data-cs-p]{display:flex;align-items:center;gap:10px}
html.v9 #E .fc.v9-pr2 .ligne[data-cs-p] .t{flex:1;font-size:16px}
html.v9 #E .fc.v9-pr2 .ligne[data-cs-p] .t span{font-size:13px}
html.v9 #E .fc.v9-pr2 .ligne .cs-em{display:none!important}
html.v9 #E .fc.v9-pr2 .v9-prix{font:400 16px/1.3 Jost,sans-serif!important;font-style:normal!important;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .v9l-k{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em;color:var(--n9-nuit,#1C2B4B)!important;padding:28px 4px 10px!important;margin:0!important;text-transform:none!important;background:none!important}
html.v9 #E .v9l-liste{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
@supports (corner-shape:squircle){html.v9 #E .v9l-liste{corner-shape:squircle}}
html.v9 #E .v9l{position:relative;display:flex;align-items:center;gap:14px;padding:12px 16px;min-height:60px;box-sizing:border-box;cursor:pointer;background:#fff;-webkit-user-select:none;user-select:none;transition:background .15s}
html.v9 #E .v9l:active{background:color-mix(in srgb,var(--n9-past,#E6F1FB) 60%,#fff);transition:none}
html.v9 #E .v9l.fixe{cursor:default}html.v9 #E .v9l.fixe:active{background:#fff}
html.v9 #E .v9l+.v9l::before{content:"";position:absolute;top:0;left:64px;right:0;border-top:.5px solid rgba(31,43,64,.08)}
html.v9 #E .v9l-ico{width:34px;height:34px;border-radius:10px;background:var(--n9-past,#E6F1FB);display:grid;place-items:center;flex:none;color:var(--n9-bleu,#2F4C7A)}
/* 07/12 : la ligne rattachée à l'interrupteur du dessus (ex. « Mon message de rappel » sous « Rappel SMS la veille ») : même retrait que le texte, sans pastille, sans trait au-dessus */
html.v9 #E .v9l.v9l-sous{min-height:48px;padding-top:4px;padding-bottom:10px}
html.v9 #E .v9l:is([data-a="nom-salon"],[data-a="mon-insta"]) .v9l-txt{flex:1 0 auto;white-space:nowrap}
html.v9 #E .v9l:is([data-a="nom-salon"],[data-a="mon-insta"]) .v9l-val{flex:0 1 auto;min-width:0;max-width:none;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.v9 #E .v9l.v9l-sous .v9l-ico{visibility:hidden;height:0}
html.v9 #E .v9l.v9l-sous .v9l-txt b{font-weight:400;font-size:15px;color:var(--n9-bleu,#2F4C7A)}
html.v9 #E .v9l.v9l-sous::before,html.v9 #E .v9l.v9l-sous::after{border-top:0!important;box-shadow:none!important}
html.v9 #E .v9l-txt{flex:1;min-width:0}
html.v9 #E .v9l-txt b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .v9l-txt span{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin-top:2px}
html.v9 #E .v9l-val{font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);flex:none}
html.v9 #E .v9l-val.fort{color:var(--n9-bleu,#2F4C7A);font-weight:500}
html.v9 #E .v9l-chev{color:#B4BDCA;flex:none}
html.v9 #E .v9l-plus{flex:none;display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:99px;background:var(--n9-past,#E6F1FB);color:var(--n9-bleu,#2F4C7A);font:500 12.5px Jost,sans-serif;white-space:nowrap}
html.v9 #E .v9l-sw{flex:none;display:flex}
html.v9 #E :is(.v9l-sw,.v9sh) .sw{margin:0!important;position:relative!important;width:64px!important;height:28px!important;border-radius:99px!important;border:0!important;background:#E3E8EF!important;flex:none;padding:0;box-shadow:none!important;transition:background-color .2s}
html.v9 #E :is(.v9l-sw,.v9sh) .sw.on{background:var(--n9-bleu,#2F4C7A)!important}
html.v9 #E :is(.v9l-sw,.v9sh) .sw::before{display:none!important}
html.v9 #E :is(.v9l-sw,.v9sh) .sw::after{content:""!important;display:block!important;position:absolute!important;top:2px!important;left:2px!important;width:38px!important;height:24px!important;border-radius:99px!important;background:#fff!important;box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.08)!important;transform:none!important;transition:left .25s cubic-bezier(.3,1.2,.5,1)!important}
html.v9 #E :is(.v9l-sw,.v9sh) .sw.on::after{left:24px!important}
html.v9 #E .v9l-mes{flex-wrap:wrap;gap:10px 14px}
html.v9 #E .v9l-mes .ag-sel{flex:1 0 100%;display:flex;align-items:center;gap:10px;padding:2px 0 4px 48px;font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html.v9 #E .v9l-mes select{flex:1;min-width:0;height:44px;font:500 16px Jost,sans-serif;border:0;background:var(--n9-past,#E6F1FB);border-radius:12px;padding:0 12px;color:var(--n9-nuit,#1C2B4B);text-align:center;text-align-last:center;-webkit-appearance:none;appearance:none;cursor:pointer}
html.v9 #E .v9l-deco{display:block;margin:28px auto 8px;border:0;background:none;font:500 16px Jost,sans-serif;color:var(--n9-bleu,#2F4C7A);padding:10px 20px}
/* 17/12 soir : la fenêtre « Mon compte » (FEN.compte) : abonnement + restaurer, puis Se déconnecter, puis Supprimer mon compte en rouge, chacun à part */
html.v9 #E .v9sh .v9l-liste + .v9l-liste.v9-mc-bas{margin-top:14px}
html.v9 #E .v9-mc-b{display:block;width:100%;min-height:56px;border:0;background:#fff;font:500 16px Jost,sans-serif;color:var(--n9-bleu,#2F4C7A);text-align:center;cursor:pointer;transition:background .15s}
html.v9 #E .v9-mc-b:active{background:color-mix(in srgb,var(--n9-past,#E6F1FB) 60%,#fff)}
html.v9 #E .v9-mc-rouge .v9l b,html.v9 #E .v9-mc-rouge .v9l-ico{color:#C2413B!important}
/* 17/12 soir : les 7 choses de Loginail Plus sur la carte du haut de Réglages (v9.js), sans abonnement */
html.v9 #E .pro-carte.v9-plus .p7{list-style:none;margin:12px 0 2px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}
html.v9 #E .pro-carte.v9-plus .p7 li{display:flex;align-items:center;gap:8px;min-width:0;font:400 14.5px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);text-align:left}
html.v9 #E .pro-carte.v9-plus .pro-prix b{font-weight:600}
html.v9 body #E .vue[data-p="re"] .pro-carte.v9-plus{padding:18px 18px 16px!important}
html.v9 body #E .pro-carte.v9-plus .pro-b{margin-top:12px!important}
@media (max-width:350px){html.v9 #E .pro-carte.v9-plus .p7{gap:8px 6px}html.v9 #E .pro-carte.v9-plus .p7 li{font-size:13px;gap:5px;letter-spacing:-.01em}html.v9 #E .pro-carte.v9-plus .p7 i{width:22px!important;height:22px!important;border-radius:7px!important}html.v9 #E .pro-carte.v9-plus .p7 i svg{width:14px;height:14px}}
html.v9 #E .pro-carte.v9-plus .p7 i{flex:none;width:26px;height:26px;border-radius:9px;display:grid;place-items:center;font-style:normal;background:var(--n9-past,#E6F1FB);color:var(--n9-bleu,#2F4C7A)}   /* comme les icônes des lignes (.v9l-ico) : la couleur de l'appli */
html.v9 #E .v9sh h3{font:700 22px/1.15 LoginailTitre,Jost,sans-serif;margin:4px 40px 2px 0;color:var(--n9-nuit,#1C2B4B);text-align:left}
html.v9 #E .v9sh-s{color:var(--n9-gris,#6E7A8E);margin:0 0 16px;font-size:15px}
/* 10/12 (Marie, captures de « L'agenda suit mes horaires », « SMS d'anniversaire »… : la croix et la case blanche mordaient sur le titre) :
   le titre prend la hauteur du rond de la croix (36 px), centré sur lui comme sur l'iPhone, jamais dessous ; la 1re case commence 14 px plus bas. */
html.v9 body #E#E .feuille .fc>.v9sh>h3{display:flex!important;align-items:center!important;min-height:36px!important;margin:0 48px 14px 0!important}
html.v9 body #E#E .feuille .fc>.v9sh>h3+.v9sh-s{margin-top:-8px!important}
html.v9 #E .v9sh .k{font:500 17px Jost,sans-serif!important;text-transform:none!important;margin:18px 0 8px!important}
html.v9 #E .v9sh-pal{display:grid;grid-template-columns:repeat(4,1fr);gap:18px 10px;justify-items:center;padding:8px 0 10px}
html.v9 #E .v9sh-c{display:flex;flex-direction:column;align-items:center;gap:8px;font:400 13px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html.v9 #E .v9sh-c.on span{color:var(--n9-nuit,#1C2B4B);font-weight:500}
html.v9 #E .v9sh-pal [data-v-t]{width:54px!important;height:54px!important;border-radius:50%!important;overflow:hidden;box-shadow:0 0 0 1px rgba(28,43,75,.08)!important;outline:0!important}
html.v9 #E .v9sh-c.on [data-v-t]{box-shadow:0 0 0 2.5px #fff,0 0 0 4.5px var(--n9-nuit,#1C2B4B)!important}
`;
  document.head.appendChild(st);
})();
