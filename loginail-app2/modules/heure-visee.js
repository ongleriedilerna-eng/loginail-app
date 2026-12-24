/* Loginail · 24/12 (Marie, Planning : « il faudrait une petite animation foncée où je vois où est-ce que je clique […] 14h, je clique dessus,
   mais imagine, sans faire exprès, je clique sur 13h »).
   Une demi-heure ne fait que 20 px de haut, un doigt en couvre 40 : rien ne disait quelle heure on visait.
   Maintenant : le doigt posé sur une heure vide, la case devient foncée (la couleur de l'appli) avec l'heure écrite dedans.
   - C'est l'heure que la fenêtre va VRAIMENT proposer : même calcul que le toucher (suite.js __creneauVise, agenda-vues.js __minuteVisee) ;
     juste sous une cliente qui finit à 10 h 15, la case se pose à 10 h 15.
   - 3 jours et Semaine : la colonne est étroite, le doigt la cache ; l'heure est écrite aussi à gauche, dans la colonne des heures.
   - Mauvaise heure : elle glisse le doigt sans le lever, la case s'éteint et rien ne s'ouvre (c'était déjà le cas, maintenant ça se voit).
   - Elle fait défiler : rien ne s'allume. C'est appui-vrai.js qui dit quand on appuie vraiment (« appui » / « appui-fin »).
   - Après un toucher, la case reste un instant, le temps que la fenêtre monte.
   La case ne prend jamais le doigt (pointer-events) et ne s'ajoute à aucune mesure (position absolue). « Réduire les animations » : elle apparaît sans grandir. */
