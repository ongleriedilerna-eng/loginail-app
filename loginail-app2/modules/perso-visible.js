/* ===== 12/12 (Marie) : « mon application est censée être rose et là c'est bleu » + « il faut un truc différent sur le rendez-vous perso pour qu'on voie que ce n'est pas une cliente » =====
   1 · Les petits chiffres (cloche de l'Accueil, sablier du Planning) étaient bleus en dur (#5B7AAA) : ils prennent la couleur de l'appli.
       Les gris des heures et des petites flèches étaient des gris bleutés de Ciel (#98A2B3, #B4BDCA) : ils prennent le gris de la couleur choisie.
       En Ciel, rien ne bouge (mêmes valeurs qu'avant).
   2 · Le rendez-vous perso a la MÊME couleur qu'une cliente à venir, avec un signe en plus (version choisie par Marie, voir STYLE).
   Chargé en dernier ; ne touche qu'au dessin. */
(function () {
  const STYLE = "a";   /* a = rayures en biais · b = contour en pointillés */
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
  if (STYLE === "a") {
    const ray = a => `repeating-linear-gradient(135deg,transparent 0 6px,rgba(255,255,255,${a}) 6px 10px)`;
    css += `
${JOUR}:not(.eg-passe),${SEM}:not(.eg-passe),${MD}{background:${ray(.62)},var(--rv-fonce,color-mix(in srgb,var(--v-acc) 32%,#fff))!important;color:var(--rv-txt,var(--v-fonce))!important}
${JOUR}.eg-passe,${SEM}.eg-passe{background:${ray(.75)},var(--rv-clair)!important}
${JOUR}::before,${SEM}::after{display:none!important}
`;
  } else {
    css += `
${JOUR}:not(.eg-passe),${SEM}:not(.eg-passe),${MD}{background:#fff!important;box-shadow:inset 0 0 0 1.5px var(--v-acc)!important;border:0!important;color:var(--rv-txt,var(--v-fonce))!important}
${JOUR}:not(.eg-passe),${SEM}:not(.eg-passe){background:#fff!important;box-shadow:none!important;outline:1.5px dashed var(--v-acc)!important;outline-offset:-1.5px!important}
${MD}{box-shadow:none!important;outline:1.5px dashed var(--v-acc)!important;outline-offset:-1.5px!important}
${JOUR}.eg-passe,${SEM}.eg-passe{background:#fff!important;outline:1.5px dashed color-mix(in srgb,var(--v-doux) 60%,#fff)!important;outline-offset:-1.5px!important}
${JOUR}::before,${SEM}::after{display:none!important}
`;
  }
  const st = document.createElement("style"); st.id = "perso-visible"; st.textContent = css; document.head.appendChild(st);
})();
