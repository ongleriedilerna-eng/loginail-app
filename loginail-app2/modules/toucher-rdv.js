/* Loginail · 22/12 (Marie : « quand je clique sur un carré, sur mon planning, sur un rendez-vous […] je veux que ça fasse une animation
   en mode j'ai cliqué dessus. Un truc sympa. Comme fait Apple »).
   Avant, en vue Jour, le carré rapetissait de 3 % en presque une demi-seconde (gestes-iphone.js, gi-presse : pensé pour l'appui long) :
   sur un toucher rapide on ne voyait rien ; les pauses et les créneaux bloqués ne faisaient rien du tout.
   Maintenant le carré fait comme tous les boutons de l'appli (barre-doigt.js, 02/12 « comme l'iPhone ») : le doigt posé, il GONFLE un peu
   et s'éclaircit (0,14 s) ; le doigt levé, il se repose avec un petit ressort (0,45 s). Mêmes valeurs que les boutons (3 % pour un grand carré).
   - On anime « scale », pas « transform » : le déplacement d'un rendez-vous (suite.js) écrit « transform » sur le carré, on ne le gêne pas.
   - Elle fait défiler la journée : le carré attend 0,06 s avant de gonfler (comme les listes de l'iPhone) et ne gonfle pas si le doigt est parti.
   - Toucher très rapide : le carré gonfle quand même, au moins 0,13 s, pour qu'on le voie.
   - Elle reste appuyée (déplacer) : dès qu'il se soulève (ombre, suite.js), il retrouve sa taille : gonflé, il irait 3 % plus loin que le doigt
     et ne tomberait plus pile sur les lignes des heures.
   - Le menu de l'appui long (Appeler, SMS…) mesure le carré : il retrouve sa taille juste avant (gi-tenu), sinon la carte soulevée serait décalée.
   « Réduire les animations » : il s'éclaircit seulement.
   Les vues 3 jours et Semaine : leurs carrés sont des boutons, ils gonflaient déjà (barre-doigt.js). */
(() => {
  const E = document.getElementById("E"); if (!E || window.__toucherRdv) return; window.__toucherRdv = true;
  const C = "#E .pap .pr[data-rdv]";
  const st = document.createElement("style"); st.textContent = `
${C}.gi-presse{transform:none}
${C}.tr-appui{scale:1.03;filter:brightness(1.04);z-index:6;transition:scale .14s cubic-bezier(.2,.8,.2,1),filter .14s,box-shadow .2s}
${C}.tr-lache{z-index:6;transition:scale .45s cubic-bezier(.3,1.35,.5,1),filter .3s,box-shadow .2s}
html.gi-tenu ${C}:is(.tr-appui,.tr-lache){scale:none;transition:none}
@media (prefers-reduced-motion:reduce){${C}.tr-appui{scale:none;filter:brightness(.94)}${C}.tr-lache{transition:filter .2s}}`;
  document.head.appendChild(st);

  const ATTENTE = 130, MINI = 130, BOUGE = 8;
  let P = null;   /* le doigt posé : { el, x, y, id, t (minuterie avant de gonfler), t0 (heure où il a gonflé) } */
  const tenu = el => el.classList.contains("su-tient") || el.classList.contains("sg-tient");   /* elle le déplace */
  const gonfle = p => { clearTimeout(p.t); p.t = 0; if (p.t0 || !p.el.isConnected) return; clearTimeout(p.el._trL); p.el.classList.remove("tr-lache"); p.el.classList.add("tr-appui"); p.t0 = Date.now(); };
  const repose = el => { el.classList.add("tr-lache"); el.classList.remove("tr-appui"); clearTimeout(el._trL); el._trL = setTimeout(() => el.classList.remove("tr-lache"), 470); };
  const ecoute = on => { const f = on ? addEventListener : removeEventListener;
    f("pointermove", bouge, true); f("pointerup", leve, true); f("pointercancel", annule, true); f("touchend", finDoigt, true); f("touchcancel", finDoigt, true); };
  /* fin : toucher = vrai quand le doigt s'est levé sur place (le carré se montre même si c'était très rapide) */
  const fin = toucher => {
    if (!P) return; const p = P; P = null; ecoute(false); leveO.disconnect();
    if (!p.t0) { if (!toucher) { clearTimeout(p.t); return; } gonfle(p); }
    if (!p.t0) return;
    const el = p.el; clearTimeout(el._trM); el._trM = setTimeout(() => repose(el), Math.max(0, MINI - (Date.now() - p.t0)));
  };
  const bouge = e => { if (P && e.pointerId === P.id && Math.hypot(e.clientX - P.x, e.clientY - P.y) > BOUGE) fin(false); };
  const leve = e => { if (P && e.pointerId === P.id) fin(true); };
  /* le téléphone reprend le doigt pour faire défiler : le carré se repose */
  const annule = e => { if (P && e.pointerId === P.id) fin(false); };
  const finDoigt = e => { if (P && !(e.touches && e.touches.length)) fin(false); };
  /* le rendez-vous se soulève (elle reste appuyée pour le déplacer) : il retrouve sa taille, le doigt le porte pile */
  const leveO = new MutationObserver(() => { if (P && tenu(P.el)) fin(false); });
  E.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button) return;
    if (P) fin(false);   /* un 2e doigt : elle pince */
    if (e.isPrimary === false) return;
    const el = e.target.closest && e.target.closest(".pap .pr[data-rdv]");
    if (!el || !E.contains(el) || (E.classList.contains("fe") && !el.closest(".feuille"))) return;
    clearTimeout(el._trM);
    const p = P = { el, x: e.clientX, y: e.clientY, id: e.pointerId, t: 0, t0: 0 };
    p.t = setTimeout(() => { if (P === p) gonfle(p); }, e.pointerType === "mouse" ? 0 : ATTENTE);
    ecoute(true); leveO.observe(el, { attributes: true, attributeFilter: ["class"] });
  }, true);
  /* la journée défile sous le doigt (ou toute seule) : rien ne reste gonflé */
  document.addEventListener("scroll", () => { if (P) fin(false); }, true);
})();
