/* Loginail · 06/12 (Marie, vidéo de la barre d'Instagram sur iOS 26 : « notre barre en bas avec Clientes, Accueil, Site etc. doit être comme celle-ci »).
   La barre du bas comme celle d'Instagram :
   1 · seulement les icônes, plus de mots dessous (les mots restent lus par VoiceOver, cachés à l'œil) ;
   2 · une pilule de verre blanc bien givré, posée au-dessus de la page ; quand on descend, TOUTE la barre rapetisse (−16 %, les 5 icônes et la pastille gardées,
       comme Instagram) ; elle reprend sa taille quand on remonte ou qu'on la touche (Marie, 06/12 : « il se met pas en petit et grand… alors que sur l'appli, oui ») ;
   3 · l'onglet ouvert = une pastille grise allongée derrière l'icône, et l'icône pleine ; les autres icônes restent foncées, au trait ;
   4 · la pastille glisse d'un onglet à l'autre (geste du doigt de barre-doigt.js gardé).
   Chargé en DERNIER : ne change que le dessin de la barre. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const ENCRE = "var(--v-encre,var(--noir,#1C2B4B))";   /* le bleu nuit des titres */
  const B = "html body #E nav.ong.o1.o1";
  const st = document.createElement("style");
  st.id = "barre-insta";
  st.textContent = `
/* 2 · la pilule de verre ; elle garde son dessin, seule sa taille change en descendant (voir plus bas)
   21/12 (D375, Marie : « sur Instagram… c'est du blanc », puis « 2 ») : verre blanc TRANSPARENT, on voit l'écran passer dessous, à peine flou
   (avant : blanc presque opaque .82 + flou 24 px, et le voile .vf-bas de plus-fin.js qui cachait l'écran) ; reflet clair en haut, fine ombre bleu nuit */
${B},html body #E.bas-petit nav.ong.o1.o1{left:max(18px,calc((100% - 520px)/2))!important;right:max(18px,calc((100% - 520px)/2))!important;
  height:62px!important;padding:6px!important;border-radius:31px!important;gap:0!important;
  background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,.22))!important;
  -webkit-backdrop-filter:blur(4px) saturate(180%) brightness(1.05)!important;backdrop-filter:blur(4px) saturate(180%) brightness(1.05)!important;
  border:.5px solid rgba(255,255,255,.8)!important;
  box-shadow:inset 0 1.5px 1px rgba(255,255,255,.95),inset 0 -1px 1px rgba(255,255,255,.5),0 8px 26px rgba(28,43,75,.14),0 0 0 .5px rgba(28,43,75,.06)!important;
  transform-origin:50% 100%!important;transition:transform .42s cubic-bezier(.2,.8,.2,1)!important}
/* en descendant : toute la barre rapetisse d'un coup, posée sur son bord du bas ; en remontant elle regrandit */
/* 24/12 (Marie : « quand j’appuie sur Ma caisse et que je le referme, la barre est regrande et elle se remet petite, on dirait un bug ») :
   fenêtre ouverte ou fermée, elle garde la taille qu’elle avait ; seuls le défilement et les onglets la changent */
html body #E.bas-petit nav.ong.o1.o1{transform:scale(.84) translateY(4px)!important}
html.plein body #E nav.ong.o1.o1{bottom:calc(10px + env(safe-area-inset-bottom))!important}

/* 1 · les icônes seules, foncées, un peu plus grandes */
${B} button,html body #E.bas-petit nav.ong.o1.o1 button{height:50px!important;gap:0!important;padding:0!important;color:${ENCRE}!important;background:none!important;border-radius:25px!important}
${B} button span{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;opacity:1!important;max-height:none!important}
${B} button svg{width:27px!important;height:27px!important}

/* 3 · la bulle gris clair allongée derrière l'onglet ouvert (D375 : rgba(120,128,140,.17) + petit reflet en haut, comme Instagram) */
${B} .glisse,html body #E.bas-petit nav.ong.o1.o1 .glisse{top:6px!important;bottom:6px!important;border-radius:25px!important;
  background:rgba(120,128,140,.17)!important;border:0!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)!important}
/* D375 : plus de voile flou au bas de l'écran (plus-fin.js), sinon on ne voit plus l'écran passer sous la barre */
html body #E .vf-bas{display:none!important}
/* 4 · en glissant, la pastille devient une goutte de verre transparente qui s'étire un peu, comme sur Instagram */
@keyframes bi-goutte{0%{transform:none}35%{transform:scale(1.14,1.1);background:rgba(255,255,255,.35);box-shadow:inset 0 0 0 .5px rgba(0,0,0,.1),0 6px 18px rgba(0,0,0,.12)}100%{transform:none}}
${B} .glisse.vb-loupe{animation:bi-goutte .45s cubic-bezier(.2,.8,.2,1)!important}
/* doigt posé sur la barre (barre-doigt.js) : la goutte de verre, sans couleur */
${B}.bd-leve .glisse{background:rgba(255,255,255,.45)!important;box-shadow:inset 0 0 0 .5px rgba(0,0,0,.1),0 8px 22px rgba(0,0,0,.14)!important}
${B}.bd-leve button.bd-sous{color:${ENCRE}!important}

/* 14/12 (vidéos : « les icônes changent avec un léger flou, pas d'un coup ») : l'icône au trait et l'icône pleine sont l'une sur l'autre ;
   en changeant d'onglet, l'une s'efface et l'autre apparaît avec un léger flou (0,25 s), au lieu de sauter d'un coup */
${B} button{position:relative!important}
${B} button svg.ic-t,${B} button svg.ic-p{display:block!important;transition:opacity .25s ease-out,filter .25s ease-out!important}
${B} button svg.ic-p{position:absolute!important;left:50%!important;top:50%!important;margin:-13.5px 0 0 -13.5px!important;opacity:0;filter:blur(3px)}
${B} button.on svg.ic-p{opacity:1;filter:none}
${B} button.on svg.ic-t{opacity:0;filter:blur(3px)}
@media (prefers-reduced-motion:reduce){${B} button svg.ic-t,${B} button svg.ic-p{transition:opacity .15s linear!important;filter:none!important}}

/* « Réduire la transparence » de l'iPhone : barre blanche pleine, bulle gris clair pleine */
@media (prefers-reduced-transparency:reduce){${B}{background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;
  border:.5px solid rgba(28,43,75,.12)!important;box-shadow:0 8px 26px rgba(28,43,75,.14)!important}
  ${B} .glisse,html body #E.bas-petit nav.ong.o1.o1 .glisse{background:#E9EBEF!important;box-shadow:none!important}}
@media (prefers-reduced-motion:reduce){${B}{transition:none!important}${B} .glisse.vb-loupe{animation:none!important}}`;
  /* toujours le dernier style de la page, pour passer après les autres modules */
  const pose = () => { if (document.head.lastElementChild !== st) document.head.appendChild(st); };
  pose(); addEventListener("load", pose); setTimeout(pose, 1500);
  /* les mots cachés à l'œil restent le nom du bouton pour VoiceOver */
  const nomme = () => E.querySelectorAll(":scope>nav.ong button[data-go]").forEach(b => { if (!b.hasAttribute("aria-label")) { const s = b.querySelector("span"); if (s) b.setAttribute("aria-label", s.textContent.trim()); } });
  new MutationObserver(nomme).observe(E, { childList: true }); nomme();
})();
