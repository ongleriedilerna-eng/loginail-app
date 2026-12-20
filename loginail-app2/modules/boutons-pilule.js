/* Loginail · D374 (20/12, Marie : « les boutons comme "Mettre à jour mon site", j'ai l'impression qu'ils sont pas beaux », puis « b. tu peux mettre en ligne »).
   Maquette : tel/boutons-2012.html (version B).
   D186 avait donné à « Enregistrer » / « Valider » la pilule pleine, mais les AUTRES gros boutons (« Mettre à jour mon site », « Modifier la photo »,
   « Ajouter des photos », « Ajouter ce montant », « Télécharger mon livre des recettes »…) gardaient l'ancien rectangle (arrondi 14 px, lettres fines).
   Ici, dans TOUTE l'appli, chaque ancien rectangle devient la même pilule que « Enregistrer » à côté de lui :
   - dans Mon site et Réglages : 54 px, bleu nuit, lettres 17 px (comme egal-site-reglages.js) ;
   - ailleurs : 52 px, couleur de l'appli, lettres 17 px (comme boutons-verre.js).
   Version B : dans une même fenêtre, quand des boutons sont l'un SOUS l'autre, seul le premier reste plein ; les suivants deviennent blancs
   (bord fin, lettres de la couleur). Deux boutons côte à côte (ex. « Non / Oui ») restent tous les deux pleins.
   Ne change aucun texte ni aucun clic : seulement le dessin. Chargé en DERNIER. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const ACC = "var(--v-acc,#2F4C7A)", NUIT = "var(--n9-nuit,#1C2B4B)";
  /* mêmes fenêtres que egal-site-reglages.js ; #E#E pour passer devant la règle générale ci-dessous */
  const F = 'html.v9 #E#E:is(:has(>.vue.on:is([data-p="si"],[data-p="re"])),.c1-coul)>.feuille';
  const st = document.createElement("style");
  st.textContent = `
html body #E#E .btn:is(.bp-p,.bp-s){height:52px!important;min-height:52px!important;border-radius:999px!important;border:0!important;box-shadow:none!important;
  white-space:nowrap!important;overflow:hidden!important;padding-left:16px!important;padding-right:16px!important;
  font:600 17px/1 Jost,sans-serif!important;letter-spacing:.01em!important;text-transform:none!important;
  transition:transform .22s cubic-bezier(.2,.9,.25,1),background-color .12s!important}
html body #E#E .btn.bp-p{background:${ACC}!important;color:#fff!important}
html body #E#E .btn.bp-s{background:#fff!important;color:${ACC}!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,${ACC} 18%,transparent),0 2px 10px rgba(28,43,75,.06)!important}
html body #E#E .btn.bp-p:active{transform:scale(.97)!important;opacity:1!important;background:color-mix(in srgb,${ACC} 86%,#000)!important;transition-duration:.08s!important}
html body #E#E .btn.bp-s:active{transform:scale(.97)!important;opacity:1!important;background:color-mix(in srgb,${ACC} 6%,#fff)!important;transition-duration:.08s!important}
html body #E#E .btn:is(.bp-p,.bp-s):disabled{opacity:.4!important}
/* Mon site et Réglages : exactement le « Enregistrer » de ces fenêtres */
${F} .btn:is(.bp-p,.bp-s){height:54px!important;min-height:54px!important;border-radius:27px!important;font:500 17px Jost,sans-serif!important;letter-spacing:normal!important}
${F} .btn.bp-p{background:${NUIT}!important}
${F} .btn.bp-p:active{background:color-mix(in srgb,${NUIT} 86%,#000)!important}
${F} .btn.bp-s{color:${NUIT}!important;box-shadow:inset 0 0 0 1px rgba(28,43,75,.12),0 2px 10px rgba(28,43,75,.06)!important}
@media (prefers-reduced-motion:reduce){html body #E#E .btn:is(.bp-p,.bp-s){transition:background-color .12s!important}html body #E#E .btn:is(.bp-p,.bp-s):active{transform:none!important}}`;
  document.head.appendChild(st);

  /* l'ancien rectangle : un .btn plein (pas blanc, pas transparent) à l'arrondi de 14 px, pas déjà habillé */
  const plein = c => { const m = c.match(/[\d.]+/g); if (!m) return false; const a = m.length > 3 ? +m[3] : 1; return a > .5 && !(+m[0] > 245 && +m[1] > 245 && +m[2] > 245); };
  const vieux = b => { if (b.matches(".vb-btn,.plein,.bp-p,.bp-s") || !b.offsetParent) return false;
    const s = getComputedStyle(b); return s.borderTopLeftRadius === "14px" && b.offsetHeight >= 40 && plein(s.backgroundColor); };
  const principal = b => b.matches(".vb-btn,.plein,.bp-p");
  /* un bouton plein visible plus HAUT dans la même fenêtre (pas sur la même ligne) → celui-ci devient blanc */
  const dessous = b => { const fe = b.closest(".feuille"); if (!fe) return false; const y = b.getBoundingClientRect().top;
    return [...fe.querySelectorAll(".btn")].some(o => o !== b && o.offsetParent && principal(o) && o.getBoundingClientRect().bottom <= y + 2); };
  /* petit téléphone (320 px) : un long texte (« Télécharger mon livre des recettes ») passait sur 2 lignes →
     les lettres rapetissent juste ce qu'il faut (jamais sous 13 px), le texte reste sur une ligne */
  const ajuste = b => { if (!b.offsetParent || b.dataset.bpW == b.clientWidth) return; b.dataset.bpW = b.clientWidth;
    b.style.removeProperty("font-size");
    for (let t = 16.5; b.scrollWidth > b.clientWidth + 1 && t >= 13; t -= .5) b.style.setProperty("font-size", t + "px", "important"); };
  const trie = () => {
    E.querySelectorAll(".btn").forEach(b => {
      if (vieux(b)) b.classList.add(dessous(b) ? "bp-s" : "bp-p");
      /* le bouton plein du dessus a disparu (ex. « Pas besoin » dans Ma caisse) → le blanc redevient plein */
      else if (b.classList.contains("bp-s") && b.offsetParent && !dessous(b)) b.classList.replace("bp-s", "bp-p");
      if (b.matches(".bp-p,.bp-s")) ajuste(b);
    });
  };
  let att = 0;
  new MutationObserver(() => { if (att) return; att = requestAnimationFrame(() => { att = 0; trie(); }); }).observe(E, { childList: true, subtree: true });
  trie();
})();
