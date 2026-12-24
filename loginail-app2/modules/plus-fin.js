/* Loginail · D189 (02/12, Marie : « je valide », puis « Rose clair ») : Clientes, Mon site, Réglages « plus fins », façon Réglages de l'iPhone.
   Maquette : site/idees/fin-0212/index.html (téléphone « Plus fin », icônes « Rose clair »). Réglé avec les compétences apple-design et gestures.
   Chargé en DERNIER. Rien ne change dans ce que les lignes ouvrent : on ne touche qu'au dessin ; les nouveaux boutons de Mon site
   appuient sur les vrais boutons de l'appli (gardés, cachés).
   1 · Titres en Literata italique 600 (au lieu de 800), 34 px.
   2 · Listes : lignes de 52 px, ronds des clientes 34 px, trait très fin entre deux lignes (décalé après l'icône), plus d'ombres ;
       une valeur courte (« 8 prestations », « Ajoutée »…) passe à droite, en gris, avant le chevron.
   3 · Icônes carrées 30 px ROSE CLAIR (dessin rose) ; seul le carré « Pro » reste rose foncé (D165 : le foncé, c'est ce qui se touche).
   4 · Clientes : ronds du haut au même style (verre), seul le « + » en rose ; recherche en champ gris sans ombre, le tri dedans à droite.
   5 · Mon site : photo du site (pastille « Brouillon · toi seule le vois », « Voir mon site › » posé dessus), puis « Mettre mon site en ligne » en grand (brouillon seulement, D191) ;
       « Réservations en ligne » en une ligne ; le grand carré « Personnaliser mon site » (un seul clic, Marie 02/12 soir) ; plus de grande carte foncée ni de dégradé.
   6 · Réglages : Loginail Pro en une seule ligne (carré Pro, prix, « Activer »).
   7 · Le bas de la liste s'efface en douceur sous la barre. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const ACC = "var(--v-acc,#B5475E)", PALE = "var(--v-rose,#F5E6E4)";
  const V3 = ':is([data-p="cl"],[data-p="si"],[data-p="re"])';
  const CSS = `
/* 1 · l'écriture des titres en 600 (fichier fixe : la variable s'affiche maigre dans Safari, cf. polices.css) ; même taille que « Literata Italique » (88 %) */
@font-face{font-family:'Literata Fin';font-style:normal;font-weight:600;font-display:block;size-adjust:88%;src:url(loginail-app2/polices/Literata-600-italique-latin-ext.woff) format('woff');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C4,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Literata Fin';font-style:normal;font-weight:600;font-display:block;size-adjust:88%;src:url(loginail-app2/polices/Literata-600-italique-latin.woff) format('woff');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}
/* 1 · titres */
html body #E .vue${V3} .v-haut .tete h1{font:600 34px/1.05 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.01em}
html body #E .vue${V3} .v-haut .tete small{font-size:13px;color:var(--gris,#857b72)}

/* 2 · listes façon Réglages de l'iPhone */
html body #E .vue${V3} .liste{padding:0!important;border-radius:14px!important;overflow:hidden;box-shadow:none!important;border:.5px solid rgba(255,255,255,.9)!important;
  background:rgba(255,255,255,.62)!important}
