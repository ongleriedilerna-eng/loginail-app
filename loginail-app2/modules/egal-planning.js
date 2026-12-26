/* ===== 05/12 (Marie : « je veux voir MA maquette v9, pas à peu près ») · egal-planning =====
   Le Planning (Jour, Semaine, Mois, menu Jour/Semaine/Mois, fenêtres qui s'ouvrent) redessiné pour être IDENTIQUE
   à la maquette maquettes/v9-apple-2027-0312/index.html (.outils, .semaine, .titre-jour, .grille, .rdv, .maint,
   .flottant, .menu, .sem-carte, .mois). Chargé JUSTE AVANT fix-planning.js (qui reste le dernier).
   Ne change QUE le dessin : mêmes boutons, mêmes data-*, mêmes écouteurs. Les couleurs suivent la couleur de la pro (--n9-*). */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;
  const AG = 'html.v9 body #E .vue[data-p="ag"]';

  /* ---------- le style ---------- */
  const st = document.createElement("style"); st.id = "egal-planning-css";
  st.textContent = `
/* ===== le haut : bouton Jour / Semaine / Mois et les 3 ronds (maquette .outils, .capsule, .rond) ===== */
${AG} .v-haut .tete{min-height:0!important;height:40px;align-items:center!important}
${AG} .v-haut .tete h1{height:40px!important;margin:0!important;display:flex;align-items:center}
${AG} .av-titre{height:40px!important;min-height:0!important;padding:0 12px 0 16px!important;gap:6px!important;font:500 16px Jost,sans-serif!important;color:var(--n9-nuit)!important;
  background:rgba(255,255,255,.7)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 2px 10px rgba(28,43,75,.08)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
${AG} .av-titre svg{transition:transform .25s cubic-bezier(.2,.9,.3,1)}
${AG} .av-titre[aria-expanded="true"] svg{transform:rotate(180deg)}
${AG} .v-ronds{gap:10px!important;margin:0!important;align-self:center!important;top:auto!important;transform:none!important}
${AG} .v-ronds>button.v-rondb{width:40px!important;height:40px!important;background:rgba(255,255,255,.7)!important;box-shadow:inset 0 0 0 .5px rgba(255,255,255,.9),0 2px 10px rgba(28,43,75,.08)!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
/* le petit chiffre du sablier (maquette .rond .nb) */
${AG} .v-ronds>button.v-rondb>i{position:absolute!important;top:-3px!important;right:-3px!important;left:auto!important;min-width:18px!important;height:18px!important;padding:0 5px!important;box-sizing:border-box;border-radius:9px!important;
  background:#5B7AAA!important;color:#fff!important;font:500 11px/18px Jost,sans-serif!important;font-style:normal!important;text-align:center;box-shadow:0 0 0 2px var(--n9-fond,#EEF3F8)!important}

/* ===== « Décembre » (maquette h1 : 34 px, juste sous les ronds) ===== */
${AG} .nav-sem{margin:6px 0 0!important;min-height:0!important}
${AG} .nav-sem.av-ng b,${AG} .nav-sem>span>b{line-height:37px!important;display:block}

/* ===== la bande des 7 jours (maquette .semaine : L 13 px, chiffre 19 px dans un rond de 40, petit point) ===== */
${AG} .semaine{margin:0 -10px!important;padding:16px 0 0!important;gap:0!important}
${AG} .semaine button{padding:0!important;gap:6px!important;min-height:0!important}
${AG} .semaine button small{font:500 13px/19px Jost,sans-serif!important}
${AG} .semaine button b{font:500 19px Jost,sans-serif!important;width:40px!important;height:40px!important}
${AG} .semaine button i{opacity:1!important;margin:0!important}

/* ===== la ligne du jour (maquette .titre-jour : « Jeudi 3 décembre » 20 px, « 4 clientes » 15 px) ===== */
${AG} .k.v9-jour{margin:12px -2px 0!important;padding:0 0 4px!important}
${AG} .k.v9-jour b{font:500 20px Jost,sans-serif!important;letter-spacing:-.01em!important}
${AG} .k.v9-jour span{font:400 15px Jost,sans-serif!important}

/* ===== les heures (maquette .grille : heures à droite d'une colonne de 58 px, traits de 66 px au bord droit - 16 px) ===== */
${AG} .pap{margin-top:-2px!important;padding-left:66px!important;padding-right:16px!important}
${AG} .pap .pl span{left:-66px!important;width:58px!important;text-align:right!important;font:400 12px Jost,sans-serif!important;color:#98A2B3!important}
${AG} .pap .pl span.maint{font-weight:400!important;color:#98A2B3!important}
/* les rendez-vous (maquette .rdv : de 70 px au bord - 16 px) ; pas de !important : les rendez-vous côte à côte (fix-planning) gardent leur place */
html.v9 body #E .vue[data-p="ag"] .pap>:is(.pr,.v-pause){left:70px;right:16px}
/* passé = pâli (maquette .rdv.passe) */
${AG} .pap .pr.eg-passe{opacity:.5!important}
/* un rendez-vous court = une ligne : l'heure en gris puis le prénom (maquette .rdv.court) */
${AG} .pap .pr.v-une{display:flex!important;flex-direction:row!important;align-items:center!important;gap:0!important;padding:0 10px 0 14px!important;white-space:nowrap}
${AG} .pap .pr.v-une>b{order:2;flex:0 1 auto;min-width:0;font-size:14px!important;line-height:1.2!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* 26/12 (Marie : « même en petit, mais il faut qu'il y ait l'écriture ») : l'heure, le nom, puis la prestation sur la même ligne */
${AG} .pap .pr.v-une>span{display:contents!important}
${AG} .pap .pr.v-une>span>strong{order:1;flex:none;margin:0 8px 0 0!important;font:400 14px/1.2 Jost,sans-serif!important;color:var(--n9-gris)!important}
${AG} .pap .pr.v-une>span>:not(strong):not(.v9-presta){display:none!important}
${AG} .pap .pr.v-une.v9-suiv>span>strong{color:rgba(255,255,255,.78)!important}
${AG} .pap .pr:not(.v-une){display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;padding-top:4px!important;overflow:hidden}
${AG} .pap .pr:not(.v-une)>span{display:contents!important}
${AG} .pap .pr:not(.v-une)>span>strong{order:-1;display:block;font:400 11.5px/1.1 Jost,sans-serif!important;font-variant-numeric:tabular-nums;color:inherit!important;margin:0!important;white-space:nowrap}
${AG} .pap .pr:not(.v-une)>b{order:0;display:block;line-height:1.1!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${AG} .pap .pr:not(.v-une)>span>.v9-presta{order:1;display:block;font:400 12.5px/1.15 Jost,sans-serif!important;color:inherit!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${AG} .pap .pr.v-une>span>.v9-presta{order:3;display:block;flex:1 1 0;min-width:0;margin:0 0 0 8px;font:400 12.5px/1.2 Jost,sans-serif!important;color:inherit!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
/* 24/12 (Marie : « les trucs coupés, c'est pas normal ») : trop bas pour 3 lignes (environ 1 h 05 à 1 h 10) : l'heure et le nom sur la 1re ligne, la prestation dessous */
${AG} .pap .pr.v-deux:not(.v-une){flex-flow:row wrap!important;align-content:center!important;align-items:baseline!important;gap:1px 8px!important;padding-top:0!important;padding-bottom:0!important}
${AG} .pap .pr.v-deux:not(.v-une)>span>strong{flex:none;font-size:14px!important;line-height:1.2!important}
${AG} .pap .pr.v-deux:not(.v-une)>b{flex:1 1 0;min-width:0;font-size:14px!important;line-height:1.2!important}
${AG} .pap .pr.v-deux:not(.v-une)>span>.v9-presta{flex:0 0 100%;min-width:0;line-height:1.2!important}
/* 12/12 (D279, Marie : choix 2 · petit globe) : un petit globe devant l'heure à la place de l'étiquette « en ligne » (Jour, 3 jours, Semaine) ;
   « en ligne » reste lu par VoiceOver ; le globe prend la couleur de l'appli */
html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr em.en-ligne{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important;border:0!important}
${AG} .pap .pr.ligne-en>span>strong::before,${AG} .av-g .av-b.av-enl>.av-h::before{content:"";display:inline-block;width:1.05em;height:1.05em;margin-right:.4em;vertical-align:-.14em;background:var(--n9-bleu);-webkit-mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z'/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3Cpath d='M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z'/%3E%3C/svg%3E\") center/contain no-repeat}
${AG} .av-g .av-b.av-enl>.av-h::before{margin-right:.25em}
${AG} .av-g .av-b.av-enl{container-type:inline-size}
@container (max-width:44px){${AG} .av-g:not(.av-g3) .av-b.av-enl>.av-h::before{width:.82em;height:.82em;margin-right:.15em}}   /* 25/12 (D531) : colonne étroite (iPhone SE), le globe un peu plus petit pour que « 17h15 » tienne */
@container (max-width:37px){${AG} .av-g .av-b.av-enl>.av-h::before{display:none}}
${AG} .pap .pr.ligne-en.v9-suiv>span>strong::before{background:currentColor}
html.v9 body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.av-enl::after{display:none!important;content:none!important}
html.v9 body #E#E#E#E .vue[data-p="ag"] .pap .pr:not(.v-une)>b .en-ligne{line-height:1!important;padding:2px 7px!important;vertical-align:1px!important;margin-top:0!important;margin-bottom:0!important}
/* le trait de l'heure actuelle (maquette .maint : trait foncé avec un point au début) */
${AG} .pap .v-now{left:58px!important;right:16px!important;border-top:1.5px solid var(--n9-nuit)!important;z-index:3}
${AG} .pap .v-now::before{left:0!important;top:-5px!important;width:8px!important;height:8px!important;background:var(--n9-nuit)!important}

/* ===== le « + » (maquette .flottant : rond foncé de 56 px) et le cadenas de la journée (.cad-jour : rond blanc de 42 px, à sa gauche) ===== */
html.v9 body #E>.v-fab{width:56px!important;height:56px!important;right:20px!important;bottom:calc(max(24px,env(safe-area-inset-bottom)) + 82px)!important;background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important;box-shadow:0 10px 24px -6px rgba(28,43,75,.45)!important}
html.v9 body #E>.v-fab svg{width:24px!important;height:24px!important}
html.v9 body #E>.jc-rond{width:42px!important;height:42px!important;right:86px!important;bottom:calc(max(24px,env(safe-area-inset-bottom)) + 89px)!important;background:#fff!important;box-shadow:0 6px 18px -6px rgba(28,43,75,.25)!important}

/* ===== le menu Jour / Semaine / Mois (maquette .menu) ===== */
html.v9 body #E .av-menu{width:220px!important;padding:6px!important;border-radius:18px!important;background:rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);
  box-shadow:0 18px 40px -10px rgba(28,43,75,.3),0 0 0 .5px rgba(28,43,75,.08)!important}
html.v9 body #E .av-menu>small{display:block;padding:8px 12px 4px!important;font:400 13px Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;letter-spacing:0!important;text-transform:none!important}
html.v9 body #E .av-menu>button{height:46px!important;min-height:0!important;padding:0 12px!important;border-radius:12px!important;font:400 17px Jost,sans-serif!important;color:var(--n9-nuit)!important;background:none!important}
html.v9 body #E .av-menu>button:active{background:rgba(31,43,64,.06)!important}
html.v9 body #E .av-menu>button>span{font-size:0!important;width:16px;height:16px;flex:none;background:currentColor;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/16px no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/16px no-repeat;opacity:0}
html.v9 body #E .av-menu>button.on>span{opacity:1}

/* ===== Mois (maquette .mois-tete : L M M J V S D juste sous « Décembre ») ===== */
${AG} .av-m.v9-m{margin-top:0!important}
${AG} .av-m.v9-m>small{padding:6px 0 0!important;line-height:19px!important}

/* ===== Semaine (maquette .sem-resume, .sem-carte) ===== */
${AG} .k:not(.v9-jour):has(+.av-g),${AG} .av-g~.k:not(.v9-jour){font:400 14px Jost,sans-serif!important;color:var(--n9-gris)!important;margin:0 -2px 10px!important;padding:0!important;text-transform:none!important;letter-spacing:0!important}
/* 14/12 (D287, Marie : « Oui, je la garde ») : 3 jours et Semaine sans le cadre blanc : la grille est posée sur le fond de l’écran, comme Jour et Mois (plus de fond blanc, d’arrondi, d’ombre ni de contour) ; plus de teinte sur la colonne du jour */
${AG} .av-g{margin-left:-10px!important;margin-right:-10px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}
${AG} .av-g>.av-tj{font:400 11.5px/1.2 Jost,sans-serif!important;color:var(--n9-gris)!important;background:none!important;border-radius:10px!important}
${AG} .av-g>.av-tj.auj{color:var(--n9-nuit)!important;font-weight:500!important;background:none!important}
${AG} .av-g.defile>.av-tj,${AG} .av-g.defile>em{position:sticky;top:0;border-radius:0!important;background:var(--v-c,#EEF3F8)!important}
${AG} .av-g.defile>em{height:54px!important}   /* le coin des heures aussi haut que la ligne des jours (54 px, fix-planning) : rien ne dépasse dessous */   /* le haut avec les jours reste collé quand on fait défiler (fix-planning le remettait en position normale : il partait avec les rendez-vous) */
${AG} .av-g>.av-tj b{width:28px!important;height:28px!important;margin:2px auto 0!important;font:500 16px/28px Jost,sans-serif!important;color:var(--n9-nuit)!important;background:none!important}
${AG} .av-g>.av-tj.auj b{background:var(--n9-nuit)!important;color:#fff!important}
${AG} .av-g>.av-tj.v9-sel:not(.auj) b{background:var(--n9-past)!important}
${AG} .av-g>.av-col.ferme{background:rgba(28,43,75,.03)!important}
${AG} .av-g .av-hh i{font:400 11px Jost,sans-serif!important;color:#98A2B3!important;font-style:normal!important}
${AG} .av-g .av-b{border-radius:4px!important;background:color-mix(in srgb,var(--n9-ciel,#C8E6FC) 55%,#fff)!important;color:var(--n9-gris)!important;padding:3px 3px 0 4px!important;box-shadow:none!important;border:0!important}
${AG} .av-g .av-b>.av-h{font:400 9.5px/1.18 Jost,sans-serif!important;color:var(--n9-nuit)!important}
${AG} .av-g .av-b>.av-n{font:500 10px/1.15 Jost,sans-serif!important;color:var(--n9-nuit)!important}
${AG} .av-g .av-b>.av-p{font:400 9.5px/1.18 Jost,sans-serif!important;color:var(--n9-gris)!important}
${AG} .av-g .av-b.bloc{background:repeating-linear-gradient(135deg,#ECEEF1 0 6px,#F7F8FA 6px 12px)!important}
html.v9 body #E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso{background:var(--n9-nuit,#1F2B40)!important;color:#fff!important}html.v9 body #E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso *{color:#fff!important}
${AG} .av-g .av-b.eg-passe{opacity:.55!important}
/* 07/12 (Marie) : le rendez-vous perso passé s'atténue lui aussi : le bleu nuit devient un bleu pâle, comme une cliente passée devient pâle */
html.v9 body #E#E .vue[data-p="ag"] .pap .pr.v-bloc.eg-passe:not(.fixp-ferme),html.v9 body #E#E .vue[data-p="ag"] .av-g .av-b.bloc.perso.eg-passe{background:color-mix(in srgb,var(--n9-nuit,#1F2B40) 30%,#fff)!important}
/* 12/12 (Marie, vidéo : « ça clignait chelou, les rendez-vous perso ») : plus de fondu de 0,3 s vers le pâli ; à chaque dessin de la semaine
   (glisser, relecture), le perso passé repartait foncé puis pâlissait en fondu = un clignotement */
${AG} .av-g .av-b.eg-suiv{background:var(--n9-bleu)!important}
${AG} .av-g .av-b.eg-suiv>span{color:#fff!important}
${AG} .av-g .av-b.eg-suiv>.av-p{color:rgba(255,255,255,.8)!important}
/* ===== les fenêtres du Planning qui montent presque jusqu'en haut (maquette .feuille : poignée, titre 24 px à gauche, ✕ rond gris) ===== */
html.v9 body #E .feuille:is(.eg-att,.eg-rdv){top:auto!important;height:calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))!important;max-height:none!important;border-radius:28px 28px 0 0!important;background:var(--n9-fond)!important;
  padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 28px)!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain}
html.v9 body #E .feuille:is(.eg-att,.eg-rdv)>.poig{position:absolute!important;top:7px!important;left:50%!important;width:38px!important;height:5px!important;margin:0 0 0 -19px!important;border-radius:3px!important;background:rgba(31,43,64,.18)!important}
html.v9 body #E .feuille:is(.eg-att,.eg-rdv) .fe-x{position:absolute!important;width:36px!important;height:36px!important;top:24px!important;right:16px!important;left:auto!important;padding:0!important;border-radius:50%!important;border:0!important;background:rgba(31,43,64,.07)!important;box-shadow:none!important;color:var(--n9-nuit)!important;font-size:0!important;display:grid!important;place-items:center;z-index:8}
html.v9 body #E .feuille:is(.eg-att,.eg-rdv) .fe-x::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
html.v9 body #E .feuille:is(.eg-att,.eg-rdv) .fe-x:active{transform:scale(.88)}
html.v9 body #E .feuille:is(.eg-att,.eg-rdv) .fc h3{font:700 20px/27.6px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:var(--n9-nuit)!important;text-align:left!important;margin:12px 48px 0 4px!important;padding:0!important;text-decoration:none!important;text-transform:none!important}

/* ===== En attente d'une place (maquette FEUILLES.attente : liste blanche, initiales, « Proposer », « Mettre en liste d’attente ») ===== */
html.v9 body #E .feuille.eg-att .fc>.sous{text-align:left!important;font:400 15px/1.35 Jost,sans-serif!important;color:var(--n9-gris)!important;margin:3px 0 0 4px!important;padding:0!important}
html.v9 body #E .feuille.eg-att .at-carte{margin:12px 0 0!important;padding:0!important;border-radius:22px!important;background:#fff!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;overflow:hidden}
html.v9 body #E .feuille.eg-att .at-p{border:0!important}
html.v9 body #E .feuille.eg-att .at-p+.at-p>.at-l{background:linear-gradient(rgba(31,43,64,.08),rgba(31,43,64,.08)) 64px 0/calc(100% - 64px) 1px no-repeat!important}
html.v9 body #E .feuille.eg-att .at-l{gap:14px!important;padding:12px 16px!important;min-height:60px;box-sizing:border-box;border:0!important;text-align:left}
html.v9 body #E .feuille.eg-att .at-av{width:40px!important;height:40px!important;flex:none;border-radius:50%!important;background:var(--n9-ciel,#C8E6FC)!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important;display:grid!important;place-items:center}
html.v9 body #E .feuille.eg-att .at-tx b{font:500 16px/20px Jost,sans-serif!important;color:var(--n9-nuit)!important}
html.v9 body #E .feuille.eg-att .at-tx span{font:400 14px/18.2px Jost,sans-serif!important;color:var(--n9-gris)!important;margin-top:2px;white-space:normal!important}
html.v9 body #E .feuille.eg-att .eg-prop{flex:none;border-radius:16px;padding:7px 14px;background:var(--n9-past,#E6F1FB);color:var(--n9-bleu,#2F4C7A);font:500 15px Jost,sans-serif;transition:transform .12s ease-out}
html.v9 body #E .feuille.eg-att .at-l:active .eg-prop{transform:scale(.94)}
html.v9 body #E .feuille.eg-att .at-act{padding:0 16px}
html.v9 body #E .feuille.eg-att .eg-att-plus{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:46px;margin:14px 0 0;border:0;border-radius:23px;background:#fff;color:var(--n9-bleu,#2F4C7A);font:500 15.5px Jost,sans-serif;cursor:pointer;transition:transform .12s ease-out}
html.v9 body #E .feuille.eg-att .eg-att-plus:active{transform:scale(.97)}
html.v9 body #E .feuille.eg-att .eg-att-plus svg{width:18px;height:18px}

/* ===== la fiche d'un rendez-vous : le nom en titre, « Appeler » et « Message » en bulles (maquette .f-actions.bulles) ===== */
html.v9 body #E .feuille.eg-rdv .fiche-t{display:block!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .sous{font:400 15px/1.35 Jost,sans-serif!important;color:var(--n9-gris)!important;margin:3px 0 0 4px!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .rv-ct{margin:3px 0 0 4px!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .ronds{display:flex!important;gap:8px!important;margin:14px 0 4px!important;position:static!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .ronds>button{flex:1!important;width:auto!important;height:40px!important;border-radius:20px!important;border:0!important;display:flex!important;align-items:center;justify-content:center;gap:6px;background:var(--n9-past,#E6F1FB)!important;box-shadow:none!important;color:var(--n9-nuit)!important;font:500 14.5px Jost,sans-serif!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .ronds>button svg{width:17px!important;height:17px!important}
html.v9 body #E .feuille.eg-rdv .fiche-t .ronds>button::after{content:attr(aria-label)}

/* ===== Nouveau rendez-vous : le titre à 24 px comme la maquette, le mois en plus petit ===== */
html.v9 body #E .feuille.v9r-nr .pq-tete h3{font-size:20px!important;line-height:27.6px!important;margin-top:-16px!important;margin-bottom:7px!important;text-align:left!important}
/* Bloquer (« Fermer mon salon ») : la fenêtre un peu plus haute, comme la maquette */
html.v9 body #E.v9-cg .feuille{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 66px)!important}
html.v9 body #E.v9-cg .feuille>.fc{padding-top:70px!important}
html.v9 body #E.v9-cg .feuille [data-su="cg-ok"]{border-radius:16px!important;margin-top:6px!important}
html.v9 body #E.v9-cg .feuille .cg-p{margin-bottom:17px!important}
html.v9 body #E .feuille.v9r-nr .pq-g{padding:0 0 4px!important;row-gap:0!important}
html.v9 body #E .feuille.v9r-nr .pq-mois b{font:700 13.5px LoginailTitre,Jost,sans-serif!important}

/* 25/12 (D531) : la cliente en cours en couleur pleine, écriture blanche ; le trait de l'heure s'arrête à elle (il barrait son nom),
   et le contour de la suivante s'efface (il revient quand personne n'est là) */
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] :is(.pap .pr,.av-g .av-b).eg-ici:not(.eg-passe){background:var(--cp-p,var(--rv-plein))!important}
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] :is(.pap .pr,.av-g .av-b).eg-ici:not(.eg-passe),html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] :is(.pap .pr,.av-g .av-b).eg-ici:not(.eg-passe) *{color:#fff!important}
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] .pap .pr.eg-ici>span>strong::before,html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] .av-g .av-b.eg-ici>.av-h::before{background:#fff!important}
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] .av-g .av-b.eg-ici{z-index:6!important}
${AG} .pap:has(>.pr.eg-ici)>.v-now{right:auto!important;width:12px!important}
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] .av-g .av-col:has(>.av-b.eg-ici)>s{right:auto!important;width:4px!important}
html.v9 body #E#E#E#E#E#E#E .vue[data-p="ag"] .pap:has(>.pr.eg-ici)>.pr.v9-suiv{box-shadow:none!important}
/* 26/12 (Marie) : la pause finie prend le gris des rendez-vous passés (--rv-clair) ; toujours rayée (D351 : les rayures = la pause) */
html.v9 body #E#E#E :is(.v-pause,.av-pz,.mjb-pz).eg-passe:not(.ps-tenu):not(.pz-tenu){background:repeating-linear-gradient(135deg,var(--rv-clair,#EAEDF2) 0 7px,color-mix(in srgb,var(--v-acc,#2F4C7A) 15%,#fff) 7px 14px)!important;color:var(--rv-pale,#6E7A8E)!important}
html.v9 body #E#E#E .v-pause.eg-passe:not(.ps-tenu){box-shadow:0 0 0 1px color-mix(in srgb,var(--v-acc,#2F4C7A) 12%,transparent)!important}
html.v9 body #E#E#E :is(.v-pause,.av-pz).eg-passe:not(.ps-tenu):not(.pz-tenu) *{color:var(--rv-pale,#6E7A8E)!important;opacity:1!important}
`;
  document.head.appendChild(st);

  /* ---------- passé pâli, prochaine cliente en foncé (maquette etat() : « passe » / « suivant ») ---------- */
  const leRdv = id => (S.rdv || []).concat(S.tous || []).find(r => String(r.id) === String(id));
  /* 07/12 (Marie : « une fois que le temps est passé pour le rdv perso, il faut qu'il soit atténué de la même manière ») :
     les rendez-vous des clientes ET les rendez-vous perso pâlissent une fois l'heure de fin passée ; les jours « Fermé » restent comme avant */
  const pali = r => !!r.cliente_id || !/^Fermé/.test(r.titre || "");
  /* 25/12 (D531) : la cliente qui est au salon en ce moment, en couleur pleine. Pas les perso, ni une cliente encaissée, absente ou annulée */
  const enCours = (r, now) => !!(r && r.cliente_id && !/^(fini|absente|annule)$/.test(r.statut) && +new Date(r.debut) <= now && +new Date(r.fin) > now);
  /* 26/12 (Marie : « les pauses, elles sont pas grisées quand le jour il passe ») : une pause finie pâlit aussi, dans les 4 vues.
     data-pfin = l'heure où elle finit, écrite par pause.js (Jour), agenda-vues.js (3 jours, Semaine) et mois-journee.js (Mois) */
  const pausesPalies = v => v.querySelectorAll("[data-pfin]").forEach(x => x.classList.toggle("eg-passe", +x.dataset.pfin <= Date.now()));
  /* 12/12 : la semaine voisine qu'on fait glisser (agenda-vues.js) arrive déjà pâlie là où il faut (avant : foncée, puis pâlie en arrivant) */
  (window.__voisinDeco = window.__voisinDeco || []).push((f, j, rdv) => { const now = Date.now(); pausesPalies(f);
    let suiv = null, t = Infinity;
    f.querySelectorAll(".av-b[data-rdv]").forEach(b => { const r = (rdv || []).find(x => String(x.id) === String(b.dataset.rdv)); b.classList.toggle("eg-passe", !!(r && pali(r) && +new Date(r.fin) <= now)); b.classList.toggle("eg-ici", enCours(r, now));
      if (r && r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), new Date()) && +new Date(r.debut) > now && +new Date(r.debut) < t) { t = +new Date(r.debut); suiv = b; } });
    f.querySelectorAll(".av-b[data-rdv]").forEach(b => b.classList.toggle("eg-suiv", b === suiv)); });
  /* 17/12 (vidéo de Marie : en glissant d'un jour à l'autre, les rendez-vous passés arrivaient en rose foncé, puis pâlissaient d'un coup) :
     la journée voisine (jour-glisse.js) est pâlie dès sa création, comme la semaine voisine */
  window.__jourVoisinDeco = el => { const now = Date.now(); pausesPalies(el);
    el.querySelectorAll(".pap>.pr[data-rdv]").forEach(x => { const r = leRdv(x.dataset.rdv); x.classList.toggle("eg-passe", !!(r && pali(r) && +new Date(r.fin) <= now)); x.classList.toggle("eg-ici", enCours(r, now)); }); };
  const marque = () => {
    const v = E.querySelector('.vue.on[data-p="ag"]:not(.jg-voisine)'); if (!v) return;
    const now = Date.now(); pausesPalies(v);
    /* Jour : un rendez-vous fini (l'heure de fin est passée) est pâli */
    v.querySelectorAll(".pap>.pr[data-rdv]").forEach(x => { const r = leRdv(x.dataset.rdv); x.classList.toggle("eg-passe", !!(r && pali(r) && +new Date(r.fin) <= now)); x.classList.toggle("eg-ici", enCours(r, now)); });
    /* Semaine : pareil, et la prochaine cliente d'aujourd'hui en foncé */
    const bs = [...v.querySelectorAll(".av-g .av-b[data-rdv]")].filter(b => !b.closest(".av-voisin")); if (!bs.length) return;   /* la semaine qui glisse : posé à sa création (plus bas) */
    let suiv = null, t = Infinity;
    bs.forEach(b => { const r = leRdv(b.dataset.rdv); const p = !!(r && pali(r) && +new Date(r.fin) <= now); b.classList.toggle("eg-passe", p); b.classList.toggle("eg-ici", enCours(r, now));
      if (r && r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), new Date()) && +new Date(r.debut) > now && +new Date(r.debut) < t) { t = +new Date(r.debut); suiv = b; } });
    bs.forEach(b => b.classList.toggle("eg-suiv", b === suiv));
  };

  /* ---------- les fenêtres qui s'ouvrent depuis le Planning ---------- */
  const JN = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const nomDuJour = ymd => { const [a, m, d] = String(ymd).split("-").map(Number); const j = new Date(a, m - 1, d), n = new Date(), dem = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
    if (memeJour(j, n)) return "Aujourd’hui"; if (memeJour(j, dem)) return "Demain"; const t = `${JN[j.getDay()]} ${j.getDate()} ${MN[j.getMonth()]}`; return t[0].toUpperCase() + t.slice(1); };
  const PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const hFr = t => t.replace(/\b(\d{1,2}):(\d{2})\b/g, (m, h, mn) => +mn ? `${+h} h ${mn}` : `${+h} h`);
  /* « · » n'est jamais un séparateur dans Loginail : une virgule à la place */
  const sansPoint = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const v = n.nodeValue; if (v.indexOf("·") < 0) continue;
      n.nodeValue = v.replace(/(Encaisser|Payé|Reçu)\s·\s/g, "$1 ").replace(/\s·\s/g, ", ").replace(/·/g, ","); } };
  const attente = fc => {
    const h3 = fc.querySelector(":scope>h3"); if (!h3 || h3.dataset.eg) return; h3.dataset.eg = "1";
    h3.classList.remove("fx-h3c"); h3.textContent = "En attente d’une place";
    const so = fc.querySelector(":scope>.sous"), vide = !fc.querySelector(".at-carte");
    if (so) { if (vide) so.textContent = "Plus personne n’attend ce jour-là."; else so.remove(); }   /* 11/12 (Marie) : plus de phrase sous le titre quand des clientes attendent */
    fc.querySelectorAll(".at-p").forEach(p => {
      const j = p.querySelector("[data-j]"), sp = p.querySelector(".at-tx span"), fl = p.querySelector(".at-fl");
      if (sp && j && !sp.dataset.eg) { sp.dataset.eg = "1"; sp.title = sp.textContent.trim().replace(/\s·\s/g, ", ");   /* tout le détail (avec « inscrite hier ») reste au survol / lecteur d'écran */
        const t = sp.textContent.split(/\s·\s/).filter(x => x && !/^inscrite/.test(x)).join(", ").replace(/(\d) (h|min)/g, "$1 $2").replace(/h (\d)/g, "h $1");
        sp.textContent = nomDuJour(j.dataset.j) + (t ? ", " + t.charAt(0).toLowerCase() + t.slice(1) : ""); }
      if (fl) fl.outerHTML = '<span class="eg-prop" aria-hidden="true">Proposer</span>';
    });
    sansPoint(fc);
    if (!fc.querySelector(".eg-att-plus")) fc.insertAdjacentHTML("beforeend", `<button type="button" class="eg-att-plus" data-atp="ajout">${PLUS}Mettre en liste d’attente</button>`);
  };
  const ficheRdv = fc => {
    const t = fc.querySelector(".fiche-t"); if (!t) return;
    const l = t.querySelectorAll(".sous:not(.fixp-date)");
    l.forEach(s => { if (/\d:\d\d/.test(s.textContent)) s.textContent = hFr(s.textContent.replace(/(\d{1,2}:\d{2})\s*[–—-]\s*(\d{1,2}:\d{2})/, "$1 à $2")); });
    sansPoint(fc);
  };
  const AIDE_M = "Pour rouvrir un jour : touche-le dans ton planning.";
  const feuilles = () => {
    /* 17/12 (vidéo de Marie) : une fenêtre qu'on ferme garde son dessin pendant qu'elle descend (avant : l'ancienne fiche se montrait) */
    if (!E.classList.contains("fe")) return;
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc");
    const att = !!(fc && E.classList.contains("fe") && (fc.querySelector(":scope>.at-carte") || /^En attente( d’une place)?$/.test((fc.querySelector(":scope>h3") || {}).textContent || "")));
    const rdv = !!(fc && E.classList.contains("fe") && fc.querySelector(".fiche-t[data-rvx]"));
    if (f) { if (f.classList.contains("eg-att") !== att) f.classList.toggle("eg-att", att); if (f.classList.contains("eg-rdv") !== rdv) f.classList.toggle("eg-rdv", rdv); }
    if (att) attente(fc);
    if (rdv) ficheRdv(fc);
    /* Bloquer (« Fermer mon salon ») : la petite phrase du bas, mot pour mot celle de la maquette */
    const a = E.classList.contains("v9-cg") && E.querySelector(".feuille .v9cg-aide"); if (a && a.textContent !== AIDE_M) a.textContent = AIDE_M;
  };
  new MutationObserver(() => { try { feuilles(); } catch (e) { console.warn(e); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* 12/12 (Marie : « ça clignait ») : posé tout de suite après le dessin (avant : à l'image suivante, le perso passé pouvait se montrer foncé) */
  new MutationObserver(() => { try { if (S.onglet === "ag") marque(); } catch (e) { console.warn(e); } })
    .observe(E, { childList: true, subtree: true });
  setInterval(() => { try { if (S.onglet === "ag" && !document.hidden) marque(); } catch (e) {} }, 30000);
})();
