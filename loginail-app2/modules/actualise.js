/* 21/11 (Marie) : « quand je descends, ça ne fait pas comme si la page se chargeait »
   21/11 soir (retours sur l'iPhone) : comme Instagram — la PAGE descend avec le doigt (les 5 onglets), le haut qui apparaît reste ROSE
   (la couleur de l'en-tête), et une roue à petits traits : les traits apparaissent un par un quand on tire, puis la roue tourne.
   Quand elle revient dans l'appli (après un SMS…), tout se recharge tout seul, sans rien demander. */
{
  /* 05/12 (Marie : « version Apple, ça serait comment l'effet du rond ? ») : comme le « tirer pour actualiser » de l'iPhone (Mail, Messages…) :
     1 · la page résiste de plus en plus (le vrai élastique d'Apple : x·D·0,55 / (D + 0,55·x)), sans plafond dur ;
     2 · le rond est GRIS (comme l'iPhone), ses traits apparaissent un par un, il se pose en haut de la bande et n'y bouge plus ;
     3 · le rond se met à tourner DÈS qu'on dépasse le seuil, doigt encore posé (c'est décidé, même si elle remonte un peu) ;
         le chargement lui-même part au lâcher : l'appli redessine l'écran en rechargeant, sous le doigt ça perdait le geste ;
     4 · au lâcher, la page revient avec un ressort qui garde l'élan du doigt (sans rebond) ; on peut la rattraper en plein vol ;
     5 · fini : le rond rétrécit et s'efface, la page remonte. Pas de vibration (Marie, 02/12). « Réduire les animations » : pas de ressort. */
  const N = 8, TRAITS = `<b>${Array.from({ length: N }, (_, i) => `<i style="transform:rotate(${i * 360 / N}deg)"></i>`).join("")}</b>`;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const st = document.createElement("style");
  /* 21/11 : c'est le CONTENU qui descend, le fond de la page reste en place */
  /* 09/12 (Marie, 2 vidéos d'Apple : « mon appli n'est pas fluide comme ça ») : on rend à chaque écran LE REBOND DE L'IPHONE,
     en haut ET en bas (avant : coupé, et imité en haut seulement → la liste s'arrêtait net en bas, le haut suivait le doigt avec du retard).
     Le petit bloc invisible (::before) rend chaque écran défilable d'1 px : même un écran court rebondit, comme sur l'iPhone. */
  st.textContent = `#E .vue::before{content:"";position:absolute;left:0;top:0;width:1px;height:calc(100% + 1px);pointer-events:none;visibility:hidden}
  #E .vue.tire-x>*{translate:0 var(--tire,0px)}
  /* 25/11 : avec « Afficher mon fond en haut », le fond reste en place et le contenu glisse dessus */
  #E .vue.tire-x>.v-ban,#E .vue.tire-x>.v9-photo{translate:none}
  /* 15/12 (Marie : « quand je descends le pouce, il y a le bleu qui s'affiche » en Accueil et Réglages avec le fond, et au-dessus de la photo de Mon site) :
     pendant le rebond de l'iPhone en haut, le fond (ou la photo) se fixe en haut de l'écran et le haut de la page reste peint derrière :
     seul le contenu descend, comme dans le Planning. Voir fixeHaut() plus bas. */
  #E .vue.fixe-haut{background:none!important}
  /* 19/12 (Marie : « quand je suis dans mon site, ça me fait pas de rebond […] quitte à ce que la photo soit longue en haut, c'est pas grave »,
     « quand j'applique mon fond en haut, ça me fait pas le rebond non plus, ça me fait juste un bug ») : le fond et la photo ne sont PLUS cloués
     en haut pendant le rebond (remplace le 15/12). Ils redescendent avec la page : c'est le vrai rebond de l'iPhone, sans aucun retard.
     Pour que le bleu ne revienne pas au-dessus, ils se prolongent vers le haut : leur reflet, collé à leur bord du haut (aucun raccord visible).
     Au repos, ce reflet est au-dessus de l'écran (on ne le voit jamais) ; « will-change » lui donne sa propre couche, sinon l'iPhone ne peint pas
     ce qui dépasse au-dessus d'une liste qui défile. */
  #E .vue>.v-ban,#E .vue>.v9-photo{-webkit-box-reflect:above 0;will-change:transform}
  /* le fond en haut : son fondu du bas et son cadre empêchaient le reflet (moteur Safari) ; ils passent sur ce qu'il contient : même rendu au repos */
  #E .vue>.v-ban{overflow:visible;-webkit-mask-image:none;mask-image:none}
  #E .vue>.v-ban>*{overflow:hidden;-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent);mask-image:linear-gradient(180deg,#000 62%,transparent)}
  /* 05/12 : le haut de Clientes est une boîte « ouverte » (display:contents, plus-fin.js) : on fait descendre ce qu'il y a dedans */
  #E .vue[data-p="cl"].tire-x>.v-haut-cl>*{translate:0 var(--tire,0px)}
  .roue{position:absolute;left:50%;top:0;z-index:60;width:24px;height:24px;margin-left:-12px;pointer-events:none;opacity:0;transition:opacity .2s,scale .25s cubic-bezier(.3,0,.2,1)}
  .roue b{position:absolute;inset:0}
  .roue i{position:absolute;left:10.75px;top:0;width:2.5px;height:7px;border-radius:2px;background:#8E8E93;transform-origin:1.25px 12px;opacity:0}
  .roue.tourne b{animation:roue-r .8s steps(${N}) infinite}
  ${Array.from({ length: N }, (_, i) => `.roue.tourne i:nth-child(${i + 1}){opacity:${(.22 + .78 * (i + 1) / N).toFixed(2)}!important}`).join("")}
  .roue.part{opacity:0!important;scale:.3}
  @keyframes roue-r{to{rotate:360deg}}`;
  document.head.appendChild(st);

  const SEUIL = 64, TENU = 56, PAGES = ["acc", "ag", "cl", "si", "re"];
  const HAUT = () => { const m = document.createElement("div"); m.style.cssText = "position:absolute;visibility:hidden;padding-top:env(safe-area-inset-top)"; E.appendChild(m); const h = parseFloat(getComputedStyle(m).paddingTop) || 0; m.remove(); return h; };
  let doigtPose = false;
  addEventListener("pointerdown", () => { doigtPose = true; }, true);
  addEventListener("pointerup", () => { doigtPose = false; }, true);
  addEventListener("pointercancel", () => { doigtPose = false; }, true);
  let sh = 0, roue = null, vue = null, y0 = null, x0 = 0, raw0 = 0, cur = 0, tire = false, attrape = false, charge = false, lancee = false, enCours = false, dernier = Date.now(), ancre = 0, pts = [], ressort = null;
  const R = () => { if (!roue || !roue.isConnected) { roue = document.createElement("div"); roue.className = "roue"; roue.innerHTML = TRAITS; E.appendChild(roue); } return roue; };
  /* l'élastique d'Apple, et son inverse (pour reprendre la page en plein vol sans saut) */
  const D = () => (vue && vue.clientHeight) || innerHeight, C = .55;
  const rb = x => x <= 0 ? 0 : (x * D() * C) / (D() + C * x);
  const inv = y => y <= 0 ? 0 : (y * D()) / (C * (D() - Math.min(y, D() - 1)));
  /* le haut du contenu quand la page n'est pas tirée (le rond se pose dans la bande qui s'ouvre juste au-dessus) */
  const mesureAncre = () => { const v = vue, e0 = E.getBoundingClientRect().top;
    const el = [...v.querySelectorAll(":scope>*:not(.v-ban),:scope>.v-haut-cl>*")].find(x => x.getBoundingClientRect().height > 0);
    ancre = el ? el.getBoundingClientRect().top - e0 - cur : sh; };
  const pose = d => {
    if (!vue || !vue.isConnected) vue = E.querySelector(".vue.on"); if (!vue) return;
    if (d > .3) { vue.classList.add("tire-x"); vue.style.setProperty("--tire", d.toFixed(2) + "px"); }
    else { vue.classList.remove("tire-x"); vue.style.removeProperty("--tire"); }
    R().style.top = Math.max(sh, ancre + Math.min(d, TENU) / 2 - 12) + "px";   /* descend avec la bande, puis reste en place */
  };
  const traits = p => { const r = R(), n = Math.round(p * N); r.classList.remove("part"); r.style.opacity = p > .05 ? 1 : 0;
    r.querySelectorAll("i").forEach((t, i) => { t.style.opacity = i < n ? .75 : 0; }); };
  /* ressort sans rebond (Apple : amortissement 1, réponse 0,4 s) qui part de la vitesse du doigt */
  const stop = () => { if (ressort) cancelAnimationFrame(ressort.raf); ressort = null; };
  const va = (cible, v0, ok) => { stop();
    if (doux.matches) { cur = cible; pose(cur); ok && ok(); return; }
    const w = 2 * Math.PI / .4, A = cur - cible, B = (v0 || 0) + w * A, t0 = performance.now(), r = {};
    const tick = now => { const t = (now - t0) / 1000, e = Math.exp(-w * t), x = (A + B * t) * e, v = (B - w * (A + B * t)) * e;
      if (Math.abs(x) < .3 && Math.abs(v) < 8) { cur = cible; pose(cur); ressort = null; ok && ok(); return; }
      cur = cible + x; pose(cur); r.raf = requestAnimationFrame(tick); };
    ressort = r; r.raf = requestAnimationFrame(tick); };
  const vitesse = () => { const n = performance.now(), l = pts.filter(p => n - p[0] < 90); if (l.length < 2) return 0;
    const a = l[0], b = l[l.length - 1]; return b[0] > a[0] ? (b[1] - a[1]) / ((b[0] - a[0]) / 1000) : 0; };
  const enHaut = t => { for (let n = t; n && n !== E; n = n.parentElement) if (n.scrollTop > 0) return false; return true; };
  const libre = () => S.user && PAGES.includes(S.onglet) && !E.classList.contains("fe") && !E.classList.contains("gl-si") && !E.querySelector(".feuille.on,.voile.on,.pont") && E.querySelector(".vue.on");
  /* au seuil : le rond tourne (c'est décidé) ; au lâcher : on recharge, au moins 0,6 s ; à la fin, le rond rétrécit et la page remonte */
  const arme = () => { charge = true; lancee = false; R().classList.remove("part"); R().style.opacity = 1; R().classList.add("tourne"); };
  async function lance() {
    lancee = true; const t0 = Date.now();
    await actualise(false);
    await new Promise(r => setTimeout(r, Math.max(0, 600 - (Date.now() - t0))));
    charge = false; lancee = false; R().classList.add("part");
    setTimeout(() => { if (!charge) R().classList.remove("tourne"); }, 260);
    if (!tire) va(0, 0);
  }


  /* recharge, puis redessine en gardant la place */
  async function actualise(silence) {
    if (enCours || !S.user) return; enCours = true;
    try {
      if ((S.onglet === "si" || S.onglet === "re") && !E.classList.contains("fe")) await chargeTout();   /* Mon site / Réglages : le site et le profil aussi */
      else { const [cl] = await Promise.all([sb.from("clientes").select("*").order("prenom"), chargeSemaine()]); if (cl && !cl.error && cl.data) S.clientes = cl.data; await chargeVisites(); await rafraichitSite(); }
      dernier = Date.now();
      const a = document.activeElement;   /* on ne redessine pas sous ses doigts : ni feuille ouverte, ni recherche en cours */
      /* 01/12 : jamais sous un doigt posé (le toucher en cours serait perdu : « je clique, ça ne fait rien ») */
      if (doigtPose) await new Promise(r => { const f = () => { removeEventListener("pointerup", f, true); removeEventListener("pointercancel", f, true); setTimeout(r, 60); }; addEventListener("pointerup", f, true); addEventListener("pointercancel", f, true); setTimeout(f, 1500); });
      if (libre() && !(a && a.matches && a.matches("input,textarea,select"))) { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; vue = null; if (cur > 0) pose(cur); }   /* 05/12 : la nouvelle page reprend tout de suite la place tirée (sinon elle sautait en haut d'un coup) */
    } catch (e) { if (!silence) dit("Pas de connexion, réessaie dans un instant"); }
    enCours = false;
  }
  window.actualiseAppli = actualise;

  /* 06/12 (Marie, Clientes : « je scrolle, ça se charge bizarrement ») : comme l'iPhone, on ne recharge que sur un VRAI geste de tirer :
     1 · pas juste après un défilement : si la liste vient d'arriver en haut en glissant (élan), le geste suivant fait défiler, il ne recharge pas ;
     2 · le doigt doit d'abord descendre franchement (10 px) : un doigt qui « roule » en se posant ne bloque plus la liste ;
     3 · le doigt remonte au-dessus de son départ : on lâche le geste (rien ne tourne). */
  const PENTE = 10, CALME = 400; let defile = 0;
  document.addEventListener("scroll", e => { if (e.target && e.target.classList && e.target.classList.contains("vue") && e.target.scrollTop > 0) defile = performance.now(); }, true);   /* 09/12 : l'élastique du haut (sous zéro) n'est pas « la liste qui bouge » */
  /* 18/12 (Marie : « l'écran ne veut pas charger, dans Réglages ça bug de ouf […] est-ce que vraiment le fait que ça charge, ça sert ? ») :
     « tirer pour actualiser » est ENLEVÉ. L'appli se recharge déjà toute seule quand elle revient dedans (plus bas), comme Réglages ou Calendrier
     sur l'iPhone, qui n'ont pas ce geste. Tirer vers le bas fait maintenant seulement le vrai rebond de l'iPhone, en haut comme en bas.
     (Le code du geste reste ci-dessous, éteint : TIRER = true le rallume.) */
  const TIRER = false;
  E.addEventListener("touchstart", ev => {
    y0 = null; tire = false; attrape = false; if (!TIRER || ev.touches.length > 1 || !libre()) return;
    if (ev.target.closest("input,textarea,select,.idx,.tris,.calm,iframe") || !enHaut(ev.target)) return;
    if (cur <= .3 && performance.now() - defile < CALME) return;   /* la liste bougeait encore à l'instant : c'est un défilement */
    if (cur <= .3 && enCours) return;   /* rechargement silencieux en cours (retour dans l'appli) : on ne tire pas par-dessus */
    vue = E.querySelector(".vue.on"); sh = HAUT();
    if (cur > .3 || charge) return;   /* 09/12 : pendant le chargement, son doigt fait défiler normalement (l'iPhone s'en occupe), le rond finit seul */
    stop(); raw0 = 0; cur = 0; mesureAncre(); sc = rebondit(ev.target); suit = !sc;
    y0 = ev.touches[0].clientY; x0 = ev.touches[0].clientX; pts = [];
  }, { passive: true });
  /* 09/12 : le doigt n'est plus jamais retenu (écouteur « passif ») : c'est l'iPhone qui fait descendre la page avec son vrai élastique ;
     on lit seulement de combien elle est tirée (le haut de l'écran passe sous zéro) pour dessiner le rond.
     Sans rebond natif (ordinateur, tests) : on estime avec la même formule d'élastique, à partir du doigt. */
  let natif = false;
  /* 12/12 (Marie, vidéo du Planning en Mois : le rond apparaissait à côté de « Décembre » mais la page ne descendait pas, puis sautait au lâcher) :
     le Planning est bloqué exprès (c'est sa grille qui défile à l'intérieur) : l'iPhone ne peut pas le faire rebondir. Sur un écran comme lui
     (et sur ordinateur), c'est NOUS qui faisons descendre la page avec le doigt, avec le même élastique, et elle repart d'où elle est au lâcher. */
  const IOS = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
  /* ce qui rebondit sous le doigt : l'écran, ou une liste qui défile dedans (la grille de la Semaine) ; rien → c'est nous qui tirons */
  const rebondit = t => { if (!IOS) return null; for (let n = t; n && n !== E; n = n.parentElement) { const o = getComputedStyle(n).overflowY;
      if ((o === "auto" || o === "scroll") && n.scrollHeight > n.clientHeight) return n; } return null; };
  let suit = false, sc = null;
  const tirage = d => { if (suit) return rb(d); const el = sc && sc.isConnected ? sc : vue, s = el && el.isConnected ? el.scrollTop : 0; if (s < -.5) { natif = true; return -s; } return natif ? 0 : rb(d); };
  const roueA = h => { R().style.top = Math.max(sh, ancre + Math.min(h, TENU) / 2 - 12) + "px"; };
  E.addEventListener("touchmove", ev => {
    if (y0 == null) return; let d = ev.touches[0].clientY - y0; const dx = Math.abs(ev.touches[0].clientX - x0);
    if (!tire && !attrape) { if (d <= PENTE || dx > d) { if (d < -2 || dx > 8) y0 = null; return; } if (!enHaut(ev.target) || performance.now() - defile < CALME) { y0 = null; return; } y0 += PENTE; d -= PENTE; natif = false; }   /* on part de là : pas de saut */
    else if (!attrape && !charge && d < -2) { y0 = null; tire = false; cur = 0; if (suit) pose(0); R().style.opacity = 0; return; }   /* remonte au-dessus du départ : on lâche */
    tire = true;
    cur = tirage(d); if (suit) pose(cur); else roueA(cur);
    pts.push([performance.now(), cur]); if (pts.length > 8) pts.shift();
    if (!charge) { traits(Math.min(1, cur / SEUIL)); if (cur >= SEUIL && !enCours) arme(); }
  }, { passive: true });
  /* au lâcher pendant le chargement : la page s'arrête à TENU (le rond tourne au-dessus) ; on suit l'élastique de l'iPhone image par image,
     on ne pousse que ce qui manque : jamais de saut, jamais deux mouvements qui se contrarient */
  let tient = 0;
  const tiens = () => { cancelAnimationFrame(tient); const k = () => { if (!charge) return; if (!vue || !vue.isConnected) vue = E.querySelector(".vue.on"); if (!vue) return; const n = tirage(0), t = Math.max(0, TENU - n);
      if (t > .3) { vue.classList.add("tire-x"); vue.style.setProperty("--tire", t.toFixed(2) + "px"); } else { vue.classList.remove("tire-x"); vue.style.removeProperty("--tire"); }
      cur = Math.max(n, TENU); roueA(cur); tient = requestAnimationFrame(k); }; tient = requestAnimationFrame(k); };
  const fin = () => {
    if (y0 == null && !tire) return; const etait = tire || attrape; y0 = null; tire = false; attrape = false; if (!etait) return;
    if (charge) { if (suit) va(TENU, vitesse()); else if (natif) tiens(); else { cur = 0; va(TENU, 0); } if (!lancee) lance(); }   /* ça charge : la page reste un peu descendue, le rond tourne */
    else if (suit) { if (!R().classList.contains("tourne")) R().style.opacity = 0; va(0, vitesse()); }   /* 12/12 : elle remonte d'où elle est, avec l'élan du doigt */
    else { if (!R().classList.contains("tourne")) R().style.opacity = 0; cur = 0; }   /* l'iPhone la fait remonter tout seul */
  };
  /* 15/12 : le haut qui reste en place pendant le rebond de l'iPhone (page tirée sous zéro).
     Sans JavaScript qui suit le doigt (il aurait une image de retard) : on change seulement la façon de peindre, une fois au début du rebond,
     une fois à la fin. Le fond et la photo passent « fixes » (l'iPhone ne les fait plus descendre), le dégradé du haut de la page est peint
     sur l'écran derrière elle (au même endroit qu'au repos) : rien ne saute, et le bleu ne se voit plus au-dessus. */
  /* 19/12 : plus rien n'est cloué (le fond et la photo rebondissent avec la page, voir le style plus haut) ; il reste le dégradé peint derrière */
  const FIXE = ":scope>.v-cloue-jamais", PEINT = ["backgroundImage", "backgroundPosition", "backgroundSize", "backgroundRepeat", "backgroundColor", "backgroundAttachment"];
  let fv = null, fraf = 0;
  const fixeOff = () => { cancelAnimationFrame(fraf); const v = fv; fv = null; PEINT.forEach(k => { E.style[k] = ""; });
    if (!v) return; v.classList.remove("fixe-haut"); v.querySelectorAll(FIXE).forEach(d => { ["top", "left", "right", "width"].forEach(k => { d.style[k] = ""; }); }); };
  const fixeOn = (v, essai) => {
    if (fv === v) return; if (fv) fixeOff();
    const c = getComputedStyle(v), r = v.getBoundingClientRect();
    PEINT.forEach(k => { E.style[k] = c[k]; }); E.style.backgroundAttachment = "scroll";
    const ds = [...v.querySelectorAll(FIXE)];
    ds.forEach(d => { Object.assign(d.style, { top: r.top + "px", left: r.left + "px", right: "auto", width: v.clientWidth + "px" }); });
    v.classList.add("fixe-haut"); fv = v;
    ds.forEach(d => { const q = d.getBoundingClientRect(), z = (q.width / (d.offsetWidth || q.width)) || 1, dy = (r.top - q.top) / z, dx = (r.left - q.left) / z;   /* appli zoomée (ordinateur) : on recale */
      if (Math.abs(dy) > .5 || Math.abs(dx) > .5) Object.assign(d.style, { top: parseFloat(d.style.top) + dy + "px", left: parseFloat(d.style.left) + dx + "px" }); });
    if (essai) return;
    const k = () => { if (!fv) return; if (!fv.isConnected || !fv.classList.contains("on") || fv.scrollTop > -.5) { fixeOff(); return; } fraf = requestAnimationFrame(k); };
    fraf = requestAnimationFrame(k); };
  window.__fixeHaut = { on: v => fixeOn(v || E.querySelector(".vue.on"), true), off: fixeOff };   /* pour les essais sur ordinateur (pas de rebond) */
  document.addEventListener("scroll", e => { const t = e.target; if (t && t.classList && t.classList.contains("vue") && t.classList.contains("on") && t.scrollTop < -.5) fixeOn(t); }, true);
  E.addEventListener("touchmove", () => { const v = E.querySelector(".vue.on"); if (v && v.scrollTop < -.5) fixeOn(v); }, { passive: true });

  E.addEventListener("touchend", fin, { passive: true });
  E.addEventListener("touchcancel", fin, { passive: true });

  /* retour dans l'appli : on recharge en silence (au plus une fois toutes les 20 s) */
  const retour = () => { if (!document.hidden && S.user && Date.now() - dernier > 20000) actualise(true); };
  document.addEventListener("visibilitychange", retour);
  /* 01/12 : une page ouverte DANS l'appli (création du site, Personnaliser) prend le focus ; au retour, le 1er toucher le rend à l'appli :
     ce n'est pas « revenir dans l'appli », on ne recharge pas (sinon l'écran se redessinait sous le doigt et le bouton ne marchait pas) */
  let sortie = 0;
  window.addEventListener("blur", () => { setTimeout(() => { const a = document.activeElement; sortie = a && a.tagName === "IFRAME" ? 0 : Date.now(); }, 0); });
  window.addEventListener("focus", () => { if (!sortie) return; sortie = 0; retour(); });
  try { window.Capacitor?.Plugins?.App?.addListener?.("appStateChange", s => { if (s && s.isActive) retour(); }); } catch (e) {}
}
