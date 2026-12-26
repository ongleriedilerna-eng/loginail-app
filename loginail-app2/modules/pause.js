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
  const ag0 = VUES.ag;
  /* 16/12 (Marie : « quand il y a marqué je ferme le midi, de toute façon c'est que pour le site, donc nous on s'en fout […] les pauses,
     c'est que quand je clique, que c'est moi qui dois écrire Prendre comme pause ») : dans le Planning, PLUS de pause automatique
     (« Je ferme le midi » ne sert qu'au site : il continue de ne pas proposer ces heures aux clientes, pause-souple.js / resa-simu.js / sql/62).
     On ne dessine que la pause qu'ELLE a posée ce jour-là (« Prendre comme pause » ou glissée au doigt : donnees.pauses).
     Si elle met quand même une cliente dessus, la cliente prend la place (Marie : « je veux pas que ça se superpose ») : la pause ne se dessine
     que sur le temps encore libre, avec son texte lisible (PS.morceaux). */
  VUES.ag = () => { const h = ag0();
    try { if (!window.PS || PS.fixe(S.jour) == null) return h;
      const hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || (brouillon() || {}).horaires || [])[(S.jour.getDay() + 6) % 7];
      const g = PS.regleJ(hor, S.jour); if (!g) return h;
      const p = PS.place(hor, S.jour, PS.occ(S.jour)); if (!p) return h;
      const a = Math.max(p[0], OUV), b = Math.min(p[1], FERM); if (b - a < 15) return h;
      const M = PS.morceaux(a, b, PS.occ(S.jour)); if (!M.length) return h;
      const pl = (u, v) => `top:calc(${((u - OUV) / 30).toFixed(3)} * var(--plh, ${R}px));height:calc(${((v - u) / 30).toFixed(3)} * var(--plh, ${R}px))`;
      /* 22/12 : un jour de repos, le planning s'appelle « pap pap-ferme » (rdv.js) : la pause s'y dessine aussi */
      return h.replace(/(<div class="(?:[^"]*\s)?pap(?:\s[^"]*)?"[^>]*>)/, "$1" + M.map(([u, v]) => `<div class="v-pause ps-gl" role="button" aria-label="Ta pause, à faire glisser avec le doigt" data-a="${p[0]}" data-u="${u}" data-z="${g.z}" data-pfin="${+new Date(S.jour.getFullYear(), S.jour.getMonth(), S.jour.getDate(), 0, v)}" style="${pl(u, v)}">${v - u >= 30 ? PS.texte(p[0], p[1], true) : "<b>Pause</b>"}</div>`).join(""));
    } catch (e) { return h; } };
})();
