/* Loginail · 14/12 (Marie : « la pilule, elle fait pas Apple […] quand j'active le mode avion, ça me fait une pilule bizarre »).
   Les interrupteurs de TOUTE l'appli, comme ceux de l'iPhone (iOS 26, Réglages > Mode Avion) :
   - au repos : rail gris clair d'Apple (le même partout, plus de beige ici et de bleuté là), rond blanc en pilule 38 × 24 ;
   - doigt posé : le rond devient tout de suite une loupe de verre transparente, plus grande que le rail (56 × 36), on voit le rail à travers ;
   - doigt levé : la loupe glisse de l'autre côté en s'étirant un peu (elle a de l'élan), le rail change de couleur
     quand elle passe le milieu, puis elle redevient le rond blanc ;
   - on peut aussi la faire glisser du doigt (elle suit 1 pour 1, résiste un peu au bout).
   Compétences apple-design + gestures : ressorts (amortissement / réponse), réponse au toucher immédiate, interruptible.
   L'écran peut se redessiner pendant le geste : le dessin est fait par un « double » posé par-dessus l'interrupteur,
   qui ne dépend pas du redessin ; le vrai interrupteur est caché le temps du geste.
   Remplace la partie 1 de boutons-verre.js.
   24/12 (Marie : « sur iPhone, le bouton il est plus élégant », « il y a une petite vibration et nous on l'a pas fait ») : mesuré chez Apple.
   - Au repos (image officielle, Human Interface Guidelines, Toggles, iOS 26) : rail 64 × 28 gris #E4E4E4, rond blanc 39 × 24 à 2 px du bord,
     TOUT PLAT : aucune ombre, aucun trait dessous (c'est ce qui faisait lourd chez nous).
   - Sous le doigt (vidéo d'Apple WWDC25 n° 284, vers 17 min 45, image par image) : le verre fait paraître le rail plus PETIT au milieu
     (il ne le grossit pas), avec deux reflets clairs au-dessus et au-dessous, un bord fin foncé en haut à gauche, clair en bas à droite, et une
     lueur de la couleur de l'appli dessous. Dessiné point par point (dessine) : on suit le trajet de la lumière dans le verre.
   - La vibration : window.vibreInter (apple.js), quand il bascule (doigt levé, ou loupe qui passe le milieu quand on la glisse).
   24/12 (Marie : « il faut le faire de partout là où il y a le bouton interrupteur ») : LE MÊME PARTOUT. Ceux qui étaient dessinés à part
   (horaires et acompte de la création du site, 1ers horaires, mois ouverts, maximum de clientes) et ceux de Personnaliser (loginail-site,
   perso/interrupteur-iphone.js = CE MÊME FICHIER, à recopier à chaque changement) ont le même dessin, le verre, le glissé et la vibration.
   Un nouvel interrupteur : class="sw" (+ "on"), et rien d'autre à faire. */
