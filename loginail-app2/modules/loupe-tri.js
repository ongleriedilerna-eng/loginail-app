/* ===== 25/12 (Marie : « quand on clique sur la loupe, faudrait une sorte d'animation, là on clique et c'est tout ; pareil pour le A à Z ») =====
   Clientèle, la ligne « A à Z » + loupe (le dessin du 24/12 ne change pas, egal-clientes.js) :
   1 · LA LOUPE : avant, « A à Z » disparaissait d'un coup et la case s'ouvrait en 0,15 s : on ne voyait rien. Maintenant la case blanche part de la loupe
       et s'étire jusqu'à gauche en emmenant la loupe avec elle ; « A à Z » s'efface en glissant devant elle ; « Rechercher un nom » puis la croix arrivent.
       En se fermant : le même chemin à l'envers.
   2 · « A À Z » : le menu sort du mot touché, ses lignes arrivent l'une après l'autre ; il retourne dans le mot (avant : il disparaissait d'un coup).
       Un autre tri choisi : le nouveau mot monte à la place de l'ancien, et la liste se range sous les yeux.
   Le clavier s'ouvre au même moment qu'avant (la case reçoit le toucher tout de suite). « Réduire les animations » : de simples fondus. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)"), C = "cubic-bezier(.32,.72,0,1)", D = "cubic-bezier(.4,.2,.1,1)";   /* D : part plus doucement, pour qu'on voie la case s'étirer */
  const Z = 'html.v9 body #E#E#E#E#E#E#E#E .vue[data-p="cl"]', OUV = ":is(:focus-within,:has(#cherche:not(:placeholder-shown)))", LAB = `${Z} .v-cherche>label.cherche`, TRI = `${Z} .v-cherche>[data-a="tri-menu"]`;
  const st = document.createElement("style"); st.id = "loupe-tri-css";
  st.textContent = `
/* 1 · la case et le mot ne se poussent plus : le mot est posé à gauche de la loupe, la case passe par-dessus en s'ouvrant
   (80 px = la marge de droite, 36, + la loupe et l'écart, 44 : exactement la place d'avant) */
${TRI}{position:absolute!important;top:6px!important;right:80px!important;display:flex!important;transition:opacity .2s .24s ease-out,transform .5s ${D}!important}
${TRI}:is(:active,.vb-appui){transition:opacity .22s ease-out,transform .1s ease-out!important}
${Z} .v-cherche:has(>label.cherche:focus-within,#cherche:not(:placeholder-shown))>[data-a="tri-menu"]{opacity:0!important;transform:translateX(-30px)!important;pointer-events:none!important;transition:opacity .22s ease-out,transform .5s ${D}!important}
${LAB}{z-index:1;overflow:hidden!important;overflow:clip!important;flex:none!important;width:48px!important;transition:width .52s ${D},margin-right .52s ${D},background .2s .34s ease,box-shadow .2s .34s ease,transform .2s cubic-bezier(.2,.8,.2,1)!important}   /* en se fermant, la case reste blanche jusqu'au bout : la loupe ne passe jamais par-dessus les lettres */
${LAB}${OUV}{width:100%!important;transition:width .52s ${D},margin-right .52s ${D},background .12s ease,box-shadow .2s ease,transform .2s cubic-bezier(.2,.8,.2,1)!important}
${LAB}>svg{transition:width .52s ${D},height .52s ${D}!important}
${LAB}>input{transform:translateX(18px);transition:opacity .1s ease-out,transform .4s ${C}!important}
${LAB}${OUV}>input{transform:none;transition:opacity .24s .14s ease-out,transform .46s .06s ${C}!important}
${LAB}>.cherche-x{transform:scale(.4);transition:opacity .1s ease-out,transform .2s ease-out!important}
${LAB}${OUV}>.cherche-x{transform:none;transition:opacity .2s .24s ease-out,transform .34s .24s cubic-bezier(.2,.9,.25,1.15)!important}
/* 2 · le menu sort du mot et y retourne */
${Z} .v-cherche>:is(.tris,.tris-part){transform-origin:calc(100% - 90px) -8px}
${Z} .v-cherche>.tris{animation:lt-menu .4s cubic-bezier(.2,.9,.25,1.06) both}
${Z} .v-cherche>.tris button{animation:lt-ligne .32s ${C} backwards}
${[1, 2, 3, 4, 5, 6].map(n => `${Z} .v-cherche>.tris button:nth-of-type(${n}){animation-delay:${20 + n * 20}ms}`).join("")}
${Z} .v-cherche>.tris-part{pointer-events:none;animation:lt-rentre .22s cubic-bezier(.4,0,.8,.5) both}
@keyframes lt-menu{from{opacity:0;transform:scale(.22)}45%{opacity:1}}
@keyframes lt-ligne{from{opacity:0;transform:translateY(-10px)}}
@keyframes lt-rentre{to{opacity:0;transform:scale(.3)}}
@keyframes lt-fondu{to{opacity:0}}
@media (prefers-reduced-motion:reduce){
${TRI},${Z} .v-cherche:has(>label.cherche:focus-within,#cherche:not(:placeholder-shown))>[data-a="tri-menu"]{transform:none!important;transition:opacity .15s ease!important}
${LAB},${LAB}>svg{transition:none!important}
${LAB}>:is(input,.cherche-x),${LAB}${OUV}>:is(input,.cherche-x){transform:none;transition:opacity .15s ease!important}
${Z} .v-cherche>.tris,${Z} .v-cherche>.tris button{animation:none}
${Z} .v-cherche>.tris-part{animation:lt-fondu .15s ease both}}`;
  document.head.appendChild(st);

  const vue = () => E.querySelector('.vue.on[data-p="cl"]');
  /* la loupe se tasse sous le doigt puis reprend sa taille (seulement à l'ouverture, pas à chaque lettre tapée).
     « clip » plus haut : Safari faisait défiler la case, encore étroite, pour montrer le trait du clavier → la loupe était coupée */
  E.addEventListener("focusin", e => { const i = e.target; if (i.id !== "cherche" || i.value || doux.matches) return;
    const l = i.closest("label.cherche"); if (l && l.scrollLeft) l.scrollLeft = 0; const s = l && l.querySelector(":scope>svg"); if (s && s.animate) s.animate([{ transform: "none" }, { transform: "scale(.8)", offset: .28 }, { transform: "none" }], { duration: 480, easing: "ease-out" }); });

  /* le menu ouvert, un toucher (dessus, ou n'importe où ailleurs : suite.js) : ce qui a changé est regardé juste avant la prochaine image, donc rien ne clignote */
  addEventListener("click", () => {
    const v = vue(), m = v && v.querySelector(".v-cherche>.tris"); if (!m) return;
    const mot = (v.querySelector('[data-a="tri-menu"] .tri-mot') || {}).textContent;
    requestAnimationFrame(() => { const w = vue(); if (!w || w.querySelector(".v-cherche>.tris")) return;
      const c = w.querySelector(".v-cherche"); if (c) { m.className = "tris-part"; m.setAttribute("aria-hidden", "true"); m.inert = true; c.append(m); setTimeout(() => m.remove(), 230); }
      const b = w.querySelector('[data-a="tri-menu"] .tri-mot'); if (!b || b.textContent === mot || !b.animate) return;
      const d = doux.matches;
      b.animate([{ opacity: 0, transform: d ? "none" : "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: d ? 150 : 360, easing: C });
      const r = w.getBoundingClientRect(); let n = 0;
      for (const l of w.querySelectorAll(".cli[data-cli]")) { const q = l.getBoundingClientRect(); if (q.bottom < r.top) continue; if (q.top > r.bottom || n > 13) break;
        l.animate([{ opacity: 0, transform: d ? "none" : "translateY(22px)" }, { opacity: 1, transform: "none" }], { duration: d ? 150 : 380, delay: d ? 0 : 24 * n, easing: C, fill: "backwards" }); n++; } });
  }, true);
})();
