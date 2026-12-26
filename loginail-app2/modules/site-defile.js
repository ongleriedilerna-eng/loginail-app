/* 22/12 · D391 (suite de D384) — « Mon site » AVANT d'avoir un site : LE DÉFILÉ DES LOOKS.
   Marie, devant le petit téléphone rangé dans une case : « Non, non, non. […] ils sont là en mode ah ouais, trop stylé, vas-y, je crée mon site […]
   Je m'en fous de prêt en 1 minute. Enfin, oui, c'est bien, tu peux écrire que c'est rapide […] fais un truc de fou. » Et avant : « il est trop
   différent par rapport à ce qu'on propose de base […] quand elle va dans la personnalisation ». Devant la maquette : « Oui, on garde ».
   Maquette qui fait foi : site/idees/suite-2112/site-defile.js (session Design). Ici : la même chose, écrite dans le vrai écran (premiere-ouverture.js, ecranSD).

   L'IDÉE (une seule) : elle ESSAIE les looks comme des tenues. Les vrais looks tout prêts (un salon d'exemple habillé de chaque look,
   loginail-app2/looks-grand/filles/), en grand, d'un bord à l'autre ; elle les fait glisser au doigt, et TOUT l'écran prend la couleur du look de devant
   (le fond, le titre, le bouton), 3 de ses charms se posent autour, son nom est écrit dessous.
   · le doigt : la rangée suit le doigt point pour point ; au lâcher elle continue à la vitesse du doigt et s'arrête sur un look (ressort) ;
     on peut la rattraper en plein mouvement ; on tourne en rond (pas de bout) ; un toucher sur un look de côté l'amène devant ;
     un toucher sur celui de devant = « Créer mon site » ;
   · avant le 1er toucher, elle avance toute seule (un look toutes les 2,6 s) : ça montre le geste ; au 1er toucher elle s'arrête pour de bon ;
   · UNE seule position p (en looks) : les cartes, le fond, le nom et les charms en découlent (rien ne se désaccorde si on revient en arrière) ;
   · « réduire les animations » : pas d'avance toute seule, pas de rebond ; le doigt reste suivi.
   Le look de devant est dans window.__siteLook : la création du site démarre avec lui (premiere-ouverture.js, crFini ; son design est dans
   looks-grand/designs.json, fabriqué par outils/essais/looks-designs.py).
   Pas de vibration à chaque look (proposée par Design) : Marie ne veut de vibrations que là où elle les a demandées (02/12, 17/12, 20/12).
   Pièges (trouvés par Design) : « html #E .po i.on » devient un carré bleu → jamais de <i class="on"> ici ; la barre du bas en verre ne se lit plus
   sur un look sombre → un fond blanc juste dessous (.sf-sb), mesuré sur la vraie barre ; les fonds sont des images DÉJÀ floues. */
