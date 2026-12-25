/* ===== 05/12 (Marie : « tu m'as toujours pas mis la maquette v9 comme je la vois dans mon téléphone ») · egal-clientes =====
   La zone CLIENTES rendue IDENTIQUE à la maquette maquettes/v9-apple-2027-0312/index.html?seul :
   liste, recherche, tri, appui long, fiche (Fiche / Notes), Nouvelle cliente, Modifier, liste d'attente, Proposer, Importer.
   Ce fichier ne change que le dessin et les textes fixes : chaque bouton garde ses data-… (mêmes écouteurs), le serveur ne bouge pas.
   Rappel : LoginailTitre = General Sans avec size-adjust 120 % → un titre de la maquette en 24 px s'écrit ici 20 px. */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;

  /* les icônes de la maquette (mêmes traits) */
  const P = {
    plus: '<path d="M12 5v14M5 12h14"/>', coeur: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    agenda: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1-2 0-3s2.5 0 4-1 3-3 3-5c0-4-4-7-9-7z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7.5" r="1"/><circle cx="15.5" cy="8.5" r="1"/>',
    relance: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/>', tel: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    message: '<path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4V6a1 1 0 0 1 1-1z"/>', doc: '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/>'
  };
  const ic = (n, t, w) => `<svg width="${t || 18}" height="${t || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
  /* le chevron de la maquette (9 × 15) et sa coche, en masque CSS (prend la couleur du texte) */
  const M_CHEV = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 15'%3E%3Cpath d='M1.5 1.5l6 6-6 6' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
  const M_COCHE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
  const M_RELANCE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`;
  const M_BILLET = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='3' y='6.5' width='18' height='11' rx='2.5' fill='none' stroke='black' stroke-width='1.8'/%3E%3Ccircle cx='12' cy='12' r='2.4' fill='none' stroke='black' stroke-width='1.8'/%3E%3C/svg%3E")`;
  const CL = 'html.v9 body #E .vue[data-p="cl"]';
  const FI = "html.v9 #E .feuille:has(>.fc.v9-fc)", FO = "html.v9 #E .feuille:has(>.fc.v9-mod)";
  /* la croix ronde grise de la maquette (36 px, en haut à droite) */
  const CROIX = `{position:absolute!important;top:22px!important;right:16px!important;left:auto!important;width:36px!important;height:36px!important;min-width:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(31,43,64,.07)!important;color:var(--n9-nuit)!important;box-shadow:none!important;font-size:0!important;display:grid!important;place-items:center!important;z-index:7}`;
  const CROIX2 = `{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}`;

  const st = document.createElement("style");
  st.id = "egal-clientes-css";
  st.textContent = `
/* ================= LISTE ================= */
/* 17/12 (D329, « le titre qui monte ») : la recherche reste COLLÉE sous la bande en verre (le 05/12 elle partait avec la liste) ; elle garde sa place
   (marge + haut = 28 px comme avant) ; son verre arrive en suivant le défilement (plus-fin.js, --gi-acc) ; grise, 40 px, coins 12 */
${CL} .v-cherche,${CL}.vf-colle .v-cherche{position:-webkit-sticky!important;position:sticky!important;top:calc(env(safe-area-inset-top,0px) + 52px - 62px)!important;z-index:50!important;
  margin-top:22px!important;margin-bottom:-2px!important;padding-top:6px!important;padding-bottom:10px!important;background:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-bottom:0!important}
html.v9.plein body #E .vue[data-p="cl"] .v-cherche{top:calc(env(safe-area-inset-top,0px) + 52px - max(62px,env(safe-area-inset-top,0px) + 40px))!important}
${CL} label.cherche,${CL}.vf-colle label.cherche{height:40px!important;border-radius:12px!important;background:rgba(31,43,64,.06)!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:0 12px!important;gap:10px!important;color:var(--n9-gris)!important}
${CL} label.cherche svg{width:16px!important;height:16px!important}
${CL} label.cherche input{font:400 17px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important}
${CL} label.cherche input::placeholder{color:var(--n9-gris);opacity:1}
/* le rond de tri : À CÔTÉ de la recherche (10 px), en verre blanc */
${CL} .v-cherche>[data-a="tri-menu"]{position:relative!important;right:auto!important;left:auto!important;top:auto!important;margin:0!important;background:rgba(255,255,255,.7)!important;color:var(--n9-nuit)!important;
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 1px 3px rgba(28,43,75,.12),0 4px 12px -6px rgba(28,43,75,.25)!important;-webkit-backdrop-filter:blur(20px) saturate(180%)!important;backdrop-filter:blur(20px) saturate(180%)!important}
${CL} .v-cherche>[data-a="tri-menu"] svg{width:20px;height:20px}
/* 07/12 (Marie : « le trait pour trier mes clientes, le même que là où il y a Décembre ») : plus de rond blanc, les 3 traits en escalier du Planning
   (24 px, bouton de 44 px, pâlit quand on le touche) ; quand un tri est choisi, le rond bleu nuit reste pour le dire. Pareil pour trier les prestations. */
html.v9 body #E#E#E :is(.vue[data-p="cl"] [data-a="tri-menu"],[data-pr-tri]):not(.plein){width:44px!important;height:44px!important;min-width:44px!important;margin:0 -4px 0 -6px!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;color:var(--n9-nuit,#1C2B4B)!important;transform:none!important;-webkit-tap-highlight-color:transparent;transition:opacity .15s!important}
html.v9 body #E#E#E :is(.vue[data-p="cl"] [data-a="tri-menu"],[data-pr-tri]):not(.plein):active{opacity:.5!important}
html.v9 body #E#E#E :is(.vue[data-p="cl"] [data-a="tri-menu"],[data-pr-tri]):not(.plein) svg{width:24px!important;height:24px!important}
/* 23/12 (Marie : « les trois traits, c'est nul ») : à la place, le tri choisi écrit en mots, dans la même forme que la recherche (40 px, coins 12), en blanc :
   on voit d'un coup d'œil comment c'est rangé, et que ça se touche. Le doigt posé : il se tasse un peu, tout de suite. */
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]{position:relative!important;inset:auto!important;flex:none!important;display:flex!important;align-items:center;justify-content:center;gap:7px;width:auto!important;min-width:0!important;height:40px!important;
  margin:0!important;padding:0 12px!important;border:0!important;border-radius:12px!important;background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;font:500 16px/1 Jost,sans-serif!important;white-space:nowrap;
  box-shadow:0 1px 2px rgba(28,43,75,.06),0 2px 8px rgba(28,43,75,.05)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;opacity:1!important;transform:none!important;transition:transform .2s cubic-bezier(.2,.8,.2,1)!important;
  -webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]:is(:active,.vb-appui){transform:scale(.96)!important;transition-duration:.1s!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]::before{content:""!important;display:block!important;position:absolute!important;inset:-3px 0!important;background:none!important;box-shadow:none!important;transform:none!important;scale:1!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"] svg{width:9px!important;height:14px!important;flex:none;opacity:.55}
@media (prefers-reduced-motion:reduce){html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]:is(:active,.vb-appui){transform:none!important;opacity:.6!important}}
/* 24/12 (Marie : « une petite loupe à droite, et à côté un truc de A à Z » ; sur la ligne du titre : « c'est trop haut » ; puis « c'est trop petit » ; puis « La 1 ») :
   sur leur propre ligne, sous le titre, à droite, sans cadre : le tri écrit en mots (22 px), puis la loupe (29 px, 48 px à toucher). Touchée, la loupe s'ouvre
   vers la gauche sur toute la largeur (le tri lui laisse la place) ; croix : efface, puis referme. Collée en haut quand on descend, comme avant.
   Une seule case, toujours là : le clavier s'ouvre au toucher. */
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche{margin-top:6px!important;padding-bottom:6px!important;gap:4px!important;justify-content:flex-end;pointer-events:none}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>*{pointer-events:auto}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"]{height:48px!important;padding:0 10px!important;gap:8px!important;font-size:22px!important;background:none!important;box-shadow:none!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>[data-a="tri-menu"] svg{width:12px!important;height:19px!important;opacity:.7!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche{order:2;position:relative;flex:0 0 48px!important;min-width:0;height:48px!important;padding:0 0 0 11px!important;border-radius:15px!important;gap:10px!important;overflow:hidden;background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;cursor:text;
  box-shadow:0 1px 2px rgba(28,43,75,.06),0 2px 8px rgba(28,43,75,.05)!important;transition:flex-grow .32s cubic-bezier(.32,.72,0,1),background .2s ease,transform .2s cubic-bezier(.2,.8,.2,1);-webkit-tap-highlight-color:transparent;touch-action:manipulation}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche>svg{width:23px!important;height:23px!important;flex:none;stroke-width:1.9}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche>input{font-size:19px!important;opacity:0;transition:opacity .16s ease}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche>.cherche-x{opacity:0;pointer-events:none;margin-right:10px!important;flex:none}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:not(:is(:focus-within,:has(#cherche:not(:placeholder-shown)))){background:none!important;box-shadow:none!important;margin-right:-8px!important;cursor:pointer}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:not(:is(:focus-within,:has(#cherche:not(:placeholder-shown))))>svg{width:29px!important;height:29px!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:not(:is(:focus-within,:has(#cherche:not(:placeholder-shown)))):active{transform:scale(.94);transition-duration:.32s,.2s,.1s}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:is(:focus-within,:has(#cherche:not(:placeholder-shown))){flex-grow:1!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:is(:focus-within,:has(#cherche:not(:placeholder-shown)))>input{opacity:1}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:is(:focus-within,:has(#cherche:not(:placeholder-shown)))>.cherche-x{opacity:1;pointer-events:auto}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche:has(#cherche:not(:placeholder-shown))>[data-a="tri-menu"]{display:none!important}
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche>:is(.tris,.tris-part){top:58px!important}
@media (prefers-reduced-motion:reduce){html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche{transition:none}html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] label.cherche:active{transform:none!important}}
/* pendant qu'elle tape un nom, la recherche prend toute la largeur ; le petit titre du tri a le même bord gauche que les autres */
html.v9 body #E#E#E#E#E#E .vue[data-p="cl"] .v-cherche:has(#cherche:focus)>[data-a="tri-menu"]{display:none!important}
${CL} .k:has(+.carte.v-liste){margin-left:4px!important;padding-left:0!important}
@media (max-height:600px){${CL} .v-cherche>:is(.tris,.tris-part) button[data-t]{padding-top:6px!important;padding-bottom:6px!important}}
/* le menu « Trier mes clientes » : sous le rond, aligné à droite, titre gris, pas de fond sur le choix, la coche à droite */
${CL} .v-cherche>:is(.tris,.tris-part){right:36px!important;left:auto!important;top:56px!important;width:250px!important;min-width:0!important;box-sizing:border-box;border-radius:18px!important;padding:6px!important;
  background:rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);box-shadow:0 18px 40px -10px rgba(28,43,75,.3),0 0 0 .5px rgba(28,43,75,.08)!important;
  transform-origin:calc(100% - 20px) 0;animation:egMenu .3s cubic-bezier(.2,.9,.25,1.1) both}
@keyframes egMenu{from{opacity:0;transform:scale(.6)}}
${CL} .v-cherche>:is(.tris,.tris-part)::before{content:"Trier";display:block;font:400 13px Jost,sans-serif;color:var(--n9-gris);padding:8px 12px 4px}
${CL} .v-cherche>:is(.tris,.tris-part) button{background:none!important;padding:11px 12px!important;font:400 17px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important;border-radius:12px!important}
${CL} .v-cherche>:is(.tris,.tris-part) button:active{background:rgba(31,43,64,.06)!important}
${CL} .v-cherche>:is(.tris,.tris-part) button>span{font-size:0!important;width:16px;height:16px;flex:none}
${CL} .v-cherche>:is(.tris,.tris-part) button>span:not(:empty){background:currentColor;-webkit-mask:${M_COCHE} center/contain no-repeat;mask:${M_COCHE} center/contain no-repeat}
/* les lignes : nom en 500, chevron de la maquette */
${CL} .cli .t b{font-weight:500!important}
${CL} .cli .fl svg{display:none!important}
${CL} .cli .fl{width:9px!important;height:15px!important;margin-right:2px!important;color:#B4BDCA!important}
${CL} .cli .fl::before{content:"";width:9px;height:15px;background:currentColor;-webkit-mask:${M_CHEV} center/contain no-repeat;mask:${M_CHEV} center/contain no-repeat}
${CL} .cli .v9c-epi svg{width:15px;height:15px}
/* « 1 lapin » et « Nouvelle » : dans la petite ligne grise, comme la maquette (plus de pilule, plus d'anneau) */
${CL} .cli .t b>:is(em.lap,em.nv){display:none!important}
${CL} .cli.neuve .av{box-shadow:none!important}
${CL} .cli.neuve .t span.enl{color:var(--n9-gris)!important}
/* 09/12 (Marie) : en A à Z, juste le nom (sauf « Nouvelle, a réservé en ligne ») */
${CL} .cli.cl-seul .t>span:not(.enl){display:none!important}
/* « À relancer » (pas dans la maquette) : une ligne blanche de la liste, avec son rond */
${CL} .su-rel{display:flex!important;align-items:center!important;gap:14px!important;width:auto!important;margin:12px 14px 0 -6px!important;min-height:64px;box-sizing:border-box;padding:12px 14px 12px 16px!important;border:0!important;border-radius:22px!important;background:#fff!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;text-align:left;color:var(--n9-nuit)!important}
${CL} .su-rel::before{content:"";flex:none;width:40px;height:40px;border-radius:50%;background:var(--n9-ciel) no-repeat center/18px;
  -webkit-mask:none;box-shadow:none}
${CL} .su-rel>div{flex:1;min-width:0;font:500 16px/1.25 Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important}
${CL} .su-rel>div span{display:block;font:400 14px/1.3 Jost,sans-serif!important;color:var(--n9-gris)!important;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${CL} .su-rel>span:not(.eg-ic){font-size:0!important;width:9px;height:15px;flex:none;margin-right:2px!important;background:#B4BDCA;-webkit-mask:${M_CHEV} center/contain no-repeat;mask:${M_CHEV} center/contain no-repeat}
${CL} .su-rel .eg-ic{position:absolute;left:27px;top:50%;margin-top:-9px;color:var(--n9-nuit);display:grid}
${CL} .su-rel{position:relative}
/* l'alphabet à droite : 11 px, lettres absentes en gris clair */
html.v9 #E .v-idx{padding:6px 4px!important}
html.v9 #E .v-idx span{font-size:11px!important;width:18px!important}
html.v9 #E .v-idx span.x{opacity:1!important;color:#C2C9D4!important}
/* 05/12 : plus de « margin-top:-13px » : il remontait l alphabet ; vernis.js le pose au milieu de la liste qu on voit */
/* l'appui long : l'ordre et le dessin de la maquette */
.ep-menu{display:flex!important;flex-direction:column;width:236px!important;max-width:236px!important;background:rgba(255,255,255,.96)!important;border-radius:16px!important;box-shadow:0 18px 40px -10px rgba(28,43,75,.3),0 0 0 .5px rgba(28,43,75,.08)!important}
.ep-menu .ep-nom{order:0;color:var(--n9-gris,#6E7A8E)!important;padding:9px 16px 6px!important}
.ep-menu [data-gi-cl="tel"]{order:1}.ep-menu [data-gi-cl="sms"]{order:2}.ep-menu [data-ep="pin"]{order:3}.ep-menu [data-v9ep="att"]{order:4}.ep-menu [data-ep="modif"]{order:5}.ep-menu [data-ep="suppr"]{order:6}
.ep-menu button{padding:12px 16px!important}

/* ================= LES FENÊTRES DE LA ZONE : marges de 16 px, titre à 20 px du bord, croix grise ================= */
${FI},${FO}{padding-left:16px!important;padding-right:16px!important}
${FI} .fe-x,${FO} .fe-x,html.v9 #E .feuille:has(.eg-imp) .fe-x,html.v9 #E .feuille:has(.v9-pr) .fe-x${CROIX}
${FI} .fe-x::before,${FO} .fe-x::before,html.v9 #E .feuille:has(.eg-imp) .fe-x::before,html.v9 #E .feuille:has(.v9-pr) .fe-x::before${CROIX2}

/* ================= FICHE ================= */
/* le haut (nom, crayon, « 1 visite ») reste en place quand on descend, comme la maquette */
html.v9 #E .fc.v9-fc>.fi-haut{position:sticky!important;top:-12px;z-index:6;background:var(--n9-fond,#EEF3F8);margin:-12px -16px 0!important;padding:22px 64px 8px 64px!important;justify-content:center}
html.v9 #E .fc.v9-fc>.fi-haut h3{font-size:20px!important;line-height:1.3!important;padding:0!important}
/* 18/12 (Marie, D337) : le prénom AU MILIEU de l'écran (64 px de chaque côté = la place de la croix et de la flèche ‹), plus rien à côté ;
   un nom long passe sur 2 lignes, centré, jamais sous la croix ; le @instagram centré dessous. Toucher le prénom = « Modifier [prénom] » */
html.v9 #E .fc.v9-fc>.fi-haut .fi-g{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;text-align:center}
html.v9 #E .fc.v9-fc>.fi-haut .fi-nom{justify-content:center;text-align:center;max-width:100%;white-space:normal!important;overflow-wrap:anywhere}
html.v9 #E .fc.v9-fc>.fi-haut .fi-g .fi-ig{text-align:center}
html.v9 #E .fc.v9-fc>.fi-haut .fi-nom.v9-nom-touche{cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;transition:opacity .1s;outline:0}
html.v9 #E .fc.v9-fc>.fi-haut .fi-nom.v9-nom-touche:active{opacity:.55}
html.v9 #E .fc.v9-fc>.fi-haut small{margin-top:2px!important;color:var(--n9-gris)!important;font:400 15px Jost,sans-serif!important}
${FI} .fe-x{top:36px!important}
html.v9 #E .fc.v9-fc .v9-fa{margin-top:14px!important}
/* 14/12 (Marie, version A) : Appeler et Message en blanc, comme « Lui envoyer son rendez-vous » et « Prendre un rendez-vous » (avant : bleu clair) ; l’Accueil garde les siens */
html.v9 #E .fc.v9-fc .v9-fa button{background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .fc.v9-fc .v9-fa button:active{background:#F1F4F8!important}
/* « Le suivant » : chevron de la maquette */
html.v9 #E .fc.v9-fc .sv-b .sv-fl{font-size:0!important;width:9px;height:15px;flex:none;margin-right:4px;background:#9AA6B8;-webkit-mask:${M_CHEV} center/contain no-repeat;mask:${M_CHEV} center/contain no-repeat}
/* « Elle me doit quelque chose » : le + de la maquette, 16 px */
html.v9 #E .fc.v9-fc .dt-plus{display:flex!important;align-items:center;gap:12px;width:100%;margin:4px 0 0!important;padding:8px 14px!important;font:500 16px Jost,sans-serif!important;color:var(--n9-bleu)!important;background:none!important;border:0!important;text-align:left}
html.v9 #E .fc.v9-fc .dt-plus svg{flex:none}
html.v9 #E .fc.v9-fc .eg-astuce{font:400 14px/1.4 Jost,sans-serif;color:var(--n9-gris);margin:4px 4px 0}
/* Notes : « + 15 » choisi → la phrase de la maquette */
html.v9 #E .fc.v9-notes .fi-carte>.fi-lg.fi-cache{display:flex!important}
html.v9 #E .fc.v9-notes .eg-cache{display:none!important}

/* ================= NOUVELLE CLIENTE / MODIFIER ================= */
${FO} .fc>h3{font:700 20px/1.3 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;margin:10px 52px 12px 4px!important;text-align:left!important}
${FO} .v9m-g{margin-top:12px!important}
${FO} .v9m-g:first-child{margin-top:0!important}
${FO} .eg-h2{display:flex;align-items:baseline;justify-content:space-between;font:500 20px Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,#1F2B40);padding:30px 4px 10px}
${FO} .eg-h2 small{font:400 15px Jost,sans-serif;color:var(--n9-gris);letter-spacing:0}
${FO} .eg-h2+.v9m-g{margin-top:0!important}
/* l'accord SMS d'anniversaire : 05/12 (Marie : « quand je l'active, il n'y a rien qui se passe », « la pilule est bizarre »)
   → le VRAI interrupteur de l'appli (le même que « Carte de fidélité » : loupe sous le doigt, petit tic, on peut le glisser) ;
   la case à cocher reste cachée derrière, c'est elle qu'on enregistre. */
${FO} .v9m-ok{display:flex!important;flex-wrap:wrap;align-items:center!important;gap:12px!important;padding:12px 16px!important;min-height:64px;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
${FO} .v9m-ok .eg-t{flex:1;min-width:0;font:400 16px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1F2B40)}
${FO} .v9m-ok .eg-t{width:auto!important}${FO} .v9m-ok .eg-t small{display:block;text-indent:0;padding:0!important;margin-left:0!important;font:400 13px/1.3 Jost,sans-serif;color:var(--n9-gris);margin-top:2px}
${FO} .v9m-ok input[type=checkbox]{position:absolute!important;opacity:0!important;width:1px!important;height:1px!important;margin:0!important;pointer-events:none}
${FO} .v9m-ok>.v9l-sw{order:2;flex:none!important;margin-left:auto!important}
${FO} .v9m-ok>.eg-date{order:3;flex:0 0 100%!important;margin:-4px 0 0!important;font:400 13px/1.35 Jost,sans-serif!important;color:var(--n9-bleu,#2F4C7A)!important}
${FO} .v9m-ok>.eg-date[hidden]{display:none!important}
/* 05/12 (Marie : « on veut du rapide ») : l'anniversaire se TAPE, jour · mois · année, clavier de chiffres, on passe tout seul à la case suivante */
${FO} .v9m-l .eg-dn{flex:1;min-width:0;display:flex;align-items:center;gap:4px}
${FO} .v9m-l .eg-dn input.eg-d{flex:none!important;width:3ch!important;padding:14px 0!important;text-align:center!important;font:400 16px/1.3 Jost,sans-serif!important;font-variant-numeric:tabular-nums}
${FO} .v9m-l .eg-dn input.eg-d.eg-a{width:5.2ch!important}
${FO} .v9m-l .eg-dn i{font-style:normal;color:#A9B2C0;font:400 16px Jost,sans-serif}
${FO} .v9m-l input#c-a.eg-cache{position:absolute!important;opacity:0!important;width:1px!important;height:1px!important;padding:0!important;pointer-events:none;flex:none!important}
/* Notes : un titre et une grande case blanche */
${FO} .fc>.lab2{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em;color:var(--n9-nuit,#1F2B40)!important;padding:30px 4px 10px!important;margin:0!important;text-transform:none!important}
${FO} #c-no{display:block;width:100%;box-sizing:border-box;min-height:92px;border:0!important;border-radius:22px!important;background:#fff!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;padding:14px 16px!important;font:400 16px/1.4 Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40);resize:none}
${FO} #c-no::placeholder{color:#A9B2C0}
${FO} .v9m-l input::placeholder{color:#A9B2C0!important;opacity:1}
${FO} [data-a="cli-ok"]{height:54px!important;border-radius:27px!important;font:500 17px Jost,sans-serif!important;margin-top:16px!important}
${FO} .eg-retour{display:block;margin:-14px auto 0;position:relative;z-index:2;border:0;background:none;font:400 15px Jost,sans-serif;color:var(--n9-gris);cursor:pointer;padding:6px 12px}

/* ================= LISTE D'ATTENTE / PROPOSER / IMPORTER ================= */
html.v9 #E .feuille .v9s-tete h3{font-size:20px!important;line-height:1.3!important}
html.v9 #E .feuille .v9s-tete{padding-top:10px!important}
html.v9 #E .feuille:has(.v9att) .v9a-plus{margin-top:14px!important}
html.v9 #E .feuille:has(.v9-pr){height:calc(100% - 54px)!important;max-height:none!important;padding-left:16px!important;padding-right:16px!important}
html.v9 #E .v9-pr h3{font:700 20px/1.3 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;margin:10px 52px 0 4px!important}
html.v9 #E .v9-pr-s{font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important;margin:3px 52px 16px 4px!important}
html.v9 #E .v9-pr-k{display:none!important}
html.v9 #E .v9-pr-m{display:block;border:0!important;border-radius:18px!important;background:#fff!important;padding:12px 14px!important;min-height:102px;font:400 15px/1.4 Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40);resize:none!important;box-shadow:none!important}
html.v9 #E .v9-pr-env{height:54px!important;border-radius:27px!important;margin:22px 0 0!important;font:500 17px Jost,sans-serif!important;gap:8px;background:var(--n9-nuit)!important}
html.v9 #E .v9-pr-2{margin-top:10px!important}
html.v9 #E .v9-pr-2>*{height:44px!important;border-radius:22px!important;border:0!important;background:#fff!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important;gap:7px;text-decoration:none}
html.v9 #E .v9-pr-fin{border-top:.5px solid var(--n9-trait,#E6EBF2)!important;margin-top:22px!important;padding-top:18px!important}
html.v9 #E .v9-pr-fin button{height:46px!important;border-radius:23px!important;background:#fff!important;color:var(--n9-nuit)!important;font:500 15.5px Jost,sans-serif!important}
html.v9 #E .v9-pr-fin button.oui{height:54px!important;border-radius:27px!important;background:var(--n9-nuit)!important;color:#fff!important;font:500 17px Jost,sans-serif!important}
html.v9 #E .v9-pr-fin button[data-v9pa="non"]{background:none!important;color:var(--n9-gris)!important;font:400 15px Jost,sans-serif!important;height:auto!important;padding:6px 12px}
html.v9 #E .feuille:has(.eg-imp){height:auto!important;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 24px)!important}
/* Importer : d'abord le choix (contacts / fichier), comme la maquette */
html.v9 #E .eg-imp .v9a-l .v9a-av{border-radius:10px;width:34px;height:34px;background:var(--n9-past)}
html.v9 #E .eg-imp .v9a-l::before{left:62px!important}
html.v9 #E .eg-imp .eg-chev{flex:none;width:9px;height:15px;margin-right:2px;background:#B4BDCA;-webkit-mask:${M_CHEV} center/contain no-repeat;mask:${M_CHEV} center/contain no-repeat}
@media (max-width:350px){html.v9 #E .feuille .v9s-tete h3,html.v9 #E .v9-pr h3,${FO} .fc>h3{font-size:19px!important}}
@media (prefers-reduced-motion:reduce){${CL} .v-cherche>:is(.tris,.tris-part){animation:none}}
/* 06/12 (Marie : « les clientes, c'est écrit un peu trop gros ») : liste plus fine — nom 15, ligne du dessous 13, rond 36 */
${CL} .cli{min-height:56px!important;padding:9px 14px 9px 16px!important;gap:12px!important}
${CL} .cli+.cli::before{left:64px!important}
${CL} .cli .av{width:36px!important;height:36px!important;font-size:13px!important}
${CL} .cli .t b{font-size:15px!important;line-height:1.25!important}
${CL} .cli .t span{font-size:13px!important;margin-top:1px!important}
${CL} .su-rel{width:calc(100% - 8px)!important;min-width:0!important;min-height:56px!important;padding:9px 14px 9px 16px!important;gap:12px!important}
${CL} .su-rel::before{width:36px!important;height:36px!important}
${CL} .su-rel .eg-ic{left:25px!important}
${CL} .su-rel>div{font-size:15px!important}
${CL} .su-rel>div span{font-size:13px!important;margin-top:1px!important}
${CL} .v-lettre{font-size:14px!important;margin-top:16px!important;margin-bottom:6px!important}
/* 06/12 (Marie : « ça n'est pas droit aligné », « À récupérer » décalé) : UN bord à gauche et UN bord à droite pour tout l'écran,
   ceux des listes (la place de l'alphabet reste à droite) : titre, ronds du haut, recherche, tri, À récupérer, À relancer, lettres, listes
   (comme les autres onglets : les cartes à 16, les textes posés dessus — titre, nombre, lettres — 4 px plus loin, à 20) */
${CL} .v-haut-cl>.tete{margin-left:-6px!important;margin-right:14px!important}
${CL} .v-cherche{padding-left:16px!important;padding-right:36px!important}
${CL} .v-haut-cl>.tete>div:first-child{padding-left:4px!important}
${CL} .v-lettre{margin-left:4px!important}
${CL} :is(.su-rel,.dt-qd){width:calc(100% - 8px)!important;min-width:0!important}
${CL} :is(.su-rel,.dt-qd,.dt-li){margin-left:-6px!important;margin-right:14px!important}
/* « À récupérer » dessiné comme « À relancer » : ligne blanche 56 px, rond avec un billet, montant puis flèche (tournée quand la liste est ouverte) */
${CL} .dt-qd{position:relative;box-sizing:border-box;min-height:56px;margin-top:12px!important;margin-bottom:0!important;padding:9px 14px 9px 16px!important;gap:12px!important;border-radius:22px!important;background:#fff!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;color:var(--n9-nuit)!important}
${CL} .dt-qd::before{width:36px!important;height:36px!important;border-radius:50%!important;background:var(--n9-ciel)!important}
${CL} .dt-qd::after{content:"";position:absolute;left:25px;top:50%;width:18px;height:18px;margin-top:-9px;background:var(--n9-nuit);-webkit-mask:${M_BILLET} center/contain no-repeat;mask:${M_BILLET} center/contain no-repeat}
${CL} .dt-qd>div{min-width:0}
${CL} .dt-qd b{font:500 15px/1.25 Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important}
${CL} .dt-qd small{display:block;font:400 13px/1.3 Jost,sans-serif!important;color:var(--n9-gris)!important;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${CL} .dt-qd em{display:flex;align-items:center;gap:12px;flex:none;font:500 15px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important}
${CL} .dt-qd em::after{content:"";width:9px;height:15px;margin-right:2px;background:#B4BDCA;-webkit-mask:${M_CHEV} center/contain no-repeat;mask:${M_CHEV} center/contain no-repeat;transition:rotate .2s ease}
${CL} .dt-qd[aria-expanded="true"] em::after{rotate:90deg}
${CL} .dt-li{margin-top:8px!important;border-radius:22px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)}
${CL} .dt-li>div{padding:10px 14px 10px 16px!important;gap:12px!important}
@media (prefers-reduced-motion:reduce){${CL} .dt-qd em::after{transition:none}}
`;
  document.head.appendChild(st);

  /* ---------- les textes et petits morceaux posés après chaque affichage ---------- */
  const h1 = m => { const h = Math.floor(m / 60), n = m % 60; return h + " h" + (n ? " " + String(n).padStart(2, "0") : ""); };
  const heures = s => s.replace(/(\d{1,2})[h:](\d{2})\b/g, (x, a, b) => h1(+a * 60 + +b));
  function liste() {
    const v = E.querySelector('.vue.on[data-p="cl"]'); if (!v) return;
    v.querySelectorAll(".cli[data-cli]").forEach(r => {
      const sp = r.querySelector(".t>span"); if (!sp) return;
      let t = sp.textContent, t0 = t;
      if (r.classList.contains("neuve") && /^A réservé en ligne/.test(t)) t = "Nouvelle fiche, réservé en ligne";
      t = t.replace(/\s·\s/g, ", ");
      if (/^Aujourd’hui \d/.test(t) || /^Demain \d/.test(t)) t = t.replace(/^(Aujourd’hui|Demain) /, "$1, ");
      t = heures(t);
      const lap = r.querySelector(".t b>em.lap");
      if (lap && !r.dataset.egLap) { r.dataset.egLap = "1"; t += ", " + lap.textContent.trim(); }
      if (t !== t0) sp.textContent = t;
    });
    const rel = v.querySelector(".su-rel"); if (rel && !rel.querySelector(".eg-ic")) rel.insertAdjacentHTML("afterbegin", `<span class="eg-ic">${ic("relance", 18)}</span>`);
  }
  function fiche() {
    const fc = E.querySelector(".feuille>.fc.v9-fc"); if (!fc) return;
    const sv = fc.querySelector(".sv-b b"); if (sv) { const t = heures(sv.textContent.replace(/\s·\s/g, ", ")); if (t !== sv.textContent) sv.textContent = t; }
    const sm = fc.querySelector(".sv-b small"); if (sm) { const m = /^(\d+) semaines? après/.exec(sm.textContent); if (m) sm.textContent = `Dans ${m[1]} semaine${+m[1] > 1 ? "s" : ""}, son rythme`; }
    fc.querySelectorAll(".sv-l>div").forEach(d => { const f = d.firstChild; if (f && f.nodeType === 3) { const t = heures(f.textContent); if (t !== f.textContent) f.textContent = t; } });
    const dt = fc.querySelector(".dt-plus"); if (dt && !dt.querySelector("svg")) { const f = dt.firstChild; if (f && f.nodeType === 3) f.textContent = f.textContent.replace(/^[＋+]\s*/, ""); dt.insertAdjacentHTML("afterbegin", ic("plus", 18, 2)); }
    fc.querySelectorAll(".fi-t3 small").forEach(s => { if (s.textContent === "aucune visite") { s.textContent = "pour l’instant"; const b = s.parentElement.querySelector("b"); if (b && b.textContent.trim() === "—") b.textContent = "Aucune visite"; } });
    const vis = fc.querySelector(".fi-carte.v9-vis"); if (vis && !vis.querySelector("[data-rdv]") && /Rien pour l’instant/.test(vis.textContent)) vis.outerHTML = '<p class="eg-astuce">Aucune visite pour l’instant.</p>';
    if (fc.classList.contains("v9-notes")) notes(fc);
  }
  const PIC = { "Sa vie": "coeur", "Son rendez-vous": "agenda", "Ses ongles": "palette" };
  function notes(fc) {
    /* les icônes de la maquette : une par groupe (cœur, agenda, palette) */
    fc.querySelectorAll(".fi-k").forEach(k => { const g = PIC[k.textContent.trim().replace(/^./, c => c.toUpperCase())] || PIC[Object.keys(PIC).find(x => x.toLowerCase() === k.textContent.trim().toLowerCase())];
      const c = k.nextElementSibling; if (!g || !c || !c.classList.contains("fi-carte")) return;
      c.querySelectorAll(".fi-ic2").forEach(i => { if (i.dataset.eg !== g) { i.dataset.eg = g; i.innerHTML = ic(g, 17); } }); });
    /* toutes les questions visibles (la maquette n'a pas « Voir les 4 autres questions ») */
    fc.querySelectorAll(".fi-plus").forEach(b => { if (/^Voir les/.test(b.textContent.trim())) b.classList.add("eg-cache"); });
    /* 20/12 (Marie, version A) : « + 15 min » choisi : « Tous ses rendez-vous durent 15 min de plus, même ceux pris sur ton site. » */
    const on = fc.querySelector("#tpl .tpl-ch button.on"), no = fc.querySelector("#tpl .tpl-note");
    if (on && no) { const m = +on.dataset.tp || 0, t = m ? `Tous ses rendez-vous durent ${m} min de plus, même ceux pris sur ton site.` : "Elle met plus de temps que les autres\u00a0? Ses rendez-vous seront allongés tout seuls, même ceux pris sur ton site."; if (no.textContent !== t) no.textContent = t; }
    fc.querySelectorAll(".fi-qq").forEach(q => { const f = q.firstChild; if (f && f.nodeType === 3 && /^Son métier\s*\?$/.test(f.textContent.trim())) f.textContent = "Son métier"; });
  }
  function formulaire() {
    const fc = E.querySelector(".feuille>.fc.v9-mod"); if (!fc) return;
    /* 05/12 : l'accord SMS d'anniversaire est vérifié À CHAQUE passage (avant : habillé une seule fois → l'ancien texte
       « Lui envoyer un SMS… (elle est d'accord) » et une pilule bancale revenaient dès la 2e ouverture) */
    const ok = fc.querySelector(".v9m-ok");
    if (ok && !ok.querySelector(".eg-t")) { [...ok.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); });
      ok.insertAdjacentHTML("afterbegin", '<span class="eg-t">SMS pour son anniversaire<small>Accord donné pour le recevoir</small></span>'); }
    if (ok) interrupteur(ok, fc);
    dateRapide(fc);
    /* la marque « déjà fait » va sur le bouton Enregistrer, recréé à chaque ouverture : la boîte .fc, elle, sert à toutes
       les fenêtres (ouvre() ne change que son contenu) → avec la marque sur .fc, seule la 1re ouverture était habillée */
    const okb = fc.querySelector('[data-a="cli-ok"]'); if (!okb || okb.dataset.eg) return;
    okb.dataset.eg = "1";
    const neuve = !okb.dataset.id;
    const p = fc.querySelector("#c-p"), t = fc.querySelector("#c-t");
    if (p && !p.placeholder) p.placeholder = "Obligatoire";
    if (t && !t.placeholder) t.placeholder = "Pour ses rappels";
    const g = fc.querySelectorAll(".v9m-g");
    if (neuve && g[1] && !fc.querySelector(".eg-h2")) g[1].insertAdjacentHTML("beforebegin", '<div class="eg-h2">En plus<small>facultatif</small></div>');
    if (!neuve) { const b = fc.querySelector('[data-a="cli-ok"]'); if (b && !fc.querySelector(".eg-retour")) b.insertAdjacentHTML("afterend", `<button type="button" class="eg-retour" data-eg-retour="${b.dataset.id}">Revenir à sa fiche</button>`); }
  }
  /* Anniversaire : 3 petites cases à taper (JJ MM AAAA) à la place de la roue de l'iPhone ; la vraie case #c-a reste derrière
     (c'est elle qu'on enregistre et que fix-clientes vérifie) : « 1995-02-05 », vide, ou « ? » si la date n'est pas complète */
  function dateRapide(fc) {
    const an = fc.querySelector("#c-a"); if (!an || an.dataset.dr || !an.closest(".v9m-l")) return;
    an.dataset.dr = "1";
    const v0 = /^(\d{4})-(\d{2})-(\d{2})/.exec(an.value || "");
    an.type = "text"; an.readOnly = true; an.tabIndex = -1; an.classList.add("eg-cache");
    const box = document.createElement("div"); box.className = "eg-dn";
    box.innerHTML = '<input class="eg-d eg-j" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="JJ" aria-label="Jour" autocomplete="off"><i>/</i>'
      + '<input class="eg-d eg-m" inputmode="numeric" pattern="[0-9]*" maxlength="2" placeholder="MM" aria-label="Mois" autocomplete="off"><i>/</i>'
      + '<input class="eg-d eg-a" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="AAAA" aria-label="Année" autocomplete="off">';
    an.before(box);
    const [j, m, a] = box.querySelectorAll("input");
    if (v0) { j.value = v0[3]; m.value = v0[2]; a.value = v0[1]; }
    /* année en 2 chiffres : 95 → 1995, 05 → 2005 */
    const annee = y => y.length === 4 ? +y : y.length === 2 ? (+y <= new Date().getFullYear() % 100 ? 2000 : 1900) + +y : 0;
    const compose = () => {
      const jj = +j.value, mm = +m.value, aa = annee(a.value);
      let v = "";
      if (j.value || m.value || a.value) {
        const d = new Date(aa, mm - 1, jj);
        v = jj && mm && aa && d.getDate() === jj && d.getMonth() === mm - 1 ? `${aa}-${String(mm).padStart(2, "0")}-${String(jj).padStart(2, "0")}` : "?";
      }
      if (an.value !== v) { an.value = v; an.dispatchEvent(new Event("input", { bubbles: true })); an.dispatchEvent(new Event("change", { bubbles: true })); }
    };
    const suite = n => { n.focus(); try { n.select(); } catch (_) {} };
    const garde = i => { const c = i.value.replace(/\D/g, ""); if (c !== i.value) i.value = c; };
    j.addEventListener("input", () => {
      /* coller « 05/02/1995 » d'un coup */
      const t = /^(\d{1,2})\D+(\d{1,2})\D+(\d{2,4})$/.exec(j.value.trim());
      if (t) { j.value = t[1].padStart(2, "0"); m.value = t[2].padStart(2, "0"); a.value = t[3]; compose(); return a.focus(); }
      garde(j); if (j.value.length === 2 || +j.value > 3) { if (j.value.length === 1) j.value = "0" + j.value; suite(m); } compose(); });
    m.addEventListener("input", () => { garde(m); if (m.value.length === 2 || +m.value > 1) { if (m.value.length === 1) m.value = "0" + m.value; suite(a); } compose(); });
    a.addEventListener("input", () => { garde(a); compose(); });
    a.addEventListener("blur", () => { if (a.value.length === 2) { a.value = String(annee(a.value)); compose(); } });
    [j, m].forEach(i => i.addEventListener("blur", () => { if (i.value.length === 1 && +i.value) { i.value = "0" + i.value; compose(); } }));
    /* effacer dans une case vide → on revient à la précédente */
    m.addEventListener("keydown", e => { if (e.key === "Backspace" && !m.value) { e.preventDefault(); j.focus(); } });
    a.addEventListener("keydown", e => { if (e.key === "Backspace" && !a.value) { e.preventDefault(); m.focus(); } });
    /* toucher le mot « Anniversaire » ou une barre : on va à la 1re case vide */
    const lab = box.closest("label");
    if (lab) lab.addEventListener("click", e => { if (e.target.closest(".eg-dn input")) return; e.preventDefault(); (j.value ? m.value ? a : m : j).focus(); });
  }
  /* SMS d'anniversaire : le vrai interrupteur (.sw) branché sur la case cachée #c-oka */
  function interrupteur(ok, fc) {
    const cb = ok.querySelector("#c-oka"); if (!cb || ok.querySelector(".sw")) return;
    ok.insertAdjacentHTML("beforeend", '<span class="v9l-sw"><button type="button" class="sw" role="switch" aria-label="SMS pour son anniversaire"></button></span><span class="eg-date" hidden>Ajoute sa date d’anniversaire juste au-dessus, sinon le SMS ne peut pas partir.</span>');
    const sw = ok.querySelector(".sw"), aide = ok.querySelector(".eg-date"), an = fc.querySelector("#c-a");
    const montre = () => { sw.classList.toggle("on", cb.checked); sw.setAttribute("aria-checked", cb.checked); aide.hidden = !(cb.checked && an && !an.value); };
    let parSw = false;
    sw.addEventListener("click", e => { e.preventDefault(); parSw = true; cb.checked = !cb.checked; cb.dispatchEvent(new Event("change", { bubbles: true })); parSw = false; });
    /* toucher la phrase bascule aussi (la case est dans l'étiquette) : même « tic » que l'interrupteur */
    cb.addEventListener("change", () => { if (!parSw && window.tic) try { tic("choix"); } catch (_) {} montre(); });
    if (an) { an.addEventListener("input", montre); an.addEventListener("change", montre); }
    montre();
  }
  function proposer() {
    const pr = E.querySelector(".feuille .v9-pr"); if (!pr || pr.dataset.eg) return;
    pr.dataset.eg = "1";
    const h = pr.querySelector("h3"), m = h && /^Proposer la place à (.+)$/.exec(h.textContent.trim());
    if (m) h.textContent = "Une place pour " + m[1];
    const s = pr.querySelector(".v9-pr-s"); if (s && !/^Elle attend/.test(s.textContent)) s.textContent = "En attente : " + s.textContent.trim().toLowerCase();
    const env = pr.querySelector(".v9-pr-env"); if (env && !env.querySelector("svg")) env.insertAdjacentHTML("afterbegin", ic("message", 18));
    pr.querySelectorAll(".v9-pr-2 a[href^='tel:']").forEach(a => { if (!a.querySelector("svg")) a.insertAdjacentHTML("afterbegin", ic("tel", 17)); });
  }
  let raf = 0;
  const tout = () => { raf = 0; try { liste(); fiche(); formulaire(); proposer(); } catch (e) { console.error(e); } };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(tout); }).observe(E, { childList: true, subtree: true, characterData: true });
  tout();

  /* ---------- « Revenir à sa fiche » (Modifier) ---------- */
  addEventListener("click", e => {
    const r = e.target.closest && e.target.closest("[data-eg-retour]"); if (!r) return;
    e.stopPropagation(); e.preventDefault();
    if (typeof feuilleCliente === "function" && r.dataset.egRetour) feuilleCliente(r.dataset.egRetour);
  }, true);

  /* ---------- Importer : d'abord « Depuis mes contacts » / « Depuis un fichier » (maquette), puis l'écran d'import de toujours ---------- */
  let passe = false, src = null;   /* src : le bouton touché (Clientèle, ou « Tes 3 premiers pas » de l'Accueil) */
  const ligneImp = (k, i, t, s) => `<div class="v9a-l" data-eg-imp="${k}" role="button" tabindex="0"><div class="v9a-av">${ic(i, 18)}</div><div class="v9a-tx"><b>${t}</b>${s ? `<span>${s}</span>` : ""}</div><span class="eg-chev"></span></div>`;
  addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    /* 18/12 (Marie : « c'est exactement ça que je veux pour le 1 ») : « Importer mes clientes » de « Tes 3 premiers pas » (Accueil) ouvre la MÊME fenêtre que dans Clientèle
       (contacts / fichier / à la main) ; avant, il ouvrait directement l'ancien écran d'import. */
    const b = t.closest('.vue[data-p="cl"] [data-s5="plusieurs"], .pp-b[data-s5="plusieurs"]');
    if (b && !passe && typeof ouvre === "function") {
      e.stopPropagation(); e.preventDefault(); src = b;
      /* 19/12 nuit (Marie : « pourquoi Importer ? », « mes contacts et un fichier, j'ai l'impression que c'est pareil ») : depuis les premiers pas, « Ajouter mes clientes »,
         « contacts » dit ce qui va se passer (l'iPhone les envoie en un fichier depuis l'app Contacts) */
      const pp = !!b.closest(".ppg");
      ouvre(`<div class="v9s eg-imp"><div class="v9s-tete"><h3>${pp ? "Ajouter mes clientes" : "Importer mes clientes"}</h3><p>Elles arrivent dans Clientèle</p></div><div class="v9a-liste">`
        + ligneImp("contacts", "tel", "Depuis mes contacts", "Ton iPhone les envoie en 3 gestes") + ligneImp("fichier", "doc", "Depuis un fichier", "Planity, Excel ou autre") + `</div></div>`);
      return;
    }
    const l = t.closest(".fc .eg-imp [data-eg-imp]");
    if (l) { e.stopPropagation(); e.preventDefault();
      const k = l.dataset.egImp, o = (src && src.isConnected ? src : null) || E.querySelector('.vue[data-p="cl"] [data-s5="plusieurs"]'); if (!o) return;
      passe = true; try { o.click(); } finally { passe = false; }
      /* « Depuis mes contacts » : l'écran ne montre QUE les 3 gestes de l'iPhone et « Choisir le fichier » (plus de Planity, Booksy… ni de case à écrire : Marie, « un truc bizarre ») */
      /* 19/12 nuit : « Depuis un fichier » non plus n'a pas « Ou écris-les » (il y a déjà « Les écrire à la main ») ; la liste revient une fois le fichier lu */
      setTimeout(() => { const fic = E.querySelector(".fc #s5-fic"), f = fic && fic.closest(".fc"), lb = fic && fic.closest("label"); if (!f) return;
        const h = f.querySelector("h3"), so = h && h.nextElementSibling;
        if (k === "contacts") { const c = f.querySelector('[data-s5i="contacts"]'); if (c) c.click();
          if (h) h.textContent = "Depuis mes contacts"; if (so && so.classList.contains("sous")) so.textContent = "Ton iPhone les met dans un fichier, en 3 gestes.";
          f.querySelectorAll(".s5-ou,.s5-srcs").forEach(x => { x.hidden = true; x.style.display = "none"; }); }
        else { if (h) h.textContent = "Depuis un fichier"; const c = f.querySelector('[data-s5i="contacts"]'); if (c) c.style.display = "none"; }
        if (lb) { lb.firstChild.textContent = "Choisir le fichier"; let x = lb.nextElementSibling; while (x) { x.dataset.egct = ""; x.style.display = "none"; x = x.nextElementSibling; } } }, 60);
    }
  }, true);
  /* le fichier des contacts est lu : la liste et « Ajouter » reviennent, pour vérifier avant d'ajouter */
  document.addEventListener("input", e => { if (e.target.id === "s5-liste") E.querySelectorAll(".fc textarea[data-egct], .fc button[data-egct]").forEach(x => { x.style.display = ""; if (x.tagName === "TEXTAREA") x.style.marginTop = "12px"; delete x.dataset.egct; }); }, true);
})();
