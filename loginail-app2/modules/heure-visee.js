/* Loginail · 24/12 (Marie, Planning : « il faudrait une petite animation foncée où je vois où est-ce que je clique […] 14h, je clique dessus,
   mais imagine, sans faire exprès, je clique sur 13h » ; puis « on peut faire plus joli » → « La 1, la bulle »).
   Une demi-heure ne fait que 20 px de haut, un doigt en couvre 40 : rien ne disait quelle heure on visait.
   Maintenant : le doigt posé sur une heure vide, la case devient foncée (la couleur de l'appli) et une bulle sort AU-DESSUS du doigt avec l'heure
   en grand, comme les lettres du clavier de l'iPhone. En 3 jours et en Semaine, le jour est écrit aussi (« samedi 26 »).
   - C'est l'heure que la fenêtre va VRAIMENT proposer : même calcul que le toucher (suite.js __creneauVise, agenda-vues.js __minuteVisee) ;
     juste sous une cliente qui finit à 10 h 15, la bulle dit 10 h 15.
   - Mauvaise heure : elle glisse le doigt sans le lever, la bulle s'en va et rien ne s'ouvre.
   - Elle fait défiler : rien ne s'allume. C'est appui-vrai.js qui dit quand on appuie vraiment (« appui » / « appui-leve » / « appui-fin »).
   - Après un toucher, la bulle reste un instant, puis part pendant que la fenêtre monte (elle est sous le voile : z-index 79).
   - Couleur : celle de l'appli, un peu foncée, pour que le blanc se lise aussi en rose poudré ou en lilas.
   Rien ne prend le doigt (pointer-events) ni ne pousse le reste (position absolue). « Réduire les animations » : elle apparaît sans grandir. */
