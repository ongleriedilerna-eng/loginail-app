/* ===== D176 : « LA VISITE » (8 étapes) — validée par Marie le 01/12 ; refaite le 02/12 sur l'appli d'aujourd'hui =====
   Maquette d'origine (phrases, ordre) : site/idees/accueil-1er-jour-2911/visite.html.
   Marie (30/11) : « il faut qu'elle se projette », « fais comme si elle était bête ».
   Quand : juste après l'inscription (1re page D170 → e-mail ou Apple → code → son Accueil), UNE fois :
     compte tout neuf (aucune cliente, aucun rendez-vous avec une cliente) et jamais vue (user_metadata.visite_vue, + ce téléphone).
   1 · une FAUSSE page de l'appli, déjà remplie (Clara, Léa, Sarah, Camille… : rien n'est jamais enregistré), l'écran assombri sauf la partie expliquée,
       on touche n'importe où pour avancer ; à la fin, on arrive sur SON Accueil.
   2 · 02/12 (Marie) : la fausse page est faite avec les VRAIS morceaux de l'appli d'aujourd'hui (mêmes classes, même barre du bas recopiée
       de la vraie) : la carte « Prochaine cliente » est la vraie carte blanche (plus de carte noire), Planning, fiche « Notes », Mon site, Réglages.
       « Ton site, tu le décores » et « Tes dispos en story » : 2 idées chacune (?vsite=a|b, ?vstory=a|b), Marie choisit.
       « Ajoute ta 1re cliente » (« À toi ») : ENLEVÉ (Marie 02/12 : « on va pas le mettre »).
   Rien n'est touché dans premiere-ouverture.js (D170) : on attend « loginail-pret » (son Accueil est chargé).
   Essais : ?parcours (nouvelle pro, salon d'essai vide) ; ?visite = la montrer quand même ; ?visite=6 = commencer à l'étape 6. */
