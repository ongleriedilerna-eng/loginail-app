/* ===== 27/11 · D128 : la toute 1re ouverture de l'appli, LE COMPTE D'ABORD (Marie, 27/11 soir) =====
   Marie : « le premier écran, c'est l'écran de connexion », « d'abord, il faut qu'elle crée son compte […] comme sur toutes les applications »,
   « créer un compte ou j'ai déjà un compte […] même moi, j'aurais pas compris s'il y a juste l'adresse ».
   Maquettes qui font foi : site-perso-d127/idees/creer-dans-appli-2611/compte.html?v=b + compte-choix.html (B · Photo en haut, validée : « on va prendre la B »),
   premiere-ouverture.html (la grille des liens, le BAM), colonne.js (Personnaliser en colonne).
   Sur téléphone (appli iPhone, ou Safari sur téléphone), quand personne n'est connecté :
   0 · le choix : grande photo de pose + 3 charms, « L'appli des prothésistes / « Ton site, ton agenda, tes clientes. » », « Créer mon compte » / « J'ai déjà un compte ».
   1 · son e-mail (« Crée ton compte pro » ou « Contente de te revoir ») → 2 · le code en 6 cases (la suite arrive toute seule).
       « J'ai déjà un compte » : directement son Accueil. « Continuer avec Apple » : toujours affiché (voir apple() plus bas).
   3 · son prénom (écran à part) → 4 · « Enchantée, Marie » SUR UNE LIGNE (Marie : « Enchantée Marie sur une seule ligne ») + paillettes → « Créer mon site »
   5 · Colle ton lien (« Où trouver ton lien ? » en 2 rangées de 3) → 6 · la VRAIE création de loginail.fr, puis Personnaliser en « écran + colonne à droite »
   7 · Mets ton site en ligne = abonnement Apple, 49,99 € par mois sans engagement (modules/abonnement.js, D154 : plus de mois offert) ; l'appli reste gratuite (D140)
   8 · l'Accueil : « Ton site est en ligne ».
   Le « ça vibre et BAM » n'ouvre plus l'appli (Marie : « ça va être quand elle clique sur Mon site ») : c'est l'écran « Mon site » tant qu'elle n'a pas de site.
   Le compte existe dès le code, mais rien n'est écrit sur le serveur avant le paiement (il refuse) : son site reste dans le téléphone jusque-là.
   Sur ordinateur (20/12) : les mêmes écrans, dans le cadre téléphone. ?parcours = essai sans e-mail ni paiement (Apple simulé). */
(function () {
  const LOC = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITE = LOC ? "../" : "https://loginail.fr/", SITEO = LOC ? location.origin : "https://loginail.fr";
  const IMG = "loginail-app2/bienvenue/";
  try { setTimeout(() => { new Image().src = IMG + "vitrine-attente.webp"; }, 2500); } catch (e) {}   /* la photo de Mon site sans site, prête avant qu'elle y aille */
  const CLE = "loginail-po";
  /* « Continuer avec Apple » : TOUJOURS affiché (Marie, 27/11 : « tu ne caches pas, tu mets »). Dans l'appli iPhone : la vraie fenêtre Apple (Face ID),
     outil @capacitor-community/apple-sign-in (dépôt loginail-iphone) + Supabase signInWithIdToken. Ailleurs (Safari) ou si ce n'est pas encore réglé :
     « utilise ton adresse e-mail juste en dessous ». Réglages à faire : Apple Developer (Sign In with Apple sur fr.loginail.app) + Supabase › Apple (docs/RAPPELS.md 🍎). */
  const ESSAI = /[?&]parcours/.test(location.search);
  /* 27/11 (Marie : « tu vas faire comme ils veulent tous autour de la table ») : la version de la table est celle de l'appli ;
     ?avant montre l'ancienne pour comparer (à retirer quand Marie aura fini ses retouches) */
  const TABLE = !/[?&]avant/.test(location.search);
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lis = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const note = o => { try { localStorage.setItem(CLE, JSON.stringify(Object.assign(lis(), o))); } catch (e) {} };
  const oublie = () => { try { localStorage.removeItem(CLE); } catch (e) {} };
  const plein = () => document.documentElement.classList.contains("plein");
  const dort = ms => new Promise(r => setTimeout(r, ms));
  const PO = { ecran: "", tour: 0, mode: "cree", dansAppli: false };
  const Maj = s => String(s || "").trim().replace(/^./, c => c.toLocaleUpperCase("fr-FR"));

  /* ---------- le lien (mêmes règles que la création de loginail.fr, creer.js) ---------- */
  const lienDe = t => { t = String(t || "").trim(); const h = t.match(/https?:\/\/\S+/)?.[0]; if (h) return h;
    const n = t.split(/\s+/).find(m => /^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(m)); return n ? "https://" + n : ""; };
  const estInsta = l => /(^|\/\/|\.)(instagram\.com|instagr\.am|tiktok\.com|facebook\.com|fb\.com)/i.test(l);
  const AIDE = { g: "Dans Google Maps, ouvre ta fiche → « Partager » → « Copier le lien ».", p: "Sur Planity, ouvre la page de ton salon → « Partager » (ou copie l'adresse en haut).",
    b: "Dans Booksy, ouvre ton profil → « Partager » → « Copier le lien ».", f: "Sur Fresha, ouvre la page de ton salon → « Partager » → « Copier le lien ».",
    i: "Sur iara, ouvre la page de ton salon et copie son adresse en haut.", n: "Sur Nailsy, ouvre ta page et copie son adresse (ou « Partager »)." };
  const PLAT = [["g", "Google Maps"], ["p", "Planity"], ["b", "Booksy"], ["f", "Fresha"], ["i", "iara"], ["n", "Nailsy"]];

  /* ---------- les charms du site « après » du BAM (le vrai site Sirène gothique), en px d'un iPhone de 390 ---------- */
  const CH = [["coquillenacre", 14, 24, 135, 149], ["coquillage", 26, 683, 51, 2], ["ammonite", 294, 631, 130, 14], ["huitreperle", 245, 496, 36, 27], ["corailperles", 26, 508, 55, -9],
    ["braceletcoquillages", -82, 222, 188, 278], ["coquillagecorail", 143, 126, 74, 37], ["conque", 267, 272, 74, 12], ["recifcorail", 105, 468, 91, -10], ["coquespirale", 9, 134, 59, -15],
    ["nautile", 281, 44, 103, 29], ["telephonecoquillage", 268, 143, 66, -14], ["coquillagerose", 328, 576, 47, -9], ["huitreouverte", -4, 550, 74, 6], ["bateaupapier", 138, 740, 113, 0]];
  const prog3 = n => `<div class="po-prog3">${[1, 2, 3].map(k => `<i${k <= n ? ' class="on"' : ""}></i>`).join("")}</div>`;
  const bas = () => '<div class="voile" data-a="fermer"></div><div class="feuille"><div class="poig"></div><div class="fc"></div></div><div class="toast"></div>';
  const legal = '<p class="po-legal">En continuant, tu acceptes nos <a data-a="lien3">conditions</a><br class="po-lbr"> et notre <a data-a="lien2">politique de confidentialité</a>.</p>';
  const POMME = '<svg viewBox="0 0 17 20" fill="#fff" aria-hidden="true"><path d="M14.1 10.6c0-2.4 2-3.6 2.1-3.7-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8C4.2 5.1 2.6 6.1 1.7 7.6c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM11.6 3.4c.7-.8 1.2-2 1-3.2-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z"/></svg>';
  /* 28/11 (Marie : « enlève le petit logo, mets LOGINAIL au milieu, centré, et « L'appli pensée pour les prothésistes ongulaires », et SMS, rappels, agenda… fais plusieurs versions ») : ?e1=a|b|c */
  /* 28/11 (Marie : « on gardera le numéro 2 ») : par défaut, l'écran 1 = « Ton agenda. » où le dernier mot change ; ?e1=photo = l'ancien (la photo) */
  const E1 = (location.search.match(/[?&]e1=(a|b|c|d|photo|mur|notif|site|tel3d|iso|film|m|shop|orbite|doux|bracelet|inter)(?=&|$)/) || [])[1] || (TABLE ? "doux" : "");   /* 30/11 (D170, Marie : « on va prendre la B ») : l’écran 1 par défaut = le rond de charms, un mot au milieu, « L’appli gratuite des prothésistes ongulaires » au-dessus des boutons */   /* 29/11 soir : Marie choisit « la 1re version » (photo + fonctions à la file + bas d’aujourd’hui) = par défaut ; ?e1=inter = le logo ON/OFF */   /* 29/11 soir : Marie choisit « le logo ON/OFF » = écran 1 par défaut (?e1=doux = le rond) */   /* 29/11 : Marie choisit « A · Par une prothésiste » = l'écran 1 par défaut (?e1=m = l'ancien mot qui change) */
  /* 29/11 (Marie : « pourquoi un mur de photos d'ongles ? c'est une appli pour les pros, pas une onglerie ») : ?e1=notif = les notifications qui arrivent (réservation, rappel…), ?e1=site = son site fait tout seul ; en bas « L'appli des prothésistes ongulaires. » */
  /* 29/11 (Marie : « j’aime pas la manière dont ça change ») : ?mc=glisse (le mot monte doucement, par défaut) ou ?mc=ecrit (il s’écrit lettre par lettre) */
  const MC = (location.search.match(/[?&]mc=(glisse|ecrit|lettres|plume)/) || [])[1] || "d170";   /* 30/11 (D170) : le mot monte et s’efface, comme sur la maquette validée */   /* 29/11 soir : Marie choisit D (écrit comme à la main) = par défaut */   /* + lettres (les lettres arrivent une à une, en douceur) et plume (le mot se dévoile de gauche à droite, comme écrit à la main) */
  const PRO = ["mur", "notif", "site", "tel3d", "iso", "film", "shop", "orbite", "doux", "bracelet", "inter"].includes(E1);
  const LOGOSW = `<svg viewBox="0 0 288 130" aria-hidden="true"><rect x="0" y="5" width="225" height="120" rx="60" fill="#B03562"/><g class="po-ik"><path d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z" fill="#B03562"/><path d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z" fill="#F3EEE8"/></g></svg>`;
  /* 29/11 (Marie : « le logo comme quand on ouvre l’appli, qui se met en on / off ; quand ça affiche Caisse, ça met ON ») */
  /* 29/11 (Marie : « en version beaucoup plus professionnelle ») : ?pro = un seul bloc centré (logo, nom, mot, phrase), entrée en douceur, rythme plus net, logo surtout allumé */
  /* 29/11 soir (Marie : « remplace le titre par uniquement les trucs, en file indienne : caisse, agenda… ») : ?e1=photo = les fonctions défilent à la file */
  /* 29/11 soir (Marie : « j’aime pas le logo en haut à gauche, il faut réfléchir où on le met ») : ?logo=carte (centré en haut de la carte, par défaut) / ?logo=photo (en blanc, centré en bas de la photo) */
  /* 29/11 soir (Marie : « pas le logo + le nom ; il y a un vide de fou ; une idée de fou ») : la photo prend toute la place libre (plus de vide) ; ?carte=geant (LOGINAIL en très grand + la file, par défaut) / ?carte=files (LOGINAIL + 2 files qui se croisent) */
  const CT = (location.search.match(/[?&]carte=(geant|files|seul|surphoto|couv|lettres|nacre)/) || [])[1] || "nacre";   /* 29/11 soir : Marie garde le n° 5 (nom nacré) */
  /* 29/11 soir (Marie : « quand même agenda, caisse, etc. : donne des idées pour comment le mettre ») : ?f=ligne · allume · pastilles · icones · etiquettes, sous le nom nacré */
  const FX = (location.search.match(/[?&]f=(ligne|allume|pastilles|icones|etiquettes)/) || [])[1] || "";
  /* 29/11 soir (Marie : « le logo Loginail sans écrire Loginail, et les points avec agenda, caisse… ou les pilules ») : ?nom=logo */
  /* 29/11 soir (Marie : « remplace la photo de la fille par le logo : fond noir, logo blanc avec l’ongle noir ») : ?haut=logo (par défaut) / ?haut=photo (la fille) */
  const HAUT = (location.search.match(/[?&]haut=(logo|photo|fille|blanche)/) || [])[1] || "fille";   /* 29/11 soir : Marie choisit 2 (la fille + AGENDA · CAISSE…) = par défaut ; logo = logo blanc sur noir ; fille = la photo + AGENDA · CAISSE… écrit en blanc dessus ; blanche = l’idée carte blanche */
  const LOGOBL = `<svg viewBox="0 0 288 130" aria-hidden="true"><rect x="0" y="5" width="225" height="120" rx="60" fill="#fff"/><g class="po-hk"><path d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z" fill="#fff"/><path d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z" fill="#1E1C1B"/></g></svg>`;
  /* « carte blanche » au meilleur créateur d’appli (29/11 soir) : « L’ongle qui allume » — l’ongle glisse, la piste passe du gris au framboise, « Ton salon s’allume. » s’écrit ; toucher le logo le rallume */
  const BLANCHE = () => `<div class="po-photo grand po-blanche"><button class="po-bsw" type="button" aria-label="Loginail"><svg viewBox="0 0 288 130" aria-hidden="true"><defs><linearGradient id="poNac" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#F7EAF0"/><stop offset="1" stop-color="#EBD3DD"/></linearGradient></defs><rect class="po-bpiste" x="0" y="5" width="225" height="120" rx="60"/><g class="po-bk"><path d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z" fill="#fff"/><path d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z" fill="url(#poNac)"/><path d="M190 40C210 38 236 42 250 52" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/></g></svg></button><p class="po-bphr">Ton salon s’allume<b>.</b></p></div>`;
  const NOM = (location.search.match(/[?&]nom=(logo)/) || [])[1] || "";
  const F6 = ["Agenda", "Caisse", "Site", "Clientèle", "Rappels SMS", "Fidélité"];
  const SV = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const ICO4 = [["Agenda", SV('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>')], ["Caisse", SV('<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9.5v5M17.5 9.5v5"/>')], ["Site", SV('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.6 5.3 3.6 8.5s-1.2 6-3.6 8.5c-2.4-2.5-3.6-5.3-3.6-8.5s1.2-6 3.6-8.5z"/>')], ["Clientèle", SV('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.9-3.6 3.6-5.5 7-5.5s6.1 1.9 7 5.5"/>')]];
  const FONCS = () => FX === "ligne" || FX === "allume" ? `<p class="po-fl fl-${FX}">${F6.slice(0, 4).map((m, k) => `<span${FX === "allume" && !k ? ' class="on"' : ""}>${m}</span>`).join("<i>·</i>")}</p>`
    : FX === "pastilles" ? `<div class="po-fp">${F6.map(m => `<span>${m}</span>`).join("")}</div>`
    : FX === "icones" ? `<div class="po-fi">${ICO4.map(([m, i]) => `<span><b>${i}</b>${m}</span>`).join("")}</div>` : "";   /* 29/11 soir (Marie : « j’aime la A (géant) mais pas réservation en ligne, SMS… ; enlève les 3 charms ; 5 idées ») : 1 seul · 2 surphoto · 3 couv · 4 lettres · 5 nacre */
  const LG = (location.search.match(/[?&]logo=(carte|photo)/) || [])[1] || "carte";
  const FILE = (inv) => { const L = inv ? [...FONC.slice(6), ...FONC.slice(0, 6)] : FONC; const t = L.map(m => `<span>${m}</span><i>·</i>`).join(""); return `<div class="po-file${inv ? " inv" : ""}" aria-label="${FONC.join(", ")}"><div>${t}${t}</div></div>`; };
  const PROV = !/[?&]sanspro(&|$)/.test(location.search);   /* 29/11 soir : Marie choisit la version pro = par défaut (?sanspro = l’ancienne) */
  const INTER = () => `<div class="po-photo grand po-doux"><div class="po-iz"><div class="po-ilogo">${LOGOSW}</div><div class="po-imot">LOGINAIL</div><div class="po-dt po-iw"><span class="po-tw"><span>${FONC[0]}</span></span></div>${PROV ? `<p class="po-ipour">L’appli pour toutes les prothésistes ongulaires</p>` : ""}</div></div>`;
  /* 29/11 (Marie : « LOGINAIL en noir et en dessous SITE, AGENDA, CAISSE… qui changent ») */
  const FONC = ["Agenda", "Site internet", "Caisse", "Rappels SMS", "Réservations en ligne", "Carnet clientes", "Liste d’attente", "SMS d’anniversaire", "Carte de fidélité", "Suivi des impayés", "Story de tes dispos", "Rappel URSSAF", "Import de tes clientes"];
  const TNP2 = ["d’un agenda", "d’un SMS de rappel", "d’un site internet", "d’un lien de réservation", "d’une caisse", "d’un carnet clientes", "d’une liste d’attente", "d’un SMS d’anniversaire", "d’une carte de fidélité", "d’un suivi des impayés", "d’une story de tes dispos", "d’un rappel URSSAF", "d’importer tes clientes"];   /* 29/11 (Marie : « mets TOUT ce qu’on a dans l’appli ») : « Besoin » + ce qui change, avec d’un / d’une */   /* « fichier clientes » fait administratif (Inès) */
  const BRAC = [["o-coeurchrome", 9, 26, 15], ["o-noeud", 29, 58, 18], ["cerisedisco-grand", 50, 70, 24], ["o-etoileargent", 71, 58, 18], ["o-coeurperles", 91, 26, 15]];
  const BRACELET = () => `<div class="po-photo grand po-doux"><div class="po-bz"><div class="po-dt">Besoin<span class="po-tw">${TNP2.map((m, k) => `<span class="${k ? "" : "on"}">${m} ?</span>`).join("")}</span></div><div class="po-brc" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M2 18 Q50 118 98 18" fill="none" stroke="#C9A46A" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>${BRAC.map(([n, x, y, w]) => `<div class="po-brk" style="--x:${x}%;--y:${y}%;--w:${w}%"><span><img src="${IMG}c-${n}.webp" alt=""></span></div>`).join("")}</div></div></div>`;
  /* 18/12 (D339, Marie) : la 1re page n'a plus le rond de charms (D170). En haut, la photo « pinceau pailleté » avec LOGINAIL posé dessus (une brume claire pour qu'il se lise) ;
     dessous, la feuille blanche qui monte sur la photo : « Ton / Tes … » qui change toutes les 3 s environ, la phrase, « Continuer avec Apple », « Continuer avec un e-mail », « Me connecter ».
     Les boutons gardent EXACTEMENT leurs actions (data-po apple / cree / deja, liens lien3 / lien2). L'ouverture (index.html) fait monter SON « LOGINAIL » pile sur .po-oa-logo :
     un seul LOGINAIL à l'écran, jamais deux. Maquette : site/idees/ouverture-accueil-1812/index.html (photo n° 14 = img/p24.webp). */
  const MOTS = ["Ton planning", "Tes résas en ligne", "Tes acomptes", "Tes rappels SMS", "Tes fiches clientes", "Ta caisse", "Ton bilan", "Ton site"];
  const OA = E1 === "doux" && TABLE;
  const DOUX = () => `<div class="po po-oa"><div class="po-oa-ph" aria-hidden="true"><img src="${IMG}accueil-pinceau.webp?v=net2412" alt="" decoding="async"></div><h1 class="po-oa-logo">LOGINAIL</h1>
      <div class="po-oa-f"><div class="po-oa-mot" aria-hidden="true"><span>${MOTS[0]}</span></div><p class="po-oa-phr">L’appli <b>gratuite</b> des prothésistes ongulaires</p>
      <button class="po-oa-apple" data-po="apple">${POMME}Continuer avec Apple</button><button class="po-oa-mail" data-po="cree">Continuer avec un e-mail</button>
      <p class="po-oa-loi">En continuant, tu acceptes les <a data-a="lien3">conditions</a> et la <a data-a="lien2">confidentialité</a>.</p>
      <p class="po-oa-deja">Déjà inscrite ? <button class="po-oa-cnx" data-po="deja">Me connecter</button></p></div></div>`;
  const TNP = ["site", "caisse", "rappels SMS", "réservations en ligne", "fichier clientes"];
  const ORBE = [["c", "bouledisco"], ["t", "a-agenda"], ["c", "coquillagerose"], ["t", "a-monsite"], ["c", "cerisespixel"], ["t", "a-sms"], ["c", "conque"], ["t", "a-fiche"]];
  const ORBI = [["c", "coquillage"], ["c", "huitreperle"], ["c", "ammonite"], ["c", "bateaupapier"], ["c", "coquillenacre"]];
  const ORBIT = (L, r, w) => L.map(([t, n], k) => `<div class="po-orbi" style="--a:${k * 360 / L.length}deg;--r:${r}cqw;--w:${w}cqw">${t === "c" ? `<img src="${IMG}c-${n}.webp" alt="">` : `<span class="po-orbt"><img src="${IMG}${n}.webp" alt=""></span>`}</div>`).join("");
  const ORBITE = () => `<div class="po-photo grand po-orb" aria-hidden="true"><div class="po-orbz"><i class="po-orbh"></i><div class="po-orbr">${ORBIT(ORBE, 39, 19)}</div><div class="po-orbr in">${ORBIT(ORBI, 17, 11)}</div><img class="po-orbc" src="${IMG}c-cerisedisco-grand.webp" alt=""></div></div>`;
  const SHOPC = [["a-agenda", "k:bouledisco:1", "apres", "k:cerisedisco-grand:2"], ["k:coquillagerose:3", "a-monsite", "k:cerisespixel:4", "a-sms"], ["a-fiche", "k:conque:2", "a-semaine", "k:coquillage:1"], ["k:ammonite:4", "a-accueil", "k:huitreperle:3", "apres"]];
  const SHOP = () => `<div class="po-photo grand po-shop" aria-hidden="true"><div class="po-shm">${SHOPC.map((c, k) => { const t = c.map(x => x.startsWith("k:") ? `<div class="po-shk k${x.split(":")[2]}"><img src="${IMG}c-${x.split(":")[1]}.webp" alt=""></div>` : `<img class="po-sht" src="${IMG}${x}.webp" alt="">`).join(""); return `<div class="po-shc v${k + 1}"><div>${t}${t}</div></div>`; }).join("")}</div></div>`;
  /* 29/11 (Marie : « les notifs c'est éclaté… un truc 3D avec un agenda, un mockup design de fou ») : ?e1=tel3d = l'iPhone en 3D avec l'agenda, un rendez-vous sort de l'écran ; ?e1=iso = vue éclatée, le téléphone couché, les rendez-vous flottent au-dessus */
  const RDV3 = (n, h, p, c = "", t = "") => `<div class="po-r3 ${c}"><i class="po-av">${n[0]}</i><div class="po-r3t"><b>${n}</b><span>${h} · ${p}</span></div>${t ? `<em class="po-tag">${t}</em>` : ""}</div>`;
  const PHONE = (img, extra = "", c = "") => `<div class="po-ph ${c}"><div class="po-phs"><img src="${IMG}${img}.webp" alt=""><i class="po-dyn"></i><i class="po-glare"></i></div>${extra}</div>`;
  const TEL3D = () => `<div class="po-photo grand po-3d" aria-hidden="true"><i class="po-halo"></i><div class="po-scn">${PHONE("a-agenda", RDV3("Clara Girard", "12:15", "Pose gel", "po-pop", "Nouvelle"), "po-pha")}</div></div>`;
  const FILM = () => `<div class="po-photo grand po-3d po-film" aria-hidden="true"><i class="po-halo"></i><div class="po-scn"><div class="po-ph po-phf"><div class="po-phs"><img class="po-ag" src="${IMG}a-agenda.webp" alt=""><div class="po-lock"><b>9:41</b><span>samedi 29 novembre</span></div><i class="po-dyn"></i><i class="po-glare"></i></div>${NOTIFS.slice(0, 3).map((n, k) => NOTIF(n, "po-fn n" + (k + 1))).join("")}${RDV3("Clara Girard", "12:15", "Pose gel", "po-pop", "Nouvelle")}<div class="po-gain"><b>420 €</b><span>aujourd’hui · 11 rendez-vous</span></div></div></div></div>`;
  const ISO = () => `<div class="po-photo grand po-3d" aria-hidden="true"><i class="po-halo"></i><div class="po-scn"><div class="po-iso"><i class="po-sol"></i><div class="po-ph po-phb"><div class="po-phs"><img src="${IMG}a-semaine.webp" alt=""><img class="po-scr2" src="${IMG}apres.webp" alt=""><i class="po-dyn"></i><i class="po-glare"></i></div></div>${RDV3("Inès M.", "09:00", "1re pose gel", "f1", "Nouvelle")}${RDV3("Sarah B.", "14:00", "Remplissage", "f2", "SMS envoyé")}${RDV3("Jade M.", "17:15", "Semi-permanent", "f3")}${["bouledisco", "coquillagerose", "cerisespixel", "conque", "cerisedisco-grand"].map((c, k) => `<div class="po-ch c${k + 1}"><img src="${IMG}c-${c}.webp" alt=""></div>`).join("")}<div class="po-act aa">Ton <b>agenda</b> se remplit</div><div class="po-act ab">Ton <b>site</b>, avec tes charms</div></div></div></div>`;
  const NOTIFS = [["Nouvelle réservation", "Léa · Pose gel · samedi 14 h", "maintenant"], ["Rappel envoyé", "Inès vient demain à 10 h 30", "il y a 5 min"], ["Réservée à 2 h 14", "Sarah · Remplissage · lundi 11 h", "cette nuit"], ["Nouvelle réservation", "Camille · Semi-permanent · jeudi 9 h", "il y a 1 h"]];
  const NOTIF = (n, c = "") => `<div class="po-nt ${c}"><i class="po-ni"><img src="${IMG}c-cerisedisco-grand.webp" alt=""></i><div class="po-nx"><b>${n[0]}</b><span>${n[1]}</span></div><em>${n[2]}</em></div>`;
  const NOTIFHERO = () => `<div class="po-photo grand po-notif" aria-hidden="true"><div class="po-nl">${NOTIF(NOTIFS[0])}</div></div>`;
  const SITEHERO = () => `<div class="po-photo grand po-psite" aria-hidden="true"><div class="po-stel"><img src="${IMG}apres.webp" alt=""></div><span class="po-spill">Ton lien Planity ou Google <b>→</b> ton site, tout seul</span></div>`;
  /* 29/11 (la table : « on ne montre rien ») : ?e1=mur = un mur des vraies photos d'ongles de Marie qui glisse lentement (seul mouvement), cerise immobile à côté de LOGINAIL, « Appli gratuite » ; rien sur le bouton Apple */
  const MURP = ["classique", "bordeaux-stiletto", "french-amande", "cerise-amande", "beige-coffin", "bordeaux-bagues", "ombre-blanc", "chocolat-coffin", "stiletto-nude", "bordeaux-court"];
  const MUR = () => `<div class="po-photo grand po-mur" aria-hidden="true">${[0, 1, 2].map(c => { const L = MURP.filter((_, k) => k % 3 === c), im = L.map(n => `<img src="${IMG}g-${n}.webp" alt="">`).join("");
    return `<div class="po-murc${c === 1 ? " inv" : ""}"><div>${im}${im}</div></div>`; }).join("")}</div>`;
  const MOTS1 = [["Ton", "agenda."], ["Tes", "clientes."], ["Ta", "caisse."], ["Ton", "site."], ["Tes", "rappels SMS."]];   /* le petit mot change aussi (Marie : « parle français ») */
  const MOTHERO = () => `<div class="po-photo grand po-motc"><div class="po-mc"><div class="po-mct po-mcb">${MOTS1.map(([d, m], k) => `<span class="${k ? "" : "on"}"><i>${d}</i><br>${m}</span>`).join("")}</div><div class="po-mcp">${MOTS1.map((_, k) => `<i class="${k ? "" : "on"}"></i>`).join("")}</div></div></div>`;
  const ICO = { site: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
    agenda: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/><path d="M8.5 10h7"/></svg>' };
  const PHRASE = `<h2 class="po-n">L’appli pensée pour<br><em>les prothésistes ongulaires.</em></h2>`;
  /* 28/11 (Marie : « sans le logo, LOGINAIL écrit en haut, les ronds, la phrase dans l'écriture de la DA, et à la place de la fille, l'application, des trucs qui bougent ») : ?e1=d */
  const ECRANS = ["accueil", "agenda", "monsite", "fiche", "semaine", "sms"];
  const VITRINE = () => `<div class="po-photo grand po-vitrine" aria-hidden="true">
      <div class="po-vt g"><img src="${IMG}a-monsite.webp" alt=""></div><div class="po-vt d"><img src="${IMG}a-sms.webp" alt=""></div>
      <div class="po-vt m">${ECRANS.map((n, k) => `<img class="${k ? "" : "on"}" src="${IMG}a-${n}.webp" alt="">`).join("")}</div></div>`;
  /* 29/11 (Marie : « écris en plus petit L'appli des prothésistes ongulaires, et une idée de ce que je peux écrire à la place ? ») : ?t1=a|b = un grand titre, la phrase en petit dessous */
  const T1 = (location.search.match(/[?&]t1=(a|b|c|d|e|0)/) || [])[1] || (E1 === "iso" || E1 === "shop" ? "d" : E1 === "tel3d" || E1 === "film" ? "a" : "");
  const GRAND1 = { a: "Tes clientes réservent.<br><em>Toi, tu poses.</em>", b: "Elles réservent<br><em>même la nuit.</em>", c: "Le carnet de ton salon.<br><em>En mieux.</em>", d: "Par une prothésiste.<br><em>Pour les prothésistes.</em>", e: "Le carnet de ton salon.<br><em>En mieux.</em>" };
  /* 29/11 (Marie) : t1=c = « Le carnet de ton salon. En mieux. » + « Il se souvient de tout… » en petit */
  const PETIT1 = { c: "Il se souvient de tout : sa couleur d’il y a 5 mois, son café avec deux sucres, ce qui reste dû.", d: ["Agenda", "Clientèle", "Caisse", "Site", "Rappels SMS"].map(m => `<span>${m}</span>`).join("<i>·</i>"), e: "Pensée par une prothésiste, pour les prothésistes." };
  const TETE1 = () => E1 === "doux" || E1 === "bracelet" || E1 === "inter" ? `<div class="po-e1">${E1 === "doux" || E1 === "inter" ? "" : `<div class="po-mot">LOGINAIL</div>`}${(E1 === "inter" && PROV) ? "" : E1 === "doux" ? `<p class="po-phr">L’appli <b>gratuite</b> des prothésistes ongulaires</p>` : E1 === "inter" ? `<p class="po-pour">L’appli pour toutes les prothésistes ongulaires</p>` : `<p class="po-petit po-rang">${["Réservations", "Caisse", "Site", "Rappels SMS"].map(m => `<span>${m}</span>`).join("<i>·</i>")}</p>`}</div>`
    : E1 === "orbite" ? `<div class="po-e1"><div class="po-mot">LOGINAIL</div><h2 class="po-n po-gl">Tu n’as pas de<em class="po-tw">${TNP.map((m, k) => `<span class="${k ? "" : "on"}">${m} ?</span>`).join("")}</em><span class="po-ici">Ici, tu l’as.</span></h2><p class="po-petit po-rang">${["Réservations", "Caisse", "Site", "Rappels SMS"].map(m => `<span>${m}</span>`).join("<i>·</i>")}</p></div>`
    : PRO ? `<div class="po-e1"><div class="po-mot po-murm"><img src="${IMG}c-cerisedisco-grand.webp" alt="">LOGINAIL</div>${T1 && T1 !== "0" ? `<h2 class="po-n po-gl">${GRAND1[T1]}</h2><p class="po-petit${T1 === "d" ? " po-rang" : ""}">${PETIT1[T1] || "L’appli des prothésistes ongulaires"}</p>` : `<h2 class="po-n po-gl">L’appli des<br><em>prothésistes ongulaires.</em></h2>`}</div>`
    : E1 === "m" ?`<div class="po-e1"><div class="po-mot">LOGINAIL</div><h2 class="po-n po-gl">L’appli pensée pour<br><em>les prothésistes ongulaires.</em></h2></div>`
    : E1 === "d" ? `<div class="po-e1"><div class="po-mot">LOGINAIL</div><h2 class="po-n po-gl">L’appli pensée pour<br><em>les prothésistes ongulaires.</em></h2><div class="po-icos"><span>${ICO.site}Ton site</span><span>${ICO.agenda}Ton agenda</span><span>${ICO.sms}Rappels SMS</span></div></div>`
    : E1 === "a" ? `<div class="po-e1"><div class="po-marq"><i></i>LOGINAIL</div>${PHRASE}<div class="po-puces"><span>Ton site</span><span>Agenda</span><span>Clientèle</span><span>Rappels SMS</span></div></div>`
    : E1 === "b" ? `<div class="po-e1">${PHRASE}<p class="po-ligne">Ton site <i>·</i> Ton agenda <i>·</i> Tes rappels SMS</p></div>`
    : `<div class="po-e1"><div class="po-marq"><i></i>LOGINAIL</div>${PHRASE}<div class="po-icos"><span>${ICO.site}Ton site</span><span>${ICO.agenda}Ton agenda</span><span>${ICO.sms}Rappels SMS</span></div></div>`;
  const photo = grand => PRO ? (grand ? (E1 === "inter" ? INTER() : E1 === "bracelet" ? BRACELET() : E1 === "doux" ? DOUX() : E1 === "orbite" ? ORBITE() : E1 === "shop" ? SHOP() : E1 === "film" ? FILM() : E1 === "tel3d" ? TEL3D() : E1 === "iso" ? ISO() : E1 === "notif" ? NOTIFHERO() : E1 === "site" ? SITEHERO() : MUR()) : `<div class="po-photo po-motc"></div>`) : E1 === "m" ?(grand ? MOTHERO() : `<div class="po-photo po-motc"></div>`) : grand && E1 === "photo" && TABLE && HAUT === "blanche" ? BLANCHE() : grand && E1 === "photo" && TABLE && HAUT === "logo" ? `<div class="po-photo grand po-hlogo">${LOGOBL}</div>` : grand && E1 === "d" ? VITRINE() : `<div class="po-photo${grand ? " grand" : ""}">${grand ? `${E1 === "b" || (E1 === "photo" && TABLE && LG === "photo") ? '<span class="po-marq blanc"><i></i>LOGINAIL</span>' : (E1 && E1 !== "photo") || (E1 === "photo" && TABLE) ? "" : '<span class="po-logo blanc"><i></i>LOGINAIL</span>'}${E1 === "photo" && TABLE && HAUT === "fille" ? `<div class="po-pmots">${["Agenda", "Caisse", "Site", "Clientèle"].join("<i>·</i>")}</div>` : ""}${E1 === "photo" && TABLE && FX === "etiquettes" ? `<div class="po-fe">${[["Agenda", 8, 26], ["Caisse", 62, 18], ["Site", 14, 56], ["Rappels SMS", 54, 62]].map(([m, x, y], k) => `<span style="left:${x}%;top:${y}%;animation-delay:${.5 + k * .25}s"><i></i>${m}</span>`).join("")}</div>` : ""}${E1 === "photo" && TABLE && (CT === "surphoto" || CT === "couv") ? `<div class="po-pnom ${CT}">LOGINAIL${CT === "couv" ? `<small>L’appli pour toutes les prothésistes ongulaires</small>` : ""}</div>` : ""}${E1 === "photo" && TABLE ? "" : `
    <img src="${IMG}c-coquillenacre.webp" style="right:22px;top:calc(max(56px,env(safe-area-inset-top) + 14px));width:54px" alt=""><img src="${IMG}c-cerisespixel.webp" style="left:30px;bottom:86px;width:46px;animation-delay:-1.8s" alt=""><img src="${IMG}c-bouledisco.webp" style="right:46px;bottom:78px;width:42px;animation-delay:-3s" alt="">`}` : ""}</div>`;
  /* la scène « ça vibre et BAM » (Mon site sans site) */
  const scene = () => `<div class="po-scene"><div class="po-aa">
        <img class="po-flt" src="${IMG}c-coquillenacre.webp" style="left:-58px;top:12%;width:56px" alt="">
        <img class="po-flt" src="${IMG}c-conque.webp" style="right:-54px;top:41%;width:48px;animation-delay:-1.6s" alt="">
        <img class="po-flt" src="${IMG}c-huitreperle.webp" style="left:-46px;bottom:11%;width:44px;animation-delay:-2.8s" alt="">
        <div class="po-onde"></div>
        <div class="po-mt" role="img" aria-label="Ta page de réservation devient ton site Loginail"><div class="po-di"></div><div class="po-ec">
          <div class="po-site"><img class="po-ap" src="${IMG}apres.webp" alt="">${CH.map(([n, x, y, w, r]) => `<span class="po-c" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;rotate:${r}deg"><img src="${IMG}c-${n}.webp" alt=""></span>`).join("")}</div>
          <img class="po-av" src="${IMG}avant.webp" alt=""><div class="po-reflet"></div><div class="po-flash"></div></div></div>
      </div></div>`;

  /* 27/11 (Marie : « Ton salon dans ta poche […] ça fait cliché », puis « B · Site, agenda ») : le titre de l'écran 1 */
  const TITRE = () => `<h2 class="po-n">Ton site, ton agenda,<br><em>tes clientes.</em></h2><p>Et tes rappels SMS, au même endroit.</p>`;

  /* 28/11 (Marie) : GRATUIT — l'appli est ouverte sans payer ; payer = mettre son site en ligne (et ce qui part chez les clientes) */
  const LIBRE = TABLE, PK = "loginail-essai-paye", EK = "loginail-po-enligne";
  /* 01/12 (rassemblement avec D159) : Pro = l'écran « Passe à Loginail Pro » de modules/pro.js ; un achat fait là compte aussi ici */
  const proEst = () => { try { return !!(window.LP_PRO && window.LP_PRO.est()); } catch (e) { return false; } };
  const paye = () => proEst() || (ESSAI ? localStorage.getItem(PK) === "1" : !!(window.__abo && window.__abo.paye && window.__abo.paye()));
  const versPro = () => { if (!window.LP_PRO) return false; try { localStorage.setItem(EK, "1"); } catch (e) {} window.LP_PRO.ouvre(); return true; };
  if (window.__abo) window.__abo.gratuit = () => LIBRE && !paye();
  /* elle entre dans l'appli, sans payer */
  async function entre() { S.bloque = false;
    if (ESSAI) { S.user = null; return demarre({ user: { id: "demo", email: lis().mail || "demo@loginail.fr" } }); }
    const { data } = await sb.auth.getSession(); S.user = null; demarre(data.session); }

  /* ---------- les écrans ---------- */
  const H = {
    choix: () => OA ? DOUX() : `<div class="po po-b po-choix">${photo(true)}<div class="po-f">
      ${TABLE && E1 && E1 !== "photo" ? TETE1() : TABLE && E1 === "photo" ? `${["seul", "lettres", "nacre"].includes(CT) ? NOM === "logo" ? `<div class="po-clog">${LOGOSW}</div>${FX && FX !== "etiquettes" ? FONCS() : ""}` : `<div class="po-cnom ${CT}">${CT === "lettres" ? [..."LOGINAIL"].map((c, k) => `<i style="animation-delay:${.15 + k * .09}s">${c}</i>`).join("") : "LOGINAIL"}</div>${FX && FX !== "etiquettes" ? FONCS() : `<p class="po-ctag">L’appli pour toutes les prothésistes ongulaires</p>`}` : CT === "surphoto" ? `<p class="po-ctag seule">L’appli pour toutes les prothésistes ongulaires</p>` : CT === "couv" ? "" : CT === "geant" ? `<div class="po-cnom">LOGINAIL</div>${FILE()}` : CT === "files" ? `<div class="po-cnom2">LOGINAIL</div>${FILE()}${FILE(1)}` : LG === "carte" ? `<div class="po-clogo">${LOGOSW}<span>LOGINAIL</span></div>${FILE()}` : `<span class="po-k">L’appli des prothésistes</span>${FILE()}`}` : `<span class="po-k">L’appli des prothésistes</span>${TITRE()}`}
      <div class="po-bas">${TABLE ? `<div class="po-mapple">${PRO || E1 === "photo" ? "" : `<img class="po-mcerise" src="${IMG}c-cerisedisco-grand.webp" alt="">`}<button class="po-btn apple" data-po="apple">${POMME}Continuer avec Apple</button></div><button class="po-btn po-mmail" data-po="cree">Continuer avec un e-mail</button>${(PRO && E1 !== "doux") || E1 === "photo" ? `<p class="po-gratuit">Appli gratuite · sans carte bancaire</p>` : ""}${(E1 === "photo" || E1 === "doux") && TABLE ? `<p class="po-legal po-legal1">En continuant, tu acceptes les <a data-a="lien3">conditions</a> et la <a data-a="lien2">confidentialité</a>.</p>` : legal}<p class="po-meme po-mdeja">Déjà inscrite ? <button class="po-cnx" data-po="deja">Me connecter</button></p>`
        : `<button class="po-btn nacre" data-po="cree">Créer mon compte</button><button class="po-btn blanc" data-po="deja">J’ai déjà un compte</button>${legal}`}</div></div></div>`,
    compte: () => { const s = lis(), cree = PO.mode === "cree"; return `<div class="po po-b po-compte">${photo()}<div class="po-f">
      <div class="po-tete"><button class="po-retour" data-po="choix" aria-label="Retour">‹</button>${cree && !TABLE ? prog3(1) : ""}</div>
      <span class="po-k">${TABLE && cree ? "Ton compte pro" : cree ? "Crée ton compte pro" : "Contente de te revoir"}</span><h2 class="po-n">Ton <em>e-mail</em></h2>
      <p>${TABLE && cree ? "On t’envoie un code. Pas de mot de passe à retenir." : cree ? "On t’envoie un code pour créer ton compte. Pas de mot de passe à retenir." : "Le même que d’habitude :<br>on t’envoie un code pour te connecter."}</p>
      ${TABLE ? "" : `<button class="po-btn apple" data-po="apple">${POMME}Continuer avec Apple</button><div class="po-ou">ou</div>`}
      <input class="po-saisie" id="po-m" type="email" inputmode="email" enterkeyhint="send" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="ton@adresse.fr" aria-describedby="po-m-aide" value="${esc(s.mail || "")}">
      <div class="po-err po-msg" id="po-m-aide" role="alert"></div>
      <button class="po-btn nacre" data-po="envoi">Recevoir mon code</button>
      <div class="po-bas">${legal}</div></div></div>`; },
    code: () => { const s = lis(), cree = PO.mode === "cree"; return `<div class="po po-b po-code">${photo()}<div class="po-f">
      <div class="po-tete"><button class="po-retour" data-po="compte" aria-label="Retour">‹</button>${cree && !TABLE ? prog3(1) : ""}</div>
      <span class="po-k">Vérifie ta boîte mail</span><h2 class="po-n">Ton <em>code</em></h2>
      <p>${ESSAI ? "Ceci est un essai : aucun e-mail n’est envoyé. Tape <b>6 chiffres au hasard</b>." : `On vient de l’envoyer à <b>${esc(s.mail || "")}</b>. Pas de mot de passe à retenir.`}</p>
      <div class="po-6" id="po-6">${[0, 1, 2, 3, 4, 5].map(k => `<input inputmode="numeric" pattern="[0-9]*" ${k ? 'maxlength="1"' : 'autocomplete="one-time-code" maxlength="6"'} aria-label="Chiffre ${k + 1} du code">`).join("")}</div>
      <p class="po-spam">Rien reçu ? Regarde dans tes spams · <button data-po="renvoi">Renvoyer le code</button></p></div></div>`; },
    prenom: () => { const s = lis(); return `<div class="po po-b po-prenom">${photo()}<div class="po-f">
      <div class="po-tete">${prog3(2)}</div>
      <span class="po-k">Faisons connaissance</span><h2 class="po-n">Comment tu<br><em>t’appelles ?</em></h2>
      <p>Ton prénom, pour que ton appli te dise bonjour.</p>
      <input class="po-saisie" id="po-p" enterkeyhint="next" autocomplete="given-name" autocapitalize="words" placeholder="Ton prénom" aria-describedby="po-p-aide" value="${esc(s.prenom || "")}">
      <div class="po-err po-msg" id="po-p-aide" role="alert"></div>
      <button class="po-btn nacre" data-po="prenom-ok">Continuer</button></div></div>`; },
    enchantee: () => { const p = Maj(lis().prenom || (S.user && S.user.user_metadata && S.user.user_metadata.prenom) || ""); return `<div class="po po-fin">
      <span class="po-eto">•</span><span class="po-k">✓ Ton compte est créé</span>
      <h2 class="po-n po-une" id="po-une">Enchantée${p ? `, <em>${esc(p)}</em>` : ""}</h2>
      ${TABLE ? `<p>Maintenant, on crée ton site. Il te faut juste ton lien Google Maps ou Planity.</p>
      <button class="po-btn nacre" data-po="lien">Créer mon site</button>
      <button class="po-lien" data-po="voir">Plus tard · voir l’appli d’abord</button>` : `<p>Maintenant, on crée ton site. Il te faut juste ton lien Google Maps ou Planity.</p>
      <button class="po-btn nacre" data-po="lien">Créer mon site</button>
      <button class="po-btn blanc" data-po="voir">Voir l’appli d’abord</button>`}</div>`; },
    lien: () => { const s = lis(); return `<div class="po po-lienE${TABLE ? " po-lienT" : ""}">${PO.dansAppli ? '<div class="po-tete"><button class="po-retour" data-po="retour-appli" aria-label="Retour">‹</button></div>' : TABLE ? '<div class="po-tete po-passe"><button class="po-passer" data-po="voir">Passer</button></div>' : ""}
      ${TABLE ? `<span class="po-k">${PO.dansAppli ? "Ton site · 1 minute" : "Ton compte · dernière étape"}</span><h2 class="po-n">Colle ton <em>lien</em></h2><p>Google Maps, Planity, Booksy ou ton site. On récupère ton nom, tes photos, tes prestations et tes horaires.</p>`
        : `<h2>Colle ton lien</h2><p>Ta fiche Google Maps, ta page sur une plateforme (Planity, Booksy…) ou ton site. On récupère ton nom, tes photos, tes prestations et tes horaires.</p>`}
      <label class="po-champ"><span aria-hidden="true">🔗</span><input id="po-l" type="url" inputmode="url" enterkeyhint="go" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Colle ton lien ici" value="${esc(s.lien || (ESSAI ? "https://maps.app.goo.gl/nailsbydrimf" : ""))}"></label>
      <button class="po-coller" data-po="coller">Coller depuis le presse-papier</button>
      <div class="po-err" role="alert">${esc(s.erreur || "")}</div>
      <div class="po-ou5">Où trouver ton lien ? Touche :</div>
      <div class="po-grille">${PLAT.map(([k, n]) => `<button data-aide="${k}">${n}</button>`).join("")}</div><div class="po-aide" aria-live="polite"></div>
      <div class="po-bas"><button class="po-btn${TABLE ? " nacre" : ""}" data-po="prepare"${s.lien || ESSAI ? "" : " disabled"}>${TABLE && !PO.dansAppli ? "Créer mon compte" : TABLE ? "Créer mon site" : "Continuer"}</button>${TABLE && !PO.dansAppli
        /* 28/11 (Marie : « fais comme toutes les applications ») : « Passer » en haut à droite, « Je n'ai pas de lien » en petit sous le bouton */
        ? '<button class="po-lien" data-po="zero">Je n’ai pas de lien</button>'
        : '<button class="po-lien" data-po="zero">Je n’ai pas de lien : je commence de zéro</button>'}</div></div>`; },
    /* 19/12 soir (Marie, D346) : la création SANS lien, en 7 petites étapes (une question à la fois), son site qui se remplit en direct en haut */
    salon: () => { setTimeout(crRend, 0);
      return `<div class="po po-cree"><div class="cr-tete"><button class="cr-r" data-po="cr-retour" aria-label="Retour">‹</button><div class="cr-prog"><span></span><i><b></b></i></div><button class="cr-x" data-po="retour-appli" aria-label="Fermer">×</button></div>
      <div class="cr-ap"></div><div class="cr-q"></div>
      <div class="po-bas"><button class="po-btn nacre" data-po="cr-ok">Suivant</button><button class="po-lien cr-tard" data-po="cr-tard">Plus tard</button></div></div>`; },
    prepare: () => { const s = lis(); if (s.salon) { const q = new URLSearchParams({ p: "perso", sa: String(sat()), t: Date.now() });
        /* 19/12 soir (Marie : « Ton site arrive, est-ce qu'il y a quelque chose de mieux ? ») : pas d'écran d'attente ; SON site reste là, en grand,
           pendant que Personnaliser arrive dessous, puis il s'efface */
        setTimeout(attendStyle, 0);
        return `<div class="po po-prep"><div class="po-pont"><iframe title="Choisis ton style" src="${SITE}appli-pont.html?${q}${SD.ap()}"></iframe></div>
          ${attendHtml(brouillon() || {})}</div>`; }
      const q = new URLSearchParams({ p: s.zero ? "zero" : "creer", po: "1", sat: String(sat()), t: Date.now() }); if (s.lien && !s.zero) q.set("lien", s.lien); if (ESSAI) q.set("demo", "1");   /* essai : pas de vraie lecture de lien (payante) */
      return `<div class="po po-prep"><div class="po-pont"><iframe title="On prépare ton site" src="${SITE}appli-pont.html?${q}"></iframe></div></div>`; },
    look: () => '<div class="po po-look"></div>',
    plustard: () => `<div class="po po-tard"><div class="po-logo"><i></i>LOGINAIL</div>
      <h2>Ton site <em>t’attend.</em></h2><p>Il est gardé dans ton compte, en brouillon. Tes clientes le verront dès que tu le mets en ligne.</p>
      <div class="po-prix"><b>49,99 € par mois</b><span>sans engagement</span></div>
      <div class="po-bas"><button class="po-btn nacre" data-po="abo">Mettre mon site en ligne</button>
        <button class="po-lien" data-a="deco">Se déconnecter</button><button class="po-lien" data-a="suppr">Supprimer mon compte</button></div></div>`,
  };

  /* l'encoche de l'iPhone (la page de création, dans son cadre, ne la connaît pas) */
  function sat() { try { const d = document.createElement("div"); d.style.cssText = "position:fixed;top:0;left:0;height:0;padding-top:env(safe-area-inset-top);visibility:hidden;pointer-events:none";
    document.body.appendChild(d); const v = parseFloat(getComputedStyle(d).paddingTop) || 0; d.remove(); return Math.round(v); } catch (e) { return 0; } }

  function montre(k, sens) {
    /* 25/12 : au démarrage, l'appli demande la 1re page deux fois (getSession et onAuthStateChange) : la 2e fois, elle est déjà là, on ne la refait pas (elle est en train de monter) */
    if (k === "choix" && sens === 0 && OA && PO.ecran === "choix" && !EN.f && E.querySelector(":scope > .po-oa[data-tot]:not(.tot)")) { S.bloque = !!S.user && !S.pret; return; }
    PO.ecran = k; PO.tour++; if (EN.f) enOublie();
    S.bloque = !!S.user && !S.pret;   /* compte pas encore abonné : l'appli ne se redessine pas par-dessus */
    const tot = k === "choix" && OA && E.querySelector(":scope > .po-oa.tot");   /* 25/12 : la 1re page est déjà là (index.html), elle est peut-être en train de monter : on la garde, on pose juste le reste */
    if (tot) { [...E.children].forEach(x => { if (x !== tot) x.remove(); }); E.insertAdjacentHTML("beforeend", bas()); tot.classList.remove("tot");
      const v = window.__totTouche; if (v) { window.__totTouche = null; setTimeout(() => { const b = tot.querySelector(v); if (b && PO.ecran === "choix") b.click(); }, 0); } }
    else E.innerHTML = H[k]() + bas();
    E.classList.toggle("ouv-m", (E1 === "m" || PRO || E1 === "photo") && TABLE);   /* titres des écrans suivants en Literata (D149) */
    E.classList.toggle("ouv-mur", PRO && TABLE && !["shop", "orbite", "doux", "bracelet", "inter"].includes(E1));
    E.classList.toggle("ouv-doux", (E1 === "doux" || E1 === "bracelet" || E1 === "inter") && TABLE);
    E.classList.toggle("ouv-pro", E1 === "inter" && PROV && TABLE);
    E.classList.toggle("ouv-bas", E1 === "photo" && TABLE);
    if (k === "choix" && E1 === "photo" && HAUT === "blanche") { const z = $(".po-blanche", E), b = $(".po-bsw", E); const allume = () => { z.classList.remove("on"); void z.offsetWidth; z.classList.add("on"); }; if (RM()) z.classList.add("on", "fixe"); else { setTimeout(allume, 50); b.onclick = () => { z.classList.remove("on"); setTimeout(allume, 350); }; } }
    if (k === "choix" && E1 === "photo" && FX === "allume" && !RM()) { const W = [...E.querySelectorAll(".po-fl.fl-allume span")]; let n = 0; const t = setInterval(() => { if (!W[0] || !W[0].isConnected) return clearInterval(t); W[n].classList.remove("on"); n = (n + 1) % W.length; W[n].classList.add("on"); }, 1500); }   /* 29/11 soir (Marie) : la toute première version en haut + le bas d’aujourd’hui */
    if (k === "choix" && E1 === "inter") { const lg = $(".po-ilogo", E), z = $(".po-iw .po-tw span", E); let n = 0;
      const montre = () => { if (!lg.isConnected) return; z.textContent = FONC[n]; z.classList.remove("out"); void z.offsetWidth; z.classList.add("in"); setTimeout(() => lg.classList.add("on"), PROV ? 650 : 900); };
      if (RM()) { lg.classList.add("on"); } else { setTimeout(montre, PROV ? 900 : 500); const tour = () => { if (!lg.isConnected) return; lg.classList.remove("on"); z.classList.remove("in"); z.classList.add("out"); setTimeout(() => { n = (n + 1) % FONC.length; montre(); setTimeout(tour, PROV ? 2900 : 2600); }, PROV ? 380 : 600); }; setTimeout(tour, PROV ? 3800 : 3100); } }
    E.classList.toggle("ouv-shop", (E1 === "shop" || E1 === "orbite") && TABLE);
    if (k === "choix" && OA) { motsOA(); if (window.pinceauVernit) window.pinceauVernit($(".po-oa-ph", E)); }   /* 24/12 : le pinceau pose le vernis, puis scintille (pinceau-vernit.js) */
    if (k === "choix" && (E1 === "bracelet")) requestAnimationFrame(() => { const tw = $(".po-tw", E); if (!tw) return; const W = tw.clientWidth; let m = 1; tw.querySelectorAll("span").forEach(sp => { const r = document.createRange(); r.selectNodeContents(sp); const w = r.getBoundingClientRect().width; if (w > W) m = Math.min(m, W / w); }); if (m < 1) tw.style.fontSize = Math.floor(m * 100) + "%"; });   /* 29/11 : tous les mots à la même taille */
    E.classList.toggle("mc-glisse", E1 === "doux" && MC === "glisse"); E.classList.toggle("mc-ecrit", E1 === "doux" && MC === "ecrit"); E.classList.toggle("mc-un", E1 === "doux" && MC !== "glisse" && MC !== "d170"); E.classList.toggle("mc-d170", E1 === "doux" && MC === "d170"); E.classList.toggle("mc-lettres", E1 === "doux" && MC === "lettres"); E.classList.toggle("mc-plume", E1 === "doux" && MC === "plume");
    if (k === "choix" && E1 === "doux" && (MC === "lettres" || MC === "plume") && !RM()) { const S = [...E.querySelectorAll(".po-tw span")], M = S.map(x => x.textContent), z = S[0]; let i = 0;
      const pose = t => { z.classList.remove("out", "in"); if (MC === "lettres") z.innerHTML = [...t].map((c, n) => `<i style="animation-delay:${n * 45}ms">${c === " " ? "&nbsp;" : c}</i>`).join(""); else z.textContent = t; void z.offsetWidth; z.classList.add("in"); };
      pose(M[0]); const tour = () => { if (!z.isConnected) return; z.classList.add("out"); setTimeout(() => { if (!z.isConnected) return; i = (i + 1) % M.length; pose(M[i]); setTimeout(tour, 2800); }, 650); }; setTimeout(tour, 2800); }
    if (k === "choix" && E1 === "doux" && (MC === "lettres" || MC === "plume")) {}
    else if (k === "choix" && E1 === "doux" && MC === "ecrit" && !RM()) { const S = [...E.querySelectorAll(".po-tw span")], M = S.map(x => x.textContent), z = S[0]; let i = 0; const tape = (txt, n, fin) => { if (!z.isConnected) return; z.textContent = txt.slice(0, n); if (n < txt.length) setTimeout(() => tape(txt, n + 1, fin), 55); else fin(); }, efface = (fin) => { if (!z.isConnected) return; if (z.textContent.length) { z.textContent = z.textContent.slice(0, -1); setTimeout(() => efface(fin), 28); } else fin(); };
      const tour = () => { if (!z.isConnected) return; efface(() => { i = (i + 1) % M.length; setTimeout(() => tape(M[i], 1, () => setTimeout(tour, 2200)), 200); }); }; setTimeout(tour, 2600); }
    else if (k === "choix" && ["orbite", "bracelet"].includes(E1) && !RM()) { const S = [...E.querySelectorAll(".po-tw span")], D = [...E.querySelectorAll(".po-dch, .po-brk")], tw = $(".po-tw", E), ce = $(".po-dc img, .po-bc", E); let i = 0, j = 0; const t = setInterval(() => { if (!S[0] || !S[0].isConnected) return clearInterval(t); const a = S[i]; a.classList.remove("on"); a.classList.add("sort"); i = (i + 1) % S.length; S[i].classList.remove("sort"); S[i].classList.add("on"); setTimeout(() => a.classList.remove("sort"), 500);
      /* la table : à chaque mot, un charm répond, la cerise tinte, un éclat traverse le mot */
      if (E1 === "bracelet" || E1 === "doux") return;   /* 29/11 (Marie : « que ça bouge, mais tranquille ; je préfère en rond ») : le rond tourne doucement, le mot change en fondu, rien d’autre */   /* 29/11 (Marie : « trop de trucs qui bougent, arrête le fast and furious du bracelet ») : B = seul le mot change, en fondu */
      if (D.length) { const d = D[j++ % D.length]; d.classList.add("brille"); setTimeout(() => d.classList.remove("brille"), 900); }
      if (ce) { ce.classList.remove("tinte"); void ce.offsetWidth; ce.classList.add("tinte"); }
      if (E1 === "bracelet" && tw) { tw.classList.remove("eclat"); void tw.offsetWidth; tw.classList.add("eclat"); } }, E1 === "bracelet" || (E1 === "doux" && MC !== "d170") ? 3000 : 2400); }
    if (k === "choix" && E1 === "iso") { const I = $(".po-iso", E); if (RM()) I.classList.add("act-a"); else { let b = 0; const acte = () => { if (!I || !I.isConnected) return; I.classList.toggle("act-a", !b); I.classList.toggle("act-b", !!b); b = 1 - b; setTimeout(acte, 4800); }; setTimeout(acte, 1100); } }
    if (k === "choix" && E1 === "film") { const F = $(".po-film", E); const tour = () => { if (!F || !F.isConnected) return; F.classList.remove("s1", "s2", "s3", "s4"); if (RM()) return F.classList.add("s4");
      [[1400, "s1"], [2500, "s2"], [3600, "s3"], [5400, "s4"]].forEach(([t, c]) => setTimeout(() => { if (!F.isConnected) return; F.classList.remove("s1", "s2", "s3"); F.classList.add(c); }, t)); setTimeout(tour, 13000); }; tour(); }
    if (k === "choix" && E1 === "notif" && !RM()) { const L = $(".po-nl", E); let i = 1; const t = setInterval(() => { if (!L || !L.isConnected) return clearInterval(t);
      L.insertAdjacentHTML("afterbegin", NOTIF(NOTIFS[i])); i = (i + 1) % NOTIFS.length; const n = L.children; if (n.length > 3) { const v = n[n.length - 1]; v.classList.add("part"); setTimeout(() => v.remove(), 500); } }, 2400); }
    const el = E.querySelector(".po"); if (el && sens !== 0 && !RM()) el.classList.add(sens < 0 ? "entreG" : "entre");
    if (k === "compte") { const i = $("#po-m", E); i.addEventListener("input", () => { if (i.classList.contains("faux")) aide(i, aideMail(i.value), false); }); setTimeout(() => { if (!i.value) i.focus(); }, 420); }
    if (k === "code") code6();
    if (k === "choix" && E1 === "m" && !RM()) { const S = [...E.querySelectorAll(".po-mcb span")], P = [...E.querySelectorAll(".po-mcp i")]; let i = 0;
      const t = setInterval(() => { if (!S[0] || !S[0].isConnected) return clearInterval(t); const a = S[i]; a.classList.remove("on"); a.classList.add("sort"); P[i].classList.remove("on");
        i = (i + 1) % S.length; S[i].classList.remove("sort"); S[i].classList.add("on"); P[i].classList.add("on"); setTimeout(() => a.classList.remove("sort"), 600); }, 1900); }
    if (k === "choix" && E1 === "d") { const L = [...E.querySelectorAll(".po-vt.m img")]; let i = 0; const t = setInterval(() => { if (!L[0] || !L[0].isConnected) return clearInterval(t); L[i].classList.remove("on"); i = (i + 1) % L.length; L[i].classList.add("on"); }, 2600); }
    if (k === "prenom") { const i = $("#po-p", E); i.addEventListener("input", () => { if (i.classList.contains("faux")) aide(i, i.value.trim() ? "" : "Écris ton prénom.", false); }); setTimeout(() => i.focus(), 420); }
    if (k === "enchantee") { uneLigne(); setTimeout(paillettes, 250); }
    if (k === "lien") { const i = $("#po-l", E); i.addEventListener("input", () => { const b = $('[data-po="prepare"]', E); if (b) b.disabled = !i.value.trim(); $(".po-err", E).textContent = ""; }); }
    if (!["prepare", "choix", "look"].includes(k)) note({ e: k === "plustard" ? "abo" : k });
  }
  window.__po = {
    actif: () => !!E.querySelector(".po"),
    /* son site fait à la 1re ouverture (gardé dans le téléphone) : c'est lui qui est rangé dans son compte après le paiement */
    aCreer: async () => ["choix", "compte", "code"].includes(PO.ecran) ? await avantAbo() : null,   /* juste après le compte, pas aux ouvertures suivantes */
    justeApresCompte: () => ["choix", "compte", "code"].includes(PO.ecran),   /* 15/12 : sans attendre (abonnement.js) */
    veutEnLigne: v => { try { if (v === false) localStorage.removeItem(EK); else return localStorage.getItem(EK) === "1"; } catch (e) {} return false; },
    brouillon: () => { if (!lis().fait) return null; try { const b = JSON.parse(localStorage.getItem("loginail-brouillon")); return b && b.nom ? b : null; } catch (e) { return null; } },
    montre, lis, cours: () => cours(),
  };

  /* 18/12 (D339) : « Ton planning », « Tes résas en ligne »… 23/12 (Marie : « ça va un petit peu trop vite ») : chaque mot reste 2,6 s bien posé (avant : 1,6 s), compté une fois l'ouverture finie. L'ancien mot SORT d'abord (220 ms, monte de 8 px et se floute),
     PUIS le nouveau entre (320 ms, depuis 8 px plus bas) : un seul mot dans la boîte à la fois, jamais l'un sur l'autre (le défaut d'avant : les deux se croisaient).
     « Réduire les animations » : fondu seulement. Le plus long (« Tes fiches clientes ») tient sur une ligne, même sur iPhone SE ; sinon l'écriture rapetisse (jamais coupé). */
  function motsOA() {
    const z = $(".po-oa-mot", E); if (!z) return;
    requestAnimationFrame(() => { if (!z.isConnected) return; const W = z.clientWidth, m = document.createElement("span"); m.style.visibility = "hidden"; z.appendChild(m); let L = 0;
      MOTS.forEach(t => { m.textContent = t; L = Math.max(L, m.getBoundingClientRect().width); }); m.remove();
      if (W && L > W) z.style.fontSize = Math.floor(parseFloat(getComputedStyle(z).fontSize) * W / L * 10) / 10 + "px"; });
    const POSE = 2600; let i = 0, occupe = false, pose = performance.now();
    const t = setInterval(() => {
      const vieux = z.querySelector("span"); if (!z.isConnected || !vieux) return clearInterval(t);
      if (occupe || document.hidden || window.__ouvOA) { pose = performance.now(); return; }   /* l'ouverture n'est pas finie, ou le mot bouge encore : son temps de lecture n'a pas commencé */
      if (performance.now() - pose < POSE) return;
      occupe = true; i = (i + 1) % MOTS.length;
      const moins = RM(), neuf = document.createElement("span"); neuf.textContent = MOTS[i];
      const sortie = moins ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: "translateY(0)", filter: "blur(0)" }, { opacity: 0, transform: "translateY(-8px)", filter: "blur(3px)" }];
      const entree = moins ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "translateY(8px)", filter: "blur(3px)" }, { opacity: 1, transform: "translateY(0)", filter: "blur(0)" }];
      const a = vieux.animate(sortie, { duration: 220, easing: "ease-in", fill: "forwards" });
      a.onfinish = a.oncancel = () => { vieux.remove(); if (!z.isConnected) return; z.appendChild(neuf);
        const b = neuf.animate(entree, { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" }); b.onfinish = b.oncancel = () => { occupe = false; }; };
    }, 100);
  }
  /* « Enchantée, Marie » sur UNE ligne : l'écriture rapetisse si le prénom est long */
  function uneLigne() { const h = $("#po-une", E); if (!h) return; let f = 44; h.style.fontSize = f + "px";
    while (h.scrollWidth > h.clientWidth + 1 && f > 22) { f -= 1; h.style.fontSize = f + "px"; } }
  function paillettes() { const z = $(".po-fin", E); if (!z || RM()) return; const C = ["#E0507F", "#A77BD6", "#D9A15E", "#F06A9B", "#C98BD9"], r = $("#po-une", E).getBoundingClientRect(), R = E.getBoundingClientRect();
    const cx = r.left - R.left + r.width / 2, cy = r.top - R.top + r.height / 2;
    for (let k = 0; k < 20; k++) { const s = document.createElement("span"); s.className = "po-pai2"; s.textContent = k % 3 ? "•" : "•"; s.style.color = C[k % 5]; s.style.left = cx + "px"; s.style.top = cy + "px"; E.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 110;
      s.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(1.1) rotate(160deg)`, opacity: 0 }], { duration: 1200 + Math.random() * 400, easing: "cubic-bezier(.15,.8,.3,1)" }).onfinish = () => s.remove(); } }
  /* le code en 6 cases : on avance tout seul, le code collé (ou proposé par l'iPhone) se répartit, la suite arrive toute seule */
  function code6() { const cs = [...E.querySelectorAll("#po-6 input")];
    const remplis = (v, d) => { v = String(v).replace(/\D/g, "").slice(0, 6 - d); [...v].forEach((c, j) => { if (cs[d + j]) cs[d + j].value = c; }); };
    cs.forEach((c, k) => {
      c.addEventListener("input", () => { const v = c.value.replace(/\D/g, ""); if (v.length > 1) remplis(v, k); else c.value = v;
        cs.forEach(x => x.classList.toggle("plein", !!x.value)); const vide = cs.find(x => !x.value);
        if (vide) { if (c.value) vide.focus(); } else { $("#po-6", E).classList.add("ok"); c.blur(); setTimeout(valide, 450); } });
      c.addEventListener("keydown", e => { if (e.key === "Backspace" && !c.value && cs[k - 1]) { cs[k - 1].value = ""; cs[k - 1].classList.remove("plein"); cs[k - 1].focus(); e.preventDefault(); } });
      c.addEventListener("focus", () => { const vide = cs.find(x => !x.value); if (vide && cs.indexOf(vide) < k) vide.focus(); }); });
    setTimeout(() => cs[0].focus(), 420); }

  /* ---------- le BAM (Mon site, sans site) : « ça vibre et BAM » en 3 s ---------- */
  function cadre(z) { const sc = $(".po-scene", z), mt = $(".po-mt", z); if (!sc || !mt) return;
    const h = Math.max(180, Math.min(364, sc.clientHeight - 6)), w = h * 168 / 364;
    mt.style.height = h + "px"; mt.style.width = w + "px"; $(".po-aa", z).style.width = w + "px";
    mt.style.setProperty("--k", ((w - 10) / 390).toFixed(4)); }
  addEventListener("resize", () => E.querySelectorAll(".po-bienv").forEach(cadre));
  const tween = (ms, f, ease = k => 1 - Math.pow(1 - k, 3)) => new Promise(r => { const t = performance.now(); const p = n => { const k = Math.min(1, (n - t) / ms); f(ease(k)); k < 1 ? requestAnimationFrame(p) : r(); }; requestAnimationFrame(p); });
  function etincelle(site, c) { const x = parseFloat(c.style.left) + c.offsetWidth / 2, y = parseFloat(c.style.top) + c.offsetHeight / 2, b = document.createElement("span");
    b.className = "po-eclat"; b.style.left = x + "px"; b.style.top = y + "px";
    b.innerHTML = Array.from({ length: 6 }, (_, k) => `<i style="--a:${k * 60}deg">•</i>`).join(""); site.appendChild(b); setTimeout(() => b.remove(), 700); }
  function vole(site, c, k) { const im = c.firstElementChild, gauche = parseFloat(c.style.left) < 180, dx = gauche ? -260 : 260, dy = -160 - (k % 3) * 60;
    c.style.opacity = 1;
    im.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${gauche ? -60 : 60}deg) scale(.6)` }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "backwards" });
    setTimeout(() => etincelle(site, c), 640); }
  function boom(z) { const b = $(".po-btn", z); if (!b || RM()) return; const bz = b.parentElement;
    b.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(.97)" }, { transform: "scale(1)" }], { duration: 600, easing: "cubic-bezier(.2,1.5,.4,1)" });
    const C = ["#E0507F", "#A77BD6", "#D9A15E", "#F06A9B", "#C98BD9"];
    for (let k = 0; k < 16; k++) { const p = document.createElement("span"); p.className = "po-pai"; p.textContent = k % 3 ? "•" : "•"; p.style.color = C[k % C.length]; bz.appendChild(p);
      const a = (k / 16) * Math.PI * 2 + Math.random() * .3, dx = Math.cos(a) * (120 + Math.random() * 40), dy = Math.sin(a) * (44 + Math.random() * 22);
      p.animate([{ transform: "translate(-50%,-50%) translate(0,0) scale(.3) rotate(0)", opacity: 1 }, { transform: `translate(-50%,-50%) translate(${dx * .7}px,${dy * .7}px) scale(1.2) rotate(90deg)`, opacity: 1, offset: .7 },
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.5) rotate(180deg)`, opacity: 0 }], { duration: 1100, easing: "ease-out" }).onfinish = () => p.remove(); } }
  async function bam(z) {
    if (!z || z.dataset.anime) return; z.dataset.anime = "1";
    cadre(z); requestAnimationFrame(() => cadre(z));
    const ici = () => z.isConnected;
    /* les images d'abord (sinon le BAM tomberait sur un site pas encore là) */
    await Promise.all([...z.querySelectorAll("img")].map(i => i.decode ? i.decode().catch(() => {}) : null)); if (!ici()) return;
    const mt = $(".po-mt", z), av = $(".po-av", z), site = $(".po-site", z), aa = $(".po-aa", z), fl = $(".po-flash", z), od = $(".po-onde", z), rf = $(".po-reflet", z);
    const L = [...site.querySelectorAll(".po-c")].sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top));
    let tour = 0;
    const spectacle = async () => { const t = ++tour, stop = () => !ici() || t !== tour;
      /* sa page d'aujourd'hui (la page de réservation grise) */
      aa.classList.remove("crea"); av.style.opacity = 1; mt.style.transform = ""; L.forEach(c => c.style.opacity = 0);
      if (RM()) { av.style.opacity = 0; aa.classList.add("crea"); L.forEach(c => c.style.opacity = 1); return; }
      await dort(500); if (stop()) return;
      /* elle tremble de plus en plus fort (0,7 s)… */
      await tween(700, k => { const a = .4 + k * k * 3.6; mt.style.transform = `translate(${(Math.random() * 2 - 1) * a}px,${(Math.random() * 2 - 1) * a * .6}px) rotate(${(Math.random() * 2 - 1) * a * .35}deg) scale(${1 - k * .05})`; }, k => k); if (stop()) return;
      /* … et BAM : flash, onde rose, petit pop du téléphone, son site tout habillé d'un coup */
      mt.style.transform = ""; [fl, od, mt].forEach(e => e.classList.remove("on", "bam")); void fl.offsetWidth; fl.classList.add("on"); od.classList.add("on"); mt.classList.add("bam");
      av.style.opacity = 0; aa.classList.add("crea");
      await dort(220); if (stop()) return;
      /* puis les charms arrivent en volant, un par un */
      for (let k = 0; k < L.length; k++) { if (stop()) return; vole(site, L[k], k); await dort(Math.min(80, 900 / L.length)); }
      await dort(200); if (stop()) return;
      rf.classList.remove("on"); void rf.offsetWidth; rf.classList.add("on");
      await dort(100); if (stop()) return; boom(z);   /* « elle l'a vu, maintenant crée ton site » */
      await dort(2600); if (stop()) return;
      spectacle(); };
    mt.addEventListener("click", () => spectacle());   /* toucher le téléphone = relancer */
    spectacle();
  }
  /* « Mon site » tant qu'elle n'a pas de site : le BAM et « Créer mon site » (remplace le petit iPhone qui changeait de style, creer-site.js) */
  const si0 = VUES.si;
  VUES.si = () => { if (brouillonSeul()) return enHaut(si0(), pret());
    if (!(S.user && !S.site)) return si0();
    return ecranSD(); };

  /* ===== 19/12 soir (Marie, D346 : « prêt en 1 minute, tout d'une couleur », « l'image de la pose sert à rien », « une animation beaucoup plus réelle ») =====
     « Mon site » sans site : SON site qui se monte sous ses yeux, avec SES données des premiers pas (ses prestations et leurs prix, ses horaires),
     puis une réservation qui tombe. Un seul effet à la fois, centré. Toucher le téléphone = relancer. */
  const SD = {
    prestas: () => { let l = []; try { l = (typeof prestasDispo === "function" ? prestasDispo() : []) || []; } catch (e) {}
      if (!l.length) l = (brouillon() || {}).prestations || [];
      return l.filter(p => p && p.nom).map(p => ({ nom: String(p.nom), prix: p.prix, duree: +p.duree || 60 })); },
    hor: h0 => { const h = h0 || (brouillon() || {}).horaires; if (!Array.isArray(h) || h.length !== 7) return "";
      const J = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"], o = h.map((x, i) => x && x.d && x.f ? i : -1).filter(i => i >= 0); if (!o.length) return "";
      const hh = t => { const [a, b] = String(t).split(":"); return `${+a} h${+b ? " " + b : ""}`; }, x = h[o[0]], suite = o.every((v, k) => !k || v === o[k - 1] + 1);
      const jours = o.length === 1 ? `Le ${J[o[0]]}` : suite ? `Du ${J[o[0]]} au ${J[o[o.length - 1]]}` : Maj(o.map(i => J[i]).join(", "));
      /* 21/12 : des heures différentes selon les jours → on n'écrit que les jours (avant : les heures du 1er jour pour tous, donc faux) */
      return o.every(i => h[i].d === x.d && h[i].f === x.f) ? `${jours}, ${hh(x.d)} – ${hh(x.f)}` : jours; },
    prenom: () => Maj(lis().prenom || (S.user && S.user.user_metadata && S.user.user_metadata.prenom) || ""),
    /* les couleurs de SON appli pour Personnaliser (comme monsite.js) */
    ap: () => { try { const cs = getComputedStyle(document.documentElement), h = k => (cs.getPropertyValue(k).trim().match(/^#([0-9a-f]{6})$/i) || [])[1];
      const l = [h("--v-acc"), h("--v-fonce"), h("--v-h2"), h("--v-doux")]; return l.every(Boolean) ? "&ap=" + l.join(".") : ""; } catch (e) { return ""; } },
  };
  /* --- son site en petit, pendant la création : sa photo, son nom, ses prestations (avec SES photos de poses, sinon celles de Loginail),
         ses réalisations, ses horaires, ses infos, ses règles, « Avant votre rendez-vous ». Ce qui manque encore est écrit en gris. --- */
  const PH0 = "loginail-app2/looks-grand/modeles/attente.webp",   /* 22/12 : tant qu'elle n'a pas mis sa photo, celle des looks du défilé : du premier au dernier écran, c'est le même site */
     PHP = [1, 2, 3, 4, 5, 6].map(n => IMG + "m-" + n + ".webp");   /* 19/12 nuit : les 6 photos envoyées par Marie */
  const AVANT0 = ["Venez sans vernis ni semi-permanent, ou réservez une dépose en même temps.", "Ne coupez pas vos ongles avant une pose.", "Une allergie ? Dites-le-moi avant le rendez-vous.", "Une idée de modèle ? Envoyez-moi votre inspi en photo."];
  const REG0 = { acompte: true, montant: "15 €", retard: "10 min", annulation: "48 h avant", frais: "Rien" };
  const eur = v => +v > 0 ? `${String(+v).replace(".", ",")} €` : "";
  const noteFr = n => (+n).toFixed(1).replace(".", ",");
  const regFr = r => [r.acompte ? `Acompte de ${r.montant} ${r.aQui === "nouvelles" ? "pour un premier rendez-vous" : "à la réservation"}` : r.protege === "garantie" ? (r.aQui === "nouvelles" ? "Carte en garantie pour un premier rendez-vous, rien à payer à la réservation" : "Carte en garantie, rien à payer à la réservation") : "Sans acompte", `annulation gratuite jusqu’à ${(String(r.annulation).match(/\d+/) || ["48"])[0]} h avant`, `${(String(r.retard).match(/\d+/) || ["10"])[0]} min de retard acceptées`].concat(/\d/.test(r.frais || "") ? [`puis ${r.frais} si annulation tardive ou absence`] : []).join(", ") + ".";
  /* 23/12 (Marie : « acompte, annulation, retard, comme ça c'est pas beau et on le lit pas », « en premier dans Bon à savoir », « fais-nous comme les étapes […] comme ça elle rajoute des trucs si besoin ») :
     le petit site montre « Bon à savoir » comme le vrai (designs-site.js) : les règles d'abord, en trois gros chiffres, puis ses infos ; et une étape de plus, la dernière,
     où elle touche ce qui est vrai chez elle. Mêmes données que Mon site › Bon à savoir (b.apropos + b.savoirPlus) : elle y retrouve tout. */
  const SAV = [["Pour venir", [["pk:gratuit", "Parking gratuit"], ["pk:payant", "Parking payant à côté"], ["pk:aucun", "Pas de parking"], ["fauteuil", "Accès en fauteuil roulant"]]],
    ["Pour payer", [["pa:carte", "Carte bancaire"], ["pa:nfc", "Sans contact"], ["pa:especes", "Espèces"], ["pa:cheque", "Chèque"], ["pa:virement", "Virement"], ["pa:paypal", "PayPal"]]],
    ["Au salon", [["toilettes", "Toilettes sur place"], ["enfants", "Enfants bienvenus"], ["animaux", "Animaux bienvenus"], ["+Thé, café ou eau offerts"], ["+Wi-Fi gratuit"], ["+Salon climatisé"], ["+Outils stérilisés"]]]];
  const savPlus = b => (Array.isArray(b.savoirPlus) ? b.savoirPlus : []).filter(Boolean);
  const savEst = (b, id) => { const A = b.apropos || {}, P = A.parking || {}, M = A.paiement || {};
    if (id[0] === "+") return savPlus(b).includes(id.slice(1));
    return !!({ "pk:gratuit": P.freeParkingLot || P.freeGarageParking || P.freeStreetParking, "pk:payant": P.paidParkingLot || P.paidGarageParking || P.paidStreetParking, "pk:aucun": P.aucun,
      "pa:carte": M.acceptsCreditCards || M.acceptsDebitCards, "pa:nfc": M.acceptsNfc, "pa:especes": M.acceptsCash || M.acceptsCashOnly, "pa:cheque": M.acceptsChecks, "pa:virement": M.acceptsTransfer, "pa:paypal": M.acceptsPaypal,
      fauteuil: (A.accessibilite || {}).wheelchairAccessibleEntrance === true, toilettes: A.toilettes === true, enfants: A.enfants === true, animaux: A.animaux === true })[id]; };
  /* les lignes, comme le site les écrit */
  const savLignes = b => { const A = b.apropos || {}, on = id => savEst(b, id), pa = [["pa:carte", "carte bancaire"], ["pa:nfc", "sans contact"], ["pa:especes", "espèces"], ["pa:cheque", "chèque"], ["pa:virement", "virement"], ["pa:paypal", "PayPal"]].filter(x => on(x[0])).map(x => x[1]);
    const t = pa.length === 1 && pa[0] === "espèces" ? "espèces uniquement" : pa.join(", ");
    return [A.toilettes === true ? ["toilettes", "Toilettes sur place"] : A.toilettes === false ? ["toilettes", "Pas de toilettes sur place"] : 0, on("pk:gratuit") ? ["pk", "Parking gratuit"] : on("pk:payant") ? ["pk", "Parking payant à proximité"] : on("pk:aucun") ? ["pk", "Pas de parking à proximité"] : 0,
      on("fauteuil") ? ["fauteuil", "Entrée accessible en fauteuil roulant"] : (A.accessibilite || {}).wheelchairAccessibleEntrance === false ? ["fauteuil", "Entrée non accessible en fauteuil roulant"] : 0, t ? ["pa", Maj(t)] : 0, on("enfants") ? ["enfants", "Enfants bienvenus"] : 0, on("animaux") ? ["animaux", "Animaux bienvenus"] : 0]
      .filter(Boolean).concat(savPlus(b).map(x => ["+" + x, x])); };
  /* 24/12 (Marie : « ta page est pleine, enlève une ligne […] si elle a beaucoup de trucs à écrire, comment on fait ? ») : elle touche et écrit tout ce qu'elle veut
     (20 phrases à elle au plus) ; son site montre les 10 premières lignes, puis « Voir les X autres » (designs-site.js, SAV_VUES : mêmes nombres) */
  const SAVPLUS = 20, SAVVUES = 10;
  const savNote = () => { const z = $(".sav-note", E), n = savLignes(CR.b).length; if (!z) return; z.hidden = n <= SAVVUES + 2; z.textContent = z.hidden ? "" : `Ta page montre les ${SAVVUES} premières lignes. Les autres s’ouvrent avec « Voir les ${n - SAVVUES} autres ».`; };
  const savMini = (b, r, neuf) => { const n = (v, d) => (String(v || "").match(/\d+/) || [d])[0], u = /%/.test(r.montant) ? "%" : "€", c = (x, y, t) => `<span><b>${x}<i>${y}</i></b>${t}</span>`;
    const fin = !r.acompte && r.protege === "garantie" ? `${esc(r.garantie || "50 %")}${/€/.test(r.garantie || "") ? "" : " du prix"}` : /\d/.test(r.frais || "") ? `${esc(r.frais)} de frais` : r.acompte ? "acompte gardé" : "";
    return `<small>Bon à savoir</small><div class="sp-rg">${r.acompte ? c(n(r.montant, 15), u, r.aQui === "nouvelles" ? "d’acompte la 1re fois" : "d’acompte") : c(0, "€", "en réservant")}${c(n(r.annulation, 48), "h", "avant, annulation gratuite")}${c(n(r.retard, 10), "min", "de retard maximum")}</div>${fin ? `<p class="sp-rgp">Annulation tardive ou absence : ${fin}.</p>` : ""}`
      + `<div class="sp-sv">${savLignes(b).map(([k, t]) => `<p${neuf && neuf === k ? ' class="neuf"' : ""}>${esc(t)}</p>`).join("")}</div>`; };
  const savPuce = (id, t) => `<button type="button" class="${savEst(CR.b, id) ? "on" : ""}" aria-pressed="${savEst(CR.b, id)}" data-sav="${esc(id)}">${esc(t || id.slice(1))}</button>`;
  const savHtml = () => { const tout = SAV.flatMap(g => g[1].map(x => x[0])), elle = savPlus(CR.b).map(x => "+" + x).filter(x => !tout.includes(x));
    return `<div class="sav">${SAV.map(([t, L], i) => `<div class="cr-gr"><span class="cr-lab">${t}</span><div class="cr-ch">${L.map(x => savPuce(...x)).join("")}${i === 2 ? elle.map(x => savPuce(x)).join("") : ""}</div></div>`).join("")}
      <div class="po-champ cr-champ sav-n"><input id="sav-n" placeholder="Écrire autre chose" maxlength="90" autocomplete="off" enterkeyhint="done" aria-label="Écrire autre chose"><button type="button" data-savok aria-label="Ajouter"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></button></div><p class="cr-note sav-note" hidden></p></div>`; };
  const savVoit = neuf => { const z = $('.cr-ap [data-k="regles"]', E); if (z) z.innerHTML = savMini(CR.b, CR.reg, neuf); savCale(); savNote(); };
  /* le petit site descend juste ce qu'il faut pour que la ligne ajoutée se voie */
  const savCale = () => { const ap = $(".cr-ap", E), s = ap && $('[data-k="regles"]', ap), inn = ap && $(".sp-in", ap); if (!s || !inn || ETS[CR.i].k !== "savoir") return;
    const y = Math.max(0, s.offsetTop - 14, s.offsetTop + s.offsetHeight - ap.clientHeight + 10); CR.apY = y; inn.style.transform = `translateY(${-y}px)`; };
  const savPose = (id, on) => { const b = CR.b, A = b.apropos = Object.assign({}, b.apropos || {}), [g, v] = id.split(":");
    if (id[0] === "+") b.savoirPlus = savPlus(b).filter(x => x !== id.slice(1)).concat(on ? [id.slice(1)] : []);
    else if (g === "pk") A.parking = !on ? {} : v === "gratuit" ? { freeParkingLot: true } : v === "payant" ? { paidParkingLot: true } : { aucun: true };
    else if (g === "pa") { const p = ["carte", "nfc", "especes", "cheque", "virement", "paypal"].filter(x => x === v ? on : savEst(b, "pa:" + x)), a = x => p.includes(x);
      A.paiement = p.length ? { acceptsCreditCards: a("carte"), acceptsDebitCards: a("carte"), acceptsNfc: a("nfc"), acceptsCash: a("especes"), acceptsChecks: a("cheque"), acceptsTransfer: a("virement"), acceptsPaypal: a("paypal"), acceptsCashOnly: p.length === 1 && a("especes") } : {}; }
    else if (id === "fauteuil") { A.accessibilite = Object.assign({}, A.accessibilite || {}); if (on) A.accessibilite.wheelchairAccessibleEntrance = true; else delete A.accessibilite.wheelchairAccessibleEntrance; }
    else if (on) A[id] = true; else delete A[id]; };
  const savPlein = id => id[0] === "+" && savPlus(CR.b).length >= SAVPLUS;
  const SAVTROP = `Tu as déjà ${SAVPLUS} phrases à toi : enlève-en une pour en ajouter une autre.`;
  const savDit = t => { const z = $(".po-err", E); if (z) z.textContent = t || ""; };
  const savAjoute = () => { const i = $("#sav-n", E); if (!i) return true; const t = Maj(i.value.replace(/\s+/g, " ")); if (!t) return true; const id = "+" + t;
    if (!savEst(CR.b, id)) { if (savPlein(id)) { savDit(SAVTROP); return false; } savPose(id, true); }
    i.value = ""; const ch = [...E.querySelectorAll("[data-sav]")].find(x => x.dataset.sav === id); if (ch) { ch.classList.add("on"); ch.setAttribute("aria-pressed", "true"); } else $(".sav .cr-gr:nth-of-type(3) .cr-ch", E).insertAdjacentHTML("beforeend", savPuce(id));
    savDit(); savVoit(id); return true; };
  E.addEventListener("click", ev => { const t = ev.target.closest && ev.target.closest("[data-sav],[data-savok]"); if (!t || !CR.b) return;
    if ("savok" in t.dataset) { const i = $("#sav-n", E); if (!i.value.trim()) return i.focus(); if (savAjoute()) i.blur(); return; }
    const id = t.dataset.sav, on = !savEst(CR.b, id); if (on && savPlein(id)) return savDit(SAVTROP);
    savPose(id, on); savDit(); E.querySelectorAll("[data-sav]").forEach(x => { const o = savEst(CR.b, x.dataset.sav); x.classList.toggle("on", o); x.setAttribute("aria-pressed", o); }); savVoit(on ? (id[0] === "+" ? id : id.split(":")[0]) : ""); });
  E.addEventListener("keydown", ev => { if (ev.target.id === "sav-n" && ev.key === "Enter") { ev.preventDefault(); if (savAjoute()) ev.target.blur(); } });
  const mini = (b, o) => { o = o || {}; const P = SD.prestas(), hor = SD.hor(o.hor || b.horaires), L = (P.length ? P : [{ nom: "Pose gel", prix: 55 }, { nom: "Remplissage", prix: 45 }, { nom: "Semi-permanent mains", prix: 30 }]).slice(0, 4);
    const tete = o.tete || (b.photos && b.photos[0] && b.photos[0].url), poses = o.poses || [], ph = tete || poses[0] || PH0, pr = SD.prenom(), nom = b.nom || (pr ? `Nails by ${pr}` : "Ton salon");
    const g = (v, t) => v ? esc(v) : `<span class="sp-g">${t}</span>`, adr = [b.rue, [b.cp, b.ville].filter(Boolean).join(" ")].filter(Boolean).join(", "), th = i => poses.length ? poses[i % poses.length] : PHP[i % PHP.length];
    return `<div class="sp"><div class="sp-in">
      <div class="sp-haut" data-k="photo"><img src="${esc(ph)}" alt=""></div>
      <div class="sp-carte" data-k="nom"><b class="sp-nom">${g(b.nom, nom)}</b>
        <div class="sp-et" data-k="avis">${b.note ? `<i>★★★★★</i> ${noteFr(b.note)}, ${b.nbAvis || 0} avis Google` : `<span class="sp-g">Tes avis Google</span>`}</div><span class="sp-res">Réserver</span></div>
      <div class="sp-sec" data-k="poses"><small>Prestations</small>${L.map((p, i) => `<div class="sp-l"><img src="${esc(th(i))}" alt=""><span>${esc(p.nom)}</span><b>${eur(p.prix)}</b></div>`).join("")}</div>
      <div class="sp-sec"><small>Mes réalisations</small><div class="sp-real">${[0, 1, 2].map(i => `<img src="${esc(th(i + 1))}" alt="">`).join("")}</div></div>
      ${hor || o.horGris ? `<div class="sp-sec" data-k="hor"><small>Horaires</small><p>${hor ? esc(hor) : '<span class="sp-g">Tes horaires</span>'}</p></div>` : ""}
      <div class="sp-sec" data-k="infos"><small>Infos pratiques</small><p data-k="adr">${g(adr, "Ton adresse")}</p><p data-k="tel">${g(b.telephone, "Ton téléphone")}</p><p data-k="ig">${g(b.insta, "Ton Instagram")}</p></div>
      <div class="sp-sec" data-k="regles">${savMini(b, o.reg || b.regles || REG0)}</div>
      <div class="sp-sec" data-k="avant"><small>Avant votre rendez-vous</small>${(b.avantRdv || AVANT0).map((x, i) => `<p class="sp-av"><i>${i + 1}</i>${esc(x)}</p>`).join("")}</div>
      </div></div>`; };

  /* --- « Mon site » sans site. 22/12 (D391, Marie devant la maquette : « Oui, on garde ») : LE DÉFILÉ DES LOOKS (modules/site-defile.js) : les vrais looks
         tout prêts, en grand, qu'on fait glisser ; tout l'écran prend la couleur du look de devant. Il remplace le site Dilerna « Ton salon » du 19/12
         et le petit téléphone du 21/12 (refusé : « là, c'est de la merde […] fais un truc de fou »). Textes de D391. Le look de devant (window.__siteLook)
         part avec elle dans la création : son site démarre habillé de ce look (crFini). Sans le fichier du défilé : le titre, la phrase et le bouton seuls. --- */
  const ecranSD = () => { const co = cours(), P = SD.prestas(), hor = SD.hor(), DF = window.__siteDefile;
    if (DF) { Promise.resolve().then(DF.tot); requestAnimationFrame(DF.monte); setTimeout(DF.monte, 0); }   /* dès que l'écran est posé, donc avant sa 1re image (rien ne clignote, même redessiné au milieu d'une image) ; puis à l'image suivante ; le 3e appel : page cachée, où les images ne passent pas */
    return `<div class="po po-bienv po-dansvue sd-bienv${DF ? " sf" : ""}">${DF ? DF.fond() : ""}<div class="sd-titre"><h2 class="sd-h">Ton site va faire<br>des jalouses.</h2>
      <p class="sd-p">${co ? "Tes réponses sont gardées, on reprend où tu en étais." : P.length && hor ? "Tes prestations et tes horaires sont déjà dedans." : P.length ? "Tes prestations sont déjà dedans." : "On le fait ensemble."}</p></div>
      ${DF ? DF.scene() : `<div class="sd-scene"></div>`}
      <div class="po-bas"><button class="po-btn nacre" data-po="site-creer">${co ? "Finir mon site" : "Essayer mon site gratuitement"}</button><p class="st-sous">Prêt en 1 minute. Il reste en brouillon tant que tu ne le mets pas en ligne.</p></div></div>`; };

  /* --- l'adresse : la rue (avec de vraies adresses proposées), puis code postal et ville à part (19/12 nuit, Marie : « on peut pas tout mettre sur une seule ligne ») --- */
  let SDadr = null, tSD;
  E.addEventListener("input", ev => { if (ev.target.id !== "po-sa") return; const c = ev.target, v = c.value.trim(), z = $("#po-sug", E); SDadr = null; clearTimeout(tSD);
    if (!z) return; if (v.length < 4) { z.innerHTML = ""; return; }
    tSD = setTimeout(async () => { const r = await fetch("https://data.geopf.fr/geocodage/search?index=address&autocomplete=1&limit=4&q=" + encodeURIComponent(v)).then(x => x.json()).catch(() => null);
      if (c.value.trim() !== v || !z.isConnected || /^cr-(cp|ville)$/.test(document.activeElement.id)) return; const l = ((r && r.features) || []).filter(f => f.properties.type !== "municipality");
      z.innerHTML = l.map((f, n) => `<button type="button" role="option" data-sdadr="${n}"><b>${esc(f.properties.name)}</b><small>${esc(f.properties.postcode)} ${esc(f.properties.city)}</small></button>`).join("");
      z.onclick = e => { const b = e.target.closest("[data-sdadr]"); if (!b) return; const f = l[+b.dataset.sdadr], p = f.properties;
        c.value = p.name; $("#cr-cp", E).value = p.postcode; $("#cr-ville", E).value = p.city;
        SDadr = { rue: p.name, o: { rue: p.name, cp: p.postcode, ville: p.city, position: { latitude: f.geometry.coordinates[1], longitude: f.geometry.coordinates[0] } } };
        z.innerHTML = ""; c.blur(); const ad = $('.cr-ap [data-k="adr"]', E); if (ad) { ad.textContent = `${p.name}, ${p.postcode} ${p.city}`; ad.classList.remove("sp-gris"); } }; }, 200); });

  /* --- la création (20/12, Marie : « 10 étapes, ça fait beaucoup ») : 6 écrans, une question à la fois, son site se remplit en haut.
         Les 2 photos en une (touche celle qui va en haut) ; téléphone et Instagram ensemble ; acompte, retard et annulation ensemble ;
         « Avant le rendez-vous » n'est plus demandé (les 4 phrases sont déjà mises, elle les change dans Mon site).
         « Tes prestations » n'arrive que s'il n'y en a aucune (premiers pas sautés), et se passe avec « Plus tard » --- */
  /* 21/12 (Marie, essai de l'acompte : « la création du site ne demande jamais les horaires » → son site partait en ligne sans aucune place) :
     si elle n'a pas encore mis ses horaires (premiers pas passés avec « Plus tard »), la création les demande ICI, sans la faire sortir :
     la même question que « Tes horaires » des premiers pas (un jour par ligne, ses heures, « Je ferme le midi »). Pas de « Plus tard » : sans horaires, aucune cliente ne peut réserver.
     Elle les a déjà mis : rien ne change, 6 écrans. (22/12 : les deux réunis, les 6 écrans + les horaires s'il en manque.) */
  const ETS0 = [
    { k: "nom", t: "Le nom de ton salon", s: "Il s’affiche en grand en haut de ton site." },
    { k: "photos", t: "Tes photos", s: "Ajoute tes plus belles poses.", tard: 1 },
    { k: "prestas", t: "Tes prestations", s: "Ce que tes clientes pourront réserver, avec tes prix.", tard: 1, siManque: 1 },
    { k: "avis", t: "Tu as des avis Google ?", s: "Ta note s’affiche sur ton site : c’est ce qui rassure le plus une nouvelle cliente." },
    { k: "hor", t: "Tes horaires", s: "Allume tes jours, règle tes heures. Tes clientes réservent seulement dedans." },
    { k: "adr", t: "Ton adresse", s: "Pour le plan et l’itinéraire de tes clientes.", tard: 1 },
    { k: "contact", t: "Te contacter", s: "Tes clientes pourront t’appeler, t’écrire et voir tes poses.", tard: 1 },
    { k: "regles", t: "Tes règles contre les lapins", s: "Tes clientes les lisent avant de réserver." },
    { k: "savoir", t: "Et chez toi ?", s: "Ton « Bon à savoir » : touche ce qui est vrai." },
  ];
  let ETS = ETS0.filter(e => e.k !== "hor" && !e.siManque);   /* refaite à chaque départ (crDepart) */
  const CHOIX = { montant: ["10 €", "15 €", "20 €", "30 %"], retard: ["5 min", "10 min", "15 min"], annulation: ["24 h avant", "48 h avant", "72 h avant"], frais: ["Rien", "10 €", "15 €", "20 €", "25 €"] };
  const CR = { i: 0, b: null, avis: "", av: null, tete: "", poses: [], toutes: [], choisie: 0, reg: null, hor: null };
  /* 23/12 (Marie : « il faut pas que quand on clique dessus, ça la change et ça la mette en haut à gauche […] ça reste au même endroit et il y a le carré bleu ») :
     CR.toutes = ses photos dans l'ordre où elle les a mises (il ne change jamais) ; CR.choisie = le numéro de sa préférée, celle du haut de son site.
     CR.tete et CR.poses (l'aperçu, l'enregistrement) en découlent. */
  const crPhotos = (L, i) => { CR.toutes = L; CR.choisie = L[i] ? i : 0; CR.tete = L[CR.choisie] || ""; CR.poses = L.filter((_, k) => k !== CR.choisie); };
  const crPhDit = () => { const n = CR.toutes.length; return n > 1 ? "Touche ta préférée : elle s’affiche en grand sur ton site. Touche le crayon pour l’agrandir." : n ? "Elle s’affiche en grand sur ton site. Ajoutes-en d’autres !" : "Ajoute tes plus belles poses."; };
  /* 24/12 (Marie : « si elle reclique dessus […] à côté de Ta préférée, il y a un petit bouton […] elle comprend qu'elle peut modifier pour la mettre plus grande ») :
     le crayon à côté de « Ta préférée », ou toucher encore la photo = l'écran « Ta photo » (photo-cadre.js), à la forme de la photo du haut de son site.
     CR.src : photo affichée → { f: le fichier de son iPhone (pour rester nette une fois agrandie) } ou { orig, cadrage } (déjà placée : elle peut revenir en arrière). En mémoire seulement : rien de plus à ranger dans le téléphone. */
  CR.src = new Map();
  const CRAYON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 5.5l3 3M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg>';
  let crEd = false;
  async function crEdite() { const P = window.PHOTO_CADRE, i = CR.choisie, u = CR.toutes[i]; if (!P || !u || crEd) return; crEd = true;
    try { const o = CR.src.get(u) || {}, r = await P.ouvre({ forme: "haut", titre: "Ta photo", src: o.orig || u, cadrage: o.cadrage || null, nette: o.f ? () => P.enImage(o.f, 2200) : null });
      const k = CR.toutes.indexOf(u); if (!r || k < 0 || PO.ecran !== "salon" || !ETS[CR.i] || ETS[CR.i].k !== "photos") return;
      if (r.enleve) { crPhotos(CR.toutes.filter((_, x) => x !== k), 0); return crRend(); }
      CR.src.set(r.url, { orig: r.orig, cadrage: r.cadrage }); crPhotos(CR.toutes.map((x, n) => n === k ? r.url : x), k);
      const im = E.querySelectorAll(".cr-tout>[data-cr-haut] img")[k]; if (im) im.src = r.url; crApercu("photo"); } finally { crEd = false; } }
  const aDesHoraires = h => Array.isArray(h) && h.some(x => x && x.d && x.f);
  /* 24/12 (Marie : « Oui, fais-le ») : les horaires de sa fiche Google → ceux de l'appli (lundi d'abord, { d, f, pd, pf } ou null).
     Deux ouvertures le même jour = une pause entre les deux (le plus grand trou). Ferme après minuit = 23 h 45. Ouvert 24 h/24 (Google n'écrit pas de fermeture) ou rien : null, l'appli garde son départ. */
  const horGoogle = L => { const J = [[], [], [], [], [], [], []], hm = m => `${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`, mn = x => (+x.hour || 0) * 60 + (+x.minute || 0);
    for (const p of Array.isArray(L) ? L : []) { if (!p || !p.open || !p.close) return null; const a = mn(p.open), f = p.close.day === p.open.day ? mn(p.close) : 1425; if (f > a && J[(p.open.day + 6) % 7]) J[(p.open.day + 6) % 7].push([a, f]); }
    const H = J.map(x => { if (!x.length) return null; x.sort((a, b) => a[0] - b[0]); let fin = x[0][1], trou = null; for (const [a, f] of x.slice(1)) { if (a - fin >= 15 && (!trou || a - fin > trou[1] - trou[0])) trou = [fin, a]; fin = Math.max(fin, f); }
      return Object.assign({ d: hm(x[0][0]), f: hm(fin) }, trou ? { pd: hm(trou[0]), pf: hm(trou[1]) } : {}); });
    return aDesHoraires(H) ? H : null; };
  /* ===== 24/12 (Marie : « même quand c'est pas enregistré […] il faut qu'il y ait marqué Tes clientes ne le voient pas encore et le site en ligne ; elle peut faire un retour,
     ne pas finaliser son site parce qu'elle fait quelque chose ») : ELLE PART AVANT « J'AI FINI », SON SITE NE SE PERD PLUS.
     1) Les questions sont finies (CR.fini) : son site est rangé dans son compte, en brouillon, dès qu'elle prend un look ou qu'elle sort (garde, sors). Appli coupée avant :
        « fait » le range à la prochaine ouverture. L'Accueil et « Mon site » le montrent comme les autres (site-a-toi.js).
     2) Elle s'arrête au milieu des questions : ses réponses restent dans le téléphone (cours) ; « Finir mon site » la remet à la même question. */
  const KC = "loginail-po-cours", coursOublie = () => { try { localStorage.removeItem(KC); } catch (e) {} };
  let coursTxt = "", coursObj = null;
  const cours = () => { if (!S.user || S.site) return null; let x = ""; try { x = localStorage.getItem(KC) || ""; } catch (e) {} if (x !== coursTxt) { coursTxt = x; try { coursObj = JSON.parse(x || "null"); } catch (e) { coursObj = null; } }
    return coursObj && coursObj.u === S.user.id && coursObj.b && coursObj.b.nom ? coursObj : null; };
  /* 24/12 (Marie : « j'ai dû tout retaper ») : une case à moitié écrite (sans « Suivant ») est gardée aussi, étape par étape */
  const CASES = ["cr-v", "po-sa", "cr-cp", "cr-ville", "cr-tel", "cr-ig"];
  const crTape = () => { if (!CR.b || PO.ecran !== "salon" || !ETS[CR.i]) return; const t = {}; CASES.forEach(id => { const x = $("#" + id, E); if (x) t[id] = x.value; }); if (Object.keys(t).length) (CR.tape = CR.tape || {})[ETS[CR.i].k] = t; };
  const coursNote = () => { if (!S.pret || !S.user || S.site || CR.fini || !CR.b || PO.ecran !== "salon" || !PO.dansAppli) return; const e = ETS[CR.i], b = Object.assign({}, CR.b), v = (($("#cr-v", E) || {}).value || "").trim(); if (e.k === "nom" && v) b.nom = v; if (!b.nom) return;
    b.photos = (CR.tete ? [CR.tete] : []).concat(CR.poses).map(url => ({ url, auteurs: [] })); b.regles = Object.assign({}, CR.reg); crTape(); const o = { u: S.user.id, k: e.k, tape: CR.tape, avis: CR.avis, devant: CR.devant || "", b }; if (CR.horG || CR.horSien) Object.assign(o, { hor: __horaires.lire(CR.hor), horG: CR.horG, horSien: CR.horSien });   /* ses horaires pas encore validés (ceux de Google, ou touchés) */
    try { localStorage.setItem(KC, JSON.stringify(o)); } catch (x) { b.photos = []; try { localStorage.setItem(KC, JSON.stringify(o)); } catch (y) {} } };
  document.addEventListener("visibilitychange", () => { if (document.hidden) coursNote(); }); addEventListener("pagehide", coursNote);
  try { sb.auth.onAuthStateChange(e => { if (e === "SIGNED_OUT") coursOublie(); }); } catch (e) {}
  /* ranger son site. gMien = le compte dont on a créé le site pendant cette création : on ne met à jour QUE celui-là (jamais un site fait sur un autre téléphone) */
  let gFile = Promise.resolve(), gMien = "";
  const garde = (b, fini) => { const u = S.user; if (!S.pret || !u) return Promise.resolve();
    const p = gFile.then(async () => { if (!S.user || S.user.id !== u.id) return;
      if (gMien !== u.id) { const { data: deja, error } = await sb.from("sites").select("slug").maybeSingle(); if (error) throw error; if (deja) return; await rangeBrouillonOublie(u, b, !fini); const { data: la } = await sb.from("sites").select("slug").maybeSingle(); if (!la) throw new Error("site pas rangé"); gMien = u.id; return; }
      const d = Object.assign({}, b); delete d.univers; delete d.exempleFictif; delete d._charmsU; const m = { donnees: d, maj: new Date().toISOString() }; if (fini && window.__abo && window.__abo.gratuit && !window.__abo.gratuit()) m.en_ligne = true;   /* déjà abonnée : comme avant, en ligne quand elle a fini */
      const { error } = await sb.from("sites").update(m).eq("pro_id", u.id); if (error) throw error;
      await sb.from("profils").update({ site_style: b.style || 1, site_couleur: b.couleur || "noir", site_mode: b.mode || "jour" }).eq("id", u.id); });
    gFile = p.catch(() => {}); return p; };
  /* elle sort de la création : son site est là tout de suite, il finit de se ranger derrière */
  async function sors() { const fini = CR.fini && S.pret && S.user && !S.site;
    if (!fini) coursNote(); else if (PO.ecran === "salon") { const b = await crSite(); if (CR.avant) { await crHabille(b); if (!(CR.avant.stickers || []).length) { b.stickers = []; b.lookPret = false; } } if (PO.ecran !== "salon") return; await crRange(b); }
    else if (CR.avant) await crRange(CR.avant); CR.avant = null;
    const b = fini ? brouillon() : null; CR.fini = false; PO.dansAppli = false; ouvertNote(); if (b && b.nom) S.site = { slug: "", en_ligne: false, donnees: b }; squelette(); rendu(); if (b && b.nom) finitDeRanger(b); }
  let aRanger = null;
  const finitDeRanger = async b => { aRanger = null; try { await garde(b); { const n = brouillon(); if (n && n.nom && JSON.stringify(n) !== JSON.stringify(b)) await garde(n); }   /* changé pendant qu'on rangeait */
      oublie(); await chargeTout(); if (!E.querySelector(".po-cree,.po-look,.po-prep") && !E.classList.contains("fe")) rendu(); } catch (e) { console.error(e); aRanger = b; setTimeout(() => { if (aRanger === b && S.user) finitDeRanger(b); }, 8000); } };   /* pas d'internet : on réessaie toutes les 8 s, dès qu'il revient, et à la prochaine ouverture (« fait ») */
  addEventListener("online", () => { if (aRanger && S.pret) finitDeRanger(aRanger); });
  const crDepart = () => { const c = cours(); CR.tape = c && c.tape || {}; CR.avant = null; CR.ici = "";
    CR.b = Object.assign({ source: "main", nom: "", prenom: "", rue: "", cp: "", ville: "", telephone: "", position: null, placeId: "", lienGoogle: "", horaires: null, note: null, nbAvis: 0, avis: [], photos: [], prestations: [] }, (c ? JSON.parse(JSON.stringify(c.b)) : brouillon()) || {}); CR.fini = false;
    if (ESSAI && !CR.b.nom) Object.assign(CR.b, { nom: "Nails by " + (SD.prenom() || "Léa") });
    const ph = (CR.b.photos || []).map(p => p.url).filter(Boolean); { const L = CR.toutes, memes = L.length && L.length === ph.length && L.every(u => ph.includes(u)); crPhotos(memes ? L : ph.slice(0, 9), memes ? L.indexOf(ph[0]) : 0); }   /* elle revient : ses photos sont restées à leur place */
    ETS = ETS0.filter(e => (e.k !== "hor" || !aDesHoraires(CR.b.horaires)) && (!e.siManque || !SD.prestas().length));
    CR.hor = __horaires.etat(null, true); CR.horVu = CR.horG = CR.horSien = false;   /* au départ : du mardi au samedi, 9 h – 19 h, comme les premiers pas */
    CR.i = 0; CR.apY = null; CR.gv = null; CR.lu = CR.b.note && CR.b.placeId ? CR.b.lienGoogle : ""; CR.avis = CR.b.note ? "oui" : ""; CR.av = (CR.b.avantRdv || AVANT0).map(x => ({ x, on: true })); CR.reg = Object.assign({}, REG0, CR.b.regles || {}); if (CR.reg.acompte) CR.reg = __reglesAcompte(CR.reg, true);
    if (c) { const n = ETS0.findIndex(e => e.k === c.k), i = ETS.findIndex(e => ETS0.indexOf(e) >= n); CR.i = i < 0 ? ETS.length - 1 : i; if (c.avis) CR.avis = c.avis; if (aDesHoraires(c.hor)) { CR.hor = __horaires.etat(c.hor); CR.horG = !!c.horG; CR.horSien = !!c.horSien; } } };
  /* 19/12 nuit (Marie : « on devrait reprendre la photo Ton salon, comme ça elle change directement ») : pour le nom et la photo, l'aperçu est son vrai site,
     celui de Mon site (« Ton salon »), qui prend son nom et sa photo à mesure ; il ne bouge pas tout seul (&fixe) */
  /* 22/12 (D391) : + &look= : l'aperçu des 1res étapes s'habille du look qu'elle avait devant elle dans le défilé (le site le lit dans pret.html ; un site qui ne le connaît pas encore l'ignore) */
  const VIT = () => `${SITE}loginail-creer/pret.html?public&s=dilerna&apercu&vitrine=Ton%20salon&fixe${CR.look ? "&look=" + encodeURIComponent(CR.look) : ""}`;
  /* 22/12 (Marie : « il faudrait que ça soit le site qu'elle a tourné […] le site qui a fait qu'elle a cliqué sur Créer mon site. Si elle s'est arrêtée sur Léopard rose, en haut tu mets celui-là ») :
     CR.devant = le look qui était devant au moment du clic. À TOUTES les étapes, l'aperçu est son site dans ce look : le modèle du look (looks-modeles.js), là tout de suite, avec son nom et sa photo ;
     pour les étapes du bas de la page (prestations, horaires, adresse, contact), le petit site prend le fond, les couleurs, l'écriture et les charms de ce look.
     Ce n'est que l'aperçu : rien n'est posé sur son site, c'est elle qui choisit à la fin (« Lequel te ressemble ? »). Sans look devant : l'aperçu neutre d'avant. */
  const MO = window.__modele, VUEM = { nom: [517, 793], photo: [0, 535], avis: [226, 760] };   /* ce qu'on voit de son site : le carré où s'écrit son nom, sans la photo (23/12, Marie : « le nom de ton salon, faut que ça soit le carré là où on voit le nom, tout simplement » ; la photo n'arrive qu'à « Tes photos ») ; le haut avec sa photo ; la carte avec ses avis */
  const moLook = () => MO && CR.devant && MO.a(CR.devant) ? CR.devant : "";
  const moSite = () => { const v = $("#cr-v", E), b = CR.b || {}; return Object.assign({}, b, { nom: v && ETS[CR.i].k === "nom" ? v.value : b.nom, photos: CR.tete ? [{ url: CR.tete }] : CR.poses && CR.poses[0] ? [{ url: CR.poses[0] }] : [] }); };
  function crModele(k) { const ap = $(".cr-ap", E), n = moLook(), [haut, bas] = VUEM[k], o = { attente: true }; if (!ap || !n) return false; let c = $(".cr-mo", ap);
    if (!c) { ap.innerHTML = `<div class="cr-vit cr-mo" role="img" aria-label="Ton site">${MO.html(n, moSite(), o)}</div>`; c = $(".cr-mo", ap); }
    const m = c.firstElementChild, pose = () => { if (!c.isConnected) return; const h = ap.clientHeight, z = Math.min(h / (bas - haut), ap.clientWidth / 393); if (!h) return; c.style.width = Math.round(393 * z) + "px"; c.style.height = Math.round((bas - haut) * z) + "px"; m.style.transform = `scale(${z.toFixed(4)}) translateY(${-haut}px)`; }; pose(); MO.maj(m, moSite(), o); requestAnimationFrame(pose);
    if (c.dataset.k && c.dataset.k !== k && c.animate && !RM()) c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" }); c.dataset.k = k; return true; }
  function crVit() { const ap = $(".cr-ap", E); if (!ap) return; if (crModele("nom")) return; let c = $(".cr-vit", ap);
    /* 22/12 (D391) : avec un look choisi, l'image d'attente n'est plus la vitrine bleue : c'est le fond de SON look (flou), le temps que le site arrive */
    const im = CR.look && window.__siteDefile ? window.__siteDefile.img(CR.look, 1) : "";
    if (!c) { ap.innerHTML = `<div class="cr-vit"${im ? ` style="background:#EAF1F9 url(${im}) center/cover no-repeat"` : ""}><iframe src="${VIT()}" title="Ton site" tabindex="-1" loading="eager"></iframe></div>`; c = $(".cr-vit", ap);
      const f = $("iframe", c), taille = () => { if (!c.isConnected) return; const k = c.clientWidth / 390; f.style.height = Math.round(c.clientHeight / k) + "px"; f.style.transform = `scale(${k})`; };
      CR.taille = taille; taille(); requestAnimationFrame(taille); f.addEventListener("load", () => { crVitDit(); setTimeout(() => { crVitDit(); c.classList.add("pret"); }, 350); }); }
    crVitDit(); }
  function crVitDit() { if ($(".cr-mo", E)) { const k = AP[ETS[CR.i].k]; return void crModele(VUEM[k] ? k : "nom"); }   /* 24/12 : chaque étape garde SON cadrage ; avant, le clavier des avis remettait celui du nom, avec une bande blanche dessous */ const f = $(".cr-vit iframe", E); if (!f || !f.contentWindow) return;
    const v = ($("#cr-v", E) && ETS[CR.i].k === "nom" ? $("#cr-v", E).value : CR.b.nom) || "";
    try { f.contentWindow.postMessage({ loginailVitrine: { nom: v.trim(), photo: CR.tete || "" } }, "*"); } catch (e) {} }
  /* le reste : son mini-site ; les étapes d'un même bloc (infos pratiques ; acompte, retard, annulation, avant le rendez-vous) gardent la même place : rien ne ressaute */
  const ANC = { tel: "adr", ig: "adr", contact: "adr", acompte: "regles", avant: "regles" };
  /* le petit site des étapes du bas, habillé du même look */
  const crHabit = h => { const n = moLook(), t = n && MO.teintes(n); if (!t) return h; const ch = window.__siteDefile.charms(n) || [];
    return h.replace('<div class="sp">', () => `<div class="sp sp-mo" style="--mf:url(${t.fond});--mc:${t.carte};--mt:${t.texte};--mn:${t.nom};--mb:${t.btn};--mbt:${t.btnT};--mp:'${t.pol}'">`) + `<span class="cr-chs" aria-hidden="true">${ch.slice(0, 3).map(x => `<img src="loginail-app2/looks-grand/charms/${x}.webp" alt="">`).join("")}</span>`; };
  function crApercu(k) { const ap = $(".cr-ap", E); if (!ap) return; if (VUEM[k] && crModele(k)) return; if (k === "nom" || k === "photo") return crVit();
    ap.innerHTML = crHabit(mini(CR.b, { tete: CR.tete, poses: CR.poses, reg: CR.reg, hor: CR.horVu ? __horaires.lire(CR.hor) : null, horGris: ETS.some(x => x.k === "hor") }));
    const el = ap.querySelector(`[data-k="${k}"]`), an = ap.querySelector(`[data-k="${ANC[k] || k}"]`) || el, inn = ap.querySelector(".sp-in"), sp = ap.querySelector(".sp"); if (!el || !inn) return;
    const sec = an.closest(".sp-sec,.sp-carte,.sp-haut") || an; el.classList.add("sp-ici");
    const y = Math.max(0, sec.offsetTop - 14);   /* sans butée en bas : une phrase ajoutée plus bas ne fait plus remonter l'aperçu */
    inn.style.transition = "none"; inn.style.transform = `translateY(${-(CR.apY == null ? y : CR.apY)}px)`; void inn.offsetWidth; inn.style.transition = "";
    if (CR.apY !== y) requestAnimationFrame(() => { inn.style.transform = `translateY(${-y}px)`; }); CR.apY = y; }
  const AP = { photos: "photo", prestas: "poses", contact: "tel", photo: "photo", poses: "poses", hor: "hor", adr: "adr", tel: "tel", ig: "ig", avis: "avis", acompte: "regles", regles: "regles", savoir: "regles", avant: "avant", nom: "nom" };
  const crDit = () => `Trop tard ou absente : <b>tu gardes ${/%/.test(CR.reg.montant) ? "son acompte" : "ses\u00a0" + esc(String(CR.reg.montant).replace(" ", "\u00a0"))}</b>.`;
  const puces = (cle, val, lab) => `<div class="cr-gr">${lab ? `<span class="cr-lab">${lab}</span>` : ""}<div class="cr-ch">${CHOIX[cle].map(m => `<button class="${val === m ? "on" : ""}" data-cr-ch="${cle}" data-v="${m}">${m.replace(" avant", "")}</button>`).join("")}</div></div>`;
  /* 22/12 soir (Marie : « quand le clavier s'ouvre pour le nom de ton salon, l'image se met tout en haut et ça la coupe ») : la case était sous le clavier,
     alors l'iPhone poussait toute la page vers le haut. Maintenant la page se range AU-DESSUS du clavier, dans le même mouvement : l'image rapetisse en restant entière,
     la case et le bouton montent. Vaut pour toutes les étapes où elle écrit ; quand la place manque (adresse, contact, très petits iPhone), l'image s'efface le temps d'écrire.
     23/12 (Marie, « Ton adresse » : « quand je clique dessus, ça me cache le truc en haut ») : pour l'adresse et le contact, le petit site reste lui aussi : il se raccourcit
     et garde sous les yeux la ligne qu'elle remplit (ckVise). Les adresses proposées se rangent en une rangée à la place de « Suivant » (rien ne se décale), et s'en vont dès
     qu'elle passe au code postal ou à la ville : avant, elles restaient ouvertes et poussaient le titre et la rue hors de l'écran.
     La page prend sa place finale PENDANT le toucher (l'iPhone regarde alors où est la case : visible, il ne pousse rien), le glissement est joué juste après. */
  const CK = { on: false, h: 0, vu: false, t: 0, H0: 0 };
  const ckCase = t => !!(t && t.matches && t.matches('#E .po-cree .cr-q input:not([type="file"])'));
  const ckPrevu = () => { let h = 0; try { h = +localStorage.getItem("loginail-clavier") || 0; } catch (e) {} return h > 150 && h < innerHeight * .65 ? h : Math.min(Math.round(innerHeight * .56), screen.height >= 800 ? 380 : 304); };
  function ckRange(on, h, joue) { const p = $(".po-cree", E); CK.on = on; CK.h = h; if (!p) return;
    const ap = $(".cr-ap", p), q = $(".cr-q", p), bas = $(".po-bas", p), titre = $(".cr-t", q), corps = q.querySelector(".cr-s ~ *") || q, L = [ap, q, bas].concat(titre ? [titre] : []), rep = [ap, corps, bas, titre], av = L.map((x, i) => rep[i].getBoundingClientRect()), avant = p.classList.contains("clav"), avS = p.classList.contains("clav-s"),
      petit = /\bk-(adr|contact)\b/.test(p.className), sp = petit ? $(".sp", ap) : null, spH = sp ? sp.getBoundingClientRect().height : 0;
    L.concat(sp || []).forEach(x => x.getAnimations && x.getAnimations().forEach(a => { if (a.id === "ck") a.cancel(); }));
    p.classList.remove("clav", "clav-s", "clav-p"); ap.style.height = ap.style.top = "";
    if (on) { const haut = ap.offsetTop, plein = ap.offsetHeight; p.style.setProperty("--ck", h + "px"); p.classList.add("clav");
      const reste = () => p.clientHeight - h - haut - q.scrollHeight - bas.offsetHeight - 14; let place = reste();   /* ce qui reste pour l'image */
      if (sp && place < 64) { p.classList.add("clav-p"); place = reste(); }   /* Safari avec ses barres, petits iPhone : tout se resserre un peu plus */
      if (p.classList.contains("k-nom") && place >= 120) ap.style.height = Math.min(place, av[0].height || place) + "px";
      else if (sp && place >= 54) ap.style.height = Math.min(place, plein) + "px";
      else { p.classList.remove("clav-p"); p.classList.add("clav-s"); ap.style.top = haut + "px"; } p.scrollTop = 0; }
    if (CR.taille) CR.taille(); if ($(".cr-mo", ap)) crVitDit(); if (petit) ckVise(document.activeElement);
    if (!joue || RM() || !ap.animate) return;
    let fait = false; const glisse = () => { if (fait || !p.isConnected || CK.on !== on) return; fait = true; const o = { duration: 320, easing: "cubic-bezier(.32,.72,0,1)" };
      const ar = L.map((x, i) => rep[i].getBoundingClientRect());   /* la case mène le mouvement ; le titre rattrape la petite phrase qui s'efface */
      L.forEach((x, i) => { const r = ar[i]; let k = null;
        if (i) { const dy = av[i].top - r.top - (i === 3 ? av[1].top - ar[1].top : 0); if (Math.abs(dy) > 1) k = [{ transform: `translateY(${dy}px)` }, { transform: "none" }]; }
        else if (p.classList.contains("clav-s")) k = avant ? null : [{ opacity: 1 }, { opacity: 0 }];
        else if (p.classList.contains("k-nom") && r.height && Math.abs(av[0].height - r.height) > 1) k = [{ transform: `scale(${av[0].height / r.height})` }, { transform: "none" }];
        else if (sp && !avS) { const h = sp.getBoundingClientRect().height; if (Math.abs(spH - h) > 1) sp.animate([{ height: spH + "px" }, { height: h + "px" }], o).id = "ck"; }   /* le bas du petit site suit le titre */
        else if (!on || avS) k = [{ opacity: 0 }, { opacity: 1 }];
        if (k) x.animate(k, o).id = "ck"; }); }; setTimeout(glisse, 0); requestAnimationFrame(glisse); }   /* au premier des deux : avant que la place finale ne soit dessinée */
  /* très petits iPhone : la case touchée peut être plus bas que ce qui se voit, on fait défiler les questions (pas la page) */
  function ckMontre(c) { const q = $(".cr-q", E), b = c && (c.closest(".po-champ") || c.closest(".rgl-case")); if (!q || !b) return; const d = b.offsetTop - q.offsetTop, y = Math.max(0, d + b.offsetHeight + 8 - q.clientHeight); if (y > q.scrollTop) q.scrollTop = y; else if (d - 40 < q.scrollTop) q.scrollTop = Math.max(0, d - 40); }
  /* le petit site raccourci montre la ligne de la case touchée (adresse, téléphone, Instagram) ; clavier fermé, il reprend sa place */
  function ckVise(c) { const ap = $(".po-cree .cr-ap", E), inn = ap && $(".sp-in", ap); if (!inn || CR.apY == null) return; let y = CR.apY;
    const el = CK.on && ap.style.height && $(`[data-k="${c && c.id === "cr-ig" ? "ig" : c && c.id === "cr-tel" ? "tel" : "adr"}"]`, ap);
    if (el) y = Math.max(y, Math.round(el.getBoundingClientRect().bottom - inn.getBoundingClientRect().top + 14 - ap.clientHeight)); inn.style.transform = `translateY(${-y}px)`; }
  function ckFerme(joue) { clearTimeout(CK.t); if (CK.on) ckRange(false, 0, joue); CK.vu = false; }
  E.addEventListener("focusin", ev => { if (!ckCase(ev.target)) return; const z = $("#po-sug", E); if (z && ev.target.id !== "po-sa") z.innerHTML = "";   /* la rue est finie : ses propositions s'en vont */
    if (!matchMedia("(hover:none)").matches) return; if (CK.on) { ckVise(ev.target); return void ckMontre(ev.target); }
    CK.H0 = innerHeight; CK.vu = false; ckRange(true, ckPrevu(), true); ckMontre(ev.target);
    clearTimeout(CK.t); CK.t = setTimeout(() => { if (CK.on && !CK.vu) ckFerme(true); }, 1200); });   /* clavier branché en vrai (iPad) : rien ne s'est ouvert, la page reprend sa place */
  E.addEventListener("focusout", ev => { if (CK.on && ckCase(ev.target) && !ckCase(ev.relatedTarget)) setTimeout(() => { if (CK.on && !ckCase(document.activeElement)) ckFerme(true); }, 0); });
  { const vv = window.visualViewport, suit = () => { if (!$(".po-cree", E) || !ckCase(document.activeElement) || !matchMedia("(hover:none)").matches) return;
      if (CK.on && (scrollY > 0 || vv.offsetTop > .5)) scrollTo(0, 0);   /* garde-fou : la page ne reste jamais poussée */
      const h = Math.round(innerHeight - vv.height), pris = CK.H0 && CK.H0 - innerHeight > 120;   /* pris : le téléphone a déjà raccourci la page lui-même */
      if (h > 120 || pris) { CK.vu = true; const n = pris ? 0 : h; if (!pris) try { localStorage.setItem("loginail-clavier", n); } catch (e) {}
        if (!CK.on || Math.abs(n - CK.h) > 3) { ckRange(true, n, true); ckMontre(document.activeElement); } }
      else if (CK.on && CK.vu) ckFerme(true); };   /* clavier rangé sans quitter la case (Android) */
    if (vv) { vv.addEventListener("resize", suit); vv.addEventListener("scroll", suit); } }
  /* ===== 22/12 : « Acompte, retard et annulation » plus belle, montant libre en € ou en % (Marie : « qu'elle écrive elle-même combien elle veut prendre », « un truc plus sympa »). version A « le gros montant », D412 ===== */
  const RG = { der: { "€": 15, "%": 30 } };
  const rgN = () => parseInt(CR.reg.montant, 10) || 15, rgU = () => /%/.test(CR.reg.montant) ? "%" : "€", rgMax = u => u === "%" ? 90 : 150;   /* 23/12 (Marie : « ça doit s'arrêter à 150 ») : 999 € avant ; Réglages : legal.js, même limite */
  const rgPose = (n, u) => { CR.reg.montant = `${Math.max(1, Math.min(rgMax(u), n))} ${u}`; RG.der[u] = rgN(); };
  const rgNb = t => esc(String(t)).replace(/ /g, "\u00a0"), rgE = v => (Math.round(v * 100) % 100 ? v.toFixed(2).replace(".", ",") : Math.round(v)) + "\u00a0€";
  const rgEx = () => { const p = SD.prestas().map(x => ({ nom: String(x.nom), prix: parseFloat(String(x.prix).replace(",", ".")) })).find(x => x.prix >= 20) || { nom: "Une pose", prix: 45 };
    const a = Math.min(p.prix, rgU() === "%" ? p.prix * rgN() / 100 : rgN()); return { nom: p.nom, prix: p.prix, a, r: p.prix - a }; };
  /* au maximum : le + pâlit et la petite ligne le dit, sinon « 300 » qui devient « 150 » ressemble à une panne */
  const rgFull = () => rgN() >= rgMax(rgU()), rgNote = () => { const x = rgEx(); return rgFull() ? `${rgMax(rgU())}\u00a0${rgU()} au plus. Exemple à ${rgE(x.prix)}` : `Exemple : ${esc(x.nom)} à ${rgE(x.prix)}`; };
  const rgSeg = (cle, L, val, dit) => `<div class="rgl-seg" role="group" aria-label="${dit}">${L.map(x => `<button type="button" class="${x === val ? "on" : ""}" aria-pressed="${x === val}" data-rgc="${cle}" data-v="${x}">${rgNb(x.replace(/ (min|h) ?(avant)?$/, ""))}</button>`).join("")}</div>`;
  const rgUn = () => `<div class="rgl-seg rgl-un" role="group" aria-label="En euros ou en pourcentage"><button type="button" class="${rgU() === "€" ? "on" : ""}" data-rgu="€">En €</button><button type="button" class="${rgU() === "%" ? "on" : ""}" data-rgu="%">En %</button></div>`;
  const rgCase = () => `<label class="rgl-case"><input id="rgl-m" value="${rgN()}" inputmode="numeric" maxlength="3" autocomplete="off" enterkeyhint="done" aria-label="Ton montant d’acompte" style="width:${String(rgN()).length * .74 + .04}em"><span>${rgU()}</span></label>`;
  const rgBas = () => { if (!CR.reg.acompte) return `<div class="rgl-t">Si elle annule trop tard ou ne vient pas, tu lui demandes</div>${rgSeg("frais", CHOIX.frais, CR.reg.frais, "Frais")}`;
    const x = rgEx(); return `<div class="rgl-gros"><button type="button" class="rgl-pm" data-rgp="-5" aria-label="Moins"><svg viewBox="0 0 20 20"><path d="M4 10h12"/></svg></button>${rgCase()}<button type="button" class="rgl-pm" data-rgp="5" aria-label="Plus" aria-disabled="${rgFull()}"><svg viewBox="0 0 20 20"><path d="M4 10h12M10 4v12"/></svg></button></div>
      ${rgUn()}<div class="rgl-ex"><div class="rgl-barre"><i style="width:${Math.max(6, x.a / x.prix * 100)}%"></i></div><div class="rgl-2"><span><b>${rgE(x.a)}</b> en réservant</span><span><b>${rgE(x.r)}</b> au salon</span></div><small>${rgNote()}</small></div>${window.__stripeQuoi ? `<div class="rgl-arg">${__stripeQuoi.lien("Comment je reçois l’argent ?")}</div>` : ""}`; };
  const rgA = () => `<div class="rgl rgl-a"><div class="rgl-c"><button type="button" class="rgl-sw" data-rgac role="switch" aria-checked="${!!CR.reg.acompte}"><b>Demander un acompte</b><i></i></button><div class="rgl-bas">${rgBas()}</div></div>
      <div class="rgl-c rgl-l"><div><b>Annulation gratuite<small>heures avant</small></b>${rgSeg("annulation", CHOIX.annulation, CR.reg.annulation, "Annulation gratuite, heures avant")}</div><div><b>Retard accepté<small>en minutes</small></b>${rgSeg("retard", CHOIX.retard, CR.reg.retard, "Retard accepté, en minutes")}</div></div>
      <p class="rgl-fin">${rgFin()}</p></div>`;
  const rgFin = () => !CR.reg.acompte ? "" : crDit();
  const rgMaj = () => { const i = $("#rgl-m", E), z = $(".rgl", E); if (!z) return; if (i && document.activeElement !== i) i.value = rgN(); if (i) i.style.width = (Math.max(1, i.value.length) * .74 + .04) + "em";
    { const x = rgEx(), b = z.querySelectorAll(".rgl-2 b"); if (b[0]) { b[0].textContent = rgE(x.a); b[1].textContent = rgE(x.r); $(".rgl-barre i", z).style.width = Math.max(6, x.a / x.prix * 100) + "%"; $(".rgl-ex small", z).innerHTML = rgNote(); $('[data-rgp="5"]', z).setAttribute("aria-disabled", rgFull()); } $(".rgl-fin", z).innerHTML = rgFin(); }
    crApercu("regles"); };
  E.addEventListener("input", ev => { if (ev.target.id !== "rgl-m") return; const i = ev.target; i.value = i.value.replace(/\D/g, "").replace(/^0+/, ""); const u = rgU(); if (+i.value > rgMax(u)) i.value = rgMax(u); if (i.value) rgPose(+i.value, u); rgMaj(); });
  E.addEventListener("focusin", ev => { if (ev.target.id === "rgl-m") { const i = ev.target; setTimeout(() => { try { i.setSelectionRange(0, 9); } catch (e) {} }, 0); } });
  E.addEventListener("focusout", ev => { if (ev.target.id === "rgl-m") setTimeout(rgMaj, 0); });
  E.addEventListener("keydown", ev => { if (ev.target.id === "rgl-m" && ev.key === "Enter") { ev.preventDefault(); ev.target.blur(); } });
  E.addEventListener("click", ev => { const t = ev.target.closest && ev.target.closest(".rgl button"); if (!t) return; const d = t.dataset;
    if ("rgac" in d) { const oui = !CR.reg.acompte; CR.reg = __reglesAcompte(CR.reg, oui);
      t.setAttribute("aria-checked", oui); const z = $(".rgl-bas", E); z.innerHTML = rgBas(); z.animate && !RM() && z.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); return rgMaj(); }
    if (d.rgp) { const n = rgN(), p = +d.rgp; rgPose(p > 0 ? Math.floor(n / 5) * 5 + 5 : Math.ceil(n / 5) * 5 - 5 || 5, rgU()); return rgMaj(); }
    if (d.rgu) { if (d.rgu === rgU()) return; rgPose(RG.der[d.rgu], d.rgu); t.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === t)); $(".rgl-case span", E).textContent = d.rgu; const i = $("#rgl-m", E); i.value = rgN(); return rgMaj(); }
    if (d.rgc) { CR.reg[d.rgc] = d.v; t.parentNode.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === t); x.setAttribute("aria-pressed", x === t); }); crApercu("regles"); } });
  /* 23/12 (Marie : « quand je fais suivant, le « et chez toi », je le vois pas ») : une nouvelle étape s'ouvre toujours tout en haut ; la même étape redessinée (photo enlevée…) garde sa place.
     overflow coupé un instant : sur l'iPhone, la page qui glisse encore sur sa lancée redescendrait toute seule. */
  const crHaut = q => { q.style.overflowY = "hidden"; q.scrollTop = 0; const p = $(".po-cree", E); if (p) p.scrollTop = 0; requestAnimationFrame(() => { q.style.overflowY = ""; q.scrollTop = 0; }); };
  function crRend() { const e = ETS[CR.i], b = CR.b, q = $(".cr-q", E); if (!q) return; ckFerme(false);
    const pc = $(".po-cree", E); if (pc) pc.className = "po po-cree k-" + e.k;
    $(".cr-prog span", E).textContent = `${CR.i + 1} sur ${ETS.length}`; $(".cr-prog b", E).style.width = ((CR.i + 1) / ETS.length * 100) + "%";
    const ok = $('[data-po="cr-ok"]', E), tard = $(".cr-tard", E); tard.hidden = !(e.tard || (e.k === "avis" && CR.avis === "oui"));
    ok.textContent = CR.i === ETS.length - 1 ? "Choisir mon look" : "Suivant"; ok.hidden = (e.k === "avis" && CR.avis !== "oui") || (e.k === "prestas" && !SD.prestas().length);   /* rien d'ajouté : ses deux boutons et « Plus tard », un seul bouton bleu à la fois */
    const champ = (id, v, at, ph) => `<div class="po-champ cr-champ">${at ? '<span class="cr-at">@</span>' : ""}<input id="${id}" value="${esc(v || "")}" ${ph || (e.k === "tel" ? 'type="tel" inputmode="tel" autocomplete="tel" placeholder="06 00 00 00 00"' : e.k === "ig" ? 'autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ton.instagram"' : e.k === "avis" ? 'type="url" inputmode="url" autocapitalize="off" autocorrect="off" placeholder="Colle le lien de ta fiche Google"' : 'autocapitalize="words" autocomplete="organization" placeholder="Nails by Léa"')} enterkeyhint="${e.k === "nom" ? "go" : "next"}"></div>`;   /* 24/12 (Marie : « qu'il y ait une flèche bleue, que ça fasse suivant ») : le nom du salon, touche bleue du clavier = « Suivant » */
    const veutVille = e.k === "avis" && CR.avis === "oui" && CR.gv != null;   /* 24/12 : le lien ne suffit pas, l'écran devient une seule question */
    let h = `<h2 class="sd-h cr-t">${veutVille ? "Dans quelle ville ?" : e.t}</h2><p class="cr-s">${veutVille ? "Ton lien donne le nom de ton salon, pas sa ville. Avec les deux, je trouve ta fiche." : e.k === "photos" ? crPhDit() : e.k === "adr" && b.adrGoogle && b.rue ? "Trouvée sur ta fiche Google. Vérifie qu’elle est juste." : e.k === "hor" && CR.horG && !CR.horSien ? "Trouvés sur ta fiche Google. Vérifie-les : tes clientes réservent seulement dedans." : e.s}</p>`;
    if (e.k === "nom") h += champ("cr-v", b.nom);
    if (e.k === "photos") { const L = CR.toutes;
      h += `<div class="cr-poses cr-tout">${L.map((u, i) => `<div class="${i === CR.choisie ? "haut" : ""}" data-cr-haut="${i}" role="button" tabindex="0" aria-pressed="${i === CR.choisie}" aria-label="Photo ${i + 1}, la mettre en grand sur mon site"><img src="${esc(u)}" alt=""><em>Ta préférée</em><button class="cr-mod" data-cr-mod aria-label="Placer ou agrandir ma photo">${CRAYON}</button><button data-cr-del="${i}" aria-label="Enlever cette photo">×</button></div>`).join("")}${L.length < 9 ? `<label class="cr-plus"><input type="file" accept="image/*" multiple id="cr-fm"><span>+</span><small>${L.length ? "Ajouter" : "Choisir dans mes photos"}</small></label>` : ""}</div>`
        + (L.length ? "" : '<p class="cr-note">Plus tard : une photo Loginail en attendant.</p>'); }
    if (e.k === "prestas") { const P = SD.prestas();
      h += (P.length ? `<div class="cr-prl">${P.slice(0, 6).map(p => `<p><span>${esc(p.nom)}</span><b>${p.prix ? esc(String(p.prix)) + " €" : ""}</b></p>`).join("")}${P.length > 6 ? `<p class="cr-g">et ${P.length - 6} autre${P.length > 7 ? "s" : ""}</p>` : ""}</div>` : "")
        + `<button class="${P.length ? "cr-pr2" : "po-btn nacre cr-pr1"}" data-po="cr-prestas">${P.length ? "Ajouter une autre prestation" : "Ajouter mes prestations à la main"}</button><button class="cr-pr2" data-po="cr-dicter">Dicter mes prestations</button>`; }   /* 23/12 (Marie : la photo « a pas marché […] plutôt ajouter en mode dictée ») : « Dicter » remplace « en photo ». 22/12 : les deux mêmes boutons que l'étape 1 des premiers pas (D384) : la fenêtre n'a plus de carré photo. Marie, devant deux boutons presque transparents : « on voit pas le ajouter à la main et le ajouter en photo » : le 1er en bleu, le 2e en blanc avec son contour */
    if (e.k === "contact") h += `<span class="cr-lab">Téléphone</span>${champ("cr-tel", b.telephone, false, 'type="tel" inputmode="tel" autocomplete="tel" placeholder="06 00 00 00 00"')}
      <span class="cr-lab">Instagram</span>${champ("cr-ig", String(b.insta || "").replace(/^@/, ""), true, 'autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ton.instagram"')}`;
    if (e.k === "photo") h += `<label class="cr-photo"><input type="file" accept="image/*" id="cr-f"><img src="${esc(CR.tete || PH0)}" alt=""><span>${CR.tete ? "Changer de photo" : "Choisir dans mes photos"}</span></label>${CR.tete ? "" : '<p class="cr-note">Plus tard : une photo Loginail en attendant.</p>'}`;
    if (e.k === "poses") h += `<div class="cr-poses">${CR.poses.map((u, i) => `<div><img src="${esc(u)}" alt=""><button data-cr-del="${i}" aria-label="Enlever cette photo">×</button></div>`).join("")}${CR.poses.length < 8 ? `<label class="cr-plus"><input type="file" accept="image/*" multiple id="cr-fm"><span>+</span><small>${CR.poses.length ? "Ajouter" : "Mes photos"}</small></label>` : ""}</div>`;
    if (e.k === "adr") h += champ("po-sa", b.rue, false, 'autocomplete="off" autocorrect="off" placeholder="N° et rue"') + '<div class="sd-sug" id="po-sug" role="listbox"></div>'
      + `<div class="cr-2">${champ("cr-cp", b.cp, false, 'inputmode="numeric" maxlength="5" autocomplete="postal-code" placeholder="Code postal"')}${champ("cr-ville", b.ville, false, 'autocomplete="address-level2" placeholder="Ville"')}</div>`;
    if (e.k === "hor") { h += __horaires.html(CR.hor, { carte: true, neuf: !CR.horVu, change: () => { CR.horSien = true; const z = $(".po-err", E); if (z) z.textContent = ""; crApercu("hor"); } }); CR.horVu = true; }   /* 24/12 (Marie : « Épurée ») : la même liste que les premiers pas (horaires-epures.js) */
    if (e.k === "tel") h += champ("cr-v", b.telephone);
    if (e.k === "ig") h += champ("cr-v", String(b.insta || "").replace(/^@/, ""), true);
    if (veutVille) h += `<span class="cr-lab">La ville de ton salon</span>${champ("cr-gv", CR.gv, false, 'type="text" autocapitalize="words" autocomplete="address-level2" placeholder="Ta ville"').replace(/enterkeyhint="\w+"/, 'enterkeyhint="go"')}<div class="po-err" role="alert"></div><div class="cr-gv"><span class="cr-lab">Ton lien Google</span>${champ("cr-v", b.lienGoogle)}</div>`;
    else if (e.k === "avis") h += `<div class="cr-oui"><button class="${CR.avis === "oui" ? "on" : ""}" data-po="cr-avis-oui">Oui, j’en ai</button><button data-po="cr-avis-non">Pas encore</button></div>`
      + (CR.avis === "oui" ? champ("cr-v", b.lienGoogle) + '<p class="cr-note">Sur Google Maps : ouvre ta fiche, touche « Partager », puis « Copier le lien ».</p>' : "");
    if (e.k === "regles") h += rgA();
    if (e.k === "savoir") h += savHtml();
    if (e.k === "avant") h += `<div class="cr-av">${CR.av.map((a, i) => `<button class="${a.on ? "on" : ""}" data-cr-av="${i}"><i></i><span>${esc(a.x)}</span></button>`).join("")}
      <div class="cr-ajout"><input id="cr-av-n" placeholder="Ajouter une phrase à toi" enterkeyhint="done" maxlength="140"><button data-po="cr-av-plus" aria-label="Ajouter"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg></button></div></div>`;
    if (!veutVille) h += '<div class="po-err" role="alert"></div>';
    /* 24/12 (Marie, « Tu as des avis Google ? » : « quand je clique, il va de gauche à droite ») : la page ne glisse de côté que quand on CHANGE d'étape.
       La même étape redessinée (« Oui, j'en ai », une photo ajoutée ou enlevée, une phrase en plus…) reste immobile. */
    const neuf = q.dataset.k !== e.k; q.innerHTML = h; q.classList.remove("cr-in"); if (neuf) { q.dataset.k = e.k; crHaut(q); void q.offsetWidth; q.classList.add("cr-in"); }
    const tp = neuf && (CR.tape || {})[e.k]; if (tp) CASES.forEach(id => { const x = $("#" + id, E); if (x && tp[id]) x.value = tp[id]; });   /* ce qu'elle avait commencé à écrire ; une case laissée vide n'efface pas ce que Google a rempli */
    if (neuf || e.k !== "avis") crApercu(AP[e.k]);   /* « Oui, j'en ai » ne change rien à son site : il n'est pas refabriqué */ if (e.k === "savoir") { savCale(); savNote(); }
    if (tp && (e.k === "adr" || e.k === "contact")) ["cr-ville", "cr-tel", "cr-ig"].forEach(id => { const x = $("#" + id, E); if (x) x.dispatchEvent(new Event("input", { bubbles: true })); });   /* et sur son petit site */
    const f = $("#cr-f", E); if (f) f.onchange = crPhoto; const fm = $("#cr-fm", E); if (fm) fm.onchange = crPoses;
    const v = $("#cr-gv", E) || $("#cr-v", E) || $("#po-sa", E) || $("#cr-tel", E); if (v && !matchMedia("(hover:none)").matches) setTimeout(() => v.focus(), 60); }
  /* 23/12 : elle touche le carré de son nom = elle écrit */
  E.addEventListener("click", ev => { if (PO.ecran === "salon" && CR.b && ETS[CR.i].k === "nom" && ev.target.closest(".cr-mo")) { const v = $("#cr-v", E); if (v) v.focus({ preventScroll: true }); } });
  /* ce qu'elle tape s'écrit tout de suite sur son site */
  E.addEventListener("input", ev => { if (PO.ecran !== "salon" || !CR.b) return; const k = ETS[CR.i].k, v = ev.target.value || "";
    if (k === "adr") { const el = $('.cr-ap [data-k="adr"]', E); if (!el) return; const t = [($("#po-sa", E) || {}).value, [($("#cr-cp", E) || {}).value, ($("#cr-ville", E) || {}).value].filter(x => x && x.trim()).join(" ")].filter(x => x && x.trim()).join(", ");
      el.textContent = t || "Ton adresse"; el.classList.toggle("sp-gris", !t); if (CK.on) ckVise(ev.target); return; }
    if (k === "nom") { clearTimeout(crApercu.t); crApercu.t = setTimeout(crVitDit, 120); return; }
    if (k === "contact") { const q = ev.target.id === "cr-tel" ? "tel" : ev.target.id === "cr-ig" ? "ig" : ""; const el = q && $(`.cr-ap [data-k="${q}"]`, E); if (!el) return;
      el.textContent = v.trim() ? (q === "ig" ? "@" + v.trim().replace(/^@/, "") : v.trim()) : (q === "ig" ? "Ton Instagram" : "Ton téléphone"); el.classList.toggle("sp-gris", !v.trim()); return; }
    const t = k === "nom" ? ".sp-nom" : k === "tel" ? '[data-k="tel"]' : k === "ig" ? '[data-k="ig"]' : ""; const el = t && $(".cr-ap " + t, E); if (!el || ev.target.id !== "cr-v") return;
    el.textContent = v.trim() ? (k === "ig" ? "@" + v.trim().replace(/^@/, "") : v.trim()) : ({ nom: "Ton salon", tel: "Ton téléphone", ig: "Ton Instagram" })[k]; el.classList.toggle("sp-gris", !v.trim()); });
  E.addEventListener("click", ev => { if (PO.ecran !== "salon" || !CR.b) return;
    const a = ev.target.closest("[data-cr-av]"); if (a) { const x = CR.av[+a.dataset.crAv]; x.on = !x.on; a.classList.toggle("on", x.on); CR.b.avantRdv = CR.av.filter(y => y.on).map(y => y.x); crApercu("avant"); return; }
    const c = ev.target.closest("[data-cr-ch]"); if (c) { CR.reg[c.dataset.crCh] = c.dataset.v; c.parentNode.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === c)); crApercu("regles"); return; }
    const d = ev.target.closest("[data-cr-del]"); if (d) { if (ETS[CR.i].k === "photos") { const x = +d.dataset.crDel, c = CR.choisie; crPhotos(CR.toutes.filter((_, k) => k !== x), x === c ? 0 : c - (x < c)); crRend(); } else { CR.poses.splice(+d.dataset.crDel, 1); crRend(); } return; }
    const hh = ev.target.closest("[data-cr-haut]"); if (hh) { const i = +hh.dataset.crHaut; if (i === CR.choisie) return void crEdite(); crPhotos(CR.toutes, i);
      hh.parentNode.querySelectorAll("[data-cr-haut]").forEach(x => { x.classList.toggle("haut", x === hh); x.setAttribute("aria-pressed", x === hh); }); crApercu("photo"); } });
  /* les photos : réduites sur le téléphone avant d'être rangées (l'en-tête en 1200 px, les poses en 900 px) */
  const reduit = (f, max, q) => new Promise((ok, non) => { const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL("image/jpeg", q)); };
    im.onerror = () => { URL.revokeObjectURL(u); non(); }; im.src = u; });
  /* 26/12 : des photos très chargées, à 9, remplissaient presque toute la mémoire du téléphone. Au-delà de PLACE, elles sont refaites un peu plus petites (bien assez pour un écran de téléphone),
     par paliers, toujours depuis la photo reçue. grande = celle du haut de son site (plus de 1000 px), petite = les autres. */
  const PLACE = 19e5, ALLEGE = [[1300, .8, 820, .72], [1100, .74, 720, .66], [900, .66, 600, .58]], poids = L => L.reduce((n, u) => n + (u || "").length, 0);
  const refait = (u, [G, gq, P, pq]) => new Promise(ok => { if (!/^data:image\//.test(u || "")) return ok(u); const im = new Image(); im.onerror = () => ok(u);
    im.onload = () => { try { const M = Math.max(im.width, im.height), g = M > 1000, k = Math.min(1, (g ? G : P) / M), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); const x = c.toDataURL("image/jpeg", g ? gq : pq); ok(x.length < u.length ? x : u); } catch (e) { ok(u); } }; im.src = u; });
  const crAllege = async (L, k) => { const R = []; for (const u of L) R.push(await refait(u, ALLEGE[k])); return R; };
  const crTient = async () => { const L = CR.toutes; if (poids(L) <= PLACE) return; let R = L; for (let k = 0; k < ALLEGE.length && poids(R) > PLACE; k++) R = await crAllege(L, k);
    if (CR.toutes !== L) return; R.forEach((u, i) => { if (u !== L[i] && CR.src.has(L[i])) CR.src.set(u, CR.src.get(L[i])); }); crPhotos(R, CR.choisie); };
  async function crPhoto() { const f = this.files && this.files[0]; if (!f) return; try { CR.tete = await reduit(f, 1600, .88); crRend(); } catch (e) { $(".po-err", E).textContent = "Cette photo ne s’ouvre pas. Essaie une autre."; } }
  async function crPoses() { const tout = ETS[CR.i].k === "photos", L = [...(this.files || [])].slice(0, tout ? 9 - CR.toutes.length : 8 - CR.poses.length); let rate = 0;
    for (const f of L) { try { if (tout) { const u = await (CR.toutes.length ? reduit(f, 900, .78) : reduit(f, 1600, .88)); CR.src.set(u, { f }); crPhotos(CR.toutes.concat(u), CR.choisie); } else CR.poses.push(await reduit(f, 900, .78)); } catch (e) { rate++; } }
    if (tout) await crTient(); crRend(); if (rate) $(".po-err", E).textContent = rate > 1 ? `${rate} photos ne s’ouvrent pas.` : "Une photo ne s’ouvre pas."; }
  function crAjoute() { const n = $("#cr-av-n", E), t = n && n.value.trim(); if (!t) { if (n) n.focus(); return; }
    CR.av.push({ x: t, on: true }); CR.b.avantRdv = CR.av.filter(y => y.on).map(y => y.x); crRend(); const m = $("#cr-av-n", E); if (m) m.focus(); }
  async function crOk(passe) { const e = ETS[CR.i], b = CR.b, err = $(".po-err", E); let v = (($("#cr-v", E) || {}).value || "").trim(); if (passe) CR.gv = null;
    if (!passe) {
      if (e.k === "nom") { if (!v) { err.textContent = "Écris le nom de ton salon."; return; } b.nom = v; }
      if (e.k === "adr") { const rue = (($("#po-sa", E) || {}).value || "").trim(), cp = (($("#cr-cp", E) || {}).value || "").trim(), ville = (($("#cr-ville", E) || {}).value || "").trim();
        if (rue || cp || ville) { if (!rue || !ville) { err.textContent = "Il manque la rue ou la ville."; return; } if (cp && !/^\d{5}$/.test(cp)) { err.textContent = "Le code postal a 5 chiffres."; return; }
          Object.assign(b, { adrGoogle: !!b.adrGoogle && rue === b.rue && cp === b.cp && ville === b.ville, rue, cp, ville, position: SDadr && SDadr.rue === rue ? SDadr.o.position : rue === b.rue && cp === b.cp && ville === b.ville ? b.position : null }); } }
      if (e.k === "hor") { if (!CR.hor.j.some(x => x.on)) { err.textContent = "Allume au moins un jour."; err.scrollIntoView({ block: "nearest" }); return; }
        b.horaires = __horaires.lire(CR.hor); }
      if (e.k === "contact") { const t = (($("#cr-tel", E) || {}).value || "").trim(), g = (($("#cr-ig", E) || {}).value || "").trim();
        if (t && t.replace(/\D/g, "").length < 10) { err.textContent = "Ton numéro n’a pas l’air complet."; return; } b.telephone = t;
        b.insta = g ? "@" + g.replace(/^@+/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "") : ""; }
      if (e.k === "tel" && v) { if (v.replace(/\D/g, "").length < 10) { err.textContent = "Ton numéro n’a pas l’air complet."; return; } b.telephone = v; }
      if (e.k === "ig" && v) b.insta = "@" + v.replace(/^@+/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/\/.*$/, "");
      if (e.k === "avis" && CR.avis === "oui" && !(v && v === CR.lu)) {   /* 24/12 : déjà lu (elle est revenue en arrière) : on avance ; le lien que Google renvoie (maps.google.com/?cid=…) ne se relit pas, elle voyait « pas trouvé » */ v = lienGoogleDe(v); if (!v) { err.textContent = "Colle d’abord le lien de ta fiche Google."; return; }
        /* 24/12 (Marie : « j'ai mis mon lien share.google, il veut pas le trouver ») : ce lien donne le nom, pas la ville. L'appli avait son téléphone (inscription), donc ne demandait
           jamais la ville ; et si ce numéro n'est pas celui de sa fiche, le serveur répond « introuvable ». Maintenant : on essaie avec ce qu'on sait déjà ; pas trouvé = l'écran demande « Dans quelle ville ? » (déjà remplie si on la connaît : elle peut être fausse), et elle réessaie. */
        const cv = $("#cr-gv", E), part = lienPartageGoogle(v), vg = (cv ? cv.value : b.ville || (S.profil || {}).ville || "").trim(), tg = b.telephone || (S.profil || {}).telephone || "";
        b.lienGoogle = v; if (cv) CR.gv = vg;
        const ville = (dit, attendu) => { CR.gv = vg; crRend(); const z = $(".po-err", E); z.textContent = dit; if (dit) z.scrollIntoView({ block: "nearest" }); else crHaut($(".cr-q", E)); const i = $("#cr-gv", E); if (i && !(attendu && matchMedia("(hover:none)").matches)) i.focus({ preventScroll: true }); };   /* après une attente, l'iPhone n'ouvre pas le clavier : la page monterait puis redescendrait */
        if (part && !vg && (cv || !tg)) return ville(cv ? "Écris la ville de ton salon." : "");
        const ok = $('[data-po="cr-ok"]', E); ok.disabled = true; ok.textContent = "Je lis tes avis…";
        let g = null; try { g = ESSAI ? { note: 4.9, nbAvis: 48, avis: [], placeId: "", lienGoogle: v, adresse: "12 Rue des Lilas, 13008 Marseille, France", horaires: [2, 3, 4, 5, 6].map(day => ({ open: { day, hour: 9, minute: 30 }, close: { day, hour: 18, minute: 30 } })) } : (await sb.functions.invoke("lire-fiche", { body: { lien: v, ville: vg, telephone: tg } })).data; } catch (x) { console.warn(x); }
        ok.disabled = false;
        if (PO.ecran !== "salon" || ETS[CR.i] !== e) return;   /* elle est revenue en arrière pendant la lecture */
        if (!(g && !g.erreur && g.note && (g.sourceAvis || "Google") === "Google")) {
          if (part) return ville(cv ? "Je n’ai pas trouvé ta fiche. Vérifie le lien et la ville, ou touche « Plus tard »." : "", true);
          crRend(); $(".po-err", E).textContent = "Je n’ai pas trouvé tes avis avec ce lien. Vérifie-le, ou touche « Plus tard »."; return; }
        CR.gv = null;
        Object.assign(b, { note: g.note, nbAvis: g.nbAvis || 0, sourceAvis: g.sourceAvis || "Google", avis: (g.avis || []).filter(a => a && a.texte).map(a => ({ auteur: a.auteur, note: a.note, texte: a.texte })), placeId: g.placeId || b.placeId, lienGoogle: g.lienGoogle || v }); CR.lu = b.lienGoogle;
        /* 24/12 (Marie : « direct, je dois marquer la ville… c'est trop bizarre ») : sa fiche Google donne aussi son adresse ; « Ton adresse » arrive remplie, elle vérifie.
           Jamais par-dessus une adresse qu'elle a écrite elle-même. */
        const ad = !b.rue && String(g.adresse || "").match(/^(?:(.+?),\s*)?(\d{5})\s+([^,]+)(?:,\s*France)?$/);
        if (ad) Object.assign(b, { rue: (ad[1] || "").trim(), cp: ad[2], ville: ad[3].trim(), position: g.position || null, adrGoogle: true });
        else if (cv && vg && !b.ville) b.ville = vg;
        /* et ses horaires : « Tes horaires » arrive réglé comme sur Google ; jamais si elle les a déjà touchés ou validés */
        const hg = !CR.horSien && !aDesHoraires(b.horaires) && ETS.some(x => x.k === "hor") && horGoogle(g.horaires); if (hg) { CR.hor = __horaires.etat(hg); CR.horG = true; }
        crApercu("avis"); await dort(800); }
      if (e.k === "savoir" && !savAjoute()) return;
      if (e.k === "avant") { const n = $("#cr-av-n", E); if (n && n.value.trim()) crAjoute(); b.avantRdv = CR.av.filter(y => y.on).map(y => y.x); }
    }
    if (CR.tape) delete CR.tape[e.k]; if (CR.i < ETS.length - 1) { CR.i++; return crRend(); }
    crFini(); }
  /* 22/12 (D391) : le look qu'elle avait devant elle dans le défilé de « Mon site » : son site démarre habillé de ce look. Le design de chaque look
     (les mêmes clés que ses looks enregistrés : en-tête, fond, couleurs, écriture, charms et leurs places) est dans looks-grand/designs.json,
     fabriqué par outils/essais/looks-designs.py à partir du vrai Personnaliser. Rien ne bloque la création : fichier absent ou look inconnu = comme avant. */
  const LOOK_D = "loginail-app2/looks-grand/designs.json?v=18"; let lookT = null;
  const lookTable = () => lookT || (lookT = fetch(LOOK_D).then(r => r.ok ? r.json() : null).catch(() => null).then(T => { lookTable.T = T; return T; }));
  function crLook(n) { CR.look = typeof n === "string" ? n : ""; if (CR.look) lookTable(); }
  async function crHabille(b) { if (!CR.look) return;
    const T = await Promise.race([lookTable(), new Promise(r => setTimeout(() => r(null), 2500))]), d = T && T[CR.look]; if (!d || typeof d !== "object") return;
    Object.keys(d).forEach(k => { if (d[k] === null) delete b[k]; else b[k] = JSON.parse(JSON.stringify(d[k])); });
    b.lookNom = CR.look; b.lookBase = CR.look; b.lookPret = true; }
  /* de quel look est son site en ce moment ? (l'en-tête, le fond, la couleur et l'écriture sont ceux d'un look) ; "" = un style à elle */
  const DESS = ["fond", "police", "couleur", "entete"], memeDess = (a, b) => DESS.every(k => (a[k] || "") === (b[k] || "")), photosDe = b => JSON.stringify(b.photos || []);
  const lookDe = b => { const T = lookTable.T || {}; return Object.keys(T).find(x => memeDess(T[x], b)) || ""; };
  const crImage = b => lookTable().then(() => { const p = crImage.pris; if (!p || p.photos !== photosDe(b)) return "";
    const n = lookDe(b); return n ? "pret:" + n : memeDess(p, b) ? null : ""; });   /* null = rien n'a changé : on garde l'image qu'on a */
  /* elle a glissé vers un autre look dans Personnaliser : le nom écrit sous son site est celui du look qu'elle a VRAIMENT (avant : celui de départ restait).
     Un nom qu'elle a donné elle-même ne bouge pas ; un fond à elle = « Mon look ». Rend true si le nom a changé. (choisir-look.js s'en sert aussi, dans « Mon site ») */
  window.__lookNomme = (b, fondAvant) => { const a = b.lookNom || ""; if (a && a !== b.lookBase) return false; const n = lookDe(b);
    if (n) { b.lookBase = n; b.lookNom = n; return n !== a; } if (!a || (b.fond || "") === (fondAvant || "")) return false; delete b.lookNom; delete b.lookBase; return true; };
  window.__lookTable = lookTable;
  /* son site, tel qu'elle vient de le décrire, SANS look */
  async function crSite() { const b = CR.b;
    b.regles = Object.assign({}, CR.reg);
    if (!b.avantRdv) b.avantRdv = CR.av.filter(y => y.on).map(y => y.x);
    { const n = (brouillon() || {}).prestations || []; if (n.length > (b.prestations || []).length) b.prestations = n; }
    let L = (CR.tete ? [CR.tete] : []).concat(CR.poses);
    /* aucune photo (« Plus tard ») : la photo Loginail en attendant, comme l'écran le dit (jamais une case vide sur son site) */
    if (!L.length) try { if (!crSite.ph0) { const bl = await (await fetch(PH0)).blob(); crSite.ph0 = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(bl); }); } L = [crSite.ph0]; b.photosLoginail = true; } catch (e) {}
    b.photos = L.map(url => ({ url, auteurs: [] }));
    if (!(b.prestations || []).length) b.prestations = SD.prestas().map(p => ({ nom: p.nom, prix: +p.prix || 0, duree: p.duree }));
    if (b.prestations.length) b.tarifsVerifies = true;
    const pr = SD.prenom(); if (pr) b.prenom = pr;
    return window.__choisirLook ? window.__choisirLook.nu(b) : Object.assign({}, b); }
  /* 26/12 (Marie : « Tes photos sont trop lourdes pour ce téléphone ») : la petite mémoire du téléphone est comptée. Quand elle avait quitté l'appli au milieu, sa copie de secours (cours)
     y était encore au moment de ranger son site : ses photos étaient là DEUX fois, et 7 photos suffisaient à bloquer. Maintenant : la copie laisse sa place ; si ça ne suffit pas, les photos
     sont allégées ; si rien ne marche, la copie revient et le message s'affiche (rien n'est perdu). */
  const crRange = async b => { const mets = () => { try { window.__pasSync = 1; localStorage.setItem("loginail-brouillon", JSON.stringify(b)); return true; } catch (e) { console.warn(e); return false; } finally { window.__pasSync = 0; } };
    if (mets()) return true;
    let c = null; try { c = localStorage.getItem(KC); } catch (e) {} coursOublie(); if (mets()) return true;
    const av = b.photos || []; for (let k = 0; k < ALLEGE.length; k++) { const L = await crAllege(av.map(p => p.url), k); b.photos = av.map((p, i) => Object.assign({}, p, { url: L[i] })); coursOublie(); if (mets()) return true; }
    b.photos = av; if (c) try { localStorage.setItem(KC, c); } catch (e) {}
    const z = $(".po-err", E); if (z) z.textContent = "Tes photos sont trop lourdes pour ce téléphone. Enlève-en une ou deux."; return false; };
  const crDevant = () => CR.devant || "";   /* le look qu'elle avait devant elle quand elle a touché « Créer mon site » : c'est par lui que « Lequel te ressemble ? » commence */
  /* 22/12 (Marie : « là tu l'habilles en cyber machin […] elle va dire : mais pourquoi il me l'a mis en cyber ? j'ai pas demandé ça ») : c'est ELLE qui choisit.
     Avant : le look qui passait devant dans le défilé de « Mon site » (il avance tout seul) était posé sur son site sans rien lui dire.
     Maintenant : la création reste neutre, puis « Lequel te ressemble ? » (site-a-toi.js) : SON site dans chaque look, avec ou sans charms, ou tout simple. */
  /* dou = elle revient de Personnaliser (la flèche, « Abandonner ») : l'écran d'avant, « Lequel te ressemble ? ». Son site avec le look déjà pris est mis de côté (CR.avant) :
     si elle sort par la croix sans en reprendre un, c'est lui qui reste (sors). */
  async function crFini(dou) { if (crFini.en) return; crFini.en = true; let b; try { CR.avant = dou ? brouillon() : null; b = await crSite(); if ((!dou && PO.ecran !== "salon") || !await crRange(b)) return dou ? sors() : undefined; if (!dou && PO.ecran !== "salon") return; } finally { crFini.en = false; }
    coursOublie(); CR.fini = true; note(Object.assign({ salon: 1, zero: false, lien: "", erreur: "" }, S.pret ? { fait: 1, seul: 1 } : {})); if (!window.__siteMoi || !window.__siteMoi.choix) return montre("prepare");
    montre("look", dou ? -1 : undefined); window.__siteMoi.choix({ ecran: $(".po-look", E), br: b, devant: CR.ici || dou && CR.look || crDevant(), note: n => { CR.ici = n; ouvertNote(); },
      retour: () => { montre("salon", -1); ouvertNote(); }, ferme: sors, prend: crPrend }); ouvertNote(); }
  /* ===== 24/12 (vidéo de Marie, appli iPhone : « Partir de zéro » l'a renvoyée sur l'Accueil) : L'IPHONE A COUPÉ LA PAGE PENDANT QU'ELLE CRÉE SON SITE → ELLE Y REVIENT.
     Quand la page est trop lourde, l'iPhone la coupe et l'appli repart de son logo. Un petit mot dans le téléphone dit « Lequel te ressemble ? ou Personnaliser est ouvert, sous ses yeux ».
     Il est retiré dès qu'elle en sort, ou qu'elle quitte l'appli (document caché) : s'il est là au démarrage, c'est que la page a été coupée. Une seule reprise si ça recoupe dans les 2 minutes
     (jamais de boucle) : l'Accueil, avec son site rangé, comme avant. */
  const KO = "loginail-po-ouvert"; let repris = null, tRepris = 0, voileR = null;
  const ouvertNote = () => { try { const la = S.pret && S.user && PO.dansAppli && CR.fini && !document.hidden && E.querySelector(".po-look,.po-prep") && (PO.ecran === "look" || PO.ecran === "prepare");
    if (la) localStorage.setItem(KO, JSON.stringify({ u: S.user.id, ou: PO.ecran, look: CR.look || "", ici: CR.ici || "", devant: CR.devant || "", r: tRepris })); else localStorage.removeItem(KO); } catch (e) {} };
  document.addEventListener("visibilitychange", ouvertNote);
  const voileLeve = () => { const v = voileR; voileR = null; if (v) { v.style.opacity = 0; setTimeout(() => v.remove(), 260); } };
  try { const o = JSON.parse(localStorage.getItem(KO) || "null"); localStorage.removeItem(KO); if (o && o.u && !(Date.now() - (o.r || 0) < 120000)) { repris = o; tRepris = Date.now();   /* r : la dernière reprise (25/12 : le look de devant se note à chaque arrêt, l'heure de la note ne disait plus rien) */
    voileR = document.createElement("div"); voileR.setAttribute("role", "status"); voileR.textContent = "Je rouvre ton site…"; voileR.style.cssText = "position:absolute;inset:0;z-index:60;display:grid;place-items:center;background:#EEF2F7;color:#1C2B4B;font:500 17px Jost,sans-serif;transition:opacity .25s ease"; E.after(voileR); voileR._t = setTimeout(voileLeve, 10000); } } catch (e) {}
  const reprend = () => { const o = repris; repris = null; if (!o) return; const b = brouillon(); if (!S.user || o.u !== S.user.id || !b || !b.nom || (S.site && S.site.en_ligne)) return voileLeve();
    try { gMien = S.site ? S.user.id : ""; S.site = null; PO.dansAppli = true;   /* exactement comme juste avant la coupure : son site est rangé dans son compte, la création continue */
      note({ salon: 1, zero: false, lien: "", erreur: "", fait: 1, seul: 1 }); crDepart(); CR.fini = true; CR.devant = o.devant; CR.ici = o.ici || ""; crLook(o.look); lookTable();
      if (o.ou === "look") crFini(true).finally(voileLeve); else { crImage.pris = { photos: photosDe(b) }; DESS.forEach(k => { crImage.pris[k] = b[k]; }); montre("prepare"); ouvertNote();
        /* « Je rouvre ton site… » reste jusqu'à ce que Personnaliser soit dessiné (15 s au plus) : pas le petit site d'attente (Marie, 23/12) */
        if (voileR) { clearTimeout(voileR._t); voileR._t = setTimeout(voileLeve, 15000); const vu = m => { if (m.origin !== SITEO || !m.data || m.data.loginail !== "studio-pret") return; removeEventListener("message", vu); setTimeout(voileLeve, 1250); }; addEventListener("message", vu); } } } catch (e) { console.error(e); voileLeve(); } };
  /* n = le look ("" = tout simple) ; couvre = son site, déjà en grand, qui reste devant pendant que Personnaliser arrive dessous (rien si l'image n'était pas prête) */
  async function crPrend(n, charms, couvre) { const b = brouillon() || CR.b; crLook(n); lookTable(); await crHabille(b); if (n && !charms) { b.stickers = []; b.lookPret = false; }
    if (!await crRange(b)) return; CR.avant = null; garde(b).catch(e => console.error(e)); crImage.pris = { photos: photosDe(b) }; DESS.forEach(k => { crImage.pris[k] = b[k]; }); window.__choisirLook.surSite(""); if (!couvre) { montre("prepare"); return ouvertNote(); }
    if (couvre._pose) await couvre._pose; const P = $(".po-look", E); if (!P) return; PO.ecran = "prepare"; const t = document.createElement("template"); t.innerHTML = H.prepare(); const pont = t.content.querySelector(".po-pont"); P.classList.remove("po-look"); P.classList.add("po-prep"); P.prepend(pont); couvre.classList.add("cr-attend"); ouvertNote(); }
  /* --- pendant que Personnaliser arrive (19/12 nuit, Marie : « il faut un effet différent, pour qu'elle sache qu'elle peut personnaliser son site à partir de maintenant ») :
         son site, au milieu ; il change de fond, de couleurs et d'écriture sous ses yeux, et le mot qui change s'allume dessous ; puis Personnaliser prend la place --- */
  /* 22/12 (Marie, retour de Lylian : « une fois qu'il y a marqué Choisir mon style, il y a un carré tout moche. Et après, il y a marqué Ton style […] c'est un bug ») :
     depuis le défilé (D391) elle a DÉJÀ choisi son look ; le petit site gris d'attente n'avait plus rien à voir avec lui, puis il partait trop tôt
     (dès la page chargée) et on voyait « Ton style » au-dessus d'un écran vide « Ton site arrive… ».
     Maintenant : tout l'écran prend le fond de SON look (l'image déjà floue du défilé), son nom en grand, ce qui se passe écrit dessous ;
     et la couverture ne part que quand Personnaliser dit que son site est DESSINÉ (message « studio-pret », celui qu'écoute déjà choisir-look.js). Sans look choisi : le petit site d'avant. */
  function attendHtml(b) { const DFa = window.__siteDefile, lk = b && b.lookNom, ton = lk && DFa && DFa.ton ? DFa.ton(lk) : null;
    if (!ton) return `<div class="cr-attend">${mini(b)}</div>`;
    return `<div class="cr-attend cr-at-look${ton.s ? " s" : ""}" style="--voile:${ton.v}" role="status"><img src="${DFa.img(lk, true)}" alt="" aria-hidden="true"><i aria-hidden="true"></i><b>${esc(b.nom || "Ton site")}</b><span>Je l’habille en ${esc(lk)}…</span></div>`; }
  function attendStyle() { const f = $(".po-pont iframe", E), w = $(".cr-attend", E); if (!f || !w) return; let n = 0, prets = false, t0 = Date.now(), k = 0;
    const sp = $(".sp", w), mots = w.querySelectorAll(".cr-mots span");
    const tourne = () => { if (!w.isConnected || w.classList.contains("part")) return; k = k % 3 + 1; sp.className = "sp th" + k; mots.forEach((m, i) => m.classList.toggle("on", i === k - 1)); setTimeout(tourne, 950); };
    /* 19/12 nuit (Marie : « ni 1 ni 2 […] le fond noir, on avait fait ça à la base ») : plus de « Maintenant, décore-le » ni de styles qui tournent ;
       son site attend, puis Personnaliser arrive avec sa visite foncée de la 1re fois */
    const part = () => { removeEventListener("message", dessine); if (!w.isConnected || w.classList.contains("part")) return; w.classList.add("part"); setTimeout(() => w.remove(), 500); };
    const fin = () => setTimeout(part, Math.max(400, 400 - (Date.now() - t0)));   /* au moins un tour complet : fond, couleurs, écriture */
    /* Personnaliser prévient quand son site est dessiné : c'est là que la couverture part (0,7 s au moins, pour qu'elle ne clignote pas).
       Un Personnaliser qui ne prévient pas (ancienne page gardée par le téléphone) : 2,5 s après le chargement de la page. */
    const dessine = m => { if (m.origin !== SITEO || m.source !== f.contentWindow || !m.data || m.data.loginail !== "studio-pret") return; prets = true; setTimeout(part, Math.max(0, (w.classList.contains("sv-cx") ? 950 : 700) - (Date.now() - t0))); };
    addEventListener("message", dessine);
    f.addEventListener("load", () => { if (++n >= 2 && !prets) { prets = true; w.classList.contains("sv-cx") ? setTimeout(part, 15000) : w.classList.contains("cr-at-look") ? setTimeout(part, 2500) : fin(); } }); setTimeout(part, w.classList.contains("sv-cx") ? 20000 : 9000); }   /* 24/12 : son site en grand (sv-cx) reste jusqu'à ce que Personnaliser soit vraiment dessiné ; avant, il partait 2,5 s après la page chargée et on voyait « Ton site arrive… » sur un écran vide */

  { const st = document.createElement("style"); st.textContent = `
/* ===== 19/12 soir (D346) : son site en petit (Mon site sans site, la création en étapes) ===== */
html #E .sd-bienv{align-items:center;text-align:center}html #E .sd-bienv .po-bas{width:100%;align-self:stretch}
html #E .po .st-sous{font:400 14px/1.35 Jost,sans-serif;color:#5B6478;margin:10px auto 0;max-width:330px;text-align:center;text-wrap:balance}
html #E .sd-titre{flex:none;text-align:center;width:100%}
html #E .po .sd-h,html #E .po-bienv .sd-h,html #E.ouv-m .po .sd-h{font:700 30px/1.08 LoginailTitre,Jost,sans-serif!important;font-style:normal!important;color:#22355B!important;-webkit-text-fill-color:#22355B!important;background:none!important;animation:none!important;white-space:normal!important;letter-spacing:-.01em!important;margin:0!important;text-wrap:balance}
html #E .po .sd-p{font-size:14.5px;line-height:1.45;color:#5B6475;margin:9px auto 0;max-width:320px;text-wrap:balance}
html #E .sd-scene{flex:1;min-height:0;width:100%;display:flex;align-items:stretch;justify-content:center;margin:14px 0 4px}
html #E .sp{position:relative;width:min(100%,300px);height:100%;max-height:470px;border-radius:26px;overflow:hidden;background:#FBF8F5;box-shadow:0 0 0 1px rgba(34,53,91,.08),0 22px 40px -24px rgba(34,53,91,.45);text-align:left;transition:opacity .4s;-webkit-tap-highlight-color:transparent}
html #E .sp.sort{opacity:0}
html #E .sp-in{transition:transform .5s cubic-bezier(.3,.8,.2,1)}
html #E .sp-haut{height:168px;overflow:hidden;background:#EFE7E1}html #E .sp-haut img{width:100%;height:100%;object-fit:cover;display:block}
html #E .sp-carte{position:relative;margin:-38px 14px 0;padding:12px 10px 12px;border-radius:16px;background:#fff;text-align:center;box-shadow:0 10px 24px -14px rgba(60,40,30,.45)}
html #E .sp-nom{display:block;min-height:24px;font:500 20px/1.2 'Playfair Display',Georgia,serif;font-style:normal;color:#3B2A22;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html #E .sp.tape .sp-nom::after{content:"";display:inline-block;width:1.5px;height:18px;margin-left:2px;vertical-align:-3px;background:#3B2A22;animation:sdCaret .7s steps(1) infinite}
@keyframes sdCaret{50%{opacity:0}}
html #E .sp-et{margin-top:4px;font:400 10px Jost,sans-serif;color:#6B5A50}html #E .sp-et i{font-style:normal;color:#C79A3B;letter-spacing:1px}
html #E .sp-res{display:inline-block;margin-top:9px;padding:7px 20px;border-radius:99px;background:#3B2A22;color:#fff;font:500 9px Jost,sans-serif;letter-spacing:.14em;text-transform:uppercase}
html #E .sp.f3 .sp-res{animation:sdTap .42s ease}
@keyframes sdTap{40%{transform:scale(.88)}100%{transform:none}}
html #E .sp-sec{margin:14px 14px 0;padding-bottom:2px}
html #E .sp-sec small{display:block;font:500 8.5px Jost,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9A7B6A;margin-bottom:5px}
html #E .sp-sec p{margin:0 0 3px!important;font:400 11px/1.35 Jost,sans-serif!important;color:#3B2A22!important}
html #E .sp-l{display:flex;align-items:center;gap:9px;padding:5px 0;border-bottom:1px solid #EFE6E0;font:400 11px/1.2 Jost,sans-serif;color:#3B2A22}
html #E .sp-l img{flex:none;width:30px;height:30px;border-radius:9px;object-fit:cover}
html #E .sp-l span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}html #E .sp-l b{font-weight:600;white-space:nowrap}
html #E .sp-av{display:flex;gap:7px}html #E .sp-av i{flex:none;width:15px;height:15px;border-radius:50%;background:#EFE6E0;display:grid;place-items:center;font:600 8px Jost,sans-serif;font-style:normal}
html #E .sp-g,html #E .sp-gris{color:#B4A79E!important}
html #E .sp-sec:last-child{padding-bottom:16px}
html #E .sp-vit .sp-haut,html #E .sp-vit .sp-carte,html #E .sp-vit .sp-sec{opacity:0;transform:translateY(12px);transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1)}
html #E .sp-vit .on{opacity:1!important;transform:none!important}
html #E .sp-vit .sp-haut.on img{animation:spZoom 3s ease-out both}@keyframes spZoom{from{transform:scale(1.08)}to{transform:none}}
html #E .sp-notif{position:absolute;left:8px;right:8px;top:8px;z-index:8;display:flex;gap:8px;align-items:center;padding:9px 10px;border-radius:15px;background:rgba(255,255,255,.95);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 10px 22px -8px rgba(0,0,0,.35);transform:translateY(-150%);opacity:0;transition:transform .55s cubic-bezier(.2,.9,.3,1.15),opacity .3s}
html #E .sp.f4 .sp-notif{transform:none;opacity:1}
html #E .sp-notif i{flex:none;width:22px;height:22px;border-radius:7px;background:#22355B;color:#fff;display:grid;place-items:center;font:600 11px Jost,sans-serif;font-style:normal}
html #E .sp-notif span{font:600 10px/1.25 Jost,sans-serif;color:#1E1C1B}html #E .sp-notif em{display:block;font-style:normal;font-weight:400;color:#6B625C}
html #E .sp-ici{animation:spIci 1.1s ease .25s}@keyframes spIci{0%,100%{box-shadow:0 0 0 0 rgba(34,53,91,0)}35%{box-shadow:0 0 0 3px rgba(34,53,91,.35)}}
/* la création */
html #E .po-cree{padding:max(14px,calc(env(safe-area-inset-top) + 8px)) 20px calc(18px + env(safe-area-inset-bottom,0px))!important;background:#F4F6FA;--sw-ici:#2F4C7A}   /* 24/12 (Marie : appli en Rose bonbon, « Demander un acompte » était rose et « Suivant » bleu) : les interrupteurs de la création ont la couleur de « Suivant », pas celle de l'appli */
html #E .cr-tete{flex:none;display:flex;align-items:center;gap:12px;height:40px}
html #E .cr-r,html #E .cr-x{flex:none;width:38px;height:38px;border:0;border-radius:50%;background:#fff;color:#22355B;font-size:22px;line-height:1;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:0 1px 3px rgba(34,53,91,.12)}
html #E .cr-prog{flex:1;text-align:center}html #E .cr-prog span{display:block;font:500 12.5px Jost,sans-serif;color:#5B6475}
html #E .cr-prog i{display:block;height:4px;margin:5px auto 0;max-width:180px;border-radius:9px;background:#DCE3EE;overflow:hidden}html #E .cr-prog b{display:block;height:100%;background:#22355B;border-radius:9px;transition:width .35s}
html #E .cr-ap{flex:none;height:min(36vh,300px);display:flex;justify-content:center;margin:10px 0 4px}
html #E .cr-ap .sp{width:min(78%,260px);max-height:none;pointer-events:none}
html #E .po-cree.k-nom .cr-ap,html #E .po-cree.k-photo .cr-ap{height:min(44vh,350px)}
html #E .po-cree.k-photos .cr-ap{height:min(30vh,250px)}html #E .po-cree.k-prestas .cr-ap{height:min(26vh,210px)}
html #E .po-cree .cr-poses.cr-tout{grid-template-columns:repeat(3,1fr);gap:10px}html #E .po-cree .cr-poses>div button{color:#fff!important;display:grid;place-items:center}html #E .cr-tout>div{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s}html #E .cr-tout>div:active{transform:scale(.96)}
html #E .cr-tout>div{transition:transform .15s,box-shadow .18s ease-out}html #E .cr-tout>div.haut{box-shadow:0 0 0 1.5px #F4F6FA,0 0 0 4px #2F4E7E}html #E .po-cree .cr-tout em{color:#fff!important;-webkit-text-fill-color:#fff!important;position:absolute;left:5px;bottom:5px;padding:3px 8px;border-radius:99px;background:#2F4E7E;color:#fff;font:500 11px Jost,sans-serif;font-style:normal;opacity:0;transition:opacity .18s ease-out;pointer-events:none}html #E .po-cree .cr-tout>div.haut em{opacity:1}
/* le crayon, à côté de « Ta préférée » : il arrive avec elle (petit ressort sans rebond) ; toute la photo se touche, le crayon le montre */
html #E .po-cree .cr-tout>div .cr-mod{top:auto;right:5px;bottom:5px;width:24px;height:24px;background:#fff;color:#2F4E7E!important;opacity:0;pointer-events:none;transform:scale(.6);transition:opacity .18s ease-out,transform .3s cubic-bezier(.2,.8,.2,1)}html #E .cr-mod svg{width:14px;height:14px;display:block}
html #E .po-cree .cr-tout>div.haut .cr-mod{opacity:1;pointer-events:auto;transform:none}@media (max-width:389px){html #E .po-cree .cr-tout em{left:4px;padding:3px 7px}html #E .po-cree .cr-tout>div .cr-mod{right:4px}}@media (max-width:359px){html #E .po-cree .cr-tout>div .cr-mod{right:auto;left:4px;top:4px;bottom:auto}}@media (prefers-reduced-motion:reduce){html #E .po-cree .cr-tout>div .cr-mod{transform:none;transition:opacity .18s}}
html #E .po-cree.k-photos .cr-poses.cr-tout:not(:has(>div)){grid-template-columns:1fr}html #E .k-photos .cr-poses:not(:has(>div)) .cr-plus{aspect-ratio:auto;height:64px;flex-direction:row;gap:8px}html #E .k-photos .cr-poses:not(:has(>div)) .cr-plus small{font-size:15.5px}
html #E .cr-prl{margin-bottom:10px;padding:4px 14px;border-radius:16px;background:#fff}html #E .cr-prl p{display:flex;justify-content:space-between;gap:10px;margin:0;padding:9px 0;border-bottom:1px solid #EEF1F6;font:400 15px Jost,sans-serif;color:#22355B}html #E .cr-prl p:last-child{border:0}html #E .cr-prl b{font-weight:500;white-space:nowrap}html #E .cr-prl .cr-g{color:#8A93A5;font-size:13.5px}
html #E .cr-pr1{display:block;max-width:none;margin-top:6px}
html #E .cr-pr2{position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;height:54px;margin-top:10px;padding:0 14px;border:0;border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1.5px #C9D3E2;font:500 16px Jost,sans-serif;color:#22355B;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}html #E .cr-pr2:active{transform:scale(.98)}
html #E .k-contact .cr-lab{display:block;margin:10px 0 6px;font:500 13px Jost,sans-serif;color:#5B6475}html #E .k-contact .cr-lab:first-of-type{margin-top:2px}
html #E .cr-sep{display:block;height:6px}
html #E .po-cree.k-acompte .cr-ap,html #E .po-cree.k-regles .cr-ap,html #E .po-cree.k-avant .cr-ap{height:min(24vh,200px)}
html #E .cr-ap .sp-in{padding-bottom:60vh}
@media (max-height:620px){html #E .po-cree.k-nom .cr-ap,html #E .po-cree.k-photo .cr-ap{height:30vh}}
html #E .cr-vit{position:relative;height:100%;aspect-ratio:390/650;border-radius:22px;overflow:hidden;background:#EAF1F9 url(loginail-app2/bienvenue/vitrine-attente.webp) center top/100% auto no-repeat;box-shadow:0 0 0 1px rgba(34,53,91,.08),0 20px 36px -22px rgba(34,53,91,.45)}
html #E .cr-vit iframe{position:absolute;left:0;top:0;width:390px;border:0;transform-origin:0 0;opacity:0;transition:opacity .45s;pointer-events:none}
html #E .cr-vit.pret iframe{opacity:1}
/* 22/12 : l'aperçu dans le look qu'elle avait devant elle */
html #E .cr-vit.cr-mo{aspect-ratio:auto;flex:none;background:none}
html #E .po-cree.k-nom .cr-ap:has(.cr-mo){height:min(calc((100vw - 40px)*.702),34vh,250px)}html #E .po-cree.k-nom .cr-mo .mo{height:800px}html #E .po-cree.k-nom .cr-mo .mo-ph{visibility:hidden}
html #E .cr-ap{position:relative;transform-origin:50% 0}
/* le clavier est ouvert : tout tient au-dessus de lui (ckRange) */
html #E .po-cree.clav{padding-bottom:calc(var(--ck,0px) + 10px)!important;overflow:hidden}
html #E .po-cree.clav .cr-s,html #E .po-cree.clav .cr-tard{display:none}html #E .po-cree.clav .cr-t{margin-bottom:10px!important}@media (max-width:380px){html #E .po-cree.clav .cr-t{font-size:23px!important}}
html #E .po-cree.clav .cr-q{flex:1 1 0}html #E .po-cree.clav .po-bas{padding-top:8px;margin-top:0}
html #E .po-cree.clav-s .cr-q{margin-top:10px}html #E .po-cree.clav-s .cr-ap{position:absolute;left:20px;right:20px;margin:0;opacity:0;pointer-events:none}
/* 23/12 : adresse et contact, clavier ouvert : des cases un peu moins hautes laissent la place au petit site ; les adresses proposées en une rangée, à la place de « Suivant » */
html #E .po-cree.clav.k-adr .po-champ{height:50px}html #E .po-cree.clav.k-contact .po-champ{height:46px}html #E .po-cree.clav.k-contact .cr-lab{margin:6px 0 3px}html #E .po-cree.clav.k-contact .cr-lab:first-of-type{margin-top:0}
html #E .po-cree.clav-p .cr-t{font-size:22px!important;margin:6px 0 7px!important}html #E .po-cree.clav-p .cr-ap{margin:4px 0 0}html #E .po-cree.clav.clav-p.k-adr .po-champ{height:44px}html #E .po-cree.clav-p .cr-2{margin-top:8px}html #E .po-cree.clav-p .cr-q{padding-bottom:3px}
html #E .po-cree.clav .sd-sug:not(:empty){position:absolute;z-index:4;left:0;right:0;bottom:calc(var(--ck,0px) + 2px);margin:0;padding:8px 20px;flex-direction:row;gap:8px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;scroll-padding:0 20px;scrollbar-width:none}html #E .po-cree.clav .sd-sug::-webkit-scrollbar{display:none}
html #E .po-cree.clav .sd-sug button{flex:0 0 auto;width:auto;max-width:82%;height:54px;padding:0 16px;scroll-snap-align:start}html #E .po-cree.clav .sd-sug b,html #E .po-cree.clav .sd-sug small{display:block;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html #E .po-cree.clav:has(.sd-sug:not(:empty)) .po-bas{visibility:hidden}
html #E .sp.sp-mo{background:#fff var(--mf) center top/cover;box-shadow:0 0 0 1px rgba(34,53,91,.06),0 22px 40px -24px rgba(34,53,91,.45)}
html #E .sp.sp-mo .sp-haut{margin:14px 14px 0;border-radius:14px;box-shadow:0 0 0 2px #fff}html #E .sp.sp-mo .sp-carte{margin-top:10px;background:var(--mc)}
html #E .sp.sp-mo .sp-nom{font-family:var(--mp),'Playfair Display',serif;font-weight:400;color:var(--mn)}html #E .sp.sp-mo .sp-et,html #E .sp.sp-mo .sp-et i{color:var(--mt)}html #E .sp.sp-mo .sp-res{background:var(--mb);color:var(--mbt)}
html #E .sp.sp-mo .sp-sec{margin:12px 12px 0;padding:12px 12px 9px;border-radius:15px;background:var(--mc)}html #E .sp.sp-mo .sp-sec small{color:var(--mn)}html #E .sp.sp-mo .sp-sec p,html #E .sp.sp-mo .sp-l{color:var(--mt)!important}
html #E .sp.sp-mo .sp-l{border-color:rgba(255,255,255,.5)}html #E .sp.sp-mo .sp-l:last-child{border:0}html #E .sp.sp-mo .sp-g,html #E .sp.sp-mo .sp-gris{color:var(--mt)!important;opacity:.6}html #E .sp.sp-mo .sp-av i{background:rgba(255,255,255,.6)}
html #E .cr-chs{position:absolute;left:50%;top:0;bottom:0;width:min(78%,260px);transform:translateX(-50%);pointer-events:none}html #E .cr-chs img{position:absolute;width:52px;height:52px;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(16,20,48,.2))}
html #E .cr-chs img:nth-child(1){right:-34px;top:6px;transform:rotate(12deg)}html #E .cr-chs img:nth-child(2){left:-34px;bottom:18px;transform:rotate(-12deg)}html #E .cr-chs img:nth-child(3){right:-28px;bottom:-10px;width:44px;height:44px;transform:rotate(-6deg)}
html #E .cr-q{flex:0 1 auto;min-height:0;overflow-y:auto;padding:2px 4px 8px;margin:0 -4px;scrollbar-width:none;-webkit-overflow-scrolling:touch}html #E .cr-q::-webkit-scrollbar{display:none}html #E .po-cree .po-bas{flex:none}html #E .cr-q.cr-in{animation:crIn .32s cubic-bezier(.2,.8,.2,1)}@keyframes crIn{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
html #E .po .cr-t{font-size:26px!important;margin-top:12px!important;text-align:left}
html #E .po .cr-s{font-size:14px;color:#5B6475;margin:6px 0 12px}
html #E .cr-champ{margin-top:0}html #E .cr-gv{margin-top:14px}html #E .cr-gv .po-champ{margin-top:0}html #E .cr-at{color:#8A93A3;font:400 16px Jost,sans-serif;margin-right:-6px}
html #E .po .cr-note{font-size:12.5px;color:#7A8394;margin:8px 2px 0}
html #E .cr-photo{display:flex;align-items:center;gap:12px;padding:10px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #DCE3EE;cursor:pointer;position:relative}
html #E .cr-photo input{position:absolute;width:1px;height:1px;opacity:0}
html #E .cr-photo img{width:52px;height:52px;border-radius:12px;object-fit:cover}html #E .cr-photo span{font:500 15.5px Jost,sans-serif;color:#22355B}
html #E .cr-oui{display:flex;gap:10px}html #E .cr-oui button{flex:1;height:50px;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #DCE3EE;font:inherit;font-size:15.5px;font-weight:500;color:#22355B;cursor:pointer}
html #E .cr-oui button.on{background:#22355B;color:#fff;box-shadow:none}html #E .cr-oui+.po-champ{margin-top:12px}
html #E .cr-av{display:flex;flex-direction:column;border-radius:16px;background:#fff;overflow:hidden}
html #E .cr-av button{display:flex;align-items:flex-start;gap:11px;padding:11px 14px;border:0;border-bottom:1px solid #EEF1F5;background:none;font:inherit;font-size:14px;line-height:1.35;text-align:left;color:#9AA3B2;cursor:pointer}
html #E .cr-av button:last-child{border-bottom:0}html #E .cr-av button.on{color:#1E1C1B}
html #E .cr-av i{flex:none;width:21px;height:21px;margin-top:1px;border-radius:50%;box-sizing:border-box;border:1.5px solid #C9D0DB;display:grid;place-items:center}
html #E .cr-av button.on i{background:#22355B;border-color:transparent}html #E .cr-av button.on i::after{content:"";width:9px;height:5px;margin-top:-2px;border:2px solid #fff;border-top:0;border-right:0;transform:rotate(-45deg)}
html #E .po-cree .po-bas{padding-top:14px}html #E .cr-tard[hidden],html #E .po-cree .po-btn[hidden]{display:none}
html #E .sd-sug{display:flex;flex-direction:column;gap:3px}html #E .sd-sug:not(:empty){margin-top:6px}
html #E .sd-sug button{display:block;width:100%;text-align:left;padding:9px 13px;border:0;border-radius:13px;background:#fff;font:inherit;font-size:inherit;color:#1E1C1B;cursor:pointer;box-shadow:0 0 0 1px #DCE3EE}
html #E .sd-sug button b{display:block;font-weight:500;font-size:14.5px}html #E .sd-sug button small{color:#6B625C;font-size:12.5px}
/* pendant que Personnaliser arrive */
html #E .cr-attend{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:30px;background:#F4F6FA;transition:opacity .45s}
html #E .cr-attend.part{opacity:0;pointer-events:none}
/* 22/12 : l'attente dans SON look (fond flou du défilé, son nom, ce qui se passe) */
html #E .cr-attend.cr-at-look{gap:10px;padding:30px 28px;background:#EEF2F7;text-align:center;overflow:hidden}
html #E .cr-attend.cr-at-look.s{background:#1A1630}
html #E .cr-attend.cr-at-look img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
html #E .cr-attend.cr-at-look i{position:absolute;inset:0;background:rgba(255,255,255,calc(.18 + var(--voile,0)*.7))}
html #E .cr-attend.cr-at-look.s i{background:rgba(14,10,34,.3)}
html #E .cr-attend.cr-at-look b{position:relative;max-width:100%;font:700 34px/1.08 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:#1C2B4B;text-wrap:balance;overflow-wrap:anywhere}
html #E .cr-attend.cr-at-look span{position:relative;font:400 17px/1.4 Jost,sans-serif;color:#1C2B4B}
html #E .cr-attend.cr-at-look.s b,html #E .cr-attend.cr-at-look.s span{color:#fff}
html #E .cr-at-t{font:700 24px/1.15 LoginailTitre,Jost,sans-serif;color:#22355B;text-align:center}
html #E .cr-attend .sp{flex:none;width:min(70%,250px);height:min(52vh,420px);animation:crRespire 2.4s ease-in-out infinite}
@keyframes crRespire{50%{transform:scale(1.02)}}
/* 19/12 nuit : Mon site = le vrai site de Marie (Ton salon), en petit */
html #E .sd-cadre{position:relative;width:min(100%,300px);height:100%;max-height:520px;border-radius:26px;overflow:hidden;background:#EAF1F9 url(loginail-app2/bienvenue/vitrine-attente.webp) center top/100% auto no-repeat;box-shadow:0 0 0 1px rgba(34,53,91,.08),0 22px 40px -24px rgba(34,53,91,.45)}
/* 19/12 nuit (Marie : « ça affiche un carré blanc ») : la photo du site est là tout de suite, le vrai site se pose dessus quand il est prêt */

@keyframes sdLueur{from{background-position:120% 0}to{background-position:-120% 0}}
html #E .sd-cadre iframe{position:absolute;left:0;top:0;width:390px;border:0;transform-origin:0 0;opacity:0;transition:opacity .5s;pointer-events:none}
html #E .sd-cadre.pret iframe{opacity:1}
/* la création : réalisations, adresse en 2 lignes, photos de poses, puces, phrase à soi */
html #E .sp-real{display:flex;gap:5px}html #E .sp-real img{flex:1;min-width:0;aspect-ratio:1;border-radius:9px;object-fit:cover}
html #E .cr-2{display:flex;gap:10px;margin-top:10px}html #E .cr-2 .po-champ{margin:0}html #E .cr-2 .po-champ:first-child{flex:0 0 38%;min-width:0;max-width:38%}html #E .cr-2 .po-champ *{min-width:0}html #E .cr-2 .po-champ input{width:100%;box-sizing:border-box}html #E .cr-2 .po-champ:last-child{flex:1;min-width:0}
html #E .cr-poses{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
html #E .cr-poses>div,html #E .cr-plus{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden}
html #E .cr-poses>div img{width:100%;height:100%;object-fit:cover;display:block}
html #E .cr-poses>div button{position:absolute;top:4px;right:4px;width:24px;height:24px;padding:0;border:0;border-radius:50%;background:rgba(20,20,30,.6);color:#fff;font-size:15px;line-height:1;cursor:pointer}
html #E .cr-plus{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:#fff;box-shadow:inset 0 0 0 1.5px #C9D3E2;color:#22355B;cursor:pointer}
html #E .cr-plus input{position:absolute;width:1px;height:1px;opacity:0}html #E .cr-plus span{font-size:26px;line-height:1}html #E .cr-plus small{font:500 11px Jost,sans-serif}
html #E .k-poses .cr-poses:not(:has(>div)){grid-template-columns:1fr}html #E .k-poses .cr-poses:not(:has(>div)) .cr-plus{aspect-ratio:auto;height:64px;flex-direction:row;gap:8px}html #E .k-poses .cr-poses:not(:has(>div)) .cr-plus small{font-size:15.5px}
html #E .po-cree.k-hor .cr-ap{height:min(13vh,108px)}
@media (max-height:700px){html #E .po-cree.k-hor .cr-ap{display:none}}
html #E .cr-gr{margin-top:12px}html #E .cr-gr:first-of-type{margin-top:2px}
html #E .cr-lab{display:block;margin:0 2px 7px;font:500 13.5px Jost,sans-serif;color:#22355B}
html #E .cr-ch{display:flex;flex-wrap:wrap;gap:7px}
html #E .cr-ch button{min-height:40px;padding:0 16px;border:0;border-radius:99px;background:#fff;box-shadow:0 0 0 1.5px #DCE3EE;font:inherit;font-size:14.5px;color:#22355B;cursor:pointer;transition:transform .12s}
html #E .cr-ch button:active{transform:scale(.95)}html #E .cr-ch button.on{background:#22355B;color:#fff;box-shadow:none}
html #E .po .rgl{color:#22355B;font-family:Jost,sans-serif;text-align:left}
html body #E .po .rgl button{font-family:inherit;color:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation}
html #E .po .rgl div,html #E .po .rgl p{box-sizing:border-box}
html body #E .po .rgl-c{border-radius:22px;background:#fff;padding:4px 16px 14px;box-shadow:0 6px 20px rgba(34,53,91,.06)}
html body #E .po .rgl-c+.rgl-c{margin-top:10px}
html body #E .po .rgl-sw{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;padding:0;background:none;font-size:16.5px}html body #E .po .rgl-sw b{font-weight:500}
html body #E .po .rgl-sw i{position:relative;width:50px;height:30px;border-radius:99px;background:#D5DDE9;transition:background .2s}html body #E .po .rgl-sw i::after{content:"";position:absolute;left:2px;top:2px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(34,53,91,.25);transition:transform .28s cubic-bezier(.32,.72,0,1)}
html body #E .po .rgl-sw[aria-checked=true] i{background:#22355B}html body #E .po .rgl-sw[aria-checked=true] i::after{transform:translateX(20px)}
html body #E .po .rgl-gros{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px}
html body #E .po .rgl-pm{width:46px;height:46px;padding:0;border-radius:50%;background:#E4EFFB;display:grid;place-items:center;transition:transform .12s ease-out}html body #E .po .rgl-pm:active{transform:scale(.92)}html body #E .po .rgl-pm[aria-disabled=true]{opacity:.35;transform:none}html body #E .po .rgl-pm svg{width:20px;height:20px;fill:none;stroke:#22355B;stroke-width:2.2;stroke-linecap:round}
html body #E .po .rgl-case{display:flex;align-items:baseline;justify-content:center;gap:.12em;font:700 56px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:#22355B;cursor:text}
html body #E .po .rgl-case input{box-sizing:content-box;min-width:0;height:1.08em!important;min-height:0!important;padding:0!important;margin:0;border:0;border-bottom:3px solid #C8E6FC;border-radius:0;background:none;outline:0;font:inherit!important;letter-spacing:inherit;color:inherit!important;text-align:center;box-shadow:none;-webkit-appearance:none}html body #E .po .rgl-case input:focus{border-color:#22355B}
html body #E .po .rgl-case span{font-size:.62em}
html body #E .po .rgl-seg{display:flex;gap:2px;padding:3px;border-radius:14px;background:#EAEFF6}html body #E .po .rgl-seg button{flex:1;min-width:46px;min-height:38px;padding:0 6px;border-radius:11px;background:none;font-size:15.5px;white-space:nowrap;transition:background .16s}html body #E .po .rgl-seg button.on{background:#fff;font-weight:600;box-shadow:0 2px 6px rgba(34,53,91,.14)}
html body #E .po .rgl-un{width:168px;margin:0 auto}html body #E .po .rgl-un button{min-height:34px}
html body #E .po .rgl-ex{margin-top:12px}html body #E .po .rgl-barre{height:10px;border-radius:99px;background:#E4EFFB;overflow:hidden}html body #E .po .rgl-barre i{display:block;height:100%;border-radius:99px;background:#22355B;transition:width .35s cubic-bezier(.32,.72,0,1)}
html body #E .po .rgl-2{display:flex;justify-content:space-between;margin-top:7px;font-size:14.5px}html body #E .po .rgl-2 b{font-weight:600}html body #E .po .rgl-ex small{display:block;margin-top:3px;font-size:13px;color:#5B6475;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #E .po .rgl-t{margin:8px 0 9px;font-size:15px;line-height:1.3;color:#22355B}
html body #E .po .rgl-arg{text-align:center;margin:0 0 -12px}html body #E .po .rgl-arg button{font-size:14.5px}
html body #E .po .rgl-l{padding:4px 16px}html body #E .po .rgl-l>div{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:58px}html body #E .po .rgl-l>div>b{font-weight:500;font-size:15.5px;line-height:1.2}html body #E .po .rgl-l small{display:block;font-weight:400;font-size:13px;color:#5B6475;margin-top:2px}html body #E .po .rgl-l .rgl-seg{flex:none}
html body #E .po .rgl-fin{margin:12px 6px 2px;font-size:14.5px;line-height:1.4;color:#22355B;text-align:center}html body #E .po .rgl-fin b{font-weight:600;color:inherit}
html #E .sp-rg{display:grid;grid-template-columns:repeat(3,1fr);margin:6px 0 5px;padding:8px 0 7px;border-radius:11px;background:rgba(34,30,40,.05)}html #E .sp.sp-mo .sp-rg{background:rgba(255,255,255,.55)}
html #E .sp-rg>span{padding:0 4px;text-align:center;font:500 8.5px/1.2 Jost,sans-serif;color:#3B2A22}html #E .sp-rg>span+span{border-left:1px solid rgba(34,30,40,.12)}html #E .sp.sp-mo .sp-rg>span{color:var(--mt)}
html #E .sp-rg b{display:block;margin-bottom:2px;font:600 18px/1 Jost,sans-serif;letter-spacing:-.02em}html #E .sp-rg i{margin-left:2px;font-size:.62em;font-style:normal;letter-spacing:0}
html #E .sp-sec p.sp-rgp{font-size:9px!important;font-weight:500!important}
html #E .sp-sv{display:grid;grid-template-columns:1fr 1fr;gap:3px 8px;margin-top:5px}html #E .sp-sv p{position:relative;margin:0!important;padding-left:12px;font-size:9.5px!important;line-height:1.25!important;overflow-wrap:anywhere}
html #E .sp-sv p::before{content:"";position:absolute;left:2px;top:4px;width:4px;height:4px;border-radius:50%;background:currentColor}
html #E .sp-sv .neuf{animation:spNeuf .42s cubic-bezier(.2,.9,.3,1.2) both}@keyframes spNeuf{from{opacity:0;transform:scale(.8)}to{opacity:1;transform:none}}
html #E .po-cree.k-savoir .cr-ap{height:min(23vh,196px)}html #E .sav{padding-bottom:4px}html #E .sav .cr-ch button{padding:8px 14px;line-height:1.3;border-radius:20px;text-align:left}
html #E .sav-n{margin-top:14px;padding-right:6px!important}html #E .po .sav-n:focus-within{box-shadow:0 0 0 2px #22355B}html #E .sav-n button{flex:none;width:38px;height:38px;padding:0;border:0;border-radius:50%;background:#22355B;display:grid;place-items:center;cursor:pointer}html #E .sav-n svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
@media (max-height:620px){html #E .po-cree.k-savoir .cr-ap{height:118px}}
html #E .po-cree.k-regles .cr-ap{height:min(14vh,118px)}html #E .po .k-regles .cr-s{margin-bottom:10px}
@media (max-width:340px){html #E .po-cree.k-regles .cr-t{font-size:20px!important}html body #E .po .rgl-c{padding-left:12px;padding-right:12px}html body #E .po .rgl-l>div>b{font-size:14.5px}html body #E .po .rgl-seg button{min-width:38px;font-size:14.5px}html body #E .po .rgl-case{font-size:48px}}
@media (prefers-reduced-motion:reduce){html body #E .po .rgl *{transition:none!important}}
html #E .cr-oui+.cr-gr{margin-top:14px}
html #E .cr-ajout{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-top:1px solid #EEF1F5}
html #E .cr-ajout input{flex:1;min-width:0;border:0;background:none;font:inherit;font-size:15px;color:#1E1C1B;outline:none;padding:6px 0}
html #E .cr-ajout button{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:#22355B;color:#fff;padding:0;display:grid;place-items:center;cursor:pointer}
/* « Maintenant, décore-le » : son site change de fond, de couleurs, d'écriture */
html #E .cr-at-s{margin:-10px 0 0;font:400 14.5px/1.4 Jost,sans-serif;color:#5B6475;text-align:center}
html #E .cr-mots{display:flex;gap:8px}
html #E .cr-mots span{padding:7px 14px;border-radius:99px;background:#fff;font:500 13px Jost,sans-serif;color:#8A93A3;box-shadow:0 0 0 1px #DCE3EE;transition:background .3s,color .3s,transform .3s}
html #E .cr-mots span.on{background:#22355B;color:#fff;box-shadow:none;transform:scale(1.06)}
html #E .cr-attend .sp{animation:none}
html #E .sp,html #E .sp-carte,html #E .sp-res{transition:background .5s}
html #E .sp.th1{background:#F7E3E8}html #E .sp.th1 .sp-carte{background:#FFF4F6}html #E .sp.th1 .sp-res{background:#B5475E}html #E .sp.th1 .sp-sec small{color:#B5475E}
html #E .sp.th2{background:#1F1B1A}html #E .sp.th2 .sp-carte{background:#2C2624}html #E .sp.th2 .sp-nom{color:#F1E3D3}html #E .sp.th2 .sp-et{color:#BFAF9F}html #E .sp.th2 .sp-res{background:#C9A36A;color:#1F1B1A}html #E .sp.th2 .sp-sec small{color:#C9A36A}html #E .sp.th2 .sp-sec p,html #E .sp.th2 .sp-l{color:#F1E3D3!important;border-color:#3A3330}
html #E .sp.th3{background:#E6F0FA}html #E .sp.th3 .sp-carte{background:#fff}html #E .sp.th3 .sp-nom{font-family:'Cherry Bomb One',Jost,sans-serif;color:#2F5D8C}html #E .sp.th3 .sp-res{background:#2F5D8C}html #E .sp.th3 .sp-sec small{color:#2F5D8C}
@media (max-height:620px){html #E .po-cree.k-regles .cr-ap,html #E .po-cree.k-poses .cr-ap,html #E .po-cree.k-acompte .cr-ap{display:none}html #E .cr-gr{margin-top:8px}html #E .cr-ch button{min-height:36px;padding:0 13px;font-size:14px}html #E .cr-at-s{display:none}}
@media (max-height:620px){html #E .po .sd-p{display:none}html #E .po .sd-h{font-size:26px!important}html #E .po .cr-t{font-size:22px!important;margin-top:6px!important}html #E .cr-ap{height:28vh}html #E .po .cr-s{margin-bottom:8px;font-size:13px}html #E .sp-haut{height:130px}html #E .po-cree.k-avant .cr-ap{display:none}html #E .cr-av button{padding:9px 12px;font-size:13.5px}}
@media (prefers-reduced-motion:reduce){html #E .sp *,html #E .sp,html #E .cr-q,html #E .cr-attend .sp{transition:none!important;animation:none!important}}
`; document.head.appendChild(st); }

  /* ===== 21/12 · LA FEUILLE DU COMPTE (Marie : « je veux pas que les pages elles sautent […] quand j'appuie sur me connecter, ça s'ouvre et après,
     ça met le clavier, donc ça se remet en l'air […] je veux que tout soit parfait ») =====
     Avant : « Continuer avec un e-mail » ou « Me connecter » REMPLAÇAIT toute la page (bande vide en haut), le clavier s'ouvrait 0,42 s APRÈS (2 mouvements),
     puis l'écran du code remplaçait encore tout : la case e-mail disparaissait clavier ouvert (l'iPhone garde alors l'écran poussé, vu le 14/12 dans
     Nouveau rendez-vous) et le clavier retombait pour remonter 0,42 s plus tard.
     Maintenant la 1re page (D339) ne bouge plus : UNE feuille blanche monte par-dessus la photo et le clavier monte EN MÊME TEMPS (curseur posé pendant
     le toucher). Tout ce qui se touche (case, bouton) est dans le HAUT de la feuille, au-dessus du clavier : l'iPhone n'a aucune raison de pousser la page.
     E-mail → code : la même feuille, le clavier reste ouvert (lettres → chiffres). UNE seule case pour le code (6 carrés dessinés) : le curseur ne saute plus
     de case en case. Chaque message (« Il manque le @ », « Je vérifie ton code… ») s'écrit dans une place déjà réservée : rien ne se décale.
     Fermer : la croix à droite (D248), tirer la feuille vers le bas, ou toucher la photo. ‹ à gauche : du code vers l'e-mail, clavier toujours ouvert.
     Les anciens écrans « compte » et « code » ne servent plus qu'à ?avant et aux vieilles variantes ?e1=… */
  const EN = { f: null, v: null, ouvert: false, px: null, envoi: false, verif: false, tic: 0, info: "", corr: "", code: "", avale: 0 };
  const NATIF = () => !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
  const EN_X = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
  const EN_R = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5L4.5 8l5.5 5.5"/></svg>';
  const enPhrase = () => EN.info === "apple" ? "« Continuer avec Apple » marche dans l’appli iPhone. Ici, on passe par ton e-mail."
    : EN.info === "panne" ? "La connexion avec Apple n’a pas marché. On passe par ton e-mail : c’est aussi rapide."
    : PO.mode === "deja" ? "Le même que d’habitude : on t’envoie un code pour te connecter."
    : "On t’envoie un code. Pas de mot de passe à retenir.";
  const enPhraseCode = () => ESSAI ? "Ceci est un essai : aucun e-mail n’est envoyé. <br>Tape <b>6 chiffres au hasard</b>."
    : `Envoyé à <b>${esc(lis().mail || "")}</b><br>Rien reçu ? Regarde dans tes spams.`;
  const EN_P = {
    mail: () => `<h2 class="en-t">Ton e-mail</h2>
      <input class="en-s" id="en-m" type="email" inputmode="email" enterkeyhint="send" autocomplete="email" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="ton@adresse.fr" aria-label="Ton e-mail" aria-describedby="en-m-aide" value="${esc(lis().mail || "")}">
      <p class="en-aide" id="en-m-aide" role="status">${enPhrase()}</p>
      <button class="en-btn" type="button" data-en="envoi">Recevoir mon code</button>`,
    /* 24/12 (Marie : « la manière où il y a marqué pour coller le code, elle est un peu horrible ») : la grosse barre bleu nuit écrasait les carrés.
       Tout est centré, la phrase passe au-dessus. Pas de bouton « Coller » : on colle dans les carrés (voir enColle). */
    code: () => `<h2 class="en-t">Ton code</h2>
      <p class="en-aide" id="en-c-aide" role="status">${enPhraseCode()}</p>
      <div class="en-6" id="en-6"><input class="en-ci" id="en-c" inputmode="numeric" pattern="[0-9]*" autocomplete="one-time-code" maxlength="6" enterkeyhint="done" aria-label="Ton code à 6 chiffres" aria-describedby="en-c-aide">${"<i></i>".repeat(6)}</div>
      <button class="en-lien" type="button" data-en="renvoi">Renvoyer le code</button>`,
  };
  /* la phrase sous la case : l'aide normale, ou ce qui manque. Sa place est réservée (2 lignes) : le bouton d'en dessous ne bouge jamais. */
  function enDit(a, faux, secoue) {
    const f = EN.f, p = f && f.querySelector(".en-p:not(.sort)"); if (!p) return;
    const z = $(".en-aide", p), i = $("input", p), bloc = $(".en-6", p) || i; EN.corr = "";
    if (!a) { z.innerHTML = p.dataset.p === "code" ? enPhraseCode() : enPhrase(); z.classList.remove("faux"); bloc.classList.remove("faux"); i.removeAttribute("aria-invalid"); return; }
    if (typeof a === "string") z.textContent = a; else { z.innerHTML = `${a.txt} <button type="button" class="en-corr" data-en="corrige">Corriger</button>`; EN.corr = a.corr || ""; }
    z.classList.toggle("faux", !!faux); bloc.classList.toggle("faux", !!faux); if (faux) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid");
    if (secoue && !RM()) { bloc.classList.remove("tremble"); void bloc.offsetWidth; bloc.classList.add("tremble"); }
  }
  /* les 6 carrés du code : dessinés d'après la seule vraie case (invisible, posée par-dessus) */
  function enCases() { const f = EN.f, i = f && $("#en-c", f); if (!i) return; const v = i.value;
    f.querySelectorAll("#en-6 i").forEach((c, k) => { c.textContent = v[k] || ""; c.classList.toggle("plein", !!v[k]); c.classList.toggle("ici", k === Math.min(v.length, 5)); }); }
  /* 24/12 (Marie : « c'est hyper chiant de pas pouvoir copier-coller » le code reçu dans Gmail). L'iPhone ne propose « Coller » que dans une case qu'il croit visible :
     la vraie case était à opacity:0 (WebKit : moins de 1 % = pas de menu). Elle est à 2 % (invisible à l'œil).
     Le bouton « Coller » du matin est RETIRÉ (Marie, 24/12) : lire le presse-papiers depuis l'appli fait demander l'autorisation par l'iPhone, puis une bulle « Coller ».
     Le « Coller » de l'iPhone, reste appuyée sur les carrés, ne demande rien : ne jamais remettre navigator.clipboard.readText ici.
     Le code est retrouvé même copié avec des espaces ou la phrase autour (maxlength le coupait). */
  const enTrouve = t => { t = String(t || ""); const six = x => (x.match(/\d+/g) || []).find(n => n.length === 6);
    return six(t) || six(t.replace(/(\d)[\s\u00A0\u200B.-]+(?=\d)/g, "$1")) || ""; };
  function enColle(t) { const f = EN.f, i = f && $("#en-c", f); if (!i || EN.verif) return; const c = enTrouve(t);
    if (!c) return enDit("Ce que tu as copié n’est pas le code. Copie les 6 chiffres du mail.", true);
    i.value = c; i.dispatchEvent(new Event("input", { bubbles: true })); }
  /* « Renvoyer le code » : le serveur refuse un 2e envoi avant 1 minute → le bouton dit dans combien de temps (jamais un refus sans explication) */
  function enTic() { clearInterval(EN.tic);
    const maj = () => { const f = EN.f, b = f && f.isConnected && $('[data-en="renvoi"]', f); if (!b) return clearInterval(EN.tic);
      const r = Math.ceil(((lis().cd || 0) - Date.now()) / 1000); b.classList.toggle("att", r > 0); b.setAttribute("aria-disabled", r > 0 ? "true" : "false");
      b.textContent = r > 0 ? `Renvoyer le code dans ${r} s` : "Renvoyer le code"; if (r <= 0) clearInterval(EN.tic); };
    maj(); EN.tic = setInterval(maj, 1000); }
  /* une étape de la feuille (e-mail, code). Le curseur passe de l'ancienne case à la nouvelle SANS trou : le clavier reste ouvert. */
  function enEtape(k, sens) {
    const f = EN.f, c = $(".en-c", f), vieux = c.querySelector(".en-p:not(.sort)");
    const p = document.createElement("div"); p.className = "en-p"; p.dataset.p = k; p.innerHTML = EN_P[k](); c.appendChild(p);
    $(".en-ret", f).hidden = k !== "code"; f.setAttribute("aria-label", k === "code" ? "Ton code" : "Ton e-mail");
    note({ e: k === "code" ? "code" : "compte" });
    const i = $("input", p); if (k === "code") { enCases(); enTic(); } else clearInterval(EN.tic);
    if (vieux) { const a = document.activeElement; if (a && (f.contains(a) || a === EN.px)) i.focus({ preventScroll: true });
      vieux.classList.add("sort"); vieux.inert = true;
      if (!sens || RM() || !p.animate) vieux.remove();
      else { vieux.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-sens * 20}px)` }], { duration: 150, easing: "ease-out", fill: "forwards" });
        p.animate([{ opacity: 0, transform: `translateX(${sens * 20}px)` }, { opacity: 1, transform: "none" }], { duration: 280, easing: "cubic-bezier(.23,1,.32,1)" });
        setTimeout(() => vieux.remove(), 170); } }
    return i;
  }
  /* garde-fou iPhone : si la page est quand même poussée pendant que la feuille est ouverte, on la remet tout de suite ; et la feuille connaît la hauteur
     du clavier (très petits iPhone : son contenu peut alors défiler au lieu d'être caché) */
  const enVV = () => { const vv = window.visualViewport, f = EN.f; if (!f || !f.isConnected) return;
    if (EN.ouvert && (window.scrollY > 0 || (vv && vv.offsetTop > 0.5))) window.scrollTo(0, 0);
    f.style.setProperty("--en-kb", (vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0) + "px");
    const c = $(".en-c", f); if (c) f.classList.toggle("defile", c.scrollHeight > c.clientHeight + 1); };
  function enGarde(on) { const vv = window.visualViewport, m = on ? "addEventListener" : "removeEventListener";
    if (vv) { vv[m]("resize", enVV); vv[m]("scroll", enVV); } window[m]("scroll", enVV); if (on) enVV(); }
  function enRemet() { const r = () => { if (window.scrollY || window.scrollX) window.scrollTo(0, 0); }; r(); setTimeout(r, 350); }
  function enOublie() { clearInterval(EN.tic); enGarde(false); if (EN.px) EN.px.remove(); EN.f = EN.v = EN.px = null; EN.ouvert = EN.envoi = EN.verif = false; }
  /* tirer la feuille vers le bas : elle suit le doigt (1 pour 1) ; lâchée d'un coup sec vers le bas ou passé 40 % : elle se ferme,
     sinon elle revient. Biais accepté jusqu'à 60° (comme les autres fenêtres, 20/12). Vers le haut : elle résiste (élastique). */
  function enGeste(f, v) { let g = null; const H = () => f.offsetHeight || 1;
    f.addEventListener("pointerdown", e => { if (!EN.ouvert || (e.pointerType === "mouse" && e.button !== 0)) return; g = { id: e.pointerId, x: e.clientX, y: e.clientY, tire: false, pts: [] }; });
    f.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (!g.tire) { if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return; const c = $(".en-c", f);
        if (dy <= 0 || Math.abs(dx) > dy * 1.73 || (c && c.scrollTop > 0)) { g = null; return; }
        g.tire = true; g.y0 = e.clientY; try { f.setPointerCapture(e.pointerId); } catch (x) {} f.classList.add("tire"); v.classList.add("tire"); }
      const d = e.clientY - g.y0, h = H(), y = d >= 0 ? d : -(-d * h * .55) / (h + .55 * -d);
      f.style.transform = `translateY(${y}px)`; v.style.opacity = String(Math.max(0, 1 - Math.max(0, y) / h));
      g.pts.push([e.timeStamp, e.clientY]); while (g.pts.length > 2 && e.timeStamp - g.pts[0][0] > 100) g.pts.shift(); });
    const lache = e => { if (!g || e.pointerId !== g.id) return; const G = g; g = null; if (!G.tire) return; f.classList.remove("tire"); v.classList.remove("tire");
      const a = G.pts[0], b = G.pts[G.pts.length - 1], vit = a && b && b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) : 0, d = e.clientY - G.y0;
      EN.avale = Date.now() + 350;   /* le doigt qui lâche ne « touche » pas le bouton resté dessous */
      if (e.type === "pointerup" && (vit > .5 || (d > H() * .4 && vit > -.1))) enFerme(); else { f.style.transform = ""; v.style.opacity = ""; } };
    f.addEventListener("pointerup", lache); f.addEventListener("pointercancel", lache);
    /* toucher un bouton ne retire pas le curseur de la case (ordinateur, Android) : le clavier ne retombe pas entre deux étapes */
    f.addEventListener("mousedown", e => { if (e.target.closest("button")) e.preventDefault(); }); }
  /* o.etape : « mail » (défaut) ou « code » · o.info : « apple » / « panne » (la phrase explique pourquoi on passe par l'e-mail) · o.sans : déjà ouverte, sans mouvement */
  function enOuvre(mode, o) { o = o || {};
    if (EN.f && !EN.f.isConnected) enOublie();
    if (EN.ouvert) return;
    let dep = null;   /* rouverte pendant qu'elle redescend : elle repart d'où elle est */
    if (EN.f) { try { dep = new DOMMatrixReadOnly(getComputedStyle(EN.f).transform).m42; } catch (e) {} EN.f.remove(); if (EN.v) EN.v.remove(); enOublie(); }
    PO.mode = mode; EN.info = o.info || ""; note({ mode });
    const v = document.createElement("div"), f = document.createElement("div"); v.className = "en-v"; v.dataset.en = "ferme";
    f.className = "en-f" + (E.clientHeight < 730 ? " bas" : "") + (E.clientHeight < 600 ? " mini" : ""); f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true");
    f.innerHTML = `<i class="en-poig" aria-hidden="true"></i><div class="en-tete"><button class="en-rond en-ret" type="button" data-en="retour" aria-label="Retour" hidden>${EN_R}</button><button class="en-rond" type="button" data-en="ferme" aria-label="Fermer">${EN_X}</button></div><div class="en-c"></div>`;
    E.append(v, f); EN.f = f; EN.v = v; EN.ouvert = true;
    const i = enEtape(o.etape || "mail", 0), fond = E.querySelector(".po-oa"); if (fond) { fond.inert = true; fond.setAttribute("aria-hidden", "true"); }
    enGeste(f, v); enGarde(true);
    if (o.sans || RM()) { if (o.sans) { f.classList.add("net"); v.classList.add("net"); } void f.offsetWidth; f.classList.add("on"); v.classList.add("on"); void f.offsetWidth; f.classList.remove("net"); v.classList.remove("net");
      if (o.clavier !== false) i.focus({ preventScroll: true }); return; }
    /* le curseur se pose PENDANT le toucher (sinon l'iPhone n'ouvre pas le clavier), dans une case invisible posée là où la vraie case va arriver :
       l'iPhone voit une case déjà en place, au-dessus du clavier → il ne pousse pas la page. La feuille arrivée, le curseur passe dans la vraie case. */
    const r = i.getBoundingClientRect(), e = E.getBoundingClientRect(), z = (e.width / E.offsetWidth) || 1; let m = 0; try { m = new DOMMatrixReadOnly(getComputedStyle(f).transform).m42 || 0; } catch (x) {}
    const px = i.cloneNode(false); px.removeAttribute("id"); px.className = "en-px"; px.tabIndex = -1; px.setAttribute("aria-hidden", "true"); px.value = "";
    px.style.cssText = `left:${(r.left - e.left) / z}px;top:${(r.top - e.top) / z - m}px;width:${r.width / z}px;height:${r.height / z}px`;
    E.appendChild(px); EN.px = px; px.focus({ preventScroll: true });
    if (dep != null) { f.classList.add("net"); f.style.transform = `translateY(${dep}px)`; void f.offsetWidth; f.classList.remove("net"); f.style.transform = ""; } else void f.offsetWidth;
    f.classList.add("on"); v.classList.add("on");
    const passe = () => { if (EN.px !== px) return; EN.px = null; const la = document.activeElement === px; if (px.value) { i.value += px.value; i.dispatchEvent(new Event("input", { bubbles: true })); }
      if (la && i.isConnected) i.focus({ preventScroll: true }); px.remove(); };
    f.addEventListener("transitionend", ev => { if (ev.target === f && ev.propertyName === "transform") passe(); }); setTimeout(passe, 620);
  }
  function enFerme() { if (!EN.ouvert) return; EN.ouvert = false; clearInterval(EN.tic);
    const f = EN.f, v = EN.v, a = document.activeElement; if (a && (f.contains(a) || a === EN.px)) a.blur();   /* le clavier descend AVEC la feuille, la case existe encore */
    if (EN.px) { EN.px.remove(); EN.px = null; }
    if (["code", "compte"].includes(lis().e)) note({ e: "choix" });
    const fond = E.querySelector(".po-oa"); if (fond) { fond.inert = false; fond.removeAttribute("aria-hidden"); }
    f.style.transform = ""; v.style.opacity = ""; f.classList.remove("on", "tire"); v.classList.remove("on", "tire");
    const fin = () => { if (EN.f !== f || EN.ouvert) return; f.remove(); v.remove(); enOublie(); enRemet(); };
    f.addEventListener("transitionend", ev => { if (ev.target === f) fin(); }); setTimeout(fin, 520); enRemet();
  }
  /* 22/12 : le salon de démonstration (pour l'examen de l'App Store, depuis le 12/11). Depuis la feuille du compte (21/12), taper demo@loginail.fr
     demandait un vrai code par e-mail : la personne d'Apple restait bloquée. Comme avant : aucun e-mail, on ouvre le salon d'exemple. */
  const estDemo = m => !ESSAI && /^demo@loginail\.fr$/i.test(m || "");
  const entreDemo = () => { try { localStorage.setItem("loginail-demo", "1"); } catch (e) {} location.reload(); };
  async function enEnvoi(re) {
    const f = EN.f; if (!f || EN.envoi) return; const i = $("#en-m", f), b = $(re ? '[data-en="renvoi"]' : ".en-btn", f);
    const m = re ? lis().mail : (i.value || "").trim();
    if (!re) { const a = aideMail(m);
      /* une faute de frappe probable (gmial.com) : on la propose une fois ; si elle retouche « Recevoir mon code », on envoie quand même */
      if (a && !(a.corr && i.dataset.vu === m)) { i.dataset.vu = m; enDit(a, typeof a === "string", true); if (document.activeElement !== i) i.focus({ preventScroll: true }); return; }
      enDit(""); if (!/^\S+@\S+\.\S+$/.test(m || "")) return enDit("Vérifie ton adresse e-mail.", true, true); }
    if (estDemo(m)) return entreDemo();
    EN.envoi = true; const t0 = b.textContent; b.classList.add("occ"); b.textContent = re ? "Envoi…" : "Un instant…";
    let error; try { ({ error } = await sb.auth.signInWithOtp({ email: m, options: { shouldCreateUser: PO.mode === "cree", data: { appli: 1 },
      emailRedirectTo: /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "https://app.loginail.fr/" } })); } catch (e) { error = e; }
    EN.envoi = false; if (EN.f !== f || !EN.ouvert) return;   /* fermée pendant l'attente */
    b.classList.remove("occ"); b.textContent = t0;
    if (error) { const inconnue = /signups? not allowed|not found|otp_disabled/i.test((error.code || "") + " " + (error.message || ""));
      /* « Me connecter » avec une adresse inconnue : rien ne bloque. Le MÊME bouton, au même endroit, propose de créer le compte (Marie, 27/11). */
      if (inconnue && PO.mode === "deja" && !re) { b.dataset.en = "creer"; b.textContent = "Créer mon compte"; return enDit("Tu n’as pas encore de compte avec cette adresse. On le crée ?"); }
      return enDit(error.status === 429 ? __attenteCode(error, PO.mode === "cree") : navigator.onLine === false ? "Pas d’internet pour l’instant. Réessaie dans un instant." : "Ça n’a pas marché. Réessaie dans un instant.", true); }
    note({ mail: m, cd: Date.now() + 60000 });
    if (re) { enTic(); enDit("Code renvoyé. Regarde aussi dans tes spams."); } else enEtape("code", 1);
  }
  async function enValide() {
    const f = EN.f, i = f && $("#en-c", f); if (!i || i.value.length < 6 || EN.verif) return; EN.verif = true; EN.code = i.value; enDit("Je vérifie ton code…");
    let data, error; try { ({ data, error } = await sb.auth.verifyOtp({ email: lis().mail, token: EN.code, type: "email" })); } catch (e) { error = e; }
    if (EN.f !== f) { EN.verif = false; return; }
    /* le clavier reste ouvert pendant la vérification : un mauvais code se retape tout de suite, rien ne s'est fermé */
    if (error || !data || !data.session) { EN.verif = false; i.value = ""; enCases(); enDit("Ce n’est pas le bon code, ou il a expiré. Retape-le.", true, true); return; }
    $("#en-6", f).classList.add("ok"); if (document.activeElement === i) i.blur();   /* la case existe encore quand le clavier part (sinon l'iPhone garde l'écran poussé) */
    EN.verif = false; apresCode(data);
  }
  E.addEventListener("click", ev => { const b = ev.target.closest("[data-en]"); if (!b || !EN.f) return; ev.preventDefault(); ev.stopPropagation();
    if (Date.now() < EN.avale) return; const k = b.dataset.en;
    if (k === "ferme") enFerme();
    else if (k === "retour") enEtape("mail", -1);
    else if (k === "envoi") enEnvoi();
    else if (k === "creer") { PO.mode = "cree"; note({ mode: "cree" }); b.dataset.en = "envoi"; b.textContent = "Recevoir mon code"; enEnvoi(); }
    else if (k === "renvoi") { if (!b.classList.contains("att")) enEnvoi(true); }
    else if (k === "corrige") { const i = $("#en-m", EN.f); if (i && EN.corr) { i.value = EN.corr; enDit(""); i.focus({ preventScroll: true }); } } });
  E.addEventListener("input", ev => { const f = EN.f, t = ev.target; if (!f || !f.contains(t)) return;
    if (t.id === "en-m") { const b = $(".en-btn", f);
      if (b && b.dataset.en === "creer") { b.dataset.en = "envoi"; b.textContent = "Recevoir mon code"; enDit(""); }
      else if (t.classList.contains("faux") || EN.corr) { const a = aideMail(t.value); enDit(a, typeof a === "string"); } }   /* la phrase se met à jour pendant qu'elle tape, et s'en va quand c'est bon */
    else if (t.id === "en-c") { if (EN.verif) { t.value = EN.code; return; } const v = t.value.replace(/\D/g, "").slice(0, 6); if (t.value !== v) t.value = v;
      if ($("#en-6", f).classList.contains("faux")) enDit(""); enCases(); if (v.length === 6) enValide(); } });
  E.addEventListener("paste", ev => { if (!EN.f || ev.target.id !== "en-c") return; ev.preventDefault(); enColle(ev.clipboardData && ev.clipboardData.getData("text")); });
  E.addEventListener("focusin", ev => { if (EN.f && ev.target.id === "en-c") { $("#en-6", EN.f).classList.add("act"); const t = ev.target; requestAnimationFrame(() => { try { t.setSelectionRange(t.value.length, t.value.length); } catch (e) {} }); } });
  E.addEventListener("focusout", ev => { if (EN.f && ev.target.id === "en-c") $("#en-6", EN.f).classList.remove("act"); });
  E.addEventListener("keydown", ev => { const f = EN.f; if (!f || !EN.ouvert) return;
    if (ev.key === "Escape") { ev.preventDefault(); return enFerme(); }
    if (ev.key === "Enter" && ev.target.id === "en-m") { ev.preventDefault(); const b = $(".en-btn", f); if (b) b.click(); } });
  { const st = document.createElement("style"); st.textContent = `
/* 21/12 · la feuille du compte (e-mail, code). Couleurs Ciel : bleu nuit #1C2B4B, ciel clair #EEF6FD ; mêmes arrondis que la 1re page (34 px la feuille, 16 px les boutons).
   Mouvement : la courbe des feuilles de l'iPhone (cubic-bezier(.32,.72,0,1), 0,5 s à l'ouverture, 0,38 s à la fermeture), sans rebond (un bouton ne lance rien).
   Une transition, pas une animation : elle se rattrape en cours de route (rouvrir pendant qu'elle se ferme, l'attraper au doigt). */
#E .en-v{position:absolute;inset:0;z-index:60;background:none;opacity:0;transition:opacity .3s ease;touch-action:none}
#E .en-v.on{opacity:1}
#E .en-f{position:absolute;left:0;right:0;top:108px;bottom:0;z-index:61;display:flex;flex-direction:column;background:#fff;color:#1C2B4B;border-radius:34px 34px 0 0;box-shadow:0 -14px 44px -20px rgba(28,43,75,.4);transform:translateY(105%);transition:transform .38s cubic-bezier(.32,.72,0,1);touch-action:none;-webkit-user-select:none;user-select:none}
#E .en-f.on{transform:none;transition-duration:.5s}
#E .en-f.net,#E .en-f.tire,#E .en-v.net,#E .en-v.tire{transition:none}
#E .en-f.bas{top:max(40px,calc(env(safe-area-inset-top,0px) + 8px))}
#E .en-poig{position:absolute;left:50%;top:8px;width:36px;height:5px;margin-left:-18px;border-radius:3px;background:#D5DFEC}
#E .en-tete{flex:none;display:flex;justify-content:space-between;align-items:center;height:44px;margin:16px 14px 0}
#E .en-rond{position:relative;flex:none;width:44px;height:44px;margin:0;padding:0;border:0;background:none;color:#1C2B4B;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#E .en-rond::before{content:"";position:absolute;inset:4px;border-radius:50%;background:#EEF3F8;transition:transform .11s ease-out,background-color .11s ease-out}
#E .en-rond svg{position:relative;display:block;width:16px;height:16px;margin:auto}
#E .en-rond:active::before{transform:scale(1.2);background:#E0EAF5}
#E .en-rond[hidden]{display:block;visibility:hidden}
#E .en-c{position:relative;flex:1 1 auto;min-height:0;overflow:hidden auto;overscroll-behavior:contain;padding:4px 24px calc(var(--en-kb,0px) + 20px);scrollbar-width:none}
#E .en-f.defile .en-c{touch-action:pan-y}
#E .en-p.sort{position:absolute;left:24px;right:24px;top:4px;pointer-events:none}
#E .en-t{margin:0;padding:0;font:700 25px/30px LoginailTitre,Jost,sans-serif;letter-spacing:-.6px;color:#1C2B4B;text-align:left}
#E .en-s{display:block;box-sizing:border-box;width:100%;height:54px;margin:14px 0 0;padding:0 16px;border:0;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1.5px #C9D6E6;font:400 16px Jost,sans-serif;color:#1C2B4B;caret-color:#1C2B4B;outline:0;-webkit-appearance:none;appearance:none;-webkit-user-select:text;user-select:text;transition:box-shadow .15s ease}
#E .en-s::placeholder{color:#9AA5B8;opacity:1}
#E .en-s:focus{box-shadow:inset 0 0 0 2px #1C2B4B}
#E .en-s.faux{box-shadow:inset 0 0 0 2px #C9505F}
#E .en-s.tremble,#E .en-6.tremble{animation:poTremble .32s cubic-bezier(.36,.07,.19,.97)}
#E .en-aide{margin:8px 2px 0;padding:0;min-height:40px;font:400 14.5px/20px Jost,sans-serif;color:#5B6478;text-align:left;text-wrap:pretty}
#E .en-aide.faux{color:#B3404F}
#E .en-aide b{font-weight:500;color:#1C2B4B;overflow-wrap:anywhere}
#E .en-aide.faux b{color:inherit}
#E .en-corr{margin:-12px 0;padding:12px 6px;border:0;background:none;font:500 14.5px/20px Jost,sans-serif;color:#1C2B4B;text-decoration:underline;text-underline-offset:3px;cursor:pointer;touch-action:manipulation}
#E .en-btn{display:block;box-sizing:border-box;width:100%;height:54px;margin:12px 0 0;padding:0 16px;border:0;border-radius:16px;background:#1C2B4B;color:#fff;font:500 17px/1 Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .16s cubic-bezier(.23,1,.32,1),background-color .16s ease-out,opacity .16s ease-out}
#E .en-btn:active{transform:scale(.97);background:#2B3F66;transition-duration:.08s}
#E .en-btn.occ{opacity:.78}
#E .en-6{position:relative;display:flex;gap:8px;margin:14px 0 0}
#E .en-6 i{flex:1 1 0;min-width:0;height:58px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 1.5px #C9D6E6;display:grid;place-items:center;font:700 22px/1 LoginailTitre,Jost,sans-serif;font-style:normal;color:#1C2B4B;transition:box-shadow .15s ease,background-color .2s ease,color .2s ease}
#E .en-6 i.plein{box-shadow:inset 0 0 0 1.5px #1C2B4B}
#E .en-6.act i.ici{box-shadow:inset 0 0 0 2px #1C2B4B}
#E .en-6.act i.ici:empty::after{content:"";width:2px;height:24px;border-radius:1px;background:#1C2B4B;animation:enCurseur 1.1s steps(1) infinite}
#E .en-6.faux i{box-shadow:inset 0 0 0 2px #C9505F}
#E .en-6.ok i{background:#1C2B4B;color:#fff;box-shadow:none}
@keyframes enCurseur{50%{opacity:0}}
#E .en-ci{position:absolute;inset:0;z-index:1;box-sizing:border-box;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:14px;background:transparent;font-size:16px;color:transparent;caret-color:transparent;opacity:.02;outline:0;-webkit-appearance:none;appearance:none;-webkit-user-select:text;user-select:text}
#E .en-lien{display:inline-block;margin:0 0 0 -6px;padding:12px 8px;min-height:44px;border:0;background:none;font:500 15px/20px Jost,sans-serif;font-variant-numeric:tabular-nums;color:#1C2B4B;text-decoration:underline;text-decoration-color:#A9B6CB;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:opacity .12s ease-out}
#E .en-lien:active{opacity:.55;transition:none}
#E .en-lien.att{color:#6B7488;text-decoration:none;cursor:default}
#E .en-lien.att:active{opacity:1}
#E .en-px{position:absolute;z-index:59;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;color:transparent;caret-color:transparent;opacity:0;pointer-events:none;outline:0}
/* le code (24/12) : tout au milieu, des carrés pleins et doux (plus de cadres vides) */
#E .en-p[data-p=code]{text-align:center}
#E .en-p[data-p=code] .en-t{text-align:center}
#E .en-p[data-p=code] .en-aide{margin:6px 0 0;text-align:center;text-wrap:balance}
#E .en-p[data-p=code] .en-aide b{display:inline-block;max-width:calc(100% - 66px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:bottom}
#E .en-p[data-p=code] .en-6{margin-top:18px}
#E .en-p[data-p=code] .en-6 i{height:62px;border-radius:16px;background:#EAF3FC;box-shadow:none;font-size:27px;letter-spacing:-.4px}
#E .en-p[data-p=code] .en-6.act i.ici{background:#fff;box-shadow:inset 0 0 0 2px #1C2B4B,0 6px 16px -8px rgba(28,43,75,.35)}
#E .en-p[data-p=code] .en-6.act i.ici:empty::after{height:26px}
#E .en-p[data-p=code] .en-6.faux i{background:#FBEDEF}
#E .en-p[data-p=code] .en-6.faux.act i.ici{background:#fff;box-shadow:inset 0 0 0 2px #C9505F}
#E .en-p[data-p=code] .en-6.ok i,#E .en-p[data-p=code] .en-6.ok.act i.ici{background:#C8E6FC;color:#1C2B4B;box-shadow:none}
#E .en-p[data-p=code] .en-lien{display:block;margin:4px auto 0;text-decoration:none}
/* petits iPhone (SE) et Safari avec ses barres : la feuille monte plus haut et se resserre, pour que le bouton reste au-dessus du clavier */
#E .en-f.bas .en-tete{margin-top:12px}
#E .en-f.bas .en-t{font-size:22px;line-height:28px}
#E .en-f.bas .en-s{height:52px;margin-top:12px}
#E .en-f.bas .en-aide{margin-top:6px}
#E .en-f.bas .en-btn{height:52px;margin-top:10px}
#E .en-f.bas .en-6{margin-top:12px}#E .en-f.bas .en-6 i{height:54px}
/* tout petit iPhone (SE, ou « Zoom de l’écran ») : 568 px de haut, il reste 264 px au-dessus du clavier */
#E .en-f.mini{top:max(28px,calc(env(safe-area-inset-top,0px) + 6px))}
#E .en-f.mini .en-tete{margin-top:6px}
#E .en-f.mini .en-c{padding-top:0}
#E .en-f.mini .en-t{font-size:20px;line-height:24px}
#E .en-f.mini .en-s{height:48px;margin-top:10px}
#E .en-f.mini .en-aide{margin-top:4px}
#E .en-f.mini .en-btn{height:48px;margin-top:6px}
#E .en-f.mini .en-6{margin-top:10px}#E .en-f.mini .en-6 i{height:48px}
#E .en-f.bas .en-p[data-p=code] .en-6{margin-top:14px}#E .en-f.bas .en-p[data-p=code] .en-6 i{height:56px}
#E .en-f.mini .en-p[data-p=code] .en-aide{margin-top:2px}#E .en-f.mini .en-p[data-p=code] .en-6{margin-top:8px}#E .en-f.mini .en-p[data-p=code] .en-6{gap:7px}#E .en-f.mini .en-p[data-p=code] .en-6 i{height:48px;font-size:24px}#E .en-f.mini .en-p[data-p=code] .en-lien{margin-top:0}
/* la 1re page : le doigt se sent sur chaque bouton (il s'enfonce tout de suite, il revient en douceur), « Me connecter » a une vraie zone de toucher (44 px),
   la petite ligne légale se lit (gris plus foncé : contraste 4,7 au lieu de 3,1) */
html #E .po-oa-apple,html #E .po-oa-mail{-webkit-user-select:none;user-select:none;transition:transform .16s cubic-bezier(.23,1,.32,1),background-color .16s ease-out,opacity .16s ease-out}
html #E .po-oa-apple:active,html #E .po-oa-mail:active{transition-duration:.08s}
html #E .po-oa-apple:active{opacity:.86}
html #E .po.po-oa .po-oa-mail:active{background:#DFECF9}
html #E .po.po-oa p.po-oa-loi{color:#6B7488}
html #E .po-oa-loi a{text-decoration-color:#A9B6CB}
html #E .po-oa-cnx{display:inline-block;margin:-12px -4px;padding:12px 6px;touch-action:manipulation;-webkit-user-select:none;user-select:none}
@media (prefers-reduced-motion:reduce){
  #E .en-f{transform:none;opacity:0;transition:opacity .2s ease}#E .en-f.on{opacity:1;transition-duration:.2s}
  #E .en-6.act i.ici:empty::after,#E .en-s.tremble,#E .en-6.tremble{animation:none}
  #E .en-rond::before,#E .en-btn,#E .en-6 i,#E .po-oa-apple,#E .po-oa-mail{transition:none}
}
`; document.head.appendChild(st); }

  /* ---------- le départ : quand personne n'est connecté, sur téléphone ---------- */
  function depart() {
    const s = lis();
    if (s.e === "code" && s.mail) { PO.mode = s.mode || "cree";
      if (OA) { montre("choix", 0); return enOuvre(PO.mode, { etape: "code", sans: true }); }   /* 21/12 : revenue de sa boîte mail → la feuille est déjà là, sur le code */
      return montre("code", 0); }
    montre("choix", 0);
  }
  const ec0 = window.ecranConnexion;
  window.ecranConnexion = function (envoye) { if (!envoye) return depart();   /* 20/12 : ordinateur aussi (plus de page « ordinateur ») */ return ec0.apply(this, arguments); };
  /* l'appli a peut-être déjà affiché la connexion avant que ce fichier arrive */
  const tot = () => { if (!S.user && E.querySelector(".cx") && !E.querySelector("#cx-code")) depart(); };
  if (document.readyState === "complete") tot(); else addEventListener("load", tot);

  /* compte créé mais pas encore abonné : avant Apple, son prénom puis son site (l'écran d'abonnement ne vient qu'une fois le site fait) */
  async function avantAbo() {
    if (window.__po.brouillon() || lis().voir) return null;   /* son site est fait, ou elle a choisi « Voir l'appli d'abord » */
    try { const { data } = await sb.from("sites").select("slug").maybeSingle(); if (data) return null; } catch (e) {}
    const s = lis(), md = (S.user && S.user.user_metadata) || {};
    if (TABLE) return null;   /* 28/11 (Marie) : e-mail, code, puis directement son Accueil ; « Colle ton lien » seulement depuis Mon site › Créer mon site */
    if (!(s.prenom || md.prenom)) return "prenom";
    return s.e === "lien" ? "lien" : "enchantee";
  }
  const abo0 = window.__abo.ecran;
  window.__abo.ecran = async function (opt) {
    S.bloque = true;
    if (!(opt && opt.simule) && S.user && window.__abo.premiere()) { const k = await avantAbo(); if (k) return montre(k); }
    return abo0.apply(this, arguments);
  };

  /* ---------- les boutons ---------- */
  E.addEventListener("click", async ev => {
    const t = ev.target;
    const ai = t.closest(".po [data-aide]");
    if (ai) { const z = $(".po-aide", E), on = !ai.classList.contains("on");
      E.querySelectorAll(".po-grille button").forEach(x => x.classList.toggle("on", on && x === ai)); z.textContent = on ? AIDE[ai.dataset.aide] : ""; z.classList.toggle("on", on);
      if (on) setTimeout(() => z.scrollIntoView({ behavior: "smooth", block: "nearest" }), 320); return; }
    const b = t.closest("[data-po]"); if (!b) return;
    const k = b.dataset.po; if (k === "apple-ok") return;   /* l'essai : géré plus bas */
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (k === "cree" || k === "deja") { if (OA && PO.ecran === "choix") return enOuvre(k);   /* 21/12 : la feuille monte par-dessus la 1re page, le clavier avec */
      PO.mode = k; note({ mode: k }); montre("compte"); }
    else if (k === "choix") montre("choix", -1);
    else if (k === "compte") montre("compte", -1);
    else if (k === "apple") { if (OA && PO.ecran === "choix" && !ESSAI && !NATIF()) return enOuvre("cree", { info: "apple" });   /* 21/12 : hors de l'appli iPhone, Apple ne marche pas → l'e-mail s'ouvre tout de suite (avant : un message glissé sous le bouton décalait tout) */
      apple(b); }
    else if (k === "envoi" || k === "renvoi") envoi(b, k === "renvoi");
    else if (k === "deja-cree") { PO.mode = "cree"; note({ mode: "cree" }); envoi(b); }
    else if (k === "prenom-ok") prenomOk(b);
    else if (k === "lien") { PO.dansAppli = false; note({ voir: 0 }); montre("lien"); }
    else if (k === "voir" && LIBRE) { note({ voir: 1 }); entre(); }
    else if (k === "voir") { note({ voir: 1 }); S.bloque = true; ESSAI ? simuleAbo() : window.__abo.ecran(); }   /* ancienne règle (?avant) : l’abonnement d’abord */
    else if (k === "pas-maintenant") { note({ voir: 0 }); montre(TABLE ? "salon" : "enchantee", -1); }
    else if (k === "site-creer") { PO.dansAppli = true; gMien = ""; note({ erreur: "" }); crDepart(); crLook(""); { const c = cours(), DF = window.__siteDefile; CR.devant = c ? (S.onglet === "si" && DF && DF.choisi && DF.choisi()) || c.devant : window.__siteLook || ""; } if (window.__siteMoi && window.__siteMoi.avance) window.__siteMoi.avance(CR.devant); const suite = window.__entreeSite && moLook() && (!cours() || (S.onglet === "si" && !CR.i)) ? window.__entreeSite.avant(CR.devant) : null; montre("salon", suite ? 0 : 1); if (suite) suite(); }   /* 24/12 : le modèle de devant s'ouvre (essayer-entree.js) ; pas quand elle reprend au milieu */   /* 19/12 soir (D346) : plus de lien à coller */
    else if (k === "cr-ok") crOk(false);
    else if (k === "cr-tard") crOk(true);
    else if (k === "cr-retour") { if (CR.gv != null && ETS[CR.i].k === "avis") { CR.gv = null; crRend(); } else if (CR.i > 0) { crTape(); CR.i--; crRend(); } else sors(); }
    else if (k === "cr-avis-oui") { if (CR.avis === "oui") return;   /* déjà choisi : le lien collé reste */
      CR.avis = "oui"; crRend(); if (!RM()) [...E.querySelectorAll('.cr-oui ~ .po-champ,.cr-oui ~ .cr-note,.po-cree [data-po="cr-ok"],.po-cree .cr-tard')].forEach(x => x.animate && x.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "cubic-bezier(.23,1,.32,1)" })); }
    else if (k === "cr-avis-non") { CR.avis = "non"; crOk(true); }
    else if (k === "cr-av-plus") crAjoute();
    else if (k === "cr-dicter") { if (window.__ppGuide && window.__ppGuide.dicter) window.__ppGuide.dicter(() => { if (PO.ecran === "salon" && ETS[CR.i].k === "prestas") crRend(); }); }
    else if (k === "cr-prestas") { if (window.__ppGuide && window.__ppGuide.prestations) window.__ppGuide.prestations(() => { if (PO.ecran === "salon" && ETS[CR.i].k === "prestas") crRend(); }); }
    else if (k === "retour-appli") sors();
    else if (k === "coller") { const i = $("#po-l", E);
      try { const v = await navigator.clipboard.readText(); if (v && v.trim()) { i.value = v.trim(); i.dispatchEvent(new Event("input")); return; } } catch (e) {}
      i.focus(); $(".po-err", E).textContent = "Reste appuyée dans la case, puis touche « Coller »."; }
    else if (k === "prepare") { const v = $("#po-l", E).value, l = lienDe(v), err = $(".po-err", E);
      if (!l) { err.textContent = "Colle d’abord ton lien."; return; }
      if (estInsta(l)) { err.textContent = "Instagram ne suffit pas : colle ta fiche Google Maps, ta page Planity ou Booksy, ou ton site."; return; }
      $("#po-l", E).blur(); note({ lien: l, zero: false, erreur: "", salon: 0 }); montre("prepare"); }
    else if (k === "zero") { note({ zero: true, erreur: "", salon: 0 }); montre("prepare"); }
    else if (k === "abo" && versPro()) return;
    else if (k === "abo") { try { localStorage.setItem(EK, "1"); } catch (e) {} S.bloque = true; ESSAI ? simuleAbo() : window.__abo.ecran(); }
    else if (k === "plustard" && LIBRE) { window.__po.veutEnLigne(false); if (S.pret) { S.bloque = false; squelette(); rendu(); } else entre(); }
    else if (k === "plustard") { montre("plustard"); S.bloque = true; }
    else if (k === "partage") partage();
    else if (k === "fete-x") { S.poFete = ""; rendu(); }
  }, true);
  E.addEventListener("keydown", ev => { if (ev.key !== "Enter") return; const sv = { "po-sa": "#cr-cp", "cr-cp": "#cr-ville" }[ev.target.id]; if (sv) { ev.preventDefault(); const x = $(sv, E); if (x) x.focus(); return; }
    if (ev.target.id === "cr-av-n") { ev.preventDefault(); crAjoute(); return; }
    const m = { "po-l": "prepare", "po-m": "envoi", "po-p": "prenom-ok", "cr-v": "cr-ok", "cr-gv": "cr-ok", "cr-ville": "cr-ok", "cr-ig": "cr-ok" }[ev.target.id]; if (!m) return; ev.preventDefault(); const b = $(`[data-po="${m}"]`, E); if (b && !b.disabled) b.click(); });

  /* ---------- la création revient : son site, ou une erreur de lien ---------- */
  addEventListener("message", async m => {
    if (m.origin !== SITEO || !m.data || typeof m.data !== "object" || PO.ecran !== "prepare" || !E.querySelector(".po-pont")) return;
    if (m.data.loginail === "pret") { if (lis().salon) { const f = $(".po-pont iframe", E); if (f && f.contentWindow === m.source) f.contentWindow.postMessage({ loginail: "brouillon", br: brouillon() || {} }, SITEO); } return; }
    if (m.data.loginail === "enregistre" && m.data.rien && lis().salon) return void (CR.fini && CR.b ? crFini(true) : sors());
    if (m.data.loginail === "po-erreur") { note({ erreur: String(m.data.erreur || "Ce lien n’a pas marché. Réessaie.") }); montre("lien", -1); return; }
    if (m.data.loginail !== "enregistre" || !m.data.br || typeof m.data.br !== "object") return;
    const s = lis(), b = Object.assign({}, m.data.br); if (s.prenom) { b.prenom = Maj(s.prenom); delete b.prenomDevine; }   /* son vrai prénom, pas celui deviné dans ses avis */
    if (crImage.pris) window.__lookNomme(b, crImage.pris.fond);
    await crRange(b);
    note({ erreur: "", fait: 1, seul: 0 }); CR.fini = false; ouvertNote();
    if (S.pret) {   /* déjà abonnée (Mon site, sans site) : on range son site tout de suite */
      /* 22/12 (Marie, retour de Lylian : « on n'a pas d'effet waouh […] son site, il y est plus ») : son site ne quitte plus l'écran, il devient la grande carte (site-a-toi.js) ;
         on le range pendant qu'elle le regarde */
      if (window.__siteMoi) return void window.__siteMoi.moment({ ecran: E.querySelector(".po-prep"), br: b, teinte: m.data.teinte, image: () => crImage(b), range: async () => { await garde(b, true); oublie(); await chargeTout(); },
        fini: x => { if (x) console.error(x); else { PO.dansAppli = false; S.onglet = "si"; } squelette(); rendu(); if (x) dit("Oups, ton site n’a pas pu se ranger. Réessaie."); } });
      E.querySelector(".po-prep").insertAdjacentHTML("beforeend", '<div class="po-range" role="status"><i></i>Je range ton site…</div>');
      try { await garde(b, true); oublie(); await chargeTout(); PO.dansAppli = false; S.onglet = "si"; squelette(); rendu(); dit("Ton site est prêt"); }
      catch (x) { console.error(x); squelette(); rendu(); dit("Oups, ton site n’a pas pu se ranger. Réessaie."); }
      return; }
    if (LIBRE) return entre();   /* 28/11 (Marie) : son site est fait → directement son Accueil, sans payer (site en brouillon) */
    S.bloque = true; ESSAI ? simuleAbo() : window.__abo.ecran();   /* son site est fait : « Mets ton site en ligne » (Apple) */
  });

  /* ---------- le compte : e-mail, code, prénom ---------- */
  /* 12/12 (idées des vidéos, Marie : « Oui, l'inscription ») : plus de bouton grisé sans dire pourquoi. Le bouton est toujours actif ;
     si quelque chose manque, une phrase sous la case dit EXACTEMENT quoi (« Il manque le @ »), la case se borde de rouge et tremble un peu,
     puis la phrase se met à jour pendant qu'elle tape et disparaît quand c'est bon. */
  const DOM = ["gmail.com", "hotmail.fr", "hotmail.com", "outlook.fr", "outlook.com", "icloud.com", "yahoo.fr", "yahoo.com", "orange.fr", "free.fr", "sfr.fr",
    "laposte.net", "wanadoo.fr", "live.fr", "live.com", "msn.com", "me.com", "bbox.fr", "neuf.fr", "aol.com", "protonmail.com", "gmx.fr"];
  const ecart = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
  function aideMail(v) { v = String(v || "").trim();
    if (!v) return "Écris ton adresse e-mail.";
    if (/\s/.test(v)) return "Enlève l’espace dans ton adresse.";
    const n = (v.match(/@/g) || []).length;
    if (!n) return "Il manque le @ (exemple : lea@gmail.com).";
    if (n > 1) return "Il y a deux @ : garde-en un seul.";
    const [a, d] = v.split("@");
    if (!a) return "Il manque le début, avant le @.";
    if (!d) return "Il manque la fin, après le @ (exemple : gmail.com).";
    if (!/^[^.]+(\.[^.]+)*\.[a-z]{2,}$/i.test(d)) return "Il manque la fin, par exemple .fr ou .com.";
    const dl = d.toLowerCase(); if (DOM.includes(dl)) return "";
    const pres = DOM.map(x => [x, ecart(dl, x)]).filter(([x, e]) => e > 0 && e <= (x.length > 7 ? 2 : 1)).sort((x, y) => x[1] - y[1])[0];
    return pres ? { txt: `Tu voulais dire <b>${esc(a)}@${pres[0]}</b> ?`, corr: `${a}@${pres[0]}` } : ""; }
  function aide(i, a, secoue) { const z = $("#" + i.id + "-aide", E); if (!z) return;
    if (!a) { z.innerHTML = ""; i.classList.remove("faux"); i.removeAttribute("aria-invalid"); return; }
    z.innerHTML = typeof a === "string" ? esc(a) : `${a.txt} <button type="button" class="po-corr">Corriger</button>`;
    const c = z.querySelector(".po-corr"); if (c) c.onclick = () => { i.value = a.corr; aide(i, "", false); i.focus(); };
    i.classList.add("faux"); i.setAttribute("aria-invalid", "true");
    if (secoue && !RM()) { i.classList.remove("tremble"); void i.offsetWidth; i.classList.add("tremble"); }
    if (secoue) i.focus(); }
  async function envoi(b, re) {
    const s = lis(), m = re ? s.mail : ($("#po-m", E).value || "").trim();
    if (!re) { const i = $("#po-m", E), a = aideMail(m);
      /* une faute de frappe probable (gmial.com) : on la propose une fois ; si elle touche encore « Recevoir mon code », on envoie quand même */
      if (a && !(a.corr && i.dataset.vu === m)) { i.dataset.vu = m; return aide(i, a, true); } aide(i, "", false); }
    if (!/^\S+@\S+\.\S+$/.test(m || "")) return dit("Vérifie ton adresse e-mail");
    if (estDemo(m)) return entreDemo();
    const t0 = b.textContent; b.disabled = true; b.textContent = re ? "Envoi…" : "Un instant…";
    const { error } = await sb.auth.signInWithOtp({ email: m, options: { shouldCreateUser: PO.mode === "cree", data: { appli: 1 },
      emailRedirectTo: /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "https://app.loginail.fr/" } });
    b.disabled = false; b.textContent = t0;
    if (error) { const inconnue = /signups? not allowed|not found|otp_disabled/i.test((error.code || "") + " " + (error.message || ""));
      /* « J'ai déjà un compte » avec une adresse inconnue : rien ne bloque, on lui propose de le créer (Marie, 27/11) */
      if (inconnue && PO.mode === "deja") { const z = $(".po-inconnue", E) || (b.insertAdjacentHTML("afterend", '<div class="po-inconnue" role="alert"></div>'), $(".po-inconnue", E));
        z.innerHTML = `<b>Tu n’as pas encore de compte avec cette adresse.</b> On le crée ?<button class="po-btn nacre" data-po="deja-cree">Oui, créer mon compte</button>`; return; }
      return dit(error.status === 429 ? __attenteCode(error, PO.mode === "cree") : "Oups, réessaie"); }
    note({ mail: m }); if (re) dit("Code renvoyé ✓"); else montre("code");
  }
  /* Continuer avec Apple : Face ID, ni e-mail ni code. Nouvelle → son prénom ; habituée → son Accueil. */
  async function apple(b) {
    const t0 = b.innerHTML; b.disabled = true; b.innerHTML = POMME + "Un instant…";
    const fin = () => { b.disabled = false; b.innerHTML = t0; };
    if (ESSAI) { await dort(600); fin(); note({ e: "prenom" }); if (PO.mode === "deja") { S.user = null; return demarre({ user: { id: "demo", email: "demo@loginail.fr" } }); }
      S.user = { id: "demo", email: "demo@loginail.fr", user_metadata: {} }; S.bloque = true; return TABLE ? entre() : montre("prenom"); }
    try {
      /* dans l'appli iPhone : la fenêtre Apple (Face ID), puis Supabase vérifie le jeton d'Apple (réglage : Supabase › Apple › Client IDs = fr.loginail.app) */
      const SIA = window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.SignInWithApple;
      if (!SIA) throw new Error("pas dans l'appli iPhone");
      const brut = [...crypto.getRandomValues(new Uint8Array(24))].map(x => x.toString(16).padStart(2, "0")).join("");
      const hache = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(brut)))].map(x => x.toString(16).padStart(2, "0")).join("");
      let r; try { r = await SIA.authorize({ clientId: "fr.loginail.app", redirectURI: "https://app.loginail.fr/", scopes: "email name", nonce: hache }); }
      catch (e) { fin(); if (/cancel|1001/i.test(String(e && (e.message || e.code || e)))) return; throw e; }   /* elle a fermé la fenêtre Apple : rien */
      const rep = (r && r.response) || {};
      if (rep.givenName && !lis().prenom) note({ prenom: Maj(rep.givenName) });   /* Apple donne son prénom la 1re fois : l'écran prénom est déjà rempli */
      note({ e: "prenom" });
      const { data, error } = await sb.auth.signInWithIdToken({ provider: "apple", token: rep.identityToken, nonce: brut });
      if (error || !data.session) throw error || new Error("pas de session");
      fin(); demarre(data.session);   /* abonnée : son Accueil ; nouvelle : son prénom, puis son site */
    } catch (e) { console.error(e); fin(); note({ e: "compte" });
      const ici = !(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
      /* 18/12 (Marie : « répare-le ») : sur la 1re page (D339) il n'y a ni « ou » ni case e-mail : le message s'arrêtait sur une erreur et rien ne s'affichait.
         Maintenant il se pose juste sous le bouton Apple, au-dessus de « Continuer avec un e-mail ». La connexion Apple elle-même n'est pas touchée (rappel 🍎). */
      if (OA && PO.ecran === "choix") return enOuvre(PO.mode === "deja" ? "deja" : "cree", { info: ici ? "apple" : "panne" });   /* 21/12 : plus de message glissé sous le bouton (il décalait tout) */
      const ap = $(".po-oa-apple", E), ou = $(".po-ou", E);
      const z = $(".po-inconnue", E) || (ap ? (ap.insertAdjacentHTML("afterend", '<div class="po-inconnue po-oa-info" role="status"></div>'), $(".po-inconnue", E))
        : ou ? (ou.insertAdjacentHTML("beforebegin", '<div class="po-inconnue" role="status"></div>'), $(".po-inconnue", E)) : null);
      if (z) z.innerHTML = ici ? "<b>« Continuer avec Apple » marche dans l’appli iPhone.</b> Ici, utilise ton adresse <span class='po-nw'>e-mail</span> juste en dessous : c’est aussi rapide."
        : "<b>La connexion avec Apple n’a pas marché.</b> Utilise ton adresse <span class='po-nw'>e-mail</span> juste en dessous : c’est aussi rapide.";
      const pm = $("#po-m", E); if (pm) pm.focus(); }
  }
  let enCours = false;
  async function valide() {
    const cs = [...E.querySelectorAll("#po-6 input")], c = cs.map(x => x.value).join("");
    if (c.length < 6 || enCours) return; enCours = true;
    try {
      const { data, error } = await sb.auth.verifyOtp({ email: lis().mail, token: c, type: "email" });
      if (error || !data.session) { $("#po-6", E).classList.remove("ok"); cs.forEach(x => { x.value = ""; x.classList.remove("plein"); }); cs[0].focus(); return dit("Code incorrect ou expiré"); }
      apresCode(data);
    } finally { enCours = false; }
  }
  /* le bon code : abonnée → son Accueil ; pas encore abonnée → son prénom, puis son site (window.__abo.ecran ci-dessus) */
  function apresCode(data) { note({ e: "prenom" });
    if (ESSAI) { S.user = data.session.user; S.pret = false; if (PO.mode === "deja" || (TABLE && /^demo@/i.test(lis().mail || ""))) {   /* essai : demo@… = une pro déjà inscrite */ S.user = null; return demarre(data.session); } S.bloque = true; return TABLE ? entre() : montre("prenom"); }
    demarre(data.session); }
  async function prenomOk(b) {
    const p = Maj(($("#po-p", E).value || "").slice(0, 40)); if (!p) return aide($("#po-p", E), "Écris ton prénom.", true);
    b.disabled = true; note({ prenom: p });
    if (!ESSAI) try { await sb.auth.updateUser({ data: { prenom: p } }); } catch (e) { console.error(e); }
    montre("enchantee");
  }

  /* 21/12, le filet (même défaut : un site en ligne sans horaires = « Plus de place en ligne » pour toutes ses clientes) :
     un site fait AVANT la question « Tes horaires », ou dont tous les jours ont été fermés, ne part pas en ligne sans au moins un jour ouvert.
     Tout bouton qui met en ligne (« Mettre mon site en ligne », « Le mettre en ligne », Mon site › Mettre en ligne) ouvre d'abord la fenêtre « Mes horaires » de Mon site, celle qu'elle connaît.
     Posé sur la fenêtre entière, en premier : il passe avant l'abonnement. Pas de brouillon dans le téléphone : on ne bloque rien. */
  const sansHoraires = () => { const b = brouillon(); return !!(b && b.nom) && !aDesHoraires(b.horaires); };
  addEventListener("click", ev => { const t = ev.target; if (!t || !t.closest || !E.contains(t) || !S.user || (S.site && S.site.en_ligne)) return;
    if (!t.closest('[data-po="abo"],[data-pro-ligne],[data-cl="enligne"],[data-a="site"],[data-a="site-ok"]') || !MSF["ms-horaires"] || !sansHoraires()) return;
    ev.preventDefault(); ev.stopImmediatePropagation();
    ouvre(MSF["ms-horaires"]()); const so = $(".feuille .fc .sous", E); if (so) so.textContent = "Avant de mettre ton site en ligne, allume tes jours. Sans horaires, aucune cliente ne peut réserver.";
  }, true);

  /* gratuit : tout ce qui met son site en ligne (Mon site › Mettre en ligne, la réservation en ligne) passe par l’abonnement (D140, D154) */
  E.addEventListener("click", ev => {
    if (!LIBRE || !S.pret || !window.__abo.gratuit()) return;
    if (!ev.target.closest('[data-a="site"],[data-a="site-ok"],[data-a="resa-sw"],[data-a="bio"],[data-po="partage"]')) return;   /* + copier le lien : un site pas en ligne ne se partage pas */
    ev.preventDefault(); ev.stopImmediatePropagation(); try { ferme(); } catch (e) {}
    if (versPro()) return;
    try { localStorage.setItem(EK, "1"); } catch (e) {} S.bloque = true; ESSAI ? simuleAbo() : window.__abo.ecran();
  }, true);

  /* ---------- l'essai (?parcours) : Apple est simulé ---------- */
  function simuleAbo() {
    abo0({ simule: true });
    const z = E.querySelector(".abt"); if (!z) return;
    z.insertAdjacentHTML("beforeend", `<div class="po-apple"><div class="t">App Store <small>(essai : rien n’est payé)</small></div><div class="l"><span>Loginail · Abonnement</span><span>49,99 €/mois</span></div><button data-po="apple-ok">S’abonner (Face ID)</button></div>`);
  }
  E.addEventListener("click", async ev => {
    if (!ESSAI) return;
    if (ev.target.closest('[data-a="abo-acheter"]')) { ev.stopImmediatePropagation(); const a = E.querySelector(".po-apple"); if (a) a.classList.add("on"); }
    else if (ev.target.closest('[data-po="apple-ok"]')) { ev.stopImmediatePropagation(); try { localStorage.setItem(PK, "1"); } catch (e) {} S.bloque = false; dit("Bienvenue"); S.user = null; demarre({ user: { id: "demo", email: lis().mail || "demo@loginail.fr" } }); }
  }, true);

  /* ---------- l'Accueil : « Ton site est en ligne » ---------- */
  document.addEventListener("loginail-pret", () => {
    const s = lis(); if (!S.user) return; if (S.site) coursOublie();
    if (S.poMisEnLigne && S.site && S.site.slug) { S.poMisEnLigne = false; oublie(); S.poFete = lienDuSite(S.site); S.onglet = "acc"; rendu(); return; }
    if (!s.fait) { if (S.site || s.voir) oublie(); return; }
    oublie();
    if (S.site && S.site.slug && S.site.en_ligne !== false) { S.poFete = lienDuSite(S.site); S.onglet = "acc"; rendu(); }
    else rendu();
  });
  document.addEventListener("loginail-pret", reprend);   /* 24/12 : après celui du dessus, qui range la 1re ouverture */
  /* gratuit : son site est fait mais pas en ligne → la carte qui donne envie de payer, en haut de l'Accueil et de Mon site */
  const pret = () => `<div class="po-fete po-pret"><b>Ton site est prêt</b><small>Il est en brouillon : toi seule le vois. Mets-le en ligne pour que tes clientes le voient et réservent.</small><button class="po-part nacre" data-po="abo">Mettre mon site en ligne</button></div>`;
  const enHaut = (h, c) => { const f = document.createElement("div"); f.innerHTML = h; const tt = f.querySelector(".tete") || (f.querySelector("h1") && f.querySelector("h1").parentElement);
    if (tt) tt.insertAdjacentHTML("afterend", c); else f.insertAdjacentHTML("afterbegin", c); return f.innerHTML; };
  const brouillonSeul = () => LIBRE && S.user && S.site && S.site.en_ligne === false && !paye();
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!S.poFete) return brouillonSeul() && !window.LP_PRO ? enHaut(h, pret()) : h;   /* D159 : l’Accueil a déjà « Mon site · Brouillon · Le mettre en ligne › » */
    /* 24/12 (D502, Marie : « j'aime bien […] avec Poster ma story ») : sa story en petit, à la couleur de son look (ta-story.js) ; « Partager mon lien » reste dans Mon site › Partager */
    const c = window.__taStory ? window.__taStory.carte.ligne() : `<div class="po-fete"><button class="po-x" data-po="fete-x" aria-label="Fermer">×</button><b>Ton site est en ligne</b><small>${esc(S.poFete.replace(/^https:\/\//, ""))} · tes clientes peuvent réserver.</small><button class="po-part" data-po="partage">Partager mon lien</button></div>`;
    const f = document.createElement("div"); f.innerHTML = h; const tt = f.querySelector(".tete") || (f.querySelector("h1") && f.querySelector("h1").parentElement);
    if (tt) tt.insertAdjacentHTML("afterend", c); else f.insertAdjacentHTML("afterbegin", c); return f.innerHTML; };
  async function partage() { const u = S.poFete || (S.site && lienDuSite(S.site)); if (!u) return;
    try { if (navigator.share) { await navigator.share({ title: "Mon site", url: u }); S.poFete = ""; rendu(); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(u); dit("Lien copié ✓"); } catch (e) { dit(u); } }

  /* ---------- le style ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .po{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:#FBF6F3;color:#1E1C1B;font:400 15px/1.45 Jost,sans-serif;text-align:left;
  padding:max(56px,calc(env(safe-area-inset-top) + 22px)) 22px calc(22px + env(safe-area-inset-bottom,0px));-webkit-user-select:none;user-select:none}
#E .po::-webkit-scrollbar{display:none}
#E .po>*{flex-shrink:0}
#E .po input{-webkit-user-select:text;user-select:text}
#E .po.entre{animation:poEntre .4s cubic-bezier(.2,.8,.2,1) both}#E .po.entreG{animation:poEntreG .4s cubic-bezier(.2,.8,.2,1) both}
@keyframes poEntre{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
@keyframes poEntreG{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
#E .po h2{font:400 31px/1.08 LoginailTitre,Jost,sans-serif;margin:0;color:#1E1C1B;letter-spacing:0;text-transform:none;border:0;padding:0}
#E .po h2 em{font-style:italic;font-family:LoginailTitre,Jost,sans-serif;font-weight:500;color:#B5475E}
#E .po p{font-size:13.5px;color:#6B625C;line-height:1.45;margin:10px 0 0}
#E .po p b{font-weight:500;color:#1E1C1B}
#E .po-prog{display:flex;gap:5px;flex:1}#E .po-prog i{flex:1;height:4px;border-radius:9px;background:#E6DDD6}#E .po-prog i.on{background:#B5475E}
#E .po>.po-prog{flex:none;margin-bottom:22px}
#E .po-haut{display:flex;align-items:center;gap:14px;margin-bottom:22px}
#E .po-moi{flex:none;border:0;background:none;padding:6px 0;font:400 13px Jost,sans-serif;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .po-bas{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;align-items:center;position:relative}
#E .po-btn{flex:none;position:relative;overflow:hidden;width:100%;max-width:420px;height:54px;border:0;border-radius:99px;background:#2B1D20;color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;transition:opacity .2s,transform .12s;-webkit-tap-highlight-color:transparent}
#E .po-btn:active{transform:scale(.97)}#E .po-btn:disabled{opacity:.3}
#E .po-btn.nacre{background:linear-gradient(110deg,#E79BB8,#C7A2E3 30%,#F6C6D6 55%,#EDB59F 78%,#D894C4);background-size:260% 100%;animation:poNacre 4.5s ease-in-out infinite alternate;color:#fff;letter-spacing:.01em;text-shadow:0 1px 3px rgba(120,40,80,.35);box-shadow:0 12px 26px -12px rgba(190,80,140,.8),inset 0 1px 0 rgba(255,255,255,.5)}
#E .po-btn.nacre::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);animation:poBrille 3.2s ease-in-out infinite}
@keyframes poNacre{to{background-position:100% 0}}
@keyframes poBrille{0%,55%{left:-50%}100%{left:120%}}
#E .po-lien{border:0;background:none;font:400 13px Jost,sans-serif;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-top:12px;padding:4px 8px}
#E .po-legal{margin-top:12px;font-size:11.5px;line-height:1.45;color:#8A817A;text-align:center}#E .po-legal a{text-decoration:underline;cursor:pointer}
#E .po-pai{position:absolute;left:50%;top:45px;pointer-events:none;z-index:5;font-size:24px;line-height:1;text-shadow:0 0 8px rgba(255,255,255,.9),0 0 3px rgba(224,80,127,.5)}
/* 0 · Bienvenue */
#E .po-bienv{background:radial-gradient(120% 55% at 50% 0%,#EFE4EC 0%,#F6EEF1 40%,#FBF6F3 72%);overflow:hidden}
#E .po-logo{display:flex;align-items:center;gap:8px;font-size:11px;letter-spacing:.32em;color:#2B1D20}
#E .po-logo i{width:30px;height:16px;border-radius:99px;background:#1E1C1B;position:relative}#E .po-logo i::after{content:"";position:absolute;right:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff}
#E .po-titre{margin-top:16px}
#E .po-k{display:block;font:500 10.5px Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#B5475E}
#E .po-bienv h2{font:500 37px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;margin:6px 0 0;white-space:nowrap;background:linear-gradient(100deg,#C9A3B8 0%,#B5475E 30%,#D9A9C6 48%,#9C7BB0 66%,#C97A97 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:poNacre 6s ease-in-out infinite alternate}
#E .po-bienv h2 em{font-style:italic;font-weight:500;color:transparent;-webkit-text-fill-color:transparent}
#E .po-sous{font:500 12.5px/1.45 Jost,sans-serif!important;color:#4F4643!important;margin:10px 0 0!important;white-space:nowrap;letter-spacing:.01em}
#E .po-sous span,#E .po-sous i{display:inline-block;opacity:0;transform:translateY(6px);animation:poUn .5s cubic-bezier(.2,.8,.2,1) forwards}
#E .po-sous i{font-style:normal;color:#C9A3B8;margin:0 6px}
#E .po-sous>:nth-child(1){animation-delay:.3s}#E .po-sous>:nth-child(2){animation-delay:.75s}#E .po-sous>:nth-child(3){animation-delay:.9s}#E .po-sous>:nth-child(4){animation-delay:1.35s}#E .po-sous>:nth-child(5){animation-delay:1.5s}
@keyframes poUn{to{opacity:1;transform:none}}
#E .po-scene{flex:1 1 auto!important;min-height:200px;display:flex;align-items:center;justify-content:center;margin-top:14px}
#E .po-aa{position:relative}
#E .po-mt{position:relative;z-index:2;width:168px;height:364px;border-radius:32px;background:#111;padding:5px;box-shadow:0 30px 46px -20px rgba(70,40,60,.55),0 0 0 1px rgba(255,255,255,.06) inset;cursor:pointer}
#E .po-mt.bam{animation:poBam .5s cubic-bezier(.2,1.6,.4,1) 1}
@keyframes poBam{0%{transform:scale(.92)}45%{transform:scale(1.07)}100%{transform:scale(1)}}
#E .po-di{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:30%;height:15px;border-radius:10px;background:#111;z-index:9}
#E .po-ec{position:relative;width:100%;height:100%;border-radius:27px;overflow:hidden;background:#EDE3E8}
#E .po-site{position:absolute;left:0;top:0;width:390px;height:874px;transform-origin:0 0;transform:scale(var(--k,.405))}
#E .po-ap{position:absolute;inset:0;width:100%;height:100%;display:block}
#E .po-c{position:absolute;opacity:0;pointer-events:none}#E .po-c img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3))}
#E .po-eclat{position:absolute;width:0;height:0;z-index:20;pointer-events:none}
#E .po-eclat i{position:absolute;left:0;top:0;font:normal 16px serif;color:#fff;text-shadow:0 0 8px #F7B6D2;animation:poEclat .6s ease-out forwards}
@keyframes poEclat{0%{transform:rotate(var(--a)) translate(0) scale(.4);opacity:1}100%{transform:rotate(var(--a)) translate(46px) scale(1);opacity:0}}
#E .po-av{position:absolute;inset:0;width:100%;height:100%;z-index:3;display:block}
#E .po-flash{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 45%,#fff 0,#fff 35%,rgba(255,232,242,.9) 60%,rgba(247,182,210,0) 85%)}
#E .po-flash.on{animation:poFlash .55s ease-out 1}
@keyframes poFlash{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
#E .po-onde{position:absolute;inset:0;z-index:1;border-radius:32px;pointer-events:none;border:2px solid rgba(247,182,210,.9);opacity:0}
#E .po-onde.on{animation:poOnde .7s ease-out 1}
@keyframes poOnde{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.35)}}
#E .po-reflet{position:absolute;inset:-20%;z-index:6;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,0) 44%,rgba(255,255,255,.75) 50%,rgba(255,240,248,0) 56%,transparent 60%);transform:translateX(-120%)}
#E .po-reflet.on{animation:poReflet 1.1s cubic-bezier(.3,.6,.3,1) 1}
@keyframes poReflet{to{transform:translateX(120%)}}
#E .po-flt{position:absolute;z-index:3;filter:drop-shadow(0 8px 10px rgba(60,30,50,.28));opacity:0;scale:.4;transition:opacity .5s ease,scale .5s cubic-bezier(.2,1.4,.4,1);animation:poFlotte 4.2s ease-in-out infinite}
#E .po-aa.crea .po-flt{opacity:1;scale:1}
@keyframes poFlotte{0%,100%{translate:0 0;rotate:-8deg}50%{translate:0 -10px;rotate:7deg}}
#E .po-bienv .po-bas{padding-top:14px}
/* 1 · Colle ton lien */
#E .po-champ{display:flex;align-items:center;gap:8px;height:54px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;padding:0 14px;margin-top:20px;transition:box-shadow .2s}
#E .po-champ:focus-within{box-shadow:0 0 0 2px #B5475E}
#E .po-champ input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;padding:0;margin:0;font:400 16px Jost,sans-serif!important;color:#1E1C1B}
#E .po-champ input::placeholder{color:#A49890}
#E .po-coller{display:block;width:100%;height:46px;margin-top:10px;border:0;border-radius:14px;background:#F5E6E4;color:#7A1F33;font:500 14px Jost,sans-serif;cursor:pointer}
#E .po-coller:active{transform:scale(.98)}
#E .po-err{min-height:0;font-size:13px;color:#A03A4A;line-height:1.4;margin-top:8px}#E .po-err:empty{margin:0}
#E .po-msg{font-size:14px;text-align:left;padding:0 4px;margin-top:8px}#E .po-msg b{font-weight:600}
#E .po-corr{border:0;background:none;padding:12px 8px;margin:-12px 0 -12px 0;font:600 14px Jost,sans-serif;color:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
html #E .po-saisie.faux,html #E .po-f .po-saisie.faux{box-shadow:0 0 0 2px #C9505F,0 8px 20px -16px rgba(160,58,74,.45)!important}
#E .po-saisie.tremble{animation:poTremble .32s cubic-bezier(.36,.07,.19,.97)}
@keyframes poTremble{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}
#E .po-ou5{font-size:12px;color:#8A817A;margin-top:16px}
#E .po-grille{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
#E .po-grille button{display:flex;align-items:center;justify-content:center;border:0;background:#fff;border-radius:99px;padding:9px 4px;font:400 13px Jost,sans-serif;color:#1E1C1B;white-space:nowrap;box-shadow:0 0 0 1px #E6DDD6;cursor:pointer;transition:background .15s,color .15s}
#E .po-grille button.on{background:#2B1D20;color:#fff;box-shadow:none}
#E .po-aide{margin-top:10px;font-size:12.5px;color:#4F4643;line-height:1.45;background:#fff;border-radius:14px;padding:0 12px;max-height:0;overflow:hidden;transition:max-height .3s,padding .3s}
#E .po-aide.on{max-height:120px;padding:10px 12px}
/* 2 · On prépare ton site : la vraie création, en plein écran */
#E .po-prep{padding:0;background:#FBF6F3;overflow:hidden}
#E .po-pont{position:absolute;inset:0}#E .po-pont iframe{width:100%;height:100%;border:0;display:block;background:#FBF6F3}
/* 3 · 4 · le compte */
#E .po-saisie{display:block;width:100%;height:54px;border-radius:16px;border:0;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;padding:0 16px;margin-top:20px;font:400 16px Jost,sans-serif!important;color:#1E1C1B;outline:0}
#E .po-saisie:focus{box-shadow:0 0 0 2px #B5475E}
#E .po-chiffres{display:block;width:100%;max-width:300px;height:62px;margin:22px auto 0;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;text-align:center;font:500 28px Jost,sans-serif!important;letter-spacing:.42em;padding:0 0 0 .42em;color:#1E1C1B;outline:0}
#E .po-chiffres:focus{box-shadow:0 0 0 2px #B5475E}#E .po-chiffres::placeholder{color:#D9D0CA}
#E .po-petit{font-size:12px;color:#8A817A;text-align:center;margin-top:12px;line-height:1.7}
#E .po-petit button{border:0;background:none;padding:0;font:inherit;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
/* 5 · Mets ton site en ligne (abonnement Apple) et « Plus tard » */
#E .po-prix{margin-top:18px;background:#fff;border-radius:20px;padding:16px;text-align:center}
#E .po-prix b{display:block;font:500 34px/1.1 LoginailTitre,Jost,sans-serif;color:#B5475E}#E .po-prix span{font-size:13px;color:#4F4643}
#E .po-inclus{margin-top:12px;font-size:13.5px;color:#4F4643;line-height:1.8}#E .po-inclus i{font-style:normal;color:#B5475E;margin-right:6px}
#E .po-tard{text-align:left}#E .po-tard h2{margin-top:26px}
#E .po-apple{position:absolute;left:0;right:0;bottom:0;z-index:30;background:#F2F2F7;border-radius:16px 16px 0 0;padding:16px 18px calc(24px + env(safe-area-inset-bottom,0px));transform:translateY(105%);transition:transform .35s cubic-bezier(.2,.8,.2,1);font-family:-apple-system,Helvetica,sans-serif;box-shadow:0 -10px 30px -10px rgba(0,0,0,.3)}
#E .po-apple:not(.on){visibility:hidden;pointer-events:none}#E .po-apple.on{transform:none}#E .po-apple .t{font-weight:600;font-size:15px}#E .po-apple .t small{font-weight:400;color:#8A817A;font-size:12px}
#E .po-apple .l{display:flex;justify-content:space-between;font-size:13px;padding:8px 0;border-bottom:1px solid #DDD}
#E .po-apple button{width:100%;height:48px;margin-top:14px;border:0;border-radius:12px;background:#0A84FF;color:#fff;font-size:15px;font-weight:600}
/* « Nouvelle sur Loginail ? » sur la page de connexion (téléphone) */
#E .po-neuve{margin-top:26px;border-radius:18px;background:#fff;padding:14px 16px;font-size:13.5px;line-height:1.5;text-align:left}
#E .po-neuve b{font-weight:500}#E .po-neuve button{display:block;margin-top:8px;padding:0;border:0;background:none;font:inherit;font-weight:500;text-decoration:underline;text-underline-offset:3px;color:inherit;cursor:pointer}
/* 6 · l'Accueil : « Ton site est en ligne » */
#E .po-fete{position:relative;margin:14px 0 6px;border-radius:22px;padding:18px 18px 16px;background:linear-gradient(155deg,#2B1D20,#5A2A36 60%,#8E3A52);color:#fff;box-shadow:0 22px 40px -24px rgba(43,29,32,.9);animation:poEntre .45s cubic-bezier(.2,.8,.2,1) both}
#E .po-fete b{display:block;font:400 25px/1.1 LoginailTitre,Jost,sans-serif;color:#fff;padding-right:30px}
#E .po-fete small{display:block;font-size:12.5px;opacity:.85;margin-top:6px;line-height:1.4;word-break:break-word}
#E .po-part{margin-top:12px;border:0;border-radius:99px;background:#fff;color:#2B1D20;font:500 13.5px Jost,sans-serif;padding:10px 16px;cursor:pointer}
#E .po-part.nacre{background:linear-gradient(110deg,#E79BB8,#C7A2E3 40%,#F6C6D6 70%,#D894C4);color:#fff;text-shadow:0 1px 3px rgba(120,40,80,.35)}#E .po-pret small{opacity:.9}
#E .po-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;line-height:30px;padding:0;cursor:pointer}
/* le compte (27/11, maquette compte.html?v=b + compte-choix.html : B · Photo en haut) */
#E .po-b{padding:0;background:#FBF6F3}
#E .po-photo{position:relative;flex:none;height:150px;background:#E9DCDF url(${IMG}pose.webp) center 28%/cover;overflow:hidden}
#E .po-photo.grand{height:min(430px,48%)}
#E .po-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(30,20,25,.15),rgba(30,20,25,0) 40%,rgba(251,246,243,0) 70%,rgba(251,246,243,.9))}
#E .po-photo img{position:absolute;z-index:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.25));animation:poFl2 5s ease-in-out infinite}
@keyframes poFl2{0%,100%{translate:0 0;rotate:-8deg}50%{translate:0 -8px;rotate:7deg}}
#E .po-logo.blanc{position:absolute;left:22px;top:max(60px,calc(env(safe-area-inset-top) + 18px));z-index:2;color:#fff}#E .po-logo.blanc i{background:#fff}#E .po-logo.blanc i::after{background:#1E1C1B}
#E .po-f{flex:1 0 auto;margin-top:-34px;position:relative;z-index:3;background:#FBF6F3;border-radius:30px 30px 0 0;padding:26px 26px calc(26px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;box-shadow:0 -10px 30px -18px rgba(60,30,45,.4)}
#E .po-f>*{flex-shrink:0}
#E .po-k{display:block;font:500 10.5px Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#B5475E}
#E .po .po-n{font:500 36px/1.02 LoginailTitre,Jost,sans-serif;margin:8px 0 0;letter-spacing:-.01em;background:linear-gradient(100deg,#C9A3B8 0%,#B5475E 30%,#D9A9C6 48%,#9C7BB0 66%,#C97A97 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:poNacre 6s ease-in-out infinite alternate}
#E .po .po-n em{font-style:italic;font-family:LoginailTitre,Jost,sans-serif;font-weight:500;color:transparent;-webkit-text-fill-color:transparent}
#E .po-f p{font-size:14px;color:#5F5751}
#E .po-tete{display:flex;align-items:center;gap:12px;margin:0 0 20px;min-height:38px}
#E .po-retour{flex:none;width:38px;height:38px;border-radius:50%;border:0;background:#fff;font-size:22px;line-height:36px;color:#2B1D20;box-shadow:0 1px 6px rgba(0,0,0,.08);cursor:pointer;padding:0}
#E .po-prog3{flex:1;display:flex;gap:5px}#E .po-prog3 i{flex:1;height:4px;border-radius:9px;background:#EADFD9}#E .po-prog3 i.on{background:linear-gradient(90deg,#E79BB8,#C7A2E3)}
#E .po-btn.blanc{background:#fff;color:#2B1D20;box-shadow:0 0 0 1.5px #EADFD9;margin-top:12px}
#E .po-btn.apple{display:flex;align-items:center;justify-content:center;gap:8px;background:#1E1C1B;margin-top:20px}#E .po-btn.apple svg{width:17px;height:17px;margin-top:-3px}
#E .po-ou{display:flex;align-items:center;gap:10px;font-size:12px;color:#A49890;margin:18px 0 0}#E .po-ou::before,#E .po-ou::after{content:"";flex:1;height:1px;background:#EADFD9}
#E .po-f .po-saisie{border-radius:18px;height:56px;margin-top:22px;box-shadow:0 0 0 1.5px #EADFD9,0 8px 20px -16px rgba(120,60,90,.5)}
#E .po-f .po-saisie:focus{box-shadow:0 0 0 2px #D9A9C6,0 8px 20px -14px rgba(190,80,140,.5)}
#E .po-f .po-saisie+.po-btn{margin-top:12px}
#E .po-f .po-btn{max-width:none;height:56px}
#E .po-choix .po-bas .po-btn+.po-btn{margin-top:12px}
#E .po-choix .po-bas{padding-top:18px}
#E .po-legal{margin:14px 0 0!important;font-size:11.5px!important;color:#8A817A!important;text-align:center;line-height:1.45}#E .po-legal a{text-decoration:underline;text-underline-offset:2px;cursor:pointer}
#E .po-6{display:flex;gap:8px;margin-top:26px}
#E .po-6 input{flex:1;min-width:0;height:62px;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #EADFD9;text-align:center;font:500 26px LoginailTitre,Jost,sans-serif!important;color:#2B1D20;outline:none;padding:0;transition:box-shadow .2s,transform .2s;-webkit-user-select:text;user-select:text}
#E .po-6 input:focus{box-shadow:0 0 0 2px #D9A9C6}#E .po-6 input.plein{box-shadow:0 0 0 2px #E79BB8;background:#FFF8FA}
#E .po-6.ok input{animation:poOkC .5s cubic-bezier(.3,1.6,.5,1) both}#E .po-6.ok input:nth-child(2){animation-delay:.04s}#E .po-6.ok input:nth-child(3){animation-delay:.08s}#E .po-6.ok input:nth-child(4){animation-delay:.12s}#E .po-6.ok input:nth-child(5){animation-delay:.16s}#E .po-6.ok input:nth-child(6){animation-delay:.2s}
@keyframes poOkC{40%{transform:translateY(-6px) scale(1.06)}}
#E .po-inconnue{margin-top:14px;padding:14px 16px;border-radius:18px;background:#fff;box-shadow:0 0 0 1.5px #F0D9E2;font-size:14px;line-height:1.45;color:#4F4643;animation:poEntre .35s cubic-bezier(.2,.8,.2,1) both}#E .po-inconnue b{font-weight:500;color:#2B1D20}#E .po-inconnue .po-btn{margin-top:12px;height:50px}
#E .po-spam{margin-top:16px!important;font-size:12.5px!important;color:#8A817A!important;text-align:center}
#E .po-spam button{border:0;background:none;padding:0;font:inherit;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
/* « Enchantée, Marie » : sur une seule ligne (Marie, 27/11) */
#E .po-fin{justify-content:center;align-items:center;text-align:center;padding-left:24px;padding-right:24px}
#E .po-eto{font-size:30px;color:#D9A9C6;animation:poTourne 6s linear infinite;display:inline-block}@keyframes poTourne{to{rotate:360deg}}
#E .po-fin .po-k{margin-top:14px}
#E .po .po-une{display:block;width:100%;font-size:44px;white-space:nowrap;margin-top:10px;line-height:1.1;padding-bottom:4px}
#E .po-fin p{max-width:320px}
#E .po-lienT .po-tete{margin-bottom:14px}#E .po-lienT{padding-top:max(64px,calc(env(safe-area-inset-top) + 28px))}#E .po-bas .po-tard2{margin-top:2px}#E .po-lienT .po-n{font-size:40px}
@media (max-height:700px){#E .po-b .po-photo.grand{height:40%}#E .po-choix .po-meme{margin-top:8px!important}#E .po-choix .po-bas{padding-top:14px}}
#E .po-aboT h2.po-n{font-size:40px}
#E .po-deux{display:flex;gap:10px;width:100%;margin-top:10px}#E .po-f .po-deux .po-btn,#E .po-deux .po-btn{flex:1;min-width:0;height:48px;margin:0;font-size:14px;padding:0 6px;white-space:nowrap}
#E .po-passe{justify-content:flex-end;margin:-6px 0 6px}#E .po-passer{border:0;background:none;padding:8px 2px;font:500 15px Jost,sans-serif;color:#6B625C;cursor:pointer}
#E .po-cnx{border:0;background:none;padding:4px 2px;font:500 13px Jost,sans-serif;color:#2B1D20;text-decoration:underline;text-underline-offset:3px;cursor:pointer}#E .po-meme{margin:12px 0 0!important;text-align:center;font-size:12.5px!important;color:#8A817A!important}#E .po-fin .po-lien{margin-top:14px}#E .po-frise{margin-top:14px;padding:4px 0 0 2px}#E .po-frise div{position:relative;padding:0 0 12px 26px;font-size:13px;line-height:1.35;color:#4F4643}#E .po-frise div b{display:block;font-weight:500;color:#1E1C1B}#E .po-frise div::before{content:"";position:absolute;left:4px;top:4px;width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#E79BB8,#C7A2E3)}#E .po-frise div:not(:last-child)::after{content:"";position:absolute;left:8.5px;top:16px;bottom:0;width:1.5px;background:#EADFD9}
#E .po-fin .po-btn{margin-top:30px}#E .po-fin .po-btn.blanc{margin-top:12px}
#E .po-pai2{position:absolute;pointer-events:none;font-size:22px;z-index:20}
/* « Mon site » sans site : le BAM dans la vue, au-dessus de la barre du bas */
#E .po-dansvue{padding-bottom:calc(104px + env(safe-area-inset-bottom,0px))}
#E .po-range{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(251,246,243,.94);font:400 17px Jost,sans-serif;color:#1E1C1B}
#E .po-range i{width:34px;height:34px;border-radius:50%;border:3px solid #F3C9D4;border-top-color:#B5475E;animation:poTourne .8s linear infinite}
@media (max-height:620px){#E .po-b .po-photo.grand{height:30%}#E .po-choix .po-f{padding-top:20px}#E .po .po-n{font-size:31px}#E .po-6 input{height:54px}}
@media (max-height:700px){#E .po-photo.grand{height:44%}#E .po-titre{margin-top:10px}#E .po-bienv h2{font-size:33px}#E .po h2{font-size:28px}#E .po-scene{margin-top:8px}#E .po>.po-prog,#E .po-haut{margin-bottom:16px}}
@media (max-width:360px){#E .po-bienv h2{font-size:31px}#E .po-sous{font-size:11px!important}#E .po-sous i{margin:0 3px}#E .po-grille button{font-size:12px}}
@media (prefers-reduced-motion:reduce){#E .po.entre,#E .po.entreG,#E .po-sous span,#E .po-sous i,#E .po-flt,#E .po-btn.nacre,#E .po-btn.nacre::after,#E .po-bienv h2{animation:none!important}#E .po-sous span,#E .po-sous i{opacity:1;transform:none}}
/* 28/11 (Marie : « remets comme avant » … « ça c'était bien ») : l'écran d'avant, avec le bas gardé de la proposition :
   la cerise disco tombe et se pose sur « Continuer avec Apple », « Continuer avec un e-mail » en rose pâle, « Déjà inscrite ? Me connecter » */
#E .po-mapple{position:relative;width:100%;max-width:420px}#E .po-mapple .po-btn.apple{margin-top:0;width:100%}
#E .po-choix .po-f .po-mapple .po-btn{max-width:none}
#E .po-btn.po-mmail{margin-top:12px;background:#F3E3E6;color:#2B1D20;box-shadow:none}
#E .po-choix .po-legal{margin-top:12px}
#E .po-mdeja{margin:8px 0 0!important;font-size:13.5px!important;color:#5F5751!important}#E .po-mdeja .po-cnx{font-weight:500;font-size:13.5px;text-decoration:none;color:#1E1C1B}
#E .po-mcerise{position:absolute;z-index:4;right:30px;bottom:calc(100% - 10px);width:50px;pointer-events:none;filter:drop-shadow(0 8px 8px rgba(90,20,45,.3));opacity:0;
  animation:poCerise 1.5s .9s forwards,poCeriseB 4.5s ease-in-out 2.4s infinite;transform-origin:50% 90%}
@keyframes poCerise{0%{opacity:1;transform:translate(-40px,-330px) rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,.85,.35)}
  48%{opacity:1;transform:translate(-14px,0) rotate(6deg);animation-timing-function:cubic-bezier(.2,.7,.4,1)}
  64%{transform:translate(-8px,-26px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,.85,.35)}
  78%{transform:translate(-3px,0) rotate(10deg);animation-timing-function:cubic-bezier(.2,.7,.4,1)}
  88%{transform:translate(-1px,-6px) rotate(-4deg)}100%{opacity:1;transform:none}}
@keyframes poCeriseB{0%,100%{rotate:0deg}50%{rotate:-6deg}}
@media (max-height:620px){#E .po-mcerise{width:42px}#E .po-choix .po-mapple .po-btn,#E .po-choix .po-mmail{height:48px}#E .po-btn.po-mmail{margin-top:8px}}
@media (prefers-reduced-motion:reduce){#E .po-mcerise{animation:none;opacity:1}}
/* ?e1 : LOGINAIL au milieu + « L'appli pensée pour les prothésistes ongulaires » + ce qu'il y a dedans */
#E .po-e1{display:flex;flex-direction:column;align-items:center;text-align:center}
#E .po-marq{display:flex;align-items:center;gap:10px;font:500 17px Jost,sans-serif;letter-spacing:.38em;padding-left:.38em;color:#1E1C1B}
#E .po-marq i{width:34px;height:18px;border-radius:99px;background:#1E1C1B;position:relative;flex:none}#E .po-marq i::after{content:"";position:absolute;right:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#FBF6F3}
#E .po-photo .po-marq.blanc{position:absolute;z-index:2;left:0;right:0;bottom:54px;justify-content:center;color:#fff;font-size:19px;text-shadow:0 2px 12px rgba(0,0,0,.35)}#E .po-photo .po-marq.blanc i{background:#fff}#E .po-photo .po-marq.blanc i::after{background:#1E1C1B}
#E .po-e1 .po-n{text-align:center;font-size:30px;margin-top:12px}#E .po-e1>.po-n:first-child{margin-top:2px}
#E .po-puces{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:14px}#E .po-puces span{background:#fff;border-radius:99px;padding:5px 12px;font-size:12.5px;color:#4F4643;box-shadow:0 0 0 1px #EADFD9}
#E .po-e1 .po-ligne{margin-top:12px!important;font-size:13.5px!important;color:#5F5751!important;letter-spacing:.01em}#E .po-ligne i{font-style:normal;color:#C9A3B8;margin:0 5px}
#E .po-icos{display:flex;justify-content:center;gap:22px;margin-top:14px}#E .po-icos span{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:12px;color:#4F4643}
#E .po-icos svg{width:42px;height:42px;padding:10px;border-radius:50%;background:#F5E6E4;fill:none;stroke:#B5475E;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;box-sizing:border-box}
@media (max-height:700px){#E .po-e1 .po-n{font-size:27px}#E .po-icos{margin-top:10px}#E .po-icos svg{width:36px;height:36px;padding:8px}}
/* les écrans suivants (e-mail, code…) : titres en Literata italique (D149) */
#E.ouv-m .po .po-n,#E.ouv-m .po .po-n em,#E.ouv-m .po-bienv h2,#E.ouv-m .po-bienv h2 em{font:italic 800 30px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;background:none;animation:none;color:#1E1C1B;-webkit-text-fill-color:#1E1C1B}
#E.ouv-m .po .po-n em,#E.ouv-m .po-bienv h2 em{color:#B03562;-webkit-text-fill-color:#B03562}
/* écran 1 par défaut : « Ton agenda. » (le dernier mot change) */
#E .po-photo.po-motc{background:radial-gradient(100% 80% at 50% 40%,#FFF6F9 0%,#FBE3EC 55%,#F3CEDC 100%)}#E .po-photo.po-motc::after{display:none}
#E .po-mc{position:absolute;inset:0 0 34px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#E .po-mct{font:italic 800 46px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:#1E1C1B}
#E .po-mcb{display:block;position:relative;overflow:hidden;width:100%;height:2.3em}#E .po-mcb i{font-style:italic;color:#1E1C1B}
#E .po-mcb span{position:absolute;left:0;right:0;color:#B03562;opacity:0;transform:translateY(100%);transition:transform .55s cubic-bezier(.5,0,.2,1),opacity .55s}
#E .po-mcb span.on{opacity:1;transform:none}#E .po-mcb span.sort{opacity:0;transform:translateY(-100%)}
#E .po-mcp{display:flex;gap:6px;margin-top:14px}#E .po-mcp i{width:6px;height:6px;border-radius:50%;background:#E8C3D1}#E .po-mcp i.on{background:#B03562}
@media (max-height:700px){#E .po-mct{font-size:40px}}@media (max-height:620px){#E .po-mct{font-size:32px}#E .po-mcp{margin-top:8px}}
/* ?e1=d : la vitrine de l'appli (3 téléphones, celui du milieu change d'écran) + LOGINAIL écrit + phrase en Literata italique (D149) */
#E .po-b .po-photo.po-vitrine.grand{height:min(390px,46%)}#E .po-photo.po-vitrine{background:radial-gradient(90% 80% at 50% 45%,#FFF6F9 0%,#FBE3EC 55%,#F3CEDC 100%);overflow:hidden}
#E .po-photo.po-vitrine::after{background:linear-gradient(180deg,rgba(251,246,243,0) 70%,rgba(251,246,243,.9))}
#E .po-vt{position:absolute;bottom:-60px;left:50%;border-radius:24px;padding:4px;background:#1E1C1B;box-shadow:0 24px 40px -18px rgba(80,20,45,.5);overflow:hidden}
#E .po-vt img{position:static;display:block;width:100%;border-radius:20px;animation:none;filter:none;rotate:none}
#E .po-vt.m{width:44%;margin-left:-22%;top:12%;bottom:auto;z-index:2;animation:poVt 6s ease-in-out infinite}
#E .po-vt.m img{position:absolute;left:4px;top:4px;width:calc(100% - 8px);opacity:0;transition:opacity .7s}#E .po-vt.m img.on{opacity:1}#E .po-vt.m img:first-child{position:relative;left:0;top:0;width:100%}
#E .po-vt.g,#E .po-vt.d{width:34%;top:24%;bottom:auto;z-index:1;opacity:.95}
#E .po-vt.g{margin-left:-46%;rotate:-9deg;animation:poVtg 7s ease-in-out infinite}#E .po-vt.d{margin-left:12%;rotate:9deg;animation:poVtd 7.5s ease-in-out infinite}
@keyframes poVt{0%,100%{translate:0 0}50%{translate:0 -8px}}@keyframes poVtg{0%,100%{translate:0 0;rotate:-9deg}50%{translate:0 -10px;rotate:-7deg}}@keyframes poVtd{0%,100%{translate:0 0;rotate:9deg}50%{translate:0 -10px;rotate:7deg}}
#E .po-e1 .po-icos{margin-top:12px}#E .po-mot{font:500 16px Jost,sans-serif;letter-spacing:.42em;padding-left:.42em;color:#1E1C1B}
#E .po .po-n.po-gl,#E .po .po-n.po-gl em{font:italic 800 28px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;background:none;animation:none;-webkit-text-fill-color:currentColor;color:#1E1C1B;font-style:italic}
#E .po .po-n.po-gl em{color:#B03562;-webkit-text-fill-color:#B03562}
@media (max-height:700px){#E .po .po-n.po-gl,#E .po .po-n.po-gl em{font-size:26px}#E .po-b .po-photo.po-vitrine.grand{height:40%}}
@media (max-height:620px){#E .po .po-n.po-gl,#E .po .po-n.po-gl em{font-size:23px}#E .po-b .po-photo.po-vitrine.grand{height:30%}}
@media (max-height:620px){#E .po-e1 .po-n{font-size:24px;margin-top:8px}#E .po-puces,#E .po-icos{margin-top:8px}#E .po-icos span{font-size:11px}}
/* 29/11 ?e1=mur : le mur de photos (avis de la table), pas de carte, tout centré */
#E .po-photo.po-mur{background:#FBF6F3;display:flex;gap:8px;padding:0 10px}#E .po-b .po-photo.po-mur.grand{height:min(400px,46%)}
#E .po-photo.po-mur::after{background:linear-gradient(180deg,rgba(251,246,243,0) 70%,#FBF6F3 100%)}
#E .po-murc{flex:1;min-width:0;overflow:hidden}#E .po-murc>div{display:flex;flex-direction:column;gap:8px;animation:poMur 48s linear infinite}
#E .po-murc.inv>div{animation-direction:reverse;margin-top:-60px}
#E .po-photo.po-mur img{position:static;display:block;width:100%;aspect-ratio:300/390;object-fit:cover;border-radius:16px;filter:none;animation:none}
@keyframes poMur{to{transform:translateY(calc(-50% - 4px))}}
#E.ouv-mur .po-choix .po-f{margin-top:0;border-radius:0;box-shadow:none;padding-top:14px}
#E .po-murm{display:flex;align-items:center;gap:10px}#E .po-murm img{width:34px;height:auto;margin-left:-.42em;filter:drop-shadow(0 4px 5px rgba(90,20,45,.25))}
#E .po-gratuit{margin:12px 0 0!important;text-align:center;font:500 13px Jost,sans-serif!important;color:#B03562!important;letter-spacing:.02em}
@media (max-height:700px){#E .po-b .po-photo.po-mur.grand{height:33%}#E .po-gratuit{margin-top:8px!important}}
@media (max-height:620px){#E .po-b .po-photo.po-mur.grand{height:28%}#E .po-murm img{width:28px}}
@media (prefers-reduced-motion:reduce){#E .po-murc>div{animation:none}}
/* 29/11 ?e1=notif / ?e1=site : un haut qui parle aux pros */
#E .po-photo.po-notif,#E .po-photo.po-psite{background:radial-gradient(100% 80% at 50% 40%,#FFF6F9 0%,#FBE3EC 60%,#F6D6E2 100%);display:flex;align-items:center;justify-content:center}
#E .po-photo.po-notif::after,#E .po-photo.po-psite::after{background:linear-gradient(180deg,rgba(251,246,243,0) 78%,#FBF6F3 100%)}
#E .po-b .po-photo.po-notif.grand,#E .po-b .po-photo.po-psite.grand{height:min(400px,46%)}
#E .po-nl{width:calc(100% - 40px);max-width:350px;display:flex;flex-direction:column;gap:10px;margin-top:20px}
#E .po-nt{display:flex;align-items:center;gap:11px;padding:11px 13px;border-radius:20px;background:rgba(255,255,255,.82);box-shadow:0 10px 24px -14px rgba(90,30,55,.45);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);animation:poNt .55s cubic-bezier(.2,.9,.3,1.15) both;transition:opacity .45s,transform .45s}
#E .po-nt.part{opacity:0;transform:scale(.94)}
#E .po-nt:nth-child(2){opacity:.9}#E .po-nt:nth-child(3){opacity:.65}
@keyframes poNt{from{opacity:0;transform:translateY(-26px) scale(.96)}}
#E .po-ni{flex:none;width:38px;height:38px;border-radius:10px;background:#1E1C1B;display:flex;align-items:center;justify-content:center}#E .po-ni img{position:static;width:27px;filter:none;animation:none}
#E .po-nx{flex:1;min-width:0;text-align:left;line-height:1.25}#E .po-nx b{display:block;font:500 14px Jost,sans-serif;color:#1E1C1B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#E .po-nx span{display:block;font:400 13px Jost,sans-serif;color:#5F5751}
#E .po-nt em{flex:none;align-self:flex-start;font:400 11px Jost,sans-serif;color:#8A817B;font-style:normal}
#E .po-photo.po-psite{flex-direction:column;justify-content:flex-start;padding-top:max(50px,calc(env(safe-area-inset-top) + 14px))}
#E .po-spill{order:-1;margin-bottom:12px;padding:7px 14px;border-radius:99px;background:#fff;font:500 12.5px Jost,sans-serif;color:#1E1C1B;box-shadow:0 6px 16px -10px rgba(90,30,55,.5);white-space:nowrap}#E .po-spill b{color:#B03562}
#E .po-stel{width:min(200px,48%);aspect-ratio:390/700;border-radius:28px;padding:5px;background:#1E1C1B;box-shadow:0 26px 40px -20px rgba(80,20,45,.6);overflow:hidden;flex:none}
#E .po-stel img{position:static;display:block;width:100%;border-radius:23px;filter:none;animation:poSite 9s ease-in-out infinite alternate}
@keyframes poSite{0%,15%{transform:translateY(0)}85%,100%{transform:translateY(-18%)}}
@media (max-height:700px){#E .po-b .po-photo.po-notif.grand,#E .po-b .po-photo.po-psite.grand{height:33%}#E .po-nl{margin-top:0}#E .po-nt:nth-child(3){display:none}#E .po-stel{width:min(150px,40%)}#E .po-photo.po-psite{padding-top:16px}}
@media (max-height:620px){#E .po-b .po-photo.po-notif.grand,#E .po-b .po-photo.po-psite.grand{height:28%}#E .po-nt:nth-child(2){display:none}#E .po-stel{width:min(120px,36%)}#E .po-spill{font-size:11px;margin-bottom:8px}}
@media (prefers-reduced-motion:reduce){#E .po-stel img,#E .po-nt{animation:none}}
#E .po-e1 .po-petit{max-width:310px;line-height:1.45!important;margin:10px auto 0!important;font:400 14px Jost,sans-serif!important;color:#8A817B!important;letter-spacing:.02em}
@media (max-height:620px){#E .po-e1 .po-petit{margin-top:6px!important;font-size:12.5px!important}}
/* 29/11 ?e1=tel3d / ?e1=iso : le téléphone en 3D */
#E .po-photo.po-3d{background:radial-gradient(80% 70% at 50% 45%,#FFF8FA 0%,#FBE4EC 55%,#F2CFDC 100%);overflow:hidden}
#E .po-photo.po-3d::after{background:linear-gradient(180deg,rgba(251,246,243,0) 82%,#FBF6F3 100%);z-index:2}
#E .po-b .po-photo.po-3d.grand{height:min(410px,47%)}
#E .po-scn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;perspective:1000px;-webkit-perspective:1000px}
#E .po-ph{position:relative;height:84%;aspect-ratio:330/715;border-radius:13%/6%;background:#1E1C1B;padding:2.2%;transform-style:preserve-3d;-webkit-transform-style:preserve-3d}
#E .po-phs{width:100%;height:100%;border-radius:11%/5%;overflow:hidden;background:#fff}#E .po-phs img{position:static;display:block;width:100%;filter:none;animation:none}
#E .po-pha{margin-top:6%;transform:rotateX(12deg) rotateY(-26deg) rotateZ(5deg);box-shadow:1px 1px 0 #4a4341,2px 2px 0 #3f3937,3px 3px 0 #35302e,4px 4px 0 #2d2927,5px 5px 0 #262220,26px 34px 40px -8px rgba(90,25,50,.4);animation:po3a 8s ease-in-out infinite alternate}
@keyframes po3a{from{transform:rotateX(12deg) rotateY(-26deg) rotateZ(5deg)}to{transform:rotateX(8deg) rotateY(-14deg) rotateZ(2deg)}}
#E .po-r3{position:absolute;display:flex;flex-direction:column;gap:1px;padding:9px 12px 9px 14px;border-radius:12px;background:#fff;border-left:3px solid #B03562;box-shadow:0 14px 26px -10px rgba(90,25,50,.45);text-align:left;white-space:nowrap}
#E .po-r3 b{font:500 13.5px Jost,sans-serif;color:#1E1C1B}#E .po-r3 span{font:400 11.5px Jost,sans-serif;color:#7A6F69}
#E .po-pop{left:-26%;top:27%;transform:translateZ(70px);animation:poPop .9s .5s cubic-bezier(.2,1.3,.4,1) both}
@keyframes poPop{from{transform:translateZ(0);opacity:0}to{transform:translateZ(70px);opacity:1}}
#E .po-iso{position:relative;height:84%;aspect-ratio:330/715;margin-top:8%;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transform:rotateX(56deg) rotateZ(-36deg)}
#E .po-phb{height:100%;box-shadow:-1px 1px 0 #4a4341,-2px 2px 0 #3f3937,-3px 3px 0 #35302e,-4px 4px 0 #2d2927,-6px 6px 0 #262220,-30px 40px 40px rgba(90,25,50,.35)}
#E .po-iso .po-r3{transform:translateZ(var(--z));animation:poFlot 5s ease-in-out infinite alternate}
#E .po-iso .f1{--z:46px;left:18%;top:16%}#E .po-iso .f2{--z:86px;left:30%;top:46%;animation-delay:-1.6s}#E .po-iso .f3{--z:126px;left:6%;top:70%;animation-delay:-3.2s}
@keyframes poFlot{from{transform:translateZ(var(--z))}to{transform:translateZ(calc(var(--z) + 18px))}}
#E .po-isoc{position:absolute;left:62%;top:4%;width:30%;transform:translateZ(150px) rotateZ(36deg) rotateX(-56deg);transform-origin:50% 100%;filter:drop-shadow(0 10px 10px rgba(90,25,50,.3));animation:none}
@media (max-height:700px){#E .po-b .po-photo.po-3d.grand{height:35%}#E .po-r3{padding:6px 9px 6px 11px}#E .po-r3 b{font-size:12px}#E .po-r3 span{font-size:10.5px}}
@media (max-height:620px){#E .po-b .po-photo.po-3d.grand{height:29%}#E .po-iso .po-r3{padding:4px 7px 4px 8px;border-radius:8px}#E .po-iso .po-r3 b{font-size:9.5px}#E .po-iso .po-r3 span{font-size:8px}}
@media (prefers-reduced-motion:reduce){#E .po-pha,#E .po-pop,#E .po-iso .po-r3{animation:none}}
/* 29/11 (Marie : « améliore encore le design, beau et effet waouh ») : vrai iPhone (titane, île, reflet), halo, ombre au sol ; les rendez-vous SORTENT de l'agenda un par un, puis flottent */
#E .po-halo{position:absolute;left:50%;top:50%;width:120%;aspect-ratio:1;transform:translate(-50%,-46%);background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,236,243,.5) 45%,rgba(255,255,255,0) 72%);pointer-events:none}
#E .po-ph{background:linear-gradient(135deg,#9B8E8A 0%,#3A3432 14%,#1E1C1B 40%,#2B2725 70%,#8C807C 100%);padding:2.4%}
#E .po-phs{position:relative;box-shadow:0 0 0 1.5px #0C0B0B}
#E .po-dyn{position:absolute;left:35%;top:1.6%;width:30%;height:3.3%;border-radius:99px;background:#0C0B0B}
#E .po-glare{position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,0) 38%,rgba(255,255,255,.55) 50%,rgba(255,255,255,0) 62%);background-size:300% 100%;background-position:120% 0;animation:poGlare 1.8s 1.6s ease-in-out both;pointer-events:none}
@keyframes poGlare{to{background-position:-60% 0}}
#E .po-pha{box-shadow:1px 1px 0 #7d726f,2px 2px 0 #5b5250,3px 3px 0 #403937,4px 4px 0 #2d2927,5px 5px 0 #221f1d,30px 40px 46px -10px rgba(110,30,60,.38)}
#E .po-iso{animation:poIsoIn 1.2s cubic-bezier(.2,.9,.25,1) both}
@keyframes poIsoIn{from{transform:rotateX(64deg) rotateZ(-24deg) translateZ(-260px)}to{transform:rotateX(56deg) rotateZ(-36deg)}}
#E .po-phb{box-shadow:-1px 1px 0 #8a7f7c,-2px 2px 0 #6a605d,-3px 3px 0 #4a4341,-4px 4px 0 #35302e,-5px 5px 0 #2a2624,-6px 6px 0 #211e1c}
#E .po-sol{position:absolute;inset:6% -4% -6% 8%;border-radius:18%;background:rgba(120,35,70,.32);filter:blur(22px);transform:translateZ(-2px)}
#E .po-r3{flex-direction:row;align-items:center;gap:9px;padding:8px 12px 8px 8px;border:1px solid rgba(255,255,255,.95);border-radius:16px;background:rgba(255,255,255,.92);box-shadow:0 18px 30px -12px rgba(110,30,60,.5),0 2px 6px rgba(110,30,60,.08)}
#E .po-r3 .po-av{position:relative;left:auto;top:auto;flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#D9658F,#B03562);color:#fff;font:500 13px Jost,sans-serif;font-style:normal}
#E .po-r3t{display:flex;flex-direction:column;line-height:1.2}
#E .po-tag{margin-left:4px;padding:3px 8px;border-radius:99px;background:#FBE3EC;color:#B03562;font:500 10.5px Jost,sans-serif;font-style:normal}
#E .po-iso .po-r3,#E .po-iso .po-gain{opacity:0;transform:translateZ(0);animation:poLeve 1s var(--d) cubic-bezier(.2,1.25,.4,1) forwards,poFlot 5s calc(var(--d) + 1s) ease-in-out infinite alternate}
#E .po-iso .f1{--d:.9s}#E .po-iso .f2{--d:1.25s}#E .po-iso .f3{--d:1.6s}
@keyframes poLeve{from{opacity:0;transform:translateZ(0)}to{opacity:1;transform:translateZ(var(--z))}}
@keyframes poFlot{from{opacity:1;transform:translateZ(var(--z))}to{opacity:1;transform:translateZ(calc(var(--z) + 16px))}}
#E .po-gain{position:absolute;--z:160px;--d:2s;left:8%;top:-16%;display:flex;flex-direction:column;align-items:flex-start;padding:9px 14px;border-radius:16px;background:#1E1C1B;color:#fff;box-shadow:0 20px 34px -12px rgba(40,10,25,.6);white-space:nowrap}
#E .po-gain b{font:italic 800 22px/1 LoginailTitre,Jost,sans-serif}#E .po-gain span{font:400 10.5px Jost,sans-serif;color:#E9D3DC;margin-top:3px}
#E .po-pop{left:-30%;top:26%}
@media (max-height:700px){#E .po-av{width:22px;height:22px;font-size:10px}#E .po-tag{display:none}#E .po-gain b{font-size:17px}#E .po-gain{padding:6px 10px}}
@media (max-height:620px){#E .po-gain{display:none}#E .po-av{display:none}}
@media (prefers-reduced-motion:reduce){#E .po-iso,#E .po-glare{animation:none}#E .po-iso .po-r3,#E .po-iso .po-gain{animation:none;opacity:1;transform:translateZ(var(--z))}}
/* 29/11 ?e1=film (Marie : « le téléphone arrive, il y a des notifs de prise de rdv et de rappel, et après… ») : 1 le téléphone arrive, 2 les notifications sortent de l'écran une par une, 3 elles rentrent dans l'agenda, le rendez-vous et « 420 € » sortent, puis ça recommence */
#E .po-phf{margin-top:7%;transform:rotateX(8deg) rotateY(-16deg) rotateZ(3deg);box-shadow:1px 1px 0 #7d726f,2px 2px 0 #5b5250,3px 3px 0 #403937,4px 4px 0 #2d2927,5px 5px 0 #221f1d,30px 40px 46px -10px rgba(110,30,60,.38);animation:poArrive 1.2s cubic-bezier(.2,.9,.25,1) both}
@keyframes poArrive{from{transform:translateY(120%) rotateX(48deg) rotateY(-30deg) rotateZ(8deg)}to{transform:rotateX(8deg) rotateY(-16deg) rotateZ(3deg)}}
#E .po-lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding-top:16%;background:radial-gradient(120% 70% at 50% 0%,#FFF1F6 0%,#F6C9DA 55%,#E4A2BC 100%);transition:opacity .7s}
#E .po-lock b{font:italic 800 34px/1 LoginailTitre,Jost,sans-serif;color:#fff;text-shadow:0 2px 10px rgba(120,30,60,.25)}#E .po-lock span{font:500 8.5px Jost,sans-serif;color:#fff;margin-top:4px;letter-spacing:.04em}
#E .po-lock img{position:absolute;left:50%;bottom:10%;width:34%;margin-left:-17%;filter:drop-shadow(0 6px 8px rgba(120,30,60,.3));animation:none}
#E .po-phf .po-ag{position:absolute;left:0;top:0;opacity:0;transition:opacity .7s}
#E .po-film.s4 .po-ag{opacity:1}#E .po-film.s4 .po-lock{opacity:0}
#E .po-film .po-fn{position:absolute;left:50%;width:270px;margin-left:-135px!important;margin:0;padding:8px 11px;gap:9px;background:rgba(255,255,255,.96);opacity:0;transform:translateZ(0) translateY(-30px) scale(.9);transition:opacity .45s,transform .6s cubic-bezier(.2,1.3,.4,1);animation:none}
#E .po-fn.n1{top:27%}#E .po-fn.n2{top:44%}#E .po-fn.n3{top:61%}#E .po-fn .po-nx b,#E .po-fn .po-nx span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#E .po-fn .po-nx b{font-size:13px}#E .po-fn .po-nx span{font-size:12px}#E .po-fn .po-ni{width:32px;height:32px;border-radius:9px}#E .po-fn .po-ni img{width:22px}
#E .po-film.s1 .n1,#E .po-film.s2 .n1,#E .po-film.s2 .n2,#E .po-film.s3 .n1,#E .po-film.s3 .n2,#E .po-film.s3 .n3{opacity:1;transform:translateZ(70px)}
#E .po-film.s4 .po-fn{opacity:0;transform:translateZ(0) scale(.4);transition:opacity .5s,transform .6s cubic-bezier(.5,0,.8,.4)}
#E .po-film.s4 .n2{transition-delay:.08s}#E .po-film.s4 .n3{transition-delay:.16s}
#E .po-film .po-pop,#E .po-film .po-gain{animation:none;opacity:0;transform:translateZ(var(--zz)) scale(.6)}#E .po-film .po-pop{--zz:80px}#E .po-film .po-gain{--zz:110px}
#E .po-film .po-pop{left:-26%;top:30%}#E .po-film .po-gain{left:auto;right:-22%;top:62%;--z:0px}
#E .po-film.s4 .po-pop{animation:poSort .7s .7s cubic-bezier(.2,1.4,.4,1) forwards}#E .po-film.s4 .po-gain{animation:poSort .7s 1.2s cubic-bezier(.2,1.4,.4,1) forwards}
@keyframes poSort{from{opacity:0;transform:translateZ(var(--zz)) scale(.6)}to{opacity:1;transform:translateZ(var(--zz)) scale(1)}}
#E .po-fn em{display:none}#E .po-3d .po-phs{transform:translateZ(0)}
#E .po-film .po-fn.n1,#E .po-film .po-fn.n2,#E .po-film .po-fn.n3{display:flex}
@media (max-height:700px){#E .po-film .po-fn{width:232px;margin-left:-116px!important}#E .po-film .po-fn.n3{display:none}#E .po-fn.n1{top:24%}#E .po-fn.n2{top:50%}}
@media (max-height:620px){#E .po-film .po-fn.n2{display:none}#E .po-film .po-fn{width:200px;margin-left:-100px!important}#E .po-lock b{font-size:18px}#E .po-lock span{display:none}}
@media (max-height:700px){#E .po-fn.n3{display:none}#E .po-fn.n2{top:52%}#E .po-fn .po-nx b{font-size:11.5px}#E .po-fn .po-nx span{font-size:10.5px}#E .po-fn{padding:7px 9px;gap:7px}#E .po-fn .po-ni{width:26px;height:26px;border-radius:7px}#E .po-fn .po-ni img{width:18px}#E .po-fn em{display:none}#E .po-lock b{font-size:24px}}
@media (max-height:620px){#E .po-fn.n2{display:none}}
@media (prefers-reduced-motion:reduce){#E .po-phf{animation:none}}
/* 29/11 (Marie : « les rendez-vous qui flottent, sans les 420 €, le téléphone qui flotte et bouge encore, et le site avec des charms… qu'elle se dise : c'est trop bien ») : 2 actes qui tournent — 1 l'agenda, les rendez-vous montent ; 2 ton site, les charms montent */
#E .po-iso{animation:poIsoIn 1.2s cubic-bezier(.2,.9,.25,1) both,poIsoFlot 7s 1.2s ease-in-out infinite alternate}
@keyframes poIsoFlot{0%{transform:rotateX(56deg) rotateZ(-36deg) translateZ(0)}50%{transform:rotateX(52deg) rotateZ(-31deg) translateZ(16px)}100%{transform:rotateX(58deg) rotateZ(-40deg) translateZ(4px)}}
#E .po-iso .po-scr2{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top;opacity:0;transition:opacity .8s}
#E .po-iso.act-b .po-scr2{opacity:1}
#E .po-iso .po-r3{animation:none;opacity:0;transform:translateZ(0) scale(.8);transition:opacity .45s,transform .8s cubic-bezier(.2,1.3,.4,1)}
#E .po-iso.act-a .po-r3{opacity:1;transform:translateZ(var(--z))}
#E .po-iso.act-a .f2{transition-delay:.3s}#E .po-iso.act-a .f3{transition-delay:.6s}
#E .po-ch{position:absolute;width:var(--w);opacity:0;transform:translateZ(0) rotateZ(36deg) rotateX(-56deg) scale(.3);transform-origin:50% 100%;transition:opacity .45s,transform 1s cubic-bezier(.2,1.35,.4,1)}
#E .po-photo .po-ch img{position:static;display:block;width:100%;filter:drop-shadow(0 10px 10px rgba(110,30,60,.3))}
#E .po-iso.act-b .po-ch{opacity:1;transform:translateZ(var(--z)) rotateZ(36deg) rotateX(-56deg) scale(1)}
#E .po-iso.act-b .c2{transition-delay:.2s}#E .po-iso.act-b .c3{transition-delay:.4s}#E .po-iso.act-b .c4{transition-delay:.6s}#E .po-iso.act-b .c5{transition-delay:.8s}
#E .po-ch.c1{--w:40%;--z:60px;left:-14%;top:16%}#E .po-ch.c2{--w:34%;--z:110px;left:70%;top:10%}#E .po-ch.c3{--w:36%;--z:80px;left:-8%;top:58%}#E .po-ch.c4{--w:32%;--z:130px;left:72%;top:52%}#E .po-ch.c5{--w:52%;--z:150px;left:24%;top:30%}
#E .po-act{position:absolute;left:30%;top:96%;padding:7px 14px;border-radius:99px;background:#1E1C1B;color:#fff;font:500 12px Jost,sans-serif;white-space:nowrap;opacity:0;transform:translateX(-50%) translateZ(150px) rotateZ(36deg) rotateX(-56deg) translateY(10px);transition:opacity .4s,transform .7s cubic-bezier(.2,1.3,.4,1)}
#E .po-act b{color:#F3A9C4;font-weight:500}
#E .po-iso.act-a .po-act.aa,#E .po-iso.act-b .po-act.ab{opacity:1;transform:translateX(-50%) translateZ(190px) rotateZ(36deg) rotateX(-56deg)}
@media (max-height:700px){#E .po-act{font-size:10.5px;padding:5px 10px}}
@media (prefers-reduced-motion:reduce){#E .po-iso{animation:none}}
/* 29/11 (Marie : « mets agenda, caisse, site… en ligne ») */
#E .po-e1 .po-petit.po-rang{max-width:none;white-space:nowrap;display:flex;justify-content:center;align-items:center;gap:7px;font:500 13px Jost,sans-serif!important;color:#4F4643!important;letter-spacing:.01em;margin-top:12px!important}#E .po-rang i{font-style:normal;font-size:14px;color:#C98AA4}
@media (max-width:370px){#E .po-e1 .po-petit.po-rang{font-size:11.5px!important;gap:5px}}
/* 29/11 (Marie : « trop d'espace entre Continuer et le reste ») : le téléphone qui flotte prend la place libre, les boutons suivent le texte */
#E.ouv-mur .po-choix .po-photo.po-3d.grand{flex:1 1 auto;height:auto!important;min-height:140px}#E.ouv-mur .po-choix .po-f{flex:0 0 auto}#E.ouv-mur .po-choix .po-bas{margin-top:0;padding-top:26px}
/* 29/11 ?e1=shop (Marie : « essaie un tout autre truc, comme l'appli Shop ») : tout l'écran framboise profond, un mur penché de vrais écrans + charms qui défile en continu, texte blanc */
#E.ouv-shop .po-choix{background:#6E1A3C}
#E .po-photo.po-shop{background:#6E1A3C;overflow:hidden;flex:1 1 auto;height:auto!important;min-height:150px}
#E .po-photo.po-shop::after{background:linear-gradient(180deg,rgba(110,26,60,.55) 0%,rgba(110,26,60,0) 22%,rgba(110,26,60,0) 70%,#6E1A3C 100%);z-index:2}
#E .po-shm{position:absolute;left:50%;top:50%;width:150%;height:170%;display:flex;gap:12px;transform:translate(-50%,-52%) rotate(-12deg)}
#E .po-shc{flex:1;min-width:0;overflow:visible}
#E .po-shc>div{display:flex;flex-direction:column;gap:12px;animation:poShop 38s linear infinite}
#E .po-shc.v2>div{animation-duration:46s;animation-direction:reverse}#E .po-shc.v3>div{animation-duration:42s}#E .po-shc.v4>div{animation-duration:50s;animation-direction:reverse}
@keyframes poShop{from{transform:translateY(0)}to{transform:translateY(calc(-50% - 6px))}}
#E .po-photo .po-sht{position:static;display:block;width:100%;border-radius:20px;filter:none;animation:none;box-shadow:0 16px 30px -14px rgba(20,0,10,.6)}
#E .po-shk{border-radius:20px;aspect-ratio:1;display:flex;align-items:center;justify-content:center;box-shadow:0 16px 30px -14px rgba(20,0,10,.6)}
#E .po-photo .po-shk img{position:static;width:62%;filter:drop-shadow(0 8px 10px rgba(80,10,40,.35));animation:none}
#E .po-shk.k1{background:#FBE3EC}#E .po-shk.k2{background:#F6C9DA}#E .po-shk.k3{background:#FFF4F7}#E .po-shk.k4{background:#E9B7C9}
#E.ouv-shop .po-choix .po-f{flex:0 0 auto;margin-top:0;border-radius:0;box-shadow:none;background:#6E1A3C;padding-top:10px}
#E.ouv-shop .po-mot{color:#fff}#E.ouv-shop .po .po-n,#E.ouv-shop .po .po-n.po-gl{color:#fff!important;-webkit-text-fill-color:#fff!important}
#E.ouv-shop .po .po-n em,#E.ouv-shop .po .po-n.po-gl em{color:#F7B9D0!important;-webkit-text-fill-color:#F7B9D0!important}
#E.ouv-shop .po-e1 .po-petit.po-rang{color:rgba(255,255,255,.82)!important}#E.ouv-shop .po-rang i{color:#F7B9D0}
#E.ouv-shop .po-choix .po-bas{margin-top:0;padding-top:24px}
#E.ouv-shop .po-btn.apple{background:#fff;color:#1E1C1B}#E.ouv-shop .po-btn.apple svg{fill:#1E1C1B}
#E.ouv-shop .po-btn.po-mmail{background:rgba(255,255,255,.12);color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
#E.ouv-shop .po-gratuit{color:#F7B9D0!important}
#E.ouv-shop .po-choix .po-meme,#E.ouv-shop .po-choix .po-meme a,#E.ouv-shop .po-choix .po-legal,#E.ouv-shop .po-choix .po-legal a{color:rgba(255,255,255,.62)!important}
#E.ouv-shop .po-mdeja,#E.ouv-shop .po-mdeja .po-cnx{color:#fff!important}
@media (prefers-reduced-motion:reduce){#E .po-shc>div{animation:none}}
/* 29/11 ?e1=orbite (Marie : « comme Shop : en haut des trucs qui tournent, au milieu la cerise ; on écrit "Tu n'as pas de… ? Ici, tu l'as" ») */
#E .po-photo.po-orb{background:radial-gradient(70% 60% at 50% 50%,#8E2A52 0%,#6E1A3C 70%);overflow:hidden;flex:1 1 auto;height:auto!important;min-height:170px;display:flex;align-items:center;justify-content:center}
#E .po-photo.po-orb::after{display:none}
#E .po-orbz{container-type:size;position:relative;width:min(330px,88vw,92%);aspect-ratio:1;max-height:94%}
#E .po-orbr{position:absolute;inset:0;animation:poOrb 36s linear infinite}
#E .po-orbr.in{inset:22%;animation-duration:28s;animation-direction:reverse}
@keyframes poOrb{to{transform:rotate(360deg)}}
#E .po-orbi{position:absolute;left:50%;top:50%;width:var(--w);height:var(--w);margin:calc(var(--w) / -2) 0 0 calc(var(--w) / -2);transform:rotate(var(--a)) translateY(calc(var(--r) * -1)) rotate(calc(var(--a) * -1))}
#E .po-orbi>*{width:100%;height:100%;animation:poOrb 36s linear infinite reverse}
#E .po-orbr.in .po-orbi>*{animation-duration:28s;animation-direction:normal}
#E .po-photo .po-orbi img{position:static;display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 10px 12px rgba(20,0,10,.45))}
#E .po-photo .po-orbi .po-orbt{display:block;border-radius:22%;overflow:hidden;box-shadow:0 12px 22px -8px rgba(20,0,10,.6);background:#fff}
#E .po-photo .po-orbt img{object-fit:cover;object-position:top;filter:none;animation:none}
#E .po-orbc{position:absolute;left:50%;top:50%;width:34%;margin:-19% 0 0 -17%;filter:drop-shadow(0 18px 24px rgba(20,0,10,.5));animation:poOrbC 4s ease-in-out infinite alternate;transform-origin:50% 0}
#E .po-photo .po-orbc{position:absolute}
@keyframes poOrbC{from{transform:rotate(-5deg) translateY(0)}to{transform:rotate(5deg) translateY(-6px)}}
#E .po-orbh{position:absolute;left:50%;top:50%;width:62%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,190,215,.35),rgba(255,190,215,0) 70%)}
#E.ouv-shop .po-tnp{display:block}
#E .po-tw{position:relative;display:block;height:1.2em;overflow:hidden;width:min(350px,calc(100vw - 30px));margin-left:50%;transform:translateX(-50%)}#E .po-tw span{transform:translateY(100%)}
#E .po-tw span{position:absolute;left:0;right:0;top:0;opacity:0;transform:translateY(60%);transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.1);white-space:nowrap}
#E .po-tw span.on{opacity:1;transform:none}#E .po-tw span.sort{opacity:0;transform:translateY(-100%)}
@media (max-width:370px){#E .po-tw{font-size:.84em}}
@media (max-height:620px){#E .po-photo.po-orb{min-height:110px}#E .po-orbz{width:min(200px,92%)}}
#E.ouv-shop .po .po-n.po-gl .po-ici{color:#fff!important;-webkit-text-fill-color:#fff!important}
@media (prefers-reduced-motion:reduce){#E .po-orbr,#E .po-orbi>*,#E .po-orbc{animation:none}}
/* 29/11 ?e1=doux (Marie : « plus doux, fond rose de base, texte plus petit, le rond que des charms, plus épuré, l'écriture épurée et DEDANS ») */
#E.ouv-doux .po-choix,#E.ouv-doux .po-choix .po-f{background:#FBEFF3}
#E .po-photo.po-doux{background:radial-gradient(80% 60% at 50% 45%,#FFF8FA 0%,#FBEFF3 60%);overflow:hidden;flex:1 1 auto;height:auto!important;min-height:150px;display:flex;align-items:center;justify-content:center;container-type:size}
#E .po-photo.po-doux::after{display:none}
#E .po-dz{container-type:size;position:relative;width:min(330px,88cqw,96cqh);height:min(330px,88cqw,96cqh)}
#E .po-dz::before{content:"";position:absolute;inset:8%;border-radius:50%;border:1px solid rgba(176,53,98,.18)}
#E .po-dr{position:absolute;inset:0;animation:poOrb 60s linear infinite}
#E .po-dch{position:absolute;left:50%;top:50%;width:var(--w);height:var(--w);margin:calc(var(--w) / -2) 0 0 calc(var(--w) / -2);transform:rotate(var(--a)) translateY(-42cqw) rotate(calc(var(--a) * -1))}
#E .po-dch>span{display:block;width:100%;height:100%;animation:poOrb 60s linear infinite reverse}#E .po-photo .po-dch img{position:static;display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(150,60,90,.18));animation:none}
#E .po-dc{position:absolute;inset:22%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
#E .po-photo .po-dc img{position:static;width:14cqw;margin-bottom:3cqw;filter:drop-shadow(0 6px 8px rgba(150,60,90,.2));animation:poOrbC 4s ease-in-out infinite alternate;transform-origin:50% 0}
#E .po-dt{font:italic 800 6.6cqw/1.15 LoginailTitre,Jost,sans-serif;color:#1E1C1B;letter-spacing:-.01em}
#E .po-dt .po-tw{width:76cqw;margin-left:50%;transform:translateX(-50%);color:#B03562;height:1.2em}
#E .po-dt .po-ici{display:block;margin-top:1cqw;font:italic 800 5.2cqw LoginailTitre,Jost,sans-serif;color:#5F5751}
#E.ouv-doux .po-choix .po-f{flex:0 0 auto;margin-top:0;border-radius:0;box-shadow:none;padding-top:4px}
#E.ouv-doux .po-mot{font-size:13px;letter-spacing:.42em;color:#1E1C1B}
#E.ouv-doux .po-e1 .po-petit.po-rang{margin-top:8px!important;font-size:12px!important;color:#7A6F69!important}
#E.ouv-doux .po-choix .po-bas{margin-top:0;padding-top:20px}
@media (prefers-reduced-motion:reduce){#E .po-dr,#E .po-dch>span,#E .po-photo .po-dc img{animation:none}}
/* 29/11 (la table) : A « le charm qui répond » (?e1=doux) : à chaque mot, un charm du cercle grossit et brille, la cerise tinte ; B « le bracelet » (?e1=bracelet) : grande cerise, la phrase, 5 charms sur un fil doré, un éclat traverse le mot */
#E .po-dch>span{transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
#E .po-dch>span::before{content:"";position:absolute;inset:-25%;border-radius:50%;background:radial-gradient(circle,rgba(255,170,200,.75),rgba(255,170,200,0) 65%);opacity:0;transition:opacity .5s}
#E .po-dch>span{position:relative}
#E .po-dch.brille>span{transform:scale(1.28)}#E .po-dch.brille>span::before{opacity:1}
#E .po-dch.brille img{animation:poBrille .7s ease-out}
@keyframes poBrille{0%{filter:drop-shadow(0 6px 8px rgba(150,60,90,.18)) brightness(1)}40%{filter:drop-shadow(0 6px 12px rgba(220,90,140,.45)) brightness(1.25)}100%{filter:drop-shadow(0 6px 8px rgba(150,60,90,.18)) brightness(1)}}
#E .po-dc img.tinte,#E .po-bc.tinte{animation:poTinte .7s cubic-bezier(.34,1.56,.64,1)}
@keyframes poTinte{0%{transform:rotate(0)}30%{transform:rotate(-9deg)}65%{transform:rotate(5deg)}100%{transform:rotate(0)}}
#E .po-photo.po-doux .po-bz{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;width:100%;height:100%}
#E .po-photo .po-bc{position:static;width:min(120px,26cqh);filter:drop-shadow(0 14px 18px rgba(150,60,90,.28));transform-origin:50% 0;animation:none;margin-bottom:2cqh}
#E .po-bz .po-dt{font-size:min(28px,7.2cqw)}
#E .po-bz .po-dt .po-ici{font-size:min(20px,5.2cqw)}
#E .po-bz .po-tw{width:94cqw}
#E .po-tw::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,rgba(255,255,255,0) 35%,rgba(255,255,255,.9) 50%,rgba(255,255,255,0) 65%);background-size:300% 100%;background-position:120% 0;opacity:0;pointer-events:none}
#E .po-tw.eclat::after{opacity:1;animation:poEclat .7s ease-out forwards}
@keyframes poEclat{to{background-position:-30% 0}}
#E .po-brc{position:relative;width:min(300px,80cqw);height:min(86px,20cqh);margin-top:3cqh}
#E .po-brc svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#E .po-brk{position:absolute;width:var(--w);transform:translate(-50%,-50%);left:var(--x);top:var(--y)}
#E .po-brk>span{display:block;position:relative;transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
#E .po-brk>span::before{content:"";position:absolute;inset:-25%;border-radius:50%;background:radial-gradient(circle,rgba(255,170,200,.75),rgba(255,170,200,0) 65%);opacity:0;transition:opacity .5s}
#E .po-photo .po-brk img{position:static;display:block;width:100%;filter:drop-shadow(0 6px 8px rgba(150,60,90,.22));animation:none}
#E .po-brk.brille>span{transform:scale(1.25) translateY(-4px)}#E .po-brk.brille>span::before{opacity:1}
@media (prefers-reduced-motion:reduce){#E .po-tw.eclat::after{animation:none;opacity:0}}
#E.ouv-doux .po-tw span,#E.ouv-doux .po-tw span.sort{transform:none;transition:opacity .7s ease}
#E .po-dlogo{font:500 9cqw/1 Jost,sans-serif;letter-spacing:.24em;padding-left:.24em;color:#1E1C1B}
#E .po-dt.po-dt2{margin-top:4cqw;font-size:6cqw}
#E.mc-glisse .po-dc .po-tw span{opacity:0;transform:translateY(80%);transition:opacity .9s ease,transform .9s cubic-bezier(.22,1,.36,1)}#E.mc-glisse .po-dc .po-tw span.on{opacity:1;transform:none}#E.mc-glisse .po-dc .po-tw span.sort{opacity:0;transform:translateY(-80%)}
#E.mc-ecrit .po-dc .po-tw span{display:none}#E.mc-ecrit .po-dc .po-tw span:first-child{display:block;opacity:1;transform:none;transition:none}#E.mc-ecrit .po-dc .po-tw span:first-child::after{content:"";display:inline-block;width:1.5px;height:.9em;margin-left:2px;vertical-align:-.08em;background:#B03562;animation:poCurseur 1s steps(1) infinite}
@keyframes poCurseur{50%{opacity:0}}
#E.mc-un .po-dc .po-tw span{display:none}#E.mc-un .po-dc .po-tw span:first-child{display:block;opacity:1;transform:none;transition:none}
#E.mc-lettres .po-dc .po-tw span:first-child i{display:inline-block;font-style:inherit;opacity:0;transform:translateY(.35em);animation:poLettre .5s cubic-bezier(.22,1,.36,1) forwards}
@keyframes poLettre{to{opacity:1;transform:none}}
#E.mc-lettres .po-dc .po-tw span:first-child.out i{opacity:1;transform:none;animation:poLettreOut .4s ease-in forwards;animation-delay:0s!important}
@keyframes poLettreOut{to{opacity:0;transform:translateY(-.3em)}}
#E.mc-plume .po-dc .po-tw span:first-child.in{animation:poPlume 1.1s cubic-bezier(.45,0,.2,1) both}
#E.mc-plume .po-dc .po-tw span:first-child.out{animation:poPlumeOut .6s ease-in both}
@keyframes poPlume{from{clip-path:inset(0 100% 0 0);opacity:.2}to{clip-path:inset(0 0 0 0);opacity:1}}
@keyframes poPlumeOut{from{clip-path:inset(0 0 0 0);opacity:1}to{clip-path:inset(0 0 0 100%);opacity:0}}
/* 29/11 (Marie : « juste le logo en haut, en dessous tout ça écrit, et ça active et désactive ») : ?e1=inter — le logo interrupteur, et chaque fonction a son petit interrupteur qui s'allume puis s'éteint, l'un après l'autre */
#E .po-photo.po-doux .po-iz{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;padding:6cqh 0 2cqh}
#E .po-ilogo{display:flex;align-items:center;gap:12px;font:500 22px Jost,sans-serif;letter-spacing:.34em;padding-left:.34em;color:#1E1C1B;margin-bottom:5cqh}
#E .po-ilogo svg{width:58px;height:auto;display:block}
#E .po-ilogo svg .po-ik{transform:translateX(-110px);transition:transform .7s cubic-bezier(.34,1.3,.64,1)}#E .po-ilogo.on svg .po-ik{transform:translateX(0)}
#E .po-il{display:flex;flex-direction:column;gap:min(10px,1.6cqh);width:min(280px,80cqw)}
#E .po-ir{display:flex;align-items:center;justify-content:space-between;gap:12px;font:italic 800 min(19px,3.4cqh)/1.1 LoginailTitre,Jost,sans-serif;color:#9A8F89;transition:color .45s}
#E .po-ir.on{color:#1E1C1B}
#E .po-is{flex:none;position:relative;width:38px;height:22px;border-radius:99px;background:#E9D3DC;transition:background .45s}
#E .po-is::after{content:"";position:absolute;left:3px;top:3px;width:16px;height:16px;border-radius:50% 50% 46% 46%/62% 62% 38% 38%;background:#fff;box-shadow:0 2px 5px rgba(120,40,70,.25);transition:transform .45s cubic-bezier(.34,1.3,.64,1)}
#E .po-ir.on .po-is{background:#B03562}#E .po-ir.on .po-is::after{transform:translateX(16px)}
@media (max-height:760px){#E .po-ir:nth-child(n+7){display:none}}
@media (max-height:650px){#E .po-ir:nth-child(n+5){display:none}#E .po-ilogo{margin-bottom:3cqh;font-size:18px}#E .po-ilogo svg{width:46px}}
#E .po-iz .po-ilogo{margin:0}#E .po-iz .po-ilogo svg{width:min(130px,34cqw)}
#E .po-ilogo svg rect,#E .po-ilogo svg .po-ik path:first-child{fill:#CBBFC4;transition:fill .5s ease}#E .po-ilogo.on svg rect,#E .po-ilogo.on svg .po-ik path:first-child{fill:#1E1C1B}
#E .po-imot{margin-top:3cqh;font:500 22px Jost,sans-serif;letter-spacing:.34em;padding-left:.34em;color:#1E1C1B}
#E .po-dt.po-iw{margin-top:2.2cqh;font-size:min(26px,7cqw);width:100%;text-align:center}#E .po-iw .po-tw{width:100%;margin-left:0;transform:none;height:1.5em;line-height:1.4}
#E .po-iw .po-tw span{display:block;opacity:0}#E .po-iw .po-tw span.in{animation:poPlume 1.1s cubic-bezier(.45,0,.2,1) both}#E .po-iw .po-tw span.out{animation:poPlumeOut .55s ease-in both}
@media (prefers-reduced-motion:reduce){#E .po-iw .po-tw span{opacity:1}}
/* version pro */
#E.ouv-pro .po-iz{padding:0}
#E.ouv-pro .po-ilogo{animation:poProLogo .9s cubic-bezier(.22,1,.36,1) both}
@keyframes poProLogo{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
#E.ouv-pro .po-imot,#E.ouv-pro .po-iw,#E.ouv-pro .po-ipour{animation:poProTxt .7s cubic-bezier(.22,1,.36,1) both}
#E.ouv-pro .po-imot{animation-delay:.35s}#E.ouv-pro .po-iw{animation-delay:.5s}#E.ouv-pro .po-ipour{animation-delay:.6s}
@keyframes poProTxt{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
#E.ouv-pro .po-imot{margin-top:2.6cqh;font-size:20px;letter-spacing:.38em;padding-left:.38em}
#E.ouv-pro .po-dt.po-iw{margin-top:1.8cqh;font-size:min(28px,7.4cqw)}
#E.ouv-pro .po-iw .po-tw span.in{animation:poPlume .8s cubic-bezier(.45,0,.2,1) both}#E.ouv-pro .po-iw .po-tw span.out{animation:poPlumeOut .35s ease-in both}
#E.ouv-pro .po-ilogo svg rect,#E.ouv-pro .po-ilogo svg .po-ik path:first-child{transition:fill .3s ease}#E.ouv-pro .po-ilogo svg .po-ik{transition:transform .45s cubic-bezier(.34,1.4,.64,1)}
#E .po-ipour{margin:1.4cqh 0 0;font:400 14.5px/1.4 Jost,sans-serif;color:#7A6F69;text-align:center;padding:0 20px}
#E.ouv-pro .po-gratuit{color:#8A817B!important;font-weight:400!important;font-size:12.5px!important}
#E.ouv-pro .po-choix .po-bas{padding-top:8px}
@media (prefers-reduced-motion:reduce){#E.ouv-pro .po-ilogo,#E.ouv-pro .po-imot,#E.ouv-pro .po-iw,#E.ouv-pro .po-ipour{animation:none}}
/* ?e1=photo : le bas d'aujourd'hui sous la toute première version */
#E.ouv-bas .po-lbr{display:inline}
#E.ouv-bas .po-choix .po-mapple .po-btn,#E.ouv-bas .po-choix .po-mmail{height:46px;font-size:15px}
#E.ouv-bas .po-choix .po-bas .po-btn+.po-btn,#E.ouv-bas .po-choix .po-mmail{margin-top:10px}
#E.ouv-bas .po-choix .po-mapple,#E.ouv-bas .po-choix .po-mmail{max-width:330px}
#E.ouv-bas .po-legal{margin-top:12px!important}
#E .po-legal.po-legal1{white-space:nowrap;font-size:11.5px!important;letter-spacing:-.005em}   /* 29/11 soir (Marie) : sur une seule ligne */
@media (max-width:370px){#E .po-legal.po-legal1{font-size:10.5px!important}}
#E.ouv-bas .po-gratuit{color:#8A817B!important;font-weight:400!important;font-size:12.5px!important}
#E .po-file{margin:14px -26px 0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
#E .po-file>div{display:flex;width:max-content;white-space:nowrap;animation:poFile 48s linear infinite}
#E .po-file span{font:italic 800 30px/1.3 LoginailTitre,Jost,sans-serif;color:#B03562}#E .po-file i{font-style:normal;font:400 26px/1.3 Jost,sans-serif;color:#D9A7B9;margin:0 14px}
@keyframes poFile{to{transform:translateX(-50%)}}
#E .po-clogo{display:flex;align-items:center;justify-content:center;gap:12px;font:500 19px Jost,sans-serif;letter-spacing:.36em;color:#1E1C1B}#E .po-clogo span{padding-left:.36em}#E .po-clogo svg{width:44px;height:auto}#E .po-clogo + .po-file{margin-top:16px}
#E.ouv-bas .po-choix .po-photo.grand{flex:1 1 auto;height:auto!important;min-height:200px}
#E.ouv-bas .po-choix .po-f{flex:0 0 auto;padding-top:22px}
#E.ouv-bas .po-choix .po-bas{margin-top:0;padding-top:22px}
#E .po-cnom{font:500 min(46px,11.6vw)/1 Jost,sans-serif;letter-spacing:.16em;padding-left:.16em;text-align:center;color:#1E1C1B}
#E .po-cnom + .po-file{margin-top:12px}
#E .po-cnom2{font:500 17px Jost,sans-serif;letter-spacing:.42em;padding-left:.42em;text-align:center;color:#1E1C1B}
#E .po-cnom2 + .po-file{margin-top:10px}
#E .po-file.inv{margin-top:2px}#E .po-file.inv>div{animation-direction:reverse;animation-duration:56s}
#E .po-file.inv span{font:400 26px/1.3 Jost,sans-serif;font-style:normal;color:transparent;-webkit-text-stroke:1px #B03562}
/* 5 idées autour de LOGINAIL en géant */
#E .po-ctag{margin:10px 0 0!important;font:400 14.5px/1.4 Jost,sans-serif!important;color:#7A6F69!important;text-align:center}
#E .po-ctag.seule{margin:0!important}
#E .po-cnom.lettres i{display:inline-block;font-style:normal;opacity:0;transform:translateY(14px);animation:poLettre .7s cubic-bezier(.22,1,.36,1) forwards}
#E .po-cnom.nacre{background:linear-gradient(100deg,#1E1C1B 0%,#1E1C1B 40%,#E9C9D6 48%,#FFFFFF 50%,#E9C9D6 52%,#1E1C1B 60%,#1E1C1B 100%);background-size:300% 100%;background-position:100% 0;-webkit-background-clip:text;background-clip:text;color:transparent;animation:poNacre 2.4s .6s ease-in-out both,poNacre 2.4s 6s ease-in-out infinite}
@keyframes poNacre{from{background-position:100% 0}to{background-position:0 0}}
/* façons de montrer les fonctions */
#E .po-pmots{position:absolute;z-index:2;left:0;right:0;bottom:50px;text-align:center;font:500 12.5px Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.45);white-space:nowrap}#E .po-pmots i{font-style:normal;margin:0 8px;opacity:.7}
@media (max-width:370px){#E .po-pmots{font-size:10.5px;letter-spacing:.08em}#E .po-pmots i{margin:0 5px}}
#E .po-photo.po-blanche{background:linear-gradient(180deg,#FBEFF3 0%,#FBF6F3 100%);display:flex;flex-direction:column;align-items:center;justify-content:center}
#E .po-photo.po-blanche::after{display:none}
#E .po-bsw{border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;margin-top:-10px}#E .po-bsw svg{display:block;width:168px;height:auto;overflow:visible}
#E .po-bpiste{fill:#E9DDE1;transition:fill .6s ease}#E .po-bk{transform:translateX(-110px);filter:drop-shadow(0 6px 8px rgba(120,40,70,.22))}
#E .po-blanche.on .po-bpiste{fill:#B03562;transition-delay:.4s}
#E .po-blanche.on .po-bk{animation:poBk .6s .4s cubic-bezier(.34,1.45,.64,1) forwards}
@keyframes poBk{from{transform:translateX(-110px)}to{transform:none}}
#E .po-bphr{margin:26px 0 0;font:italic 800 34px/1.15 LoginailTitre,Jost,sans-serif;color:#1E1C1B;clip-path:inset(0 100% 0 0)}#E .po-bphr b{color:#B03562}
#E .po-blanche.on .po-bphr{animation:poBphr 1.2s 1s cubic-bezier(.45,0,.2,1) forwards}
@keyframes poBphr{to{clip-path:inset(0 0 0 0)}}
#E .po-blanche.fixe .po-bk{animation:none;transform:none}#E .po-blanche.fixe .po-bphr{animation:none;clip-path:none}
@media (max-height:700px){#E .po-bsw svg{width:130px}#E .po-bphr{font-size:28px;margin-top:16px}}
@media (max-height:620px){#E .po-bsw svg{width:104px}#E .po-bphr{font-size:23px;margin-top:10px}}
#E .po-photo.po-hlogo{background:#1E1C1B;display:flex;align-items:center;justify-content:center}
#E .po-photo.po-hlogo::after{display:none}
#E .po-hlogo svg{width:min(168px,44vw);height:auto;margin-top:-18px}
#E .po-hlogo .po-hk{transform:translateX(-110px);animation:poHk .8s .5s cubic-bezier(.34,1.4,.64,1) forwards}
@keyframes poHk{to{transform:none}}
@media (prefers-reduced-motion:reduce){#E .po-hlogo .po-hk{animation:none;transform:none}}
#E .po-clog{display:flex;justify-content:center}#E .po-clog svg{width:96px;height:auto}#E .po-clog + .po-fl,#E .po-clog + .po-fp{margin-top:16px!important}
#E .po-fl{margin:12px 0 0!important;text-align:center;font:500 13px Jost,sans-serif!important;letter-spacing:.12em;text-transform:uppercase;color:#7A6F69!important;white-space:nowrap}
#E .po-fl i{font-style:normal;margin:0 7px;color:#D2B6C2}
#E .po-fl.fl-allume span{transition:color .6s ease}#E .po-fl.fl-allume span.on{color:#B03562}
#E .po-fp{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;margin-top:12px;padding:0 4px}
#E .po-fp span{padding:6px 12px;border-radius:99px;background:#F4E6EB;font:500 12.5px Jost,sans-serif;color:#5F4650}
#E .po-fi{display:flex;justify-content:center;gap:min(22px,5vw);margin-top:14px}
#E .po-fi span{display:flex;flex-direction:column;align-items:center;gap:6px;font:500 11.5px Jost,sans-serif;color:#5F5751}
#E .po-fi b{display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:16px;background:#F4E6EB;color:#B03562}#E .po-fi svg{width:22px;height:22px}
#E .po-fe span{position:absolute;z-index:2;display:flex;align-items:center;gap:7px;padding:7px 12px 7px 9px;border-radius:99px;background:rgba(255,255,255,.86);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font:500 12.5px Jost,sans-serif;color:#1E1C1B;box-shadow:0 8px 18px -8px rgba(40,10,25,.45);opacity:0;transform:translateY(6px) scale(.96);animation:poEtiq .6s cubic-bezier(.22,1,.36,1) forwards}
#E .po-fe i{width:7px;height:7px;border-radius:50%;background:#B03562}
@keyframes poEtiq{to{opacity:1;transform:none}}
@media (max-width:370px){#E .po-fl{font-size:11.5px!important;letter-spacing:.06em}#E .po-fl i{margin:0 4px}#E .po-fi b{width:40px;height:40px}}
@media (prefers-reduced-motion:reduce){#E .po-fe span{animation:none;opacity:1;transform:none}}
#E .po-pnom{position:absolute;z-index:2;left:0;right:0;text-align:center;color:#fff;font:500 min(46px,11.6vw)/1 Jost,sans-serif;letter-spacing:.16em;padding-left:.16em;text-shadow:0 2px 18px rgba(0,0,0,.3)}
#E .po-pnom.surphoto{bottom:46px}
#E .po-pnom.couv{top:max(58px,calc(env(safe-area-inset-top) + 16px))}
#E .po-pnom small{display:block;margin-top:10px;font:400 14px/1.4 Jost,sans-serif;letter-spacing:.02em;padding:0 20px}
#E.ouv-bas .po-photo.grand::after{background:linear-gradient(180deg,rgba(30,20,25,.28),rgba(30,20,25,0) 30%,rgba(30,20,25,0) 60%,rgba(30,20,25,.25) 88%,rgba(251,246,243,.9))}
@media (prefers-reduced-motion:reduce){#E .po-cnom.lettres i{animation:none;opacity:1;transform:none}#E .po-cnom.nacre{animation:none;color:#1E1C1B;background:none}}
@media (max-height:700px){#E.ouv-bas .po-choix .po-f{padding-top:16px}#E .po-cnom{font-size:min(38px,10vw)}#E .po-file.inv span{font-size:22px}}
@media (max-height:700px){#E .po-file span{font-size:26px}#E .po-file{margin-top:8px}}
@media (prefers-reduced-motion:reduce){#E .po-file>div{animation:none}}#E .po-e1 .po-pour{margin:0!important;font:400 15px/1.4 Jost,sans-serif!important;color:#5F5751!important;letter-spacing:.01em;text-align:center}@media (max-width:370px){#E .po-e1 .po-pour{font-size:13.5px!important}}#E .po-dt2 .po-tw{width:72cqw}
/* 29/11 (Marie : « enlève les cerises, mets-la à la place de la perle ») : plus de grande cerise, elle est au milieu du bracelet / dans le cercle */
/* 29/11 (Lylian) : boutons trop gros par rapport aux autres applis, « En continuant… » sur 2 lignes sans mot tout seul, LOGINAIL trop petit, le visuel trop haut */
#E .po-lbr{display:none}#E.ouv-doux .po-lbr{display:inline}
#E.ouv-doux .po-choix .po-mapple .po-btn,#E.ouv-doux .po-choix .po-mmail{height:46px;font-size:15px}
#E.ouv-doux .po-choix .po-bas .po-btn+.po-btn,#E.ouv-doux .po-choix .po-mmail{margin-top:10px}
#E.ouv-doux .po-choix .po-mapple,#E.ouv-doux .po-choix .po-mmail{max-width:330px}
#E.ouv-doux .po-mot{font-size:21px;letter-spacing:.36em;padding-left:.36em}
#E.ouv-doux .po-e1 .po-petit.po-rang{margin-top:10px!important}
#E.ouv-doux .po-legal{margin-top:12px!important}
#E.ouv-doux .po-photo.po-doux{align-items:center;padding-bottom:0}   /* 29/11 (Marie : « le rond plus au milieu ») */
#E.ouv-doux .po-photo.po-doux .po-bz{justify-content:center;height:100%;padding:12% 0 4px}
/* 30/11 (D170, Marie : « on va prendre la B ») : LOGINAIL seul en haut ; au milieu du rond, un seul mot qui monte et s’efface ; « L’appli gratuite des prothésistes ongulaires » juste au-dessus du bouton Apple ; les charms tournent seulement */
#E .po-photo.po-doux{position:relative;padding-top:calc(max(58px,env(safe-area-inset-top)) + 46px)}
#E .po-hlg{position:absolute;left:0;right:0;top:max(58px,env(safe-area-inset-top));display:flex;flex-direction:column;align-items:center;text-align:center;z-index:2}
#E .po-hmot{font:500 15px Jost,system-ui,sans-serif;letter-spacing:.42em;margin-right:-.42em;color:#1E1C1B}
#E.ouv-doux .po-e1 .po-phr{margin:0;font:400 15px/1.4 Jost,system-ui,sans-serif;color:#5F5751;letter-spacing:.01em;text-align:center}
#E .po-phr b{color:#B03562!important;font-weight:600!important}
@media (max-width:370px){#E.ouv-doux .po-e1 .po-phr{font-size:13.5px}}
#E.ouv-doux .po-dc .po-dt{font:italic 800 6.6cqw/1.15 LoginailTitre,Jost,sans-serif}
#E.ouv-doux .po-dc .po-dt .po-tw{width:76cqw;color:#B03562;height:1.25em;font-size:1.25em}
#E.mc-d170 .po-dc .po-tw span{transform:translateY(60%);transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.1)}
#E.mc-d170 .po-dc .po-tw span.on{opacity:1;transform:none}
#E.mc-d170 .po-dc .po-tw span.sort{opacity:0;transform:translateY(-100%)}
@media (prefers-reduced-motion:reduce){#E.mc-d170 .po-dc .po-tw span{transition:none}}
#E .po-iso{height:72%;margin-top:34%}#E .po-act{left:26%!important;top:100%!important;--pz:40px}#E .po-iso.act-a .po-act.aa,#E .po-iso.act-b .po-act.ab{transform:translateX(-50%) translateZ(40px) rotateZ(36deg) rotateX(-56deg)}
#E .po-b .po-photo.po-3d.grand{height:min(400px,44%)}#E .po-e1 .po-petit{font-size:13.5px!important}
@media (max-height:700px){#E .po-b .po-photo.po-3d.grand{height:31%}#E .po-e1 .po-petit{font-size:12.5px!important;margin-top:6px!important}#E .po-e1 .po-n{margin-top:8px}}
@media (max-height:620px){#E .po-b .po-photo.po-3d.grand{height:24%}#E .po-e1 .po-petit{font-size:11.5px!important}}
/* 18/12 (D339) : la 1re page, photo + feuille blanche. Tailles de la maquette (General Sans 26 px / 30 px) : LoginailTitre est agrandie de 120 % (polices.css),
   d'où 21,667 px = 26 px réels et 25 px = 30 px réels ; espacements en px (un « em » ne suit pas l'agrandissement). Couleurs Ciel : bleu nuit #1C2B4B, ciel clair #EEF6FD. */
#E .po.po-oa{padding:0;background:#fff;color:#1C2B4B;overflow-x:hidden;overflow-y:auto}
#E .po-oa-ph{position:relative;flex:1 1 auto;min-height:150px;overflow:hidden;background:#C8E6FC}
#E .po-oa-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;-webkit-user-drag:none}
#E .po-oa-ph::after{content:"";position:absolute;left:0;right:0;top:0;height:190px;background:linear-gradient(rgba(238,246,253,.92),rgba(238,246,253,.55) 45%,rgba(238,246,253,0));pointer-events:none}
#E .po.po-oa .po-oa-logo{position:absolute;left:0;right:0;top:max(64px,calc(env(safe-area-inset-top,0px) + 6px));z-index:3;margin:0;padding:0;border:0;text-align:center;font:700 21.667px/26px LoginailTitre,Jost,sans-serif;letter-spacing:.26px;text-transform:none;color:#1C2B4B;pointer-events:none}
#E .po-oa-f{position:relative;z-index:2;flex:0 0 auto;margin-top:-34px;background:#fff;border-radius:34px 34px 0 0;padding:30px 24px max(34px,calc(env(safe-area-inset-bottom,0px) + 16px))}
#E .po-oa-mot{position:relative;height:44px;font:700 25px/44px LoginailTitre,Jost,sans-serif;letter-spacing:-.6px;text-align:center;color:#1C2B4B}
#E .po-oa-mot span{position:absolute;left:0;right:0;top:0;white-space:nowrap}
#E .po.po-oa p.po-oa-phr{margin:6px 0 22px;text-align:center;font:400 16px/1.45 Jost,sans-serif;color:#5B6478;text-wrap:balance}
#E .po.po-oa p.po-oa-phr b{font-weight:500;color:#1C2B4B}
#E .po-oa-apple,#E .po-oa-mail{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:54px;margin:0;padding:0 16px;border:0;border-radius:16px;font:500 17px/1 Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .12s ease-out}
html #E .po.po-oa .po-oa-apple{background:#000;color:#fff}   /* « html #E .po button:not(.po-btn) » (index.html) passe sinon le texte en bleu nuit */
#E .po-oa-apple svg{width:16px;height:19px;flex:0 0 auto;margin-top:-3px}
html #E .po.po-oa .po-oa-mail{margin-top:10px;background:#EEF6FD;color:#1C2B4B}
#E .po-oa-apple:active,#E .po-oa-mail:active{transform:scale(.97);transition:none}
#E .po-oa-apple:disabled{opacity:.75;cursor:default}
#E .po.po-oa p.po-oa-loi{margin:14px 0 0;text-align:center;font:400 12px/1.45 Jost,sans-serif;color:#8A93A6;text-wrap:balance}
#E .po-oa-loi a{color:inherit;text-decoration:underline;text-decoration-color:#C3CAD6;text-underline-offset:2px;cursor:pointer}
#E .po.po-oa p.po-oa-deja{margin:12px 0 0;text-align:center;font:400 15px/1.45 Jost,sans-serif;color:#5B6478}
#E .po-oa-cnx{display:inline;margin:-8px 0;padding:8px 2px;border:0;background:none;font:500 15px/1.45 Jost,sans-serif;color:#1C2B4B!important;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .12s ease-out}
#E .po-oa-cnx:active{opacity:.55;transition:none}
#E:not(.fe):has(>.po-oa)>.feuille{box-shadow:none}
#E .po-inconnue.po-oa-info{margin:10px 0 0;padding:10px 14px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #C8E6FC;font:400 13.5px/1.45 Jost,sans-serif;color:#5B6478;text-align:center;text-wrap:balance}
#E .po-inconnue.po-oa-info b{font-weight:500;color:#1C2B4B}#E .po-nw{white-space:nowrap}
/* 18/12 (Marie : « Ton e-mail et Ton code, que en bleu comme Tes résas en ligne, c'est mieux ») : les titres de l'inscription tout en bleu nuit, droits,
   comme le mot qui change de la 1re page (avant : « Ton » presque noir + « e-mail » en bleu clair penché). Même taille que lui (30 px réels) sur e-mail, code, prénom et lien ;
   « Enchantée, Marie » garde sa grande taille (elle rapetisse seule pour tenir sur une ligne), seulement la couleur. */
html body #E .po:not(.po-oa) h2.po-n,html body #E .po:not(.po-oa) h2.po-n em{color:#1C2B4B!important;-webkit-text-fill-color:#1C2B4B!important;background:none!important;font-style:normal!important;font-weight:700!important;letter-spacing:-.6px!important}
html body #E .po:is(.po-compte,.po-code,.po-prenom,.po-lienE) h2.po-n{font-size:25px!important;line-height:1.2!important}
html body #E .po:not(.po-oa) h2.po-n em{font-size:inherit!important;line-height:inherit!important}
/* 18/12 (Marie : « Recevoir mon code, c'est collé à l'e-mail, ça va pas du tout ») : de l'air entre la case et le bouton (e-mail, prénom) */
html body #E .po:is(.po-compte,.po-prenom) .po-btn.nacre{margin-top:16px!important}
/* petits iPhone (SE : 568 px de haut) : la feuille se resserre un peu pour laisser de la place à la photo */
@media (max-height:620px){#E .po-oa-f{padding-top:24px}#E .po.po-oa p.po-oa-phr{margin:4px 0 16px;font-size:15px}#E .po-oa-apple,#E .po-oa-mail{height:50px}#E .po.po-oa p.po-oa-loi{margin-top:10px}#E .po.po-oa p.po-oa-deja{margin-top:8px}}   /* la fenêtre du bas, fermée (sous l'écran), laissait dépasser son ombre grise sur la feuille blanche */`;
  document.head.appendChild(st);
})();
