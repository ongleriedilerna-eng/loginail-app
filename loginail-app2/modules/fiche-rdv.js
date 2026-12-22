/* ===== 05/12 (D218, Marie : « Je garde la nouvelle ») · fiche-rdv : la fenêtre qui s'ouvre quand on touche un rendez-vous =====
   Maquette qui fait foi : maquettes/clic-rdv-0512/ (nouvelle-fiche.js, dans le dossier Loginail).
   Chargé EN DERNIER. Ne change QUE le dessin : aucun bouton n'est déplacé dans la page (les autres modules les retrouvent là où
   ils les ont mis) ; tout est rangé par la grille CSS (display:contents + order). Mêmes data-*, mêmes écouteurs, mêmes calculs.
   · en haut : initiales + nom + « Samedi 5 décembre, 9 h à 10 h 15 » (plus le numéro écrit, plus la ligne « 9 h à 10 h 15, Pose gel, 45 € ») ;
   · 4 ronds avec le mot dessous : Appeler, Message, Déplacer, Modifier ;
   · une liste blanche : la prestation et son prix, « Ajouter autre chose », la fidélité et son « + 1 » (plus la phrase « En touchant… ») ;
   · « Encaisser 45 € » en grand, puis « C'est fini » et « Paiera plus tard » ;
   · à part, plus bas : « Elle n'est pas venue », « Annuler le rendez-vous », « Supprimer le rendez-vous » (en rouge) ;
   · la fenêtre s'arrête aux 2/3 de l'écran (au moins 500 px sur les petits iPhone, pour voir « Encaisser » ; le rendez-vous touché est entouré) et monte en grand dès qu'on fait défiler.
   09/12 (D245, Marie : « trop grand, trop de trucs… 5 ronds c'est énorme », puis « Je garde A » ; maquette maquettes/fiche-rdv-simple-0912/) :
   · la fenêtre prend juste la hauteur de ce qu'elle contient ;
   · toujours 3 ronds : Contacter, Déplacer, Modifier. Les ronds Appeler / Message / Instagram / e-mail sont cachés : « Contacter » ouvre un petit menu
     qui monte du bas, avec seulement ce qui existe pour elle (chaque ligne touche le vrai bouton caché) ;
   · fidélité sur une ligne (sans les 10 petits ronds) ;
   · rendez-vous prévu : Absence / Annuler / Supprimer regroupés dans la ligne grise « Absence, annuler ou supprimer » (même menu).
     Les autres états (fini, absence, annulé) gardent leurs lignes du bas telles quelles. */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;
  const F = "html.v9 body #E .feuille.eg-rdv.r5";
  const ITEMS = [".fc>*", ".fiche-t>*", ".ronds>*", ".rv-duo>*", ".fr-bas>*", ".fr-btns>*", ".petits>*"].map(s => F + " " + s).join(",");
  const masque = d => `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>")}")`;
  const I_DEP = masque('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M10 15h5M13 13l2 2-2 2"/>');
  const I_MOD = masque('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>');
  const I_PLUS = masque('<path d="M12 5v14M5 12h14"/>');
  const I_BULLE = masque('<path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4 3.5v-3.5h.5a2 2 0 0 1-2-2z"/>');

  const st = document.createElement("style"); st.id = "fiche-rdv-css";
  st.textContent = `
/* la fenêtre : juste la hauteur de ce qu'elle contient (D245), jamais plus haut que l'écran moins la place du haut */
${F},${F}.r5-grand{height:auto!important;max-height:calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))!important}
${F} .fc{padding-bottom:max(18px, env(safe-area-inset-bottom,0px))!important}
/* la grille : tout ce qui est dedans se range ici, ligne par ligne */
${F} .fc{display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:8px;align-items:start;text-align:left}
${F} :is(.fiche-t,.fiche-t>.ronds,.rv-duo,.fr-bas,.fr-btns,.petits){display:contents!important}
${ITEMS}{grid-column:1/-1;order:40}
/* 07/12 : la croix « qui tient » (croix-bande.js) est aussi rangée par la grille : sans ça elle tombait au milieu, sur « Encaisser ». Toujours la 1re, à droite */
${F} .fc>.fe-x.cb-tient{order:0!important;grid-column:1/-1;justify-self:end;margin-left:0!important}
${F} :is(.rv-ct,.rv-fid-n,.fiche-t .sous){display:none!important}
${F} .fr-lignes:not(:has(.fr-l+.fr-l)){display:none!important}

/* en haut : initiales, nom, jour et heure */
${F} .fiche-t>div:first-child{order:10;position:relative;min-height:46px;padding:2px 52px 0 58px;margin:12px 0 0;box-sizing:border-box}
${F} .r5-ini{position:absolute;left:0;top:0;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--n9-ciel);color:var(--n9-nuit);font:500 16px Jost,sans-serif}
${F} .r5-ini.r5-ini-cli{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
${F} .r5-ini.r5-ini-cli::after{content:"";position:absolute;inset:-6px;border-radius:50%}
${F} .r5-ini.r5-ini-cli:active{transform:scale(.92)}
/* 22/12 (Marie : « le G du nom de famille, il est coupé ») : la case du nom était trop basse et cachait le bas des g, j, p, q, y ; 6 px de place en plus, repris par la marge ; la flèche « › » (dessinée au milieu de la case) reste à sa hauteur : rien d'autre ne bouge */
${F} .fiche-t>div:first-child h3{margin:0 0 -6px!important;padding-bottom:6px!important;background-position:right 2px top 6.2px!important;font-size:22px!important;line-height:1.2!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${F} .r5-quand{margin:2px 0 0;font:400 15px/1.35 Jost,sans-serif;color:var(--n9-gris)}
${F} .r5-quand span{white-space:nowrap}
${F} .fc>.sous.r5-enl{order:12;margin:10px 0 0 58px!important;text-align:left!important;font:400 13.5px/1.35 Jost,sans-serif!important;color:var(--n9-gris)!important}

/* les 3 ronds (D245) : Contacter, Déplacer, Modifier ; le mot dessous. Les ronds de contact d'avant sont cachés (on les touche depuis le menu) */
${F} .fiche-t .ronds>button{display:none!important}
${F} :is(.rv-duo>button,.r5-ct){grid-column:span var(--r5s,4);order:20;position:relative;display:block!important;width:auto!important;height:auto!important;margin:16px 0 0!important;padding:52px 0 0!important;border:0!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;color:var(--n9-nuit)!important;font:400 12.5px/1.2 Jost,sans-serif!important;text-align:center!important;cursor:pointer;-webkit-tap-highlight-color:transparent}
/* 16/12 (Marie : « le bouton Déplacer, on le met tout à gauche, et le bouton Contacter au milieu ») : Déplacer, Contacter, Modifier */
${F} .rv-duo>[data-a="decaler"]{order:20}
${F} .r5-ct{order:21}
${F} .rv-duo>[data-rv="modifier"]{order:23}
${F} :is(.rv-duo>button,.r5-ct)::before{content:"";position:absolute;left:50%;top:0;width:46px;height:46px;margin-left:-23px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(28,43,75,.06);transition:transform .1s ease-out,background-color .1s}
${F} :is(.rv-duo>button,.r5-ct):active::before{transform:scale(.92);background:var(--n9-ciel)}
${F} :is(.rv-duo>button,.r5-ct)::after{content:"";position:absolute;left:50%;top:12px;width:22px;height:22px;margin-left:-11px;background:currentColor;-webkit-mask:var(--r5i) center/22px no-repeat;mask:var(--r5i) center/22px no-repeat}
${F} .rv-duo>[data-a="decaler"]{--r5i:${I_DEP}}
${F} .rv-duo>[data-rv="modifier"]{--r5i:${I_MOD}}
${F} .r5-ct{--r5i:${I_BULLE}}

/* la liste blanche : prestation, « Ajouter autre chose », fidélité */
${F} .fr-box{order:30;margin:16px 0 0!important;padding:0!important;background:#fff!important;border:0!important;border-radius:18px 18px 0 0!important;box-shadow:none!important;overflow:hidden}
${F} .fc:not(:has(.rv-fid)) .fr-box{border-radius:18px!important}
${F} .fr-ligne{display:flex!important;flex-wrap:wrap;align-items:center;gap:0 12px;padding:0!important;margin:0!important}
/* 22/12 (Marie : « j'arrive pas trop à bien voir l'écriture semi-renforcé, c'est pas assez visible ») : la prestation et son prix en gras, dans l'écriture des titres */
${F} .fr-ligne>b{flex:1;min-width:0;min-height:52px;display:flex;align-items:center;padding:6px 0 6px 16px;font:700 15.5px/1.25 LoginailTitre,"General Sans",Jost,sans-serif!important;letter-spacing:-.01em;color:var(--n9-nuit)!important;text-decoration:none!important}
${F} .fr-ligne>.fr-px{padding-right:16px;font:700 15.5px/1.25 LoginailTitre,"General Sans",Jost,sans-serif!important;color:var(--n9-nuit)!important}
${F} .fr-ligne>.fr-rond{order:4;flex:1 0 100%;box-sizing:border-box;min-width:0;display:flex!important;align-items:center;justify-content:flex-start!important;gap:12px;height:52px!important;margin:0!important;padding:0 16px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:inset 0 1px 0 var(--n9-trait)!important;
  color:var(--n9-bleu)!important;font:500 15px Jost,sans-serif!important;text-align:left;cursor:pointer}
${F} .fr-ligne>.fr-rond svg{width:18px!important;height:18px!important;margin:0!important;stroke-width:2!important;flex:none}
${F} .fr-ligne>.fr-rond:active{background:rgba(31,43,64,.04)!important;transform:none!important}
/* 22/12 : « Fin à 10 h 30 », − et + 10 min : les mêmes boutons que la fidélité */
${F} .fr-tp{order:4;flex:1 0 100%;box-sizing:border-box;min-width:0;min-height:52px;display:flex;align-items:center;gap:8px;padding:0 12px 0 16px;box-shadow:inset 0 1px 0 var(--n9-trait);font:400 15px Jost,sans-serif;color:var(--n9-nuit);cursor:default}
${F} .fr-tp>span{flex:1;min-width:0;font-variant-numeric:tabular-nums}
${F} .fr-tp button{position:relative;flex:none;height:34px;padding:0 14px;border:0;border-radius:17px;background:var(--n9-ciel);color:var(--n9-nuit);font:500 14px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .1s ease-out,opacity .15s}
${F} .fr-tp button[data-tpr="-10"]{width:34px;padding:0;font-size:18px;line-height:1}
${F} .fr-tp button::after{content:"";position:absolute;inset:-9px -4px}
${F} .fr-tp button:active{transform:scale(.95)}
${F} .fr-tp button:disabled{opacity:.35}
${F} .rv-fid{order:31;margin:0!important;padding:12px 16px!important;background:#fff!important;border-radius:0 0 18px 18px!important;box-shadow:inset 0 1px 0 var(--n9-trait)!important;font:400 15px Jost,sans-serif!important;color:var(--n9-nuit)!important}
${F} .fc:not(:has(.fr-box)) .rv-fid{margin-top:16px!important;border-radius:18px!important;box-shadow:none!important}
${F} .rv-fid .t small{color:var(--n9-gris)!important;font-size:13px!important}
/* D245 : la fidélité sur une ligne, sans les 10 petits ronds */
${F} .rv-fid{display:flex!important;align-items:center;justify-content:space-between;gap:12px;min-height:52px;box-sizing:border-box;padding:0 12px 0 16px!important}
${F} .rv-fid .t{display:flex;align-items:baseline;gap:8px;min-width:0}
${F} .rv-fid .t small{display:inline!important}
${F} .rv-fid .cf-mini{display:none!important}
${F} .rv-fid button{height:34px!important;padding:0 14px!important;border-radius:17px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;font:500 14px Jost,sans-serif!important}

/* les gros boutons (ceux des autres modules aussi : « Remettre le rendez-vous », « Revoir son ticket »… prennent la même forme) */
${F} .fc .btn:not([data-s="fini"]){min-height:52px;border-radius:26px!important}
${F} .fr-lignes{order:48;margin:14px 4px 0!important}
${F} .fc>.sous.r5-etat{order:35;margin:22px 0 0!important;text-align:center!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important}
${F} .fc>.sous.r5-etat.r5-fini::before{content:"";display:inline-block;width:16px;height:16px;margin:0 6px -2px 0;background:currentColor;-webkit-mask:${masque('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>')} center/16px no-repeat;mask:${masque('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>')} center/16px no-repeat}
${F} :is([data-a="encaisser"],[data-a="qr-voir"]){order:50;height:56px!important;margin:22px 0 0!important;border-radius:28px!important;font:500 17px Jost,sans-serif!important}
${F} [data-a="encaisser"]{background:var(--n9-nuit)!important;color:#fff!important}
${F} .fc>.sous:not(.r5-enl):not(.r5-etat){order:49;margin:22px 0 0!important;text-align:center!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important}
${F} .fr-btns>[data-s="fini"],${F} .fc>[data-s="fini"]{order:53;height:48px!important;margin:8px 0 0!important;border:0!important;border-radius:24px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important}
${F} .fc:has([data-dtplt]) [data-a="statut"][data-s="fini"]{grid-column:span 6}
${F} .fc:not(:has([data-a="encaisser"])) [data-a="statut"][data-s="fini"]{height:56px!important;margin-top:22px!important;border-radius:28px!important;background:var(--n9-nuit)!important;color:#fff!important;font-size:17px!important}
${F} [data-dtplt]{order:52;grid-column:span 6;height:48px!important;margin:8px 0 0!important;padding:0 8px!important;border:0!important;border-radius:24px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;
  font:500 15px Jost,sans-serif!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${F} :is([data-a="encaisser"],[data-s="fini"],[data-dtplt]):active{transform:scale(.97)}
/* 06/12 (Marie : « C'est fini doit être à droite, et c'est pas droit avec l'autre ») : « Paiera plus tard » à gauche, « C'est fini » à droite,
   les deux exactement pareils (même boîte, texte centré pareil, même hauteur, même haut) */
${F} .fc:has([data-dtplt]) :is([data-a="statut"][data-s="fini"],[data-dtplt]){display:flex!important;align-items:center;justify-content:center;align-self:start;box-sizing:border-box!important;width:auto!important;min-height:0!important;height:48px!important;margin:8px 0 0!important;padding:0 8px!important;line-height:1.2!important;vertical-align:top;position:relative!important;top:0!important;transform:none}
${F} .fc:has([data-dtplt]) :is([data-a="statut"][data-s="fini"],[data-dtplt]):active{transform:scale(.97)}

/* à part, plus bas : pas venue, annuler, supprimer */
${F} .petits>*{order:70;display:flex!important;align-items:center;justify-content:flex-start!important;width:100%!important;min-height:52px;margin:0!important;padding:0 16px!important;border:0!important;border-radius:0!important;background:#fff!important;
  color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important;text-align:left!important;text-decoration:none!important;box-sizing:border-box;cursor:pointer}
${F} .petits>*+*{box-shadow:inset 0 1px 0 var(--n9-trait)!important}
${F} .petits>:first-child{margin-top:26px!important;border-radius:18px 18px 0 0!important}
${F} .petits>:last-child{border-radius:0 0 18px 18px!important}
${F} .petits>:only-child{border-radius:18px!important}
${F} .petits>:is([data-s="annule"],[data-sr],[data-a="rdv-suppr"],.sr-b){color:#B23A3A!important}
${F} .petits>[data-s="prevu"]{color:var(--n9-bleu)!important}
${F} .petits>*:active{background:#F1F4F8!important}
/* D245 : rendez-vous prévu = les 3 lignes rangées dans « Absence, annuler ou supprimer » */
${F} .fc.r5-range .petits>*{display:none!important}
${F} .r5-plus{order:70;grid-column:1/-1;display:flex;align-items:center;justify-content:center;min-height:48px;margin:14px 0 0;border:0;border-radius:24px;background:none;
  color:var(--n9-gris);font:500 15px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
${F} .r5-plus:active{background:rgba(28,43,75,.05)}

/* D245 : le petit menu (Contacter ; Absence, annuler ou supprimer) : depuis le 15/12 (D305), c'est la bulle de bulle-rdv.js */

/* le rendez-vous touché, entouré dans le planning */
html.v9 body #E .r5-choisi{box-shadow:inset 0 0 0 2px var(--n9-nuit)!important}
@media (prefers-reduced-motion:reduce){${F}{transition:none}}
`;
  document.head.appendChild(st);

  const ini = n => String(n || "").replace(/^@+/, "").trim().split(/\s+/).map(m => m[0] || "").join("").slice(0, 2).toUpperCase() || "?";
  const hDit = d => d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  const texte = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const libelle = (b, t) => { if (!b) return; const n = [...b.childNodes].reverse().find(x => x.nodeType === 3 && x.textContent.trim()); if (n) { if (n.textContent !== t) n.textContent = t; } else if (!b.children.length) texte(b, t); };
  let choisi = null, fe = null;

  /* D245 : le petit menu ; chaque ligne touche le vrai bouton (caché) de la fenêtre.
     15/12 nuit (D305, Marie : « Je garde A ») : c'est la bulle blanche qui monte du bas (bulle-rdv.js), croix à droite, plus de « Fermer » à part ;
     la question d'après (annuler, supprimer, absence) s'affiche dans la même bulle. */
  const menu = (tete, sous, lignes, source, pres) => { if (window.__bulle) __bulle.menu({ tete, sous, lignes, source, pres }); };
  const MOTS = { tel: "Appeler", sms: "Envoyer un message", https: "Voir son Instagram", mailto: "Lui écrire un e-mail" };
  const ICS = { tel: "tel", sms: "sms", https: "insta", mailto: "mail" };
  const contacts = fc => [...fc.querySelectorAll(".fiche-t .ronds>button")].map(b => { const k = (b.dataset.href || "").split(":")[0]; return { mot: MOTS[k] || b.getAttribute("aria-label") || b.textContent.trim(), ic: ICS[k] || "autre", vrai: b }; });
  const numero = fc => { const el = fc.querySelector(".rv-ct"); if (!el) return ""; const d = document.createElement("div"); d.innerHTML = el.innerHTML.split(/<br\s*\/?>/i)[0]; const t = d.textContent.trim(); return t === "Pas de numéro" ? "" : t; };
  const petits = fc => [...fc.querySelectorAll(".petits>*")].map(b => {
    const s = b.querySelector(".as-sous"), mot = [...b.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join("").trim() || b.textContent.trim();
    const suppr = b.hasAttribute("data-sr") || b.dataset.a === "rdv-suppr" || b.classList.contains("sr-b");
    return { mot, sous: s ? s.textContent.trim() : "", vrai: b, rouge: b.dataset.s === "annule" || suppr, ic: b.dataset.s === "absente" ? "absence" : b.dataset.s === "annule" ? "annuler" : suppr ? "supprimer" : "autre" };
  });

  const marque = id => {
    const t = id ? [...E.querySelectorAll('.vue.on [data-rdv="' + id + '"]')].find(x => x.offsetParent) : null;
    if (t === choisi) return;
    if (choisi) choisi.classList.remove("r5-choisi");
    choisi = t || null;
    if (!choisi) return;
    choisi.classList.add("r5-choisi");
  };

  /* 16/12 : on a glissé vers le haut : la fenêtre monte en grand (ressort sans rebond, comme une feuille d'iPhone) et l'historique se voit */
  const histoMonte = f => {
    f._histoOuvert = true; f._r5monte = true;
    const doux = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const h = f.getBoundingClientRect().height;
    f.style.setProperty("max-height", h + "px", "important");
    f.style.setProperty("max-height", "calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))", "important");
    const plein = f.getBoundingClientRect().height;   /* la hauteur d'arrivée */
    f.style.setProperty("max-height", h + "px", "important"); f.offsetHeight;
    if (doux) f.style.setProperty("transition", "max-height .36s cubic-bezier(.2,.9,.3,1)", "important");
    f.style.setProperty("max-height", plein + "px", "important");
    const hm = f.querySelector(".fc>.hi-mini");
    if (hm) { hm.style.transition = doux ? "opacity .25s ease-out" : ""; hm.style.opacity = ""; }
    setTimeout(() => { if (!f._r5monte) return; f._r5monte = false; f._r5max = ""; f.style.removeProperty("transition"); f.style.removeProperty("max-height"); }, doux ? 400 : 0);
  };

  /* 22/12 (Marie : « quand j'appuie sur plus autre chose, ça m'enlève le prénom… faut pas que ça me bouge ») : ouvrir une liste dans la fiche
     (« Ajouter autre chose », changer la prestation) fige la hauteur de la fenêtre : le nom et la ligne touchée restent où ils sont, la liste
     s'ouvre dessous et se fait défiler. Tenu jusqu'à la fermeture. La case « Chercher » rend la hauteur (il faut la place du clavier). */
  const estFige = f => { const g = f._r5fige; if (g && !g.box.isConnected) f._r5fige = null; return f._r5fige; };
  window.__figeFiche = box => { const f = box && box.closest(".feuille.r5"); if (!f || estFige(f) || f._histoOuvert) return;
    f._r5fige = { box, h: f.getBoundingClientRect().height }; f._r5max = f._r5fige.h + "px"; f.style.setProperty("max-height", f._r5max, "important"); };
  window.__libereFiche = box => { const f = box && box.closest(".feuille.r5"); if (!f || !estFige(f)) return;
    f._r5fige = null; f._r5max = ""; f._histoOuvert = true; f.style.removeProperty("max-height"); };

  const range = () => {
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc");
    const contenu = !!(fc && fc.querySelector(".fiche-t[data-rvx]")), rdv = contenu && E.classList.contains("fe");
    /* 17/12 (vidéo de Marie : « des petits bugs ») : la fenêtre qu'on ferme descend encore 1/4 de seconde. Avant, elle perdait son dessin
       dès la croix touchée : l'ancienne fiche (« Modifier », « Déplacer », texte souligné) se montrait pendant la descente.
       Elle le garde maintenant jusqu'en bas ; tout repart de zéro à la prochaine ouverture. */
    if (!rdv && contenu && f.classList.contains("r5")) { f._r5ferme = true; if (choisi) marque(null); return; }
    if (!rdv) { if (f && (f._r5max || f._r5id)) { f._r5max = ""; f._r5id = ""; f._histoOuvert = f._r5monte = false; f.style.removeProperty("max-height"); f.style.removeProperty("transition"); }
      if (f && f.classList.contains("r5")) f.classList.remove("r5", "r5-grand"); if (choisi) marque(null); return; }   /* la bulle se ferme seule avec la fiche (bulle-rdv.js) */
    if (!f.classList.contains("eg-rdv")) return;   /* egal-planning pose eg-rdv : on attend son tour */
    if (f._r5ferme) { f._r5ferme = false; f._r5max = ""; f._r5id = ""; f._histoOuvert = f._r5monte = false; f.style.removeProperty("max-height"); f.style.removeProperty("transition"); f.classList.remove("r5", "r5-grand"); }
    if (!f.classList.contains("r5")) { f.classList.add("r5"); f.classList.remove("r5-grand"); f.scrollTop = 0; }
    /* 07/12 (Marie : « supprimer le rdv s'affiche pas, je dois descendre… ça le fait sur Céline et pas sur Morgane ») :
       si le rendez-vous a plus de lignes que les 2/3 de l'écran, la fenêtre s'ouvre tout de suite en grand : tout se voit, jusqu'à « Supprimer ». */
    if (!f.classList.contains("r5-grand") && f.scrollHeight > f.clientHeight + 2) { f.style.transition = "none"; f.classList.add("r5-grand"); f.offsetHeight; f.style.transition = ""; }
    if (fe !== f) { fe = f; f.addEventListener("scroll", () => {
      if (f.classList.contains("r5") && f.scrollTop > 6 && !f.classList.contains("r5-grand")) f.classList.add("r5-grand");
      if (f.classList.contains("r5") && f.scrollTop > 6 && !f._histoOuvert && !estFige(f) && f.style.getPropertyValue("max-height")) histoMonte(f);
    }, { passive: true }); }
    /* 16/12 (Marie : « ça s'affiche en normal et après d'un coup ça s'affiche en grand pour m'afficher l'historique ; il faut que ça s'affiche
       en normal et que ce soit uniquement si je glisse que l'historique s'affiche ») : l'historique (historique.js) arrive du serveur APRÈS
       l'ouverture et faisait grandir la fenêtre d'un coup. Il reste maintenant sous le bas : la fenêtre garde la hauteur de ce qu'elle
       contient sans lui ; quand on glisse vers le haut, elle monte en grand et on le voit. */
    const id0 = (fc.querySelector("[data-id]") || {}).dataset?.id || "";
    if (f._r5id !== id0) { f._r5id = id0; f._histoOuvert = false; }
    const hm = fc.querySelector(":scope>.hi-mini");
    const fige = estFige(f);
    if (fige) { const v = fige.h + "px"; if (f._r5max !== v || !f.style.getPropertyValue("max-height")) { f._r5max = v; f.style.setProperty("max-height", v, "important"); } if (hm && hm.style.opacity) hm.style.opacity = ""; }
    else if (hm && !f._histoOuvert) {
      hm.style.display = "none"; const sans = f.scrollHeight; hm.style.display = "";
      const v = `min(${sans}px, calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px)))`;
      if (f._r5max !== v) { f._r5max = v; f.style.setProperty("max-height", v, "important"); }
      if (hm.style.opacity !== "0") hm.style.opacity = "0";   /* rien ne dépasse à moitié en bas : il apparaît quand on glisse */
    } else if (f._r5max && !f._r5monte) { f._r5max = ""; f.style.removeProperty("max-height"); }

    const id = (fc.querySelector("[data-id]") || {}).dataset?.id || "";
    const r = (S.rdv || []).find(x => x.id === id) || (S.cloche || []).find(x => x.id === id);
    /* en haut : initiales + « jour, heure » */
    const bloc = fc.querySelector(".fiche-t>div:first-child"), h3 = bloc && bloc.querySelector("h3");
    if (bloc && h3) {
      let i = bloc.querySelector(".r5-ini"); if (!i) { i = document.createElement("span"); i.className = "r5-ini"; i.setAttribute("aria-hidden", "true"); bloc.prepend(i); }
      texte(i, ini(h3.textContent));
      /* 15/12 (Marie : « quand je clique sur le CL, ça m'ouvre sa fiche ») : le rond des initiales ouvre la fiche de la cliente,
         comme son nom à côté. Un créneau bloqué (« Dentiste ») n'a pas de fiche : son rond ne fait rien. */
      const cli = !!h3.dataset.cli;
      if (i.classList.contains("r5-ini-cli") !== cli) {
        i.classList.toggle("r5-ini-cli", cli);
        if (cli) { i.setAttribute("role", "button"); i.removeAttribute("aria-hidden"); i.setAttribute("aria-label", "Ouvrir sa fiche"); }
        else { i.removeAttribute("role"); i.removeAttribute("aria-label"); i.setAttribute("aria-hidden", "true"); }
      }
      const jour = (bloc.querySelector(".fixp-date") || {}).textContent || (r ? (d => { const t = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); return t.charAt(0).toUpperCase() + t.slice(1); })(new Date(r.debut)) : "");
      const h = r ? hDit(new Date(r.debut)) + " à " + hDit(new Date(r.fin)) : "";
      let p = bloc.querySelector(".r5-quand"); if (!p) { p = document.createElement("p"); p.className = "r5-quand"; h3.after(p); }
      if (p.textContent !== (h ? jour + ", " + h : jour)) { p.textContent = h ? jour + ", " : jour; if (h) { const sp = document.createElement("span"); sp.textContent = h; p.append(sp); } }   /* l'heure ne se coupe jamais au milieu */
    }
    /* les petites lignes grises : « Réservé en ligne… » sous le nom, « Rendez-vous fini » au-dessus des boutons */
    fc.querySelectorAll(":scope>.sous").forEach(s => {
      const t = s.textContent.trim(), enl = /^Réservé en ligne/.test(t), etat = /^(Rendez-vous fini|Pas venue|Absence|Annulé)/.test(t);
      if (s.classList.contains("r5-enl") !== enl) s.classList.toggle("r5-enl", enl);
      if (s.classList.contains("r5-etat") !== etat) s.classList.toggle("r5-etat", etat);
      const fini = /^Rendez-vous fini/.test(t); if (s.classList.contains("r5-fini") !== fini) s.classList.toggle("r5-fini", fini);
    });
    /* les mots de la maquette */
    libelle(fc.querySelector(".fr-ligne>.fr-rond"), "Ajouter autre chose");
    libelle(fc.querySelector("[data-dtplt]"), "Paiera plus tard");
    libelle(fc.querySelector('.petits>[data-a="statut"][data-s="absente"]'), "Absence");
    /* D245 : un seul rond « Contacter » (s'il y a un moyen de la joindre) */
    const cts = contacts(fc); let ct = fc.querySelector(":scope>.r5-ct");
    if (cts.length && !ct) {
      ct = document.createElement("button"); ct.type = "button"; ct.className = "r5-ct"; ct.textContent = "Contacter";
      ct.onclick = () => { const p = ((fc.querySelector("h3") || {}).textContent || "").trim().split(/\s+/)[0]; menu("Contacter " + p, numero(fc), contacts(fc), ct, true); };   /* 16/12 : le menu sort du bouton, plus du bas de l'écran */
      fc.append(ct);
    } else if (!cts.length && ct) ct.remove();
    /* D245 : rendez-vous prévu (la ligne « Absence » existe) = les lignes du bas rangées dans un seul bouton gris */
    const prevu = !!fc.querySelector('.petits>[data-s="absente"]'); let pl = fc.querySelector(":scope>.r5-plus");
    if (fc.classList.contains("r5-range") !== prevu) fc.classList.toggle("r5-range", prevu);
    if (prevu && !pl) { pl = document.createElement("button"); pl.type = "button"; pl.className = "r5-plus"; pl.textContent = "Absence, annuler ou supprimer"; pl.onclick = () => menu(((fc.querySelector(".fiche-t h3") || {}).textContent || "").replace(/[›>]/g, "").trim(), "", petits(fc), pl); fc.append(pl); }
    else if (!prevu && pl) pl.remove();
    /* combien de ronds en haut (2 quand Déplacer n'existe pas : rendez-vous fini) : chacun prend 12 / n colonnes */
    const n = String(12 / (Math.min(4, fc.querySelectorAll(":scope>.r5-ct, .rv-duo>button").length) || 4));
    if (fc.style.getPropertyValue("--r5s") !== n) fc.style.setProperty("--r5s", n);
    marque(id);
  };

  /* 15/12 : toucher le rond des initiales = toucher le nom (la fiche de la cliente s'ouvre, avec ‹ pour revenir au rendez-vous) */
  E.addEventListener("click", e => {
    const i = e.target.closest && e.target.closest(".feuille.r5 .r5-ini.r5-ini-cli"); if (!i) return;
    const h3 = i.parentElement && i.parentElement.querySelector("h3[data-cli]"); if (!h3) return;
    e.preventDefault(); e.stopPropagation(); h3.click();
  }, true);

  new MutationObserver(() => { try { range(); } catch (e) { console.warn(e); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
})();
