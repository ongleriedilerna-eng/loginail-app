/* ===== 07/12 (Marie : « enregistrer est en bas, c'est dommage » puis « laisse comme avant, il faut que ce soit plus fin, les lundi, mardi… ») =====
   « Mes horaires » : le bouton Enregistrer reste en bas, mais les 7 jours prennent moins de place, pour qu'il arrive plus vite.
   Choix de Marie (07/12, version A) : le jour, les heures (« 9 h – 18 h », sans « de » ni « à ») et l'interrupteur sur UNE seule ligne ;
   sur petit iPhone (360 px et moins), 2 lignes serrées, sinon l'interrupteur sort de l'écran. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  document.documentElement.classList.add("hfin-a");
  const R = "body #E#E .feuille .fc .cs-h.cs-h[data-cs-j]";
  const st = document.createElement("style");
  st.textContent = `
/* A : une seule ligne — Lundi · 9 h – 18 h · interrupteur */
html.hfin-a ${R}{grid-template-columns:minmax(0,1fr) auto auto!important;grid-template-areas:"j h s"!important;column-gap:12px!important;padding:8px 16px!important;min-height:50px;box-sizing:border-box}
html.hfin-a ${R}>b{grid-area:j}
html.hfin-a ${R}>span{grid-area:s}
html.hfin-a ${R} .cs-hr{grid-area:h!important;grid-column:auto!important;margin:0!important;font-size:0!important;gap:18px!important;position:relative}
html.hfin-a ${R} .cs-hr::before{content:"–";position:absolute;left:50%;top:50%;transform:translate(-50%,-52%);font:400 15px Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
html.hfin-a ${R} .cs-hr :is(input,select){flex:0 0 62px!important;width:62px!important;height:32px!important;line-height:32px!important;font-size:15px!important;text-align:center!important;text-align-last:center!important;padding:0 4px!important}
html.hfin-a ${R}.ferme>span{grid-column:2/4;justify-self:end}
@media (max-width:360px){
  html.hfin-a ${R}{grid-template-columns:minmax(0,1fr) auto!important;grid-template-areas:"j s" "h h"!important;row-gap:3px!important;padding:7px 16px 9px!important}
  html.hfin-a ${R}.ferme>span{grid-column:auto}
  html.hfin-a ${R} .cs-hr{justify-content:flex-start!important;font-size:14px!important;gap:8px!important}
  html.hfin-a ${R} .cs-hr::before{content:none}
  html.hfin-a ${R} .cs-hr :is(input,select){flex:0 0 84px!important;width:84px!important;height:30px!important;line-height:30px!important}
}`;
  document.head.appendChild(st);
})();
