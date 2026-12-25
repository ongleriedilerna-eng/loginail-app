/* ===== 10/12 (Marie) : les 3 ronds du bas du Planning façon Apple + « Partager mes dispos » qui s'ouvre en verre depuis son rond =====
   Marie : « le plus, la flèche et le carnet en bas, on les met tous les 3 […] comme ils font Apple » ; « est-ce qu'il peut s'ouvrir en mode vitre ? ».
   1 · Les 3 ronds du bas (« + », flèche de retour, Partager mes dispos) : même taille (46 px), même ligne, même verre que les ronds du haut
       (boutons-verre.js, D186), dessin dans la couleur de l'appli. Le « + », le geste principal, est en verre TEINTÉ de la couleur de l'appli
       (règle d'Apple : un seul bouton principal en couleur, les autres en verre clair) — PLUS_TEINTE.
   2 · Partager mes dispos naît du rond touché : la page de verre grandit depuis le rond (même forme, même place), le Planning reste
       visible, flou, derrière ; le rond reste en bas par-dessus, allumé, et le retoucher la referme ; en se fermant, elle rentre dans le même rond (compétence apple-design : on revient par où on est venu,
       ressort sans rebond, rien n'a été lancé). « Réduire les animations » : simple fondu. « Réduire la transparence » : verre plein.
      10/12 soir : verre enlevé (Marie : « pâte à modeler », « pas assez Apple ») : ronds plats, page pleine ; Partager mes dispos et le + s'ouvrent depuis leur rond (B, choisi par Marie).
   Chargé en DERNIER (après vernis.js qui pose .md-bas et le « + », aujourdhui.js qui pose la flèche). */
