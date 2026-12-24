/* 24/12 (Marie, sur « Essayer mon site gratuitement » : « l'animation, elle est nulle. Genre, tu vas directement sur le nom de ton salon ») :
   LE MODÈLE QU'ELLE A DEVANT ELLE S'OUVRE. Avant : l'écran des modèles était coupé net, un moment gris et vide, puis le formulaire d'un bloc.
   Maintenant UNE seule image, du bouton jusqu'à la question : la carte de devant grandit jusqu'à remplir l'écran (les deux d'à côté et les charms s'envolent),
   puis elle se resserre sur le carré de son nom, à sa place exacte ; le nom s'y écrit, la question et le bouton montent dessous.
   · 2 ressorts sans rebond : g (elle grandit) et d (elle se resserre) ; tout le reste en découle ; le temps avance au plus de 40 ms par image (un téléphone qui rame ne saute pas le début) ;
   · un toucher pendant le mouvement l'accélère ; dès qu'elle se resserre, on peut déjà toucher la question ;
   · « réduire les animations » : un simple fondu ; · si le carré du nom n'arrive pas (modèle inconnu), l'image s'efface, rien ne reste bloqué.
   Appelé par premiere-ouverture.js (« site-creer ») : const suite = avant(look) AVANT de changer d'écran, puis suite() juste après. */
