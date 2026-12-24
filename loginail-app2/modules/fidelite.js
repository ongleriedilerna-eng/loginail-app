/* ===== 23/12 (Marie : « dans l'Accueil, un "fidélisation" […] comme Partager mes dispos, mais ça fait partager ma fiche Google
   et ça met une jolie story pour Insta avec laissez-moi un avis ; elle a pas besoin de coller, il y a déjà sa page Google ») =====
   Accueil › Raccourcis › « Fidélité et avis » (les mots du groupe de Réglages), sous « Partager mes dispos ».
   Dedans : 3 stories à faire glisser (dessinées par dispos.js, aux couleurs de SON site), un bouton, puis les 3 réglages qui existent déjà.
   Le lien d'avis vient de sa fiche Google déjà reliée (avis.js, lien()). Pas de fiche reliée : le bouton l'emmène la relier.
   Instagram n'accepte pas qu'une appli pose un lien dans une story : il est copié, elle le colle dans l'autocollant « Lien ». */
(function () {
  if (typeof VUES === "undefined" || typeof E === "undefined") return;
  const svg = c => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg>`;
  const CHEV = '<span class="v9-chev"><svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg></span>';
  const IC = { coeur: svg('<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>'), message: svg('<path d="M4 5h16v11H9l-5 4z"/>'),
    carte: svg('<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M3 10.500h18"/>'), gateau: svg('<path d="M4 20h16v-7H4zM4 16.500h16M12 13V9M12 6.200v.1"/>') };
  const ligne = (ic, t, s, attr) => `<div class="v9-r"><div class="v9-av"${attr} role="button" tabindex="0"><span class="v9-ic">${ic}</span><div class="v9-tx"><b>${t}</b>${s ? `<span>${s}</span>` : ""}</div>${CHEV}</div></div>`;
  const lien = () => { try { return (window.__avis && window.__avis.lien()) || ""; } catch (e) { return ""; } };
  const NOMS = ["Laissez-moi un avis", "Vous aimez vos ongles ?", "Merci"];
  let IDX = 0;

  const st = document.createElement("style");
  st.textContent = `
html.v9 #E .fa-rang{display:flex;gap:14px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;padding:8px calc(50% - var(--fl)/2) 30px;--fl:min(236px,28vh)}
html.v9 #E .fa-rang::-webkit-scrollbar{display:none}
html.v9 #E .fa-s{all:unset;box-sizing:border-box;flex:none;width:var(--fl);aspect-ratio:9/16;scroll-snap-align:center;border-radius:calc(var(--fl)*.093);overflow:hidden;background:#E9EDF2;box-shadow:0 14px 26px -14px rgba(28,43,75,.45);cursor:pointer;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .3s;transform:scale(.93);opacity:.6;-webkit-tap-highlight-color:transparent}
html.v9 #E .fa-s:empty{animation:v9pulse 1s ease-in-out infinite alternate}
html.v9 #E .fa-s.on{transform:none;opacity:1}
html.v9 #E .fa-s img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;animation:fa-vient .22s ease-out}
@keyframes fa-vient{from{opacity:0}}
html.v9 #E .fa-pts{display:flex;justify-content:center;margin:-16px 0 0}
html.v9 #E .fa-pts button{all:unset;box-sizing:border-box;width:22px;height:24px;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
html.v9 #E .fa-pts i{width:7px;height:7px;border-radius:50%;background:var(--n9-nuit);opacity:.2;transition:opacity .2s}html.v9 #E .fa-pts .on i{opacity:1}
html.v9 #E .fa .v9-gros{margin-top:8px}
html.v9 #E .fa-dit{margin:10px 14px 0;font:400 14px/1.350 Jost,sans-serif;color:var(--n9-gris);text-align:center}
html.v9 #E .fa .v9-liste{margin:18px 16px 0;text-align:left}
/* 25/12 (Marie : « que les photos soient un peu moins grandes, qu’on voie dans le tel jusqu’au SMS ») : la story prend la place qui reste une fois le bouton,
   la phrase et les 3 lignes posés (--fk = leur hauteur) ; tout se voit sans descendre. cqh = la hauteur de la fenêtre, barre de l’iPhone retirée. */
@supports (width:1cqh){html.v9 #E .feuille:has(.fa){container-type:size;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 14px)!important}
html.v9 #E .v9s.fa{padding-bottom:0}html.v9 #E .fa{--fk:437px}html.v9 #E .fa.fa-seul{--fk:389px}
html.v9 #E .fa-rang{--fl:clamp(100px,(100cqh - var(--fk))*.5625,236px)}
@container (max-height:650px){html.v9 #E .fa{--fk:409px}html.v9 #E .fa.fa-seul{--fk:363px}html.v9 #E .fa .v9-gros{height:50px}html.v9 #E .fa .v9-liste{margin-top:14px}html.v9 #E .fa .v9-av{min-height:54px;padding-top:9px;padding-bottom:9px}html.v9 #E .fa-dit{margin-top:8px}}}
@media (prefers-reduced-motion:reduce){html.v9 #E .fa-s,html.v9 #E .fa-s:empty,html.v9 #E .fa-s img{transition:none;animation:none}}`;
  document.head.appendChild(st);

  function ouvreFa() {
    const ok = !!lien();
    ouvre(`<div class="v9s fa${ok ? "" : " fa-seul"}"><div class="v9s-tete"><h3>Fidélité et avis</h3><p>${ok ? "Glisse et choisis ta story" : "Relie ta fiche Google une seule fois"}</p></div>
      <div class="fa-rang" aria-label="Choisis ta story">${NOMS.map((n, i) => `<button class="fa-s${i === IDX ? " on" : ""}" data-fa="${i}" aria-label="Story : ${n}"></button>`).join("")}</div>
      <div class="fa-pts">${NOMS.map((n, i) => `<button data-fa="${i}" class="${i === IDX ? "on" : ""}" aria-label="${n}"><i></i></button>`).join("")}</div>
      ${ok ? `<button class="v9-gros" data-fa="go">Partager en story</button><p class="fa-dit">Ton lien d’avis Google se copie tout seul. Dans Instagram, mets l’autocollant « Lien » sur la case blanche et colle.</p>`
        : `<button class="v9-gros" data-av="reg" data-fa-vers>Relier ma fiche Google</button>`}
      <div class="v9-liste">${ligne(IC.message, "Demander un avis par message", "", ' data-av="reg" data-fa-vers')}${ligne(IC.carte, "Carte de fidélité", "", ' data-v9f="fid" data-fa-vers')}${ligne(IC.gateau, "SMS d’anniversaire", "", ' data-a="ms-anniv" data-fa-vers')}</div></div>`);
    const r = E.querySelector(".fc .fa-rang"); if (!r) return;
    const pos = i => { const b = r.children[i]; return b.offsetLeft + b.offsetWidth / 2 - r.offsetLeft - r.clientWidth / 2; };
    r.scrollLeft = pos(IDX); r._va = i => r.scrollTo({ left: pos(i), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    /* 25/12 : revenue par ‹, la fenêtre est la même mais le navigateur a remis les stories au début : on voyait la 1re, c’est la 3e qui partait. On remet au milieu celle qui est choisie. */
    if (window.ResizeObserver) new ResizeObserver(() => { if (r.clientWidth) r.scrollLeft = pos(IDX); }).observe(r);
    r.addEventListener("scroll", () => { let m = 0, d = 1e9; [...r.children].forEach((b, i) => { const e = Math.abs(pos(i) - r.scrollLeft); if (e < d) { d = e; m = i; } });
      if (m === IDX) return; IDX = m; [...r.children].forEach((b, i) => b.classList.toggle("on", i === m)); E.querySelectorAll(".fc .fa-pts button").forEach((b, i) => b.classList.toggle("on", i === m)); }, { passive: true });
    /* celle qu'elle regarde d'abord, puis les autres, une par une (toutes ensemble, la première attendait les deux autres) */
    (async () => { for (const i of [IDX, 0, 1, 2].filter((x, k, l) => l.indexOf(x) === k)) { const b = r.children[i]; if (!b.isConnected) return;
      try { const v = await window.__storyAvis.image(i); if (b.isConnected) b.innerHTML = `<img src="${v.url}" alt="" draggable="false">`; } catch (e) { console.warn(e); } } })();
  }
  window.__fidelite = ouvreFa;

  addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    if (t.closest("[data-fa-vers]")) { if (t.closest('[data-v9f="fid"]') && !(window.V9FEN && V9FEN.fid)) try { VUES.re(); } catch (x) {}   /* la fenêtre « Carte de fidélité » est fabriquée par l'écran Réglages */
      return; }
    const b = t.closest("[data-fa]"); if (!b || !E.contains(b)) return; e.stopPropagation(); e.preventDefault(); const k = b.dataset.fa;
    if (k === "ouvre") return ouvreFa();
    if (k === "go") { if (b.disabled) return; b.disabled = true; window.__storyAvis.partage(IDX, lien()).catch(x => { console.error(x); dit("Oups, l’image n’a pas pu se faire. Réessaie."); }).finally(() => { b.disabled = false; }); return; }
    const r = E.querySelector(".fc .fa-rang"); if (r && r._va) r._va(+k); }, true);
  /* 23/12 soir (Marie : « demander un avis par message, ça me ferme le truc et après ça me le réouvre ») : cette fenêtre se rouvrait toute seule dès qu'on
     fermait (croix, à côté, pouce, Enregistrer), même après ‹. Le retour est déjà fait par fleche-retour.js : ‹ revient ici, × ferme (D248).
     Après « Enregistrer », on revient ici sans que rien ne se ferme : avis.js et anniv.js demandent __fideliteDela(). */
  window.__fideliteDela = () => { const P = window.__rfPile ? window.__rfPile().pile : [], d = P[P.length - 1] || ""; if (S.onglet !== "acc" || !E.classList.contains("fe") || !d.startsWith("Fidélité et avis|")) return false;
    const a = document.activeElement; if (a && a.blur) a.blur(); ouvreFa(); return true; };

  /* les fonds de son site déjà lus : la 1re story se prépare pendant qu'elle regarde l'Accueil ; sinon dès que son doigt se pose sur la ligne */
  const avance = () => { try { if (S.user && window.__storyAvis) window.__storyAvis.image(IDX).catch(() => {}); } catch (e) {} };
  addEventListener("pointerdown", e => { if (e.target.closest && e.target.closest('[data-fa="ouvre"]')) avance(); }, { capture: true, passive: true });
  const ajoute = h => { const f = document.createElement("div"); f.innerHTML = h; const d = f.querySelector('.v9-av[data-v9="dispos"]'); if (!d) return h;
    d.closest(".v9-r").insertAdjacentHTML("afterend", ligne(IC.coeur, "Fidélité et avis", "Ta story pour avoir des avis Google", ' data-fa="ouvre"')); return f.innerHTML; };
  const pose = () => { if (pose.fait) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); if (!S.user) return h; setTimeout(() => { if (window.F100) avance(); }, 2500); try { return ajoute(h); } catch (e) { console.error(e); return h; } };
    if (S.user && S.onglet === "acc") rendu(); };
  if (window.__dcl) pose(); else document.addEventListener("DOMContentLoaded", pose);
})();