(function () {
  "use strict";
  if (typeof E === "undefined") return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const D = "loginail-app2/looks-grand/";
  /* n : le nom du look (celui de « Choisir un look ») · s : 1 = fond sombre (textes en blanc) · v : voile blanc sur un fond chargé (0 = aucun) · c : 3 de ses charms */
  /* 23/12 (Marie : « quand tu as commencé à créer son compte, il y a plein de sites […] tu mets tous ceux que j'ai acceptés ») : ses 25 modèles, les mêmes que dans la story et
     le Reel « Reste appuyée » (looks-grand/filles/ : ses portraits faits avec ChatGPT, 16 ou 17 charms). L'ordre : jamais deux couleurs proches côte à côte.
     s et v : les mêmes que SOMBRE et VOILE de site-a-toi.js. Fabriqué par marketing/reste-appuyee-2312/ajoute_defile.py. */
  /* les 8 d'avant (22/12) : plus dans ce défilé, mais « Mon site » et « Lequel te ressemble ? » s'en servent encore */
  const ANCIENS = [
    { n: "Gelée rose", c: ["hibiscusrose", "cocktail", "geleerose"] },
    { n: "Tête dans les nuages", c: ["planeteneon", "parachute", "fleursixties"] },
    { n: "Cyber disco", s: 1, c: ["papillonpixel", "bouledecristal", "cybermanette"] },
    { n: "Léopard rose", v: .5, c: [] },
    { n: "Été au Brésil", c: ["palmieremail", "tournesol", "poissonange"] },
    { n: "Princesse nacrée", v: .3, c: ["papillonfeuille", "pantoufleverre", "telephonecadran"] },
    { n: "Baladeur rose", v: .3, c: ["baladeurecouteurs", "coeurgeleerose", "poudriernacre"] },
    { n: "Tropical holo", v: .45, c: ["voilierhibiscus", "poissonangeholo", "frangipanieremail"] }];
  /* 22/12 : les 3 charms des looks qui ne sont pas dans le défilé de départ, mais que « Mon site » et « Lequel te ressemble ? » montrent (site-a-toi.js) */
  const AUTRES = { "Sirène gothique": ["coquillenacre", "braceletcoquillages", "nautile"], "Disco cerisier": ["oursongelee", "papillonroseverre", "branchecerisier"], "Piercings marine": ["piercingcoeur", "piercingspirale", "piercingetoile4"], "Noël": ["sapin", "maisonpainepices", "sucreorge"],
    /* 23/12 : les 23 modèles choisis par Marie */ "Miami": ["cocktailtropical", "hibiscusverre", "appareilphotostrass"], "Citron chrome": ["cdchrome", "frangipanieremail", "coeurchrome"], "Baddie bleue": ["casquettepapillon", "pincepapillonholo", "animalvirtuel"], "Sunny": ["glacealeaubleue", "frangipanieremail", "ballonplage"], "Zèbre fuchsia": ["boomboxzebre", "mulezebre", "clapetzebre"], "Fleurs de verre": ["orchideemauve", "coeurchrome", "noeudroseverre"], "Vichy bleu": ["oursongelee", "hibiscusverre", "plateforme"], "Papillon holo": ["cdchrome", "papillon", "casqueargent"], "Perles et strass": ["noeudperle", "papilloncyber", "epinglenourrice"], "Rio": ["pelican", "drapeaubresil", "palmiersurf"], "Chrome glacé": ["coeurchrome", "papilloncyber", "noeudargentpoli"], "Après-ski": ["bonnetsnowboard", "moufletricot", "floconcristal"], "Vert acide": ["lecteurmp3", "sacpython", "telephonefixe"], "Damier rose": ["bouledisco", "coeurrouge", "appareilphotostrass"], "Cerise coquette": ["cerisedisco", "noeudcerise", "cupcakecerise"], "Rubis léopard": ["escarpinrouge", "seauchampagneleopard", "verrecerise"], "Orchidée": ["bouledisco-rose", "orchideeviolette", "parfumcoeur"], "Strass et damier": ["coeurzebre", "noeudjeanstrass", "bouledisco-bleue"], "Chrome noir": ["coeurepinesargent", "cadenascoeur", "flammechrome"], "Zèbre glacier": ["bouledisco-bleue", "coeurcristal", "microstrassbleu"], "Disco vinyle": ["bottedisco", "boulefacettes", "papillonprune"], "Léopard lilas": ["clapetlilas", "babiesplateforme", "baladeurlilas"], "Cœurs chromés": ["appareilinstantane", "coeurchrome", "papillon"], "Printemps": ["tulipe", "branchecerisier", "margueriteblanche"] };

  const charmsDe = n => (ANCIENS.find(x => x.n === n) || { c: AUTRES[n] || [] }).c;
  const LOOKS = [
    { n: "Miami", v: .95, c: charmsDe("Miami") },
    { n: "Citron chrome", v: .35, c: charmsDe("Citron chrome") },
    { n: "Baddie bleue", v: .25, c: charmsDe("Baddie bleue") },
    { n: "Zèbre fuchsia", v: .45, c: charmsDe("Zèbre fuchsia") },
    { n: "Vert acide", v: .4, c: charmsDe("Vert acide") },
    { n: "Disco vinyle", s: 1, c: charmsDe("Disco vinyle") },
    { n: "Chrome glacé", v: .4, c: charmsDe("Chrome glacé") },
    { n: "Rio", v: 1, c: charmsDe("Rio") },
    { n: "Baladeur rose", v: .3, c: charmsDe("Baladeur rose") },
    { n: "Chrome noir", s: 1, c: charmsDe("Chrome noir") },
    { n: "Sunny", v: .25, c: charmsDe("Sunny") },
    { n: "Cerise coquette", v: .6, c: charmsDe("Cerise coquette") },
    { n: "Papillon holo", v: .55, c: charmsDe("Papillon holo") },
    { n: "Damier rose", s: 1, c: charmsDe("Damier rose") },
    { n: "Après-ski", c: charmsDe("Après-ski") },
    { n: "Léopard lilas", s: 1, c: charmsDe("Léopard lilas") },
    { n: "Fleurs de verre", v: .25, c: charmsDe("Fleurs de verre") },
    { n: "Strass et damier", s: 1, c: charmsDe("Strass et damier") },
    { n: "Orchidée", s: 1, c: charmsDe("Orchidée") },
    { n: "Perles et strass", v: .35, c: charmsDe("Perles et strass") },
    { n: "Rubis léopard", v: .35, c: charmsDe("Rubis léopard") },
    { n: "Zèbre glacier", s: 1, c: charmsDe("Zèbre glacier") },
    { n: "Printemps", c: charmsDe("Printemps") },
    { n: "Vichy bleu", c: charmsDe("Vichy bleu") },
    { n: "Cœurs chromés", v: .6, c: charmsDe("Cœurs chromés") }];
  const N = LOOKS.length, PERSP = 1100, F = D + "filles/", LOIN = 3.6;   /* LOIN : une grande image se charge quand elle est à moins de 4 cartes du milieu (25 images : jamais toutes d'un coup) */
  const slug = n => n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const borne = (x, a, b) => Math.max(a, Math.min(b, x));
  /* où poser les 3 charms autour de la carte de devant : [x, y (en cartes), taille, inclinaison] */
  const PLACES = [[-.55, -.3, .36, -14], [.56, -.04, .32, 12], [-.5, .3, .3, 9]];
  /* L'appli REDESSINE « Mon site » à chaque changement d'onglet et à chaque rendu() : ce qui doit durer est ici, pas dans l'écran.
     touche : elle a déjà fait glisser pendant cette ouverture de l'appli (on n'avance plus tout seul) · ici : le look resté devant (on le retrouve en revenant)
     · deja : l'écran a déjà été montré une fois (« Lequel te ressemble ? » et « Mon site » avec un site : l'arrivée ne s'y rejoue pas) */
  /* 22/12 (retour de Lylian) : la même rangée sert aussi à « Mon site » quand elle A un site mais pas Loginail Plus (site-a-toi.js), avec SON site dans chaque
     carte. o = { sel (où est la rangée), looks (les cartes : { n, s, v, c }), avance (seule, avant le 1er toucher), devant(l, R) (celui de devant change),
     va(R, l) (toucher celui de devant), repos(R, i) (la rangée vient de s'arrêter), touche, ici, deja, auto, courant } */
  const BASE = { sel: ".po.sf", looks: LOOKS, avance: true, devant: l => { window.__siteLook = l.n; }, va: R => { const b = R.querySelector('.po-btn[data-po="site-creer"]'); if (b) b.click(); }, touche: false, ici: 0, deja: false, auto: 0, courant: null, arrive: true, entre: true, mvt: null };
  const rangees = [BASE];
  /* 22/12 soir (Marie : « je voulais que ça glisse, tu me l'as pas mise ») : l'arrivée ne se jouait qu'UNE fois par ouverture de l'appli ; en revenant sur l'onglet, tout était déjà posé,
     et figé pour de bon une fois touché. Maintenant elle se joue à CHAQUE fois qu'elle arrive sur « Mon site » (arrive), et elle se pose sur le look laissé devant.
     entre : elle vient d'un autre onglet · mvt : le mouvement en cours, repris là où il en est si l'appli redessine l'écran au milieu (avant : il sautait à la fin). */
  new MutationObserver(() => { if (typeof S !== "undefined" && S.onglet !== "si") { BASE.entre = true; BASE.mvt = null; } }).observe(E, { childList: true, subtree: true });
  addEventListener("resize", () => rangees.forEach(o => { if (o.courant) o.courant(); }));

  const scene = () => `<div class="sd-scene sf-scene"><div class="sf-deck" role="group" aria-label="Les looks tout prêts, à faire glisser">${
    LOOKS.map((l, i) => { const e = Math.abs(i - BASE.ici); return `<div class="sf-c" data-i="${i}" style="background:#fff url(${D}${slug(l.n)}-flou.webp) center/cover"><img ${Math.min(e, N - e) < LOIN ? "src" : "data-s"}="${F}${slug(l.n)}.webp" alt="Look ${l.n}" draggable="false" decoding="async"></div>`; }).join("")}
    <span class="sf-ch" data-k="0"></span><span class="sf-ch" data-k="1"></span><span class="sf-ch" data-k="2"></span>
    <div class="sf-nom" aria-live="polite"><span></span></div></div></div>`;
  const fond = () => `<div class="sf-amb" aria-hidden="true">${LOOKS.map(l => `<img src="${D}${slug(l.n)}-flou.webp" alt="" draggable="false">`).join("")}<i class="sf-v1"></i><i class="sf-v2"></i></div>`;

  /* ---------- la rangée : une seule position p (en looks), tout le reste en découle ---------- */
  const aMonter = o => [...E.querySelectorAll(o.sel + " .sf-deck")].find(d => !d.dataset.ok);
  function monte(o) {
    o = o && o.looks ? o : BASE; if (!rangees.includes(o)) rangees.push(o);
    const deck = aMonter(o), R = deck && deck.closest(".sf"); if (!deck) return; deck.dataset.ok = "1";
    const L = o.looks, N = L.length, tour = d => ((d % N) + N + N / 2) % N - N / 2;   /* l'écart le plus court entre deux looks, quand on tourne en rond */
    const C = [...deck.querySelectorAll(".sf-c")], A = [...R.querySelectorAll(".sf-amb img")], CH = [...deck.querySelectorAll(".sf-ch")], nom = deck.querySelector(".sf-nom span");
    const neuf = o.arrive ? o.entre : !o.deja; o.deja = true; o.entre = false; clearInterval(o.auto);
    const M = !neuf && o.arrive && !doux.matches && o.mvt && performance.now() - o.mvt.t < 1000 ? o.mvt : null; o.mvt = null;
    /* À GARDER (Marie, 22/12 : « il est pas figé […] cet effet-là, je veux vraiment qu'il reste », D391) : à l'ouverture de « Mon site », la rangée arrive en glissant
       (le dernier look, Cœurs chromés, puis elle se pose sur le premier, Miami ; jusqu'au 23/12 : Tropical holo puis Gelée rose), puis elle avance toute seule. Ne pas l'enlever, ne pas le raccourcir, pas de fondu à la place. */
    let p = M ? M.p : neuf && !doux.matches ? o.ici - 0.9 : o.ici, v = 0, cible = o.ici, raf = 0, G = null, devant = -1, RES = .62, AMO = 1;
    let cw = 200, ch = 430, pas = 100;
    const vivant = () => deck.isConnected, FV = A.map(() => null), IL = C.map(c => c.querySelector("img[data-s]")), CV = C.map(() => null), CZ = C.map(() => null), CO = C.map(() => null);   /* ce qui est déjà écrit : on ne réécrit que ce qui change */
    /* les tailles : lues une fois (et quand l'écran change), jamais à chaque image */
    const mesure = () => { cw = C[0].offsetWidth || 200; ch = C[0].offsetHeight || 430; pas = Math.min(cw * (o.ecart || .8), (deck.clientWidth || 390) * (o.ecart ? .62 : .5));
      CH.forEach((x, k) => { const P = PLACES[k]; x.style.width = x.style.height = (cw * P[2]).toFixed(0) + "px"; x.style.left = `calc(50% + ${(cw * P[0]).toFixed(0)}px)`; x.style.top = `calc(50% + ${(ch * P[1]).toFixed(0)}px)`; x.style.setProperty("--r", P[3] + "deg"); }); };
    /* sous la barre du bas : même place, même arrondi (mesurés sur la vraie barre) */
    const sousBarre = () => { const nav = E.querySelector(":scope>nav.ong") || E.querySelector("nav.ong"), amb = R.querySelector(".sf-amb"); if (!nav || !amb || o.sansBarre) return; let b = amb.querySelector(".sf-sb"); if (!b) { b = document.createElement("div"); b.className = "sf-sb"; amb.appendChild(b); }
      const rn = nav.getBoundingClientRect(), ra = amb.getBoundingClientRect(), k = ra.width / amb.offsetWidth || 1;
      b.style.left = ((rn.left - ra.left) / k).toFixed(1) + "px"; b.style.top = ((rn.top - ra.top) / k).toFixed(1) + "px"; b.style.width = (rn.width / k).toFixed(1) + "px"; b.style.height = (rn.height / k).toFixed(1) + "px"; b.style.borderRadius = getComputedStyle(nav).borderRadius; };

    function pose() {
      for (let i = 0; i < N; i++) { const d = tour(i - p), a = Math.abs(d), c = C[i];
        if (IL[i] && a < LOIN) { IL[i].src = IL[i].dataset.s; IL[i] = null; }
        if (a > 2.3) { if (CV[i] !== 0) { CV[i] = 0; c.style.visibility = "hidden"; } continue; }
        if (CV[i] !== 1) { CV[i] = 1; c.style.visibility = ""; }
        const z = Math.min(a, 2) * 70, zi = 100 - Math.round(a * 20), op = a > 1.5 ? borne(1 - (a - 1.5) / .8, 0, 1).toFixed(3) : "";
        c.style.transform = `translate(-50%,-50%) translate3d(${(d * pas * (1 + z / PERSP)).toFixed(1)}px,0,${(-z).toFixed(1)}px) rotateY(${(-borne(d, -1, 1) * 22).toFixed(2)}deg) scale(${(1 - Math.min(a, 1) * .15 - Math.max(0, a - 1) * .07).toFixed(4)})`;
        if (CZ[i] !== zi) { CZ[i] = zi; c.style.zIndex = zi; }
        if (CO[i] !== op) { CO[i] = op; c.style.opacity = op; } }
      /* le fond : le look de gauche dessous, celui de droite arrive par-dessus à mesure qu'on glisse (jamais de trou entre les deux) */
      const g = Math.floor(p), f = p - g, ig = ((g % N) + N) % N, id = (ig + 1) % N;
      for (let i = 0; i < N; i++) { const o = i === ig ? 1 : i === id ? f : 0, vu = o > 0;
        if (FV[i] !== vu) { FV[i] = vu; A[i].style.visibility = vu ? "visible" : "hidden"; }   /* les autres ne sont pas dessinées du tout */
        if (vu) { A[i].style.opacity = o.toFixed(3); A[i].style.zIndex = i === id ? 2 : 1; } }
      /* le look de devant : son nom, la couleur des textes, ses charms */
      const n = ((Math.round(p) % N) + N) % N;
      if (n !== devant) { devant = n; nom.textContent = L[n].n; R.classList.toggle("sf-sombre", !!L[n].s); R.style.setProperty("--voile", L[n].v || 0); o.devant(L[n], R, n); if (o.bouge) o.bouge(R, n);
        CH.forEach((x, k) => { const c = (L[n].c || [])[k]; x.style.backgroundImage = c ? `url(${D}charms/${c}.webp)` : "none"; x.dataset.la = c ? "1" : ""; }); }
      /* les charms tiennent à la carte de devant : ils se posent quand elle est en place, ils s'effacent dès qu'elle part */
      const pres = Math.abs(p - Math.round(p)) < .16;
      CH.forEach(x => { const vu = pres && !!x.dataset.la; if (x.classList.contains("sf-vu") !== vu) x.classList.toggle("sf-vu", vu); });
    }

    /* le ressort (réponse RES en secondes, amortissement AMO : 1 = sans rebond) ; il repart toujours de la position et de la vitesse du moment */
    function anime(vers, v0, res, amo) { cible = vers; o.ici = ((Math.round(vers) % N) + N) % N; if (v0 != null) v = v0; RES = res || .42; AMO = amo || .82; deck.dataset.repos = "0"; if (raf) return; let t0 = 0;
      const img = t => { if (!vivant()) { raf = 0; return; } let dt = t0 ? Math.min(.1, Math.max(.001, (t - t0) / 1000)) : 1 / 60; t0 = t;
        /* le ressort avance au vrai temps, par petits pas : sur un téléphone qui rame un instant, il saute des images mais ne ralentit pas */
        for (const w = 2 * Math.PI / RES; dt > 0; dt -= 1 / 120) { const h = Math.min(dt, 1 / 120); v += (-w * w * (p - cible) - 2 * AMO * w * v) * h; p += v * h; }
        if (Math.abs(p - cible) < .002 && Math.abs(v) < .02) { p = cible; v = 0; raf = 0; o.mvt = null; pose(); deck.dataset.repos = "1"; if (o.repos) o.repos(R, o.ici); return; }
        pose(); if (o.arrive) o.mvt = { p, v, vers: cible, res: RES, amo: AMO, t: performance.now() }; raf = requestAnimationFrame(img); };
      raf = requestAnimationFrame(img); }
    const arrete = () => { o.mvt = null; if (raf) { cancelAnimationFrame(raf); raf = 0; } };

    /* le doigt */
    deck.addEventListener("pointerdown", e => { if (e.button) return; o.touche = true; clearInterval(o.auto);
      arrete();   /* rattrapée en plein mouvement : elle reste où elle est, sous le doigt */
      G = { id: e.pointerId, x0: e.clientX, y0: e.clientY, p0: p, h: [[e.timeStamp, e.clientX]], sens: 0, c: e.target.closest(".sf-c"), bouge: Math.abs(v) > .6 }; deck.dataset.repos = "0"; });
    deck.addEventListener("pointermove", e => { if (!G || e.pointerId !== G.id) return; const dx = e.clientX - G.x0, dy = e.clientY - G.y0;
      if (!G.sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        /* 23/12 puis 25/12 (Marie, vidéo de « Mon site » : « je veux pas que ça bouge de haut en bas quand je glisse les photos ») : un doigt posé sur les photos ne fait jamais monter
           ni descendre la page, sur les 3 rangées ; un geste de travers fait glisser aussi. La page se fait défiler partout ailleurs (titre, bouton, dessous). */
        G.loin = true; if (Math.abs(dx) < 8) return; G.sens = 1;
        try { deck.setPointerCapture(G.id); } catch (x) {} G.x0 = e.clientX; G.p0 = p; G.h = []; }   /* pas de saut au départ : on compte à partir d'ici */
      if (G.sens !== 1) return;
      p = G.p0 - (e.clientX - G.x0) / pas; G.h.push([e.timeStamp, e.clientX]); if (G.h.length > 6) G.h.shift(); pose(); });
    const lache = e => { if (!G || e.pointerId !== G.id) return; const g = G; G = null;
      if (g.sens === 1) { const h = g.h.filter(x => e.timeStamp - x[0] < 120), a = h[0], b = h[h.length - 1];
        const vx = h.length > 1 && b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) * 1000 : 0, vl = -vx / pas;   /* la vitesse du doigt, en looks par seconde */
        /* là où le geste allait (comme un défilement qui ralentit), puis le look le plus proche ; 2 looks au plus par geste */
        const but = borne(Math.round(p + vl * .17), Math.round(g.p0) - 2, Math.round(g.p0) + 2);
        anime(but, vl, doux.matches ? .3 : .42, doux.matches ? 1 : .82); return; }
      if (g.sens === 0 && !g.loin && !g.bouge && g.c && e.type === "pointerup") { const d = Math.round(tour(+g.c.dataset.i - p));
        if (d) anime(Math.round(p) + d, 0, .45, 1);   /* un look de côté : il vient devant, sans rebond (elle n'a rien lancé) */
        else o.va(R, L[o.ici]); return; }   /* celui de devant : on y va */
      anime(Math.round(p), 0, .4, 1); };
    deck.addEventListener("pointerup", lache); deck.addEventListener("pointercancel", lache);
    ["touchstart", "touchmove"].forEach(k => deck.addEventListener(k, e => e.stopPropagation(), { passive: true }));   /* aucun autre geste de l'appli ne s'en mêle */
    o.courant = () => { if (!vivant()) { o.courant = null; return; } mesure(); pose(); sousBarre(); };   /* l'écran tourne ou change de taille */

    /* elle arrive sur l'onglet : la rangée arrive en glissant, à chaque fois. Écran seulement redessiné par l'appli : tout est en place dès la 1re image, sans rien rejouer */
    deck.dataset.repos = "1"; if (!neuf) R.classList.add("sf-net", "sf-la");
    mesure(); pose(); sousBarre(); setTimeout(() => { if (o.courant && vivant()) o.courant(); }, 600);
    if (neuf) requestAnimationFrame(() => { R.classList.add("sf-la"); if (!doux.matches) anime(o.ici, 0, .7, 1); });
    else { if (M) anime(M.vers, M.v, M.res, M.amo); requestAnimationFrame(() => requestAnimationFrame(() => R.classList.remove("sf-net"))); }
    /* elle avance toute seule tant qu'elle n'a pas touché */
    if (o.avance && !o.touche && !doux.matches) o.auto = setInterval(() => { if (!vivant() || o.touche) return clearInterval(o.auto); if (!document.hidden && !G) anime(Math.round(p) + 1, null, .85, 1); }, 2600);
    o.fige = () => { arrete(); clearInterval(o.auto); G = null; return C; };   /* 24/12 : elle a touché « Essayer mon site » : la rangée ne bouge plus (essayer-entree.js) */
    o.saute = i => { if (!vivant()) return; arrete(); G = null; v = 0; p = cible = o.ici = i; devant = -1; deck.dataset.repos = "1"; pose(); if (o.repos) o.repos(R, i); };   /* cette carte devant, tout de suite, sans mouvement */
    o.pose = () => { if (vivant()) { devant = -1; pose(); } };   /* une carte a changé (nom, « sur ton site ») : on réécrit celui de devant */
  }

  /* dès que l'écran est posé (avant même la prochaine image) : seulement s'il a déjà sa taille, sinon monte() s'en charge juste après */
  const tot = o => { o = o && o.looks ? o : BASE; const d = aMonter(o); if (d && d.clientWidth) monte(o); };
  window.__siteDefile = { fige: n => { const C = BASE.fige && BASE.fige(), i = LOOKS.findIndex(l => l.n === n); return C && C[i]; }, /* le look qu'elle a VRAIMENT mis devant avec son doigt (rien si la rangée a seulement avancé toute seule) */ choisi: () => BASE.touche ? LOOKS[BASE.ici].n : "", fond, scene, monte, tot, looks: () => LOOKS.map(l => l.n), ton: n => { const l = LOOKS.concat(ANCIENS).find(x => x.n === n); return l ? { s: !!l.s, v: l.v || 0 } : null; }, img: (n, flou) => D + slug(n) + (flou ? "-flou" : "") + ".webp", charms: charmsDe, /* 24/12 : la grande image du défilé (ta-story.js) */ grand: n => LOOKS.some(l => l.n === n) ? F + slug(n) + ".webp" : D + slug(n) + ".webp" };

  /* une nouvelle pro sans site : la 1re image arrive pendant qu'elle regarde son Accueil (l'onglet s'ouvre sans carte blanche) */
  setTimeout(() => { try { if (typeof S !== "undefined" && S.user && !S.site) [0, 1, N - 1].forEach(i => { new Image().src = F + slug(LOOKS[i].n) + ".webp"; new Image().src = D + slug(LOOKS[i].n) + "-flou.webp"; }); } catch (e) {} }, 5000);

  const st = document.createElement("style");
  st.textContent = `
/* le fond : le look de devant, très flou, sur tout l'écran ; deux voiles pour que les textes se lisent (clair ou sombre) */
html #E .po.sf{background:#EEF2F7;overflow:hidden}
html #E .sf>*{position:relative;z-index:1}
html #E .sf .sf-amb{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}
html #E .sf .sf-amb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;visibility:hidden;will-change:opacity}   /* images déjà floues (120 px) : aucun flou à calculer sur le téléphone */
html #E .sf .sf-amb i{position:absolute;inset:0;z-index:3;transition:opacity .35s ease}
html #E .sf .sf-v1{opacity:var(--voile,0);background:linear-gradient(180deg,rgba(255,255,255,.62) 0,rgba(255,255,255,.3) 24%,rgba(255,255,255,.12) 55%,rgba(255,255,255,.5) 80%,rgba(255,255,255,.66) 100%)}
html #E .sf .sf-v2{background:linear-gradient(180deg,rgba(14,10,34,.5) 0,rgba(14,10,34,.2) 26%,rgba(14,10,34,.1) 55%,rgba(14,10,34,.42) 82%,rgba(14,10,34,.55) 100%);opacity:0}
html #E .sf.sf-sombre .sf-v1{opacity:0}html #E .sf.sf-sombre .sf-v2{opacity:1}
/* la barre du bas de l'appli est en verre : sur un look sombre ses dessins bleu nuit ne se lisent plus → un fond blanc juste dessous, seulement sur cet écran */
html #E .sf .sf-sb{position:absolute;z-index:4;background:#fff;opacity:0;transition:opacity .35s ease}
html #E .sf.sf-sombre .sf-sb{opacity:.82}
/* les textes */
html #E .po.sf .sd-h{font:700 30px/1.06 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:#1C2B4B!important;-webkit-text-fill-color:currentColor!important;transition:color .35s ease}
html #E .po.sf .sd-p{margin-top:8px;font-size:14.5px;color:#2C3A57;transition:color .35s ease}
html #E .po.sf .st-sous{margin:10px auto 0;max-width:330px;font:400 14px/1.35 Jost,sans-serif;color:#2C3A57;text-align:center;text-wrap:balance;transition:color .35s ease}
html #E .po.sf.sf-sombre .sd-h{color:#fff!important}
html #E .po.sf.sf-sombre .sd-p,html #E .po.sf.sf-sombre .st-sous{color:rgba(255,255,255,.9)}
/* 26/12 (Marie, sur la vidéo : « ça saute ») : la règle des boutons d'apple.css passait devant, le bouton changeait de couleur d'un coup au lieu de fondre avec le titre */
html body #E#E .sf .po-btn.nacre{transition:background-color .35s ease,color .35s ease,transform .12s cubic-bezier(.23,1,.32,1);box-shadow:0 14px 28px -14px rgba(20,24,50,.55)}
html #E .sf.sf-sombre .po-btn.nacre{background:#fff;color:#1C2B4B}
html #E .sf .po-bas{padding-top:16px}
/* 23/12 (Marie : « je veux pas que ça glisse en haut et en bas ce truc […] quand elle swipe, c'est plus stylé ») : « Ton site va faire des jalouses. » ne glisse
   QUE sur les côtés. Avant : actualise.js rend chaque écran défilable d'1 px (le rebond de l'iPhone, voulu ailleurs), et la rangée laissait le doigt faire monter
   la page (pan-y). Ici tout tient dans l'écran : rien à faire défiler, donc ni rebond ni page qui monte. Seulement cet écran-là : son site en grand (.sv) a une suite dessous. */
html #E .vue:has(>.sd-bienv.sf){overflow:hidden;overscroll-behavior:none;touch-action:none}
html #E .vue:has(>.sd-bienv.sf)::before{content:none}
html #E .sd-bienv.sf,html #E .sd-bienv.sf *,html #E .sd-bienv.sf .sf-deck{touch-action:none}
/* la rangée */
html #E .sf .sd-scene{margin:14px -22px 0;width:auto;align-self:stretch;align-items:stretch}
html #E .sf .sf-deck{position:relative;flex:1;min-width:0;height:100%;perspective:1100px;perspective-origin:50% 50%;touch-action:none;cursor:grab;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;opacity:0;transition:opacity .4s ease}
html #E .sf.sf-la .sf-deck{opacity:1}
html #E .sf.sf-net,html #E .sf.sf-net *{transition:none!important}   /* l'appli vient de redessiner l'écran : tout se pose d'un coup, rien ne se rejoue */
html #E .sf .sf-deck:active{cursor:grabbing}
html #E .sf .sf-c{position:absolute;left:50%;top:calc(50% - 13px);height:calc(100% - 42px);aspect-ratio:390/844;border-radius:11%/5.1%;overflow:hidden;background:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.95),0 30px 46px -26px rgba(16,20,48,.6);will-change:transform;transform:translate(-50%,-50%);backface-visibility:hidden}
html #E .sf .sf-c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}
/* le nom du look (le même que dans « Choisir un look »), écrit sous la carte de devant */
html #E .sf .sf-nom{position:absolute;left:0;right:0;bottom:0;z-index:300;text-align:center;pointer-events:none;font:700 16px/22px LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:#1C2B4B;transition:color .35s ease}
html #E .sf.sf-sombre .sf-nom{color:#fff}
/* ses charms : posés sur les bords de la carte de devant. Ils arrivent en grossissant un peu (jamais depuis rien), ils partent vite */
html #E .sf .sf-ch{position:absolute;z-index:200;display:block;margin:0;background:center/contain no-repeat;pointer-events:none;transform:translate(-50%,-50%) rotate(var(--r,0deg)) scale(.7);opacity:0;transition:transform .16s cubic-bezier(.23,1,.32,1),opacity .14s cubic-bezier(.23,1,.32,1);filter:drop-shadow(0 8px 10px rgba(16,20,48,.28))}
html #E .sf .sf-ch.sf-vu{transform:translate(-50%,-50%) rotate(var(--r,0deg)) scale(1);opacity:1;transition:transform .45s cubic-bezier(.34,1.56,.64,1),opacity .18s cubic-bezier(.23,1,.32,1)}
html #E .sf .sf-ch[data-k="1"].sf-vu{transition-delay:.06s}html #E .sf .sf-ch[data-k="2"].sf-vu{transition-delay:.12s}
@media (prefers-reduced-motion:reduce){html #E .sf .sf-ch,html #E .sf .sf-ch.sf-vu{transition:opacity .2s ease;transform:translate(-50%,-50%) rotate(var(--r,0deg)) scale(1)}html #E .sf .sf-deck{transition:none}}
@media (max-height:780px){html #E .sf .sf-c{aspect-ratio:390/726}html #E .sf .sf-c img{object-position:50% 64%}}
@media (max-height:720px){html #E .po.sf .sd-p{display:none}html #E .po.sf .sd-h{font-size:27px!important}html #E .po.sf .st-sous{margin-top:8px;font-size:13.5px}html #E .sf .sd-scene{margin-top:10px}html #E .sf .po-bas{padding-top:12px}}
@media (max-height:620px){html #E .po.sf .sd-h{font-size:24px!important}html #E .sf .sf-c{aspect-ratio:390/640}html #E .sf .sf-c img{object-position:50% 58%}html #E .po.sf .st-sous{margin-top:6px;font-size:13px}html #E .sf .sd-scene{margin-top:6px}html #E .sf .po-bas{padding-top:8px}html #E .sf .sf-nom{font-size:14.5px}}`;
  document.head.appendChild(st);
})();
