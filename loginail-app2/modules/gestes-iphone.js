/* Loginail · D188 (02/12, Marie : « Les 3 », puis « Oui, avec en ligne ») : 3 gestes de l'iPhone. Maquette : site/idees/gestes-apple-0212.html.
   Réglages suivis : compétences « apple-design » et « gestures » (Marie : « Il faut l'utiliser »).
   1 · RETOUR EN GLISSANT DU BORD GAUCHE sur toute fenêtre ouverte par-dessus l'écran (fiche cliente, fiche RDV, Mon salon…) :
       la fenêtre suit le doigt 1 pour 1 (là où on l'a attrapée) ; l'écran de derrière revient en même temps (il se redresse et s'éclaircit,
       calculé à partir de la même position : jamais en décalage) ; on lâche après 35 % de la largeur OU d'un geste rapide → retour, sinon elle revient.
       Au lâcher, un ressort part à la vitesse du doigt ; on peut la rattraper en plein vol. Petite barre rose qui clignote au bord les 3 premières fois.
   2 · LE TITRE QUI MONTE (D329, 17/12, Marie : « Je garde B » ; maquette site/idees/haut-appli-1712, téléphone B) — Accueil, Clientèle, Mon site, Réglages :
       en faisant défiler, le grand titre suit le doigt 1 pour 1, rétrécit et va se poser au milieu d'une bande en verre (« 17 décembre » devient
       « Jeudi 17 décembre » en route) ; sous lui, une ligne utile (Accueil « 7 clientes, 280 € à encaisser », Clientèle « 45 fiches », Mon site
       « En ligne » avec un point vert fixe, Réglages le nom du salon). Toucher la bande = remonter en haut. Planning : il garde son haut à lui.
   3 · APPUI LONG (0,45 s) SUR UN RENDEZ-VOUS : « tic », écran flouté, la carte se soulève, menu Appeler / Envoyer un SMS / Déplacer / Annuler le rendez-vous
       (ce sont les boutons qui existent déjà dans l'appli). Bouger le doigt avant 0,45 s = rien. Dans le Planning, si on bouge APRÈS l'ouverture,
       le menu se referme et le rendez-vous suit le doigt (glisser pour déplacer, comme avant). Toucher à côté (ou Échap) = fermer.
       Sur une CLIENTE : le menu qui existait (Épingler · Modifier · Supprimer, modules/epingle.js) prend le même dessin, avec Appeler / SMS en plus.
   « Réduire les animations » : le doigt est toujours suivi (c'est elle qui bouge), mais au lâcher plus de ressort : un court fondu. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const tic2 = g => { try { window.tic && window.tic(g); } catch (e) {} };
  const zoomDe = () => { const r = E.getBoundingClientRect(); return E.offsetWidth ? r.width / E.offsetWidth : 1; };
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));

  const CSS = `
/* 1 · la barre du bord */
#E .gi-indice{position:absolute;left:5px;top:50%;width:4px;height:64px;margin-top:-32px;border-radius:4px;background:color-mix(in srgb,var(--v-acc,#B5475E) 45%,transparent);
  z-index:90;pointer-events:none;opacity:0;animation:gi-indice 2.2s .45s ease-in-out 2}
@keyframes gi-indice{0%,100%{opacity:0;transform:translateX(0)}30%{opacity:1}60%{opacity:1;transform:translateX(12px)}}
/* 2 · D329 « le titre qui monte » : la bande en verre (sous l'encoche + 52 px), la ligne utile, le grand titre qui vole (couleurs de l'appli de la pro) */
#E .gi-bande{position:absolute;left:0;right:0;top:0;z-index:60;height:calc(env(safe-area-inset-top,0px) + 52px);pointer-events:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .gi-bande.gi-vu{pointer-events:auto}
#E .gi-verre{position:absolute;inset:0;opacity:0;background:color-mix(in srgb,var(--n9-fond,var(--v-c,#EEF3F8)) 84%,transparent);
  -webkit-backdrop-filter:blur(22px) saturate(180%);backdrop-filter:blur(22px) saturate(180%)}
