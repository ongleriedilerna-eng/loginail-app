/* Loginail · D188 (02/12, Marie : « Les 3 », puis « Oui, avec en ligne ») : 3 gestes de l'iPhone. Maquette : site/idees/gestes-apple-0212.html.
   Réglages suivis : compétences « apple-design » et « gestures » (Marie : « Il faut l'utiliser »).
   1 · RETOUR EN GLISSANT DU BORD GAUCHE sur toute fenêtre ouverte par-dessus l'écran (fiche cliente, fiche RDV, Mon salon…) :
       la fenêtre suit le doigt 1 pour 1 (là où on l'a attrapée) ; l'écran de derrière revient en même temps (il se redresse et s'éclaircit,
       calculé à partir de la même position : jamais en décalage) ; on lâche après 35 % de la largeur OU d'un geste rapide → retour, sinon elle revient.
       Au lâcher, un ressort part à la vitesse du doigt ; on peut la rattraper en plein vol. Petite barre rose qui clignote au bord les 3 premières fois.
   2 · LE HAUT DES ÉCRANS, COMME APPLE (18/12, remplace « le titre qui monte » de D329) — Accueil, Clientèle, Mon site, Réglages :
       le grand titre défile avec la page ; passé sous le haut, bande en verre + petit titre au milieu (fondu 0,2 s). Toucher la bande = remonter en haut.
   3 · APPUI LONG (0,45 s) SUR UN RENDEZ-VOUS : « tic », écran flouté, la carte se soulève, menu Appeler / Envoyer un SMS / Déplacer / Annuler le rendez-vous
       (ce sont les boutons qui existent déjà dans l'appli). Bouger le doigt avant 0,45 s = rien. Dans le Planning, si on bouge APRÈS l'ouverture,
       le menu se referme et le rendez-vous suit le doigt (glisser pour déplacer, comme avant). Toucher à côté (ou Échap) = fermer.
       Sur une CLIENTE : le menu qui existait (Épingler · Modifier · Supprimer, modules/epingle.js) prend le même dessin, avec Appeler / SMS en plus.
   « Réduire les animations » : le doigt est toujours suivi (c'est elle qui bouge), mais au lâcher plus de ressort : un court fondu. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const tic2 = g => { try { window.tic && window.tic(g); } catch (e) {} };
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));

  const CSS = `
/* 1 · la barre du bord */
#E .gi-indice{position:absolute;left:5px;top:50%;width:4px;height:64px;margin-top:-32px;border-radius:4px;background:color-mix(in srgb,var(--v-acc,#B5475E) 45%,transparent);
  z-index:90;pointer-events:none;opacity:0;animation:gi-indice 2.2s .45s ease-in-out 2}
@keyframes gi-indice{0%,100%{opacity:0;transform:translateX(0)}30%{opacity:1}60%{opacity:1;transform:translateX(12px)}}
/* 2 · le haut des écrans (18/12, comme Apple) : la bande en verre (sous l'encoche + 52 px) et le petit titre au milieu (couleurs de l'appli de la pro) */
#E .gi-bande{position:absolute;left:0;right:0;top:0;z-index:60;height:calc(env(safe-area-inset-top,0px) + 52px);pointer-events:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .gi-bande.gi-vu{pointer-events:auto}
#E .gi-verre{position:absolute;inset:0;opacity:0;background:color-mix(in srgb,var(--n9-fond,var(--v-c,#EEF3F8)) 84%,transparent);
  -webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%)}
#E .gi-verre::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(28,43,75,.07);opacity:calc(1 - var(--gi-acc,0))}
/* 18/12 : le petit titre au milieu de la bande (17 px, comme la barre de navigation de l'iPhone), en fondu court */
#E .gi-verre{transition:opacity .2s ease}
#E .gi-bande.gi-v .gi-verre{opacity:1}
#E .gi-pt{position:absolute;left:56px;right:56px;bottom:0;height:52px;display:flex;align-items:center;justify-content:center;
  font:700 14.17px/22px LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,var(--v-fonce,#1C2B4B));
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0;transition:opacity .2s ease}
#E .gi-bande.gi-t .gi-pt{opacity:1}
/* 25/12 (Marie : « quand je descends que ça s'enlève, et si je monte que ça se réaffiche ») : en descendant, le petit titre et son verre montent sous le
   haut de l'écran ; il ne reste du verre que derrière l'heure et la batterie de l'iPhone (l'encoche ; rien du tout dans Safari). En remontant, ils reviennent.
   Même durée et même courbe que la recherche de Clientèle (plus-fin.js) : les deux bougent ensemble. */
