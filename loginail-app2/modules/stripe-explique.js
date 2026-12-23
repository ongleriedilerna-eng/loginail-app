/* ===== 22/12 (Marie : « t'as des filles qui connaissent pas Stripe […] elles ont jamais testé […] faudrait qu'on explique comment on fait », puis « Oui, code-la ») =====
   « Stripe, c'est quoi ? » : avant de partir chez Stripe, une petite fenêtre dit à quoi ça sert, quoi préparer, combien ça coûte,
   23/12 (Marie : « il faut commencer par Stripe, c'est quoi », « le même délire que PayPal », « Ta cliente voit ça, je sais pas si ça sert ») : deux pages.
   1) ce que c'est, qui l'utilise, et PayPal possible à la place (D297) ; 2) l'argent qu'elle reçoit et quoi préparer. Le faux paiement est enlevé.
   Elle s'ouvre au toucher de « Relier mon compte (10 min) » (acompte-carte.js) : l'acompte, la carte cadeau en ligne et la carte en garantie passent tous par ce bouton.
   « Continuer avec Stripe » (compte déjà commencé) y va directement : elle a déjà lu.
   Posée PAR-DESSUS « Acompte et annulation » (D399) : croix, toucher à côté, tirer vers le bas ramènent là où elle était.
   Aussi dans le parcours « Bienvenue, patronne » (Marie, 22/12 : « en même temps, et dans celle de bienvenue patronne ») : un lien sur l'écran Acompte de la création
   et sur « À toi de jouer, patronne. ».
   Maquette : site/idees/stripe-explique-2212. */
