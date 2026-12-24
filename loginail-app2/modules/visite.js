/* ===== D176 : « LA VISITE » (9 étapes ; 14 depuis le 19/12 soir : les 5 ronds du bas en plus) — validée par Marie le 01/12 ; refaite le 02/12 sur l'appli d'aujourd'hui =====
   Maquette d'origine (phrases, ordre) : site/idees/accueil-1er-jour-2911/visite.html.
   Marie (30/11) : « il faut qu'elle se projette », « fais comme si elle était bête ».
   Quand : juste après l'inscription (1re page D170 → e-mail ou Apple → code → son Accueil), UNE fois :
     compte tout neuf (aucune cliente, aucun rendez-vous avec une cliente) et jamais vue (user_metadata.visite_vue, + ce téléphone).
   1 · une FAUSSE page de l'appli, déjà remplie (Clara, Léa, Sarah, Camille… : rien n'est jamais enregistré), l'écran assombri sauf la partie expliquée,
       on touche n'importe où pour avancer ; à la fin, on arrive sur SON Accueil.
   2 · 02/12 (Marie) : la fausse page est faite avec les VRAIS morceaux de l'appli d'aujourd'hui (mêmes classes, même barre du bas recopiée
       de la vraie) : carte « Prochaine cliente » blanche (plus de carte noire), Planning EN SEMAINE (« on se projette mieux »),
       fiche « Notes » qui se remplit sous le doigt + la vraie carte de fidélité, Mon site, Réglages.
       « Ton site, tu le décores » : le studio d'avant (même forme), avec en plus En-tête · Fond · Écriture · Charms.
       « Tes dispos en story » : l'appli → « Partager en story » → le menu de partage → un faux Instagram où la story est postée → une réservation arrive.
       « Ajoute ta 1re cliente » (« À toi ») : ENLEVÉ (Marie 02/12 : « on va pas le mettre »).
   Rien n'est touché dans premiere-ouverture.js (D170) : on attend « loginail-pret » (son Accueil est chargé).
   Essais : ?parcours (nouvelle pro, salon d'essai vide) ; ?visite = la montrer quand même ; ?visite=3 = commencer à l'écran 3.
   21/12 nuit (D384, la suite — Marie : « le tour de l'appli, il existe déjà […] faut le mettre. Et je pense qu'il faut même l'améliorer »,
   « je veux que ce soit hyper simple d'utilisation et qu'elle se perde pas. Qu'elle se dise pas, oulala, il y a trop de trucs ») :
   LE TOUR EN 5 ÉCRANS, un par rond du bas (12 avant) : Ta journée · Ton planning (le geste de pincer, montré) · Tu te souviens de tout
   · Ton site, à ton image · Tes règles. Dans la bulle : 5 points (où elle en est) et un vrai bouton « Suivant » (« Terminer » au dernier) ;
   une croix en haut à droite pour sortir ; toucher la gauche de l'écran = l'écran d'avant, ailleurs = la suite (comme une story, passée à la main).
   Les 7 écrans enlevés (place libérée, elles devraient revenir, réservation de la nuit, liste d'attente, dispos par message, SMS de rappel,
   dispos en story) restent dessinés dans les fausses pages ; leurs animations (JOUE) ne servent plus : à enlever quand Marie a validé.
   Le tour est proposé par la carte « On reste dans le coin. » en haut de l'Accueil (la-suite.js) ; « fait » = elle est allée au bout.
   ===== 22/12 (Marie, après avoir vu le tour sur les fausses pages : « elle montre pas vraiment le planning […] faut faire un tour dans l'appli.
   Elle montre pas vraiment que l'appli ») : LE TOUR SE FAIT DANS SA VRAIE APPLI =====
   Plus de fausse page : ses 5 vrais onglets s'ouvrent l'un après l'autre (Accueil, Planning, Clientes, Mon site, Réglages). Une seule bulle, toujours
   au même endroit, juste au-dessus de la barre du bas, avec une pointe qui glisse vers le rond de la page : un titre, une phrase, 5 points,
   « Suivant » (« Terminer » au dernier), la croix dans la bulle. Toucher la gauche de l'écran = la page d'avant, ailleurs = la suite.
   Dans son Planning, deux doigts se rapprochent et SON planning change vraiment de vue (Semaine → Mois), puis revient : on lui rend sa vue en sortant.
   Rien d'autre ne se touche pendant le tour. « Réduire les animations » : rien ne bouge tout seul, son planning ne change pas.
   24/12 (Marie : « il faudrait qu'on le mette direct, et c'est juste si elle appuie sur passer ») : il démarre tout seul après ses premiers pas (la-suite.js) ;
   « Passer », en bas à gauche de la bulle, remplace la petite croix : elle ne l'a pas demandé, la sortie se lit. Passé = la carte « On reste dans le coin. » le propose encore.
   L'ancien tour sur les fausses pages reste joignable avec ?tour-exemple (pour comparer) : à enlever, avec les fausses pages, quand Marie a choisi. */
