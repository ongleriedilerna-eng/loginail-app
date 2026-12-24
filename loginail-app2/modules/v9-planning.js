/* ===== 04/12 (D210, Marie : « la maquette V9, je veux que tu me la mettes de partout ») · v9-planning =====
   Maquette : site/idees/apple-2027-0312/index.html (vueMois, FEUILLES.bloquer, .mois, .fs).
   Chargé EN DERNIER. Ne change QUE le dessin :
   1) Planning › Mois : plus de carte blanche, la grille sur toute la largeur, un trait fin entre les semaines,
      L M M J V S D, les jours des mois voisins en gris, dimanches et jours fermés en gris, aujourd'hui dans un rond foncé,
      un petit point par rendez-vous (4 au plus), plus de « 4 rdv » ni de « Touche un jour pour l'ouvrir ».
      Toucher un jour ouvre toujours ce jour (même data-av-j, même écouteur dans agenda-vues.js).
   2) Planning › Bloquer (« Fermer mon salon », suite.js) : la fenêtre monte du bas (poignée, ✕ rond, titre en capitales,
      Vacances / Jour off / Formation, Du / Au, « Fermer ce jour »). Mêmes boutons data-su, mêmes champs #cg-du / #cg-au.
   Les couleurs suivent la couleur choisie par la pro (--n9-*). */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;

  /* ---------- 1) PLANNING › MOIS ---------- */
  const iso = d => d.toISOString();   /* même écriture que agenda-vues.js (minuit local en ISO) */
  const meme = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  /* un jour fermé dans ses horaires (null dans les 7 jours), comme jour-complet.js */
  const horaires = () => { try { const h = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || []; return Array.isArray(h) && h.length === 7 ? h : null; } catch (x) { return null; } };
  /* un jour de congés posé avec « Fermer mon salon » (bloc sans cliente, titre « Fermé · … ») */
  const conges = d => (S.tous || []).concat(S.rdv || []).some(r => r && !r.cliente_id && r.statut !== "annule" && /^Fermé/.test(r.titre || "") && meme(new Date(r.debut), d) && new Date(r.fin) - new Date(r.debut) >= 20 * 36e5); /* 07/12 : un matin ou un après-midi fermé ne grise pas le jour */
  const nbDe = b => {   /* le nombre de rendez-vous du jour : « 4 rendez-vous » (v9-ecrans.js) ou « 4 rdv » (agenda-vues.js) */
    const i = b.querySelector("i"); if (!i) return 0;
    const t = (i.getAttribute("aria-label") || "") + " " + i.textContent, m = /(\d+)\s*r/.exec(t);
    return m ? +m[1] : 0;
  };
  const points = n => `<span class="v9m-pts" aria-hidden="true">${"<i></i>".repeat(Math.min(4, n))}</span>`;
  const jourBtn = (d, cls, n, sel) => `<button data-av-j="${iso(d)}" class="${cls}${sel ? " v9-sel" : ""}" aria-label="${d.getDate()}${n ? ", " + n + " rendez-vous" : ""}"><b>${d.getDate()}</b>${points(n)}</button>`;

  function mois9(m) {
    if (!m || m.dataset.v9m) return;
    m.dataset.v9m = "1"; m.classList.add("v9-m");
    const bts = [...m.querySelectorAll(":scope>button[data-av-j]")]; if (!bts.length) return;
    const now = new Date(), sel = S.jour ? new Date(S.jour) : now, H = horaires();
    const d1 = new Date(bts[0].dataset.avJ), mo = d1.getMonth(), an = d1.getFullYear();
    const grise = d => d.getDay() === 0 || (H && H[(d.getDay() + 6) % 7] === null) || conges(d);
    let h = "";
    /* les jours du mois d'avant, en gris (ils ouvrent aussi leur jour) */
    const avant = (d1.getDay() + 6) % 7;
    for (let k = avant; k > 0; k--) { const d = new Date(an, mo, 1 - k); h += jourBtn(d, "v9-hors" + (meme(d, now) ? " auj" : ""), 0, false); }
    bts.forEach(b => { const d = new Date(b.dataset.avJ), n = nbDe(b), cl = [...b.classList].filter(c => c !== "v9-sel");
      if (grise(d)) cl.push("v9-dim");
      if (meme(d, now) && !cl.includes("auj")) cl.push("auj");
      if (b.title && !cl.includes("fer-j")) cl.push("fer-j");
      h += jourBtn(d, cl.join(" "), n, meme(d, sel)).replace("<button ", b.title ? `<button title="${b.title.replace(/"/g, "&quot;")}" ` : "<button "); });
    /* les jours du mois d'après, pour finir la dernière semaine */
    const fin = new Date(an, mo + 1, 0), apres = 6 - (fin.getDay() + 6) % 7;
    for (let k = 1; k <= apres; k++) { const d = new Date(an, mo + 1, k); h += jourBtn(d, "v9-hors" + (meme(d, now) ? " auj" : ""), 0, false); }
    m.querySelectorAll(":scope>span, :scope>button[data-av-j]").forEach(x => x.remove());
    m.insertAdjacentHTML("beforeend", h);
  }

  const ag9 = VUES.ag;
  VUES.ag = () => {
    const h = ag9(); if (!/av-m/.test(h)) return h;
    try {
      const f = document.createElement("div"); f.innerHTML = h;
      const m = f.querySelector(".av-m"); if (!m) return h;
      mois9(m);
      /* « Touche un jour pour l'ouvrir » : plus de sous-titre (maquette) */
      f.querySelectorAll(".k").forEach(k => { if (/Touche un jour/.test(k.textContent)) k.remove(); });
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
  /* le mois voisin, dessiné pendant qu'on glisse (agenda-vues.js le pose sans passer par VUES.ag) : même dessin, tout de suite */
  const voisins = () => E.querySelectorAll('.vue[data-p="ag"] .av-m:not([data-v9m])').forEach(mois9);

  /* ---------- 2) BLOQUER : « Fermer mon salon » monte du bas ---------- */
  /* verre.js l'ouvre en carré au milieu (#E.fe-verre) ; en v9, une classe v9-cg remet la fenêtre du bas, comme la maquette. */
  const AIDE = "Pour rouvrir : touche un jour au cadenas ici, ou sa date dans ton planning.";
  /* 24/12 (Marie : « j'ai cliqué sur Fermer mon salon et ça a buggé un peu ») : la fenêtre surgissait d'un coup, pleine hauteur. Son « transform:none » était
     en !important, plus fort que l'animation v9cg-monte : elle jouait sans rien bouger. Sans !important, elle monte vraiment du bas.
     v9cg-deja = une fenêtre était déjà ouverte (Choisir d'autres jours, Fermer plusieurs jours) : elle change sur place, elle ne remonte pas du bas. */
  let OUVERTE = false;
  const conges9 = () => {
    const f = E.querySelector(".feuille"), cg = !!(f && f.querySelector('[data-su="cg-ok"]')), fe = E.classList.contains("fe"), deja = OUVERTE; OUVERTE = fe;
    if (!fe) { if (E.classList.contains("v9cg-deja")) E.classList.remove("v9cg-deja"); /* toujours vérifier avant : enlever une classe absente relance l'observateur, sans fin */ } else if (cg && deja && !E.classList.contains("v9-cg")) E.classList.add("v9cg-deja");
    if (cg !== E.classList.contains("v9-cg")) E.classList.toggle("v9-cg", cg);
    if (!cg) return;
    /* la fenêtre est réécrite à chaque choix (Vacances, dates) : on repère le titre déjà arrangé */
    const fc = f.querySelector(".fc"), t = fc && fc.querySelector(".cg-t"); if (!fc || !t || t.dataset.v9cg) return;
    t.dataset.v9cg = "1";
    /* le petit texte du bas, comme la maquette */
    const ss = [...fc.querySelectorAll(":scope>.sous")], der = ss[ss.length - 1];
    if (der && ss.length > 1 && der.textContent !== AIDE) { der.textContent = AIDE; der.removeAttribute("style"); der.classList.add("v9cg-aide"); }
    if (t.nextElementSibling) t.nextElementSibling.classList.add("v9cg-s");
    fc.querySelectorAll(":scope>.lab2").forEach(l => l.classList.add("v9cg-lab"));
    const ok = fc.querySelector('[data-su="cg-ok"]'); if (ok) ok.removeAttribute("style");
  };

  /* un seul observateur, appliqué tout de suite (avant que l'écran ne se dessine) */
  new MutationObserver(() => { try { voisins(); conges9(); } catch (e) { console.error(e); } })
    .observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  const st = document.createElement("style"); st.id = "v9-planning-css";
  st.textContent = `
/* ---------- Planning › Mois (maquette .mois-tete / .mois) ---------- */
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m{display:grid!important;grid-template-columns:repeat(7,minmax(0,1fr))!important;grid-auto-rows:auto!important;row-gap:4px;height:auto!important;min-height:0!important;padding:0 0 8px!important;margin:6px -12px 0;background:none!important;box-shadow:none!important;border:0!important;border-radius:0!important;overflow:visible!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@supports (corner-shape:squircle){html.v9 body #E .vue[data-p="ag"] .av-m.v9-m{corner-shape:round}}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>small{display:block!important;text-align:center;padding:10px 0 6px;font:500 13px/1 Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;letter-spacing:0;text-transform:none;opacity:1}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]{height:60px!important;min-width:0;margin:0!important;padding:6px 0 0!important;border:0!important;border-top:.5px solid var(--n9-trait,rgba(31,43,64,.08))!important;border-radius:0!important;background:none!important;box-shadow:none!important;display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;color:var(--n9-nuit,#1F2B40)!important;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]:active{transform:scale(.9)}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]>b{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font:500 17px/1 Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important;background:none;transition:background .2s,color .2s}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button.v9-hors>b{color:#C2C9D4!important}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button.v9-dim>b{color:#B4BDCA!important}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button.v9-sel>b{background:var(--n9-past,#E6F1FB)}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button.auj>b{background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button>:is(i,.fer-n){display:none!important}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m .v9m-pts{display:flex;gap:3px;height:5px}
html.v9 body #E .vue[data-p="ag"] .av-m.v9-m .v9m-pts i{display:block!important;width:5px;height:5px;border-radius:50%;background:var(--n9-bleu,#2F4C7A);opacity:.55}
@media (max-width:350px){html.v9 body #E .vue[data-p="ag"] .av-m.v9-m{margin:6px -8px 0}html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]{height:54px!important}html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]>b{width:32px;height:32px;font-size:16px!important}}
@media (prefers-reduced-motion:reduce){html.v9 body #E .vue[data-p="ag"] .av-m.v9-m>button[data-av-j]{transition:none}}

/* ---------- Bloquer : « Fermer mon salon » monte du bas (maquette .feuille + .fs) ---------- */
html.v9 body #E.v9-cg .feuille{left:0!important;right:0!important;top:auto!important;bottom:0!important;height:auto!important;max-height:calc(100% - max(54px,env(safe-area-inset-top,0px) + 10px))!important;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain;
  border:0!important;border-radius:28px 28px 0 0!important;background:var(--n9-fond,#EEF3F8)!important;box-shadow:0 -8px 30px rgba(10,16,30,.12)!important;padding:0 0 calc(env(safe-area-inset-bottom,0px) + 60px)!important;opacity:1!important}
/* 25/12 (vidéo de Marie) : ouverte depuis Mon site, la fenêtre recevait 16 px de marge en plus (egal-site-reglages.js) : la croix touchait le bord droit, le calendrier était plus étroit ;
   et elle montait jusque sous l'encoche (30 px du haut), sa petite poignée cachée. Maintenant : mêmes marges que depuis le Planning, même hauteur que les autres grandes fenêtres. */
html.v9 body #E#E.v9-cg>.feuille{padding-left:0!important;padding-right:0!important}
html.v9 body #E#E.v9-cg>.feuille>.fc{padding-top:30px!important}   /* les 70 px d'avant servaient à passer sous l'encoche */
html.v9 body #E.v9-cg.fe .feuille{transform:none;pointer-events:auto!important;transition:none!important;animation:v9cg-monte .42s cubic-bezier(.2,.9,.3,1) backwards!important}
html.v9 body #E.v9-cg:not(.fe) .feuille{transform:translateY(105%)!important;pointer-events:none!important;animation:none!important;transition:transform .32s cubic-bezier(.3,.7,.3,1)!important}
html.v9 body #E.v9-cg.v9cg-deja.fe .feuille{animation:none!important}
@keyframes v9cg-monte{from{transform:translateY(100%)}}
html.v9 body #E.v9-cg .feuille>.poig{display:block!important;position:absolute!important;top:7px;left:50%;width:38px!important;height:5px!important;margin:0 0 0 -19px!important;border-radius:3px!important;background:rgba(31,43,64,.18)!important;z-index:3}
html.v9 body #E.v9-cg .feuille>.fc{padding:66px 20px 0!important;margin:0!important;position:relative}
html.v9 body #E.v9-cg .feuille .fe-x{position:absolute!important;top:22px!important;right:16px!important;left:auto!important;bottom:auto!important;width:36px!important;height:36px!important;min-width:0!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(31,43,64,.07)!important;color:var(--n9-nuit,#1F2B40)!important;display:grid!important;place-items:center;font:400 24px/1 Jost,sans-serif!important;box-shadow:none!important;transition:transform .12s ease-out}
html.v9 body #E.v9-cg .feuille .fe-x:active{transform:scale(.88)}
html.v9 body #E.v9-cg .feuille .cg-t{text-align:center!important;font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.04em!important;text-transform:uppercase!important;font-style:normal!important;color:var(--n9-nuit,#1F2B40)!important;margin:4px 0 0!important;padding:0!important;white-space:normal!important}
html.v9 body #E.v9-cg .feuille .v9cg-s{text-align:center!important;font:400 13.5px/1.35 Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;margin:6px 0 16px!important;padding:0!important}
html.v9 body #E.v9-cg .feuille .cg-p{display:flex!important;flex-wrap:wrap;gap:8px!important;justify-content:flex-start!important;margin:0 0 14px!important;padding:0!important}
html.v9 body #E.v9-cg .feuille .cg-p button{flex:none!important;height:40px!important;min-height:0!important;padding:0 15px!important;margin:0!important;border:0!important;border-radius:20px!important;background:#fff!important;color:var(--n9-nuit,#1F2B40)!important;font:400 14px/1 Jost,sans-serif!important;box-shadow:none!important;cursor:pointer;transition:transform .12s ease-out,background .15s,color .15s}
html.v9 body #E.v9-cg .feuille .cg-p button:active{transform:scale(.95)}
/* 07/12 : « Toute une semaine » et « Quel moment ? » tiennent sur une ligne, 3 boutons de même largeur */
html.v9 body #E.v9-cg .feuille .cg-p:is(.cg-sem,.cg-mo){flex-wrap:nowrap!important}
html.v9 body #E.v9-cg .feuille .cg-p:is(.cg-sem,.cg-mo) button{flex:1 1 0!important;min-width:0!important;padding:0 6px!important;white-space:nowrap}
@media (max-width:350px){html.v9 body #E.v9-cg .feuille .cg-p:is(.cg-sem,.cg-mo) button{font-size:13px!important;padding:0 4px!important}}
html.v9 body #E.v9-cg .feuille .cg-p button.on{background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important}
html.v9 body #E.v9-cg .feuille .v9cg-lab{display:block!important;text-align:left!important;font:400 14px/1.3 Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;text-transform:none!important;letter-spacing:0!important;margin:0 0 6px 2px!important;padding:0!important;opacity:1!important}
html.v9 body #E.v9-cg .feuille :is(#cg-du,#cg-au){display:block!important;width:100%!important;max-width:none!important;box-sizing:border-box!important;height:50px!important;min-height:0!important;margin:0 0 14px!important;padding:0 14px!important;border:1px solid var(--n9-trait,rgba(31,43,64,.08))!important;border-radius:14px!important;background:#fff!important;box-shadow:none!important;font:400 16px/50px Jost,sans-serif!important;color:var(--n9-nuit,#1F2B40)!important;text-align:left!important;-webkit-appearance:none;appearance:none}
html.v9 body #E.v9-cg .feuille :is(#cg-du,#cg-au)::-webkit-date-and-time-value{text-align:left}
html.v9 body #E.v9-cg .feuille [data-su="cg-ok"]{display:block!important;width:100%!important;height:50px!important;min-height:0!important;margin:4px 0 0!important;padding:0 16px!important;border:0!important;border-radius:14px!important;background:var(--n9-nuit,#1C2B4B)!important;color:#fff!important;font:500 17px/1 Jost,sans-serif!important;box-shadow:none!important;cursor:pointer;transition:transform .12s ease-out}
html.v9 body #E.v9-cg .feuille [data-su="cg-ok"]:active{transform:scale(.97)}
html.v9 body #E.v9-cg .feuille [data-su="cg-ok"]:disabled{opacity:.5}
html.v9 body #E.v9-cg .feuille .v9cg-aide{text-align:center!important;font:400 13px/1.45 Jost,sans-serif!important;color:var(--n9-gris,#6E7A8E)!important;margin:12px 6px 0!important;padding:0!important}
@supports (corner-shape:squircle){html.v9 body #E.v9-cg .feuille :is(#cg-du,#cg-au,[data-su="cg-ok"]){corner-shape:squircle}}
@media (max-width:350px){html.v9 body #E.v9-cg .feuille>.fc{padding:60px 16px 0!important}html.v9 body #E.v9-cg .feuille .fe-x{top:16px!important;right:12px!important}}
@media (prefers-reduced-motion:reduce){html.v9 body #E.v9-cg.fe .feuille{animation:none!important}html.v9 body #E.v9-cg:not(.fe) .feuille{transition:none!important}}
`;
  document.head.appendChild(st);
})();