html body #E .vue${V3} .liste>:is(.ligne,.cli){min-height:52px;padding:7px 14px!important;gap:12px;border:0!important;position:relative;box-sizing:border-box}
html body #E .vue${V3} .liste>:is(.ligne,.cli)+:is(.ligne,.cli)::before{content:"";position:absolute;top:0;right:0;left:58px;border-top:.5px solid rgba(30,28,27,.12);pointer-events:none}
html body #E .vue${V3} .liste>.ligne:not(:has(>.s5-ic,>.v-ico))+:is(.ligne,.cli)::before,
html body #E .vue${V3} .liste>.ligne+.ligne:not(:has(>.s5-ic,>.v-ico))::before{left:14px}
html body #E .vue${V3} .liste>:is(.ligne,.cli) .t{padding:0!important;font-size:16.5px!important;line-height:1.25;min-width:0}
html body #E .vue${V3} .liste>:is(.ligne,.cli) .t>b{font-size:16.5px!important;font-weight:400}
html body #E .vue${V3} .liste>:is(.ligne,.cli) .t>span{font-size:13px!important;line-height:1.3;margin-top:1px;color:var(--gris,#857b72)}
/* une valeur courte : à droite, en gris, avant le chevron */
html body #E .vue${V3} .liste>.ligne .t.vf-droite{display:flex;align-items:center;justify-content:space-between;gap:10px}
html body #E .vue${V3} .liste>.ligne .t.vf-droite>span{margin:0;font-size:15px!important;white-space:nowrap;flex:none}
html body #E .vue${V3} .liste .fl{color:#c2b9b1!important;font-size:17px!important;margin-left:auto}
html body #E .vue${V3} .cli .av{width:34px!important;height:34px!important;font:500 12px Jost,system-ui,sans-serif!important;letter-spacing:.03em;flex:none}
html body #E .vue${V3} .k{font-size:13px!important;letter-spacing:.01em!important;text-transform:none!important;color:var(--gris,#857b72)!important;margin:22px 16px 6px!important;font-weight:400}
html body #E .vue[data-p="cl"] .v-lettre{font:500 13px Jost,system-ui,sans-serif!important;color:${ACC};margin:14px 16px 4px!important}

/* les 7 couleurs de l'appli : dans la carte, avec une marge, et plus petites sur un petit téléphone */
html body #E .vue[data-p="re"] .v-teinte .v-ronds-t{box-sizing:border-box;width:100%;padding:2px 14px 12px 14px;display:flex;justify-content:space-between;gap:6px}
html body #E .vue[data-p="re"] .v-teinte .v-ronds-t button{flex:0 1 auto;width:min(34px,calc((100% - 36px) / 7))!important;height:auto!important;aspect-ratio:1;min-width:0}
/* 3 · icônes carrées 30 px, rose clair */
html body #E .vue${V3} :is(.s5-ic,.v-ico){width:30px!important;height:30px!important;border-radius:8px!important;background:${PALE}!important;color:${ACC}!important}
html body #E .vue${V3} :is(.s5-ic,.v-ico) svg{width:17px!important;height:17px!important}

/* 4 · Clientes : ronds du haut, recherche grise avec le tri dedans */
html body #E .vue[data-p="cl"] .v-rondb.plein{background:${ACC}!important;color:#fff!important;border-color:rgba(255,255,255,.3)!important;
  box-shadow:inset 0 1px 1px rgba(255,255,255,.4),0 4px 12px color-mix(in srgb,${ACC} 30%,transparent)!important}
/* 02/12, 9 h 16 (Marie, capture des Réglages d'iOS 26 : « en haut, elle ne bouge pas, mais elle doit être ronde ») :
   la recherche = une pilule de verre ronde, qui reste collée en haut sous la bande du petit titre (D188) ; la liste passe dessous.
   Le haut de Clientes « s'ouvre » (display:contents) pour que la recherche puisse rester collée à l'écran qui défile, et pas à son petit bloc. */
html body #E .vue[data-p="cl"] .v-haut-cl{display:contents}
html body #E .vue[data-p="cl"] .v-cherche{position:sticky!important;top:calc(env(safe-area-inset-top,0px) + 52px - 62px);z-index:50!important;
  margin:14px -22px 12px!important;padding:8px 22px!important;background:transparent}
/* (collée = mesurée depuis le contenu de l'écran : on enlève sa marge du haut, 62 px, ou plus sous l'encoche de l'iPhone) */
html.plein body #E .vue[data-p="cl"] .v-cherche{top:calc(env(safe-area-inset-top,0px) + 52px - max(62px,env(safe-area-inset-top,0px) + 40px))}
html body #E .vue[data-p="cl"].vf-colle label.cherche{background:rgba(255,255,255,.92)!important}
/* 17/12 (D329) : collée sous la bande du « titre qui monte » (calc : la bande = l'encoche + 52 px), dans le MÊME verre ; le verre arrive en suivant
   le défilement (--gi-acc, posé par gestes-iphone.js : 0 → 1 sur les 8 derniers pixels avant de se coller), et le trait de la bande passe sous la recherche */