(function () {
  const st = document.createElement("style"); st.textContent = `
  #E .sx-v{position:absolute;inset:0;z-index:83;background:rgba(20,24,36,.34);opacity:0;transition:opacity .25s}#E .sx-v.on{opacity:1}
  #E .sx-f{position:absolute;left:0;right:0;bottom:0;z-index:84;box-sizing:border-box;max-height:94%;overflow:auto;padding:30px 24px calc(22px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:#EEF3F8;color:var(--n9-nuit,#1C2B4B);transform:translateY(105%);transition:transform .38s cubic-bezier(.2,.9,.25,1);text-align:left;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Jost,sans-serif}
  #E .sx-f.on{transform:none}
  #E .sx-f::before{content:"";position:absolute;top:10px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:9px;background:rgba(30,28,27,.18)}
  #E .sx-f h3{margin:0;min-height:36px;display:flex;align-items:center;padding-right:44px;font:700 22px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:inherit;text-align:left}
  #E .sx-f.suite h3{padding-left:48px}
  #E .sx-f p{margin:10px 0 0;font-size:16.5px;line-height:1.42;color:inherit}
  #E .sx-f p b{font-weight:700;color:var(--n9-nuit,#1C2B4B)}
  #E .sx-f p.doux{font-size:14px;color:#56647C}
  #E .sx-l{margin:18px 0 0;padding:4px 16px;border-radius:18px;background:#fff}
  #E .sx-l>div{display:flex;justify-content:space-between;gap:14px;padding:12px 0;font-size:16px;line-height:1.3}
  #E .sx-l>div+div{border-top:1px solid rgba(28,43,75,.09)}
  #E .sx-l span:last-child{color:#56647C;text-align:right;white-space:nowrap}#E .sx-l b{font-weight:500}
  #E .sx-t{margin:20px 0 -8px;font-size:16.5px;font-weight:500}
  #E .sx-f button{font-family:Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  #E .sx-f button:active{transform:scale(.97)}
  #E .sx-b{display:block;width:100%;height:52px;margin-top:20px;border:0;border-radius:99px;background:var(--n9-nuit,#1C2B4B);color:#fff;font-size:16.5px;font-weight:500}
  #E .sx-c{display:block;width:100%;height:48px;margin-top:8px;border:0;border-radius:99px;background:#fff;color:inherit;font-size:16px;font-weight:500}
  #E .sx-r{position:absolute;top:24px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fff;color:inherit;display:grid;place-items:center}
  #E .sx-r::after{content:"";position:absolute;inset:-6px}#E .sx-x{right:16px}#E .sx-g{left:16px}
  html body #E .sx-lien{display:block;width:auto;min-height:44px;margin:0 auto;padding:0 12px;border:0;background:none;box-shadow:none;color:#22355B;font:500 15px/1.3 Jost,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:transparent}
  html body #E .ppg .sx-lien{margin-top:6px;color:#22355B;font-size:15px}
  #E .sx-rang{position:relative;margin-top:14px}html body #E .sx-rang .sx-lien{position:absolute;right:0;top:-12px;margin:0;padding:0 2px;font-size:14.5px}
  #E .sx-f p.sx-pp{margin-top:18px}html body #E .sx-f .sx-lp{margin:0;padding:0;font-size:16px}
  @media (max-width:340px){#E .sx-f h3{font-size:20px}}
  #E .sx-corps{transition:opacity .16s}
  #E .sx-corps.part{opacity:0}
  @media (prefers-reduced-motion:reduce){#E .sx-f{transition:opacity .2s;transform:none;opacity:0}#E .sx-f.on{opacity:1}}`; document.head.appendChild(st);
  const croix = `<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const fleche = `<svg viewBox="0 0 14 14" width="15" height="15" aria-hidden="true"><path d="M9 2L4 7l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  /* lecture = ouverte depuis le parcours « Bienvenue, patronne » (création du site, dernière page des premiers pas) : elle lit et essaie, elle reliera plus tard */
  let lecture = false, gar = false;
  const optPaypal = () => [...document.querySelectorAll('#E [data-lg-po="paypal"]')].find(x => x.offsetParent);
  const bas = () => lecture ? `<p class="doux">Tu choisiras Stripe ou PayPal quand tu veux : Mon site, puis Acompte et annulation.</p><button class="sx-b" data-sx="ferme">J’ai compris</button>`
    : `<button class="sx-b" data-sx="relier">Relier mon compte (10 min)</button>`;
  /* noms vérifiés le 23/12 sur des pages de Stripe ou des marques elles-mêmes (docs/DECISIONS.md) ; ne pas en ajouter sans preuve */
  const QUI = [["Planity et Treatwell", "les rendez-vous"], ["Deliveroo", "les repas"], ["ChatGPT", "l’abonnement"], ["Shopify", "les boutiques en ligne"]];
  const lignes = L => `<div class="sx-l">${L.map(([g, d, fort]) => `<div><b>${g}</b><${fort ? "b" : "span"}>${d}</${fort ? "b" : "span"}></div>`).join("")}</div>`;
  const ECRANS = {
    quoi: () => `<h3>Stripe, c’est quoi&nbsp;?</h3>
      <p><b>Un service de paiement</b>, comme PayPal. <b>${gar ? "Ta cliente enregistre sa carte" : "Ta cliente paie par carte ou Apple Pay"}</b>, et l’argent arrive sur ta banque.</p>
      <div class="sx-t">Ils utilisent Stripe aussi</div>
      ${lignes(QUI)}
      ${gar ? "" : `<div class="sx-t">Tu préfères PayPal&nbsp;?</div>
      <p class="sx-pp">C’est possible. Tu mets ton lien PayPal à la place, et tu confirmes toi-même chaque acompte reçu.</p>${!lecture && optPaypal() ? `<button class="sx-lien sx-lp" data-sx="paypal">Mettre mon lien PayPal</button>` : ""}`}
      <button class="sx-b" data-sx="argent">Et l’argent, il arrive comment&nbsp;?</button>${lecture ? "" : `<button class="sx-c" data-sx="relier">Je connais, relier mon compte</button>`}`,
    argent: () => `<h3>Et ton argent&nbsp;?</h3>
      ${gar ? `<p>Ta cliente ne paie rien en réservant. Si elle ne vient pas, c’est toi qui décides de prélever.</p>
      ${lignes([["Tu prélèves", "25 €"], ["Stripe prend", "environ 0,60 €"], ["Loginail prend", "0 €"], ["Pour toi", "environ 24,40 €", 1]])}`
      : lignes([["Ta cliente paie", "15 €"], ["Stripe prend", "environ 0,50 €"], ["Loginail prend", "0 €"], ["Pour toi", "environ 14,50 €", 1]])}
      <p>Stripe l’envoie tout seul sur ta banque, en quelques jours (1 à 2 semaines la première fois). Loginail ne touche jamais ton argent.</p>
      <div class="sx-t">Prépare 3 choses</div>
      ${lignes([["Ta pièce d’identité", "pour te reconnaître"], ["Ton RIB", "pour recevoir l’argent"], ["Ton SIRET", "14 chiffres"]])}
      <p class="doux">Ouvrir ton compte est gratuit. Stripe peut aussi demander un justificatif de domicile.</p>
      ${bas()}` };
  let ouvert = null, laisse = false, touche = null;   /* touche = le bouton « Relier » qu'elle a touché : la page en a deux (acompte, carte en garantie), un seul se voit */
  function ouvreX() {
    const E = document.getElementById("E"); if (!E || ouvert) return;
    const v = document.createElement("div"), f = document.createElement("div"); v.className = "sx-v"; f.className = "sx-f"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "Stripe, c’est quoi ?");
    const sous = E.querySelector(".feuille"); if (sous) f.style.background = getComputedStyle(sous).backgroundColor;
    let ici = "";
    const met = k => { ici = k; f.classList.toggle("suite", k !== "quoi"); f.scrollTop = 0;
      f.innerHTML = `${k === "quoi" ? "" : `<button class="sx-r sx-g" data-sx="quoi" aria-label="Retour">${fleche}</button>`}<button class="sx-r sx-x" data-sx="ferme" aria-label="Fermer">${croix}</button><div class="sx-corps">${ECRANS[k]()}</div>`; };
    const change = k => { const c = f.querySelector(".sx-corps"); c.classList.add("part"); setTimeout(() => { if (!ouvert) return; met(k); const n = f.querySelector(".sx-corps"); n.classList.add("part"); n.offsetWidth; n.classList.remove("part"); }, 160); };
    met("quoi"); E.append(v, f); requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add("on"); f.classList.add("on"); }));
    const enleve = () => { v.remove(); f.remove(); ouvert = null; }, part = window.__tirable ? window.__tirable(v, f, { enleve }) : enleve;
    ouvert = f; v.onclick = () => part();
    f.addEventListener("click", ev => { const b = ev.target.closest("[data-sx]"); if (!b || b.disabled) return; const k = b.dataset.sx;
      if (k === "ferme") return part();
      if (k === "relier") {   /* le vrai bouton est touché PENDANT ce toucher : sinon Safari bloque la fenêtre de Stripe */
        b.disabled = true; const vrai = touche && touche.isConnected ? touche : [...document.querySelectorAll('#E [data-ac="relier"]')].find(x => x.offsetParent); if (vrai) { laisse = true; try { vrai.click(); } finally { laisse = false; } }
        return part(); }
      if (k === "paypal") { const o = optPaypal(); part(); if (o) { o.click(); setTimeout(() => { const n = optPaypal(); n && n.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, 120); } return; }
      change(k); });
  }
  /* le petit lien du parcours de bienvenue (premiere-ouverture.js et premiers-pas-guide.js) */
  window.__stripeQuoi = { lien: t => `<button type="button" class="sx-lien" data-stripeq>${t}</button>` };
  /* sur window : passe avant acompte-carte.js. Compte déjà commencé (LOGI_ACOMPTE.compte().relie) : on ne s'arrête pas ici. */
  addEventListener("click", ev => { if (!ev.target.closest) return;
    if (ev.target.closest("#E [data-stripeq]")) { ev.preventDefault(); ev.stopImmediatePropagation(); lecture = true; gar = false; return ouvreX(); }
    const a = ev.target.closest('[data-ac="relier"]'); if (!a || laisse || a.disabled) return;
    const A = window.LOGI_ACOMPTE, C = A && A.compte && A.compte(); if (C && C.relie) return;
    ev.preventDefault(); ev.stopImmediatePropagation(); lecture = false; touche = a; gar = !!a.closest("[data-ac-gar]"); ouvreX(); }, true);
})();
