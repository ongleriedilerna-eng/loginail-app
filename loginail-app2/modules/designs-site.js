/* 12/12 (Produit, D267 ; Marie : « au lieu de me le mettre en haut, tu me le mets en bas », puis « Oui, je valide ») :
   Mon site › « Mes prestations » et « Mes réalisations » : TOUT EN BAS de la fenêtre habituelle, après un trait fin,
   « Sur ton site » et une rangée de cases (petit dessin + nom) pour choisir le design de cette partie de son site.
     Prestations : Avec photos (aujourd'hui) · En couleur · Les familles (17/12, Marie : le menu en couleur, à la place des cases ;
       20/12, D351 : « Les familles qui s'ouvrent » à la place de « La durée en barre », un ancien « duree » = « familles »)
     Réalisations : Le carrousel (aujourd'hui) · Le mur (16/12, à la place des polaroïds) · Les stories (D271)
   La case choisie : contour bleu nuit 2 px + pastille coche. La toucher : rangé dans son site (brouillon → serveur, comme le reste),
   l'aperçu se recharge, et « C’est changé sur ton site » en bas.
   Rangé dans le site : b.designs = { presta, real } (loginail-creer/designs-site.js le lit, sur le vrai site et dans l'aperçu).
   Chargé APRÈS contenu.js, liste-unique.js et vernis-photo.js (qui fabriquent ces deux fenêtres). Maquette : tel/monsite-bas-1212.html. */
