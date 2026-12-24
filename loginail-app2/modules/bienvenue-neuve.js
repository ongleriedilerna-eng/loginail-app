/* ===== 21/12 (D384, Marie : « un petit truc entre les deux », « bienvenue patronne, c'est sympa ») : LE MOT D'ACCUEIL =====
   Quand : juste après le code, UNE fois, pour un compte tout neuf (à la place de la visite qui démarrait toute seule : visite.js l'appelle).
   Un seul écran, un seul toucher : « On y va » ouvre les premiers pas guidés (premiers-pas-guide.js, D345) ; « Plus tard » = son Accueil
   (la visite reste là : « Voir la visite de l'appli »).
   Marie : « après On y va […] on a l'impression qu'on n'est plus là » : « On y va » ne fait pas monter une feuille par-dessus ;
   le mot d'accueil glisse à gauche et la 1re étape arrive de la droite, comme entre deux étapes : c'est la même voix qui continue.
   Un seul effet : le titre arrive en deux temps (« Bienvenue, » puis « patronne. »). Même courbe que le guide. Rien ne bloque le doigt pendant l'arrivée.
   Écartées le 21/12 : « Tu fais bien de venir. », « Te voilà. Il était temps. », « Ici, c’est toi la patronne. » ; le prénom (l'appli ne le demande plus). */
