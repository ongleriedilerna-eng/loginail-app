/* Loginail · 20/12 (Marie : « mon message de relance il s'en va mal quand je glisse le pouce ; tout ce qui s'ouvre, rappel SMS, SMS d'anniversaire,
   avis Google… quand je glisse le pouce et que je tiens, ça se tient ; que ça ne ferme pas d'un coup, qu'on ait une retenue ») :
   LA fenêtre commune de l'appli (.feuille, ouverte par ouvre() dans app2.js) se tire maintenant comme les feuilles de l'iPhone.
   Avant : elle ne bougeait pas sous le pouce, et dès 90 px vers le bas elle se fermait d'un coup (app2.js, ancien touchmove, enlevé).
   Maintenant (mêmes réglages que feuille-tirable.js, compétences gestures + apple-design) :
   - elle suit le pouce 1 pour 1, là où on l'a attrapée, et le voile s'éclaircit avec elle ; on tient = elle tient ;
   - vers le haut elle résiste (élastique) ;
   - on lâche assez bas (30 % de sa hauteur, 140 px au plus) OU d'un geste rapide vers le bas → elle part à la vitesse du pouce ;
     sinon elle remonte, vite, sans rebond ; on peut la rattraper en route ;
   - quand elle défile (longue fenêtre), on la tire seulement quand elle est tout en haut ;
   - un glissé de côté, une case où l'on écrit, un interrupteur ou tout ce qui a son propre geste (touch-action) ne la tire pas ;
   - un glissé qui part sur un bouton n'appuie pas dessus ;
   - « Réduire les animations » : le pouce est suivi, au lâcher pas de ressort.
   Fermée au pouce, elle passe par fermeOuRetour() (comme avant) : Modifier → revient au rendez-vous, rendez-vous ouvert depuis une fiche → revient à la fiche
   (fiche.js lit window.__fermeDoigt). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const elastique = (d, dim) => (d * dim * .55) / (dim + .55 * Math.abs(d));
  const W = 16;   /* ressort sans rebond (amortissement critique, ~0,35 s) */
  const F = () => E.querySelector(".feuille"), V = () => E.querySelector(":scope>.voile");
  const ouverte = () => E.classList.contains("fe");
  let y = 0, anim = 0, G = null, avale = 0, sort = false, doigt = false;
  const H = () => { const f = F(); return (f && f.offsetHeight) || 1; };
  const fixe = (el, p, val) => { if (el) { if (val === "") el.style.removeProperty(p); else el.style.setProperty(p, val, "important"); } };
  const pose = ny => { y = ny; const f = F(), v = V();
    fixe(f, "transform", `translateY(${ny.toFixed(2)}px)`);
    fixe(v, "opacity", String(Math.max(0, Math.min(1, 1 - Math.max(0, ny) / H())))); };
  const lu = () => { try { const m = new DOMMatrixReadOnly(getComputedStyle(F()).transform); return m.m42 || 0; } catch (e) { return y; } };
  const prend = () => { cancelAnimationFrame(anim); anim = 0; const ny = lu(); fixe(F(), "transition", "none"); fixe(V(), "transition", "none"); pose(ny); };
  /* tout rendre aux règles de la page (ouverte : à sa place ; fermée : en bas) sans saut */
  const range = (douce) => { cancelAnimationFrame(anim); anim = 0; const f = F(), v = V(); y = 0;
    if (douce) { fixe(f, "transition", ""); fixe(v, "transition", ""); fixe(f, "transform", ""); fixe(v, "opacity", ""); return; }
    fixe(f, "transform", ""); fixe(v, "opacity", ""); if (f) void f.offsetHeight;
    requestAnimationFrame(() => { fixe(f, "transition", ""); fixe(v, "transition", ""); }); };
  const ressort = (cible, vit, apres, bord) => {
    cancelAnimationFrame(anim); const x0 = y - cible, v0 = vit, t0 = performance.now();
    const pas = now => { const t = (now - t0) / 1000, e = Math.exp(-W * t), x = cible + (x0 + (v0 + W * x0) * t) * e, vv = (v0 - W * (v0 + W * x0) * t) * e;
      if ((bord != null && x >= bord) || (Math.abs(x - cible) < .5 && Math.abs(vv) < 8)) { anim = 0; pose(bord != null ? bord : cible); apres(); return; }
      pose(x); anim = requestAnimationFrame(pas); };
    anim = requestAnimationFrame(pas); };
  /* sortie au pouce : la fenêtre quitte l'écran, PUIS on ferme (ou on revient à la fenêtre d'avant) */
  /* 24/12 (Marie : « quand je ferme Nouveau rendez-vous, le clavier il suit pas, il suit plus tard ») : le clavier ne se rangeait
     qu'une fois la fenêtre sortie de l'écran. Maintenant il descend AVEC elle, dès que le pouce la lâche pour fermer. */
  const rangeClavier = () => { const f = F(); if (!f) return; const a = document.activeElement; if (a && a !== document.body && (f.contains(a) || (a.tabIndex === -1 && /^(INPUT|TEXTAREA)$/.test(a.tagName) && E.contains(a))) && a.blur) a.blur();   /* ou la case cachée qui tient le clavier pendant qu'elle arrive (nouveau-rdv.js, poseCurseur) */ };
  const part = vit => {
    rangeClavier();
    const fin = () => { sort = true; window.__fermeDoigt = true;
      try { if (typeof fermeOuRetour === "function") fermeOuRetour(); else E.classList.remove("fe"); }
      finally { setTimeout(() => { window.__fermeDoigt = false; }); }
      setTimeout(() => { sort = false; });
      /* fermée : on rend la main aux règles (elle est déjà en bas, aucun saut) ; une autre fenêtre est revenue : elle remonte du bas */
      if (!ouverte()) range(false); else range(true); };
    if (doux.matches) { fin(); return; }
    ressort(H() + 80, Math.max(vit, 0), fin, H()); };
  /* 23/12 : R = la place où elle doit se poser quand ce n'est pas tout en haut (nouveau-rdv.js, __feuilleRepos) */
  const remonte = (vit, R) => { const fin = d => { if (R) R.fini(); range(d); }; if (doux.matches) { fin(true); return; } if (R) R.part(); ressort(R ? R.d : 0, vit, () => fin(false)); };

  /* ce qui a son propre geste ou où l'on écrit : on n'y touche pas.
     20/12 (Marie : « quand j'appuie sur mes mois ouverts, il faut qu'un petit geste du pouce vers le bas ferme le truc ; là il faut que je mette mon pouce
     tout en haut ») : les interrupteurs NE bloquent plus le geste. Dans « Mes mois ouverts » (mes-reservations.js) chaque ligne entière est un
     interrupteur : seul le titre se laissait tirer. Un interrupteur ne fait que s'allumer au toucher (le glissé de côté reste à lui : on lâche dès
     que ça part de côté) ; glisser vers le bas dessus tire maintenant la fenêtre, et ne l'allume pas (clic avalé, plus bas). */
  /* 20/12 soir (Marie : « mon message de relance, il glisse que quand je suis à droite ») : une case où l'on écrit ne bloque plus le geste
     tant qu'on n'est PAS en train d'y écrire (clavier fermé) et que son texte ne défile pas : dans « Mon message de relance », la grande case
     blanche prend presque toute la fenêtre, et le pouce posé dessus ne tirait rien. Un simple toucher y ouvre toujours le clavier ; clavier
     ouvert (case active), ou texte trop long qui défile, la case garde son geste (curseur, sélection, défilement). */
  const caseLibre = n => n.matches("textarea,input:not([type=range])") && n !== document.activeElement
    && !(n.tagName === "TEXTAREA" && n.scrollHeight > n.clientHeight + 1);
  /* 23/12 (Marie : « dans Partager mes dispos, mon pouce, faut que je le mette super haut pour fermer ») : le calendrier (.md-liste) prend presque toute
     la page et bloquait le geste, seul le titre se laissait tirer. Il ne défile pas de haut en bas (mes-dispos.js) : glisser vers le bas dessus tire
     maintenant la page. De côté = la semaine d'à côté (au-delà de 50° de biais), deux doigts = pincer, la pause tenue 0,4 s = la déplacer, comme avant.
     Dans « Déplacer » (.md.dep), rien ne change : le doigt dans les heures ne ferme pas. */
  const surDispos = t => !!(t && t.closest && t.closest(".fc .md.page .md-liste"));
  const aSonGeste = (t, f) => { if (surDispos(t)) return false; for (let n = t; n && n !== f; n = n.parentElement) {
      if (n.matches && n.matches("input,textarea,select,[contenteditable],.idx,.md-liste") && !caseLibre(n)) return true;
      const ta = getComputedStyle(n).touchAction; if (ta === "none" || ta === "pan-x" || ta === "pinch-zoom") return true; }
    return false; };
  const defile = (f, t) => { for (let n = t; n && n !== E; n = n.parentElement) { if (n.scrollTop > 0) return true; if (n === f) break; } return false; };

  /* 23/12 (Marie : « je ferme le clavier puis je descends le pouce […] ça s'ouvre encore et ça se referme ») : un module qui change la taille de la
     fenêtre (nouveau-rdv.js, clavier fermé) demande d'abord ici si elle est tenue, si elle revient ou si elle part : on ne la change jamais sous le doigt */
  window.__feuilleTenue = () => { const f = F(); return !!(doigt || G || anim || sort || (f && f.style.transform)); };
  /* 23/12 : la page est en train d'être tirée vers le bas : les gestes de côté (semaine d'à côté, retour) se taisent */
  window.__feuilleTiree = () => !!(G && G.on);
  /* le clavier qui se range fait parfois redescendre la page entière pendant le geste : on l'enlève du calcul, la fenêtre reste sous le pouce */
  const hautE = () => E.getBoundingClientRect().top;

  const debut = (cx, cy, t) => { const f = F(); G = null;
    if (!ouverte() || !f || !t || !f.contains(t) || sort) return;
    if (anim) { prend(); G = { x: cx, y: cy, e: hautE(), on: true, base: cy - y, y0: y, h: [], t }; return; }   /* on la rattrape en plein vol */
    if (aSonGeste(t, f)) return;
    /* 24/12 (Marie : « je glisse pour voir les prochains rendez-vous, des fois ça me ferme la page ») : sur une rangée qui défile de côté, le pouce qui part
       de côté descend toujours un peu (il tourne autour de la main) : la fenêtre ne suit que s'il va franchement vers le bas (gestes-iphone.js, __rangeeDeCote) */
    const rg = window.__rangeeDeCote && window.__rangeeDeCote(t);
    G = { x: cx, y: cy, e: hautE(), t0: performance.now(), on: false, h: [], t, rangee: !!(rg && rg.petite) }; };
  const bouge = (cx, cy, e) => { if (!G) return; cy -= hautE() - G.e; const dx = cx - G.x, dy = cy - G.y, f = F();
    if (!f || !ouverte() || (!G.on && window.__mdPauseTenue)) { G = null; return; }   /* la pause tenue dans Partager mes dispos : c'est elle qui bouge (à la souris aussi) */
    /* 20/12 soir (Marie : « il glisse que quand je suis à droite ») : tenu de la main droite, le pouce posé à GAUCHE descend en arc, en biais.
       Avant, dès que le biais dépassait 45° (plus de côté que de bas), la fenêtre ne suivait pas : seul le côté droit, où le pouce descend
       droit, marchait. Maintenant elle suit tout geste qui DESCEND, jusqu'à 60° de biais (comme les fenêtres de l'iPhone) ; un vrai glissé
       de côté (interrupteur, liste qui défile de côté) reste à lui.
       Et sur l'iPhone, Safari décide au tout premier mouvement si c'est lui qui fait défiler : dès que le pouce part vers le bas, on le garde. */
    const descend = dy > 0 && Math.abs(dx) <= (G.rangee || surDispos(G.t) ? dy / 1.2 : dy * 1.75);
    /* 25/12 (Marie : « quand on clique sur les créneaux, ça saute ») : dans les heures de Partager mes dispos, un pouce qui roule de 9 à 13 px en appuyant
       faisait descendre toute la page d'un coup, et l'heure n'était pas choisie. Là, il faut 14 px pour la prendre, et elle part de sa place, sans bond. */
    const sd = surDispos(G.t);
    if (!G.on) { if (Math.hypot(dx, dy) < (sd ? 14 : 8)) { if (descend && dy >= 4 && e.cancelable && !defile(f, G.t)) e.preventDefault(); return; }
      if (e.defaultPrevented || !descend || defile(f, G.t)) { G = null; return; }   /* de côté, vers le haut, ou la fenêtre défile : on la laisse */
      if (G.t.matches && G.t.matches("input,textarea") && G.t === document.activeElement) { G = null; return; }   /* à la souris, appuyer dans la case l'a rendue active : on sélectionne le texte, on ne tire pas */
      prend(); G.on = true; G.base = G.y + (sd ? 14 : 0) - y; G.y0 = y; G.h.push([G.t0, y]); }   /* 23/12 : l'élan se compte dès que le pouce se pose (un lancer très court ne donne que 2 ou 3 images) */   /* elle reste sous le point où le pouce l'a prise */
    if (e.cancelable) e.preventDefault(); e.stopPropagation();
    G.dx = Math.abs(dx); const d = cy - G.base; pose(d >= 0 ? d : -elastique(-d, H()));
    const t = performance.now(); G.h.push([t, y]); while (G.h.length > 2 && t - G.h[0][0] > 100) G.h.shift(); };
  const lache = () => { const g = G; G = null; if (!g || !g.on) return; avale = Date.now();
    const t = performance.now(); let h = g.h.filter(p => t - p[0] < 100); if (h.length === 1) h = g.h.slice(-2);   /* pouce resté immobile avant de lâcher = pas d'élan : elle reste où on décide */
    const vit = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) / Math.max(1, h[h.length - 1][0] - h[0][0]) * 1000 : 0;
    const R = window.__feuilleRepos ? window.__feuilleRepos() : null, bas = R ? R.d : 0, tire = R ? Math.max(y - g.y0, y - bas) : y;   /* tirée de combien, depuis là où le pouce l'a prise */
    if (g.rangee && g.dx > y) { remonte(Math.min(vit, 0), R); return; }   /* 24/12 : parti vers le bas mais fini de côté, sur une rangée : elle voulait faire défiler, la fenêtre reste */
    if (vit > 450 || (tire > Math.min(H() * .3, 140) && vit > -200)) part(vit); else remonte(y < bas ? vit : Math.min(vit, 0), R); };

  /* au doigt (iPhone) */
  E.addEventListener("touchstart", e => { doigt = true; if (e.touches.length !== 1) { if (G && G.on) lache(); G = null; return; } debut(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
  E.addEventListener("touchmove", e => { if (G && e.touches.length === 1) bouge(e.touches[0].clientX, e.touches[0].clientY, e); }, { passive: false });
  E.addEventListener("touchend", lache); E.addEventListener("touchcancel", lache);
  ["touchend", "touchcancel"].forEach(k => addEventListener(k, e => { doigt = !!(e.touches && e.touches.length); }, { capture: true, passive: true }));
  /* à la souris (ordinateur, format téléphone) */
  E.addEventListener("mousedown", e => { if (!e.button && !("ontouchstart" in window && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents)) debut(e.clientX, e.clientY, e.target); });
  addEventListener("mousemove", e => { if (G && e.buttons === 1) bouge(e.clientX, e.clientY, e); }, true);
  addEventListener("mouseup", () => { if (G) lache(); }, true);
  /* après un glissé, le « clic » qui suit n'appuie pas sur un bouton de la fenêtre (ni sur le voile) */
  /* 20/12 : posé sur la fenêtre du navigateur (window), donc AVANT les écouteurs « document » (ex. les mois, mes-reservations.js) :
     un glissé à la souris qui revient sur un interrupteur ne l'allume pas */
  addEventListener("click", e => { if (Date.now() - avale < 400 && E.contains(e.target)) { e.stopPropagation(); e.preventDefault(); avale = 0; } }, true);
  /* fermée ou rouverte par autre chose (×, voile, Enregistrer…) pendant un geste ou un ressort : on arrête tout et on rend la main aux règles */
  let avant = ouverte();
  new MutationObserver(() => { const o = ouverte(); if (o === avant) return; avant = o; if (sort) return;
    if (G || anim || F() && F().style.transform) { G = null; range(true); } }).observe(E, { attributes: true, attributeFilter: ["class"] });
})();