(() => {
  const E = document.getElementById("E"); if (!E || window.__heureVisee) return; window.__heureVisee = true;
  const st = document.createElement("style"); st.textContent = `
#E .hv-case{position:absolute;left:0;right:0;z-index:7;box-sizing:border-box;margin:0;padding:0 0 0 14px;display:flex;align-items:center;border-radius:4px;background:var(--v-acc,#2F4C7A);color:#fff;-webkit-text-fill-color:#fff;font:500 13px/1 Jost,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;pointer-events:none;box-shadow:0 4px 14px -4px color-mix(in srgb,var(--v-acc,#2F4C7A) 60%,transparent);animation:hv-la .12s cubic-bezier(.2,.8,.2,1) both}
#E .av-col .hv-case{left:1px;right:1px;padding:0;justify-content:center;border-radius:4px;font-size:10.5px;letter-spacing:-.01em}
#E .av-g3 .av-col .hv-case{font-size:12.5px}
#E .av-hh .hv-heure{position:absolute;left:1px;z-index:7;transform:translateY(-50%);padding:4px 5px;border-radius:7px;background:var(--v-acc,#2F4C7A);color:#fff;-webkit-text-fill-color:#fff;font:500 11.5px/1 Jost,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;animation:hv-fondu .12s ease-out both}
#E :is(.hv-case,.hv-heure).hv-part{animation:none;opacity:0;transition:opacity .26s ease-out}
@keyframes hv-la{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
@keyframes hv-fondu{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){#E .hv-case{animation-name:hv-fondu}}`;
  document.head.appendChild(st);

  const GARDE = 380;   /* après un toucher : le temps que la fenêtre monte */
  const ecrit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  /* la place d'une heure, lue sur les vrais traits : [minute, haut en px] du plus tôt au plus tard */
  const place = (T, m) => { if (T.length < 2) return null; let i = T.findIndex(t => t[0] > m) - 1; if (i < -1) i = T.length - 2; i = Math.max(0, Math.min(T.length - 2, i));
    const a = T[i], b = T[i + 1]; return a[1] + (m - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
  const minute = (iso, jour) => { const d = new Date(iso); return d.toDateString() === jour.toDateString() ? d.getHours() * 60 + d.getMinutes() : null; };
  /* une demi-heure, moins si la cliente d'après arrive avant */
  const fin = (m, jour) => Math.min(m + 30, ...S.rdv.filter(r => r.statut !== "annule" && !(!r.cliente_id && /^(Fermé|🔒)/.test(r.titre || ""))).map(r => minute(r.debut, jour)).filter(x => x != null && x > m));

  let V = null;   /* ce qui est allumé : { p : l'appui, n : les éléments, t0 } */
  const enleve = v => { v.n.forEach(n => n.classList.add("hv-part")); setTimeout(() => v.n.forEach(n => n.remove()), 280); };
  const eteint = garde => { const v = V; V = null; if (!v) return; garde ? setTimeout(() => enleve(v), garde) : enleve(v); };
  const cree = (parent, cls, txt, css) => { const n = document.createElement("div"); n.className = cls; n.textContent = txt; n.setAttribute("aria-hidden", "true"); Object.assign(n.style, css); parent.appendChild(n); return n; };

  const montre = (cible, p) => {
    /* toucher très rapide : la fenêtre est déjà en train de monter quand « appui » arrive ; on montre la case quand même, derrière elle */
    if (S.onglet !== "ag" || E.querySelector(".vue.on .calm")) return;
    const pl = cible.closest('.vue.on .pap .pl[data-a="creneau"]'), col = !pl && !cible.closest(".av-b,.av-tj,button") && cible.closest(".vue.on .av-g .av-col[data-av-j]");
    let zone, T, m, jour, cadre = {};
    if (pl && window.__creneauVise) {
      zone = pl.closest(".pap"); jour = S.jour; const b = pl.getBoundingClientRect(), m0 = +pl.dataset.m;
      m = window.__creneauVise(m0, b.height ? m0 + Math.max(0, Math.min(.99, (p.y - b.top) / b.height)) * 30 : null, jour).m;
      const L = [...zone.querySelectorAll(".pl[data-m]")], d = L[L.length - 1]; T = L.map(x => [+x.dataset.m, x.offsetTop]); if (d) T.push([+d.dataset.m + 30, d.offsetTop + d.offsetHeight]);
      cadre = { left: pl.offsetLeft + 4 + "px", right: "auto", width: pl.offsetWidth - 4 + "px" };   /* pile la largeur des rendez-vous */
    } else if (col && window.__minuteVisee && window.__creneauVise) {
      zone = col; jour = new Date(col.dataset.avJ); m = window.__creneauVise(window.__minuteVisee(col, p.y, jour), null, jour).m;
      T = [...col.querySelectorAll("u[data-m]")].map(u => [+u.dataset.m, u.offsetTop]);
    } else return;
    const haut = place(T, m), bas = place(T, fin(m, jour)); if (haut == null) return;
    const n = [cree(zone, "hv-case", ecrit(m), { ...cadre, top: haut + "px", height: Math.max(14, bas - haut) + "px" })];
    const hh = col && col.parentElement.querySelector(".av-hh"); if (hh) n.push(cree(hh, "hv-heure", ecrit(m), { top: haut + "px" }));
    V = { p, n };
  };
  const allume = e => { if (V && V.p === e.detail) return; eteint(); try { montre(e.target, e.detail); } catch (x) { console.warn(x); } };
  E.addEventListener("appui", allume);
  /* toucher très rapide : dès que le doigt se lève, sans attendre la fenêtre (secours : elle s'éteint même si « appui-fin » n'arrive pas) */
  E.addEventListener("appui-leve", e => { allume(e); const v = V; if (v) { v.leve = true; setTimeout(() => { if (V === v) eteint(); }, 900); } });
  /* la fenêtre s'ouvre (ou va s'ouvrir) : on garde la case un instant ; elle a glissé le doigt : elle s'éteint tout de suite */
  addEventListener("pointerup", () => { if (V) V.leve = true; }, { capture: true, passive: true });
  addEventListener("appui-fin", e => { if (V && V.p === e.detail) eteint(V.leve ? GARDE : 0); });
})();
