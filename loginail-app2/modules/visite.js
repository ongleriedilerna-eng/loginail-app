/* ===== 01/12 · D176 : « LA VISITE » (8 étapes) PUIS « À TOI » (sa 1re cliente et son rendez-vous) — validée en entier par Marie =====
   Maquette qui fait foi (phrases, ordre, animations) : site/idees/accueil-1er-jour-2911/visite.html (page à 2 téléphones : index.html).
   Marie (30/11) : « il faut qu'elle se projette », « fais comme si elle était bête ».
   Quand : juste après l'inscription (1re page D170 → e-mail ou Apple → code → son Accueil), UNE fois :
     compte tout neuf (aucune cliente, aucun rendez-vous avec une cliente) et jamais vue (user_metadata.visite_vue, + ce téléphone).
   1 · une FAUSSE page de l'appli, déjà remplie (Clara, Léa, Sarah, Camille… : rien n'est jamais enregistré), l'écran assombri sauf la partie expliquée,
       on touche n'importe où pour avancer ; PAS de rond « Touche ici », PAS de « 1 sur 8 », PAS d'« Aperçu », PAS de « Bienvenue ».
   2 · les 8 étapes dans l'ordre de la barre du bas (l'onglet du bas s'allume à chaque étape).
       Étape 7 (la story) : plus rapide que la maquette (D176 point 4).
   3 · « À toi » : « Ajoute ta 1re cliente. » → « Son rendez-vous. » (SES prestations, SES jours et heures libres) → « C'est noté ✓ » sur son Accueil.
       Ces données-là sont VRAIES (enregistrées comme « + » › Nouveau rendez-vous). « Plus tard » passe. « Revoir la visite » sur l'Accueil (7 jours).
   Rien n'est touché dans premiere-ouverture.js (D170) : on attend « loginail-pret » (son Accueil est chargé).
   Essais : ?parcours (nouvelle pro, salon d'essai vide) ; ?visite = la montrer quand même ; ?visite=toi = directement « À toi ». */
