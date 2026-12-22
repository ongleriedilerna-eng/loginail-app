# --- les morceaux de « Journée finie », partagés par le grand carré et la liste
r('let cmp = "";\n    if (Ll.length) {', 'let cmp = "", cmpC = "";\n    if (Ll.length) {')
r('''<em>${eur(grand)}</em></div></div>`;
    }''','''<em>${eur(grand)}</em></div></div>`;
      cmpC = `<div class="ar-cc-cmp"><b>${titre}</b><div class="ar-ba"><span>${maj1(jr)} dernier</span><i style="width:${w(derniere)}%"></i><em>${eur(derniere)}</em></div>
        <div class="ar-ba ar-a"><span>Aujourd’hui</span><i style="width:${w(grand)}%"></i><em>${eur(grand)}</em></div></div>`;
    }''')
r('''    return { t: "Journée finie", s: jourLong(d), d, L, html:''','''    /* 22/12 : le grand carré (« Journée finie » s'agrandit sur place) ; « Voir mes clientes » ouvre la fenêtre du bas avec la liste seulement */
    const carre = `<div class="ar-cc-tx"><div class="ar-hk">${caisse ? "encaissés aujourd’hui" : "prévus aujourd’hui"}</div><div class="ar-hn">${eur(grand)}</div><div class="ar-hs">${n} ${pluriel(n, "cliente", "clientes")}, ${nb(travail)} de travail</div></div>${cmpC}
      ${reste.length ? `<div class="ar-cc-r"><b>${reste.length} ${pluriel(reste.length, "cliente", "clientes")} à encaisser, ${eur(reste.reduce((s, r) => s + prixR(r), 0))}</b><button class="ar-enc" data-ar="encaisser" data-id="${esc(reste[0].id)}">Encaisser</button></div>` : ""}<button class="ar-cc-b" data-ar="liste">Voir mes clientes</button>`;
    const liste = `${sans}<div class="ar-lignes" style="margin-top:4px">${rangs}</div>`;
    return { t: "Journée finie", s: jourLong(d), d, L, carre, liste, html:''')
r('''@media (max-width:359px){
  ${A}.ar-tl{''','''/* 22/12 · le grand carré : la carte « Journée finie » s'agrandit sur place, jusqu'à « En attente » */
${A}.ar-c{position:absolute;z-index:9001;outline:none;-webkit-user-select:none;user-select:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
${A}.ar-c-f{position:absolute;inset:0;border-radius:28px;background:var(--n9-nuit,#1C2B4B)}
${A}.ar-c-d{position:absolute;inset:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:26px 18px 18px;color:#fff;text-align:center;overflow:hidden}
${A}.ar-c-co{align-self:center;flex:none;width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff}
${A}.ar-c-co svg{width:36px;height:36px}
${A}.ar-cc-cmp{padding:14px 16px 16px;border-radius:20px;background:rgba(255,255,255,.1);text-align:left}
${A}.ar-cc-cmp>b{display:block;font:700 17px/1.25 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:#fff}
${A}.ar-cc-cmp .ar-ba{margin-top:10px;color:rgba(255,255,255,.8)}
${A}.ar-cc-cmp .ar-ba i{background:rgba(255,255,255,.34)}
${A}.ar-cc-cmp .ar-ba.ar-a i{background:#fff}
${A}.ar-cc-cmp .ar-ba em{color:#fff}
${A}.ar-cc-r{display:flex;align-items:center;gap:12px;text-align:left}
${A}.ar-cc-r b{flex:1;min-width:0;font:500 15.5px/1.3 Jost,sans-serif;color:#fff}
${A}.ar-cc-r .ar-enc{background:var(--n9-ciel,#D7EAFA);color:var(--n9-nuit,#1C2B4B)}
${A}.ar-cc-b{flex:none;width:100%;height:52px;margin:0;padding:0;border:0;border-radius:26px;background:#fff;color:var(--n9-nuit,#1C2B4B);font:500 17px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .45s cubic-bezier(.2,.9,.25,1)}
${A}.ar-cc-b:active{transform:scale(.97);transition:transform .1s ease-out}
${A}.ar-c-x{position:absolute;right:14px;top:14px;width:44px;height:44px;margin:0;padding:0;border:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
${A}.ar-c :focus-visible{outline:2px solid #fff;outline-offset:2px}
@media (max-width:359px){
  ${A}.ar-c-d{gap:12px;padding:20px 14px 14px}${A}.ar-c-co{width:56px;height:56px}${A}.ar-c-co svg{width:28px;height:28px}
  ${A}.ar-tl{''')
