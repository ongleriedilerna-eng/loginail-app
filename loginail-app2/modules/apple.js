/* ===== 01/12 (Marie : « les clics d'Apple… quand tu cliques sur un bouton, il y a un truc différent ») =====
   Ce qui fait « Apple » au toucher, chargé en DERNIER :
   1 · le petit « tic » de l'iPhone (vibration très légère) : interrupteur, onglet du bas, « ✓ » réussi.
       Il passe par Capacitor Haptics : rien dans Safari, il marchera dans l'appli iPhone dès le prochain dépôt
       TestFlight qui contient @capacitor/haptics (loginail-iphone) ; en attendant, rien ne se passe, sans erreur.
   2 · l'icône de l'onglet touché fait un petit rebond (comme les icônes de l'iPhone).
   3 · iOS n'allume :active (l'appui) que si la page écoute le toucher : on l'écoute, sans rien faire. */
(function () {
  const H = () => { const c = window.Capacitor; return c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.Haptics; };
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  /* 02/12 (Marie : « enlève le truc qui vibre, ça sert à rien, y a pas ça dans les autres applis de réservation ») : plus aucune vibration,
     ni le « tic » d'Apple ni les petites vibrations des gestes (navigator.vibrate). Pour les remettre : SANS_VIBRER = false. */
  const SANS_VIBRER = true;
  const vib0 = navigator.vibrate ? navigator.vibrate.bind(navigator) : null;   /* gardée pour vibreDeplace (Android) */
  /* 16/12 (Marie : « quand on bouge une pause ou un rendez-vous, c'est important, faut vraiment qu'on ait un effet de vibration ») :
     SEULE exception à « plus aucune vibration » : déplacer un rendez-vous ou une pause dans le Planning (Jour, 3 jours, Semaine).
     Comme le Calendrier de l'iPhone : un petit coup quand on l'attrape, un « cran » à chaque quart d'heure ou jour franchi,
     un coup quand on le pose, et une vibration « non » si la place est prise.
     iPhone : seulement dans l'appli (Capacitor Haptics, déjà dans l'appli iPhone) ; Safari sur iPhone ne sait pas vibrer. Android : navigator.vibrate. */
  let dernierCran = 0, tenu = false;
  window.vibreDeplace = function (k) {
    const h = H(), c = window.Capacitor;
    try {
      if (k === "cran") { const t = Date.now(); if (t - dernierCran < 35) return; dernierCran = t; }
      if (h) {
        if (k === "prend") { h.impact({ style: "MEDIUM" }); if (h.selectionStart) { h.selectionStart(); tenu = true; } }
        else if (k === "cran") { if (h.selectionChanged) h.selectionChanged(); else h.impact({ style: "LIGHT" }); }
        else if (k === "pose") { if (tenu && h.selectionEnd) h.selectionEnd(); tenu = false; h.impact({ style: "LIGHT" }); }
        else if (k === "non") { if (tenu && h.selectionEnd) h.selectionEnd(); tenu = false; h.notification({ type: "WARNING" }); }
        else if (k === "lache") { if (tenu && h.selectionEnd) h.selectionEnd(); tenu = false; }
        return;
      }
      if (c && c.isNativePlatform && c.isNativePlatform()) return;
      if (vib0) vib0(k === "prend" ? 15 : k === "cran" ? 5 : k === "pose" ? 10 : k === "non" ? [20, 60, 20] : 0);
    } catch (e) {}
  };
  /* 20/12 (Marie : « je veux que ça vibre quand je suis dans jour, trois jours, semaine, mois, et aussi dans la roue de décembre,
     janvier… ») : 2e exception. Un « cran » comme la roue de l'heure de l'iPhone, à chaque ligne qui passe au milieu des 2 roues
     du Planning (mois, affichage) et quand elle choisit Jour / 3 jours / Semaine / Mois. Même chemin que vibreDeplace. */
  let dernierCranR = 0;
  window.vibreCran = function () {
    const h = H(), c = window.Capacitor, t = Date.now();
    if (t - dernierCranR < 35) return; dernierCranR = t;
    try {
      if (h) { if (h.selectionChanged && h.selectionStart) { h.selectionStart(); h.selectionChanged(); if (h.selectionEnd) h.selectionEnd(); } else h.impact({ style: "LIGHT" }); return; }
      if (c && c.isNativePlatform && c.isNativePlatform()) return;
      if (vib0) vib0(5);
    } catch (e) {}
  };
  /* 24/12 (Marie : « il y a une petite vibration dans un iPhone quand on appuie [Mon fond en haut] et nous on l'a pas fait, faut qu'on le fasse ») :
     3e exception, les interrupteurs. La même que celle d'Apple : un seul coup léger (UIImpactFeedbackStyleLight, comme l'interrupteur de
     Safari : code public de WebKit, PageClientImplIOS.mm, performSwitchHapticFeedback), au moment où il bascule. */
  let dernierInter = 0;
  window.vibreInter = function () {
    const h = H(), c = window.Capacitor, t = Date.now();
    if (t - dernierInter < 60) return; dernierInter = t;
    try {
      if (h) { h.impact({ style: "LIGHT" }); return; }
      if (c && c.isNativePlatform && c.isNativePlatform()) return;
      if (vib0) vib0(10);
    } catch (e) {}
  };
  /* Personnaliser (loginail.fr, dans un cadre) ne peut pas faire vibrer l'iPhone lui-même : il nous le demande */
  addEventListener("message", m => { if ((m.origin === "https://loginail.fr" || m.origin === location.origin) && m.data && m.data.loginail === "vibre") window.vibreInter(); });
  if (SANS_VIBRER) try { Object.defineProperty(navigator, "vibrate", { value: () => false, configurable: true }); } catch (e) {}
  window.tic = function (genre) {
    const h = H(); if (!h || SANS_VIBRER) return;
    try {
      if (genre === "succes") h.notification({ type: "SUCCESS" });
      else if (genre === "choix") h.selectionChanged ? (h.selectionStart && h.selectionStart(), h.selectionChanged(), h.selectionEnd && h.selectionEnd()) : h.impact({ style: "LIGHT" });
      else h.impact({ style: genre === "moyen" ? "MEDIUM" : "LIGHT" });
    } catch (e) {}
  };

  /* 3 · l'appui s'allume sous le doigt sur iPhone */
  document.addEventListener("touchstart", () => {}, { passive: true });

  const E = document.getElementById("E"); if (!E) return;
  addEventListener("click", e => {   /* sur la fenêtre : premier-jour.js arrête le clic avant #E */
    /* le chemin du clic, gardé même si l'écran vient d'être redessiné (premier-jour.js redessine avant nous) */
    const ch = (e.composedPath ? e.composedPath() : []).filter(n => n && n.nodeType === 1);
    if (!ch.includes(E)) return;
    const de = sel => ch.find(n => n.matches && n.matches(sel));
    const ong = de(".ong button");
    if (ong) {
      tic("choix");
      const i = ong.querySelector("svg:not([style*='display: none'])") || ong.firstElementChild;
      if (i && !doux.matches) { ong.classList.remove("rebond"); void ong.offsetWidth; ong.classList.add("rebond"); setTimeout(() => ong.classList.remove("rebond"), 450); }
      return;
    }
    /* un interrupteur, ou la ligne entière quand c'est elle qu'on touche (mois ouverts, horaires, anniversaire, maximum de clientes…) */
    const sw = de(".sw,[role=switch],.v9m-ok,.pph-m") || (de("button") && de("button").querySelector(".jc-sw"));
    if (!sw || sw.disabled) return;
    if (window.__interDejaFait && window.__interDejaFait(e)) return;   /* glissé du doigt : déjà vibré au milieu */
    vibreInter();
  }, true);

  /* 4 · la barre du bas (D185) : plus fine quand on descend (dans n'importe quel bloc qui défile de l'écran, ex. la vue Jour),
         revient quand on remonte, en haut de l'écran ou en touchant un onglet ; la pastille rose glisse vers l'onglet choisi */
  const y0 = new WeakMap();
  /* 14/12 (vidéos : « plus un écran sert souvent, moins il bouge ») : seulement quand c'est le DOIGT (ou la molette) qui fait défiler.
     Quand l'appli défile toute seule (toucher un autre jour du Planning la met à la bonne heure), la barre ne bouge pas. */
  let doigt = 0; const bouge = () => { doigt = Date.now(); };
  addEventListener("touchmove", bouge, { capture: true, passive: true }); addEventListener("touchend", bouge, { capture: true, passive: true });
  addEventListener("wheel", bouge, { capture: true, passive: true });
  /* 24/12 (Marie : « jour, 3 jours, semaine, mois […] quand je glisse, ça fait changer la taille de la barre, petit, grand ») :
     dans le Planning, la barre garde toujours sa taille, dans les 4 vues ; ailleurs (Accueil, Clientes…) elle rapetisse toujours en descendant */
  const barreFixe = () => { const oui = typeof S !== "undefined" && S.onglet === "ag"; if (oui && E.classList.contains("bas-petit")) E.classList.remove("bas-petit"); return oui; };
  document.addEventListener("scroll", e => {
    const v = e.target; if (!v || !v.closest || !E.contains(v) || v.closest(".ong,.feuille,.voile")) return;
    if (barreFixe()) { y0.set(v, v.scrollTop); return; }
    const y = v.scrollTop, d = y - (y0.get(v) || 0);
    if (Date.now() - doigt > 1500) { if (y < 30) E.classList.remove("bas-petit"); y0.set(v, y); return; }
    if (y > v.scrollHeight - v.clientHeight) return;   /* 09/12 : le rebond de l'iPhone en bas de la liste ne fait pas revenir la barre */
    if (y < 30) { E.classList.remove("bas-petit"); y0.set(v, y); return; }
    if (d > 6) { E.classList.add("bas-petit"); y0.set(v, y); }
    else if (d < -10) { E.classList.remove("bas-petit"); y0.set(v, y); }
  }, true);
  addEventListener("click", e => { const ch = e.composedPath ? e.composedPath() : []; if (ch.some(n => n && n.classList && n.classList.contains("ong"))) E.classList.remove("bas-petit"); }, true);

  let nav = null, g = null;
  const place = () => {
    barreFixe();   /* arrivée dans le Planning sans toucher la barre (une carte de l'Accueil) */
    if (!nav || !g || nav.classList.contains("bd-leve")) return;   /* 02/12 : le doigt tient la bulle (barre-doigt.js) */
    const b = nav.querySelector("button.on"); if (!b) { g.style.opacity = "0"; return; }
    const l = b.offsetLeft + "px", w = b.offsetWidth + "px";
    if (g.style.left !== l) g.style.left = l;
    if (g.style.width !== w) g.style.width = w;
    g.style.opacity = "";
  };
  const ro = window.ResizeObserver ? new ResizeObserver(place) : null;
  const mo = new MutationObserver(() => { if (nav && !nav.contains(g)) suivre(); else place(); });   /* onglets redessinés : on repose la pastille */
  const suivre = () => {
    const n = E.querySelector(":scope>.ong.o1"); if (!n || n === nav && n.contains(g)) return;
    nav = n; mo.disconnect(); if (ro) ro.disconnect();
    g = document.createElement("i"); g.className = "glisse net"; nav.prepend(g); nav.classList.add("a-glisse");
    place(); void g.offsetWidth; g.classList.remove("net");   /* 1re fois : posée sans glisser */
    mo.observe(nav, { attributes: true, attributeFilter: ["class"], subtree: true, childList: true });
    if (ro) { ro.observe(nav); nav.querySelectorAll("button").forEach(b => ro.observe(b)); }
  };
  new MutationObserver(suivre).observe(E, { childList: true });
  suivre();

  /* le « ✓ » d'un enregistrement réussi = un tic de réussite */
  if (typeof dit === "function") { const d0 = dit; dit = function (m) { if (/✓/.test(String(m || ""))) tic("succes"); return d0.apply(this, arguments); }; }
})();
