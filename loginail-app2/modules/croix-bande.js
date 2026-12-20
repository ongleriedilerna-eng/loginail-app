/* ===== 06/12 (Marie : « la croix, quand j'ai ouvert Notes avec le temps qu'il faut, elle fait que descendre, c'est pas normal ») =====
   Cause : depuis A-19 (fix-accueil.js), la croix est posée DANS le contenu qui défile, et un programme la remonte à la main
   à chaque mouvement du doigt. Sur iPhone, ce programme arrive toujours après l'image : on voit la croix partir vers le bas
   avec les cases, puis revenir. Rien à régler dans ce programme : il ne faut plus qu'il bouge la croix.
   MODE "reste" : la croix tient toute seule en haut (position « sticky » : c'est Safari qui la garde, au même moment que
     le défilement, donc elle ne bouge plus d'un pixel) ; quand on descend, une bande de la couleur de la fenêtre passe
     derrière elle, les cases glissent dessous (fondu doux en bas), jamais sous le rond à nu. Tout en haut, pas de bande.
   MODE "part" : la croix part avec le titre quand on descend, comme le reste de la fenêtre.
   Pour toutes les fenêtres qui ont la croix, toutes les couleurs de l'appli. Les réglages (hauteur, droite) de chaque fenêtre
   sont relus à chaque ouverture : la croix reste exactement où elle était avant, tout en haut. */
(function () {
  const MODE = "reste";
  const E = document.getElementById("E"); if (!E) return;

  const st = document.createElement("style");
  st.textContent = MODE === "part"
    ? `html body #E#E .feuille>.fc>.fe-x{translate:none!important}`
    : `
html body #E#E .feuille>.fc>.fe-x.cb-tient{position:sticky!important;translate:none!important;margin-left:auto!important;z-index:9}
html #E .feuille>.cb-bande{position:sticky;display:block;z-index:8;pointer-events:none;opacity:0;background:var(--cb,#fff)}
html #E .feuille>.cb-bande::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;background:linear-gradient(var(--cb,#fff),transparent)}`;
  document.head.appendChild(st);
  if (MODE === "part") return;

  const px = v => parseFloat(v) || 0;
  /* une seule fois par croix (à l'ouverture, ou quand la fenêtre se redessine) : jamais pendant que le doigt bouge.
     On attend que la fenêtre ait reçu son dessin (2 images) : avant, la croix a encore ses anciennes mesures. */
  const tient = f => {
    const x = f.querySelector(":scope>.fc>.fe-x"); if (!x || x.classList.contains("cb-tient") || !f.offsetParent) return;
    const cx = getComputedStyle(x); if (cx.position !== "absolute") return;
    /* 16/12 (Marie : « nouveau bug », ‹ collée au nom, ‹ et × coupés au bord) : quand on revient avec ‹, la fenêtre d'avant arrive en glissant
       de la gauche (fleche-retour.js). Pendant ce glissé, la croix se mesure par rapport au contenu qui glisse, pas à la fenêtre : 16 px de trop,
       et elle restait collée au bord droit (la flèche, son miroir, collée au bord gauche, sur le nom). On attend la fin du glissé (0,24 s). */
    const fc = x.parentElement, anims = fc.getAnimations ? fc.getAnimations() : [];
    if (anims.length) {
      if (!fc.__cbAttend) { fc.__cbAttend = true; Promise.all(anims.map(a => a.finished.catch(() => {}))).then(() => { fc.__cbAttend = false; plusTard(f); }); }
      return;
    }
    const T = px(cx.top), R = px(cx.right), H = x.offsetHeight, G0 = x.getBoundingClientRect().left;   /* G0 : place de la flèche de retour */
    const suiv = x.nextElementSibling, t0 = suiv ? suiv.getBoundingClientRect().top : 0;
    const cf = getComputedStyle(f), padT = px(cf.paddingTop);
    x.classList.add("cb-tient");
    /* 14/12 (Marie : « à gauche c'est toujours la flèche, à droite c'est la croix ») : dans une fenêtre « en lignes » (pas en colonne ni en grille :
       Mes infos légales, Mon bilan, Modifier le rendez-vous, un jour du Planning…), la croix tenue en haut restait un bouton « dans la ligne »,
       « margin-left:auto » ne la poussait pas à droite : elle partait à GAUCHE, par-dessus la flèche de retour. Une croix posée « par-dessus »
       (absolue) est toujours un bloc ; tenue en haut, elle le reste. */
    const dsp = getComputedStyle(x).display;
    if (/^inline/.test(dsp)) x.style.setProperty("display", dsp === "inline-flex" ? "flex" : dsp === "inline-grid" ? "grid" : "block", "important");
    x.style.setProperty("margin-bottom", -H + "px", "important");
    x.style.setProperty("top", (T - padT) + "px", "important");     /* collée à la même hauteur qu'avant */
    const d = suiv ? suiv.getBoundingClientRect().top - t0 : 0;                      /* le titre ne bouge pas d'un pixel */
    x.style.setProperty("margin-top", -d + "px", "important");
    x.style.setProperty("right", "auto", "important");               /* « right » ferait aussi coller la croix sur le côté */
    x.style.setProperty("left", "auto", "important");
    if (x.classList.contains("fe-retour")) {   /* 09/12 soir : la flèche de retour en haut à gauche (Nouveau rendez-vous) */
      x.style.setProperty("margin-left", "0px", "important"); x.style.setProperty("margin-right", "auto", "important");
      x.style.setProperty("margin-left", (G0 - x.getBoundingClientRect().left) + "px", "important");
    } else {
    const ecart = f.clientWidth - (x.offsetLeft + x.offsetWidth);   /* même distance du bord droit qu'avant */
    x.style.setProperty("margin-right", (R - ecart) + "px", "important"); }
    let b = f.querySelector(":scope>.cb-bande");
    if (!b) { b = document.createElement("div"); b.className = "cb-bande"; b.setAttribute("aria-hidden", "true"); f.insertBefore(b, f.firstChild); }
    const hb = T + H + 10;
    b.style.height = hb + "px"; b.style.marginBottom = -hb + "px"; b.style.top = -padT + "px";
    let c = cf.backgroundColor;
    if (!c || c === "transparent" || /,\s*0\)$/.test(c)) c = getComputedStyle(E).backgroundColor;
    b.style.setProperty("--cb", c);
    voile(f);
  };
  const plusTard = f => requestAnimationFrame(() => requestAnimationFrame(() => tient(f)));
  window.__cbTient = tient;   /* 20/12 : fenetre-douce.js la pose tout de suite quand une fenêtre en remplace une autre (plus de saut) */
  /* la bande apparaît en suivant le doigt (0 → 16 px) : seulement sa transparence change, elle ne bouge jamais */
  const voile = f => { const b = f.querySelector(":scope>.cb-bande"); if (b) b.style.opacity = f.querySelector(":scope>.fc>.fe-x.cb-tient") ? String(Math.min(1, f.scrollTop / 16)) : "0"; };
  document.addEventListener("scroll", e => { const f = e.target; if (f && f.classList && f.classList.contains("feuille")) voile(f); }, true);
  new MutationObserver(ms => { const vus = new Set(); ms.forEach(m => { const f = m.target.closest && m.target.closest(".feuille"); if (f && !vus.has(f)) { vus.add(f); plusTard(f); } }); })
    .observe(E, { childList: true, subtree: true });
})();