(() => { "use strict";
  if (typeof E === "undefined") return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)"), L0 = 393, IMG = 1428 / 660;   /* tout est compté sur un site de 393 de large ; les portraits font 660 × 1428 */
  const DEC = 46;   /* le carré du nom est 46 px plus bas sur le portrait que sur le modèle (looks-modeles.js) : le décalage est rattrapé tout du long */
  const mix = (a, b, k) => a + (b - a) * k, borne = x => Math.max(0, Math.min(1, x));
  const ressort = (t, rep) => { if (t <= 0) return 0; const w = 2 * Math.PI / rep * t; return 1 - (1 + w) * Math.exp(-w); };   /* sans rebond */
  const div = (c, p) => { const d = document.createElement("div"); d.className = c; if (p) p.appendChild(d); return d; };

  function avant(look) {
    const DF = window.__siteDefile, sf = E.querySelector(".vue.on .po.sf") || E.querySelector(".po.sf"), carte = sf && DF && DF.fige && DF.fige(look), im = carte && carte.querySelector("img");
    if (!im || document.hidden) return null; if (!im.getAttribute("src") && im.dataset.s) im.src = im.dataset.s;
    const flou = carte.style.backgroundImage;   /* son portrait n'est pas encore arrivé (réseau lent) : le même, flou, en attendant, comme dans la rangée */
    const re = E.getBoundingClientRect(), k = re.width / E.offsetWidth || 1, rect = x => { const r = x.getBoundingClientRect(); return { x: (r.left - re.left) / k, y: (r.top - re.top) / k, w: r.width / k, h: r.height / k }; };
    const W = E.offsetWidth, H = E.offsetHeight, r0 = rect(carte), py = parseFloat(getComputedStyle(im).objectPosition.split(" ")[1]) / 100 || .5, ray = r0.w * .11;
    const ch = [...sf.querySelectorAll(".sf-ch.sf-vu")].map(x => { const r = rect(x); return { r, fond: x.style.backgroundImage, w: x.offsetWidth, a: parseFloat(x.style.getPropertyValue("--r")) || 0 }; });
    const nav = E.querySelector(":scope>nav.ong"), rs = rect(sf), sombre = sf.classList.contains("sf-sombre");

    return () => {
      const po = E.querySelector(".po-cree"); if (!po) return;
      const V = div("es-v"), fond = div("es-fond", V); if (sombre) V.classList.add("es-nuit");
      sf.classList.add("sf-net", "sf-la"); sf.style.cssText += `;position:absolute;inset:auto;left:${rs.x}px;top:${rs.y}px;width:${rs.w}px;height:${rs.h}px`; fond.appendChild(sf); if (nav) { nav.classList.add("es-nav"); nav.setAttribute("inert", ""); E.appendChild(nav); }
      const c = div("es-c", V), p1 = div("es-p", c), p2 = div("es-m", c); im.removeAttribute("style"); p1.style.background = flou + " center/cover"; p1.appendChild(im); carte.style.visibility = "hidden";
      const CH = ch.map(o => { const x = div("es-ch", V); x.style.cssText = `left:${o.r.x + o.r.w / 2 - o.w / 2}px;top:${o.r.y + o.r.h / 2 - o.w / 2}px;width:${o.w}px;height:${o.w}px;background-image:${o.fond}`; const dx = o.r.x + o.r.w / 2 - W / 2, dy = o.r.y + o.r.h / 2 - (r0.y + r0.h / 2), n = Math.hypot(dx, dy) || 1; return { x, dx: dx / n, dy: dy / n, a: o.a }; });
      E.dataset.entre = "1"; E.appendChild(V);
      const cotes = [...sf.querySelectorAll(".sf-c")].filter(x => x !== carte && x.style.visibility !== "hidden").map(x => ({ x, s: rect(x).x + rect(x).w / 2 < W / 2 ? -1 : 1 })), haut = sf.querySelector(".sd-titre"), bas = sf.querySelector(".po-bas"), nomL = sf.querySelector(".sf-nom");

      /* la carte de départ, et l'écran plein : z = la taille du site, ox / oy = d'où il part dans la carte */
      const cadre = (r, p) => { const l = Math.max(r.w, r.h / IMG); return Object.assign({}, r, { z: l / L0, ox: (r.w - l) / 2, oy: (r.h - l * IMG) * p }); };
      const A = cadre(r0, py), B = cadre({ x: 0, y: 0, w: W, h: H }, .62); let C = null, mo = null, nom = null, monte = [], t = 0, t0 = 0, tD = 0, vite = 1, fini = false;

      /* l'arrivée : le carré du nom tel que la création vient de le poser (looks-modeles.js) ; on en prend une copie, la même au point près */
      const vise = () => { const cible = po.querySelector(".cr-mo"), m = cible && cible.querySelector(".mo"); if (!m) return; const r = rect(cible); if (!r.w) return;
        C = Object.assign(r, { z: r.w / L0, ox: 0, y0: rect(m).y - r.y }); C.oy = C.y0 - DEC * C.z; mo = m.cloneNode(true); p2.appendChild(mo); nom = mo.querySelector(".mo-nom");
        monte = [[po.querySelector(".cr-tete"), -14, .1], [po.querySelector(".cr-q"), 40, .2], [po.querySelector(".po-bas"), 44, .26]].filter(x => x[0]); };
      const la = () => [...mo.querySelectorAll(":scope>img")].every(i => i.complete);

      function pose() {
        const g = ressort(t, .5), d = tD ? ressort(t - tD, .52) : 0, q = f => C ? mix(mix(A[f], B[f], g), C[f], d) : mix(A[f], B[f], g);
        const w = q("w"), h = q("h"), z = q("z"), oy = q("oy");
        c.style.transform = `translate3d(${q("x").toFixed(2)}px,${q("y").toFixed(2)}px,0)`; c.style.width = w.toFixed(2) + "px"; c.style.height = h.toFixed(2) + "px"; c.style.borderRadius = mix(mix(ray, 0, g), 22, d).toFixed(1) + "px";
        c.style.boxShadow = d > .3 ? `0 0 0 1px rgba(34,53,91,.08),0 20px 36px -22px rgba(34,53,91,${(.45 * borne((d - .3) / .6)).toFixed(2)})` : g > .97 ? "none" : `0 0 0 3px rgba(255,255,255,${(.95 * (1 - g)).toFixed(2)}),0 30px 46px -20px rgba(16,20,48,${(.6 * (1 - g)).toFixed(2)})`;
        p1.style.transform = `translate3d(${q("ox").toFixed(2)}px,${oy.toFixed(2)}px,0) scale(${z.toFixed(4)})`;
        if (mo) { p2.style.transform = `translate3d(0,${(oy + DEC * z).toFixed(2)}px,0) scale(${z.toFixed(4)})`; p2.style.opacity = tD ? borne((t - tD) / .09) : 0;
          const e = tD ? borne((t - tD - .3) / .5) : 0; nom.style.opacity = e ? 1 : 0; nom.style.clipPath = e < 1 ? `inset(-30% ${(104 - 108 * (1 - (1 - e) * (1 - e))).toFixed(1)}% -30% -4%)` : ""; }
        if (g < .995) { const s = borne(1 - g * 2.2); [[haut, -26], [bas, 30], [nomL, 30]].forEach(([x, y]) => { if (x) { x.style.opacity = s; x.style.transform = `translateY(${(y * g).toFixed(1)}px)`; } });
          if (nav) { nav.style.opacity = s; nav.style.translate = `0 ${(60 * g).toFixed(1)}px`; }
          cotes.forEach(o => { o.x.style.translate = `${(o.s * W * .55 * g).toFixed(1)}px 0`; }); }
        else if (fond.isConnected) { fond.remove(); if (nav) nav.remove(); }
        CH.forEach((o, i) => { const f = ressort(t - .02 * i, .62), l = Math.max(W, H * .62) * f; o.x.style.transform = `translate3d(${(o.dx * l).toFixed(1)}px,${(o.dy * l).toFixed(1)}px,0) rotate(${(o.a * (1 + 3 * f)).toFixed(1)}deg) scale(${(1 + 1.3 * f).toFixed(3)})`; o.x.style.opacity = f > .985 ? 0 : 1; });
        monte.forEach(([x, y, r]) => { const f = tD ? ressort(t - tD - r, .5) : 0; x.style.opacity = borne(f * 1.3); x.style.transform = `translateY(${(y * (1 - f)).toFixed(2)}px)`; });
      }
      const range = () => { if (fini) return; fini = true; clearTimeout(garde); monte.forEach(([x]) => { x.style.opacity = x.style.transform = ""; }); const cq = po.querySelector(".cr-q"); if (cq) cq.classList.remove("cr-in"); delete E.dataset.entre; V.remove(); if (nav && nav.isConnected && nav.classList.contains("es-nav")) nav.remove(); };
      const garde = setTimeout(range, 5000);   /* page passée derrière au milieu : jamais rien de bloqué */
      if (doux.matches) { const a = V.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, delay: 40, fill: "both", easing: "ease-out" }); if (nav) nav.remove(); delete E.dataset.entre; a.onfinish = range; return; }
      V.addEventListener("pointerdown", () => { vite = 2.4; });
      po.addEventListener("pointerdown", range, { once: true, capture: true }); if (matchMedia("(hover:none)").matches) po.addEventListener("focusin", range, { once: true });   /* elle touche déjà la question : la copie s'en va tout de suite, elle ne recouvre jamais ce que le clavier ou « Suivant » déplace */
      const image = n => { if (fini) return; if (!V.isConnected || !po.isConnected || (C && !po.classList.contains("k-nom"))) return range();   /* ou elle est déjà à l'étape suivante */
       
        t += (t0 ? Math.min(.04, (n - t0) / 1000) : 0) * vite; t0 = n; if (!C) vise();
        if (!tD && t > .62 && C && (la() || t > 1.3)) { tD = t; V.style.pointerEvents = "none"; }
        if (!C && t > 1) { V.style.transition = "opacity .25s"; V.style.opacity = 0; delete E.dataset.entre; setTimeout(range, 260); return; }
        pose(); if (tD && t - tD > 1.15) return range(); requestAnimationFrame(image); };
      pose(); requestAnimationFrame(image);
    };
  }
  window.__entreeSite = { avant };

  const st = document.createElement("style"); st.textContent = `
html #E .es-v{position:absolute;inset:0;z-index:60;overflow:hidden;touch-action:none}
html #E .es-fond{position:absolute;inset:0;z-index:0;isolation:isolate}html #E .es-fond .sf-ch{display:none}
html #E>nav.ong.es-nav{z-index:61;pointer-events:none;transition:none!important}
html #E .es-c{position:absolute;z-index:1;left:0;top:0;overflow:hidden;background:#fff;will-change:transform,width,height}
html #E .es-p,html #E .es-m{position:absolute;left:0;top:0;width:393px;height:851px;transform-origin:0 0;will-change:transform}
html #E .es-p img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;margin:0;border-radius:0}
html #E .es-m{opacity:0;clip-path:inset(517px 0 0)}html #E .es-m .mo{transform:none!important;height:800px}html #E .es-m .mo-ph{visibility:hidden}
html #E .es-ch{position:absolute;z-index:2;background:center/contain no-repeat;pointer-events:none;will-change:transform;filter:drop-shadow(0 8px 10px rgba(16,20,48,.28))}
html #E[data-entre] .po-cree .cr-mo{visibility:hidden}html #E[data-entre] .cr-q.cr-in{animation:none}
/* les étoiles de l'aperçu dans la couleur du modèle, comme sur le vrai site (une règle des écrans « .po » les mettait en bleu) */
html #E .po .cr-mo .mo-n em{color:var(--mo-e)!important;-webkit-text-fill-color:var(--mo-e)!important}`; document.head.appendChild(st);
})();