r('''  window.__apRecap = { ouvre, ferme: () => O && O.ferme(), ouvert: () => !!O };''','''
  /* ---------- 22/12 : le grand carré ----------
     Marie : « ça s'ouvre directement, genre c'est fini, mais ça prend pas tout l'écran… la taille de Journée finie jusqu'à l'écriture En attente ».
     La carte s'agrandit SUR PLACE (même bord gauche, même largeur) et le rond « validé » de la carte monte au milieu : la coche est déjà faite, rien à dessiner.
     Refermer = le même chemin à l'envers, repris là où il en est si on touche en pleine ouverture. On ferme en touchant le carré, à côté, la croix, Échap,
     ou en le tirant du doigt. « Réduire les animations » : un fondu. */
  const reduit = matchMedia("(prefers-reduced-motion: reduce)"), DOUX = "cubic-bezier(.2,.9,.25,1)";
  let C = null;
  function carre(d, src) {
    if (C || O || !(d instanceof Date) || isNaN(d)) return;
    const c = fini(d), v = document.createElement("div"), f = document.createElement("section");
    v.className = "ar-voile"; v.style.transition = "none"; f.className = "ar-c"; f.tabIndex = -1;
    f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", c.t + ", " + c.s);
    f.innerHTML = `<div class="ar-c-f"></div><div class="ar-c-d"><span class="ar-c-co" aria-hidden="true">${COCHE(36, 2.4)}</span>${c.carre}</div><button class="ar-c-x" data-ar="x" aria-label="Fermer">${CROIX}</button>`;
    E.append(v, f);
    const er = () => E.getBoundingClientRect(), k = () => er().width / E.offsetWidth || 1;
    /* la place d'un élément dans l'appli, sans le petit rétrécissement du doigt posé */
    const place = el => { const r = el.getBoundingClientRect(), e = er(), z = k(), w = el.offsetWidth || r.width / z, h = el.offsetHeight || r.height / z;
      return { x: (r.left + r.width / 2 - e.left) / z - w / 2, y: (r.top + r.height / 2 - e.top) / z - h / 2, w, h }; };
    const s0 = place(src), EH = E.offsetHeight, nav = document.querySelector("#E nav.ong"), bas = Math.min(EH - 24, nav ? place(nav).y - 10 : EH);
    f.style.left = s0.x + "px"; f.style.width = s0.w + "px"; f.style.top = "0"; 
    const dd = f.querySelector(".ar-c-d"); dd.style.position = "relative"; const nat = dd.offsetHeight; dd.style.position = "";
    const att = [...(src.closest(".vue") || E).querySelectorAll(".ap-sec h2")].find(h => h.textContent.trim() === "En attente");
    const jusqu = Math.min(bas, att ? place(att).y - 14 : bas);
    const haut = Math.max(nat, Math.min(jusqu - s0.y, 560)), y1 = Math.max(56, Math.min(s0.y, bas - haut));
    f.style.top = y1 + "px"; f.style.height = haut + "px";

    const fond = f.querySelector(".ar-c-f"), co = f.querySelector(".ar-c-co"), reste = [...dd.children].filter(x => x !== co).concat(f.querySelector(".ar-c-x"));
    const P1 = place(co);
    /* l'état « carte » : lu au moment où on en a besoin (l'Accueil a pu se redessiner pendant que le carré était ouvert) */
    const carte = () => { const s = src.isConnected ? src : document.querySelector('#E .vue[data-p="acc"] [data-ap-recap="fini"]'); if (!s || !s.offsetWidth) return null;
      const p = place(s), q = s.querySelector(".ap-coche"), o = q && place(q);
      return { clip: `inset(${p.y - y1}px 0 ${y1 + haut - p.y - p.h}px 0 round 24px)`, co: o ? `translate(${o.x + o.w / 2 - P1.x - P1.w / 2}px,${o.y + o.h / 2 - P1.y - P1.h / 2}px) scale(${o.w / P1.w})` : "none" }; };
    /* chaque morceau repart de ce qu'il montre à l'instant */
    const va = (el, props, duration, delay = 0, de = null) => { const cs = getComputedStyle(el), a = de || Object.fromEntries(Object.keys(props).map(p => [p, cs[p]]));
      el.getAnimations().forEach(x => x.effect && x.effect.getKeyframes && x.id === "ar" && x.cancel());
      const an = el.animate([a, props], { duration, delay, easing: DOUX, fill: "both" }); an.id = "ar"; return an; };
    const PLEIN = "inset(0px 0 0px 0 round 28px)", NUIT = getComputedStyle(fond).backgroundColor;
    let part = false;
    if (reduit.matches) { va(v, { opacity: 1 }, 200); va(f, { opacity: 1 }, 200, 0, { opacity: 0 }); }
    else { const a = carte();
      va(v, { opacity: 1 }, 300);
      va(fond, { opacity: 1 }, 110, 0, { opacity: 0 });
      if (a) { va(fond, { opacity: 1, clipPath: PLEIN }, 460, 0, { opacity: 1, clipPath: a.clip });
        va(co, { transform: "none", backgroundColor: "rgba(255,255,255,.16)" }, 460, 0, { transform: a.co, backgroundColor: NUIT }); }
      reste.forEach((x, i) => va(x, { opacity: 1, translate: "0px 0px" }, 300, 110 + Math.min(i, 3) * 30, { opacity: 0, translate: "0px 10px" })); }
    try { f.focus({ preventScroll: true }); } catch (e) {}

    const ferme = apres => { if (part) return; part = true; removeEventListener("keydown", touche, true); f.style.pointerEvents = v.style.pointerEvents = "none";
      const a = !reduit.matches && carte(), D = 340;
      if (!a) { va(v, { opacity: 0 }, 200); va(f, { opacity: 0 }, 200); }
      else { va(v, { opacity: 0 }, 260); va(f, { translate: "0px 0px" }, D);
        reste.forEach(x => va(x, { opacity: 0 }, 110));
        const cf = getComputedStyle(fond).clipPath; fond.getAnimations().forEach(x => x.cancel());
        fond.animate([{ clipPath: cf }, { clipPath: a.clip }], { duration: D, easing: DOUX, fill: "both" });
        va(co, { transform: a.co, backgroundColor: NUIT }, D);
        f.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, delay: D - 110, easing: "ease", fill: "both" }); }
      setTimeout(() => { v.remove(); f.remove(); C = null; if (apres) apres(); else if (src.isConnected) try { src.focus({ preventScroll: true }); } catch (e) {} }, a ? D + 30 : 200); };
    function touche(e) { if (e.key === "Escape") { e.stopPropagation(); ferme(); } }
    addEventListener("keydown", touche, true);
    C = { ferme };
    v.addEventListener("click", () => ferme());

    /* le tirer du doigt : il suit 1 pour 1 vers le bas, résiste vers le haut ; lâché assez loin ou d'un geste vif, il se replie dans la carte */
    let G = null, avale = 0;
    f.addEventListener("touchstart", e => { G = e.touches.length === 1 && !part ? { y: e.touches[0].clientY, x: e.touches[0].clientX, on: false, h: [] } : null; }, { passive: true });
    f.addEventListener("touchmove", e => { if (!G || part) return; let dy = (e.touches[0].clientY - G.y) / k(); const dx = (e.touches[0].clientX - G.x) / k();
      if (!G.on) { if (Math.hypot(dx, dy) < 8) return; if (Math.abs(dx) > Math.abs(dy)) { G = null; return; } G.on = true; G.y += dy * k(); dy = 0; f.getAnimations().forEach(x => x.id === "ar" && x.cancel()); }
      if (e.cancelable) e.preventDefault(); e.stopPropagation();
      f.style.translate = `0px ${dy >= 0 ? dy : -(-dy * haut * .55) / (haut - .55 * dy)}px`; G.dy = dy;
      const t = performance.now(); G.h.push([t, dy]); while (G.h.length > 2 && t - G.h[0][0] > 100) G.h.shift(); }, { passive: false });
    const lache = () => { const g = G; G = null; if (!g || !g.on || part) return; avale = Date.now();
      const h = g.h.filter(p => performance.now() - p[0] < 100), vit = h.length > 1 ? (h[h.length - 1][1] - h[0][1]) / Math.max(1, h[h.length - 1][0] - h[0][0]) * 1000 : 0;
      if (vit > 450 || (g.dy > 90 && vit > -200)) return ferme();
      va(f, { translate: "0px 0px" }, 400); f.style.translate = ""; };
    f.addEventListener("touchend", lache); f.addEventListener("touchcancel", lache);

    f.addEventListener("click", e => { if (Date.now() - avale < 400) { e.stopPropagation(); e.preventDefault(); return; }
      const b = e.target.closest("[data-ar]"); e.stopPropagation();
      if (b && b.dataset.ar === "liste") return ferme(() => ouvre("liste", c.d, src));
      if (b && b.dataset.ar === "encaisser") { const id = b.dataset.id; return ferme(() => { try { feuilleEncaisser(id); } catch (x) { console.warn(x); } }); }
      ferme(); });
  }
  window.__apRecap = { ouvre: (k, d, src) => k === "fini" && src && src.offsetWidth && E.animate ? carre(d, src) : ouvre(k, d, src), ferme: () => C ? C.ferme() : O && O.ferme(), ouvert: () => !!(O || C) };''')
r('''c = k === "fini" ? fini(d) : demain(d, now);''','''c = k === "demain" ? demain(d, now) : fini(d);
    if (k === "liste") { c.t = "Mes clientes"; c.html = c.liste; }   /* 22/12 : ouverte depuis le grand carré, qui montre déjà le montant */''')
