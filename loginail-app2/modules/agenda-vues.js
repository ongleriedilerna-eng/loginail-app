/* ===== 22/11 (Marie : « b la grille jadore », point 8, D92) =====
   Flèche sur « Agenda » → Jour / Semaine / Mois. Maquette : maquettes/agenda-vues-2211/b.html.
   22/11 (Marie : « il n'y a que le prénom ») : chaque case de la semaine dit l'heure, le prénom et la pose.
   15/12 : toutes les heures ont la même hauteur (voir repartit) ; une case trop courte n'écrit que ce qui tient.
   La semaine et le mois n'ont pas de .pap : ils glissent avec leur propre geste (en bas de ce fichier), pareil que la journée. */
(function () {
  const CLE = "loginail-agenda-vue", MODES = [["jour", "Jour"], ["3j", "3 jours"], ["semaine", "Semaine"], ["mois", "Mois"]];   /* 07/12 (Marie) : « 3 jours », comme Google Agenda */
  let mode = localStorage.getItem(CLE); if (!MODES.some(m => m[0] === mode)) mode = "jour";
  let moisVu = null, jourVu = "", entre = "", occupe = false, avale = 0;
  /* 27/11 (Marie choisit A) : en Semaine, le mois en grand entre les flèches, les dates dessous */
  { const s2 = document.createElement("style");
    s2.textContent = `#E .nav-sem.av-ng span{text-align:center;line-height:1.1}
#E .nav-sem.av-ng b{display:block;font:500 19px/1.15 Jost,sans-serif;color:var(--v-acc,#B5475E);letter-spacing:.16em;text-transform:uppercase}   /* 28/11 (D148, complément) : le mois s'écrit comme le choix des mois */
#E .nav-sem.av-ng small{display:block;margin-top:4px;font-size:13px;font-weight:500;color:var(--v-fonce,#1E1C1B)}
#E .vue[data-p="ag"] .nav-sem>span{cursor:pointer;-webkit-user-select:none;user-select:none;transition:opacity .12s}
#E .vue[data-p="ag"] .nav-sem>span:active{opacity:.55}
#E .vue[data-p="ag"] .nav-sem.av-ng>span>b::after,#E .vue[data-p="ag"] .nav-sem:not(.av-ng)>span::after{content:"";display:inline-block;width:11px;height:11px;margin-left:5px;vertical-align:middle;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
#E .vue[data-p="ag"] .nav-sem.av-ng>span>b::after{width:11px;height:11px;margin-left:4px;vertical-align:.1em}
/* 16/12 (D311, Marie : « c'est exactement ce que je veux ») : la grille des 12 mois devient une petite roue étroite qui descend du titre.
   Le Planning reste visible (pas de voile foncé) ; le voile transparent sert seulement à fermer en touchant à côté.
   Fond BLANC PLEIN : avec du verre (flou), Safari laissait voir les chiffres des jours à travers la roue. */
#E .av-voile{position:absolute;inset:0;z-index:78;background:transparent}
#E .av-roue{position:absolute;z-index:79;width:236px;height:200px;box-sizing:border-box;border-radius:20px;background:#fff;box-shadow:0 12px 30px rgba(28,43,75,.18);overflow:hidden;color:var(--n9-nuit,var(--v-fonce,#1F2B40));animation:av-roue .32s cubic-bezier(.2,.9,.3,1) both}
#E .av-roue-part{pointer-events:none;animation:av-roue-part .18s cubic-bezier(.4,0,1,1) both}
/* 23/12 : la ligne touchée : la bande la rejoint, puis la roue remonte dans son titre */
#E .av-roue-prise{animation-delay:.09s}
#E .av-roue-prise .av-roue-bande{transition:transform .13s cubic-bezier(.2,.9,.3,1)}
#E .av-roue-bande{position:absolute;left:6px;right:6px;top:80px;height:40px;border-radius:12px;background:var(--v-h2,#EEF6FD);pointer-events:none}
#E .av-roue-d{position:relative;height:100%;box-sizing:border-box;padding:80px 6px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y mandatory;scrollbar-width:none;-webkit-mask-image:linear-gradient(transparent,#000 34%,#000 66%,transparent);mask-image:linear-gradient(transparent,#000 34%,#000 66%,transparent)}
#E .av-roue-d::-webkit-scrollbar{display:none}
#E .av-roue-d button{display:grid;grid-template-columns:86px 40px minmax(0,1fr);align-items:center;column-gap:8px;width:100%;height:40px;box-sizing:border-box;padding:0 12px;border:0;background:none;color:inherit;text-align:left;scroll-snap-align:center;cursor:pointer;font:500 17px/1 Jost,sans-serif;white-space:nowrap;-webkit-tap-highlight-color:transparent}
#E .av-roue-d button i{font:400 14px/1 Jost,sans-serif;font-style:normal;opacity:.6}
#E .av-roue-d button small{font:400 13px/1 Jost,sans-serif;opacity:.6;text-align:right}
/* le titre : l'année TOUJOURS à côté du mois (« Décembre 2026 »), plus petite, et une petite flèche qui se retourne quand la roue est ouverte */
#E .vue[data-p="ag"] .nav-sem>span>b .av-an{font-size:.72em;font-style:normal;opacity:.62;margin-left:.25em;letter-spacing:-.01em}
#E .vue[data-p="ag"] .nav-sem>span>b .av-chev{display:inline-block;width:.58em;height:.58em;margin-left:.2em;vertical-align:.06em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .25s cubic-bezier(.2,.9,.3,1)}
#E.av-roue-ouverte .vue.on[data-p="ag"] .nav-sem>span>b .av-chev{transform:rotate(180deg)}
@keyframes av-roue{from{clip-path:inset(0 0 100% 0 round 20px);transform:translateY(-6px)}to{clip-path:inset(0 0 0 0 round 20px);transform:none}}
@keyframes av-roue-part{to{clip-path:inset(0 0 100% 0 round 20px);transform:translateY(-6px);opacity:.5}}
@keyframes av-fondu{from{opacity:0}}
@media (prefers-reduced-motion:reduce){#E .av-roue{animation:av-fondu .15s both}#E .av-roue-part{animation:none;opacity:0}#E .av-roue-prise .av-roue-bande{transition:none}#E .vue[data-p="ag"] .nav-sem>span>b .av-chev{transition:none}}`;
    document.head.appendChild(s2); }

  const st = document.createElement("style");
  st.textContent = `#E .av-titre{display:inline-flex;align-items:center;gap:7px;min-height:44px;margin:2px 0 0;padding:3px 14px 5px 16px;border:0;border-radius:999px;background:#fff;box-shadow:0 2px 10px -4px rgba(0,0,0,.25);color:inherit;font:inherit;font-size:.87em;line-height:1.1;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s}
#E .av-titre:active{transform:scale(.96)}
#E .av-titre svg{flex:none;width:14px;height:14px;transition:transform .2s}
#E .av-titre[aria-expanded=true] svg{transform:rotate(180deg)}
#E .av-tete .v-ronds{margin-bottom:11px}
#E .av-tete .su-auj2{padding:0 11px!important;font-size:13px!important}
#E .av-tete .su-auj2 svg{display:none}
#E .av-menu{position:absolute;z-index:60;min-width:214px;padding:6px;border-radius:18px;background:#fff;box-shadow:0 18px 40px -14px rgba(0,0,0,.42);transform-origin:top left;animation:av-menu .17s ease-out both}
#E .av-menu small{display:block;padding:8px 14px 4px;font-size:12px;color:#7A716B}
#E .av-menu button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:50px;padding:0 14px;border:0;border-radius:12px;background:none;color:inherit;font:inherit;font-size:16px;cursor:pointer}
#E .av-menu button.on{background:rgba(30,28,27,.06)}
#E .av-cache{display:none!important}
#E .av-z{box-sizing:border-box;overflow:hidden;border:1px solid rgba(30,28,27,.07);border-radius:22px;background:#fff;touch-action:pan-y;-webkit-user-select:none;user-select:none}
#E .av-z.av-arrive{animation:av-arrive .2s ease-out both}
#E .av-z.av-g1{animation:av-g1 .22s ease-out both}
#E .av-z.av-g-1{animation:av-g-1 .22s ease-out both}
#E .av-g{display:grid;grid-template-columns:26px repeat(7,minmax(0,1fr));grid-template-rows:44px minmax(0,1fr);padding:0 3px 5px 0}
#E .av-g .av-tj{height:44px;min-width:0;padding:4px 0;border:0;background:none;color:inherit;font:inherit;font-size:10.5px;line-height:1.15;cursor:pointer}
#E .av-g.defile{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding-bottom:84px}
#E .av-g.defile::-webkit-scrollbar{display:none}
#E .av-g.defile>.av-tj,#E .av-g.defile>em{position:sticky;top:0;z-index:3;background:var(--v-c,#EEF3F8)}   /* 14/12 (D287) : le fond de l’écran, plus de blanc */
#E .av-tj b{display:block;font-weight:500;font-size:14px}
#E .av-tj.auj b{color:var(--v-acc,#B5475E)}
/* 28/11 (D150, Marie : « je vois mal qu'on est à aujourd'hui ») : en Semaine, la case du jour en rose plein + « auj. », sa colonne teintée */
#E .av-g .av-tj.auj,#E .av-g.defile>.av-tj.auj{margin:2px;height:40px;padding:2px 0;border-radius:11px;background:var(--v-acc,#B5475E);color:#fff;font-weight:600;box-shadow:0 3px 10px color-mix(in srgb,var(--v-acc,#B5475E) 28%,transparent)}
#E .av-g .av-tj.auj b,#E .av-g .av-tj.auj .fer-n{color:#fff}
#E .av-col,#E .av-hh{position:relative;min-width:0}
#E .av-col{border-left:1px solid rgba(28,43,75,.06);cursor:pointer}
#E .av-col.ferme{background:rgba(28,43,75,.03)}
#E .av-pz{position:absolute;left:1px;right:1px;border-radius:5px;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--v-acc,#2F4C7A) 6%,transparent) 0 5px,color-mix(in srgb,var(--v-acc,#2F4C7A) 13%,transparent) 5px 10px);pointer-events:none;overflow:hidden;display:flex;align-items:center;justify-content:center}
#E .av-pz span{font:500 9.5px/1 Jost,sans-serif;color:var(--v-acc,#2F4C7A);white-space:nowrap}
#E .av-g3 .av-pz span{font-size:12px}
#E .av-pz{flex-direction:column;gap:1px;padding:0 2px;box-sizing:border-box;text-align:center}
#E .av-pz .pz-n{line-height:1.12}
#E .av-pz .pz-h{display:block;max-width:100%;font-weight:400;font-size:9px;line-height:1.12;white-space:normal;font-variant-numeric:tabular-nums}
#E .av-g3 .av-pz .pz-h{font-size:11px}
#E .av-pz .pz-cache{display:none}
/* 19/12 (Marie : « j'ai écrit une pause le 18 et je la vois pas quand je suis sous 3 jours et quand je suis sous semaine. Je la vois que
   quand je suis sur jour ») : ici, une règle du 15/12 cachait la pause dans une colonne « fermée » ou « complète » (maximum de clientes
   atteint, journée fermée pour le site, ou brouillon des horaires différent du site). Elle datait de la pause automatique ; depuis le 16/12,
   seule la pause qu'ELLE a posée se dessine (pz, plus bas) : elle se voit donc partout, comme en Jour, même sur une journée complète. */
#E .av-hh i{position:absolute;right:3px;font:400 10px Jost,sans-serif;color:#7A716B;transform:translateY(-50%)}
#E .av-col u{position:absolute;left:0;right:0;height:1px;background:rgba(28,43,75,.07);pointer-events:none}
#E .av-col s{position:absolute;left:0;right:0;height:2px;background:var(--v-acc,#B5475E);pointer-events:none;z-index:2}
#E .av-col s:before{content:"";position:absolute;left:-1px;top:-3px;width:8px;height:8px;border-radius:50%;background:var(--v-acc,#B5475E)}
#E .av-b{position:absolute;box-sizing:border-box;min-height:12px;margin:0;overflow:hidden;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;padding:1px 1px 0 2px;border:0;border-radius:4px;background:var(--v-s1,var(--v-h1,#EFCFD3));color:inherit;font:400 9px/10px Jost,sans-serif;text-align:left;cursor:pointer}
#E .av-b>span{display:block;flex:none;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;letter-spacing:-.01em}
#E .av-b>.av-h{text-overflow:clip}
/* 20/12 (Marie : « le prénom on le met au milieu ») : en Semaine, l'heure de début en haut, le prénom au milieu, l'heure de fin en bas de la case */
#E .av-b>.av-f{display:none;text-overflow:clip}
#E .av-b.av-fin>.av-f{display:block;margin-top:auto}
html.v9 body #E#E .vue[data-p="ag"] .av-b.av-fin{padding-bottom:2px!important}   /* la fin ne colle pas au bord */
#E .av-b.av-fin>.av-n{margin-top:auto}
/* 22/12 (Marie : « l'heure de fin, on la met que quand il y a rien après, ou une pause, ou un rendez-vous bloqué ») : une cliente commence pile à cette heure-là,
   son heure de début le dit déjà ; l'heure de fin garde sa place, invisible : rien ne bouge dans la case */
#E .av-b.av-fin.av-suit>.av-f{visibility:hidden}
#E .av-b>.av-n{font-weight:500;font-size:9.6px}
/* 20/12 (Marie : « normalement, on met l'heure en premier ») : une case qui n'a la place que pour une ligne écrit l'heure puis le prénom, côte à côte (« 10:00 Audrey ») */
#E .av-b.av-une{flex-direction:row!important;align-items:baseline!important;gap:.3em}
#E .av-b.av-une>.av-h{flex:none}
#E .av-b.av-une>.av-n{flex:1 1 0;min-width:0;white-space:nowrap}
html.v9 body #E#E#E .vue[data-p="ag"] .av-b.av-une.av-bas{padding-top:0!important;padding-bottom:0!important;align-items:center!important}   /* case très basse : la ligne au milieu, rien de coupé en bas */
html.v9 body #E#E#E#E#E .vue[data-p="ag"] .av-g .av-b.av-seul{padding-top:0!important;padding-bottom:0!important;justify-content:center!important}   /* 24/12 */
html.v9 body #E#E#E#E#E .vue[data-p="ag"] .av-g .av-b>.av-n{overflow-x:clip!important;overflow-y:visible!important}   /* 24/12 : la queue des g, p, y (« Peggy ») n'est plus rognée */
#E .av-b>.av-p{font-size:8.8px}
#E .av-b.bloc{background:#E6E0DA}
#E .av-b.fini{background:var(--v-s2,var(--v-h2,#F8EBED));color:#51474A}
#E .av-b.bloc.fini{background:#EEEAE6}
#E .av-b.etroit{padding:1px 0 0 1px}
#E .av-b.abs{background:repeating-linear-gradient(135deg,#F1ECE6 0 5px,#E9E2DA 5px 10px)}
#E .av-m{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);padding:8px}
#E .av-m>small{display:grid;place-items:center;font-size:11px;color:#7A716B}
#E .av-m button{min-width:0;padding:0;border:0;border-radius:12px;background:none;color:inherit;font:inherit;font-size:15px;line-height:1.1;cursor:pointer}
#E .av-m button.auj{background:var(--v-acc,#B5475E);color:#fff;font-weight:600;box-shadow:0 3px 10px color-mix(in srgb,var(--v-acc,#B5475E) 28%,transparent)}   /* D150 : le jour en rose plein */
#E .av-m button i{display:block;height:13px;font-style:normal;font-size:10.5px;white-space:nowrap;color:var(--v-acc,#B5475E)}
#E .av-m button.auj.auj i{color:#fff}
#E .av-jours{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:14px}
#E .av-jours button{min-height:60px;border:0;border-radius:16px;background:#fff;color:inherit;font:inherit;font-size:12.5px;cursor:pointer}
#E .av-jours b{display:block;font-size:19px;font-weight:500}
@media (max-width:350px){#E .av-tete{gap:6px}#E .av-tete h1{font-size:25px}#E .av-tete .su-auj2{padding:0 8px!important;font-size:12px!important;height:36px}#E .av-tete .v-ronds{gap:4px}#E .av-tete .v-rondb{width:36px;height:36px;min-width:36px}#E .av-g{grid-template-columns:18px repeat(7,minmax(0,1fr));padding-right:1px}#E .av-hh i{right:2px;font-size:9px}#E .av-b{padding:1px 0 0 1px;font-size:8px;line-height:9px}#E .av-b>.av-n{font-size:8.4px}#E .av-b>.av-p{font-size:7.8px}}
@keyframes av-menu{from{opacity:.2;transform:translateY(-4px)}}
@keyframes av-arrive{from{opacity:.2;transform:translateY(-4px)}}
@keyframes av-g1{from{opacity:.2;transform:translateX(34px)}}
@keyframes av-g-1{from{opacity:.2;transform:translateX(-34px)}}
@media (prefers-reduced-motion:reduce){#E .av-menu,#E .av-z{animation:none!important;transition:none!important}}`;
  document.head.appendChild(st);
  /* 07/12 (Marie) : un rond à 3 traits à côté du mois, le « + » plus petit, le rendez-vous perso moins foncé */
  { const s3 = document.createElement("style");
    s3.textContent = `#E .av-h1-vide{display:none!important}
/* 07/12 (Marie : « B, en escalier ») : plus de rond blanc, juste 3 traits en escalier, bouton de 44 px pour le doigt */
html.v9 body #E#E#E .vue[data-p="ag"] .nav-sem>.av-rond{flex:none;display:grid!important;place-items:center;width:44px!important;height:44px!important;min-height:0!important;margin:-2px 0 -2px 4px!important;padding:0!important;border:0!important;border-radius:50%;background:none!important;box-shadow:none!important;color:var(--n9-nuit,#1C2B4B)!important;font-size:0;align-self:center;-webkit-tap-highlight-color:transparent;transition:opacity .15s}
html.v9 body #E#E#E .vue[data-p="ag"] .nav-sem>.av-rond:active{opacity:.5}
html.v9 body #E#E#E .vue[data-p="ag"] .nav-sem>.av-rond svg{width:24px!important;height:24px!important;transform:none!important}
#E .vue[data-p="ag"] .nav-sem>span>b::after{display:none!important}
html.v9 body #E#E#E .vue[data-p="ag"] .nav-sem>span{flex:0 1 auto!important}
/* 16/12 (Marie : « Décembre toujours aligné avec 16 décembre, Clientèle, Mon site, Réglages ; les horaires en bas, c'est pas grave ») : les boutons du planning restent sur la ligne du haut (comme Clientèle) au lieu de chevaucher le mois → « Décembre » à la même hauteur que les autres titres. */
html.v9 body #E#E#E .vue[data-p="ag"] .av-tete{position:relative;z-index:2;margin-bottom:-1px!important;pointer-events:none}html.v9 body #E#E#E .vue[data-p="ag"] .av-tete .v-ronds{pointer-events:auto}html.v9 body #E#E#E .vue[data-p="ag"] .av-tete+.nav-sem{padding-right:0;box-sizing:border-box}
/* 16/12 : sur petit téléphone, le mois garde sa taille (les boutons ne sont plus sur sa ligne) */
#E .av-g.av-g3{grid-template-columns:26px repeat(3,minmax(0,1fr))}
#E .av-g3 .av-b{padding:3px 4px 0 6px;border-radius:4px;font-size:11px;line-height:13px}
#E .av-g3 .av-b>.av-n{font-size:12px}#E .av-g3 .av-b>.av-p{font-size:10.5px}
/* 18/12 (Marie : prénom ET nom en 3 jours) : la colonne est 2 fois plus large qu'en Semaine, l'écriture y grandit un peu (11 px ;
   egal-planning.js la remettait à 10 px), interligne un peu plus serré pour qu'un rendez-vous de 45 min garde son heure + le nom. */
/* en Semaine aussi, interligne un peu plus serré : un rendez-vous d'1 h a la place pour l'heure + « Carla » + « Ross » (avant : « Carla R. ») */
html.v9 body #E#E .vue[data-p="ag"] .av-g .av-b{padding-top:2px!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g .av-b>:is(.av-h,.av-n,.av-p,.av-f){line-height:1.08!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g3 .av-b{padding-top:2px!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g3 .av-b>:is(.av-h,.av-f){font-size:10.5px!important;line-height:1.1!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g3 .av-b>.av-n{font-size:11px!important;line-height:1.1!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g3 .av-b>.av-p{font-size:10.5px!important;line-height:1.1!important}
html.v9 body #E#E#E>.v-fab{width:46px!important;height:46px!important;box-shadow:0 6px 16px -6px rgba(28,43,75,.4)!important}
html.v9 body #E#E#E>.v-fab svg{width:20px!important;height:20px!important}
/* 07/12 soir (Marie : « la flèche de retour n'est pas alignée avec le "+", il faut l'aligner toujours ») : le « + » a rapetissé (56 → 46 px)
   sans que le rond d'à côté suive ; les deux ronds ont maintenant le même milieu (bas du « + » + 23 px = bas du rond + 21 px) */
html.v9 body #E#E#E>.jc-rond{bottom:calc(max(24px,env(safe-area-inset-bottom)) + 84px)!important}
/* 10/12 : les 3 ronds du bas du Planning (« + », flèche de retour, Partager mes dispos) : leur place et leur verre sont dans vitre-bas.js */
/* 10/12 soir (Marie : « baisse encore de 15 % ») : 38 % → 32 %. */
/* 10/12 (Marie : « la couleur des clientes pas encore passées, c'est trop foncé ») : clientes à venir 60 % → 38 % (--rv-fonce, plus bas) ; privés et passés inchangés. */
/* 09/12 soir (D254, Marie : « C mais inverse les couleurs », « je garde le E ») : clientes à venir = moyen (60 %, écriture très foncée), privés = entre-deux clair (26 %, écriture très foncée) ; passés inchangés. Remplace le « foncé / très foncé » ci-dessous. */
/* 09/12 (D250, Marie : « quand elle change l'application de couleur, il y ait toujours les mêmes couleurs […] clair, foncé et très foncé », choix A) : 3 nuances de la couleur de l'appli (--v-acc), en Jour ET en Semaine : passés = clair (écriture pâle, la case reste pleine : on ne voit pas à travers), clientes à venir = foncé (écriture très foncée), privés (créneaux bloqués) = très foncé (écriture blanche). « Fermé » et annulés pas touchés. Remplace : privés 18 → 32 % (09/12), réservations en ligne blanches (09/12), passés en transparence (egal-planning). La prochaine cliente du jour (v9-suiv, v9.js) n'est plus pleine (elle ressemblait aux privés) : foncé + contour très foncé. En Semaine, une réservation en ligne = petit rond en bas à droite. Même chose dans Partager mes dispos (mes-dispos.js). */html.v9{--rv-clair:color-mix(in srgb,var(--v-acc,#2F4C7A) 10%,#fff);--rv-fonce:var(--rvc-a,color-mix(in srgb,var(--v-acc,#2F4C7A) 32%,#fff));--rv-tres:var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 26%,#fff));--rv-plein:var(--rvc-p,var(--v-acc,#2F4C7A));--rv-acc:var(--v-acc,#2F4C7A);--rv-txt:var(--v-fonce,#1F2B40);--rv-pale:var(--v-doux,#6E7A8E)}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.eg-passe:not(.fixp-ferme):not(.barre),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.eg-passe:not(.bloc:not(.perso)){background:var(--rv-clair)!important;box-shadow:none!important;opacity:1!important;color:var(--rv-pale)!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.eg-passe:not(.fixp-ferme):not(.barre) :is(b,strong,span,small):not(.en-ligne),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.eg-passe:not(.bloc:not(.perso)) *{color:var(--rv-pale)!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.eg-passe:not(.fixp-ferme):not(.barre)>*{opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.eg-passe:not(.bloc:not(.perso))::after{background:color-mix(in srgb,var(--rv-pale) 60%,transparent)!important;box-shadow:none!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr:not(.v-bloc):not(.eg-passe):not(.barre),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b:not(.bloc):not(.eg-passe){background:var(--rv-fonce)!important;box-shadow:none!important;opacity:1!important;color:var(--rv-txt)!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr:not(.v-bloc):not(.eg-passe):not(.barre) :is(b,strong,span,small):not(.en-ligne),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b:not(.bloc):not(.eg-passe) *{color:var(--rv-txt)!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr:not(.v-bloc):not(.eg-passe):not(.barre)>*{opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b:not(.bloc):not(.eg-passe)::after{background:var(--rv-txt)!important;box-shadow:none!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme):not(.eg-passe),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso:not(.eg-passe){background:var(--rv-tres)!important;box-shadow:none!important;opacity:1!important;color:var(--rv-txt)!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme):not(.eg-passe) :is(b,strong,span,small):not(.en-ligne),html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso:not(.eg-passe) *{color:var(--rv-txt)!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v-bloc:not(.fixp-ferme):not(.eg-passe)>*{opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso:not(.eg-passe)::after{background:var(--rv-txt)!important;box-shadow:none!important;opacity:1!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v9-suiv.v9-suiv:not(.v-bloc):not(.eg-passe):not(.barre){box-shadow:inset 0 0 0 2px var(--rv-acc)!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v9-suiv .en-ligne{background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v9-suiv .v9-billet{background:var(--n9-bleu,#2F4C7A)!important;color:#fff!important}html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr.v9-suiv .nf-pt{background:var(--n9-bleu,#2F4C7A)!important}html.v9 body #E#E#E .vue[data-p="ag"] .av-g .av-b.av-enl::after{content:"";position:absolute;bottom:4px;right:4px;width:7px;height:7px;border-radius:50%;background:var(--n9-nuit,#1C2B4B);box-shadow:0 0 0 1.5px #fff;pointer-events:none}`;
    document.head.appendChild(s3); }

  /* 25/12 (D531) : en Semaine, rien sous 11 points (le minimum conseillé par Apple ; avant : 9 à 10). Moins de 351 de large : les tailles d'avant.
     Écran court (Safari, iPhone SE) : lignes serrées, pour garder l'heure de fin. */
  { const s5 = document.createElement("style"), W5 = 'html.v9 body #E#E#E#E#E#E .vue[data-p="ag"]', S5 = W5 + " .av-g:not(.av-g3)", W7 = W5.replace("#E", "#E#E");
    s5.id = "av-taille-11"; s5.textContent = `@media (min-width:351px){
${S5} .av-b{padding:3px 0 1.5px 3px!important}
${S5} .av-b>:is(.av-h,.av-f){font-size:11px!important;line-height:1.1!important;letter-spacing:-.1px!important}
${S5} .av-b>.av-n{font-size:11px!important;line-height:1.12!important;letter-spacing:-.15px!important}
${S5} .av-b>.av-p:not(.av-n){font-size:11px!important;line-height:1.1!important;letter-spacing:-.15px!important}
${W5} .av-g3 .av-b>:is(.av-h,.av-f,.av-p){font-size:11px!important}
${W5} .av-g3 .av-b>.av-n{font-size:12px!important}
${W5} .av-pz :is(.pz-n,.pz-h){font-size:11px!important}
${S5} .x-ft{font-size:11px!important}}
${W7} .av-g .av-b.av-serre{padding-top:1px!important;padding-bottom:0!important}
${W7} .av-g .av-b.av-serre>:is(.av-h,.av-n){font-size:10px!important;line-height:1!important}
${W7} .av-g .av-b.av-serre>.av-n{padding:0!important;margin-top:0!important}
${W7} .av-g .av-b.av-une>.av-p:not(.av-n){flex:0 0 100%}
${W7} .av-g .av-b.av-une:not(.av-bas){flex-wrap:wrap;align-content:flex-start}
${W7} .av-g .av-b>.av-p:not(.av-n){padding-right:1px}
${W7} .av-g .av-b.av-serre>.av-p:not(.av-n){letter-spacing:-.3px!important}
/* 3 jours, 15 à 30 min sur un petit iPhone : « Bérénice B. Dépose » sur une seule ligne */
${W7} .av-g .av-b.av-ligne{flex-direction:row!important;align-items:center!important;gap:.4em;padding-top:0!important;padding-bottom:0!important}
${W7} .av-g .av-b.av-ligne>.av-n{flex:none;width:auto!important}
${W7} .av-g .av-b.av-ligne>.av-p:not(.av-n){flex:1 1 0;min-width:0;white-space:nowrap!important}
@media (min-width:351px) and (max-height:770px){${S5} .av-b{padding-top:2px!important}${S5} .av-b>:is(.av-h,.av-f,.av-n,.av-p){line-height:1!important}}
@media (min-width:351px) and (max-height:680px){${S5} .av-b{padding-top:1px!important;padding-bottom:0!important}}`;
    document.head.appendChild(s5); }

  /* 09/12 soir (A) : le dessin de chaque vue, pour le rond et son menu */
  const CADRE = '<rect x="3.75" y="4.75" width="16.5" height="14.5" rx="3.2"/>';
  const ICONES = { jour: CADRE + '<rect x="7.4" y="8.6" width="9.2" height="3.4" rx="1.1" fill="currentColor" stroke="none"/>', "3j": CADRE + '<path d="M9.25 4.75v14.5M14.75 4.75v14.5"/>',
    semaine: CADRE + '<path d="M7.05 4.75v14.5M10.35 4.75v14.5M13.65 4.75v14.5M16.95 4.75v14.5"/>', mois: CADRE + '<path d="M3.75 9.6h16.5M3.75 14.4h16.5M9.25 4.75v14.5M14.75 4.75v14.5"/>' };
  const icone = (k, t) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[k] || ICONES.jour}</svg>`;
  { const s4 = document.createElement("style");
    s4.textContent = `html.v9 body #E#E#E#E .vue[data-p="ag"] .tv-rond{flex:none;display:grid!important;place-items:center;width:36px!important;height:36px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:50%!important;color:var(--n9-nuit,#1C2B4B)!important;background:rgba(255,255,255,.7)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 2px 10px rgba(28,43,75,.08)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);transition:transform .12s ease-out,background-color .12s ease-out;-webkit-tap-highlight-color:transparent}
html.v9 body #E#E#E#E .vue[data-p="ag"] .tv-rond:active,html.v9 body #E#E#E#E .vue[data-p="ag"] .tv-rond[aria-expanded="true"]{transform:scale(.92);background:rgba(255,255,255,.95)!important}
html.v9 body #E#E#E#E .vue[data-p="ag"] .tv-rond svg{width:20px!important;height:20px!important;transform:none!important;opacity:1!important}
html.v9 body #E .av-menu.tv-menu{width:224px!important;animation:tv-sort .32s cubic-bezier(.22,1,.36,1) both!important}
html.v9 body #E .av-menu.tv-menu>button{display:grid!important;grid-template-columns:22px 1fr 24px;align-items:center;justify-content:stretch!important;gap:6px;width:100%;padding:0 12px 0 8px!important;text-align:left}
html.v9 body #E .av-menu.tv-menu>button>.tv-c{grid-column:1;display:grid;place-items:center;opacity:0}
html.v9 body #E .av-menu.tv-menu>button.on>.tv-c{opacity:1}
html.v9 body #E .av-menu.tv-menu>button>.tv-t{grid-column:2;font-style:normal;font-size:17px}
html.v9 body #E .av-menu.tv-menu>button>.tv-i{grid-column:3;display:grid;place-items:center;color:var(--n9-nuit,#1C2B4B);opacity:.85}
html.v9 body #E .av-menu.tv-menu>button.on>.tv-t{font-weight:500}
@keyframes tv-sort{from{opacity:0;transform:scale(.55)}}
@media (prefers-reduced-motion:reduce){html.v9 body #E .av-menu.tv-menu{animation:tv-fondu .2s ease both!important}@keyframes tv-fondu{from{opacity:0}}}`;
    document.head.appendChild(s4); }

  const min = d => d.getHours() * 60 + d.getMinutes();
  /* 25/11 (Marie) : en semaine, le prénom + la 1re lettre du nom (« Léa D. »), pour ne pas confondre deux Léa */
  const qui = r => (r.clientes ? (r.clientes.prenom ? r.clientes.prenom + ((r.clientes.nom || "").trim() ? " " + r.clientes.nom.trim()[0].toUpperCase() + "." : "") : nomCli(r.clientes)) : r.titre) || "Bloqué";
  /* 18/12 (Marie : « le rendez-vous de Carla Ross, hormis quand je suis sur le jour même, j'arrive pas à avoir son prénom et son nom
     quand je suis dans Semaine et dans 3 jours ») : chaque case connaît 3 façons d'écrire la cliente, de la plus complète à la plus courte :
     L = « Carla Ross », C = « Carla R. », P = « Carla ». repartit() écrit la plus complète qui tient (sur 1 ou 2 lignes, comme le
     Calendrier de l'iPhone) ; en 3 jours, il y a presque toujours la place pour le nom entier. Un nom tapé en entier dans « prénom »
     (« Carla Ross », nom vide) marche pareil. Un créneau bloqué garde son titre (pas d'initiale). */
  const noms = (r, nom) => {
    const c = r.cliente_id && r.clientes;
    const L = (c ? nomCli(c) : "").replace(/\s+/g, " ").trim() || nom, m = L.split(" ");
    if (!c || m.length < 2) return { L, C: nom, P: c ? m[0] : nom };
    return { L, C: (c.nom || "").trim() ? nom : m[0] + " " + m[m.length - 1][0].toUpperCase() + ".", P: m[0] };
  };
  /* 18/12 (Marie : « il faut quand même qu'il y ait l'écriture de l'heure quand je suis dans Semaine, 3 jours. S'il y a juste marqué Pause,
     on sait pas de quelle heure à quelle heure c'est ») : la bande dit « Pause » et ses heures dessous (12:30 – 13:30, écrites comme les
     rendez-vous de la semaine). En Semaine, la colonne est étroite : les heures passent sur 2 lignes (« 12:30 – » puis « 13:30 »).
     Bande trop basse : on garde d'abord les heures, puis « Pause » seul (repartit, ajustePz). */
  /* 25/12 (D531, Marie : « vas-y, teste ») : « 9 h », « 10 h 45 » partout au lieu de « 09:00 » ; en Semaine, collé (« 10h45 ») : la colonne est étroite */
  const hCase = (m, large) => { const e = large ? "\u202f" : "", q = Math.floor(m / 60) + e + "h"; return m % 60 ? q + e + String(m % 60).padStart(2, "0") : q; };
  const hL = (d, large) => hCase(d.getHours() * 60 + d.getMinutes(), large);
  window.__hCase = hL;   /* semaine-glisse.js */
  const pzTexte = (u, v, large = mode === "3j") => `<span class="pz-n">Pause</span><span class="pz-h">${hCase(u, large)} – ${hCase(v, large)}</span>`;
  window.__pzTexte = pzTexte;
  const iso = d => esc(d.toISOString());

  /* la case est étroite : le mot qui compte passe en premier (« Pose gel - Remplissage » → « Rempli. gel ») */
  const pose = t => String(t).split(" + ").map(p => p
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/^pose\s+(.+?)\s*[-–—:]\s*(remplissage|première pose)$/i, "$2 $1")
    .replace(/première pose/i, "1re pose")
    .replace(/remplissage/i, "Rempli.")
    .replace(/^beauté des /i, "Beauté ")
    .replace(/semi[\s-]+permanente?/i, "Semi")
    .trim()).join(" + ");

  /* 26/12 (Marie : « il faut qu'on voie qu'est-ce que c'est comme rendez-vous. Semi-renforcé, je le vois pas. Pose américaine, je vois juste marqué pose […] même en petit ») :
     les façons d'écrire une prestation, de la plus complète à la plus courte. Jamais le premier mot tout seul : « Pose américaine » finit en « Américaine », pas en « Pose ». */
  const ABR = [[/semi[\s-]+renforc\S*/i, "Semi renf."], [/remplissage/i, "Rempli."], [/^pose\s+(?=\p{L}{4})/iu, ""], [/\s+(et|&)\s+/gi, " "], [/\s+(de|des|du|en|au|à|avec)\s+/gi, " "], [/am[ée]ricaine/i, "Améric."], [/extensions?/i, "Ext."], [/capsules?/i, "Caps."], [/^beauté\s+/i, ""], [/semi[\s-]+renf\./i, "Renf."]];
  const maj1 = t => t.charAt(0).toUpperCase() + t.slice(1);
  const courtes = t => { const p = pose(t), L = [p], a = p.split(" + ")[0]; if (a !== p) L.push(a + " +"); let x = a; ABR.forEach(([q, n]) => { const y = maj1(x.replace(q, n).trim()); if (y !== x) L.push(x = y); });
    for (let m = x.split(" "); m.length > 1;) { m.pop(); if (!/^(et|de|des|du|en|au|à|avec|\+|&|pose)$/i.test(m[m.length - 1])) L.push(m.join(" ")); }   /* vraiment plus de place : « Semi mains pieds » finit en « Semi » */
    return [...new Set(L)]; };
  window.__poseCourte = courtes;

  /* ---------- la semaine ---------- */
  function grille() {
    const trois = mode === "3j", W = j => (j.getDay() + 6) % 7;
    const J = trois ? [0, 1, 2].map(i => plusJours(S.jour, i)) : [0, 1, 2, 3, 4, 5, 6].map(i => plusJours(S.lundi, i)), HOR = ((brouillon() || (S.site && S.site.donnees) || {}).horaires) || [];
    let [A, B] = heuresAgenda().map(x => x * 60);
    const h = HOR.filter(x => x && x.d && x.f), mn = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
    if (!agendaSuit()) h.forEach(x => { A = Math.min(A, Math.floor(mn(x.d) / 60) * 60); B = Math.max(B, Math.ceil(mn(x.f) / 60) * 60); });   /* 23/12 : 8 h → 20 h, plus large si ses horaires le sont (app2.js) */
    else {
      if (h.length) { A = Math.floor(Math.min(...h.map(x => mn(x.d))) / 60) * 60; B = Math.ceil(Math.max(...h.map(x => mn(x.f))) / 60) * 60; }
      A = Math.min(A, 8 * 60); B = Math.max(B, 18 * 60 + 30);   /* 20/12 (Marie) : comme le Jour (app2.js), au moins 8 h → 18 h 30, même si le site dit 9 h → 17 h */
    }
    const SRC = trois ? [...new Map((S.tous || []).concat(S.rdv).map(r => [r.id, Object.assign({}, r, { clientes: r.clientes || (S.clientes || []).find(c => c.id === r.cliente_id) })])).values()] : S.rdv;   /* 3 jours : peut finir sur la semaine d'après */
    const R7 = J.map(j => SRC.filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), j)).map(r => {
      const d = new Date(r.debut), f = new Date(r.fin), entier = f - d > 20 * 36e5;
      return { r, entier, a: min(d), b: memeJour(d, f) ? min(f) : 1440 };
    }).sort((x, y) => x.a - y.a || y.b - x.b));
    /* un congé d'une journée n'étire pas la grille de 0 h à 24 h */
    R7.flat().forEach(x => { if (!x.entier) { A = Math.min(A, Math.floor(x.a / 60) * 60); B = Math.max(B, Math.ceil(x.b / 60) * 60); } });
    R7.forEach(l => {
      let groupe = [], fin = -1;
      const clot = () => { const n = Math.max(1, ...groupe.map(x => x.col + 1)); groupe.forEach(x => { x.n = n; }); groupe = []; };
      l.forEach(x => {
        if (x.entier) { x.a = A; x.b = B; }
        /* 11/12 : un jour fermé où la pro a quand même noté un rendez-vous : « Fermé » reste au fond sur toute la colonne, le rendez-vous passe par-dessus en entier */
        if (!x.r.cliente_id && /^Fermé/.test(x.r.titre || "")) { x.col = 0; x.n = 1; return; }
        if (x.a >= fin) clot();
        let c = 0; while (groupe.some(y => y.col === c && y.b > x.a)) c++;
        x.col = c; groupe.push(x); fin = Math.max(fin, x.b);
      });
      clot();
    });
    const pc = m => ((Math.max(A, Math.min(B, m)) - A) / (B - A) * 100).toFixed(3) + "%", H = [], now = new Date(), mn0 = min(now);
    for (let m = A + 60; m < B; m += 60) H.push(m);
    const traits = H.map(m => `<u data-m="${m}" style="top:${pc(m)}"></u>`).join("");
    /* 15/12 (Marie : « pourquoi on l'a mis que quand on regarde en Jour […] et pas en 3 jours, ni en Semaine ? ») : la pause de CHAQUE jour
       (pause-souple.js : à sa place du jour, posée à la main ou placée toute seule), en bande rayée très claire derrière les rendez-vous.
       Glissée vers le haut ou le bas, elle bouge (pause-souple.js, 15/12 nuit) ; touchée, elle ouvre la fenêtre de l'heure, qui propose « Prendre comme pause » (suite.js). */
    /* 16/12 (Marie : « les pauses, c'est que quand je clique, que c'est moi qui dois écrire Prendre comme pause », puis « je veux pas que ça se
       superpose ») : plus de pause automatique (« Je ferme le midi » ne sert qu'au site) ; seule la pause qu'ELLE a posée ce jour-là, et seulement
       sur le temps encore libre : une cliente notée dessus prend la place (PS.morceaux). */
    /* 18/12 (Marie : « la pause […] s'affiche pas quand je suis dans Semaine et dans 3 jours […] elle vient de s'afficher ») : les horaires du jour
       sont lus EXACTEMENT comme la vue Jour (pause.js → PS.hor : le site d'abord, le brouillon ensuite). Avant, ici c'était le brouillon d'abord :
       si les deux ne disaient pas la même chose, la pause pouvait être en Jour et pas en Semaine jusqu'à la relecture suivante. */
    const pz = (j, i) => { try { if (!window.PS) return ""; const h = PS.hor(j) || HOR[W(j)]; if (PS.fixe(j) == null || !PS.regleJ(h, j)) return "";   /* 22/12 : aussi un jour de repos (h vide) */
      const R = R7[i].filter(x => !x.entier).map(x => [x.a, x.b]), p = PS.place(h, j, R, PS.score1h(h, R, j)); if (!p) return "";
      const a = Math.max(A, p[0]), b = Math.min(B, p[1]); if (b - a < 15) return "";
      const d0 = new Date(); d0.setHours(0, 0, 0, 0);   /* les jours à venir : la bande glisse au doigt (pause-souple.js) */
      return PS.morceaux(a, b, R).map(([u, v]) => `<div class="av-pz${j >= d0 ? " pz-gl" : ""}" data-p="${p[0]}" data-de="${u}" data-a-min="${v}" data-pfin="${+new Date(j.getFullYear(), j.getMonth(), j.getDate(), 0, v)}" aria-hidden="true" style="top:${pc(u)};height:${((v - u) / (B - A) * 100).toFixed(3)}%">${pzTexte(u, v)}</div>`).join(""); } catch (e) { return ""; } };
    return `<div class="av-z av-g${trois ? " av-g3" : ""}${entre}" data-av-z data-debut="${A}" data-fin="${B}"><em></em>${J.map((j, i) => `<button class="av-tj${memeJour(j, now) ? " auj" : ""}" data-av-j="${iso(j)}" aria-label="${memeJour(j, now) ? "Aujourd’hui, " : ""}${JOURS[W(j)]} ${j.getDate()} : ouvrir la journée">${memeJour(j, now) ? "auj" : COURT[W(j)].toLowerCase()}.<b>${j.getDate()}</b></button>`).join("")}<div class="av-hh">${H.map(m => `<i data-m="${m}" style="top:${pc(m)}">${m / 60}</i>`).join("")}</div>${J.map((j, i) => `<div class="av-col${HOR[W(j)] === null ? " ferme" : ""}${memeJour(j, now) ? " auj" : ""}" data-av-j="${iso(j)}">${traits}${pz(j, i)}${memeJour(j, now) && mn0 > A && mn0 < B ? `<s data-m="${mn0}" style="top:${pc(mn0)}"></s>` : ""}${R7[i].map(x => {
      const nom = String(qui(x.r)), N = noms(x.r, nom), quoi = x.r.cliente_id ? titreRdv(x.r) : "", deb = new Date(x.r.debut), cl = (x.r.cliente_id ? "" : /^Fermé/.test(x.r.titre || "") ? " bloc" : " bloc perso") + (x.r.statut === "fini" ? " fini" : x.r.statut === "absente" ? " abs" : "") + (x.n > 1 ? " etroit" : "") + (x.r.source === "en_ligne" ? " av-enl" : "");
      return `<button class="av-b${cl}" data-rdv="${esc(x.r.id)}" data-de="${Math.max(A, x.a)}" data-a-min="${Math.min(B, x.b)}"${x.entier ? " data-entier" : ""} aria-label="${esc(`${N.L}${x.r.source === "en_ligne" ? ", réservé en ligne" : ""}, ${hm(deb)} – ${hm(new Date(x.r.fin))}${quoi ? ", " + quoi : ""}`)}" style="top:${pc(x.a)};height:calc(${((Math.min(B, x.b) - Math.max(A, x.a)) / (B - A) * 100).toFixed(3)}% - 1px);left:calc(${(x.col / x.n * 100).toFixed(2)}% + 1px);width:calc(${(100 / x.n).toFixed(2)}% - 2px)">${x.entier ? "" : `<span class="av-h" data-f="${hL(new Date(x.r.fin), trois)}">${hL(deb, trois)}</span>`}<span class="av-n${x.r.cliente_id ? "" : " av-p"}" data-l="${esc(N.L)}" data-c="${esc(N.C)}" data-pr="${esc(N.P)}"><span class="av-nt">${esc(N.L)}</span></span>${quoi ? `<span class="av-p">${esc(pose(quoi))}</span>` : ""}${x.entier ? "" : `<span class="av-f" aria-hidden="true">${hL(new Date(x.r.fin), trois)}</span>`}</button>`; }).join("")}</div>`).join("")}</div>`;
  }

  /* ---------- le mois ---------- */
  const LU = {};   /* au-delà de 1 000 rendez-vous, le serveur ne rend pas tout : on lit le mois affiché */
  async function litMois(m) {
    const k = m.getTime(); if (LU[k] && Date.now() - LU[k].t < 60000) return;
    LU[k] = { t: Date.now(), l: LU[k] ? LU[k].l : null };
    try {
      const { data, error } = await sb.from("rendez_vous").select("id,cliente_id,debut,statut").gte("debut", m.toISOString()).lt("debut", new Date(m.getFullYear(), m.getMonth() + 1, 1).toISOString());
      if (error) throw error;
      LU[k].l = data || []; if (mode === "mois" && S.onglet === "ag") { if (G || finit) aRefaire = true; else rendu(); }
    } catch (e) { console.error(e); }
  }
  function leMois() {
    if (!moisVu) moisVu = new Date(S.jour.getFullYear(), S.jour.getMonth(), 1);
    return moisVu;
  }
  function calendrier() {
    const m = leMois(), tous = S.tous || [], trop = tous.length >= 1000;
    if (trop) litMois(m);
    const par = new Map(), N = {}, now = new Date();
    ((trop && LU[m.getTime()] && LU[m.getTime()].l) || tous).concat(S.rdv).forEach(r => par.set(r.id, r));
    par.forEach(r => { if (!r.cliente_id || r.statut === "annule") return; const d = new Date(r.debut); if (d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear()) N[d.getDate()] = (N[d.getDate()] || 0) + 1; });
    let h = ["L", "M", "M", "J", "V", "S", "D"].map(x => `<small>${x}</small>`).join("") + "<span></span>".repeat((m.getDay() + 6) % 7);
    const n = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    for (let i = 1; i <= n; i++) { const d = new Date(m.getFullYear(), m.getMonth(), i); h += `<button data-av-j="${iso(d)}"${memeJour(d, now) ? ' class="auj"' : ""}>${i}<i>${N[i] ? N[i] + " rdv" : ""}</i></button>`; }
    return `<div class="av-z av-m${entre}" data-av-z>${h}</div>`;
  }

  /* ---------- l'écran ---------- */
  const ag0 = VUES.ag;
  VUES.ag = () => {
    const h0 = ag0(), cle = S.jour.toDateString();
    if (cle !== jourVu) { jourVu = cle; moisVu = null; }   /* Aujourd'hui, ou une date choisie : le mois suit */
    const f = document.createElement("div"); f.innerHTML = h0;
    const t = f.querySelector(".tete"), h1 = t && t.querySelector("h1"); if (!h1) return h0;
    t.classList.add("av-tete");
    /* 30/11 (Marie : « ça sert vraiment qu'en haut il y ait écrit Novembre 2026 ? moi je pense que non ») : le petit mois au-dessus de la pilule
       redisait ce qui est écrit en grand juste dessous (NOVEMBRE entre les flèches) → enlevé, dans les 3 vues. */
    t.querySelector(":scope>div>small")?.remove();
    /* 30/11 (D167, Marie : « Je garde B ») : le titre dit la vue (Jour, Semaine ou Mois), dans une pilule blanche avec la flèche
       (avant : « Agenda » + la vue en tout petit dessous, personne ne comprenait qu'on pouvait changer). Maquette : site/idees/agenda-titre-3011.html (B). */
    /* 07/12 (Marie : « à côté de décembre, un rond avec trois traits, comme Google Agenda ») : plus de pilule « Jour ⌄ » */
    h1.classList.add("av-h1-vide"); h1.innerHTML = "";
    const ROND = `<button class="av-titre av-rond" data-av="menu" aria-haspopup="menu" aria-expanded="false" aria-label="Vue ${MODES.find(m => m[0] === mode)[1]}, changer de vue"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5h16M4 12h11M4 16.5h6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>`;
    /* 09/12 soir (Marie choisit A, maquette de la session Design « Traits Jour / Semaine / Mois ») : un rond de verre dans le groupe des ronds,
       à gauche du sablier, même taille que ses voisins ; son dessin montre la vue en cours (Jour, 3 jours, Semaine, Mois) */
    /* 11/12 (Marie : « met plutôt trois traits t'as raison. Comme Google agenda ») : le rond montre trois traits égaux (≡), plus le dessin de la vue ;
       les dessins des vues restent dans le menu qui s'ouvre */
    const TRAITS = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7.25h14M5 12h14M5 16.75h14"/></svg>`;
    const RV = `<button class="av-titre tv-rond" data-av="menu" aria-haspopup="menu" aria-expanded="false" aria-label="Vue ${MODES.find(m => m[0] === mode)[1]}, changer de vue">${TRAITS}</button>`;
    const ronds = t.querySelector(".v-ronds");
    const ns = f.querySelector(".nav-sem>span"); if (ns) { if (ronds) ronds.insertAdjacentHTML("afterbegin", RV); else ns.insertAdjacentHTML("afterend", ROND); ns.setAttribute("role", "button"); ns.setAttribute("aria-haspopup", "dialog"); ns.title = "Choisir un mois"; }   /* 28/11 : toucher = tous les mois */
    /* 30/11 (Marie : « en semaine c'est joli, il y a marqué décembre comme j'aime ; en mois et en jour, non ») :
       les 3 vues écrivent le mois pareil, en grand entre les flèches (comme le choix des mois), le détail en petit dessous. */
    const majM = d => MOIS[d.getMonth()].replace(/^./, c => c.toUpperCase()) + `<i class="av-an">${d.getFullYear()}</i><i class="av-chev" aria-hidden="true"></i>`;   /* 16/12 (D311) : l'année toujours, la flèche de la roue */
    const dates7 = L => { const F = plusJours(L, 6); return L.getMonth() === F.getMonth() ? `${L.getDate()} – ${F.getDate()} ${MOISC[F.getMonth()]}` : `${L.getDate()} ${MOISC[L.getMonth()]} – ${F.getDate()} ${MOISC[F.getMonth()]}`; };
    if (mode === "jour") {   /* le mois du jour choisi (lundi 30 novembre = NOVEMBRE), la semaine de la bande dessous */
      const nj = f.querySelector(".nav-sem"), sp = nj && nj.querySelector("span");
      if (sp) { const fe = sp.querySelector(".v-ferme"); nj.classList.add("av-ng"); sp.innerHTML = `<b>${majM(S.jour)}</b><small>${dates7(S.lundi)}${fe ? fe.outerHTML : ""}</small>`; }
    }
    const pap = f.querySelector(".pap"); if (mode === "jour" || !pap) return f.innerHTML;
    f.querySelector(".semaine")?.classList.add("av-cache");
    f.querySelector(".nav-sem .v-ferme")?.remove();   /* en semaine et en mois, ça ne parle pas d'un seul jour */
    const k = [...f.querySelectorAll(".k")].find(x => /rendez-vous/.test(x.textContent)), nav = f.querySelector(".nav-sem");
    if (mode === "3j") {
      const L = S.jour, F = plusJours(L, 2), fin = plusJours(L, 3);
      const n = [...new Map((S.tous || []).concat(S.rdv).map(r => [r.id, r])).values()].filter(r => r.cliente_id && r.statut !== "annule" && new Date(r.debut) >= L && new Date(r.debut) < fin).length;
      if (k) k.textContent = n ? `${n} rendez-vous sur 3 jours` : "Aucun rendez-vous sur ces 3 jours";
      if (nav) {
        nav.classList.add("av-ng"); nav.querySelector("span").innerHTML = `<b>${majM(L)}</b><small>${L.getMonth() === F.getMonth() ? `${L.getDate()} – ${F.getDate()} ${MOISC[F.getMonth()]}` : `${L.getDate()} ${MOISC[L.getMonth()]} – ${F.getDate()} ${MOISC[F.getMonth()]}`}</small>`;
        nav.querySelectorAll(":scope>button:not(.av-rond)").forEach((b, i) => { b.removeAttribute("data-a"); b.dataset.avMois = i ? 1 : -1; b.setAttribute("aria-label", i ? "3 jours d’après" : "3 jours d’avant"); });
      }
      pap.outerHTML = grille();
    } else if (mode === "semaine") {
      const fin = plusJours(S.lundi, 7), n = S.rdv.filter(r => r.cliente_id && r.statut !== "annule" && new Date(r.debut) >= S.lundi && new Date(r.debut) < fin).length;
      /* 27/11 (Marie : « j'avais pas capté que c'est la semaine de décembre », « il faut écrire le mois en grand, pas ma semaine ») :
         le mois de la semaine (celui du jeudi : 30 nov. → 6 déc. = décembre) écrit en grand entre les flèches, les dates dessous. */
      const L = S.lundi, F = plusJours(L, 6), J = plusJours(L, 3);
      const dates = L.getMonth() === F.getMonth() ? `${L.getDate()} – ${F.getDate()} ${MOISC[F.getMonth()]}` : `${L.getDate()} ${MOISC[L.getMonth()]} – ${F.getDate()} ${MOISC[F.getMonth()]}`;
      if (k) k.textContent = n ? `${n} rendez-vous cette semaine` : "Aucun rendez-vous cette semaine";
      if (nav) { nav.classList.add("av-ng"); nav.querySelector("span").innerHTML = `<b>${majM(J)}</b><small>${dates}</small>`; }
      pap.outerHTML = grille();
    } else {
      pap.outerHTML = calendrier();
      const m = leMois();
      if (k) k.textContent = "Touche un jour pour l’ouvrir";
      if (nav) {
        nav.classList.add("av-ng"); nav.querySelector("span").innerHTML = `<b>${majM(m)}</b><small>${m.getFullYear()}</small>`;   /* 30/11 : comme la semaine */
        nav.querySelectorAll(":scope>button:not(.av-rond)").forEach((b, i) => { b.removeAttribute("data-a"); b.dataset.avMois = i ? 1 : -1; b.setAttribute("aria-label", i ? "Mois d’après" : "Mois d’avant"); });
      }
    }
    entre = "";
    return f.innerHTML;
  };

  /* Chaque minute reçoit au moins ce qu'il faut à ses rendez-vous pour leurs lignes ; le reste de la place se partage entre toutes.
     L'échelle est la même dans les 7 colonnes : deux rendez-vous à la même heure restent face à face. */
  /* au dixième de point : scrollWidth arrondit, et « 10:00 » finissait en « 10:… » */
  const mesure = document.createRange();
  const vu = { semaine: 0, haut: 0 };
  document.addEventListener("scroll", e => {
    const z = e.target;
    if (z.classList && z.classList.contains("av-g")) { vu.semaine = +S.lundi; vu.haut = z.scrollTop; }
  }, true);
  /* 18/12 : la bande de la pause dit ce qui tient : « Pause » + ses heures, sinon ses heures seules, sinon « Pause » seul */
  function ajustePz(z) {
    z.querySelectorAll(".av-pz:not(.pz-tenu)").forEach(c => {
      const n = c.querySelector(".pz-n"), h = c.querySelector(".pz-h"); if (!n || !h) return;
      const haut = c.getBoundingClientRect().height + .5, besoin = () => [n, h].reduce((s, t) => s + (t.classList.contains("pz-cache") ? 0 : t.getBoundingClientRect().height), 0) + (n.classList.contains("pz-cache") || h.classList.contains("pz-cache") ? 0 : 1);
      n.classList.remove("pz-cache"); h.classList.remove("pz-cache");
      if (besoin() <= haut) return;
      n.classList.add("pz-cache"); if (besoin() <= haut) return;
      n.classList.remove("pz-cache"); h.classList.add("pz-cache");
    });
  }
  window.__pzAjuste = ajustePz;
  function repartit(z, dispo) {
    const cases = [...z.querySelectorAll(".av-b")], cle = [dispo, z.clientWidth].join();
    if (z.dataset.cale === cle) return;
    z.dataset.cale = cle;
    const A = +z.dataset.debut, B = +z.dataset.fin, n = B - A, AUTOUR = 51;   /* les dates (44) + le bas (5) + les bords (2) */
    const lg = cases.length ? parseFloat(getComputedStyle(cases[0]).lineHeight) : 10, faut = new Array(n).fill(11 / 60);   /* 11 par heure : le chiffre de l'heure se lit */
    /* 15/12 (Marie : « un écart énorme entre midi et 13 h », version A du 28/11, enfin codée) : toutes les heures ont la même hauteur.
       Avant, un rendez-vous court étirait son heure pour y écrire heure + prénom + pose : des trous, des heures écrasées.
       Maintenant la semaine tient dans l'écran et une case courte dit ce qui tient (voir plus bas). */
    const mini = faut.reduce((s, v) => s + v, 0), place = Math.max(dispo - AUTOUR, mini), total = c => faut.reduce((s, v) => s + Math.max(v, c), 0);
    let bas = 0, haut = place / n;
    for (let i = 0; i < 24; i++) { const c = (bas + haut) / 2; if (total(c) > place) haut = c; else bas = c; }
    const Y = [0]; faut.forEach(v => Y.push(Y[Y.length - 1] + Math.max(v, bas)));
    const y = m => Y[Math.max(0, Math.min(n, Math.round(m) - A))];
    /* l'écran Agenda ne descend pas : si la semaine est trop pleine, c'est la grille qui défile, sous ses dates */
    const deborde = mini > dispo - AUTOUR + .5;
    z.style.height = dispo + "px";
    z.classList.toggle("defile", deborde); z.dataset.deborde = deborde ? 1 : ""; z.style.paddingBottom = "";
    z.style.gridTemplateRows = deborde ? `44px ${Math.ceil(place)}px` : "";
    z.querySelectorAll("[data-m]").forEach(t => { t.style.top = y(+t.dataset.m) + "px"; });
    z.querySelectorAll(".av-pz").forEach(c => { const a = y(+c.dataset.de); c.style.top = a + "px"; c.style.height = Math.max(0, y(+c.dataset.aMin) - a) + "px"; });   /* 15/12 : la pause suit les heures */
    /* 17/12 (Marie : « le rendez-vous de Carla et celui de Lovely, le 21 décembre, ils se superposent ») : une case courte (15 min) avait
       sa hauteur minimum (12 px) et passait sous la cliente suivante, collée juste après. Maintenant une case s'arrête toujours là où
       commence le rendez-vous suivant, dans sa colonne (comme la vue Jour). « Fermé » et les journées entières restent au fond, pas touchés. */
    const fond0 = c => c.hasAttribute("data-entier") || (c.classList.contains("bloc") && !c.classList.contains("perso"));
    const bord = new Map(cases.map(c => { const r = c.getBoundingClientRect(); return [c, [r.left, r.right]]; }));
    const suivant = c => { const de = +c.dataset.de, [g, d] = bord.get(c); let s = Infinity;
      cases.forEach(o => { if (o === c || o.parentNode !== c.parentNode || fond0(o)) return; const [g2, d2] = bord.get(o), m = +o.dataset.de;
        if (m > de && m < s && g2 < d - 1 && d2 > g + 1) s = m; });
      return s; };
    /* 26/12 : la prestation a la même taille dans toutes les cases de la grille : la plus grande où ses mots tiennent en entier dans la colonne (11 points, jusqu'à 9 : « américaine ») */
    const g3 = z.classList.contains("av-g3"), etroite = innerWidth < 351, normale = cases.find(c => c.querySelector(".av-p:not(.av-n)") && !c.classList.contains("etroit"));
    const TP = (() => { if (!normale) return 9; const q = normale.querySelector(".av-p:not(.av-n)"), l = normale.clientWidth - 5, x = (repartit.cv = repartit.cv || document.createElement("canvas").getContext("2d")), mots = new Set();
      cases.forEach(c => { const u = c.querySelector(".av-p:not(.av-n)"); if (u) (u.dataset.t || u.textContent).split(/\s+|(?<=-)/).forEach(m => mots.add(m)); }); void q;
      for (const s of etroite ? [9.5, 9, 8.5] : [11, 10.5, 10, 9.5]) { x.font = "400 " + s + "px Jost,sans-serif"; if ([...mots].every(m => x.measureText(m).width - m.length * .15 <= l)) return s; } return etroite ? 8.5 : 9; })();
    cases.forEach(c => {
      const a = y(+c.dataset.de); let h = y(+c.dataset.aMin) - a - 1;
      const s = fond0(c) ? Infinity : suivant(c); let serre = false;
      if (s < Infinity) { const libre = Math.max(2, y(s) - a - 1); serre = libre < 12; h = Math.min(h, libre); c.style.minHeight = Math.min(12, libre) + "px"; } else c.style.minHeight = "";
      c.style.top = a + "px"; c.style.height = h + "px";
      /* la case dit ce qui tient, jamais une ligne coupée en deux : on mesure pour de vrai (chaque ligne a sa taille d'écriture).
         D'abord la pose saute, puis l'heure : il reste toujours le prénom (le détail s'ouvre en touchant la case). */
      const hr = c.querySelector(".av-h"), nm = c.querySelector(".av-n"), nt = nm && nm.querySelector(".av-nt"), p = c.querySelector(".av-p:not(.av-n)");
      [hr, nm, p].forEach(t => { if (t) { t.style.display = ""; t.style.removeProperty("font-size"); } }); c.classList.remove("av-une", "av-bas", "av-seul", "av-serre", "av-ligne");
      if (p) { p.style.removeProperty("line-height"); p.style.removeProperty("overflow"); p.textContent = p.dataset.t || (p.dataset.t = p.textContent); p.style.maxHeight = ""; p.style.whiteSpace = "nowrap"; }
      const fond = c.getBoundingClientRect().bottom - (parseFloat(getComputedStyle(c).paddingBottom) || 0) + .5;
      const tient = () => [...c.children].every(t => t.style.display === "none" || t.getBoundingClientRect().bottom <= fond);
      /* 18/12 (Marie : « j'arrive pas à avoir son prénom et son nom quand je suis dans Semaine et dans 3 jours ») : avant, la case gardait
         toujours « Carla R. » sur une ligne, coupé par « … » dès que la colonne était étroite (« C… »), et l'heure était écrasée (« 09:( »).
         Maintenant on essaie, de la plus complète à la plus courte : heure + nom entier + pose, heure + nom entier (sur 2 lignes s'il le faut :
         « Carla » puis « Ross »), heure + « Carla R. », heure + « Carla », puis sans l'heure. Une ligne trop large n'est pas
         prise : l'écriture garde toujours sa taille (toutes les cases pareilles) ; le nom passe en premier, puis l'heure, puis la pose. */
      const large = (t, k) => { if (!t || t.style.display === "none") return true; mesure.selectNodeContents(k || t); return mesure.getBoundingClientRect().width <= t.getBoundingClientRect().width - .1; };   /* 25/12 : + .3 laissait couper la dernière lettre */
      const N = nt && nm.dataset.l ? { L: nm.dataset.l, C: nm.dataset.c || nm.dataset.l, P: nm.dataset.pr || nm.dataset.l } : null;
      /* 20/12 (Marie : « sur mon planning, elle y est et j'ai pas l'heure », Marie-Jeanne en Semaine) : un prénom trop large pour la colonne
         ne fait plus partir l'heure ; il passe sur 2 lignes, coupé au trait d'union (« Marie- » puis « Jeanne »), sinon au milieu (« Car » puis « la ») */
      const coupe2 = P => { const t = P.indexOf("-") + 1; if (t > 1 && t < P.length) return [P.slice(0, t), P.slice(t)]; const m = Math.ceil(P.length / 2); return P.length > 3 ? [P.slice(0, m), P.slice(m)] : null; };
      const ecrit = k => { if (!N) return; const i = N.L.indexOf(" "), P2 = k === "P2" && coupe2(N.P);
        nt.innerHTML = k === "L2" ? esc(N.L.slice(0, i)) + "<br>" + esc(N.L.slice(i + 1)) : P2 ? esc(P2[0]) + "<br>" + esc(P2[1]) : esc(N[k === "P2" ? "P" : k]); };
      /* 20/12 (Marie : « j'ai une cliente à 10h30, mais je sais pas quand est-ce que se finit ma cliente ») : comme la Pause, la case essaie
         d'abord « 10:30 – 12:00 » (sur 1 ligne, puis sur 2 : « 10:30 – » / « 12:00 »), puis seulement « 10:30 » si la place manque. */
      const d0 = hr ? (hr.dataset.d || (hr.dataset.d = hr.textContent)) : "", f0 = hr && hr.dataset.f;
      const heure = F => { if (hr) hr.innerHTML = F === "F" && f0 ? esc(d0 + " – " + f0) : F === "F2" && f0 ? esc(d0 + " –") + "<br>" + esc(f0) : F === "F3" && f0 ? esc(d0) + "<br>" + esc("– " + f0) : esc(d0); };
      heure(""); c.classList.remove("av-fin");
      const rang = v => v.includes("F") ? 0 : v.includes("B") ? 1 : v.some(x => /^F/.test(x)) ? 2 : 3;
      let pris = !N, ecrite = false;
      /* 26/12 (Marie) : une cliente = sa prestation se lit d'abord. On essaie, prestation entière puis raccourcie : heure + fin + nom, heure + nom, puis (case basse) lignes serrées, puis le nom et la prestation
         sans l'heure (elle se lit à gauche, dans la grille). Rien de tout ça ne tient (15 ou 20 min) : comme avant, son prénom. */
      if (N && p && hr) {
        const S1 = courtes(p.dataset.t), noms = [...new Set(["L", "C", "P"].map(k => N[k]))].map(t => ["L", "C", "P"].find(k => N[k] === t)), T = [], mini9 = etroite ? 8.5 : 9;
        const tetes = g3 ? [["h", "F"], ["h", ""], ["u", ""]] : [["h", "B"], ["h", ""]];
        for (const w of [0, 1]) for (const t of S1.slice(0, w ? S1.length : 1)) { tetes.forEach(([q, f]) => noms.forEach(k => T.push([q, f, k, t, 0]))); [["h", ""], ...(g3 ? [["u", ""]] : [])].forEach(([q, f]) => noms.forEach(k => T.push([q, f, k, t, 1]))); if (!g3 || w) noms.forEach(k => T.push(["", "", k, t, 0], ["", "", k, t, 1])); if (g3) noms.forEach(k => T.push(["l", "", k, t, 1])); }
        S1.forEach(t => T.push(["h", "", "P", t, 1, 1], ["", "", "P", t, 1, 1]));   /* tout petit iPhone : un prénom trop large finit par « … », sa prestation reste */
        const pose1 = ([q, f, k, t, s]) => { hr.style.display = q === "h" || q === "u" ? "" : "none"; c.classList.toggle("av-une", q === "u"); c.classList.toggle("av-ligne", q === "l"); c.classList.toggle("av-fin", f === "B"); c.classList.toggle("av-serre", !!s); ecrit(k); heure(f === "F" ? "F" : "");
          p.textContent = t; p.style.display = ""; p.style.maxHeight = ""; p.style.whiteSpace = "normal"; p.style.setProperty("overflow", "visible", "important"); p.style.setProperty("font-size", (s ? Math.min(TP, g3 && !etroite ? 9.5 : mini9) : TP) + "px", "important"); p.style.setProperty("line-height", s ? "1" : "1.06", "important"); };
        const va = v => { pose1(v); return (hr.style.display === "none" || large(hr)) && (v[5] ? nm.getBoundingClientRect().width > 22 : v[0] === "l" || large(nm, nt)) && nm.getBoundingClientRect().width > 8 && p.scrollWidth <= p.clientWidth + .5 && tient() && p.getBoundingClientRect().bottom <= fond - .5; };
        const M = repartit.vu = repartit.vu || new Map(), cle3 = [z.clientWidth, g3, h.toFixed(1), innerHeight > 770, TP, c.className.replace(/ (av-suit|eg-\w+|cp-\w+)/g, ""), d0, f0, N.L, p.dataset.t, document.fonts ? document.fonts.status : ""].join("|"), i0 = M.get(cle3);
        let i = i0 == null ? T.findIndex(va) : i0; if (i0 >= 0) pose1(T[i]); if (i0 == null) { if (M.size > 900) M.clear(); M.set(cle3, i); }
        if (i >= 0) pris = ecrite = true;
        else { [p, hr].forEach(x => { x.style.display = ""; }); c.classList.remove("av-une", "av-fin", "av-serre", "av-ligne"); ["font-size", "line-height", "overflow"].forEach(q => p.style.removeProperty(q)); p.textContent = p.dataset.t; p.style.whiteSpace = "nowrap"; heure(""); ecrit("L"); }
      }
      if (N && !ecrite) {
        const i2 = N.L.indexOf(" ") > 0, c2 = !!coupe2(N.P), V = [["h", "L", "p"], ["h", "L2", "p"], ["h", "L"], ["h", "L2"], ["h", "C"], ["h", "P"], ["h", "P2"], ["u", "L"], ["u", "C"], ["u", "P"], ["L"], ["L2"], ["C"], ["P"]]
          .filter(v => (i2 || !v.includes("L2")) && (c2 || !v.includes("P2")) && (!!hr || !(v.includes("h") || v.includes("u"))) && (!!p || !v.includes("p")))
          .flatMap(v => v.includes("h") && f0 ? [[...v, "F"], [...v, "B"], [...v, "F2"], [...v, "F3"], v] : [v])
          .sort((x, y) => rang(x) - rang(y));   /* l'heure de fin passe avant la pose et le nom entier */
        /* 25/12 (D531) : « Pause déjeuner » : si tout ne tient pas, « Pause » et son heure de fin plutôt que le nom entier sans elle */
        if (!p && f0 && /^pause\s/i.test(N.L)) { N.P = N.L.split(/\s/)[0]; const k = V.findIndex(v => !v.includes("B") && !v.some(x => /^F/.test(x))); V.splice(k < 0 ? V.length : k, 0, ["h", "P", "B"]); }
        /* 25/12 (D531, Marie : « on voit pas les prestations ») : en Semaine, « Chloé F. » sur une ligne, sa prestation dessous, puis l'heure de fin,
           passe avant le nom entier sur deux lignes (le nom entier : en touchant la case). Pas la place (case courte) : comme avant. */
        if (p && f0 && !z.classList.contains("av-g3")) V.unshift(["h", "L", "p", "B"], ["h", "C", "p", "B"], ["h", "P", "p", "B"]);
        const vus = new Set();
        for (const v of V) {
          const k = v.find(x => !["h", "p", "u", "F", "F2", "F3", "B"].includes(x)), cle2 = v.filter(x => x !== k).join() + "|" + (k === "L2" || k === "P2" || k === "P" && v.includes("u") ? k : N[k]); if (vus.has(cle2)) continue; vus.add(cle2);   /* « Carla » = « Carla » : pas deux fois le même essai */
          if (hr) hr.style.display = v.includes("h") || v.includes("u") ? "" : "none"; c.classList.toggle("av-une", v.includes("u"));   /* « u » : l'heure et le nom sur la même ligne */
          if (p) p.style.display = v.includes("p") ? "" : "none";
          ecrit(k); heure(v.find(x => /^F/.test(x)) || ""); c.classList.toggle("av-fin", v.includes("B"));
          if (large(hr) && (large(nm, nt) || v.includes("u") && k === "P" && nm.getBoundingClientRect().width > 22) && tient() && (!v.includes("u") || nm.getBoundingClientRect().width > 8)) { pris = true; break; }   /* 20/12 (Marie-Jeanne) : sur une ligne, l'heure avant un prénom entier : « 14:00 Marie-J… » */   /* « u » : le prénom doit vraiment avoir sa place à côté de l'heure */
        }
        /* 20/12 (Marie-Jeanne) : le prénom ne tient pas en largeur, même coupé : l'heure reste quand même, le prénom finit par « … »
           (« Anne- » / « Charlo… », ou « Marie… » dans une case de 2 lignes) ; le prénom entier : en touchant la case */
        if (!pris && hr) {
          for (const v of [["P2", "B"], ["P2"], ["P", "B"], ["P"]]) { if (v[0] === "P2" && !c2) continue;
            hr.style.display = ""; if (p) p.style.display = "none"; c.classList.remove("av-une");
            ecrit(v[0]); heure(""); c.classList.toggle("av-fin", v.includes("B"));
            if (large(hr) && tient() && nm.getBoundingClientRect().width > 8) { pris = true; break; } }
          if (!pris) c.classList.remove("av-fin");
        }
        if (!pris) {   /* rien ne tient en hauteur (case très basse) : une seule ligne, le nom le plus complet qui tient en largeur ;
                          trop étroit même pour le prénom : s'il y a 2 lignes, il est coupé en deux moitiés égales (« Car » puis « la »,
                          « Cam » puis « ille », comme l'iPhone qui passe à la ligne au milieu d'un mot), sinon « … » */
          if (p) p.style.display = "none"; heure(""); c.classList.remove("av-fin");
          /* 20/12 (Marie) : même dans une case très basse, l'heure passe devant le prénom sur la même ligne (« 10:00 Audrey ») si la largeur le permet */
          const une = !!hr && (c.classList.add("av-une", "av-bas"), hr.style.display = "", (["L", "C", "P"].some(k => { ecrit(k); return large(hr) && large(nm, nt) && nm.getBoundingClientRect().width > 8; })
            || (ecrit("P"), large(hr) && nm.getBoundingClientRect().width > 22)));   /* 20/12 (Marie-Jeanne) : un prénom trop long garde l'heure devant lui, « 14:00 Marie-J… » */
          if (!une) { c.classList.remove("av-une", "av-bas"); if (hr) hr.style.display = "none"; }
          if (!une && !["L", "C", "P"].some(k => { ecrit(k); return large(nm, nt); })) {
            ecrit("P");
            const ln = parseFloat(getComputedStyle(nm).lineHeight) || lg, lignes = Math.floor((fond - nm.getBoundingClientRect().top) / ln + .01);
            const P2 = coupe2(N.P);
            if (lignes >= 2 && P2) { ecrit("P2"); if (!large(nm, nt)) ecrit("P"); }   /* même la moitié dépasse : « … » */
          }
        }
      } else {   /* pas de nom (case sans cliente ni titre) : comme avant */
        if (p && !tient()) p.style.display = "none";
        if (hr && nm && !tient()) hr.style.display = "none";
      }
      if (serre && nm && !tient() && !c.classList.contains("av-bas")) nm.style.display = "none";   /* 20/12 : une case « heure + prénom » sur une ligne, centrée, reste lisible : on ne cache plus le prénom (avant : « 10:00 » tout seul) */
      /* (règle d'avant, gardée pour les autres cases) raccourcie par la suivante et trop fine pour le prénom entier : la couleur seule (jamais un prénom coupé en deux) */
      /* 24/12 (Marie : « les trucs coupés, c'est pas normal ») : un rendez-vous de 15 ou 20 min : son prénom au milieu de la case, plus rien de mangé en bas */
      if (nm && hr && !ecrite && hr.style.display === "none" && c.getBoundingClientRect().height < 18) c.classList.add("av-seul");
      if (p && !ecrite && p.style.display !== "none") {   /* de la place en plus : la pose peut aller à la ligne (sans pousser l'heure de fin hors de la case) */
        const fin = c.classList.contains("av-fin") ? c.querySelector(".av-f").getBoundingClientRect().height : 0;
        const lp = parseFloat(getComputedStyle(p).lineHeight) || lg, lignes = Math.max(1, Math.floor((fond - fin - p.getBoundingClientRect().top) / lp + .01));
        p.style.maxHeight = lignes * lp + "px"; p.style.whiteSpace = lignes > 1 ? "normal" : "nowrap";
        /* 24/12 : une pose trop large garde ses mots entiers : « Semi » et pas « Semi-re… », « Pose » et pas « Pose a… » */
        const trop = () => p.scrollWidth > p.clientWidth || p.scrollHeight > p.clientHeight + 1;
        if (trop()) { const M = p.dataset.t.split(/(?=[\s-])/); while (M.length > 1) { M.pop(); if (/^[\s-]*(de|du|des|et|avec|au|à|en|par|sans|\+|&|-)?$/i.test(M[M.length - 1])) continue; p.textContent = M.join("").trim(); if (!trop()) break; } if (trop()) p.textContent = p.dataset.t; }
      }
      /* 18/12 : plus de rapetissement (egal-planning.js écrit la taille avec !important : il ne marchait déjà plus) ; un mot trop large finit par « … » */
    });
    cases.forEach(c => c.classList.toggle("av-suit", !fond0(c) && cases.some(o => { if (o === c || o.parentNode !== c.parentNode || o.classList.contains("bloc") || o.dataset.de !== c.dataset.aMin) return false;
      const [g, d] = bord.get(c), [g2, d2] = bord.get(o); return g2 < d - 1 && d2 > g + 1; })));
    ajustePz(z);
    if (deborde && vu.semaine === +S.lundi) z.scrollTop = vu.haut;   /* l'écran se redessine : elle reste où elle était */
  }
  /* 25/12 (contrôle de l'appli, petit iPhone) : « Partager mes dispos », le « + » et la flèche du retour flottent sur la fin de journée du vendredi et du samedi,
     et rien ne défilait : Louise et Nina (17 h 15) ne pouvaient plus être touchées. Le dessin ne change pas ; seulement quand un rond cache un rendez-vous,
     la grille monte sous le doigt, juste assez pour que la dernière heure passe au-dessus des ronds. Places fixes (offset…) : un rond grossit sous le doigt. */
  let hautZ = 0, voisinX = 0;
  function sousRonds(z, jour = S.jour) {
    if (!z.hasAttribute("data-debut") || z.dataset.deborde) return;
    const h = z.offsetHeight, dans = (e, d) => e[d] - (e.offsetParent === z ? 0 : z[d]) /* sa place dans la grille */, x0 = z.classList.contains("av-voisin") ? voisinX : z.offsetLeft, ronds = [...E.children].filter(b => b.matches(".v-fab:not(.v-fab-cl),.md-bas") && b.offsetWidth).map(b => ({ plus: b.matches(".v-fab"), g: b.offsetLeft - x0, d: b.offsetLeft - x0 + b.offsetWidth, h: b.offsetTop - hautZ, b: b.offsetTop - hautZ + b.offsetHeight }));
    /* la flèche se pose 58 plus haut que le « + », dès que ce n'est pas aujourd'hui ; elle arrive et repart en glissant : on lit le jour, pas elle (sinon la grille sauterait) */
    if (!memeJour(new Date(jour), new Date())) ronds.filter(r => r.plus).forEach(r => ronds.push({ ...r, h: r.h - 58, b: r.b - 58 }));
    const cache = ronds.length && [...z.querySelectorAll(".av-b")].some(c => { if (c.hasAttribute("data-entier") || c.classList.contains("bloc") && !c.classList.contains("perso")) return false;
      const k = c.offsetParent, g = dans(k, "offsetLeft") + c.offsetLeft, t = dans(k, "offsetTop") + c.offsetTop; return ronds.some(r => g < r.d - 3 && g + c.offsetWidth > r.g + 3 && t < r.b - 3 && t + c.offsetHeight > r.h + 3); });
    const plus = cache ? Math.max(0, Math.round(h - Math.min(...ronds.map(r => r.h)) + 8)) : 0;
    if ((z.dataset.plus || "") === (plus ? h + "+" + plus : "") && z.classList.contains("defile") === !!plus) return;
    z.dataset.plus = plus ? h + "+" + plus : "";
    if (!plus) { z.classList.remove("defile"); z.style.gridTemplateRows = z.style.paddingBottom = ""; return; }
    const col = z.querySelector(".av-col");
    if (!z.classList.contains("defile")) { const t = dans(col, "offsetTop"), l = col.offsetHeight; z.dataset.ligne = t + "," + l; }   /* les heures gardent exactement leur hauteur */
    const [t, l] = z.dataset.ligne.split(",").map(Number);
    z.classList.add("defile"); z.style.setProperty("grid-template-rows", `${t}px ${l}px`, "important"); z.style.setProperty("padding-bottom", h - t - l + plus + "px", "important");
    if (vu.semaine === +S.lundi && !z.classList.contains("av-voisin")) z.scrollTop = vu.haut;
  }
  if (document.fonts) document.fonts.addEventListener("loadingdone", () => { E.querySelectorAll("[data-cale]").forEach(z => z.removeAttribute("data-cale")); cale(); });

  /* la zone prend la place qui reste au-dessus de la barre du bas */
  function cale() {
    const z = E.querySelector(".vue.on [data-av-z]"); if (!z) return;
    const e = E.getBoundingClientRect(), ech = e.width / E.offsetWidth || 1, o = E.querySelector(".ong"), ro = o && o.getBoundingClientRect();
    let haut = 0; for (let x = z; x && x !== E; x = x.offsetParent) haut += x.offsetTop;   /* sans l'animation d'arrivée */
    /* 22/12 (Marie : « quand j'appuie plusieurs fois sur Planning, les prénoms grandissent, rétrécissent, changent ») : la barre du bas grossit sous le doigt
       (barre-liquide.js, 4,5 %) et on la mesurait en plein mouvement : la grille gagnait ou perdait quelques points, et les noms changeaient de forme.
       On prend sa place fixe (offsetTop), qui ne bouge pas quand elle grossit. */
    const bas = ro && ro.height ? (o.offsetParent === E ? o.offsetTop : (ro.top - e.top) / ech) : E.offsetHeight, dispo = window.__peDispo && window.__peDispo(haut) || Math.max(180, Math.round(bas - haut - 12)), v = dispo + "px";
    if (z.hasAttribute("data-debut")) { repartit(z, dispo); hautZ = haut; voisinX = z.offsetLeft; sousRonds(z); return; }
    if (z.style.height !== v) z.style.height = v;
  }
  /* le rond A : même taille que ses voisins ; le mois rétrécit un peu s'il manque de place (Septembre sur petit iPhone). Une fois par dessin. */
  function ajusteRond() {
    /* toujours le premier du groupe (à gauche du sablier, que d'autres modules ajoutent après le dessin) */
    E.querySelectorAll('.vue[data-p="ag"] .v-ronds>.tv-rond').forEach(x => { if (x.parentElement.firstElementChild !== x) { x.parentElement.prepend(x); x.removeAttribute("data-tv-ok"); } });
    const b = E.querySelector('.vue.on[data-p="ag"] .tv-rond:not([data-tv-ok])'); if (!b) return;
    b.setAttribute("data-tv-ok", "");
    const v = b.closest(".vue"), voisin = [...v.querySelectorAll(".v-ronds>button:not([data-av])")].find(x => getComputedStyle(x).display !== "none"), tl = voisin && voisin.offsetWidth;
    if (tl) { b.style.setProperty("width", tl + "px", "important"); b.style.setProperty("height", tl + "px", "important"); }
    const titre = v.querySelector(".nav-sem>span b"); if (!titre || !titre.offsetParent) return;
    titre.style.removeProperty("font-size");
    /* 16/12 : les ronds sont maintenant AU-DESSUS du mois (titre aligné avec Clientèle…) : la borne = le bord droit de la ligne du mois, moins ce qui est visible après lui */
    const ligne = titre.closest(".nav-sem"), rb = b.getBoundingClientRect(), rt = titre.getBoundingClientRect();
    let borne = rb.bottom <= rt.top + 4 ? ligne.getBoundingClientRect().right - 10 : rb.left - 10;
    if (rb.bottom <= rt.top + 4) [...ligne.children].filter(x => x !== titre.parentElement && x.offsetParent && x.getBoundingClientRect().left > rt.left).forEach(x => { borne = Math.min(borne, x.getBoundingClientRect().left - 10); });
    let fs = parseFloat(getComputedStyle(titre).fontSize), n = 0;
    while (titre.getBoundingClientRect().right > borne && fs > 19 && n++ < 24) { fs -= 1; titre.style.setProperty("font-size", fs + "px", "important"); }
  }
  new MutationObserver(() => {
    cale(); ajusteRond();
    if (E.querySelector(".av-menu") && (S.onglet !== "ag" || E.classList.contains("fe"))) menu(false);
  }).observe(E, { childList: true, subtree: true });
  window.__agCale = cale;   /* vitre-bas.js : une fois les ronds posés */
  addEventListener("resize", () => { menu(false); cale(); E.querySelectorAll("[data-tv-ok]").forEach(x => x.removeAttribute("data-tv-ok")); ajusteRond(); });

  function menu(on) {
    E.querySelector(".av-menu")?.remove();
    const b = E.querySelector(".vue.on .av-titre"); if (!b) return;
    b.setAttribute("aria-expanded", !!on); if (!on) return;
    const r = b.getBoundingClientRect(), e = E.getBoundingClientRect(), ech = e.width / E.offsetWidth || 1;
    if (b.classList.contains("tv-rond")) {   /* A : le menu sort du rond, aligné sous lui par la droite ; coche devant, dessin de la vue derrière */
      const W = 224, bx = (r.left - e.left) / ech, bw = r.width / ech, left = Math.max(12, Math.min(bx + bw - W + 8, E.offsetWidth - W - 12));
      const coche = `<i class="tv-c" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>`;
      return E.insertAdjacentHTML("beforeend", `<div class="av-menu tv-menu" role="menu" style="left:${left}px;top:${(r.bottom - e.top) / ech + 8}px;transform-origin:${bx + bw / 2 - left}px -8px"><small>Afficher</small>${MODES.map(([k, t]) => `<button data-av="${k}" class="${mode === k ? "on" : ""}" role="menuitemradio" aria-checked="${mode === k}">${coche}<em class="tv-t">${t}</em><i class="tv-i" aria-hidden="true">${icone(k, 20)}</i></button>`).join("")}</div>`);
    }
    E.insertAdjacentHTML("beforeend", `<div class="av-menu" role="menu" style="left:${Math.max(12, Math.min((r.left - e.left) / ech, E.offsetWidth - 232))}px;top:${(r.bottom - e.top) / ech + 2}px"><small>Afficher</small>${MODES.map(([k, t]) => `<button data-av="${k}" class="${mode === k ? "on" : ""}" role="menuitemradio" aria-checked="${mode === k}">${t}<span>${mode === k ? "✓" : ""}</span></button>`).join("")}</div>`);
  }
  /* 20/12 (Marie : « quand je suis sur planning semaine et que je passe à 3j, que ça se mette sur le lundi mardi mercredi ») :
     de Semaine à 3 jours (roue, menu ou pincer), les 3 jours commencent au lundi de la semaine qu'elle regardait. */
  const passe = m => { if (mode === "semaine" && m === "3j" && S.lundi && !(window.__peBorne && window.__peBorne("jour"))) /* 24/12 : quand elle écrit, on ouvre les jours sous ses doigts */ S.jour = new Date(S.lundi); mode = m; try { localStorage.setItem(CLE, m); } catch (e) {} };

  /* une autre semaine, une autre date : si le réseau manque, on reste où on était */
  async function va(jour, apres) {
    if (occupe) return;
    occupe = true;
    const avant = { jour: S.jour, lundi: S.lundi, mode }, lundi = lundiDe(jour);
    S.jour = jour; S.lundi = lundi;
    try { if (+lundi !== +avant.lundi) await chargeSemaine(); if (apres) apres(); }
    catch (e) { console.error(e); S.jour = avant.jour; S.lundi = avant.lundi; passe(avant.mode); dit("Pas de réseau : réessaie dans un instant"); }
    occupe = false; rendu();
  }
  /* 29/11 (Marie : « sur une fiche cliente, je clique sur le bloc jeudi 14 janvier, ça m'ouvre la semaine de son rdv ») :
     appelé par la carte noire de la fiche (modules/fiche-plusieurs.js). La semaine est chargée AVANT de fermer la fiche (pas d'agenda vide),
     puis l'agenda s'ouvre en Semaine et la case du rendez-vous s'allume une fois pour qu'on la trouve tout de suite. */
  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  function allume(id) {
    const b = id && [...E.querySelectorAll('.vue.on[data-p="ag"] .av-b[data-rdv]')].find(x => x.dataset.rdv === id); if (!b) return;
    const g = b.closest(".av-g.defile");
    if (g) { const rb = b.getBoundingClientRect(), rg = g.getBoundingClientRect(); g.scrollTop += rb.top - rg.top - (rg.height - rb.height) / 2; }
    if (calme.matches || !b.animate) return;
    const acc = getComputedStyle(b).getPropertyValue("--v-acc").trim() || "#B5475E";
    b.style.zIndex = 4;
    b.animate([{ transform: "scale(1)", boxShadow: `0 0 0 0 ${acc}` }, { transform: "scale(1.14)", boxShadow: `0 0 0 2.5px ${acc}`, offset: .3 },
      { transform: "scale(1)", boxShadow: `0 0 0 2px ${acc}`, offset: .6 }, { transform: "scale(1)", boxShadow: `0 0 0 2px transparent` }],
      { duration: 1300, delay: 220, easing: "cubic-bezier(.3,.7,.3,1)" }).finished.then(() => { b.style.zIndex = ""; }, () => {});
  }
  window.__agSemaineDu = async (debut, id) => {
    if (occupe) return false;
    occupe = true;
    const j = new Date(debut); j.setHours(0, 0, 0, 0);
    const avant = { jour: S.jour, lundi: S.lundi }, lundi = lundiDe(j);
    S.jour = j; S.lundi = lundi;
    try { if (+lundi !== +avant.lundi) await chargeSemaine(); }
    catch (e) { console.error(e); S.jour = avant.jour; S.lundi = avant.lundi; occupe = false; dit("Pas de réseau : réessaie dans un instant"); return false; }
    occupe = false;
    passe("semaine"); moisVu = null; entre = " av-arrive"; menu(false); panneau(false);
    S.onglet = "ag"; S.papY = null; ferme(); rendu();
    const v = E.querySelector(".vue.on"); if (v) v.scrollTop = 0;
    allume(id);
    return true;
  };
  /* 07/12 (Marie : « je clique sur la réservation de la personne, il faut que ça m'affiche dans mon planning, là où je suis : Jour, Semaine ou Mois ;
     pas que ça m'ouvre la fiche ») : la cloche « Réservations en ligne » ouvre le planning à la date du rendez-vous, dans la vue qu'elle a choisie,
     et le rendez-vous (ou le jour, en Mois) s'allume une fois. Une annulation garde sa fiche (le créneau est vide dans le planning). */
  function allumeIci(r) {
    const v = E.querySelector('.vue.on[data-p="ag"]'); if (!v) return;
    const d = new Date(r.debut); d.setHours(0, 0, 0, 0); const cle = iso(d);
    const b = mode === "mois" ? v.querySelector(`[data-av-j="${cle}"]`) : [...v.querySelectorAll("[data-rdv]")].find(x => x.dataset.rdv === String(r.id) && !x.closest(".fc"));
    if (!b) return;
    /* 17/12 : en Jour, ce qui défile est « .pap » (pas la vue) : le rendez-vous de l'après-midi restait en bas, sous les boutons ronds.
       On prend la première boîte qui défile vraiment autour de lui, et il arrive au milieu (Jour, 3 jours, Semaine). */
    let g = b.closest(".av-g.defile");
    for (let p = b.parentElement; !g && p && p !== E; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight + 1) g = p; }
    if (g && mode !== "mois") { const rb = b.getBoundingClientRect(), rg = g.getBoundingClientRect(); g.scrollTop += rb.top - rg.top - (rg.height - rb.height) / 2; }
    if (calme.matches || !b.animate) return;
    const acc = getComputedStyle(b).getPropertyValue("--v-acc").trim() || "#B5475E";
    b.style.zIndex = 4;
    b.animate([{ transform: "scale(1)", boxShadow: `0 0 0 0 ${acc}` }, { transform: `scale(${mode === "jour" ? 1.04 : 1.14})`, boxShadow: `0 0 0 2.5px ${acc}`, offset: .3 },
      { transform: "scale(1)", boxShadow: `0 0 0 2px ${acc}`, offset: .6 }, { transform: "scale(1)", boxShadow: `0 0 0 2px transparent` }],
      { duration: 1300, delay: 220, easing: "cubic-bezier(.3,.7,.3,1)" }).finished.then(() => { b.style.zIndex = ""; }, () => {});
  }
  window.__agVueDu = async r => {
    if (occupe || !r) return false;
    occupe = true;
    const j = new Date(r.debut); j.setHours(0, 0, 0, 0);
    const avant = { jour: S.jour, lundi: S.lundi }, lundi = lundiDe(j);
    S.jour = j; S.lundi = lundi;
    try { if (+lundi !== +avant.lundi) await chargeSemaine(); }
    catch (e) { console.error(e); S.jour = avant.jour; S.lundi = avant.lundi; occupe = false; dit("Pas de réseau : réessaie dans un instant"); return false; }
    occupe = false;
    moisVu = null; entre = " av-arrive"; menu(false); panneau(false);
    S.onglet = "ag"; S.papY = null; ferme(); rendu();
    const v = E.querySelector(".vue.on"); if (v) v.scrollTop = 0;
    requestAnimationFrame(() => allumeIci(r));
    return true;
  };
  addEventListener("click", e => {
    const l = e.target.closest && e.target.closest(".fc .eg-cloche [data-rdv]:not(.eg-annul), .fc .v-cl-liste .v-l[data-rdv]:not(.v-annul)"); if (!l) return;
    const id = l.dataset.rdv, r = (S.rdv || []).concat(S.cloche || [], S.tous || []).find(x => String(x.id) === id); if (!r || !r.debut) return;
    e.stopPropagation(); e.preventDefault(); window.__agVueDu(r);
  }, true);
  function tourne(d) {
    entre = " av-g" + d;
    if (mode === "mois") { const m = leMois(); moisVu = new Date(m.getFullYear(), m.getMonth() + d, 1); return rendu(); }
    if (mode === "3j") return va(plusJours(S.jour, 3 * d));
    va(plusJours(S.jour, 7 * d));
  }

  /* 28/11 (Marie : « je suis le 23/29 novembre et je dois aller jusqu'en février, ça fait loin ») :
     toucher le mois écrit au milieu (« ‹ Novembre › », ou les dates en Jour et en Mois) ouvre tous les mois ; un mois touché = on y est.
     2 touches au lieu de 10. Maquette : maquettes/agenda-sauter-mois-2811. */
  const NOM_M = d => MOIS[d.getMonth()].replace(/^./, c => c.toUpperCase());
  function moisRegarde() {
    if (mode === "mois") return leMois();
    if (mode === "semaine") { const J = plusJours(S.lundi, 3); return new Date(J.getFullYear(), J.getMonth(), 1); }   /* le mois du jeudi, comme le titre */
    return new Date(S.jour.getFullYear(), S.jour.getMonth(), 1);
  }
  /* 28/11 (Marie choisit « le verre », écriture 2 · Majuscules ; maquette maquettes/agenda-sauter-mois-2811/ecriture) :
     un panneau de verre sous le mois, l'année entière d'un coup d'œil, ‹ › pour changer d'année, le nombre de rendez-vous sous chaque mois. */
  function rdvParMois(an) {
    const par = new Map(), N = {};
    (S.tous || []).concat(S.rdv || []).forEach(r => par.set(r.id, r));
    par.forEach(r => { if (!r.cliente_id || r.statut === "annule") return; const d = new Date(r.debut); if (d.getFullYear() === an) N[d.getMonth()] = (N[d.getMonth()] || 0) + 1; });
    return N;
  }
  /* 16/12 (D311, Marie : « je veux la roue », « que ça descende », « c'est exactement ce que je veux ») : la grille des 12 mois
     avec ‹ › d'année devient une petite roue ÉTROITE qui descend du titre (maquette site/idees/mois-1612). 5 lignes visibles,
     la bande du milieu = le mois choisi ; chaque ligne : le mois, l'année en face, le nombre de rendez-vous. On fait tourner :
     le mois arrêté au milieu est pris tout de suite (titre + Planning) et la roue reste là (changer d'année ne ferme pas) ;
     toucher un mois = il est pris ET la roue se ferme (23/12) ; toucher le titre ou à côté = fermer. De janvier de l'an dernier à décembre dans 2 ans, sans flèches. */
  const LIGNE = 40;
  const cran = () => { try { window.vibreCran && window.vibreCran(); } catch (_) {} };   /* 20/12 (Marie) : apple.js */
  let roueCalme = 0;   /* le Planning qui défile tout seul après un changement de mois ne doit pas fermer la roue */
  function panneau(ouvrir) {
    E.querySelectorAll(".av-voile").forEach(x => x.remove());
    E.querySelectorAll(".av-verre").forEach(x => { x.classList.remove("av-verre"); x.classList.add("av-roue-part"); setTimeout(() => x.remove(), x.classList.contains("av-roue-prise") ? 290 : 200); });
    E.classList.remove("av-roue-ouverte");
    E.querySelectorAll('.tv-rond[aria-expanded="true"]').forEach(x => x.setAttribute("aria-expanded", "false"));
    const nav = E.querySelector('.vue.on[data-p="ag"] .nav-sem'); if (!ouvrir || !nav) return;
    const vu = moisRegarde(), A = new Date().getFullYear(), L = [];
    for (let an = A - 1; an <= A + 2; an++) { const N = rdvParMois(an); for (let m = 0; m < 12; m++) L.push({ an, m, n: N[m] || 0 }); }
    let i0 = L.findIndex(x => x.an === vu.getFullYear() && x.m === vu.getMonth());
    if (i0 < 0) i0 = vu.getFullYear() < A ? 0 : L.length - 1;
    const tb = nav.querySelector("span>b") || nav.querySelector("span"), r = tb.getBoundingClientRect(), e = E.getBoundingClientRect(), ech = e.width / E.offsetWidth || 1;
    const left = Math.max(8, Math.min((r.left - e.left) / ech - 6, E.offsetWidth - 236 - 8)), top = (r.bottom - e.top) / ech + 4;
    const lignes = L.map((x, i) => { const nom = MOIS[x.m].replace(/^./, c => c.toUpperCase());
      return `<button data-av-roue="${i}" data-an="${x.an}" data-mo="${x.m}" aria-label="${esc(nom)} ${x.an}${x.n ? ", " + x.n + " rendez-vous" : ""}">${esc(nom)}<i>${x.an}</i><small>${x.n ? x.n + " rdv" : ""}</small></button>`; }).join("");
    E.insertAdjacentHTML("beforeend", `<div class="av-voile" data-av-voile></div><div class="av-verre av-roue" role="dialog" aria-label="Choisir un mois" style="left:${left}px;top:${top}px"><div class="av-roue-bande"></div><div class="av-roue-d">${lignes}</div></div>`);
    const d = E.querySelector(".av-verre .av-roue-d"); d.scrollTop = i0 * LIGNE;
    E.classList.add("av-roue-ouverte");
    let choisi = i0, att = null, cranVu = i0;
    d.addEventListener("scroll", () => {
      const ic = Math.max(0, Math.min(L.length - 1, Math.round(d.scrollTop / LIGNE))); if (ic !== cranVu) { cranVu = ic; cran(); }   /* 20/12 : un cran par mois qui passe */
      clearTimeout(att);
      att = setTimeout(() => {
        if (!d.closest(".av-verre")) return;
        const i = Math.max(0, Math.min(L.length - 1, Math.round(d.scrollTop / LIGNE)));
        if (i === choisi) return;
        choisi = i; roueCalme = Date.now(); allerAuMois(L[i].an, L[i].m);
      }, 140);
    }, { passive: true });
  }
  /* 19/12 (Marie : « il faudrait que ça fasse comme quand on clique sur Décembre, il faut la même chose pour l'affichage ») :
     le rond Affichage n'ouvre plus un petit menu : la MÊME roue que les mois descend sous lui (fond blanc, bande du milieu,
     5 lignes, déroulé de haut en bas) avec Jour, 3 jours, Semaine, Mois. On la fait tourner : la vue arrêtée au milieu est prise
     tout de suite et la roue se range peu après ; toucher une vue = elle est prise ET la roue se ferme (23/12) ; toucher le rond ou à côté = fermer. */
  let styleVue = false;
  function roueVue() {
    panneau(false); menu(false);
    const b = E.querySelector('.vue.on[data-p="ag"] .tv-rond'); if (!b) return;
    if (!styleVue) { styleVue = true; const st = document.createElement("style"); st.id = "tv-roue-css";
      st.textContent = `/* 25/12 (D531) : les 4 vues se voient d'un coup, rien à faire tourner (remplace la roue du 19/12, D344) */
#E .av-roue.tv-roue{width:196px;height:172px}
#E .tv-roue .av-roue-d{padding:6px;overflow:hidden;-webkit-mask-image:none;mask-image:none}
#E .tv-roue .av-roue-d button{grid-template-columns:minmax(0,1fr) 22px;padding:0 14px 0 16px}
#E .tv-roue .av-roue-d button .tv-i{display:grid;place-items:center;font-style:normal;opacity:.7}`;
      document.head.appendChild(st); }
    const W = 196, r = b.getBoundingClientRect(), e = E.getBoundingClientRect(), ech = e.width / E.offsetWidth || 1;
    const left = Math.max(8, Math.min((r.right - e.left) / ech - W, E.offsetWidth - W - 8)), top = (r.bottom - e.top) / ech + 8;
    const i0 = Math.max(0, MODES.findIndex(m => m[0] === mode));
    const lignes = MODES.map(([k, t], i) => `<button data-tv-roue="${i}" aria-label="${t}">${t}<i class="tv-i" aria-hidden="true">${icone(k, 20)}</i></button>`).join("");
    E.insertAdjacentHTML("beforeend", `<div class="av-voile" data-av-voile></div><div class="av-verre av-roue tv-roue" data-i0="${i0}" role="dialog" aria-label="Choisir l’affichage" style="left:${left}px;top:${top}px"><div class="av-roue-bande" style="top:${6 + i0 * LIGNE}px"></div><div class="av-roue-d">${lignes}</div></div>`);
    const d = E.querySelector(".av-verre.tv-roue .av-roue-d"); d.scrollTop = i0 * LIGNE;
    b.setAttribute("aria-expanded", "true");
    roueCalme = Date.now();   /* le Planning qui se place tout seul sur l'heure juste après l'ouverture ne doit pas la refermer */
    let choisi = i0, att = null, cranVu = i0;
    /* 23/12 : depuis Jour, « Mois » est trop bas pour être vu (et l'inverse) : elle fait tourner la roue. Arrêtée, doigt levé, elle se range
       toute seule 0,6 s après ; un doigt reposé entre-temps annule. (La roue des mois, elle, reste : on tourne pour changer d'année.) */
    let pris = false, pose = false, part = null;
    const range = () => { clearTimeout(part); if (pris && !pose) part = setTimeout(() => { if (d.closest(".av-verre")) panneau(false); }, 600); };
    d.addEventListener("touchstart", () => { pose = true; clearTimeout(part); }, { passive: true });
    ["touchend", "touchcancel"].forEach(t => d.addEventListener(t, e => { pose = !!(e.touches && e.touches.length); range(); }, { passive: true }));
    d.addEventListener("scroll", () => {
      clearTimeout(part);
      const ic = Math.max(0, Math.min(MODES.length - 1, Math.round(d.scrollTop / LIGNE))); if (ic !== cranVu) { cranVu = ic; cran(); }   /* 20/12 : un cran par vue qui passe */
      clearTimeout(att);
      att = setTimeout(() => {
        if (!d.closest(".av-verre")) return;
        const i = Math.max(0, Math.min(MODES.length - 1, Math.round(d.scrollTop / LIGNE)));
        if (i === choisi) return range();
        choisi = i; pris = true; range(); roueCalme = Date.now();
        if (MODES[i][0] !== mode) { passe(MODES[i][0]); moisVu = null; entre = " av-arrive"; rendu(); }
        const nb = E.querySelector('.vue.on[data-p="ag"] .tv-rond'); if (nb) nb.setAttribute("aria-expanded", "true");
      }, 140);
    }, { passive: true });
  }
  addEventListener("scroll", ev => {
    if (!E.querySelector(".av-verre")) return;
    const t = ev.target; if (t && t.closest && t.closest(".av-roue")) return;
    if (Date.now() - roueCalme < 900) return;
    panneau(false);
  }, true);
  addEventListener("resize", () => panneau(false));
  addEventListener("keydown", e => { if (e.key === "Escape" && E.querySelector(".av-verre")) panneau(false); });
  /* 23/12 (Marie : « quand je mets 3 jours ou 1 semaine, que ça s'en aille quand je clique dessus […] et pareil pour le mois ») :
     toucher une ligne la prend et ferme la roue du premier coup (avant : elle tournait jusqu'au milieu et restait ouverte, il fallait
     retoucher). La bande glisse jusqu'à la ligne touchée, la roue remonte ; la ligne déjà choisie ferme sans rien changer. */
  function prend(ligne) {
    const d = ligne.parentElement, roue = d.closest(".av-verre"), i = +(ligne.dataset.tvRoue || ligne.dataset.avRoue);
    d.style.overflowY = "hidden";   /* une roue encore lancée s'arrête là */
    roue.classList.add("av-roue-prise");
    roue.querySelector(".av-roue-bande").style.transform = `translateY(${(i - (roue.dataset.i0 || 0)) * LIGNE - d.scrollTop}px)`;
    panneau(false);
    if (ligne.dataset.tvRoue) {
      const m = MODES[i][0]; if (m === mode) return;
      cran(); passe(m); moisVu = null; entre = " av-arrive"; return rendu();
    }
    const an = +ligne.dataset.an, mo = +ligne.dataset.mo, vu = moisRegarde();
    if (vu.getFullYear() === an && vu.getMonth() === mo) return;
    cran();
    /* un autre mois est encore en train d'arriver (roue tournée puis touchée aussitôt) : on attend qu'il soit là, le mois touché n'est pas perdu */
    let n = 0; const go = () => { if (S.onglet !== "ag") return; if (occupe && n++ < 200) return setTimeout(go, 50); allerAuMois(an, mo); };
    go();
  }
  function allerAuMois(an, mo) {
    const auj = new Date(), ici = an === auj.getFullYear() && mo === auj.getMonth();
    entre = " av-arrive";
    if (mode === "mois") { moisVu = new Date(an, mo, 1); return rendu(); }
    /* ce mois-ci : on revient à aujourd'hui. Sinon le 1er du mois ; en Semaine, si le 1er tombe un vendredi, samedi ou dimanche,
       sa semaine porterait le nom du mois d'avant : on prend le lundi d'après (le titre dit bien le mois choisi). */
    let j = ici ? auj : new Date(an, mo, 1);
    if (!ici && mode === "semaine" && [5, 6, 0].includes(j.getDay())) j = plusJours(lundiDe(j), 7);
    S.papY = null; va(j);
  }

  /* 22/11 (Marie : « j'appuie à 15 h, ça me remet sur Jour ») : l'heure touchée dans une colonne de la semaine.
     On lit la place réelle des traits (plus sûr que de recalculer). Le chiffre est à cheval
     sur son trait, donc toucher juste au-dessus compte pour cette heure. Si l'heure commence par un rendez-vous, on propose sa fin. */
  function minuteTouchee(col, y, jour) {
    let m = +col.parentElement.dataset.debut;
    const U = [...col.querySelectorAll("u[data-m]")].map(u => [+u.dataset.m, u.getBoundingClientRect().top]);
    U.forEach(u => { if (u[1] <= y + 5) m = u[0]; });
    /* 22/12 (Marie : « ça m'affiche 18h au lieu de me proposer 17h30 ») : juste sous un rendez-vous, c'est l'heure où il finit (suite.js) */
    const t = U.length > 1 ? U[0][0] + (y - U[0][1]) / (U[1][1] - U[0][1]) * 60 : null;   /* l'heure exacte sous le doigt */
    if (t != null && window.__justeApres) { const f = window.__justeApres(t, jour); if (f != null) return f; }
    /* 21/12 : un bloc « Fermé » (ou un verrou 🔒) ferme le site, pas l'heure : sinon toucher 12 h 30 d'un jour fermé proposait 23 h 59 */
    const R = S.rdv.filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), jour) && !(!r.cliente_id && /^(Fermé|🔒 Journée fermée|🔒 Complet)/.test(r.titre || "")))
      .map(r => [min(new Date(r.debut)), memeJour(new Date(r.fin), jour) ? min(new Date(r.fin)) : 1440])
      .sort((a, b) => a[0] - b[0]);
    /* 24/12 (Marie : la pause, « au lieu de commencer en haut de la cliente, elle commence vers le bas ») : touché juste AU-DESSUS d'une cliente (les 5 px
       de marge visaient déjà son heure), on reste au-dessus d'elle ; avant, la pause sautait sous la cliente */
    if (t != null && R.some(([a, b]) => a <= m && b > m && t < a)) { const h = U.filter(u => u[0] <= t).pop(); if (h) m = h[0]; }
    R.forEach(([a, b]) => { if (a <= m && b > m && b < 1440) m = b; });
    return m;
  }

  window.__minuteVisee = minuteTouchee;   /* 24/12 : la case foncée sous le doigt (heure-visee.js) */

  /* Sur téléphone, le toucher est « aimanté » par le bouton voisin, jusqu'à 14 px : une heure vide ouvrait la date (donc le Jour)
     ou le rendez-vous d'à côté. On garde le point réel du doigt ; à 3 px ou moins d'un rendez-vous, c'est bien lui qu'elle visait. */
  let doigt = null;
  addEventListener("touchstart", e => { const p = e.touches.length === 1 && e.touches[0]; doigt = p ? { x: p.clientX, y: p.clientY, t: Date.now() } : null; }, { capture: true, passive: true });
  function colonneTouchee(e) {
    if (e.hvGlisse) { doigt = null; const col = e.target.closest(".av-col"); return col ? { col, y: e.clientY } : null; }   /* 25/12 : l'heure choisie en glissant le pouce (heure-visee.js), pas celle où il s'était posé */
    const p = doigt && Date.now() - doigt.t < 1000 ? doigt : null; doigt = null;
    const cible = e.target, vise = cible.closest(".av-b,.av-tj");
    if (p && cible.closest('.av-g,[data-a="nouveau"]')) {   /* le « + » flottant aimante aussi */
      const vrai = document.elementFromPoint(p.x, p.y), col = vrai && !vrai.closest(".av-b") && vrai.closest(".av-col");
      if (col) {
        if (vise && vise.classList.contains("av-b")) { const r = vise.getBoundingClientRect(); if (Math.hypot(Math.max(0, r.left - p.x, p.x - r.right), Math.max(0, r.top - p.y, p.y - r.bottom)) <= 3) return null; }
        return { col, y: p.y };
      }
    }
    const col = !vise && cible.closest(".av-col");
    return col ? { col, y: e.clientY } : null;
  }

  addEventListener("click", e => {
    const t = e.target; if (!t.closest) return;
    if (!e.hvGlisse && Date.now() - (window.__hvAvale || 0) < 400 && t.closest('.vue.on[data-p="ag"]')) { e.preventDefault(); e.stopImmediatePropagation(); return; }   /* 25/12 : elle vient de glisser d'une heure à l'autre, heure-visee.js ouvre lui-même */
    const ouvert = E.querySelector(".av-menu");
    if (ouvert && !t.closest(".av-menu")) { e.preventDefault(); e.stopPropagation(); return menu(false); }
    const roueOuverte = !!E.querySelector(".av-verre");   /* 16/12 : lu avant de ranger, sinon retoucher le titre la rouvrait aussitôt */
    if (roueOuverte && !t.closest(".av-verre,[data-av-voile]")) panneau(false);   /* un autre onglet, un autre bouton : le verre se range */
    if (S.onglet !== "ag") return;
    if (Date.now() - avale < 400 && t.closest("[data-av-z],.nav-sem,.mjb")) { e.preventDefault(); e.stopPropagation(); return; }
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    const a = t.closest("[data-av]");
    if (a) {
      stop();
      if (a.dataset.av === "menu") return a.classList.contains("tv-rond") ? (roueOuverte ? panneau(false) : roueVue()) : menu(!ouvert);
      if (a.dataset.av !== mode) cran(); menu(false); passe(a.dataset.av); moisVu = null; entre = " av-arrive"; return rendu();
    }
    if (t.closest("[data-av-choisi]")) {
      stop(); S.jour = new Date(t.closest("[data-av-choisi]").dataset.avChoisi); return feuilleNouveau(null);
    }
    const m = t.closest("[data-av-mois]"); if (m) { stop(); return tourne(+m.dataset.avMois); }
    const rv = t.closest("[data-tv-roue]");
    if (rv) { stop(); return prend(rv); }
    const rl = t.closest("[data-av-roue]");
    if (rl) { stop(); return prend(rl); }
    if (t.closest("[data-av-voile]")) { stop(); return panneau(false); }
    if (t.closest(".av-verre")) { stop(); return; }
    if (t.closest('.vue.on[data-p="ag"] .nav-sem>span')) { stop(); return panneau(!roueOuverte); }
    /* une heure vide de la semaine : on ajoute, sans quitter la semaine (la date en haut ouvre toujours la journée) */
    const touche = colonneTouchee(e);
    if (touche) {
      stop(); if (occupe) return;
      const jour = new Date(touche.col.dataset.avJ), m = minuteTouchee(touche.col, touche.y, jour);
      S.jour = jour; S.papY = null;
      return window.__feuilleCreneau ? window.__feuilleCreneau(m) : feuilleNouveau(m);
    }
    if (mode === "semaine" && !E.classList.contains("fe") && t.closest('[data-a="nouveau"]')) {   /* P-27 : en Mois, le « + » ouvre « Nouveau rendez-vous » (plus-quand.js) */
      /* le « + » ne devine pas le jour : il serait parti sur le dernier jour regardé */
      stop();
      return ouvre(`<h3>Quel jour ?</h3><div class="sous">Pour ton nouveau rendez-vous</div><div class="av-jours">${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = plusJours(S.lundi, i); return `<button data-av-choisi="${iso(d)}">${COURT[i].toLowerCase()}.<b>${d.getDate()}</b></button>`; }).join("")}</div>`);
    }
    if (t.closest("[data-rdv]")) return;
    const j = t.closest("[data-av-j]");
    if (j) {
      stop(); S.papY = null; const d = new Date(j.dataset.avJ), m0 = mode === "mois" && leMois();
      /* 22/12 (D400, Marie : « La 1 ») : en Mois, toucher un jour montre sa journée sous le calendrier (mois-journee.js) ; le jour déjà montré s'ouvre, comme avant */
      if (m0 && window.__moisJournee && !(memeJour(d, S.jour) && m0.getMonth() === d.getMonth() && m0.getFullYear() === d.getFullYear())) return choisit(d);
      va(d, () => passe("jour"));
    }
  }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && E.querySelector(".av-menu")) menu(false); });

  /* glisser dans la grille ou sur le mois écrit en haut : la semaine (ou le mois) d'après, d'avant.
     29/11 (Marie : « quand on swipe par semaine l'agenda, que ça fasse comme jour au final, pareil pour mois ») :
     comme la journée (jour-glisse.js), la grille suit le doigt, la voisine est collée à côté, et un coup de pouce rapide suffit.
     La semaine voisine est dessinée avec ce que le téléphone connaît déjà, puis relue dans le coffre. */
  const ECART = 12, calmeG = matchMedia("(prefers-reduced-motion:reduce)");
  let G = null, finit = null, partiel = false, sur = null, demande = 0, aRefaire = false;
  const deplace = (el, x, trans) => { el.style.animation = "none"; el.style.transition = trans || "none"; el.style.transform = `translateX(${x}px)`; };
  /* 11/12 (Marie, vidéo : en glissant la semaine, « 18 rendez-vous » restait affiché puis passait à 19, et la grille se redessinait une 2e fois) :
     la voisine était dessinée avec S.tous (lu une fois à l'ouverture, sans les acomptes ni les rendez-vous déplacés depuis) puis relue.
     Maintenant la semaine d'avant et celle d'après sont lues à l'avance, avec tout (comme la semaine affichée) : on arrive directement juste.
     Chaque nouvelle lecture de la semaine efface ce qui a été lu à l'avance (un rendez-vous a pu bouger), puis relit les deux voisines. */
  const AVANCE = new Map(), SEL = "*, clientes(id,prenom,nom,telephone), prestations(id,nom)";
  let tourAv = 0;
  const lisAvance = () => {
    if (!S.lundi) return;   /* même en Jour : elle peut passer en Semaine à tout moment */
    const n = ++tourAv;
    /* 23/12 : la semaine d'aujourd'hui aussi, pour que la flèche « Revenir à aujourd'hui » arrive directement juste */
    const ls = [plusJours(S.lundi, -7), plusJours(S.lundi, 7)], la = lundiDe(new Date()); if (!ls.some(l => +l === +la)) ls.push(la);
    ls.forEach(async l => {
      const k = +l; if (AVANCE.has(k)) return;
      try {
        const { data, error } = await sb.from("rendez_vous").select(SEL).gte("debut", l.toISOString()).lt("debut", plusJours(l, 7).toISOString()).order("debut");
        if (error || n !== tourAv) return;
        /* 12/12 (Marie, vidéo : des grandes barres « 🔒 Journée fermée » en glissant) : les verrous ne sont pas des rendez-vous,
           ils vont à jour-complet.js (qui hachure ces jours-là), comme pour la semaine affichée */
        const est = window.__estVerrou || (() => false), lu = (data || []).filter(r => !SUPP[r.id]);
        if (window.__jcVerrous) window.__jcVerrous(l, lu.filter(est));
        AVANCE.set(k, lu.filter(r => !est(r)));
      } catch (e) { /* sans réseau : la voisine se dessine comme avant, puis se relit */ }
    });
  };
  window.__agOublieAvance = () => { AVANCE.clear(); tourAv++; setTimeout(lisAvance, 0); };   /* 24/12 : les clientes d'exemple s'en vont (exemples.js) */
  { const cs0 = chargeSemaine;
    chargeSemaine = async function () {
      AVANCE.clear(); tourAv++;
      const r = await cs0.apply(this, arguments);
      const l = S.lundi, f = plusJours(l, 7);
      AVANCE.set(+l, (S.rdv || []).filter(x => new Date(x.debut) >= l && new Date(x.debut) < f && !(window.__estVerrou && window.__estVerrou(x))));
      setTimeout(lisAvance, 0);
      return r;
    }; }
  /* 17/12 (vidéos de Marie : en glissant, une image montrait la nouvelle semaine collée à gauche, sous l'ancienne, puis elle sautait à sa place) :
     la voisine reçoit sa place (x) AVANT d'être posée dans la page ; elle n'existe jamais à la mauvaise place, même une image. */
  const voisin = (z, d, x, vers) => {
    let h, lundi = null, rdv = null; const e0 = entre; entre = "";
    if (mode === "mois") { const m = leMois(), m0 = moisVu; moisVu = vers ? new Date(vers.getFullYear(), vers.getMonth(), 1) : new Date(m.getFullYear(), m.getMonth() + d, 1); try { h = calendrier(); } finally { moisVu = m0; } }
    else {
      const j3 = mode === "3j" ? vers || plusJours(S.jour, 3 * d) : null;   /* 07/12 : en 3 jours, les 3 jours d'après (ou d'avant) */
      lundi = j3 ? lundiDe(j3) : vers ? lundiDe(vers) : plusJours(S.lundi, 7 * d); const f = plusJours(lundi, 7), avant = { lundi: S.lundi, rdv: S.rdv, jour: S.jour };
      const lu = AVANCE.get(+lundi);
      rdv = lu ? lu.slice() : (S.tous || []).filter(r => new Date(r.debut) >= lundi && new Date(r.debut) < f && !(window.__estVerrou && window.__estVerrou(r))).map(r => Object.assign({}, r, { clientes: r.clientes || (S.clientes || []).find(c => c.id === r.cliente_id) }));
      try { S.lundi = lundi; S.rdv = rdv; if (j3) S.jour = j3; h = grille(); } finally { Object.assign(S, avant); }
    }
    entre = e0;
    const t = document.createElement("div"); t.innerHTML = h; const el = t.firstElementChild;
    el.removeAttribute("data-av-z"); el.classList.add("av-voisin"); el.setAttribute("aria-hidden", "true");
    Object.assign(el.style, { position: "absolute", left: z.offsetLeft + "px", top: z.offsetTop + "px", width: z.offsetWidth + "px", height: z.offsetHeight + "px" });
    /* 06/12 (Marie : « le carré de la semaine bouge un peu ») : la semaine a une marge de −10 px « !important » (egal-planning.js) ;
       la voisine la gardait en plus de sa place → elle arrivait 10 px trop à gauche et sautait à la fin du glissé */
    el.style.setProperty("margin", "0", "important");
    if (x != null) { el.style.animation = "none"; el.style.transition = "none"; el.style.transform = `translateX(${x}px)`; }
    /* 12/12 (Marie, vidéo : la semaine « sautait » en arrivant) : ce que les autres modules ajoutent au Planning (jours fermés hachurés,
       rond du jour choisi, jours fériés) est posé dès le glissé, pas seulement au 2e dessin. Chaque module s'inscrit dans window.__voisinDeco. */
    if (mode !== "mois") { const jv = vers || mode === "3j" ? vers || plusJours(S.jour, 3 * d) : plusJours(S.jour, 7 * d); (window.__voisinDeco || []).forEach(fn => { try { fn(el, jv, rdv); } catch (x) { console.error(x); } }); }
    z.after(el);
    if (el.hasAttribute("data-debut")) { repartit(el, z.offsetHeight); sousRonds(el, vers || plusJours(S.jour, (mode === "3j" ? 3 : 7) * d)); const g0 = z.classList.contains("defile") && el.classList.contains("defile"); el.scrollTop = g0 ? z.scrollTop : 0; }
    if (window.__peVoisin) window.__peVoisin(el, z);   /* 23/12 : elle écrit sur sa semaine (ecrire-planning.js) */
    return { el, lundi, rdv };
  };
  const range = g => { E.querySelectorAll(".av-voisin").forEach(x => x.remove()); if (g && g.vue) g.vue.style.overflowX = g.ox || ""; };

  const debutG = (x, y, cible, quand) => {
    G = null;
    if (!cible.closest) return;
    let ici = !!cible.closest('.vue.on[data-p="ag"] [data-av-z],.vue.on[data-p="ag"] .nav-sem');
    /* 10/12 (Marie : « je le faisais en bas, là où il n'y a pas les chiffres, faut que ça soit activé là aussi ») :
       le blanc autour de la grille (sous le mois, à côté) glisse aussi ; pas les boutons (ronds du haut, +, retour) */
    if (!ici && cible.closest('.vue.on[data-p="ag"] .mjb')) ici = true;   /* 22/12 : la journée sous le calendrier du Mois aussi, même en partant d'une cliente */
    if (!ici && cible.closest('.vue.on[data-p="ag"]') && !cible.closest('button,a,input,select,textarea,label,[data-a],[data-go],.av-menu,.av-verre,.feuille')) ici = true;
    /* pendant la fin du glissé, le doigt tombe sur la voisine (qu'on ne peut pas toucher) : c'est bien la grille qu'elle reprend */
    if (!ici && finit && cible.closest('.vue.on[data-p="ag"]')) { const v = E.querySelector('.vue.on[data-p="ag"] .av-voisin'), r = v && v.getBoundingClientRect(); ici = !!r && y >= r.top && y <= r.bottom; }
    if (finit) finit();   /* elle reprend pendant que la semaine finit de glisser : on y est tout de suite, et on repart de là */
    if (!ici || mode === "jour" || S.onglet !== "ag" || occupe || E.classList.contains("fe") || S.moisOuvert) return;
    const z = E.querySelector('.vue.on[data-p="ag"] [data-av-z]'); if (!z) return;
    G = { x0: x, x1: x, y0: y, t0: quand, z, vue: z.closest(".vue"), on: false, dx: 0, ech: 1, v: {}, pts: [[x, quand]] };
    return true;
  };
  const suitG = (x, y, e) => {
    if (!G) return;
    if (!G.on) {
      const cote = Math.abs(x - G.x0), haut = Math.abs(y - G.y0);
      if (cote < 8 && haut < 8) return;
      if (haut >= cote || E.querySelector(".sg-tient") || !G.z.isConnected) { G = null; return; }   /* elle fait défiler les heures, ou déplace un rendez-vous */
      G.on = true;
      G.ech = innerWidth >= 700 ? +getComputedStyle(document.documentElement).getPropertyValue("--z") || 1 : 1;   /* le téléphone dessiné sur ordinateur est réduit */
      G.pas = G.z.offsetWidth + ECART; G.ox = G.vue.style.overflowX; G.vue.style.overflowX = "hidden";
    }
    if (e.cancelable) e.preventDefault();
    e.stopPropagation(); G.vu = Date.now();
    G.pts.push([x, e.timeStamp]); if (G.pts.length > 6) G.pts.shift();
    G.x1 = x;
    const dx = (x - G.x0) / G.ech, d = dx < 0 ? 1 : -1;
    G.dx = dx;
    if (!G.v[d]) G.v[d] = voisin(G.z, d, dx + d * G.pas);
    deplace(G.z, dx);
    [1, -1].forEach(s => { const n = G.v[s]; if (!n) return; n.el.style.visibility = s === d ? "" : "hidden"; deplace(n.el, dx + s * G.pas); });
  };
  const lacheG = (annule, quand) => {
    if (!G) return;
    const g = G; G = null;
    if (!g.on) { if (aRefaire) setTimeout(() => { if (aRefaire && !G && !finit) { aRefaire = false; rendu(); } }, 350); return; }   /* d'abord son toucher, ensuite le dessin */
    avale = Date.now(); if (window.PS) PS.glisseA = avale;   /* 24/12 : parti de la pause, le « clic » qui suit n'ouvre pas « Ta pause » (pause-souple.js) */
    /* les mêmes règles que la journée : la distance du pouce, ou un petit coup rapide (durées = l'heure du doigt) */
    const t = quand == null ? g.pts[g.pts.length - 1][1] : quand, pts = g.pts.filter(p => t - p[1] < 110), a = pts[0], b = pts[pts.length - 1];
    const vit = a && b && b[1] > a[1] ? (b[0] - a[0]) / g.ech / (b[1] - a[1]) : 0, d = g.dx < 0 ? 1 : -1, loin = Math.abs(g.dx);
    const va = !annule && (loin > Math.min(72, g.pas * .22) ? vit * d < .3 : loin > 18 && (-vit * d > .4 || (vit * d <= 0 && t - g.t0 < 250)));
    if (va && !g.v[d]) { g.v[d] = voisin(g.z, d, g.dx + d * g.pas); deplace(g.v[d].el, g.dx + d * g.pas); g.v[d].el.offsetWidth; }
    if (va) g.v[d].el.style.visibility = "";
    const but = va ? -d * g.pas : 0, ms = calmeG.matches ? 1 : Math.max(150, Math.min(320, Math.abs(but - g.dx) / Math.max(Math.abs(vit), .9) * 2.4));
    parsG(g, d, va, but, ms, "cubic-bezier(.22,.8,.28,1)");
  };
  /* la grille part vers sa place, puis le Planning est redessiné (glissé du doigt, ou flèche « Revenir à aujourd'hui » : vers = ce jour-là) */
  const parsG = (g, d, va, but, ms, courbe, vers) => {
    /* 12/12 (Marie, vidéo : « 15 rendez-vous » restait écrit sur la nouvelle semaine, puis passait à 18) : le nombre change dès qu'elle lâche */
    if (va && mode !== "mois") {
      const k = [...E.querySelectorAll('.vue.on[data-p="ag"] .k')].find(x => /rendez-vous/.test(x.textContent));
      if (k) {
        const L = mode === "3j" ? vers || plusJours(S.jour, 3 * d) : g.v[d].lundi, fin = plusJours(L, mode === "3j" ? 3 : 7);
        const n = (g.v[d].rdv || []).filter(r => r.cliente_id && r.statut !== "annule" && new Date(r.debut) >= L && new Date(r.debut) < fin).length;
        k.textContent = mode === "3j" ? (n ? `${n} rendez-vous sur 3 jours` : "Aucun rendez-vous sur ces 3 jours") : (n ? `${n} rendez-vous cette semaine` : "Aucun rendez-vous cette semaine");
      }
    }
    const trans = `transform ${ms}ms ${courbe}`;
    if (va && mode === "mois") { const b = E.querySelector('.vue.on[data-p="ag"] .mjb'); if (b) b.animate([{ opacity: 1 }, { opacity: 0 }], { duration: Math.min(ms, 180), easing: "ease-out", fill: "forwards" }); }   /* un autre mois : la journée du dessous s'efface */
    deplace(g.z, but, trans);
    [1, -1].forEach(s => { if (g.v[s]) deplace(g.v[s].el, but + s * g.pas, trans); });
    let minuteur;
    finit = () => {
      const hautV = va && g.v[d] ? g.v[d].el.scrollTop : 0;
      clearTimeout(minuteur); finit = null; range(g);
      if (!va) { g.z.style.transition = ""; g.z.style.transform = ""; g.z.style.animation = ""; if (aRefaire) { aRefaire = false; rendu(); } return; }
      const nomAvant = mode === "mois" ? null : MOIS[plusJours(S.lundi, 3).getMonth()];   /* le mois écrit en haut (celui du jeudi) */
      if (mode === "mois" && vers) choisit(vers);
      else if (mode === "mois") { const m = leMois(); moisVu = new Date(m.getFullYear(), m.getMonth() + d, 1); }
      else {
        if (!partiel) sur = { jour: S.jour, lundi: S.lundi, rdv: S.rdv };   /* dernière semaine vraiment lue : on y revient s'il n'y a pas de réseau */
        S.jour = vers || plusJours(S.jour, (mode === "3j" ? 3 : 7) * d); S.lundi = g.v[d].lundi; S.rdv = g.v[d].rdv; partiel = true;
      }
      if (mode !== "mois") { vu.semaine = +S.lundi; vu.haut = hautV; }   /* 25/12 : la semaine qui arrive reste à la hauteur où on l'a vue arriver */
      entre = ""; aRefaire = false; if (!(mode === "mois" && vers)) rendu();
      /* le nom du mois arrive du bon côté ; 06/12 (Marie : « le mois bouge ») : en Semaine, seulement s'il change (décembre → janvier) */
      if (mode === "mois" || MOIS[plusJours(S.lundi, 3).getMonth()] !== nomAvant) E.querySelectorAll('.vue.on[data-p="ag"] .nav-sem').forEach(x => x.classList.add(d > 0 ? "sa-d" : "sa-g"));
      if (mode !== "mois") recharge();
    };
    /* 17/12 (vidéos de Marie : la semaine arrivait, puis sautait d'une colonne d'un coup) : sur l'iPhone le glissé démarre parfois un peu en
       retard ; on attend qu'il soit VRAIMENT fini (transitionend) avant de redessiner, le minuteur ne sert que de secours. */
    const fin0 = finit, fini = e => { if (e && (e.target !== g.z || e.propertyName !== "transform")) return; g.z.removeEventListener("transitionend", fini); if (finit === fin0) fin0(); };
    g.z.addEventListener("transitionend", fini);
    minuteur = setTimeout(() => fini(), ms + 250);
  };
  const recharge = async discret => {   /* discret : si rien n'a changé, l'écran n'est pas refait */
    const moi = ++demande, lundi = +S.lundi;
    try { await chargeSemaine(); }
    catch (e) {
      console.error(e);
      if (moi !== demande || +S.lundi !== lundi || !sur) return;
      if (finit) finit(); G = null; range();
      Object.assign(S, sur); partiel = false; sur = null; rendu(); dit("Pas de réseau : réessaie dans un instant"); return;
    }
    if (moi !== demande || +S.lundi !== lundi) return;
    partiel = false; sur = null;
    if (G || finit) aRefaire = true; else if (discret) { rappui = true; try { rendu(); } finally { rappui = false; } } else rendu();   /* pas de nouveau dessin sous son doigt */
  };

  /* 22/12 (D400) : en Mois, le jour touché. Une autre semaine : sa journée s'affiche tout de suite avec ce que le téléphone connaît déjà (S.tous),
     puis elle est relue sur le serveur (recharge(), qui revient au jour d'avant s'il n'y a pas de réseau), comme quand on glisse une semaine. */
  /* une semaine pas encore relue : ce que le téléphone connaît déjà */
  const connus = l => { const f = plusJours(l, 7); return (S.tous || []).filter(r => new Date(r.debut) >= l && new Date(r.debut) < f && !(window.__estVerrou && window.__estVerrou(r))).map(r => Object.assign({}, r, { clientes: r.clientes || (S.clientes || []).find(c => c.id === r.cliente_id) })); };
  function choisit(d) {
    if (occupe) return;
    d = new Date(d); d.setHours(0, 0, 0, 0);
    const l = lundiDe(d), change = +l !== +S.lundi;
    if (change) {
      if (!partiel) sur = { jour: S.jour, lundi: S.lundi, rdv: S.rdv };
      const lu = AVANCE.get(+l);
      S.rdv = lu ? lu.slice() : connus(l);
      S.lundi = l; partiel = true;
    }
    S.jour = d; moisVu = null; entre = ""; rendu();
    E.querySelector('.vue.on[data-p="ag"] .mjb')?.animate([{ opacity: .25 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    if (change) recharge();
  }
  /* 23/12 (Marie) : la flèche « Revenir à aujourd'hui » (suite.js) : la page d'aujourd'hui revient en glissant, tout de suite, du bon côté,
     comme quand on la ramène du doigt. Répond false si ce n'est pas possible (suite.js fait alors comme avant). */
  window.__agRevient = jour => {
    if (S.onglet !== "ag" || occupe || S.moisOuvert || E.classList.contains("fe")) return false;
    if (mode === "jour") return !!(window.__jgVers && window.__jgVers(jour));
    if (finit) finit(); if (G) { const g = G; G = null; range(g); }
    const z = E.querySelector('.vue.on[data-p="ag"] [data-av-z]'); if (!z) return false;
    const la = mode === "mois" ? leMois() : mode === "3j" ? S.jour : S.lundi, but = mode === "mois" ? new Date(jour.getFullYear(), jour.getMonth(), 1) : mode === "3j" ? jour : lundiDe(jour);
    if (+la === +but || memeJour(la, but)) { if (mode === "mois") choisit(jour); else { S.jour = jour; entre = ""; rendu(); } return true; }
    const d = but > la ? 1 : -1, vue = z.closest(".vue"), g = { z, vue, dx: 0, pas: z.offsetWidth + ECART, ox: vue.style.overflowX, v: {} };
    vue.style.overflowX = "hidden";
    g.v[d] = voisin(z, d, d * g.pas, jour); deplace(z, 0); g.v[d].el.offsetWidth;
    parsG(g, d, true, -d * g.pas, calmeG.matches ? 1 : 380, "cubic-bezier(.32,.72,0,1)", jour);
    return true;
  };
  /* 24/12 (Marie : « si dans le planning je suis dans 2 semaines, et que dans Accueil j'appuie sur la journée de demain, l'écran saute ») :
     l'Accueil ouvrait le Planning avec les rendez-vous de l'AUTRE semaine, puis redessinait tout quand internet répondait.
     Maintenant la journée arrive juste du premier coup, avec la semaine d'aujourd'hui déjà lue à l'avance (AVANCE), à sa bonne heure ;
     la relecture se fait derrière et ne redessine rien si rien n'a changé (« rappui », app2.js).
     Appelé par v9.js (Demain), accueil-parties.js (Voir dans le Planning) et fix-accueil.js (les chiffres du jour). */
  window.__agOuvre = jour => {
    const d = new Date(jour); d.setHours(0, 0, 0, 0);
    const l = lundiDe(d), change = +l !== +S.lundi;
    if (change) {
      const lu = AVANCE.get(+l), avant = { jour: S.jour, lundi: S.lundi, rdv: S.rdv };
      S.rdv = lu ? lu.slice() : connus(l);
      S.lundi = l; partiel = !lu; sur = lu ? null : avant;   /* semaine vraiment lue : sans réseau, on reste sur la bonne journée */
    }
    if (!S.jour || !memeJour(new Date(S.jour), d)) S.papY = null;   /* le même jour : elle retrouve l'heure où elle était */
    S.jour = d; S.onglet = "ag"; moisVu = null; entre = ""; rendu();
    const v = E.querySelector(".vue.on"); if (v) v.scrollTop = 0;
    if (change) recharge(true);
  };
  window.__agLu = l => AVANCE.get(+l);
  window.__agMois = () => leMois();
  window.__agPartiel = () => partiel;
  /* 24/12 (Marie : « j'arrive pas à swiper ma semaine ») : un rafraîchissement qui arrive pendant qu'elle glisse attend la fin du geste (comme en Jour,
     jour-glisse.js), sinon la semaine était remplacée sous son doigt et son glissé perdu. Au plus 2 s sans mouvement : l'appli ne reste jamais figée. */
  const enGeste = () => S.onglet === "ag" && mode !== "jour" && (!!finit || !!(G && G.on && G.z.isConnected && Date.now() - G.vu < 2000));
  const r24 = rendu; let guet = 0;
  rendu = function () {
    if (!enGeste()) return r24.apply(this, arguments);
    aRefaire = true;
    if (!guet) guet = setInterval(() => { if (!aRefaire) { clearInterval(guet); guet = 0; } else if (!enGeste()) { clearInterval(guet); guet = 0; aRefaire = false; rendu(); } }, 400);
  };
  window.__agRedessine = () => { if (G || finit) aRefaire = true; else rendu(); };   /* redessiner sans couper son geste (pause-souple.js) */

  document.addEventListener("touchstart", e => {
    if (e.touches.length !== 1) { if (G) lacheG(true); return; }
    const cible = e.target;
    if (!debutG(e.touches[0].clientX, e.touches[0].clientY, cible, e.timeStamp)) return;
    if (cible.closest && cible.closest(".nav-sem")) e.stopPropagation();   /* sinon le glissé de la bande des jours (cachée ici) le prend */
    /* la semaine touchée vient d'être redessinée (elle a repris en route) : ses touchers n'arrivent plus à la page, on les écoute sur elle */
    if (!cible.isConnected) {
      cible.addEventListener("touchmove", ev => suitG(ev.touches[0].clientX, ev.touches[0].clientY, ev), { passive: false });
      cible.addEventListener("touchend", ev => lacheG(false, ev.timeStamp), { once: true });
      cible.addEventListener("touchcancel", () => lacheG(true), { once: true });
    }
  }, { capture: true, passive: true });
  document.addEventListener("touchmove", e => suitG(e.touches[0].clientX, e.touches[0].clientY, e), { capture: true, passive: false });
  document.addEventListener("touchend", e => lacheG(false, e.timeStamp), true);
  document.addEventListener("touchcancel", () => lacheG(true), true);
  /* sur ordinateur, à la souris (comme la journée) */
  document.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button) debutG(e.clientX, e.clientY, e.target, e.timeStamp); }, true);
  document.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && e.buttons && G) suitG(e.clientX, e.clientY, e); }, { capture: true, passive: false });
  document.addEventListener("pointerup", e => { if (e.pointerType === "mouse") lacheG(false, e.timeStamp); }, true);
  /* 24/12 (Marie : « j'arrive pas à swiper ma semaine ») : sur ordinateur, deux doigts de côté sur le pavé tactile font pareil (un pas par geste) */
  { let W = null, t = 0;
    document.addEventListener("wheel", e => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) * 1.2) return;
      if (!W) { if (!debutG(e.clientX, e.clientY, e.target, e.timeStamp)) return; W = { x: e.clientX, y: e.clientY, d: 0, fait: false }; }
      e.preventDefault(); clearTimeout(t); const attend = () => { t = setTimeout(() => { const w = W; W = null; if (w && !w.fait) lacheG(Math.abs(w.d) < 45); }, W.fait ? 160 : 320); };
      if (W.fait) return attend(); W.d += e.deltaX; suitG(W.x - W.d, W.y, e); attend();   /* après le dessin de la semaine d'à côté, qui peut être long */
      if (G && Math.abs(W.d) > 90) { W.fait = true; lacheG(false, e.timeStamp); } }, { capture: true, passive: false }); }
  /* semaine pas encore relue : une fiche incomplète (sans acompte) ferait encaisser trop */
  addEventListener("click", e => {
    if (partiel && (mode === "semaine" || mode === "mois") && S.onglet === "ag" && e.target.closest && e.target.closest('.vue.on[data-p="ag"] [data-rdv]')) { e.stopPropagation(); e.preventDefault(); dit(mode === "mois" ? "Un instant, la journée arrive…" : "Un instant, la semaine arrive…"); }
  }, true);
  /* 09/12 (Marie : « plus on agrandit, plus ça passe sur 3 jours, 1 semaine, 1 mois ») : pincer-vues.js change de vue par ici,
     sans l'animation d'arrivée (c'est le geste qui la fait) */
  window.__agMode = () => mode;
  /* 21/12 nuit (Marie : « le planning, quand elles arrivent, [...] directement en semaine et pas en jour ») : un compte tout neuf, qui n'a encore
     rien choisi sur ce téléphone, commence en Semaine (bienvenue-neuve.js l'appelle une fois). Une pro déjà inscrite garde sa vue. */
  window.__agNeuve = () => { try { if (localStorage.getItem(CLE)) return; } catch (e) { return; }
    if (S.onglet === "ag") { window.__agVue("semaine"); return; } passe("semaine"); };
  window.__agVue = async (m, jour) => {
    if (occupe || !MODES.some(x => x[0] === m)) return false;
    menu(false); if (E.querySelector(".av-verre")) panneau(false);
    if (G) { const g = G; G = null; range(g); }
    if (finit) finit();
    const j = new Date(jour || S.jour); j.setHours(0, 0, 0, 0);
    if (m === "jour") S.papY = null;
    const avant = mode;
    await va(j, () => { passe(m); moisVu = null; entre = ""; });
    if (mode === m && avant !== m) cran();   /* 20/12 : pincer d'une vue à l'autre vibre aussi */
    return mode === m;
  };
  { const s3 = document.createElement("style");
    s3.textContent = `#E .av-voisin{pointer-events:none;animation:none!important;z-index:1}`;
    document.head.appendChild(s3); }
})();