(function () {
  if (typeof E === "undefined" || !E) return;
  /* 21/12 soir (Marie : « bienvenue patronne, c'est sympa », « on va te laisser gérer ton salon, mais avant ça voici un petit coup de pouce pour bien démarrer ») */
  const TITRE = ["Bienvenue,", "patronne."];
  /* 23/12 (Marie : « le logo il est pas bon ») : c'était un interrupteur ordinaire (rond blanc). Le vrai logo : la pilule + l'ongle + son reflet (D318), le même dessin qu'à l'ouverture (charge-perso.js) */
  const LOGO = '<svg viewBox="0 0 282 130"><rect x="0" y="5" width="225" height="120" rx="60"/><path d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/><path class="ref" d="M186 45C206 39 238 40 256 52"/></svg>';
  const st = document.createElement("style");
  st.textContent = `
html body #E .bvn{position:absolute;inset:0;z-index:74;display:flex;flex-direction:column;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 30px) 24px calc(env(safe-area-inset-bottom,0px) + 24px);background:#EEF6FD;color:#1C2B4B;font-family:Jost,sans-serif;text-align:center;opacity:0;transition:opacity .3s ease}
html body #E .bvn.on{opacity:1}
html body #E .bvn.pose{opacity:1}   /* 25/12 : elle attend, déjà entière, sous le logo de l'ouverture */
html body #E .bvn.part{opacity:0;pointer-events:none}
html body #E .bvn button{font:inherit;color:inherit;border:0;background:none;cursor:pointer;padding:0;-webkit-tap-highlight-color:transparent}
html body #E .bvn-logo{flex:none;display:flex;align-items:center;gap:9px;font:700 13px/1 LoginailTitre,Jost,sans-serif;letter-spacing:.2em;color:#1C2B4B}
html body #E .bvn-logo svg{display:block;width:50px;height:auto;overflow:visible;fill:#1C2B4B}
html body #E .bvn-logo .int{fill:#EEF6FD}html body #E .bvn-logo .ref{fill:none;stroke:#1C2B4B;stroke-width:9;stroke-linecap:round;opacity:.85}
html body #E .bvn-c{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:5vh}
html body #E .bvn h2{margin:0;font:700 48px/1.02 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:#1C2B4B;text-wrap:balance;max-width:330px}
html body #E .bvn h2 span{display:block}
html body #E .bvn-p{margin:22px 0 0;font-size:18px;line-height:1.4;font-weight:500;color:#1C2B4B;max-width:300px;text-wrap:balance}
html body #E .bvn-p small{display:block;margin-top:6px;font-size:16.5px;font-weight:400;color:#5B6478}
html body #E .bvn-b{flex:none;width:100%;display:flex;flex-direction:column;gap:6px}
html body #E .bvn .bvn-g{height:54px;border-radius:16px;background:#1C2B4B;color:#fff;font-weight:500;font-size:17px;width:100%;transition:transform .1s}
html body #E .bvn .bvn-g:active{transform:scale(.97)}
html body #E .bvn .bvn-2{height:46px;font-weight:500;font-size:16px;color:#2F4C7A}
html body #E .bvn .bvn-2:active{opacity:.6}
html body #E .bvn [data-t]{opacity:0;transform:translateY(12px);transition:opacity .5s cubic-bezier(.32,.72,0,1),transform .5s cubic-bezier(.32,.72,0,1)}
html body #E .bvn.on [data-t]{opacity:1;transform:none}
html body #E .bvn.on [data-t="1"]{transition-delay:.12s}
html body #E .bvn.on [data-t="2"]{transition-delay:.62s}
html body #E .bvn.on [data-t="3"]{transition-delay:1s}
html body #E .bvn.on [data-t="4"]{transition-delay:1.15s}
html body #E .bvn-c,html body #E .bvn-b,html body #E .bvn-logo{transition:transform .45s cubic-bezier(.32,.72,0,1),opacity .3s ease}
html body #E .bvn.suite{pointer-events:none}
html body #E .bvn.suite .bvn-c,html body #E .bvn.suite .bvn-b{transform:translateX(-30%);opacity:0}
html body #E .bvn.suite .bvn-logo{opacity:0}
html body #E .ppg.bvn-suite{transform:none;opacity:0;transition:opacity .3s ease}
html body #E .ppg.bvn-suite.on{opacity:1}
html body #E .ppg.bvn-suite .ppg-p{transform:translateX(100%)}
html body #E .ppg.bvn-suite.on .ppg-p{transform:none}
@media (max-height:640px){html body #E .bvn h2{font-size:40px}html body #E .bvn-p{margin-top:16px}}
@media (max-width:350px){html body #E .bvn h2{font-size:40px}}
@media (prefers-reduced-motion:reduce){html body #E .bvn [data-t]{transform:none;transition:opacity .3s ease;transition-delay:0s!important}html body #E .bvn.suite .bvn-c,html body #E .bvn.suite .bvn-b,html body #E .ppg.bvn-suite .ppg-p{transform:none}}`;
  document.head.appendChild(st);

  let Z = null;
  function ouvre() {
    if (Z) return; const [a, b] = TITRE;
    try { window.__agNeuve && window.__agNeuve(); } catch (e) {}   /* son Planning s'ouvrira en Semaine (agenda-vues.js) */
    const z = document.createElement("div"); z.className = "bvn"; z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Bienvenue");
    z.innerHTML = `<div class="bvn-logo" aria-hidden="true">${LOGO}LOGINAIL</div>
<div class="bvn-c"><h2><span data-t="1">${a}</span><span data-t="2">${b}</span></h2>
<p class="bvn-p" data-t="3">On va te laisser gérer ton salon.<small>Mais avant ça, voici un petit coup de pouce pour bien démarrer.</small></p></div>
<div class="bvn-b" data-t="4"><button class="bvn-g" data-bvn="va">On y va</button><button class="bvn-2" data-bvn="tard">Plus tard</button></div>`;
    const attend = window.__ouvLa && window.__ouvLa(); if (attend) z.className = "bvn pose";   /* AVANT de la poser : sinon elle arriverait en fondu et on verrait l'Accueil */
    E.appendChild(z); Z = z;
    /* 25/12 (Marie : « qu'il s'arrête pile poil sur le Loginail en haut de bienvenue patronne ») : si le logo de l'ouverture est encore à l'écran (elle vient de taper son code),
       la page attend dessous et le logo vient se poser sur le sien (bienvenue() dans index.html), qui lance le titre (__va). Sinon, comme avant : elle apparaît en fondu. */
    const va = () => z.classList.add("on");
    if (attend) { z.__va = va; setTimeout(va, 3000); }   /* filet : le titre arrive quoi qu'il se passe */
    else requestAnimationFrame(() => requestAnimationFrame(va));
    z.addEventListener("click", e => { const k = e.target.closest && e.target.closest("[data-bvn]"); if (!k) return; e.stopPropagation();
      if (k.dataset.bvn === "va" && window.__ppGuide) { window.__ppGuide.ouvre(); const g = E.querySelector(".ppg");
        if (g && !g.classList.contains("on")) { g.classList.add("bvn-suite"); setTimeout(() => g.classList.remove("bvn-suite"), 700); }   /* cette fois, le guide ne monte pas : il prend la suite */
        z.classList.add("suite"); setTimeout(ferme, 560, true); }
      else { if (window.__pp) window.__pp.note("tard");   /* 21/12 nuit : « Plus tard » = elle les reprendra depuis son Accueil ; après le tour de l'appli, le guide ne s'ouvre pas tout seul */
        ferme();
        /* 22/12 : son Accueil se redessine tout de suite. La carte du haut dépend de ce toucher (« On reste dans le coin. » à la place de « Tes premiers pas ») ;
           sans ça elle n'arrivait qu'au prochain changement d'onglet (vu en ligne le 22/12 : plus rien d'autre ne redessinait l'Accueil à ce moment-là) */
        try { if (typeof rendu === "function") rendu(); } catch (x) { console.warn(x); } } });
  }
  function ferme(net) { const z = Z; if (!z) return; Z = null; if (net === true) return z.remove(); z.classList.add("part"); setTimeout(() => z.remove(), 320); }
  window.__bvNeuve = { ouvre, ferme };
})();