(function () {
  const IMG = "loginail-app2/visite/";
  const Q = location.search;
  const FORCE = /[?&]visite\b/.test(Q), TOI_DIRECT = /[?&]visite=toi\b/.test(Q);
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
  const recente = () => { try { const t = +MEM.getItem(CLE()); return t > 1 && Date.now() - t < 7 * 864e5; } catch (e) { return false; } };
  const neuve = () => !(S.clientes || []).length && !((S.tous || []).concat(S.rdv || [])).some(r => r.cliente_id);

  /* ---------- les dates de la fausse page : celles d'aujourd'hui (rien ne doit sembler figé) ---------- */
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], JC = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
  const ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const Gd = s => s.charAt(0).toUpperCase() + s.slice(1);
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const dateLigne = d => `${Gd(JL[d.getDay()])} <b>${d.getDate() === 1 ? "1er" : d.getDate()} ${ML[d.getMonth()]}</b>`;

  /* ---------- le style (celui de la maquette, rangé sous .vis) ---------- */
  const st = document.createElement("style");
  st.textContent = `@font-face{font-family:VisLit;font-style:italic;font-weight:100 900;font-display:swap;src:url(loginail-app2/polices/LiterataItalique-latin.woff2) format("woff2")}
#E .vis{--creme:#F7F2EE;--rose:#F5E6E4;--noir:#1E1C1B;--fr:#B5475E;--gris:#776D64;--trait:#F1ECE7;position:absolute;inset:0;z-index:400;display:flex;flex-direction:column;overflow:hidden;font-family:Jost,system-ui,sans-serif;font-size:16px;line-height:normal;background:linear-gradient(#F8EDEC,var(--creme) 260px);color:var(--noir);text-align:left;-webkit-font-smoothing:antialiased;animation:vis-fondu .3s ease both}
#E .vis *{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
#E .vis.vz-part{animation:vis-part .3s ease both}
@keyframes vis-part{to{opacity:0}}
#E .vis-main{flex:1;overflow-y:auto;scrollbar-width:none;padding:max(16px,env(safe-area-inset-top)) 16px 50vh;scroll-behavior:smooth;-webkit-overflow-scrolling:touch}
#E .vis-main::-webkit-scrollbar{display:none}
#E .vis.vz-toi .vis-main{padding-bottom:16px}
#E .vis .vz-page{display:none}#E .vis .vz-page.vz-on{display:block;animation:vis-fondu .3s ease both}
@keyframes vis-fondu{from{opacity:0}}
#E .vis .vz-haut{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
#E .vis .vz-date{font:italic 400 clamp(20px,6.2vw,24px) VisLit,Georgia,serif;white-space:nowrap}#E .vis .vz-date b{font-weight:400;color:var(--fr)}
#E .vis .vz-mois{font-size:19px;font-weight:500;letter-spacing:.16em;color:var(--fr)}
#E .vis .vz-carte{background:#fff;border-radius:20px;padding:13px 14px;margin-bottom:12px;box-shadow:0 6px 20px -14px rgba(80,30,40,.25)}
#E .vis .vz-l{display:flex;align-items:center;gap:12px}
#E .vis .vz-ic{flex:none;width:38px;height:38px;border-radius:12px;background:var(--rose);display:grid;place-items:center;font-size:18px;color:var(--fr)}
#E .vis .vz-t{flex:1;min-width:0}#E .vis .vz-t b{display:block;font-weight:500;font-size:14.5px;line-height:1.25}#E .vis .vz-t small{display:block;font-size:12px;color:var(--gris);margin-top:2px}
#E .vis .vz-k{display:flex;justify-content:space-between;font-size:13.5px;color:#4F4643;margin:16px 2px 9px}#E .vis .vz-k span:last-child{color:var(--gris);font-size:12.5px}
#E .vis .vz-pr{font-size:14px}
#E .vis .vz-proch{background:var(--noir);color:#fff;border-radius:22px;padding:16px 18px}
#E .vis .vz-proch small{font-size:12px;opacity:.7;letter-spacing:.06em}
#E .vis .vz-proch h3{font:italic 400 26px VisLit,Georgia,serif;margin-top:4px}#E .vis .vz-proch p{font-size:13.5px;opacity:.8;margin-top:2px}
#E .vis .vz-rev{display:flex;gap:10px}
#E .vis .vz-av{flex:1;max-width:100px;background:#fff;border-radius:20px;padding:12px 6px 10px;text-align:center;box-shadow:0 6px 20px -14px rgba(80,30,40,.25)}
#E .vis .vz-anneau{width:48px;height:48px;border-radius:50%;margin:0 auto;background:conic-gradient(var(--fr) var(--p),#F1E4E4 0);display:grid;place-items:center}
#E .vis .vz-anneau i{width:40px;height:40px;border-radius:50%;background:var(--rose);display:grid;place-items:center;font-style:normal;color:var(--fr);font-size:16px}
#E .vis .vz-av b{display:block;font-weight:400;font-size:13px;margin-top:8px}#E .vis .vz-av small{font-size:11.5px;color:var(--fr)}
#E .vis .vz-chiffres{display:flex;margin:16px 0 4px}
#E .vis .vz-chiffres div{flex:1;padding:0 6px;border-left:1px solid #E8DFDA}#E .vis .vz-chiffres div:first-child{border:0;padding-left:2px}
#E .vis .vz-chiffres b{display:block;font:italic 400 21px VisLit,Georgia,serif;color:var(--fr)}#E .vis .vz-chiffres small{font-size:11.5px;color:var(--gris)}
#E .vis .vz-jours{display:flex;justify-content:space-between;margin:4px 0 14px}
#E .vis .vz-jours div{width:40px;text-align:center;padding:7px 0;border-radius:14px;font-size:11.5px;color:var(--gris)}
#E .vis .vz-jours div b{display:block;font-size:16px;font-weight:500;color:var(--noir);margin-top:2px}
#E .vis .vz-jours div.vz-on{background:var(--fr);color:#fff}#E .vis .vz-jours div.vz-on b{color:#fff}
#E .vis .vz-rdv{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid var(--trait)}#E .vis .vz-rdv:last-child{border:0}
#E .vis .vz-rdv .vz-h{width:42px;font-size:14px;color:#4F4643}
#E .vis .vz-rdv .vz-t b{font-weight:400}
#E .vis .vz-nuit{display:inline-block;margin-top:4px;font-size:11px;color:var(--fr);background:var(--rose);padding:2px 8px;border-radius:99px}
#E .vis .vz-chaine{display:flex;flex-direction:column;gap:6px}
#E .vis .vz-chaine .vz-l{background:#fff;border-radius:16px;padding:10px 12px}
#E .vis .vz-fl{text-align:center;color:#C9BDB7;font-size:14px;line-height:1}
#E .vis .vz-nom{font-size:19px;font-weight:500;letter-spacing:.16em;color:var(--fr);text-align:center;margin-top:6px}
#E .vis .vz-sousnom{text-align:center;font-size:13px;color:var(--gris);margin-top:4px}
#E .vis .vz-onglets2{display:flex;background:#F1ECE7;border-radius:99px;padding:3px;margin:14px 0}
#E .vis .vz-onglets2 span{flex:1;text-align:center;padding:7px 0;border-radius:99px;font-size:13px;color:#6B625C}#E .vis .vz-onglets2 span.vz-on{background:#fff;color:var(--noir)}
#E .vis .vz-notes{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#E .vis .vz-notes div{background:#fff;border-radius:16px;padding:10px 12px}
#E .vis .vz-notes small{display:block;font-size:11.5px;color:var(--gris)}#E .vis .vz-notes b{font-weight:500;font-size:14px}
#E .vis .vz-fid{display:flex;gap:6px;margin-top:8px}#E .vis .vz-fid i{width:20px;height:20px;border-radius:50%;border:1.5px dashed #E2C3C9}#E .vis .vz-fid i.vz-p{border:0;background:var(--fr)}
#E .vis .vz-sms{background:#E9E9EB;border-radius:18px 18px 18px 4px;padding:11px 14px;font-size:13.5px;line-height:1.4}
#E .vis .vz-ok{font-size:12px;color:#3B8A5A;margin-top:6px}
#E .vis .vz-studio{background:linear-gradient(#F6E9EA,#F3ECE8);border-radius:24px;padding:10px 10px 0;overflow:hidden}
#E .vis .vz-st-haut{display:flex;justify-content:space-between;align-items:center;padding:0 4px 8px}
#E .vis .vz-st-logo{font-size:11px;letter-spacing:.3em;font-weight:500}#E .vis .vz-st-fini{background:var(--noir);color:#fff;font-size:11.5px;padding:5px 11px;border-radius:99px}
#E .vis .vz-st-tel{width:172px;height:262px;margin:0 auto;border-radius:26px;background:#111;padding:5px}
#E .vis .vz-st-ecran{position:relative;width:100%;height:100%;border-radius:21px;overflow:hidden}
#E .vis .vz-ms{background:linear-gradient(170deg,#FBE3EC,#F6BFD3)}#E .vis .vz-ms-menu{position:absolute;top:9%;right:8%;width:16%;aspect-ratio:1;border-radius:50%;background:#C8325E}
#E .vis .vz-ms-ovale{position:absolute;left:16%;top:9%;width:68%;height:52%;object-fit:cover;clip-path:ellipse(50% 50% at 50% 50%);object-position:center 30%;filter:drop-shadow(0 6px 10px rgba(0,0,0,.25))}
#E .vis .vz-ms-carte{position:absolute;left:8%;right:8%;top:64%;background:rgba(255,255,255,.55);border-radius:10px;padding:4% 3%;text-align:center}#E .vis .vz-ms-carte small{display:block;font-size:6px;letter-spacing:.14em;color:#B4567A}#E .vis .vz-ms-carte b{display:block;white-space:nowrap;font:italic 400 13px VisLit,Georgia,serif;color:#8E2347;margin-top:2px}
#E .vis .vz-poses img{position:absolute;width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 3px 5px rgba(0,0,0,.3));animation:vis-pose .45s cubic-bezier(.3,1.6,.5,1) both}
@keyframes vis-pose{from{transform:scale(0) rotate(-20deg);opacity:0}}
#E .vis .vz-st-feuille{position:relative;margin:-26px -10px 0;background:#fff;border-radius:22px 22px 0 0;padding:8px 12px 12px;text-align:center;box-shadow:0 -6px 20px -10px rgba(0,0,0,.15)}
#E .vis .vz-st-poignee{display:block;width:34px;height:4px;border-radius:9px;background:#E3DBD5;margin:0 auto 6px}
#E .vis .vz-st-feuille>b{display:block;font-weight:400;font-size:15px}#E .vis .vz-st-feuille>small{display:block;font-size:11.5px;color:var(--gris);margin-bottom:8px}
#E .vis .vz-st-grille{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#E .vis .vz-st-grille i{height:48px;border-radius:12px;display:grid;place-items:center;position:relative;transition:background .2s,transform .15s}
#E .vis .vz-st-grille i img{width:38px;height:38px;object-fit:contain}
#E .vis .vz-st-grille i.vz-on{background:var(--rose)}#E .vis .vz-st-grille i.vz-on::after{content:"";position:absolute;top:4px;right:6px;width:7px;height:7px;border-radius:50%;background:var(--fr)}
#E .vis .vz-st-grille i.vz-appui{transform:scale(.88)}
#E .vis .vz-st-doigt{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:rgba(181,71,94,.35);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.2);transition:left .5s cubic-bezier(.3,.8,.2,1),top .5s cubic-bezier(.3,.8,.2,1);pointer-events:none}
#E .vis .vz-logo{flex:none;width:34px;height:34px;border-radius:9px;background:var(--fr);color:#fff;display:grid;place-items:center;font:italic 400 18px VisLit,Georgia,serif}
#E .vis .vz-notif-n{display:flex;gap:10px;align-items:center;background:#fff;border-radius:16px;padding:9px 12px;margin-bottom:10px;box-shadow:0 10px 26px -12px rgba(0,0,0,.3);opacity:0;transform:translateY(-14px);transition:opacity .4s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-notif-n.vz-vu{opacity:1;transform:none}#E .vis .vz-notif-n small{font-size:10.5px;color:var(--gris);letter-spacing:.04em}#E .vis .vz-notif-n b{display:block;font-size:13.5px;font-weight:500}#E .vis .vz-notif-n .vz-t>span{font-size:12.5px;color:#4F4643}
#E .vis .vz-rdv.vz-lea{max-height:90px;overflow:hidden;transition:max-height .5s cubic-bezier(.2,.8,.2,1),opacity .4s,padding .5s,background .4s}
#E .vis .vz-rdv.vz-lea.vz-ferme{max-height:0;opacity:0;padding-top:0;padding-bottom:0;border-bottom-width:0}
#E .vis .vz-rdv.vz-lea.vz-arrive{background:var(--rose);border-radius:12px;margin:0 -8px;padding-left:8px;padding-right:8px}
#E .vis .vz-story{display:flex;align-items:center;gap:12px;margin-top:20px}
#E .vis [data-e="e-story"] .vz-story{position:relative;margin-top:16px}
#E .vis .vz-st-doigt.vz-d2{right:34px;top:50%;left:auto;opacity:0;transition:opacity .15s}#E .vis .vz-st-doigt.vz-d2.vz-vu{opacity:1}
#E .vis .vz-bd2{transition:transform .12s}#E .vis .vz-bd2.vz-appui{transform:scale(.95)}
#E .vis .vz-story-m{max-height:0;opacity:0;overflow:hidden;transition:max-height .4s cubic-bezier(.2,.8,.2,1),opacity .3s}
#E .vis .vz-story-m.vz-ouvert{max-height:330px;opacity:1}
#E .vis .vz-sm{width:150px;aspect-ratio:9/16;margin:12px auto 0;border-radius:16px;background:linear-gradient(170deg,#F6DCE0,#F7F2EE 60%);box-shadow:0 14px 30px -16px rgba(80,30,40,.5);padding:14px 10px;text-align:center;display:flex;flex-direction:column;gap:5px}
#E .vis .vz-sm-nm{font-size:8px;letter-spacing:.18em;color:var(--gris)}#E .vis .vz-sm-t{font:italic 400 16px/1.1 VisLit,Georgia,serif;margin:2px 0 4px}
#E .vis .vz-sm-l{background:#fff;border-radius:9px;padding:5px;font-size:10.5px}#E .vis .vz-sm-l b{font-weight:500;color:var(--fr)}
#E .vis .vz-sm-dm{margin-top:auto;font-size:10px;background:var(--noir);color:#fff;border-radius:99px;padding:6px}
#E .vis .vz-sm-insta{text-align:center;font-size:12px;color:var(--gris);margin-top:8px}
#E .vis .vz-mini{width:34px;height:46px;border-radius:7px;background:repeating-linear-gradient(45deg,#F3D9DC 0 4px,#fff 4px 8px);border:2px solid #E7B9C1;flex:none}
#E .vis .vz-reg>div{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--trait)}#E .vis .vz-reg>div:last-child{border:0}
#E .vis .vz-sw{flex:none;width:44px;height:26px;border-radius:99px;background:#E3DBD5;position:relative}#E .vis .vz-sw::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
#E .vis .vz-sw.vz-on{background:var(--fr)}#E .vis .vz-sw.vz-on::after{left:21px}
#E .vis h2.vz-titre{font:italic 400 26px VisLit,Georgia,serif;margin:4px 0 12px}
#E .vis-nav{flex:none;display:flex;justify-content:space-around;padding:8px 4px max(12px,env(safe-area-inset-bottom));background:rgba(255,255,255,.85);border-top:1px solid #ECE5DF}
#E .vis-nav div{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:10.5px;color:#8A817A;transition:color .2s}#E .vis-nav div.vz-on{color:var(--noir)}#E .vis-nav svg{width:21px;height:21px}
#E .vis-trou{position:absolute;z-index:10;border-radius:22px;box-shadow:0 0 0 1000px rgba(24,20,20,.76);pointer-events:none;transition:all .45s cubic-bezier(.3,.8,.2,1)}
#E .vis-capte{position:absolute;inset:0;z-index:10;cursor:pointer}
#E .vis-bulle{position:absolute;z-index:11;left:24px;right:24px;text-align:center;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.55);transition:top .45s cubic-bezier(.3,.8,.2,1);pointer-events:none}
#E .vis-bulle h2{font:italic 400 26px/1.2 VisLit,Georgia,serif;text-wrap:balance;margin:0}#E .vis-bulle p{text-wrap:balance;font-size:15.5px;margin:6px 0 0;line-height:1.4;opacity:.92}
#E .vis-bulle.vz-entre h2,#E .vis-bulle.vz-entre p{animation:vis-entre .4s cubic-bezier(.2,.8,.2,1) both}#E .vis-bulle.vz-entre p{animation-delay:.06s}
@keyframes vis-entre{from{opacity:0;transform:translateY(10px)}}
#E .vis .vz-cache{opacity:0!important;pointer-events:none!important}
#E .vis .vz-essai{display:none}
#E .vis.vz-toi .vz-page{display:none!important}
#E .vis.vz-toi .vz-essai{display:flex}
#E .vis.vz-toi .vis-nav{display:none}
#E .vis .vz-essai{flex-direction:column;min-height:100%;padding-top:6vh}
#E .vis .vz-essai .vz-et{font-size:12px;letter-spacing:.16em;color:var(--fr);text-align:center}
#E .vis .vz-essai h1{font:italic 400 clamp(24px,7.4vw,30px)/1.18 VisLit,Georgia,serif;text-align:center;margin-top:6px}
#E .vis .vz-essai .vz-s{text-align:center;font-size:14px;color:var(--gris);margin-top:6px}
#E .vis .vz-champs{margin-top:22px;background:#fff;border-radius:20px;overflow:hidden}
#E .vis .vz-champs input{display:block;width:100%;height:auto;margin:0;border:0;border-bottom:1px solid var(--trait);padding:15px 16px;font:400 16px Jost,sans-serif;color:var(--noir);background:none;outline:none;border-radius:0;-webkit-appearance:none}
#E .vis .vz-champs input:last-child{border:0}
#E .vis .vz-lien2{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:13.5px;color:var(--noir);text-decoration:underline;text-underline-offset:3px;text-decoration-color:#CFC6BF;cursor:pointer}
#E .vis .vz-grosb{margin-top:auto;width:100%;height:52px;border:0;border-radius:99px;background:var(--fr);color:#fff;font:500 15.5px Jost,sans-serif;cursor:pointer;transition:opacity .2s}
#E .vis .vz-grosb:disabled{opacity:.35}
#E .vis .vz-tard{display:block;margin:12px auto max(4px,env(safe-area-inset-bottom));border:0;background:none;font:inherit;font-size:13.5px;color:var(--gris);cursor:pointer;padding:6px 12px}
#E .vis .vz-ch-t{font-size:13px;color:#4F4643;margin:18px 2px 8px}
#E .vis .vz-puces{display:flex;flex-wrap:wrap;gap:8px}
#E .vis .vz-puces button{height:40px;padding:0 15px;border-radius:99px;border:1px solid rgba(30,28,27,.14);background:#fff;font:400 14px Jost,sans-serif;color:var(--noir);cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .vis .vz-puces button.vz-on{background:var(--noir);color:#fff;border-color:transparent}
#E .vis .vz-puces button.vz-autres{border-style:dashed;color:#4F4643}
#E .vis .vz-rien{font-size:13.5px;color:var(--gris);margin:2px 2px 0}
#E .vis .vz-pas2{display:none}#E .vis.vz-etape2 .vz-pas1{display:none}#E .vis.vz-etape2 .vz-pas2{display:contents}
#E .vis .vz-err{text-align:center;font-size:13px;line-height:1.4;color:var(--fr);margin-top:10px;min-height:1em}
/* sur son vrai Accueil, après « C'est noté » */
#E .vis-bravo{text-align:center;font-size:13.5px;color:#B5475E;margin:2px 0 12px;transition:opacity .6s}
#E .vis-plus{display:flex;width:100%;align-items:center;justify-content:center;border:1.5px dashed #DCC9C6;border-radius:20px;padding:14px;color:#4F4643;font:inherit;font-size:14px;margin:4px 0 12px;background:none;cursor:pointer}
#E .vis-revoir{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:13px;color:#776D64;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .vis-rdv{background:#fff;border-radius:20px;padding:2px 14px;margin-bottom:12px;box-shadow:0 6px 20px -14px rgba(80,30,40,.25);cursor:pointer}
#E .vis-rdv .vz-r{display:flex;align-items:center;gap:12px;padding:11px 0}
#E .vis-rdv .vz-h{width:42px;font-size:14px;color:#4F4643}#E .vis-rdv .vz-t{flex:1;min-width:0}#E .vis-rdv .vz-t b{display:block;font-weight:400;font-size:14.5px}#E .vis-rdv .vz-t small{display:block;font-size:12px;color:#776D64;margin-top:2px}#E .vis-rdv .vz-pr{font-size:14px}
#E .vis-k{display:flex;justify-content:space-between;font-size:13.5px;color:#4F4643;margin:6px 2px 9px}#E .vis-k span:last-child{color:#776D64;font-size:12.5px}
@media (max-height:700px){#E .vis .vz-sm{width:110px;padding:9px 7px;gap:3px}#E .vis .vz-sm-t{font-size:12px}#E .vis .vz-sm-l{font-size:8.5px;padding:3px}#E .vis .vz-sm-dm{font-size:8px;padding:4px}#E .vis .vz-sm-insta{margin-top:4px;font-size:11px}#E .vis .vz-ms-carte b{font-size:9.5px}#E .vis .vz-ms-carte small{font-size:4.5px}#E .vis .vz-st-tel{width:110px;height:165px;border-radius:20px;padding:4px}#E .vis .vz-st-ecran{border-radius:16px}#E .vis .vz-poses img{width:28px;height:28px}#E .vis .vz-st-grille i{height:38px}#E .vis .vz-st-grille i img{width:30px;height:30px}#E .vis .vz-st-feuille{margin-top:-18px}#E .vis .vz-chaine{gap:3px}#E .vis .vz-chaine .vz-l{padding:6px 10px}#E .vis .vz-chaine .vz-ic{width:30px;height:30px;font-size:15px}#E .vis .vz-fl{font-size:11px}}
@media (max-height:600px){#E .vis .vz-ms-carte b{font-size:8px}#E .vis .vz-ms-carte small{display:none}#E .vis .vz-st-haut{display:none}#E .vis .vz-studio{padding-top:8px}#E .vis .vz-st-tel{width:92px;height:140px}#E .vis .vz-st-grille i{height:32px}#E .vis .vz-st-grille i img{width:26px;height:26px}#E .vis .vz-st-feuille>small{margin-bottom:4px}#E .vis-bulle h2{font-size:23px}}
@media (prefers-reduced-motion:reduce){#E .vis *,#E .vis{transition:none!important;animation:none!important}}`;
  document.head.appendChild(st);

  /* ---------- la fausse page (la maquette, avec les dates du jour) ---------- */
  const NAV = `<nav class="vis-nav"><div data-n="acc"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 11l8-7 8 7v9H4z"/></svg>Accueil</div><div data-n="ag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16"/></svg>Agenda</div><div data-n="cl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>Clientes</div><div data-n="site"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="3" width="10" height="18" rx="2.5"/></svg>Mon site</div><div data-n="reg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>Réglages</div></nav>`;
  const CHARMS = ["coeurchrome", "cerises-roses", "noeudperle", "fraise", "coeurlilas", "coeurperles", "noeud", "boule8"];
  function fausse() {
    const a = auj(), j = k => { const d = new Date(a); d.setDate(d.getDate() + k); return d; }, dem = j(1);
    const jours = [0, 1, 2, 3, 4, 5].map(k => { const d = j(k); return `<div${k === 1 ? ' class="vz-on"' : ""}>${JC[d.getDay()]}<b>${d.getDate()}</b></div>`; }).join("");
    const sl = (d, h) => `<div class="vz-sm-l"><b>${Gd(JC[d.getDay()])} ${d.getDate()}</b> · ${h}</div>`;
    return `<main class="vis-main">
 <section class="vz-page" data-p="acc">
  <div class="vz-haut"><div class="vz-date">${dateLigne(a)}</div></div>
  <div data-e="e-jour"><div class="vz-proch"><small>PROCHAINE CLIENTE · 14:00</small><h3>Clara Girard</h3><p>Pose gel · remplissage · 45 €</p></div><div class="vz-chiffres"><div><b>4</b><small>rendez-vous</small></div><div><b>120 €</b><small>prévus</small></div><div><b>18 h</b><small>fin de journée</small></div></div></div>
  <div><div class="vz-k"><span>Elles devraient revenir</span><span>3 clientes</span></div>
   <div class="vz-rev"><div class="vz-av"><div class="vz-anneau" style="--p:80%"><i>I</i></div><b>Inès M.</b><small>dans 5 j</small></div><div class="vz-av"><div class="vz-anneau" style="--p:70%"><i>C</i></div><b>Camille L.</b><small>dans 6 j</small></div><div class="vz-av"><div class="vz-anneau" style="--p:95%"><i>M</i></div><b>Manon R.</b><small>dans 2 j</small></div></div></div>
 </section>
 <section class="vz-page" data-p="ag">
  <div class="vz-haut"><div class="vz-mois">${ML[dem.getMonth()].toUpperCase()}</div></div>
  <div class="vz-jours">${jours}</div>
  <div data-e="e-nuit"><div class="vz-notif-n vz-vu"><span class="vz-logo">L</span><span class="vz-t"><small>LOGINAIL · CETTE NUIT, 23:14</small><b>Nouvelle réservation sur ton site</b><span>Léa · Remplissage · ${JL[dem.getDay()]} 10 h</span></span></div>
  <div class="vz-carte" style="padding:2px 14px">
   <div class="vz-rdv"><span class="vz-h">09:00</span><span class="vz-t"><b>Clara Girard</b><small>Pose gel</small></span><span class="vz-pr">45 €</span></div>
   <div class="vz-rdv vz-lea"><span class="vz-h">10:00</span><span class="vz-t"><b>Léa Morel</b><small>Remplissage</small><span class="vz-nuit">Réservé sur ton site</span></span><span class="vz-pr">35 €</span></div>
   <div class="vz-rdv"><span class="vz-h">14:00</span><span class="vz-t"><b>Inès Martin</b><small>Semi-permanent</small></span><span class="vz-pr">30 €</span></div>
  </div></div>
  <div data-e="e-att"><div class="vz-k"><span>Samedi, une cliente a annulé</span></div>
   <div class="vz-chaine"><div class="vz-l"><span class="vz-ic">🗓️</span><span class="vz-t"><b>Clara annule samedi 14 h</b><small>la veille au soir</small></span></div><div class="vz-fl">↓</div><div class="vz-l"><span class="vz-ic">✉️</span><span class="vz-t"><b>Sarah est prévenue</b><small>elle attendait une place</small></span></div><div class="vz-fl">↓</div><div class="vz-l"><span class="vz-ic">✓</span><span class="vz-t"><b>Sarah réserve</b><small>ta journée reste pleine</small></span></div></div></div>
 </section>
 <section class="vz-page" data-p="cl">
  <div class="vz-nom">CAMILLE LEROY</div><div class="vz-sousnom">4 visites · fidèle</div>
  <div class="vz-onglets2"><span>Fiche</span><span class="vz-on">Notes</span></div>
  <div data-e="e-notes"><div class="vz-notes"><div><small>Elle boit quoi ?</small><b>Café, sans sucre</b></div><div><small>Son métier ?</small><b>Infirmière</b></div><div><small>Un animal ?</small><b>Un chat, Mochi</b></div><div><small>Ses envies</small><b>Nude, amande</b></div></div>
   <div class="vz-carte" style="margin-top:8px;margin-bottom:0"><small style="font-size:12px;color:var(--gris)">Carte de fidélité · 4 sur 10</small><div class="vz-fid"><i class="vz-p"></i><i class="vz-p"></i><i class="vz-p"></i><i class="vz-p"></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
  <div data-e="e-sms" style="margin-top:14px"><div class="vz-k" style="margin-top:0"><span>Son rappel, la veille à 18 h</span></div>
   <div class="vz-sms">Bonjour Camille ! RDV demain 10 h chez Nails by Drimf, 8 rue des Vernis-Roses, Marseille.</div><div class="vz-ok">✓ Envoyé tout seul</div></div>
 </section>
 <section class="vz-page" data-p="site">
  <h2 class="vz-titre">Mon site</h2>
  <div data-e="e-site" class="vz-studio">
   <div class="vz-st-haut"><span class="vz-st-logo">LOGINAIL</span><span class="vz-st-fini">J’ai fini</span></div>
   <div class="vz-st-tel"><div class="vz-st-ecran vz-ms"><i class="vz-ms-menu"></i><img class="vz-ms-ovale" src="${IMG}fille.jpg" alt=""><div class="vz-ms-carte"><small>PROTHÉSISTE ONGULAIRE · MARSEILLE</small><b>Nails by Drimf</b></div><div class="vz-poses"></div></div></div>
   <div class="vz-st-feuille"><i class="vz-st-poignee"></i><b>Tes charms</b><small>Touche = posé</small>
    <div class="vz-st-grille">${CHARMS.map(c => `<i><img src="${IMG}charms/${c}.png" alt=""></i>`).join("")}<b class="vz-st-doigt sdoigt"></b></div></div>
  </div>
  <div data-e="e-story"><div class="vz-carte vz-story vz-bd2"><span class="vz-mini"></span><span class="vz-t"><b>Partager mes dispos</b><small>Ta story de la semaine, en 1 toucher</small></span><span style="color:var(--fr)">›</span><b class="vz-st-doigt vz-d2"></b></div>
   <div class="vz-story-m vz-ouvert"><div class="vz-sm"><div class="vz-sm-nm">NAILS BY DRIMF</div><div class="vz-sm-t">Mes dispos<br>cette semaine</div>${sl(dem, "10 h · 16 h 30")}${sl(j(3), "14 h")}${sl(j(5), "11 h")}<div class="vz-sm-dm">Réserve sur mon site</div></div><div class="vz-sm-insta">Prête pour ta story Instagram</div></div></div>
 </section>
 <section class="vz-page" data-p="reg">
  <h2 class="vz-titre">Réglages</h2>
  <div class="vz-carte vz-reg" data-e="e-reg" style="padding:2px 14px">
   <div><span class="vz-ic">💳</span><span class="vz-t"><b>Acompte à la réservation</b><small>15 €, déduit le jour J</small></span><span class="vz-sw vz-on"></span></div>
   <div><span class="vz-ic">💬</span><span class="vz-t"><b>Rappel SMS la veille</b><small>Envoyé tout seul vers 18 h</small></span><span class="vz-sw vz-on"></span></div>
   <div><span class="vz-ic">⏳</span><span class="vz-t"><b>Frais si elle annule tard</b><small>20 € si elle ne vient pas</small></span><span class="vz-sw vz-on"></span></div>
   <div><span class="vz-ic">💖</span><span class="vz-t"><b>Carte de fidélité</b><small>Un cadeau à la 10e visite</small></span><span class="vz-sw vz-on"></span></div>
   <div><span class="vz-ic">🎂</span><span class="vz-t"><b>SMS d’anniversaire</b><small>Aux clientes qui ont dit oui</small></span><span class="vz-sw"></span></div>
  </div>
 </section>
 <div class="vz-essai">
  <div class="vz-pas1"><div class="vz-et">À TOI</div><h1>Ajoute ta 1re cliente.</h1>
   <div class="vz-champs"><input data-c="pre" placeholder="Prénom" autocomplete="given-name" autocapitalize="words" enterkeyhint="next"><input data-c="nom" placeholder="Nom" autocomplete="family-name" autocapitalize="words" enterkeyhint="next"><input data-c="tel" placeholder="Téléphone" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="done"></div>
   <button class="vz-lien2" data-v="contacts">Ou la prendre dans mes contacts</button></div>
  <div class="vz-pas2"><div class="vz-et">À TOI</div><h1>Son rendez-vous.</h1><p class="vz-s" data-v="pour"></p>
   <div class="vz-ch-t">Quel jour</div><div class="vz-puces" data-g="j"></div>
   <div class="vz-ch-t">À quelle heure</div><div class="vz-puces" data-g="h"></div>
   <div data-v="presta"><div class="vz-ch-t">Pour quoi</div><div class="vz-puces" data-g="p"></div></div></div>
  <p class="vz-err" data-v="err" role="alert"></p>
  <div style="flex:1;min-height:20px"></div>
  <button class="vz-grosb" data-v="ajoute" disabled>Ajouter</button>
  <button class="vz-tard" data-v="tard">Plus tard</button>
 </div>
</main>${NAV}<div class="vis-trou"></div><div class="vis-capte" role="button" aria-label="Suite"></div><div class="vis-bulle" aria-live="polite"><h2></h2><p></p></div>`;
  }

  /* ---------- les 8 étapes : [page, partie, titre, phrase] — phrases EXACTES de la maquette ---------- */
  const ET = [
    ["acc", "e-jour", "Ta journée", "Ici, ta prochaine cliente et ce que tu vas gagner."],
    ["ag", "e-nuit", "Elle réserve, même la nuit", "Ici, la réservation arrive toute seule dans ton agenda."],
    ["ag", "e-att", "Une cliente annule ?", "Ici, celle qui attendait est prévenue tout de suite."],
    ["cl", "e-notes", "Tu te souviens de tout", "Ici, ses petits secrets et sa carte de fidélité."],
    ["cl", "e-sms", "Plus de lapins", "Ici, le SMS de rappel part tout seul la veille."],
    ["site", "e-site", "Ton site, tu le décores", "Ici, tu touches un charm : il se pose sur ton site."],
    ["site", "e-story", "Tes dispos en story", "Un toucher : ta story est prête pour Instagram."],
    ["reg", "e-reg", "Tes règles", "Ici, acompte, rappels, fidélité : tu choisis."]];

  let V = null;   /* la visite ouverte : { o (le calque), n (l'étape), mins (minuteurs de l'étape), charms (minuteur) } */
  const q = s => V.o.querySelector(s);
  const tard = (ms, f) => V.mins.push(setTimeout(() => { if (V) f(); }, ms));
  const zoom = () => { const r = V.o.getBoundingClientRect(); return r.width / (V.o.offsetWidth || r.width) || 1; };   /* sur ordinateur, le faux téléphone peut être réduit */
  function montre(p) { V.o.querySelectorAll(".vz-page").forEach(s => s.classList.toggle("vz-on", s.dataset.p === p)); V.o.querySelectorAll(".vis-nav [data-n]").forEach(d => d.classList.toggle("vz-on", d.dataset.n === p)); }
  function vise(id) { const m = q(".vis-main"), r = q(`[data-e="${id}"]`).getBoundingClientRect(), mr = m.getBoundingClientRect(); m.scrollTop += (r.top - mr.top) / zoom() - 60; }
  function place() {
    if (!V || V.n < 0) return;
    const z = zoom(), O = V.o.getBoundingClientRect(), r0 = q(`[data-e="${ET[V.n][1]}"]`).getBoundingClientRect();
    const r = { left: (r0.left - O.left) / z, top: (r0.top - O.top) / z, width: r0.width / z, height: r0.height / z }; r.bottom = r.top + r.height;
    const m = 8, H = V.o.offsetHeight, trou = q(".vis-trou"), bulle = q(".vis-bulle");
    Object.assign(trou.style, { left: r.left - m + "px", top: r.top - m + "px", width: r.width + 2 * m + "px", height: r.height + 2 * m + "px" });
    const bh = bulle.offsetHeight, dessous = H - (r.bottom + m + 22) - bh - 80, dessus = r.top - m - 22 - bh - 12;
    let y = (dessous >= 0 || dessous >= dessus) ? r.bottom + m + 22 : r.top - m - bh - 22; y = Math.max(14, Math.min(y, H - bh - 80)); bulle.style.top = y + "px";
  }
  const JOUE = {
    "e-nuit": () => { const no = q(".vz-notif-n"), le = q(".vz-rdv.vz-lea"); no.classList.remove("vz-vu"); le.classList.remove("vz-arrive"); le.classList.add("vz-ferme");
      tard(500, () => no.classList.add("vz-vu")); tard(1800, () => { le.classList.remove("vz-ferme"); le.classList.add("vz-arrive"); }); [900, 2000, 2500].forEach(t => tard(t, place)); },
    /* D176 point 4 : la story sort plus vite que sur la maquette (le doigt arrive, appuie, elle s'ouvre : en moins d'une demi-seconde) */
    "e-story": () => { const bd = q(".vz-bd2"), dg = q(".vz-d2"), s = q(".vz-story-m"); s.classList.remove("vz-ouvert"); dg.classList.remove("vz-vu"); bd.classList.remove("vz-appui");
      tard(120, () => dg.classList.add("vz-vu")); tard(300, () => bd.classList.add("vz-appui")); tard(420, () => { bd.classList.remove("vz-appui"); dg.classList.remove("vz-vu"); s.classList.add("vz-ouvert"); });
      tard(700, () => vise("e-story")); [500, 750, 950, 1200].forEach(t => tard(t, place)); } };
  function etape(i) {
    const avant = V.n >= 0 ? ET[V.n][0] : null; V.n = i; const [p, id, t, tx] = ET[i], m = q(".vis-main");
    if (p !== avant) { montre(p); m.style.scrollBehavior = "auto"; m.scrollTop = 0; m.style.scrollBehavior = ""; }
    const b = q(".vis-bulle"); b.querySelector("h2").textContent = t; b.querySelector("p").textContent = tx; b.classList.remove("vz-entre"); void b.offsetWidth; b.classList.add("vz-entre");
    vise(id);
    V.mins.forEach(clearTimeout); V.mins = []; if (JOUE[id]) JOUE[id]();
    place(); setTimeout(place, 350);
  }
  /* Mon site : le doigt pose des charms sur son site, l'un après l'autre (comme la maquette) */
  function charms() {
    const G = q(".vz-st-grille"), SD = q(".sdoigt"), PO = q(".vz-poses"), ORDRE = [1, 0, 6, 3], PLACES = [[2, 10], [66, 16], [0, 44], [68, 42]]; let pc = 0;
    const viseC = k => { const t = G.children[k]; SD.style.left = (t.offsetLeft + t.offsetWidth / 2) + "px"; SD.style.top = (t.offsetTop + t.offsetHeight / 2) + "px"; };
    V.charms = setInterval(() => {
      if (!V || !q('.vz-page[data-p="site"].vz-on')) return;   /* on ne pose que quand Mon site est à l'écran */
      if (pc >= ORDRE.length) { PO.innerHTML = ""; [...G.children].forEach(x => x.classList.remove("vz-on")); pc = 0; viseC(ORDRE[0]); return; }
      const k = ORDRE[pc], t = G.children[k]; viseC(k);
      setTimeout(() => { if (!V) return; t.classList.add("vz-appui", "vz-on"); setTimeout(() => t.classList.remove("vz-appui"), 150); const im = document.createElement("img"); im.src = t.querySelector("img").src; im.alt = ""; im.style.left = PLACES[pc][0] + "%"; im.style.top = PLACES[pc][1] + "%"; PO.appendChild(im); pc++; }, 550);
    }, 1500);
    return viseC;
  }

  /* ---------- « À toi » : SES prestations, SES jours et heures libres ---------- */
  const enMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  const horaires = () => { try { return ((S.site && S.site.donnees) || (typeof brouillon === "function" && brouillon()) || {}).horaires || []; } catch (e) { return []; } };
  const prestas = () => { try { return (typeof prestasDispo === "function" ? prestasDispo() : []).filter(p => p && p.nom); } catch (e) { return []; } };
  const hDit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const hx = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  /* les heures où elle peut commencer ce jour-là (pas de 30 min, dans ses horaires, hors pause, sans chevaucher un rendez-vous) — comme plus-quand.js */
  function libres(jour, duree) {
    const hor = horaires(), h = hor[(jour.getDay() + 6) % 7];
    if (hor.length && !(h && h.d && h.f)) return [];
    const d0 = h && h.d ? enMin(h.d) : 9 * 60, f = h && h.f ? enMin(h.f) : 19 * 60;
    const pd = h && h.pd && h.pf ? enMin(h.pd) : null, pf = pd != null ? enMin(h.pf) : null;
    const occ = (S.tous || []).concat(S.rdv || []).filter(r => r.statut !== "annule" && r.debut && r.fin).map(r => [+new Date(r.debut), +new Date(r.fin)]);
    const out = [];
    for (let t = d0; t + duree <= f; t += 30) {
      if (pd != null && t < pf && t + duree > pd) continue;
      const a = new Date(jour); a.setHours(0, t, 0, 0); const b = +a + duree * 60000;
      if (occ.some(z => +a < z[1] && b > z[0])) continue;
      out.push(t);
    }
    return out;
  }
  /* 3 heures, comme la maquette (10 h · 14 h · 16 h 30) : les plus proches de ces heures-là parmi ses heures libres */
  function troisHeures(l) {
    const pris = [];
    [600, 840, 990].forEach(v => { const c = l.filter(t => !pris.includes(t)).sort((a, b) => Math.abs(a - v) - Math.abs(b - v))[0]; if (c != null) pris.push(c); });
    return pris.sort((a, b) => a - b);
  }
  const R = { j: 0, h: null, p: 0, tout: false, jours: [] };
  const duree = () => { const p = prestas()[R.p]; return Math.max(30, (p && +p.duree) || 60); };
  function joursLibres() {
    const out = [], a = auj();
    for (let k = 1; k <= 21 && out.length < 3; k++) { const d = new Date(a); d.setDate(d.getDate() + k); if (libres(d, duree()).length) out.push(d); }
    return out;
  }
  const nomJour = d => { const k = Math.round((d - auj()) / 864e5); return k === 1 ? "Demain" : k < 7 ? Gd(JL[d.getDay()]) : `${Gd(JL[d.getDay()])} ${d.getDate()}`; };
  const prixDit = p => p.prix != null && p.prix !== "" ? ` · ${String(p.prix).replace(".", ",")} €` : "";
  function dessineRdv() {
    const P = prestas();
    R.jours = joursLibres(); if (R.j >= R.jours.length) R.j = 0;
    q('[data-g="j"]').innerHTML = R.jours.length ? R.jours.map((d, i) => `<button class="${i === R.j ? "vz-on" : ""}" data-i="${i}">${nomJour(d)}</button>`).join("") : '<p class="vz-rien">Aucune place ces 3 prochaines semaines.</p>';
    const H3 = R.jours.length ? troisHeures(libres(R.jours[R.j], duree())) : [];
    if (!H3.includes(R.h)) R.h = H3.includes(840) ? 840 : H3.length ? H3[Math.min(1, H3.length - 1)] : null;   /* comme la maquette : celle du milieu */
    q('[data-g="h"]').innerHTML = H3.map(t => `<button class="${t === R.h ? "vz-on" : ""}" data-t="${t}">${hDit(t)}</button>`).join("") || '<p class="vz-rien">Plus de place ce jour-là.</p>';
    q('[data-v="presta"]').hidden = !P.length;
    const n = R.tout ? P.length : Math.min(3, P.length);
    q('[data-g="p"]').innerHTML = P.slice(0, n).map((p, i) => `<button class="${i === R.p ? "vz-on" : ""}" data-i="${i}">${esc(p.nom)}${prixDit(p)}</button>`).join("")
      + (P.length > n ? `<button class="vz-autres" data-tout="1">+ ${P.length - n} autre${P.length - n > 1 ? "s" : ""}</button>` : "");
    verif();
  }
  const champ = c => (q(`[data-c="${c}"]`).value || "").trim();
  const Maj = s => s.replace(/^./, c => c.toLocaleUpperCase("fr-FR"));
  function verif() { const b = q('[data-v="ajoute"]'); b.disabled = V.o.classList.contains("vz-etape2") ? !(R.jours.length && R.h != null) : !champ("pre"); }
  function toi() {
    V.n = -1; V.mins.forEach(clearTimeout); V.mins = [];
    [".vis-trou", ".vis-bulle", ".vis-capte"].forEach(s => q(s).classList.add("vz-cache"));
    V.o.classList.remove("vz-etape2"); V.o.classList.add("vz-toi"); q(".vis-main").scrollTop = 0;
    q('[data-v="ajoute"]').textContent = "Ajouter"; q('[data-v="err"]').textContent = ""; verif();
  }
  let occupe = false;
  async function enregistre() {
    if (occupe) return; occupe = true; const b = q('[data-v="ajoute"]'), err = q('[data-v="err"]'); b.disabled = true; err.textContent = "";
    try {
      const pre = Maj(champ("pre")), nom = Maj(champ("nom")), tel = champ("tel"), P = prestas(), p = P.length ? P[R.p] : null, jour = R.jours[R.j];
      const { data: cli, error: e1 } = await sb.from("clientes").insert({ prenom: pre, nom: nom || null, telephone: tel || null }).select().single();
      if (e1 || !cli) throw e1 || new Error("cliente");
      S.clientes = (S.clientes || []).concat(cli);
      const deb = new Date(jour); deb.setHours(0, R.h, 0, 0); const fin = new Date(+deb + duree() * 60000);
      const { error: e2 } = await sb.from("rendez_vous").insert({ cliente_id: cli.id, prestation_id: (p && p.id) || null, titre: (p && p.nom) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p ? p.prix ?? null : null, note: null });
      if (e2) throw e2;
      S.visNote = { jour: nomJour(jour), h: hx(R.h), nom: nomCli(cli), presta: (p && p.nom) || "", prix: p && p.prix != null && p.prix !== "" ? String(p.prix).replace(".", ",") + " €" : "", bravo: true };
      ferme(true);
    } catch (e) { console.error(e); err.textContent = "Oups, ça n’a pas marché. Vérifie ta connexion et réessaie."; b.disabled = false; }
    finally { occupe = false; }
  }
  /* « Ou la prendre dans mes contacts » : le carnet de l'iPhone quand l'appli sait l'ouvrir ; sinon le clavier de l'iPhone propose ses contacts */
  async function contacts() {
    const remplit = (n, t) => { const m = String(n || "").trim().split(/\s+/); q('[data-c="pre"]').value = m.shift() || ""; q('[data-c="nom"]').value = m.join(" "); q('[data-c="tel"]').value = t || ""; verif(); };
    try {
      const C = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.Contacts;
      if (C && C.pickContact) { const r = await C.pickContact({ projection: { name: true, phones: true } }); const c = r && r.contact; if (c) remplit((c.name && (c.name.display || [c.name.given, c.name.family].filter(Boolean).join(" "))) || "", c.phones && c.phones[0] && c.phones[0].number); return; }
      if (navigator.contacts && navigator.contacts.select) { const [c] = await navigator.contacts.select(["name", "tel"], { multiple: false }); if (c) remplit(c.name && c.name[0], c.tel && c.tel[0]); return; }
    } catch (e) { if (e && e.name === "AbortError") return; console.warn(e); }
    q('[data-c="pre"]').focus();
    q('[data-v="err"]').textContent = "Commence à taper son prénom : ton iPhone te propose tes contacts au-dessus du clavier.";
  }

  /* ---------- ouvrir, fermer ---------- */
  function ouvre(direct) {
    if (V || !document.getElementById("E")) return;
    const o = document.createElement("div"); o.className = "vis"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "La visite de l’appli");
    o.innerHTML = fausse(); E.appendChild(o);
    V = { o, n: -1, mins: [], charms: 0 };
    Object.assign(q(".vis-trou").style, { left: "50%", top: "50%", width: "2px", height: "2px" });
    q(".vis-capte").onclick = () => { if (!V || V.n < 0) return; V.n < ET.length - 1 ? etape(V.n + 1) : toi(); };   /* elle touche n'importe où : ça avance */
    q(".vis-main").addEventListener("scroll", place, { passive: true });
    ["pre", "nom", "tel"].forEach((c, k, a) => { const i = q(`[data-c="${c}"]`); i.addEventListener("input", () => { q('[data-v="err"]').textContent = ""; verif(); });
      i.addEventListener("keydown", ev => { if (ev.key !== "Enter" || ev.isComposing) return; ev.preventDefault(); ev.stopPropagation(); const s = a[k + 1]; if (s) q(`[data-c="${s}"]`).focus(); else i.blur(); }); });
    q(".vz-essai").addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return; const g = b.closest(".vz-puces");
      if (g) { if (b.dataset.tout) { R.tout = true; return dessineRdv(); }
        if (g.dataset.g === "j") R.j = +b.dataset.i; else if (g.dataset.g === "h") R.h = +b.dataset.t; else if (g.dataset.g === "p") R.p = +b.dataset.i;
        return dessineRdv(); }
      const v = b.dataset.v;
      if (v === "contacts") return contacts();
      if (v === "tard") return ferme(false);
      if (v === "ajoute") {
        if (!V.o.classList.contains("vz-etape2")) { if (!champ("pre")) return; const a = document.activeElement; if (a && a.blur) a.blur();
          V.o.classList.add("vz-etape2"); const nm = champ("nom"); q('[data-v="pour"]').textContent = "Pour " + Maj(champ("pre")) + (nm ? " " + nm[0].toLocaleUpperCase("fr-FR") + "." : "");
          b.textContent = "C’est noté"; R.j = 0; R.h = null; R.p = 0; R.tout = false; q('[data-v="err"]').textContent = ""; dessineRdv(); q(".vis-main").scrollTop = 0; return; }
        return enregistre();
      }
    });
    addEventListener("resize", place);
    const viseC = charms(); setTimeout(() => { if (V) viseC(1); }, 60);
    if (direct) toi(); else etape(0);
  }
  function ferme(note) {
    if (!V) return; const o = V.o; V.mins.forEach(clearTimeout); clearInterval(V.charms); removeEventListener("resize", place); V = null;
    S.onglet = "acc"; if (!note) S.visNote = null;
    const fin = () => o.remove();
    if (RM()) fin(); else { o.classList.add("vz-part"); setTimeout(fin, 300); }
    (async () => { if (note) { try { await chargeSemaine(); } catch (e) {} try { chargeVisites(); } catch (e) {} } try { rendu(); } catch (e) {}
      if (note) setTimeout(() => { const b = E.querySelector(".vis-bravo"); if (b) b.style.opacity = 0; if (S.visNote) S.visNote.bravo = false; }, 2600); })();
  }

  /* ---------- son vrai Accueil : « C'est noté ✓ », son rendez-vous, « + Ajouter une autre cliente », « Revoir la visite » ---------- */
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); if (!S.user || (!S.visNote && !recente())) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const n = S.visNote;
    if (n) {
      const z = document.createElement("div");
      z.innerHTML = `<p class="vis-bravo"${n.bravo ? "" : ' style="opacity:0"'}>C’est noté ✓</p><div class="vis-k"><span>${esc(n.jour)}</span><span>Agenda ›</span></div><div class="vis-rdv" data-go="ag" role="button"><div class="vz-r"><span class="vz-h">${n.h}</span><span class="vz-t"><b>${esc(n.nom)}</b>${n.presta ? `<small>${esc(n.presta)}</small>` : ""}</span><span class="vz-pr">${esc(n.prix)}</span></div></div><button class="vis-plus" data-a="cli-nouv">+ Ajouter une autre cliente</button>`;
      /* sous la ligne de la date, comme la maquette (la 1re chose de l'Accueil) */
      const tete = f.firstElementChild;
      if (tete) tete.after(...z.childNodes); else f.append(...z.childNodes);
    }
    f.insertAdjacentHTML("beforeend", '<button class="vis-revoir" data-vis="revoir">Revoir la visite</button>');
    return f.innerHTML;
  };
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-vis="revoir"]'); if (!b) return; e.stopPropagation(); e.preventDefault(); ouvre(false); }, true);

  /* ---------- quand : son Accueil vient de se charger, compte tout neuf, jamais vue ---------- */
  document.addEventListener("loginail-pret", () => {
    if (!S.user || V || S.bloque) return;
    if (FORCE) { marque(); setTimeout(() => ouvre(TOI_DIRECT), 200); return; }
    if (vue()) return;
    if (!neuve()) { try { MEM.setItem(CLE(), "1"); } catch (e) {} return; }   /* une pro qui a déjà ses clientes : jamais (et pas de « Revoir ») */
    marque(); setTimeout(() => ouvre(false), 200);
  });
  window.__visite = { ouvre, ferme: () => ferme(false) };
})();
