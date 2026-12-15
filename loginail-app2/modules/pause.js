/* ===== 21/11 (Marie) : la PAUSE DU MIDI dans l'agenda.
   Si elle ferme le midi (Mon site › Horaires › « Je ferme le midi » : horaires[jour].pd / .pf, comme sur son site),
   une bande grise rayée « Pause du midi · 12:00 – 14:00 » dans la journée. Elle ne bloque rien : la pro peut quand même
   toucher l'heure et noter un rendez-vous (c'est elle qui décide). Le site, « Mes dispos » et « Encore libre » ne proposent pas la pause. =====
   07/12 (Marie : « même si je ferme le midi, c'est pour le site et les résa en ligne ») : la bande devient « Libre hors site » : elle est libre pour elle,
   seul le site ne la propose pas. Couleur : la couleur de SON appli en très léger (Marie : « pas vert dans le planning classique,
   un petit peu grisé ») ; le vert foncé, c'est seulement dans « Partager mes dispos ». */
(function () {
  const st = document.createElement("style");
  st.textContent = `.v-pause{position:absolute;left:56px;right:12px;border-radius:6px;background:#DDE3EC;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 13%,#fff);display:flex;align-items:center;justify-content:center;font:500 12.5px Jost,sans-serif;color:var(--v-acc,#2F4C7A);z-index:1;pointer-events:none;overflow:hidden;white-space:nowrap}.v-pause.v-pause-t{background:none}`;
  document.head.appendChild(st);
  const mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5);
  const hm = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const ag0 = VUES.ag;
  VUES.ag = () => { const h = ag0();
    try { let hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || (brouillon() || {}).horaires || [])[(S.jour.getDay() + 6) % 7];
      /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour (elle peut bouger d'1 h) ; sur une place libre, elle glisse au doigt */
      /* 15/12 nuit : « pas de pause » ce jour-là = aucune bande ; une pause d'un jour (durée choisie) a la sienne */
      if (window.PS && PS.jourP(S.jour) && PS.jourP(S.jour).non) return h;
      const g = window.PS && PS.regleJ(hor, S.jour);
      if (g) { const Rj = PS.occ(S.jour), p = PS.place(hor, S.jour, Rj, PS.score1h(hor, Rj, S.jour)), libre = p && !Rj.some(x => x[0] < p[1] && x[1] > p[0]);
        if (p && libre && PS.libres(hor, Rj, S.jour).length) {   /* 15/12 : posée à la main, elle va partout dans ses heures (PS.libres) */
          const pl = (x, y) => `top:calc(${((x - OUV) / 30).toFixed(3)} * var(--plh, ${R}px));height:calc(${((y - x) / 30).toFixed(3)} * var(--plh, ${R}px))`;
          return h.replace(/(<div class="pap"[^>]*>)/, "$1" + `<div class="v-pause ps-gl" role="button" aria-label="Ta pause, à faire glisser avec le doigt" data-a="${p[0]}" data-z="${g.z}" style="${pl(Math.max(p[0], OUV), Math.min(p[1], FERM))}">${PS.texte(p[0], p[1], PS.fixe(S.jour) != null)}</div>`); }
        if (p) hor = Object.assign({}, hor, { pd: String(Math.floor(p[0] / 60)).padStart(2, "0") + ":" + String(p[0] % 60).padStart(2, "0"), pf: String(Math.floor(p[1] / 60)).padStart(2, "0") + ":" + String(p[1] % 60).padStart(2, "0") }); }
      if (!hor || !hor.pd || !hor.pf) return h;
      const a = Math.max(mn(hor.pd), OUV), b = Math.min(mn(hor.pf), FERM); if (b - a < 15) return h;
      /* même échelle que les heures (--plh : une demi-heure, entre 20 et 30 px selon la place) */
      const place = (x, y) => `top:calc(${((x - OUV) / 30).toFixed(3)} * var(--plh, ${R}px));height:calc(${((y - x) / 30).toFixed(3)} * var(--plh, ${R}px))`;
      /* 10/12 (Marie : « il se lit mal quand il y a des rdv pris par-dessus, faut pas qu'il soit écrit ») :
         la bande reste (le site ne propose toujours pas ces heures), mais le texte ne s'écrit que dans la plus grande partie
         encore libre (30 min au moins), sans les heures ; si tout est pris, plus de texte du tout. */
      const m0 = d => d.getHours() * 60 + d.getMinutes();
      const pris = (S.rdv || []).filter(r => memeJour(new Date(r.debut), S.jour))
        .map(r => [Math.max(a, m0(new Date(r.debut))), Math.min(b, m0(new Date(r.fin)))]).filter(x => x[1] > x[0]).sort((x, y) => x[0] - y[0]);
      let texte = `Libre hors site, de ${hm(mn(hor.pd))} à ${hm(mn(hor.pf))}`, ta = a, tb = b;
      if (pris.length) {
        let t = a, best = [a, a];
        for (const [x, y] of pris) { if (x - t > best[1] - best[0]) best = [t, x]; t = Math.max(t, y); }
        if (b - t > best[1] - best[0]) best = [t, b];
        [ta, tb] = best; texte = tb - ta >= 30 ? "Libre hors site" : "";
      }
      const bande = `<div class="v-pause" aria-hidden="true" style="${place(a, b)}">${ta === a && tb === b ? texte : ""}</div>`
        + (texte && (ta !== a || tb !== b) ? `<div class="v-pause v-pause-t" aria-hidden="true" style="${place(ta, tb)}">${texte}</div>` : "");
      return h.replace(/(<div class="pap"[^>]*>)/, "$1" + bande); } catch (e) { return h; } };
})();
