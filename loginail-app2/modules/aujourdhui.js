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
  const majRet = () => {
    if (!E.querySelector(".ong")) return;
    if (!RET || !RET.isConnected) { RET = document.createElement("button"); RET.className = "jc-rond d118-ret"; RET.dataset.su = "auj"; RET.setAttribute("aria-label", "Revenir à aujourd’hui"); RET.innerHTML = FL; RET.hidden = true; E.appendChild(RET); }
    const voir = S.onglet === "ag" && !memeJour(S.jour, new Date());
    if (voir && RET.hidden) { RET.classList.remove("d118-ret"); void RET.offsetWidth; RET.classList.add("d118-ret"); }
    RET.hidden = !voir;
  };
  const rr0 = rendu; rendu = function () { const v = rr0.apply(this, arguments); try { majRet(); } catch (x) { console.error(x); } return v; };
  setTimeout(() => { try { majRet(); } catch (x) {} }, 800);
  /* (2) un appui sur « ↺ Aujourd'hui » ramène aussi à l'heure qu'il est (suite.js fait le reste : jour, semaine, relecture) */
  addEventListener("click", e => { if (e.target.closest && e.target.closest('[data-su="auj"]')) S.papY = null; }, true);
})();