(function () {
  const IMG = "loginail-app2/bienvenue/", VIMG = "loginail-app2/visite/";
  const FOND = "https://loginail.fr/loginail-site/fonds-img/noeuds-bleus.webp";
  const Q = location.search;
  const VRAI = !/[?&]tour-exemple/.test(Q);   /* 22/12 : le tour dans sa vraie appli ; ?tour-exemple = l'ancien, sur les fausses pages */
  const FORCE = /[?&]visite\b/.test(Q), DEPART = Math.max(1, +((Q.match(/[?&]visite=(\d)/) || [])[1] || 1)) - 1;
  /* ?parcours (l'essai) : rien n'est retenu, comme le salon d'essai (on peut la revoir en rechargeant) */
  const MEM = /[?&]parcours/.test(Q) ? (() => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } }; })() : localStorage;
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const uid = () => (S.user && S.user.id) || "";
  const CLE = () => "loginail-visite-" + uid();
  const vue = () => !!(S.user && S.user.user_metadata && S.user.user_metadata.visite_vue) || (() => { try { return !!MEM.getItem(CLE()); } catch (e) { return false; } })();
  const marque = () => {
    try { MEM.setItem(CLE(), String(Date.now())); } catch (e) {}
    if (!S.user || window.SB_DEMO) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { visite_vue: true });
    try { sb.auth.updateUser({ data: { visite_vue: true } }).catch(() => {}); } catch (e) {}
  };
  /* « Revoir la visite » reste sur l'Accueil ses 7 premiers jours */
  /* 21/12 nuit : le tour est « fait » quand elle est allée au bout (la croix ne compte pas) : la carte de l'Accueil s'en va (la-suite.js) */
  const CLT = () => "loginail-tour-" + uid();
  const tourFait = () => !!(S.user && S.user.user_metadata && S.user.user_metadata.tour_fait) || (() => { try { return !!MEM.getItem(CLT()); } catch (e) { return false; } })();
  const noteTour = () => { if (tourFait()) return; try { MEM.setItem(CLT(), "1"); } catch (e) {}
    if (!S.user || window.SB_DEMO) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { tour_fait: true });
    try { sb.auth.updateUser({ data: { tour_fait: true } }).catch(() => {}); } catch (e) {} };
  const recente = () => { try { const t = +MEM.getItem(CLE()); return t > 1 && Date.now() - t < 7 * 864e5; } catch (e) { return false; } };
  /* 03/12 : les « Cliente d'exemple » (exemples.js) ne comptent pas */
  const neuve = () => !(S.clientes || []).some(c => !c.exemple) && !((S.tous || []).concat(S.rdv || [])).some(r => r.cliente_id && !r.exemple);

  /* ---------- les dates de la fausse page : celles d'aujourd'hui (rien ne doit sembler figé) ---------- */
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const Gd = s => s.charAt(0).toUpperCase() + s.slice(1);
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const plus = (d, k) => { const x = new Date(d); x.setDate(x.getDate() + k); return x; };
  const jn = d => d.getDate() === 1 ? "1er" : d.getDate();
  const hm = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");

  /* ---------- le studio « Mon site » : ce qu'on peut changer ---------- */
  const FORMES = [["Ovale", "ellipse(50% 50% at 50% 50%)"], ["Arche", "inset(0 round 50% 50% 8% 8%)"], ["Rond", "circle(50% at 50% 50%)"], ["Carré", "inset(0 round 14%)"]];
  /* 03/12 (Marie : « Ton site, tu le décores : faut plus que ce soit rose ») : fonds et charms en bleu ciel, le site d'exemple part des nœuds bleus */
  const FONDS = [["Nœuds", `url(${FOND}) center/cover #E6F0FA`], ["Ciel", "linear-gradient(170deg,#EEF6FD,#BFDDF6)"], ["Vichy", "repeating-conic-gradient(#CFE3F6 0 25%,#F7FBFF 0 50%) 0 0/12px 12px"], ["Satin", "url(https://loginail.fr/loginail-site/fonds-img/n169.webp) center/cover #8ECBF0"]];
  const ECRIS = [["Douce", "italic 400 13px 'Literata Italique',Georgia,serif"], ["Chic", "italic 800 13px 'Literata Italique',Georgia,serif"], ["Fine", "500 15px 'Cormorant Garamond',Georgia,serif"], ["Moderne", "500 12px Jost,sans-serif"]];
  const CHARMS = ["macaronbleu", "coeurchrome", "noeudnacre", "papillonbleu", "hippocampebleu", "glacealeaubleue", "noeudargent", "couronnebleue"];

  /* ---------- le style : seulement ce que la vraie appli n'a pas (le reste = ses vraies classes) ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .vis{--fr:var(--v-acc,#B5475E);--gris:var(--v-doux,#776D64);--rose:var(--v-rose,#F5E6E4);--fo:var(--v-fonce,#2A1B1E);position:absolute;inset:0;z-index:400;overflow:hidden;font-family:Jost,system-ui,sans-serif;font-size:16px;line-height:normal;color:var(--fo);text-align:left;-webkit-font-smoothing:antialiased;background:var(--v-c,#F4EFEB);animation:vis-fondu .3s ease both}
#E .vis *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#E .vis.vz-part{animation:vis-part .3s ease both}
@keyframes vis-part{to{opacity:0}}
@keyframes vis-fondu{from{opacity:0}}
#E .vis-main{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;padding:max(62px,calc(env(safe-area-inset-top) + 54px)) 22px 60vh;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;transition:transform .5s cubic-bezier(.2,.8,.2,1);
 background:radial-gradient(260px 200px at 88% 3%,var(--v-h1,#F2D7D6),transparent 70%),radial-gradient(240px 230px at 0% 42%,var(--v-rose,#F5E6E4),transparent 70%),radial-gradient(300px 250px at 100% 96%,var(--v-h1,#F2D7D6),transparent 70%),var(--v-c,#F4EFEB)}
#E .vis-main::-webkit-scrollbar{display:none}
#E .vis .vz-page{display:none}#E .vis .vz-page.vz-on{display:block;animation:vis-fondu .3s ease both}
#E .vis nav.ong{z-index:5;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-doigt{position:absolute;z-index:3;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:rgba(181,71,94,.35);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.2);transition:left .42s cubic-bezier(.3,.8,.2,1),top .42s cubic-bezier(.3,.8,.2,1),opacity .2s,transform .12s;pointer-events:none;opacity:0}
#E .vis .vz-doigt.vz-tape{transform:scale(.78)}
#E .vis .vz-doigt{display:none!important}   /* 02/12 (Marie) : « le doigt rose, il sert à rien » : on ne voit que ce qui s'enfonce sous le toucher */
#E .vis .vz-appui{transform:scale(.93)!important}
/* une notification Loginail (comme l'iPhone) */
#E .vis .vz-notif{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.94);border-radius:18px;padding:10px 12px;margin:10px 0 12px;box-shadow:0 10px 26px -12px rgba(0,0,0,.35);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);opacity:0;transform:translateY(-14px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-notif.vz-vu{opacity:1;transform:none}
#E .vis .vz-logo{flex:none;width:36px;height:36px;border-radius:10px;background:var(--fr);color:#fff;display:grid;place-items:center;font:700 19px LoginailTitre,Jost,sans-serif}
#E .vis .vz-t{flex:1;min-width:0}#E .vis .vz-t small{display:block;font-size:11px;color:var(--gris);letter-spacing:.04em}#E .vis .vz-t b{display:block;font-size:14px;font-weight:500;color:#1E1C1B}#E .vis .vz-t span{display:block;font-size:12.5px;color:#4F4643}
/* Planning en semaine : la réservation de la nuit */
#E .vis .av-col.auj{background:var(--v-auj,color-mix(in srgb,var(--v-h1,#C8E6FC) 70%,#fff))}   /* 20/12 (D369) : comme le vrai Planning, la colonne d'aujourd'hui en bleu ciel (fix-planning.js) */
/* 18/12 (Marie : « Aujourd'hui 18, le carré il est bizarre ») : comme le vrai Planning (egal-planning.js) et le calendrier de l'iPhone : le jour écrit normalement, le 18 dans un rond bleu nuit */
#E .vis .av-g .av-tj.auj{background:none!important;box-shadow:none!important;color:var(--n9-nuit,#1C2B4B)!important;font-weight:500!important}
#E .vis .av-g .av-tj.auj b{display:block;width:26px;height:26px;margin:1px auto 0;border-radius:50%;background:var(--n9-nuit,#1C2B4B);color:#fff!important;line-height:26px}
/* 18/12 (Marie) : le nouveau logo (l'icône de l'appli, D318) dans les notifications, à la place du « L » */
#E .vis .vz-logo{background:none!important;overflow:hidden}#E .vis .vz-logo img{display:block;width:100%;height:100%;object-fit:cover}
/* 18/12 (Marie) : la fausse page Accueil = le vrai Accueil (D295 : Ensuite, Aujourd'hui) */
#E .vis .vis-bulle p b{font-weight:600;color:inherit}
/* petit iPhone (320 × 568) : « Ta journée » plus court, pour que la phrase tienne dessous sans toucher les cartes */
@media (max-height:620px){#E .vis .vz-page[data-p="acc"] .ap-frise,#E .vis .vz-page[data-p="acc"] .ap-heures{display:none}#E .vis .vz-page[data-p="acc"] .ap>.ap-sec:first-child{margin-top:14px!important}#E .vis .vz-page[data-p="acc"] .ap-sec{margin:14px 4px 8px!important}#E .vis .vz-page[data-p="acc"] .ap-carte{padding:14px 16px!important}#E .vis .vz-page[data-p="acc"] .ap-h{font-size:26px!important}}
#E .vis .vz-page[data-p="acc"] .ap-btn{display:flex;align-items:center;justify-content:center}
#E .vis .av-b.vz-lea{background:#fff;box-shadow:inset 0 0 0 1.5px var(--fr);transition:opacity .4s,transform .5s cubic-bezier(.3,1.4,.5,1);z-index:2}
#E .vis .av-b.vz-lea .av-p{color:var(--fr);font-weight:500}
#E .vis .av-b.vz-lea.vz-cache2{opacity:0;transform:scale(.6)}
#E .vis .vz-l3 .ligne{transition:opacity .35s,transform .4s cubic-bezier(.2,.8,.2,1)}#E .vis .vz-l3 .ligne.vz-cache2{opacity:0;transform:translateY(8px)}
#E .vis .vz-ic{flex:none;width:30px;height:30px;border-radius:9px;background:var(--rose);color:var(--fr);display:grid;place-items:center;margin-right:12px}#E .vis .vz-ic svg{width:17px;height:17px}
/* fiche : elle se remplit sous le doigt */
#E .vis [data-e="e-notes"]{position:relative}
#E .vis .vz-rep{flex:none;font-size:14px;color:var(--fo);min-width:10px;text-align:right;transition:transform .12s}
#E .vis .vz-rep.vz-tape::after{content:"";display:inline-block;width:1.5px;height:15px;margin-left:1px;vertical-align:-2px;background:var(--fr);animation:vis-cur .8s steps(1) infinite}
@keyframes vis-cur{50%{opacity:0}}
#E .vis .vz-sous{display:block;font-size:12.5px;color:var(--fr)}
#E .vis .vz-sous.vz-tape::after{content:"";display:inline-block;width:1.5px;height:13px;margin-left:1px;vertical-align:-2px;background:var(--fr);animation:vis-cur .8s steps(1) infinite}
#E .vis .fi-on button{transition:background .2s,color .2s,box-shadow .2s,transform .12s}
#E .vis .fi-on button.vz-oui{background:#fff;color:#1E1C1B;box-shadow:0 1px 4px rgba(0,0,0,.12)}
#E .vis .vz-puces{display:flex;gap:6px;padding:0 0 0 42px;max-height:0;opacity:0;overflow:hidden;transition:max-height .35s cubic-bezier(.2,.8,.2,1),opacity .25s,padding .35s}
#E .vis .vz-puces.vz-ouvert{max-height:50px;opacity:1;padding-bottom:12px}
#E .vis .vz-puces span{padding:6px 12px;border-radius:99px;background:var(--rose);font-size:13px;color:var(--fo);transition:background .2s,color .2s,transform .12s}
#E .vis .vz-puces span.vz-on{background:var(--fr);color:#fff}
#E .vis .vz-msg{background:#fff;border-radius:22px;padding:12px 14px 14px;box-shadow:0 10px 30px -18px rgba(0,0,0,.35)}
#E .vis .vz-msg-h{display:flex;flex-direction:column;align-items:center;gap:3px;padding-bottom:10px;border-bottom:1px solid #EEEEF0}
#E .vis .vz-msg-av{width:44px;height:44px;border-radius:50%;background:var(--v-h1,#D7EAFA);color:var(--fr);font-weight:600;display:grid;place-items:center;font:500 20px system-ui,-apple-system,sans-serif}
#E .vis .vz-msg-h b{font:500 13px system-ui,-apple-system,sans-serif;color:#1E1C1B}#E .vis .vz-msg-h small{font-size:11px;color:#8E8E93}
#E .vis .vz-msg-d{text-align:center;font:600 11.5px system-ui,-apple-system,sans-serif;letter-spacing:.04em;color:var(--fo);margin:12px 0 10px}
#E .vis .vz-msg .vz-msg-d{opacity:0;transition:opacity .3s}#E .vis .vz-msg.vz-m1 .vz-msg-d{opacity:1}
@media (max-width:360px){#E .vis .vz-msg-d{font-size:10px;letter-spacing:.02em;white-space:nowrap}}
#E .vis .vz-msg-tape{display:none;width:58px;height:36px;border-radius:18px;background:#E9E9EB;align-items:center;justify-content:center;gap:4px}
#E .vis .vz-msg-tape i{width:7px;height:7px;border-radius:50%;background:#9A9AA0;animation:vis-pt 1s infinite}#E .vis .vz-msg-tape i:nth-child(2){animation-delay:.15s}#E .vis .vz-msg-tape i:nth-child(3){animation-delay:.3s}
@keyframes vis-pt{0%,60%,100%{opacity:.35}30%{opacity:1}}
#E .vis .vz-msg.vz-m1 .vz-msg-tape{display:flex}#E .vis .vz-msg.vz-m2 .vz-msg-tape{display:none}
#E .vis .vz-sms{position:relative;max-width:92%;background:#E9E9EB;border-radius:20px;padding:11px 14px;font:400 16.5px/1.4 system-ui,-apple-system,sans-serif;color:#000;opacity:0;transform:scale(.9);transform-origin:0 100%;transition:opacity .25s,transform .35s cubic-bezier(.3,1.4,.5,1)}
#E .vis .vz-sms::before{content:"";position:absolute;left:-5px;bottom:0;width:16px;height:16px;background:#E9E9EB;border-bottom-right-radius:14px}
#E .vis .vz-sms::after{content:"";position:absolute;left:-8px;bottom:0;width:8px;height:16px;background:#fff;border-bottom-right-radius:9px}
#E .vis .vz-msg.vz-m2 .vz-sms{opacity:1;transform:none}
#E .vis .vz-msg .vz-ok{opacity:0;transition:opacity .3s;font:600 14px Jost,system-ui,sans-serif;color:var(--fo);margin:10px 2px 0}#E .vis .vz-msg.vz-m3 .vz-ok{opacity:1}
#E .vis .vz-mdw{position:relative;height:260px}
#E .vis .vz-md,#E .vis .vz-conv{position:absolute;inset:0;background:#fff;border-radius:22px;padding:14px;box-shadow:0 10px 30px -18px rgba(0,0,0,.35);transition:opacity .4s,transform .5s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-conv{opacity:0;transform:translateX(40px);padding:10px 12px}
#E .vis .vz-mdw.vz-c2 .vz-md{opacity:0;transform:translateX(-40px)}#E .vis .vz-mdw.vz-c2 .vz-conv{opacity:1;transform:none}
#E .vis .vz-md-h{display:flex;align-items:baseline;justify-content:space-between}#E .vis .vz-md-h b{font:700 19px LoginailTitre,Jost,sans-serif;color:var(--fo)}#E .vis .vz-md-h span{font-size:13px;color:var(--gris)}
#E .vis .vz-md-c{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
#E .vis .vz-md-c>div{display:flex;flex-direction:column;gap:6px;align-items:stretch;text-align:center}
#E .vis .vz-md-c small{font-size:12.5px;color:var(--gris);margin-bottom:2px}
#E .vis .vz-md-c span{padding:8px 0;border-radius:12px;background:var(--rose);font-size:15px;color:var(--fo);transition:background .2s,color .2s,transform .12s}
#E .vis .vz-md-c span.vz-on{background:var(--fr);color:#fff}
#E .vis .vz-md-b{padding:11px 0;border-radius:99px;background:var(--fr);color:#fff;text-align:center;font-size:15px;transition:transform .12s}
#E .vis .vz-md-t{position:absolute;left:50%;bottom:62px;transform:translateX(-50%) translateY(8px);padding:7px 14px;border-radius:99px;background:rgba(20,22,30,.86);color:#fff;font-size:13px;white-space:nowrap;opacity:0;transition:opacity .25s,transform .3s}
#E .vis .vz-md.vz-cp .vz-md-t{opacity:1;transform:translateX(-50%)}
#E .vis .vz-bl,#E .vis .vz-gr{max-width:82%;border-radius:20px;padding:9px 13px;font:400 14.5px/1.35 system-ui,-apple-system,sans-serif;margin-top:10px;opacity:0;transform:scale(.9);transition:opacity .25s,transform .35s cubic-bezier(.3,1.4,.5,1)}
#E .vis .vz-bl{margin-left:auto;background:#D6E7F8;color:#1F2E5C;transform-origin:100% 100%}
#E .vis .vz-gr{background:#E9E9EB;color:#000;transform-origin:0 100%}
#E .vis .vz-conv.vz-b1 .vz-bl,#E .vis .vz-conv.vz-b2 .vz-gr{opacity:1;transform:none}
@media (max-width:340px){#E .vis .vz-mdw{height:300px}#E .vis .vz-bl,#E .vis .vz-gr{font-size:13px}}
#E .vis .vz-at{background:#fff;border-radius:22px;padding:16px;box-shadow:0 10px 30px -18px rgba(0,0,0,.35)}
#E .vis .vz-at-h{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px}#E .vis .vz-at-h b{font:700 20px LoginailTitre,Jost,sans-serif;color:var(--fo)}#E .vis .vz-at-h span{font-size:13px;color:var(--gris)}
#E .vis .vz-at-slot{position:relative;height:58px;border-radius:16px;background:var(--rose);overflow:hidden}
#E .vis .vz-at-p{position:absolute;inset:0;display:flex;align-items:center;gap:10px;padding:0 14px;transition:opacity .45s,transform .55s cubic-bezier(.3,1.2,.5,1)}
#E .vis .vz-at-p b{font-size:17px;font-weight:500;color:var(--fo)}#E .vis .vz-at-p small{margin-left:auto;font-size:13.5px;color:var(--gris);transition:color .3s}
#E .vis .vz-av{width:34px;height:34px;border-radius:50%;background:#fff;color:var(--fr);display:grid;place-items:center;font-size:15px;font-weight:500;flex:none}
#E .vis .vz-clara small{opacity:0}#E .vis .vz-at.vz-a1 .vz-clara small{opacity:0}#E .vis .vz-at.vz-a1 .vz-clara b{text-decoration:line-through;text-decoration-color:var(--fo)}
#E .vis .vz-sarah{opacity:0;transform:translateY(60px)}
/* 03/12 soir (Marie : « un gros tampon ANNULÉ », « prendre sa place : plus visible, plus sympa ») */
#E .vis .vz-at-slot{height:66px;transition:background .5s}
#E .vis .vz-tampon{position:absolute;right:14px;top:50%;z-index:2;padding:4px 12px;border:3px solid var(--fo);border-radius:8px;color:var(--fo);font:800 20px/1 Jost,sans-serif;letter-spacing:.12em;opacity:0;transform:translateY(-50%) rotate(-12deg) scale(2.4);pointer-events:none}
#E .vis .vz-at.vz-a1 .vz-tampon{opacity:.9;transform:translateY(-50%) rotate(-12deg) scale(1);transition:opacity .12s,transform .28s cubic-bezier(.4,1.6,.6,1)}
#E .vis .vz-at.vz-a1 .vz-clara{opacity:.45}
#E .vis .vz-at.vz-a2 .vz-tampon{opacity:0;transform:translateY(-90%) rotate(-12deg) scale(1);transition:opacity .35s,transform .45s}
#E .vis .vz-at.vz-a2 .vz-at-slot{background:#DFF3E6}
#E .vis .vz-sarah small{padding:5px 11px;border-radius:99px;background:#fff;color:#2E7D4F!important;font-weight:500}
#E .vis .vz-sarah .vz-av{background:#2E7D4F;color:#fff}
#E .vis .vz-at.vz-a2 .vz-clara{opacity:0;transform:translateY(-40px)}#E .vis .vz-at.vz-a2 .vz-sarah{opacity:1;transform:none;transition:opacity .3s,transform .6s cubic-bezier(.3,1.5,.5,1)}
#E .vis .vz-at-l{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:14px}#E .vis .vz-at-l small{width:100%;font-size:13px;color:var(--gris);margin-bottom:2px}
#E .vis .vz-chip{padding:6px 12px;border-radius:99px;background:var(--rose);font-size:14px;color:var(--fo);transition:opacity .4s,transform .45s,max-width .45s,padding .45s,margin .45s;max-width:120px;overflow:hidden;white-space:nowrap}
#E .vis .vz-chip-s{background:var(--fr);color:#fff}
#E .vis .vz-at.vz-a2 .vz-chip-s{opacity:0;transform:translateY(-30px);max-width:0;padding-left:0;padding-right:0;margin-right:-6px}
#E .vis .vz-at-ok{margin-top:12px;font-size:14px;font-weight:500;color:#3B8A5A;opacity:0;transition:opacity .35s}#E .vis .vz-at.vz-a3 .vz-at-ok{opacity:1}
#E .vis .vz-ok{font-size:12.5px;color:#3B8A5A;margin:6px 2px 0}
/* Mon site : le studio (la forme d'avant) + En-tête · Fond · Écriture · Charms */
#E .vis .vz-studio{background:linear-gradient(var(--v-h1,#F6E9EA),var(--v-h2,#F3ECE8));border-radius:24px;padding:10px 10px 0;overflow:hidden;margin-top:10px}
#E .vis .vz-st-haut{display:flex;justify-content:space-between;align-items:center;padding:0 4px 8px}
#E .vis .vz-st-logo{font:700 14px LoginailTitre,Jost,sans-serif;letter-spacing:-.01em}#E .vis .vz-st-fini{background:var(--fr);color:#fff;font-size:11.5px;padding:5px 11px;border-radius:99px}
#E .vis .vz-st-tel{width:172px;height:262px;margin:0 auto;border-radius:26px;background:#111;padding:5px}
#E .vis .vz-ms{position:relative;width:100%;height:100%;border-radius:21px;overflow:hidden}
#E .vis .vz-ms-fond,#E .vis .vz-ms-fond2{position:absolute;inset:0;transition:opacity .5s}
#E .vis .vz-ms-menu{position:absolute;top:9%;right:8%;width:16%;aspect-ratio:1;border-radius:50%;background:#2F4C7A;z-index:1}
#E .vis .vz-ms-ovale{position:absolute;left:16%;top:9%;width:68%;height:52%;object-fit:cover;object-position:center 30%;transition:clip-path .5s cubic-bezier(.3,.8,.2,1)}
#E .vis .vz-ms-carte{position:absolute;left:8%;right:8%;top:64%;background:rgba(255,255,255,.62);border-radius:10px;padding:4% 3%;text-align:center}
#E .vis .vz-ms-carte small{display:block;font-size:6px;letter-spacing:.14em;color:#6E8BB5}
#E .vis .vz-ms-carte b{display:block;white-space:nowrap;color:#1F2E5C;margin-top:2px;transition:opacity .18s}
#E .vis .vz-poses img{position:absolute;width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,0,0,.3));animation:vis-pose .45s cubic-bezier(.3,1.6,.5,1) both;z-index:2}
@keyframes vis-pose{from{transform:scale(0) rotate(-20deg);opacity:0}}
#E .vis .vz-st-feuille{position:relative;margin:-26px -10px 0;background:#fff;border-radius:22px 22px 0 0;padding:8px 12px 12px;text-align:center;box-shadow:0 -6px 20px -10px rgba(0,0,0,.15);z-index:3}
#E .vis .vz-st-poignee{display:block;width:34px;height:4px;border-radius:9px;background:var(--v-h1,#E3DBD5);margin:0 auto 8px}
#E .vis .vz-st-ong{display:flex;background:var(--rose);border-radius:99px;padding:3px;margin-bottom:8px}
#E .vis .vz-st-ong span{flex:1;padding:5px 0;border-radius:99px;font-size:11.5px;color:var(--gris);transition:background .2s,color .2s,transform .12s}
#E .vis .vz-st-ong span.vz-on{background:#fff;color:#1E1C1B;box-shadow:0 1px 3px rgba(0,0,0,.1)}
#E .vis .vz-st-grille{display:none;grid-template-columns:repeat(4,1fr);gap:6px;height:102px;align-content:start}
#E .vis .vz-st-grille.vz-on{display:grid;animation:vis-fondu .2s ease both}
#E .vis .vz-st-grille i{height:48px;border-radius:12px;display:grid;place-items:center;position:relative;font-style:normal;transition:background .2s,transform .15s}
#E .vis .vz-st-grille i img{width:38px;height:38px;object-fit:contain}
#E .vis .vz-st-grille.vz-g4 i{height:102px;align-content:center;gap:6px;font-size:11px;color:var(--fo)}
#E .vis .vz-st-grille.vz-g4 i>b{width:40px;height:54px;border-radius:9px;display:block}
#E .vis .vz-st-grille.vz-g4 i>b.vz-aa{display:grid;place-items:center;color:#1F2E5C;background:#EEF5FC}
#E .vis .vz-st-grille i.vz-on{background:var(--rose)}#E .vis .vz-st-grille i.vz-on::after{content:"";position:absolute;top:4px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--fr)}
/* La story : l'appli, le menu de partage, puis un faux Instagram */
#E .vis .vz-sto{position:relative;margin-top:22px}
#E .vis .vz-sto .dsp-ouvre{margin:0;width:100%;text-align:left;transition:transform .12s}
#E .vis .vz-sv{width:36px;height:50px;flex:none;border-radius:8px;background:url(${FOND}) center/cover #E6F0FA;box-shadow:0 0 0 2px #fff}
#E .vis .vz-img{position:relative;width:160px;aspect-ratio:9/16;margin:14px auto 0;border-radius:16px;overflow:hidden;background:url(${FOND}) center/cover #E6F0FA;box-shadow:0 14px 30px -16px rgba(31,46,92,.45);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-img.vz-cache2{opacity:0;transform:translateY(16px) scale(.94)}
#E .vis .vz-img-p{position:absolute;left:8%;right:8%;top:13%;bottom:13%;background:rgba(255,255,255,.86);border-radius:10px;padding:9px 6px 6px;text-align:center}
#E .vis .vz-img-p>b{display:block;font:italic 800 13px 'Literata Italique',Georgia,serif;color:#1F2E5C;white-space:nowrap}
#E .vis .vz-img-p>small{display:block;font-size:5.5px;letter-spacing:.2em;color:#6E7A8E;margin-top:4px}
#E .vis .vz-img-p>em{display:block;font-style:normal;font-size:6.5px;letter-spacing:.14em;color:#1F2E5C;margin-top:3px}
#E .vis .vz-col{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:7px}
#E .vis .vz-col>div{background:rgba(214,230,246,.6);border-radius:6px;padding:4px 0 5px;min-height:74px}
#E .vis .vz-col small{display:block;font-size:5px;letter-spacing:.1em;color:#6E7A8E}#E .vis .vz-col u{display:block;text-decoration:none;font-size:8.5px;color:#1F2E5C;margin-bottom:2px}
#E .vis .vz-col i{display:block;font-style:normal;font-size:7.5px;line-height:1.45;color:#2A1B1E}
#E .vis .vz-img-l{position:absolute;left:0;right:0;bottom:4.5%;text-align:center;font-size:5.5px;color:#1F2E5C}
#E .vis .vz-partage{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:46px;margin-top:12px;border-radius:99px;background:var(--fr);color:#fff;font-size:15px;transition:transform .12s}#E .vis .vz-partage svg{width:18px;height:18px}
#E .vis .vz-pf{position:absolute;left:0;right:0;bottom:0;z-index:6;background:#F2F2F4;border-radius:22px 22px 0 0;padding:8px 16px max(22px,env(safe-area-inset-bottom));box-shadow:0 -10px 30px -12px rgba(0,0,0,.3);transform:translateY(105%);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-pf.vz-ouvert{transform:none}
#E .vis .vz-pf>small{display:block;text-align:center;font-size:13px;font-weight:500;color:#1E1C1B;margin:2px 0 12px}
#E .vis .vz-pf-l{position:relative;display:flex;justify-content:space-around}
#E .vis .vz-pf-l span{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;color:#3A3533;transition:transform .12s}
#E .vis .vz-pf-l span i{width:54px;height:54px;border-radius:14px;display:grid;place-items:center;color:#fff}#E .vis .vz-pf-l span i svg{width:26px;height:26px}
#E .vis .vz-ig{position:absolute;inset:0;z-index:7;background:transparent;opacity:0;visibility:hidden;transform:scale(.96);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1),visibility 0s .45s}
#E .vis.vz-igon .vz-ig{transform:none;opacity:1;visibility:visible;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis.vz-igon .vz-pf,#E .vis.vz-igon .vz-sto{opacity:0;transition:opacity .25s}
#E .vis .vz-ig-in{position:absolute;left:50%;top:max(34px,calc(env(safe-area-inset-top) + 12px));transform:translateX(-50%);background:#fff;border-radius:22px;padding:8px 8px 4px;box-sizing:content-box;box-shadow:0 14px 40px rgba(31,43,64,.22),0 0 0 1px rgba(31,43,64,.06)}
#E .vis .vz-ig .vz-img{margin:0;box-shadow:none;border-radius:14px}
#E .vis .vz-ig-ed{position:absolute;inset:0;pointer-events:none;transition:opacity .3s}
#E .vis .vz-ig-ed b{position:absolute;top:8px;left:10px;color:#fff;font:300 24px/1 Jost,sans-serif;text-shadow:0 1px 4px rgba(0,0,0,.4)}
#E .vis .vz-ig-ed span{position:absolute;top:10px;right:10px;display:flex;gap:8px}
#E .vis .vz-ig-ed span i{width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;display:grid;place-items:center;font:italic 600 12px 'Literata Italique',Georgia,serif}#E .vis .vz-ig-ed span i svg{width:15px;height:15px}
#E .vis .vz-ig.vz-poste .vz-ig-ed{opacity:0}
#E .vis .vz-img .vz-insta{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s}
#E .vis .vz-ig.vz-poste .vz-insta{opacity:1}
#E .vis .vz-insta>i{position:absolute;top:5px;left:7px;right:7px;height:2px;border-radius:2px;background:rgba(255,255,255,.45);overflow:hidden}
#E .vis .vz-insta>i::after{content:"";position:absolute;inset:0;background:#fff;transform:scaleX(0);transform-origin:left}
#E .vis .vz-ig.vz-poste .vz-insta>i::after{transform:scaleX(1);transition:transform 5s linear}
#E .vis .vz-insta>b{position:absolute;top:11px;left:8px;display:flex;align-items:center;gap:4px;font-size:7.5px;font-weight:500;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5)}
#E .vis .vz-insta>b::before{content:"";width:13px;height:13px;border-radius:50%;background:url(${VIMG}fille.jpg) center/cover;box-shadow:0 0 0 1.5px #fff}
#E .vis .vz-insta>b small{font-weight:400;opacity:.85}
#E .vis .vz-ig-bas{position:relative;display:flex;align-items:center;gap:8px;margin-top:10px;height:40px}
#E .vis .vz-ig-bas>span{display:flex;align-items:center;gap:6px;height:36px;padding:0 14px;border-radius:99px;font-size:12.5px;white-space:nowrap;transition:transform .12s}
#E .vis .vz-ig-p1{background:var(--rose);color:var(--fo)}#E .vis .vz-ig-p1 i{width:20px;height:20px;border-radius:50%;background:url(${VIMG}fille.jpg) center/cover}
#E .vis .vz-ig-p2{background:var(--rose);color:var(--fo)}
#E .vis .vz-ig-msg,#E .vis .vz-ig-coeur{display:none!important}
#E .vis .vz-sto-t{position:absolute;left:50%;bottom:58px;transform:translateX(-50%) translateY(8px);padding:8px 14px;border-radius:99px;background:rgba(20,22,30,.86);color:#fff;font-size:13px;white-space:nowrap;opacity:0;transition:opacity .25s,transform .3s;z-index:3}
#E .vis .vz-sto.vz-enr .vz-sto-t{opacity:1;transform:translateX(-50%)}
#E .vis .vz-ig-c{overflow:hidden;border-radius:14px;width:max-content;margin:0 auto}
#E .vis .vz-lien{position:absolute;left:50%;bottom:9%;transform:translateX(-50%) scale(.6);opacity:0;display:flex;align-items:center;gap:5px;padding:7px 12px;border-radius:9px;background:#fff;color:#2F6FEB;font:600 12px system-ui,-apple-system,sans-serif;letter-spacing:.02em;box-shadow:0 4px 14px rgba(0,0,0,.25);transition:opacity .3s,transform .45s cubic-bezier(.3,1.5,.5,1);z-index:3}
#E .vis .vz-lien svg{width:14px;height:14px}
#E .vis .vz-lien.vz-appui{transform:translateX(-50%) scale(.92)!important}
#E .vis .vz-ig.vz-cli .vz-lien{opacity:1;transform:translateX(-50%) scale(1)}
#E .vis .vz-cote{position:absolute;top:46px;z-index:4;left:50%;transform:translateX(-50%);padding:4px 12px;border-radius:99px;background:#fff;color:#111;font:600 11.5px system-ui,-apple-system,sans-serif;white-space:nowrap;opacity:0;transition:opacity .35s}
#E .vis .vz-ig.vz-cli .vz-cote{opacity:1}
#E .vis .vz-resa{position:absolute;left:0;right:0;bottom:0;z-index:5;background:#fff;border-radius:16px 16px 14px 14px;padding:8px 12px 14px;text-align:center;transform:translateY(105%);transition:transform .5s cubic-bezier(.2,.8,.2,1);font-family:Jost,system-ui,sans-serif;color:#1F2E5C}
#E .vis .vz-ig.vz-rs .vz-resa{transform:none}
#E .vis .vz-resa-p{display:block;width:30px;height:4px;border-radius:9px;background:#DDE3EA;margin:0 auto 8px}
#E .vis .vz-resa>small{display:block;font-size:10px;color:#8A93A3}
#E .vis .vz-resa>b{display:block;font:700 18px LoginailTitre,Jost,sans-serif;margin-top:4px}
#E .vis .vz-resa-q{display:block;font-size:12px;color:#6E7A8E;margin-top:2px}
#E .vis .vz-resa-h{display:flex;gap:8px;justify-content:center;margin:12px 0}
#E .vis .vz-resa-h span{flex:1;max-width:84px;padding:9px 0;border-radius:12px;background:#EEF4FB;font-size:15px;transition:background .2s,color .2s,transform .12s}
#E .vis .vz-resa-h span.vz-on{background:#1F2E5C;color:#fff}
#E .vis .vz-resa-btn{padding:11px 0;border-radius:99px;background:#1F2E5C;color:#fff;font-size:14.5px;opacity:.35;transition:opacity .25s,transform .12s}
#E .vis .vz-resa.vz-pret .vz-resa-btn{opacity:1}
#E .vis .vz-resa-ok{position:absolute;inset:0;border-radius:inherit;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;opacity:0;transition:opacity .3s}
#E .vis .vz-resa-ok em{width:44px;height:44px;border-radius:50%;background:#D3F0DC;color:#2E7D4F;display:grid;place-items:center;font-style:normal;font-size:22px;transform:scale(.4);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
#E .vis .vz-resa-ok b{font:700 17px LoginailTitre,Jost,sans-serif}#E .vis .vz-resa-ok small{font-size:12px;color:#6E7A8E}
#E .vis .vz-resa.vz-fait .vz-resa-ok{opacity:1}#E .vis .vz-resa.vz-fait .vz-resa-ok em{transform:none}
#E .vis .vz-ig-msg{flex:1;border:1px solid rgba(31,43,64,.18);color:var(--gris)}
#E .vis .vz-ig-coeur{color:var(--fo);width:36px;justify-content:center;padding:0!important}#E .vis .vz-ig-coeur svg{width:24px;height:24px}
#E .vis .vz-ig.vz-poste .vz-ig-p1,#E .vis .vz-ig.vz-poste .vz-ig-p2{display:none}
#E .vis .vz-ig.vz-poste .vz-ig-msg,#E .vis .vz-ig.vz-poste .vz-ig-coeur{display:flex!important}
#E .vis .vz-vues{position:absolute;left:10px;bottom:10px;font-size:10px;color:#fff;background:rgba(0,0,0,.4);padding:3px 8px;border-radius:99px;opacity:0;transition:opacity .3s}
#E .vis .vz-vues.vz-vu{opacity:1}
#E .vis .vz-coeurs i{position:absolute;bottom:30px;font-style:normal;font-size:20px;color:#FF4D6D;animation:vis-monte 1.6s ease-out both;pointer-events:none}
@keyframes vis-monte{from{opacity:0;transform:translate(0,0) scale(.4)}20%{opacity:1;transform:translate(-4px,-20px) scale(1.1)}to{opacity:0;transform:translate(var(--dx,-10px),-150px) scale(.9)}}
#E .vis .vz-notif.vz-n3{position:absolute;left:-14px;right:-14px;top:-6px;margin:0;z-index:8}
/* Réglages */
#E .vis .vz-reg .sw{flex:none;pointer-events:none}
/* le noir autour, la bulle */
#E .vis-trou{position:absolute;z-index:10;border-radius:24px;box-shadow:0 0 0 0 rgba(34,53,91,0),0 0 0 1000px rgba(24,20,20,.8);pointer-events:none;transition:all .45s cubic-bezier(.3,.8,.2,1)}
/* 19/12 nuit (Marie : « tu laisses le fond noir ; c'est juste que le rond en bas, il reste pas noir », avec ta prochaine cliente, ta journée…) :
   pendant les parties d'une page, la barre du bas passe au-dessus du noir, mais seul son rond reste clair : la barre et les autres ronds prennent la couleur du noir */
html body #E .vis nav.ong.vz-seul.vz-seul{z-index:11;background:rgb(70,67,67)!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-color:transparent!important;outline:0!important}
html body #E .vis nav.ong.vz-seul.vz-seul::before,html body #E .vis nav.ong.vz-seul.vz-seul::after{display:none!important}
html body #E .vis nav.ong.vz-seul.vz-seul>.glisse{background:#fff!important;box-shadow:0 0 0 4px rgba(255,255,255,.18)!important}
html body #E .vis nav.ong.vz-seul.vz-seul [data-n]:not(.on){opacity:.28!important}
html body #E .vis nav.ong [data-n].vz-nomme{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:1px!important}
html body #E .vis nav.ong [data-n].vz-nomme svg{width:20px!important;height:20px!important;margin-top:1px}
html body #E .vis nav.ong [data-n] .vz-nom.vz-nom{display:block!important;position:static!important;width:auto!important;height:auto!important;clip:auto!important;clip-path:none!important;overflow:visible!important;margin:0!important;padding:0!important;opacity:1!important;transform:none;font:500 10.5px/1.05 Jost,sans-serif;letter-spacing:0;color:#22355B;white-space:nowrap;animation:vzNom .25s ease both}
@keyframes vzNom{from{opacity:0;transform:translateY(2px)}to{opacity:1;transform:none}}
#E .vis.vz-sans .vis-trou{transition:none}   /* 19/12 soir : plus sombre (.76 → .87) : l'Accueil a plus de parties, la phrase ne se mélange plus au texte dessous */
#E .vis-capte{position:absolute;inset:0;z-index:10;cursor:pointer}
/* 24/12 (Marie) : bulles en bleu ciel uni, comme la carte Loginail Plus ; fin contour blanc, sinon la dernière bulle se confond avec cette carte sur un petit écran */
#E .vis-bulle{position:absolute;z-index:11;left:18px;right:18px;padding:10px 12px 12px;border-radius:20px;background:var(--v-h1,#C8E6FC);text-align:center;color:var(--v-fonce,#1C2B4B);box-shadow:0 0 0 2px #fff,0 16px 36px -12px rgba(28,43,75,.55);transition:top .45s cubic-bezier(.3,.8,.2,1);pointer-events:none}
#E .vis-bulle h2{font:700 23px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;text-wrap:balance;margin:0;color:inherit}#E .vis-bulle p{text-wrap:balance;font-size:15.5px;margin:6px 0 0;line-height:1.4;opacity:.92}
#E .vis-bulle.vz-entre h2,#E .vis-bulle.vz-entre p{animation:vis-entre .4s cubic-bezier(.2,.8,.2,1) both}#E .vis-bulle.vz-entre p{animation-delay:.06s}
@keyframes vis-entre{from{opacity:0;transform:translateY(10px)}}
#E .vis-revoir{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:13px;color:#776D64;text-decoration:underline;text-underline-offset:3px;cursor:pointer;color:var(--v-doux,#776D64)}
@media (max-height:700px){#E .vis .vz-ms-carte small{font-size:4.5px}#E .vis .vz-ms-carte b{zoom:.75}#E .vis .vz-st-tel{width:118px;height:178px;border-radius:20px;padding:4px}#E .vis .vz-ms{border-radius:16px}#E .vis .vz-poses img{width:30px;height:30px}#E .vis .vz-st-grille{height:86px}#E .vis .vz-st-grille i{height:40px}#E .vis .vz-st-grille i img{width:32px;height:32px}#E .vis .vz-st-grille.vz-g4 i{height:86px}#E .vis .vz-st-grille.vz-g4 i>b{width:34px;height:46px}#E .vis .vz-st-feuille{margin-top:-18px}#E .vis .vz-img{width:136px}#E .vis .vz-col>div{min-height:60px}#E .vis .vz-col i{font-size:6.5px}}
@media (max-height:640px){#E .vis .vz-reg .ligne:nth-child(3),#E .vis .vz-reg .ligne:nth-child(4){display:none}}
@media (max-height:640px){#E .vis-bulle h2{font-size:19px}#E .vis-bulle p{font-size:14px}}
@media (max-height:600px){#E .vis-bulle h2{font-size:18px}#E .vis .vz-img{width:116px}#E .vis .vz-st-haut{display:none}#E .vis .vz-studio{padding-top:8px}#E .vis .vz-st-tel{width:96px;height:146px}}
/* 21/12 nuit : le tour en 5 écrans. Dans la bulle : où elle en est (5 points) et le bouton ; la croix en haut à droite */
#E .vis-bas{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px}
#E .vis-pts{display:flex;align-items:center;gap:6px;padding-left:8px}
#E .vis-pts i{width:7px;height:7px;border-radius:7px;background:color-mix(in srgb,var(--v-fonce,#1C2B4B) 26%,transparent);transition:width .25s cubic-bezier(.23,1,.32,1),background-color .25s cubic-bezier(.23,1,.32,1)}
#E .vis-pts i.on{width:20px;background:var(--v-fonce,#1C2B4B)}
#E .vis-suiv{pointer-events:auto;flex:none;height:44px;min-width:116px;padding:0 20px;border:0;border-radius:22px;background:var(--v-fonce,#1C2B4B);color:#fff;font:500 16px Jost,system-ui,sans-serif;cursor:pointer;transition:transform .14s cubic-bezier(.23,1,.32,1)}
#E .vis-suiv:active{transform:scale(.97)}
#E .vis-x{position:absolute;z-index:12;top:max(12px,calc(env(safe-area-inset-top) + 6px));right:14px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .14s cubic-bezier(.23,1,.32,1)}
#E .vis-x::before{content:"";position:absolute;inset:-6px}
#E .vis-x:active{transform:scale(.92)}
/* 22/12 : le tour dans sa VRAIE appli (rien de faux : le calque est transparent, il ne porte que la bulle et les deux doigts) */
#E .vis.vis-vrai{background:transparent;animation:none}
#E .vis-vrai .vis-bulle{top:auto;bottom:96px;padding:16px 14px 14px;transition:opacity .28s cubic-bezier(.23,1,.32,1),transform .28s cubic-bezier(.23,1,.32,1)}
#E .vis-vrai.vz-sans .vis-bulle,#E .vis-vrai.vz-part .vis-bulle{opacity:0;transform:translateY(14px)}
#E .vis-vrai .vis-bulle h2{padding:0 6px}
#E .vis-vrai .vis-x{position:relative;top:auto;right:auto;flex:none;width:auto;height:44px;padding:0 8px;background:none;border-radius:12px;color:var(--v-fonce,#1C2B4B);font:500 16px Jost,system-ui,sans-serif;pointer-events:auto}
#E .vis-vrai .vis-x::before{inset:0 -8px 0 -10px}
#E .vis-vrai .vis-x[hidden]{display:grid;visibility:hidden}   /* au dernier écran, « Terminer » suffit ; la place reste, les points ne bougent pas */
#E .vis-vrai .vis-pts{padding-left:0}
#E .vis-queue{position:absolute;left:-8px;bottom:-6px;width:16px;height:16px;border-radius:3px;background:var(--v-h1,#C8E6FC);box-shadow:2px 2px 0 #fff;clip-path:polygon(100% 0,120% 0,120% 120%,0 120%,0 100%);transform:translateX(60px) rotate(45deg);transition:transform .42s cubic-bezier(.77,0,.175,1)}
#E .vis-vrai.vz-sans .vis-queue{transition:none}
#E .vis-vrai>.vz-dg{z-index:9;--ex:62px;--ey:58px;transform:translate(calc(var(--ex) * -1),var(--ey))}
#E .vis-vrai>.vz-dg2{transform:translate(var(--ex),calc(var(--ey) * -1))}
#E .vis-vrai.vz-d1>.vz-dg{opacity:1}
#E .vis-vrai.vz-d2>.vz-dg1{transform:translate(calc(var(--ex) * -.38),calc(var(--ey) * .38))}#E .vis-vrai.vz-d2>.vz-dg2{transform:translate(calc(var(--ex) * .38),calc(var(--ey) * -.38))}
/* 24/12 : le vrai bouton dont on parle reste net, entouré ; le reste de la page s'éclaircit (jamais de noir, D217) */
#E .vis-cible{position:absolute;z-index:8;box-sizing:border-box;pointer-events:none;opacity:0;box-shadow:0 0 0 3px var(--v-fonce,#1C2B4B),0 0 0 2000px rgba(238,243,248,.72);transition:left .42s cubic-bezier(.32,.72,0,1),top .42s cubic-bezier(.32,.72,0,1),width .42s cubic-bezier(.32,.72,0,1),height .42s cubic-bezier(.32,.72,0,1),border-radius .42s,opacity .25s ease}
#E .vis-cible.on{opacity:1}#E .vis-vrai.vz-part .vis-cible{opacity:0}
#E .vis-vrai .vis-bulle{transition:opacity .28s cubic-bezier(.23,1,.32,1),transform .28s cubic-bezier(.23,1,.32,1),bottom .42s cubic-bezier(.32,.72,0,1)}
#E .vis-vrai .vis-pts i.on{width:30px;background:linear-gradient(var(--v-fonce,#1C2B4B),var(--v-fonce,#1C2B4B)) 0/calc(var(--f,1)*100%) 100% no-repeat,color-mix(in srgb,var(--v-fonce,#1C2B4B) 26%,transparent)}
@media (max-width:350px){#E .vis-vrai .vis-bulle.vis-bulle h2{font-size:19px;padding:0 4px}#E .vis-vrai .vis-bas{gap:8px}#E .vis-vrai .vis-x{padding:0 4px;font-size:15px}}
html.tour-vrai #E [data-pp-carte],html.tour-vrai #E .dc-in{display:none!important}   /* une seule chose à la fois : ces cartes reviennent après le tour */
html.tour-vrai .c1-bulle{display:none!important}   /* la bulle « couleur de ton appli » attend la fin du tour : une seule chose à la fois */
@media (max-height:640px){#E .vis-vrai .vis-bulle{padding:12px 12px 10px}#E .vis-vrai .vis-bulle h2{font-size:21px}#E .vis-vrai .vis-bulle p{font-size:15px;margin-top:4px}}
@media (prefers-reduced-motion:reduce){#E .vis-vrai .vis-bulle,#E .vis-queue,#E .vis-cible,#E .vis-vrai>.vz-dg{transition:none}}
/* Ton planning : deux doigts se rapprochent, la semaine devient le mois ; ils s'écartent, la semaine revient (comme le vrai geste, pincer-vues.js) */
#E .vis [data-e="e-sem"]{position:relative;overflow:hidden;border-radius:18px}
#E .vis [data-e="e-sem"] .av-g{transform-origin:50% 45%;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .3s cubic-bezier(.23,1,.32,1)}
#E .vis [data-e="e-sem"].vz-pm .av-g{transform:scale(.75);opacity:0}
#E .vis .vz-mois{position:absolute;inset:0;z-index:3;display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:30px repeat(var(--r,5),1fr);padding:0 4px 4px;background:var(--v-carte,#fff);border-radius:inherit;pointer-events:none;opacity:0;transform:scale(1.18);transform-origin:50% 45%;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .3s cubic-bezier(.23,1,.32,1)}
#E .vis [data-e="e-sem"].vz-pm .vz-mois{opacity:1;transform:none}
#E .vis .vz-mois small{align-self:center;text-align:center;font:400 11px Jost,sans-serif;color:#8A93A6}
#E .vis .vz-mois span{display:flex;flex-direction:column;align-items:center;gap:2px;padding-top:6px;border-top:1px solid #E8EDF3;font:400 15px/1 Jost,sans-serif;color:#1C2B4B}
#E .vis .vz-mois span.h{color:#C3C9D4}
#E .vis .vz-mois span b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;font-weight:400}
#E .vis .vz-mois span.auj b{background:#1C2B4B;color:#fff;font-weight:500}
#E .vis .vz-mois span i{display:flex;gap:2px;height:4px}
#E .vis .vz-mois span i u{width:4px;height:4px;border-radius:50%;background:#8E9CB8}
#E .vis .vz-dg{position:absolute;z-index:4;left:50%;top:45%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(34,53,91,.2);border:2px solid rgba(34,53,91,.5);box-shadow:0 6px 16px -6px rgba(34,53,91,.5);pointer-events:none;opacity:0;transition:transform .6s cubic-bezier(.77,0,.175,1),opacity .25s cubic-bezier(.23,1,.32,1)}
#E .vis .vz-dg1{transform:translate(-62px,58px)}#E .vis .vz-dg2{transform:translate(62px,-58px)}
#E .vis .vz-d1 .vz-dg{opacity:1}
#E .vis .vz-d2 .vz-dg1{transform:translate(-24px,22px)}#E .vis .vz-d2 .vz-dg2{transform:translate(24px,-22px)}
/* la vraie barre rapetisse quand une page défile juste après un toucher (apple.js, « bas-petit ») : pas celle du tour, qui garde sa taille et n'a pas de contour */
html body #E.bas-petit .vis nav.ong.o1.o1{transform:none!important}
html body #E.bas-petit .vis nav.ong.o1.o1.vz-seul.vz-seul{border-color:transparent!important}
@media (max-height:640px){#E .vis-bas{margin-top:8px}#E .vis-suiv{height:40px;min-width:104px;font-size:15px}
  #E .vis [data-e="e-notes"] .vz-fid{display:none}   /* petit iPhone : la bulle a maintenant son bouton, la fiche s'arrête à « Sa vie » */
  #E .vis .vz-reg .ligne:nth-child(5){display:none}}
@media (prefers-reduced-motion:reduce){#E .vis *,#E .vis{transition:none!important;animation:none!important}}`;
  document.head.appendChild(st);

  /* ---------- petits dessins (traits fins, comme les icônes de l'appli) ---------- */
  const SV = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    annule: SV('<rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 9.8h17M9.5 13l5 5M14.5 13l-5 5"/>'),
    msg: SV('<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'),
    ok: SV('<circle cx="12" cy="12" r="8.5"/><path d="M8.3 12.3l2.5 2.5 5-5.2"/>'),
    metier: SV('<rect x="3.5" y="7.5" width="17" height="12" rx="3"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17"/>'),
    animal: SV('<circle cx="7" cy="10" r="1.8"/><circle cx="17" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><path d="M12 12.5c-3 0-5 3.4-5 5.2 0 1.6 1.6 2 3 1.5.8-.3 1.3-.4 2-.4s1.2.1 2 .4c1.4.5 3-.1 3-1.5 0-1.8-2-5.2-5-5.2z"/>'),
    tasse: SV('<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M9 3.5v2.5M12.5 3.5v2.5"/>'),
    acompte: SV('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18M7 15h3"/>'),
    sablier: SV('<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 8 5 8 8.5s-8 4.5-8 8.5M16 3.5c0 4-8 5-8 8.5s8 4.5 8 8.5"/>'),
    cadeau: SV('<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3.5 9h17M12 9v11M12 9c-1.5-3.5-5.5-3.5-5.5-1.2C6.5 9 9 9 12 9zm0 0c1.5-3.5 5.5-3.5 5.5-1.2C17.5 9 15 9 12 9z"/>'),
    gateau: SV('<path d="M4.5 20.5h15v-6a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2zM4.5 16c2.5 1.6 4.5-1.6 7.5 0s5 1.6 7.5 0M12 12.5V9M12 6.6c.9-1 .9-2 0-3.1-.9 1.1-.9 2.1 0 3.1z"/>'),
    lien: SV('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'), partage: SV('<path d="M12 3.5v11M8 7.5l4-4 4 4M6 11.5v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6"/>'),
    photo: SV('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".9" fill="currentColor"/>'),
    copie: SV('<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
    tel: SV('<path d="M5 4.5h3l1.5 4-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6.5a2 2 0 0 1 2-2z"/>'),
    coeur: SV('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    musique: SV('<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>'),
  };

  /* ---------- la barre du bas : celle de la vraie appli, recopiée (même dessin, même capsule qui glisse) ---------- */
  function barre() {
    const n = E.querySelector("nav.ong");
    if (!n) return "";
    const c = n.cloneNode(true);
    c.querySelectorAll("[data-go]").forEach(b => { b.dataset.n = b.dataset.go; b.removeAttribute("data-go"); b.classList.remove("on", "pt-nv"); b.tabIndex = -1; });
    c.setAttribute("aria-hidden", "true");
    return c.outerHTML;
  }

  /* ---------- le rond de « Prochaine cliente » (le même dessin que vernis.js, sans minuteur) ---------- */
  function rond(frac, chiffre, mot) {
    let l = "";
    for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, g = i % 6 === 0, r2 = g ? 39.8 : 41.5, s = Math.sin(a), co = Math.cos(a);
      l += `<line class="${g ? "g" : ""}" x1="${(50 + 45 * s).toFixed(2)}" y1="${(50 - 45 * co).toFixed(2)}" x2="${(50 + r2 * s).toFixed(2)}" y2="${(50 - r2 * co).toFixed(2)}"></line>`; }
    const t = frac * 2 * Math.PI, x = (50 + 43.2 * Math.sin(t)).toFixed(2), y = (50 - 43.2 * Math.cos(t)).toFixed(2);
    return `<div class="v-rond" aria-hidden="true"><svg viewBox="0 0 100 100"><g class="tr">${l}</g><path class="p" d="M50 6.8 A43.2 43.2 0 ${frac > .5 ? 1 : 0} 1 ${x} ${y}"></path><circle class="bl" r="3.6" cx="${x}" cy="${y}"></circle></svg><div class="t"><b>${chiffre}</b><small>${mot}</small></div></div>`;
  }
  const rv = (l, nom, j, p) => `<div class="rv2-p" role="listitem"><span class="rv2-rd"><svg viewBox="0 0 50 50" aria-hidden="true"><circle class="f" cx="25" cy="25" r="23"></circle><circle class="v" cx="25" cy="25" r="23" stroke-dasharray="${(144.5 * p).toFixed(1)} 144.5"></circle></svg><span class="rv2-av">${l}</span></span><b>${nom}</b><small>dans ${j} j</small></div>`;
  const ligne = (ic, t, s, fin) => `<div class="ligne"><span class="vz-ic">${ic}</span><div class="t">${t}<span>${s}</span></div>${fin || ""}</div>`;
  /* sa carte de fidélité, en une ligne : les petits ronds de la vraie appli (cartes.js), « 4 visites sur 10 » */
  const carteFid = (fait, pop) => { let r = ""; try { r = window.__carteFid ? __carteFid.mini(fait, 10, pop) : ""; } catch (e) {}
    return `<div class="fi-lg"><span class="fi-ic2">${IC.cadeau}</span><div class="fi-qq">Carte de fidélité<small class="vz-sous" style="color:#776D64">${fait} visites sur 10</small></div>${r}</div>`; };

  /* ---------- le Planning en semaine (même dessin que agenda-vues.js) ---------- */
  const SEM = [
    [[645, 75, "Inès M.", "Rempli. gel"], [840, 75, "Sarah B.", "Rempli. gel"], [930, 75, "Lina R.", "Rempli. gel"]],
    [[540, 75, "Jade M.", "Rempli. gel"], [645, 75, "Camille L.", "Rempli. gel"], [840, 75, "Manon G.", "Rempli. gel"], [1035, 60, "Emma P.", "Semi mains"]],
    [[540, 75, "Clara G.", "Rempli. gel"], [870, 45, "Anaïs R.", "Semi mains"], [1035, 60, "Chloé F.", "Semi mains"]],
    [[540, 75, "Nina D.", "Rempli. gel"], [840, 45, "Diane B.", "Semi mains"], [930, 45, "Elsa L.", "Semi mains"], [1035, 60, "Eva F.", "Semi mains"]],
    [[645, 45, "Fanny M.", "Semi mains"], [840, 45, "Gaëlle B.", "Semi mains"], [930, 45, "Hélène G.", "Semi mains"]],
    [[540, 45, "Inaya F.", "Semi mains"], [645, 45, "Julie A.", "Semi mains"], [840, 45, "Kenza C.", "Semi mains"], [1035, 30, "Laura R.", "French"]]];
  const H0 = 540, H1 = 1140;   /* 9 h → 19 h ; 0,45 px la minute (0,24 sur les petits écrans) */
  let KM = .45;
  function semaine(dL) {
    const lun = plus(dL, -((dL.getDay() + 6) % 7)), iL = (dL.getDay() + 6) % 7, y = m => ((m - H0) * KM).toFixed(1), H = (H1 - H0) * KM;
    const blocs = k => {
      let L = (SEM[k] || []).slice(); if (k === iL) L = L.filter(([m, d]) => m + d <= 600 || m >= 675);
      let h = L.map(([m, d, n, p]) => `<span class="av-b" style="top:${y(m)}px;height:${(d * KM - 2).toFixed(1)}px;left:1px;width:calc(100% - 2px)"><span class="av-h">${hm(m)}</span><span class="av-n">${n}</span><span class="av-p">${p}</span></span>`).join("");
      if (k === iL) h += `<span class="av-b vz-lea" style="top:${y(600)}px;height:${(75 * KM - 2).toFixed(1)}px;left:1px;width:calc(100% - 2px)"><span class="av-h">10:00</span><span class="av-n">Léa M.</span><span class="av-p">en ligne</span></span>`;
      return { h, n: L.length + (k === iL ? 1 : 0) };
    };
    let tj = "", cols = "", hh = "", n = 0;
    for (let m = H0; m <= H1 - 60; m += 60) hh += `<i style="top:${y(m)}px">${m / 60}</i>`;
    const lignes = Array.from({ length: (H1 - H0) / 60 }, (_, i) => `<u style="top:${y(H0 + i * 60)}px"></u>`).join("");
    for (let k = 0; k < 7; k++) {
      const d = plus(lun, k), au = +d === +auj(), b = k < 6 ? blocs(k) : { h: "", n: 0 }; n += b.n;
      tj += `<span class="av-tj${au ? " auj" : ""}">${au ? "auj." : JC[d.getDay()]}<b>${d.getDate()}</b></span>`;
      cols += `<div class="av-col${au ? " auj" : ""}${k === 6 ? " ferme" : ""}">${k < 6 ? lignes : ""}${b.h}</div>`;
    }
    return { n, lun, fin: plus(lun, 6), html: `<div class="av-z av-g" style="height:${44 + H}px;grid-template-rows:44px ${H}px"><em></em>${tj}<div class="av-hh">${hh}</div>${cols}</div>` };
  }

  /* ---------- la fausse page : les vrais morceaux de l'appli, déjà remplis ---------- */
  /* 21/12 nuit : la fausse vue Mois (comme la vraie : les lettres, les numéros, les petits points des rendez-vous), posée sur la semaine */
  function mois(dL) {
    const a = auj(), d1 = new Date(dL.getFullYear(), dL.getMonth(), 1), deb = plus(d1, -((d1.getDay() + 6) % 7)), lunS = plus(dL, -((dL.getDay() + 6) % 7));
    const fin = new Date(dL.getFullYear(), dL.getMonth() + 1, 0), n = Math.ceil((Math.round((fin - deb) / 864e5) + 1) / 7);
    let h = ["L", "M", "M", "J", "V", "S", "D"].map(l => `<small>${l}</small>`).join("");
    for (let k = 0; k < n * 7; k++) {
      const d = plus(deb, k), hors = d.getMonth() !== dL.getMonth(), dim = d.getDay() === 0, sem = d >= lunS && d < plus(lunS, 7);
      const pts = hors || dim ? 0 : sem ? (SEM[(d.getDay() + 6) % 7] || []).length : (d.getDate() * 7 + d.getDay()) % 5;
      h += `<span class="${hors || dim ? "h" : ""}${+d === +a ? " auj" : ""}"><b>${d.getDate()}</b><i>${"<u></u>".repeat(Math.min(4, pts))}</i></span>`;
    }
    return `<div class="vz-mois" style="--r:${n}">${h}</div>`;
  }
  function fausse() {
    const a = auj();
    KM = (document.getElementById("E").offsetHeight || innerHeight) < 640 ? .24 : .45;
    let dL = plus(a, 1); if (dL.getDay() === 0) dL = plus(dL, 1);   /* la réservation de la nuit : le prochain jour ouvert */
    const titre = `${Gd(JL[a.getDay()])} ${jn(a)} ${ML[a.getMonth()]}`, W = semaine(dL);
    /* la story : ses 4 prochains jours et des heures libres */
    const jours = [1, 2, 3, 4].map(k => plus(a, k)), HS = [["10H00", "11H30", "16H30"], ["09H00", "14H00"], ["10H30", "12H00", "15H00", "17H30"], ["11H00", "14H30"]];
    const img = `<div class="vz-img"><div class="vz-img-p"><b>Nails by Drimf</b><small>MES DISPOS</small><em>CETTE SEMAINE</em>
      <div class="vz-col">${jours.map((d, i) => `<div><small>${JC[d.getDay()].replace(".", "").toUpperCase()}</small><u>${d.getDate()}</u>${HS[i].map(h => `<i>${h}</i>`).join("")}</div>`).join("")}</div></div>
      <div class="vz-img-l">Réserve sur mon site</div><div class="vz-insta"><i></i><b>nailsbydrimf <small>à l’instant</small></b></div></div>`;
    const tuile = (f, k, i) => `<i data-v="${i}"${i === 0 ? ' class="vz-on"' : ""}>${f(k)}${k[0]}</i>`;
    const studio = `<div class="vz-studio">
      <div class="vz-st-haut"><span class="vz-st-logo">LOGINAIL</span><span class="vz-st-fini">J’ai fini</span></div>
      <div class="vz-st-tel"><div class="vz-ms"><i class="vz-ms-fond" style="background:${FONDS[0][1]}"></i><i class="vz-ms-fond2" style="opacity:0"></i><i class="vz-ms-menu"></i><img class="vz-ms-ovale" src="${VIMG}fille.jpg" alt="" style="clip-path:${FORMES[0][1]}">
        <div class="vz-ms-carte"><small>PROTHÉSISTE ONGULAIRE · MARSEILLE</small><b style="font:${ECRIS[0][1]}">Nails by Drimf</b></div><div class="vz-poses"></div></div></div>
      <div class="vz-st-feuille"><i class="vz-st-poignee"></i>
       <div class="vz-st-ong"><span data-o="h">En-tête</span><span data-o="f">Fond</span><span data-o="t">Écriture</span><span data-o="c" class="vz-on">Charms</span></div>
       <div class="vz-st-grille vz-g4" data-g="h">${FORMES.map((k, i) => tuile(k => `<b style="background:url(${VIMG}fille.jpg) center 30%/cover;clip-path:${k[1]}"></b>`, k, i)).join("")}</div>
       <div class="vz-st-grille vz-g4" data-g="f">${FONDS.map((k, i) => tuile(k => `<b style="background:${k[1]}"></b>`, k, i)).join("")}</div>
       <div class="vz-st-grille vz-g4" data-g="t">${ECRIS.map((k, i) => tuile(k => `<b class="vz-aa" style="font:${k[1]};font-size:21px">Aa</b>`, k, i)).join("")}</div>
       <div class="vz-st-grille vz-on" data-g="c">${CHARMS.map(c => `<i><img src="${VIMG}charms/${c}.png" alt=""></i>`).join("")}</div>
       <b class="vz-doigt"></b></div></div>`;
    const story = `<div class="vz-sto">
      <div class="dsp-ouvre"><span class="vz-sv" aria-hidden="true"></span><span class="dsp-t"><b>Partager mes dispos</b><small>Ta story de la semaine ou du mois, en 1 clic</small></span><span class="dsp-fl" aria-hidden="true">›</span></div>
      ${img}<div class="vz-partage">${IC.partage}Partager en story</div><div class="vz-sto-t">Image enregistrée dans tes photos ✓</div><b class="vz-doigt"></b></div>`;
    return `<div class="vis-main">
 <section class="vz-page" data-p="acc">
  <div class="v-haut v-haut-acc"><div class="tete"><div><h1 style="--n:${titre.length}">${Gd(JL[a.getDay()])} <em>${jn(a)} ${ML[a.getMonth()]}</em></h1></div></div></div>
  <div data-e="e-jour"><div class="ap"><div class="ap-sec"><h2>Ensuite</h2></div><div class="ap-carte"><div class="ap-quand ap-quand-min"><span class="ap-h">14 h</span><span class="ap-min"><small><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.3 1.6M3.8 6.6l3-2.8M20.2 6.6l-3-2.8M7 19.6l-1.6 1.8M17 19.6l1.6 1.8"/></svg>arrive dans</small><b>25 min</b></span></div><div class="ap-cli"><span class="ap-av">CG</span><div><b>Clara Girard</b><small>Pose gel, remplissage, 45 €</small></div></div><div class="ap-btns"><span class="ap-btn">Appeler</span><span class="ap-btn plein">Message</span></div></div></div></div><div data-e="e-auj"><div class="ap"><div class="ap-sec"><h2>Aujourd’hui</h2></div><div class="ap-carte"><div class="ap-res"><div><b>2 <small>sur 4</small></b><span>clientes</span></div><div><b>150 €</b><span>à encaisser</span></div><div><b>18 h</b><span>tu finis</span></div></div><div class="ap-frise" aria-hidden="true"><i class="fait" style="left:0.0%;width:calc(16.67% - 2px)"></i><i class="fait" style="left:22.22%;width:calc(16.67% - 2px)"></i><i class="" style="left:55.56%;width:calc(16.66% - 2px)"></i><i class="" style="left:83.33%;width:calc(16.67% - 2px)"></i><span class="ap-now" style="left:50.93%"></span></div><div class="ap-heures" aria-hidden="true"><span class="g" style="left:0%">9 h</span><span style="left:33.33%">12 h</span><span style="left:66.67%">15 h</span><span class="d" style="left:100%">18 h</span></div></div></div></div>
  <div data-e="e-libre"><div class="pl-c"><b>Une place s’est libérée</b><span class="q">${Gd(JL[plus(a, 2).getDay()])} ${jn(plus(a, 2))} ${ML[plus(a, 2).getMonth()]} à 14 h 00</span><span class="p">Remplissage</span><small>Inès a annulé il y a 5 min</small><span class="pl-b vz-plb">Partager en story</span><span class="pl-non">Pas cette fois</span></div></div>
  <div data-e="e-revenir"><div class="rv2-k"><b>Elles devraient revenir</b><small>3 clientes</small></div>
  <div class="rv2-l" role="list">${rv("I", "Inès M.", 5, .8)}${rv("C", "Camille L.", 6, .7)}${rv("M", "Manon R.", 2, .95)}</div></div>
 </section>
 <section class="vz-page" data-p="ag">
  <div class="v-haut v-haut-ag"><div class="tete av-tete"><div><h1><span class="av-titre"><span>Semaine</span></span></h1></div></div>
   <div class="nav-sem av-ng"><button tabindex="-1">‹</button><span><b>${Gd(ML[dL.getMonth()])}</b><small>${W.lun.getDate()} ${ML[W.lun.getMonth()].slice(0, 4)}. – ${W.fin.getDate()} ${ML[W.fin.getMonth()].slice(0, 4)}.</small></span><button tabindex="-1">›</button></div></div>
  <div class="k">${W.n} rendez-vous cette semaine</div>
  <div data-e="e-nuit"><div class="vz-notif vz-n1"><span class="vz-logo"><img src="loginail-app2/icone.png" alt=""></span><span class="vz-t"><small>LOGINAIL · CETTE NUIT, 23:14</small><b>Nouvelle réservation sur ton site</b><span>Léa · Remplissage · ${JL[dL.getDay()]} 10 h</span></span></div><div data-e="e-sem">${W.html}${mois(dL)}<b class="vz-dg vz-dg1"></b><b class="vz-dg vz-dg2"></b></div></div>
  <div data-e="e-att"><div class="vz-at">
    <div class="vz-at-h"><b>Samedi 14:00</b><span>Remplissage</span></div>
    <div class="vz-at-slot"><div class="vz-at-p vz-clara"><span class="vz-av">C</span><b>Clara</b><small>a annulé</small></div><span class="vz-tampon">ANNULÉ</span><div class="vz-at-p vz-sarah"><span class="vz-av">S</span><b>Sarah</b><small>prend sa place</small></div></div>
    <div class="vz-at-l"><small>Ta liste d’attente</small><span class="vz-chip vz-chip-s">Sarah</span><span class="vz-chip">Inès</span><span class="vz-chip">Manon</span></div>
    <div class="vz-at-ok">✓ Ta journée reste pleine</div></div></div>
  <div data-e="e-md"><div class="vz-mdw">
    <div class="vz-md"><div class="vz-md-h"><b>Mes dispos</b><span>Cette semaine</span></div>
     <div class="vz-md-c">${jours.slice(1, 4).map((d, i) => `<div><small>${Gd(JC[d.getDay()].replace(".", ""))} ${d.getDate()}</small>${HS[i + 1].slice(0, 3).map(h => `<span data-h="${i}-${h}">${h.replace("H", ":")}</span>`).join("")}</div>`).join("")}</div>
     <div class="vz-md-b">Copier mes dispos</div><div class="vz-md-t">Tes dispos sont copiées ✓</div></div>
    <div class="vz-conv"><div class="vz-msg-h"><span class="vz-msg-av">C</span><b>Camille</b><small>SMS</small></div>
     <div class="vz-bl">Bonjour ! Il me reste :<br>• ${JL[jours[1].getDay()]} à 9:00 ou 14:00<br>• ${JL[jours[2].getDay()]} à 10:30<br>Qu’est-ce qui vous arrange ?</div>
     <div class="vz-gr">${Gd(JL[jours[1].getDay()])} 14 h, parfait pour moi !</div></div></div></div>
 </section>
 <section class="vz-page" data-p="cl">
  <div class="fi-haut fi-d"><div class="fi-g"><h3 class="fi-nom">Camille Leroy</h3><small>06 12 34 56 78</small></div></div>
  <div data-e="e-notes"><div class="fi-k" style="margin-top:4px">Sa vie</div><div class="fi-carte">
    <div class="fi-lg"><span class="fi-ic2">${IC.metier}</span><div class="fi-qq">Son métier&nbsp;?</div><span class="vz-rep" data-r="m"></span></div>
    <div class="fi-lg"><span class="fi-ic2">${IC.animal}</span><div class="fi-qq">Un animal&nbsp;?<small class="vz-sous" data-r="a2"></small></div><span class="fi-on"><button tabindex="-1" data-r="a">Oui</button><button tabindex="-1">Non</button></span></div>
    <div class="fi-lg"><span class="fi-ic2">${IC.tasse}</span><div class="fi-qq">Sa boisson&nbsp;?</div><span class="vz-rep" data-r="b"></span></div>
    <div class="vz-puces"><span>Thé</span><span data-r="cafe">Café</span><span>Eau</span><span>Rien</span></div></div>
   <div class="fi-carte vz-fid" style="margin-top:10px">${carteFid(4)}</div><b class="vz-doigt"></b></div>
  <div data-e="e-sms"><div class="vz-msg">
    <div class="vz-msg-h"><span class="vz-msg-av">N</span><b>Nails by Drimf</b><small>SMS</small></div>
    <div class="vz-msg-d">RAPPEL AUTOMATIQUE LA VEILLE DU RDV</div>
    <div class="vz-msg-tape"><i></i><i></i><i></i></div>
    <div class="vz-sms">Bonjour Camille ! Rappel : votre rendez-vous est demain à 10 h chez Nails by Drimf. À demain !</div>
    <div class="vz-ok">✓ Parti tout seul, sans toi</div></div></div>
 </section>
 <section class="vz-page" data-p="si">
  <div class="v-haut v-haut-si"><div class="tete"><div><small>Pas encore en ligne</small><h1>Mon site</h1></div></div></div>
  <div data-e="e-site">${studio}</div>
  <div data-e="e-story">${story}</div>
 </section>
 <section class="vz-page" data-p="re">
  <div class="v-haut v-haut-re"><div class="tete"><div><h1>Réglages</h1></div></div></div>
  <div data-e="e-reg"><div class="k">Mes règles</div><div class="liste vz-reg">
   ${ligne(IC.acompte, "Acompte à la réservation", "15 €, déduit le jour J", '<span class="sw on"></span>')}
   ${ligne(IC.msg, "Rappel SMS la veille", "Il part tout seul vers 18 h", '<span class="sw on"></span>')}
   ${ligne(IC.sablier, "Frais d’annulation tardive", "20 € en cas d’absence", '<span class="sw on"></span>')}
   ${ligne(IC.cadeau, "Carte de fidélité", "Un cadeau à la 10e visite", '<span class="sw on"></span>')}
   ${ligne(IC.gateau, "SMS d’anniversaire", "Aux clientes qui ont dit oui", '<span class="sw vz-anniv"></span>')}</div></div>
 </section>
</div>${barre()}
<div class="vz-pf" data-e="e-pf"><small>Partager</small><div class="vz-pf-l">
  <span data-a="ig"><i style="background:linear-gradient(135deg,#F5B26B,#D9466F 55%,#8A3AB9)">${IC.photo}</i>Instagram</span>
  <span><i style="background:#34C759">${IC.msg}</i>Messages</span><span><i style="background:#27C25C">${IC.tel}</i>WhatsApp</span>
  <span><i style="background:#E4E1DE;color:#2A1B1E">${IC.copie}</i>Copier</span><b class="vz-doigt"></b></div></div>
<div class="vz-ig"><div class="vz-ig-in" data-e="e-ig">
  <div class="vz-notif vz-n3"><span class="vz-logo"><img src="loginail-app2/icone.png" alt=""></span><span class="vz-t"><small>LOGINAIL · À L’INSTANT</small><b>Nouvelle réservation</b><span>Inès · ${JL[jours[1].getDay()]} 14 h · grâce à ta story</span></span></div>
  <div class="vz-ig-c" style="position:relative">${img}<div class="vz-ig-ed"><b>×</b><span><i>Aa</i><i>${IC.musique}</i><i>${IC.coeur}</i></span></div><span class="vz-vues">Vue par 23 personnes</span><div class="vz-coeurs"></div>
    <span class="vz-lien">${IC.lien}RÉSERVER</span>
    <div class="vz-resa"><i class="vz-resa-p"></i><small>loginail.fr · Nails by Drimf</small><b>${Gd(JL[jours[1].getDay()])} ${jours[1].getDate()}</b><span class="vz-resa-q">Remplissage · 1 h 15</span>
     <div class="vz-resa-h"><span>09:00</span><span data-h="1">14:00</span></div><div class="vz-resa-btn">Réserver</div>
     <div class="vz-resa-ok"><em>✓</em><b>C’est réservé !</b><small>${Gd(JL[jours[1].getDay()])} ${jours[1].getDate()} à 14:00</small></div></div>
    <span class="vz-cote">Côté cliente</span></div>
  <div class="vz-ig-bas"><span class="vz-ig-p1"><i></i>Ta story</span><span class="vz-ig-p2">Amies proches</span><span class="vz-ig-msg">Envoyer un message</span><span class="vz-ig-coeur">${IC.coeur}</span></div>
  <b class="vz-doigt"></b></div></div>
<div class="vis-trou"></div><div class="vis-capte" role="button" aria-label="Suite"></div><button class="vis-x" type="button" aria-label="Fermer la visite"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="vis-bulle" aria-live="polite"><h2></h2><p></p><div class="vis-bas"><span class="vis-pts" aria-hidden="true">${"<i></i>".repeat(ET.length)}</span><button class="vis-suiv" type="button">Suivant</button></div></div>`;
  }

  /* ---------- les 9 étapes : [page, partie, titre, phrase] ---------- */
  /* 19/12 soir (Marie : « mets le rond Accueil en bas et tu montres sa journée ; ensuite le rond Planning et tu montres le planning ;
     on comprend pas où est quoi » ; « mets-toi dans la peau d'une prothésiste qui démarre ») : avant chaque partie de l'appli,
     on éclaire SON rond dans la barre du bas (« nav-… ») et le doigt le touche ; puis ce qu'il y a dedans. Les dispos par message
     passent avec le Planning (on ne revient plus en arrière). Phrases réécrites : ce qu'elle vit, sans mot technique. */
  const NOMS = { acc: "Accueil", ag: "Planning", cl: "Clientèle", si: "Mon site", re: "Réglages" };
  /* 21/12 nuit : 5 écrans, un par rond du bas (les phrases de Marie, validées le 01/12 et le 19/12 ; « Ton planning » est nouvelle : le geste de pincer) */
  const ET = [
    ["acc", "e-jour+e-auj", "Ta journée", "Qui arrive, ce que tu encaisses, et à quelle heure tu finis."],
    ["ag", "e-sem", "Ton planning", "Pince avec deux doigts : le jour, la semaine, le mois."],
    ["cl", "e-notes", "Tu te souviens de tout", "Son métier, son chat, son café : un toucher, c’est noté."],
    ["si", "e-site", "Ton site, à ton image", "En-tête, fond, écriture, charms : touche, ça change sur ton site."],
    ["re", "e-reg", "Tes règles", "Rappels, fidélité, caisse : tu choisis."]].map(e => e.map(s => s.replace(/ ([:?!])/g, " $1")));

  let V = null;   /* la visite ouverte : { o (le calque), n (l'étape), cible (partie éclairée si autre que celle de l'étape), mins, boucle } */
  const q = s => V.o.querySelector(s), qa = s => [...V.o.querySelectorAll(s)];
  /* une partie éclairée peut en réunir deux (« a+b ») ; sur un petit écran, l'Accueil n'éclaire que « Aujourd'hui » (les deux cartes ne tiennent pas avec la bulle) */
  const idDe = i => { const id = ET[i][1]; return id === "e-jour+e-auj" && V.o.offsetHeight < 700 ? "e-auj" : id; };
  const cibles = id => id.split("+").map(x => q(`[data-e="${x}"]`)).filter(Boolean);
  const boite = id => { const R = cibles(id).map(e => e.getBoundingClientRect()), l = Math.min(...R.map(r => r.left)), t = Math.min(...R.map(r => r.top));
    return { left: l, top: t, width: Math.max(...R.map(r => r.right)) - l, height: Math.max(...R.map(r => r.bottom)) - t }; };
  const tard = (ms, f) => V.mins.push(setTimeout(() => { if (V) f(); }, ms));
  const zoom = () => { const r = V.o.getBoundingClientRect(); return r.width / (V.o.offsetWidth || r.width) || 1; };   /* sur ordinateur, le faux téléphone peut être réduit */
  function montre(p) {
    qa(".vz-page").forEach(s => s.classList.toggle("vz-on", s.dataset.p === p));
    const n = q("nav.ong"); if (!n) return;
    n.querySelectorAll("[data-n]").forEach(b => b.classList.toggle("on", b.dataset.n === p));
    const b = n.querySelector(`[data-n="${p}"]`), g = n.querySelector(".glisse");
    if (b && g) { g.style.left = b.offsetLeft + "px"; g.style.width = b.offsetWidth + "px"; }
  }
  function vise(id) { const m = q(".vis-main"), r = boite(id), mr = m.getBoundingClientRect(); m.scrollTop += (r.top - mr.top) / zoom() - 70; }
  function place() {
    if (!V || V.n < 0) return;
    const z = zoom(), O = V.o.getBoundingClientRect(), r0 = boite(V.cible || idDe(V.n));
    const r = { left: (r0.left - O.left) / z, top: (r0.top - O.top) / z, width: r0.width / z, height: r0.height / z }; r.bottom = r.top + r.height;
    const m = 8, H = V.o.offsetHeight, trou = q(".vis-trou"), bulle = q(".vis-bulle"), bas = V.o.classList.contains("vz-igon") || V.cible === "e-pf" ? 16 : (V.o.offsetHeight < 600 ? 74 : 100);
    Object.assign(trou.style, { left: r.left - m + "px", top: r.top - m + "px", width: r.width + 2 * m + "px", height: r.height + 2 * m + "px" });
    /* 19/12 soir (Marie : « le bouton en bas visible en même temps que ta prochaine cliente, ta journée… », « je veux pas un écran noir ») :
       quand on touche un rond du bas, toute la page s'allume avec lui ; ensuite chaque partie, une par une */
    const rd = (V.cible || idDe(V.n)).indexOf("nav-") === 0, nv = q("nav.ong");
    if (nv) { nv.classList.toggle("vz-seul", !rd);   /* au toucher, la vraie appli rend la barre en verre (règle très forte) : on la force ici */
      [["background", "rgb(70,67,67)"], ["-webkit-backdrop-filter", "none"], ["backdrop-filter", "none"], ["box-shadow", "none"]].forEach(([k, v]) => rd ? nv.style.removeProperty(k) : nv.style.setProperty(k, v, "important"));
      const gl = nv.querySelector(".glisse"); if (gl) rd ? gl.style.removeProperty("opacity") : gl.style.setProperty("opacity", "0", "important");
      nv.querySelectorAll("[data-n]").forEach(b => { const on = !rd && b.dataset.n === ET[V.n][0];   /* son rond à elle : blanc, au-dessus du noir */
        [["background", "#fff"], ["border-radius", "99px"], ["opacity", "1"]].forEach(([k, v]) => on ? b.style.setProperty(k, v, "important") : b.style.removeProperty(k));
        /* 19/12 nuit (Marie : « en bas du rond, tu vas juste écrire Accueil, et tu laisses l'écriture ») : le nom de la page, sous son dessin, tant qu'on est sur sa page */
        let nm = b.querySelector(".vz-nom"); if (on && !nm) { nm = document.createElement("span"); nm.className = "vz-nom"; nm.textContent = NOMS[b.dataset.n] || ""; b.appendChild(nm); } else if (!on && nm) nm.remove();
        b.classList.toggle("vz-nomme", on); }); }
    const bh = bulle.offsetHeight, dessous = H - (r.bottom + m + 22) - bh - bas, dessus = r.top - m - 22 - bh - 12;
    let y = (dessous >= 0 || dessous >= dessus) ? r.bottom + m + 22 : r.top - m - bh - 22; y = Math.max(14, Math.min(y, H - bh - bas)); bulle.style.top = y + "px";
  }
  /* le doigt : il va au centre d'un élément (coordonnées dans le bloc qui le contient), puis il appuie */
  const va = (d, el) => { const bloc = d.offsetParent || d.parentNode, r = el.getBoundingClientRect(), b = bloc.getBoundingClientRect(), z = zoom(); d.style.left = (r.left - b.left + r.width / 2) / z + "px"; d.style.top = (r.top - b.top + r.height / 2) / z + "px"; d.style.opacity = 1; };
  const appuie = (d, el, t, f) => { if (d) tard(t, () => va(d, el)); tard(t + 430, () => { if (d) d.classList.add("vz-tape"); el.classList.add("vz-appui"); }); tard(t + 560, () => { if (d) d.classList.remove("vz-tape"); el.classList.remove("vz-appui"); if (f) f(); }); };
  const tape = (el, mot, t, pas) => { el.classList.add("vz-tape"); [...mot].forEach((c, i) => tard(t + i * (pas || 55), () => { el.textContent += c; })); tard(t + mot.length * (pas || 55) + 300, () => el.classList.remove("vz-tape")); };
  const surSite = () => !!q('.vz-page[data-p="si"].vz-on');

  /* Mon site : le doigt touche En-tête → une forme, Fond → les cœurs, Écriture → une autre, Charms → 3 charms ; puis on recommence */
  function studio() {
    const F = q(".vz-st-feuille"), D = F.querySelector(".vz-doigt"), MS = q(".vz-ms"), PO = q(".vz-poses"), OV = MS.querySelector(".vz-ms-ovale"), F2 = MS.querySelector(".vz-ms-fond2"), NM = MS.querySelector(".vz-ms-carte b");
    const onglet = o => { F.querySelectorAll(".vz-st-ong span").forEach(s => s.classList.toggle("vz-on", s.dataset.o === o)); F.querySelectorAll(".vz-st-grille").forEach(g => g.classList.toggle("vz-on", g.dataset.g === o)); };
    const choix = (g, i) => F.querySelectorAll(`[data-g="${g}"] i`).forEach((x, k) => x.classList.toggle("vz-on", k === i));
    const met = { h: i => { OV.style.clipPath = FORMES[i][1]; },
      f: i => { F2.style.background = FONDS[i][1]; F2.style.opacity = 1; },
      t: i => { NM.style.opacity = 0; setTimeout(() => { NM.style.font = ECRIS[i][1]; NM.style.opacity = 1; }, 180); } };
    const PLACES = [[2, 8], [66, 14], [0, 42], [68, 40]];
    const PAS = [["o", "h"], ["h", 1], ["o", "f"], ["f", 1], ["o", "t"], ["t", 1], ["o", "c"], ["c", 1], ["c", 0], ["c", 6]];
    const tour = () => {
      if (!V) return;
      if (!surSite()) { V.boucle = setTimeout(tour, 400); return; }
      /* tout revient comme au début */
      onglet("c"); choix("h", 0); choix("f", 0); choix("t", 0); F.querySelectorAll('[data-g="c"] i').forEach(x => x.classList.remove("vz-on"));
      OV.style.clipPath = FORMES[0][1]; F2.style.opacity = 0; NM.style.font = ECRIS[0][1]; PO.innerHTML = "";
      let k = 0, nc = 0;
      const suite = () => {
        if (!V) return;
        if (!surSite()) { V.boucle = setTimeout(tour, 400); return; }
        if (k >= PAS.length) { D.style.opacity = 0; V.boucle = setTimeout(tour, 2200); return; }
        const [g, v] = PAS[k++], el = g === "o" ? F.querySelector(`.vz-st-ong [data-o="${v}"]`) : F.querySelectorAll(`[data-g="${g}"] i`)[v];
        va(D, el);
        V.boucle = setTimeout(() => {
          if (!V) return; D.classList.add("vz-tape"); el.classList.add("vz-appui");
          setTimeout(() => { D.classList.remove("vz-tape"); el.classList.remove("vz-appui"); }, 130);
          if (g === "o") onglet(v);
          else if (g === "c") { el.classList.add("vz-on"); const im = document.createElement("img"); im.src = el.querySelector("img").src; im.alt = ""; im.style.left = PLACES[nc][0] + "%"; im.style.top = PLACES[nc][1] + "%"; PO.appendChild(im); nc++; }
          else { choix(g, v); met[g](v); }
          V.boucle = setTimeout(suite, g === "o" ? 420 : 620);
        }, 470);
      };
      V.boucle = setTimeout(suite, 300);
    };
    tour();
  }

  /* la story : on sort de l'appli → Instagram (et on y revient quand on change d'étape) */
  function finIG() {
    V.o.classList.remove("vz-igon"); V.cible = null;
    q(".vz-ig").classList.remove("vz-poste", "vz-cli", "vz-rs"); q(".vz-sto").classList.remove("vz-enr"); { const R = q(".vz-resa"); R.classList.remove("vz-pret", "vz-fait"); R.querySelectorAll(".vz-on").forEach(x => x.classList.remove("vz-on")); } q(".vz-pf").classList.remove("vz-ouvert"); q(".vz-vues").classList.remove("vz-vu"); q(".vz-n3").classList.remove("vz-vu"); q(".vz-coeurs").innerHTML = "";
    qa(".vz-doigt").forEach(d => { if (!d.closest(".vz-st-feuille")) d.style.opacity = 0; });
  }
  const JOUE = {
    "e-sem": () => { const Z = q('[data-e="e-sem"]'); Z.classList.remove("vz-pm", "vz-d1", "vz-d2"); if (RM()) return;   /* « réduire les animations » : la semaine reste, la phrase suffit */
      const boucle = () => {
        tard(500, () => Z.classList.add("vz-d1"));        /* deux doigts se posent, écartés */
        tard(950, () => Z.classList.add("vz-d2"));        /* ils se rapprochent… */
        tard(1200, () => Z.classList.add("vz-pm"));       /* …la semaine rapetisse, le mois arrive */
        tard(1750, () => Z.classList.remove("vz-d1"));    /* ils se lèvent */
        tard(3300, () => Z.classList.add("vz-d1"));       /* ils se reposent, serrés */
        tard(3750, () => Z.classList.remove("vz-d2"));    /* ils s'écartent… */
        tard(4000, () => Z.classList.remove("vz-pm"));    /* …la semaine revient */
        tard(4550, () => Z.classList.remove("vz-d1"));
        tard(6200, boucle); };
      boucle(); },
    "e-libre": () => { const c = q(".vis .pl-c") || q(".pl-c"), b = c.querySelector(".vz-plb"); c.style.animation = "none"; void c.offsetWidth; c.style.animation = ""; appuie(null, b, 1300); },
    "e-revenir": () => { const r = q(".rv2-p"); if (r) appuie(null, r, 900); },
    "e-nuit": () => { const no = q(".vz-n1"), le = q(".vz-lea"); no.classList.remove("vz-vu"); le.classList.add("vz-cache2");
      tard(400, () => no.classList.add("vz-vu")); tard(1500, () => le.classList.remove("vz-cache2")); [700, 1700].forEach(t => tard(t, place)); },
    "e-att": () => { const A = q(".vz-at"); A.className = "vz-at"; tard(700, () => A.classList.add("vz-a1")); tard(2200, () => A.classList.add("vz-a2")); tard(3100, () => A.classList.add("vz-a3")); },
    "e-md": () => {
      const W = q(".vz-mdw"), M = q(".vz-md"), C = q(".vz-conv"), B = M.querySelector(".vz-md-b"), K = M.querySelectorAll(".vz-md-c span");
      W.className = "vz-mdw"; M.className = "vz-md"; C.className = "vz-conv"; K.forEach(x => x.classList.remove("vz-on")); B.textContent = "Copier mes dispos";
      const dit = t => tard(t[0], () => { const b = q(".vis-bulle p"); b.style.transition = "opacity .18s"; b.style.opacity = 0; tard(180, () => { b.textContent = t[1].replace(/ ([:?!])/g, " $1"); b.style.opacity = 1; }); });
      [[1900, "…tu les copies…"], [3500, "…tu les colles dans ton message."], [6000, "Dès la réponse, tu notes le rendez-vous."]].forEach(dit);
      const ch = [M.querySelector('[data-h="0-09H00"]'), M.querySelector('[data-h="0-14H00"]'), M.querySelector('[data-h="1-10H30"]')];
      ch.forEach((c, i) => c && appuie(null, c, 300 + i * 300, () => { c.classList.add("vz-on"); B.textContent = `Copier ${i + 1} heure${i ? "s" : ""}`; }));
      appuie(null, B, 2000, () => M.classList.add("vz-cp"));
      tard(3500, () => W.classList.add("vz-c2"));
      tard(4300, () => C.classList.add("vz-b1"));
      tard(6200, () => C.classList.add("vz-b2"));
    },
    "e-sms": () => { const M = q(".vz-msg"); M.className = "vz-msg"; tard(400, () => M.classList.add("vz-m1")); tard(1500, () => M.classList.add("vz-m2")); tard(2200, () => M.classList.add("vz-m3")); },
    /* Tu te souviens de tout : le doigt écrit son métier, dit « oui » au chat, choisit son café ; sa carte de fidélité gagne un rond */
    "e-notes": () => {
      const Z = q('[data-e="e-notes"]'), D = Z.querySelector(".vz-doigt"), m = q('[data-r="m"]'), oui = q('[data-r="a"]'), a2 = q('[data-r="a2"]'), b = q('[data-r="b"]'), pu = q(".vz-puces"), ca = q('[data-r="cafe"]'), fid = q(".vz-fid");
      m.className = "vz-rep fi-li"; m.textContent = "Écrire"; oui.classList.remove("vz-oui"); a2.textContent = ""; b.className = "vz-rep fi-li"; b.textContent = "Choisir"; pu.classList.remove("vz-ouvert"); ca.classList.remove("vz-on"); fid.innerHTML = carteFid(4); D.style.opacity = 0;
      appuie(D, m, 250, () => { m.className = "vz-rep"; m.textContent = ""; tape(m, "Infirmière", 80); });
      appuie(D, oui, 1500, () => { oui.classList.add("vz-oui"); tape(a2, "Un chat, Mochi", 120); });
      appuie(D, b, 2900, () => { pu.classList.add("vz-ouvert"); setTimeout(place, 360); });
      appuie(D, ca, 3700, () => { ca.classList.add("vz-on"); });
      tard(4500, () => { pu.classList.remove("vz-ouvert"); b.className = "vz-rep"; b.textContent = "Café, sans sucre"; D.style.opacity = 0; setTimeout(place, 360); });
      tard(5100, () => { fid.innerHTML = carteFid(5, true); place(); });
    },
    "e-reg": () => { const s = q(".vz-anniv"); s.classList.remove("on"); tard(900, () => s.classList.add("on")); },
    /* Tes dispos en story : « Partager mes dispos » → l'image → « Partager en story » → le menu de partage → Instagram → « Ta story » → postée → une réservation */
    "e-story": () => {
      const bo = q(".vz-sto"), D = bo.querySelector(".vz-doigt"), im = bo.querySelector(".vz-img"), pf = q(".vz-pf"), Dp = pf.querySelector(".vz-doigt"), ig = q(".vz-ig"), Di = ig.querySelector(".vz-doigt");
      im.classList.add("vz-cache2");
      /* la taille de la story dans Instagram : la plus grande qui laisse la place à la phrase */
      const W = V.o.offsetWidth, H = V.o.offsetHeight, cw = Math.round(Math.max(120, Math.min(W * .62, 240, (H - 250) * 9 / 16)));
      ig.querySelector(".vz-ig-c .vz-img").style.zoom = cw / 160; ig.querySelector(".vz-ig-in").style.width = cw + "px";
      /* 03/12 soir (Marie : « plus court et plus compréhensible : directement le carré Instagram, envoyer un message, le cœur ») :
         on arrive directement sur la story postée, puis CÔTÉ CLIENTE : « Réserver », son heure, c'est réservé → la pro reçoit la réservation */
      const dit = t => tard(t[0], () => { const b = q(".vis-bulle p"); b.style.transition = "opacity .18s"; b.style.opacity = 0; tard(180, () => { b.textContent = t[1].replace(/ ([:?!])/g, " $1"); b.style.opacity = 1; }); });
      /* 03/12 soir (Marie : « il faut quand même qu'il y ait "enregistré l'image" ») : comme la vraie appli, « Partager en story » enregistre l'image dans ses photos */
      im.classList.remove("vz-cache2"); bo.classList.remove("vz-enr");
      appuie(null, bo.querySelector(".vz-partage"), 700, () => bo.classList.add("vz-enr"));
      tard(2300, () => { bo.classList.remove("vz-enr"); V.o.classList.add("vz-igon"); ig.classList.add("vz-poste"); V.cible = "e-ig"; [80, 560].forEach(t => tard(t, place)); });
      tard(3000, () => q(".vz-vues").classList.add("vz-vu"));
      [[2300, "Tu la postes sur Instagram."], [3700, "Ta cliente la voit et touche « Réserver »…"], [5700, "…elle choisit son heure…"], [8000, "…et c’est dans ton Planning. Sans rien faire !"]].forEach(dit);
      tard(3700, () => ig.classList.add("vz-cli"));
      const R = ig.querySelector(".vz-resa"), H1 = R.querySelector('[data-h="1"]');
      appuie(null, ig.querySelector(".vz-lien"), 4500, () => ig.classList.add("vz-rs"));
      appuie(null, H1, 6000, () => { H1.classList.add("vz-on"); R.classList.add("vz-pret"); });
      appuie(null, R.querySelector(".vz-resa-btn"), 7000, () => R.classList.add("vz-fait"));
      tard(8000, () => { ig.classList.remove("vz-cli"); q(".vz-n3").classList.add("vz-vu"); });
    } };
  function etape(i) {
    const avant = V.n >= 0 ? ET[V.n][0] : null; V.n = i; const [p, , t, tx] = ET[i], id = idDe(i), m = q(".vis-main");
    V.mins.forEach(clearTimeout); V.mins = []; finIG();
    const haut = () => { m.style.scrollBehavior = "auto"; m.scrollTop = 0; m.style.scrollBehavior = ""; };
    const rond = id.indexOf("nav-") === 0 && q(`[data-e="${id}"]`);
    if (rond) {   /* le rond de la barre du bas : éclairé, le doigt le touche, la page change dessous */
      if (avant === null) { montre(p); haut(); } else if (p !== avant) appuie(null, rond, 650, () => { montre(p); haut(); place(); }); else montre(p);
    } else if (p !== avant) { montre(p); haut(); }
    const b = q(".vis-bulle"); b.querySelector("h2").textContent = t; b.querySelector("p").innerHTML = tx;   /* 18/12 : des mots en gras (<b>), textes écrits ici seulement */ b.querySelector("p").style.opacity = ""; b.classList.remove("vz-entre"); void b.offsetWidth; b.classList.add("vz-entre");
    qa(".vis-pts i").forEach((d, k) => d.classList.toggle("on", k === i)); q(".vis-suiv").textContent = i === ET.length - 1 ? "Terminer" : "Suivant";   /* où elle en est, et ce que fait le bouton */
    if (!rond) vise(id);
    if (JOUE[id]) JOUE[id]();
    place(); setTimeout(place, 350);
  }

  /* ---------- 22/12 : LE TOUR DANS SA VRAIE APPLI ---------- */
  /* 24/12 (Marie : « tu montres pas qu'elle peut aller dans mes notes, là où elle peut voir les réservations en ligne, qu'elle peut cliquer sur la journée d'aujourd'hui,
     partager mes dispos, fidélité ») : sur chaque page, le tour montre aussi les vrais boutons. page · titre · phrase · le vrai bouton entouré (rien = toute la page) · f : dans la fiche d'une cliente */
  const dans = (p, x) => E.querySelector(`.vue.on[data-p="${p}"] ${x}`), LIGNE = ".cli[data-cli]", FINIE = '.ap-carte[data-ap-recap="fini"]';
  const TOUT = [
    ["acc", "Ta journée", "Touche-la : elle s’ouvre, heure par heure.", () => dans("acc", ".ap-carte[data-ap-jour]") || dans("acc", FINIE)],
    ["acc", "Tes notes", "Une commande, une idée de pose : écris-la ici.", () => E.querySelector('[data-nt="ouvre"]')],
    ["acc", "Tes réservations", "Une cliente réserve en ligne ? Tu le vois ici.", () => E.querySelector("[data-v-cloche]")],
    ["ag", "Ton planning", "Pince avec deux doigts : le jour, la semaine, le mois."],
    ["ag", "Tes dispos", "Tes heures libres, prêtes à envoyer ou à mettre en story.", () => E.querySelector('.md-bas[data-md="ouvre"]')],
    ["cl", "Tes clientes", "Touche un prénom : toute sa fiche s’ouvre.", () => dans("cl", LIGNE)],
    ["cl", "Sa fiche", "Ses poses, son métier, son café : tu te souviens de tout.", () => E.querySelector('.feuille [data-fi="suite"]'), 1],
    ["si", "Ton site", "En-tête, fond, écriture, charms : il est à ton image."],
    ["re", "Tes réglages", "Rappels, caisse, couleurs : c’est toi qui choisis."],
    ["re", "Ta carte de fidélité", "Allume-la : les visites se comptent toutes seules.", () => dans("re", '[data-v9f="fid"]')]].map(e => e.map(x => typeof x === "string" ? x.replace(/ ([:?!])/g, "\u00a0$1") : x));
  let ETV = TOUT; const PG = ["acc", "ag", "cl", "si", "re"];
  const ficheOuverte = () => E.classList.contains("fe") && !!E.querySelector('.feuille [data-fi]');
  const fermeFiche = () => { const x = ficheOuverte() && E.querySelector('.feuille [data-a="fermer"]'); if (x) x.click(); return !!x; };
  const rondReel = p => E.querySelector(`:scope>nav.ong [data-go="${p}"]`);
  const vaSur = p => { if (S.onglet === p) return; const b = rondReel(p); if (b) b.click(); else { S.onglet = p; try { rendu(); } catch (e) {} } };   /* son vrai rond du bas, comme si elle le touchait */
  /* son Planning : la vue qu'elle avait avant qu'on lui montre le geste ; on la lui rend avant de quitter la page (le changement de vue prend un instant) */
  let M0 = null;
  const rends = (puis, n) => { n = n || 0;
    if (M0 == null || !window.__agVue || !window.__agMode || S.onglet !== "ag" || window.__agMode() === M0) { M0 = null; return puis && puis(); }
    Promise.resolve(window.__agVue(M0)).then(ok => { if (!ok && n < 10) return setTimeout(() => rends(puis, n + 1), 180); M0 = null; puis && puis(); }, () => { M0 = null; puis && puis(); }); };
  function placeV() {
    if (!V || !V.vrai || V.n < 0) return;
    const z = zoom(), O = V.o.getBoundingClientRect(), nv = E.querySelector(":scope>nav.ong"), bulle = q(".vis-bulle"), qu = q(".vis-queue"), an = q(".vis-cible"), [p, , , vise, fiche] = ETV[V.n];
    const nt = O.top + (nv ? nv.offsetTop : V.o.offsetHeight - 76) * z, bh = bulle.offsetHeight * z;
    let base = nt - 16 * z, pointe = rondReel(p);   /* la bulle, toujours au même endroit : juste au-dessus de la barre du bas */
    let c = vise && S.onglet === p && !!fiche === ficheOuverte() ? vise() : null, r = c && c.getBoundingClientRect(); if (r && !r.width) c = r = null;
    if (r && r.top >= nt - 130 * z) { base = Math.min(base, r.top - 20 * z); pointe = c; }   /* un bouton du bas : la bulle se pose au-dessus de lui et le montre du bout de sa pointe */
    bulle.style.bottom = Math.round((O.bottom - base) / z) + "px";
    const L = O.left + bulle.offsetLeft * z, W = bulle.offsetWidth * z;
    if (pointe && qu) { const k = pointe.getBoundingClientRect(); qu.style.transform = `translateX(${(Math.max(26 * z, Math.min(W - 26 * z, k.left + k.width / 2 - L)) / z).toFixed(1)}px) rotate(45deg)`; }
    an.classList.toggle("on", !!r);
    if (r) { const rond = Math.abs(r.width - r.height) < 3, m = rond ? 5 : 4, ray = rond ? 999 : (parseFloat(getComputedStyle(c).borderTopLeftRadius) || 14) + m;
      const pose = () => { an.style.left = ((r.left - O.left) / z - m).toFixed(1) + "px"; an.style.top = ((r.top - O.top) / z - m).toFixed(1) + "px"; an.style.width = (r.width / z + 2 * m).toFixed(1) + "px"; an.style.height = (r.height / z + 2 * m).toFixed(1) + "px"; an.style.borderRadius = Math.min(ray, (r.height / z + 2 * m) / 2) + "px"; };
      if (V.sec !== p + !!fiche) { an.style.transition = "opacity .25s ease"; pose(); void an.offsetWidth; an.style.transition = ""; V.sec = p + !!fiche; } else pose(); }   /* sur la même page, l'anneau glisse d'un bouton à l'autre ; sur une autre page, il apparaît à sa place */
    const B = { bottom: base };
    /* les deux doigts : au milieu de ce qu'elle voit de son planning, au-dessus de la bulle ; sur un petit écran ils s'écartent moins, ou pas de doigts du tout */
    const zn = E.querySelector('.vue.on[data-p="ag"] [data-av-z]');
    if (zn) { const r = zn.getBoundingClientRect(), haut = Math.max(r.top, O.top) - 30 * z, bas = B.bottom - bh - 14 * z, place = (bas - haut) / z, ey = Math.min(58, place / 2 - 24);
      V.doigts = ey >= 34;
      qa(".vz-dg").forEach(d => { d.style.left = ((r.left + r.width / 2 - O.left) / z).toFixed(1) + "px"; d.style.top = (((haut + bas) / 2 - O.top) / z).toFixed(1) + "px";
        d.style.setProperty("--ey", Math.max(34, ey).toFixed(1) + "px"); d.style.setProperty("--ex", (Math.max(34, ey) * 62 / 58).toFixed(1) + "px"); }); }
  }
  /* ce qui se joue sur une page : dans son Planning, le geste de pincer, et SON planning qui change de vue puis revient (deux fois, puis on la laisse lire) */
  const JV = { ag() {
    if (RM() || !window.__agVue || !window.__agMode || S.onglet !== "ag") return;
    const o = V.o, ORD = ["jour", "3j", "semaine", "mois"], m0 = window.__agMode(), k = ORD.indexOf(m0); if (k < 0) return;
    const serre = k < 3, autre = ORD[serre ? k + 1 : k - 1];   /* les doigts se rapprochent = on voit plus large ; déjà en Mois : ils s'écartent */
    M0 = m0; placeV();
    const pose = on => o.classList.toggle("vz-d1", on && V.doigts !== false), pres = on => o.classList.toggle("vz-d2", on), vue = m => { try { window.__agVue(m); } catch (e) {} };
    pres(!serre);
    const tour = n => { tard(350, () => pose(true)); tard(800, () => pres(serre)); tard(1150, () => vue(autre)); tard(1800, () => pose(false));
      tard(3500, () => pose(true)); tard(3950, () => pres(!serre)); tard(4300, () => vue(m0)); tard(4950, () => pose(false));
      if (n < 1) tard(6500, () => tour(n + 1)); };
    tour(0); } };
  /* amène la page à l'étape : le haut de la page, ou plus bas si le bouton montré est caché sous la bulle */
  const cadre = (p, vise) => { const v = E.querySelector(`.vue.on[data-p="${p}"]`); if (!v) return; const c = vise && vise(); if (!c || !v.contains(c)) { if (v.scrollTop) v.scrollTo({ top: 0, behavior: RM() ? "auto" : "smooth" }); return; }
    const z = zoom(), O = V.o.getBoundingClientRect(), r = c.getBoundingClientRect(), nv = E.querySelector(":scope>nav.ong"), libre = O.top + (nv ? nv.offsetTop : V.o.offsetHeight - 76) * z - q(".vis-bulle").offsetHeight * z - 44 * z;
    if (r.bottom > libre || r.top < O.top + 60 * z) v.scrollTo({ top: Math.max(0, v.scrollTop + (r.top + r.height / 2 - (O.top + (libre - O.top) * .62)) / z), behavior: RM() ? "auto" : "smooth" }); };
  function etapeV(i) {
    if (!V) return; V.mins.forEach(clearTimeout); V.mins = []; V.o.classList.remove("vz-d1", "vz-d2");
    const avant = V.n < 0 ? null : ETV[V.n]; V.n = i; const [p, t, tx, vise, fiche] = ETV[i], b = q(".vis-bulle"), meme = avant && avant[0] === p && !fiche && !avant[4];
    b.querySelector("h2").textContent = t; b.querySelector("p").textContent = tx; b.classList.remove("vz-entre"); void b.offsetWidth; b.classList.add("vz-entre");
    /* 5 points, un par page ; celui de la page se remplit au fil de ses boutons */
    const ici = ETV.filter(e => e[0] === p), pg = PG.indexOf(p); qa(".vis-pts i").forEach((d, k) => { d.classList.toggle("on", k === pg); d.style.setProperty("--f", k === pg ? (ici.indexOf(ETV[i]) + 1) / ici.length : 0); });
    q(".vis-suiv").textContent = i === ETV.length - 1 ? "Terminer" : "Suivant"; q(".vis-x").hidden = i === ETV.length - 1;
    if (!meme) q(".vis-cible").classList.remove("on");
    if (!meme && !fiche) placeV();   /* la pointe part tout de suite vers le rond suivant, pendant que la page change */
    /* la bulle répond d'abord ; sa page s'ouvre un instant après : « Mon site » met un moment à se dessiner, la pointe ne doit pas l'attendre */
    const suis = d => d.forEach(ms => tard(ms, placeV));
    rends(() => { if (!V || V.n !== i) return; const ferm = !fiche && fermeFiche() ? 380 : 0;
      tard(ferm + 40, () => { vaSur(p);
        if (fiche) { if (!ficheOuverte()) { const l = dans("cl", LIGNE); if (l) l.click(); } tard(740, () => { const f = E.querySelector(".feuille"), c = vise(); if (!f || !c) return; const O = V.o.getBoundingClientRect(), k = (c.getBoundingClientRect().bottom - O.bottom) / zoom() + 14;   /* petit iPhone : le bouton est plus bas dans la fiche, on l'amène en bas de l'écran */
            if (k > 0) f.scrollTo({ top: f.scrollTop + k, behavior: RM() ? "auto" : "smooth" }); }); return suis([420, 720, 780, 1000, 1250]); }
        cadre(p, vise); suis(meme ? [0, 180, 420, 700] : [140, 480, 800]); });
      if (JV[p] && !vise) tard(ferm + 620, () => JV[p]()); });
  }
  function ouvreV(depart) {
    const o = document.createElement("div"); o.className = "vis vis-vrai vz-sans"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Le tour de l’appli");
    o.innerHTML = `<div class="vis-capte" role="button" aria-label="Suite"></div><i class="vis-cible" aria-hidden="true"></i><b class="vz-dg vz-dg1"></b><b class="vz-dg vz-dg2"></b>
<div class="vis-bulle" aria-live="polite"><h2></h2><p></p>
<div class="vis-bas"><button class="vis-x" type="button">Passer</button><span class="vis-pts" aria-hidden="true">${"<i></i>".repeat(PG.length)}</span><button class="vis-suiv" type="button">Suivant</button></div><i class="vis-queue" aria-hidden="true"></i></div>`;
    ETV = TOUT.filter(e => (!e[4] && e[1] !== "Tes clientes") || (S.clientes || []).length).concat([]);   /* aucune cliente : pas de fiche à ouvrir */
    if (!(S.clientes || []).length) ETV.splice(ETV.findIndex(e => e[0] === "si"), 0, ["cl", "Tes clientes", "Son métier, son chat, son café\u00a0: tu te souviens de tout."]);
    E.appendChild(o); V = { o, n: -1, vrai: true, cible: null, mins: [], boucle: 0 }; E.classList.remove("bas-petit"); document.documentElement.classList.add("tour-vrai");
    try { rendu(); } catch (e) {}   /* son Accueil, sans la carte qui proposait le tour */
    /* 24/12 : sa journée est finie (« Journée finie » à la place de sa journée) : l'anneau entoure cette carte, qui ouvre son bilan */
    if (!E.querySelector(".ap-carte[data-ap-jour]") && E.querySelector(FINIE)) ETV[0] = [ETV[0][0], ETV[0][1], "Touche-la\u00a0: le bilan de ta journée s’ouvre.", ETV[0][3]];
    const suite = () => { if (!V || V.n < 0) return; V.n < ETV.length - 1 ? etapeV(V.n + 1) : ferme(true); };
    q(".vis-capte").onclick = e => { if (!V || V.n < 0) return; const r = V.o.getBoundingClientRect(); if (V.n > 0 && e.clientX - r.left < r.width * .28) return etapeV(V.n - 1); suite(); };
    q(".vis-suiv").onclick = e => { e.stopPropagation(); suite(); };
    q(".vis-x").onclick = e => { e.stopPropagation(); ferme(); };
    addEventListener("resize", placeV);
    etapeV(Math.min(ETV.length - 1, depart || 0));
    requestAnimationFrame(() => requestAnimationFrame(() => { if (V) V.o.classList.remove("vz-sans"); }));
  }

  /* ---------- ouvrir, fermer ---------- */
  function ouvre(depart) {
    if (V || !document.getElementById("E")) return;
    if (VRAI) return ouvreV(depart);
    const o = document.createElement("div"); o.className = "vis"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "La visite de l’appli");
    o.innerHTML = fausse(); E.appendChild(o);
    o.querySelectorAll("nav.ong [data-n]").forEach(b => { b.dataset.e = "nav-" + b.dataset.n; });   /* les ronds du bas, éclairés à leur tour */
    V = { o, n: -1, cible: null, mins: [], boucle: 0 }; E.classList.remove("bas-petit");
    o.classList.add("vz-sans"); requestAnimationFrame(() => requestAnimationFrame(() => { if (V) V.o.classList.remove("vz-sans"); }));
    const suite = () => { if (!V || V.n < 0) return; V.n < ET.length - 1 ? etape(V.n + 1) : ferme(true); };
    /* elle touche n'importe où : ça avance (au bout, son Accueil) ; la gauche de l'écran : l'écran d'avant, comme une story */
    q(".vis-capte").onclick = e => { if (!V || V.n < 0) return; const r = V.o.getBoundingClientRect(); if (V.n > 0 && e.clientX - r.left < r.width * .28) return etape(V.n - 1); suite(); };
    q(".vis-suiv").onclick = e => { e.stopPropagation(); suite(); };
    q(".vis-x").onclick = e => { e.stopPropagation(); ferme(); };
    q(".vis-main").addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    studio();
    etape(Math.min(ET.length - 1, depart || 0));
  }
  function ferme(auBout) {
    if (!V) return; const o = V.o, vrai = V.vrai; if (auBout === true) noteTour(); V.mins.forEach(clearTimeout); clearTimeout(V.boucle); removeEventListener("resize", place); removeEventListener("resize", placeV); V = null;
    o.classList.remove("vz-d1", "vz-d2"); document.documentElement.classList.remove("tour-vrai"); if (vrai) fermeFiche();
    const fin = () => o.remove();
    if (RM()) fin(); else { o.classList.add("vz-part"); setTimeout(fin, 300); }
    const apres = () => { S.onglet = "acc"; try { rendu(); } catch (e) {}
      document.dispatchEvent(new Event("loginail-visite-finie")); };   /* 19/12 (D345) : le guide des premiers pas prend la suite (premiers-pas-guide.js) */
    if (vrai) rends(apres); else apres();   /* 22/12 : on lui rend d'abord la vue de son Planning */
  }

  /* ---------- son vrai Accueil : « Revoir la visite » (ses 7 premiers jours) ---------- */
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); return S.user && recente() && !V ? h + '<button class="vis-revoir" data-vis="revoir">Voir la visite de l’appli</button>' : h; };
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-vis="revoir"]'); if (!b) return; e.stopPropagation(); e.preventDefault(); ouvre(0); }, true);

  /* ---------- quand : son Accueil vient de se charger, compte tout neuf, jamais vue ---------- */
  document.addEventListener("loginail-pret", () => {
    if (!S.user || V || S.bloque) return;
    if (FORCE) { marque(); setTimeout(() => ouvre(DEPART), 200); return; }
    if (vue()) return;
    if (!neuve()) { try { MEM.setItem(CLE(), "1"); } catch (e) {} return; }   /* une pro qui a déjà ses clientes : jamais (et pas de « Revoir ») */
    marque(); if (window.__bvNeuve) window.__bvNeuve.ouvre(); else setTimeout(() => ouvre(0), 200);   /* 21/12 (D384) : le mot d'accueil d'abord (bienvenue-neuve.js) ; la visite, quand elle veut, depuis son Accueil */
  });
  window.__visite = { ouvre, ferme, faite: tourFait, recente, ouverte: () => !!V };
})();
