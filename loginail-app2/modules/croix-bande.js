/* ===== 06/12 (Marie, capture de « Nouvelle cliente » descendue : la croix flotte par-dessus les cases) =====
   La croix des fenêtres reste en haut à droite quand on descend (fix-accueil.js, A-19), mais le contenu passait DESSOUS
   à découvert : le coin d'une case coupé par le rond, ça fait cassé.
   Maintenant, dès qu'on descend, une bande de la couleur de la fenêtre apparaît derrière la croix (comme le haut d'une
   fenêtre iPhone) : le contenu glisse sous la bande, avec un léger fondu en bas, jamais sous la croix à nu.
   La bande apparaît en suivant le doigt (0 → 16 px de défilement), pas d'un coup ; tout en haut, elle n'existe pas.
   Pour toutes les fenêtres qui ont la croix (fiche cliente, rendez-vous, attente, réglages…), toutes les couleurs de l'appli
   (la bande prend la couleur de la fenêtre ouverte). */
(function () {
  const E = document.getElementById("E"); if (!E) return;

  const st = document.createElement("style");
  st.textContent = `
html #E .feuille>.cb-bande{position:absolute;top:0;left:0;right:0;z-index:8;pointer-events:none;opacity:0;background:var(--cb,#fff)}
html #E .feuille>.cb-bande::after{content:"";position:absolute;left:0;right:0;top:100%;height:14px;background:linear-gradient(var(--cb,#fff),transparent)}
html #E .feuille>.fc>.fe-x{z-index:9}`;
  document.head.appendChild(st);

  const bande = f => {
    let b = f.querySelector(":scope>.cb-bande");
    const x = f.querySelector(":scope>.fc>.fe-x");
    const sert = x && f.scrollTop > 0 && getComputedStyle(x).position === "absolute";
    if (!sert) { if (b) b.style.opacity = "0"; return; }
    if (!b) { b = document.createElement("div"); b.className = "cb-bande"; b.setAttribute("aria-hidden", "true"); f.insertBefore(b, f.firstChild); }
    let c = getComputedStyle(f).backgroundColor;
    if (!c || c === "transparent" || /,\s*0\)$/.test(c)) c = getComputedStyle(E).backgroundColor;
    b.style.setProperty("--cb", c);
    b.style.height = (x.offsetTop + x.offsetHeight + 10) + "px";
    b.style.translate = `0 ${f.scrollTop}px`;
    b.style.opacity = String(Math.min(1, f.scrollTop / 16));
  };
  document.addEventListener("scroll", e => { const f = e.target; if (f && f.classList && f.classList.contains("feuille")) bande(f); }, true);
  /* la fenêtre redessinée (Oui / Non, autre fiche ouverte) : la bande se remet tout de suite à sa place */
  new MutationObserver(ms => { const vus = new Set(); ms.forEach(m => { const f = m.target.closest && m.target.closest(".feuille"); if (f && !vus.has(f)) { vus.add(f); bande(f); } }); })
    .observe(E, { childList: true, subtree: true });
})();
