/* ===== 19/12 · « Fermer mon salon » : le calendrier glisse comme sur l'iPhone =====
   Marie (story Insta, vue Mois) : « je n'aime pas du tout comment ça glisse » (mois d'avant / d'après, Jour / Semaine / Mois).
   suite.js réécrit toute la fenêtre à chaque toucher : avant, tout sautait d'un coup (la fenêtre grandissait de 48 px
   entre un mois de 5 lignes et un de 6, de 190 px entre Semaine et Mois).
   1) mois / semaine d'avant ou d'après : l'ancien part sur le côté, le nouveau arrive de l'autre côté, comme le calendrier
      de l'iPhone ; la fenêtre ne bouge plus (un mois a toujours 6 lignes, suite.js) ;
   2) Jour / Semaine / Mois : le haut de la fenêtre glisse doucement jusqu'à sa nouvelle place, le calendrier change en fondu,
      le bas (le bouton « Fermer… ») reste sous le pouce ;
   3) les pastilles (Jour / Semaine / Mois, Quel moment ?) passent d'une couleur à l'autre en douceur.
   On peut toucher de nouveau pendant que ça glisse : ça repart de là où c'en est. « Réduire les animations » (iPhone) : fondu seul.
   Rien ne change dans ce que fait la fenêtre : seulement la façon dont elle bouge. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const GLISSE = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres de l'iPhone */
  const DUREE = 420, DUREE_MOIS = 380;
  const reduit = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const SEL = '#E .feuille [data-su="cg-nav"],#E .feuille [data-su="cg-vue"],#E .feuille [data-su="cg-mo"]';
  /* chaque morceau de la fenêtre a un nom, pour le retrouver après la réécriture */
  const cle = el => { if (el.id) return "#" + el.id; const c = [...el.classList].filter(x => !/^(on|v9cg-.*|cgf-.*)$/.test(x)).sort().join(".");
    return el.tagName + "." + c + (el.classList.contains("lab2") || el.classList.contains("v9cg-lab") ? ":" + el.textContent.trim() : ""); };
  const enfants = fc => [...fc.children].filter(el => !el.classList.contains("cgf-clone"));
  const ou = (el, dans, k) => { const r = el.getBoundingClientRect(), d = dans.getBoundingClientRect(); return { left: (r.left - d.left) * k - dans.clientLeft, top: (r.top - d.top) * k - dans.clientTop }; };
  let AV = null, FOND = null;
  const nettoie = () => { E.querySelectorAll(".cgf-clone").forEach(x => x.remove()); if (FOND) { FOND.remove(); FOND = null; }
    const f = E.querySelector(".feuille"); if (f) f.classList.remove("cgf-anime"); };

  /* ---------- avant la réécriture (window passe avant le document, donc avant suite.js) ---------- */
  window.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest(SEL); AV = null; if (!a || a.disabled) return;
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc"); if (!fc) return;
    const k = f.offsetHeight / (f.getBoundingClientRect().height || 1) || 1;   /* le faux téléphone de l'ordinateur peut être zoomé */
    const haut = (FOND || f).getBoundingClientRect().top;
    const cal = fc.querySelector(".cg-cal"), j = cal && cal.querySelector(".cg-jours"), t = cal && cal.querySelector(".cg-nav b");
    AV = { k, su: a.dataset.su, n: +a.dataset.n || 0, f, haut, defile: f.scrollTop,
      morceaux: enfants(fc).map(el => ({ el, cle: cle(el), r: el.getBoundingClientRect(), o: getComputedStyle(el).opacity })),
      poig: f.querySelector(".poig") && f.querySelector(".poig").getBoundingClientRect().top,
      on: [...fc.querySelectorAll(".cg-p button.on")].map(b => b.dataset.su + "=" + (b.dataset.v || b.dataset.m)),
      /* les places sont prises à l'écran (avec le glissement en cours s'il y en a un) : la copie part de là où on voit l'ancien mois */
      jours: j ? Object.assign({ clone: j.cloneNode(true), w: j.offsetWidth }, ou(j, cal, k)) : null,
      titre: t ? Object.assign({ clone: t.cloneNode(true), w: t.offsetWidth }, ou(t, t.parentNode, k)) : null };
    nettoie();
  }, true);

  /* ---------- après la réécriture : juste avant que l'écran ne se dessine (requestAnimationFrame), quand suite.js
     et les retouches qui suivent (v9-planning.js, egal-planning.js : le petit texte du bas) ont fini ---------- */
  const anime = (el, kf, o) => { try { return el.animate(kf, Object.assign({ duration: DUREE, easing: GLISSE, fill: "backwards" }, o)); } catch (e) { return null; } };
  let JETON = 0;
  document.addEventListener("click", () => { const A = AV; AV = null; if (!A) return; const j = ++JETON; requestAnimationFrame(() => { if (j === JETON) apres(A); }); }, true);
  function apres(A) {
    if (!A.f.isConnected) return;
    const f = A.f, fc = f.querySelector(".fc"); if (!fc || !fc.querySelector('[data-su="cg-ok"]')) return;
    /* suite.js remonte la fenêtre tout en haut : on la laisse où elle était (petit iPhone, la fenêtre défile) */
    if (A.defile) f.scrollTop = Math.min(A.defile, f.scrollHeight - f.clientHeight);
    /* les pastilles : l'ancienne reste allumée un instant, puis la couleur passe à la nouvelle (transition de v9-planning.js) */
    const bascule = [];
    fc.querySelectorAll(".cg-p").forEach(g => { const bs = [...g.querySelectorAll("button")], nv = bs.find(b => b.classList.contains("on")),
      av = bs.find(b => A.on.includes(b.dataset.su + "=" + (b.dataset.v || b.dataset.m)));
      if (nv && av && nv !== av) { nv.classList.remove("on"); av.classList.add("on"); bascule.push([av, nv]); } });
    if (bascule.length) { void fc.offsetWidth; bascule.forEach(([av, nv]) => { av.classList.remove("on"); nv.classList.add("on"); }); }
    const k = A.k, mvt = !reduit();

    /* 1) mois / semaine d'avant ou d'après : glisse de côté, la fenêtre ne bouge pas */
    if (A.su === "cg-nav" && A.jours) {
      const cal = fc.querySelector(".cg-cal"), j = cal && cal.querySelector(".cg-jours"), t = cal && cal.querySelector(".cg-nav b"); if (!j) return;
      const sens = A.n > 0 ? 1 : -1, W = cal.offsetWidth;
      const c = A.jours.clone; c.classList.add("cgf-clone"); c.setAttribute("aria-hidden", "true");
      Object.assign(c.style, { position: "absolute", top: A.jours.top + "px", left: A.jours.left + "px", width: A.jours.w + "px", margin: "0", pointerEvents: "none", transform: "none" });
      cal.classList.add("cgf-cal"); cal.appendChild(c);
      if (mvt) { anime(c, [{ transform: "none" }, { transform: `translateX(${-sens * W}px)` }], { duration: DUREE_MOIS, fill: "forwards" });
        anime(j, [{ transform: `translateX(${sens * W}px)` }, { transform: "none" }], { duration: DUREE_MOIS }); }
      else { anime(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 160, easing: "ease-out", fill: "forwards" }); anime(j, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); }
      if (t && A.titre) { const tc = A.titre.clone; tc.classList.add("cgf-clone"); tc.setAttribute("aria-hidden", "true");
        const nav = t.parentNode; nav.classList.add("cgf-nav"); Object.assign(tc.style, { position: "absolute", left: A.titre.left + "px", top: A.titre.top + "px", width: A.titre.w + "px", margin: "0", pointerEvents: "none", flex: "none" }); nav.appendChild(tc);
        const d = mvt ? 28 : 0;
        anime(tc, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-sens * d}px)` }], { duration: 200, easing: "ease-out", fill: "forwards" });
        anime(t, [{ opacity: 0, transform: `translateX(${sens * d}px)` }, { opacity: 1, transform: "none" }], { duration: DUREE_MOIS }); }
      const fin = () => { c.remove(); const tc = cal.querySelector(".cg-nav .cgf-clone"); if (tc) tc.remove(); cal.classList.remove("cgf-cal"); const n = cal.querySelector(".cg-nav"); if (n) n.classList.remove("cgf-nav"); };
      setTimeout(() => { if (c.isConnected) fin(); }, DUREE_MOIS + 40);
      return; }

    /* 2) Jour / Semaine / Mois (et « Quel moment ? ») : chaque morceau glisse de son ancienne place à la nouvelle */
    const nouveaux = enfants(fc), pris = new Set(), avant = new Map();
    A.morceaux.forEach(m => { if (!avant.has(m.cle)) avant.set(m.cle, m); });
    const haut = f.getBoundingClientRect().top, dHaut = (A.haut - haut) * k;
    if (!mvt) { nouveaux.forEach(el => { if (!avant.has(cle(el))) anime(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" }); }); return; }
    /* le fond de la fenêtre : une plaque derrière elle, dont le haut glisse de l'ancienne hauteur à la nouvelle */
    if (Math.abs(dHaut) > 1) {
      const cs = getComputedStyle(f), haut0 = Math.min(f.offsetTop, f.offsetTop + dHaut);
      FOND = document.createElement("div"); FOND.className = "cgf-fond"; FOND.setAttribute("aria-hidden", "true");
      Object.assign(FOND.style, { position: cs.position === "fixed" ? "fixed" : "absolute", left: f.offsetLeft + "px", width: f.offsetWidth + "px", top: haut0 + "px",
        height: (f.offsetHeight + Math.abs(dHaut) + 40) + "px", background: cs.backgroundColor, borderRadius: cs.borderTopLeftRadius + " " + cs.borderTopRightRadius + " 0 0",
        boxShadow: cs.boxShadow, zIndex: cs.zIndex, pointerEvents: "none" });
      f.parentNode.insertBefore(FOND, f); f.classList.add("cgf-anime");
      /* la plaque est mesurée à l'écran (la fenêtre peut avoir une marge ou un bord) : elle part de l'ancien haut et s'arrête pile au nouveau */
      const rf = FOND.getBoundingClientRect(), rn = f.getBoundingClientRect();
      if (Math.abs(rf.left - rn.left) > .5) FOND.style.left = (f.offsetLeft + (rn.left - rf.left) * k) + "px";
      const de = (A.haut - rf.top) * k, a = (rn.top - rf.top) * k, fond = FOND;
      const an = anime(fond, [{ transform: `translateY(${de}px)` }, { transform: `translateY(${a}px)` }], { fill: "forwards" });
      const fin = () => { if (FOND === fond) { fond.remove(); FOND = null; f.classList.remove("cgf-anime"); } };
      if (an) an.onfinish = fin; else fin();
      const pg = f.querySelector(".poig"); if (pg) anime(pg, [{ transform: `translateY(${dHaut}px)` }, { transform: "none" }]);
    }
    /* ce qui est au-dessus du calendrier : la distance que parcourt le haut (pour le calendrier qui arrive ou qui part) */
    let dZone = dHaut;
    nouveaux.forEach(el => { const m = avant.get(cle(el)); if (!m || pris.has(m)) return; pris.add(m);
      const r = el.getBoundingClientRect(), dy = (m.r.top - r.top) * k;
      if (el.classList.contains("cg-sem")) dZone = dy;
      if (Math.abs(dy) > .5) anime(el, [{ transform: `translateY(${dy}px)` }, { transform: "none" }]); });
    /* le calendrier qui arrive : en fondu, il suit le haut de la fenêtre */
    nouveaux.forEach(el => { if (avant.has(cle(el))) return;
      anime(el, [{ opacity: 0, transform: `translateY(${dZone}px)` }, { opacity: 1, transform: "none" }], { delay: 40, duration: DUREE - 40 }); });
    /* celui qui part : une copie à son ancienne place, qui s'efface en suivant le haut de la fenêtre */
    const fr = fc.getBoundingClientRect();
    A.morceaux.forEach(m => { if (pris.has(m) || nouveaux.some(el => cle(el) === m.cle)) return; if (!m.el.classList || m.el.classList.contains("fe-x")) return;
      const c = m.el.cloneNode(true); c.classList.add("cgf-clone"); c.setAttribute("aria-hidden", "true"); c.removeAttribute("id"); c.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
      Object.assign(c.style, { position: "absolute", top: ((m.r.top - fr.top) * k) + "px", left: ((m.r.left - fr.left) * k) + "px", width: (m.r.width * k) + "px", margin: "0", pointerEvents: "none", opacity: m.o });
      fc.appendChild(c);
      const an = anime(c, [{ opacity: m.o, transform: "none" }, { opacity: 0, transform: `translateY(${-dZone}px)` }], { duration: 200, easing: "ease-out", fill: "forwards" });
      if (an) an.onfinish = () => c.remove(); else c.remove(); });
  }

  /* la fenêtre se ferme ou change (Prévenir tes clientes ?) : plus rien ne traîne */
  new MutationObserver(() => { if (FOND && !E.classList.contains("fe")) nettoie(); }).observe(E, { attributes: true, attributeFilter: ["class"] });

  const st = document.createElement("style"); st.id = "fermer-fluide-css";
  st.textContent = `
html body #E .feuille.cgf-anime,html.v9 body #E.v9-cg .feuille.cgf-anime{background:transparent!important;box-shadow:none!important}
#E .feuille .cg-cal.cgf-cal{position:relative;overflow:hidden}
#E .feuille .cg-nav.cgf-nav{position:relative}
#E .feuille .cg-nav b.cgf-clone{display:block}
/* un mois a toujours 6 lignes (suite.js) : la ligne vide garde sa hauteur */
#E .feuille .cg-jours>.cg-v{height:42px}
@media (max-width:350px){#E .feuille .cg-jours>.cg-v{height:38px}}
/* les titres de la fenêtre : si ça passe à la ligne, deux lignes égales */
#E .feuille h3.cg-t{text-wrap:balance}`;
  document.head.appendChild(st);
})();