html body #E .vue[data-p="cl"] .v-cherche::before{content:"";position:absolute;inset:-1px 0 0 0;z-index:-1;pointer-events:none;opacity:var(--gi-acc,0);
  background:color-mix(in srgb,var(--n9-fond,var(--v-c,#EEF3F8)) 84%,transparent);-webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%);
  border-bottom:1px solid rgba(28,43,75,.07)}
/* 24/12 : on descend → elle part avec la page (cr-libre) ; on remonte → elle glisse de sous la bande ; cr-part = elle s'en va (posés plus bas par sens()) */
html body #E .vue[data-p="cl"] .v-cherche{transition:transform .34s cubic-bezier(.32,.72,0,1),opacity .22s ease}
html body #E .vue[data-p="cl"].cr-part .v-cherche{transform:translateY(calc(-1 * var(--cr-d,100%)));opacity:var(--cr-o,0);pointer-events:none}
html body #E#E#E .vue[data-p="cl"].cr-libre .v-cherche{position:relative!important;top:auto!important}
html body #E#E#E .vue[data-p="cl"]:is(.cr-libre,.cr-net) .v-cherche{transition:none!important}
html body #E#E#E .vue[data-p="cl"].cr-libre .v-cherche::before{opacity:0}
#E.cr-part .gi-verre::after{opacity:1!important}
@media (prefers-reduced-motion:reduce){html body #E .vue[data-p="cl"] .v-cherche{transition:opacity .2s ease}html body #E .vue[data-p="cl"].cr-part .v-cherche{transform:none}}
@media (prefers-reduced-transparency:reduce){html body #E .vue[data-p="cl"] .v-cherche::before{background:var(--n9-fond,var(--v-c,#EEF3F8));-webkit-backdrop-filter:none;backdrop-filter:none}}
:is(html body #E .vue[data-p="cl"],#E .pr-haut) label.cherche{height:44px!important;border-radius:999px!important;background:rgba(255,255,255,.72)!important;border:.5px solid rgba(255,255,255,.9)!important;
  box-shadow:0 2px 10px rgba(120,60,70,.08)!important;-webkit-backdrop-filter:blur(16px) saturate(160%);backdrop-filter:blur(16px) saturate(160%);
  padding:0 48px 0 16px!important;gap:8px;color:var(--gris,#857b72)}
#E .pr-haut label.cherche{padding-right:16px!important}
:is(html body #E .vue[data-p="cl"],#E .pr-haut) label.cherche svg{width:17px;height:17px;flex:none}
:is(html body #E .vue[data-p="cl"],#E .pr-haut) label.cherche input{font-size:16px!important}
html body #E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]{position:absolute!important;right:28px;top:50%;margin-top:-17px;background:none!important;border:0!important;box-shadow:none!important;
  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:${ACC}!important}
@media (prefers-reduced-transparency:reduce){:is(html body #E .vue[data-p="cl"],#E .pr-haut) label.cherche{background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  html body #E .vue[data-p="cl"].vf-colle .v-cherche{background:var(--v-c,#F6F3EF);-webkit-backdrop-filter:none;backdrop-filter:none}}

/* 5 · Mon site */
html body #E .vue[data-p="si"].vf-si :is(.po-fete,.msh,.v-apercu .v-bas,.v-apercu .v-nomsite){display:none!important}
html body #E .vue[data-p="si"] .v-apercu{border-radius:16px!important;overflow:hidden;position:relative;box-shadow:0 6px 20px color-mix(in srgb,${ACC} 10%,transparent)!important;border:0!important;padding:0!important;background:none!important}
html body #E .vue[data-p="si"] .v-apercu .v-img{height:150px!important;border-radius:0!important}
#E .vf-etat{position:absolute;top:10px;left:10px;z-index:2;font:500 12px Jost,system-ui,sans-serif;padding:5px 10px;border-radius:99px;color:var(--v-fonce,#1E1C1B);pointer-events:none;
  background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#E .vf-duo{display:flex;gap:8px;margin:12px 0 0}#E .vf-duo:empty{display:none}
#E .vf-voir{position:absolute;right:10px;bottom:10px;z-index:2;font:500 14px Jost,system-ui,sans-serif;color:var(--v-fonce,#1E1C1B);padding:8px 14px;border-radius:99px;border:.5px solid rgba(255,255,255,.8);background:rgba(255,255,255,.6);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);cursor:pointer;transition:transform .1s ease-out}
#E .vf-voir:active{transform:scale(.97)}
@media (prefers-reduced-transparency:reduce){#E .vf-voir{background:#fff;-webkit-backdrop-filter:none;backdrop-filter:none}}
#E .vf-duo button{display:flex;align-items:center;justify-content:center;height:50px;border-radius:99px;font:500 16.5px Jost,system-ui,sans-serif;cursor:pointer;flex:1;border:0}
#E .vf-duo .vf-1{color:#fff;background:${ACC};box-shadow:inset 0 1px 1px rgba(255,255,255,.4),0 8px 20px color-mix(in srgb,${ACC} 28%,transparent)}
#E .vf-chiffre{font:italic 600 21px LoginailTitre,Jost,sans-serif,LoginailTitre,Jost,sans-serif;font-style:normal;color:${ACC}}

/* 6 · Réglages : Loginail Pro en une ligne */
html body #E .vue[data-p="re"] .pro-carte.vf-pro{display:grid!important;grid-template-columns:44px 1fr auto;grid-template-rows:auto auto;column-gap:12px;align-items:center;text-align:left!important;
  padding:12px 14px!important;margin:6px 0 4px!important;border-radius:14px!important;background:rgba(255,255,255,.62)!important;border:.5px solid rgba(255,255,255,.9);color:var(--v-fonce,#1E1C1B)!important;box-shadow:none!important}
#E .pro-carte.vf-pro .vf-pro-ic{grid-row:1/3;width:44px;height:44px;border-radius:12px;background:${ACC};color:#fff;display:grid;place-items:center;font:italic 650 15px LoginailTitre,Jost,sans-serif;font-style:normal}
#E .pro-carte.vf-pro h3{grid-column:2;margin:0!important;font:400 16.5px/1.25 Jost,system-ui,sans-serif!important;color:var(--v-fonce,#1E1C1B)}
#E .pro-carte.vf-pro p{display:none!important}
#E .pro-carte.vf-pro .pro-prix{grid-column:2;margin:1px 0 0!important;font-size:13px!important;color:var(--gris,#857b72)!important}
#E .pro-carte.vf-pro .pro-b{grid-column:3;grid-row:1/3;width:auto!important;margin:0!important;padding:7px 14px!important;background:${ACC}!important;color:#fff!important;font:500 14px Jost,system-ui,sans-serif!important}
#E .pro-carte.vf-pro>:not(h3,p,.pro-prix,.pro-b,.vf-pro-ic,.pro-gere){grid-column:1/-1}
/* 03/12 (Marie) : « Tu es Pro · gérer mon abonnement » était écrit en blanc sur la carte devenue blanche (invisible) ; la carte ne passe plus par le rose */
html body #E .vue[data-p="re"] .pro-carte{transition:none!important}
html body #E .vue[data-p="re"] .pro-carte:not(.vf-pro){visibility:hidden}
/* 03/12 (Marie : « enlève le noir, mets du bleu, du rose… ») : l'onglet choisi en bas, « Jour ▾ » et les numéros des jours prennent la couleur de l'appli */
html body #E nav.ong button.on,html body #E nav.ong button.on svg{color:${ACC}!important}
html body #E .av-titre{color:${ACC}!important}
html body #E .semaine button:not(.on):not(.jc-off) b{color:${ACC}!important}
#E .pro-carte.vf-pro .pro-gere{grid-column:2;margin:1px 0 0!important;padding:0!important;text-align:left;font:400 13.5px/1.3 Jost,system-ui,sans-serif!important;color:${ACC}!important}

/* 7 · le bas de la liste s'efface sous la barre */
#E .vf-bas{position:absolute;left:0;right:0;bottom:0;height:130px;z-index:65;pointer-events:none;opacity:0;transition:opacity .25s;
  background:linear-gradient(transparent,color-mix(in srgb,var(--v-c,#F6F3EF) 92%,transparent));
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);-webkit-mask-image:linear-gradient(transparent,#000 55%);mask-image:linear-gradient(transparent,#000 55%)}
#E.vf-bas-on .vf-bas{opacity:1}
#E.fe .vf-bas{opacity:0}
@media (prefers-reduced-transparency:reduce){
  html body #E .vue${V3} .liste,html body #E .vue[data-p="re"] .pro-carte.vf-pro{background:#fff!important}
  #E .vf-bas{-webkit-backdrop-filter:none;backdrop-filter:none}
}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="plus-fin">${CSS}</style>`);

  const appuie = sel => () => { const b = E.querySelector(sel); if (b) b.click(); };
  const CHEV = '<span class="fl" aria-hidden="true">›</span>';
  const SVG = d => `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { entete: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18"/>', fond: '<path d="M14 4l6 6-8 8H6v-6z"/>',
    aa: '<path d="M4 18l4.5-12L13 18M6 14h5M16 18v-5.5a2.5 2.5 0 0 1 5 0V18M16 15.5h5"/>', charm: '<path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10z"/>',
    resa: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/>' };

  /* 2 · valeurs courtes à droite (sans déplacer le texte : on marque seulement la ligne) */
  function droites(v) {
    v.querySelectorAll(".liste>.ligne>.t").forEach(t => {
      const s = t.querySelector(":scope>span"); if (!s || t.querySelector(":scope>select,:scope>input")) return;
      const txt = s.textContent.trim(), b = (t.firstChild && t.firstChild.nodeType === 3 ? t.firstChild.textContent : "").trim();
      t.classList.toggle("vf-droite", txt.length > 0 && txt.length <= 14 && b.length <= 24 && !/\n/.test(txt) && !s.getAttribute("style"));
    });
  }
  /* 5 · Mon site */
  function monSite(v) {
    if (v.querySelector(".vf-duo")) return;
    const ap = v.querySelector(".v-apercu"); if (!ap) return;
    v.classList.add("vf-si");
    const brouillon = /pas encore en ligne/i.test((v.querySelector(".v-haut .tete small") || {}).textContent || "");
    const etat = document.createElement("span"); etat.className = "vf-etat"; etat.textContent = brouillon ? "Brouillon · toi seule le vois" : "En ligne";
    ap.appendChild(etat);
    const enLigne = v.querySelector(".po-fete button");
    /* 02/12 soir (D191, Marie : version « A ») : « Voir mon site › » est posé sur la photo ; dessous, en brouillon seulement, le grand « Mettre mon site en ligne » */
    const voir = document.createElement("button"); voir.type = "button"; voir.className = "vf-voir"; voir.textContent = "Voir mon site ›";
    voir.onclick = e => { e.stopPropagation(); const i = v.querySelector(".v-apercu [data-ms2='voir']"); if (i) i.click(); };
    ap.appendChild(voir);
    const duo = document.createElement("div"); duo.className = "vf-duo";
    if (enLigne) { duo.innerHTML = `<button class="vf-1" type="button">Mettre mon site en ligne</button>`; duo.querySelector(".vf-1").onclick = () => enLigne.click(); }
    ap.after(duo);
    let bloc = "";
    const msh = v.querySelector(".msh");
    if (msh) { const n = (msh.querySelector("b") || {}).textContent || "0";
      bloc += `<div class="k">Ce mois</div><div class="liste"><div class="ligne vf-resa" role="button"><span class="v-ico">${SVG(IC.resa)}</span><div class="t">Réservations en ligne</div><span class="vf-chiffre">${n}</span>${CHEV}</div></div>`; }
    const haut = v.querySelector(".v-haut");
    (haut || duo).insertAdjacentHTML("afterend", `<div class="vf-blocs">${bloc}</div>`);
    const b = v.querySelector(".vf-blocs");
    b.querySelectorAll(".vf-resa").forEach(l => l.onclick = () => msh.click());
    /* 02/12 soir (Marie : « je préférais avant… un seul clic Personnaliser mon site ») : le grand carré rose revient, juste sous « Mettre en ligne / Voir » */
    const gros = v.querySelector(".psi-gros"); if (gros) duo.after(gros);
  }
  /* 6 · Réglages : Loginail Pro en une ligne */
  function pro(v) {
    const c = v.querySelector(".pro-carte"); if (!c || c.classList.contains("vf-pro")) return;
    c.classList.add("vf-pro"); c.insertAdjacentHTML("afterbegin", '<span class="vf-pro-ic" aria-hidden="true">Plus</span>');
    const b = c.querySelector(".pro-b"); if (b && /Activer/.test(b.textContent)) b.textContent = "Activer";
  }
  let raf = 0;
  const passe = () => {
    raf = 0;
    const v = E.querySelector(":scope>.vue.on"); if (!v) return;
    const p = v.dataset.p;
    if (p === "si") monSite(v);
    if (p === "re") pro(v);
    if (p === "cl" || p === "si" || p === "re") droites(v);
    bas();
  };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(passe); }).observe(E, { childList: true, subtree: true });

  /* 7 · le bas qui s'efface (seulement quand il y a de quoi défiler dessous) */
  const voile = document.createElement("div"); voile.className = "vf-bas"; voile.setAttribute("aria-hidden", "true");
  function bas() {
    if (!voile.isConnected) E.appendChild(voile);
    const v = E.querySelector(":scope>.vue.on");
    /* 10/12 (Marie : « l'effet flou est sur Réglages, Mon site, Clientes mais il est pas sur Accueil ») : l'Accueil aussi */
    const on = !!v && /^(acc|cl|si|re)$/.test(v.dataset.p) && v.scrollHeight - v.scrollTop - v.clientHeight > 4;
    E.classList.toggle("vf-bas-on", on);
    /* la recherche de Clientes est collée en haut : son fond devient la suite de la bande du petit titre */
    const c = v && v.dataset.p === "cl" && v.querySelector(".v-cherche"), b = E.querySelector(".gi-bande");
    /* (mesurée dans la page, offsetTop : ni le recul d'une fenêtre ni la recherche partie en haut, ci-dessous, ne la faussent) */
    const colle = !!c && v.scrollTop > 0 && hautDe(c, v) <= (b ? b.offsetHeight : 52) + 1;
    if (v) v.classList.toggle("vf-colle", colle); E.classList.toggle("vf-cl-colle", colle);
    if (v) sens(v, c, colle);
  }
  /* le haut de la recherche, en px depuis le haut de l'écran de l'appli (sans le zoom de l'écran, sans son « transform ») */
  function hautDe(c, v) {
    let y = 0, n = c; while (n && n !== v) { y += n.offsetTop; n = n.offsetParent; }
    if (n === v) return y - v.scrollTop + v.offsetTop;
    const er = E.getBoundingClientRect(), z = er.height / (E.offsetHeight || er.height) || 1;
    return (c.getBoundingClientRect().top - er.top) / z;   /* (filet : mesurée à l'écran) */
  }
  /* 24/12 (Marie : « quand on clique sur une cliente, rechercher et vues récemment doit partir […] il doit s'afficher quand on va vers le haut ») :
     remplace la règle du 20/12 (qui faisait l'inverse). Comme la barre de Safari sur l'iPhone :
     - on descend : la recherche s'en va AVEC la page, sous la bande (cr-libre : elle n'est plus collée, rien ne bouge en retard) ;
     - on remonte de 12 px : elle glisse de sous la bande et reste collée, puis retrouve sa place tout en haut ;
     - on redescend de 8 px, ou on ouvre une fiche : elle repart (cr-part, puis cr-libre une fois sortie).
     Toujours là pendant qu'on écrit, tant qu'un nom est tapé ou que le menu Trier est ouvert. Le rebond en bas de la liste et les lettres A-Z ne la font pas venir. */
  const DUREE = 360;
  const etat = (v, e) => { v._cr = e; clearTimeout(v._crT); v.classList.toggle("cr-libre", e === "libre"); v.classList.toggle("cr-part", e === "part");
    if (e === "part") v._crT = setTimeout(() => { if (v._cr === "part") { etat(v, "libre"); trait(v); } }, DUREE); };
  const trait = v => E.classList.toggle("cr-part", v.dataset.p === "cl" && v._cr !== "la" && v.classList.contains("on"));
  /* où elle s'en va : sa vraie place dans la page si on en voit encore un bout (près du haut), sinon entièrement sous la bande */
  const sortie = (v, c, tout) => { const b = E.querySelector(".gi-bande"), h = c.offsetHeight, d = tout || v._crN == null ? h : Math.max(0, Math.min(h, (b ? b.offsetHeight : 52) - (v._crN - v.scrollTop)));
    v.style.setProperty("--cr-d", d + "px"); v.style.setProperty("--cr-o", d >= h ? "0" : "1"); };
  const vient = (v, c) => { sortie(v, c, true); v.classList.add("cr-net"); etat(v, "part"); void v.offsetHeight; v.classList.remove("cr-net"); etat(v, "la"); v._crV = performance.now(); };
  function sens(v, c, colle) {
    if (!c) { trait(v); return; }
    const s = v.scrollTop, avant = v._crS == null ? s : v._crS, d = s - avant, max = v.scrollHeight - v.clientHeight, i = c.querySelector("input");
    v._crS = s; if (!v._cr) etat(v, "libre");
    if (v._cr === "libre") v._crN = hautDe(c, v) + s;   /* sa place dans la page */
    const ecrit = !!(i && i.value), occupe = ecrit || (i && i === document.activeElement) || [...c.querySelectorAll(".tris")].some(t => t.offsetHeight > 0);
    v._crC = d * (v._crC || 0) < 0 ? d : (v._crC || 0) + d;   /* le chemin fait dans le même sens */
    if (occupe) { if (v._cr !== "la") etat(v, "la"); v._crC = 0; }
    else if (E.classList.contains("fe")) { if (colle && v._cr === "la") etat(v, "part"); v._crC = 0; }
    else if (!colle || s <= 0) { if (v._cr === "part" || (v._cr === "la" && performance.now() - (v._crV || 0) > DUREE)) etat(v, "libre"); }
    else if (E.querySelector(".v-idx span.on")) { if (v._cr === "la") etat(v, "part"); v._crC = 0; }
    else if (d > 0) { if (v._cr === "la" && v._crC >= 8) etat(v, "part"); }
    else if (d < 0 && avant < max - 1 && v._crC <= -12 && v._cr !== "la") {
      const b = E.querySelector(".gi-bande");
      if (v._cr === "part") { etat(v, "la"); v._crV = performance.now(); }                     /* rattrapée en route : elle repart d'où elle est */
      else if (hautDe(c, v) + c.offsetHeight <= (b ? b.offsetHeight : 52)) vient(v, c);         /* encore un bout visible : elle revient avec la page */
    }
    if (v._cr === "part") sortie(v, c);
    trait(v);
  }
  /* une fiche s'ouvre : la recherche part en même temps que l'écran recule */
  let feAvant = false;
  new MutationObserver(() => { const fe = E.classList.contains("fe"); if (fe === feAvant) return; feAvant = fe; bas(); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("scroll", e => { if (e.target && e.target.classList && e.target.classList.contains("vue")) bas(); }, true);
  /* on écrit dans la recherche : elle revient tout de suite */
  document.addEventListener("focusin", e => { if (e.target && e.target.closest && e.target.closest('#E .vue[data-p="cl"] .v-cherche')) bas(); }, true);
  addEventListener("resize", bas);
  passe();   /* 02/12 : appelé ici (après « voile ») : avant, il plantait au chargement (« Cannot access 'voile' before initialization ») et la fin ne se posait pas */
})();
