/* 12/12 (Produit, D264 · D265 · D266 · D271) : le site des salons, des parties AU CHOIX DE LA PRO.
   Réglage rangé avec le site (sites.donnees, la même boîte que le reste) :
     BR.designs = { presta: "photos" | "couleur" | "familles",  (un ancien « cases » enregistré = « couleur », un ancien « lignes » ou « duree » = « familles ») real: "carrousel" | "mur" | "stories" }  (un ancien « polaroids » enregistré = « mur »)
   Rien de choisi (les sites d'avant) = « photos » et « carrousel » = le site d'aujourd'hui, inchangé.
   Pour essayer sans rien enregistrer : ?dp=couleur|familles  ?dr=mur|stories (pages d'essai seulement).
   · « Mes prestations » : Le menu en couleur (17/12, à la place des cases : un bloc couleur par famille, les options citées dessous) ou Les familles qui s'ouvrent (20/12, D351, à la place de La durée en barre : une bande pastel par famille, fermées au départ, on en ouvre une).
   · « Mes réalisations » : Le mur qui défile (16/12, à la place des polaroïds : Marie « pas trop fan ») ou Les stories (D271).
   · « Infos pratiques » (D266, pour TOUS les sites, un seul design) : « Mes horaires » + « Bon à savoir » + « Avant votre rendez-vous »
     deviennent UNE partie, 3 bulles blanches (Horaires, Bon à savoir, Avant votre rendez-vous), à la place de « Mes horaires ».
   · La photo en grand (D265, TOUS les sites) : croix ronde blanche de 44 px, le rond du menu se cache.
   Chaque design est FABRIQUÉ ici avec les vraies données du site (D, BR, L) : on ne repeint pas l'ancien.
   Les lignes de soin gardent data-res + data-pi : toucher un soin ouvre la réservation sur ce soin (resa-simu.js).
   Branché après chaque monte() (langue, style), comme ecrin-vivant.js ; marche aussi sans lui (aperçu de l'appli). */