(function () {
  const APPLI = !!document.getElementById("E"), RAC = document.getElementById("E") || document.body; if (!RAC) return;   /* l'appli, ou Personnaliser */
  /* le rail de chaque interrupteur, et les lignes qui sont UN SEUL bouton (toucher le mot bascule aussi) */
  const RAILS = ".sw,.crh-sw,.pph-sw,.jc-sw,.rgl-sw i,.sv-charms i,.he-s>span,.adr-sw i,.interr i", LIGNES = '.mr-m,.crh-m,.pph-m,.rgl-sw,.sv-charms,.he-s,.adr-sw,.interr,[data-jc="pj"]';
  const hote = s => s.closest(LIGNES) || s;
  const est = s => { const b = s.closest(".rgl-sw,.sv-charms"); if (b) return b.getAttribute("aria-checked") === "true";
    const l = s.closest(".adr-sw,.interr") || (s.closest(".he-s") && s.closest(".he-r")) || (s.matches(".crh-sw,.pph-sw") ? s.closest(".crh-r,.crh-midi,.pph-r,.pph-midi") : s); return !!l && l.classList.contains("on"); };
  const ON = APPLI ? "var(--sw-ici,var(--n9-bleu,var(--v-acc,#B5475E)))" : "var(--a-acc,#2F4C7A)", OFF = "#E4E4E4";
  const S = "html body #E .sw.sw.sw.sw";
  const A = APPLI ? "html body #E :is(.crh-sw,.pph-sw,.jc-sw,.rgl-sw i,.sv-charms i)" : "html body :is(.adr-sw,.interr) i";
  const AON = APPLI ? "html body #E :is(.crh-r.on .crh-sw,.crh-midi.on .crh-sw,.pph-r.on .pph-sw,.pph-midi.on .pph-sw,.jc-sw.on,.rgl-sw[aria-checked=true] i,.sv-charms[aria-checked=true] i)" : "html body :is(.adr-sw,.interr).on i";
  const CSS = `
${S}{width:64px!important;height:28px!important;min-width:64px;border-radius:99px!important;border:0!important;padding:0!important;
  background:${OFF}!important;box-shadow:none!important;touch-action:pan-y;-webkit-tap-highlight-color:transparent;
  transition:background-color .25s ease!important;transform:none!important;opacity:1!important}
${S}.on{background:${ON}!important}
${S}::after{content:""!important;display:block!important;position:absolute!important;top:2px!important;left:2px!important;width:39px!important;height:24px!important;
  border-radius:99px!important;border:0!important;background:#fff!important;transform:none!important;
  box-shadow:none!important;
  transition:left .3s cubic-bezier(.3,1.25,.5,1)!important}
${S}.on::after{left:23px!important}
${S}::before{content:""!important;display:block!important;position:absolute!important;inset:-8px -4px!important}   /* le doigt garde une zone de 44 px (v9 l'avait enlevée) */
${S}[disabled]{opacity:.5!important}
${S}.sw-cache{opacity:0!important}   /* pas « visibility:hidden » : le bouton doit encore recevoir le doigt */
.sw-g{position:fixed;left:0;top:0;width:64px;height:28px;transform-origin:0 0;pointer-events:none;z-index:2147483000;contain:layout}
.sw-g>i{position:absolute;inset:0;border-radius:99px;background:${OFF}}
.sw-g>i.sw-g-on{background:var(--sw-on,#2F4C7A);opacity:0}
.sw-g>em{position:absolute;border-radius:99px;opacity:0;box-shadow:0 7px 16px rgba(var(--sw-rgb),.2),0 0 1.5px rgba(0,0,0,.22)}   /* la lueur sous le verre */
.sw-g>canvas{position:absolute;left:-14px;top:-8px;width:92px;height:44px}
/* 24/12 : ceux dessinés à part : même rail, même rond plat, même couleur */
${A}{display:block!important;flex:none!important;position:relative!important;width:64px!important;height:28px!important;padding:0!important;border:0!important;border-radius:99px!important;box-shadow:none!important;background:var(--sw-vide,${OFF})!important;transition:background-color .25s ease!important;touch-action:pan-y}
${A}::after{content:""!important;display:block!important;position:absolute!important;left:2px!important;top:2px!important;width:39px!important;height:24px!important;border-radius:99px!important;background:#fff!important;box-shadow:none!important;transform:none!important;transition:transform .3s cubic-bezier(.3,1.25,.5,1)!important}
${AON}{background:${ON}!important}
${AON}::after{transform:translateX(21px)!important}
/* les horaires « Épurée » (D464) gardent leur bleu ciel et leur entrée l'un après l'autre (donc sans !important sur la couleur et la place du rond) */
/* « Charms » sous un look (D461) : sur une photo foncée, pastille blanche : bleu foncé allumé comme partout, gris plus marqué éteint pour qu'on voie le rail */
html body #E#E .sv.sf-sombre .sv-charms{--sw-vide:#C3CAD6;--sw-fond:#ECECEE}
html body #E#E .he-s{--sw-ici:#8CC4F0;width:64px;touch-action:pan-y}
html body #E#E .he .he-s>span{width:64px;height:28px;border-radius:99px;background:${OFF}}
html body #E#E .he .he-s>span::after{left:2px;top:2px;width:39px;height:24px;border-radius:99px;box-shadow:none;transition:transform .3s cubic-bezier(.3,1.25,.5,1)}
html body #E#E .he .he-r.on .he-s>span{background:${ON}}html body #E#E .he .he-r.on .he-s>span::after{transform:translateX(21px)}
html body ${APPLI ? "#E#E " : ""}:is(${RAILS}).sw-cache{opacity:0!important}
html body :is(${LIGNES}){touch-action:pan-y}
@media (max-width:360px){html body #E#E .sv-charms i{transform:scale(.8);margin:0 -6.4px}html body #E :is(.crh-r .crh-sw,.pph-r .pph-sw){transform:scale(.8)!important;margin:0 -7px!important}}
@media (prefers-reduced-motion:reduce){${A},${A}::after{transition:none!important}}`;
  /* posé à la fin, après les styles des autres modules (certains écrans redessinaient l'interrupteur à leur façon) */
  const pose = () => { const o = document.getElementById("interrupteur-iphone"); if (o) o.remove(); document.head.insertAdjacentHTML("beforeend", `<style id="interrupteur-iphone">${CSS}</style>`); };
  pose(); addEventListener("load", pose);
  const doux = matchMedia("(prefers-reduced-motion: reduce)"), opaque = matchMedia("(prefers-reduced-transparency: reduce)");

  /* ---------- ressorts façon Apple : réponse (s) + amortissement (1 = sans rebond) ---------- */
  const R = (x) => ({ x, v: 0, c: x, k: 0, d: 0 });
  const regle = (r, cible, rep, amo) => { r.c = cible; r.k = Math.pow(2 * Math.PI / rep, 2); r.d = 4 * Math.PI * amo / rep; };
  const pas = (r, dt) => { const a = -r.k * (r.x - r.c) - r.d * r.v; r.v += a * dt; r.x += r.v * dt; };
  const calme = r => Math.abs(r.x - r.c) < .25 && Math.abs(r.v) < 3;   /* moins d’un quart de point : invisible */

  const W = 64, CX0 = 21.5, CX1 = 42.5, MIL = 32;
  const RW = 39, RH = 24, LW = 56, LH = 36;   /* rond au repos / loupe */
  const cle = s => [...s.attributes].filter(a => /^(data-|aria-label|id)/.test(a.name) && !/^aria-(pressed|checked)$/.test(a.name) && a.name !== "data-o").map(a => a.name + "=" + a.value).join("|");
  const cleH = s => cle(hote(s));   /* une ligne redessinée se retrouve par ses repères à elle */
  const elastique = (d, dim = 22, c = .55) => (d * dim * c) / (dim + c * Math.abs(d));   /* au-delà du bout : ça résiste */

  let G = null;   /* le geste en cours : { s, k, g (le double), cx, w, h, verre, rail, doigt, on, ... } */

  /* une couleur écrite par le navigateur → [r, v, b, opacité] */
  const lit = c => { const m = String(c).match(/[\d.]+/g); if (!m || m.length < 3) return null; const k = /^color\(/.test(c) ? 255 : 1; return [m[0] * k, m[1] * k, m[2] * k, m[3] === undefined ? 1 : +m[3]]; };
  /* la couleur de la carte sous l'interrupteur : c'est elle qu'on voit dans les reflets du verre */
  const fondDe = s => { const L = []; for (let n = s.parentElement; n; n = n.parentElement) { const c = lit(getComputedStyle(n).backgroundColor); if (c && c[3] > 0) { L.push(c); if (c[3] >= 1) break; } }
    let f = [255, 255, 255]; while (L.length) { const c = L.pop(); f = f.map((v, i) => v + (c[i] - v) * c[3]); } return f; };
  const GRIS = [228, 228, 228], borne = x => x < 0 ? 0 : x > 1 ? 1 : x;
  /* le rond / la loupe, point par point : cx = son milieu, w × h = sa taille, vr = 0 rond blanc … 1 verre, ro = rail éteint … allumé */
  const dessine = (o, cx, w, h, vr, ro) => {
    const { k, img, cv, fond, coul, vide } = o, D = img.data, LX = cv.width, LY = cv.height; D.fill(0);
    const R = h / 2, bout = Math.max(0, w / 2 - R), blanc = opaque.matches ? 1 - .1 * vr : 1 - vr;
    const rail = vide.map((v, i) => { const c = v + (coul[i] - v) * ro; return c + (255 - c) * .06 * vr; }), sombre = coul.map(v => v * .35);
    const x0 = Math.max(0, Math.floor((cx - w / 2 + 14) * k) - 1), x1 = Math.min(LX, Math.ceil((cx + w / 2 + 14) * k) + 1);
    const y0 = Math.max(0, Math.floor((22 - R) * k) - 1), y1 = Math.min(LY, Math.ceil((22 + R) * k) + 1);
    for (let Y = y0; Y < y1; Y++) for (let X = x0; X < x1; X++) {
      const px = (X + .5) / k - 14 - cx, py = (Y + .5) / k - 22, qx = px > bout ? px - bout : px < -bout ? px + bout : 0;
      const d = Math.sqrt(qx * qx + py * py), t = R - d, a = borne(t * k + .5); if (a <= 0) continue;   /* t = distance au bord du verre */
      const nx = d ? qx / d : 0, ny = d ? py / d : 0;
      /* au milieu le verre rapetisse ce qu'il y a derrière ; près du bord il le replie vers l'intérieur */
      const e = t < 8 ? 1 - Math.max(0, t) / 8 : 0, pli = 11.6 * vr * e * e;
      const sx = cx + px * (1 + .15 * vr) - pli * nx - 32, sy = py * (1 + .3 * vr) - pli * ny;
      const rx = Math.abs(sx) > 18 ? Math.abs(sx) - 18 : 0, dans = borne((14 - Math.sqrt(rx * rx + sy * sy)) * 1.6 + .5);
      const lum = -(nx * .5 + ny * .86);   /* la lumière vient d'en haut à gauche */
      const noir = lum > 0 ? lum * .5 * borne(1 - t / 1.1) : 0, clair = lum < 0 ? -lum * (.75 * borne(1 - t / 1.2) + .22 * borne(1 - t / 6)) : 0;
      const j = (Y * LX + X) * 4;
      for (let i = 0; i < 3; i++) { let c = fond[i] + (rail[i] - fond[i]) * dans; c += (sombre[i] - c) * noir; c += (255 - c) * clair; D[j + i] = c + (255 - c) * blanc; }
      D[j + 3] = a * 255;
    }
    o.ctx.putImageData(img, 0, 0);
  };
  const cree = s => {
    const g = document.createElement("div"); g.className = "sw-g";
    g.innerHTML = '<i></i><i class="sw-g-on"></i><em></em><canvas></canvas>';
    /* la couleur « allumé » de l'appli (le double est posé hors de l'écran de l'appli : on la lui donne) */
    const cs = getComputedStyle(s); g.style.setProperty("--sw-on", cs.getPropertyValue("--sw-ici").trim() || cs.getPropertyValue("--n9-bleu").trim() || cs.getPropertyValue(APPLI ? "--v-acc" : "--a-acc").trim() || (APPLI ? "#B5475E" : "#2F4C7A"));
    document.body.appendChild(g);
    const railOn = g.querySelector(".sw-g-on"), cv = g.querySelector("canvas"), k = Math.min(4, Math.max(2, Math.ceil(devicePixelRatio || 2)));
    const coul = (lit(getComputedStyle(railOn).backgroundColor) || [47, 76, 122]).slice(0, 3); g.style.setProperty("--sw-rgb", coul.map(Math.round).join(","));
    cv.width = 92 * k; cv.height = 44 * k; const ctx = cv.getContext("2d");
    const hexa = n => { const h = cs.getPropertyValue(n).trim(); return /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : null; }, vide = hexa("--sw-vide");
    if (vide) g.firstChild.style.background = `rgb(${vide})`;
    const on = est(s);
    const o = { s, cle: cleH(s), k, g, railOn, lueur: g.querySelector("em"), cv, ctx, img: ctx.createImageData(cv.width, cv.height), coul, vide: vide || GRIS, fond: hexa("--sw-fond") || fondDe(s),
      on, cx: R(on ? CX1 : CX0), w: R(RW), h: R(RH), vr: R(0), rail: R(on ? 1 : 0), doigt: true, t: performance.now(), lacheA: 0, fin: 0 };
    s.classList.add("sw-cache");
    return o;
  };
  /* le vrai interrupteur (l'écran a pu être redessiné : on le retrouve par ses attributs) */
  const vrai = o => {
    if (o.s.isConnected) return o.s;
    const n = [...RAC.querySelectorAll(RAILS)].find(x => cleH(x) === o.cle);
    if (n) { o.s = n; n.classList.add("sw-cache"); }
    return n || null;
  };
  const termine = o => { o.g.remove(); RAC.querySelectorAll(".sw-cache").forEach(x => x.classList.remove("sw-cache")); if (G === o) G = null; };

  const loupe = (o, oui) => {
    if (oui) { regle(o.w, LW, .26, .6); regle(o.h, LH, .26, .6); regle(o.vr, 1, .18, 1); }
    else { regle(o.w, RW, .32, .8); regle(o.h, RH, .32, .8); regle(o.vr, 0, .26, 1); }
  };
  const vers = (o, on) => { o.on = on; regle(o.cx, on ? CX1 : CX0, .4, .68); regle(o.rail, on ? 1 : 0, .22, 1); };

  /* quelque chose est posé sur le vrai interrupteur (une fenêtre du bas) : ce qu'on trouve en son milieu n'est plus lui ni sa ligne */
  const couvert = s => { const r = s.getBoundingClientRect(); if (!r.width) return true;
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;   /* hors de l'écran : on ne sait pas, on laisse finir */
    const d = document.elementFromPoint(x, y); return !!d && !s.contains(d) && !d.contains(s) && !(s.closest(".v9l,.ligne") || s).contains(d); };
  let dernier = 0;
  const boucle = t => {
    const o = G; if (!o) return;
    const dt = Math.min(.032, Math.max(.001, (t - (dernier || t)) / 1000)) || .016; dernier = t;
    const s = vrai(o);
    if (!s) return termine(o);
    /* 16/12 (Marie : « le bouton on/off reste sur l'écran », sur « Tes clientes te contactent comment ? ») : le toucher a ouvert une fenêtre
       par-dessus l'interrupteur ; le double, posé au-dessus de tout, restait dessiné sur la fenêtre. Doigt levé et interrupteur recouvert : il s'en va. */
    if (!o.doigt && couvert(s)) return termine(o);
    for (let i = 0; i < 4; i++) { const q = dt / 4; if (!o.suit) pas(o.cx, q); pas(o.w, q); pas(o.h, q); pas(o.vr, q); pas(o.rail, q); }
    /* le doigt est levé et la loupe arrive : elle redevient le rond blanc */
    if (!o.doigt && o.vr.c === 1 && (Math.abs(o.cx.x - o.cx.c) < 5 || t - o.lacheA > 260)) loupe(o, false);
    /* placé exactement sur le vrai interrupteur (même s'il a bougé ou si l'écran est zoomé) */
    const r = s.getBoundingClientRect(), z = r.width / (s.offsetWidth || W) || 1;
    o.g.style.transform = `translate(${r.left}px,${r.top}px) scale(${z})`;
    /* l'élan étire un peu la loupe dans le sens où elle va */
    const et = Math.min(9, Math.abs(o.cx.v) * .02 * o.vr.x);
    const w = o.w.x + et, h = o.h.x - et * .35, cx = o.cx.x;
    const vr = borne(o.vr.x), ro = borne(o.rail.x);
    o.lueur.style.cssText = `width:${w}px;height:${h}px;left:${cx - w / 2}px;top:${14 - h / 2}px;opacity:${vr}`;
    o.railOn.style.opacity = ro; dessine(o, cx, w, h, vr, ro);
    /* fini : plus de doigt, tout est posé, et le vrai interrupteur est bien du même côté */
    if (!o.doigt && o.vr.c === 0 && [o.cx, o.w, o.h, o.vr, o.rail].every(calme)) {
      const vraiOn = est(s);
      if (vraiOn !== o.on && t - o.lacheA < 1500) { vers(o, vraiOn); }   /* l'appli a refusé (ou a mis du temps) : on revient */
      else return termine(o);
    }
    requestAnimationFrame(boucle);
  };
  const lance = () => { dernier = 0; requestAnimationFrame(boucle); };

  /* ---------- le doigt ---------- */
  const vibre = () => { try { window.vibreInter && window.vibreInter(); } catch (e) {} };
  let P = null;   /* { x0, y0, z, cx0, bouge } */
  const trouve = e => { const c = e.target.closest ? e.target : null; if (!c) return null; const s = c.closest(RAILS); if (s) return s;
    const l = c.closest(LIGNES), q = l && l.querySelector(RAILS); if (!q) return null;   /* le doigt est sur la ligne : le verre seulement s'il est posé sur l'interrupteur */
    const r = q.getBoundingClientRect(); return e.clientX > r.left - 8 && e.clientX < r.right + 8 && e.clientY > r.top - 10 && e.clientY < r.bottom + 10 ? q : null; };
  RAC.addEventListener("pointerdown", e => {
    const s = trouve(e); if (!s || s.disabled || hote(s).disabled || (e.button && e.button !== 0) || doux.matches) return;
    if (G) termine(G);
    G = cree(s); loupe(G, true); lance();
    const r = s.getBoundingClientRect();
    P = { x0: e.clientX, y0: e.clientY, z: (r.width / (s.offsetWidth || W)) || 1, cx0: G.cx.x, bouge: false, cote: G.on };
  }, true);
  addEventListener("pointermove", e => {
    if (!P || !G) return; const dx = e.clientX - P.x0, dy = e.clientY - P.y0;
    if (!P.bouge && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {   /* elle fait défiler l'écran : on laisse tout comme avant */
      G.doigt = false; G.lacheA = performance.now(); G.suit = false; vers(G, est(G.s)); loupe(G, false); P = null; return; }
    if (P.bouge || Math.abs(dx) > 6) {
      if (!P.bouge) { P.bouge = true; P.x0 = e.clientX; P.cx0 = G.cx.x; }   /* départ sans saut */
      let cx = P.cx0 + (e.clientX - P.x0) / P.z;
      if (cx < CX0) cx = CX0 + elastique(cx - CX0); else if (cx > CX1) cx = CX1 + elastique(cx - CX1);
      const t = performance.now(), avant = G.cx.x;
      G.cx.v = (cx - avant) / Math.max(.008, (t - (G.tm || t)) / 1000); G.tm = t;
      G.cx.x = cx; G.cx.c = cx; G.suit = true;
      const cote = cx > MIL; regle(G.rail, cote ? 1 : 0, .22, 1);   /* le rail change de couleur quand la loupe passe le milieu… */
      if (cote !== P.cote) { P.cote = cote; vibre(); }   /* …et ça vibre à cet instant */
    }
  }, true);
  const leve = e => {
    if (!P || !G) { P = null; return; }
    const o = G, p = P; P = null;
    o.doigt = false; o.suit = false; o.lacheA = performance.now();
    const avant = est(o.s), h = hote(o.s);
    if (p.bouge) {
      /* glissé : on bascule seulement si la loupe a passé le milieu (en tenant compte de l'élan) */
      const fin = o.cx.x + o.cx.v * .08 > MIL;
      vers(o, fin); if (fin !== p.cote) vibre();   /* basculé par l'élan, la loupe n'avait pas passé le milieu sous le doigt */
      if (fin !== avant && e.type === "pointerup" && !o.s.disabled && !h.disabled) { h._swVibre = 1; o.s.click(); h._swVibre = 0; }   /* déjà vibré : ce clic-là ne vibre pas (apple.js) */
      h._swPasClic = Date.now();   /* sur iPhone, un doigt qui a bougé ne fait pas de « clic » : on l'a fait nous-mêmes */
    } else if (e.type === "pointerup") {
      vers(o, !avant);   /* toucher simple : le clic de l'appli arrive juste après */
    } else { vers(o, avant); }
  };
  addEventListener("pointerup", leve, true);
  addEventListener("pointercancel", leve, true);
  /* un glissé ne doit pas basculer une deuxième fois avec le « clic » qui peut suivre */
  const pasClic = e => { const n = e.isTrusted && e.composedPath().find(x => x._swPasClic); return n && Date.now() - n._swPasClic < 600 ? n : null; };
  window.__interDejaFait = e => !!pasClic(e) || e.composedPath().some(x => x._swVibre);   /* apple.js : ne pas vibrer deux fois */
  if (!APPLI) {   /* Personnaliser est dans un cadre : c'est l'appli autour qui fait vibrer l'iPhone (apple.js écoute « vibre ») */
    window.vibreInter = () => { if (parent !== window) (location.hostname === "loginail.fr" ? ["https://app.loginail.fr", "capacitor://localhost"] : [location.origin]).forEach(o => { try { parent.postMessage({ loginail: "vibre" }, o); } catch (x) {} }); };
    addEventListener("click", e => { const l = e.target.closest && e.target.closest(".adr-sw,.interr"); if (l && !l.disabled && !window.__interDejaFait(e)) vibre(); }, true);
  }
  addEventListener("click", e => { const n = pasClic(e); if (n) { n._swPasClic = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
})();