(() => {
  const E = document.getElementById("E"); if (!E || window.__heureVisee) return; window.__heureVisee = true;
  const st = document.createElement("style"); st.textContent = `
#E .hv-case{position:absolute;left:1px;right:1px;z-index:7;box-sizing:border-box;border-radius:4px;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B));pointer-events:none;animation:hv-fondu .12s ease-out both}
#E .hv-bulle{position:absolute;z-index:79;box-sizing:border-box;min-width:78px;padding:11px 16px 12px;border-radius:18px;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;color:#fff;-webkit-text-fill-color:#fff;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B));pointer-events:none;transform-origin:var(--hv-x,50%) calc(100% + 8px);box-shadow:0 14px 30px -10px color-mix(in srgb,var(--v-acc,#2F4C7A) 70%,transparent),0 2px 6px rgba(28,43,75,.12);animation:hv-pop .26s cubic-bezier(.2,1.3,.4,1) both}
#E .hv-bulle b{display:block;font:700 19px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em}
#E .hv-bulle small{display:block;margin-bottom:5px;font:400 12.5px/1 Jost,sans-serif}
#E .hv-bulle::after{content:"";position:absolute;left:var(--hv-x,50%);bottom:-5px;width:14px;height:14px;margin-left:-7px;border-radius:0 0 4px 0;transform:rotate(45deg);background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B))}
#E .hv-case.hv-part{animation:none;opacity:0;transition:opacity .18s ease-out}
#E .hv-bulle.hv-part{animation:none;opacity:0;transform:scale(.95);transition:opacity .18s ease-out,transform .18s cubic-bezier(.23,1,.32,1)}
@keyframes hv-pop{from{opacity:0;transform:scale(.6)}40%{opacity:1}to{opacity:1;transform:none}}
@keyframes hv-fondu{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){#E .hv-bulle{animation-name:hv-fondu}#E .hv-bulle.hv-part{transform:none}}`;
  document.head.appendChild(st);

  const GARDE = 240;   /* après un toucher : on a le temps de la lire, elle part quand la fenêtre arrive */
  const ecrit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  /* la place d'une heure, lue sur les vrais traits : [minute, haut en px] du plus tôt au plus tard */
  const place = (T, m) => { if (T.length < 2) return null; let i = T.findIndex(t => t[0] > m) - 1; if (i < -1) i = T.length - 2; i = Math.max(0, Math.min(T.length - 2, i));
    const a = T[i], b = T[i + 1]; return a[1] + (m - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
  const minute = (iso, jour) => { const d = new Date(iso); return d.toDateString() === jour.toDateString() ? d.getHours() * 60 + d.getMinutes() : null; };
  /* une demi-heure, moins si la cliente d'après arrive avant */
  const fin = (m, jour) => Math.min(m + 30, ...S.rdv.filter(r => r.statut !== "annule" && !(!r.cliente_id && /^(Fermé|🔒)/.test(r.titre || ""))).map(r => minute(r.debut, jour)).filter(x => x != null && x > m));

  let V = null;   /* ce qui est allumé : { p : l'appui, n : [la case, la bulle], leve : le doigt s'est levé } */
  const enleve = v => { v.n.forEach(n => n.classList.add("hv-part")); setTimeout(() => v.n.forEach(n => n.remove()), 200); };
  const eteint = garde => { const v = V; V = null; if (!v) return; garde ? setTimeout(() => enleve(v), garde) : enleve(v); };
  const cree = (parent, cls, css) => { const n = document.createElement("div"); n.className = cls; n.setAttribute("aria-hidden", "true"); Object.assign(n.style, css); parent.appendChild(n); return n; };

  /* la bulle est posée sur l'écran (pas dans la grille, qui la couperait en haut) : au-dessus du doigt, sa pointe vers la case, jamais hors de l'écran */
  const bulle = (kase, col, m, jour, p) => {
    const e = E.getBoundingClientRect(), k = e.width / E.offsetWidth || 1, W = E.offsetWidth, r = kase.getBoundingClientRect(), haut = (r.top - e.top) / k;
    const n = cree(E, "hv-bulle", {}); if (col) n.appendChild(document.createElement("small")).textContent = jour.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric" });
    n.appendChild(document.createElement("b")).textContent = ecrit(m);
    const l = n.offsetWidth, x = col ? (r.left + r.width / 2 - e.left) / k : (p.x - e.left) / k, g = Math.max(10, Math.min(W - 10 - l, x - l / 2));
    n.style.left = g + "px"; n.style.top = Math.max(10, Math.min(haut - 14, (p.y - e.top) / k - 34) - n.offsetHeight) + "px"; n.style.setProperty("--hv-x", Math.max(20, Math.min(l - 20, x - g)) + "px");
    return n;
  };

  const montre = (cible, p) => {
    /* toucher très rapide : la fenêtre est déjà en train de monter quand « appui » arrive ; on montre la bulle quand même, derrière elle */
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
    const kase = cree(zone, "hv-case", { ...cadre, top: haut + "px", height: Math.max(14, bas - haut) + "px" });
    V = { p, n: [kase] }; V.n.push(bulle(kase, col, m, jour, p));
  };
  const allume = e => { if (V && V.p === e.detail) return; eteint(); try { montre(e.target, e.detail); } catch (x) { console.warn(x); eteint(); } };
  E.addEventListener("appui", allume);
  /* toucher très rapide : dès que le doigt se lève, sans attendre la fenêtre (secours : elle s'éteint même si « appui-fin » n'arrive pas) */
  E.addEventListener("appui-leve", e => { allume(e); const v = V; if (v) { v.leve = true; setTimeout(() => { if (V === v) eteint(); }, 900); } });
  /* la fenêtre s'ouvre (ou va s'ouvrir) : on garde la bulle un instant ; elle a glissé le doigt : elle s'éteint tout de suite */
  addEventListener("pointerup", () => { if (V) V.leve = true; }, { capture: true, passive: true });
  addEventListener("appui-fin", e => { if (V && V.p === e.detail) eteint(V.leve ? GARDE : 0); });
})();