(function () {
  if (typeof E === "undefined" || !E) return;
  /* 10/12 soir (Marie : « je préférais les boutons d'avant […] ça fait pâte à modeler bizarre ») : plus de verre bombé (dégradé, reflets, ombres
     intérieures). Les ronds redeviennent PLATS comme avant : blancs, fine ombre ; le « + » plein dans la couleur de l'appli. Même taille, même ligne. */
  const ACC = "var(--v-acc,#2F4C7A)";
  const R = "html.v9 body #E#E#E#E>", M = "html.v9 body #E#E#E#E";
  const BAS = "calc(max(24px,env(safe-area-inset-bottom)) + 82px)";
  const blanc = `background:#fff!important;border:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;
  box-shadow:0 6px 16px -6px rgba(28,43,75,.3)!important;`;
  const plein = `background:${ACC}!important;border:0!important;color:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;
  box-shadow:0 6px 16px -6px color-mix(in srgb,${ACC} 70%,#000)!important;`;
  /* 10/12 soir (Marie : « B j'adore, est-ce que le + peut s'ouvrir pareil ? ») : « Partager mes dispos » ET « Nouveau rendez-vous » (le +)
     grandissaient depuis leur rond (zoom d'Apple). 15/12 : « Partager mes dispos » se transforme sur place ; 24/12 : le « + » monte du bas (D484, plus bas). */
  const st = document.createElement("style"); st.id = "vitre-bas-css";
  st.textContent = `
/* le rond du haut part en bas */
html.v9 body #E#E#E#E .vue[data-p="ag"] .v-ronds .md-rond{display:none!important}
/* 1 · les 3 ronds : même taille, même ligne */
${R}:is(.md-bas,.jc-rond,.v-fab){position:absolute!important;z-index:69!important;width:46px!important;height:46px!important;bottom:${BAS}!important;display:grid!important;place-items:center;padding:0!important;border-radius:50%!important;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:transform .35s cubic-bezier(.2,.8,.2,1),translate .35s cubic-bezier(.2,.8,.2,1),opacity .2s!important}
/* quand la barre du bas rapetisse (apple.css, bas-petit), les 3 ronds descendent ensemble */
html body #E#E.bas-petit>.md-bas{translate:0 18px}
${R}:is(.md-bas,.jc-rond,.v-fab)[hidden]{display:none!important}
${R}:is(.md-bas,.jc-rond,.v-fab)::before{content:"";position:absolute;inset:-5px;border-radius:50%}
${R}:is(.md-bas,.jc-rond,.v-fab) svg{width:20px!important;height:20px!important}
/* 22/12 (Marie : « la flèche, le plus et Partager mes dispos, on a aussi ça ? […] les boutons en haut, quand on clique dessus, j'aime bien l'animation ») :
   les 3 ronds du bas font maintenant comme les ronds du haut (bulles-insta.js, mesuré dans sa vidéo d'Instagram le 20/12) : le doigt posé, le ROND
   grossit (×1,32 en 0,11 s, un tout petit dépassement) et se soulève (ombre plus large), le DESSIN garde sa taille ; le doigt levé, il revient (0,32 s).
   Avant, ils rapetissaient un peu (×0,92). Le dessin est tenu à sa taille par l'échelle inverse (1 / 1,32), au même rythme que le rond.
   Un toucher très rapide reste gros au moins 0,12 s (plus bas), pour qu'il se voie. « Réduire les animations » : l'ombre seulement. */
${R}:is(.md-bas,.jc-rond,.v-fab){transition:transform .32s cubic-bezier(.34,1.3,.5,1),translate .35s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease-out,opacity .2s!important}
${R}:is(.md-bas,.jc-rond,.v-fab) svg{transition:scale .32s cubic-bezier(.34,1.3,.5,1)}
${R}:is(.md-bas,.jc-rond,.v-fab):is(:active,.vb-appui){transform:scale(1.32)!important;z-index:70!important;transition:transform .11s cubic-bezier(.3,1.25,.5,1),translate .35s cubic-bezier(.2,.8,.2,1),box-shadow .11s ease-out!important}
${R}:is(.md-bas,.jc-rond,.v-fab):is(:active,.vb-appui) svg{scale:.7576;transition:scale .11s cubic-bezier(.3,1.25,.5,1)}
${R}:is(.md-bas,.jc-rond):is(:active,.vb-appui){box-shadow:0 8px 18px -6px rgba(28,43,75,.34)!important}
${R}.v-fab:is(:active,.vb-appui){box-shadow:0 8px 18px -6px color-mix(in srgb,${ACC} 78%,#000)!important}
/* 17/12 (Marie : « la flèche qui retourne à aujourd'hui, on la met en haut du plus, et Partager mes dispos […] on le met à droite à côté du plus,
   à la place de la flèche ») : tout sous le pouce, à droite. « Partager mes dispos » à gauche du « + » (là où était la flèche) ;
   la flèche, quand on regarde un autre jour, AU-DESSUS du « + » (même écart de 12 px), et elle sort du « + » en montant. */
${R}.md-bas{right:calc(max(20px,calc((100% - 560px)/2 + 20px)) + 58px)!important;left:auto!important}
${R}.v-fab{right:max(20px,calc((100% - 560px)/2 + 20px))!important}
${R}.jc-rond{right:max(20px,calc((100% - 560px)/2 + 20px))!important;bottom:calc(${BAS} + 58px)!important}
html.v9 body #E#E#E#E>.jc-rond.d118-ret{animation:vbFlecheMonte .3s cubic-bezier(.32,.72,0,1)}
@keyframes vbFlecheMonte{from{opacity:0;transform:translateY(58px) scale(.6)}to{opacity:1;transform:none}}
/* petit téléphone (iPhone SE…) en Mois : au-dessus du « + », la flèche cacherait la dernière ligne des jours → elle se met sur la ligne des ronds,
   à gauche de « Partager mes dispos » (vb-fleche-cote, posée plus bas seulement si elle cacherait un jour) */
html.v9 body #E#E#E#E.vb-fleche-cote>.jc-rond{right:calc(max(20px,calc((100% - 560px)/2 + 20px)) + 116px)!important;bottom:${BAS}!important}
html.v9 body #E#E#E#E.vb-fleche-cote>.jc-rond.d118-ret{animation:vbFlecheCote .26s cubic-bezier(.32,.72,0,1)}
@keyframes vbFlecheCote{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
${R}:is(.md-bas,.jc-rond){${blanc}}
${R}.md-bas{color:${ACC}!important}
${R}.jc-rond{color:var(--v-fonce,#1E1C1B)!important}
${R}.v-fab{${plein}}
/* 2 · Partager mes dispos : page pleine (plus de verre) */
/* 10/12 (Marie : « il faut que le rond reste en bas […] et elle peut réappuyer sur le rond au lieu d'appuyer sur la croix ») :
   page ouverte, le rond reste posé par-dessus, allumé (plein, couleur de l'appli) ; le retoucher referme la page */
html.v9 body #E#E#E#E.md-ouverte>.md-bas{z-index:90!important;${plein}}
/* 24/12 (Marie) : page ouverte, il glisse à la place du « + » (caché) ; la flèche est au-dessus de lui, comme dans le Planning (mes-dispos.js) */
html.v9 body #E#E#E#E.md-ouverte>.md-bas{translate:58px 0}html.v9 body #E#E#E#E.md-ouverte.bas-petit>.md-bas{translate:58px 18px}
/* 24/12 (D484, Marie : « quand j'appuie sur plus […] la manière dont elle s'ouvre, c'est vraiment pas joli », puis « 1, elle monte », pour Clientèle ET le Planning) :
   « Nouvelle fiche » et « Nouveau rendez-vous » ne grandissent plus depuis le « + » (le cadre coupait les mots en deux et tout le formulaire gonflait
   comme une image) : la fenêtre MONTE DU BAS d'un seul mouvement, avec le clavier, et redescend par le même chemin, comme dans l'Accueil (D449, même courbe).
   vb-monte : ouverte par un « + » ; vb-pose : arrivée (plus aucun mouvement automatique, le pouce et le clavier ont la main) */
${M}.vb-monte .feuille{animation:none!important}
@media (prefers-reduced-motion:no-preference){
${M}.vb-monte.fe .feuille{transition:transform .48s cubic-bezier(.32,.72,0,1)!important}
${M}.vb-monte.vb-pose.fe .feuille{transition:none!important}
${M}.vb-monte:not(.fe) .feuille{transform:translateY(105%)!important;transition:transform .4s cubic-bezier(.32,.72,0,1)!important}}
@media (prefers-reduced-motion:reduce){${M}.vb-monte.fe .feuille{transition:none!important;animation:vbFondu .2s ease-out!important}}
@keyframes vbFondu{from{filter:opacity(0)}}
@media (prefers-reduced-motion:reduce){${R}:is(.md-bas,.jc-rond,.v-fab){transition:box-shadow .2s ease-out!important}${R}:is(.md-bas,.jc-rond,.v-fab):is(:active,.vb-appui){transform:none!important}${R}:is(.md-bas,.jc-rond,.v-fab) svg{scale:none!important;transition:none}html.v9 body #E#E#E#E>.jc-rond.d118-ret,html.v9 body #E#E#E#E.vb-fleche-cote>.jc-rond.d118-ret{animation:none}}`;
  document.head.appendChild(st);

  /* 17/12 : la flèche au-dessus du « + » cacherait-elle un jour du Mois (petit téléphone) ? On mesure après chaque dessin du Planning. */
  const placeFleche = () => {
    const fab = E.querySelector(":scope>.v-fab:not(.v-fab-cl)"), grille = E.querySelector('.vue.on[data-p="ag"] .av-m') || E.querySelector(".vue.on .av-m");
    let cote = false;
    if (fab && grille && fab.getClientRects().length) {
      const f = fab.getBoundingClientRect(), g = grille.getBoundingClientRect(), k = f.height / 46 || 1;   /* appli réduite sur ordinateur : même échelle */
      const bas = Math.max(...[...grille.querySelectorAll("button")].map(b => b.getBoundingClientRect().bottom), g.top);
      cote = bas > f.top - 58 * k + 2 * k;   /* la dernière ligne des jours descend plus bas que le haut de la flèche */
    }
    if (E.classList.contains("vb-fleche-cote") !== cote) E.classList.toggle("vb-fleche-cote", cote);
  };
  const plus_tard = () => { const f = () => { placeFleche(); if (window.__agCale) __agCale(); }; requestAnimationFrame(f); setTimeout(f, 450); };
  if (typeof rendu === "function") { const r0 = rendu; rendu = function () { const v = r0.apply(this, arguments); try { plus_tard(); } catch (x) {} return v; }; }
  addEventListener("resize", plus_tard); plus_tard();

  /* ---------- le rond touché : il gonfle tout de suite (comme les ronds du haut), et on se souvient de lui ---------- */
  const SOURCES = '#E>.md-bas,[data-md="ouvre"],[data-v9="dispos"],#E>.v-fab';
  let src = null, t0 = 0, etaitOuverte = false, tDoigt = 0;
  E.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest("#E>:is(.md-bas,.jc-rond,.v-fab)");
    if (b) { clearTimeout(b._vbT); b.classList.add("vb-appui"); const tA = Date.now();
      /* 22/12 : un toucher très rapide reste gros au moins 0,12 s, comme les ronds du haut (sinon on ne le voit pas) */
      const off = () => { b._vbT = setTimeout(() => b.classList.remove("vb-appui"), Math.max(0, 120 - (Date.now() - tA))); removeEventListener("pointerup", off, true); removeEventListener("pointercancel", off, true); };
      addEventListener("pointerup", off, true); addEventListener("pointercancel", off, true); }
    if (b && b.classList.contains("md-bas")) { etaitOuverte = E.classList.contains("md-ouverte"); tDoigt = Date.now(); }
    const s = e.target.closest && e.target.closest(SOURCES); if (s) { src = s; t0 = Date.now(); } }, true);
  E.addEventListener("click", e => { const s = e.target.closest && e.target.closest(SOURCES); if (s) { src = s; t0 = Date.now(); } }, true);

  const feuille = () => E.querySelector(".feuille");
  const estPage = f => !!(f && f.querySelector(".fc>.md.page"));
  /* « + » : prêt à monter dès que le doigt se pose (la fenêtre fermée ne change pas d'aspect), pour que le départ soit le bon dès la 1re image */
  const plus = b => !!(b && b.matches(".v-fab")), ouverte = () => E.classList.contains("fe");
  let tP = 0;
  const pret = () => { if (ouverte()) return; clearTimeout(tP); E.classList.remove("vb-pose"); E.classList.add("vb-monte"); tP = setTimeout(() => { if (!ouverte()) oublie(); }, 1600); };
  const oublie = () => { clearTimeout(tP); E.classList.remove("vb-monte", "vb-pose"); };
  const bougeEncore = f => !!(f && f.getAnimations().some(a => a.playState !== "finished" && (a.transitionProperty === "transform" || a.animationName === "vbFondu")));
  /* fini = quand elle ne bouge vraiment plus (pas une minuterie : un téléphone occupé peut prendre du retard) */
  const attend = (ouv, fin) => { clearTimeout(tP); const v = () => { if (ouverte() !== ouv || !E.classList.contains("vb-monte")) return; if (bougeEncore(feuille())) { tP = setTimeout(v, 60); return; } fin(); }; tP = setTimeout(v, ouv ? 480 : 400); };
  E.addEventListener("pointerdown", e => { if (plus(e.target.closest && e.target.closest("#E>.v-fab"))) pret(); }, true);
  E.addEventListener("click", e => { if (plus(e.target.closest && e.target.closest("#E>.v-fab"))) pret(); }, true);
  /* page ouverte : retoucher le rond du bas la referme (même chemin que la croix), avant que mes-dispos.js ne la redessine */
  addEventListener("click", e => {
    if (!e.target.closest || !e.target.closest("#E>.md-bas")) return;
    /* le toucher qui OUVRE la page ne doit pas la refermer : on regarde si elle était ouverte quand le doigt s'est posé */
    const ouv = Date.now() - tDoigt < 1500 ? etaitOuverte : E.classList.contains("md-ouverte");
    if (!ouv || !E.classList.contains("md-ouverte")) return;
    e.preventDefault(); e.stopPropagation(); src = e.target.closest("#E>.md-bas");
    const x = E.querySelector(".feuille .fe-x"); if (x) x.click(); else if (typeof ferme === "function") ferme(); }, true);
  let etait = ouverte();
  new MutationObserver(() => {
    const fe = ouverte(), page = estPage(feuille());
    if (E.classList.contains("md-ouverte") !== (fe && page)) E.classList.toggle("md-ouverte", fe && page);
    if (fe === etait) return; etait = fe;
    if (!E.classList.contains("vb-monte")) return;
    if (fe) { if (page || !(plus(src) && Date.now() - t0 < 1500)) oublie(); else attend(true, () => E.classList.add("vb-pose")); }
    /* partie avec le pouce (vers le bas ou à droite) : elle est déjà sortie, rien à rejouer */
    else if (window.__fermeDoigt || Date.now() - (E.__giFerme || 0) < 400) oublie();
    else { E.classList.remove("vb-pose"); attend(false, oublie); }
  }).observe(E, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
})();
