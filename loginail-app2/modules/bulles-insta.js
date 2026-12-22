/* 20/12 (Marie, vidéo d'Instagram : « la forme et quand je clique dessus ») : les ronds du haut font comme le + et le cœur d'Instagram (verre de l'iPhone).
   Mesuré image par image dans sa vidéo (60 images/s) :
   - au repos : un rond en verre de 44 pt, dessin fin au milieu (22 pt, trait 1,8) ;
   - le doigt posé : le ROND grossit (×1,32 en 0,1 s, un tout petit dépassement puis il se pose), devient plus clair, bord brillant ; le DESSIN garde sa taille ;
   - le doigt levé : le rond revient à sa taille.
   Le rond est un calque (::before) : il grossit sans bouger le dessin ni le nombre. « Réduire les animations » : il s'éclaircit seulement. */
(() => {
  const E = document.getElementById("E"); if (!E) return;
  const Q = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.4 9.3a2.7 2.7 0 0 1 5.2 1c0 1.8-2.6 2.3-2.6 3.9"/><circle cx="12" cy="17.3" r=".6" fill="currentColor"/></svg>';
  const B = 'html.v9 body #E#E#E#E#E .vue :is(.v-ronds,.v-btns)>button.v9-bulle';
  const T = 'html.v9 body #E#E#E#E#E :is(.vue[data-p="cl"] [data-a="tri-menu"],[data-pr-tri])';
  const st = document.createElement("style"); st.textContent = `
/* 22/12 : la bonne taille dès l'affichage (avant : 40 px, puis 44 une fois le rond habillé par v9-ecrans.js, et toute la page descendait de 4 px) */
html.v9 body #E#E#E#E#E .vue :is(.v-ronds,.v-btns)>button:is(.ai-b,.v-rondb):not(.v9-bulle,.su-auj2){width:44px!important;height:44px!important}
html.v9 body #E#E#E#E#E .vue :is(.v-ronds,.v-btns):has(>:is(.v9-bulle,.ai-b,.v-rondb)){gap:10px!important}
${B}{width:44px!important;height:44px!important;background:none!important;box-shadow:none!important;border-radius:50%!important;overflow:visible!important;transition:none!important;transform:none!important;isolation:isolate;-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-touch-callout:none;user-select:none}
${B}:active{transform:none!important}
${B}::before{content:""!important;display:block!important;position:absolute!important;inset:0!important;z-index:-1;border-radius:50%;
  background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(14px) saturate(1.8);backdrop-filter:blur(14px) saturate(1.8);
  box-shadow:inset 0 0 0 .5px rgba(255,255,255,.95),inset 0 1px 1px rgba(255,255,255,.9),0 1px 2px rgba(28,43,75,.06),0 4px 14px rgba(28,43,75,.09);
  transition:scale .32s cubic-bezier(.34,1.3,.5,1),background .2s ease-out,box-shadow .2s ease-out}
${B}.v9-appui::before{scale:1.32;transition:scale .11s cubic-bezier(.3,1.25,.5,1),background .11s ease-out,box-shadow .11s ease-out;
  background:rgba(255,255,255,.34);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 1.5px 1.5px 1px rgba(255,255,255,1),inset -1px -1.5px 1px rgba(255,255,255,.75),0 6px 20px rgba(28,43,75,.16)}
${B}::after{display:none!important}
${B}>svg{width:22px!important;height:22px!important;stroke-width:1.8!important;position:relative}
${B}>:is(i,.v-badge){top:-2px!important;right:-3px!important;z-index:1;box-shadow:0 0 0 2px var(--n9-fond,#EEF3F8)!important}
@media (prefers-reduced-motion:reduce){${B}.v9-appui::before{scale:1}}
/* 21/12 (Marie : « les bulles, elles sont coupées ») : en haut du Planning, la bande des ronds (cadenas « Fermer mon salon », vue)
   fait 40 px et cachait ce qui dépasse (v9-ecrans.js, pour qu'elle se replie quand on fait défiler) : le rond de 44 px perdait 2 px
   en haut et en bas, et le rond qui grossit sous le doigt (×1,32) était raboté de tous les côtés.
   Maintenant la bande laisse dépasser les ronds (40 px de marge : le rond qui grossit et son ombre) ; quand elle se replie, elle coupe
   de nouveau net. La place des choses ne bouge pas d'un pixel. */
html.v9 body #E#E#E .vue[data-p="ag"] .v-haut-ag>.tete:has(.v9-bulle){overflow:visible!important;clip-path:inset(-40px)}
html.v9 body #E#E#E .vue[data-p="ag"].v9-replie .v-haut-ag>.tete:has(.v9-bulle){clip-path:inset(0)}
/* 20/12 (Marie : « quand j'appuie sur Trier, on a l'impression que j'appuie pas ») : le rond Trier (Clientèle, Prestations) n'a pas de rond au repos (07/12) ;
   il pâlissait seulement. Maintenant, le doigt posé fait apparaître le même rond clair que les autres ronds du haut, qui grossit un peu ; doigt levé, il s'efface. */
${T}:not(.plein){position:relative!important;isolation:isolate;opacity:1!important;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
${T}:not(.plein)::before{content:""!important;display:block!important;position:absolute!important;inset:0!important;z-index:-1;border-radius:50%;pointer-events:none;
  background:rgba(255,255,255,0);box-shadow:0 0 0 0 rgba(28,43,75,0);scale:.6;
  transition:scale .3s cubic-bezier(.2,.8,.2,1),background .22s ease-out,box-shadow .22s ease-out}
${T}:not(.plein):is(.v9-appui,:active)::before{scale:1.15;background:rgba(255,255,255,.72);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),inset 1.5px 1.5px 1px #fff,0 6px 20px rgba(28,43,75,.16);
  transition:scale .11s cubic-bezier(.3,1.25,.5,1),background .11s ease-out,box-shadow .11s ease-out}
@media (prefers-reduced-motion:reduce){${T}:not(.plein)::before{scale:1!important}}`;
  document.head.appendChild(st);
  /* le ? écrit → dessiné du même trait */
  const q = () => E.querySelectorAll(".vue :is(.v-ronds,.v-btns)>button.v9-bulle .v9-q").forEach(s => { s.outerHTML = Q; });
  new MutationObserver(() => requestAnimationFrame(q)).observe(E, { childList: true, subtree: true }); q();
  /* doigt posé = le rond grossit ; doigt levé, parti ou annulé = il revient (au moins 0,12 s gros, pour qu'un toucher rapide se voie) */
  const sel = '.vue :is(.v-ronds,.v-btns)>button.v9-bulle,.vue[data-p="cl"] [data-a="tri-menu"],[data-pr-tri]'; let cur = null, t0 = 0;
  const lache = () => { const b = cur; cur = null; if (!b) return; setTimeout(() => b.classList.remove("v9-appui"), Math.max(0, 120 - (Date.now() - t0))); };
  E.addEventListener("pointerdown", e => { const b = e.target.closest && e.target.closest(sel); if (!b) return; cur = b; t0 = Date.now(); b.classList.add("v9-appui"); }, true);
  ["pointerup", "pointercancel"].forEach(n => addEventListener(n, lache, true));
  E.addEventListener("pointerleave", e => { if (cur && e.target === cur) lache(); }, true);
})();
