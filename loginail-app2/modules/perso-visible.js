/* ===== 12/12 (Marie) : « mon application est censée être rose et là c'est bleu » + « il faut un truc différent sur le rendez-vous perso pour qu'on voie que ce n'est pas une cliente » =====
   1 · Les petits chiffres (cloche de l'Accueil, sablier du Planning) étaient bleus en dur (#5B7AAA) : ils prennent la couleur de l'appli.
       Les gris des heures et des petites flèches étaient des gris bleutés de Ciel (#98A2B3, #B4BDCA) : ils prennent le gris de la couleur choisie.
       En Ciel, rien ne bouge (mêmes valeurs qu'avant).
   2 · Le rendez-vous perso a la MÊME couleur qu'une cliente à venir, avec un signe en plus (version choisie par Marie, voir STYLE).
   Chargé en dernier ; ne touche qu'au dessin. */
(function () {
  const STYLE = "c";   /* 12/12 : rayures (A) et pointillés (B) refusés par Marie ; c = rose + petit cadenas · d = gris de la couleur de l'appli */
  const de = document.documentElement;
  /* Ciel garde ses valeurs d'avant ; les autres couleurs prennent les leurs */
  const suit = () => { const acc = (de.style.getPropertyValue("--v-acc") || "").trim().toUpperCase(); de.classList.toggle("tn-ciel", !acc || acc === "#2F4C7A"); };
  suit(); new MutationObserver(suit).observe(de, { attributes: true, attributeFilter: ["style"] });

  const P = 'html.v9:not(.tn-ciel) body #E#E#E#E#E';
  const AG = 'html.v9 body #E#E#E#E#E .vue[data-p="ag"]';
  const pas = ":not(.fixp-ferme)";
  let css = `
${P} .vue :is(.v-ronds,.v-btns)>button.v9-bulle>:is(i,.v-badge),${P} .vue[data-p="ag"] .v-ronds>button.v-rondb>i{background:var(--v-acc)!important}
${P} .vue[data-p="ag"] .pap .pl span,${P} .vue[data-p="ag"] .pap .pl span.maint,${P} .vue[data-p="ag"] .av-g .av-hh i,${P} .md-ax span,${P} .feuille .md-ax span{color:color-mix(in srgb,var(--v-doux) 72%,#fff)!important}
${P} .v9-chev,${P} .feuille .v9-chev,${P} .cli .fl,${P} .vue[data-p="ag"] .semaine button:is(.jc-off,.fj) b,${P} .vue[data-p="ag"] .av-m.v9-m>button.v9-dim>b,${P} .feuille .pq-d:is(.gris,.complet),${P} .feuille .md-cj.gris .md-cjt b{color:color-mix(in srgb,var(--v-doux) 52%,#fff)!important}
${P} .vue[data-p="ag"] .semaine button.plein i,${P} .su-rel>span:not(.eg-ic),${P} .eg-imp .eg-chev,${P} .dt-qd em::after{background:color-mix(in srgb,var(--v-doux) 52%,#fff)!important}
`;
  /* le rendez-vous perso : Jour (.pr.v-bloc), Semaine (.av-b.bloc.perso), Partager mes dispos (.md-pr.perso) */
  const JOUR = `${AG} .pap .pr.v-bloc${pas}`, SEM = `${AG} .av-g .av-b.bloc.perso`, MD = `html body #E#E#E#E#E .md-pr.perso`;
  const fond = "var(--rv-fonce,color-mix(in srgb,var(--v-acc) 32%,#fff))";
  /* le petit cadenas = « personne ne peut réserver à ce moment-là » (comme les jours fermés) */
  const CAD = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Crect x='5' y='10.5' width='14' height='10' rx='2.6'/%3E%3Cpath d='M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7'/%3E%3C/svg%3E") center/contain no-repeat`;
  const ico = (t, cote, w, op) => `content:"";position:absolute;top:${t};${cote};width:${w}px;height:${w}px;background:currentColor;-webkit-mask:${CAD};mask:${CAD};opacity:${op};pointer-events:none`;
  if (STYLE === "c") {   /* C · même rose qu'une cliente, sans le trait à gauche, un petit cadenas */
    css += `
${JOUR}:not(.eg-passe),${SEM}:not(.eg-passe),${MD}{background:${fond}!important;color:var(--rv-txt,var(--v-fonce))!important}
${JOUR}::before,${SEM}::after{display:none!important}
${JOUR}{padding-left:29px!important}${JOUR}::after{${ico("50%", "left:10px", 14, .9)};margin-top:-7.5px;display:block!important}
${SEM}::before{${ico("4px", "right:3px", 10, .85)};display:block!important}
${MD}::after{${ico("4px", "right:4px", 11, .85)};display:block!important}
`;
  } else {   /* D · le gris de la couleur de l'appli, sans le trait à gauche : seules les clientes sont en couleur */
    css += `
${JOUR}:not(.eg-passe),${SEM}:not(.eg-passe),${MD}{background:color-mix(in srgb,var(--v-doux,#776D64) 15%,#fff)!important;color:var(--v-fonce)!important}
${JOUR}.eg-passe,${SEM}.eg-passe{background:color-mix(in srgb,var(--v-doux,#776D64) 8%,#fff)!important}
${JOUR}::before,${SEM}::after{display:none!important}
`;
  }
  const st = document.createElement("style"); st.id = "perso-visible"; st.textContent = css; document.head.appendChild(st);
})();
