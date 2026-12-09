/* ===== 09/12 (Marie : « quand elles arrivent la première fois dans l'Accueil, elles ont le truc "tu veux changer la couleur de ton appli ?" ») =====
   La 1re fois qu'une pro arrive sur son Accueil, le VRAI Nuancier (Réglages › Nuancier de mon appli, les 32 couleurs, D237) monte du bas,
   avec la question « Tu veux changer la couleur de ton appli ? ». Elle touche une couleur : toute l'appli change derrière, tout de suite.
   « C'est bon » (ou la croix, ou glisser vers le bas) ferme ; elle garde Ciel si elle ne touche rien.
   Une seule fois par compte (user_metadata.couleur_vue + ce téléphone) ; jamais si elle a déjà choisi une couleur.
   Compte tout neuf : attend la fin de « la visite » (visite.js), puis la fenêtre monte. Rien pendant un écran par-dessus (ouverture, abonnement…).
   Essais : ?couleur1 = la montrer quand même ; ?parcours = rien n'est retenu. */
(function () {
  const Q = location.search, FORCE = /[?&]couleur1\b/.test(Q);
  const MEM = /[?&]parcours/.test(Q) ? (() => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } }; })() : localStorage;
  const uid = () => (S.user && S.user.id) || "";
  const CLE = () => "loginail-couleur-vue-" + uid();
  const vue = () => !!(S.user && S.user.user_metadata && S.user.user_metadata.couleur_vue) || (() => { try { return !!MEM.getItem(CLE()); } catch (e) { return false; } })();
  const aChoisi = () => { try { return !!localStorage.getItem("loginail-appli-teinte"); } catch (e) { return false; } };
  const marque = () => {
    try { MEM.setItem(CLE(), "1"); } catch (e) {}
    if (!S.user || window.SB_DEMO || /[?&]parcours/.test(Q)) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { couleur_vue: true });
    try { sb.auth.updateUser({ data: { couleur_vue: true } }).catch(() => {}); } catch (e) {}
  };

  const st = document.createElement("style");
  st.textContent = `
#E.c1-coul .v9sh[data-v9sh="couleur"]>.eg-haut>h3,#E.c1-coul .v9sh[data-v9sh="couleur"]>h3{font-size:22px;line-height:1.2;text-wrap:balance}
#E .c1-ok{display:block;width:100%;height:52px;margin:18px 0 4px;border:0;border-radius:26px;background:var(--v-acc,#2F4C7A);color:#fff;font:600 17px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out,filter .12s}
#E .c1-ok:active{transform:scale(.97);filter:brightness(.92)}`;
  document.head.appendChild(st);

  /* la question à la place du titre « Nuancier de mon appli », et le bouton « C'est bon » ; remis après chaque couleur touchée (la fenêtre se redessine) */
  const habille = () => {
    if (!E.classList.contains("c1-coul")) return;
    if (!E.classList.contains("fe")) { E.classList.remove("c1-coul"); return; }   /* fermée : on enlève la marque */
    const sh = E.querySelector('.feuille .fc .v9sh[data-v9sh="couleur"]');
    if (!sh) { E.classList.remove("c1-coul"); return; }   /* une autre fenêtre a pris la place */
    const h = sh.querySelector("h3"), s = sh.querySelector(".v9sh-s");
    if (h && h.textContent !== "Tu veux changer la couleur de ton appli ?") h.textContent = "Tu veux changer la couleur de ton appli ?";
    if (s && s.textContent !== "Tu pourras toujours la changer dans Réglages.") s.textContent = "Tu pourras toujours la changer dans Réglages.";
    if (!sh.querySelector(".c1-ok")) sh.insertAdjacentHTML("beforeend", '<button type="button" class="c1-ok">C’est bon</button>');
  };
  if (typeof E !== "undefined" && E) {
    new MutationObserver(habille).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    E.addEventListener("click", e => { if (e.target.closest && e.target.closest(".c1-ok")) { e.preventDefault(); e.stopPropagation(); ferme(); } }, true);
  }

  /* l'Accueil est bien à l'écran, rien par-dessus (visite, ouverture, abonnement, autre fenêtre) */
  const libre = () => {
    if (S.onglet !== "acc" || E.classList.contains("fe") || document.querySelector(".vis")) return false;
    const x = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    return !!(x && x.closest && x.closest("#E"));
  };
  let essais = 0, minuteur = 0;
  const tente = () => {
    clearTimeout(minuteur);
    if (!S.user || S.bloque || (!FORCE && (vue() || aChoisi()))) return;
    if (!libre()) { if (++essais < 180) minuteur = setTimeout(tente, 1000); return; }   /* on réessaie chaque seconde pendant 3 minutes (le temps de la visite) */
    minuteur = setTimeout(() => {   /* encore libre une demi-seconde plus tard : elle est vraiment arrivée */
      if (!libre()) return tente();
      marque();
      E.classList.add("c1-coul");
      if (!window.__nuancier || !window.__nuancier()) { E.classList.remove("c1-coul"); return; }
      habille();
    }, 500);
  };
  document.addEventListener("loginail-pret", () => { essais = 0; setTimeout(tente, 800); });
})();
