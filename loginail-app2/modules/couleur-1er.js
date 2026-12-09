/* ===== 09/12 (Marie : « quand elles arrivent la première fois dans l'Accueil, elles ont le truc "tu veux changer la couleur de ton appli ?" »,
   puis « non pas ouvert comme ça, mais un truc en mode : elle sait comme ça qu'elle peut faire ça au début ») =====
   Pas la grande fenêtre : un PETIT message sur l'Accueil, elle choisit d'y aller ou pas. 2 versions à comparer :
   A · une bulle en bas, au-dessus de la barre : « Tu veux changer la couleur de ton appli ? » + « Choisir » (ouvre le Nuancier) + croix ;
   B · une carte en haut de l'Accueil : la même question + 6 ronds qu'on touche (l'appli change tout de suite) + « Les 32 couleurs » + croix.
   Le message reste jusqu'à ce qu'elle le ferme (croix ou « C'est bon ») ; ensuite plus jamais (user_metadata.couleur_vue + ce téléphone).
   Jamais si elle a déjà choisi une couleur avant ; jamais pendant la visite (compte neuf : après).
   Essais : ?couleur1 = le montrer quand même ; &c1=a ou &c1=b = la version ; ?parcours = rien n'est retenu. */
(function () {
  const Q = location.search, FORCE = /[?&]couleur1\b/.test(Q);
  const VER = ((Q.match(/[?&]c1=([ab])/) || [])[1]) || "b";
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
  const choisi = () => teinte() !== deja;   /* elle a touché une couleur depuis que le message est là */
  const RONDS = [["ciel", "#7FB6E8", "Ciel"], ["poudre", "#B9707F", "Rose poudré"], ["sauge", "#4F6E55", "Sauge"], ["lilas", "#9268B0", "Lilas"], ["terracotta", "#A4502F", "Terracotta"], ["graphite", "#4A4E55", "Graphite"]];
  const X = '<svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  const st = document.createElement("style");
  st.textContent = `
#E .c1-x{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:var(--v-rose,#E6F1FB);color:var(--v-doux,#6E7A8E);display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .c1-x:active{transform:scale(.92)}
/* B · la carte */
#E .c1-carte{position:relative;background:#fff;border-radius:22px;padding:14px 14px 12px 16px;margin:12px 0 4px;box-shadow:0 1px 2px rgba(28,43,75,.04)}
#E .c1-carte .c1-l{display:flex;align-items:flex-start;gap:10px}
#E .c1-carte b{flex:1;font:600 15.5px/1.3 Jost,sans-serif;color:var(--v-fonce,#1F2B40)}
#E .c1-r{display:flex;justify-content:space-between;gap:6px;margin:12px 2px 10px}
#E .c1-r button{width:clamp(32px,9vw,38px);height:clamp(32px,9vw,38px);border-radius:50%;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .15s ease-out}
#E .c1-r button:active{transform:scale(.9)}
#E .c1-r button.on{box-shadow:0 0 0 2.5px #fff,0 0 0 4px var(--v-fonce,#1F2B40)}
#E .c1-bas{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:34px}
#E .c1-tout{border:0;background:none;padding:6px 0;font:500 14px Jost,sans-serif;color:var(--v-acc,#2F4C7A);cursor:pointer}
#E .c1-bon{height:34px;padding:0 18px;border:0;border-radius:17px;background:var(--v-acc,#2F4C7A);color:#fff;font:600 14px Jost,sans-serif;cursor:pointer}
#E .c1-bon:active{transform:scale(.97)}
/* A · la bulle en bas */
.c1-bulle{position:fixed;left:12px;right:12px;z-index:60;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 12px;background:#fff;border-radius:22px;box-shadow:0 8px 28px rgba(28,43,75,.16),0 1px 3px rgba(28,43,75,.08);max-width:480px;margin:0 auto}
.c1-bulle.c1-entre{animation:c1-monte .45s cubic-bezier(.2,.8,.2,1) both}
.c1-bulle.c1-part{animation:c1-descend .22s ease-in both}
@keyframes c1-monte{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
@keyframes c1-descend{to{transform:translateY(16px);opacity:0}}
.c1-bulle .c1-pts{flex:none;display:flex}
.c1-bulle .c1-pts i{width:16px;height:16px;border-radius:50%;border:2px solid #fff;margin-left:-6px}.c1-bulle .c1-pts i:first-child{margin-left:0}
.c1-bulle b{flex:1;min-width:0;font:500 14px/1.25 Jost,sans-serif;color:var(--v-fonce,#1F2B40)}
.c1-bulle .c1-ch{flex:none;height:34px;padding:0 14px;border:0;border-radius:17px;background:var(--v-acc,#2F4C7A);color:#fff;font:600 14px Jost,sans-serif;cursor:pointer}
.c1-bulle .c1-ch:active{transform:scale(.97)}
.c1-bulle .c1-x{flex:none;width:30px;height:30px;border:0;border-radius:50%;background:var(--v-rose,#E6F1FB);color:var(--v-doux,#6E7A8E);display:grid;place-items:center;cursor:pointer}
@media (prefers-reduced-motion:reduce){.c1-bulle.c1-entre,.c1-bulle.c1-part{animation:none}}`;
  document.head.appendChild(st);

  /* l'Accueil est bien à l'écran, rien par-dessus */
  const surAccueil = () => S.onglet === "acc" && !E.classList.contains("fe") && !document.querySelector(".vis");

  /* ---------- B · la carte, remise après chaque dessin de l'Accueil ---------- */
  const carte = () => {
    const t = teinte() || "ciel";
    return `<div class="c1-carte" role="group" aria-label="Couleur de ton appli"><div class="c1-l"><b>Tu veux changer la couleur de ton appli ?</b><button type="button" class="c1-x" data-c1="ferme" aria-label="Fermer">${X}</button></div>`
      + `<div class="c1-r">${RONDS.map(r => `<button type="button" data-v-t="${r[0]}" class="${r[0] === t ? "on" : ""}" style="background:${r[1]}" aria-label="${r[2]}"></button>`).join("")}</div>`
      + `<div class="c1-bas"><button type="button" class="c1-tout" data-c1="tout">Les 32 couleurs</button>${choisi() ? '<button type="button" class="c1-bon" data-c1="ferme">C’est bon</button>' : ""}</div></div>`;
  };
  const poseCarte = () => {
    if (!actif || VER !== "b" || S.onglet !== "acc") return;
    const v = E.querySelector(':scope>.vue.on'); if (!v || v.querySelector(".c1-carte")) return;
    const haut = v.querySelector(":scope>.v-haut-acc");
    if (haut) haut.insertAdjacentHTML("afterend", carte()); else v.insertAdjacentHTML("afterbegin", carte());
  };

  /* ---------- A · la bulle, au-dessus de la barre du bas ---------- */
  let bulle = null;
  const placeBulle = () => { if (!bulle) return; const n = document.querySelector("nav.ong"); const haut = n ? n.getBoundingClientRect().top : innerHeight - 80;
    bulle.style.bottom = Math.max(12, innerHeight - haut + 10) + "px"; };
  const montreBulle = () => {
    if (bulle || VER !== "a") return;
    bulle = document.createElement("div"); bulle.className = "c1-bulle" + (RM() ? "" : " c1-entre"); bulle.setAttribute("role", "dialog"); bulle.setAttribute("aria-label", "Couleur de ton appli");
    bulle.innerHTML = `<span class="c1-pts" aria-hidden="true">${RONDS.slice(1, 4).map(r => `<i style="background:${r[1]}"></i>`).join("")}</span><b>Tu veux changer la couleur de ton appli ?</b><button type="button" class="c1-ch" data-c1="tout">Choisir</button><button type="button" class="c1-x" data-c1="ferme" aria-label="Fermer">${X}</button>`;
    E.appendChild(bulle); placeBulle(); addEventListener("resize", placeBulle);
  };
  const cacheBulle = (pour) => { if (!bulle) return; const b = bulle; if (pour) { bulle = null; removeEventListener("resize", placeBulle); }
    if (RM()) b.remove(); else { b.classList.remove("c1-entre"); b.classList.add("c1-part"); setTimeout(() => b.remove(), 220); } if (!pour) bulle = null; };
  /* la bulle ne se voit que sur l'Accueil, sans fenêtre ouverte */
  const suitBulle = () => {
    if (!E.classList.contains("fe") && E.classList.contains("c1-coul")) { E.classList.remove("c1-coul"); if (actif && VER === "a" && choisi()) return fini(); }   /* Nuancier refermé (A) : couleur choisie = fini */
    if (!actif || VER !== "a") return; if (surAccueil()) { if (!bulle) montreBulle(); else placeBulle(); } else if (bulle) { bulle.remove(); bulle = null; } };

  /* ---------- fermer pour de bon ---------- */
  const fini = () => { actif = false; marque(); cacheBulle(true);
    const c = E.querySelector(".c1-carte"); if (c) { if (RM()) c.remove(); else c.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.97)" }], { duration: 200, easing: "ease-in" }).onfinish = () => c.remove(); } };

  if (typeof E !== "undefined" && E) {
    new MutationObserver(() => { poseCarte(); suitBulle(); }).observe(E, { childList: true, subtree: false, attributes: true, attributeFilter: ["class"] });
    new MutationObserver(() => poseCarte()).observe(E, { childList: true, subtree: true });
    E.addEventListener("click", e => {
      const b = e.target.closest && e.target.closest("[data-c1]");
      if (b) { e.preventDefault(); e.stopPropagation();
        if (b.dataset.c1 === "ferme") return fini();
        if (b.dataset.c1 === "tout") { if (VER === "a") cacheBulle(); E.classList.add("c1-coul"); if (!window.__nuancier || !window.__nuancier()) E.classList.remove("c1-coul"); return; } }
    }, true);
  }

  /* ---------- quand : son Accueil vient de se charger ---------- */
  let essais = 0, minuteur = 0;
  const tente = () => {
    clearTimeout(minuteur);
    if (!S.user || S.bloque || actif) return;
    if (!FORCE && (vue() || teinte())) return;
    if (!surAccueil()) { if (++essais < 180) minuteur = setTimeout(tente, 1000); return; }   /* chaque seconde, 3 minutes (le temps de la visite) */
    deja = teinte(); actif = true; poseCarte(); suitBulle();
  };
  document.addEventListener("loginail-pret", () => { essais = 0; setTimeout(tente, 900); });
})();
