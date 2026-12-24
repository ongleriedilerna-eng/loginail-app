/* 24/12 (Marie : « quand elle descend, ça fait comme si on appuyait dessus ») : un bouton ne s'enfonce que si on appuie VRAIMENT dessus, comme sur l'iPhone.
   Avant : la règle « :active » s'allume dès que le doigt se pose, même quand il va faire défiler la page.
   Maintenant, dans une page ou une fenêtre qui défile : on attend 0,13 s sans bouger avant d'enfoncer le bouton ; si le doigt part, rien ne s'allume (ou ça s'éteint tout de suite) ;
   un toucher très court se voit quand même, quand le doigt se lève. Les ronds du haut, la barre du bas et la souris : tout de suite, comme avant.
   Comment : « :active » est remplacé par « [ap-on] » dans TOUS les styles de l'appli (les futurs modules écrivent « :active » comme d'habitude), et c'est ici qu'on pose ap-on.
   Un attribut et pas une classe : les modules qui surveillent les classes ne voient rien. Chargé avant app2.js. */
(() => {
  const E = document.getElementById("E"); if (!E || !window.PointerEvent) return;
  const ATTENTE = 130, BOUGE = 6, TOUCHER = 10, MINI = 120, ELAN = 90;
  const TOUT_DE_SUITE = ".ong,.v-ronds,.v-btns,.v-rondb,.v-fab,.md-bas,.jc-rond,.md-auj";

  /* 1 · les styles : chaque feuille est traitée une seule fois, les nouvelles au toucher suivant */
  const vues = new WeakSet(), ACTIF = /:active(?![\w-])/g;
  const change = rs => { for (const r of rs) {
    if (r.selectorText && r.selectorText.includes(":active")) r.selectorText = r.selectorText.replace(ACTIF, "[ap-on]");
    if (r.cssRules && r.cssRules.length) change(r.cssRules); } };
  const styles = () => { for (const f of document.styleSheets) { if (vues.has(f)) continue; try { change(f.cssRules); } catch (e) {} vues.add(f); } };
  addEventListener("load", () => setTimeout(styles, 1200));

  /* 2 · le doigt */
  let P = null;   /* { l : les éléments sous le doigt, x, y, id, t : la minuterie, t0 : l'heure où ça s'est enfoncé } */
  const defile = new WeakMap();
  const chemin = t => { const l = []; for (let n = t; n && n !== E && n !== document.body && n.nodeType === 1; n = n.parentElement) l.push(n); return l; };
  const dansCeQuiDefile = l => l.some(n => {
    if (n.matches(".vue,.feuille")) return true;   /* un écran se glisse aussi de côté (la journée, la semaine), une fenêtre se tire avec le pouce */
    const h = n.scrollHeight > n.clientHeight + 1, w = n.scrollWidth > n.clientWidth + 1; if (!h && !w) return false;
    const s = getComputedStyle(n); return h && /auto|scroll/.test(s.overflowY) || w && /auto|scroll/.test(s.overflowX); });
  /* « appui » et « appui-fin » : pour les modules qui ont leur propre effet (barre-doigt.js : les boutons qui gonflent) */
  const allume = p => { clearTimeout(p.t); if (p.t0 || !p.l[0] || !p.l[0].isConnected) return; p.t0 = Date.now(); p.l.forEach(n => { n._ap = p; n.setAttribute("ap-on", ""); });
    p.l[0].dispatchEvent(new CustomEvent("appui", { bubbles: true, detail: p })); };
  const eteint = p => { if (!p.t0) return; p.t0 = 0; p.l.forEach(n => { if (n._ap === p) { n._ap = null; n.removeAttribute("ap-on"); } }); dispatchEvent(new CustomEvent("appui-fin", { detail: p })); };
  const lache = () => { const p = P; P = null; if (!p) return; clearTimeout(p.t); eteint(p); };   /* elle fait défiler : rien ne reste enfoncé */

  addEventListener("pointerdown", e => {
    if (P) { lache(); if (e.isPrimary === false) return; }   /* 2e doigt : elle pince */
    if (e.isPrimary === false || e.button > 0 || !e.target || e.target.nodeType !== 1) return;
    styles();
    const l = chemin(e.target), p = P = { l, x: e.clientX, y: e.clientY, id: e.pointerId, t: 0, t0: 0 };
    /* l'écran se redessine pendant l'appui : le bouton n'est plus là, son « doigt levé » n'arrive qu'à lui ; on l'écoute donc aussi sur lui */
    const sur = () => setTimeout(() => { if (P === p) P = null; clearTimeout(p.t); eteint(p); }, 250); ["touchend", "touchcancel", "pointerup", "pointercancel"].forEach(t => e.target.addEventListener(t, sur, { once: true, passive: true }));
    if (e.pointerType === "mouse" || (e.target.closest(TOUT_DE_SUITE)) || !dansCeQuiDefile(l)) return allume(p);
    if (l.some(n => Date.now() - (defile.get(n) || 0) < ELAN)) { P = null; return; }   /* la page file encore : ce doigt l'arrête, il n'appuie pas */
    p.t = setTimeout(() => { if (P === p) allume(p); }, ATTENTE);
  }, { capture: true, passive: true });
  addEventListener("pointermove", e => {
    if (!P || e.pointerId !== P.id || e.pointerType === "mouse") return;
    const d = Math.hypot(e.clientX - P.x, e.clientY - P.y);
    if (d > TOUCHER) lache(); else if (d > BOUGE) { clearTimeout(P.t); eteint(P); }   /* entre les deux, on ne sait pas encore : éteint, mais un vrai toucher se verra au lever */
  }, { capture: true, passive: true });
  addEventListener("pointerup", e => {
    const p = P; if (!p || e.pointerId !== p.id) return; P = null; clearTimeout(p.t);
    const fin = () => setTimeout(() => eteint(p), Math.max(0, MINI - (Date.now() - p.t0)));
    if (p.t0) return fin();
    /* toucher très rapide : « appui » n'arrive qu'après le clic, donc après l'ouverture de la fenêtre. « appui-leve » part tout de suite (heure-visee.js : la case foncée du Planning) */
    if (p.l[0] && p.l[0].isConnected) p.l[0].dispatchEvent(new CustomEvent("appui-leve", { bubbles: true, detail: p }));
    requestAnimationFrame(() => { if (P) return; allume(p); if (p.t0) fin(); });   /* après le clic : ce qui mesure le bouton le voit à sa vraie taille */
  }, { capture: true, passive: true });
  addEventListener("pointercancel", lache, { capture: true, passive: true });
  addEventListener("blur", lache);
  document.addEventListener("visibilitychange", () => { lache(); document.querySelectorAll("[ap-on]").forEach(n => n.removeAttribute("ap-on")); });   /* avant la photo de l'écran gardé (app2.js) */
  document.addEventListener("scroll", e => { const z = e.target; if (z && z.nodeType === 1) defile.set(z, Date.now()); }, { capture: true, passive: true });
})();
