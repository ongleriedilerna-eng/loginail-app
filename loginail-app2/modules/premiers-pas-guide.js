/* ===== 19/12 (D345, Marie : « il faut la guider », « 3 étapes avec plus tard », puis « Oui, code tout ») : LES PREMIERS PAS GUIDÉS =====
   Maquette validée : site/idees/premiers-pas-guides-1912/index.html (version A, boutons bleu nuit).
   - Après la visite, un écran plein : une étape à la fois (1 Tes prestations · 2 Tes clientes · 3 Tes rendez-vous déjà prévus),
     la barre des 3 étapes en haut et « Plus tard » à droite. « Plus tard » = son Accueil, où la carte « Tes premiers pas · Reprendre »
     la ramène à la 1re étape pas faite (premiers-pas.js).
   - 1 · Tes prestations : les prestations que presque tout le monde fait, à cocher ; prix et durée se changent d'un toucher ;
     « La tienne » EN HAUT : elle l'écrit, elle arrive cochée et le curseur passe dans son prix (Marie : « une autre, tu l'as mise en bas »).
     Rien n'est perdu entre deux (cochées, prix, durées). Pas de « semi-permanent pieds » (Marie : « des fois c'est pas ça »).
   - 19/12 soir (Marie : « il faut aussi l'étape des horaires », « elle va dans Réglages pour ses autres réglages ») : 2 · Tes horaires
     (les jours d'un toucher, De … à …, « Je ferme le midi » ; dans le même brouillon que Mon site › Horaires) ; à la fin, « Retour » (24/12, Marie : « elle va pas cliquer dessus direct » ; avant : « Voir mes réglages »).
   - 2 · Tes clientes : la même fenêtre que Clientèle (contacts / fichier / à la main), egal-clientes.js.
   - 3 · Tes rendez-vous : « Les écrire » (une ligne par rendez-vous : Cliente | Jour | Heure) ou « Les dicter » (rdv-dicte.js).
     Les écrire : sous la case touchée, les propositions (ses clientes dès 2 lettres, les jours, les heures) ; un toucher = rempli + case d'après.
     Le jour : « 2212 » → 22/12, le / se met tout seul (4 à 9 = un seul chiffre). L'heure : 1 (ou 0) attend le 2e chiffre (14 → 14 h),
     2 à 9 = le h tout de suite (9 → 9 h), puis les minutes (945 → 9 h 45) et la ligne d'après. La prestation se met toute seule
     (la 1re de sa liste) et se change sous la ligne. Une cliente qui n'existe pas encore est ajoutée à Clientes.
   Ce qui est fait se lit dans ses vraies données (premiers-pas.js : etat) : rien de plus à garder. Pour tous les salons, toutes les couleurs. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const PP = () => window.__pp;
  const SV = (d, n = 30, w = 1.7) => `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    flacon: '<path d="M10 3h4v4h-4z"/><path d="M8.5 7h7l1.5 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z"/><path d="M7 13h10"/>',
    clientes: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 5.2a3.3 3.3 0 0 1 0 6.6M18 14.8c1.9.6 3.1 2.3 3.5 5.2"/>',
    agenda: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
    coche: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    crayon: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    colle: '<rect x="8.5" y="8.5" width="11" height="11.5" rx="2.2"/><path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H6.7a2.2 2.2 0 0 0-2.2 2.2v7.1a2.2 2.2 0 0 0 2.2 2.2h1.8"/>',
    micro: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    photo: '<path d="M4 8h3l1.6-2.4h6.8L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>'
  };
  const ETAPES = [
    { k: "pr", ico: "flacon", titre: "Tes prestations", phrase: "Tes poses, remplissages et leurs prix. Ton planning et ta dictée les reprennent tout seuls.", bouton: "Ajouter mes prestations", encore: "Ajouter une autre prestation",
      voix: "On commence par tes prestations.", dit: "Les plus courantes sont déjà écrites.<br>Tu coches les tiennes et tu mets tes prix.", bravo: ["C’est noté.", "Ton planning les connaît déjà. On passe à tes horaires ?"] },   /* 21/12 (D384) : le guide qui parle (voix, dit) et répond (bravo) */
    { k: "ho", ico: "horloge", titre: "Tes horaires", phrase: "Tes jours et tes heures. Tes clientes réservent seulement dedans.", bouton: "Mettre mes horaires", encore: "Les changer",
      voix: "Maintenant, tes horaires.", dit: "Tes jours et tes heures.<br>Tes clientes ne réservent que dedans.", bravo: ["Parfait.", "On ramène tes clientes ?"] },
    { k: "cl", ico: "clientes", titre: "Tes clientes", phrase: "Depuis ton téléphone, un fichier ou à la main. Rien à retaper.", bouton: "Ajouter mes clientes", pas: "pas1", encore: "En ajouter d’autres",
      voix: "On ramène tes clientes.", dit: "Écris déjà celles de cette semaine. Les autres viendront petit à petit.", bravo: ["Elles sont là.", "Plus qu’une étape : tes rendez-vous déjà prévus."],
      une: ["Une seule cliente ?", "OK, on a compris : t’as eu la flemme.<br>T’inquiète, tu mettras les autres plus tard."] },   /* 23/12 (Marie : « elles sont là, mais c'est quand il y en a plusieurs […] on a compris que t'as eu la flemme ») : une seule = ce mot-là */
    { k: "rdv", ico: "agenda", titre: "Tes rendez-vous déjà prévus", phrase: "Écris-les ou dicte-les. Les rappels SMS partiront tout seuls.", bouton: "Ajouter mes rendez-vous", pas: "pas2", encore: "En ajouter d’autres",
      voix: "Et tes rendez-vous déjà prévus.", dit: "Écris-les ou dicte-les.<br>Les rappels SMS partiront tout seuls.", bravo: ["Tout y est.", "Ton planning est à jour."] }];
  window.__ppEtapes = ETAPES;
  const FIN = ETAPES.length;   /* 19/12 soir (Marie : « il faut aussi l'étape des horaires ») : 4 étapes, puis « Tout est prêt » */
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

  const st = document.createElement("style");
  st.textContent = `
html body #E .ppg{position:absolute;inset:0;z-index:75;background:#fff;color:#1C2B4B;display:flex;flex-direction:column;font-family:Jost,sans-serif;transform:translateY(100%);transition:transform .5s cubic-bezier(.32,.72,0,1)}
html body #E .ppg.on{transform:none}
html body #E .ppg button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}
html body #E .ppg-h{flex:none;display:flex;align-items:center;gap:14px;padding:calc(env(safe-area-inset-top,0px) + 18px) 20px 0}
html body #E .ppg-bar{flex:1;display:flex;gap:6px}
html body #E .ppg-bar i{flex:1;height:4px;border-radius:4px;background:#E3EAF3;position:relative;overflow:hidden}
html body #E .ppg-bar i::after{content:"";position:absolute;inset:0;background:#1C2B4B;transform:scaleX(0);transform-origin:0 50%;transition:transform .45s cubic-bezier(.32,.72,0,1)}
html body #E .ppg-bar i.ok::after{transform:none}
html body #E .ppg .ppg-tard{font-weight:500;font-size:15px;color:#5B6478;padding:8px 0 8px 6px}
html body #E .ppg-tard:active{opacity:.6}
html body #E .ppg-pages{position:relative;flex:1;overflow:hidden}
html body #E .ppg-p{position:absolute;inset:0;display:flex;flex-direction:column;padding:0 24px calc(env(safe-area-inset-bottom,0px) + 24px);transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .45s cubic-bezier(.32,.72,0,1)}
html body #E .ppg-p.avant{transform:translateX(-30%);opacity:0;pointer-events:none}
html body #E .ppg-p.apres{transform:translateX(100%);pointer-events:none}
html body #E .ppg-c{flex:1;min-height:0;overflow-y:auto;scrollbar-width:none;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:9vh}
html body #E .ppg-c::-webkit-scrollbar{display:none}
html body #E .ppg-ico{flex:none;width:76px;height:76px;border-radius:24px;background:#EEF6FD;display:grid;place-items:center;color:#2F4C7A;margin-bottom:22px}
html body #E .ppg-n{font-weight:500;font-size:13px;line-height:1;letter-spacing:.04em;color:#5B6478;margin-bottom:8px}
html body #E .ppg-c h2{margin:0;font:700 27px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.025em;color:#1C2B4B;max-width:320px;text-wrap:balance}
html body #E .ppg-c p{margin:10px 0 0;font-size:16.5px;line-height:1.45;color:#5B6478;max-width:310px;text-wrap:balance}
html body #E .ppg-l{width:100%;margin-top:26px;display:flex;flex-direction:column;gap:8px}
html body #E .ppg-li{display:flex;align-items:center;gap:12px;background:#F3F6FA;border-radius:16px;padding:12px 14px;text-align:left;animation:ppgentre .45s cubic-bezier(.32,.72,0,1) both}
html body #E .ppg-li .ok{width:26px;height:26px;border-radius:13px;background:#1C2B4B;color:#fff;display:grid;place-items:center;flex:none}
html body #E .ppg-li b{flex:1;min-width:0;font-weight:500;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html body #E .ppg-li small{color:#5B6478;font-size:14px;white-space:nowrap}
@keyframes ppgentre{from{opacity:0;transform:translateY(10px) scale(.98)}}
html body #E .ppg-b{flex:none;display:flex;flex-direction:column;gap:6px;padding-top:10px}
html body #E .ppg .ppg-g,html body #E .fc .ppg-g{height:54px;border-radius:16px;background:#1C2B4B;color:#fff;font-weight:500;font-size:17px;transition:transform .1s;width:100%;border:0;font-family:Jost,sans-serif;cursor:pointer}
html body #E .ppg-g:active{transform:scale(.97)}
html body #E .ppg .ppg-2{height:46px;font-weight:500;font-size:16px;color:#2F4C7A}
html body #E .ppg-2:active{opacity:.6}
html body #E .ppg-p.fin .ppg-c{justify-content:center;padding-top:0;margin-top:-40px}
html body #E .ppg-p.fin .ppg-ico{background:#1C2B4B;color:#fff;border-radius:38px}
html body #E .ppg-c p .ppg-ligne{display:block;margin-top:8px}html body #E .ppg-c p b{font-weight:600;color:#1C2B4B}
@media (max-height:700px){html body #E .ppg-c{padding-top:18px}html body #E .ppg-ico{width:56px;height:56px;border-radius:18px;margin-bottom:14px}html body #E .ppg-ico svg{width:26px;height:26px}
  html body #E .ppg-c h2{font-size:23px}html body #E .ppg-c p{font-size:15px;margin-top:6px}html body #E .ppg-l{margin-top:14px}html body #E .ppg-li{padding:10px 12px}
  html body #E .ppg .ppg-g{height:50px}html body #E .ppg .ppg-2{height:42px}html body #E .ppg-p{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 16px)}}
/* 24/12 : les 3 façons d'ajouter ses clientes */
html body #E .ppg-fa{flex:none;width:100%;display:flex;flex-direction:column;gap:10px}
html body #E .ppg .ppg-fa button{display:flex;align-items:center;gap:14px;width:100%;min-height:64px;padding:10px 16px;border-radius:18px;background:#EEF6FD;text-align:left;font-weight:500;font-size:17px;line-height:1.25;color:#1C2B4B;transition:transform .1s,background .15s}
html body #E .ppg .ppg-fa button:active{transform:scale(.97);background:#DCEDFB}
html body #E .ppg-fa svg{flex:none;color:#2F4C7A}html body #E .ppg-fa span{flex:1;min-width:0}html body #E .ppg-fa svg:last-child{color:#8A97AD}
html body #E .ppg .ppg-fa button:first-child{background:#1C2B4B;color:#fff;min-height:78px}html body #E .ppg .ppg-fa button:first-child:active{background:#2A3C63}
html body #E .ppg-fa button:first-child svg{color:#C8E6FC}html body #E .ppg-fa small{display:block;margin-top:2px;font-weight:400;font-size:15px;color:#C8E6FC}
@media (max-width:350px){html body #E .ppg .ppg-fa button{padding-left:12px;padding-right:12px;gap:10px}}
@media (max-height:700px){html body #E .ppg-fa{gap:8px}html body #E .ppg .ppg-fa button{min-height:54px;font-size:16px}html body #E .ppg .ppg-fa button:first-child{min-height:62px}}
/* les fenêtres du bas (dans la feuille de l'appli) */
html body #E .fc .ppf-corps{padding:12px 16px 0}
html body #E .fc .ppf-sous{margin:4px 2px 12px;font-size:15px;line-height:1.4;color:#5B6478;text-align:center;text-wrap:balance}
html body #E .fc .ppf-aj{display:flex;align-items:center;gap:10px;margin:0 0 6px;padding:6px 6px 6px 12px;border-radius:14px;background:#F3F6FA}
html body #E .fc .ppf-aj input{all:unset;flex:1;min-width:0;height:38px;font:400 16px Jost,sans-serif;color:#1C2B4B;-webkit-text-fill-color:#1C2B4B}
html body #E .fc .ppf-aj input::placeholder{color:#98A2B3;-webkit-text-fill-color:#98A2B3}
html body #E .fc .ppf-aj button{flex:none;height:34px;padding:0 14px;border-radius:17px;border:0;background:#1C2B4B;color:#fff;font:500 14.5px Jost,sans-serif;cursor:pointer}
html body #E .fc .ppf-plus{width:24px;height:24px;flex:none;border-radius:12px;display:grid;place-items:center;color:#2F4C7A;box-shadow:inset 0 0 0 1.5px #C5CEDB;font-size:18px;line-height:1}
html body #E .fc .ppf-l{cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;padding:9px 8px;border-radius:14px;text-align:left;transition:background .15s;-webkit-tap-highlight-color:transparent}
html body #E .fc .ppf-l+.ppf-l{margin-top:2px}
html body #E .fc .ppf-l.on{background:#EEF6FD}
html body #E .fc .ppf-c{width:24px;height:24px;flex:none;border-radius:12px;box-shadow:inset 0 0 0 1.5px #C5CEDB;display:grid;place-items:center;color:transparent;transition:background .15s,box-shadow .15s}
html body #E .fc .ppf-l.on .ppf-c{background:#1C2B4B;box-shadow:none;color:#fff}
html body #E .fc .ppf-l b{flex:1;min-width:0;font:500 16px/1.25 Jost,sans-serif;color:#1C2B4B;text-wrap:balance}
html body #E .fc .ppf-du{appearance:none;-webkit-appearance:none;flex:none;height:34px;border:0;border-radius:10px;background:#F3F6FA;padding:0 8px;font:400 14px Jost,sans-serif;color:#5B6478;text-align:center;text-align-last:center;outline:none;cursor:pointer}
html body #E .fc .ppf-l.on .ppf-du{background:#fff;color:#1C2B4B}
html body #E .fc .ppf-px{all:unset;box-sizing:border-box;flex:none;width:52px;height:34px;border-radius:10px;background:#F3F6FA;padding:0 6px;text-align:right;font:400 15px Jost,sans-serif;color:#1C2B4B;-webkit-text-fill-color:#1C2B4B}
html body #E .fc .ppf-l.on .ppf-px{background:#fff}
html body #E .fc .ppf-px:focus{box-shadow:inset 0 0 0 1.5px #2F4C7A}
html body #E .fc .ppf-l em{font-style:normal;color:#5B6478;font-size:14px;margin-left:-4px}
html body #E .fc .ppg-g{margin-top:14px}
html body #E .fc .ppg-g:not(.pret){background:#E9EEF5;color:#5B6478}
html body #E .fc .ppf-ch{display:flex;align-items:center;gap:14px;padding:14px 4px;border:0;border-top:1px solid #EEF2F7;background:none;width:100%;text-align:left;font:inherit;color:#1C2B4B;cursor:pointer}
html body #E .fc .ppf-ch:first-of-type{border-top:0}
html body #E .fc .ppf-ch .i{width:42px;height:42px;border-radius:13px;background:#EEF6FD;display:grid;place-items:center;color:#2F4C7A;flex:none}
html body #E .fc .ppf-ch b{display:block;font:500 16.5px Jost,sans-serif}html body #E .fc .ppf-ch small{display:block;color:#5B6478;font-size:14px}
html body #E .fc .ppf-ch .chev{margin-left:auto;color:#A9B2C1}
html body #E .fc .ppf-ch:active{background:#F3F6FA;border-radius:14px}
html body #E .fc .ppr-tab{background:#fff;border:1px solid #E6ECF3;border-radius:18px;overflow:hidden;text-align:left}
html body #E .fc .ppr-l+.ppr-l,html body #E .fc .ppr-sug+.ppr-l{border-top:1px solid #EEF2F7}
html body #E .fc .ppr-g{display:grid;grid-template-columns:1.35fr 1.1fr .8fr}
html body #E .fc .ppr-g input{all:unset;box-sizing:border-box;min-width:0;width:100%;height:50px;padding:0 8px 0 14px;font:400 16px Jost,sans-serif;color:#1C2B4B;-webkit-text-fill-color:#1C2B4B;cursor:text;transition:background .15s}
html body #E .fc .ppr-g input+input{box-shadow:inset 1px 0 0 #EEF2F7;padding-left:10px}
html body #E .fc .ppr-g input::placeholder{color:#A9B2C0;-webkit-text-fill-color:#A9B2C0}
html body #E .fc .ppr-g input:focus{background:#E6F1FB}
html body #E .fc .ppr-p:empty{display:none}
html body #E .fc .ppr-p{padding:0 10px 10px}
html body #E .fc .ppr-p select{appearance:none;-webkit-appearance:none;height:30px;border:0;border-radius:10px;background:#EEF6FD;color:#2F4C7A;padding:0 12px;font:400 13.5px Jost,sans-serif;outline:none}
html body #E .fc .ppr-sug{display:none;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px 12px;background:#F6F9FC;border-top:1px solid #EEF2F7}
html body #E .fc .ppr-sug.on{display:flex}html body #E .fc .ppr-sug::-webkit-scrollbar{display:none}
html body #E .fc .ppr-sug button{flex:none;height:40px;padding:0 15px;border-radius:20px;background:#fff;border:1px solid #DDE5EF;font:400 15.5px Jost,sans-serif;color:#1C2B4B;white-space:nowrap;cursor:pointer}
html body #E .fc .ppr-sug span{font-size:14px;color:#5B6478;padding:6px 4px}
html body #E .fc .ppf-l b{word-break:normal;overflow-wrap:normal;hyphens:none}
@media (max-width:360px){html body #E .fc .ppf-l{gap:7px;padding:9px 4px}html body #E .fc .ppf-l b{font-size:15px}html body #E .fc .ppf-du{padding:0 5px;font-size:13px}html body #E .fc .ppf-px{width:42px;font-size:14px}}
/* 19/12 nuit (Marie : « je préférais avant », « ça se met en grand ») : comme la maquette validée, la fenêtre est blanche et prend la place de ce qu'elle montre */
html body #E .feuille.feuille.feuille:has(.fc .ppf),html body #E .feuille.feuille.feuille:has(.fc .eg-imp){top:auto!important;height:auto!important;max-height:calc(100% - 54px)!important;overflow-y:auto;background:#fff!important}
html body #E .feuille:has(.fc .ppf) .v9a-liste,html body #E .feuille:has(.fc .eg-imp) .v9a-liste{background:#F3F6FA}
html body #E .feuille .ppf-corps,html body #E .feuille .eg-imp{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 18px)}
/* les options, et « la tienne » en bas */
html body #E .fc .ppf-etat{margin:0;min-height:0;font:400 14px/1.35 Jost,sans-serif;color:#2F4C7A;text-align:center;text-wrap:balance}
html body #E .fc .ppf-etat.on{margin:6px 4px 8px}
html body #E .fc .ppf-l .ppf-pl{font-style:normal;color:#5B6478;font-size:14px;margin-right:-6px}
html body #E .fc .ppf-aj{margin:12px 0 0}
/* 21/12 soir (D384) : Tes prestations en deux côtés qu'on glisse (Prestations / Options) ; sélecteur = celui de egal-fermer.js (D373) */
html body #E .fc .ppf2{padding-bottom:0}
html body #E .fc .ppf-l.on .ppf-px:placeholder-shown{box-shadow:inset 0 0 0 1.5px #E3A15C}
/* le vide sous la fenêtre (66 à 70 px, prévu pour d'autres fenêtres) : ici le bouton est collé en bas, il garde sa propre marge */
html body #E .feuille.feuille.feuille:has(.fc .ppf2){padding-bottom:0!important}
html body #E .fc .ppf-seg{position:relative;display:flex;margin:8px 16px 10px;padding:3px;border-radius:99px;background:rgba(28,43,75,.07);touch-action:pan-y;user-select:none;-webkit-user-select:none}
html body #E .fc .ppf-seg button{all:unset;box-sizing:border-box;position:relative;z-index:1;flex:1 1 0;min-width:0;height:36px;border-radius:99px;text-align:center;color:#6E7A8E;font:400 15px/36px Jost,sans-serif;white-space:nowrap;cursor:pointer;transition:color .25s;-webkit-tap-highlight-color:transparent}
html body #E .fc .ppf-seg button::before{content:"";position:absolute;inset:-6px 0}
html body #E .fc .ppf-seg button.on{color:#1C2B4B;font-weight:500}
html body #E .fc .ppf-seg button:active{transform:none}
html body #E .fc .ppf-seg button:focus-visible{outline:2px solid #2F4C7A;outline-offset:-2px}
html body #E .fc .ppf-pouce{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/2);border-radius:99px;background:#fff;box-shadow:0 3px 8px -3px rgba(28,43,75,.28),0 0 0 .5px rgba(28,43,75,.05);will-change:transform;pointer-events:none}
html body #E .fc .ppf-pg{display:flex;align-items:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y}
html body #E .fc .ppf-pg::-webkit-scrollbar{display:none}
html body #E .fc .ppf-pp{flex:0 0 100%;min-width:0;box-sizing:border-box;padding:0 16px 10px;scroll-snap-align:start;scroll-snap-stop:always}
html body #E .fc .ppf-bas{position:sticky;bottom:0;z-index:2;padding:4px 16px max(12px,calc(env(safe-area-inset-bottom,0px) + 4px));background:#fff}
html body #E .fc .ppf-bas::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:10px;background:linear-gradient(rgba(255,255,255,0),#fff);pointer-events:none}
html body #E .fc .ppf-bas .ppg-g{margin-top:0}
html body #E .fc .ppf-tard{margin:6px 0 0;font:400 14px/1.3 Jost,sans-serif;color:#5B6478;text-align:center;text-wrap:balance}
html body #E .fc .ppf2 .ppf-aj{margin-top:8px}
/* 22/12 : pendant qu'elle écrit « La tienne », la liste à cocher s'efface ; le champ et ses propositions restent en haut, au-dessus du clavier */
html body #E .fc .ppf-pp.ecrit .ppf-liste,html body #E .fc .ppf-pp.ecrit .ppf-sous,html body #E .fc .ppf-pp.ecrit .ppf-etat{display:none}
html body #E .fc .ppf-pp.ecrit .ppf-aj{margin-top:2px}
/* 24/12 (Marie : « ça m'a mis tout en haut […] j'arrive pas à voir ce que j'écris ») : après « Ajouter », sa ligne seule prend la place où elle écrivait, au-dessus du clavier */
html body #E .fc .ppf-pp.ecrit.prix .ppf-liste{display:block}
html body #E .fc .ppf-pp.ecrit.prix .ppf-l:not(.ici){display:none}
html body #E .fc .ppf-pp.ecrit.prix .ppf-l.ici{margin-top:0}
html body #E .fc .ppf-pp.ecrit.prix .ppf-aj{margin-top:8px}
html body #E .fc .ppf-pp.ecrit.prix .ppf-sug{display:none}
html body #E .fc .ppf.ecrit1 .v9s-tete p{display:none}
/* 24/12 (Marie : « quand je mets 2 heures […] ça me remet toutes les autres prestations au lieu de juste me remettre le petit trait bleu ») : les durées, à la place du champ « La tienne », pile sa hauteur : rien ne bouge */
html body #E .fc .ppf-pp.dure .ppf-aj{display:none}
html body #E .fc button.ppf-du{min-width:65px}@media (max-width:360px){html body #E .fc button.ppf-du{min-width:50px}}
html body #E .fc .ppf-dus{display:flex;align-items:center;gap:8px;height:50px;margin-top:8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;animation:ppfDus .16s ease-out}
html body #E .fc .ppf-dus::-webkit-scrollbar{display:none}
html body #E .fc .ppf-dus button{flex:none;height:40px;padding:0 15px;border-radius:20px;background:#fff;border:1px solid #DDE5EF;font:400 15.5px Jost,sans-serif;color:#1C2B4B;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
html body #E .fc .ppf-dus button:active{transform:scale(.97)}
html body #E .fc .ppf-dus button.on{background:#1C2B4B;border-color:#1C2B4B;color:#fff}
@keyframes ppfDus{from{opacity:0}}
html body #E .fc .ppf-sug{margin:12px 2px 6px}
/* les horaires, jour par jour */
html body #E .ppr-neuve{animation:ppgentre .22s cubic-bezier(.32,.72,0,1) both}
@media (prefers-reduced-motion:reduce){html body #E .ppg,html body #E .ppg-p,html body #E .ppg-bar i::after{transition:none}html body #E .ppg-li,html body #E .ppr-neuve{animation:none}}`;
  document.head.appendChild(st);

  /* ---------- ce qui est déjà là (ses vraies données) ---------- */
  const fait = i => { const p = PP(); return !!(p && p.etat()[i]); };
  const premier = () => { const i = ETAPES.findIndex((x, k) => !fait(k)); return i < 0 ? FIN : i; };
  const HJ = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const horaires = () => { const b = (typeof brouillon === "function" && brouillon()) || {}; return b.horaires || (S.site && S.site.donnees && S.site.donnees.horaires) || []; };
  const hm = t => { const [h, m] = String(t || "").split(":").map(Number); return hTxt(h * 60 + (m || 0)); };
  const JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const hTxt = m => `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`;
  const vraiesCli = () => (S.clientes || []).filter(c => !c.exemple);
  const rdvAVenir = () => { const vus = new Set(), a = new Date(); a.setHours(0, 0, 0, 0);
    return (S.tous || []).concat(S.rdv || []).filter(r => r && !r.exemple && r.clientes && r.statut !== "annule" && new Date(r.debut) >= a && !vus.has(r.id) && vus.add(r.id))
      .sort((x, y) => new Date(x.debut) - new Date(y.debut)); };
  function liste(i) {
    const k = ETAPES[i].k;
    if (k === "ho") { const H = horaires(), j = H.map((x, n) => x ? n : -1).filter(n => n >= 0); if (!j.length) return [];
      const memes = j.every(n => H[n].d === H[j[0]].d && H[n].f === H[j[0]].f);
      if (!memes) return j.map(n => [HJ[n], `${hm(H[n].d)} à ${hm(H[n].f)}`]);
      const suite = j.every((n, q) => !q || n === j[q - 1] + 1) && j.length > 2, x = H[j[0]];
      return [[suite ? `Du ${HJ[j[0]].toLowerCase()}. au ${HJ[j[j.length - 1]].toLowerCase()}.` : j.map(n => HJ[n]).join(", "), `${hm(x.d)} à ${hm(x.f)}`]]
        .concat(x.pd ? [["Fermé le midi", `${hm(x.pd)} à ${hm(x.pf)}`]] : []); }
    if (k === "pr") { const L = typeof prestasDispo === "function" ? prestasDispo() : [];
      return L.slice(0, 5).map(p => [p.nom, duree(+p.duree || 60) + (p.prix != null ? " · " + euros(p.prix) : "")]).concat(L.length > 5 ? [[`Et ${L.length - 5} autre${L.length > 6 ? "s" : ""}`, ""]] : []); }
    if (k === "cl") { const n = vraiesCli().length; return n ? [[`${n} cliente${n > 1 ? "s" : ""}`, "dans ta liste"]] : []; }
    const R = rdvAVenir(); return R.slice(0, 4).map(r => { const d = new Date(r.debut); return [nomRdv(r), `${JC[d.getDay()].replace(".", "")} ${d.getDate()} · ${hTxt(d.getHours() * 60 + d.getMinutes())}`]; })
      .concat(R.length > 4 ? [[`Et ${R.length - 4} autre${R.length > 5 ? "s" : ""}`, ""]] : []);
  }

  /* 24/12 (D457, Marie : « j'ai peur qu'elle a trop la flemme », « il vaut mieux qu'elles les écrivent à la main, je trouve ça hyper intuitif », puis « Celles de la semaine ») :
     « On ramène tes clientes. » montre tout de suite les 3 façons de faire, « à la main » en premier et conseillé (une fenêtre de moins à passer). Maquette : site/idees/clientes-flemme-2312. */
  const ICCL = {
    main: '<path d="M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM9 3.5v17M12.5 8.5h3.5M12.5 12h3.5"/>',
    contacts: '<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.8 18.6h2.4"/>',
    fichier: '<rect x="4" y="4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="4" width="6.6" height="6.6" rx="2"/><rect x="4" y="13.4" width="6.6" height="6.6" rx="2"/><rect x="13.4" y="13.4" width="6.6" height="6.6" rx="2"/>'
  };
  const facons = () => `<div class="ppg-fa">${[["main", "Les écrire à la main<small>C’est ce qu’on te conseille</small>"], ["contacts", "Depuis mon téléphone"], ["fichier", "Depuis Planity ou ailleurs"]]
    .map(([k, x]) => `<button data-ppg="cl-facon" data-k="${k}">${SV(ICCL[k], 25)}<span>${x}</span>${SV(IC.chev, 17, 2.2)}</button>`).join("")}</div>`;
  function ajouteCl(k) {
    if (k === "main" && typeof window.importMain === "function") return window.importMain();
    cache("pp-b", "s5", "plusieurs").click();   /* la fenêtre de Clientèle (egal-clientes.js), et tout de suite la bonne ligne */
    const l = E.querySelector(`.fc .eg-imp [data-eg-imp="${k}"]`); if (l) l.click();
  }

  /* ---------- le guide ---------- */
  let PASSE = 0;   /* 21/12 nuit (D384) : le moment où le guide passe tout seul à la suite ; pendant ce temps, la page ne se redessine pas */
  let G = null;   /* { z, n } */
  const sig = i => JSON.stringify([liste(i), fait(i)]);
  function page(i) {
    if (i === FIN) return `<div class="ppg-p fin" data-i="${FIN}"><div class="ppg-c"><div class="ppg-ico">${SV(IC.coche, 38, 2.2)}</div><h2>À toi de jouer, patronne.</h2><p>On te laisse gérer ton salon.<span class="ppg-ligne">Rappels, fidélité, caisse : le reste se règle dans <b>Réglages</b>, quand tu veux.</span></p></div><div class="ppg-b"><button class="ppg-g" data-ppg="fini">C’est parti</button><button class="ppg-2" data-ppg="retour">Retour</button></div></div>`;
    const e = ETAPES[i], L = liste(i), ok = fait(i) && (L.length || e.k === "pr");
    /* 21/12 (D384, Marie : « on a l'impression qu'on n'est plus là ») : pas encore fait = on lui parle (voix, dit) ; elle vient d'ajouter = on lui répond (bravo) ; passé sans rien = le titre simple */
    const [T1, T2] = ok && L.length && e.bravo ? (e.une && vraiesCli().length === 1 ? e.une : e.bravo) : ok || (fait(i) && e.pas) ? [e.titre, e.phrase] : [e.voix || e.titre, e.dit || e.phrase];
    const choixCl = e.k === "cl" && !ok && !fait(i);
    return `<div class="ppg-p" data-i="${i}" data-sig="${esc(sig(i))}"><div class="ppg-c"><div class="ppg-ico">${SV(IC[e.ico], 34)}</div><div class="ppg-n">Étape ${i + 1} sur ${FIN}</div><h2>${T1}</h2><p>${T2}</p>
      <div class="ppg-l">${L.map(x => `<div class="ppg-li"><span class="ok">${SV(IC.coche, 15, 2.6)}</span><b>${esc(x[0])}</b><small>${esc(x[1])}</small></div>`).join("")}</div>${choixCl ? facons() : ""}</div>
      <div class="ppg-b">${choixCl ? `<button class="ppg-2" data-ppg="pas">Je débute, je n’en ai pas encore</button>` : ok || (fait(i) && e.pas) ? `<button class="ppg-g" data-ppg="suite">Continuer</button><button class="ppg-2" data-ppg="ouvre">${e.encore}</button>`
        : e.k === "pr" ? `<button class="ppg-g" data-ppg="ouvre">Ajouter mes prestations à la main</button><button class="ppg-2" data-ppg="pr-dicter">Dicter mes prestations</button>`   /* 21/12 nuit (Marie : « ajouter mes prestations à la main ou ajouter mes prestations en photo […] elle a les deux et elle a pas un gros carré avec la photo ») ;
           « à la main » en bleu : ça marche à tous les coups (Marie : « ajouter mes prestations en photo, faut vraiment que ça marche bien »).
           23/12 (Marie : « je l'ai fait en photo et ça a pas marché […] il faut plutôt ajouter en mode dictée ») : « Dicter » remplace « en photo » (presta-dicte.js) */
        : `<button class="ppg-g" data-ppg="ouvre">${e.bouton}</button>${e.pas ? `<button class="ppg-2" data-ppg="pas">Je n’en ai pas encore</button>` : `<button class="ppg-2" style="visibility:hidden" tabindex="-1">.</button>`}`}</div></div>`;
  }
  function barre() { if (!G) return; [...G.z.querySelectorAll(".ppg-bar i")].forEach((b, k) => b.classList.toggle("ok", G.n === FIN || fait(k)));
    G.z.querySelector(".ppg-tard").style.visibility = G.n === FIN ? "hidden" : ""; }
  function dessine(i, sens) {
    const P = G.z.querySelector(".ppg-pages"), vieux = P.querySelector(".ppg-p:not(.avant)"); G.n = i;
    const recule = sens < 0;   /* « Retour » : la page d'avant revient de la gauche, celle-ci repart à droite, d'où elle est venue ; la nouvelle est toujours la 1re que les autres trouvent */
    P.insertAdjacentHTML(recule ? "afterbegin" : "beforeend", page(i)); const nv = recule ? P.firstElementChild : P.lastElementChild;
    if (vieux && recule && !RM()) { nv.classList.add("avant"); void nv.offsetWidth; nv.classList.remove("avant"); vieux.classList.add("apres"); setTimeout(() => vieux.remove(), 460); }
    else if (vieux && sens && !RM()) { nv.classList.add("apres"); void nv.offsetWidth; nv.classList.remove("apres"); vieux.classList.add("avant"); setTimeout(() => vieux.remove(), 460); }
    else if (vieux) vieux.remove();
    barre();
  }
  /* ce qui vient d'être ajouté : la page se met à jour (sans bouger) */
  function maj() { if (!G || !G.z.isConnected || G.n === FIN || rdvNotes(1)) return; const P = G.z.querySelector(".ppg-pages"), v = P.querySelector(".ppg-p:not(.avant)"); if (!v) return;
    if (!(PASSE && Date.now() - PASSE < 600) && v.dataset.sig !== sig(G.n)) v.outerHTML = page(G.n); barre(); }
  function ouvreGuide(i) {
    if (G && G.z.isConnected) { dessine(i == null ? premier() : i, 0); return; }
    const z = document.createElement("div"); z.className = "ppg"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Tes premiers pas");
    z.innerHTML = `<div class="ppg-h"><div class="ppg-bar">${"<i></i>".repeat(FIN)}</div><button class="ppg-tard" data-ppg="tard">Plus tard</button></div><div class="ppg-pages"></div>`;
    E.appendChild(z); G = { z, n: 0 }; dessine(i == null ? premier() : i, 0); document.documentElement.classList.add("ppg-on");
    PP() && PP().note("guide");
    requestAnimationFrame(() => requestAnimationFrame(() => z.classList.add("on")));
  }
  /* 24/12 (Marie : « À toi de jouer, patronne […] au lieu de me mettre dans accueil, ça m'a mis dans planning ») : « Sur mon planning » met le Planning
     derrière le guide (ecrire-planning.js) ; en partant, on arrive donc toujours sur l'Accueil, en haut (ou là où on le demande). */
  function fermeGuide(fini, ou) {
    if (!G) return; const z = G.z; G = null; S.onglet = ou || "acc"; z.classList.remove("on"); document.documentElement.classList.remove("ppg-on");
    if (fini && PP()) PP().fini(); else PP() && PP().note("tard");
    setTimeout(() => z.remove(), RM() ? 0 : 520); try { rendu(); } catch (e) {}
    const vu = E.querySelector(":scope>.vue.on"); if (vu) vu.scrollTop = 0;
  }
  /* 21/12 nuit (D384, Marie : « il faut aller au plus vite […] qu'elle n'ait pas besoin d'appuyer sur continuer […] un message en mode plus que 3 étapes ») :
     après ses prestations, comme déjà après ses horaires, le guide passe tout seul à l'étape suivante ; plus de page « C'est noté. » ni de « Continuer ».
     Le mot qui répond (le premier de `bravo`) et ce qui reste sont dans le bandeau du haut, qui s'en va tout seul : pas d'écran d'attente en plus. */
  const resteDit = i => { const r = ETAPES.filter((x, k) => k !== i && !fait(k)).length, b = (ETAPES[i].bravo || [""])[0];
    return (b + " " + (r > 1 ? `Plus que ${r} étapes.` : r === 1 ? "Plus qu’une étape." : "")).trim() + " ✓"; };
  const auGuide = k => !!(G && G.z.isConnected && ETAPES[G.n] && ETAPES[G.n].k === k);
  const passe = () => { PASSE = Date.now(); setTimeout(() => { PASSE = 0; if (G && G.z.isConnected && G.n !== FIN) suite(); }, 380); };   /* à appeler AVANT rendu() : sinon la page se redessine en « C'est noté. / Continuer » un quart de seconde */
  function suite() { const n = G.n; let k = n + 1; while (k < FIN && fait(k)) k++; dessine(Math.min(FIN, k), 1); }
  /* 24/12 (Marie : « à partir du moment où elle a appuyé sur J'ai fini […] tu la mets directement dans À toi de jouer, patronne ») : ses rendez-vous notés
     (sur son planning, écrits, collés ou dictés), plus de page « Tout y est. / Continuer / En ajouter d'autres » : la dernière page tout de suite.
     RDV0 : combien elle en avait en ouvrant ; RECULE : sortie du planning par la flèche ‹, elle n'a pas dit qu'elle avait fini → l'étape reste là. */
  let RDV0 = null, RECULE = false;
  addEventListener("pointerdown", e => { RECULE = !!(e.target.closest && e.target.closest(".pe-ret")); }, true);
  function rdvNotes(sens) {
    if (RDV0 == null || RECULE || !auGuide("rdv") || E.classList.contains("pe") || rdvAVenir().length <= RDV0) return false;
    RDV0 = null; dessine(FIN, sens); return true;
  }
  /* l'enregistrement a raté pour tous (plus de réseau) : on ne lui dit pas que c'est fini, l'étape revient */
  const planningFini = () => { if (G && G.n === FIN && !fait(FIN - 1)) dessine(FIN - 1, 0); else maj(); };
  /* 20/12 : la création du site ouvre la même fenêtre « Tes prestations » quand il n'y en a aucune ; fin() la prévient quand c'est enregistré */
  let PRFIN = null;
  window.__ppGuide = { ouvre: ouvreGuide, ferme: fermeGuide, maj, prestations: fin => { PRFIN = fin || null; feuillePr(); }, dicter: fin => { PRFIN = fin || null; dictePr(); } };   /* 23/12 : dicter = la voix, puis cette même fenêtre avec tout coché */

  /* ---------- 2 · Tes horaires : les jours d'un toucher, les heures une seule fois (comme la plupart des prothésistes) ---------- */
  /* 24/12 (Marie : « Épurée ») : la liste des horaires est commune à toute l'appli (horaires-epures.js) ; un jour par ligne, ses heures, sa pause */
  function feuilleHor() {
    ouvre(`<div class="v9s ppf"><div class="v9s-tete"><h3>Tes horaires</h3><p>Allume tes jours, règle tes heures.</p></div><div class="ppf-corps">${__horaires.html(__horaires.etat(horaires(), true), { neuf: true, bas: '<button type="button" class="ppg-g pret" data-ppg="hor-ok">Enregistrer mes horaires</button>' })}</div></div>`);
  }
  function enrHor() {
    const fc = E.querySelector(".fc"), e = __horaires.de(fc); if (!e) return; const err = t => __horaires.dit(fc, t);
    if (!e.j.some(x => x.on)) return err("Allume au moins un jour.");
    const b = (typeof brouillon === "function" && brouillon()) || {};
    b.horaires = __horaires.lire(e);
    try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (x) { return err("Ça n’a pas marché, réessaie."); }
    if (S.site && S.site.donnees) S.site.donnees.horaires = b.horaires;
    const ici = auGuide("ho"); if (ici) passe(); ferme(); try { rendu(); } catch (x) {} dit(ici ? resteDit(G.n) : "Horaires enregistrés");
    if (!ici) maj();   /* Marie : « ça sert à rien de me refaire appuyer sur Continuer » */
  }

  /* ---------- 1 · Tes prestations ---------- */
  /* 19/12 nuit (Marie : « il y a les prestations classiques et il y a les options aussi ») : les options les plus courantes (rangées comme dans Mon site › Options) */
  /* 25/12 (Marie : « en options tu mets French, puis nail art niveau 1, 2, 3, puis freestyle 1, 2, 3 ») : un NIVEAU = un prix pour toute la pose, jamais par ongle (prestations-detail.js, parOngle) */
  const OPTIONS = [["French", 10, 15], ["Nail art niveau 1", 5, 15], ["Nail art niveau 2", 10, 30], ["Nail art niveau 3", 15, 45],
    ["Freestyle niveau 1", 20, 30], ["Freestyle niveau 2", 30, 45], ["Freestyle niveau 3", 40, 60], ["Chrome", 10, 10], ["Strass et bijoux", 5, 5], ["Baby boomer", 10, 15], ["Allongement", 10, 15]];
  const estOpt = n => { const L = window.LOGI_PRESTA; return !!(L && L.estPlus && L.estPlus({ nom: n })); };
  /* 25/12 (Marie : « mets celles-là, vu que c'est ce qu'on fait le plus ») : les 6 premières, leur ordre, leurs prix et leurs durées sont les siens.
     Jamais « + » dans un nom : il sépare les prestations dans le titre d'un rendez-vous. */
  const COURANTES = [["Extension Gel-X (américaine)", 60, 90], ["Extension capsule gel", 55, 90], ["Remplissage gel", 50, 60], ["Dépose/repose Gel-X", 70, 105],
    ["Semi-permanent", 30, 45], ["Dépose gel", 20, 30], ["Gainage", 40, 60], ["Manucure", 25, 45]];
  const DU = [5, 10, 15, 30, 45, 60, 75, 90, 105, 120, 150, 180];
  let PRL = null;
  const dus = d => DU.includes(d) ? DU : DU.concat(d).sort((a, b) => a - b);
  const choixDu = (d, k) => `<select class="ppf-du" data-ppk="${k}" aria-label="Durée">${dus(d).map(x => `<option value="${x}"${x === d ? " selected" : ""}>${duree(x)}</option>`).join("")}</select>`;
  const btnPr = () => { const a = PRL.filter(x => x.on && !x.opt).length, o = PRL.filter(x => x.on && x.opt).length, n = a + o, pl = (k, m) => `${k} ${m}${k > 1 ? "s" : ""}`;
    if (o) return [n, a ? `Ajouter ${pl(a, "prestation")} et ${pl(o, "option")}` : `Ajouter ${o > 1 ? "ces " + o + " options" : "cette option"}`];   /* ce qui est coché de l'autre côté ne se voit pas : le bouton le dit */
    return [n, n ? `Ajouter ${n > 1 ? "ces " + n + " prestations" : "cette prestation"}` : "Touche celles que tu fais"]; };
  /* 21/12 soir (D384, Marie : « d'un côté les prestations et d'un côté les options […] on swipe avec le doigt à gauche et à droite », « Oui, deux côtés »).
     Les deux listes sont deux pages qui DÉFILENT pour de vrai : le doigt les tient 1:1, l'élan, la butée et le « je la rattrape en route » sont ceux du téléphone.
     Le sélecteur gris est celui de « Fermer mon salon » (egal-fermer.js) ; son rond blanc n'a pas de mouvement à lui : il est posé d'après les pages,
     donc il suit le doigt aussi, et ne peut pas se décaler. On peut aussi toucher un mot, ou tirer le rond (les pages suivent). */
  let PG = 0, TIRE2 = 0;   /* le côté regardé (0 prestations, 1 options) ; quand on a lâché le rond */
  function suisPages(pg) {
    const seg = pg.parentElement.querySelector(".ppf-seg"), pouce = seg.querySelector(".ppf-pouce"), bs = [...seg.querySelectorAll("button")];
    const pose = () => { const W = pg.clientWidth; if (!W) return; const q = Math.max(0, Math.min(1, pg.scrollLeft / W)); pouce.style.transform = `translateX(${(q * 100).toFixed(2)}%)`;
      const i = q > .5 ? 1 : 0; if (i !== PG) { PG = i; bs.forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); }); } };
    pg.addEventListener("scroll", pose, { passive: true }); pose();
    let T = null;
    seg.addEventListener("pointerdown", e => { const r = seg.getBoundingClientRect(), k = (seg.offsetWidth / (r.width || 1)) || 1, w = pouce.offsetWidth, x = (e.clientX - r.left) * k - 3, a = pg.scrollLeft / (pg.clientWidth || 1) * w;
      if (x < a - 4 || x > a + w + 4) return;   /* on ne tire que si le doigt est posé sur le rond ; ailleurs, c'est un simple toucher */
      T = { id: e.pointerId, x0: e.clientX, k, w, s0: pg.scrollLeft, bouge: false, pts: [[e.clientX, e.timeStamp]] }; });
    seg.addEventListener("pointermove", e => { if (!T || e.pointerId !== T.id) return; const d = (e.clientX - T.x0) * T.k;
      if (!T.bouge) { if (Math.abs(d) < 6) return; T.bouge = true; try { seg.setPointerCapture(T.id); } catch (_) {} pg.style.scrollSnapType = "none"; }
      pg.scrollLeft = T.s0 + d * (pg.clientWidth / T.w); T.pts.push([e.clientX, e.timeStamp]); if (T.pts.length > 5) T.pts.shift(); });
    const lache = e => { if (!T || e.pointerId !== T.id) return; const t = T; T = null; if (!t.bouge) return; TIRE2 = Date.now();
      const W = pg.clientWidth || 1, a = t.pts[0], z = t.pts[t.pts.length - 1], v = z[1] > a[1] ? (z[0] - a[0]) * t.k / (z[1] - a[1]) * 1000 : 0;
      const x = pg.scrollLeft / W * t.w + (v / 1000) * .99 / (1 - .99), i = x > t.w / 2 ? 1 : 0;   /* où le lancer l'emmène (la même projection que egal-fermer.js) */
      pg.scrollTo({ left: i * W, behavior: RM() ? "auto" : "smooth" });
      const fin = () => { pg.style.scrollSnapType = ""; pg.removeEventListener("scrollend", fin); }; pg.addEventListener("scrollend", fin); setTimeout(fin, 600); };
    seg.addEventListener("pointerup", lache); seg.addEventListener("pointercancel", lache);
  }
  function vaCote(i) { if (Date.now() - TIRE2 < 350) return; const pg = E.querySelector(".fc .ppf-pg"); if (pg) pg.scrollTo({ left: i * pg.clientWidth, behavior: RM() ? "auto" : "smooth" }); }
  /* 22/12 (Marie, retour de Lylian : « pour ajouter les prestations à la main, je veux qu'on fasse comme dans Réglages : il y a déjà marqué les plus demandées,
     et à peine j'appuie sur un M, ça propose manucure, manucure russe, manucure semi-permanent ») : le champ « La tienne » propose comme « Nouvelle prestation »
     de Réglages (presta-suggestions.js : la même liste, la même recherche, les mêmes pastilles). Dès qu'elle touche le champ, la liste à cocher s'efface :
     le champ est en haut, « Les plus demandées » juste dessous, donc au-dessus du clavier. Un toucher = la prestation arrive cochée avec sa durée,
     le curseur dans son prix. Une prestation déjà dans la liste (pas cochée) reste proposée : la toucher coche sa ligne, sans doublon. */
  const SUG = `<div class="ps-sug ppf-sug" aria-label="Propositions" hidden><div class="ps-t">Les plus demandées</div><div class="ps-l"></div></div>`;
  const platP = s => { const L = window.LOGI_PRESTA; return L && L.plat ? L.plat(s) : String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); };
  function ecritPr(pp) { if (pp.classList.contains("ecrit")) return false;
    const fe = pp.closest(".ppf"), ph = fe && fe.querySelector(".v9s-tete p"), h = pp.offsetHeight + (ph ? ph.offsetHeight : 0);
    pp.classList.add("ecrit"); if (fe) fe.classList.add("ecrit1"); pp.style.minHeight = h + "px"; return true; }
  function sugPr(inp) {
    const f = inp.closest(".ppf-aj"), pp = inp.closest(".ppf-pp"), box = pp && pp.querySelector(".ppf-sug"), L = window.LOGI_PRESTA; if (!f || !box || !PRL || !L || !L.suggere) return;
    /* champ vide : seulement des idées NOUVELLES (rien de ce qui est déjà dans sa liste, coché ou pas) ; dès une lettre : tout ce qui colle, sauf ce qui est déjà coché.
       5 au plus, et la phrase du haut s'efface : 3 rangées de pastilles tiennent au-dessus du clavier d'un iPhone (haut du clavier vers 516 sur 852). */
    const opt = !!f.dataset.opt, q = inp.value, r = L.suggere(q, opt ? "plus" : "presta", new Set(PRL.filter(x => q.trim() ? x.on : true).map(x => platP(x.n)))).slice(0, 5);
    /* la fenêtre garde sa hauteur (elle ne saute pas) : la place de la liste et de la phrase du haut reste là, le champ remonte juste sous « Prestations / Options » */
    pp.classList.remove("prix");
    if (ecritPr(pp)) { const y = inp.getBoundingClientRect().top; if (y < 110 || y > 340) try { f.scrollIntoView({ block: "center" }); } catch (e) {} }
    box.hidden = !r.length; box.querySelector(".ps-t").hidden = !!q.trim();
    box.querySelector(".ps-l").innerHTML = r.map(x => `<button type="button" data-ppg="pr-sug" data-n="${esc(x.nom)}" aria-label="${esc(x.nom)}">${x.html}</button>`).join("");
  }
  /* 25/12 (Marie, photo de son iPhone : le trait bleu clignotait bien plus bas que « La tienne ») : la case ne remontait qu'une fois touchée (focusin),
     et l'iPhone avait déjà dessiné son trait là où elle était avant. Maintenant tout se range D'ABORD, le trait se pose ENSUITE, dans le même toucher (le clavier s'ouvre). */
  const vaBouger = inp => { const pp = inp.closest(".ppf-pp"); return !!pp && (!pp.classList.contains("ecrit") || pp.classList.contains("prix")); };
  function ecritIci(inp) { sugPr(inp); inp.focus({ preventScroll: true }); }
  function finSugPr(inp) { setTimeout(() => { if (!inp.isConnected) return; const pp = inp.closest(".ppf-pp"), a = document.activeElement; if (!pp || !pp.classList.contains("ecrit") || a === inp && (!inp.classList.contains("ppf-px") || pp.classList.contains("prix"))) return;
      if (a && pp.contains(a) && (a.classList.contains("ppf-nv") || pp.classList.contains("prix") && a.closest(".ppf-l.ici"))) return;   /* du nom au prix, du prix à la durée ou à la prestation d'après */
      const box = pp.querySelector(".ppf-sug"), fe = pp.closest(".ppf"), l = pp.querySelector(".ppf-l.ici"), vu = pp.classList.contains("prix");
      pp.classList.remove("ecrit", "prix"); fermeDu(pp); if (l) { const d = l.querySelector("button.ppf-du"), k = +l.dataset.ppl; if (d && PRL && PRL[k]) d.outerHTML = choixDu(PRL[k].d, k); } pp.style.minHeight = ""; if (fe) fe.classList.remove("ecrit1"); if (box) box.hidden = true;
      if (l) { l.classList.remove("ici"); if (vu) try { l.scrollIntoView({ block: "center" }); } catch (e) {} } }, 250); }
  /* 24/12 (Marie : « le temps, peut-être qu'elle veut le changer en premier ») : le menu du téléphone prenait le curseur au prix, le clavier se fermait,
     et toute la liste revenait. Sur la ligne qu'elle écrit, la durée est un bouton : ses durées s'ouvrent dessous, le curseur reste dans le prix, le clavier reste ouvert. */
  function fermeDu(pp) { const z = pp.querySelector(".ppf-dus"); if (z) { z.remove(); const f = pp.closest(".feuille"); if (f && pp.classList.contains("prix")) f.scrollTop = 0; } pp.classList.remove("dure"); const b = pp.querySelector("button.ppf-du"); if (b) b.setAttribute("aria-expanded", "false"); }
  function ouvreDu(b) {
    const l = b.closest(".ppf-l"), pp = b.closest(".ppf-pp"), x = PRL[+l.dataset.ppl]; if (!x) return; if (pp.classList.contains("dure")) return fermeDu(pp);
    l.insertAdjacentHTML("afterend", `<div class="ppf-dus" role="group" aria-label="Durée de ${esc(x.n)}">${dus(x.d).map(d => `<button type="button" data-ppg="pr-du" data-d="${d}"${d === x.d ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${duree(d)}</button>`).join("")}</div>`);
    pp.classList.add("dure"); b.setAttribute("aria-expanded", "true");
    const z = pp.querySelector(".ppf-dus"), o = z.querySelector(".on"); if (o) z.scrollLeft = o.offsetLeft - z.offsetLeft - (z.clientWidth - o.offsetWidth) / 2;
    const f = pp.closest(".feuille"), vv = window.visualViewport, d = z.getBoundingClientRect().bottom + 8 - (vv ? vv.height : innerHeight); if (f && d > 0) f.scrollTop += d;   /* petit iPhone : les durées remontent au-dessus du clavier */
  }
  function prendDu(b) {
    const pp = b.closest(".ppf-pp"), l = pp.querySelector(".ppf-l.ici"), x = l && PRL[+l.dataset.ppl]; if (!x) return;
    x.d = +b.dataset.d; const t = l.querySelector("button.ppf-du"), px = l.querySelector(".ppf-px"); if (t) { t.textContent = duree(x.d); t.setAttribute("aria-label", "Durée : " + duree(x.d)); }
    fermeDu(pp); if (document.activeElement !== px) px.focus({ preventScroll: true });
  }
  function prendPr(nom, opt) {
    const L = window.LOGI_PRESTA, x = (L && L.suggeree && L.suggeree(nom, opt ? "plus" : "presta")) || { nom, duree: opt ? 10 : 60 };
    let at = PRL.findIndex(l => platP(l.n) === platP(nom) && !!l.opt === opt);
    if (at >= 0) PRL[at].on = true;
    else { const k = opt ? PRL.length : PRL.findIndex(l => l.opt); at = k < 0 ? PRL.length : k; PRL.splice(at, 0, { n: x.nom, px: "", d: DU.includes(x.duree) ? x.duree : (opt ? 10 : 60), on: true, perso: true, opt }); }
    posePr(at);
  }
  /* 24/12 : avant, « Ajouter » refaisait toute la fenêtre : elle repartait en haut, et la nouvelle ligne arrivait tout en bas, derrière le clavier.
     Maintenant seules les lignes changent ; le curseur passe du nom au prix PENDANT le toucher (le clavier reste ouvert), et sa ligne est juste là où elle écrivait. */
  function posePr(at) {
    const pps = E.querySelectorAll(".fc .ppf2 .ppf-pp"), pp = pps[PRL[at].opt ? 1 : 0]; if (!pp) return listePr();
    ecritPr(pp); pps.forEach((p, i) => { p.querySelector(".ppf-liste").innerHTML = PRL.map((x, k) => !!x.opt === !!i ? lignePr(x, k) : "").join(""); });
    const [n, t] = btnPr(), b = E.querySelector("#ppf-ok"), nv = pp.querySelector(".ppf-nv"), l = pp.querySelector(`.ppf-l[data-ppl="${at}"]`), px = l.querySelector(".ppf-px"), f = pp.closest(".feuille");
    if (b) { b.classList.toggle("pret", n > 0); b.textContent = t; }
    fermeDu(pp); l.classList.add("ici"); pp.classList.add("prix"); l.querySelector(".ppf-du").outerHTML = `<button type="button" class="ppf-du" aria-expanded="false" aria-label="Durée : ${duree(PRL[at].d)}">${duree(PRL[at].d)}</button>`; if (nv) nv.value = ""; if (f) f.scrollTop = 0;
    px.focus({ preventScroll: true }); try { px.select(); } catch (e) {}
  }
  const nomPr = n => esc(n).replace(/[^\s\/]+-[^\s\/]+|niveau \d+/gi, m => `<span style="white-space:nowrap">${m}</span>`);   /* 25/12 : « Gel-X » et « niveau 2 » ne se coupent jamais en fin de ligne */
  const lignePr = (x, k) => `<div class="ppf-l${x.on ? " on" : ""}" data-ppl="${k}" role="button" onclick=""><span class="ppf-c">${SV(IC.coche, 14, 2.8)}</span><b>${nomPr(x.n)}</b>${choixDu(x.d, k)}${x.opt ? '<em class="ppf-pl">+</em>' : ""}<input class="ppf-px" data-ppk="${k}" value="${esc(x.px)}" placeholder=" " inputmode="decimal" aria-label="Prix de ${esc(x.n)}"><em>€</em></div>`;
  function listePr() {
    const [n, t] = btnPr(), ligne = lignePr;
    const B = PRL.map((x, k) => [x, k]).filter(([x]) => !x.opt), O = PRL.map((x, k) => [x, k]).filter(([x]) => x.opt);
    const aj = (opt, ph) => `<form class="ppf-aj" data-ppf="aj"${opt ? ' data-opt="1"' : ""}><span class="ppf-plus">+</span><input class="ppf-nv" placeholder="${ph}" autocomplete="off" autocapitalize="sentences" enterkeyhint="done" aria-label="${opt ? "Une autre option" : "Une autre prestation"}"><button type="button" data-ppg="pr-plus">Ajouter</button></form>`;
    const on = i => PG === i ? ' class="on" aria-selected="true"' : ' aria-selected="false"';
    ouvre(`<div class="v9s ppf ppf2"><div class="v9s-tete"><h3>Tes prestations</h3><p>Touche celles que tu fais. Prix et durée se changent d’un toucher.</p></div>
      <div class="ppf-seg" role="tablist"><i class="ppf-pouce" aria-hidden="true"></i><button type="button" role="tab" data-ppg="pr-cote" data-p="0"${on(0)}>Prestations</button><button type="button" role="tab" data-ppg="pr-cote" data-p="1"${on(1)}>Options</button></div>
      <div class="ppf-pg">
        <div class="ppf-pp" role="tabpanel" aria-label="Prestations">
          <p class="ppf-etat${ETATP ? " on" : ""}" id="ppf-etat" role="status">${esc(ETATP)}</p>
          <div class="ppf-liste">${B.map(([x, k]) => ligne(x, k)).join("")}</div>${aj(false, "La tienne : pédicure, BIAB…")}${SUG}</div>
        <div class="ppf-pp" role="tabpanel" aria-label="Options">
          <p class="ppf-sous">Ce que tes clientes ajoutent en plus de leur prestation.</p>
          <div class="ppf-liste">${O.map(([x, k]) => ligne(x, k)).join("")}</div>${aj(true, "La tienne : réparation, effet 3D…")}${SUG}</div>
      </div>
      <div class="ppf-bas"><button class="ppg-g${n ? " pret" : ""}" data-ppg="pr-ok" id="ppf-ok">${t}</button><p class="ppf-tard">Tu pourras toujours modifier ou en rajouter plus tard.</p></div></div>`);   /* Marie, 21/12 soir : « il faut écrire […] tu pourras toujours modifier ou rajouter plus tard » : sous le bouton, là où on hésite, et visible des deux côtés */
    const pg = E.querySelector(".fc .ppf-pg"); pg.scrollLeft = PG * pg.clientWidth; suisPages(pg);
  }
  let ETATP = "";
  const prixTx = v => { const n = +v; return v == null || v === "" || isNaN(n) ? "" : String(Math.round(n * 100) / 100).replace(".", ","); };
  /* 23/12 (Marie : « il faut plutôt ajouter en mode dictée ») : ce qu'elle a dit arrive coché, en haut de son côté, dans l'ordre où elle l'a dit.
     Un prix pas dit reste VIDE (jamais le prix d'exemple) ; une prestation qu'elle a déjà n'est pas ajoutée deux fois. */
  function dictePr() { if (!window.ouvreDictePrestas) return feuillePr(); window.ouvreDictePrestas({ fini: L => feuillePr(L), ecrire: () => feuillePr() }); }
  function poseDites(L, deja) {
    const N = L.filter(x => !deja.has(platP(x.nom))), sans = N.filter(x => x.px == null).length, D2 = L.length - N.length;
    PRL = PRL.filter(l => !N.some(x => platP(x.nom) === platP(l.n)));
    const F = N.map(x => ({ n: x.nom, px: prixTx(x.px), d: x.d || x.hab || 60, on: true, perso: true, opt: !!x.opt, ong: !!x.ong, des: !!x.des }));
    PRL = F.filter(x => !x.opt).concat(PRL.filter(x => !x.opt), F.filter(x => x.opt), PRL.filter(x => x.opt));
    if (F.length && F.every(x => x.opt)) PG = 1;
    ETATP = [N.length ? `${N.length} notée${N.length > 1 ? "s" : ""}. ${sans ? (sans > 1 ? `Il manque ${sans} prix.` : "Il manque un prix.") : "Vérifie les prix et les durées."}` : "", D2 ? (D2 > 1 ? `${D2} sont déjà dans ta liste.` : "Une est déjà dans ta liste.") : ""].filter(Boolean).join(" ");
  }
  function feuillePr(dites) {
    ETATP = ""; PG = 0;
    const deja = new Set((typeof prestasDispo === "function" ? prestasDispo() : []).map(p => String(p.nom).trim().toLowerCase()));
    PRL = COURANTES.filter(c => !deja.has(c[0].toLowerCase())).map(([n, px, d]) => ({ n, px: String(px), d, on: false }))
      .concat(OPTIONS.filter(c => !deja.has(c[0].toLowerCase())).map(([n, px, d]) => ({ n, px: String(px), d, on: false, opt: true })));
    if (dites && dites.length) poseDites(dites, new Set((typeof prestasDispo === "function" ? prestasDispo() : []).map(p => platP(p.nom))));
    listePr();
  }
  function ajoutePr(f) { const i = (f && f.querySelector && f.querySelector("input")) || E.querySelector(".fc .ppf-nv"), n = ((i && i.value) || "").trim(); if (!n) { i && ecritIci(i); return; }
    const nom = n[0].toUpperCase() + n.slice(1), opt = f && f.dataset ? !!f.dataset.opt : estOpt(nom);   /* écrite côté Options = une option ; elle arrive en bas de son côté, cochée, le curseur dans son prix */
    const k = opt ? PRL.length : PRL.findIndex(x => x.opt); const at = k < 0 ? PRL.length : k;
    PRL.splice(at, 0, { n: nom, px: "", d: opt ? 10 : 60, on: true, perso: true, opt }); posePr(at); }
  async function enrPr(b) {
    const on = PRL.filter(x => x.on);
    if (!on.length) { E.querySelectorAll(".fc .ppf-l").forEach((l, k) => l.animate && l.animate([{ transform: "none" }, { transform: "translateX(4px)" }, { transform: "none" }], { duration: 220, delay: k * 20 })); return; }
    if (b.disabled) return; b.disabled = true; b.textContent = "Un instant…";
    try {
      if (listeUnique()) {   /* la liste du site fait foi (liste-unique.js) : c'est celle que ses clientes réservent */
        const br = brouillon() || {}; br.prestations = br.prestations || []; window.__listeUnique?.avant(br);
        on.forEach(x => { const L = window.LOGI_PRESTA, pr = x.opt && L && L.pretDe ? L.pretDe(x.n) : null;
          br.prestations.push(Object.assign({ nom: x.n, duree: x.d, prix: prixDe(x.px), famille: x.opt ? "plus" : "presta" }, pr ? { emo: pr.emo, parOngle: L.parOngle({ nom: x.n }) } : {}, x.ong ? { parOngle: true } : {}, x.des ? { typePrix: "des" } : {})); });
        localStorage.setItem("loginail-brouillon", JSON.stringify(br)); if (S.site) S.site.donnees = Object.assign({}, S.site.donnees, br);
      } else {
        const rows = on.map(x => ({ nom: x.n, prix: prixDe(x.px), duree_min: x.d }));
        let { error } = await sb.from("prestations").insert(rows);
        if (error && error.code === "23502") { rows.forEach(r => { if (r.prix === null) r.prix = 0; }); ({ error } = await sb.from("prestations").insert(rows)); }
        if (error) throw error;
        const { data, error: e2 } = await sb.from("prestations").select("*").order("ordre").order("cree_le"); if (!e2 && data) S.prestations = data;
      }
      window.ouvreDictePrestas && window.ouvreDictePrestas.oublie();
      const ici = auGuide("pr"); if (ici) passe(); ferme(); rendu();
      if (PRFIN) { const f = PRFIN; PRFIN = null; try { f(); } catch (x) { console.warn(x); } }   /* 20/12 : la création du site attend ses prestations */
      if (ici) dit(resteDit(G.n)); else { maj(); dit(on.length > 1 ? `${on.length} prestations ajoutées ✓` : "Prestation ajoutée ✓"); }
    } catch (e) { console.error(e); b.disabled = false; b.textContent = "Réessayer"; dit("Oups, ça n’a pas marché. Réessaie."); }
  }

  /* ---------- 3 · Tes rendez-vous : les écrire ou les dicter ---------- */
  function feuilleRdv() {
    ouvre(`<div class="v9s ppf"><div class="v9s-tete"><h3>Ajouter mes rendez-vous</h3><p>Ils arrivent dans ton planning</p></div><div class="v9a-liste">${[["crayon", "Les écrire", "Une ligne par rendez-vous", "lignes"], ["agenda", "Sur mon planning", "Tu touches une heure, tu écris", "ecrire"], ["colle", "Coller un texte", "Depuis tes notes ou un message", "coller"], ["micro", "Les dicter", "Tu parles, tu vérifies après", "dicter"]]
      .map(([ic, t, s, k]) => `<div class="v9a-l" data-ppg="${k}" role="button" tabindex="0" onclick=""><div class="v9a-av">${SV(IC[ic], 18)}</div><div class="v9a-tx"><b>${t}</b><span>${s}</span></div><span class="eg-chev"></span></div>`).join("")}</div></div>`);   /* la même liste que « Importer mes clientes » (egal-clientes.js) */
  }
  window.noterRdv = feuilleRdv;
  const AUJ = () => { const a = new Date(); a.setHours(0, 0, 0, 0); return a; };
  function joursProches() { const r = [], a = AUJ(); for (let k = 0; r.length < 12 && k < 20; k++) { const d = plusJours(a, k); if (!d.getDay()) continue;
    r.push({ d, t: k === 0 ? "Aujourd’hui" : k === 1 ? "Demain" : `${JC[d.getDay()].replace(".", "")[0].toUpperCase() + JC[d.getDay()].replace(".", "").slice(1)} ${d.getDate()}` }); } return r; }
  const HEURES = Array.from({ length: 23 }, (_, i) => hTxt(8 * 60 + i * 30));
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const JL = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
  function fJour(d) { if (!d) return ["", 0]; let j, r;
    if (d[0] >= "4") { j = "0" + d[0]; r = d.slice(1); } else if (d.length < 2) return [d, 0]; else if (d[0] === "3" && d[1] > "1") { j = "03"; r = d.slice(1); } else { j = d.slice(0, 2); r = d.slice(2); }
    if (j === "00") return ["0", 0]; if (!r) return [j + "/", 1]; let m;
    if (r[0] >= "2") m = "0" + r[0]; else if (r.length < 2) return [j + "/" + r, 1]; else if (r[0] === "1" && r[1] > "2") m = "01"; else m = r.slice(0, 2);
    if (m === "00") return [j + "/0", 1]; return [j + "/" + m, 2]; }
  function fHeure(d) { if (!d) return ["", 0]; let H, r;
    if (d[0] <= "1") { if (d.length < 2) return [d, 0]; H = d.slice(0, 2); r = d.slice(2); } else { H = d[0]; r = d.slice(1); }
    if (+H > 23) { H = d[0]; r = d.slice(1); } if (r && r[0] > "5") r = ""; r = r.slice(0, 2);
    return [`${+H} h${r ? " " + r : ""}`, r.length === 2 ? 2 : 1]; }
  function jourDe(v) { v = String(v || "").trim(); const t = joursProches().find(x => x.t.toLowerCase() === v.toLowerCase()); if (t) return t.d;
    const m = v.match(/^(\d\d)\/(\d\d)?$/); if (!m) return null; const a = AUJ(), mo = m[2] ? +m[2] - 1 : a.getMonth();
    let d = new Date(a.getFullYear(), mo, +m[1]); if (d.getDate() !== +m[1]) return null; if (d < a) d = new Date(a.getFullYear() + 1, mo, +m[1]); if (d.getMonth() !== mo) return null; return d; }
  const minutesDe = v => { const m = String(v || "").match(/^(\d{1,2}) h(?: (\d\d))?$/); return m && +m[1] < 24 ? +m[1] * 60 + (+m[2] || 0) : null; };
  const zone = () => E.querySelector(".fc .ppr-tab");
  const ligneR = () => `<div class="ppr-l"><div class="ppr-g"><input data-ppr="c" placeholder="Cliente" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Cliente"><input data-ppr="j" placeholder="Jour" inputmode="numeric" autocomplete="off" enterkeyhint="next" aria-label="Jour"><input data-ppr="h" placeholder="Heure" inputmode="numeric" autocomplete="off" enterkeyhint="next" aria-label="Heure"></div><div class="ppr-p"></div></div>`;
  function ecrire() {
    ouvre(`<div class="v9s ppf"><div class="v9s-tete"><h3>Tes rendez-vous</h3><p>Une ligne par rendez-vous. Touche une proposition, ou écris.</p></div><div class="ppf-corps">
      <div class="ppr-tab">${ligneR()}<div class="ppr-sug" id="ppr-sug"></div></div>
      <button class="ppg-g" data-ppg="rdv-ok" id="ppr-ok">Ajouter</button></div></div>`);
    setTimeout(() => { const i = E.querySelector('.fc .ppr-tab [data-ppr="c"]'); i && i.focus(); }, 380);
  }
  const lignes = () => [...((zone() || document).querySelectorAll(".ppr-l"))];
  const val = (l, k) => l.querySelector(`[data-ppr="${k}"]`).value.trim();
  function propose(inp) {
    const S2 = E.querySelector("#ppr-sug"); if (!S2) return; const k = inp.dataset.ppr, f = inp.value.trim().toLowerCase(), l = inp.closest(".ppr-l"); l.after(S2); S2.dataset.k = k;
    let h = "";
    if (k === "c") { const L = vraiesCli().filter(c => { const n = nomCli(c).toLowerCase(); return !f || n.startsWith(f) || n.split(/\s+/).some(w => w.startsWith(f)); }).slice(0, 8);
      h = L.map(c => `<button type="button" data-pps="${esc(nomCli(c))}" data-ppid="${c.id}">${esc(nomCli(c))}</button>`).join("") || (f ? `<span>Nouvelle cliente : « ${esc(inp.value.trim())} »</span>` : ""); }
    if (k === "j") { if (/\d/.test(f)) { const d = jourDe(f); h = `<span>${d ? `${JL[d.getDay()]} ${d.getDate()} ${MOIS[d.getMonth()]}` : f.length < 3 ? "Le jour, puis le mois" : f.length < 5 ? "Le mois ?" : "Cette date n’existe pas"}</span>`; }
      else h = joursProches().map(x => `<button type="button" data-pps="${x.t}">${x.t}</button>`).join(""); }
    if (k === "h") { const n = f.replace(/\D/g, ""), L = n ? (/h \d/.test(f) ? [] : HEURES.filter(x => x.replace(/\D/g, "").startsWith(n))) : HEURES; h = L.map(x => `<button type="button" data-pps="${x}">${x}</button>`).join(""); }
    S2.innerHTML = h; S2.classList.toggle("on", !!h);
  }
  function compte() {
    const T = zone(); if (!T) return; const P = typeof prestasDispo === "function" ? prestasDispo() : [];
    lignes().forEach(l => { const z = l.querySelector(".ppr-p"), ok = val(l, "c") && jourDe(val(l, "j")) && minutesDe(val(l, "h")) != null;
      if (ok && !z.innerHTML && P.length) z.innerHTML = `<select aria-label="Prestation">${P.map((p, i) => `<option value="${i}">${esc(p.nom)}</option>`).join("")}</select>`;
      if (!ok) z.innerHTML = ""; l.classList.toggle("fait", !!ok); });
    const L = lignes(), der = L[L.length - 1];
    if (der && [...der.querySelectorAll("input")].some(i => i.value.trim())) { const s = E.querySelector("#ppr-sug"); der.insertAdjacentHTML("afterend", ligneR()); const nv = der.nextElementSibling; nv.classList.add("ppr-neuve"); if (s && s.previousElementSibling === nv) {} }
    const n = lignes().filter(l => l.classList.contains("fait")).length, b = E.querySelector("#ppr-ok");
    if (b) { b.classList.toggle("pret", n > 0); b.textContent = n ? `Ajouter ${n} rendez-vous` : "Ajouter"; }
  }
  /* la ligne d'après (la suggestion peut être glissée entre deux lignes) */
  const apres = l => { let x = l.nextElementSibling; while (x && !x.classList.contains("ppr-l")) x = x.nextElementSibling; return x; };
  function rempli(inp, v, id) {
    inp.value = v; inp.dataset.old = v; if (inp.dataset.ppr === "c") { if (id) inp.dataset.id = id; else delete inp.dataset.id; }
    const l = inp.closest(".ppr-l"), k = inp.dataset.ppr; compte();
    if (k === "c") l.querySelector('[data-ppr="j"]').focus();
    else if (k === "j") l.querySelector('[data-ppr="h"]').focus();
    else { const n = apres(l) || lignes()[lignes().length - 1]; n.querySelector('[data-ppr="c"]').focus(); }
  }
  function autoForme(inp, ev) {
    const k = inp.dataset.ppr, old = inp.dataset.old || "", efface = /^delete/.test((ev && ev.inputType) || ""); let d = inp.value.replace(/\D/g, "");
    if (efface && d === old.replace(/\D/g, "")) d = d.slice(0, -1);
    const [v, fin] = (k === "j" ? fJour : fHeure)(d); inp.value = v; inp.dataset.old = v;
    if (!efface && fin === 2 && (k === "h" || jourDe(v))) { rempli(inp, v); return true; }
    return false;
  }
  async function enrRdv(b) {
    const L = lignes().filter(l => l.classList.contains("fait"));
    if (!L.length) { const i = E.querySelector('.fc .ppr-tab [data-ppr="c"]'); i && i.focus(); return; }
    if (b.disabled) return; b.disabled = true; b.textContent = "Un instant…";
    try {
      const P = typeof prestasDispo === "function" ? prestasDispo() : [], neuves = {}, R = [];
      for (const l of L) {
        const ci = l.querySelector('[data-ppr="c"]'), nom = ci.value.trim(), bas = nom.toLowerCase();
        let c = ci.dataset.id && (S.clientes || []).find(x => String(x.id) === ci.dataset.id) || vraiesCli().find(x => nomCli(x).toLowerCase() === bas);
        if (!c) { if (!neuves[bas]) { const w = nom.split(/\s+/);
          const { data, error } = await sb.from("clientes").insert({ prenom: w[0][0].toUpperCase() + w[0].slice(1), nom: w.slice(1).join(" ") || null }).select().single(); if (error) throw error; S.clientes.push(data); neuves[bas] = data; }
          c = neuves[bas]; }
        const s = l.querySelector(".ppr-p select"), p = s ? P[+s.value] : null, deb = jourDe(val(l, "j")); deb.setHours(0, minutesDe(val(l, "h")), 0, 0);
        const fin = new Date(+deb + ((p && +p.duree) || 60) * 60000);
        R.push({ cliente_id: c.id, prestation_id: (p && p.id) || null, titre: (p && p.nom) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p ? prixSuite(p.nom, p.prix ?? null, deb) : null });
      }
      const { error } = await sb.from("rendez_vous").insert(R); if (error) throw error;
      ferme(); dit(R.length > 1 ? `${R.length} rendez-vous ajoutés ✓` : "Rendez-vous ajouté ✓");
      try { chargeVisites(); } catch (e) {} Promise.resolve(relitDerriere()).then(maj, maj);
    } catch (e) { console.error(e); b.disabled = false; b.textContent = "Réessayer"; dit("Oups, ça n’a pas marché. Réessaie."); }
  }

  /* un bouton caché dans le guide, que les autres modules connaissent déjà */
  function cache(cl, k, v) { const z = (G && G.z) || E; let x = z.querySelector(`button[data-${k}="${v}"][hidden]`);
    if (!x) { x = document.createElement("button"); if (cl) x.className = cl; x.dataset[k] = v; x.hidden = true; z.appendChild(x); } return x; }

  /* ---------- les touchers ---------- */
  const DANS = t => t.closest && (t.closest(".ppg") || t.closest(".fc .ppf-aj,.fc .ppf-l,.fc [data-ppg],.fc .ppr-sug"));
  /* un bouton touché pendant qu'on écrit : le clavier reste, et le toucher n'est pas perdu (iPhone) */
  document.addEventListener("mousedown", e => { const t = e.target; if (t.closest && t.closest('.fc .ppr-sug button,.fc .ppf-sug button,.fc [data-ppg="rdv-ok"],.fc [data-ppg="pr-ok"],.fc [data-ppg="pr-plus"],.fc button.ppf-du,.fc .ppf-dus button') && document.activeElement && document.activeElement.tagName === "INPUT") e.preventDefault(); }, true);
  document.addEventListener("mousedown", e => { const t = e.target; if (!e.button && t.matches && t.matches(".fc .ppf-nv") && vaBouger(t)) e.preventDefault(); }, true);   /* la case va remonter : le trait attend le toucher (juste dessous) */
  addEventListener("click", e => {
    const t = e.target; if (!DANS(t)) return;
    if (t.matches(".fc .ppf-nv")) { if (vaBouger(t)) ecritIci(t); return; }
    const s = t.closest(".ppr-sug button");
    if (s) { e.stopPropagation(); const S2 = s.closest(".ppr-sug"), l = S2.previousElementSibling, inp = l && l.querySelector(`[data-ppr="${S2.dataset.k}"]`); if (inp) rempli(inp, s.dataset.pps, s.dataset.ppid); return; }
    const r = t.closest(".fc .ppf-l");
    if (r) { const d = t.closest("button.ppf-du"); if (d) { e.stopPropagation(); ouvreDu(d); return; } if (t.closest(".ppf-px,.ppf-du")) return; e.stopPropagation(); const x = PRL[+r.dataset.ppl]; if (!x) return; x.on = !x.on; r.classList.toggle("on", x.on);
      const [n, txt] = btnPr(), b = E.querySelector("#ppf-ok"); if (b) { b.classList.toggle("pret", n > 0); b.textContent = txt; } return; }
    const b = t.closest("[data-ppg]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const a = b.dataset.ppg;
    if (a === "tard") fermeGuide(false);
    else if (a === "fini") fermeGuide(true);
    else if (a === "retour") dessine(FIN - 1, -1);   /* l'étape des rendez-vous : elle peut en ajouter, ou « Continuer » */
    else if (a === "hor-ok") enrHor();
    else if (a === "suite") suite();
    else if (a === "pas") { PP() && PP().note(ETAPES[G.n].pas); suite(); }
    else if (a === "cl-facon") ajouteCl(b.dataset.k);
    else if (a === "ouvre") { const n = G ? G.n : 0;
      const k = ETAPES[n].k;
      if (k === "pr") feuillePr();
      else if (k === "ho") feuilleHor();
      else if (k === "cl") cache("pp-b", "s5", "plusieurs").click();   /* la fenêtre de Clientèle (egal-clientes.js) : elle se souvient de ce bouton, il reste là */
      else { RDV0 = rdvAVenir().length; feuilleRdv(); } }
    else if (a === "pr-dicter") { PRFIN = null; dictePr(); }
    else if (a === "pr-plus") ajoutePr(b.closest("form"));
    else if (a === "pr-sug") { const pp = b.closest(".ppf-pp"), fo = pp && pp.querySelector(".ppf-aj"); prendPr(b.dataset.n, !!(fo && fo.dataset.opt)); }
    else if (a === "pr-du") prendDu(b);
    else if (a === "pr-cote") vaCote(+b.dataset.p);
    else if (a === "pr-ok") enrPr(b);
    else if (a === "lignes") window.rdvLignes ? window.rdvLignes({ fini: () => maj() }) : ecrire();   /* 23/12 (Marie) : cliente, prestation, jour, heure sur une ligne (rdv-lignes.js) */
    else if (a === "ecrire") window.ecrirePlanning ? window.ecrirePlanning({ fini: planningFini }) : ecrire();   /* 22/12 (Marie) : elle écrit sur son planning (ecrire-planning.js), puis le guide continue */
    else if (a === "coller") { ferme(); setTimeout(() => window.ouvreDicte && window.ouvreDicte({ texte: true }), 60); }
    else if (a === "dicter") { ferme(); setTimeout(() => cache("", "a", "recopie").click(), 60); }   /* rdv-dicte.js : la dictée s'ouvre et écoute tout de suite */
    else if (a === "rdv-ok") enrRdv(b);
  }, true);
  document.addEventListener("submit", e => { if (e.target.dataset && e.target.dataset.ppf === "aj") { e.preventDefault(); ajoutePr(e.target); } }, true);
  ["input", "change"].forEach(ty => E.addEventListener(ty, e => {
    const i = e.target;
    if (!i.closest || !i.closest(".fc")) return;
    if (i.dataset.ppk != null && PRL) { const x = PRL[+i.dataset.ppk]; if (x) { if (i.classList.contains("ppf-px")) x.px = i.value.trim(); else x.d = +i.value; } return; }
    if (i.dataset.ppr) { if (ty === "input" && i.dataset.ppr !== "c" && autoForme(i, e)) return; if (i.dataset.ppr === "c") delete i.dataset.id; propose(i); compte(); }
  }));
  E.addEventListener("focusin", e => { const i = e.target; if (i.dataset && i.dataset.ppr && i.closest(".fc")) propose(i); if (i.classList && i.classList.contains("ppf-nv") && i.closest(".fc")) sugPr(i); });
  E.addEventListener("input", e => { const i = e.target; if (i.classList && i.classList.contains("ppf-nv") && i.closest(".fc")) sugPr(i); });
  E.addEventListener("focusout", e => { const i = e.target; if (i.classList && (i.classList.contains("ppf-nv") || i.closest(".ppf-l.ici")) && i.closest(".fc")) finSugPr(i); });
  { const vv = window.visualViewport, remet = () => { if ((scrollY > 0 || vv.offsetTop > .5) && E.querySelector(".fc .ppf-pp.ecrit")) scrollTo(0, 0); };   /* 24/12 : ce qu'elle écrit est déjà en haut ; si l'iPhone pousse quand même la page, on la remet */
    if (vv) { vv.addEventListener("resize", remet); vv.addEventListener("scroll", remet); } }
  E.addEventListener("keydown", e => {
    const i = e.target; if (e.key !== "Enter" || !i.dataset) return;
    if (i.classList && i.classList.contains("ppf-nv") && i.closest(".fc")) { e.preventDefault(); ajoutePr(i.form); return; }
    if (!i.dataset.ppr || !i.closest(".fc")) return; e.preventDefault();
    const v = i.value.trim(), b = E.querySelector("#ppr-sug button");
    if (i.dataset.ppr === "j" && /^\d\d\/$/.test(v)) { const d = jourDe(v); if (d) return rempli(i, v + String(d.getMonth() + 1).padStart(2, "0")); }
    if (!v) return;
    if (b) return rempli(i, b.dataset.pps, b.dataset.ppid);
    rempli(i, v);
  });

  /* ---------- quand : après la visite (une seule fois), et quand ce qu'elle ajoute change ---------- */
  document.addEventListener("loginail-visite-finie", () => { const p = PP(); if (!p || !p.montre() || p.lit().guide || p.lit().tard || premier() === FIN) return; setTimeout(() => ouvreGuide(), 450); });
  /* une fenêtre qui se ferme (import, dictée…) : la page du guide se remet à jour */
  let PE = false;   /* elle quitte « Sur mon planning » : le guide réapparaît déjà sur la bonne page, l'ancienne étape ne se voit jamais */
  new MutationObserver(() => { const avant = PE; PE = E.classList.contains("pe"); if (G && !(avant && !PE && rdvNotes(0))) setTimeout(maj, 60); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  new MutationObserver(ms => { if (G && ms.some(m => [...m.removedNodes].some(n => n.classList && n.classList.contains("dc")))) setTimeout(maj, 300); }).observe(E, { childList: true });
})();
