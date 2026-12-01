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
  window.tic = function (genre) {
    const h = H(); if (!h) return;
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
    if (de(".sw")) tic("choix");
  }, true);

  /* 4 · la barre du bas rapetisse quand on descend, revient quand on remonte ou en haut de l'écran (01/12, Marie) */
  let y0 = 0;
  document.addEventListener("scroll", e => {
    const v = e.target; if (!v || !v.classList || !v.classList.contains("vue") || !v.classList.contains("on")) return;
    const y = v.scrollTop, d = y - y0; y0 = y;
    if (y < 30 || d < -6) E.classList.remove("bas-petit");
    else if (d > 6) E.classList.add("bas-petit");
  }, true);
  /* en changeant d'onglet, la barre redevient normale */
  addEventListener("click", e => { const ch = e.composedPath ? e.composedPath() : []; if (ch.some(n => n && n.classList && n.classList.contains("ong"))) { E.classList.remove("bas-petit"); y0 = 0; } }, true);

  /* le « ✓ » d'un enregistrement réussi = un tic de réussite */
  if (typeof dit === "function") { const d0 = dit; dit = function (m) { if (/✓/.test(String(m || ""))) tic("succes"); return d0.apply(this, arguments); }; }
})();
