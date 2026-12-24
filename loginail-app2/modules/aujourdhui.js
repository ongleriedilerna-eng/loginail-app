/* ===== 24/11 (Marie, D118, version B : maquettes/auj-agenda-2411/index.html) : on voit AUJOURD'HUI d'un coup d'œil dans l'agenda =====
   (1) bande de la semaine : la case d'aujourd'hui (quand ce n'est pas le jour ouvert) = cadre fin + fond très pâle, couleur du salon, « auj. » en gras ;
   (2) la flèche retour (06/12 : rond foncé à gauche du « + », plus de pilule en haut) ; un appui ramène aussi à l'heure qu'il est ;
   (3) sur aujourd'hui, le titre au-dessus des heures : « Aujourd'hui · mardi 24 novembre · N rendez-vous », couleur du salon. Pour tous les salons, les 3 styles. */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .semaine button.d118-auj:not(.on){box-shadow:inset 0 0 0 1.5px var(--v-acc,#B5475E);background:color-mix(in srgb,var(--v-acc,#B5475E) 8%,transparent)}
#E .semaine button.d118-auj:not(.on) small,#E .semaine button.d118-auj:not(.on) b{color:var(--v-acc,#B5475E)}
#E .semaine button.d118-auj small{font-weight:600}
#E>.jc-rond.d118-ret,html.v9 body #E>.jc-rond.d118-ret{background:var(--n9-nuit,var(--v-fonce,#1C2B4B))!important;color:#fff!important;animation:d118Rond .26s cubic-bezier(.2,.8,.2,1)}
@keyframes d118Rond{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#E>.jc-rond.d118-ret{animation:none}}
/* elle s'en va : elle passe DERRIÈRE le « + » (le rond appuyé passait devant) */
html body #E#E#E#E#E>.jc-rond.d118-part{z-index:68!important;pointer-events:none!important}
#E .k.d118-k{color:var(--v-acc,#B5475E)!important;font-weight:600}`;
  document.head.appendChild(st);
  const MOISL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

  const ag0 = VUES.ag;
  VUES.ag = () => {
    const h = ag0(), f = document.createElement("div"); f.innerHTML = h;
    const now = new Date();
    /* (2) 06/12 (Marie) : plus de pilule « Aujourd’hui » en haut : c'est le rond foncé à côté du « + » (plus bas) */
    f.querySelectorAll(".su-auj2").forEach(b => b.remove());
    /* (1) la case d'aujourd'hui */
    f.querySelectorAll(".semaine button[data-jour]").forEach(b => { if (memeJour(new Date(b.dataset.jour), now)) b.classList.add("d118-auj"); });
    /* (3) le titre, seulement en vue Jour sur aujourd'hui */
    if (f.querySelector(".pap") && memeJour(S.jour, now)) {
      const k = [...f.querySelectorAll(".k")].find(x => /rendez-vous/.test(x.textContent));
      const tn = k && [...k.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
      if (tn) {
        const jour = JOURS[(now.getDay() + 6) % 7].toLowerCase(), i = tn.nodeValue.indexOf(" · ");
        tn.nodeValue = `Aujourd’hui · ${jour} ${now.getDate()} ${MOISL[now.getMonth()]}` + (i >= 0 ? tn.nodeValue.slice(i) : "");
        k.classList.add("d118-k");
      }
    }
    return f.innerHTML;
  };
  /* (2) 06/12 (Marie) : la flèche retour = rond foncé à la place de l'ancien cadenas (à gauche du « + », même place .jc-rond),
     seulement quand on regarde un autre jour ; un appui = data-su="auj" (suite.js ramène à aujourd'hui) */
  const FL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
  let RET = null;
  /* 24/12 (Marie : « quand elle s'affiche, ça va, mais quand elle s'en va, on dirait qu'elle s'éteint, que ça bug ») : la flèche restait immobile
     puis disparaissait d'une image à l'autre, jusqu'à 0,4 s après l'appui. Maintenant elle repart par où elle est venue : dès l'appui (ou dès qu'on
     est revenue à aujourd'hui du doigt), elle redescend et rentre derrière le « + », sans pâlir (petit iPhone en Mois : derrière « Partager mes dispos »,
     sa voisine). Si on repart sur un autre jour pendant ce temps, elle remonte de là où elle est. « Réduire les animations » : un court fondu.
     « translate » et « scale » seulement : l'appui (vitre-bas.js) se sert de « transform », les deux se suivent sans saut. */
  const COURBE = "cubic-bezier(.32,.72,0,1)", TENU = ["right", "bottom", "animation-name"];
  let part = null;
  const range = cache => { const p = part; part = null; if (!p) return; clearTimeout(p.t); if (cache) p.b.hidden = true; p.a.cancel(); p.b.classList.remove("d118-part"); TENU.forEach(k => p.b.style.removeProperty(k)); };
  const sort = touche => {
    const b = RET; if (!b || b.hidden || part) return;
    const calme = matchMedia("(prefers-reduced-motion:reduce)").matches, cs = getComputedStyle(b), de = cs.translate === "none" ? "0px 0px" : cs.translate;
    const but = [...E.children].find(x => x.matches(E.classList.contains("vb-fleche-cote") ? ".md-bas" : ".v-fab:not(.v-fab-cl)") && x.getClientRects().length);
    let im = [{ opacity: 1 }, { opacity: 0 }];
    if (!calme && but) {
      const k = E.getBoundingClientRect().width / E.offsetWidth || 1, m = x => { const c = x.getBoundingClientRect(); return [c.left + c.width / 2, c.top + c.height / 2]; };
      const A = m(b), B = m(but), [tx, ty] = (de + " 0px").split(" ").map(parseFloat);
      im = [{ translate: de, scale: "1" }, { translate: `${tx + (B[0] - A[0]) / k}px ${ty + (B[1] - A[1]) / k}px`, scale: ".6" }];
    }
    if (!calme) TENU.forEach(k => b.style.setProperty(k, cs.getPropertyValue(k), "important"));   /* le Mois peut la changer de place en route : elle finit son chemin */
    b.classList.add("d118-part"); if (calme) b.classList.remove("bd-pop");   /* l'appui (barre-doigt.js) la tient opaque */
    const a = b.animate(im, { duration: im[0].scale ? 380 : 160, easing: im[0].scale ? "cubic-bezier(.4,0,.2,1)" : "ease-out", fill: "forwards" });
    const p = part = { b, a, de };
    const fini = () => { if (part !== p) return; range(true); if (touche) setTimeout(majRet, 1300); };   /* pas arrivée à aujourd'hui (réseau) : elle se remontre */
    a.onfinish = fini; p.t = setTimeout(fini, 1500);
    /* elle part à la première image vraiment affichée : dessiner la journée d'aujourd'hui prend un instant, le début du chemin se perdrait */
    a.pause(); requestAnimationFrame(() => requestAnimationFrame(() => { if (part !== p) return; a.play(); clearTimeout(p.t); p.t = setTimeout(fini, 900); }));
  };
  const revient = () => {
    const { b, a, de } = part, cs = getComputedStyle(b), d = { translate: cs.translate === "none" ? "0px 0px" : cs.translate, scale: cs.scale === "none" ? "1" : cs.scale, opacity: cs.opacity };
    range(false); b.animate([d, { translate: de, scale: "1", opacity: 1 }], { duration: 260, easing: COURBE });
  };
  let touchee = 0;
  const majRet = () => {
    if (!E.querySelector(".ong")) return;
    if (!RET || !RET.isConnected) { RET = document.createElement("button"); RET.className = "jc-rond d118-ret"; RET.dataset.su = "auj"; RET.setAttribute("aria-label", "Revenir à aujourd’hui"); RET.innerHTML = FL; RET.hidden = true; E.appendChild(RET); }
    const voir = S.onglet === "ag" && !memeJour(S.jour, new Date());
    if (part && part.b !== RET) range(false);
    if (S.onglet !== "ag") { range(true); RET.hidden = true; return; }
    if (!voir) { touchee = 0; if (!RET.hidden) sort(); return; }
    if (Date.now() - touchee < 1500) return;   /* on vient de la toucher : la journée est encore en route vers aujourd'hui */
    if (part) return revient();
    if (RET.hidden) { RET.classList.remove("d118-ret"); void RET.offsetWidth; RET.classList.add("d118-ret"); }
    RET.hidden = false;
  };
  const rr0 = rendu; rendu = function () { const v = rr0.apply(this, arguments); try { majRet(); } catch (x) { console.error(x); } return v; };
  setTimeout(() => { try { majRet(); } catch (x) {} }, 800);
  /* (2) un appui sur « ↺ Aujourd'hui » ramène aussi à l'heure qu'il est (suite.js fait le reste : jour, semaine, relecture) */
  addEventListener("click", e => { if (e.target.closest && e.target.closest('[data-su="auj"]')) { S.papY = null; if (RET && RET.contains(e.target)) { touchee = Date.now(); sort(true); } } }, true);
})();
