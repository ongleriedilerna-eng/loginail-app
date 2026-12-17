/* ===== 17/12 (Marie : « quand je prends, faut que je puisse voir, pas là où il y a mon pouce, c'est quoi comme rendez-vous,
   et à quelle heure je le déplace ») =====
   Quand elle glisse un rendez-vous (Jour : suite.js ; 3 jours et Semaine : semaine-glisse.js), son pouce cache la carte : ni le nom, ni l'heure.
   Ce module montre le nom et la nouvelle heure en gros, HORS du pouce. Les deux modules lui disent où en est le glissé : window.__glisseInfo(info | null),
   info = { r, deb, fin, x, y, non, sem } (x, y : le doigt ; non : la place est prise ; sem : vue 3 jours / Semaine, on écrit aussi le jour).
   MAQUETTE (2 versions à essayer, Marie choisit) : « ?glisse=haut » = bandeau en haut de l'écran ; sinon bulle au-dessus du pouce.
   Le doigt est suivi 1 pour 1 (pas de ressort pendant qu'elle glisse, compétence « gestures ») ; « Réduire les animations » : apparition sans mouvement. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const HAUT = /[?&]glisse=haut/.test(location.search);
  const JRS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const NB = " ", p2 = n => String(n).padStart(2, "0");
  const h = d => d.getHours() + NB + "h" + (d.getMinutes() ? NB + p2(d.getMinutes()) : "");
  const st = document.createElement("style");
  st.textContent = `
.gb{position:fixed;z-index:400;pointer-events:none;left:0;top:0;box-sizing:border-box;color:#fff;background:var(--v-fonce,#1E1C1B);
  font-family:Jost,-apple-system,system-ui,sans-serif;text-align:center;box-shadow:0 10px 28px -8px rgba(0,0,0,.45);opacity:0;will-change:transform}
.gb b{display:block;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums}
.gb span{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.82}
.gb.non{background:#B03A3A}
/* A · la bulle au-dessus du pouce */
.gb.doigt{border-radius:18px;padding:9px 16px 10px;max-width:calc(100vw - 24px);transition:opacity .12s ease-out}
.gb.doigt span{font-size:14px;line-height:1.25}
.gb.doigt b{font-size:24px;line-height:1.2;letter-spacing:-.01em}
.gb.doigt.on{opacity:1}
/* B · le bandeau en haut de l'écran */
.gb.haut{border-radius:20px;padding:12px 18px 14px;transform:translateY(-14px);transition:opacity .16s ease-out,transform .22s cubic-bezier(.2,.8,.2,1)}
.gb.haut span{font-size:16px;line-height:1.3}
.gb.haut b{font-size:28px;line-height:1.2;letter-spacing:-.01em}
.gb.haut.on{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.gb.haut{transform:none!important}.gb{transition:opacity .1s linear!important}}`;
  document.head.appendChild(st);

  let B = null, cle = "";
  const bulle = () => { if (!B) { B = document.createElement("div"); B.className = "gb " + (HAUT ? "haut" : "doigt"); B.setAttribute("aria-live", "polite"); B.innerHTML = "<span></span><b></b>"; } if (B.parentNode !== document.body) document.body.appendChild(B); return B; };

  window.__glisseInfo = function (i) {
    if (!i) { if (B) B.classList.remove("on"); cle = ""; return; }
    const b = bulle(), r = i.r, deb = new Date(i.deb), fin = new Date(i.fin);
    const nom = typeof nomRdv === "function" ? nomRdv(r) : (r.titre || "Rendez-vous");
    /* petit : qui (et le jour en 3 jours / Semaine) ; gros : l'heure. Ni flèche ni point (signes « fait par IA », 03/12) */
    const qui = i.non ? "Déjà pris" : nom + (i.sem ? ", " + JRS[deb.getDay()] + NB + deb.getDate() : ""), quand = h(deb) + " – " + h(fin);
    const k = qui + "|" + quand;
    if (k !== cle) { cle = k; b.firstChild.textContent = qui; b.lastChild.textContent = quand; b.classList.toggle("non", !!i.non); }
    const e = E.getBoundingClientRect(), w = b.offsetWidth, ht = b.offsetHeight;
    if (HAUT) {
      /* en haut de l'écran de l'appli, sous l'heure de l'iPhone ; ne bouge pas */
      b.style.left = (Math.max(e.left, 0) + 12) + "px"; b.style.width = (Math.min(e.right, innerWidth) - Math.max(e.left, 0) - 24) + "px";
      b.style.top = `calc(${Math.max(e.top, 0)}px + env(safe-area-inset-top, 0px) + 8px)`;
    } else {
      /* au-dessus du pouce (le pouce cache environ 45 px au-dessus du point touché), centrée sur lui, jamais hors de l'écran */
      const g = Math.max(e.left, 0) + 12, d = Math.min(e.right, innerWidth) - 12;
      const x = Math.max(g, Math.min(d - w, i.x - w / 2));
      let y = i.y - 58 - ht, xx = x;
      if (y < Math.max(e.top, 0) + 8) {   /* tout en haut de l'écran : à côté du pouce (du côté où il y a la place), jamais dessous */
        y = Math.max(Math.max(e.top, 0) + 8, i.y - ht / 2); xx = i.x + 44 + w <= d ? i.x + 44 : Math.max(g, i.x - 44 - w); }
      b.style.transform = `translate(${Math.round(xx)}px,${Math.round(y)}px)`;
    }
    b.classList.add("on");
  };
})();
