/* 12/12 (Produit, D264 · D265 · D266 · D271) : le site des salons, des parties AU CHOIX DE LA PRO.
   Réglage rangé avec le site (sites.donnees, la même boîte que le reste) :
     BR.designs = { presta: "photos" | "cases" | "lignes", real: "carrousel" | "polaroids" | "stories" }
   Rien de choisi (les sites d'avant) = « photos » et « carrousel » = le site d'aujourd'hui, inchangé.
   Pour essayer sans rien enregistrer : ?dp=cases|lignes  ?dr=polaroids|stories (pages d'essai seulement).
   · « Mes prestations » : Les cases (D264 B : familles en cases, la fenêtre monte du bas) ou Les lignes (D264 C : un panneau blanc, une ligne par famille).
   · « Mes réalisations » : Les polaroïds (D265) ou Les stories (D271).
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
  const PRESTA = ["photos", "cases", "lignes"], REAL = ["carrousel", "polaroids", "stories"];
  const choix = () => { const d = (typeof BR !== "undefined" && BR && BR.designs && typeof BR.designs === "object") ? BR.designs : {};
    const p = PRESTA.includes(q.get("dp")) ? q.get("dp") : PRESTA.includes(d.presta) ? d.presta : "photos";
    const r = REAL.includes(q.get("dr")) ? q.get("dr") : REAL.includes(d.real) ? d.real : "carrousel";
    return { p, r }; };
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const COCHE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const FAUT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="4" r="1.6" fill="currentColor"/><path d="M11 7v6h6l2 5"/><path d="M8.5 10.5a5.5 5.5 0 1 0 7 7"/></svg>';

  /* les mots, dans les 5 langues du site */
  const M = {
    fr: { des: "dès", veux: "♡ Je veux ces ongles", sur: "Avant de venir", tit: "Infos <em>pratiques</em>", tit0: "Infos pratiques", hor: "Horaires", sav: "Bon à savoir", av: "Avant votre rendez-vous",
      fAuj: "Fermé aujourd’hui", ouv: "Ouvert", jusq: "Jusqu’à", ouvre: "Ouvre à", auj: "Aujourd’hui", fPour: "Fermé pour aujourd’hui", reouv: "Réouverture", dem: "demain", a: "à", bas: 1,
      cache: "Le salon est dans ce quartier. L’adresse exacte vous est donnée dès votre réservation.", fermer: "Fermer", photo: "Photo" },
    en: { des: "from", veux: "♡ Book this look", sur: "", tit: "Practical <em>info</em>", tit0: "Practical info", hor: "Opening hours", sav: "Good to know", av: "Before your appointment",
      fAuj: "Closed today", ouv: "Open", jusq: "Until", ouvre: "Opens at", auj: "Today", fPour: "Closed for today", reouv: "Reopens", dem: "tomorrow", a: "at", bas: 0,
      cache: "The salon is in this area. You get the exact address as soon as you book.", fermer: "Close", photo: "Photo" },
    it: { des: "da", veux: "♡ Voglio queste unghie", sur: "", tit: "Info <em>pratiche</em>", tit0: "Info pratiche", hor: "Orari", sav: "Buono a sapersi", av: "Prima dell’appuntamento",
      fAuj: "Chiuso oggi", ouv: "Aperto", jusq: "Fino alle", ouvre: "Apre alle", auj: "Oggi", fPour: "Chiuso per oggi", reouv: "Riapre", dem: "domani", a: "alle", bas: 1,
      cache: "Il salone è in questa zona. L’indirizzo esatto ti viene dato appena prenoti.", fermer: "Chiudi", photo: "Foto" },
    es: { des: "desde", veux: "♡ Quiero estas uñas", sur: "", tit: "Información <em>práctica</em>", tit0: "Información práctica", hor: "Horario", sav: "Bueno saber", av: "Antes de tu cita",
      fAuj: "Cerrado hoy", ouv: "Abierto", jusq: "Hasta las", ouvre: "Abre a las", auj: "Hoy", fPour: "Cerrado por hoy", reouv: "Reabre", dem: "mañana", a: "a las", bas: 1,
      cache: "El salón está en esta zona. Te damos la dirección exacta al reservar.", fermer: "Cerrar", photo: "Foto" },
    de: { des: "ab", veux: "♡ Diese Nägel will ich", sur: "", tit: "Praktische <em>Infos</em>", tit0: "Praktische Infos", hor: "Öffnungszeiten", sav: "Gut zu wissen", av: "Vor deinem Termin",
      fAuj: "Heute geschlossen", ouv: "Geöffnet", jusq: "Bis", ouvre: "Öffnet um", auj: "Heute", fPour: "Für heute geschlossen", reouv: "Wieder geöffnet", dem: "morgen", a: "um", bas: 0,
      cache: "Das Studio liegt in dieser Gegend. Die genaue Adresse bekommst du bei der Buchung.", fermer: "Schließen", photo: "Foto" }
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

/* ===== Mes prestations · Les cases (D264 B) ===== */
.ecran .dz-cases{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.ecran .dz-case{display:block;margin:0;min-width:0;padding:16px 16px 15px;border:0;border-radius:18px;background:#fff;box-shadow:0 12px 26px -20px rgba(60,20,30,.5);
  font:inherit;color:#2A2325;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .14s cubic-bezier(.32,.72,0,1)}
.ecran .dz-case:active{transform:scale(.96)}
.ecran .dz-case:last-child:nth-child(odd){grid-column:1 / -1}
.ecran .dz-case b{display:block;font:600 16.5px/1.25 Jost,system-ui,sans-serif;overflow-wrap:anywhere}
.ecran .dz-case small{display:block;margin-top:3px;font:600 14px/1.3 Jost,system-ui,sans-serif;color:var(--dz-a)}
.ecran>.dz-voile{position:absolute;inset:0;z-index:96;background:rgba(20,10,14,.38);opacity:0;pointer-events:none;transition:opacity .3s}
.ecran>.dz-feuille{position:absolute;left:0;right:0;bottom:0;z-index:97;box-sizing:border-box;max-height:74%;overflow:auto;overscroll-behavior:contain;
  padding:10px 22px calc(26px + env(safe-area-inset-bottom,0px));background:#fff;border-radius:26px 26px 0 0;box-shadow:0 -10px 40px rgba(0,0,0,.18);
  transform:translateY(105%);transition:transform .42s cubic-bezier(.32,.72,0,1);visibility:hidden}
.ecran.dz-on>.dz-voile{opacity:1;pointer-events:auto}
.ecran.dz-on>.dz-feuille{transform:none;visibility:visible}
.ecran>.dz-feuille.dz-tire{transition:none}
.ecran>.dz-feuille .dz-poi{display:block;width:40px;height:5px;border-radius:3px;background:#DDD5D7;margin:0 auto 14px}
.ecran>.dz-feuille h3{margin:0 0 6px;font:400 25px/1.15 var(--dz-t,"Playfair Display",serif);color:var(--dz-a)}
@media (prefers-reduced-motion:reduce){.ecran>.dz-feuille{transition:opacity .2s;transform:none;opacity:0}.ecran.dz-on>.dz-feuille{opacity:1}}

/* ===== Mes prestations · Les lignes (D264 C) ===== */
.ecran .dz-panneau{padding:4px 18px}
.ecran .dz-panneau.seul{padding:8px 18px}
.ecran .dz-fam+.dz-fam{border-top:1px solid rgba(30,28,27,.09)}
.ecran .dz-fh{display:flex;align-items:center;gap:12px;width:100%;margin:0;padding:16px 0;border:0;background:none;font:inherit;color:#2A2325;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ecran .dz-fh b{flex:1;min-width:0;font:600 17px/1.25 Jost,system-ui,sans-serif;overflow-wrap:anywhere}
.ecran .dz-fh small{flex:none;font:600 14.5px Jost,system-ui,sans-serif;color:var(--dz-a);white-space:nowrap}
.ecran .dz-fh i{position:relative;flex:none;width:14px;height:14px;margin:0 2px 0 4px}
.ecran .dz-fh i:before,.ecran .dz-fh i:after{content:"";position:absolute;left:0;right:0;top:6px;height:2px;border-radius:1px;background:#2A2325;transition:transform .3s cubic-bezier(.32,.72,0,1)}
.ecran .dz-fh i:after{transform:rotate(90deg)}
.ecran .dz-fam.ouv .dz-fh i:after{transform:rotate(0)}
.ecran .dz-fc{display:grid;grid-template-rows:0fr;transition:grid-template-rows .38s cubic-bezier(.32,.72,0,1)}
.ecran .dz-fam.ouv .dz-fc{grid-template-rows:1fr}
.ecran .dz-fc>div{overflow:hidden;min-height:0}
.ecran .dz-fc>div>div{margin:0 0 12px;padding-left:14px;border-left:2px solid color-mix(in srgb,var(--dz-a) 30%,transparent)}
.ecran .dz-fc .dz-soin{padding:9px 0;border-top:0}
.ecran .dz-fam:not(.ouv) .dz-fc .dz-soin{visibility:hidden;transition:visibility 0s .38s}

/* ===== Mes réalisations · Les polaroïds (D265) ===== */
.ecran .dz-pol{display:grid;justify-items:center;padding:8px 0 14px}
.ecran .dz-pc{grid-area:1 / 1;width:64%;max-width:220px;margin:0;padding:10px 10px 38px;border:0;border-radius:6px;background:#fff;box-sizing:border-box;
  box-shadow:0 14px 30px -14px rgba(40,10,20,.45);cursor:pointer;-webkit-tap-highlight-color:transparent;
  transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .4s;z-index:1;transform:rotate(2deg);opacity:0;pointer-events:none}
.ecran .dz-pc img{display:block;width:100%;aspect-ratio:22 / 25;height:auto;object-fit:cover;border-radius:2px;pointer-events:none}
.ecran .dz-pc[data-r="0"]{z-index:4;transform:rotate(-3deg);opacity:1;pointer-events:auto}
.ecran .dz-pc[data-r="1"]{z-index:3;transform:translateX(19%) rotate(7deg);opacity:1}
.ecran .dz-pc[data-r="2"]{z-index:2;transform:translateX(-20%) rotate(-10deg);opacity:1}
.ecran .dz-pc.dz-sort{transform:translateX(73%) rotate(16deg)!important;opacity:0!important}
.ecran .dz-pc[data-r="0"]:active{transform:rotate(-3deg) scale(.97)}
.ecran .dz-astuce{margin:6px 0 0;text-align:center;font:400 13.5px/1.4 Jost,system-ui,sans-serif;opacity:.8}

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
.ecran .dz-i .dz-adr{margin:8px 0 0;font:400 14px/1.45 Jost,system-ui,sans-serif;color:#7A6D70}
.ecran .dz-i .dz-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.ecran .dz-i .dz-btns.un{grid-template-columns:1fr}
.ecran .dz-i .dz-btns a{display:block;padding:13px 0;border:1.5px solid var(--dz-a);border-radius:999px;text-align:center;text-decoration:none;font:600 15px/1.2 Jost,system-ui,sans-serif;color:var(--dz-a);
  -webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
.ecran .dz-i .dz-btns a:active{transform:scale(.97)}
.ecran .dz-i .dz-btns a.plein{background:var(--dz-a);color:#fff}
.ecran .dz-i .dz-sav{display:flex;align-items:center;gap:11px;padding:6px 0;font:500 15px/1.35 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-sav i{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:50%;font:700 11px Jost,system-ui,sans-serif;font-style:normal;
  background:color-mix(in srgb,var(--dz-a) 12%,#fff);color:var(--dz-a)}
.ecran .dz-i .dz-cond{margin:8px 0 0;font:400 14px/1.5 Jost,system-ui,sans-serif;color:#7A6D70}
.ecran .dz-i .dz-sav+.dz-cond{margin-top:10px}
.ecran .dz-i .dz-av{display:flex;gap:11px;padding:5px 0;font:500 15px/1.45 Jost,system-ui,sans-serif}
.ecran .dz-i .dz-av b{display:grid;place-items:center;flex:none;width:24px;height:24px;margin-top:1px;border-radius:50%;background:var(--dz-a);color:#fff;font:700 12.5px Jost,system-ui,sans-serif}
`;
  document.head.appendChild(css);

  /* ---------- la couleur et l'écriture du salon (celles d'ecrin-vivant.js s'il est là) ---------- */
  const couleurs = ecran => {
    const cs = getComputedStyle(ecran); let a = cs.getPropertyValue("--e-acc").trim();
    if (!a) { const plein = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return false; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number), al = v.length > 3 ? v[3] : 1;
        return al > .6 && (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255 < .8; };
      const c = [...ecran.querySelectorAll("[data-res]")].map(e => getComputedStyle(e).backgroundColor).concat([cs.getPropertyValue("--btn").trim()]).find(plein);
      a = c || "#B5475E"; }
    ecran.style.setProperty("--dz-a", a);
    let t = cs.getPropertyValue("--e-titre").trim(); if (!t) { const h1 = ecran.querySelector("h1"); if (h1) t = getComputedStyle(h1).fontFamily; }
    if (t) ecran.style.setProperty("--dz-t", t);
  };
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
    const nom = f => esc(t[f.cat] || "");
    let h;
    if (D.presta.length === 1) h = `<div class="dz-p dz-carte dz-panneau seul">${D.presta[0].items.map(it => soin(it, t)).join("")}</div>`;
    else if (v === "cases") h = `<div class="dz-p dz-cases">${D.presta.map((f, i) => { const d = des(f, m); return `<button type="button" class="dz-case" data-dzf="${i}"><b>${nom(f)}</b>${d ? `<small>${d}</small>` : ""}</button>`; }).join("")}</div>`;
    else h = `<div class="dz-p dz-carte dz-panneau">${D.presta.map((f, i) => { const d = des(f, m);
        return `<div class="dz-fam"><button type="button" class="dz-fh" aria-expanded="false" data-dzl="${i}"><b>${nom(f)}</b>${d ? `<small>${d}</small>` : ""}<i aria-hidden="true"></i></button>`
          + `<div class="dz-fc"><div><div>${f.items.map(it => soin(it, t)).join("")}</div></div></div></div>`; }).join("")}</div>`;
    const avant = sec.querySelector(":scope>.tva,:scope>.manqueP");
    if (avant) avant.insertAdjacentHTML("beforebegin", h); else sec.insertAdjacentHTML("beforeend", h);
    sec.dataset.dz = v; sec.classList.add("dz-sec");
    sec.querySelectorAll("[data-dzl]").forEach(b => b.addEventListener("click", () => { const f = b.parentElement, o = f.classList.toggle("ouv"); b.setAttribute("aria-expanded", o); }));
    sec.querySelectorAll("[data-dzf]").forEach(b => b.addEventListener("click", () => feuille(ecran, D.presta[+b.dataset.dzf], t)));
  };

  /* la fenêtre qui monte du bas (Les cases) : une ligne par soin ; toucher un soin ouvre la réservation */
  const feuille = (ecran, fam, t) => {
    let vo = ecran.querySelector(":scope>.dz-voile"), fe = ecran.querySelector(":scope>.dz-feuille");
    if (!fe) {
      vo = document.createElement("div"); vo.className = "dz-voile";
      fe = document.createElement("div"); fe.className = "dz-feuille"; fe.setAttribute("role", "dialog"); fe.setAttribute("aria-modal", "true");
      ecran.append(vo, fe);
      vo.addEventListener("click", () => ferme(ecran));
      /* glisser vers le bas pour fermer : la fenêtre suit le doigt, et part si on la lance ou si on la tire assez */
      let y0 = null, t0 = 0, dy = 0;
      fe.addEventListener("pointerdown", e => { if (fe.scrollTop > 0 || e.button) return; y0 = e.clientY; t0 = performance.now(); dy = 0; });
      fe.addEventListener("pointermove", e => { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); if (dy > 4) { fe.classList.add("dz-tire"); fe.style.transform = `translateY(${dy}px)`; vo.style.opacity = String(Math.max(0, 1 - dy / 400)); } });
      const fin = () => { if (y0 === null) return; const v = dy / Math.max(1, performance.now() - t0); y0 = null; fe.classList.remove("dz-tire"); fe.style.transform = ""; vo.style.opacity = "";
        if (dy > 110 || (dy > 30 && v > .5)) ferme(ecran); };
      fe.addEventListener("pointerup", fin); fe.addEventListener("pointercancel", fin);
      fe.addEventListener("click", e => { if (e.target.closest("[data-dzx]")) ferme(ecran); });
    }
    fe.innerHTML = `<span class="dz-poi" aria-hidden="true"></span><h3>${esc(t[fam.cat] || "")}</h3><div>${fam.items.map(it => soin(it, t)).join("")}</div>`;
    fe.setAttribute("aria-label", t[fam.cat] || ""); fe.scrollTop = 0;
    requestAnimationFrame(() => requestAnimationFrame(() => ecran.classList.add("dz-on")));
  };
  const ferme = ecran => ecran.classList.remove("dz-on");
  /* toucher un soin dans la fenêtre : la réservation s'ouvre (resa-simu.js, qui arrête le clic) → la fenêtre se ferme juste après */
  addEventListener("click", e => { const s = e.target.closest && e.target.closest(".dz-feuille [data-res]"); if (s) { const ec = s.closest(".ecran"); setTimeout(() => ferme(ec), 60); } }, true);
  addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll(".ecran.dz-on").forEach(ferme); });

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
    const grand = k => { const mes = [...sec.querySelectorAll(".dz-r img")];
      if (typeof ecran._ouvreG === "function") return ecran._ouvreG(k, mes);
      const im = ph[k]; if (im && typeof im.onclick === "function") im.onclick(); };
    const enGrand = () => !!ecran.querySelector(".grand.on");
    if (v === "polaroids") {
      sec.insertAdjacentHTML("beforeend", `<div class="dz-r dz-pol">${ph.map((im, k) => `<button type="button" class="dz-pc" data-k="${k}" aria-label="${m.photo} ${k + 1}"><img src="${src(im)}" alt="" loading="lazy"></button>`).join("")}</div>`
        + (t.toucher ? `<p class="dz-astuce">${esc(t.toucher)}</p>` : ""));
      const c = [...sec.querySelectorAll(".dz-pc")], n = c.length; let haut = 0, vu = true;
      const place = () => c.forEach((x, j) => { const r = (j - haut + n) % n; x.dataset.r = r; x.tabIndex = r ? -1 : 0; });
      place();
      c.forEach((x, j) => x.addEventListener("click", () => { if (+x.dataset.r === 0) grand(j); }));
      if (n > 1 && !calme) { visible(DF, sec, v => { vu = v; });
        ecran._int = ecran._int || [];
        ecran._int.push(setInterval(() => { if (!vu || enGrand() || document.hidden || !sec.isConnected) return;
          const x = c[haut]; x.classList.add("dz-sort");
          setTimeout(() => { haut = (haut + 1) % n; place(); x.classList.remove("dz-sort"); }, 450); }, 3200)); }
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
  const jours = (t, m) => { const H = D.horaires || [], j = typeof auj === "number" ? auj : 0, g = [];
    H.forEach((h, i) => { const k = h ? (t.h ? t.h(...h) : "") : (t.ferme || "Fermé"), l = g[g.length - 1]; if (l && l.k === k) { l.f = i; l.n++; l.auj = l.auj || i === j; } else g.push({ k, d: i, f: i, n: 1, auj: i === j }); });
    const bas = s => m.bas ? s.toLowerCase() : s;
    return g.map(x => ({ j: x.n === 1 ? t.jours[x.d] : x.n === 2 ? `${t.jours[x.d]}, ${bas(t.jours[x.f])}` : `${t.jours[x.d]} – ${bas(t.jours[x.f])}`, h: x.k, auj: x.auj })); };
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
    const e = etat(t, m), J = jours(t, m), tel = String(D.tel || "").replace(/[^\d+]/g, "");
    const btns = [!D.cache && D.gps && typeof itin === "string" ? `<a href="${esc(itin)}" target="_blank" rel="noopener">${esc(t.itin || "Itinéraire")}</a>` : "",
      tel ? `<a class="plein" href="tel:${esc(tel)}">${esc(t.appeler || "Appeler")}</a>` : ""].filter(Boolean);
    const salonVu = [...DF.querySelectorAll(":scope>.sec")].some(s => s.querySelector(".cadre,.cadre2,.sal-tx,.sal-dg,.sal-rd,.salc2"));
    const adr = D.cache ? `<p class="dz-adr">${esc(m.cache)}</p>` : (!salonVu && D.rue ? `<p class="dz-adr">${esc(D.rue)}, ${esc(D.cp || "")}</p>` : "");
    const b1 = `<div class="dz-carte"><h4>${esc(m.hor)}</h4><div class="dz-etat${e.ok ? " ok" : ""}"><i></i><div>${esc(e.b)}${e.s ? `<small>${esc(e.s)}</small>` : ""}</div></div>`
      + J.map(x => `<div class="dz-h${x.auj ? " auj" : ""}"><span>${esc(x.j)}</span><span>${esc(x.h)}</span></div>`).join("") + adr
      + (btns.length ? `<div class="dz-btns${btns.length === 1 ? " un" : ""}">${btns.join("")}</div>` : "") + `</div>`;
    /* Bon à savoir : une info par ligne, les conditions (acompte, retard, annulation) en gris dessous */
    let l = []; try { l = typeof savoirListe === "function" ? savoirListe(t) : []; } catch (x) { l = []; }
    let regle = ""; try { regle = typeof regleLigne === "function" ? regleLigne(t) : ""; } catch (x) { regle = ""; }
    const lignes = l.map(x => x[0]).filter(x => x && x !== regle);
    if (Array.isArray(D.savoirPlus)) D.savoirPlus.forEach(x => { if (x && !lignes.includes(x)) lignes.push(x); });
    const b2 = (lignes.length || regle) ? `<div class="dz-carte"><h4>${esc(m.sav)}</h4>${lignes.map(x => { const s = symbole(x); return `<div class="dz-sav"><i>${s}</i><span>${court(x)}</span></div>`; }).join("")}`
      + (regle ? `<p class="dz-cond">${regle.charAt(0).toUpperCase() + regle.slice(1)}.</p>` : "") + `</div>` : "";
    /* Avant votre rendez-vous : les conseils numérotés (rien si la pro l'a caché) */
    const av = (typeof BR !== "undefined" && BR && Array.isArray(BR.avantRdv)) ? BR.avantRdv : (typeof AVANT_RDV !== "undefined" ? AVANT_RDV : []);
    const b3 = av.length ? `<div class="dz-carte"><h4>${esc(m.av)}</h4>${av.map((x, k) => `<div class="dz-av"><b>${k + 1}</b><span>${esc(x)}</span></div>`).join("")}</div>` : "";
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
  window.LGN_DESIGNS = { pose, choix, PRESTA, REAL };
  const lance = e => { pose(e); [60, 760, 1500].forEach(t => setTimeout(() => pose(e), t)); };
  const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); try { lance(ecran); } catch (err) { console.warn(err); } return r; };
  document.querySelectorAll(".ecran").forEach(e => { if (e.querySelector(".defile .sec")) lance(e); });
})();
