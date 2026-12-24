/* Loginail · 17/12 (Marie : « j'arrive pas à descendre avec le pouce pour enlever le truc, ça descend pas, il faut que je clique hors écran ») :
   les petites fenêtres du bas se TIRENT VERS LE BAS, comme les feuilles de l'iPhone (compétences gestures + apple-design).
   Sert à « Ta story est prête » (place-liberee.js) et à la fenêtre d'un jour dans « Partager mes dispos » (mes-dispos.js, .md-fs).
   Pendant le geste, la fenêtre suit le doigt 1 pour 1, là où on l'a attrapée (vers le haut, elle résiste : élastique) et le voile s'éclaircit avec elle
   (calculé depuis la même position). On lâche assez bas (30 % de sa hauteur, 140 px au plus) OU d'un geste rapide vers le bas → elle part à la vitesse
   du doigt ; sinon elle remonte, vite, sans rebond. On peut la rattraper en route (pendant qu'elle s'ouvre, remonte ou part).
   Petit téléphone où la fenêtre défile : on la tire seulement quand elle est tout en haut. Un glissé qui part sur un bouton n'appuie pas dessus.
   À la souris aussi (ordinateur). « Réduire les animations » : le doigt est suivi, au lâcher un court fondu.
   window.__tirable(voile, fenetre, { enleve, echap, defile (le morceau qui défile dedans), part }) → rend la fonction « fermer » (sans élan : même chemin que le doigt).
   enleve() : appelée quand elle est sortie de l'écran (par défaut : on enlève voile et fenêtre) ; echap : Échap ferme (par défaut oui). */
(function () {
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const elastique = (d, dim) => (d * dim * .55) / (dim + .55 * Math.abs(d));
  const W = 16;   /* ressort sans rebond (amortissement critique, ~0,35 s) */
  window.__tirable = function (v, f, o) {
    o = o || {};
    let y = 0, anim = 0, G = null, fini = false, avale = 0;
    const H = () => f.offsetHeight || 1;
    const lu = () => { try { const m = new DOMMatrixReadOnly(getComputedStyle(f).transform); return m.m42 || 0; } catch (e) { return y; } };   /* là où elle est à l'écran (même en plein vol) */
    const pose = ny => { y = ny; f.style.transform = `translateY(${ny.toFixed(2)}px)`; if (v) v.style.opacity = String(Math.max(0, Math.min(1, 1 - Math.max(0, ny) / H()))); };
    const prend = () => { cancelAnimationFrame(anim); anim = 0; const ny = lu(); f.style.transition = "none"; if (v) v.style.transition = "none"; pose(ny); };
    const range = () => { f.style.transition = f.style.transform = ""; if (v) v.style.transition = v.style.opacity = ""; y = 0; };
    /* calculé à l'heure exacte (juste même si une image saute), parti à la vitesse du doigt (px/s) */
    const ressort = (cible, vit, apres, bord) => {
      cancelAnimationFrame(anim); const x0 = y - cible, v0 = vit, t0 = performance.now();
      const pas = now => { if (!f.isConnected) { anim = 0; return; }
        const t = (now - t0) / 1000, e = Math.exp(-W * t), x = cible + (x0 + (v0 + W * x0) * t) * e, vv = (v0 - W * (v0 + W * x0) * t) * e;
        if ((bord != null && x >= bord) || (Math.abs(x - cible) < .5 && Math.abs(vv) < 8)) { anim = 0; pose(bord != null ? bord : cible); apres(); return; }
        pose(x); anim = requestAnimationFrame(pas); };
      anim = requestAnimationFrame(pas); };
    const ferme = (vit = 0) => { if (fini) return; G = null; f.classList.add("ft-part"); if (o.part) o.part();   /* 23/12 : elle s'en va (l'écran derrière revient avec elle) */
      { const a = document.activeElement; if (a && a !== document.body && f.contains(a) && a.blur) a.blur(); }   /* 24/12 (Marie) : le clavier descend avec elle, pas après */
      if (doux.matches) { cancelAnimationFrame(anim); f.style.transition = "opacity .2s"; f.style.opacity = "0"; if (v) { v.style.transition = "opacity .2s"; v.style.opacity = "0"; } fini = true; setTimeout(enleve, 220); return; }
      if (!f.style.transform) prend();
      ressort(H() + 80, Math.max(vit, 0), enleve, H()); };   /* elle vise un peu plus bas que l'écran : elle sort franchement, sans ralentir au bord */
    const remonte = vit => { if (doux.matches) { cancelAnimationFrame(anim); range(); return; } ressort(0, vit, range); };

    const debut = (cx, cy, cible) => { if (fini || !cible || !f.contains(cible)) return; G = { x: cx, y: cy, on: false, h: [] }; if (anim) { prend(); G.on = true; G.base = cy - y; } };
    const bouge = (cx, cy, e) => { if (!G) return; const dx = cx - G.x, dy = cy - G.y;
      if (!G.on) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        const z = (o.defile && o.defile()) || f, peutDefiler = z.scrollHeight > z.clientHeight + 1;
        if (Math.abs(dx) > Math.abs(dy) || (peutDefiler && (dy < 0 || z.scrollTop > 0))) { G = null; return; }   /* de côté, ou la fenêtre défile : on la laisse */
        prend(); G.on = true; G.base = cy - y; }
      if (e.cancelable) e.preventDefault(); e.stopPropagation();   /* c'est elle qui bouge : ni la page, ni « tirer pour fermer » de la grande fenêtre derrière */
      const d = cy - G.base; pose(d >= 0 ? d : -elastique(-d, H()));
      const t = performance.now(); G.h.push([t, y]); while (G.h.length > 2 && t - G.h[0][0] > 100) G.h.shift(); };
    const lache = () => { const g = G; G = null; if (!g || !g.on) return; avale = Date.now();
      const t = performance.now(), h = g.h.filter(p => t - p[0] < 100);   /* doigt resté immobile avant de lâcher = pas d'élan */
      const vit = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) / Math.max(1, h[h.length - 1][0] - h[0][0]) * 1000 : 0;
      if (vit > 450 || (y > Math.min(H() * .3, 140) && vit > -200)) ferme(vit); else remonte(Math.min(vit, 0)); };

    /* au doigt (iPhone) */
    f.addEventListener("touchstart", e => { if (e.touches.length !== 1) { G = null; return; } debut(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
    f.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false });
    f.addEventListener("touchend", lache); f.addEventListener("touchcancel", lache);
    /* à la souris (ordinateur) */
    const sBouge = e => { if (G) bouge(e.clientX, e.clientY, e); }, sLache = () => { if (G) lache(); };
    f.addEventListener("mousedown", e => { if (!e.button) debut(e.clientX, e.clientY, e.target); });
    addEventListener("mousemove", sBouge, true); addEventListener("mouseup", sLache, true);
    /* après un glissé, le « clic » qui suit n'appuie pas sur un bouton de la fenêtre */
    f.addEventListener("click", e => { if (Date.now() - avale < 400) { e.stopPropagation(); e.preventDefault(); avale = 0; } }, true);
    function touche(e) { if (e.key === "Escape" && !fini && f.isConnected) { e.stopPropagation(); ferme(); } }
    if (o.echap !== false) addEventListener("keydown", touche, true);
    function enleve() { fini = true; removeEventListener("keydown", touche, true); removeEventListener("mousemove", sBouge, true); removeEventListener("mouseup", sLache, true);
      if (o.enleve) o.enleve(); else { if (v) v.remove(); f.remove(); } }
    return ferme;
  };
})();
