/* ===== 17/12 (Marie : « quand je prends, faut que je puisse voir, pas là où il y a mon pouce, c'est quoi comme rendez-vous,
   et à quelle heure je le déplace ; faut qu'il soit plus gros ») =====
   Quand elle glisse un rendez-vous (Jour : suite.js ; 3 jours et Semaine : semaine-glisse.js), son pouce cache la carte : ni le nom, ni l'heure.
   Ici : LE RENDEZ-VOUS LUI-MÊME, EN GRAND, AU-DESSUS DU POUCE : il sort de sa place (il grandit depuis la carte touchée) et se pose
   juste au-dessus du doigt, dans sa couleur, avec le nom, la prestation, (le jour en 3 jours / Semaine) et l'heure en gros.
   Dans le planning, la carte d'origine reste à l'endroit où il va tomber. (Une étiquette noire, puis un bandeau en haut : « trouve mieux », 17/12.)
   20/12 : la pause aussi (pause-souple.js, Jour + 3 jours / Semaine) : info.nom = « Ta pause », info.ligne2 = le jour ou « Léa est là ».
   Les deux modules disent où en est le glissé : window.__glisseInfo(info | null), info = { el, r, deb, fin, x, y, non, sem }.
   Pendant le glissé, il suit le doigt 1 pour 1 (compétence « gestures ») ; il ne glisse qu'à l'arrivée. « Réduire les animations » : il apparaît sans voyager. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const JRS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const NB = " ", p2 = n => String(n).padStart(2, "0");
  const h = d => d.getHours() + NB + "h" + (d.getMinutes() ? NB + p2(d.getMinutes()) : "");
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const st = document.createElement("style");
  st.textContent = `
.gc{position:fixed;z-index:400;left:0;top:0;pointer-events:none;box-sizing:border-box;width:250px;max-width:calc(100vw - 24px);
  padding:12px 16px 13px;border-radius:16px;text-align:left;font-family:Jost,-apple-system,system-ui,sans-serif;
  box-shadow:0 18px 38px -12px rgba(0,0,0,.42),0 0 0 1px rgba(0,0,0,.05);opacity:0;transform-origin:0 0;will-change:transform}
.gc.on{opacity:1}
.gc.vient{transition:transform .26s cubic-bezier(.2,.8,.2,1),opacity .12s ease-out}
.gc.part{transition:opacity .14s ease-out}
.gc i{display:block;font-style:normal;font-size:17px;line-height:1.25;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gc em{display:block;font-style:normal;font-size:13.5px;line-height:1.3;opacity:.72;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gc em:empty{display:none}
.gc b{display:block;margin-top:5px;font-size:27px;line-height:1.1;font-weight:600;letter-spacing:-.015em;font-variant-numeric:tabular-nums;white-space:nowrap}
.gc.non{box-shadow:0 18px 38px -12px rgba(0,0,0,.42),0 0 0 2.5px #B03A3A}
.gc.non b{color:#B03A3A}`;
  document.head.appendChild(st);

  let C = null, cle = "", vu = false, tFin = 0;
  const carte = () => { if (!C) { C = document.createElement("div"); C.className = "gc"; C.setAttribute("aria-live", "polite"); C.innerHTML = "<i></i><em></em><b></b>"; } if (C.parentNode !== document.body) document.body.appendChild(C); return C; };
  /* ses couleurs : celles de la carte touchée (la couleur de sa prestation) ; fond transparent = blanc */
  function habille(c, el) {
    let fond = "#fff", txt = "#1E1C1B", bord = "";
    /* « tenu » met la carte en blanc (vernis.js) : on lit sa vraie couleur sans lui, le temps d'une mesure (rien n'est affiché entre-temps) */
    const tenu = el && ["su-tient", "sg-tient"].filter(k => el.classList.contains(k)); if (tenu) tenu.forEach(k => el.classList.remove(k));
    if (el) { const cs = getComputedStyle(el); if (cs.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor)) fond = cs.backgroundColor; txt = cs.color || txt;
      if (parseFloat(cs.borderLeftWidth) >= 2) bord = cs.borderLeftWidth + " solid " + cs.borderLeftColor; }
    if (tenu) tenu.forEach(k => el.classList.add(k));
    c.style.background = `linear-gradient(${fond},${fond}),#fff`; c.style.color = txt; c.style.borderLeft = bord;
  }

  window.__glisseInfo = function (i) {
    if (!i) { if (C && vu) { C.classList.remove("vient"); C.classList.add("part"); C.classList.remove("on"); clearTimeout(tFin); tFin = setTimeout(() => C && C.classList.remove("part"), 160); } vu = false; cle = ""; return; }
    const c = carte(), r = i.r || {}, deb = new Date(i.deb), fin = new Date(i.fin);
    /* 20/12 (Marie : « déplacer la pause aussi doit s'afficher en grand ») : la pause passe ici aussi (pause-souple.js), avec son nom et sa 2e ligne à elle */
    const nom = i.nom != null ? i.nom : typeof nomRdv === "function" ? nomRdv(r) : (r.titre || "Rendez-vous");
    const presta = i.nom != null ? "" : typeof titreRdv === "function" ? titreRdv(r) : "";
    const ligne2 = i.ligne2 != null ? i.ligne2 : i.non ? "Déjà pris" : (i.sem ? JRS[deb.getDay()] + NB + deb.getDate() + (presta ? ", " + presta : "") : presta);
    const quand = h(deb) + " – " + h(fin), k = nom + "|" + ligne2 + "|" + quand;
    if (k !== cle) { cle = k; c.children[0].textContent = nom; c.children[1].textContent = ligne2; c.children[2].textContent = quand; c.classList.toggle("non", !!i.non); }
    /* au-dessus du pouce (il cache environ 45 px au-dessus du point touché), centré sur lui, jamais hors de l'écran de l'appli */
    const e = E.getBoundingClientRect(), g = Math.max(e.left, 0) + 12, d = Math.min(e.right, innerWidth) - 12;
    const w = c.offsetWidth, ht = c.offsetHeight;
    let x = Math.max(g, Math.min(d - w, i.x - w / 2)), y = i.y - 56 - ht;
    if (y < Math.max(e.top, 0) + 8) { y = Math.max(Math.max(e.top, 0) + 8, i.y - ht / 2); x = i.x + 44 + w <= d ? i.x + 44 : Math.max(g, i.x - 44 - w); }   /* tout en haut : à côté du pouce, jamais dessous */
    const vers = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    if (!vu) {
      /* il sort de la carte touchée : il part de sa place et de sa taille, puis monte au-dessus du doigt */
      vu = true; clearTimeout(tFin); c.classList.remove("part", "vient", "on"); habille(c, i.el);
      const rc = i.el && i.el.isConnected ? i.el.getBoundingClientRect() : null;
      if (rc && !doux.matches) {
        c.style.transform = `translate(${Math.round(rc.left)}px,${Math.round(rc.top)}px) scale(${Math.max(.3, rc.width / w).toFixed(3)},${Math.max(.3, rc.height / ht).toFixed(3)})`;
        void c.offsetWidth; c.classList.add("vient", "on"); c.style.transform = vers;
        setTimeout(() => c.classList.remove("vient"), 270);
      } else { c.style.transform = vers; c.classList.add("on"); }
      return;
    }
    c.style.transform = vers;   /* 1 pour 1 avec le doigt (si elle bouge pendant l'arrivée, la transition repart d'où il est) */
  };
})();