#E .gi-bande{overflow:hidden}
#E .gi-verre{transition:opacity .2s ease,transform .34s cubic-bezier(.32,.72,0,1)}
#E .gi-pt{transition:opacity .2s ease,transform .34s cubic-bezier(.32,.72,0,1)}
#E .gi-bande.gi-cache{pointer-events:none}
#E .gi-bande.gi-cache :is(.gi-verre,.gi-pt){transform:translateY(-52px)}
#E .gi-bande.gi-cache .gi-pt{opacity:0}
#E .gi-bande.gi-cache.gi-vu .gi-verre{pointer-events:auto}   /* toucher l'heure : remonter tout en haut, comme sur l'iPhone */
@media (prefers-reduced-motion:reduce){#E .gi-verre,#E .gi-pt{transition:none}#E .gi-pt{transition:opacity .2s ease}}
/* 24/12 (Marie : « clientèle, il vient vraiment plus tard et du coup ça fait un gros bug ») : avant, la bande s'éteignait dès qu'une fiche s'ouvrait
   et revenait en fondu après sa fermeture, alors que le reste de l'écran (et la recherche) était déjà là. Maintenant elle fait partie de l'écran :
   elle s'avance et revient avec lui (mêmes valeurs qu'apple.css, partie 11), sous le voile. */
html #E#E .gi-bande{transform-origin:var(--ox,50%) var(--oy,340px);transition:transform .48s cubic-bezier(.32,.72,0,1),opacity .2s ease}
#E .gi-verre{border-radius:inherit}
html #E#E.fe .gi-bande{transform:scale(var(--avance,1.045));pointer-events:none}
html #E#E.fe.md-place .gi-bande{opacity:0!important}
@media (prefers-reduced-motion:reduce){html #E#E .gi-bande{transition:opacity .2s ease}html #E#E.fe .gi-bande{transform:none}}
/* 3 · le menu de l'appui long (rendez-vous) et celui des clientes (epingle.js) : même dessin */
.gi-voile,.ep-voile{position:fixed;inset:0;z-index:300;background:rgba(246,243,239,.32)!important;-webkit-backdrop-filter:blur(14px) saturate(140%);backdrop-filter:blur(14px) saturate(140%);
  animation:gi-voile .22s ease-out both}
@keyframes gi-voile{from{opacity:0}}
.gi-carte{position:fixed;z-index:301;margin:0!important;pointer-events:none;transform-origin:center;box-shadow:0 18px 40px rgba(120,60,70,.24)!important;
  transition:transform .4s cubic-bezier(.25,1.25,.5,1),opacity .2s;background-color:#fff}
.gi-menu,.ep-menu{position:fixed;z-index:302!important;width:250px;max-width:calc(100vw - 32px);border-radius:16px!important;padding:0!important;overflow:hidden;
  background:rgba(255,255,255,.94)!important;-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);
  box-shadow:0 12px 40px rgba(0,0,0,.18)!important;font-family:Jost,system-ui,sans-serif;
  animation:gi-menu .32s cubic-bezier(.25,1.2,.5,1) both}
@keyframes gi-menu{from{opacity:0;transform:scale(.5)}}
.gi-menu button,.ep-menu button{display:flex!important;justify-content:space-between;align-items:center;gap:10px;width:100%;border:0;border-top:1px solid rgba(30,28,27,.08)!important;
  border-radius:0!important;background:none;font:400 16px Jost,system-ui,sans-serif!important;color:var(--v-fonce,#1E1C1B);padding:13px 16px!important;text-align:left;cursor:pointer}
.ep-menu button{flex-direction:row-reverse}
.gi-menu button:first-child,.ep-menu .ep-nom+button{border-top:0!important}
.gi-menu button:active,.ep-menu button:active{background:rgba(0,0,0,.05)!important}
.gi-menu button svg,.ep-menu button svg{flex:none;width:19px;height:19px}
.gi-menu .gi-sep{height:7px;background:rgba(0,0,0,.05)}
.gi-menu button.rouge,.ep-menu button.rouge{color:#C0392B!important}
.ep-menu .ep-nom{padding:10px 16px 6px!important;font-size:12.5px}
html.gi-tenu,html.gi-tenu *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}
#E [data-rdv].gi-presse{transform:scale(.97);transition:transform .45s cubic-bezier(.2,.8,.2,1) .13s}
#E .gi-leve{visibility:hidden}
@media (prefers-reduced-motion:reduce){
  #E .gi-indice{animation:none;opacity:.8;transition:opacity .4s}
  .gi-voile,.ep-voile,.gi-menu,.ep-menu{animation-name:gi-voile!important;animation-duration:.15s!important}
  .gi-carte{transition:none}
  #E [data-rdv].gi-presse{transform:none}
}
@media (prefers-reduced-transparency:reduce){
  #E .gi-verre{background:var(--n9-fond,var(--v-c,#EEF3F8));-webkit-backdrop-filter:none;backdrop-filter:none}
  .gi-voile,.ep-voile{background:rgba(246,243,239,.9)!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  .gi-menu,.ep-menu{background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}
}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="gestes-iphone">${CSS}</style>`);

  /* ---------- un ressort (compétence apple-design : « réponse » + « amorti ») qui part de la position et de la vitesse actuelles ---------- */
  function ressort(x0, cible, v0, { amorti = 1, reponse = 0.32 }, image, fin) {
    const k = Math.pow(2 * Math.PI / reponse, 2), c = 4 * Math.PI * amorti / reponse;
    let x = x0, v = v0, t = performance.now(), id = 0, fini = false;
    const pas = now => {
      let dt = Math.min(0.1, (now - t) / 1000); t = now;   /* le ressort suit l'horloge, même si une image arrive en retard */
      while (dt > 0) { const h = Math.min(dt, 1 / 240); v += (-k * (x - cible) - c * v) * h; x += v * h; dt -= h; }
      if (Math.abs(x - cible) < 0.4 && Math.abs(v) < 8) { x = cible; image(x); fini = true; return fin && fin(); }
      image(x); if (!fini) id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return { stop: () => { cancelAnimationFrame(id); fini = true; }, x: () => x, v: () => v, fini: () => fini };
  }
  /* la vitesse au lâcher : les derniers mouvements (≈ 80 ms), pas seulement le dernier */
  const vitesse = h => { const n = h.length; if (n < 2) return 0; const a = h.find(p => h[n - 1].t - p.t <= 80) || h[0], b = h[n - 1]; return b.t > a.t ? (b.x - a.x) / (b.t - a.t) * 1000 : 0; };

  /* ================= 1 · retour en glissant du bord gauche ================= */
  const BORD = 24;
  let B = null, R = null;          /* B : le doigt ; R : le ressort en cours */
  const pieces = () => ({ f: E.querySelector(".feuille"), voile: E.querySelector(":scope>.voile"), vue: E.querySelector(":scope>.vue.on"), ong: E.querySelector(":scope>.ong"), haut: E.querySelector(":scope>.gi-bande") });
  const largeur = () => E.offsetWidth || 393;
  /* une seule position → tout le reste en découle (la fenêtre, le voile, l'écran de derrière) */
  /* 14/12 : la place de départ de la fenêtre, lue sur elle (fenêtre de verre : translateY(-50%) ; page « Partager mes dispos » : aucune).
     Écrit en « important » : la page « Partager mes dispos » (v9-rdv.js) bloque sinon tout déplacement (transform:none!important), elle ne suivait pas le doigt. */
  let BASE = "";
  /* 23/12 (Marie : « dans semi-renforcé, le geste avec le pouce de gauche à droite devrait faire un retour ») : quand il y a une fenêtre d'avant
     (flèche ‹), le geste y revient au lieu de tout fermer. La fenêtre d'avant est posée dessous et arrive avec le doigt (fleche-retour.js __rfGeste). */
  let RT = null, CP = null, HC = 0, tCP = 0;
  const oteCopie = () => { clearTimeout(tCP); if (CP) CP.remove(); CP = null; };
  const poseCopie = p => { if (CP) CP.style.setProperty("transform", `translate(${-0.28 * largeur() * (1 - p)}px,${HC * (1 - p)}px)${BASE}`, "important"); };
  function pose(x) {
    const { f, voile, vue, ong, haut } = pieces(); if (!f) return;
    const p = borne(x / largeur(), 0, 1);
    f.style.setProperty("transition", "none", "important"); f.style.setProperty("transform", `translateX(${x}px)${BASE}`, "important");
    if (RT) { poseCopie(p); return; }   /* l'écran de derrière et le voile ne bougent pas : une fenêtre reste ouverte */
    if (voile) { voile.style.transition = "none"; voile.style.opacity = String(1 - p); }
    if (doux.matches) return;   /* moins d'animations : l'écran derrière ne bouge pas */
    const fond = `scale(${1 + 0.045 * (1 - p)})`;   /* apple.css, partie 11 : il se repose pendant qu'elle part */
    [vue, haut].forEach(n => { if (n) { n.style.transition = "none"; n.style.transform = fond; } });
  }
  function nettoie() {
    const { f, voile, vue, ong, haut } = pieces();
    [voile, vue, ong, haut].forEach(el => { if (el) { el.style.transition = "none"; el.style.transform = ""; el.style.opacity = ""; el.style.borderRadius = ""; } });
    if (f) { f.style.setProperty("transition", "none", "important"); f.style.transform = ""; f.style.removeProperty("z-index"); }
    void E.offsetWidth;
    [f, voile, vue, ong, haut].forEach(el => { if (el) el.style.transition = ""; });
    E.querySelectorAll(":scope>.vue").forEach(v => { if (v !== vue && v.style.transform) v.style.transform = v.style.borderRadius = v.style.transition = ""; });   /* un écran quitté pendant le geste */
  }
  /* sortie sur le côté : on affiche vraiment la fenêtre d'avant sous sa copie, puis on enlève la copie (rien ne clignote) */
  function revenue() {
    const r = RT; RT = null;
    if (CP) { CP.style.setProperty("z-index", "83", "important"); CP.style.setProperty("transform", BASE.trim() || "none", "important"); }
    try { r.va(); } finally { nettoie(); tCP = setTimeout(oteCopie, 160); }
  }
  function lache(v) {
    const W = largeur(), x = B.x, va = v;
    B = null; document.documentElement.classList.remove("gi-tenu");
    const part = x > W * 0.35 || (va > 500 && x > 8);   /* loin, ou un geste rapide */
    /* 24/12 (Marie : « quand je ferme Nouveau rendez-vous, le clavier il suit pas, il suit plus tard ») :
       le clavier part en même temps que la fenêtre, pas une fois qu'elle est sortie */
    if (part) { const { f } = pieces(); if (f) { const a = document.activeElement; if (a && a !== document.body && (f.contains(a) || (a.tabIndex === -1 && /^(INPUT|TEXTAREA)$/.test(a.tagName) && E.contains(a))) && a.blur) a.blur();   /* ou la case cachée qui tient le clavier pendant qu'elle arrive (nouveau-rdv.js, poseCurseur) */ } }
    if (RT && part && !RT.reste && doux.matches) return revenue();
    if (RT && part && !RT.reste) { R = ressort(x, W + 24, Math.max(va, 600), { amorti: 1, reponse: 0.3 }, x => { pose(x); if (x >= W && R) { R.stop(); R = null; revenue(); } }, () => { if (R) { R = null; revenue(); } }); return; }   /* 23/12 : sortie de l'écran = la liste est là tout de suite, on peut la toucher */
    if (RT) {   /* pas assez loin : elle revient ; ou elle a écrit quelque chose : elle revient et la question se pose */
      const r = RT, fin = () => { R = null; RT = null; oteCopie(); nettoie(); if (part) r.va(); };
      if (doux.matches) fin(); else R = ressort(x, 0, part ? 0 : va, { amorti: 1, reponse: 0.28 }, pose, fin);
      return;
    }
    if (doux.matches) {   /* réduire les animations : pas de ressort, un court fondu */
      if (part) { const { f } = pieces(); if (f) { f.style.setProperty("transition", "opacity .18s", "important"); f.style.opacity = "0"; } setTimeout(() => { E.__giFerme = Date.now(); ferme(); requestAnimationFrame(() => { nettoie(); const g = pieces().f; if (g) g.style.opacity = ""; }); }, 180); }
      else nettoie();
      return;
    }
    if (part) {
      R = ressort(x, W + 24, Math.max(va, 600), { amorti: 1, reponse: 0.3 }, pose, () => {
        R = null; pose(W + 24);
        E.__giFerme = Date.now();                  /* 14/12 : vitre-bas.js ne la fait pas revenir pour la rentrer dans le rond */
        ferme();                                   /* la fenêtre est déjà sortie : on la range sans qu'elle redescende */
        requestAnimationFrame(nettoie);
      });
    } else {
      /* retour : rapide, sans rebond (rien n'a été lancé) */
      R = ressort(x, 0, va, { amorti: 1, reponse: 0.28 }, pose, () => { R = null; nettoie(); });
    }
  }
  const dansFeuille = t => t && t.closest && t.closest(".feuille") && E.contains(t);
  /* 24/12 (Marie : « quand je glisse le pouce de gauche à droite pour voir les prochains rendez-vous, des fois, sans faire exprès, ça me ferme la page ») :
     une rangée qui défile de côté (les rendez-vous de la fiche, les photos, les raccourcis de dates…) garde son glissé, même quand le pouce part du bord
     de l'écran. petite = une rangée dans la fenêtre ; sinon c'est une page entière qu'on tourne (là, sur la 1re page, le bord fait toujours « retour »).
     Sert aussi à feuille-pouce.js. null = le pouce n'est pas sur une rangée qui défile. */
  window.__rangeeDeCote = t => {
    const f = t && t.closest && t.closest(".feuille"); if (!f) return null;
    for (let n = t; n && n !== f; n = n.parentElement)
      if (n.scrollWidth > n.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return { petite: n.offsetHeight < f.clientHeight * .5, avancee: n.scrollLeft > 1 };
    return null; };
  function debutBord(x, y, cible, e) {
    if (!E.classList.contains("fe") || !dansFeuille(cible)) return false;
    const z = zoomDe(), gx = (x - E.getBoundingClientRect().left) / z;
    if (R && !R.fini()) {   /* rattrapée en plein vol : on repart de là où elle est */
      const x0 = R.x(); R.stop(); R = null;
      B = { x0: x, y0: y, base: x0, x: x0, on: true, h: [{ x: x0, t: performance.now() }] };
      document.documentElement.classList.add("gi-tenu"); return true;
    }
    /* 17/12 : les jours de « Nouveau rendez-vous » glissent d'une semaine à l'autre : la fenêtre ne part pas avec eux */
    if (cible.closest(".nr-bande, .nr-pg, .urs-bas, .urs-page")) return false;   /* 18/12 : le petit planning de l'heure aussi (périodes d'à côté) ; 20/12 : le rond « Tous les mois / Tous les 3 mois » de la déclaration URSSAF et sa page qu'on tourne au pouce */
    /* 14/12 : la page « Partager mes dispos » se referme en glissant à droite de partout, pas seulement depuis le bord (mes-dispos.js dit où) */
    if (gx > BORD && !(window.__mdGlisseFerme && window.__mdGlisseFerme(cible)) && !(window.__rfPartout && window.__rfPartout(cible))) return false;
    const rg = window.__rangeeDeCote(cible); if (rg && (rg.petite || rg.avancee)) return false;   /* 24/12 : elle fait défiler ses rendez-vous, pas « retour » */
    B = { x0: x, y0: y, base: 0, x: 0, on: false, h: [] }; return false;
  }
  function bougeBord(x, y, e) {
    if (!B) return;
    if (!B.on && window.__feuilleTiree && window.__feuilleTiree()) { B = null; return; }   /* 23/12 : elle descend déjà avec le pouce (feuille-pouce.js) */
    const z = zoomDe(), dx = (x - B.x0) / z, dy = (y - B.y0) / z;
    if (!B.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { B = null; return; }   /* elle fait défiler la fenêtre */
      if (dx < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      B.on = true; B.x0 = x; document.documentElement.classList.add("gi-tenu");
      { const f = pieces().f, t = f ? getComputedStyle(f).transform : "none"; BASE = t && t !== "none" ? " " + t : "";
        oteCopie(); RT = (window.__rfGeste && window.__rfGeste()) || null;
        if (RT && !RT.reste && !doux.matches) { CP = RT.copie(); if (CP) { HC = Math.max(0, CP.offsetHeight - f.offsetHeight); f.style.setProperty("z-index", "82", "important"); } } }    /* à partir d'ici, plus de saut : on part de 0 */
      const i = E.querySelector(".gi-indice"); if (i) i.remove();
    }
    if (e.cancelable) e.preventDefault(); e.stopPropagation();
    const brut = B.base + (x - B.x0) / z;
    B.x = brut < 0 ? -Math.sqrt(-brut) * 2 : brut;   /* trop à gauche : ça résiste (élastique) */
    B.h.push({ x: B.x, t: performance.now() }); if (B.h.length > 8) B.h.shift();
    pose(B.x);
  }
  function finBord(e) {
    if (!B) return; if (!B.on) { B = null; return; }
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    lache(vitesse(B.h));
  }
  /* le morceau touché n'est plus dans la page : ses évènements n'arrivent plus à la fenêtre du navigateur, on les prend sur lui */
  const suitDoigt = n => { if (!n || !n.addEventListener) return;
    const va = e => { if (!n.isConnected && B && e.touches.length === 1) bougeBord(e.touches[0].clientX, e.touches[0].clientY, e); };
    const fin = e => { if (e.touches && e.touches.length) return; n.removeEventListener("touchmove", va); n.removeEventListener("touchend", fin); n.removeEventListener("touchcancel", fin); if (!n.isConnected) { if (e.type === "touchcancel" && B && B.on) lache(0); else finBord(e); B = null; } };
    n.addEventListener("touchmove", va, { passive: false }); n.addEventListener("touchend", fin); n.addEventListener("touchcancel", fin); };
  /* filet : la fenêtre est fermée et plus rien ne bouge → l'écran derrière est rendu à sa place, quoi qu'il se soit passé
     (25/12 : sauf le Planning d'« En attente » qu'elle tient sous son doigt, __oaTient, ouvertures-accueil.js) */
  new MutationObserver(() => { if (E.classList.contains("fe") || R) return; if (B) { B = null; document.documentElement.classList.remove("gi-tenu"); }
    if ([...E.querySelectorAll(":scope>.vue,:scope>.ong,:scope>.gi-bande")].some(x => x.style.transform && !x.__oaTient && !x.classList.contains("gl-vue"))) {
      E.querySelectorAll(":scope>.vue,:scope>.ong,:scope>.gi-bande").forEach(x => { if (!x.__oaTient && !x.classList.contains("gl-vue")) x.style.transition = x.style.transform = x.style.borderRadius = ""; }); } })
    .observe(E, { attributes: true, attributeFilter: ["class"] });
  /* au doigt (iPhone) : sur la fenêtre, en premier, pour passer avant « glisser vers le bas pour fermer » et les autres gestes */
  /* 24/12 (captures de Marie : « j'ai enlevé Réglages en haut, ça fait bizarre ; dans le Planning, il descend ») : le geste du bord s'arrêtait sans finir
     quand un 2e doigt touchait l'écran, ou quand la fenêtre se redessinait sous le doigt (l'iPhone envoie alors la fin du geste à un morceau qui n'est
     plus dans la page : personne ne l'entendait). L'écran derrière restait rétréci (93 %), coins arrondis, sur tous les onglets.
     Maintenant un geste commencé se finit toujours, et une fenêtre fermée rend toujours sa place à l'écran (plus bas, « filet »). */
  addEventListener("touchstart", e => { if (e.touches.length !== 1) { if (B && B.on) lache(0); B = null; return; } const t = e.touches[0]; if (B && B.on) lache(0); if (debutBord(t.clientX, t.clientY, e.target, e)) e.stopPropagation(); if (B) suitDoigt(e.target); }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (B) bougeBord(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  addEventListener("touchend", finBord, { capture: true, passive: false });
  addEventListener("touchcancel", () => { if (B && B.on) lache(0); B = null; }, true);
  /* à la souris (ordinateur) */
  addEventListener("mousedown", e => { if (!e.button) debutBord(e.clientX, e.clientY, e.target, e); }, true);
  addEventListener("mousemove", e => { if (B) bougeBord(e.clientX, e.clientY, e); }, true);
  addEventListener("mouseup", e => { if (B && B.on) { finBord(e); avaleClic = Date.now(); } else B = null; }, true);
  let avaleClic = 0;
  addEventListener("click", e => { if (e.isTrusted && Date.now() - avaleClic < 400) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);

  /* 03/12 (Marie : « le trait pour swipe à droite, il sert à rien, pour fermer elle baisse son doigt ») : plus de petite barre au bord gauche ; le geste reste */

  /* ================= 2 · LE HAUT DES ÉCRANS, COMME APPLE (18/12, remplace « le titre qui monte » de D329) =================
     Marie (18/12) : « il faut qu'on enlève l'écriture qui remonte […] ça fait éclaté, ça crée des bugs ; réfléchis comment ferait Apple ».
     Comme Réglages, Mail ou Contacts sur l'iPhone : le grand titre fait partie de la page, il défile (et rebondit) avec elle, sans copie qui vole.
     Quand il est passé sous le haut de l'écran, la bande en verre est là et un PETIT titre apparaît au milieu, en fondu court (0,2 s).
     Rien n'est recalculé à chaque image sous le doigt : seuls deux interrupteurs (verre, petit titre). Toucher la bande = remonter en haut.
     Accueil, Clientèle, Mon site, Réglages ; le Planning garde son haut à lui. */
  const bande = document.createElement("div"); bande.className = "gi-bande"; bande.setAttribute("role", "button"); bande.setAttribute("aria-label", "Remonter en haut"); bande.setAttribute("aria-hidden", "true");
  bande.innerHTML = '<div class="gi-verre"></div><div class="gi-pt"></div>';
  const verre = bande.firstChild, pt = bande.lastChild;
  const PAGES = /^(acc|cl|si|re)$/;
  const vu = oui => { if (bande.classList.contains("gi-vu") === oui) return; bande.classList.toggle("gi-vu", oui); bande.setAttribute("aria-hidden", oui ? "false" : "true"); };
  const eteint = () => { bande.classList.remove("gi-v", "gi-t"); vu(false); vueS = null; };
  /* 25/12 : dans quel sens elle va (mêmes seuils que la recherche de Clientèle : 8 px vers le bas = parti, 12 px vers le haut = revenu).
     Le rebond de l'iPhone, en haut ou en bas de la page, ne compte pas. Tant qu'elle cherche une cliente, le haut reste : la recherche est collée dessous. */
  let vueS = null, sAvant = 0, chemin = 0, cache = true;
  function sensDe(v, k) {
    const max = Math.max(0, v.scrollHeight - v.clientHeight), y = borne(v.scrollTop, 0, max), c = k === "cl" && v.querySelector(".v-cherche"), i = c && c.querySelector("input");
    const cherche = !!i && (!!i.value || i === document.activeElement || [...c.querySelectorAll(".tris")].some(t => t.offsetHeight > 0));
    if (vueS !== v) { vueS = v; sAvant = y; chemin = 0; cache = y <= 4; }   /* un autre écran : son titre est là si elle l'avait laissé plus bas */
    const d = y - sAvant; sAvant = y; if (d) chemin = d * chemin < 0 ? d : chemin + d;
    if (cherche) cache = false; else if (y <= 4) { cache = true; chemin = 0; } else if (chemin >= 8) cache = true; else if (chemin <= -12) cache = false;
    return cache; }
  /* Clientèle : le verre derrière la recherche collée (plus-fin.js) arrive sur les 8 derniers pixels avant qu'elle se colle sous la bande.
     20/12 (Marie : « je descends dans la clientèle, je clique sur une personne, je redescends la fiche : rechercher un nom bug, un effet flou bizarre ») :
     avant, on le mesurait à l'écran (getBoundingClientRect) au moment où la fiche se fermait ; l'écran derrière était encore « reculé »
     (scale .93, apple.css), la recherche paraissait plus bas, le verre passait à 0 et le restait jusqu'au prochain défilement :
     les noms de la liste passaient à travers la recherche. Maintenant : mesuré dans la page (offsetTop, que le recul ne change pas),
     et gardé aussi pendant qu'une fenêtre est ouverte (l'écran recule avec son verre, sans le perdre). */
  const accRecherche = (v, k, hb) => {
    const c = k === "cl" && v.querySelector(".v-cherche"); if (!c || v.scrollTop <= 0) return "0";
    let y = 0, n = c; while (n && n !== v) { y += n.offsetTop; n = n.offsetParent; }
    if (n !== v) { const z = zoomDe() || 1; y = (c.getBoundingClientRect().top - v.getBoundingClientRect().top) / z + v.scrollTop; }   /* (filet : mesure à l'écran) */
    return borne(1 - (y - v.scrollTop + v.offsetTop - hb) / 8, 0, 1).toFixed(3); };
  /* le petit titre : Accueil « Vendredi 18 décembre » (le jour en petit au-dessus + la date), sinon le grand titre tel quel */
  const texteDe = h1 => { const el = h1.querySelector("em"), lab = el ? h1.querySelector("small") : null;
    const t = (el || h1).textContent.replace(/\s+/g, " ").trim();
    if (!lab) return t; const j = lab.textContent.replace(/\s+/g, " ").trim().toLowerCase(); return j ? j.charAt(0).toUpperCase() + j.slice(1) + " " + t : t; };
  /* le bas d'un élément, en px depuis le haut de l'écran, mesuré dans la page (le recul d'une fenêtre ne le fausse pas) */
  const basDans = (el, v) => { let y = 0, n = el; while (n && n !== v) { y += n.offsetTop; n = n.offsetParent; }
    return n === v ? y + el.offsetHeight - v.scrollTop + v.offsetTop : (el.getBoundingClientRect().bottom - E.getBoundingClientRect().top) / (zoomDe() || 1); };
  let vuePosee = null;
  /* 26/12 : l'écran derrière s'avance depuis l'endroit touché (apple.css, partie 11). On ne change ce point que quand il est au repos, sinon il sauterait. */
  addEventListener("click", e => { if ((!e.clientX && !e.clientY) || E.classList.contains("fe") || !E.contains(e.target)) return;
    const v = E.querySelector(":scope>.vue.on"); if (!v || getComputedStyle(v).transform !== "none") return;
    const r = E.getBoundingClientRect(), z = zoomDe() || 1; E.style.setProperty("--ox", ((e.clientX - r.left) / z).toFixed(0) + "px"); E.style.setProperty("--oy", ((e.clientY - r.top) / z).toFixed(0) + "px"); }, true);
  function dessine() {
    if (!bande.isConnected) E.appendChild(bande);
    const v = E.querySelector(":scope>.vue.on"), k = v && v.dataset.p;
    /* une fenêtre est ouverte par-dessus le même écran : la bande reste comme elle était (24/12) */
    if (v && v === vuePosee && E.classList.contains("fe") && !E.classList.contains("gl-si")) return;
    vuePosee = v;
    E.style.setProperty("--gi-acc", v ? accRecherche(v, k, bande.offsetHeight) : "0");
    /* Planning (son haut à lui), Mon site en ligne (le panneau qui glisse, glisser-site.js) : rien */
    const h1 = v && PAGES.test(k) && !E.classList.contains("gl-si") ? v.querySelector("h1") : null;
    if (!h1) return eteint();
    const tx = texteDe(h1); if (pt.textContent !== tx) pt.textContent = tx;
    const s = v.scrollTop, hb = bande.offsetHeight;
    /* le verre : dès que le contenu passe dessous ; le petit titre : quand le bas du grand titre est passé sous la bande */
    const basTitre = basDans(h1, v), titreOn = s > 0 && basTitre < hb - 4;
    /* 25/12 (vidéo de Marie) : Mon site a sa photo jusqu'en haut de l'écran. Dès 5 px de défilement, la bande claire coupait la photo en deux et cachait
       Voir et Partager. Sur la photo, comme l'iPhone : elle arrive avec le petit titre, quand « Mon site » est passé dessous. */
    const surPhoto = k === "si" && !!v.querySelector(":scope>.v9-photo:not(.sans)"), verreOn = surPhoto ? titreOn : s > 4;
    bande.classList.toggle("gi-cache", sensDe(v, k)); bande.classList.toggle("gi-v", verreOn); bande.classList.toggle("gi-t", titreOn); vu(verreOn);
  }
  document.addEventListener("scroll", e => { const t = e.target; if (t && t.classList && t.classList.contains("vue") && t.classList.contains("on")) dessine(); }, true);
  /* un autre onglet, un écran redessiné, une fenêtre ouverte : on redessine avant l'image suivante */
  let attend = false;
  const demande = () => { if (attend) return; attend = true; queueMicrotask(() => { attend = false; try { dessine(); } catch (e) {} }); };
  const mo = new MutationObserver(recs => { if (recs.some(r => r.target === E && r.type === "childList")) branche(); demande(); });
  const branche = () => { mo.disconnect(); mo.observe(E, { childList: true, attributes: true, attributeFilter: ["class"] });
    E.querySelectorAll(":scope>.vue").forEach(x => mo.observe(x, { childList: true, attributes: true, attributeFilter: ["class"] })); };
  /* 24/12 : l'écran, plus lourd à dessiner, commence parfois son recul quelques images après la bande : on cale la bande sur lui, image par image, tant qu'il n'est pas parti */
  const trajet = el => el && el.getAnimations ? el.getAnimations().find(a => a.transitionProperty === "transform") : null;
  let feVu = false, tCale = 0;
  const cale = n => { cancelAnimationFrame(tCale); const a = trajet(E.querySelector(":scope>.vue.on")), b = trajet(bande);
    /* 24/12 : l'écran a changé d'onglet ou a été redessiné pendant l'attente : la bande repart toute seule (avant : en pause pour toujours, petite) */
    if (!a || !b || n <= 0) { if (b && b.playState === "paused") b.play(); if (n > 0) tCale = requestAnimationFrame(() => cale(n - 1)); return; }
    const t = a.currentTime || 0; if (t < 1 && n > 0) { if (b.playState !== "paused") b.pause(); b.currentTime = 0; } else { if (Math.abs((b.currentTime || 0) - t) > 4) b.currentTime = t; if (b.playState === "paused") b.play(); }
    if (n > 0) tCale = requestAnimationFrame(() => cale(n - 1)); };
  new MutationObserver(() => { const fe = E.classList.contains("fe"); if (fe === feVu) return; feVu = fe; if (!doux.matches) cale(30); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  branche();
  /* toucher la bande = remonter tout en haut (comme la barre d'état de l'iPhone) */
  bande.addEventListener("click", e => { const v = E.querySelector(":scope>.vue.on"); if (!v || !bande.classList.contains("gi-vu")) return; e.stopPropagation(); v.scrollTo({ top: 0, behavior: doux.matches ? "auto" : "smooth" }); });
  addEventListener("resize", demande);
  demande();

  /* ================= 3 · l'appui long ================= */
  const TENIR = 450, BOUGE = 10;
  const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    tel: SVG('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    sms: SVG('<path d="M4 5h16v11H9l-5 4z"/>'),
    dep: SVG('<path d="M4 12h16M15 7l5 5-5 5M9 7L4 12l5 5"/>'),
    ann: SVG('<path d="M6 6l12 12M18 6L6 18"/>')
  };
  /* la copie d'une carte, avec le dessin qu'elle a à sa place (ses styles viennent souvent de l'écran autour : « .pap .pr ») */
  const SAUF = /^(transition|animation|visibility|transform|translate|scale|rotate|will-change|cursor|pointer-events|-webkit-user-select|user-select)/;
  function copie(el) {
    const c = el.cloneNode(true), src = [el, ...el.querySelectorAll("*")], dst = [c, ...c.querySelectorAll("*")];
    src.forEach((n, i) => { const d = dst[i]; if (!d || !d.style) return; const cs = getComputedStyle(n); let t = "";
      for (let k = 0; k < cs.length; k++) { const nom = cs[k]; if (SAUF.test(nom) || (i === 0 && /^(position|left|top|right|bottom|inset|margin|z-index|width|height|zoom)/.test(nom))) continue; t += nom + ":" + cs.getPropertyValue(nom) + ";"; }
      d.setAttribute("style", t); d.removeAttribute("class"); d.removeAttribute("data-rdv"); d.removeAttribute("data-cli"); d.removeAttribute("id"); });
    const z = zoomDe(), rc = el.getBoundingClientRect();
    Object.assign(c.style, { position: "fixed", left: rc.left / z + "px", top: rc.top / z + "px", width: el.offsetWidth + "px", height: el.offsetHeight + "px", margin: "0", zoom: z, transform: "none", boxSizing: "border-box" });
    if (getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") c.style.backgroundColor = "#fff";
    c.classList.add("gi-carte"); return c;
  }
  let A = null, M = null, avale = 0;   /* A : le doigt posé ; M : le menu ouvert */
  const rdvDe = el => { const id = el && el.dataset.rdv; return id ? ((S.rdv || []).find(x => x.id === id) || (S.cloche || []).find(x => x.id === id)) : null; };
  const cibleRdv = t => {
    const el = t && t.closest && t.closest("[data-rdv]"); if (!el || !E.contains(el) || el.closest(".ong,.gi-menu")) return null;
    const r = rdvDe(el); if (!r || !r.cliente_id) return null;   /* les créneaux bloqués (vacances…) gardent leur propre fiche */
    const tel = r.clientes && r.clientes.telephone, prevu = r.statut === "prevu";
    return tel || prevu ? el : null;
  };
  const stopA = () => { if (!A) return; clearTimeout(A.t); A.el.classList.remove("gi-presse"); A = null; };
  const lien = h => { const a = document.createElement("a"); a.href = h; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); };
  function ferme3(vite) {
    if (!M) return; const m = M; M = null;
    document.documentElement.classList.remove("gi-tenu");
    if (vite || doux.matches) { m.voile.remove(); m.menu.remove(); m.carte.remove(); m.el.classList.remove("gi-leve"); return; }
    m.voile.style.transition = m.menu.style.transition = "opacity .18s"; m.voile.style.opacity = m.menu.style.opacity = "0";
    m.carte.style.transform = "scale(1)";
    setTimeout(() => { m.voile.remove(); m.menu.remove(); m.carte.remove(); m.el.classList.remove("gi-leve"); }, 200);
  }
  function ouvre3(el, x, y) {
    const r = rdvDe(el); if (!r) return; ferme3(true);
    tic2("moyen"); avale = Date.now();
    document.documentElement.classList.add("gi-tenu"); const s = getSelection && getSelection(); if (s) s.removeAllRanges();
    el.classList.remove("gi-presse");
    const z = zoomDe(), rc = el.getBoundingClientRect();
    const voile = document.createElement("div"); voile.className = "gi-voile";
    /* la carte soulevée : une copie posée exactement sur l'originale (même taille, même zoom), qui grossit un peu */
    const carte = copie(el);
    const tel = r.clientes && r.clientes.telephone ? String(r.clientes.telephone).replace(/\s/g, "") : "", prevu = r.statut === "prevu";
    const menu = document.createElement("div"); menu.className = "gi-menu"; menu.setAttribute("role", "menu");
    menu.innerHTML = (tel ? `<button data-gi="tel" role="menuitem">Appeler${IC.tel}</button><button data-gi="sms" role="menuitem">Envoyer un SMS${IC.sms}</button>` : "")
      + (prevu ? `<button data-gi="dep" role="menuitem">Déplacer${IC.dep}</button><div class="gi-sep"></div><button data-gi="ann" class="rouge" role="menuitem">Annuler ${r.cliente_id ? "son" : "le"} rendez-vous${IC.ann}</button>` : "");
    document.body.append(voile, carte, menu);
    el.classList.add("gi-leve");
    /* le menu sort de la carte (sous elle, ou au-dessus s'il n'y a pas la place) */
    const h = menu.offsetHeight, w = menu.offsetWidth, sous = rc.bottom + 12 + h < innerHeight - 20;
    menu.style.top = (sous ? rc.bottom + 12 : Math.max(16, rc.top - 12 - h)) + "px";
    menu.style.left = borne(rc.left, 16, innerWidth - w - 16) + "px";
    menu.style.transformOrigin = (sous ? "top " : "bottom ") + (rc.left + 40 - parseFloat(menu.style.left)) + "px";
    if (!doux.matches) requestAnimationFrame(() => { carte.style.transform = "scale(1.04)"; });
    M = { el, voile, menu, carte, r, x, y, tel };
    voile.addEventListener("click", e => { e.stopPropagation(); if (Date.now() - avale < 450) return; ferme3(); });   /* 17/12 : le « clic » du doigt qui vient de se lever ne referme pas le menu qu'il a ouvert */
    menu.addEventListener("click", e => {
      const b = e.target.closest("[data-gi]"); if (!b) return; e.stopPropagation();
      const k = b.dataset.gi, id = r.id; ferme3(true);
      if (k === "tel") return lien("tel:" + tel);
      if (k === "sms") return lien("sms:" + tel);
      /* Déplacer / Annuler : on ouvre la fiche du rendez-vous et on touche le vrai bouton (tout ce qui existe derrière reste pareil : frais, « qui annule ? »…) */
      if (typeof feuilleRdv === "function") feuilleRdv(id);
      setTimeout(() => {
        const sel = k === "dep" ? `.feuille [data-a="decaler"][data-id="${id}"]` : `.feuille [data-a="statut"][data-s="annule"][data-id="${id}"]`;
        const bt = E.querySelector(sel) || E.querySelector(k === "dep" ? '.feuille [data-a="decaler"]' : '.feuille [data-s="annule"]');
        if (bt) bt.click();
      }, 80);
    });
  }
  const debutA = (t, x, y) => {
    if (M || E.classList.contains("fe") && !(t.closest && t.closest(".feuille"))) return;
    const el = cibleRdv(t); if (!el) return;
    stopA(); el.classList.add("gi-presse");
    /* 17/12 (Marie : « quand j'appuie sur le rendez-vous, je le vois plus, la seule chose que je vois c'est Appeler, Envoyer un SMS, Déplacer ») :
       dans le Planning, un rendez-vous qu'on peut glisser se soulève quand elle reste appuyée, SANS menu (elle voit ce qu'elle déplace) ;
       le menu s'ouvre seulement si elle lâche sans avoir bougé. Ailleurs (Accueil…), le menu s'ouvre comme avant. */
    const glissable = !!el.closest(".pap,.av-g") && (rdvDe(el) || {}).statut === "prevu";
    A = { el, x, y, t: setTimeout(() => {
      if (glissable && A) { A.tenu = true; A.el.classList.remove("gi-presse"); return; }
      const a = A; A = null; if (a && a.el.isConnected) ouvre3(a.el, a.x, a.y); }, TENIR) };
  };
  const bougeA = (x, y) => {
    if (A) { A.lx = x; A.ly = y; }
    if (A && Math.hypot(x - A.x, y - A.y) > BOUGE) stopA();   /* bouger avant 0,45 s = on n'ouvre pas (elle fait défiler, ou glisse la journée) */
    /* menu ouvert dans le Planning et le doigt part : le menu se ferme, le rendez-vous suit le doigt (déplacer, comme avant) */
    else if (M && M.x != null && Math.hypot(x - M.x, y - M.y) > BOUGE && M.el.closest(".pap,.av-g") && (M.el.classList.contains("su-tient") || M.el.classList.contains("sg-tient"))) ferme3(true);
  };
  const finA = () => { const a = A; stopA(); if (M) { M.x = M.y = null; }
    if (a && a.tenu && a.el.isConnected && Math.hypot((a.lx ?? a.x) - a.x, (a.ly ?? a.y) - a.y) < 7) ouvre3(a.el, null, null); };   /* 17/12 : lâché sans bouger après l'appui long = le menu */
  addEventListener("touchstart", e => { if (e.touches.length === 1) debutA(e.target, e.touches[0].clientX, e.touches[0].clientY); else stopA(); }, { capture: true, passive: true });
  addEventListener("touchmove", e => bougeA(e.touches[0].clientX, e.touches[0].clientY), { capture: true, passive: true });
  addEventListener("touchend", finA, true); addEventListener("touchcancel", finA, true);
  addEventListener("mousedown", e => { if (!e.button) debutA(e.target, e.clientX, e.clientY); }, true);
  addEventListener("mousemove", e => { if (A || M) bougeA(e.clientX, e.clientY); }, true);
  addEventListener("mouseup", finA, true);
  document.addEventListener("scroll", () => stopA(), true);
  /* le doigt qui se lève après l'appui long n'ouvre pas la fiche ; pas de menu « Copier » de l'iPhone */
  addEventListener("click", e => { if (avale && Date.now() - avale < 900 && !(e.target.closest && e.target.closest(".gi-menu,.gi-voile"))) { e.stopPropagation(); e.preventDefault(); avale = 0; } }, true);
  addEventListener("contextmenu", e => { if (e.target.closest && (e.target.closest("#E [data-rdv]") || e.target.closest(".gi-menu,.gi-voile"))) e.preventDefault(); }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && M) ferme3(); });
  /* un nouveau dessin de l'écran sous le menu : la carte d'origine a changé, on referme proprement */
  new MutationObserver(() => { if (M && !M.el.isConnected) ferme3(true); }).observe(E, { childList: true, subtree: true });

  /* ---------- sur une cliente : le menu d'epingle.js prend le même dessin, avec Appeler / SMS en plus, et la ligne se soulève ---------- */
  let CL = null;
  new MutationObserver(ms => {
    for (const m of ms) {
      for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains("ep-menu")) habilleEp(n);
      for (const n of m.removedNodes) if (n.nodeType === 1 && n.classList.contains("ep-menu") && CL) { CL.carte.remove(); CL.el.classList.remove("gi-leve"); CL = null; }
    }
  }).observe(document.body, { childList: true });
  function habilleEp(menu) {
    tic2("moyen");
    const b0 = menu.querySelector("[data-ep]"), id = b0 && b0.dataset.id, c = id && (S.clientes || []).find(x => x.id === id);
    const tel = c && c.telephone ? String(c.telephone).replace(/\s/g, "") : "";
    if (tel) {
      const nom = menu.querySelector(".ep-nom");
      (nom || menu.firstChild).insertAdjacentHTML(nom ? "afterend" : "beforebegin", `<button data-gi-cl="tel">${IC.tel}Appeler</button><button data-gi-cl="sms">${IC.sms}Envoyer un SMS</button>`);
      menu.querySelectorAll("[data-gi-cl]").forEach(b => b.addEventListener("click", e => {
        e.stopPropagation(); const v = document.querySelector(".ep-voile"); if (v) v.click(); else menu.remove();
        lien((b.dataset.giCl === "tel" ? "tel:" : "sms:") + tel);
      }));
    }
    /* la ligne de la cliente se soulève au-dessus du flou */
    const el = id && [...E.querySelectorAll(`.vue.on .cli[data-cli="${id}"]`)].find(x => x.getBoundingClientRect().height > 0 && x.getBoundingClientRect().top < innerHeight);
    if (!el) return;
    el.classList.remove("ep-tenu"); const rc = el.getBoundingClientRect(), carte = copie(el); carte.style.backgroundColor = "#fff"; carte.style.borderRadius = "14px";
    menu.before(carte); el.classList.add("gi-leve"); CL = { carte, el };
    /* le menu reste juste sous (ou au-dessus de) la ligne, sans la cacher */
    const h = menu.offsetHeight, sous = rc.bottom + 10 + h < innerHeight - 20;
    menu.style.top = (sous ? rc.bottom + 10 : Math.max(16, rc.top - 10 - h)) + "px";
    if (!doux.matches) requestAnimationFrame(() => { carte.style.transform = "scale(1.03)"; });
  }
})();
