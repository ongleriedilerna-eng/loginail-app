/* ===== 22/12 (Marie : « t'as des filles qui connaissent pas Stripe […] elles ont jamais testé […] faudrait qu'on explique comment on fait », puis « Oui, code-la ») =====
   « Stripe, c'est quoi ? » : avant de partir chez Stripe, une petite fenêtre dit à quoi ça sert, quoi préparer, combien ça coûte,
   et montre un FAUX paiement (« Voir ce que voit ma cliente » : rien n'est envoyé, rien n'est débité).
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
  #E .sx-f.essai h3{padding-left:48px}
  #E .sx-f p{margin:10px 0 0;font-size:16.5px;line-height:1.42;color:inherit}
  #E .sx-f p.doux{font-size:14px;color:#56647C}
  #E .sx-l{margin:18px 0 0;padding:4px 16px;border-radius:18px;background:#fff}
  #E .sx-l>div{display:flex;justify-content:space-between;gap:14px;padding:12px 0;font-size:16px;line-height:1.3}
  #E .sx-l>div+div{border-top:1px solid rgba(28,43,75,.09)}
  #E .sx-l span:last-child{color:#56647C;text-align:right}#E .sx-l b{font-weight:500}
  #E .sx-t{margin:20px 0 -8px;font-size:16.5px;font-weight:500}
  #E .sx-f button{font-family:Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
  #E .sx-f button:active{transform:scale(.97)}
  #E .sx-b{display:block;width:100%;height:52px;margin-top:20px;border:0;border-radius:99px;background:var(--n9-nuit,#1C2B4B);color:#fff;font-size:16.5px;font-weight:500}
  #E .sx-c{display:block;width:100%;height:48px;margin-top:8px;border:0;border-radius:99px;background:#fff;color:inherit;font-size:16px;font-weight:500}
  #E .sx-r{position:absolute;top:24px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fff;color:inherit;display:grid;place-items:center}
  #E .sx-r::after{content:"";position:absolute;inset:-6px}#E .sx-x{right:16px}#E .sx-g{left:16px}
  #E .sx-p{margin-top:16px;padding:18px 16px 16px;border-radius:20px;background:#fff}
  #E .sx-p .gros{margin:2px 0 14px;font-size:32px;font-weight:500;letter-spacing:-.02em;line-height:1.15}
  #E .sx-p small{display:block;font-size:14px;line-height:1.4;color:#56647C}
  #E .sx-p .ap{width:100%;height:48px;border:0;border-radius:10px;background:#000;color:#fff;font-size:17px;font-weight:500}
  #E .sx-ou{margin:12px 0;text-align:center;font-size:14px;color:#56647C}
  #E .sx-ch{border:1px solid rgba(28,43,75,.2);border-radius:10px;font-size:16px;color:#56647C}
  #E .sx-ch div{padding:12px 13px}#E .sx-ch div+div{display:flex;border-top:1px solid rgba(28,43,75,.2);padding:0}#E .sx-ch div+div span{flex:1;padding:12px 13px}#E .sx-ch div+div span+span{border-left:1px solid rgba(28,43,75,.2)}
  #E .sx-p .re{width:100%;height:48px;margin-top:12px;border:0;border-radius:10px;background:#1C2B4B;color:#fff;font-size:16.5px;font-weight:500}
  #E .sx-p small.regle{margin-top:12px;font-size:13px}
  #E .sx-ok{width:52px;height:52px;margin:0 auto 10px;border-radius:50%;background:#C8E6FC;display:grid;place-items:center}
  #E .sx-ok+b{display:block;text-align:center;font-size:20px;font-weight:500}
  #E .sx-p .sx-l{margin:10px 0 0;padding:0}
  html body #E .sx-lien{display:block;width:auto;min-height:44px;margin:0 auto;padding:0 12px;border:0;background:none;box-shadow:none;color:#22355B;font:500 15px/1.3 Jost,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;-webkit-tap-highlight-color:transparent}
  html body #E .ppg .sx-lien{margin-top:6px;color:#22355B;font-size:15px}
  #E .sx-rang{position:relative;margin-top:14px}html body #E .sx-rang .sx-lien{position:absolute;right:0;top:-12px;margin:0;padding:0 2px;font-size:14.5px}
  @media (max-width:340px){#E .sx-f h3{font-size:20px}}
  #E .sx-corps{transition:opacity .16s}
  #E .sx-corps.part{opacity:0}
  @media (prefers-reduced-motion:reduce){#E .sx-f{transition:opacity .2s;transform:none;opacity:0}#E .sx-f.on{opacity:1}}`; document.head.appendChild(st);
  /* l'exemple : dans 7 jours à 14h, annulation gratuite jusqu'à 48 h avant */
  const jour = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); };
  const maj = t => t[0].toUpperCase() + t.slice(1);
  const croix = `<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const fleche = `<svg viewBox="0 0 14 14" width="15" height="15" aria-hidden="true"><path d="M9 2L4 7l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const coche = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
  /* lecture = ouverte depuis le parcours « Bienvenue, patronne » (création du site, dernière page des premiers pas) : elle lit et essaie, elle reliera plus tard */
  let lecture = false, gar = false;
  const bas = () => lecture ? `<p class="doux">Tu relieras ton compte quand tu veux : Mon site, puis Acompte et annulation.</p><button class="sx-b" data-sx="ferme">J’ai compris</button>`
    : `<button class="sx-b" data-sx="relier">Relier mon compte (10 min)</button>`;
  const ECRANS = {
    quoi: () => `<h3>Stripe, c’est quoi&nbsp;?</h3>
      <p>C’est ta caisse pour les paiements par carte. ${gar ? "Si tu prélèves une cliente, l’argent" : "Ta cliente paie, l’argent"} arrive sur ton compte Stripe, puis sur ta banque.</p>
      <p>Loginail ne touche jamais ton argent. Planity utilise Stripe aussi.</p>
      <div class="sx-t">Prépare 3 choses</div>
      <div class="sx-l"><div><b>Ta pièce d’identité</b><span>pour te reconnaître</span></div><div><b>Ton RIB</b><span>pour recevoir l’argent</span></div><div><b>Ton SIRET</b><span>14 chiffres</span></div></div>
      <p class="doux">Stripe peut aussi demander un justificatif de domicile.</p>
      <p class="doux">Ouvrir ton compte est gratuit. ${gar ? "Stripe prend environ 1,5 % + 0,25 €, seulement si tu prélèves." : "Sur un acompte de 15 €, Stripe prend environ 0,50 €."}</p>
      ${bas()}<button class="sx-c" data-sx="page">Voir ce que voit ma cliente</button>`,
    /* 22/12 (D402) : ouverte depuis « Sa carte en garantie », la cliente ne paie rien en réservant (exemple : 50 € et 50 %, mêmes mots que son vrai écran) */
    pageGar: () => `<h3>Ta cliente voit ça</h3>
      <p>Touche « Ajouter ma carte », comme si tu étais elle. C’est un essai, rien n’est débité.</p>
      <div class="sx-p"><small>Pose gel, 50 €<br>${maj(jour(7))} à 14h</small>
        <div class="sx-l"><div><span>À payer aujourd’hui</span><b>0 €</b></div><div><span>Au salon, le jour même</span><b>50 €</b></div><div><span>Si vous ne venez pas</span><b>25 €</b></div></div>
        <div class="sx-ch" style="margin-top:8px"><div>1234 1234 1234 1234</div><div><span>MM / AA</span><span>CVC</span></div></div>
        <button class="re" data-sx="paie">Ajouter ma carte</button>
        <small class="regle">Annulation gratuite avant le ${jour(5)} à 14h.</small></div>`,
    finiGar: () => `<h3>C’est réservé</h3>
      <div class="sx-p"><div class="sx-ok">${coche}</div><b>Sa carte est en garantie</b><div class="sx-l"><div><span>Prestation</span><b>Pose gel</b></div><div><span>Payé aujourd’hui</span><b>0 €</b></div></div></div>
      <div class="sx-t">Et si elle ne vient pas</div>
      <div class="sx-l"><div><b>Tu touches « Prélever »</b><span>25 €</span></div><div><b>Stripe prend</b><span>environ 0,60 €</span></div><div><b>Loginail prend</b><span>0 €</span></div><div><b>Pour toi</b><b>environ 24,40 €</b></div></div>
      <p class="doux">C’est toi qui décides : rien n’est prélevé tout seul.</p>
      ${bas()}<button class="sx-c" data-sx="page">Refaire l’essai</button>`,
    page: () => `<h3>Ta cliente voit ça</h3>
      <p>Touche « Réserver », comme si tu étais elle. C’est un essai, rien n’est débité.</p>
      <div class="sx-p"><small>Acompte, pose gel<br>${maj(jour(7))} à 14h</small><div class="gros">15,00 €</div>
        <button class="ap" data-sx="paie">Payer avec Apple Pay</button><div class="sx-ou">ou par carte</div>
        <div class="sx-ch"><div>1234 1234 1234 1234</div><div><span>MM / AA</span><span>CVC</span></div></div>
        <button class="re" data-sx="paie">Réserver</button>
        <small class="regle">Réservation avec obligation de paiement : 15 € maintenant, le reste au salon. Rendu si vous annulez avant le ${jour(5)} à 14h.</small></div>`,
    fini: () => `<h3>C’est payé</h3>
      <div class="sx-p"><div class="sx-ok">${coche}</div><b>C’est réservé !</b><div class="sx-l"><div><span>Prestation</span><b>Pose gel</b></div><div><span>Acompte payé</span><b>15 €</b></div></div></div>
      <div class="sx-t">Et toi, tu reçois</div>
      <div class="sx-l"><div><b>Elle a payé</b><span>15 €</span></div><div><b>Stripe prend</b><span>environ 0,50 €</span></div><div><b>Loginail prend</b><span>0 €</span></div><div><b>Pour toi</b><b>environ 14,50 €</b></div></div>
      ${bas()}<button class="sx-c" data-sx="page">Refaire l’essai</button>` };
  let ouvert = null, laisse = false, touche = null;   /* touche = le bouton « Relier » qu'elle a touché : la page en a deux (acompte, carte en garantie), un seul se voit */
  function ouvreX() {
    const E = document.getElementById("E"); if (!E || ouvert) return;
    const v = document.createElement("div"), f = document.createElement("div"); v.className = "sx-v"; f.className = "sx-f"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "Stripe, c’est quoi ?");
    const sous = E.querySelector(".feuille"); if (sous) f.style.background = getComputedStyle(sous).backgroundColor;
    let ici = "";
    const met = k => { ici = k; f.classList.toggle("essai", k !== "quoi"); f.scrollTop = 0;
      f.innerHTML = `${k === "quoi" ? "" : `<button class="sx-r sx-g" data-sx="${k === "fini" ? "page" : "quoi"}" aria-label="Retour">${fleche}</button>`}<button class="sx-r sx-x" data-sx="ferme" aria-label="Fermer">${croix}</button><div class="sx-corps">${ECRANS[gar && k !== "quoi" ? k + "Gar" : k]()}</div>`; };
    const change = k => { const c = f.querySelector(".sx-corps"); c.classList.add("part"); setTimeout(() => { if (!ouvert) return; met(k); const n = f.querySelector(".sx-corps"); n.classList.add("part"); n.offsetWidth; n.classList.remove("part"); }, 160); };
    met("quoi"); E.append(v, f); requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add("on"); f.classList.add("on"); }));
    const enleve = () => { v.remove(); f.remove(); ouvert = null; }, part = window.__tirable ? window.__tirable(v, f, { enleve }) : enleve;
    ouvert = f; v.onclick = () => part();
    f.addEventListener("click", ev => { const b = ev.target.closest("[data-sx]"); if (!b || b.disabled) return; const k = b.dataset.sx;
      if (k === "ferme") return part();
      if (k === "relier") {   /* le vrai bouton est touché PENDANT ce toucher : sinon Safari bloque la fenêtre de Stripe */
        b.disabled = true; const vrai = touche && touche.isConnected ? touche : [...document.querySelectorAll('#E [data-ac="relier"]')].find(x => x.offsetParent); if (vrai) { laisse = true; try { vrai.click(); } finally { laisse = false; } }
        return part(); }
      if (k === "paie") { f.querySelectorAll('[data-sx="paie"]').forEach(x => x.disabled = true); b.textContent = "Un instant…"; return setTimeout(() => ouvert === f && ici === "page" && change("fini"), 900); }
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
