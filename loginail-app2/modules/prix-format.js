/* ===== 21/12 (Marie, version C) : « Ton prix » écrit en grand, sans case =====
   Avant : « j'aime pas trop le fait que ça soit en petit, vu qu'il y a marqué 55 €, et qu'ensuite le sur devis, ça devient grand »
   (les 4 choix serrés à côté d'un petit 55 € ; « Sur devis » cachait le prix et les choix s'étiraient).
   Puis : « tu peux faire encore mieux qu'un carré », « La C ».
   Le prix au milieu, en très grand, comme une phrase (« à partir de 55 € »), un trait dessous ; les 4 choix sur toute la largeur dessous.
   « Sur devis » s'écrit en grand à la même place : « Tu donnes le prix au rendez-vous ou par message ». La hauteur ne bouge jamais.
   Écartées : A (le prix dans une grande case dessous), B (un menu + le prix sur une ligne). */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .pf-ligne{flex-direction:column;gap:6px!important}
#E .pf-ligne .pf-prix,#E .pf-ligne .px-devis{order:-1}
#E .pf-ligne .pf-prix{width:100%!important;height:76px;display:flex!important;align-items:baseline;justify-content:center;gap:8px;cursor:text}
#E .pf-ligne .pf-prix[hidden]{display:none!important}
#E .pf-ligne .pf-prix .px-pre{position:static;transform:none;font-size:17px;font-weight:400;color:var(--v-doux,#776D64);white-space:nowrap}
#E .pf-ligne:not(:has([data-pf-t="des"].on)) .px-pre{display:none}
#E .pf-ligne .pf-prix input{width:calc(var(--px-n,2) * .6em + 10px)!important;min-width:1.4em;max-width:190px;height:66px!important;padding:0 2px!important;border:0!important;border-bottom:2px solid rgba(30,28,27,.16)!important;border-radius:0!important;background:none!important;box-shadow:none!important;text-align:center;font-family:'General Sans',Jost,sans-serif!important;font-size:46px!important;font-weight:600!important;letter-spacing:-.02em;line-height:1;color:inherit;outline:0;transition:border-color .15s}
#E .pf-ligne .pf-prix input:focus{border-bottom-color:var(--v-acc,#B5475E)!important}
#E .pf-ligne .pf-prix input::placeholder{color:rgba(30,28,27,.22)}
#E .pf-ligne .pf-prix span:not(.px-pre){position:static!important;transform:none!important;font-family:'General Sans',Jost,sans-serif;font-size:28px!important;font-weight:600;color:inherit!important}
#E .pf-ligne .px-devis{display:none;flex-direction:column;align-items:center;justify-content:center;height:76px;text-align:center}
#E .pf-ligne .px-devis b{font-family:'General Sans',Jost,sans-serif;font-size:30px;font-weight:600;letter-spacing:-.01em;line-height:1.1}
#E .pf-ligne .px-devis small{font-size:13px;color:var(--v-doux,#776D64);margin-top:4px}
#E .pf-ligne:has([data-pf-t="devis"].on) .px-devis{display:flex}
#E .pf-ligne .pf-types{flex:none!important;width:100%;height:46px!important}
#E .pf-ligne .pf-types button{height:38px!important;font-size:14px!important}`;
  document.head.appendChild(st);
  /* la case suit la longueur du prix (« 5 », « 55 », « 120 ») : le € reste collé au chiffre */
  const taille = i => { if (i) i.style.setProperty("--px-n", Math.max(1, (i.value || i.placeholder || "").length)); };
  function installe() {
    document.querySelectorAll("#E .pf-ligne:not([data-px])").forEach(l => {
      l.dataset.px = "1";
      l.insertAdjacentHTML("beforeend", `<div class="px-devis"><b>Sur devis</b><small>Tu donnes le prix au rendez-vous ou par message</small></div>`);
      const px = l.querySelector(".pf-prix");
      if (px) px.insertAdjacentHTML("afterbegin", `<span class="px-pre">à partir de</span>`);
      taille(l.querySelector("[data-cs-prix]"));
    });
  }
  let rf = 0;
  new MutationObserver(() => { if (!rf) rf = requestAnimationFrame(() => { rf = 0; installe(); }); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("input", e => { if (e.target.matches && e.target.matches("#E .pf-ligne [data-cs-prix]")) taille(e.target); });
})();
