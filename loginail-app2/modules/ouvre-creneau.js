/* ===== 24/12 (Marie, vidéo : « quand je clique sur un créneau, j'aimerais bien que ça s'ouvre mieux, que ça soit plus sympa ») =====
   Mesuré dans sa vidéo : la fiche du rendez-vous surgissait déjà à mi-hauteur (l'iPhone dessinait le flou du Planning et mangeait le début du mouvement).
   Maintenant (compétence apple-design : « ça sort de là où on a touché, et ça y retourne »), dans le Planning, en Jour, 3 jours et Semaine :
   - la fiche SORT DU CRÉNEAU touché : elle part de sa place et de sa taille, et grandit jusqu'en bas de l'écran, d'un seul mouvement ;
   - la croix ou un toucher à côté : elle retourne dans ce créneau. Tirée au pouce : elle descend avec le pouce, comme avant.
   - rouverte ou fermée en plein mouvement : elle repart de là où elle est.
   La fenêtre garde sa taille, son dessin et ses boutons : seul le trajet change (transform + clip-path, enlevés à la fin). « Réduire les animations » : comme avant. */
(function () {
  if (typeof E === "undefined" || !E || !Element.prototype.animate) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)"), C = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres de l'iPhone */
  const F = () => E.querySelector(".feuille"), vue = () => E.querySelector(':scope>.vue.on[data-p="ag"]');
  const CASE = ":is(.pr,.av-b)[data-rdv]";
  let T = null, O = null, A = null;   /* T : le créneau touché ; O : le rendez-vous ouvert depuis son créneau ; A : le mouvement en cours */
  /* tout est compté dans la page de l'appli (elle est agrandie ou réduite sur ordinateur) */
  const dans = r => { const e = E.getBoundingClientRect(), z = E.offsetWidth ? e.width / E.offsetWidth : 1; return { x: (r.left - e.left) / z, y: (r.top - e.top) / z, w: r.width / z, h: r.height / z }; };
  /* la vraie place du créneau, même si le Planning s'est avancé derrière la fenêtre (26/12 : autour de l'endroit touché, plus du bas de l'écran) */
  const placeDe = el => { const v = vue(); if (!v || !el || !v.contains(el)) return null;
    const r = dans(el.getBoundingClientRect()), m = new DOMMatrixReadOnly(getComputedStyle(v).transform), a = m.a || 1, og = getComputedStyle(v).transformOrigin.split(" ").map(parseFloat), cx = v.offsetLeft + og[0], oy = v.offsetTop + og[1];
    const p = { x: cx + (r.x - cx) / a, y: oy + (r.y - m.f - oy) / a, w: r.w / a, h: r.h / a };
    return p.w > 12 && p.h > 8 && p.y > -p.h * .5 && p.y < E.offsetHeight - 60 ? p : null; };
  const petite = (p, f) => { const k = p.w / f.offsetWidth, bas = Math.max(0, f.offsetHeight - p.h / k);
    return { transformOrigin: "0 0", transform: `translate(${(p.x - f.offsetLeft).toFixed(1)}px,${(p.y - f.offsetTop).toFixed(1)}px) scale(${k.toFixed(4)})`, clipPath: `inset(0px 0px ${bas.toFixed(1)}px 0px round ${(7 / k).toFixed(1)}px)` }; };
  const grande = { transformOrigin: "0 0", transform: "translate(0px,0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 30px)" };
  const stop = () => { if (A) { const a = A; A = null; a.forEach(x => x.cancel()); } sansTeinte(); };
  const maintenant = f => { const c = getComputedStyle(f); return { transformOrigin: "0 0", transform: c.transform, clipPath: c.clipPath === "none" ? grande.clipPath : c.clipPath, opacity: c.opacity }; };

  addEventListener("click", e => { const el = e.target.closest && e.target.closest(CASE), v = vue(); T = el && v && v.contains(el) ? { el, id: el.dataset.rdv, t: Date.now() } : null; }, true);

  /* 25/12 (vidéo de Marie, image par image) : en rentrant, la mini-fiche se posait par-dessus le créneau : le même nom écrit deux fois, l'un sur l'autre, pendant 0,2 s.
     Maintenant la fiche prend la couleur du créneau pendant le trajet (une teinte posée par-dessus) : ses mots s'effacent avant d'arriver, puis ceux du créneau apparaissent. Jamais les deux. */
  const sansTeinte = () => { const f = F(); if (f) f.querySelectorAll(":scope>.oc-teinte").forEach(x => x.remove()); };
  const teinte = (f, el) => { sansTeinte();
    const c = getComputedStyle(el).backgroundColor, d = document.createElement("div"); d.className = "oc-teinte"; d.setAttribute("aria-hidden", "true");
    Object.assign(d.style, { position: "absolute", left: "0", top: f.scrollTop + "px", width: "100%", height: f.clientHeight + "px", zIndex: "99", pointerEvents: "none", opacity: "0",
      background: /^rgb\(/.test(c) ? c : "var(--n9-past,#E6F1FB)" });
    f.appendChild(d); return d; };

  function sort() {
    const f = F(), el0 = T && T.el, p = T && Date.now() - T.t < 500 ? placeDe(T.el) : null, id = T && T.id; T = null; O = null; stop();
    if (!f || !p || doux.matches || !f.querySelector(".fc .fiche-t") || !E.classList.contains("fe")) return;
    O = { id };
    const a = f.animate([petite(p, f), grande], { duration: 480, easing: C, fill: "both" }), b = f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 60, easing: "linear", fill: "both" });
    const c = teinte(f, el0).animate([{ opacity: 1 }, { opacity: 1, offset: .2 }, { opacity: 0 }], { duration: 200, easing: "linear", fill: "both" });
    const moi = A = [a, b, c]; moi.forEach(x => x.pause());
    /* la fiche finit de se dessiner (sa hauteur vient juste après) : on part 2 images plus tard, vers sa vraie taille */
    requestAnimationFrame(() => requestAnimationFrame(() => { if (A !== moi) return; a.effect.setKeyframes([petite(p, f), grande]); moi.forEach(x => x.play()); if (window.__sansSaut) window.__sansSaut(moi); }));
    a.finished.then(() => { if (A === moi) stop(); }, () => {});
  }
  function rentre() {
    const f = F(), o = O; O = null; T = null; if (!f || !o) return;
    const v = vue(), el = v && [...v.querySelectorAll(CASE)].find(x => x.dataset.rdv === o.id && !x.closest(".av-voisin")), p = el && placeDe(el);
    if (!p || doux.matches || window.__fermeDoigt || Date.now() - (E.__giFerme || 0) < 400) return stop();   /* partie avec le pouce, ou le rendez-vous n'est plus à l'écran : elle descend, comme avant */
    const de = A ? maintenant(f) : Object.assign({ opacity: 1 }, grande), t = f.querySelector(":scope>.oc-teinte"), o0 = A && t ? +getComputedStyle(t).opacity : 0; stop();
    const a = f.animate([{ transformOrigin: "0 0", transform: de.transform, clipPath: de.clipPath }, petite(p, f)], { duration: 380, easing: C, fill: "both" });
    const b = f.animate([{ opacity: de.opacity }, { opacity: 1, offset: .15 }, { opacity: 1, offset: .74 }, { opacity: 0 }], { duration: 380, easing: "linear", fill: "both" });
    const c = teinte(f, el).animate([{ opacity: o0 }, { opacity: o0, offset: .1 }, { opacity: 1, offset: .42 }, { opacity: 1 }], { duration: 380, easing: "linear", fill: "both" });
    /* comme à l'ouverture : on attend 2 images, et le mouvement ne saute pas en avant si l'iPhone est occupé (elle passait d'un coup de pleine taille aux trois quarts) */
    const moi = A = [a, b, c]; moi.forEach(x => x.pause());
    requestAnimationFrame(() => requestAnimationFrame(() => { if (A !== moi) return; moi.forEach(x => x.play()); if (window.__sansSaut) window.__sansSaut(moi); }));
    f.style.pointerEvents = "none"; const fin = () => { f.style.pointerEvents = ""; if (A === moi) stop(); }; a.finished.then(fin, fin);
  }
  let av = E.classList.contains("fe");
  new MutationObserver(() => { const o = E.classList.contains("fe"); if (o === av) return; av = o; o ? sort() : rentre(); }).observe(E, { attributes: true, attributeFilter: ["class"] });
  /* une autre fenêtre a pris sa place (Déplacer, Modifier…) : elle se fermera comme les autres */
  new MutationObserver(() => { const f = F(); if (O && f && !f.querySelector(".fc .fiche-t")) O = null; }).observe(E, { childList: true, subtree: true });
  /* le pouce la prend en plein vol : elle est à lui */
  E.addEventListener("touchmove", () => { if (A && window.__feuilleTiree && window.__feuilleTiree()) stop(); }, { passive: true });
})();