(function () {
  if (typeof monte !== "function" || typeof D === "undefined") return;
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const q = new URLSearchParams(location.search);
  const PRESTA = ["photos", "couleur", "familles"], REAL = ["carrousel", "mur", "stories"];
  const choix = () => { const d = (typeof BR !== "undefined" && BR && BR.designs && typeof BR.designs === "object") ? BR.designs : {};
    const vp = x => x === "cases" ? "couleur" : (x === "lignes" || x === "duree") ? "familles" : x;   /* 20/12 (D351) : « La durée en barre » remplacée */
    const p = PRESTA.includes(vp(q.get("dp"))) ? vp(q.get("dp")) : PRESTA.includes(vp(d.presta)) ? vp(d.presta) : "photos";
    const vr = x => x === "polaroids" ? "mur" : x;
    const r = REAL.includes(vr(q.get("dr"))) ? vr(q.get("dr")) : REAL.includes(vr(d.real)) ? vr(d.real) : "carrousel";
    return { p, r }; };
  /* le site force la couleur du texte de ses parties foncées (règles plus fortes que les nôtres) : on la pose sur l'élément même */
  const encre = (el, sel, c) => el.querySelectorAll(sel).forEach(e => { e.style.setProperty("color", c, "important"); e.style.setProperty("-webkit-text-fill-color", c, "important"); });
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const COCHE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const FAUT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="4" r="1.6" fill="currentColor"/><path d="M11 7v6h6l2 5"/><path d="M8.5 10.5a5.5 5.5 0 1 0 7 7"/></svg>';

  /* les mots, dans les 5 langues du site */
  const M = {
    fr: { pro: "Prothésiste ongulaire", opt: "En réservant, on vous proposera aussi :", des: "dès", veux: "♡ Je veux ces ongles", sur: "Avant de venir", tit: "Infos <em>pratiques</em>", tit0: "Infos pratiques", hor: "Horaires", sav: "Bon à savoir", av: "Avant votre rendez-vous",
      fAuj: "Fermé aujourd’hui", ouv: "Ouvert", jusq: "Jusqu’à", ouvre: "Ouvre à", auj: "Aujourd’hui", fPour: "Fermé pour aujourd’hui", reouv: "Réouverture", dem: "demain", a: "à", bas: 1,
      cache: "Le salon est dans ce quartier. L’adresse exacte vous est donnée dès votre réservation.", fermer: "Fermer", photo: "Photo", soin: "soin", soins: "soins" },
    en: { pro: "Nail technician", opt: "When booking, you can also add:", des: "from", veux: "♡ Book this look", sur: "", tit: "Practical <em>info</em>", tit0: "Practical info", hor: "Opening hours", sav: "Good to know", av: "Before your appointment",
      fAuj: "Closed today", ouv: "Open", jusq: "Until", ouvre: "Opens at", auj: "Today", fPour: "Closed for today", reouv: "Reopens", dem: "tomorrow", a: "at", bas: 0,
      cache: "The salon is in this area. You get the exact address as soon as you book.", fermer: "Close", photo: "Photo", soin: "treatment", soins: "treatments" },
    it: { pro: "Onicotecnica", opt: "Prenotando, potrai aggiungere anche:", des: "da", veux: "♡ Voglio queste unghie", sur: "", tit: "Info <em>pratiche</em>", tit0: "Info pratiche", hor: "Orari", sav: "Buono a sapersi", av: "Prima dell’appuntamento",
      fAuj: "Chiuso oggi", ouv: "Aperto", jusq: "Fino alle", ouvre: "Apre alle", auj: "Oggi", fPour: "Chiuso per oggi", reouv: "Riapre", dem: "domani", a: "alle", bas: 1,
      cache: "Il salone è in questa zona. L’indirizzo esatto ti viene dato appena prenoti.", fermer: "Chiudi", photo: "Foto", soin: "trattamento", soins: "trattamenti" },
    es: { pro: "Técnica de uñas", opt: "Al reservar, también podrás añadir:", des: "desde", veux: "♡ Quiero estas uñas", sur: "", tit: "Información <em>práctica</em>", tit0: "Información práctica", hor: "Horario", sav: "Bueno saber", av: "Antes de tu cita",
      fAuj: "Cerrado hoy", ouv: "Abierto", jusq: "Hasta las", ouvre: "Abre a las", auj: "Hoy", fPour: "Cerrado por hoy", reouv: "Reabre", dem: "mañana", a: "a las", bas: 1,
      cache: "El salón está en esta zona. Te damos la dirección exacta al reservar.", fermer: "Cerrar", photo: "Foto", soin: "servicio", soins: "servicios" },
    de: { pro: "Nageldesignerin", opt: "Bei der Buchung kannst du auch hinzufügen:", des: "ab", veux: "♡ Diese Nägel will ich", sur: "", tit: "Praktische <em>Infos</em>", tit0: "Praktische Infos", hor: "Öffnungszeiten", sav: "Gut zu wissen", av: "Vor deinem Termin",
      fAuj: "Heute geschlossen", ouv: "Geöffnet", jusq: "Bis", ouvre: "Öffnet um", auj: "Heute", fPour: "Für heute geschlossen", reouv: "Wieder geöffnet", dem: "morgen", a: "um", bas: 0,
      cache: "Das Studio liegt in dieser Gegend. Die genaue Adresse bekommst du bei der Buchung.", fermer: "Schließen", photo: "Foto", soin: "Behandlung", soins: "Behandlungen" }
  };

  const css = document.createElement("style"); css.id = "dz-css";
  css.textContent = `
/* ===== la photo en grand, TOUS les sites (D265) : une vraie croix blanche, le rond du menu se cache ===== */
.ecran .grand>.x{top:calc(env(safe-area-inset-top,0px) + 16px)!important;right:16px!important;left:auto!important;width:44px!important;height:44px!important;border-radius:50%!important;
  border:0!important;background:#fff!important;color:#1E1C1B!important;font:300 30px/44px Jost,system-ui,sans-serif!important;text-align:center;padding:0!important;
  box-shadow:0 4px 16px rgba(0,0,0,.3)!important;z-index:5!important;opacity:1!important;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .grand>.x:active{transform:scale(.92)}
html.iph .ecran .grand>.x{top:52px!important}
.ecran .grand>.aide{opacity:.85}
.ecran:has(.grand.on) .lm-btn,.ecran:has(.grand.on) .x-pil,.ecran:has(.grand.on) .fermeban,.ecran:has(.dz-on) .lm-btn{opacity:0!important;pointer-events:none!important;transition:opacity .2s}

/* ===== commun ===== */
.ecran .dz-carte{background:#fff;border-radius:22px;box-shadow:0 14px 30px -24px rgba(60,20,30,.5);color:#2A2325}
.ecran .dz-soin{display:flex;align-items:baseline;gap:12px;width:100%;margin:0;padding:12px 0;border:0;border-top:1px solid rgba(30,28,27,.08);background:none;
  font:500 16px/1.3 Jost,system-ui,sans-serif;color:#2A2325;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .12s}
.ecran .dz-soin:first-child{border-top:0}
.ecran .dz-soin:active{opacity:.55}
.ecran .dz-soin .dz-n{flex:1;min-width:0}
.ecran .dz-soin .dz-d{flex:none;font-weight:400;font-size:13.5px;color:#8A7D80;white-space:nowrap}
.ecran .dz-soin .dz-px{flex:none;font-weight:700;color:var(--dz-a);white-space:nowrap}
.ecran .dz-soin .dz-px.vide{font-weight:400;font-size:13.5px;color:#8A7D80}

/* ===== Mes prestations · Le menu en couleur (17/12, remplace Les cases) ===== */
.ecran .dz-mc{display:flex;flex-direction:column;gap:12px}
.ecran .dz-mc-f{padding:18px 14px 8px;border-radius:26px}
.ecran .dz-mc-f h5{margin:0 6px 12px;font:400 24px/1.1 var(--dz-t,"Playfair Display",serif);text-transform:none;letter-spacing:0}
.ecran .dz-mc .dz-s{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;padding:12px 12px 12px 16px;border:0;border-radius:16px;background:#fff;text-align:left;cursor:pointer;
  font:inherit;color:#2A2325;box-shadow:0 6px 14px -12px rgba(0,0,0,.5);-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-mc .dz-s:active{transform:scale(.97)}
.ecran .dz-mc .dz-g{flex:1;min-width:0}
.ecran .dz-mc .dz-s b{display:block;font:600 15.5px/1.25 Jost,system-ui,sans-serif;overflow-wrap:anywhere}
.ecran .dz-mc .dz-s small{display:block;margin-top:2px;font:400 13px/1.3 Jost,system-ui,sans-serif;color:#8A7D80}
.ecran .dz-mc .dz-s em{flex:none;padding:7px 11px;border-radius:999px;background:var(--dz-a);color:#fff;font:700 14px/1 Jost,system-ui,sans-serif;font-style:normal;white-space:nowrap}
.ecran .dz-mc .dz-s .dz-vide{flex:none;margin:0}
.ecran .dz-mc-n{margin:2px 4px 0;font:400 13.5px/1.45 Jost,system-ui,sans-serif;text-align:center}
.ecran .dz-mc.dz-anim .dz-s{opacity:0;transform:translateY(14px)}
.ecran .dz-mc.dz-anim.dz-vu .dz-s{opacity:1;transform:none;transition:opacity .4s ease-out calc(var(--j) * 55ms),transform .5s cubic-bezier(.2,.8,.2,1) calc(var(--j) * 55ms)}
.ecran .dz-mc.dz-anim.dz-vu .dz-s:active{transform:scale(.97);transition:transform .12s ease-out}
@media (min-width:900px){.ecran .dz-mc{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));align-items:start}.ecran .dz-mc-n{grid-column:1/-1}}

/* ===== Mes prestations · Les familles qui s'ouvrent (20/12, D351, Marie : choix « D », à la place de La durée en barre) =====
   une grande bande pastel par famille (titre, « 3 soins », rond blanc « + ») ; toutes fermées au départ ; on en touche une = elle s'ouvre
   (~0,35 s, le « + » tourne en « × ») et les autres se ferment ; dedans, une ligne blanche par soin (nom + prix) = la réservation */
.ecran .dz-fa{display:flex;flex-direction:column;gap:10px}
.ecran .dz-fa-f{border-radius:24px;background:var(--dz-fc);overflow:hidden}
.ecran .dz-fa-t{display:flex;align-items:center;gap:10px;width:100%;margin:0;padding:18px 16px 18px 20px;border:0;background:none;text-align:left;cursor:pointer;font:inherit;-webkit-tap-highlight-color:transparent}
.ecran .dz-fa-t span{flex:1;min-width:0;font:400 24px/1.15 var(--dz-t,"Playfair Display",serif);text-transform:none;letter-spacing:0;overflow-wrap:anywhere}
.ecran .dz-fa-t small{flex:none;font:500 13px/1 Jost,system-ui,sans-serif;opacity:.7;white-space:nowrap}
.ecran .dz-fa-t b{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#fff;box-shadow:0 4px 10px -6px rgba(0,0,0,.35);transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.ecran .dz-fa-t b svg{display:block;width:14px;height:14px}
.ecran .dz-fa-t:active b{transform:scale(.92)}
.ecran .dz-fa-f.ouvert .dz-fa-t b{transform:rotate(45deg)}
.ecran .dz-fa-f.ouvert .dz-fa-t:active b{transform:rotate(45deg) scale(.92)}
.ecran .dz-fa-c{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s cubic-bezier(.2,.8,.2,1)}
.ecran .dz-fa-f.ouvert .dz-fa-c{grid-template-rows:1fr}
.ecran .dz-fa-c>div{min-height:0;overflow:hidden;padding:0 10px;transition:padding-bottom .35s cubic-bezier(.2,.8,.2,1)}
.ecran .dz-fa-f.ouvert .dz-fa-c>div{padding-bottom:10px}
.ecran .dz-fa .dz-s{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 8px;padding:14px 16px;border:0;border-radius:16px;background:#fff;text-align:left;cursor:pointer;
  font:inherit;box-shadow:0 6px 14px -12px rgba(0,0,0,.5);-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-fa .dz-s:last-child{margin-bottom:0}
.ecran .dz-fa .dz-s:active{transform:scale(.97)}
.ecran .dz-fa .dz-s b{flex:1;min-width:0;font:600 15.5px/1.25 Jost,system-ui,sans-serif;overflow-wrap:anywhere}
.ecran .dz-fa .dz-s em{flex:none;font:700 15.5px/1 Jost,system-ui,sans-serif;font-style:normal;white-space:nowrap}
.ecran .dz-fa .dz-s small{flex:none;font:400 13px/1.3 Jost,system-ui,sans-serif}
.ecran .dz-fa .dz-mc-n{margin:2px 4px 0;font:400 13.5px/1.45 Jost,system-ui,sans-serif;text-align:center}
@media (min-width:900px){.ecran .dz-fa{max-width:680px;margin:0 auto}}
@media (prefers-reduced-motion:reduce){.ecran .dz-fa-c,.ecran .dz-fa-c>div,.ecran .dz-fa-t b{transition:none}}

/* ===== Mes réalisations · Le mur qui défile (16/12, Marie : « j'aime bien le mur qui défile ») =====
   2 rangées de photos qui glissent doucement, en sens contraire ; toucher une photo = la photo en grand. */
.ecran .dz-mur{display:flex;flex-direction:column;gap:8px;margin:4px -20px 0;padding:2px 0;overflow:hidden}
.ecran .dz-mur>div{display:flex;gap:8px;width:max-content;animation:dzMur 40s linear infinite}
.ecran .dz-mur>div:nth-child(2){animation-direction:reverse;animation-duration:48s}
.ecran .dz-mur.dz-pause>div,.ecran:has(.grand.on) .dz-mur>div{animation-play-state:paused}
.ecran .dz-mur button{flex:none;width:132px;height:170px;margin:0;padding:0;border:0;border-radius:16px;overflow:hidden;background:rgba(0,0,0,.06);cursor:pointer;
  -webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-mur button:active{transform:scale(.96)}
.ecran .dz-mur img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
@keyframes dzMur{to{transform:translateX(-50%)}}
.ecran .dz-astuce{margin:10px 0 0;text-align:center;font:400 13.5px/1.4 Jost,system-ui,sans-serif;opacity:.8}
@media (min-width:900px){.ecran .dz-mur button{width:180px;height:230px}}
@media (prefers-reduced-motion:reduce){.ecran .dz-mur>div{animation:none}.ecran .dz-mur{overflow-x:auto;scrollbar-width:none}}

/* ===== Mes réalisations · Les stories (D271) ===== */
.ecran .dz-st{position:relative;height:460px;border-radius:22px;overflow:hidden;background:#1E1C1B;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.ecran .dz-st img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;visibility:hidden;pointer-events:none}
.ecran .dz-st img.on{visibility:visible}
.ecran .dz-st .dz-ombre{position:absolute;inset:0 0 auto;height:70px;z-index:1;background:linear-gradient(rgba(0,0,0,.28),transparent);pointer-events:none}
.ecran .dz-st .dz-traits{position:absolute;top:12px;left:12px;right:12px;z-index:3;display:flex;gap:4px;pointer-events:none}
.ecran .dz-st .dz-traits i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.4);overflow:hidden}
.ecran .dz-st .dz-traits i b{display:block;height:100%;width:0;background:#fff}
.ecran .dz-st .dz-traits i.fait b{width:100%}
.ecran .dz-st .dz-traits i.cours b{animation:dzRempli 4s linear forwards}
.ecran .dz-st.dz-pause .dz-traits i.cours b{animation-play-state:paused}
@keyframes dzRempli{to{width:100%}}
.ecran .dz-st .dz-zone{position:absolute;top:0;bottom:70px;z-index:2;width:50%;margin:0;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ecran .dz-st .dz-zone.g{left:0}.ecran .dz-st .dz-zone.d{right:0}
.ecran .dz-st .dz-veux{position:absolute;left:14px;bottom:14px;z-index:4;margin:0;padding:11px 16px;border:0;border-radius:999px;background:rgba(255,255,255,.94);
  color:#2A2325;font:600 14px/1 Jost,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px -8px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-st .dz-veux:active{transform:scale(.95)}

/* ===== Infos pratiques (D266) : 3 bulles blanches ===== */
.ecran .dz-i{display:flex;flex-direction:column;gap:12px;color:#2A2325}
.ecran .dz-i .dz-carte{padding:18px 18px 16px}
.ecran .dz-i .dz-carte h4{margin:0 0 10px;font:400 22px/1.15 var(--dz-t,"Playfair Display",serif);color:var(--dz-a)!important}
/* partie blanche (styles 2 et 3) : le bloc de couleur du salon derrière les bulles, comme la maquette */
.ecran .dz-i.dz-bloc{padding:14px;border-radius:26px;background:color-mix(in srgb,var(--dz-a) 13%,#fff)}
.ecran .dz-i .dz-etat{display:flex;align-items:center;gap:10px;margin-bottom:6px;font:600 16px/1.3 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-etat i{width:10px;height:10px;border-radius:50%;background:#C9BFC2;flex:none}
.ecran .dz-i .dz-etat.ok i{background:#2FA36B;box-shadow:0 0 0 4px rgba(47,163,107,.18)}
.ecran .dz-i .dz-etat small{display:block;font:500 14px/1.3 Jost,system-ui,sans-serif;color:#7A6D70}
.ecran .dz-i .dz-h{display:flex;justify-content:space-between;gap:10px;padding:7px 0;font:500 15px/1.35 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-h span:first-child{flex:none;color:#7A6D70;white-space:nowrap}
.ecran .dz-i .dz-h span:last-child{min-width:0;text-align:right}
.ecran .dz-i .dz-h.auj span{color:#2A2325;font-weight:700}
.ecran .dz-i .dz-h.auj span{color:#2A2325;font-weight:700}
/* 16/12 (Marie : « il faut revoir les horaires ») : La semaine (Les bulles, Le défilé) et Le tableau (Les lignes), devenus Les couleurs et Les blocs le 17/12 */
.ecran .dz-i .dz-sem{margin-top:12px}
.ecran .dz-i .dz-jrs{display:flex;justify-content:space-between;gap:4px}
.ecran .dz-i .dz-jrs button{flex:1 1 0;min-width:0;max-width:40px;aspect-ratio:1;margin:0;padding:0;border:0;border-radius:50%;cursor:pointer;
  background:color-mix(in srgb,var(--dz-a) 14%,#fff);color:var(--dz-a);font:600 14px/1 Jost,system-ui,sans-serif;-webkit-tap-highlight-color:transparent;
  transition:background-color .2s,color .2s,transform .12s ease-out}
.ecran .dz-i .dz-jrs button:active{transform:scale(.92)}
.ecran .dz-i .dz-jrs button.x{background:transparent;color:#B9AEB1;text-decoration:line-through}
.ecran .dz-i .dz-jrs button.auj{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--dz-a)}
.ecran .dz-i .dz-jrs button.on{background:var(--dz-a);color:#fff;text-decoration:none}
.ecran .dz-i .dz-hl,.ecran .dz-i .dz-hg{display:none}
.ecran .dz-i .dz-jh{display:flex;justify-content:space-between;gap:10px;margin-top:14px;padding:13px 16px;border-radius:16px;background:color-mix(in srgb,var(--dz-a) 8%,#fff);font:500 15px/1.35 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-jh span:first-child{flex:none;color:#7A6D70}
.ecran .dz-i .dz-jh span:last-child{min-width:0;text-align:right}
.ecran .dz-i .dz-adr{margin:8px 0 0;font:400 14px/1.45 Jost,system-ui,sans-serif;color:#7A6D70}
.ecran .dz-i .dz-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
/* 24/12 : « dz-un », plus « un » : la règle .un de pret.html (absolue, invisible) étalait ce bouton seul sur toute la partie, une cliente appelait sans le vouloir */
.ecran .dz-i .dz-btns.dz-un{grid-template-columns:1fr}
.ecran .dz-i .dz-btns a{display:block;padding:13px 0;border:1.5px solid var(--dz-a);border-radius:999px;text-align:center;text-decoration:none;font:600 15px/1.2 Jost,system-ui,sans-serif;color:var(--dz-a);
  -webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-i .dz-btns a:active{transform:scale(.97)}
.ecran .dz-i .dz-btns a.plein{background:var(--dz-a);color:#fff}
.ecran .dz-i .dz-sav{display:flex;align-items:center;gap:11px;padding:6px 0;font:500 15px/1.35 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-sav i{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;font:700 11px Jost,system-ui,sans-serif;font-style:normal;
  background:color-mix(in srgb,var(--dz-a) 12%,#fff);color:var(--dz-a)}
.ecran .dz-i .dz-cond{margin:8px 0 0;font:400 14px/1.5 Jost,system-ui,sans-serif;color:#7A6D70}
.ecran .dz-i .dz-savs+.dz-cond{margin-top:10px}
.ecran .dz-i .dz-savs:not(.tout) .dz-sav.autre{display:none!important}
.ecran .dz-i .dz-sav-v{display:block;min-height:44px;margin:4px 0 -6px;padding:8px 0;border:0;background:none;color:inherit;font:500 15px Jost,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .1s}
.ecran .dz-i .dz-sav-v:active{opacity:.55}.ecran .dz-i .dz-savs.tout+.dz-sav-v{display:none}
@media (prefers-reduced-motion:no-preference){.ecran .dz-i .dz-savs.tout .dz-sav.autre{animation:dzSav .26s cubic-bezier(.22,1,.36,1) both}@keyframes dzSav{from{opacity:0;transform:translateY(-6px)}}}
.ecran .dz-i .dz-av{display:flex;gap:11px;padding:5px 0;font:500 15px/1.45 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-av b{display:grid;place-items:center;flex:none;width:24px;height:24px;margin-top:1px;border-radius:50%;background:var(--dz-a);color:#fff;font:700 12.5px Jost,system-ui,sans-serif}
/* 17/12 (Marie : « le numéro dans Avant votre rendez-vous 1, 2, 3, il faut qu'il soit écrit en blanc ») : une autre règle du site le mettait en foncé */
.ecran .dz-i .dz-av b{color:#fff!important;-webkit-text-fill-color:#fff!important}
`;
  document.head.appendChild(css);

  /* 24/12 : « Bon à savoir » plié au-delà de 10 lignes (12 en tout : on montre tout) ; une fois ouvert, il le reste */
  const SAV_VUES = 10; let savTout = false;
  addEventListener("click", e => { const b = e.target.closest && e.target.closest(".dz-sav-v"); if (!b) return; e.preventDefault(); e.stopPropagation(); savTout = true; b.previousElementSibling.classList.add("tout"); }, true);

  /* ---------- la couleur et l'écriture du salon (celles d'ecrin-vivant.js s'il est là) ---------- */
  const couleurs = ecran => {
    const cs = getComputedStyle(ecran); let a = cs.getPropertyValue("--e-acc").trim();
    if (!a) { const plein = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return false; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number), al = v.length > 3 ? v[3] : 1;
        return al > .6 && (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255 < .8; };
      const c = [...ecran.querySelectorAll("[data-res]")].map(e => getComputedStyle(e).backgroundColor).concat([cs.getPropertyValue("--btn").trim()]).find(plein);
      a = c || "#B5475E"; }
    ecran.style.setProperty("--dz-a", a);
    /* 17/12 (Marie : « un gros bloc gris ») : les blocs doux (menu en couleur, cases des infos) ne mélangent pas une couleur foncée ou neutre au blanc
       (= du gris) : ils prennent alors la teinte du fond du site (rose, lilas…), sinon un nude chaud */
    try { const rgb = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return (v.length > 3 && v[3] < .5) ? null : v.slice(0, 3); };
      const sat = v => Math.max(...v) - Math.min(...v); let B = rgb(a), f = 1;
      /* 17/12 : une couleur FONCÉE peu vive (marine, chocolat : bouton qui suit la couleur choisie) mélangée au blanc donnait aussi du gris : teinte du fond */
      if (!B || sat(B) < 40 || Math.max(...B) < 110) { const fd = [ecran, document.body].map(e => rgb(getComputedStyle(e).backgroundColor)).find(v => v && sat(v) >= 22); if (fd) { B = fd; f = 3.5; } else { B = [201, 170, 156]; f = 1.5; }
        /* la barre de durée : la teinte du fond, plus soutenue (jamais grise) */
        ecran.style.setProperty("--dz-cb", `rgb(${(fd || [201, 170, 156]).map(c => Math.round(c * (fd ? .82 : .95))).join(",")})`); ecran.style.setProperty("--dz-cbo", "1"); }
      else { ecran.style.removeProperty("--dz-cb"); ecran.style.removeProperty("--dz-cbo"); }
      [9, 12, 16, 20].forEach(k => { const x = Math.min(1, k * f / 100); ecran.style.setProperty("--dz-c" + k, `rgb(${B.map(c => Math.round(c * x + 255 * (1 - x))).join(",")})`); });
      /* 20/12 (D351) : Les familles qui s'ouvrent : une bande pastel PAR famille (la teinte du site, puis ses voisines : rose → lilas → pêche),
         le titre dans la même teinte, foncée */
      const x = Math.min(1, 20 * f / 100), [h, sa, lu] = enHsl(B.map(c => c * x + 255 * (1 - x))), h0 = enHsl(B)[0];
      [0, 34, -30, 68].forEach((d, i) => ecran.style.setProperty("--dz-f" + i, `hsl(${Math.round((h + d + 360) % 360)},${Math.round(Math.max(sa, 38))}%,${Math.round(Math.min(Math.max(lu, 86), 91))}%)`));
      ecran.style.setProperty("--dz-fe", `hsl(${Math.round(h0)},${Math.round(Math.min(Math.max(enHsl(B)[1], 35), 58))}%,30%)`); } catch (e) {}
    let t = cs.getPropertyValue("--e-titre").trim(); if (!t) { const h1 = ecran.querySelector("h1"); if (h1) t = getComputedStyle(h1).fontFamily; }
    if (t) ecran.style.setProperty("--dz-t", t);
  };
  function enHsl(v) { const [r, g, b] = v.map(c => c / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l * 100];
    const s = d / (1 - Math.abs(2 * l - 1)), h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, s * 100, l * 100]; }
  const lang = ecran => (ecran._lang && M[ecran._lang]) ? ecran._lang : "fr";
  const txt = (ecran) => (typeof L !== "undefined" && L[lang(ecran)]) || {};
  const secDe = (DF, sel) => { const x = DF.querySelector(sel); return x ? x.closest(".sec") : null; };
  const titreDe = sec => sec && sec.querySelector(":scope>.ti,:scope>.ti3,:scope>.e-titre");

  /* =================== MES PRESTATIONS =================== */
  const prix = s => { const n = parseFloat(String(s || "").replace(/\s/g, "").replace(",", ".")); return isFinite(n) ? n : null; };
  const euros = n => (Number.isInteger(Math.round(n * 100) / 100) ? String(Math.round(n)) : (Math.round(n * 100) / 100).toFixed(2).replace(".", ",")) + " €";
  const des = (fam, m) => { const px = fam.items.map(it => prix(it.p)).filter(n => n != null && n > 0); return px.length ? `${m.des} ${euros(Math.min(...px))}` : ""; };
  const soin = (it, t) => {
    let at = "";
    try { if (typeof ligneTouchee === "function" && typeof BR !== "undefined" && BR && BR.prestations && BR.prestations[it.i] && window.LOGI_PRESTA) at = ligneTouchee(it); } catch (e) { at = ""; }
    return `<button type="button" class="dz-soin" data-res${at}><span class="dz-n">${esc(t[it.k])}</span>${it.d ? `<span class="dz-d">${esc(it.d)}</span>` : ""}`
      + (it.p ? `<span class="dz-px">${esc(it.p)}</span>` : `<span class="dz-px vide">${esc(t.tarif || "")}</span>`) + `</button>`;
  };
  const prestations = (ecran, DF, v) => {
    const ti = DF.querySelector('[data-s="presta"]'), sec = ti ? ti.closest(".sec") : secDe(DF, ".tir,.onglets,.pk,.pc,.rowf,.pcard,.seg");
    if (!sec || sec.dataset.dz === v) return; if (v === "photos" || !D.presta || !D.presta.length) return;
    const t = txt(ecran), m = M[lang(ecran)], titre = titreDe(sec);
    [...sec.children].forEach(c => { if (c !== titre && !c.matches(".tva,.manqueP")) c.remove(); });
    const h = v === "familles" ? familles(D.presta, t, m) : couleur(D.presta, t, m);
    const avant = sec.querySelector(":scope>.tva,:scope>.manqueP");
    if (avant) avant.insertAdjacentHTML("beforebegin", h); else sec.insertAdjacentHTML("beforeend", h);
    sec.dataset.dz = v; sec.classList.add("dz-sec");
    { const el = sec.querySelector(":scope > .dz-mc"); if (el) {
      encre(el, ".dz-mc-f h5,.dz-s b", "#2A2325"); encre(el, ".dz-s small", "#8A7D80"); encre(el, ".dz-s em", "#fff");
      const no = el.querySelector(".dz-mc-n"); if (no) { encre(el, ".dz-mc-n", getComputedStyle(titre || sec).color); no.style.opacity = ".75"; }
      if (!calme) { el.classList.add("dz-anim"); visible(DF, el, x => { if (x) el.classList.add("dz-vu"); }); setTimeout(() => el.classList.add("dz-vu"), 2500); } } }
    { const el = sec.querySelector(":scope > .dz-fa"); if (el) {
      encre(el, ".dz-fa-t span,.dz-fa-t small,.dz-fa-t b", "var(--dz-fe,#5A2A3A)"); encre(el, ".dz-s b", "#2A2325"); encre(el, ".dz-s em", "var(--dz-a)"); encre(el, ".dz-s small", "#8A7D80");
      const no = el.querySelector(".dz-mc-n"); if (no) { encre(el, ".dz-mc-n", getComputedStyle(titre || sec).color); no.style.opacity = ".75"; } } }
  };

  /* 17/12 (Marie : « Mes prestations, on va prendre le menu en couleur ») : un bloc à la couleur du salon par famille,
     un bouton blanc par soin (nom, durée, prix dans une pastille) ; toucher = la vraie réservation.
     Les options (French, Nail art…) ne sont pas une famille à part (« je veux pas qu'il y ait un option et ongle comme ça ») :
     une phrase dessous les cite, et la réservation les propose toute seule (« Une option avec ça ? »). */
  const estOpt = it => { try { return !!(window.LOGI_PRESTA && LOGI_PRESTA.estPlus && typeof BR !== "undefined" && BR && BR.prestations && BR.prestations[it.i] && LOGI_PRESTA.estPlus(BR.prestations[it.i])); } catch (e) { return false; } };
  const couleur = (P, t, m) => {
    let fam = P.map(f => ({ cat: f.cat, items: f.items.filter(it => !estOpt(it)) })).filter(f => f.items.length);
    let opt = [].concat(...P.map(f => f.items.filter(estOpt)));
    if (!fam.length) { fam = P; opt = []; }
    const teinte = [12, 20, 16];
    const lig = (it, j) => { let at = ""; try { if (typeof ligneTouchee === "function" && typeof BR !== "undefined" && BR && BR.prestations && BR.prestations[it.i] && window.LOGI_PRESTA) at = ligneTouchee(it); } catch (e) { at = ""; }
      return `<button type="button" class="dz-s" style="--j:${j}" data-res${at}><span class="dz-g"><b>${esc(t[it.k])}</b>${it.d ? `<small>${esc(it.d)}</small>` : ""}</span>`
        + (it.p ? `<em>${esc(it.p)}</em>` : `<small class="dz-vide">${esc(t.tarif || "")}</small>`) + `</button>`; };
    return `<div class="dz-p dz-mc">${fam.map((f, i) => `<div class="dz-mc-f" style="background:var(--dz-c${teinte[i % 3]},color-mix(in srgb,var(--dz-a) ${teinte[i % 3]}%,#fff))">`
      + (fam.length > 1 ? `<h5>${esc(t[f.cat] || "")}</h5>` : "") + f.items.map(lig).join("") + `</div>`).join("")}`
      + (opt.length ? `<p class="dz-mc-n">${esc(m.opt)} ${opt.map(it => `${esc(t[it.k])}${it.p ? ` (+${esc(String(it.p).replace(/\s*€.*/, ""))} €)` : ""}`).join(", ")}.</p>` : "") + `</div>`;
  };

  /* 20/12 (D351, Marie : « Les familles qui s'ouvrent ») : une bande pastel par famille, toutes fermées ; dedans, nom + prix (sans durée).
     Une seule famille = elle est ouverte (rien à toucher pour voir ses soins). Les options : la même phrase que le menu en couleur. */
  const PLUS = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.5v11M1.5 7h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const familles = (P, t, m) => {
    let fam = P.map(f => ({ cat: f.cat, items: f.items.filter(it => !estOpt(it)) })).filter(f => f.items.length);
    let opt = [].concat(...P.map(f => f.items.filter(estOpt)));
    if (!fam.length) { fam = P; opt = []; }
    const un = fam.length === 1;
    const lig = it => { let at = ""; try { if (typeof ligneTouchee === "function" && typeof BR !== "undefined" && BR && BR.prestations && BR.prestations[it.i] && window.LOGI_PRESTA) at = ligneTouchee(it); } catch (e) { at = ""; }
      return `<button type="button" class="dz-s" data-res${at}><b>${esc(t[it.k])}</b>` + (it.p ? `<em>${esc(it.p)}</em>` : `<small>${esc(t.tarif || "")}</small>`) + `</button>`; };
    return `<div class="dz-p dz-fa">${fam.map((f, i) => `<div class="dz-fa-f${un ? " ouvert" : ""}" style="--dz-fc:var(--dz-f${i % 4},var(--dz-c16,#F6E3E8))">`
      + `<button type="button" class="dz-fa-t" aria-expanded="${un}"><span>${esc(t[f.cat] || t.presta || "")}</span><small>${f.items.length} ${esc(f.items.length > 1 ? m.soins : m.soin)}</small><b>${PLUS}</b></button>`
      + `<div class="dz-fa-c"${un ? "" : " inert"}><div>${f.items.map(lig).join("")}</div></div></div>`).join("")}`
      + (opt.length ? `<p class="dz-mc-n">${esc(m.opt)} ${opt.map(it => `${esc(t[it.k])}${it.p ? ` (+${esc(String(it.p).replace(/\s*€.*/, ""))} €)` : ""}`).join(", ")}.</p>` : "") + `</div>`;
  };
  /* toucher une bande : elle s'ouvre, les autres se ferment ; retoucher = elle se ferme */
  addEventListener("click", e => { const b = e.target.closest && e.target.closest(".dz-fa-t"); if (!b) return;
    const f = b.closest(".dz-fa-f"), on = !f.classList.contains("ouvert");
    f.parentElement.querySelectorAll(":scope > .dz-fa-f").forEach(x => { const o = x === f && on; x.classList.toggle("ouvert", o);
      const t = x.querySelector(".dz-fa-t"), c = x.querySelector(".dz-fa-c"); if (t) t.setAttribute("aria-expanded", o); if (c) c.toggleAttribute("inert", !o); }); });

  /* =================== MES RÉALISATIONS =================== */
  const visible = (DF, el, f) => { if (!window.IntersectionObserver) return f(true); const io = new IntersectionObserver(es => es.forEach(x => f(x.isIntersecting)), { root: DF, threshold: .15 }); io.observe(el); };
  const realisations = (ecran, DF, v) => {
    const sec = [...DF.querySelectorAll(":scope>.sec")].find(s => s.querySelector(".car,.unepar,.rmos,.cen,.flc,.vth,.duo2,.dz-r"));
    if (!sec || sec.dataset.dz === v || v === "carrousel") return;
    /* les photos du site, et l'image d'origine de chacune (la toucher ouvre la vue en grand, comme aujourd'hui) */
    const orig = []; sec.querySelectorAll("img[data-i]").forEach(im => { const i = +im.dataset.i; if (!orig[i]) orig[i] = im; });
    let ph = orig.filter(Boolean);
    if (!ph.length) { const vus = new Set(); ph = [...sec.querySelectorAll("img")].filter(im => { const u = im.getAttribute("src"); if (!u || vus.has(u)) return false; vus.add(u); return true; }); }
    if (!ph.length) return;
    const t = txt(ecran), m = M[lang(ecran)], titre = titreDe(sec);
    [...sec.children].forEach(c => { if (c !== titre) c.remove(); });
    const src = im => esc(im.currentSrc || im.getAttribute("src") || "");
    /* la vue en grand du site (pret.html : ecran._ouvreG), avec les photos de ce design pour glisser de l'une à l'autre */
    const grand = k => { const mes = sec._dzImgs || [...sec.querySelectorAll(".dz-r img")];
      if (typeof ecran._ouvreG === "function") return ecran._ouvreG(k, mes);
      const im = ph[k]; if (im && typeof im.onclick === "function") im.onclick(); };
    const enGrand = () => !!ecran.querySelector(".grand.on");
    if (v === "mur") {
      /* chaque rangée = assez de photos pour couvrir l'écran (même sur ordinateur), écrite 2 fois pour boucler sans saut */
      const n = ph.length, tour = Math.max(n, Math.ceil(12 / n) * n), dec = Math.floor(n / 2);
      const rang = d0 => { const l = []; for (let j = 0; j < tour; j++) l.push((j + d0) % n); return l.concat(l); };
      const bt = k => `<button type="button" data-k="${k}" aria-label="${m.photo} ${k + 1}"><img src="${src(ph[k])}" alt="" loading="lazy"></button>`;
      sec.insertAdjacentHTML("beforeend", `<div class="dz-r dz-mur"><div>${rang(0).map(bt).join("")}</div><div>${rang(dec).map(bt).join("")}</div></div>`
        + (t.toucher ? `<p class="dz-astuce">${esc(t.toucher)}</p>` : ""));
      const mur = sec.querySelector(".dz-mur");
      sec._dzImgs = ph.map((x, k) => mur.querySelector(`button[data-k="${k}"] img`));
      mur.addEventListener("click", e => { const b = e.target.closest("button[data-k]"); if (b) grand(+b.dataset.k); });
      /* hors de l'écran : le mur s'arrête (batterie) */
      visible(DF, mur, v => mur.classList.toggle("dz-pause", !v));
    } else if (v === "stories") {
      sec.insertAdjacentHTML("beforeend", `<div class="dz-r dz-st">${ph.map((im, k) => `<img src="${src(im)}" alt="" ${k ? 'loading="lazy"' : ""}>`).join("")}`
        + `<div class="dz-ombre"></div><div class="dz-traits">${ph.map(() => "<i><b></b></i>").join("")}</div>`
        + `<button type="button" class="dz-zone g" aria-label="‹"></button><button type="button" class="dz-zone d" aria-label="›"></button>`
        + `<button type="button" class="dz-veux" data-res>${esc(m.veux)}</button></div>`);
      const st = sec.querySelector(".dz-st"), im = [...st.querySelectorAll(":scope>img")], T = [...st.querySelectorAll(".dz-traits i")], n = im.length; let i = 0, tient = null;
      const montre = k => { i = (k + n) % n; im.forEach((x, j) => x.classList.toggle("on", j === i)); T.forEach((x, j) => { x.className = j < i ? "fait" : ""; });
        if (calme) { T[i].className = "fait"; return; } void T[i].offsetWidth; T[i].className = "cours"; };
      st.querySelector(".dz-traits").addEventListener("animationend", () => montre(i + 1));
      const g = st.querySelector(".dz-zone.g"), d = st.querySelector(".dz-zone.d");
      g.addEventListener("click", () => montre(i - 1)); d.addEventListener("click", () => montre(i + 1));
      /* garder le doigt = pause (et on ne change pas de photo en le levant) */
      [g, d].forEach(z => {
        z.addEventListener("pointerdown", () => { clearTimeout(tient); tient = setTimeout(() => { st.classList.add("dz-pause"); z.dataset.garde = "1"; }, 200); });
        ["pointerup", "pointercancel", "pointerleave"].forEach(ev => z.addEventListener(ev, () => { clearTimeout(tient); if (!z.dataset.garde) return; if (ev !== "pointerup") delete z.dataset.garde;
          if (!st.dataset.cache) st.classList.remove("dz-pause"); }));
        z.addEventListener("click", e => { if (z.dataset.garde) { delete z.dataset.garde; e.stopImmediatePropagation(); } }, true);
      });
      /* hors de l'écran ou photo en grand : les traits s'arrêtent */
      visible(DF, st, v => { st.dataset.cache = v ? "" : "1"; if (!v) st.classList.add("dz-pause"); else st.classList.remove("dz-pause"); });
      montre(0);
    }
    sec.dataset.dz = v; sec.classList.add("dz-sec");
  };

  /* =================== INFOS PRATIQUES (D266, tous les sites) =================== */
  const etat = (t, m) => {
    const H = D.horaires || [], j = typeof auj === "number" ? auj : (new Date().getDay() + 6) % 7, h = H[j], now = new Date(), hn = now.getHours() + now.getMinutes() / 60;
    const hh = x => (t.hh ? t.hh(x) : x + "h");
    let proch = ""; for (let k = 1; k <= 7; k++) { const x = (j + k) % 7; if (H[x]) { proch = `${k === 1 ? m.dem : (m.bas ? t.jours[x].toLowerCase() : t.jours[x])} ${m.a} ${hh(H[x][0])}`; break; } }
    if (!h) return { ok: 0, b: m.fAuj, s: proch ? `${m.reouv} ${proch}` : "" };
    const pl = h.length > 2 && h[2] != null ? [[h[0], h[2]], [h[3], h[1]]] : [[h[0], h[1]]];
    const dans = pl.find(p => hn >= p[0] && hn < p[1]); if (dans) return { ok: 1, b: m.ouv, s: `${m.jusq} ${hh(dans[1])}` };
    const ensuite = pl.find(p => hn < p[0]); if (ensuite) return { ok: 0, b: `${m.ouvre} ${hh(ensuite[0])}`, s: `${m.auj} · ${t.h ? t.h(...h) : ""}` };
    return { ok: 0, b: m.fPour, s: proch ? `${m.reouv} ${proch}` : "" };
  };
  /* 20/12 (D355, Marie : « les trois sont trop similaires » ; « garde le 2 et 3 ») : 2 looks nouveaux pour la bulle Horaires.
     « La liste » (data-d3h="couleurs") : 7 lignes jour / heures sur la teinte douce. « En grand » (data-d3h="blocs") : une grosse phrase qui suit l'heure
     (etat()) + une phrase pour la semaine, sur la couleur foncée du salon. Les deux sont posés dans la bulle et montrés par le CSS (changer de look = instantané). */
  const HG = {
    fr: { jusq: h => `Jusqu’à ${h} aujourd’hui`, fer: "Fermé", tous: "Tous les jours", du: (a, b) => `Du ${a} au ${b}`, de: (x, y) => `de ${x} à ${y}`, et: "et", dp: " : ", bas: 1 },
    en: { jusq: h => `Until ${h} today`, fer: "Closed", tous: "Every day", du: (a, b) => `${a} to ${b}`, de: (x, y) => `from ${x} to ${y}`, et: "and", dp: ": ", bas: 0 },
    it: { jusq: h => `Fino alle ${h} oggi`, fer: "Chiuso", tous: "Tutti i giorni", du: (a, b) => `Dal ${a} al ${b}`, de: (x, y) => `dalle ${x} alle ${y}`, et: "e", dp: ": ", bas: 1 },
    es: { jusq: h => `Hasta las ${h} hoy`, fer: "Cerrado", tous: "Todos los días", du: (a, b) => `De ${a} a ${b}`, de: (x, y) => `de ${x} a ${y}`, et: "y", dp: ": ", bas: 1 },
    de: { jusq: h => `Heute bis ${h}`, fer: "Geschlossen", tous: "Täglich", du: (a, b) => `${a} bis ${b}`, de: (x, y) => `von ${x} bis ${y}`, et: "und", dp: ": ", bas: 0 } };
  const listeH = t => { const H = D.horaires || [], j = typeof auj === "number" ? auj : (new Date().getDay() + 6) % 7, fe = t.ferme || "Fermé", jr = t.jours || [];
    const hs = h => !h ? `<span>${esc(fe)}</span>` : (h.length > 2 && h[2] != null && t.h
      ? `<span>${esc(t.h(h[0], h[2]))}</span><span>${esc(t.h(h[3], h[1]))}</span>` : `<span>${esc(t.h ? t.h(h[0], h[1]) : "")}</span>`);
    return `<div class="dz-hl">${jr.map((x, i) => `<div class="dz-hl-j${H[i] ? "" : " x"}${i === j ? " auj" : ""}"><span>${esc(x)}</span><div>${hs(H[i])}</div></div>`).join("")}</div>`; };
  const grandH = (t, m, e, g) => { const H = D.horaires || [], jr = t.jours || [], j = typeof auj === "number" ? auj : (new Date().getDay() + 6) % 7, h = H[j], hn = new Date().getHours() + new Date().getMinutes() / 60;
    const hh = x => (t.hh ? t.hh(x) : x + "h"), bas = s => g.bas ? String(s).toLowerCase() : String(s);
    /* la grosse phrase : ouverte → « Jusqu'à 19h aujourd'hui » (fin de la plage en cours) ; sinon celle d'etat() (« Ouvre à 9h », « Fermé aujourd'hui ») */
    let gros = e.b, fin = null; if (e.ok && h) { const pl = h.length > 2 && h[2] != null ? [[h[0], h[2]], [h[3], h[1]]] : [[h[0], h[1]]], p = pl.find(p => hn >= p[0] && hn < p[1]); if (p) fin = p[1]; }
    if (e.ok && fin != null) gros = g.jusq(hh(fin));
    const sous = !e.ok && !/^\D*\d/.test(e.b) && e.s ? e.s : "";   /* fermé pour la journée : « Réouverture demain à 9h » dessous */
    /* la semaine en une phrase : les jours ouverts + les heures les plus fréquentes, les autres jours entre parenthèses */
    const cle = x => JSON.stringify(x), ouv = H.map((x, i) => x ? i : -1).filter(i => i >= 0 && i < 7);
    let phr = "";
    if (ouv.length) {
      const n = {}; ouv.forEach(i => { n[cle(H[i])] = (n[cle(H[i])] || 0) + 1; }); const k0 = Object.keys(n).sort((a, b) => n[b] - n[a])[0], h0 = JSON.parse(k0);
      const suite = ouv.every((x, k) => !k || x === ouv[k - 1] + 1);
      const liste = a => a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} ${g.et} ${a[a.length - 1]}`;
      const jours = ouv.length === 7 ? g.tous : ouv.length === 1 ? jr[ouv[0]] : suite && ouv.length > 2 ? g.du(bas(jr[ouv[0]]), bas(jr[ouv[ouv.length - 1]])) : liste(ouv.map((i, k) => k ? bas(jr[i]) : jr[i]));
      const heures = h0.length > 2 && h0[2] != null ? `${g.de(hh(h0[0]), hh(h0[2]))} ${g.et} ${g.de(hh(h0[3]), hh(h0[1]))}` : g.de(hh(h0[0]), hh(h0[1]));
      const autres = ouv.filter(i => cle(H[i]) !== k0).map(i => `${bas(jr[i])}${g.dp}${t.h ? t.h(...H[i]) : ""}`);
      phr = `${jours}, ${heures}${autres.length ? ` (${autres.join(", ")})` : ""}.`;
    }
    return `<div class="dz-hg"><div class="dz-hg-e${e.ok ? " ok" : ""}"><i></i>${esc(e.ok ? m.ouv : g.fer)}</div><p class="dz-hg-g">${esc(gros)}</p>`
      + (sous ? `<p class="dz-hg-s">${esc(sous)}</p>` : "") + (phr ? `<p class="dz-hg-p">${esc(phr)}</p>` : "") + `</div>`; };
  /* La semaine : 7 ronds, on touche un jour (pareil dans les 3 looks ; « Le tableau » abandonné le 16/12 : « trop de choses ») */
  const semaine = t => { const H = D.horaires || [], j = typeof auj === "number" ? auj : (new Date().getDay() + 6) % 7, fe = t.ferme || "Fermé";
    const hs = i => H[i] ? (t.h ? t.h(...H[i]) : "") : fe, jr = t.jours || [];
    return `<div class="dz-sem"><div class="dz-jrs">${jr.map((x, i) => `<button type="button" class="${H[i] ? "" : "x"}${i === j ? " auj on" : ""}" data-j="${i}" aria-label="${esc(x)}" aria-pressed="${i === j}">${esc(String(x).charAt(0).toUpperCase())}</button>`).join("")}</div>`
      + `<div class="dz-jh" aria-live="polite"><span>${esc(jr[j] || "")}</span><span>${esc(hs(j))}</span></div></div>`; };
  addEventListener("click", e => { const b = e.target.closest && e.target.closest(".dz-jrs button[data-j]"); if (!b) return;
    const sem = b.closest(".dz-sem"), i = +b.dataset.j, ec = b.closest(".ecran"), t = txt(ec), H = D.horaires || [];
    sem.querySelectorAll(".dz-jrs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    const sp = sem.querySelectorAll(".dz-jh span"); sp[0].textContent = (t.jours || [])[i] || ""; sp[1].textContent = H[i] ? (t.h ? t.h(...H[i]) : "") : (t.ferme || "Fermé"); });
  const symbole = s => { const x = s.toLowerCase();
    return /parking|park|stationnement/.test(x) ? "P" : /paiement|espèce|carte|pay|cash|chèque/.test(x) ? "€" : /toilette|toilet|wc/.test(x) ? "WC" : /fauteuil|accessible|wheelchair/.test(x) ? FAUT : COCHE; };
  const court = s => { const mm = String(s).match(/^([^:]+):\s*(.+)$/); const r = mm ? mm[2].trim() : String(s).trim(); return r.charAt(0).toUpperCase() + r.slice(1); };
  const infos = (ecran, DF) => {
    const hT = DF.querySelector('[data-s="horaires"]'), hor = hT ? hT.closest(".sec") : secDe(DF, ".infos,.hp,.planfond");
    if (!hor || hor.dataset.dz === "infos") return;
    const sav = [...DF.querySelectorAll(":scope>.sec")].find(s => s !== hor && s.querySelector(".puce,.tuiles,.ronds,.tags,.flot"));
    const avs = secDe(DF, "ul.avant");
    const t = txt(ecran), m = M[lang(ecran)];
    /* Horaires */
    const e = etat(t, m), tel = String(D.tel || "").replace(/[^\d+]/g, "");
    const btns = [!D.cache && D.gps && typeof itin === "string" ? `<a href="${esc(itin)}" target="_blank" rel="noopener">${esc(t.itin || "Itinéraire")}</a>` : "",
      tel ? `<a class="plein" href="tel:${esc(tel)}">${esc(t.appeler || "Appeler")}</a>` : ""].filter(Boolean);
    const salonVu = [...DF.querySelectorAll(":scope>.sec")].some(s => s.querySelector(".cadre,.cadre2,.sal-tx,.sal-dg,.sal-rd,.salc2"));
    const adr = D.cache ? `<p class="dz-adr">${esc(m.cache)}</p>` : (!salonVu && D.rue ? `<p class="dz-adr">${esc(D.rue)}, ${esc(D.cp || "")}</p>` : "");
    const b1 = `<div class="dz-carte dz-c-h"><h4>${esc(m.hor)}</h4><div class="dz-etat${e.ok ? " ok" : ""}"><i></i><div>${esc(e.b)}${e.s ? `<small>${esc(e.s)}</small>` : ""}</div></div>`
      + semaine(t) + listeH(t) + grandH(t, m, e, HG[lang(ecran)] || HG.fr) + adr
      + (btns.length ? `<div class="dz-btns${btns.length === 1 ? " dz-un" : ""}">${btns.join("")}</div>` : "") + `</div>`;
    /* Bon à savoir : une info par ligne, les conditions (acompte, retard, annulation) en gris dessous */
    let l = []; try { l = typeof savoirListe === "function" ? savoirListe(t) : []; } catch (x) { l = []; }
    let regle = ""; try { regle = typeof regleLigne === "function" ? regleLigne(t) : ""; } catch (x) { regle = ""; }
    const lignes = l.map(x => x[0]).filter(x => x && x !== regle);
    if (Array.isArray(D.savoirPlus)) D.savoirPlus.forEach(x => { if (x && !lignes.includes(x)) lignes.push(x); });
    const pli = lignes.length > SAV_VUES + 2;   /* 24/12 (Marie : « si elle a beaucoup de trucs à écrire, comment on fait ? ») : elle écrit tout ce qu'elle veut ; la page montre 10 lignes, puis « Voir les X autres » */
    const b2 = (lignes.length || regle) ? `<div class="dz-carte dz-c-s"><h4>${esc(m.sav)}</h4>${lignes.length ? `<div class="dz-savs${savTout ? " tout" : ""}">${lignes.map((x, k) => { const s = symbole(x); return `<div class="dz-sav${pli && k >= SAV_VUES ? " autre" : ""}"><i>${s}</i><span>${court(x)}</span></div>`; }).join("")}</div>` + (pli ? `<button type="button" class="dz-sav-v">${esc(m.autres(lignes.length - SAV_VUES))}</button>` : "") : ""}`
      + (regle ? `<p class="dz-cond">${regle.charAt(0).toUpperCase() + regle.slice(1)}.</p>` : "") + `</div>` : "";
    /* Avant votre rendez-vous : les conseils numérotés (rien si la pro l'a caché) */
    const av = (typeof BR !== "undefined" && BR && Array.isArray(BR.avantRdv)) ? BR.avantRdv : (typeof AVANT_RDV !== "undefined" ? AVANT_RDV : []);
    /* 20/12 : « Le petit mot » est signé du nom du salon (ex. « — Dilerna ») */
    const sig = (() => { const n = String((typeof BR !== "undefined" && BR && BR.nom) || (typeof D !== "undefined" && D && D.nom) || "").trim(); if (!n) return "";
      /* un nom tout en majuscules (« DILERNA ») s'écrit à la main comme un nom : « Dilerna » */
      return n === n.toUpperCase() ? n.toLowerCase().replace(/(^|[\s'’-])(\p{L})/gu, (m, a, l) => a + l.toUpperCase()) : n.charAt(0).toUpperCase() + n.slice(1); })();
    const b3 = av.length ? `<div class="dz-carte dz-c-a"><h4>${esc(m.av)}</h4><div class="dz-avs">${av.map((x, k) => `<div class="dz-av"><b>${k + 1}</b><span>${esc(x)}</span></div>`).join("")}</div>${sig ? `<span class="dz-sig">— ${esc(sig)}</span>` : ""}</div>` : "";
    /* le titre : « Avant de venir » / « Infos pratiques » (on garde l'élément du titre : le menu du site s'en sert) */
    const ti = titreDe(hor);
    if (ti) { const tt = ti.querySelector(".e-tt");
      if (tt || ti.classList.contains("e-titre")) ti.innerHTML = `${m.sur ? `<small>${m.sur}</small>` : ""}<span class="e-tt">${m.tit}</span>`;
      else { const n = [...ti.childNodes].reverse().find(x => x.nodeType === 3 && x.textContent.trim()); if (n) n.textContent = m.tit0; else ti.textContent = m.tit0; } }
    [...hor.children].forEach(c => { if (c !== ti && !c.matches(".dz-garde")) c.remove(); });
    hor.insertAdjacentHTML("beforeend", `<div class="dz-i">${b1}${b2}${b3}</div>`);
    hor.dataset.dz = "infos"; hor.classList.add("dz-sec");
    [sav, avs].forEach(s => { if (s && s !== hor) s.remove(); });
  };

  /* =================== tout poser =================== */
  const pose = ecran => {
    if (!ecran) return; const DF = ecran.querySelector(":scope>.defile") || ecran.querySelector(".defile"); if (!DF || !DF.querySelector(".sec")) return;
    couleurs(ecran); const c = choix();
    try { prestations(ecran, DF, c.p); } catch (e) { console.warn("designs prestations", e); }
    try { realisations(ecran, DF, c.r); } catch (e) { console.warn("designs réalisations", e); }
    try { infos(ecran, DF); } catch (e) { console.warn("designs infos", e); }
    try { const I = DF.querySelector(".dz-i"); if (I) { const bg = getComputedStyle(I.closest(".sec")).backgroundColor, m = bg.match(/[\d.]+/g) || [], k = /^color\(/.test(bg) ? 255 : 1, v = m.slice(0, 3).map(x => x * k), al = m.length > 3 ? +m[3] : 1;
      I.classList.toggle("dz-bloc", !(al > .1) || (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255 > .93); } } catch (e) {}
  };
  /* =================== 15/12 nuit (Marie : « on peut le faire pour tout […] on lui en proposera 3 à chaque fois ») ===================
     3 looks pour 6 autres parties, comme Mes prestations : BR.designs.carte | avis | visite | horaires | acces | insta.
     Le 1er look = le site d'aujourd'hui (rien de choisi = inchangé). On ne refabrique rien : un attribut sur <html> + des règles CSS.
     Essai sans rien enregistrer : ?d3=avis:liste,insta:grille (pages d'essai). Maquette : tel/perso-retour-1512 (Marie : « Oui, les 3 »). */
  const TROIS = { carte: ["carte", "sans", "cadre"], avis: ["defile", "pile", "eventail"], visite: ["cartes", "frise", "nus"],
    horaires: ["bulles", "couleurs", "blocs"], acces: ["cartes", "carres", "sans"], insta: ["defile", "grille", "profil"] };
  const CSS3 = `
html[data-d3-carte="sans"]:not(#d3) .hent .he-txt{background:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html[data-d3-carte="cadre"]:not(#d3) .hent .he-txt{background:#fff!important;border-radius:6px!important;box-shadow:inset 0 0 0 1px currentColor,inset 0 0 0 6px #fff,inset 0 0 0 7px currentColor,0 14px 34px rgba(0,0,0,.10)!important}
html[data-d3-avis="liste"]:not(#d3) .e-avis .al{flex-direction:column!important;overflow:visible!important;gap:12px!important;padding:6px 0 8px!important}
html[data-d3-avis="liste"]:not(#d3) .e-avis .al-i{width:auto!important;min-width:0!important;max-width:none!important;flex:none!important}
html[data-d3-avis="une"]:not(#d3) .e-avis .al{overflow:visible!important;padding:6px 0 8px!important}
html[data-d3-avis="une"]:not(#d3) .e-avis .al-i{flex:1 1 auto!important;width:auto!important;min-width:0!important;max-width:560px!important;margin:0 auto!important;padding:28px 24px!important;font-size:1.08em!important}
html[data-d3-avis="une"]:not(#d3) .e-avis .al-i:not(:first-child){display:none!important}
html[data-d3-visite="frise"]:not(#d3) ol.visite{flex-direction:row!important;gap:8px!important;align-items:stretch!important}
html[data-d3-visite="frise"]:not(#d3) ol.visite li{flex:1 1 0!important;min-width:0!important;flex-direction:column!important;align-items:center!important;text-align:center!important;padding:14px 6px!important;font-size:12px!important;line-height:1.4!important;gap:8px!important;margin:0!important;width:auto!important;max-width:none!important}
html[data-d3-visite="frise"]:not(#d3) ol.visite li b{width:38px!important;height:38px!important}
html[data-d3-visite="nus"]:not(#d3) ol.visite{gap:0!important}
html[data-d3-visite="nus"]:not(#d3) ol.visite li{background:transparent!important;border-radius:0!important;padding:16px 0!important;box-shadow:none!important;margin:0!important;border-bottom:1px solid rgba(0,0,0,.13)!important}
html[data-d3-visite="nus"]:not(#d3) ol.visite li:last-child{border-bottom:0!important}
html[data-d3-visite="nus"]:not(#d3) ol.visite li b{background:transparent!important;box-shadow:none!important;color:inherit!important;font-size:30px!important;width:auto!important;min-width:46px!important}
/* 17/12 (Marie : « Le défilé, on enlève » ; « je veux 3 carrés différents » → « Les couleurs ») : 3 carrés de couleurs différentes, plus courts :
   Horaires dans la teinte douce du site, Bon à savoir en blanc (2 colonnes), Avant votre rendez-vous dans la couleur foncée du salon, texte blanc */
html:not(#d3) .dz-i:has(> .dz-carte[data-d3h="couleurs"]){gap:10px!important}
html:not(#d3) .dz-i.dz-bloc:has(> .dz-carte[data-d3h="couleurs"]){padding:0!important;background:none!important}
html:not(#d3) .dz-i .dz-carte[data-d3h="couleurs"]{box-shadow:none!important;border-radius:24px!important;padding:16px 16px 14px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"]{background:var(--dz-c20,color-mix(in srgb,var(--dz-a) 14%,#fff))!important}
html:not(#d3) .dz-i .dz-c-s[data-d3h="couleurs"]{background:#fff!important;box-shadow:0 12px 26px -20px rgba(0,0,0,.5)!important}
/* 20/12 (Marie : « le 2e style d'Avant votre rendez-vous, à changer », « trop similaires à la première ») : « Le petit mot » à la place du bloc foncé :
   une feuille lignée un peu penchée, tenue par un bout de scotch à la couleur du salon, écrite à la main (Kalam, hébergée chez nous), signée du nom du salon */
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"]{position:relative;overflow:visible!important;transform:rotate(-1.6deg);border-radius:6px!important;padding:30px 20px 18px!important;margin-top:8px;
  background:#fffdf7 repeating-linear-gradient(transparent 0 33px,color-mix(in srgb,var(--dz-a) 18%,transparent) 33px 34px)!important;background-position:0 70px!important;
  box-shadow:0 16px 28px -18px rgba(0,0,0,.45),0 1px 0 rgba(0,0,0,.04)!important}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"]::before{content:"";position:absolute;left:50%;top:-12px;width:96px;height:26px;transform:translateX(-50%) rotate(3deg);background:color-mix(in srgb,var(--dz-a) 35%,transparent);opacity:.85;border-radius:2px}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] h4{font-family:Kalam,cursive!important;font-weight:700!important;font-size:24px!important;line-height:34px!important;text-transform:none!important;letter-spacing:0!important;color:var(--dz-a)!important;-webkit-text-fill-color:var(--dz-a)!important;margin:0 0 6px!important}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av{padding:0!important;gap:8px!important;align-items:baseline!important}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av span,html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av b{font-family:Kalam,cursive!important;font-size:17px!important;line-height:34px!important;color:#2f2a2b!important;-webkit-text-fill-color:#2f2a2b!important}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av b{display:block!important;flex:none!important;white-space:nowrap!important;width:auto!important;height:auto!important;background:none!important;border-radius:0!important;font-weight:700!important;color:var(--dz-a)!important;-webkit-text-fill-color:var(--dz-a)!important}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av b{min-width:1.15em}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-av b::after{content:"."}
@media (max-width:360px){html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] h4{font-size:19px!important;white-space:nowrap}html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"]{padding:30px 16px 16px!important}}
html:not(#d3) .dz-i .dz-c-a .dz-sig{display:none}
html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"] .dz-sig{display:block;text-align:right;font:700 20px/34px Kalam,cursive;color:var(--dz-a)!important;-webkit-text-fill-color:var(--dz-a)!important;margin-top:2px}
@media (prefers-reduced-motion:reduce){html:not(#d3) .dz-i .dz-carte.dz-c-a[data-d3h="couleurs"]{transform:none}}
html:not(#d3) .dz-i .dz-carte[data-d3h="couleurs"] h4{margin:0 0 8px!important;font-size:19px!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-sem{margin-top:8px!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-jrs button{max-width:34px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-jrs button:not(.on):not(.x){background:#fff!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-jh{margin-top:10px!important;padding:10px 14px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-jh{background:#fff!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-adr{margin-top:6px!important;font-size:13px!important;line-height:1.4!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-btns{margin-top:10px!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-btns a{padding:11px 0!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-savs{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-sav{padding:3px 0;font-size:13.5px;line-height:1.3;gap:8px}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-sav i{width:26px;height:26px}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-cond{margin-top:8px!important;font-size:12.5px!important;line-height:1.45!important}
html:not(#d3) .dz-i [data-d3h="couleurs"] .dz-av{padding:3px 0;font-size:14px;line-height:1.4}
/* 17/12 (Marie : « ça fait pas plusieurs blocs, ça fait genre un gros bloc gris » ; « Info pratique, on va prendre les blocs à cases ») :
   « Les blocs » remplace « Les lignes » : 3 blocs blancs bien séparés ; Bon à savoir en petites cases ; Avant votre rendez-vous = des cartes numérotées qu'on fait glisser */
html:not(#d3) .dz-i:has(> .dz-carte[data-d3h="blocs"]){gap:14px!important}
html:not(#d3) .dz-i.dz-bloc:has(> .dz-carte[data-d3h="blocs"]){padding:0!important;background:none!important}
html:not(#d3) .dz-i .dz-carte[data-d3h="blocs"]{background:#fff!important;border-radius:26px!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5)!important;padding:20px 18px 18px!important;overflow:hidden}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-savs{display:grid;grid-template-columns:1fr 1fr;gap:8px}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-savs .dz-sav{flex-direction:column;align-items:flex-start;gap:8px;padding:14px 12px;border-radius:16px;background:var(--dz-c12,color-mix(in srgb,var(--dz-a) 9%,#fff));font-size:14px;line-height:1.35}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-savs .dz-sav:last-child:nth-child(odd){grid-column:1/-1}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-savs .dz-sav i{background:#fff!important}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-avs{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -18px;padding:2px 18px 4px;scroll-padding:0 18px;scrollbar-width:none;overscroll-behavior-x:contain}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-avs::-webkit-scrollbar{display:none}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-avs .dz-av{flex:0 0 72%;flex-direction:column;gap:6px;scroll-snap-align:start;padding:16px 14px;border-radius:18px;background:var(--dz-c12,color-mix(in srgb,var(--dz-a) 9%,#fff));font-size:14px}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-avs .dz-av:only-child{flex-basis:100%}
html:not(#d3) .dz-i [data-d3h="blocs"] .dz-avs .dz-av b{display:block;text-align:left;width:auto;height:auto;margin:0;border-radius:0;background:none!important;color:var(--dz-a)!important;font:400 30px/1 var(--dz-t,"Playfair Display",serif)}
html[data-d3-acces="carres"]:not(#d3) dl.acces{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important}
html[data-d3-acces="carres"]:not(#d3) dl.acces .ac{display:block!important;padding:16px!important;min-height:96px}
html[data-d3-acces="carres"]:not(#d3) dl.acces .ac:last-child:nth-child(odd){grid-column:1/-1}
html[data-d3-acces="sans"]:not(#d3) dl.acces{gap:0!important}
html[data-d3-acces="sans"]:not(#d3) dl.acces .ac{background:transparent!important;box-shadow:none!important;margin:0!important;border-radius:0!important;padding:15px 0!important;border-bottom:1px solid rgba(0,0,0,.14)!important}
html[data-d3-acces="sans"]:not(#d3) dl.acces .ac:last-child{border-bottom:0!important}
html[data-d3-insta="grille"]:not(#d3) .ig-rang,html[data-d3-insta="une"]:not(#d3) .ig-rang{overflow:visible!important;height:auto!important;-webkit-mask:none!important;mask:none!important}
html[data-d3-insta="grille"]:not(#d3) .ig-piste{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:6px!important;width:auto!important;max-width:560px;margin:0 auto;animation:none!important;transform:none!important}
html[data-d3-insta="grille"]:not(#d3) .ig-piste img{width:100%!important;height:auto!important;aspect-ratio:1!important;object-fit:cover!important;margin:0!important}
html[data-d3-insta="grille"]:not(#d3) .ig-piste img:nth-child(n+7){display:none!important}
html[data-d3-insta="une"]:not(#d3) .ig-piste{display:block!important;width:auto!important;max-width:420px;margin:0 auto;animation:none!important;transform:none!important}
html[data-d3-insta="une"]:not(#d3) .ig-piste img{width:100%!important;height:auto!important;aspect-ratio:4/5!important;object-fit:cover!important;border-radius:24px!important;margin:0!important}
html[data-d3-insta="une"]:not(#d3) .ig-piste img:not(:first-child){display:none!important}
/* 16/12 nuit (Marie) : avis « La pile » (c'est la cliente qui fait glisser) et « Le ruban » ; Instagram « Le post » avec le bouton Suivre.
   Fabriqués avec les vraies données (D.avis, D.insta, les photos du site) : pareils dans les 3 styles. */
html[data-d3-avis="pile"]:not(#d3) .e-avis>.al,html[data-d3-avis="pile"]:not(#d3) .e-avis>.ava,
html[data-d3-avis="eventail"]:not(#d3) .e-avis>.al,html[data-d3-avis="eventail"]:not(#d3) .e-avis>.ava{display:none!important}
html:not(#d3) .ecran .dz-av3{margin:14px 0 18px}
html:not(#d3) .ecran .dz-av3 .dz-c{box-sizing:border-box;background:var(--dz-avc,#fff)!important;border-radius:24px;box-shadow:0 16px 30px -18px rgba(0,0,0,.55);font:400 15.5px/1.5 Jost,system-ui,sans-serif;text-align:left}
html:not(#d3) .ecran .dz-av3 .dz-c,html:not(#d3) .ecran .dz-av3 .dz-c *{color:var(--dz-avt,#2A2325)!important}
html:not(#d3) .ecran .dz-av3 .dz-c .dz-et{color:var(--dz-ave,#E8A93B)!important;letter-spacing:2px;font-size:13px}
html:not(#d3) .ecran .dz-av3 .dz-c small{display:block;margin-top:8px;font:500 13px/1.3 Jost,system-ui,sans-serif;color:var(--dz-avs,#8A7D80)!important}
/* 20/12 (D350, Marie : « pour l'avis Google, c'est bon ») : « La couleur » des cartes d'avis (BR.designs.avis_c) ; rien de choisi = comme avant.
   Le défilé (les cartes du site) prend aussi la couleur ; sur une couleur foncée, le texte en blanc et les étoiles en or clair. */
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis :is(.al-i,.un-carte,.ava .un){background:var(--dz-avc)!important;border:0!important;box-shadow:0 2px 4px rgba(40,22,20,.05),0 16px 30px -16px rgba(40,22,20,.3)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis .ava .un{box-shadow:none!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran:not(.ecrin):not(.s3c) .e-avis .al-i{padding:16px!important;border-radius:20px!important;margin-bottom:10px}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis :is(.al-i,.un-carte) :is(p,b,div,span:not(.et)){color:var(--dz-avt)!important;-webkit-text-fill-color:var(--dz-avt)!important;opacity:1!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis :is(.al-i,.un-carte) small{color:var(--dz-avs)!important;-webkit-text-fill-color:var(--dz-avs)!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis :is(.al-i,.un-carte) .et{color:var(--dz-ave)!important;-webkit-text-fill-color:var(--dz-ave)!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis .al-i .al-r{background:var(--dz-avr)!important;border-color:transparent!important;color:var(--dz-avt)!important;-webkit-text-fill-color:var(--dz-avt)!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis .un-carte .barre{background:var(--dz-avr)!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis .un-carte .barre i{background:var(--dz-avt)!important}
html[data-avis-c]:not(#d3):not(#a):not(#b):not(#c) .ecran .e-avis .al-i::before{color:var(--dz-avt)!important}
html:not(#d3) .ecran .dz-av3 .dz-c p{margin:8px 0 0;display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
html:not(#d3) .ecran .dz-pile{position:relative;height:210px;margin:0 8px;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
html:not(#d3) .ecran .dz-pile .dz-c{position:absolute;inset:0;display:flex;flex-direction:column;padding:22px 22px 18px;cursor:grab;will-change:transform;
  transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .35s}
html:not(#d3) .ecran .dz-pile .dz-c p{-webkit-line-clamp:5}
html:not(#d3) .ecran .dz-pile .dz-c small{margin-top:auto;padding-top:8px}
html:not(#d3) .ecran .dz-pile .dz-c[data-r="0"]{z-index:4}
html:not(#d3) .ecran .dz-pile .dz-c[data-r="1"]{z-index:3;transform:translateY(10px) scale(.95) rotate(-3deg)}
html:not(#d3) .ecran .dz-pile .dz-c[data-r="2"]{z-index:2;transform:translateY(20px) scale(.9) rotate(3deg)}
html:not(#d3) .ecran .dz-pile .dz-c[data-r="3"]{z-index:1;transform:translateY(20px) scale(.9) rotate(3deg);opacity:0}
html:not(#d3) .ecran .dz-pile .dz-c.dz-tire{transition:none;cursor:grabbing}
html:not(#d3) .ecran .dz-pts{display:flex;justify-content:center;gap:2px;margin-top:26px}
html:not(#d3) .ecran .dz-pts button{width:26px;height:26px;margin:0;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}
html:not(#d3) .ecran .dz-pts button i{display:block;width:7px;height:7px;border-radius:4px;background:currentColor;opacity:.3;transition:width .3s,opacity .3s}
html:not(#d3) .ecran .dz-pts button.on i{width:20px;opacity:1}
/* 17/12 (Marie : « on va prendre l'éventail ») : 3 cartes ouvertes en éventail ; toucher une carte de côté la fait passer devant,
   glisser celle de devant fait tourner l'éventail (elle suit le doigt) ; les points en dessous aussi. Rien ne bouge tout seul. */
html:not(#d3) .ecran .dz-ev{position:relative;height:230px;margin:0 -20px;overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
html:not(#d3) .ecran .dz-ev .dz-c{position:absolute;left:50%;top:14px;bottom:14px;width:min(72%,340px);display:flex;flex-direction:column;padding:20px 18px 16px;cursor:pointer;will-change:transform;
  -webkit-tap-highlight-color:transparent;transition:transform .55s cubic-bezier(.3,1.25,.5,1),opacity .3s}
html:not(#d3) .ecran .dz-ev .dz-c p{-webkit-line-clamp:5}
html:not(#d3) .ecran .dz-ev .dz-c small{margin-top:auto;padding-top:8px}
html:not(#d3) .ecran .dz-ev .dz-c[data-p="0"]{z-index:3;transform:translateX(-50%);cursor:grab}
html:not(#d3) .ecran .dz-ev .dz-c[data-p="d"]{z-index:2;transform:translateX(-16%) rotate(9deg) scale(.88)}
html:not(#d3) .ecran .dz-ev .dz-c[data-p="g"]{z-index:2;transform:translateX(-84%) rotate(-9deg) scale(.88)}
html:not(#d3) .ecran .dz-ev .dz-c[data-p="x"]{z-index:1;transform:translateX(-50%) scale(.8);opacity:0;pointer-events:none}
html:not(#d3) .ecran .dz-ev .dz-c.dz-tire{transition:none;cursor:grabbing}
html:not(#d3) .ecran .dz-ev+.dz-pts{margin-top:10px}
/* 17/12 (Marie : « le profil ») : Instagram « Le profil » remplace « Le post » : comme le haut de sa page Instagram (photo dans le rond, nom, métier · ville, bouton bleu Suivre) + 6 photos */
html[data-d3-insta="profil"]:not(#d3) .e-insta>:not(.e-titre):not(.dz-prof):not(.exemple){display:none!important}
html:not(#d3) .ecran .dz-prof{max-width:420px;margin:14px auto 0;padding:16px;border-radius:26px;background:#fff!important;box-shadow:0 14px 30px -22px rgba(0,0,0,.5);text-align:left}
html:not(#d3) .ecran .dz-prof a{display:block;text-decoration:none;-webkit-tap-highlight-color:transparent}
html:not(#d3) .ecran .dz-prof .dz-pf-t{display:flex;align-items:center;gap:12px;margin-bottom:14px}
html:not(#d3) .ecran .dz-prof .dz-pf-av{flex:none;width:58px;height:58px;border-radius:50%;padding:3px;box-sizing:border-box;background:linear-gradient(45deg,#F9CE34,#EE2A7B,#6228D7)}
html:not(#d3) .ecran .dz-prof .dz-pf-av img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;border:3px solid #fff;box-sizing:border-box}
html:not(#d3) .ecran .dz-prof .dz-pf-n{flex:1;min-width:0}
html:not(#d3) .ecran .dz-prof .dz-pf-n b{display:block;font:600 15px/1.25 Jost,system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html:not(#d3) .ecran .dz-prof .dz-pf-n small{display:block;margin-top:2px;font:400 12.5px/1.3 Jost,system-ui,sans-serif}
html:not(#d3) .ecran .dz-prof .dz-pf-sv{flex:none;padding:9px 16px;border-radius:10px;background:#0095F6!important;font:600 13.5px/1.2 Jost,system-ui,sans-serif;transition:transform .12s ease-out}
html:not(#d3) .ecran .dz-prof .dz-pf-t:active .dz-pf-sv{transform:scale(.95)}
@media (max-width:360px){html:not(#d3) .ecran .dz-prof{padding:14px}html:not(#d3) .ecran .dz-prof .dz-pf-t{gap:10px}html:not(#d3) .ecran .dz-prof .dz-pf-av{width:48px;height:48px}html:not(#d3) .ecran .dz-prof .dz-pf-sv{padding:8px 12px}}
html:not(#d3) .ecran .dz-prof .dz-pf-g{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;border-radius:14px;overflow:hidden}
html:not(#d3) .ecran .dz-prof .dz-pf-g img{display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#eee}
html:not(#d3) .ecran .dz-prof.dz-anim .dz-pf-g img{opacity:0;transform:scale(.92)}
html:not(#d3) .ecran .dz-prof.dz-anim.dz-vu .dz-pf-g img{opacity:1;transform:none;transition:opacity .45s ease-out calc(var(--j) * 70ms),transform .6s cubic-bezier(.2,.8,.2,1) calc(var(--j) * 70ms)}
/* 20/12 (D355) : bulle Horaires « La liste » (couleurs) et « En grand » (blocs) ; « Les bulles » ne change pas */
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-sem,html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-etat,
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-sem,html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-etat{display:none!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"]{padding:18px 18px 16px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] h4{margin:0 0 6px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-hl{display:block}
html:not(#d3) .dz-i .dz-hl-j{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:7px 0;border-bottom:1px solid color-mix(in srgb,var(--dz-a) 16%,transparent);font:500 15px/1.3 Jost,system-ui,sans-serif;color:#2A2325}
html:not(#d3) .dz-i .dz-hl-j:last-child{border-bottom:0}
html:not(#d3) .dz-i .dz-hl-j>span{flex:none}
html:not(#d3) .dz-i .dz-hl-j>div{min-width:0;display:flex;flex-direction:column;align-items:flex-end;text-align:right;font-variant-numeric:tabular-nums}
html:not(#d3) .dz-i .dz-hl-j.x{color:#A8979B}
html:not(#d3) .dz-i .dz-hl-j.auj{color:var(--dz-a);font-weight:700}
html:not(#d3) .dz-i .dz-c-h[data-d3h="couleurs"] .dz-btns a:not(.plein){background:#fff!important;border-color:#fff!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"]{background:color-mix(in srgb,var(--dz-a) 82%,#000)!important;color:#fff!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] h4{color:#fff!important;-webkit-text-fill-color:#fff!important;opacity:.8;margin:0 0 12px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-hg{display:block;color:#fff}
html:not(#d3) .dz-i .dz-hg-e{display:flex;align-items:center;gap:9px;font:600 15px/1.3 Jost,system-ui,sans-serif}
html:not(#d3) .dz-i .dz-hg-e i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.55);flex:none}
html:not(#d3) .dz-i .dz-hg-e.ok i{background:#3FD18A;box-shadow:0 0 0 4px rgba(63,209,138,.25)}
html:not(#d3) .dz-i .dz-hg-g{margin:10px 0 8px;font:400 36px/1.08 var(--dz-t,"Playfair Display",serif);color:#fff;-webkit-text-fill-color:#fff;overflow-wrap:break-word}
html:not(#d3) .dz-i .dz-hg-s{margin:0 0 8px;font:500 15px/1.4 Jost,system-ui,sans-serif;opacity:.9}
html:not(#d3) .dz-i .dz-hg-p{margin:0;font:500 15px/1.45 Jost,system-ui,sans-serif;opacity:.85}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-adr{color:rgba(255,255,255,.8)!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-btns{margin-top:16px!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-btns a{border-color:#fff!important;color:#fff!important;-webkit-text-fill-color:#fff!important;background:transparent!important}
html:not(#d3) .dz-i .dz-c-h[data-d3h="blocs"] .dz-btns a.plein{background:#fff!important;color:color-mix(in srgb,var(--dz-a) 82%,#000)!important;-webkit-text-fill-color:color-mix(in srgb,var(--dz-a) 82%,#000)!important}
@media (max-width:340px){html:not(#d3) .dz-i .dz-hg-g{font-size:31px}}
@media (prefers-reduced-motion:reduce){html:not(#d3) .ecran .dz-pile .dz-c,html:not(#d3) .ecran .dz-ev .dz-c{transition:opacity .2s}}`;
  /* 16/12 nuit : « La liste » et « Un seul avis », « Une grande » (Instagram) remplacés : un ancien choix enregistré prend le nouveau */
  const ALIAS = { avis: { liste: "eventail", une: "pile", ruban: "eventail" }, insta: { une: "profil", post: "profil" }, horaires: { lignes: "blocs", defile: "couleurs" } }, al = (p, v) => (ALIAS[p] && ALIAS[p][v]) || v;
  const trois = () => {
    const d = (typeof BR !== "undefined" && BR && BR.designs && typeof BR.designs === "object") ? BR.designs : {}, essai = {};
    String(q.get("d3") || "").split(",").forEach(x => { const [k, v] = x.split(":"); if (k && v) essai[k] = v; });
    if (!document.getElementById("d3css")) { const st = document.createElement("style"); st.id = "d3css"; st.textContent = CSS3; (document.head || document.documentElement).appendChild(st); }
    const H = document.documentElement;
    for (const p of Object.keys(TROIS)) { const v = TROIS[p].includes(al(p, essai[p])) ? al(p, essai[p]) : TROIS[p].includes(al(p, d[p])) ? al(p, d[p]) : TROIS[p][0], k = "data-d3-" + p;
      if (v !== TROIS[p][0]) { if (H.getAttribute(k) !== v) H.setAttribute(k, v); } else if (H.hasAttribute(k)) H.removeAttribute(k); }
    /* 19/12 soir (Marie : « quand elle clique sur Horaires, il n'y a que Horaires qui change ») : chaque bulle d'Infos pratiques a SON look
       (BR.designs.horaires_h | horaires_s | horaires_a), sinon celui de la partie (BR.designs.horaires) */
    const vH = H.getAttribute("data-d3-horaires") || TROIS.horaires[0], okH = x => TROIS.horaires.includes(al("horaires", x)) ? al("horaires", x) : "";
    document.querySelectorAll(".dz-i > .dz-carte").forEach(c => { const q = c.classList.contains("dz-c-h") ? "h" : c.classList.contains("dz-c-s") ? "s" : "a";
      const v = okH(essai["horaires_" + q]) || okH(d["horaires_" + q]) || vH; if (c.getAttribute("data-d3h") !== v) c.setAttribute("data-d3h", v); });
    try { avisCouleur(okC(essai.avis_c) != null ? okC(essai.avis_c) : okC(d.avis_c) || ""); } catch (x) { console.warn("designs avis couleur", x); }
    try { avis3(); } catch (x) { console.warn("designs avis", x); }
    try { post(); } catch (x) { console.warn("designs insta", x); }
  };
  /* ---------- 20/12 (D350) : la couleur des cartes d'avis : "" = d'origine (blanc) ; une couleur foncée = texte blanc, étoiles or clair ---------- */
  const okC = x => { const h = String(x == null ? "" : x).trim().replace(/^#?/, "#").toLowerCase(); return /^#[0-9a-f]{6}$/.test(h) ? h : x === "" || x === "blanc" ? "" : null; };
  const lumC = h => { const v = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255; };
  const avisCouleur = h => { const H = document.documentElement;
    if (!h || h === "#ffffff") { if (H.hasAttribute("data-avis-c")) { H.removeAttribute("data-avis-c"); ["--dz-avc", "--dz-avt", "--dz-avs", "--dz-ave", "--dz-avr"].forEach(k => H.style.removeProperty(k)); } return; }
    const fonce = lumC(h) < .55;
    H.style.setProperty("--dz-avc", h); H.style.setProperty("--dz-avt", fonce ? "#fff" : "#2A2325"); H.style.setProperty("--dz-avs", fonce ? "rgba(255,255,255,.72)" : "rgba(42,35,37,.6)");
    H.style.setProperty("--dz-ave", fonce ? "#F5C66B" : "#E8A93B"); H.style.setProperty("--dz-avr", fonce ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.6)");
    H.setAttribute("data-avis-c", fonce ? "fonce" : "clair"); };
  /* les 10 couleurs proposées dans Personnaliser : le blanc d'origine, 5 pastels (ceux de son site d'abord), puis 4 foncées (celles de son site d'abord) */
  const avisCouleurs = () => { const e = document.querySelector(".ecran"), hx = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return /^#[0-9a-f]{6}$/i.test(c || "") ? c.toLowerCase() : "";
      const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); if (v.length > 3 && v[3] < .5) return ""; return "#" + v.slice(0, 3).map(x => Math.round(x).toString(16).padStart(2, "0")).join(""); };
    const vu = (l, h, k) => l.some(x => { const a = [1, 3, 5].map(i => parseInt(x.substr(i, 2), 16)), b = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < k; });
    const P = [], F = [], mets = (L, h, n) => { if (h && /^#[0-9a-f]{6}$/.test(h) && L.length < n && !vu(L, h, n === 5 ? 30 : 36)) L.push(h); };
    let site = []; try { site = (window.LGN_CADEAU && LGN_CADEAU.palette()) || []; } catch (x) {}
    if (e) { const cs = getComputedStyle(e), tmp = document.createElement("i"); e.appendChild(tmp);
      const lit = v => { tmp.style.color = ""; tmp.style.color = v; return hx(getComputedStyle(tmp).color); };
      ["--dz-f0", "--dz-f1", "--dz-c20", "--dz-f2"].forEach(k => mets(P, lit(cs.getPropertyValue(k).trim()), 5));
      [cs.getPropertyValue("--dz-a").trim(), cs.getPropertyValue("--dz-fe").trim()].forEach(v => { const h = lit(v); if (h && lumC(h) < .55) mets(F, h, 4); });
      tmp.remove(); }
    site.forEach(h => { if (lumC(h) > .78) mets(P, h, 5); else if (lumC(h) < .55) mets(F, h, 4); });
    /* toujours 10 : des pastels et des foncées d'ongles en réserve (une couleur trop proche d'une autre ne compte pas) */
    ["#f6c9d6", "#e7d9f5", "#fbd9c4", "#d6ece3", "#d9e4fb", "#fbf0c2", "#e3f1c8", "#f3ece4"].forEach(h => mets(P, h, 5));
    ["#c2577a", "#7a2e48", "#1c2b4b", "#2a2325", "#3d5a3a", "#5a3a2e", "#4b2c6b"].forEach(h => mets(F, h, 4));
    return [""].concat(P.slice(0, 5), F.slice(0, 4)); };
  /* ---------- Avis : La pile (la cliente fait glisser la carte du dessus, comme une photo) et L'éventail ---------- */
  const ET = "★★★★★";
  const carteAvis = (a, r) => `<div class="dz-c"${r != null ? ` data-r="${r}"` : ""}><span class="dz-et" aria-hidden="true">${ET}</span><p>« ${esc(a.t)} »</p><small>${esc(a.n || "")}</small></div>`;
  const avis3 = () => { const v = document.documentElement.getAttribute("data-d3-avis") || "defile", A = (D.avis || []).filter(a => a && a.t).slice(0, 8);
    document.querySelectorAll(".defile > .sec.e-avis").forEach(sec => { let el = sec.querySelector(":scope > .dz-av3");
      if (v === "defile" || !A.length) { if (el) el.remove(); return; }
      if (el && el.dataset.v === v) return; if (el) el.remove();
      let h;
      if (v === "pile") h = `<div class="dz-av3" data-v="pile"><div class="dz-pile">${A.map((a, j) => carteAvis(a, Math.min(3, j))).join("")}</div>`
        + (A.length > 1 ? `<div class="dz-pts">${A.map((a, j) => `<button type="button" class="${j ? "" : "on"}" data-k="${j}" aria-label="${j + 1} / ${A.length}"><i></i></button>`).join("")}</div>` : "") + `</div>`;
      else { const E = A.slice(0, 6); h = `<div class="dz-av3" data-v="eventail"><div class="dz-ev">${E.map(a => carteAvis(a)).join("")}</div>`
        + (E.length > 1 ? `<div class="dz-pts">${E.map((a, j) => `<button type="button" class="${j ? "" : "on"}" data-k="${j}" aria-label="${j + 1} / ${E.length}"><i></i></button>`).join("")}</div>` : "") + `</div>`; }
      const bt = sec.querySelector(":scope > a.bouton"); if (bt) bt.insertAdjacentHTML("beforebegin", h); else sec.insertAdjacentHTML("beforeend", h);
      el = sec.querySelector(":scope > .dz-av3");
      const tc = getComputedStyle(sec.querySelector(":scope > .e-titre") || sec).color; el.querySelectorAll(".dz-pts i").forEach(i => i.style.setProperty("background", tc, "important"));
      encre(el, ".dz-c p", "var(--dz-avt,#2A2325)"); encre(el, ".dz-c small", "var(--dz-avs,#8A7D80)"); encre(el, ".dz-c .dz-et", "var(--dz-ave,#E8A93B)");
      if (v === "pile") pile(el); else eventail(el); }); };
  const pile = el => { const Z = el.querySelector(".dz-pile"), C = [...Z.children], B = [...el.querySelectorAll(".dz-pts button")], n = C.length; let h = 0;
    /* la pile a la hauteur de l'avis le plus long (pas de grand vide sous un avis court) */
    const haut = () => { const m = Math.max(...C.map(c => [...c.children].reduce((t, e) => t + e.offsetHeight, 0))); if (m > 0) Z.style.height = Math.max(150, m + 56) + "px"; };
    haut(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(haut);
    const place = () => { C.forEach((c, j) => { c.dataset.r = Math.min(3, (j - h + n) % n); c.setAttribute("aria-hidden", j !== h); }); B.forEach((b, j) => b.classList.toggle("on", j === h)); };
    place(); if (n < 2) return;
    /* la carte partie revient derrière sans traverser la pile */
    const range = c => { c.classList.add("dz-tire"); c.style.transform = ""; c.style.opacity = ""; void c.offsetWidth; c.classList.remove("dz-tire"); };
    const suivante = (s, c) => { c.style.transform = `translateX(${s * Z.clientWidth * 1.4}px) rotate(${s * 24}deg)`; c.style.opacity = "0";
      h = (h + 1) % n; C.forEach((x, j) => { if (x !== c) x.dataset.r = Math.min(3, (j - h + n) % n); }); B.forEach((b, j) => b.classList.toggle("on", j === h));
      setTimeout(() => { c.dataset.r = Math.min(3, (C.indexOf(c) - h + n) % n); c.setAttribute("aria-hidden", "true"); C[h].setAttribute("aria-hidden", "false"); range(c); }, 380); };
    B.forEach((b, j) => b.addEventListener("click", () => { h = j; C.forEach(c => { c.style.transform = ""; c.style.opacity = ""; }); place(); }));
    /* le geste : la carte suit le doigt ; lâchée loin ou lancée vite, elle s'envole ; sinon elle revient en ressort. Glisser vers le haut ou le bas = la page défile. */
    let g = null;
    Z.addEventListener("pointerdown", e => { const c = C[h]; if (!c.contains(e.target) || (e.pointerType === "mouse" && e.button !== 0)) return;
      g = { c, x0: e.clientX, y0: e.clientY, dx: 0, v: 0, lx: e.clientX, lt: e.timeStamp, sens: null, id: e.pointerId }; });
    Z.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return; const mx = e.clientX - g.x0, my = e.clientY - g.y0;
      if (!g.sens) { if (Math.abs(mx) < 6 && Math.abs(my) < 6) return; g.sens = Math.abs(mx) > Math.abs(my) ? "x" : "y";
        if (g.sens === "y") { g = null; return; } g.c.classList.add("dz-tire"); try { Z.setPointerCapture(e.pointerId); } catch (x) {} }
      const dt = e.timeStamp - g.lt; if (dt > 0) g.v = g.v * .4 + ((e.clientX - g.lx) / dt) * .6; g.lx = e.clientX; g.lt = e.timeStamp;
      g.dx = mx; g.c.style.transform = `translateX(${mx}px) rotate(${mx / 16}deg)`; e.preventDefault(); });
    const fin = e => { if (!g || (e && e.pointerId !== g.id)) return; const k = g; g = null; if (k.sens !== "x") return; k.c.classList.remove("dz-tire");
      if (e && e.type === "pointerup" && e.timeStamp - k.lt > 80) k.v = 0;
      if (Math.abs(k.dx) > Z.clientWidth * .3 || Math.abs(k.v) > .45) suivante(Math.sign(k.v || k.dx) || 1, k.c); else k.c.style.transform = ""; };
    Z.addEventListener("pointerup", fin); Z.addEventListener("pointercancel", fin);
    Z.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") suivante(e.key === "ArrowRight" ? 1 : -1, C[h]); }); Z.tabIndex = 0; };
  const eventail = el => { const Z = el.querySelector(".dz-ev"), C = [...Z.children], B = [...el.querySelectorAll(".dz-pts button")], n = C.length; let h = 0;
    /* l'éventail a la hauteur de l'avis le plus long (mesuré carte par carte, texte entier, jamais coupé) */
    const haut = () => { const m = Math.max(...C.map(c => { c.style.bottom = "auto"; const v = c.offsetHeight; c.style.bottom = ""; return v; })); if (m > 0) Z.style.height = Math.max(170, m + 28) + "px"; };
    haut(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(haut); addEventListener("resize", haut);
    const place = () => { C.forEach((c, j) => { const r = (j - h + n) % n; c.dataset.p = r === 0 ? "0" : r === 1 ? "d" : (r === n - 1 && n > 2) ? "g" : "x"; c.style.transform = "";
      c.setAttribute("aria-hidden", r !== 0); }); B.forEach((b, j) => b.classList.toggle("on", j === h)); };
    place(); if (n < 2) return;
    const va = k => { h = (k + n) % n; place(); };
    C.forEach((c, j) => c.addEventListener("click", () => { if (c.dataset.p === "d") va(h + 1); else if (c.dataset.p === "g") va(h - 1); }));
    B.forEach((b, j) => b.addEventListener("click", () => va(j)));
    /* le geste : la carte de devant suit le doigt ; lâchée loin ou lancée vite, la voisine passe devant ; glisser vers le haut ou le bas = la page défile */
    let g = null;
    Z.addEventListener("pointerdown", e => { const c = C[h]; if (!c.contains(e.target) || (e.pointerType === "mouse" && e.button !== 0)) return;
      g = { c, x0: e.clientX, y0: e.clientY, dx: 0, v: 0, lx: e.clientX, lt: e.timeStamp, sens: null, id: e.pointerId }; });
    Z.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return; const mx = e.clientX - g.x0, my = e.clientY - g.y0;
      if (!g.sens) { if (Math.abs(mx) < 6 && Math.abs(my) < 6) return; g.sens = Math.abs(mx) > Math.abs(my) ? "x" : "y";
        if (g.sens === "y") { g = null; return; } g.c.classList.add("dz-tire"); try { Z.setPointerCapture(e.pointerId); } catch (x) {} }
      const dt = e.timeStamp - g.lt; if (dt > 0) g.v = g.v * .4 + ((e.clientX - g.lx) / dt) * .6; g.lx = e.clientX; g.lt = e.timeStamp;
      g.dx = mx; g.c.style.transform = `translateX(calc(-50% + ${mx}px)) rotate(${mx / 20}deg)`; e.preventDefault(); });
    const fin = e => { if (!g || (e && e.pointerId !== g.id)) return; const k = g; g = null; if (k.sens !== "x") return; k.c.classList.remove("dz-tire");
      if (e && e.type === "pointerup" && e.timeStamp - k.lt > 80) k.v = 0;
      if (Math.abs(k.dx) > 50 || Math.abs(k.v) > .4) va(h + ((k.v || k.dx) < 0 ? 1 : -1)); else k.c.style.transform = ""; };
    Z.addEventListener("pointerup", fin); Z.addEventListener("pointercancel", fin);
    Z.addEventListener("keydown", e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") va(h + (e.key === "ArrowRight" ? 1 : -1)); }); Z.tabIndex = 0; };
  /* ---------- Instagram : Le profil (17/12) : le haut de sa page Instagram + 6 photos ; tout touche = son Instagram ---------- */
  const post = () => { const v = document.documentElement.getAttribute("data-d3-insta");
    document.querySelectorAll(".defile > .sec.e-insta").forEach(sec => { let el = sec.querySelector(":scope > .dz-prof");
      if (v !== "profil" || !D.insta) { if (el) el.remove(); return; } if (el) return;
      const ecran = sec.closest(".ecran"), DF = sec.closest(".defile"), vus = new Set();
      let ph = [...sec.querySelectorAll("img"), ...DF.querySelectorAll("img[data-i]"), ...DF.querySelectorAll(".sec img")].map(i => i.currentSrc || i.getAttribute("src"))
        .filter(u => u && !/charm|\.svg/i.test(u) && !vus.has(u) && vus.add(u));
      if (!ph.length) return;
      const g = ph.length >= 7 ? ph.slice(1, 7) : ph.length >= 6 ? ph.slice(0, 6) : ph.length >= 3 ? ph.slice(0, 3) : ph;
      const nom = String(D.insta).replace(/^@/, ""), lien = D.instaEx ? "" : "https://instagram.com/" + encodeURIComponent(nom), t = txt(ecran), m = M[lang(ecran)];
      const A = (cls, html, lab) => lien ? `<a class="${cls}" href="${esc(lien)}" target="_blank" rel="noopener"${lab ? ` aria-label="${esc(lab)}"` : ""}>${html}</a>` : `<div class="${cls}">${html}</div>`;
      const h = `<div class="dz-prof">${A("dz-pf-t", `<span class="dz-pf-av"><img src="${esc(ph[0])}" alt=""></span><span class="dz-pf-n"><b>${esc(nom)}</b><small>${esc(m.pro)}${D.ville ? " · " + esc(D.ville) : ""}</small></span>`
        + `<span class="dz-pf-sv">${esc(t.suivre || "Suivre")}</span>`)}`
        + A("dz-pf-g", g.map((u, k) => `<img src="${esc(u)}" alt="" style="--j:${k}" ${k > 2 ? 'loading="lazy"' : ""}>`).join(""), "Instagram " + D.insta) + `</div>`;
      const ti = sec.querySelector(":scope > .e-titre"); if (ti) ti.insertAdjacentHTML("afterend", h); else sec.insertAdjacentHTML("afterbegin", h);
      el = sec.querySelector(":scope > .dz-prof"); encre(el, ".dz-pf-n b", "#262626"); encre(el, ".dz-pf-n small", "#737373"); encre(el, ".dz-pf-sv", "#fff");
      if (calme) return;
      el.classList.add("dz-anim"); visible(DF, el, x => { if (x) el.classList.add("dz-vu"); }); setTimeout(() => el.classList.add("dz-vu"), 2500); }); };
  const pose0 = pose;
  /* 17/12 : teinte = recalcule seulement les couleurs (Personnaliser, quand elle change la couleur du bouton) */
  window.LGN_DESIGNS = { pose: e => { pose0(e); try { trois(); } catch (x) { console.warn("designs trois", x); } }, choix, PRESTA, REAL, TROIS, trois, alias: al, teinte: couleurs, avisCouleurs };
  const lance = e => { const P = window.LGN_DESIGNS.pose; P(e); [60, 760, 1500].forEach(t => setTimeout(() => P(e), t)); };
  const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); try { lance(ecran); } catch (err) { console.warn(err); } return r; };
  document.querySelectorAll(".ecran").forEach(e => { if (e.querySelector(".defile .sec")) lance(e); });
})();