(function () {
  if (typeof MSF === "undefined") return;
  const NAVY = "var(--v-fonce,#1C2B4B)", CIEL = "var(--v-rose,#E6F2FC)", ROSE = "var(--v-acc,#2F4C7A)", PALE = "color-mix(in srgb,var(--v-acc,#2F4C7A) 28%,#fff)";   /* 16/12 (Marie : « tout est bleu, mon appli n'est plus bleue ») : tout suit la couleur de l'appli (vernis.js) */
  const st = document.createElement("style");
  st.textContent = `
#E .dz-aff{margin:22px 0 6px;padding-top:16px;border-top:1px solid var(--v-trait,rgba(28,43,75,.1));text-align:left}
#E .dz-aff-t{margin:0 0 10px 4px;font:600 13px/1 Jost,system-ui,sans-serif;color:var(--v-doux,#6B7A90)}
#E .dz-aff-g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:6px 6px 0}
#E .dz-tuile{position:relative;margin:0;padding:10px 8px 9px;border:0;border-radius:16px;background:#fff;font:inherit;color:${NAVY};text-align:center;cursor:pointer;
  box-shadow:0 0 0 1.5px transparent;transition:transform .12s ease-out,box-shadow .2s;-webkit-tap-highlight-color:transparent}
#E .dz-tuile:active{transform:scale(.96)}
#E .dz-tuile.on{box-shadow:0 0 0 2px ${NAVY}}
#E .dz-tuile .dz-coche{position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;background:${NAVY};color:#fff;display:grid;place-items:center;
  opacity:0;transform:scale(.5);transition:opacity .2s,transform .3s cubic-bezier(.32,.72,0,1)}
#E .dz-tuile.on .dz-coche{opacity:1;transform:none}
#E .dz-tuile>span{display:block;margin-top:8px;font:600 13px/1.2 Jost,system-ui,sans-serif;white-space:nowrap}
#E .dz-mini{height:60px;border-radius:10px;background:${CIEL};padding:7px;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;overflow:hidden}
#E .dz-mini i{display:block;border-radius:4px;background:#fff}
#E .dz-mini .g{display:grid;grid-template-columns:1fr 1fr;gap:4px;flex:1}
#E .dz-mini .g i{position:relative}
#E .dz-mini .g i:after{content:"";position:absolute;left:4px;bottom:4px;width:55%;height:3px;border-radius:2px;background:${ROSE};opacity:.8}
#E .dz-mini .l{height:9px;display:flex;align-items:center;justify-content:space-between;padding:0 4px;background:#fff;border-radius:3px}
#E .dz-mini .l:before{content:"";width:45%;height:3px;border-radius:2px;background:${NAVY};opacity:.55}
#E .dz-mini .l:after{content:"+";font:700 9px/1 Jost,system-ui,sans-serif;color:${NAVY}}
#E .dz-mini .p{flex:1;display:flex;gap:4px;align-items:center;background:#fff;border-radius:4px;padding:2px}
#E .dz-mini .p b{width:14px;height:100%;border-radius:3px;background:linear-gradient(135deg,${PALE},${ROSE})}
#E .dz-mini .p:after{content:"";width:45%;height:3px;border-radius:2px;background:${NAVY};opacity:.55}
#E .dz-mini.car{flex-direction:row;align-items:center}
#E .dz-mini.car i{height:100%;flex:none;width:68%;background:linear-gradient(135deg,${PALE},${ROSE});border-radius:6px}
#E .dz-mini.car i+i{width:24%;opacity:.55}
#E .dz-mini.pol{position:relative;display:block}
#E .dz-mini.pol i{position:absolute;top:7px;left:50%;width:30px;height:38px;margin-left:-15px;background:#fff;border-radius:2px;box-shadow:0 2px 5px color-mix(in srgb,${NAVY} 18%,transparent);padding:3px 3px 8px;box-sizing:border-box}
#E .dz-mini.pol i:before{content:"";display:block;height:100%;border-radius:1px;background:linear-gradient(135deg,${PALE},${ROSE})}
#E .dz-mini.pol i:nth-child(1){transform:translateX(-12px) rotate(-10deg)}
#E .dz-mini.pol i:nth-child(2){transform:translateX(11px) rotate(8deg)}
#E .dz-mini.pol i:nth-child(3){transform:rotate(-2deg)}
#E .dz-mini.mc{background:${PALE};gap:5px;padding:8px}
#E .dz-mini.mc i{flex:1;position:relative}
#E .dz-mini.mc i:after{content:"";position:absolute;right:4px;top:50%;width:12px;height:5px;margin-top:-2.5px;border-radius:3px;background:${NAVY}}
#E .dz-mini.fa{gap:4px;padding:6px}
#E .dz-mini.fa i{flex:none;height:12px;background:${PALE};border-radius:4px;position:relative}
#E .dz-mini.fa i:after{content:"";position:absolute;right:4px;top:3px;width:6px;height:6px;border-radius:50%;background:#fff}
#E .dz-mini.fa i.o{flex:1;height:auto;padding:14px 4px 3px;display:flex;flex-direction:column;gap:3px}
#E .dz-mini.fa i.o b{display:block;flex:1;border-radius:2px;background:#fff}
#E .dz-mini.mur{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
#E .dz-mini.mur i{border-radius:3px;background:linear-gradient(135deg,${PALE},${ROSE})}
#E .dz-mini.mur i:nth-child(even){opacity:.7}
#E .dz-mini.sto{align-items:center;justify-content:center}
#E .dz-mini.sto i{position:relative;width:34px;height:100%;border-radius:6px;background:linear-gradient(160deg,${PALE},${ROSE})}
#E .dz-mini.sto i:before{content:"";position:absolute;top:4px;left:4px;right:4px;height:2px;border-radius:1px;background:linear-gradient(90deg,#fff 0 30%,rgba(255,255,255,.5) 30% 34%,rgba(255,255,255,.5) 34% 64%,transparent 64% 68%,rgba(255,255,255,.5) 68%)}
.dz-toast{position:fixed;left:50%;bottom:calc(34px + env(safe-area-inset-bottom,0px));z-index:2147483000;transform:translate(-50%,16px);padding:11px 18px;border-radius:999px;
  background:${NAVY};color:#fff;font:600 14px/1.2 Jost,system-ui,sans-serif;white-space:nowrap;opacity:0;pointer-events:none;box-shadow:0 10px 26px -10px color-mix(in srgb,${NAVY} 60%,transparent);
  transition:opacity .2s,transform .35s cubic-bezier(.32,.72,0,1)}
.dz-toast.on{opacity:1;transform:translate(-50%,0)}
@media (max-width:340px){#E .dz-aff-g{gap:6px;padding:6px 2px 0}#E .dz-tuile{padding:8px 5px}#E .dz-tuile>span{font-size:12px}}
@media (prefers-reduced-motion:reduce){#E .dz-tuile,#E .dz-tuile .dz-coche,.dz-toast{transition:opacity .2s}.dz-toast{transform:translate(-50%,0)}}`;
  document.head.appendChild(st);

  const COCHE = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CHOIX = {
    presta: [["photos", "Avec photos", "", '<div class="p"><b></b></div><div class="p"><b></b></div><div class="p"><b></b></div>'],
      ["couleur", "En couleur", "mc", '<i></i><i></i><i></i>'],
      ["familles", "Les familles", "fa", '<i></i><i class="o"><b></b><b></b></i><i></i>']],
    real: [["carrousel", "Le carrousel", "car", "<i></i><i></i>"],
      ["mur", "Le mur", "mur", "<i></i><i></i><i></i><i></i><i></i><i></i>"],
      ["stories", "Les stories", "sto", "<i></i>"]]
  };
  /* son site : le brouillon (et ce qui est en ligne s'il n'y a pas encore de brouillon) */
  const lit = () => { let b = {}; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (x) {}
    const d = typeof S !== "undefined" && S.site && S.site.donnees; return d && !b.nom ? Object.assign(JSON.parse(JSON.stringify(d)), b) : b; };
  /* 17/12 : un ancien choix enregistré prend le nouveau (le site fait pareil) */
  const NOUV = { cases: "couleur", lignes: "familles", duree: "familles", polaroids: "mur" };
  const actuel = k => { const d = (lit().designs) || {}, l = CHOIX[k], v = NOUV[d[k]] || d[k]; return l.some(x => x[0] === v) ? v : l[0][0]; };
  const bloc = k => { const on = actuel(k);
    return `<div class="dz-aff" data-dz-part="${k}"><div class="dz-aff-t">Sur ton site</div><div class="dz-aff-g" role="radiogroup" aria-label="Le design de cette partie sur ton site">`
      + CHOIX[k].map(([v, nom, cl, des]) => `<button type="button" class="dz-tuile${v === on ? " on" : ""}" data-dz-v="${v}" role="radio" aria-checked="${v === on}"><em class="dz-coche">${COCHE}</em><div class="dz-mini ${cl}" aria-hidden="true">${des}</div><span>${nom}</span></button>`).join("")
      + `</div></div>`; };

  /* les deux fenêtres : on ajoute le choix tout en bas, sans rien changer au-dessus */
  const ajoute = (cle, k) => { const f0 = MSF[cle]; if (typeof f0 !== "function" || f0._dz) return;
    const f = (...a) => { const h = f0(...a); return typeof h === "string" && /<h3>/.test(h) ? h + bloc(k) : h; }; f._dz = 1; MSF[cle] = f; };
  ajoute("ms-presta", "presta"); ajoute("ms-photos", "real");

  /* toucher une case : rangé dans son site, l'aperçu se recharge, petit mot en bas */
  document.addEventListener("click", e => {
    const t = e.target.closest ? e.target.closest("[data-dz-v]") : null; if (!t) return;
    const bx = t.closest("[data-dz-part]"); if (!bx) return; e.stopPropagation();
    if (t.classList.contains("on")) return;
    const k = bx.dataset.dzPart, v = t.dataset.dzV, b = lit();
    b.designs = Object.assign({}, b.designs && typeof b.designs === "object" ? b.designs : {}, { [k]: v });
    try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (x) { if (typeof dit === "function") dit("Pas enregistré, réessaie"); return; }
    bx.querySelectorAll("[data-dz-v]").forEach(x => { const o = x === t; x.classList.toggle("on", o); x.setAttribute("aria-checked", o); });
    if (typeof tic === "function") tic("choix");
    document.querySelectorAll("iframe").forEach(f => { const s = f.getAttribute("src") || ""; if (!/loginail-creer\/pret\.html/.test(s)) return;
      try { const u = new URL(s, location.href); u.searchParams.set("t", Date.now()); f.src = u.href; } catch (x) {} });
    /* le petit mot EN BAS (D267), pas en haut comme les autres */
    let z = document.querySelector(".dz-toast"); if (!z) { z = document.createElement("div"); z.className = "dz-toast"; z.setAttribute("role", "status"); document.body.appendChild(z); }
    z.textContent = "C’est changé sur ton site"; z.classList.remove("on"); void z.offsetWidth; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 1800);
  }, true);
})();
