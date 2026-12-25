/* ===== 09/12 (Marie : « quand elles arrivent la première fois dans l'Accueil, elles ont le truc "tu veux changer la couleur de ton appli ?" »,
   puis « non pas ouvert comme ça, mais un truc en mode : elle sait comme ça qu'elle peut faire ça au début », puis « Je garde A ») =====
   Pas la grande fenêtre : une PETITE BULLE en bas de l'Accueil, juste au-dessus de la barre :
   3 petits ronds de couleur + « Tu veux changer la couleur de ton appli ? » + « Choisir » (ouvre le vrai Nuancier, 32 couleurs) + croix.
   La bulle ne se voit que sur l'Accueil (cachée sur les autres onglets et quand une fenêtre est ouverte).
   Elle reste jusqu'à ce qu'elle la ferme (croix) ou choisisse une couleur ; ensuite plus jamais (user_metadata.couleur_vue + ce téléphone).
   Jamais si elle a déjà choisi une couleur avant ; jamais pendant la visite (compte neuf : après).
   Essais : ?couleur1 = la montrer quand même ; ?parcours = rien n'est retenu. */
(function () {
  const Q = location.search, FORCE = /[?&]couleur1\b/.test(Q);
  const MEM = /[?&]parcours/.test(Q) ? (() => { const m = {}; return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); } }; })() : localStorage;
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const uid = () => (S.user && S.user.id) || "";
  const CLE = () => "loginail-couleur-vue-" + uid();
  const vue = () => !!(S.user && S.user.user_metadata && S.user.user_metadata.couleur_vue) || (() => { try { return !!MEM.getItem(CLE()); } catch (e) { return false; } })();
  const teinte = () => { try { return localStorage.getItem("loginail-appli-teinte") || ""; } catch (e) { return ""; } };
  const marque = () => {
    try { MEM.setItem(CLE(), "1"); } catch (e) {}
    if (!S.user || window.SB_DEMO || /[?&]parcours/.test(Q)) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { couleur_vue: true });
    try { sb.auth.updateUser({ data: { couleur_vue: true } }).catch(() => {}); } catch (e) {}
  };
  let actif = false, deja = "";
  const choisi = () => teinte() !== deja;   /* elle a touché une couleur depuis que la bulle est là */
  const PTS = ["#B9707F", "#4F6E55", "#9268B0"];   /* Rose poudré, Sauge, Lilas */
  const X = '<svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  const st = document.createElement("style");
  st.textContent = `
.c1-bulle{position:absolute;left:12px;right:12px;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 12px;background:#fff;border-radius:22px;box-shadow:0 8px 28px rgba(28,43,75,.16),0 1px 3px rgba(28,43,75,.08);max-width:480px;margin:0 auto}
.c1-bulle.c1-entre{animation:c1-monte .45s cubic-bezier(.2,.8,.2,1) both}
.c1-bulle.c1-part{animation:c1-descend .22s ease-in both}
@keyframes c1-monte{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@keyframes c1-descend{to{transform:translateY(16px);opacity:0}}
.c1-bulle .c1-pts{flex:none;display:flex}
.c1-bulle .c1-pts i{width:16px;height:16px;border-radius:50%;border:2px solid #fff;margin-left:-6px}.c1-bulle .c1-pts i:first-child{margin-left:0}
.c1-bulle b{flex:1;min-width:0;font:500 14px/1.25 Jost,sans-serif;color:var(--v-fonce,#1F2B40)}
.c1-bulle .c1-ch{flex:none;height:34px;padding:0 14px;border:0;border-radius:17px;background:var(--v-acc,#2F4C7A);color:#fff;font:600 14px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
.c1-bulle .c1-ch:active{transform:scale(.97)}
.c1-bulle .c1-x{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:var(--v-rose,#E6F1FB);color:var(--v-doux,#6E7A8E);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.c1-bulle .c1-x:active{transform:scale(.92)}
@media (prefers-reduced-motion:reduce){.c1-bulle.c1-entre,.c1-bulle.c1-part{animation:none}}`;
  document.head.appendChild(st);

  /* l'Accueil est bien à l'écran, rien par-dessus. 25/12 (vidéo de Marie) : l'onglet peut encore dire « acc » pendant qu'elle crée son site ; la bulle se posait sur « Je prends… » : on regarde l'Accueil lui-même */
  const surAccueil = () => S.onglet === "acc" && !!E.querySelector('.vue.on[data-p="acc"]') && !E.classList.contains("fe") && !document.querySelector(".vis");
  /* 22/12 (Marie : la carte « Mettre mon site en ligne » de l'Accueil) : la bulle ne se pose jamais sur ce bouton. Elle attend qu'il soit dégagé
     (elle a fait défiler l'Accueil, ou l'écran est assez haut). 84 = la hauteur de la bulle et ses marges. */
  const gene = () => { const n = document.querySelector("nav.ong"); if (!n) return false;
    return [...E.querySelectorAll('.vue.on[data-p="acc"] :is(.sv-acc .sv-go,.tj-c button)')].some(b => sous(b, n)); };   /* 25/12 : ni sur « Préparer mes tarifs » */
  const sous = (b, n) => { const k = (E.offsetHeight && E.getBoundingClientRect().height / E.offsetHeight) || 1, r = b.getBoundingClientRect(), bas = n.getBoundingClientRect().top; return r.height > 0 && r.bottom > bas - 84 * k && r.top < bas; };

  /* 23/12 (tour « plus intuitive », Marie : « ok ») : le premier jour, son Accueil lui proposait DEUX choses à la fois : la carte « Faire le tour » en haut
     et cette bulle en bas. Une seule : tant que la carte du tour est là (la-suite.js), la bulle attend. Tour fait ou carte fermée : elle arrive. */
  const tourLa = () => !!E.querySelector('.vue.on[data-p="acc"] [data-ls-carte="tour"]');
  let bulle = null;
  /* 22/12 (Marie : sur l'ordinateur, la bulle passait SOUS la barre et dépassait du téléphone) : la bulle se range DANS l'écran de l'appli
     (plus dans la fenêtre), et la mesure se fait à l'échelle de cet écran, qui est rétréci quand le téléphone est dessiné sur un ordinateur. */
  const place = () => { if (!bulle) return; const n = document.querySelector("nav.ong"), e = E.getBoundingClientRect(), k = (E.offsetHeight && e.height / E.offsetHeight) || 1;
    const haut = n ? n.getBoundingClientRect().top : e.bottom - 80 * k;
    bulle.style.bottom = Math.max(12, Math.round((e.bottom - haut) / k + 10)) + "px"; };
  const montre = () => {
    if (bulle) return;
    bulle = document.createElement("div"); bulle.className = "c1-bulle" + (RM() ? "" : " c1-entre"); bulle.setAttribute("role", "dialog"); bulle.setAttribute("aria-label", "Couleur de ton appli");
    bulle.innerHTML = `<span class="c1-pts" aria-hidden="true">${PTS.map(c => `<i style="background:${c}"></i>`).join("")}</span><b>Tu veux changer la couleur de ton appli ?</b><button type="button" class="c1-ch" data-c1="tout">Choisir</button><button type="button" class="c1-x" data-c1="ferme" aria-label="Fermer">${X}</button>`;
    E.appendChild(bulle); place();
  };
  const cache = (doux) => { if (!bulle) return; const b = bulle; bulle = null;
    if (!doux || RM()) b.remove(); else { b.classList.remove("c1-entre"); b.classList.add("c1-part"); setTimeout(() => b.remove(), 220); } };
  const fini = () => { actif = false; marque(); cache(true); };
  /* après chaque changement d'écran : la bulle sur l'Accueil seulement ; Nuancier refermé avec une couleur choisie = fini */
  const suit = () => {
    if (!E.classList.contains("fe") && E.classList.contains("c1-coul")) { E.classList.remove("c1-coul"); if (actif && choisi()) return fini(); }
    if (!actif) return; if (surAccueil() && !gene() && !tourLa()) { if (!bulle) montre(); else place(); } else cache(surAccueil()); };
  let arret = 0; const defile = () => { if (!actif || !E.querySelector(".sv-acc,.tj-c")) return; if (bulle && gene()) suit(); clearTimeout(arret); arret = setTimeout(suit, 160); };   /* elle s'efface tout de suite, et ne revient qu'une fois le défilement arrêté */

  if (typeof E !== "undefined" && E) {
    new MutationObserver(suit).observe(E, { childList: true, attributes: true, attributeFilter: ["class"] });
    addEventListener("resize", () => { place(); suit(); });
    E.addEventListener("scroll", defile, { capture: true, passive: true });
    E.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-c1]"); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      if (b.dataset.c1 === "ferme") return fini();
      cache(true); E.classList.add("c1-coul"); if (!window.__nuancier || !window.__nuancier()) E.classList.remove("c1-coul");   /* « Choisir » */
    }, true);
  }

  /* ---------- quand : son Accueil vient de se charger ---------- */
  let essais = 0, minuteur = 0;
  const tente = () => {
    clearTimeout(minuteur);
    if (!S.user || S.bloque || actif) return;
    if (!FORCE && (vue() || teinte())) return;
    if (!surAccueil()) { if (++essais < 180) minuteur = setTimeout(tente, 1000); return; }   /* chaque seconde, 3 minutes (le temps de la visite) */
    deja = teinte(); actif = true; suit();
  };
  document.addEventListener("loginail-pret", () => { essais = 0; setTimeout(tente, 900); });
})();
