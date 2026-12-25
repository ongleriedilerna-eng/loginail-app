/* 07/12 (Marie : « quand on valide un truc et que ça fait "c'est enregistré", on peut faire plus sympa, comme Apple ; pareil pour "l'agenda suit tes horaires" en haut ») :
   la petite bulle du haut (dit) arrive comme sur iPhone : une pilule qui descend et se gonfle avec un petit ressort, une coche qui se dessine dans un rond,
   puis elle repart par le même chemin (vers le haut). « ✓ » dans le message = coche ; sans « ✓ », la bulle arrive pareil, sans coche.
   Réduire les animations (réglage iPhone) : un simple fondu. Le petit tic de réussite reste celui d'apple.js. */
(function () {
  if (typeof E === "undefined" || !E || typeof dit !== "function") return;
  const st = document.createElement("style");
  /* ressort calculé (amortissement 0,72 · réponse 0,42 s) : arrive vite, dépasse à peine (4 %), se pose */
  const RESSORT = "linear(0, .058, .193, .358, .523, .67, .791, .884, .951, .995, 1.021, 1.034, 1.038, 1.037, 1.032, 1.025, 1.019, 1.013, 1.008, 1.005, 1.002, 1)";
  st.textContent = `
html body #E .toast.bl{display:flex;align-items:center;gap:9px;width:max-content;max-width:calc(100% - 40px);box-sizing:border-box;padding:10px 18px 10px 12px;border-radius:999px;
  font:500 15px/1.3 Jost,sans-serif;letter-spacing:0;text-align:left;white-space:normal;box-shadow:0 10px 30px rgba(20,25,40,.18),0 2px 6px rgba(20,25,40,.10);
  transform-origin:50% 0;transform:translate(-50%,-18px) scale(.6);opacity:0;
  transition:transform .26s cubic-bezier(.4,0,1,1),opacity .2s ease-in .06s}
html body #E .toast.bl.sans-i{padding-left:18px}
html body #E .toast.bl.on{transform:translate(-50%,0) scale(1);opacity:1;transition:opacity .16s ease-out;animation:bl-arrive .75s both;animation-timing-function:cubic-bezier(.3,1.35,.5,1);animation-timing-function:${RESSORT}}
@keyframes bl-arrive{from{transform:translate(-50%,-18px) scale(.6)}to{transform:translate(-50%,0) scale(1)}}
html body #E .toast.bl .bl-i{flex:none;width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,.22);display:grid;place-items:center}
html body #E .toast.bl .bl-i path{stroke-dasharray:20;stroke-dashoffset:20}
html body #E .toast.bl.on .bl-i{animation:bl-rond .5s .08s both;animation-timing-function:cubic-bezier(.3,1.5,.5,1);animation-timing-function:${RESSORT}}
html body #E .toast.bl.on .bl-i path{animation:bl-coche .32s cubic-bezier(.3,0,.2,1) .2s forwards}
html body #E .toast.bl .bl-t{min-width:0;opacity:0}
html body #E .toast.bl.on .bl-t{animation:bl-texte .3s ease-out .1s forwards}
@keyframes bl-rond{from{transform:scale(.3)}to{transform:scale(1)}}
@keyframes bl-coche{to{stroke-dashoffset:0}}
@keyframes bl-texte{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){
  html body #E .toast.bl,html body #E .toast.bl.on{transform:translate(-50%,0)!important;animation:none!important;transition:opacity .2s!important}
  html body #E .toast.bl.on .bl-i,html body #E .toast.bl.on .bl-t{animation:none!important;opacity:1}
  html body #E .toast.bl .bl-i path{stroke-dashoffset:0;animation:none!important}}`;
  document.head.appendChild(st);
  const COCHE = '<span class="bl-i" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
  const d0 = dit;
  dit = function (m) {
    const r = d0.apply(this, arguments);
    const z = E.querySelector(".toast"); if (!z) return r;
    const t = String(m == null ? "" : m), ok = /✓/.test(t), texte = t.replace(/\s*✓\s*/g, " ").trim();
    z.classList.add("bl"); z.classList.toggle("sans-i", !ok);
    z.setAttribute("role", "status"); z.setAttribute("aria-live", "polite");
    const s = document.createElement("span"); s.className = "bl-t"; s.textContent = texte;
    z.innerHTML = ok ? COCHE : ""; z.appendChild(s);
    /* un 2e message pendant que la 1re bulle est là : elle rejoue son arrivée (on voit que c'est nouveau) */
    z.classList.remove("on"); void z.offsetWidth; z.classList.add("on");
    /* 25/12 : un long message passe à la ligne (il était coupé au bord de la bulle) et reste assez longtemps pour être lu */
    if (texte.length > 45) { clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 4000); }
    return r;
  };
})();