(function () {
  const IMG = "loginail-app2/bienvenue/";
  const FOND = "https://loginail.fr/loginail-site/fonds-img/n08.webp";
  const Q = location.search;
  const FORCE = /[?&]visite\b/.test(Q), DEPART = Math.max(1, +((Q.match(/[?&]visite=(\d)/) || [])[1] || 1)) - 1;
  const VSITE = (Q.match(/[?&]vsite=([ab])/) || [])[1] || "a", VSTORY = (Q.match(/[?&]vstory=([ab])/) || [])[1] || "a";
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
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const Gd = s => s.charAt(0).toUpperCase() + s.slice(1);
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const plus = (d, k) => { const x = new Date(d); x.setDate(x.getDate() + k); return x; };
  const jn = d => d.getDate() === 1 ? "1er" : d.getDate();

  /* ---------- le style : seulement ce que la vraie appli n'a pas (le reste = ses vraies classes) ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .vis{--fr:#B5475E;--gris:#776D64;position:absolute;inset:0;z-index:400;overflow:hidden;font-family:Jost,system-ui,sans-serif;font-size:16px;line-height:normal;color:#2A1B1E;text-align:left;-webkit-font-smoothing:antialiased;background:#FBF8F5;animation:vis-fondu .3s ease both}
#E .vis *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#E .vis.vz-part{animation:vis-part .3s ease both}
@keyframes vis-part{to{opacity:0}}
@keyframes vis-fondu{from{opacity:0}}
#E .vis-main{position:absolute;inset:0;overflow-y:auto;scrollbar-width:none;padding:max(62px,calc(env(safe-area-inset-top) + 40px)) 22px 60vh;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;
 background:radial-gradient(260px 200px at 88% 3%,rgba(181,71,94,.3),transparent 70%),radial-gradient(240px 230px at 0% 42%,rgba(214,142,148,.45),transparent 70%),radial-gradient(300px 250px at 100% 96%,rgba(181,71,94,.2),transparent 70%),#FBF8F5}
#E .vis-main::-webkit-scrollbar{display:none}
#E .vis .vz-page{display:none}#E .vis .vz-page.vz-on{display:block;animation:vis-fondu .3s ease both}
#E .vis nav.ong{z-index:5}
/* Planning : la nuit, la réservation arrive */
#E .vis .vz-notif{display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.92);border-radius:18px;padding:10px 12px;margin:10px 0 12px;box-shadow:0 10px 26px -12px rgba(0,0,0,.3);-webkit-backdrop-filter:blur(20px);backdrop-filter:blur(20px);opacity:0;transform:translateY(-14px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-notif.vz-vu{opacity:1;transform:none}
#E .vis .vz-logo{flex:none;width:36px;height:36px;border-radius:10px;background:var(--fr);color:#fff;display:grid;place-items:center;font:italic 600 19px 'Literata Italique',Georgia,serif}
#E .vis .vz-t{flex:1;min-width:0}#E .vis .vz-t small{display:block;font-size:11px;color:var(--gris);letter-spacing:.04em}#E .vis .vz-t b{display:block;font-size:14px;font-weight:500}#E .vis .vz-t span{display:block;font-size:12.5px;color:#4F4643}
#E .vis .pap .pr.vz-lea{transition:opacity .4s,transform .45s cubic-bezier(.2,.8,.2,1)}#E .vis .pap .pr.vz-lea.vz-cache2{opacity:0;transform:scale(.94)}
#E .vis .vz-l3 .ligne{transition:opacity .35s,transform .4s cubic-bezier(.2,.8,.2,1)}#E .vis .vz-l3 .ligne.vz-cache2{opacity:0;transform:translateY(8px)}
#E .vis .vz-ic{flex:none;width:30px;height:30px;border-radius:9px;background:#F5E6E4;color:var(--fr);display:grid;place-items:center;margin-right:12px}#E .vis .vz-ic svg{width:17px;height:17px}
/* fiche : ses réponses */
#E .vis .vz-rep{flex:none;font-size:14px;color:#2A1B1E}
#E .vis .vz-sms{background:#E9E9EB;border-radius:18px 18px 18px 4px;padding:11px 14px;font-size:14px;line-height:1.4;color:#1E1C1B}
#E .vis .vz-ok{font-size:12.5px;color:#3B8A5A;margin:6px 2px 0}
/* Mon site · idée A : 4 touchers */
#E .vis .vz-deco{background:rgba(255,255,255,.58);border:1px solid rgba(255,255,255,.8);border-radius:24px;padding:14px 12px 12px;box-shadow:inset 0 1px 0 #fff,0 6px 20px rgba(181,71,94,.07);margin-top:12px}
#E .vis .vz-mtel{position:relative;width:150px;height:250px;margin:0 auto;border-radius:26px;background:#1E1C1B;padding:5px;box-shadow:0 18px 30px -18px rgba(60,20,30,.5)}
#E .vis .vz-ms{position:relative;width:100%;height:100%;border-radius:21px;overflow:hidden;background:#F2EFEC}
#E .vis .vz-ms-f{position:absolute;inset:0;background:url(${FOND}) center/cover #EAC6B9;opacity:0;transition:opacity .6s}
#E .vis .vz-ms.vz-f .vz-ms-f{opacity:1}
#E .vis .vz-ms-ph{position:absolute;left:14%;right:14%;top:9%;height:46%;overflow:hidden;border-radius:6px;transition:border-radius .5s cubic-bezier(.3,.8,.2,1),box-shadow .5s,left .5s,right .5s}
#E .vis .vz-ms-ph img{width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block}
#E .vis .vz-ms.vz-h .vz-ms-ph{border-radius:999px 999px 14px 14px;left:18%;right:18%;box-shadow:0 0 0 3px #fff,0 8px 16px -6px rgba(0,0,0,.35)}
#E .vis .vz-ms-c{position:absolute;left:9%;right:9%;top:60%;background:rgba(255,255,255,.78);border-radius:12px;padding:7px 4px 8px;text-align:center}
#E .vis .vz-ms-c small{display:block;font-size:5.5px;letter-spacing:.14em;color:#8A817A}
#E .vis .vz-ms-c b{display:block;margin-top:3px;font:500 12px Jost,sans-serif;color:#2A1B1E;white-space:nowrap}
#E .vis .vz-ms.vz-t2 .vz-ms-c b{font:italic 800 13px 'Literata Italique',Georgia,serif;color:#8E2347}
#E .vis .vz-ms-r{display:block;margin:6px auto 0;width:70%;font-size:6.5px;letter-spacing:.12em;color:#fff;background:#2A1B1E;border-radius:99px;padding:4px 0;transition:background .4s}
#E .vis .vz-ms.vz-t2 .vz-ms-r{background:#B5475E}
#E .vis .vz-ms-ch img{position:absolute;width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.3));animation:vis-pose .45s cubic-bezier(.3,1.6,.5,1) both}
@keyframes vis-pose{from{transform:scale(0) rotate(-20deg);opacity:0}}
#E .vis .vz-4{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:12px}
#E .vis .vz-4 span{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 0 7px;border-radius:14px;font-size:11.5px;color:#4F4643;transition:background .25s,transform .15s}
#E .vis .vz-4 span i{width:30px;height:30px;border-radius:9px;background:#F5E6E4;color:var(--fr);display:grid;place-items:center;font:italic 600 13px 'Literata Italique',Georgia,serif}#E .vis .vz-4 span i svg{width:16px;height:16px}
#E .vis .vz-4 span.vz-on{background:#fff;color:#2A1B1E;box-shadow:0 4px 12px -6px rgba(181,71,94,.35)}
#E .vis .vz-appui{transform:scale(.92)!important}
#E .vis .vz-doigt{position:absolute;z-index:3;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:rgba(181,71,94,.35);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.2);transition:left .45s cubic-bezier(.3,.8,.2,1),top .45s cubic-bezier(.3,.8,.2,1),opacity .2s;pointer-events:none}
/* Mon site · idée B : avant / après */
#E .vis .vz-aa{position:relative;height:min(52vh,400px);aspect-ratio:390/874;margin:0 auto;border-radius:28px;background:#1E1C1B;padding:5px;box-shadow:0 18px 30px -18px rgba(60,20,30,.5)}
#E .vis .vz-aa-in{position:relative;width:100%;height:100%;border-radius:23px;overflow:hidden}
#E .vis .vz-aa img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top}
#E .vis .vz-aa .vz-av{clip-path:inset(0 calc(100% - var(--x,100%)) 0 0)}
#E .vis .vz-aa .vz-tr{position:absolute;top:0;bottom:0;left:var(--x,100%);width:2px;margin-left:-1px;background:#fff;box-shadow:0 0 8px rgba(0,0,0,.3)}
#E .vis .vz-aa .vz-tr b{position:absolute;top:50%;left:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.25);display:grid;place-items:center;font-size:13px;color:#2A1B1E;letter-spacing:-1px}
#E .vis .vz-aa .vz-et{position:absolute;top:10px;font-size:11px;padding:3px 9px;border-radius:99px;background:rgba(30,28,27,.75);color:#fff;transition:opacity .3s}
#E .vis .vz-aa .vz-et.g{left:10px}#E .vis .vz-aa .vz-et.d{right:10px;background:var(--fr)}
/* La story */
#E .vis .vz-sto{position:relative;margin-top:22px}
#E .vis .vz-sto .dsp-ouvre{margin:0;width:100%;text-align:left;transition:transform .12s}
#E .vis .vz-sv{width:36px;height:50px;flex:none;border-radius:8px;background:url(${FOND}) center/cover #EAC6B9;box-shadow:0 0 0 2px #fff}
#E .vis .vz-img{position:relative;width:160px;aspect-ratio:9/16;margin:14px auto 0;border-radius:16px;overflow:hidden;background:url(${FOND}) center/cover #EAC6B9;box-shadow:0 14px 30px -16px rgba(80,30,40,.55);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
#E .vis .vz-img.vz-cache2{opacity:0;transform:translateY(16px) scale(.94)}
#E .vis .vz-img-p{position:absolute;left:8%;right:8%;top:13%;bottom:13%;background:rgba(255,250,248,.9);border-radius:10px;padding:9px 6px 6px;text-align:center}
#E .vis .vz-img-p>b{display:block;font:italic 800 13px 'Literata Italique',Georgia,serif;color:#6E1E33;white-space:nowrap}
#E .vis .vz-img-p>small{display:block;font-size:5.5px;letter-spacing:.2em;color:#8A817A;margin-top:4px}
#E .vis .vz-img-p>em{display:block;font-style:normal;font-size:6.5px;letter-spacing:.14em;color:#6E1E33;margin-top:3px}
#E .vis .vz-col{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-top:7px}
#E .vis .vz-col>div{background:rgba(214,190,196,.35);border-radius:6px;padding:4px 0 5px;min-height:74px}
#E .vis .vz-col small{display:block;font-size:5px;letter-spacing:.1em;color:#8A817A}#E .vis .vz-col u{display:block;text-decoration:none;font-size:8.5px;color:#6E1E33;margin-bottom:2px}
#E .vis .vz-col i{display:block;font-style:normal;font-size:7.5px;line-height:1.45;color:#2A1B1E;transition:opacity .25s,transform .3s cubic-bezier(.3,1.5,.5,1)}
#E .vis .vz-col i.vz-cache2{opacity:0;transform:scale(.4)}
#E .vis .vz-img-l{position:absolute;left:0;right:0;bottom:4.5%;text-align:center;font-size:5.5px;color:#6E1E33}
#E .vis .vz-insta{position:absolute;inset:0;pointer-events:none}
#E .vis .vz-insta i{position:absolute;top:6px;left:8px;right:8px;height:2px;border-radius:2px;background:rgba(255,255,255,.45);overflow:hidden;opacity:0;transition:opacity .3s}
#E .vis .vz-insta i::after{content:"";position:absolute;inset:0;background:#fff;transform:scaleX(0);transform-origin:left}
#E .vis .vz-insta.vz-on i{opacity:1}#E .vis .vz-insta.vz-on i::after{transform:scaleX(1);transition:transform 4s linear}
#E .vis .vz-insta b{position:absolute;top:13px;left:9px;display:flex;align-items:center;gap:4px;font-size:7.5px;font-weight:500;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.4);opacity:0;transition:opacity .3s}
#E .vis .vz-insta b::before{content:"";width:13px;height:13px;border-radius:50%;background:#B5475E;box-shadow:0 0 0 1.5px #fff}
#E .vis .vz-insta.vz-on b{opacity:1}
#E .vis .vz-partage{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:46px;margin-top:12px;border-radius:16px;background:#2A1B1E;color:#fff;font-size:15px;transition:transform .12s}#E .vis .vz-partage svg{width:18px;height:18px}
#E .vis .vz-ss{text-align:center;font-size:12.5px;color:var(--gris);margin-top:8px;min-height:16px}
#E .vis .vz-notif.vz-n2{position:absolute;left:0;right:0;top:-10px;margin:0;z-index:2}
/* Réglages */
#E .vis .vz-reg .sw{flex:none;pointer-events:none}
/* le noir autour, la bulle */
#E .vis-trou{position:absolute;z-index:10;border-radius:24px;box-shadow:0 0 0 1000px rgba(24,20,20,.76);pointer-events:none;transition:all .45s cubic-bezier(.3,.8,.2,1)}
#E .vis-capte{position:absolute;inset:0;z-index:10;cursor:pointer}
#E .vis-bulle{position:absolute;z-index:11;left:24px;right:24px;text-align:center;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.55);transition:top .45s cubic-bezier(.3,.8,.2,1);pointer-events:none}
#E .vis-bulle h2{font:italic 600 26px/1.2 'Literata Italique',Georgia,serif;letter-spacing:-.01em;text-wrap:balance;margin:0;color:#fff}#E .vis-bulle p{text-wrap:balance;font-size:15.5px;margin:6px 0 0;line-height:1.4;opacity:.92}
#E .vis-bulle.vz-entre h2,#E .vis-bulle.vz-entre p{animation:vis-entre .4s cubic-bezier(.2,.8,.2,1) both}#E .vis-bulle.vz-entre p{animation-delay:.06s}
@keyframes vis-entre{from{opacity:0;transform:translateY(10px)}}
#E .vis-revoir{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:13px;color:#776D64;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
@media (max-height:700px){#E .vis .vz-mtel{width:122px;height:204px;border-radius:22px}#E .vis .vz-ms{border-radius:18px}#E .vis .vz-ms-c b{font-size:10px}#E .vis .vz-ms.vz-t2 .vz-ms-c b{font-size:11px}#E .vis .vz-ms-ch img{width:28px;height:28px}#E .vis .vz-img{width:136px}#E .vis .vz-col>div{min-height:60px}#E .vis .vz-col i{font-size:6.5px}#E .vis .vz-aa{height:min(46vh,400px)}}
@media (max-height:600px){#E .vis-bulle h2{font-size:23px}#E .vis .vz-img{width:116px}}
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
    entete: SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16"/>'),
    fond: SV('<path d="M12 4c3 4 6 6.6 6 10a6 6 0 0 1-12 0c0-3.4 3-6 6-10z"/>'),
    charm: SV('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'),
    acompte: SV('<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18M7 15h3"/>'),
    sms: SV('<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17A2.5 2.5 0 0 1 4 14.5z"/>'),
    sablier: SV('<path d="M7 3.5h10M7 20.5h10M8 3.5c0 4 8 5 8 8.5s-8 4.5-8 8.5M16 3.5c0 4-8 5-8 8.5s8 4.5 8 8.5"/>'),
    cadeau: SV('<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3.5 9h17M12 9v11M12 9c-1.5-3.5-5.5-3.5-5.5-1.2C6.5 9 9 9 12 9zm0 0c1.5-3.5 5.5-3.5 5.5-1.2C17.5 9 15 9 12 9z"/>'),
    gateau: SV('<path d="M4.5 20.5h15v-6a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2zM4.5 16c2.5 1.6 4.5-1.6 7.5 0s5 1.6 7.5 0M12 12.5V9M12 6.6c.9-1 .9-2 0-3.1-.9 1.1-.9 2.1 0 3.1z"/>'),
    partage: SV('<path d="M12 3.5v11M8 7.5l4-4 4 4M6 11.5v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6"/>'),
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

  /* ---------- la fausse page : les vrais morceaux de l'appli, déjà remplis ---------- */
  function fausse() {
    const a = auj(), dem = plus(a, 1), lun = plus(a, -((a.getDay() + 6) % 7));
    const titre = `${Gd(JL[a.getDay()])} ${jn(a)} ${ML[a.getMonth()]}`;
    const sem = [0, 1, 2, 3, 4, 5, 6].map(k => { const d = plus(lun, k), on = +d === +dem, au = +d === +a;
      return `<button tabindex="-1" class="${k < 6 ? "plein" : "fj"}${on ? " on" : ""}${au ? " d118-auj" : ""}"><small>${au ? "auj." : JC[d.getDay()]}</small><b>${d.getDate()}</b><i></i></button>`; }).join("");
    const fin = plus(lun, 6), mois = Gd(ML[dem.getMonth()]);
    const pl = Array.from({ length: 10 }, (_, k) => { const m = 480 + k * 30; return `<div class="pl${m % 60 ? "" : " plein"}">${m % 60 ? "" : `<span>${m / 60}h</span>`}</div>`; }).join("");
    const top = m => (m - 480) * 2 / 3;
    /* la story : ses 4 prochains jours et des heures libres */
    const jours = [1, 2, 3, 4].map(k => plus(a, k)), HS = [["10H00", "11H30", "16H30"], ["09H00", "14H00"], ["10H30", "12H00", "15H00", "17H30"], ["11H00", "14H30"]];
    const img = `<div class="vz-img"><div class="vz-img-p"><b>Nails by Drimf</b><small>MES DISPOS</small><em>CETTE SEMAINE</em>
      <div class="vz-col">${jours.map((d, i) => `<div><small>${JC[d.getDay()].replace(".", "").toUpperCase()}</small><u>${d.getDate()}</u>${HS[i].map(h => `<i>${h}</i>`).join("")}</div>`).join("")}</div></div>
      <div class="vz-img-l">Réserve sur mon site</div><div class="vz-insta"><i></i><b>nailsbydrimf</b></div></div>`;
    const fid = (window.__carteFid && __carteFid.html) ? (() => { try { return __carteFid.html({ salon: "Nails by Drimf", n: 10, fait: 4, cadeau: "−10 €", petite: true }); } catch (e) { return ""; } })() : "";
    const site = VSITE === "b"
      ? `<div class="vz-deco"><div class="vz-aa"><div class="vz-aa-in"><img src="${IMG}apres.webp" alt=""><img class="vz-av" src="${IMG}avant.webp" alt=""><span class="vz-et g">Avant</span><span class="vz-et d">Ton site</span><i class="vz-tr"><b>‹ ›</b></i></div></div></div>`
      : `<div class="vz-deco"><div class="vz-mtel"><div class="vz-ms"><i class="vz-ms-f"></i><div class="vz-ms-ph"><img src="${IMG}pose.webp" alt=""></div>
          <div class="vz-ms-c"><small>PROTHÉSISTE ONGULAIRE · MARSEILLE</small><b>Nails by Drimf</b><span class="vz-ms-r">RÉSERVER</span></div><div class="vz-ms-ch"></div></div></div>
         <div class="vz-4"><span data-k="h"><i>${IC.entete}</i>En-tête</span><span data-k="f"><i>${IC.fond}</i>Fond</span><span data-k="t"><i>Aa</i>Écriture</span><span data-k="c"><i>${IC.charm}</i>Charms</span><b class="vz-doigt" style="opacity:0"></b></div></div>`;
    const story = `<div class="vz-sto"><div class="vz-notif vz-n2"><span class="vz-logo">L</span><span class="vz-t"><small>LOGINAIL · À L’INSTANT</small><b>Nouvelle réservation</b><span>Inès · ${JL[jours[2].getDay()]} 10 h 30 · grâce à ta story</span></span></div>
      <div class="dsp-ouvre"><span class="vz-sv" aria-hidden="true"></span><span class="dsp-t"><b>Partager mes dispos</b><small>Ta story de la semaine ou du mois, en 1 clic</small></span><span class="dsp-fl" aria-hidden="true">›</span></div>
      ${img}<div class="vz-partage">${IC.partage}Partager en story</div><div class="vz-ss"></div><b class="vz-doigt" style="opacity:0"></b></div>`;
    return `<div class="vis-main">
 <section class="vz-page" data-p="acc">
  <div class="v-haut v-haut-acc"><div class="tete"><div><h1 style="--n:${titre.length}">${Gd(JL[a.getDay()])} <em>${jn(a)} ${ML[a.getMonth()]}</em></h1></div></div></div>
  <div data-e="e-jour"><div class="v-prochain"><div class="v-lab">Prochaine cliente</div><div class="v-grand"><b>14:00</b></div>${rond(.42, "25", "min")}
    <div class="v-cli"><span class="v-av">C</span><div>Clara Girard<small>Pose gel - Remplissage · 45 €</small></div></div>
    <div class="v-actions"><span class="v-btn">Appeler</span><span class="v-btn plein">Message</span></div></div>
   <div class="v-chiffres" style="margin-top:20px"><div><b>4</b><span>rendez-vous</span></div><div><b>150 €</b><span>prévus</span></div><div><b>18 h</b><span>fin de journée</span></div></div></div>
  <div class="rv2-k"><b>Elles devraient revenir</b><small>3 clientes</small></div>
  <div class="rv2-l" role="list">${rv("I", "Inès M.", 5, .8)}${rv("C", "Camille L.", 6, .7)}${rv("M", "Manon R.", 2, .95)}</div>
 </section>
 <section class="vz-page" data-p="ag">
  <div class="v-haut v-haut-ag"><div class="tete av-tete"><div><h1><span class="av-titre"><span>Jour</span></span></h1></div></div>
   <div class="nav-sem av-ng"><button tabindex="-1">‹</button><span><b>${mois}</b><small>${lun.getDate()} ${ML[lun.getMonth()].slice(0, 4)}. – ${fin.getDate()} ${ML[fin.getMonth()].slice(0, 4)}.</small></span><button tabindex="-1">›</button></div>
   <div class="semaine">${sem}</div></div>
  <div data-e="e-nuit"><div class="vz-notif vz-n1"><span class="vz-logo">L</span><span class="vz-t"><small>LOGINAIL · CETTE NUIT, 23:14</small><b>Nouvelle réservation sur ton site</b><span>Léa · Remplissage · ${JL[dem.getDay()]} 10 h</span></span></div>
   <div class="pap" style="--plh:20px">${pl}
    <div class="pr" style="top:${top(540)}px;height:${top(600) - top(540) - 2}px"><b> Clara Girard</b><span><strong>9:00 – 10:00</strong> · Pose gel</span></div>
    <div class="pr ligne-en vz-lea" style="top:${top(600)}px;height:${top(675) - top(600) - 2}px"><b> Léa Morel<em class="en-ligne">en ligne</em></b><span><strong>10:00 – 11:15</strong> · Remplissage · acompte 15 €</span></div>
    <div class="pr v-une" style="top:${top(720)}px;height:28px"><b> Inès Martin</b><span><strong>12:00</strong> · Semi-permanent</span></div></div></div>
  <div data-e="e-att"><div class="k">Samedi, une cliente annule</div>
   <div class="liste vz-l3">${ligne(IC.annule, "Clara annule samedi 14 h", "la veille au soir")}${ligne(IC.msg, "Sarah est prévenue", "elle attendait une place")}${ligne(IC.ok, "Sarah réserve", "ta journée reste pleine")}</div></div>
 </section>
 <section class="vz-page" data-p="cl">
  <div class="fi-haut fi-d"><div class="fi-g"><h3 class="fi-nom">Camille Leroy</h3><small>06 12 34 56 78</small></div></div>
  <div class="fi-sw"><button tabindex="-1">Fiche</button><button tabindex="-1" class="on">Notes</button></div>
  <div data-e="e-notes"><div class="fi-k" style="margin-top:4px">Sa vie</div><div class="fi-carte">
    <div class="fi-lg"><span class="fi-ic2">${IC.metier}</span><div class="fi-qq">Son métier&nbsp;?</div><span class="vz-rep">Infirmière</span></div>
    <div class="fi-lg"><span class="fi-ic2">${IC.animal}</span><div class="fi-qq">Un animal&nbsp;?</div><span class="vz-rep">Un chat, Mochi</span></div>
    <div class="fi-lg"><span class="fi-ic2">${IC.tasse}</span><div class="fi-qq">Elle boit quoi&nbsp;?</div><span class="vz-rep">Café, sans sucre</span></div></div>
   ${fid ? `<div class="fi-k">Sa carte de fidélité</div>${fid}` : ""}</div>
  <div data-e="e-sms"><div class="fi-k">Son rappel, la veille à 18 h</div>
   <div class="vz-sms">Bonjour Camille ! Votre rendez-vous est demain à 10 h chez Nails by Drimf, 8 rue des Vernis-Roses, Marseille. À demain !</div><div class="vz-ok">✓ Parti tout seul</div></div>
 </section>
 <section class="vz-page" data-p="si">
  <div class="v-haut v-haut-si"><div class="tete"><div><small>Pas encore en ligne</small><h1>Mon site</h1></div></div></div>
  <div data-e="e-site">${site}</div>
  <div data-e="e-story">${story}</div>
 </section>
 <section class="vz-page" data-p="re">
  <div class="v-haut v-haut-re"><div class="tete"><div><h1>Réglages</h1></div></div></div>
  <div data-e="e-reg"><div class="k">Mes règles</div><div class="liste vz-reg">
   ${ligne(IC.acompte, "Acompte à la réservation", "15 €, déduit le jour J", '<span class="sw on"></span>')}
   ${ligne(IC.sms, "Rappel SMS la veille", "Il part tout seul vers 18 h", '<span class="sw on"></span>')}
   ${ligne(IC.sablier, "Frais si elle annule tard", "20 € si elle ne vient pas", '<span class="sw on"></span>')}
   ${ligne(IC.cadeau, "Carte de fidélité", "Un cadeau à la 10e visite", '<span class="sw on"></span>')}
   ${ligne(IC.gateau, "SMS d’anniversaire", "Aux clientes qui ont dit oui", '<span class="sw vz-anniv"></span>')}</div></div>
 </section>
</div>${barre()}<div class="vis-trou"></div><div class="vis-capte" role="button" aria-label="Suite"></div><div class="vis-bulle" aria-live="polite"><h2></h2><p></p></div>`;
  }

  /* ---------- les 8 étapes : [page, partie, titre, phrase] ---------- */
  const ET = [
    ["acc", "e-jour", "Ta journée", "Ici, ta prochaine cliente et ce que tu vas gagner."],
    ["ag", "e-nuit", "Elle réserve, même la nuit", "Ici, la réservation arrive toute seule dans ton planning."],
    ["ag", "e-att", "Une cliente annule ?", "Ici, celle qui attendait est prévenue tout de suite."],
    ["cl", "e-notes", "Tu te souviens de tout", "Ici, ses petits secrets et sa carte de fidélité."],
    ["cl", "e-sms", "Plus de lapins", "Ici, le SMS de rappel part tout seul la veille."],
    ["si", "e-site", "Ton site, tu le décores",
      VSITE === "b" ? "Ta page de réservation devient ton site, à ton image." : "En-tête, fond, écriture, charms : un toucher, et ça change."],
    ["si", "e-story", "Tes dispos en story",
      VSTORY === "b" ? "Tes heures libres s’écrivent toutes seules. Un toucher : c’est partagé." : "Un toucher : ta story part sur Instagram, et elles réservent."],
    ["re", "e-reg", "Tes règles", "Ici, acompte, rappels, fidélité : tu choisis."]].map(e => e.map(s => s.replace(/ ([:?!])/g, " $1")));

  let V = null;   /* la visite ouverte : { o (le calque), n (l'étape), mins (minuteurs de l'étape), boucle + raf (Mon site) } */
  const q = s => V.o.querySelector(s), qa = s => [...V.o.querySelectorAll(s)];
  const tard = (ms, f) => V.mins.push(setTimeout(() => { if (V) f(); }, ms));
  const zoom = () => { const r = V.o.getBoundingClientRect(); return r.width / (V.o.offsetWidth || r.width) || 1; };   /* sur ordinateur, le faux téléphone peut être réduit */
  function montre(p) {
    qa(".vz-page").forEach(s => s.classList.toggle("vz-on", s.dataset.p === p));
    const n = q("nav.ong"); if (!n) return;
    n.querySelectorAll("[data-n]").forEach(b => b.classList.toggle("on", b.dataset.n === p));
    const b = n.querySelector(`[data-n="${p}"]`), g = n.querySelector(".glisse");
    if (b && g) { g.style.left = b.offsetLeft + "px"; g.style.width = b.offsetWidth + "px"; }
  }
  function vise(id) { const m = q(".vis-main"), r = q(`[data-e="${id}"]`).getBoundingClientRect(), mr = m.getBoundingClientRect(); m.scrollTop += (r.top - mr.top) / zoom() - 70; }
  function place() {
    if (!V || V.n < 0) return;
    const z = zoom(), O = V.o.getBoundingClientRect(), r0 = q(`[data-e="${ET[V.n][1]}"]`).getBoundingClientRect();
    const r = { left: (r0.left - O.left) / z, top: (r0.top - O.top) / z, width: r0.width / z, height: r0.height / z }; r.bottom = r.top + r.height;
    const m = 8, H = V.o.offsetHeight, trou = q(".vis-trou"), bulle = q(".vis-bulle"), bas = 100;
    Object.assign(trou.style, { left: r.left - m + "px", top: r.top - m + "px", width: r.width + 2 * m + "px", height: r.height + 2 * m + "px" });
    const bh = bulle.offsetHeight, dessous = H - (r.bottom + m + 22) - bh - bas, dessus = r.top - m - 22 - bh - 12;
    let y = (dessous >= 0 || dessous >= dessus) ? r.bottom + m + 22 : r.top - m - bh - 22; y = Math.max(14, Math.min(y, H - bh - bas)); bulle.style.top = y + "px";
  }
  /* le doigt : il va au centre d'un élément (coordonnées dans son bloc) */
  const doigt = (d, el, bloc) => { const r = el.getBoundingClientRect(), b = bloc.getBoundingClientRect(), z = zoom(); d.style.left = (r.left - b.left + r.width / 2) / z + "px"; d.style.top = (r.top - b.top + r.height / 2) / z + "px"; d.style.opacity = 1; };
  const surSite = () => !!q('.vz-page[data-p="si"].vz-on');

  /* Mon site · idée A : le doigt touche En-tête, Fond, Écriture, Charms : le petit site change à chaque fois ; puis on recommence */
  function siteA() {
    const ms = q(".vz-ms"), Q4 = q(".vz-4"), D = q(".vz-4 .vz-doigt"), CH = q(".vz-ms-ch");
    const POSE = [["c-o-coeurchrome", 4, 50], ["c-o-noeudperle", 70, 4], ["c-o-perle", 78, 46], ["c-o-coeurperles", 6, 3]];
    const touche = (k, f) => { const s = Q4.querySelector(`[data-k="${k}"]`); doigt(D, s, Q4);
      setTimeout(() => { if (!V) return; s.classList.add("vz-appui"); setTimeout(() => s.classList.remove("vz-appui"), 140); Q4.querySelectorAll("span").forEach(x => x.classList.toggle("vz-on", x === s)); f(); }, 480); };
    const tour = () => {
      if (!V) return;
      if (!surSite()) { V.boucle = setTimeout(tour, 400); return; }
      ms.classList.remove("vz-h", "vz-f", "vz-t2"); CH.innerHTML = ""; Q4.querySelectorAll("span").forEach(x => x.classList.remove("vz-on"));
      const pas = [
        () => touche("h", () => ms.classList.add("vz-h")),
        () => touche("f", () => ms.classList.add("vz-f")),
        () => touche("t", () => ms.classList.add("vz-t2")),
        () => touche("c", () => POSE.forEach(([n, x, y], i) => setTimeout(() => { if (!V) return; const im = document.createElement("img"); im.src = IMG + n + ".webp"; im.alt = ""; im.style.left = x + "%"; im.style.top = y + "%"; CH.appendChild(im); }, i * 160)))];
      pas.forEach((f, i) => setTimeout(() => V && f(), 300 + i * 1300));
      V.boucle = setTimeout(tour, 300 + pas.length * 1300 + 2200);
    };
    tour();
  }
  /* Mon site · idée B : le trait glisse de droite à gauche : sa page de réservation grise devient son site */
  function siteB() {
    const A = q(".vz-aa"), g = q(".vz-et.g"), d = q(".vz-et.d");
    const tour = () => {
      if (!V) return;
      if (!surSite()) { V.boucle = setTimeout(tour, 400); return; }
      const t0 = performance.now(); A.style.setProperty("--x", "100%");
      const pas = now => { if (!V) return; const u = Math.min(1, Math.max(0, (now - t0 - 700) / 1800)), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, x = 100 - 100 * e;
        A.style.setProperty("--x", x + "%"); g.style.opacity = x > 25 ? 1 : 0; A.querySelector(".vz-tr").style.opacity = x > 3 && x < 97 ? 1 : 0; d.style.opacity = x < 75 ? 1 : 0; if (u < 1) V.raf = requestAnimationFrame(pas); };
      V.raf = requestAnimationFrame(pas); V.boucle = setTimeout(tour, 5200);
    };
    tour();
  }

  const JOUE = {
    "e-nuit": () => { const no = q(".vz-n1"), le = q(".vz-lea"); no.classList.remove("vz-vu"); le.classList.add("vz-cache2");
      tard(400, () => no.classList.add("vz-vu")); tard(1500, () => le.classList.remove("vz-cache2")); [700, 1700].forEach(t => tard(t, place)); },
    "e-att": () => { const L = qa(".vz-l3 .ligne"); L.forEach(x => x.classList.add("vz-cache2")); L.forEach((x, i) => tard(250 + i * 650, () => x.classList.remove("vz-cache2"))); },
    "e-reg": () => { const s = q(".vz-anniv"); s.classList.remove("on"); tard(900, () => s.classList.add("on")); },
    /* La story · idée A : le doigt touche « Partager mes dispos », l'image sort ; « Partager en story » ; elle devient une story ; une réservation arrive.
       La story · idée B : l'image sort vide, ses heures libres s'écrivent toutes seules, puis le doigt touche « Partager en story ». */
    "e-story": () => {
      const bo = q(".vz-sto"), btn = q(".vz-sto .dsp-ouvre"), im = q(".vz-img"), pa = q(".vz-partage"), D = q(".vz-sto .vz-doigt"), ins = q(".vz-insta"), n2 = q(".vz-n2"), ss = q(".vz-ss"), H = qa(".vz-col i");
      im.classList.add("vz-cache2"); ins.classList.remove("vz-on"); n2.classList.remove("vz-vu"); ss.textContent = ""; D.style.opacity = 0; H.forEach(h => h.classList.toggle("vz-cache2", VSTORY === "b"));
      const appui = (el, t) => { tard(t, () => doigt(D, el, bo)); tard(t + 380, () => el.classList.add("vz-appui")); tard(t + 520, () => el.classList.remove("vz-appui")); };
      appui(btn, 150); tard(700, () => { im.classList.remove("vz-cache2"); D.style.opacity = 0; });
      tard(800, () => vise("e-story")); [900, 1300].forEach(t => tard(t, place));
      if (VSTORY === "b") {
        H.forEach((h, i) => tard(1100 + i * 140, () => h.classList.remove("vz-cache2")));
        const t = 1100 + H.length * 140 + 300; appui(pa, t); tard(t + 560, () => { D.style.opacity = 0; ins.classList.add("vz-on"); ss.textContent = "Partagée sur Instagram ✓"; });
      } else {
        appui(pa, 1200); tard(1760, () => { D.style.opacity = 0; ins.classList.add("vz-on"); ss.textContent = "Ta story est en ligne"; });
        tard(3000, () => n2.classList.add("vz-vu"));
      }
    } };
  function etape(i) {
    const avant = V.n >= 0 ? ET[V.n][0] : null; V.n = i; const [p, id, t, tx] = ET[i], m = q(".vis-main");
    if (p !== avant) { montre(p); m.style.scrollBehavior = "auto"; m.scrollTop = 0; m.style.scrollBehavior = ""; }
    const b = q(".vis-bulle"); b.querySelector("h2").textContent = t; b.querySelector("p").textContent = tx; b.classList.remove("vz-entre"); void b.offsetWidth; b.classList.add("vz-entre");
    vise(id);
    V.mins.forEach(clearTimeout); V.mins = []; if (JOUE[id]) JOUE[id]();
    place(); setTimeout(place, 350);
  }

  /* ---------- ouvrir, fermer ---------- */
  function ouvre(depart) {
    if (V || !document.getElementById("E")) return;
    const o = document.createElement("div"); o.className = "vis"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "La visite de l’appli");
    o.innerHTML = fausse(); E.appendChild(o);
    V = { o, n: -1, mins: [], boucle: 0, raf: 0 };
    Object.assign(q(".vis-trou").style, { left: "50%", top: "50%", width: "2px", height: "2px" });
    q(".vis-capte").onclick = () => { if (!V || V.n < 0) return; V.n < ET.length - 1 ? etape(V.n + 1) : ferme(); };   /* elle touche n'importe où : ça avance ; après la 8e, son Accueil */
    q(".vis-main").addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    (VSITE === "b" ? siteB : siteA)();
    etape(Math.min(ET.length - 1, depart || 0));
  }
  function ferme() {
    if (!V) return; const o = V.o; V.mins.forEach(clearTimeout); clearTimeout(V.boucle); cancelAnimationFrame(V.raf); removeEventListener("resize", place); V = null;
    S.onglet = "acc";
    const fin = () => o.remove();
    if (RM()) fin(); else { o.classList.add("vz-part"); setTimeout(fin, 300); }
    try { rendu(); } catch (e) {}
  }

  /* ---------- son vrai Accueil : « Revoir la visite » (ses 7 premiers jours) ---------- */
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); return S.user && recente() ? h + '<button class="vis-revoir" data-vis="revoir">Revoir la visite</button>' : h; };
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-vis="revoir"]'); if (!b) return; e.stopPropagation(); e.preventDefault(); ouvre(0); }, true);

  /* ---------- quand : son Accueil vient de se charger, compte tout neuf, jamais vue ---------- */
  document.addEventListener("loginail-pret", () => {
    if (!S.user || V || S.bloque) return;
    if (FORCE) { marque(); setTimeout(() => ouvre(DEPART), 200); return; }
    if (vue()) return;
    if (!neuve()) { try { MEM.setItem(CLE(), "1"); } catch (e) {} return; }   /* une pro qui a déjà ses clientes : jamais (et pas de « Revoir ») */
    marque(); setTimeout(() => ouvre(0), 200);
  });
  window.__visite = { ouvre, ferme };
})();
