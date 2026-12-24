/* ===== 04/12 (D210, Marie : « la maquette V9, je veux que tu me la mettes de partout ») · v9-clientes =====
   Maquette qui fait foi : site/idees/apple-2027-0312/index.html (téléphone « Version 9 »).
   Ce fichier ne change QUE le dessin, chargé en dernier :
   1. Accueil › « Partager mes dispos » : une grande fenêtre du bas (Cette semaine / Ce mois-ci / Je choisis), l'aperçu de la story
      avec SES vraies places libres, « Partager en story » (l'image de dispos.js) et « Envoyer par message » (le texte est copié).
   2. Clientes : le bouton de tri rond À CÔTÉ de la recherche, des lignes plus hautes, « Épinglées » avec son épingle.
   3. Clientèle › sablier : « En attente d'une place » dans une fenêtre du bas, « Proposer » sur chaque cliente (la fenêtre Proposer de v9.js).
   4. Fiche cliente › Notes : petits titres en majuscules, cartes blanches, Oui / Non à droite.
      (Le champ « Préciser, si tu veux » de la maquette n'est pas posé : fiche.js ne garde pas encore une précision avec la réponse.)
   5. Réglages : plus l'adresse e-mail sous le grand titre.
   Les données, le serveur et les clics d'avant ne bougent pas : chaque bouton garde ses data-… (mêmes écouteurs). */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;

  const SV = (d, t, l) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="${l || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const CHEV = SV('<path d="M9 6l6 6-6 6"/>', 16, 2);
  const PIN = SV('<path d="M9 4h6l-1 5 3 3v2H7v-2l3-3z"/><path d="M12 14v6"/>', 14, 2);
  const PLUS = SV('<path d="M12 5v14M5 12h14"/>', 18, 2);
  const initiales = n => String(n || "?").replace(/^@+/, "").trim().split(/\s+/).slice(0, 2).map(x => x.charAt(0)).join("").toUpperCase() || "?";
  /* « 14 h », « 14 h 30 » (la maquette) */
  const hJ = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  /* « 14h30 » (le message aux clientes, comme mes-dispos.js) */
  const hM = m => Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : "");
  const JC = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."];

  /* ---------- le style ---------- */
  const st = document.createElement("style");
  st.textContent = `
/* ===== les grandes fenêtres du bas (dispos, liste d'attente) : presque tout l'écran, titre à gauche, rond ✕ ===== */
html.v9 #E .feuille:has(.v9s){height:calc(100% - 54px)!important;max-height:none!important;padding-left:0!important;padding-right:0!important}
html.v9 #E .feuille:has(.v9s) .fe-x{top:22px!important;right:16px!important;width:36px!important;height:36px!important;border-radius:50%!important;background:rgba(31,43,64,.07)!important;color:var(--n9-nuit)!important;box-shadow:none!important;font-size:0!important;display:grid!important;place-items:center!important}
html.v9 #E .feuille:has(.v9s) .fe-x::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
html.v9 #E .v9s{padding:0 0 24px;text-align:left}
/* 06/12 (Marie, sur sa capture : « trop vide », puis « Oui, vas-y ») : liste d'attente vide → la fenêtre prend seulement la hauteur de ce qu'elle contient
   (environ la moitié de l'écran, comme une fenêtre Apple à mi-hauteur) au lieu de tout l'écran */
html.v9 #E .feuille:has(.v9att .v9a-vide){height:auto!important;max-height:calc(100% - 54px)!important}
/* 20/12 (Marie : « ça s'est ouvert en grand et ça me sert à rien ») : 3 clientes au plus = même chose, la hauteur de ce qu'elle contient */
html.v9 #E .feuille:has(.v9att.v9a-court){height:auto!important;max-height:calc(100% - 54px)!important}
html.v9 #E .v9att.v9a-court{padding-bottom:0}html.v9 #E .feuille:has(.v9att.v9a-court){padding-bottom:max(28px,env(safe-area-inset-bottom,0px) + 12px)!important}
html.v9 #E .v9a-voir{min-height:52px;color:var(--n9-gris)}
html.v9 #E .v9a-voir .v9a-tx b{color:var(--n9-bleu);font-weight:500}
html.v9 #E .v9a-voir svg{flex:none;opacity:.6}
html.v9 #E .v9a-l.v9a-voir::before{left:16px}
html.v9 #E .v9att:has(.v9a-vide){padding-bottom:0}html.v9 #E .feuille:has(.v9att .v9a-vide){padding-bottom:max(28px,env(safe-area-inset-bottom,0px) + 12px)!important}
html.v9 #E .v9s-tete{padding:0 64px 6px 20px}
html.v9 #E .feuille .v9s-tete h3{font:700 24px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:var(--n9-nuit)!important;margin:0!important;text-align:left!important;white-space:normal!important}
html.v9 #E .v9s-tete p{font:400 15px/1.3 Jost,sans-serif;color:var(--n9-gris);margin:3px 0 0}
/* le choix en 3 (Cette semaine / Ce mois-ci / Je choisis) : le pouce blanc glisse */
html.v9 #E .v9-seg{position:relative;display:flex;margin:10px 16px 14px;padding:3px;border-radius:12px;background:rgba(31,43,64,.07)}
html.v9 #E .v9-seg button{position:relative;z-index:1;flex:1;min-width:0;border:0;background:none;height:34px;padding:0 2px;font:500 15px Jost,sans-serif;color:var(--n9-nuit);cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9-seg .v9-pouce{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/3);border-radius:9px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.1);transition:transform .35s var(--n9-ressort)}
html.v9 #E .v9-seg.p1 .v9-pouce{transform:translateX(100%)}html.v9 #E .v9-seg.p2 .v9-pouce{transform:translateX(200%)}
/* l'aperçu de la story */
html.v9 #E .v9-story{margin:6px auto 0;width:210px;aspect-ratio:9/16;box-sizing:border-box;border-radius:22px;background:linear-gradient(170deg,color-mix(in srgb,var(--n9-ciel) 45%,#fff),var(--n9-ciel));padding:18px 16px;display:flex;flex-direction:column;box-shadow:0 18px 36px -16px rgba(28,43,75,.4);overflow:hidden}
html.v9 #E .v9-story .st-n{font:500 12px Jost,sans-serif;color:var(--n9-bleu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v9 #E .v9-story .st-t{font:700 22px/1.05 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit);margin-top:6px}
html.v9 #E .v9-story .st-j{margin-top:12px;display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
html.v9 #E .v9-story .st-j div{background:rgba(255,255,255,.75);border-radius:10px;padding:6px 9px;font:400 11.5px Jost,sans-serif;color:var(--n9-nuit);display:flex;justify-content:space-between;gap:8px;white-space:nowrap}
html.v9 #E .v9-story .st-j div span{overflow:hidden;text-overflow:ellipsis}
html.v9 #E .v9-story .st-j b{font-weight:500;flex:none}
html.v9 #E .v9-story .st-j.charge div{color:transparent;background:rgba(255,255,255,.5);animation:v9pulse 1s ease-in-out infinite alternate}
@keyframes v9pulse{to{opacity:.5}}
html.v9 #E .v9-story .st-j p{margin:4px 2px 0;font:400 12px/1.35 Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .v9-story .st-b{margin-top:auto;padding-top:8px;font:500 11px Jost,sans-serif;color:var(--n9-bleu);text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* les gros boutons */
html.v9 #E .v9-gros{display:block;margin:16px 16px 0;width:calc(100% - 32px);height:54px;border:0;border-radius:27px;background:var(--n9-nuit);color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;transition:transform .12s ease-out,opacity .15s;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9-gros:active{transform:scale(.97)}
html.v9 #E .v9-gros[disabled]{opacity:.45}
html.v9 #E .v9-gros.clair{margin-top:10px;background:#fff;color:var(--n9-bleu);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--n9-bleu) 25%,transparent)}
@media (max-width:350px){html.v9 #E .v9-seg button{font-size:13.5px}html.v9 #E .feuille .v9s-tete h3{font-size:22px!important}html.v9 #E .v9a-prop{padding:0 11px;font-size:14px}}
html.v9 #E .v9-story.fa-img{padding:0;position:relative}html.v9 #E .v9-story.fa-img>:not(img){display:none}html.v9 #E .v9-story.fa-img>img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit}   /* 04/12 (corrections A-07) */
/* 05/12 (Marie : « des dispos toutes bleues ») : plus de fausse story bleue en attendant l'image ; l'image arrive en fondu sur l'ancienne */
html.v9 #E .v9-story{position:relative}
html.v9 #E .v9-story.fa-img>img{position:absolute;inset:0;opacity:0;transition:opacity .22s ease-out}
html.v9 #E .v9-story.fa-img>img.on{opacity:1}
html.v9 #E .v9-story.vieille>img{filter:saturate(.85) brightness(1.04)}
html.v9 #E .v9-story.attend{background:#E9EDF2;animation:v9pulse 1s ease-in-out infinite alternate}
html.v9 #E .v9-story.attend:not(.fa-img)>*{visibility:hidden}
@media (max-height:620px){html.v9 #E .v9-story{width:170px}html.v9 #E .v9-story .st-t{font-size:18px}}

/* ===== Clientes ===== */
html.v9 body #E .vue[data-p="cl"] .v-cherche{gap:10px!important;padding-left:16px!important;padding-right:44px!important}
html.v9 body #E .vue[data-p="cl"] .v-cherche label.cherche{flex:1!important;min-width:0}
html.v9 body #E .vue[data-p="cl"] .v-cherche [data-a="tri-menu"]{position:static!important;margin:0!important;top:auto!important;flex:none;width:40px!important;height:40px!important;border-radius:50%!important;background:#fff!important;color:var(--n9-nuit)!important;box-shadow:0 1px 3px rgba(28,43,75,.12),0 4px 12px -6px rgba(28,43,75,.25)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;transform:none;display:grid!important;place-items:center!important}
html.v9 body #E .vue[data-p="cl"] .v-cherche [data-a="tri-menu"].plein{background:var(--n9-nuit)!important;color:#fff!important}
html.v9 body #E .vue[data-p="cl"] :is(.v-groupe,.ep-groupe){margin-left:-6px!important}
html.v9 body #E .vue[data-p="cl"] .ep-groupe{margin-top:6px;margin-right:14px!important}
/* 11/12 (Marie : la carte d'un tri et « Personne pour l'instant » dépassaient à droite, décalées des autres) : mêmes bords que « À récupérer » et « Épinglées » */
html.v9 body #E .vue[data-p="cl"] > :is(.carte,.blanche.vide){margin-left:-6px!important;margin-right:14px!important}
/* 14/12 (Marie : « le truc il est encore collé » : « À récupérer » touchait « Personne pour l'instant ») : la carte vide d'un tri garde 12 px au-dessus, comme entre les autres cartes */
html.v9 body #E .vue[data-p="cl"] > .blanche.vide{margin-top:12px!important}
html.v9 body #E .vue[data-p="cl"] .v-lettre{font:500 15px Jost,sans-serif!important;color:var(--n9-gris)!important;margin:20px 0 8px 8px!important;height:auto!important;letter-spacing:0!important;text-transform:none!important;display:flex;align-items:center;gap:6px}
html.v9 body #E .vue[data-p="cl"] :is(.ep-groupe,.v-groupe:first-of-type) .v-lettre{margin-top:10px!important}
html.v9 body #E .vue[data-p="cl"] .v-lettre svg{flex:none}
html.v9 body #E .vue[data-p="cl"] .v-liste{border-radius:22px!important;overflow:hidden;padding:0!important}
html.v9 body #E .vue[data-p="cl"] .cli{position:relative;display:flex!important;align-items:center!important;gap:14px!important;min-height:64px!important;box-sizing:border-box;padding:12px 14px 12px 16px!important;border:0!important;background:#fff}
html.v9 body #E .vue[data-p="cl"] .cli:active{background:color-mix(in srgb,var(--n9-past,#E6F1FB) 60%,#fff)}
html.v9 body #E .vue[data-p="cl"] .cli+.cli::before{content:"";position:absolute;top:0;left:70px;right:0;border-top:.5px solid var(--n9-trait)}
html.v9 body #E .vue[data-p="cl"] .cli .av{width:40px!important;height:40px!important;flex:none;border-radius:50%!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important;display:grid!important;place-items:center!important;letter-spacing:0!important}
html.v9 body #E .vue[data-p="cl"] .cli .t{flex:1;min-width:0}
html.v9 body #E .vue[data-p="cl"] .cli .t b{display:block;font:400 16px/1.25 Jost,sans-serif!important;color:var(--n9-nuit)!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v9 body #E .vue[data-p="cl"] .cli .t span{display:block;font:400 14px/1.3 Jost,sans-serif!important;color:var(--n9-gris)!important;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v9 body #E .vue[data-p="cl"] .cli .fl{flex:none;display:grid;place-items:center;margin-left:0!important;color:#B4BDCB!important;font-size:0!important}
html.v9 body #E .vue[data-p="cl"] .cli .v9c-epi{flex:none;display:grid;color:var(--n9-gris);margin-right:-6px}
html.v9 body #E .vue[data-p="cl"] .cli .t b .ep-mark{display:none}

/* ===== Liste d'attente (fenêtre du bas) ===== */
html.v9 #E .v9a-liste{margin:8px 16px 0;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .v9a-l{position:relative;display:flex;align-items:center;gap:14px;padding:12px 16px;min-height:64px;box-sizing:border-box;cursor:pointer;transition:background .15s;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9a-l:active{background:color-mix(in srgb,var(--n9-past,#E6F1FB) 60%,#fff);transition:none}
html.v9 #E .v9a-l+.v9a-l::before{content:"";position:absolute;top:0;left:70px;right:0;border-top:.5px solid var(--n9-trait)}
html.v9 #E .v9a-av{width:40px;height:40px;flex:none;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);display:grid;place-items:center;font:500 15px Jost,sans-serif}
html.v9 #E .v9a-tx{flex:1;min-width:0}
html.v9 #E .v9a-tx b{display:block;font:400 16px/1.25 Jost,sans-serif;color:var(--n9-nuit);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html.v9 #E .v9a-tx span{display:block;font:400 14px/1.3 Jost,sans-serif;color:var(--n9-gris);margin-top:2px}
html.v9 #E .v9a-prop{flex:none;height:36px;padding:0 14px;border:0;border-radius:18px;background:var(--n9-past);color:var(--n9-nuit);font:500 15px Jost,sans-serif;cursor:pointer;transition:transform .12s;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9a-prop:active{transform:scale(.94)}
html.v9 #E .v9a-plus{display:flex;align-items:center;justify-content:center;gap:8px;width:calc(100% - 32px);margin:14px 16px 0;height:46px;border:0;border-radius:23px;background:#fff;color:var(--n9-bleu);font:500 15.5px Jost,sans-serif;cursor:pointer;box-shadow:0 1px 2px rgba(28,43,75,.04);transition:transform .12s;-webkit-tap-highlight-color:transparent}
html.v9 #E .v9a-plus:active{transform:scale(.97)}
html.v9 #E .v9a-vide{margin:14px 24px 0;font:400 14px/1.45 Jost,sans-serif;color:var(--n9-gris);text-align:center}
html.v9 #E .v9a-vide b{display:block;font-weight:500;color:var(--n9-nuit);margin-bottom:2px}

/* ===== Fiche › Notes ===== */
html.v9 #E .fc.v9-fc.v9-notes .fi-k{font:500 12px Jost,sans-serif!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:var(--n9-gris)!important;margin:22px 4px 8px!important;padding:0!important}
html.v9 #E .fc.v9-fc.v9-notes #tpl{margin:6px 0 0}
html.v9 #E .fc.v9-notes #tpl .fi-k{margin-top:16px!important}
html.v9 #E .fc.v9-notes .v9n-carte{background:#fff;border-radius:20px;padding:12px 14px;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .fc.v9-notes .tpl-ch{display:flex;gap:4px;background:rgba(31,43,64,.06)!important;border-radius:18px!important;padding:3px!important;box-shadow:none!important}
html.v9 #E .fc.v9-notes .tpl-ch button{flex:1 1 0;height:34px!important;border:0;border-radius:15px!important;background:none!important;font:500 14px Jost,sans-serif!important;color:var(--n9-nuit)!important;transition:background .18s,color .18s}
html.v9 #E .fc.v9-notes .tpl-ch button.on{background:var(--n9-nuit)!important;color:#fff!important}
html.v9 #E .fc.v9-notes .tpl-note{font:400 13px/1.35 Jost,sans-serif!important;color:var(--n9-gris)!important;margin:8px 0 0!important;text-align:left}
html.v9 #E .fc.v9-notes .fi-carte{background:#fff!important;border:0!important;border-radius:20px!important;padding:2px 14px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important}
html.v9 #E .fc.v9-notes .fi-lg{display:flex!important;align-items:center!important;flex-wrap:wrap;gap:12px!important;padding:10px 0!important;min-height:0!important;border-bottom:.5px solid var(--n9-trait)!important;border-top:0!important}
html.v9 #E .fc.v9-notes .fi-carte>.fi-lg:last-of-type{border-bottom:0!important}
html.v9 #E .fc.v9-notes .fi-lg.fi-prl{padding:0 0 12px 44px!important;min-height:0!important}
html.v9 #E .fc .fi-pr{flex:1;width:100%;height:40px!important;border:0!important;border-radius:12px!important;background:rgba(31,43,64,.05)!important;padding:0 14px!important;font:400 15px Jost,sans-serif!important;color:var(--n9-nuit)!important;box-shadow:none!important}
html.v9 #E .fc .fi-pr::placeholder{color:var(--n9-gris);opacity:.8}
/* la ligne d'un Oui ne trace pas de trait avant sa case Préciser */
html.v9 #E .fc.v9-notes .fi-lg:has(+.fi-prl){border-bottom:0!important}
html.v9 #E .fc.v9-notes .fi-carte>.fi-lg:has(+.fi-plus){border-bottom:.5px solid var(--n9-trait)!important}
html.v9 #E .fc.v9-notes .fi-ic2{flex:none;width:32px!important;height:32px!important;border-radius:10px!important;background:var(--n9-past)!important;color:var(--n9-nuit)!important;display:grid!important;place-items:center!important}
html.v9 #E .fc.v9-notes .fi-ic2 svg{width:16px;height:16px}
html.v9 #E .fc.v9-notes .fi-qq{flex:1;min-width:0;font:400 15.5px/1.25 Jost,sans-serif!important;color:var(--n9-nuit)!important}
html.v9 #E .fc.v9-notes .fi-qq span{display:block;font:500 13px/1.3 Jost,sans-serif!important;color:var(--n9-bleu)!important;margin-top:2px}
html.v9 #E .fc.v9-notes .fi-on{flex:none;display:flex!important;background:rgba(31,43,64,.06)!important;border:0!important;border-radius:16px!important;padding:2px!important;gap:0!important}
html.v9 #E .fc.v9-notes .fi-on button,html.v9 #E .fc.v9-notes .fi-ch button{border:0!important;background:none!important;border-radius:14px!important;height:auto!important;min-width:0!important;padding:6px 12px!important;font:500 13.5px Jost,sans-serif!important;color:var(--n9-gris)!important;box-shadow:none!important;cursor:pointer;transition:background .18s,color .18s,transform .12s}
html.v9 #E .fc.v9-notes .fi-on button:active,html.v9 #E .fc.v9-notes .fi-ch button:active{transform:scale(.94)}
html.v9 #E .fc.v9-notes .fi-on button:is(.oui,.non){background:var(--n9-nuit)!important;color:#fff!important}
html.v9 #E .fc.v9-notes .fi-ch{flex:0 0 100%;display:flex!important;flex-wrap:wrap;gap:6px!important;padding:2px 0 4px 44px!important;box-sizing:border-box}
html.v9 #E .fc.v9-notes .fi-ch button{background:rgba(31,43,64,.06)!important;color:var(--n9-nuit)!important;font-weight:400!important}
html.v9 #E .fc.v9-notes .fi-ch button.oui{background:var(--n9-nuit)!important;color:#fff!important}
html.v9 #E .fc.v9-notes .fi-li{flex:none;border:0!important;background:none!important;color:var(--n9-bleu)!important;font:500 14.5px Jost,sans-serif!important;text-decoration:none!important;padding:6px 0!important;cursor:pointer}
html.v9 #E .fc.v9-notes .fi-in{flex:1;min-width:0;border:0!important;outline:0;background:rgba(31,43,64,.06)!important;border-radius:12px!important;padding:8px 12px!important;font:400 16px Jost,sans-serif!important;color:var(--n9-nuit)!important;height:auto!important;box-shadow:none!important}
html.v9 #E .fc.v9-notes .fi-b{flex:none;border:0!important;background:var(--n9-nuit)!important;color:#fff!important;border-radius:14px!important;padding:8px 14px!important;height:auto!important;font:500 14.5px Jost,sans-serif!important}
html.v9 #E .fc.v9-notes .fi-x{flex:none;border:0;background:none;color:var(--n9-gris);font:400 22px/1 Jost,sans-serif;padding:0 4px}
html.v9 #E .fc.v9-notes .fi-plus{display:block;width:100%;border:0!important;background:none!important;padding:12px 0 10px!important;font:500 14.5px Jost,sans-serif!important;color:var(--n9-bleu)!important;text-decoration:none!important;text-align:center}
html.v9 #E .fc.v9-notes .fi-ecrire{display:block;width:100%;margin:0!important;border:1px dashed #C6CDD8!important;border-radius:16px!important;background:none!important;padding:13px 14px!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important;text-align:left;height:auto!important}
html.v9 #E .fc.v9-notes #fi-libre{display:block;width:100%;box-sizing:border-box;min-height:90px;border:0!important;outline:0;border-radius:20px!important;background:#fff!important;padding:12px 14px!important;font:400 16px/1.4 Jost,sans-serif!important;color:var(--n9-nuit)!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;resize:none}

/* ===== Réglages : plus l'adresse e-mail sous le grand titre ; la place des ronds reste (comme les autres onglets) ===== */
html.v9 body #E .vue[data-p="re"] .v-haut>.tete small{display:none!important}
html.v9 body #E .vue[data-p="re"] .v-haut>.tete::after{content:"";display:block;height:40px}
html.v9 body #E .vue[data-p="re"] .v9-compte{margin-top:0!important}
@media (prefers-reduced-motion:reduce){html.v9 #E .v9-seg .v9-pouce,html.v9 #E .v9-story .st-j.charge div,html.v9 #E .v9-story.attend,html.v9 #E .v9-story.fa-img>img{transition:none;animation:none}}
`;
  document.head.appendChild(st);

  /* =====================================================================
     1. « Partager mes dispos »
     ===================================================================== */
  /* les places libres : même calcul que la story (dispos.js, periode) et le rond Mes dispos (mes-dispos.js, colle) :
     ses horaires, sa pause, 1 h de marge aujourd'hui, les heures collées aux rendez-vous, pour sa prestation habituelle.
     On ne lit que le début, la fin, l'état et s'il y a une cliente : jamais un nom. */
  const enMin = t => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
  const donnees = () => Object.assign({}, S.site && S.site.donnees, typeof brouillon === "function" ? brouillon() : null);
  /* la prestation de la story : celle choisie dans « Mes dispos » (gardée dans le téléphone), sinon celle qu'elle fait le plus (comme dispos.js) */
  const laDuree = () => {
    let P = []; try { P = prestasDispo(); } catch (e) {}
    const N = {}, depuis = Date.now() - 120 * 864e5;
    (S.tous || []).forEach(r => { if (r.cliente_id && r.titre && r.statut !== "annule" && +new Date(r.debut) > depuis) N[r.titre] = (N[r.titre] || 0) + 1; });
    const L = P.map((p, i) => ({ i, nom: String(p.nom), duree: Math.max(30, +p.duree || 60), n: N[p.nom] || 0 })).sort((a, b) => b.n - a.n || a.i - b.i);
    let g = ""; try { g = localStorage.getItem("loginail-dispos-presta") || ""; } catch (e) {}
    const p = L.find(x => x.nom === g) || L[0];
    if (g === "*toutes" || !p) { const l = P.map(x => +x.duree).filter(x => x > 0).sort((a, b) => a - b); return Math.max(30, l.length ? l[Math.floor(l.length / 2)] : 60); }
    return p.duree;
  };
  async function libres(de, a) {
    const { data, error } = await sb.from("rendez_vous").select("debut,fin,statut,cliente_id").lt("debut", a.toISOString()).gt("fin", de.toISOString());
    if (error) throw error;
    const pris = (data || []).filter(r => r.statut !== "annule"), H = donnees().horaires || [], dur = laDuree(), now = new Date(), out = [];
    const colle = typeof window.colleDispos === "function" ? window.colleDispos : null;
    for (let d = new Date(de); d < a; d = plusJours(d, 1)) {
      const h0 = H[(d.getDay() + 6) % 7]; if (!h0 || !h0.d || !h0.f) continue;
      /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */ const h = window.PS ? PS.h(h0, d, null, pris.map(r => [(new Date(r.debut) - d) / 6e4, (new Date(r.fin) - d) / 6e4])) : h0;
      const auj = memeJour(d, now); if (d < now && !auj) continue;
      const debut = enMin(h.d), fin = enMin(h.f), pd = h.pd ? enMin(h.pd) : null, pf = h.pf ? enMin(h.pf) : null;
      const deja = auj ? now.getHours() * 60 + now.getMinutes() + 60 : -1;
      const occ = pris.map(r => [(new Date(r.debut) - d) / 60000, (new Date(r.fin) - d) / 60000, !r.cliente_id]);
      if (occ.some(z => z[2] && z[0] <= debut && z[1] >= fin)) continue;   /* congés : toute la journée bloquée */
      const murs = []; if (pd != null && pf != null) murs.push([pd, pf]); if (deja > debut) murs.push([debut, deja]);
      out.push({ d: new Date(d), t: colle ? colle(debut, fin, dur, murs, occ.map(z => [z[0], z[1]])) : [] });
    }
    return out;
  }
  /* « Ce mois-ci » : celui-ci, ou le suivant s'il finit dans moins de 7 jours (comme dispos.js) */
  const moisN = () => { const d = new Date(), fin = new Date(d.getFullYear(), d.getMonth() + 1, 1), auj = new Date(d.getFullYear(), d.getMonth(), d.getDate()); return Math.round((fin - auj) / 864e5) < 7 ? 1 : 0; };
  const DP = { q: "sem", n: 0, jours: null, jeton: 0, cache: {}, nVu: {} };
  async function chargeQ(q) {
    if (q === "mois") { const t = new Date(), m = moisN(), de = new Date(t.getFullYear(), t.getMonth() + m, 1); return { n: m, de, jours: await libres(de, new Date(t.getFullYear(), t.getMonth() + m + 1, 1)) }; }
    /* la semaine : celle-ci ; plus rien de libre → la suivante (l'image partagée suit la même) */
    const l0 = lundiDe(new Date()); let j = await libres(l0, plusJours(l0, 7));
    if (j.some(x => x.t.length)) return { n: 0, de: l0, jours: j };
    const l1 = plusJours(l0, 7); return { n: 1, de: l1, jours: await libres(l1, plusJours(l1, 7)) };
  }
  const nomSalon = () => { const b = donnees(); return b.nom || (S.profil && S.profil.nom_salon) || "Mon salon"; };
  const lien = () => { try { return S.site && S.site.slug ? lienDuSite(S.site) : ""; } catch (e) { return ""; } };
  const enLigne = () => !!(S.site && S.site.en_ligne && S.site.slug);
  const titreQ = (q, r) => q === "mois" ? `Mes dispos de ${MOIS[(r ? r.de : new Date()).getMonth()]}` : r && r.n === 1 ? "Mes dispos de la semaine prochaine" : "Mes dispos de la semaine";
  /* les lignes de l'aperçu : un jour (semaine) ou une semaine (mois) */
  function lignesQ(q, r) {
    if (q === "mois") {
      const S2 = new Map(); r.jours.forEach(j => { const l = +lundiDe(j.d); S2.set(l, (S2.get(l) || 0) + j.t.length); });
      const L = [...S2].filter(x => x[1]).map(([l, n]) => { const d = new Date(Math.max(l, +r.de)); return [`Sem. du ${d.getDate() === 1 ? "1er" : d.getDate()}`, n + " place" + (n > 1 ? "s" : "")]; });
      return L;
    }
    return r.jours.filter(j => j.t.length).map(j => { const h = j.t.slice(0, 4).map(hJ).join(", ") + (j.t.length > 4 ? " +" + (j.t.length - 4) : ""); return [`${JC[(j.d.getDay() + 6) % 7]} ${j.d.getDate()}`, h]; });
  }
  function dessineStory() {
    const z = E.querySelector(".fc .v9dp"); if (!z) return;
    const q = DP.q, r = DP.cache[q], t = z.querySelector(".st-t"), j = z.querySelector(".st-j");
    t.textContent = titreQ(q, r);
    if (!r) { j.classList.add("charge"); j.innerHTML = "<div><b>Lun. 1</b>9 h</div>".repeat(4); }
    else {
      j.classList.remove("charge"); const L = lignesQ(q, r), max = 7;
      j.innerHTML = L.length ? L.slice(0, max).map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join("") + (L.length > max ? `<p>Et ${L.length - max} autre${L.length - max > 1 ? "s" : ""} jour${L.length - max > 1 ? "s" : ""}</p>` : "")
        : `<p>${q === "mois" ? "Plus de place libre ce mois-ci." : "Plus de place libre cette semaine."}</p>`;
    }
    z.querySelectorAll("[data-v9da]").forEach(b => { b.disabled = !r || (b.dataset.v9da === "msg" && !r.jours.some(x => x.t.length)); });
    /* 04/12 (corrections A-07) : l'aperçu = L'IMAGE qui part (dispos.js).
       05/12 (Marie : « quand je clique, des dispos qui sont toutes bleues ») : on ne montre plus jamais la fausse story bleue d'attente.
       L'image déjà faite s'affiche tout de suite ; sinon l'image d'avant reste jusqu'à ce que la nouvelle soit prête (fondu) ;
       la toute première fois, un simple carton clair. Le texte bleu ne sert plus que si l'image ne peut pas se faire. */
    const sto = z.querySelector(".v9-story"); if (!sto) return;
    if (typeof window.__dispoImage !== "function") { sto.classList.remove("attend"); return; }
    const jt = DP.jeton, t0 = q === "mois" ? "mois" : "sem"; if (sto._q !== q) { sto._q = q; const on = sto.querySelector(":scope>img:last-of-type"); sto._u = on ? on.dataset.u : ""; }
    const nG = r ? r.n || 0 : DP.nVu[q] != null ? DP.nVu[q] : q === "mois" ? moisN() : 0;   /* r pas encore lu : on devine (la dernière fois, sinon ce mois-ci / cette semaine) */
    const deja = typeof window.__dispoImageDeja === "function" ? window.__dispoImageDeja(t0, nG) : null;
    if (deja) montreImage(sto, deja, jt, q);
    else if (!sto.querySelector(":scope>img")) sto.classList.add("attend");
    else sto.classList.add("vieille");
    window.__dispoImage(t0, nG).then(v => montreImage(sto, v, jt, q)).catch(e => { console.warn(e); if (jt === DP.jeton) sto.classList.remove("attend", "vieille"); });
  }
  /* l'image arrive en fondu par-dessus l'ancienne, puis l'ancienne s'en va */
  function montreImage(sto, v, jt, q) {
    if (jt !== DP.jeton || DP.q !== q || !sto.isConnected || !v || !v.url) return;
    if (sto._u === v.url) { if (sto.querySelector(":scope>img.on")) sto.classList.remove("attend", "vieille"); return; }   /* déjà là, ou déjà en route */
    sto._u = v.url;
    const im = new Image(); im.alt = "Aperçu de ta story"; im.draggable = false; im.dataset.u = v.url; im.src = v.url;
    const pose = () => { if (jt !== DP.jeton || DP.q !== q || !sto.isConnected || sto._u !== v.url) return;
      const vieux = [...sto.querySelectorAll(":scope>img")];
      sto.appendChild(im); sto.classList.add("fa-img"); sto.classList.remove("attend", "vieille");
      if (!vieux.length || reduit()) { im.classList.add("on"); vieux.forEach(x => x.remove()); return; }
      requestAnimationFrame(() => requestAnimationFrame(() => im.classList.add("on")));
      setTimeout(() => vieux.forEach(x => x.remove()), 260); };
    (im.decode ? im.decode() : Promise.resolve()).then(pose, pose);
  }
  const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function choisitQ(q) {
    DP.q = q; const z = E.querySelector(".fc .v9dp"); if (!z) return;
    const s = z.querySelector(".v9-seg"); s.classList.toggle("p1", q === "mois"); s.classList.remove("p2");
    s.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.v9dq === q));
    const j = ++DP.jeton;
    dessineStory();
    chargeQ(q).then(r => { DP.cache[q] = r; DP.nVu[q] = r.n || 0; if (j === DP.jeton) dessineStory();
      /* 05/12 : l'autre (semaine ↔ mois) se prépare tout de suite, pour qu'elle s'affiche d'un coup quand elle touche */
      if (typeof window.__dispoImage === "function") { const o = q === "mois" ? "sem" : "mois"; setTimeout(() => { window.__dispoImage(o, DP.nVu[o] != null ? DP.nVu[o] : o === "mois" ? moisN() : 0).catch(() => {}); }, 300); } })
      .catch(e => { console.error(e); if (j !== DP.jeton) return; const st0 = E.querySelector(".fc .v9dp .st-j"); if (st0 && !DP.cache[q]) { st0.classList.remove("charge"); st0.innerHTML = "<p>Je n’arrive pas à lire ton Planning. Vérifie ta connexion.</p>"; } });
  }
  function ouvreDispos() {
    const u = lien().replace(/^https?:\/\//, "");
    ouvre(`<div class="v9s v9dp"><div class="v9s-tete"><h3>Partager mes dispos</h3><p>Ta story Instagram</p></div>
      <div class="v9-seg" role="tablist" aria-label="Quelles dispos ?"><span class="v9-pouce"></span><button role="tab" data-v9dq="sem">Cette semaine</button><button role="tab" data-v9dq="mois">Ce mois-ci</button><button role="tab" data-v9dq="choix">Je choisis</button></div>
      <div class="v9-story" aria-label="Aperçu de ta story"><div class="st-n">${esc(nomSalon())}</div><div class="st-t"></div><div class="st-j"></div><div class="st-b">${u ? "Réserve sur " + esc(u) : "Réserve en message privé"}</div></div>
      <button class="v9-gros" data-v9da="story">Partager en story</button><button class="v9-gros clair" data-v9da="msg">Copier le message</button></div>`);
    choisitQ("sem");
  }
  /* « Envoyer par message » : le texte est copié, elle le colle où elle veut (comme « Copier mes dispos », mes-dispos.js ; au « vous », D67 ; jamais un nom) */
  function message() {
    const r = DP.cache[DP.q]; if (!r) return "";
    const nj = d => `${JOURS[(d.getDay() + 6) % 7].toLowerCase()} ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
    const L = r.jours.filter(j => j.t.length).map(j => { const h = j.t.map(hM); return `• ${nj(j.d)} à ${h.length > 1 ? h.slice(0, -1).join(", ") + " ou " + h[h.length - 1] : h[0]}`; });
    if (!L.length) return "";
    /* 04/12 (corrections A-20) : le mois entier faisait 24 lignes ; on garde les 6 premiers jours */
    if (L.length > 6) { L.splice(6); L.push("• et d’autres places dans le mois"); }
    const n = r.jours.reduce((s, j) => s + j.t.length, 0), u = enLigne() ? lien() : "";
    return `Bonjour ! Il me reste :\n${L.join("\n")}\n${n > 1 ? "Qu’est-ce qui vous arrange ?" : "Est-ce que ça vous va ?"}${u ? "\nVous pouvez aussi réserver ici : " + u : ""}`;
  }
  /* « Partager en story » : l'image de dispos.js (sa semaine, sa prestation) ; le mois passe par l'aperçu de dispos.js réglé sur « Mois » */
  function partageStory(b) {
    const r = DP.cache[DP.q]; if (!r) return;
    if (DP.q === "sem") {
      if (typeof window.__dispoEnregistre !== "function") return;
      b.disabled = true;
      window.__dispoEnregistre(r.n || 0).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; });
      return;
    }
    /* 04/12 (corrections A-21) : le mois part directement (la même image que l'aperçu), sans l'ancienne fenêtre « MES DISPOS » */
    if (typeof window.__dispoPartage === "function") { b.disabled = true;
      return window.__dispoPartage("mois", r.n || 0).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); }
    if (typeof window.__dispoStory !== "function") return;
    window.__dispoStory(0);
    setTimeout(() => {
      const m = E.querySelector('.fc [data-dsp="mode"][data-m="mois"]'); if (m) m.click();
      /* l'image du mois prête (le bouton se rallume) → on partage, comme si elle avait touché */
      let k = 0; const t = setInterval(() => {
        const p = E.querySelector('.fc [data-dsp="partage"]'), z = E.querySelector(".fc .dsp-apercu");
        if (++k > 60 || !p) return clearInterval(t);
        if (!p.disabled && z && !z.classList.contains("charge") && z.querySelector("img")) { clearInterval(t); p.click(); }
      }, 250);
    }, 400);
  }
  /* on passe AVANT v9.js (son menu Cette semaine / Ce mois-ci / Je choisis) : écouteur sur window, à la capture */
  addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    const o = t.closest('[data-v9="dispos"]');
    /* 06/12 (Marie : « le partager mes dispos, on le fait exactement comme mes dispos ») : l'Accueil ouvre l'écran Mes dispos (semaine, heures à toucher, « Partager ma semaine » / « Tout mon mois ») */
    if (o && E.contains(o)) { e.stopPropagation(); e.preventDefault(); if (window.mesDispos) window.mesDispos(); else ouvreDispos(); return; }
    const q = t.closest("[data-v9dq]");
    if (q) { e.stopPropagation(); e.preventDefault(); const k = q.dataset.v9dq;
      if (k === "choix") { const s = E.querySelector(".fc .v9dp .v9-seg"); if (s) { s.classList.remove("p1"); s.classList.add("p2"); }
        /* « Je choisis » = la fenêtre « Mes dispos » d'avant (toucher les heures à proposer) */
        setTimeout(() => { const x = document.createElement("button"); x.dataset.md = "ouvre"; x.hidden = true; E.appendChild(x); x.click(); x.remove(); }, 180); return; }
      if (k !== DP.q || !DP.cache[k]) choisitQ(k); return; }
    const a = t.closest("[data-v9da]");
    if (a) { e.stopPropagation(); e.preventDefault(); if (a.disabled) return;
      if (a.dataset.v9da === "story") return partageStory(a);
      const txt = message(); if (!txt) return;
      const fait = () => dit("Tes dispos sont copiées ✓ Colle-les dans ton message");
      /* 15/12 : copie ancienne en secours, comme mes-dispos.js */
      const vieux = () => { let ok = false; try { const z = document.createElement("textarea"); z.value = txt; z.setAttribute("readonly", ""); z.style.cssText = "position:fixed;opacity:0;top:0;left:0"; document.body.appendChild(z); z.select(); z.setSelectionRange(0, txt.length); ok = document.execCommand("copy"); z.remove(); } catch (y) {} ok ? fait() : dit("Je n’arrive pas à copier le message"); };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(fait, vieux); return; } } catch (x) {}
      vieux();
    }
  }, true);

  /* =====================================================================
     2. Clientes : la liste comme la maquette
     ===================================================================== */
  function clientes9(f) {
    f.querySelectorAll(".cli[data-cli]").forEach(r => {
      const sp = r.querySelector(".t>span"); if (sp && sp.textContent.includes(" · ")) sp.textContent = sp.textContent.replace(/\s·\s/g, ", ");
      if (sp && sp.dataset.avant && sp.dataset.avant.includes(" · ")) sp.dataset.avant = sp.dataset.avant.replace(/\s·\s/g, ", ");
      const fl = r.querySelector(":scope>em.fl"); if (fl && !fl.querySelector("svg")) fl.innerHTML = CHEV;
      /* l'épingle passe à droite, avant le chevron (maquette) */
      if (r.querySelector(".t b .ep-mark") && !r.querySelector(".v9c-epi") && fl) fl.insertAdjacentHTML("beforebegin", `<span class="v9c-epi" aria-label="Épinglée">${PIN}</span>`);
    });
    f.querySelectorAll(".ep-groupe>.v-lettre").forEach(l => { if (!l.querySelector("svg")) l.insertAdjacentHTML("afterbegin", PIN); });
  }
  if (typeof VUES !== "undefined" && VUES.cl) {
    const cl0 = VUES.cl;
    VUES.cl = () => { const h = cl0(); if (!h || h.indexOf("data-cli") < 0) return h;
      try { const t = document.createElement("template"); t.innerHTML = h; clientes9(t.content); const d = document.createElement("div"); d.appendChild(t.content); return d.innerHTML; }
      catch (e) { console.error(e); return h; } };
  }

  /* =====================================================================
     3. « En attente d'une place » : une fenêtre du bas
     ===================================================================== */
  const deDate = s => { const [a, m, d] = String(s).split("-").map(Number); return new Date(a, m - 1, d); };
  const quand = s => { if (s === "tous") return "Dès qu’une place se libère"; const d = deDate(s), a = new Date(); a.setHours(0, 0, 0, 0); const k = Math.round((d - a) / 864e5);
    return k === 0 ? "Aujourd’hui" : k === 1 ? "Demain" : `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOISC[d.getMonth()]}`; };
  /* 22/12 : plusieurs jours d'attente = « Mercredi 6 janv. ou vendredi 8 janv. », « Entre le 6 et le 20 janv. » */
  const quandA = a => { const J = a.jours || [a.jour]; if (J.length < 2) return quand(a.jour); if (J.length === 2) return quand(J[0]) + " ou " + quand(J[1]).toLowerCase();
    const x = deDate(J[0]), z = deDate(J[J.length - 1]), n = d => d.getDate() === 1 ? "1er" : d.getDate();
    return `Entre le ${n(x)}${x.getMonth() === z.getMonth() ? "" : " " + MOISC[x.getMonth()]} et le ${n(z)} ${MOISC[z.getMonth()]}`; };
  const nomJour = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOIS[d.getMonth()]}`;
  const cliDe = a => a.cliente_id && (S.clientes || []).find(c => c.id === a.cliente_id);
  const nomDe = a => { const c = cliDe(a); return c ? nomCli(c) : (a.prenom || ""); };
  const num = t => String(t || "").replace(/[^\d+]/g, "");
  /* les lignes cachées que lit « Proposer » (v9.js : .at-ecran .at-p, son nom, sa prestation, ses liens SMS / appel / Instagram).
     Le message est celui de attente-pro.js (au « vous », D67) : si l'un change, changer l'autre. */
  function cache(L) {
    let c = document.querySelector(".v9a-cache");
    if (!c) { c = document.createElement("div"); c.className = "at-ecran v9a-cache"; c.hidden = true; document.body.appendChild(c); }
    const salon = (S.profil && S.profil.nom_salon) || "votre prothésiste";
    c.innerHTML = L.map(a => { const t = num(a.telephone), d = deDate(a.jour), nom = nomDe(a), cl = cliDe(a);
      const txt = encodeURIComponent(`Bonjour ${String(a.prenom || nom).trim().split(" ")[0]}, c’est ${salon}. Une place s’est libérée ${a.jour === "tous" || (a.jours || []).length > 1 ? "" : nomJour(d).toLowerCase() + " "}pour votre ${(a.presta || "rendez-vous").toLowerCase()}. Elle vous intéresse ?`);
      const ig = cl && typeof igPropre === "function" ? igPropre(cl.instagram) : "";
      const liens = [t && `sms:${t}?&body=${txt}`, t && `tel:${t}`, ig && `https://ig.me/m/${encodeURIComponent(ig)}`].filter(Boolean);
      return `<div class="at-p"><div class="at-tx"><b>${esc(nom)}</b><span>${esc(quandA(a) + ", " + (a.presta || "une prestation"))}</span><button class="v9-prop" hidden></button></div>${liens.map(h => `<a class="at-rv" href="${esc(h)}"></a>`).join("")}</div>`; }).join("");
  }
  /* 20/12 (Marie : « ça s'est ouvert en grand et ça me sert à rien parce que j'ai une seule cliente » ; « 3, et en bas, voir plus, et là, ça s'ouvre en grand ») :
     3 clientes au plus, la fenêtre à la hauteur de ce qu'elle contient (comme la liste vide, 06/12) ; plus de 3 : « Voir les N autres »,
     qui montre tout et fait grandir la fenêtre (presque tout l'écran). Ouverte en grand, elle le reste tant qu'elle est ouverte
     (une cliente effacée, la liste relue sur le serveur) ; « Voir les N autres » de l'Accueil (attente-accueil.js) l'ouvre en grand directement. */
  const MAXA = 3; let toutA = false;
  function ouvreAttente() {
    const A = window.__att; if (!A) return false;
    const L = A.groupes();
    cache(L);
    const reste = toutA ? 0 : Math.max(0, L.length - MAXA);
    const lignes = L.slice(0, L.length - reste).map((a, i) => { const nom = nomDe(a);
      return `<div class="v9a-l" data-v9a="${i}" role="button" tabindex="0"><div class="v9a-av">${esc(initiales(nom))}</div><div class="v9a-tx"><b>${esc(nom)}</b><span>${esc(quandA(a))}, ${esc(String(a.presta || "une prestation").toLowerCase())}</span></div>`
        + (num(a.telephone) || cliDe(a) ? `<button class="v9a-prop" data-v9p="${i}">Proposer</button>` : "") + `</div>`; }).join("")
      + (reste ? `<div class="v9a-l v9a-voir" data-v9tout role="button" tabindex="0"><div class="v9a-tx"><b>Voir ${reste > 1 ? "les " + reste + " autres" : "l’autre"}</b></div><svg width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg></div>` : "");
    ouvre(`<div class="v9s v9att${toutA && L.length > MAXA ? "" : " v9a-court"}"><div class="v9s-tete"><h3>En attente d’une place</h3></div>`
      + (L.length ? `<div class="v9a-liste">${lignes}</div>` : `<p class="v9a-vide"><b>Personne n’attend pour l’instant.</b>Les clientes de ton site s’inscrivent toutes seules quand un jour est complet. Celles qui t’appellent ou t’écrivent, tu les ajoutes ici.</p>`)
      + `<button class="v9a-plus" data-atp="ajout">${PLUS}Mettre une cliente en attente</button>`
      + (window.__attAuto ? window.__attAuto.html() : "") + `</div>`);   /* 17/12 (D320) : l'interrupteur « Les prévenir automatiquement » (attente-accueil.js) */
    return true;
  }
  addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    const v = t.closest('[data-atp="voir"]');
    if (v && E.contains(v) && window.__att) { e.stopPropagation(); e.preventDefault();
      /* déjà ouverte (rouvre de retours-0512.js) : elle garde sa taille ; ouverte d'ailleurs : 3 clientes, sauf « Voir les N autres » de l'Accueil */
      const deja = E.classList.contains("fe") && E.querySelector(".fc .v9att");
      toutA = v.hasAttribute("data-att-tout") || (deja ? toutA : false);
      ouvreAttente();
      /* la liste relue sur le serveur : la fenêtre se met à jour si elle est encore ouverte */
      Promise.resolve(window.__att.charge(true)).then(() => { if (E.classList.contains("fe") && E.querySelector(".fc .v9att")) ouvreAttente(); }).catch(() => {});
      return; }
    /* « Voir les N autres » : toute la liste, la fenêtre grandit jusqu'en haut (de sa hauteur à la nouvelle, courbe des fenêtres Apple) */
    const vt = t.closest(".fc .v9att [data-v9tout]");
    if (vt) { e.stopPropagation(); e.preventDefault();
      const f = vt.closest(".feuille"), h0 = f ? f.offsetHeight : 0;
      toutA = true; ouvreAttente();
      /* la hauteur de la fenêtre est en !important (plus haut) : une animation ne passe pas dessus ; la hauteur écrite sur la fenêtre, elle, passe */
      if (f && h0 && !matchMedia("(prefers-reduced-motion: reduce)").matches) { const h1 = f.offsetHeight;
        if (h1 > h0) { const s = f.style, fin = () => { s.removeProperty("height"); s.removeProperty("transition"); f.removeEventListener("transitionend", fin); };
          s.setProperty("transition", "none", "important"); s.setProperty("height", h0 + "px", "important"); f.offsetHeight;
          s.setProperty("transition", "height .38s cubic-bezier(.32,.72,0,1)", "important"); s.setProperty("height", h1 + "px", "important");
          f.addEventListener("transitionend", fin); setTimeout(fin, 500); } }
      return; }
    /* toucher la ligne = « Proposer » (Message, Appeler, Instagram sont dans cette fenêtre) */
    const l = t.closest(".fc .v9a-l[data-v9a]");
    if (l && !t.closest("[data-v9p]")) { const b = l.querySelector("[data-v9p]"); if (b) { e.stopPropagation(); e.preventDefault(); b.click(); } }
  }, true);

  /* =====================================================================
     4. Fiche › Notes
     ===================================================================== */
  function notes9() {
    const fc = E.querySelector(".fc.v9-notes"); if (!fc) return;
    /* le temps qu'il lui faut : « + 15 » et la phrase de la maquette, dans une carte blanche */
    const tpl = fc.querySelector("#tpl");
    if (tpl) {
      const ch = tpl.querySelector(":scope>.tpl-ch"), no = tpl.querySelector(":scope>.tpl-note");
      if (ch || no) { const c = document.createElement("div"); c.className = "v9n-carte"; (ch || no).before(c); if (ch) c.appendChild(ch); if (no) c.appendChild(no); }
      tpl.querySelectorAll(".tpl-ch button[data-tp]").forEach(b => { const m = +b.dataset.tp, t = m ? "+ " + m + " min" : "Aucun"; if (b.textContent !== t) b.textContent = t; });
    }
  }
  let rafN = 0;
  new MutationObserver(() => { if (!rafN) rafN = requestAnimationFrame(() => { rafN = 0; try { notes9(); } catch (e) { console.error(e); } }); }).observe(E, { childList: true, subtree: true });
})();