#E .gi-verre::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(28,43,75,.07);opacity:calc(1 - var(--gi-acc,0))}
#E .gi-t2{position:absolute;left:56px;right:56px;top:calc(env(safe-area-inset-top,0px) + 28px);display:flex;justify-content:center;align-items:center;gap:6px;
  font:400 13px/18px Jost,sans-serif;letter-spacing:0;color:var(--n9-gris,#6E7A8E);white-space:nowrap;opacity:0}
#E .gi-t2 span{overflow:hidden;text-overflow:ellipsis}
#E .gi-t2 i{width:7px;height:7px;border-radius:50%;background:#2E9D63;flex:none}
#E .gi-vol{position:absolute;left:0;top:0;z-index:61;pointer-events:none;white-space:nowrap;line-height:1.2;display:none;margin:0;padding:0}
#E .gi-vol.on{display:block}
#E .gi-vol .gi-j{display:inline-block;vertical-align:top;overflow:hidden;white-space:pre}
#E.fe .gi-bande{opacity:0!important}
/* 3 · le menu de l'appui long (rendez-vous) et celui des clientes (epingle.js) : même dessin */
.gi-voile,.ep-voile{position:fixed;inset:0;z-index:300;background:rgba(246,243,239,.32)!important;-webkit-backdrop-filter:blur(14px) saturate(140%);backdrop-filter:blur(14px) saturate(140%);
  animation:gi-voile .22s ease-out both}
@keyframes gi-voile{from{opacity:0}}
.gi-carte{position:fixed;z-index:301;margin:0!important;pointer-events:none;transform-origin:center;box-shadow:0 18px 40px rgba(120,60,70,.24)!important;
  transition:transform .4s cubic-bezier(.25,1.25,.5,1),opacity .2s;background-color:#fff}
.gi-menu,.ep-menu{position:fixed;z-index:302!important;width:250px;max-width:calc(100vw - 32px);border-radius:16px!important;padding:0!important;overflow:hidden;
  background:rgba(255,255,255,.94)!important;-webkit-backdrop-filter:blur(24px) saturate(180%);backdrop-filter:blur(24px) saturate(180%);
  box-shadow:0 12px 40px rgba(0,0,0,.18)!important;font-family:Jost,system-ui,sans-serif;
  animation:gi-menu .32s cubic-bezier(.25,1.2,.5,1) both}
@keyframes gi-menu{from{opacity:0;transform:scale(.5)}}
.gi-menu button,.ep-menu button{display:flex!important;justify-content:space-between;align-items:center;gap:10px;width:100%;border:0;border-top:1px solid rgba(30,28,27,.08)!important;
  border-radius:0!important;background:none;font:400 16px Jost,system-ui,sans-serif!important;color:var(--v-fonce,#1E1C1B);padding:13px 16px!important;text-align:left;cursor:pointer}
.ep-menu button{flex-direction:row-reverse}
.gi-menu button:first-child,.ep-menu .ep-nom+button{border-top:0!important}
.gi-menu button:active,.ep-menu button:active{background:rgba(0,0,0,.05)!important}
.gi-menu button svg,.ep-menu button svg{flex:none;width:19px;height:19px}
.gi-menu .gi-sep{height:7px;background:rgba(0,0,0,.05)}
.gi-menu button.rouge,.ep-menu button.rouge{color:#C0392B!important}
.ep-menu .ep-nom{padding:10px 16px 6px!important;font-size:12.5px}
html.gi-tenu,html.gi-tenu *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}
#E [data-rdv].gi-presse{transform:scale(.97);transition:transform .45s cubic-bezier(.2,.8,.2,1)}
#E .gi-leve{visibility:hidden}
@media (prefers-reduced-motion:reduce){
  #E .gi-indice{animation:none;opacity:.8;transition:opacity .4s}
  .gi-voile,.ep-voile,.gi-menu,.ep-menu{animation-name:gi-voile!important;animation-duration:.15s!important}
  .gi-carte{transition:none}
  #E [data-rdv].gi-presse{transform:none}
}
@media (prefers-reduced-transparency:reduce){
  #E .gi-verre{background:var(--n9-fond,var(--v-c,#EEF3F8));-webkit-backdrop-filter:none;backdrop-filter:none}
  .gi-voile,.ep-voile{background:rgba(246,243,239,.9)!important;-webkit-backdrop-filter:none;backdrop-filter:none}
  .gi-menu,.ep-menu{background:#fff!important;-webkit-backdrop-filter:none;backdrop-filter:none}
}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="gestes-iphone">${CSS}</style>`);

  /* ---------- un ressort (compétence apple-design : « réponse » + « amorti ») qui part de la position et de la vitesse actuelles ---------- */
  function ressort(x0, cible, v0, { amorti = 1, reponse = 0.32 }, image, fin) {
    const k = Math.pow(2 * Math.PI / reponse, 2), c = 4 * Math.PI * amorti / reponse;
    let x = x0, v = v0, t = performance.now(), id = 0, fini = false;
    const pas = now => {
      let dt = Math.min(0.1, (now - t) / 1000); t = now;   /* le ressort suit l'horloge, même si une image arrive en retard */
      while (dt > 0) { const h = Math.min(dt, 1 / 240); v += (-k * (x - cible) - c * v) * h; x += v * h; dt -= h; }
      if (Math.abs(x - cible) < 0.4 && Math.abs(v) < 8) { x = cible; image(x); fini = true; return fin && fin(); }
      image(x); id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return { stop: () => { cancelAnimationFrame(id); fini = true; }, x: () => x, v: () => v, fini: () => fini };
  }
  /* la vitesse au lâcher : les derniers mouvements (≈ 80 ms), pas seulement le dernier */
  const vitesse = h => { const n = h.length; if (n < 2) return 0; const a = h.find(p => h[n - 1].t - p.t <= 80) || h[0], b = h[n - 1]; return b.t > a.t ? (b.x - a.x) / (b.t - a.t) * 1000 : 0; };

  /* ================= 1 · retour en glissant du bord gauche ================= */
  const BORD = 24;
  let B = null, R = null;          /* B : le doigt ; R : le ressort en cours */
  const pieces = () => ({ f: E.querySelector(".feuille"), voile: E.querySelector(":scope>.voile"), vue: E.querySelector(":scope>.vue.on"), ong: E.querySelector(":scope>.ong") });
  const largeur = () => E.offsetWidth || 393;
  /* une seule position → tout le reste en découle (la fenêtre, le voile, l'écran de derrière) */
  /* 14/12 : la place de départ de la fenêtre, lue sur elle (fenêtre de verre : translateY(-50%) ; page « Partager mes dispos » : aucune).
     Écrit en « important » : la page « Partager mes dispos » (v9-rdv.js) bloque sinon tout déplacement (transform:none!important), elle ne suivait pas le doigt. */
  let BASE = "";
  function pose(x) {
    const { f, voile, vue, ong } = pieces(); if (!f) return;
    const p = borne(x / largeur(), 0, 1);
    f.style.setProperty("transition", "none", "important"); f.style.setProperty("transform", `translateX(${x}px)${BASE}`, "important");
    if (voile) { voile.style.transition = "none"; voile.style.opacity = String(1 - p); }
    const fond = `scale(${0.93 + 0.07 * p}) translateY(${-6 * (1 - p)}px)`;
    if (vue) { vue.style.transition = "none"; vue.style.transform = fond; vue.style.borderRadius = 22 * (1 - p) + "px"; }
    if (ong) { ong.style.transition = "none"; ong.style.transform = fond; }
  }
  function nettoie() {
    const { f, voile, vue, ong } = pieces();
    [voile, vue, ong].forEach(el => { if (el) { el.style.transition = "none"; el.style.transform = ""; el.style.opacity = ""; el.style.borderRadius = ""; } });
    if (f) { f.style.setProperty("transition", "none", "important"); f.style.transform = ""; }
    void E.offsetWidth;
    [f, voile, vue, ong].forEach(el => { if (el) el.style.transition = ""; });
  }
  function lache(v) {
    const W = largeur(), x = B.x, va = v;
    B = null; document.documentElement.classList.remove("gi-tenu");
    const part = x > W * 0.35 || (va > 500 && x > 8);   /* loin, ou un geste rapide */
    if (doux.matches) {   /* réduire les animations : pas de ressort, un court fondu */
      if (part) { const { f } = pieces(); if (f) { f.style.setProperty("transition", "opacity .18s", "important"); f.style.opacity = "0"; } setTimeout(() => { E.__giFerme = Date.now(); ferme(); requestAnimationFrame(() => { nettoie(); const g = pieces().f; if (g) g.style.opacity = ""; }); }, 180); }
      else nettoie();
      return;
    }
    if (part) {
      R = ressort(x, W + 24, Math.max(va, 600), { amorti: 1, reponse: 0.3 }, pose, () => {
        R = null; pose(W + 24);
        E.__giFerme = Date.now();                  /* 14/12 : vitre-bas.js ne la fait pas revenir pour la rentrer dans le rond */
        ferme();                                   /* la fenêtre est déjà sortie : on la range sans qu'elle redescende */
        requestAnimationFrame(nettoie);
      });
    } else {
      /* retour : rapide, sans rebond (rien n'a été lancé) */
      R = ressort(x, 0, va, { amorti: 1, reponse: 0.28 }, pose, () => { R = null; nettoie(); });
    }
  }
  const dansFeuille = t => t && t.closest && t.closest(".feuille") && E.contains(t);
  function debutBord(x, y, cible, e) {
    if (!E.classList.contains("fe") || !dansFeuille(cible)) return false;
    const z = zoomDe(), gx = (x - E.getBoundingClientRect().left) / z;
    if (R && !R.fini()) {   /* rattrapée en plein vol : on repart de là où elle est */
      const x0 = R.x(); R.stop(); R = null;
      B = { x0: x, y0: y, base: x0, x: x0, on: true, h: [{ x: x0, t: performance.now() }] };
      document.documentElement.classList.add("gi-tenu"); return true;
    }
    /* 17/12 : les jours de « Nouveau rendez-vous » glissent d'une semaine à l'autre : la fenêtre ne part pas avec eux */
    if (cible.closest(".nr-bande, .nr-pg")) return false;   /* 18/12 : le petit planning de l'heure aussi (périodes d'à côté) */
    /* 14/12 : la page « Partager mes dispos » se referme en glissant à droite de partout, pas seulement depuis le bord (mes-dispos.js dit où) */
    if (gx > BORD && !(window.__mdGlisseFerme && window.__mdGlisseFerme(cible))) return false;
    B = { x0: x, y0: y, base: 0, x: 0, on: false, h: [] }; return false;
  }
  function bougeBord(x, y, e) {
    if (!B) return;
    const z = zoomDe(), dx = (x - B.x0) / z, dy = (y - B.y0) / z;
    if (!B.on) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { B = null; return; }   /* elle fait défiler la fenêtre */
      if (dx < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      B.on = true; B.x0 = x; document.documentElement.classList.add("gi-tenu");
      { const f = pieces().f, t = f ? getComputedStyle(f).transform : "none"; BASE = t && t !== "none" ? " " + t : ""; }    /* à partir d'ici, plus de saut : on part de 0 */
      const i = E.querySelector(".gi-indice"); if (i) i.remove();
    }
    if (e.cancelable) e.preventDefault(); e.stopPropagation();
    const brut = B.base + (x - B.x0) / z;
    B.x = brut < 0 ? -Math.sqrt(-brut) * 2 : brut;   /* trop à gauche : ça résiste (élastique) */
    B.h.push({ x: B.x, t: performance.now() }); if (B.h.length > 8) B.h.shift();
    pose(B.x);
  }
  function finBord(e) {
    if (!B) return; if (!B.on) { B = null; return; }
    if (e && e.cancelable) e.preventDefault(); if (e) e.stopPropagation();
    lache(vitesse(B.h));
  }
  /* au doigt (iPhone) : sur la fenêtre, en premier, pour passer avant « glisser vers le bas pour fermer » et les autres gestes */
  addEventListener("touchstart", e => { if (e.touches.length !== 1) { B = null; return; } const t = e.touches[0]; if (debutBord(t.clientX, t.clientY, e.target, e)) e.stopPropagation(); }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (B) bougeBord(e.touches[0].clientX, e.touches[0].clientY, e); }, { capture: true, passive: false });
  addEventListener("touchend", finBord, { capture: true, passive: false });
  addEventListener("touchcancel", () => { if (B && B.on) lache(0); B = null; }, true);
  /* à la souris (ordinateur) */
  addEventListener("mousedown", e => { if (!e.button) debutBord(e.clientX, e.clientY, e.target, e); }, true);
  addEventListener("mousemove", e => { if (B) bougeBord(e.clientX, e.clientY, e); }, true);
  addEventListener("mouseup", e => { if (B && B.on) { finBord(e); avaleClic = Date.now(); } else B = null; }, true);
  let avaleClic = 0;
  addEventListener("click", e => { if (Date.now() - avaleClic < 400) { e.stopPropagation(); e.preventDefault(); avaleClic = 0; } }, true);

  /* 03/12 (Marie : « le trait pour swipe à droite, il sert à rien, pour fermer elle baisse son doigt ») : plus de petite barre au bord gauche ; le geste reste */

  /* ================= 2 · D329 « le titre qui monte » (maquette : site/idees/haut-appli-1712, téléphone B, fonction dessine()) =================
     Le grand titre de l'écran reste à sa place dans la page (pour VoiceOver, juste rendu invisible) ; une copie (.gi-vol), posée par-dessus
     au pixel près, fait le voyage : elle suit le doigt 1 pour 1 (sa hauteur = celle du vrai titre, lue à chaque image du défilement, sans attendre),
     rétrécit et glisse au milieu de la bande, puis reste posée. Tout est calculé à partir de la position du défilement : rien ne bouge tout seul,
     on peut remonter, redescendre, changer d'onglet en plein trajet (chaque écran garde sa place, 14/12) : le titre est toujours au bon endroit. */
  const bande = document.createElement("div"); bande.className = "gi-bande"; bande.setAttribute("role", "button"); bande.setAttribute("aria-label", "Remonter en haut"); bande.setAttribute("aria-hidden", "true");
  bande.innerHTML = '<div class="gi-verre"></div><div class="gi-t2"></div>';
  const verre = bande.firstChild, t2 = bande.lastChild;
  const vol = document.createElement("div"); vol.className = "gi-vol"; vol.setAttribute("aria-hidden", "true");
  const PAGES = /^(acc|cl|si|re)$/;
  const lisse = t => t * t * (3 - 2 * t);
  const nomSalon = () => (S.site && S.site.donnees && S.site.donnees.nom) || ((typeof brouillon === "function" && brouillon()) || {}).nom || "";
  /* la ligne utile sous le titre posé */
  const ligneUtile = k => {
    try {
      if (k === "acc") return { t: typeof window.__ligneHautAcc === "function" ? window.__ligneHautAcc() : "" };
      if (k === "cl") { const n = (S.clientes || []).length; return { t: n ? `${n} fiche${n > 1 ? "s" : ""}` : "" }; }
      if (k === "si") return S.site && S.site.en_ligne ? { t: "En ligne", vert: true } : { t: "Brouillon, toi seule le vois" };
      if (k === "re") return { t: nomSalon() };
    } catch (e) {}
    return { t: "" };
  };
  const metLigne = k => {
    const l = ligneUtile(k), cle = (l.vert ? "•" : "") + l.t;
    if (t2.dataset.cle !== cle) { t2.dataset.cle = cle; t2.textContent = ""; if (l.vert) t2.appendChild(document.createElement("i")); const sp = document.createElement("span"); sp.textContent = l.t; t2.appendChild(sp); }
    return !!l.t;
  };
  let T = null;   /* le titre de l'écran affiché, et ses mesures */
  const rend = t => { if (!t) return; t.el.style.opacity = ""; if (t.lab) t.lab.style.opacity = ""; t.sous.forEach(x => { x.style.opacity = ""; }); };
  const cleDe = (h1, el) => el.textContent + "|" + getComputedStyle(el).fontSize + "|" + E.offsetWidth;
  function prepare(v, h1) {
    const el = h1.querySelector("em") || h1, lab = el !== h1 ? h1.querySelector("small") : null;   /* Accueil : « JEUDI » petit au-dessus, « 17 décembre » en gros */
    const sous = [...h1.parentElement.children].filter(x => x !== h1 && x.tagName === "SMALL");   /* Mon site : « Brouillon, toi seule le vois » */
    const cs = getComputedStyle(el), jour = lab ? lab.textContent.replace(/\s+/g, " ").trim() : "", z = zoomDe() || 1;
    Object.assign(vol.style, { fontFamily: cs.fontFamily, fontWeight: cs.fontWeight, fontSize: cs.fontSize, fontStyle: cs.fontStyle, letterSpacing: cs.letterSpacing,
      textTransform: cs.textTransform, color: cs.color, transform: "none", transformOrigin: "0 0" });
    vol.textContent = "";
    const vt = document.createElement("span"); let j = null;
    if (jour) { j = document.createElement("span"); j.className = "gi-j"; j.textContent = jour + " "; vt.appendChild(j); }
    vt.appendChild(document.createTextNode(el.textContent.replace(/\s+/g, " ").trim()));
    vol.appendChild(vt); vol.classList.add("on");
    let jw = 0; if (j) { j.style.maxWidth = "none"; jw = j.getBoundingClientRect().width / z; j.style.maxWidth = "0px"; j.style.opacity = "0"; }
    const vr = vol.getBoundingClientRect(), tr = vt.getBoundingClientRect();
    const rg = document.createRange(); rg.selectNodeContents(el);
    /* posé dans la bande : 17 px comme la maquette (General Sans) ; LoginailTitre = General Sans agrandie de 20 % (size-adjust 120 %) → 17 / 1,2 */
    const petit = /LoginailTitre/.test(cs.fontFamily) ? 17 / 1.2 : 17;
    return { v, h1, el, lab, sous, j, jw, rg, cle: cleDe(h1, el), fs: parseFloat(cs.fontSize) || 28, petit, c0: cs.color, blanc: !!h1.closest(".v9-blanc"),
      ox: (tr.left - vr.left) / z, oy: (tr.top - vr.top) / z, w0: tr.width / z, h0: tr.height / z, k: v.dataset.p, lu: 0, txt: false };
  }
  const vu = oui => { if (bande.classList.contains("gi-vu") === oui) return; bande.classList.toggle("gi-vu", oui); bande.setAttribute("aria-hidden", oui ? "false" : "true"); };
  const eteint = () => {
    if (T) { rend(T); T = null; }
    vol.classList.remove("on"); verre.style.opacity = "0"; t2.style.opacity = "0"; vu(false); E.style.setProperty("--gi-acc", "0");
  };
  function dessine() {
    if (!bande.isConnected) E.appendChild(bande);
    if (!vol.isConnected) E.appendChild(vol);
    const v = E.querySelector(":scope>.vue.on"), k = v && v.dataset.p;
    /* Planning (son haut à lui), une fenêtre ouverte par-dessus, Mon site en ligne (le panneau qui glisse, glisser-site.js) : pas de titre qui vole */
    const h1 = v && PAGES.test(k) && !E.classList.contains("fe") && !E.classList.contains("gl-si") ? v.querySelector("h1") : null;
    if (!h1) return eteint();
    const el = h1.querySelector("em") || h1;
    if (!T || T.h1 !== h1 || T.v !== v || T.cle !== cleDe(h1, el)) { rend(T); T = prepare(v, h1); }
    const now = Date.now(); if (now - T.lu > 1500) { T.lu = now; T.txt = metLigne(k); }
    const z = zoomDe() || 1, er = E.getBoundingClientRect(), s = v.scrollTop;
    /* 17/12 (Marie : « en bas il y a le rebond, mais en haut il n'y est plus ») : tout en haut (et quand on tire vers le bas), c'est le VRAI titre
       qui se voit : il fait partie de la page, il descend et remonte avec le rebond de l'iPhone sans aucun retard. La copie qui vole ne prend
       le relais que quand on descend dans la page (au repos les deux sont au même pixel : on ne voit pas le passage). Avant : la copie restait
       figée en haut pendant le rebond (l'iPhone ne la prévient pas à chaque image), on aurait dit que le haut ne rebondissait plus. */
    if (s <= 0) {
      vol.style.visibility = "hidden"; rend(T); if (T.j) { T.j.style.maxWidth = "0px"; T.j.style.opacity = "0"; }
      verre.style.opacity = "0"; vu(false); t2.style.opacity = "0"; E.style.setProperty("--gi-acc", "0");
      return;
    }
    vol.style.visibility = "";
    const st = Math.max(0, bande.offsetHeight - 52);                          /* sous l'encoche de l'iPhone */
    const rg = T.rg.getBoundingClientRect(), X0 = (rg.left - er.left) / z, Y0 = (rg.top - er.top) / z;   /* où est le vrai titre, maintenant */
    const fin = T.petit / T.fs, yFin = st + (T.txt ? 6 : (52 - T.h0 * fin) / 2);   /* sa place dans la bande (au milieu s'il n'y a pas de ligne dessous) */
    const D = Math.max(1, Y0 + s - yFin), t = borne(s / D, 0, 1), tt = lisse(t);
    let kj = 0; if (T.j) { kj = borne((t - .55) / .45, 0, 1); T.j.style.maxWidth = (T.jw * kj).toFixed(2) + "px"; T.j.style.opacity = kj.toFixed(3); }
    const sc = 1 + (fin - 1) * tt;
    const w = T.w0 + T.jw * kj, x = X0 + ((E.offsetWidth - w * fin) / 2 - X0) * tt, y = Math.max(yFin, Y0);
    vol.style.transformOrigin = `${T.ox}px ${T.oy}px`;
    vol.style.transform = `translate(${(x - T.ox).toFixed(2)}px,${(y - T.oy).toFixed(2)}px) scale(${sc.toFixed(4)})`;
    if (T.blanc) { const kc = borne((t - .5) / .4, 0, 1); vol.style.color = kc ? `color-mix(in srgb,var(--n9-nuit,#1C2B4B) ${(kc * 100).toFixed(1)}%,${T.c0})` : T.c0; }   /* Mon site : blanc sur la photo, foncé dans la bande */
    T.el.style.opacity = "0";
    if (T.lab) T.lab.style.opacity = (1 - borne(s / 16, 0, 1)).toFixed(3);
    T.sous.forEach(x => { x.style.opacity = (1 - borne(s / 26, 0, 1)).toFixed(3); });
    const pv = borne(s / 14, 0, 1);                                            /* le verre arrive dès que le contenu passe dessous */
    verre.style.opacity = pv.toFixed(3); vu(pv > .5);
    const p2 = T.txt ? borne((s - D + 6) / 22, 0, 1) : 0;                      /* la ligne utile, juste après que le titre s'est posé */
    t2.style.opacity = p2.toFixed(3); t2.style.transform = `translateY(${((1 - p2) * 5).toFixed(1)}px)`;
    /* Clientèle : la recherche reste collée sous la bande, dans le même verre (plus-fin.js) */
    const c = k === "cl" && v.querySelector(".v-cherche");
    E.style.setProperty("--gi-acc", c && s > 0 ? borne(1 - ((c.getBoundingClientRect().top - er.top) / z - bande.offsetHeight) / 8, 0, 1).toFixed(3) : "0");
  }
  /* à chaque image du défilement, tout de suite (pas une image plus tard) : le titre colle au doigt */
  document.addEventListener("scroll", e => { const t = e.target; if (t && t.classList && t.classList.contains("vue") && t.classList.contains("on")) dessine(); }, true);
  /* un autre onglet, un écran redessiné, une fenêtre ouverte : on redessine avant l'image suivante */
  let attend = false;
  const demande = () => { if (attend) return; attend = true; queueMicrotask(() => { attend = false; try { dessine(); } catch (e) {} }); };
  const mo = new MutationObserver(recs => { if (recs.some(r => r.target === E && r.type === "childList")) branche(); demande(); });
  const branche = () => { mo.disconnect(); mo.observe(E, { childList: true, attributes: true, attributeFilter: ["class"] });
    E.querySelectorAll(":scope>.vue").forEach(x => mo.observe(x, { childList: true, attributes: true, attributeFilter: ["class"] })); };
  branche();
  /* toucher la bande = remonter tout en haut (comme la barre d'état de l'iPhone) */
  bande.addEventListener("click", e => { const v = E.querySelector(":scope>.vue.on"); if (!v || !bande.classList.contains("gi-vu")) return; e.stopPropagation(); v.scrollTo({ top: 0, behavior: doux.matches ? "auto" : "smooth" }); });
  addEventListener("resize", demande);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (T) T.cle = ""; demande(); });
  demande();

  /* ================= 3 · l'appui long ================= */
  const TENIR = 450, BOUGE = 10;
  const SVG = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    tel: SVG('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    sms: SVG('<path d="M4 5h16v11H9l-5 4z"/>'),
    dep: SVG('<path d="M4 12h16M15 7l5 5-5 5M9 7L4 12l5 5"/>'),
    ann: SVG('<path d="M6 6l12 12M18 6L6 18"/>')
  };
  /* la copie d'une carte, avec le dessin qu'elle a à sa place (ses styles viennent souvent de l'écran autour : « .pap .pr ») */
  const SAUF = /^(transition|animation|visibility|transform|translate|scale|rotate|will-change|cursor|pointer-events|-webkit-user-select|user-select)/;
  function copie(el) {
    const c = el.cloneNode(true), src = [el, ...el.querySelectorAll("*")], dst = [c, ...c.querySelectorAll("*")];
    src.forEach((n, i) => { const d = dst[i]; if (!d || !d.style) return; const cs = getComputedStyle(n); let t = "";
      for (let k = 0; k < cs.length; k++) { const nom = cs[k]; if (SAUF.test(nom) || (i === 0 && /^(position|left|top|right|bottom|inset|margin|z-index|width|height|zoom)/.test(nom))) continue; t += nom + ":" + cs.getPropertyValue(nom) + ";"; }
      d.setAttribute("style", t); d.removeAttribute("class"); d.removeAttribute("data-rdv"); d.removeAttribute("data-cli"); d.removeAttribute("id"); });
    const z = zoomDe(), rc = el.getBoundingClientRect();
    Object.assign(c.style, { position: "fixed", left: rc.left / z + "px", top: rc.top / z + "px", width: el.offsetWidth + "px", height: el.offsetHeight + "px", margin: "0", zoom: z, transform: "none", boxSizing: "border-box" });
    if (getComputedStyle(el).backgroundColor === "rgba(0, 0, 0, 0)") c.style.backgroundColor = "#fff";
    c.classList.add("gi-carte"); return c;
  }
  let A = null, M = null, avale = 0;   /* A : le doigt posé ; M : le menu ouvert */
  const rdvDe = el => { const id = el && el.dataset.rdv; return id ? ((S.rdv || []).find(x => x.id === id) || (S.cloche || []).find(x => x.id === id)) : null; };
  const cibleRdv = t => {
    const el = t && t.closest && t.closest("[data-rdv]"); if (!el || !E.contains(el) || el.closest(".ong,.gi-menu")) return null;
    const r = rdvDe(el); if (!r || !r.cliente_id) return null;   /* les créneaux bloqués (vacances…) gardent leur propre fiche */
    const tel = r.clientes && r.clientes.telephone, prevu = r.statut === "prevu";
    return tel || prevu ? el : null;
  };
  const stopA = () => { if (!A) return; clearTimeout(A.t); A.el.classList.remove("gi-presse"); A = null; };
  const lien = h => { const a = document.createElement("a"); a.href = h; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); };
  function ferme3(vite) {
    if (!M) return; const m = M; M = null;
    document.documentElement.classList.remove("gi-tenu");
    if (vite || doux.matches) { m.voile.remove(); m.menu.remove(); m.carte.remove(); m.el.classList.remove("gi-leve"); return; }
    m.voile.style.transition = m.menu.style.transition = "opacity .18s"; m.voile.style.opacity = m.menu.style.opacity = "0";
    m.carte.style.transform = "scale(1)";
    setTimeout(() => { m.voile.remove(); m.menu.remove(); m.carte.remove(); m.el.classList.remove("gi-leve"); }, 200);
  }
  function ouvre3(el, x, y) {
    const r = rdvDe(el); if (!r) return; ferme3(true);
    tic2("moyen"); avale = Date.now();
    document.documentElement.classList.add("gi-tenu"); const s = getSelection && getSelection(); if (s) s.removeAllRanges();
    el.classList.remove("gi-presse");
    const z = zoomDe(), rc = el.getBoundingClientRect();
    const voile = document.createElement("div"); voile.className = "gi-voile";
    /* la carte soulevée : une copie posée exactement sur l'originale (même taille, même zoom), qui grossit un peu */
    const carte = copie(el);
    const tel = r.clientes && r.clientes.telephone ? String(r.clientes.telephone).replace(/\s/g, "") : "", prevu = r.statut === "prevu";
    const menu = document.createElement("div"); menu.className = "gi-menu"; menu.setAttribute("role", "menu");
    menu.innerHTML = (tel ? `<button data-gi="tel" role="menuitem">Appeler${IC.tel}</button><button data-gi="sms" role="menuitem">Envoyer un SMS${IC.sms}</button>` : "")
      + (prevu ? `<button data-gi="dep" role="menuitem">Déplacer${IC.dep}</button><div class="gi-sep"></div><button data-gi="ann" class="rouge" role="menuitem">Annuler ${r.cliente_id ? "son" : "le"} rendez-vous${IC.ann}</button>` : "");
    document.body.append(voile, carte, menu);
    el.classList.add("gi-leve");
    /* le menu sort de la carte (sous elle, ou au-dessus s'il n'y a pas la place) */
    const h = menu.offsetHeight, w = menu.offsetWidth, sous = rc.bottom + 12 + h < innerHeight - 20;
    menu.style.top = (sous ? rc.bottom + 12 : Math.max(16, rc.top - 12 - h)) + "px";
    menu.style.left = borne(rc.left, 16, innerWidth - w - 16) + "px";
    menu.style.transformOrigin = (sous ? "top " : "bottom ") + (rc.left + 40 - parseFloat(menu.style.left)) + "px";
    if (!doux.matches) requestAnimationFrame(() => { carte.style.transform = "scale(1.04)"; });
    M = { el, voile, menu, carte, r, x, y, tel };
    voile.addEventListener("click", e => { e.stopPropagation(); if (Date.now() - avale < 450) return; ferme3(); });   /* 17/12 : le « clic » du doigt qui vient de se lever ne referme pas le menu qu'il a ouvert */
    menu.addEventListener("click", e => {
      const b = e.target.closest("[data-gi]"); if (!b) return; e.stopPropagation();
      const k = b.dataset.gi, id = r.id; ferme3(true);
      if (k === "tel") return lien("tel:" + tel);
      if (k === "sms") return lien("sms:" + tel);
      /* Déplacer / Annuler : on ouvre la fiche du rendez-vous et on touche le vrai bouton (tout ce qui existe derrière reste pareil : frais, « qui annule ? »…) */
      if (typeof feuilleRdv === "function") feuilleRdv(id);
      setTimeout(() => {
        const sel = k === "dep" ? `.feuille [data-a="decaler"][data-id="${id}"]` : `.feuille [data-a="statut"][data-s="annule"][data-id="${id}"]`;
        const bt = E.querySelector(sel) || E.querySelector(k === "dep" ? '.feuille [data-a="decaler"]' : '.feuille [data-s="annule"]');
        if (bt) bt.click();
      }, 80);
    });
  }
  const debutA = (t, x, y) => {
    if (M || E.classList.contains("fe") && !(t.closest && t.closest(".feuille"))) return;
    const el = cibleRdv(t); if (!el) return;
    stopA(); el.classList.add("gi-presse");
    /* 17/12 (Marie : « quand j'appuie sur le rendez-vous, je le vois plus, la seule chose que je vois c'est Appeler, Envoyer un SMS, Déplacer ») :
       dans le Planning, un rendez-vous qu'on peut glisser se soulève quand elle reste appuyée, SANS menu (elle voit ce qu'elle déplace) ;
       le menu s'ouvre seulement si elle lâche sans avoir bougé. Ailleurs (Accueil…), le menu s'ouvre comme avant. */
    const glissable = !!el.closest(".pap,.av-g") && (rdvDe(el) || {}).statut === "prevu";
    A = { el, x, y, t: setTimeout(() => {
      if (glissable && A) { A.tenu = true; A.el.classList.remove("gi-presse"); return; }
      const a = A; A = null; if (a && a.el.isConnected) ouvre3(a.el, a.x, a.y); }, TENIR) };
  };
  const bougeA = (x, y) => {
    if (A) { A.lx = x; A.ly = y; }
    if (A && Math.hypot(x - A.x, y - A.y) > BOUGE) stopA();   /* bouger avant 0,45 s = on n'ouvre pas (elle fait défiler, ou glisse la journée) */
    /* menu ouvert dans le Planning et le doigt part : le menu se ferme, le rendez-vous suit le doigt (déplacer, comme avant) */
    else if (M && M.x != null && Math.hypot(x - M.x, y - M.y) > BOUGE && M.el.closest(".pap,.av-g") && (M.el.classList.contains("su-tient") || M.el.classList.contains("sg-tient"))) ferme3(true);
  };
  const finA = () => { const a = A; stopA(); if (M) { M.x = M.y = null; }
    if (a && a.tenu && a.el.isConnected && Math.hypot((a.lx ?? a.x) - a.x, (a.ly ?? a.y) - a.y) < 7) ouvre3(a.el, null, null); };   /* 17/12 : lâché sans bouger après l'appui long = le menu */
  addEventListener("touchstart", e => { if (e.touches.length === 1) debutA(e.target, e.touches[0].clientX, e.touches[0].clientY); else stopA(); }, { capture: true, passive: true });
  addEventListener("touchmove", e => bougeA(e.touches[0].clientX, e.touches[0].clientY), { capture: true, passive: true });
  addEventListener("touchend", finA, true); addEventListener("touchcancel", finA, true);
  addEventListener("mousedown", e => { if (!e.button) debutA(e.target, e.clientX, e.clientY); }, true);
  addEventListener("mousemove", e => { if (A || M) bougeA(e.clientX, e.clientY); }, true);
  addEventListener("mouseup", finA, true);
  document.addEventListener("scroll", () => stopA(), true);
  /* le doigt qui se lève après l'appui long n'ouvre pas la fiche ; pas de menu « Copier » de l'iPhone */
  addEventListener("click", e => { if (avale && Date.now() - avale < 900 && !(e.target.closest && e.target.closest(".gi-menu,.gi-voile"))) { e.stopPropagation(); e.preventDefault(); avale = 0; } }, true);
  addEventListener("contextmenu", e => { if (e.target.closest && (e.target.closest("#E [data-rdv]") || e.target.closest(".gi-menu,.gi-voile"))) e.preventDefault(); }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && M) ferme3(); });
  /* un nouveau dessin de l'écran sous le menu : la carte d'origine a changé, on referme proprement */
  new MutationObserver(() => { if (M && !M.el.isConnected) ferme3(true); }).observe(E, { childList: true, subtree: true });

  /* ---------- sur une cliente : le menu d'epingle.js prend le même dessin, avec Appeler / SMS en plus, et la ligne se soulève ---------- */
  let CL = null;
  new MutationObserver(ms => {
    for (const m of ms) {
      for (const n of m.addedNodes) if (n.nodeType === 1 && n.classList.contains("ep-menu")) habilleEp(n);
      for (const n of m.removedNodes) if (n.nodeType === 1 && n.classList.contains("ep-menu") && CL) { CL.carte.remove(); CL.el.classList.remove("gi-leve"); CL = null; }
    }
  }).observe(document.body, { childList: true });
  function habilleEp(menu) {
    tic2("moyen");
    const b0 = menu.querySelector("[data-ep]"), id = b0 && b0.dataset.id, c = id && (S.clientes || []).find(x => x.id === id);
    const tel = c && c.telephone ? String(c.telephone).replace(/\s/g, "") : "";
    if (tel) {
      const nom = menu.querySelector(".ep-nom");
      (nom || menu.firstChild).insertAdjacentHTML(nom ? "afterend" : "beforebegin", `<button data-gi-cl="tel">${IC.tel}Appeler</button><button data-gi-cl="sms">${IC.sms}Envoyer un SMS</button>`);
      menu.querySelectorAll("[data-gi-cl]").forEach(b => b.addEventListener("click", e => {
        e.stopPropagation(); const v = document.querySelector(".ep-voile"); if (v) v.click(); else menu.remove();
        lien((b.dataset.giCl === "tel" ? "tel:" : "sms:") + tel);
      }));
    }
    /* la ligne de la cliente se soulève au-dessus du flou */
    const el = id && [...E.querySelectorAll(`.vue.on .cli[data-cli="${id}"]`)].find(x => x.getBoundingClientRect().height > 0 && x.getBoundingClientRect().top < innerHeight);
    if (!el) return;
    el.classList.remove("ep-tenu"); const rc = el.getBoundingClientRect(), carte = copie(el); carte.style.backgroundColor = "#fff"; carte.style.borderRadius = "14px";
    menu.before(carte); el.classList.add("gi-leve"); CL = { carte, el };
    /* le menu reste juste sous (ou au-dessus de) la ligne, sans la cacher */
    const h = menu.offsetHeight, sous = rc.bottom + 10 + h < innerHeight - 20;
    menu.style.top = (sous ? rc.bottom + 10 : Math.max(16, rc.top - 10 - h)) + "px";
    if (!doux.matches) requestAnimationFrame(() => { carte.style.transform = "scale(1.03)"; });
  }
})();
