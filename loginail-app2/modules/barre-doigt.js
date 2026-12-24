/* Loginail · 02/12 (Marie, 2 vidéos de l'iPhone : « faut que l'appli soit comme ça. les boutons quand on clique dessus le même effet,
   qu'on glisse le doigt sur la barre en bas… genre style Apple »). Compétences apple-design + gestures.
   1 · LA BARRE DU BAS : on pose le doigt → la pastille se soulève en grosse bulle de verre, sous le doigt ;
       elle suit le doigt 1 pour 1 d'un onglet à l'autre (l'icône sous la bulle grossit et se colore, petit « tic » à chaque onglet) ;
       on lâche → la bulle se pose sur l'onglet le plus proche, qui s'ouvre. Remplace le « glisser = onglet d'à côté » du 28/11.
   2 · LES BOUTONS : au toucher ils GONFLENT un peu (comme l'iPhone), au lieu de rétrécir et pâlir ; ils se reposent avec un petit ressort.
       Plus le bouton est petit, plus il gonfle (petit rond 12 %, bouton moyen 6 %, grand bouton 3 %).
   « Réduire les animations » de l'iPhone : la bulle suit toujours le doigt (c'est le doigt qui la bouge), mais sans gonfler ni rebondir. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  window.__barreDoigt = true;   /* gestes-2111.js : l'ancien « glisser = onglet d'à côté » s'efface */
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const ACC = "var(--v-acc,#B5475E)";
  const st = document.createElement("style");
  st.textContent = `
/* 1 · la bulle de verre soulevée sous le doigt */
html body #E .ong.o1.bd-leve .glisse{animation:none!important;transition:width .2s cubic-bezier(.2,.8,.2,1),transform .22s cubic-bezier(.2,.8,.2,1),background .2s,box-shadow .2s!important;
  transform:scale(1.14,1.3);background:rgba(255,255,255,.28)!important;border-color:#fff!important;
  box-shadow:inset 0 1px 2px #fff,inset 0 -1px 3px color-mix(in srgb,${ACC} 18%,transparent),0 10px 26px rgba(42,27,30,.18),0 0 0 .5px rgba(255,255,255,.9)!important}
html body #E .ong.o1.bd-leve.bd-rattrape .glisse{transition:left .16s cubic-bezier(.2,.8,.2,1),width .2s cubic-bezier(.2,.8,.2,1),transform .22s cubic-bezier(.2,.8,.2,1),background .2s,box-shadow .2s!important}
html body #E .ong.o1.bd-leve button{background:none!important;color:inherit}
html body #E .ong.o1.bd-leve button svg{transition:transform .2s cubic-bezier(.2,.8,.2,1)}
html body #E .ong.o1.bd-leve button.bd-sous{color:${ACC}!important}
html body #E .ong.o1.bd-leve button.bd-sous svg{transform:scale(1.18)}
html body #E .ong.o1 .glisse.bd-pose{transition:left .5s cubic-bezier(.3,1.25,.5,1),width .5s cubic-bezier(.3,1.25,.5,1),transform .4s cubic-bezier(.3,1.35,.5,1),background .3s,box-shadow .3s!important}
/* 2 · les boutons gonflent sous le doigt */
html body #E .bd-pop{transform:scale(var(--bd-pop,1.06))!important;opacity:1!important;filter:brightness(1.04);transition:transform .14s cubic-bezier(.2,.8,.2,1),filter .14s!important}
html body #E .bd-lache{transition:transform .45s cubic-bezier(.3,1.35,.5,1),filter .3s!important}
@media (prefers-reduced-motion:reduce){
  html body #E .ong.o1.bd-leve .glisse{transform:none}
  html body #E .ong.o1.bd-leve button.bd-sous svg{transform:none}
  html body #E .ong.o1 .glisse.bd-pose{transition:left .2s ease,width .2s ease!important}
  html body #E .bd-pop{transform:none!important;filter:brightness(.94)}
  html body #E .bd-lache{transition:filter .2s!important}
}
@media (prefers-reduced-transparency:reduce){html body #E .ong.o1.bd-leve .glisse{background:color-mix(in srgb,${ACC} 22%,#fff)!important}}`;
  document.head.appendChild(st);

  const tic = g => { try { window.tic && window.tic(g); } catch (e) {} };

  /* ---------- 1 · la barre du bas ---------- */
  let D = null;   /* doigt posé : { nav, g, x0, bouge, sous, id } */
  const boutons = nav => [...nav.querySelectorAll(":scope>button")];
  const plusProche = (nav, cx) => { let m = null, dm = 1e9; for (const b of boutons(nav)) { const d = Math.abs(b.offsetLeft + b.offsetWidth / 2 - cx); if (d < dm) { dm = d; m = b; } } return m; };
  /* au-delà des bords : la bulle résiste (compétence apple-design, « rubber-band ») */
  const elastique = (x, min, max) => { const r = (o, dim) => (o * dim * .55) / (dim + .55 * Math.abs(o)); return x < min ? min - r(min - x, 18) : x > max ? max + r(x - max, 18) : x; };
  const pose = (nav, cx) => {
    const g = D.g, w = g.offsetWidth || 60, nr = nav.getBoundingClientRect();
    const x = elastique(cx - nr.left - nav.clientLeft - w / 2, 0, nav.clientWidth - w);
    g.style.left = x + "px";
    const b = plusProche(nav, x + w / 2);
    if (b !== D.sous) { if (D.sous) D.sous.classList.remove("bd-sous"); b.classList.add("bd-sous"); if (D.sous) tic("choix"); D.sous = b; }
  };
  const fin = (e, annule) => {
    if (!D || e.pointerId !== D.id) return;
    const { nav, g, sous, bouge } = D; D = null;
    removeEventListener("pointermove", suit, true); removeEventListener("pointerup", finUp, true); removeEventListener("pointercancel", finCancel, true);
    clearTimeout(nav._bdT);
    boutons(nav).forEach(b => b.classList.remove("bd-sous"));
    const cible = annule ? nav.querySelector(":scope>button.on") || sous : sous;
    /* la bulle se pose sur l'onglet, avec un petit ressort (elle a été lancée par le doigt) */
    g.classList.add("bd-pose"); nav.classList.remove("bd-leve", "bd-rattrape");
    if (cible) { g.style.left = cible.offsetLeft + "px"; g.style.width = cible.offsetWidth + "px"; }
    setTimeout(() => g.classList.remove("bd-pose"), 520);
    if (annule || !cible) return;
    if (bouge) {
      /* le doigt a glissé : le « clic » de l'iPhone (s'il arrive) est avalé, on ouvre nous-mêmes l'onglet sous la bulle */
      window.__ongAvale = Date.now();
      if (!cible.classList.contains("on")) cible.click(); else E.classList.remove("bas-petit");
    }
    /* simple toucher : le vrai clic suit et ouvre l'onglet (apple.js fait le rebond et le tic) */
  };
  const finUp = e => fin(e, false), finCancel = e => fin(e, true);
  const suit = e => {
    if (!D || e.pointerId !== D.id) return;
    if (!D.bouge && Math.abs(e.clientX - D.x0) < 6) return;
    D.bouge = true; pose(D.nav, e.clientX);
  };
  E.addEventListener("pointerdown", e => {
    if (D || window.__barreLiquide || (e.pointerType === "mouse" && e.button)) return;   /* 09/12 : barre-liquide.js fait la barre */
    const nav = e.target.closest && e.target.closest(".ong.o1"); if (!nav || !E.contains(nav) || E.classList.contains("fe")) return;
    const g = nav.querySelector(".glisse"); if (!g) return;
    D = { nav, g, x0: e.clientX, bouge: false, sous: null, id: e.pointerId };
    E.classList.remove("bas-petit");
    const b0 = nav.querySelector(":scope>button.on"); if (b0) g.style.width = b0.offsetWidth + "px";
    /* la bulle rejoint le doigt en 0,16 s, puis lui reste collée (1 pour 1) */
    nav.classList.add("bd-leve", "bd-rattrape"); clearTimeout(nav._bdT); nav._bdT = setTimeout(() => nav.classList.remove("bd-rattrape"), 170);
    pose(nav, e.clientX); tic("leger");
    addEventListener("pointermove", suit, true); addEventListener("pointerup", finUp, true); addEventListener("pointercancel", finCancel, true);
  }, true);

  /* ---------- 2 · les boutons gonflent sous le doigt ---------- */
  const PAS = '.sw,.ong *,.pap *,.vb-btn,.v-btns .ai-b,.v-rondb,[data-a="tri-menu"],:disabled,.liste>.ligne,.v9l,.v9-av,.aa-l';   /* 24/12 (Marie : « Nuancier c'est normal, Notifications ça fait pas la même chose ») : une ligne de liste se teinte, elle ne gonfle jamais ; 25/12 (« tu l'as pas fait pareil pour l'Accueil ») : les lignes de l'Accueil aussi (.v9-av, .aa-l) */
  let P = null;   /* { el, d } */
  const relache = () => {
    if (!P) return; const el = P.el; P = null;
    el.classList.add("bd-lache"); el.classList.remove("bd-pop");
    clearTimeout(el._bdL); el._bdL = setTimeout(() => el.classList.remove("bd-lache"), 460);
  };
  /* 24/12 (Marie : « quand elle descend, ça fait comme si on appuyait dessus ») : avant, le bouton gonflait dès le doigt posé, même pour faire défiler ;
     maintenant c'est appui-vrai.js qui dit quand on appuie vraiment (« appui ») et quand c'est fini (« appui-fin ») */
  addEventListener("appui-fin", e => { if (P && P.d === e.detail) relache(); });
  E.addEventListener("appui", e => {
    relache();
    const el = e.target.closest && e.target.closest('button,[role=button],a[href],a[data-a]');
    if (!el || !E.contains(el) || el.matches(PAS) || el.closest(".ong,.pap")) return;
    const r = el.getBoundingClientRect(), m = Math.max(r.width, r.height); if (!m || getComputedStyle(el).display === "inline") return;
    el.style.setProperty("--bd-pop", m <= 64 ? 1.12 : m <= 160 ? 1.06 : 1.03);
    el.classList.remove("bd-lache"); el.classList.add("bd-pop");
    P = { el, d: e.detail };
  }, true);
})();
