/* ===== 15/12 nuit (D305, Marie : « la manière dont ça s'ouvre, c'est pas très Apple design », puis « Je garde A ») · bulle-rdv =====
   UNE seule bulle blanche qui monte du bas, pour toute la famille « Absence, annuler ou supprimer » d'un rendez-vous :
   - le menu « Absence, annuler ou supprimer » et le menu « Contacter » (fiche-rdv.js) ;
   - leurs questions : « Annuler le rendez-vous de X ? » (suite.js), « Supprimer le rendez-vous de X ? » et ses cas (supprimer-rdv.js),
     « Son rendez-vous n'a pas encore commencé » (fix-planning.js, P-50).
   La question s'affiche DANS la même bulle : la bulle change de hauteur avec un ressort, le nouveau contenu arrive en fondu, rien ne saute.
   Avant : 3 styles (menu du bas + voile foncé + « Fermer » à part ; carte beige collée dans la fiche ; fenêtre au milieu de l'écran).
   Maquette qui fait foi : maquettes/menus-apple-1512/menus-apple.js, version A (data-v="a").
   La bulle est posée DANS #E (position absolute : sur ordinateur, elle reste dans le téléphone) : ses boutons « Oui » sont les vrais
   boutons d'avant (mêmes data-a / data-sr / data-fixp-abs), donc app2.js, frais-annul.js, __unSeul… les traitent exactement comme avant.
   Voile CLAIR et flou (D217, jamais de foncé), croix à DROITE (D248). Toucher à côté, la croix, « Non » ou Échap referment.
   « Moins d'animations » : fondus seulement. */
(function () {
  const RM = matchMedia("(prefers-reduced-motion:reduce)");
  /* ressort d'Apple (amortissement 1 = sans rebond ; réponse en secondes), traduit en courbe CSS linear() */
  const ressort = rep => {
    const w = 2 * Math.PI / rep, dur = Math.min(1.2, 9.2 / w), pts = [];
    for (let i = 0; i <= 40; i++) { const t = dur * i / 40; pts.push(+(1 - (1 + w * t) * Math.exp(-w * t)).toFixed(4)); }
    pts[40] = 1;
    return { duration: Math.round(dur * 1000), easing: CSS.supports("transition-timing-function", "linear(0,1)") ? `linear(${pts.join(",")})` : "cubic-bezier(.2,.9,.3,1)" };
  };
  const MONTE = ressort(0.36), FORME = ressort(0.32);
  const BAS = "translateY(calc(100% + 24px))";

  const st = document.createElement("style"); st.id = "bulle-rdv-css";
  st.textContent = `
#E .bl-voile{position:absolute;inset:0;z-index:86;background:rgba(248,251,254,.55);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px);-webkit-tap-highlight-color:transparent}
#E .bl-boite{position:absolute;z-index:87;left:8px;right:8px;bottom:max(8px,env(safe-area-inset-bottom,0px));overflow:hidden;border-radius:34px;
  background:#fff;color:var(--n9-nuit,#1C2B4B);font-family:Jost,sans-serif;text-align:left;
  box-shadow:0 0 0 .5px rgba(28,43,75,.08),0 22px 60px -14px rgba(28,43,75,.38)}
#E .bl-in{padding:6px 0}
#E .bl-tete{display:flex;align-items:center;gap:10px;padding:12px 12px 6px 22px}
#E .bl-tete>div{flex:1;min-width:0}
#E .bl-tete b{display:block;padding-bottom:4px;margin-bottom:-4px;font:600 15px/1.25 "General Sans",LoginailTitre,Jost,sans-serif;color:#6B778C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .bl-tete small{display:block;margin-top:2px;font:400 13.5px/1.3 Jost,sans-serif;color:#6B778C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .bl-x{position:relative;width:32px;height:32px;flex:none;margin:0;padding:0;border:0;border-radius:50%;background:rgba(28,43,75,.07);display:grid;place-items:center;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
#E .bl-x::before{content:"";position:absolute;inset:-6px}
#E .bl-x:active{transform:scale(.92)}
#E .bl-l{display:grid;grid-template-columns:26px 1fr;align-items:center;column-gap:14px;width:100%;min-height:52px;margin:0;padding:10px 20px;border:0;border-radius:0;background:none;text-align:left;
  font:500 17px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent;position:relative;transition:background .12s ease-out,opacity .15s ease-out}
#E .bl-l+.bl-l::before{content:"";position:absolute;top:0;left:60px;right:0;height:1px;background:rgba(28,43,75,.08)}
#E .bl-l span{grid-column:2}
#E .bl-l small{grid-column:2;display:block;margin-top:2px;font:400 13.5px/1.3 Jost,sans-serif;color:#6B778C}
#E .bl-l svg{grid-row:1/span 2;grid-column:1;width:22px;height:22px}
#E .bl-l.rouge{color:#B23A3A}
#E .bl-l:active{background:rgba(28,43,75,.06)}
#E .bl-boite.bl-attend .bl-l{pointer-events:none;opacity:.5;transition-delay:0s,.15s}
#E .bl-q{padding:22px 18px 16px;text-align:center}
#E .bl-q h4{margin:0;font:600 18px/1.25 "General Sans",LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,#1C2B4B)}
#E .bl-q p{margin:6px 6px 0;font:400 14.5px/1.4 Jost,sans-serif;color:#6B778C}
#E .bl-q p strong,#E .bl-q p .an-sans{color:#B23A3A;font-weight:500}
#E .bl-bts{display:flex;flex-direction:column;gap:8px;margin-top:18px}
#E .bl-bt{width:100%;min-height:50px;margin:0;padding:0 14px;border:0;border-radius:25px;font:500 16.5px/1.2 Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;
  transition:transform .1s ease-out,background .12s ease-out;background:rgba(28,43,75,.07);color:var(--n9-nuit,#1C2B4B)}
#E .bl-bt.rouge{background:rgba(178,58,58,.11);color:#B23A3A}
#E .bl-bt.nuit{background:var(--n9-nuit,#1C2B4B);color:#fff}
#E .bl-bt.non{font-weight:600}
#E .bl-bt:active{transform:scale(.97)}
#E .bl-bt:disabled{opacity:.6}
#E .bl-boite :focus-visible{outline:2px solid var(--n9-bleu,#2F4C7A);outline-offset:-2px}
/* 16/12 (Marie : « quand j'appuie sur Contacter… là c'est en bas, ça m'énerve ») : le menu Contacter sort DU BOUTON, juste en dessous,
   comme les menus de l'iPhone (il grandit depuis le rond touché et y retourne en se fermant) */
#E .bl-boite.bl-pres{bottom:auto;right:auto;border-radius:24px;box-shadow:0 0 0 .5px rgba(28,43,75,.1),0 18px 50px -10px rgba(28,43,75,.4)}
#E .bl-pres .bl-in{padding:4px 0}
#E .bl-pres .bl-tete{padding:12px 20px 4px}
#E .bl-pres .bl-tete b{font-size:14px}
/* 16/12, 2e retour (Marie : « appeler, message, je veux que ce soit gauche et droite… comme Apple ») : les choix côte à côte,
   comme les gros boutons de la fiche d'un contact sur l'iPhone : Appeler à gauche, Message à droite (Instagram, e-mail à la suite) */
#E .bl-pres .bl-rang{display:flex;gap:8px;padding:6px 12px 12px}
#E .bl-pres .bl-rang:has(>:nth-child(4)){gap:6px;padding:6px 10px 12px}
#E .bl-pres .bl-l{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:76px;padding:10px 2px;
  border-radius:18px;background:rgba(28,43,75,.06);text-align:center;font:500 13.5px/1.15 Jost,sans-serif;transition:transform .1s ease-out,background .12s ease-out}
#E .bl-pres .bl-l+.bl-l::before{display:none}
#E .bl-pres .bl-l svg{width:24px;height:24px}
#E .bl-pres .bl-l span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#E .bl-pres .bl-l:active{transform:scale(.95);background:rgba(28,43,75,.11)}
#E .bl-pres+.bl-voile,#E .bl-voile.bl-voile-pres{background:rgba(248,251,254,.4);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
@media (prefers-reduced-transparency:reduce){#E .bl-voile{background:rgba(248,251,254,.85);-webkit-backdrop-filter:none;backdrop-filter:none}}
`;
  document.head.appendChild(st);

  const SV = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    absence: SV('<circle cx="10" cy="8" r="3.5"/><path d="M3.5 20a6.5 6.5 0 0 1 11.2-4.5"/><path d="M16.5 15.5l5 5M21.5 15.5l-5 5"/>'),
    annuler: SV('<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M9.8 13.2l4.4 4.4M14.2 13.2l-4.4 4.4"/>'),
    supprimer: SV('<path d="M4 7h16M9.5 7V4.8h5V7M6.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-12.5M10 11v6M14 11v6"/>'),
    tel: SV('<path d="M5 4h3.5l1.6 4-2.2 1.4a11 11 0 0 0 6.7 6.7l1.4-2.2 4 1.6V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4z"/>'),
    sms: SV('<path d="M4.5 5.5h15a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H10l-4.5 3.5V17h-1a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1z"/>'),
    insta: SV('<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.2" r=".6" fill="currentColor"/>'),
    mail: SV('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4.5 7l7.5 6 7.5-6"/>'),
    autre: SV('<circle cx="12" cy="12" r="8"/><path d="M8.5 12.2l2.4 2.4 4.6-5"/>')
  };
  const X = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const txt = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  let O = null;   /* la bulle ouverte : { voile, boite, inner, source, lignes, n, attend } */

  /* le contenu change : la hauteur glisse (ressort 0,32 s), le nouveau contenu apparaît en fondu */
  const contenu = html => {
    const b = O.boite, h0 = O.inner.childElementCount ? b.offsetHeight : 0;
    const n = document.createElement("div"); n.className = "bl-in"; n.innerHTML = html;
    O.inner.replaceWith(n); O.inner = n; O.n++; O.attend = false; b.classList.remove("bl-attend");
    if (!h0) return n;
    if (RM.matches) { n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: "ease-out" }); return n; }
    const h1 = b.offsetHeight;
    if (Math.abs(h1 - h0) > 1) b.animate([{ height: h0 + "px" }, { height: h1 + "px" }], FORME);
    n.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 220, easing: "ease-out", delay: 40, fill: "backwards" });
    return n;
  };

  const ferme = vite => {
    if (!O) return; const o = O; O = null;
    const fin = () => { o.voile.remove(); o.boite.remove(); };
    if (o.source && o.source.isConnected && E.classList.contains("fe")) try { o.source.focus({ preventScroll: true }); } catch (x) {}
    o.voile.style.pointerEvents = o.boite.style.pointerEvents = "none";
    /* on repart de là où la bulle est À L'ÉCRAN (elle peut être encore en train de monter) : pas de saut */
    const tr = getComputedStyle(o.boite).transform, op = getComputedStyle(o.voile).opacity;
    o.boite.getAnimations().forEach(a => a.cancel()); o.voile.getAnimations().forEach(a => a.cancel());
    if (vite === true || RM.matches) {
      o.voile.animate([{ opacity: op }, { opacity: 0 }], { duration: 180, fill: "forwards" });
      o.boite.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }).onfinish = fin;
      return;
    }
    if (o.pres) {   /* le menu près du bouton rentre dans le rond d'où il est sorti */
      o.voile.animate([{ opacity: op }, { opacity: 0 }], { duration: 200, easing: "ease-out", fill: "forwards" });
      o.boite.animate([{ transform: tr === "none" ? "none" : tr, opacity: getComputedStyle(o.boite).opacity }, { transform: "scale(.2)", opacity: 0 }], { duration: 200, easing: "cubic-bezier(.4,0,.8,.6)", fill: "forwards" }).onfinish = fin;
      return;
    }
    o.voile.animate([{ opacity: op }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" });
    /* elle redescend par où elle est venue */
    o.boite.animate([{ transform: tr === "none" ? "none" : tr }, { transform: BAS }], { duration: 240, easing: "cubic-bezier(.4,0,.8,.6)", fill: "forwards" }).onfinish = fin;
  };

  /* le menu près du bouton : sous le rond touché (au-dessus s'il n'y a pas la place), jamais hors de l'écran ;
     il grandit depuis le centre du rond. Sur ordinateur, le faux téléphone peut être agrandi : on remet tout à l'échelle de #E. */
  const pose = (boite, source) => {
    const rE = E.getBoundingClientRect(), k = rE.width / (E.offsetWidth || rE.width) || 1;
    const rS = source.getBoundingClientRect();
    const W = E.offsetWidth, H = E.offsetHeight, n = boite.querySelectorAll(".bl-rang>.bl-l").length, l = Math.min(n > 2 ? 90 * n + 16 : 270, W - (n > 3 ? 16 : 24));
    const cx = (rS.left + rS.width / 2 - rE.left) / k, rond = Math.min(46, rS.height / k);   /* le rond fait 46 px, le mot est dessous */
    const haut = (rS.top - rE.top) / k, bas = (rS.bottom - rE.top) / k;
    boite.style.width = l + "px";
    const m = (W - l) / 2 < 12 ? (W - l) / 2 : 12, x = Math.max(m, Math.min(W - m - l, cx - l / 2));
    boite.style.left = x + "px";
    const h = boite.offsetHeight, sousOk = bas + 8 + h <= H - 12;
    const y = sousOk ? bas + 8 : Math.max(12, haut - 8 - h);
    boite.style.top = y + "px";
    boite.style.transformOrigin = (cx - x) + "px " + (haut + rond / 2 - y) + "px";
  };

  const ouvre = (source, html, pres) => {
    if (O) ferme(true);
    pres = !!(pres && source && source.isConnected);
    const voile = document.createElement("div"); voile.className = "bl-voile" + (pres ? " bl-voile-pres" : "");
    const boite = document.createElement("div"); boite.className = "bl-boite" + (pres ? " bl-pres" : ""); boite.setAttribute("role", "dialog"); boite.setAttribute("aria-modal", "true");
    const inner = document.createElement("div"); inner.className = "bl-in"; boite.append(inner);
    E.append(voile, boite);
    /* fiche : la bulle est née AVEC une fiche ouverte (elle partira avec elle) ; née sans fiche (« Prévenir Jade ? »), elle reste jusqu'au choix de la pro */
    O = { voile, boite, inner, source: source || null, lignes: [], n: 0, attend: false, pres, fiche: E.classList.contains("fe") };
    contenu(html);
    if (pres) {   /* la fiche peut encore être en train de monter (ou grandir) : le menu reste collé sous son bouton */
      pose(boite, source);
      const suit = () => { if (!O || O.boite !== boite || !source.isConnected) return; pose(boite, source); requestAnimationFrame(suit); };
      requestAnimationFrame(suit);
    }
    if (RM.matches) {
      voile.animate([{ opacity: 0 }, { opacity: 1 }], 200); boite.animate([{ opacity: 0 }, { opacity: 1 }], 200);
    } else if (pres) {
      voile.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
      boite.animate([{ transform: "scale(.2)" }, { transform: "none" }], MONTE);   /* il sort du rond (ressort sans rebond) */
      boite.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 140, easing: "ease-out" });
    } else {
      voile.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      boite.animate([{ transform: BAS }, { transform: "none" }], MONTE);   /* elle monte du bas, ressort sans rebond (amortissement 1, réponse 0,36 s) */
    }
    voile.addEventListener("click", e => { e.stopPropagation(); e.preventDefault(); ferme(); });
    boite.addEventListener("click", e => {
      const t = e.target.closest ? e.target : null; if (!t || !O || O.boite !== boite) return;
      if (t.closest(".bl-x") || t.closest('[data-bl="non"]')) { e.stopPropagation(); e.preventDefault(); return ferme(); }
      const l = t.closest(".bl-l");
      if (l) {
        e.stopPropagation(); e.preventDefault(); if (O.attend) return;
        const li = O.lignes[+l.dataset.i], n = O.n;
        /* la ligne touche le vrai bouton (caché) de la fiche : mêmes calculs, mêmes questions qu'avant.
           Les questions arrivent tout de suite (suite.js, fix-planning.js) ; supprimer-rdv.js appelle __bulle.patiente() avant de lire le coffre. */
        if (li && li.vrai && li.vrai.isConnected) li.vrai.click();
        if (O && O.boite === boite && O.n === n && !O.attend) ferme();
        return;
      }
      /* les autres boutons (« Oui… ») sont les vrais boutons : on les laisse passer jusqu'à app2.js */
    });
    const p = boite.querySelector(".bl-l, .bl-bt:not(.non)") || boite.querySelector("button"); if (p) try { p.focus({ preventScroll: true }); } catch (x) {}
  };

  const ligneHTML = (l, i) => `<button type="button" class="bl-l${l.rouge ? " rouge" : ""}" data-i="${i}">${IC[l.ic] || IC.autre}<span>${txt(l.mot)}</span>${l.sous ? `<small>${txt(l.sous)}</small>` : ""}</button>`;
  /* côte à côte : des mots courts sous l'icône */
  const COURT = { tel: "Appeler", sms: "Message", insta: "Instagram", mail: "E-mail" };
  const tuileHTML = (l, i) => `<button type="button" class="bl-l" data-i="${i}" aria-label="${txt(l.mot)}">${IC[l.ic] || IC.autre}<span>${txt(COURT[l.ic] || l.mot)}</span></button>`;

  window.__bulle = {
    /* le menu : en haut le prénom en gris (+ une petite ligne) et la croix à droite ; des lignes avec icône à gauche */
    menu({ tete, sous, lignes, source, pres }) {
      const html = `<div class="bl-tete"><div><b>${txt(tete || "Ce rendez-vous")}</b>${sous ? `<small>${txt(sous)}</small>` : ""}</div><button type="button" class="bl-x" aria-label="Fermer">${X}</button></div>`
        + (pres ? `<div class="bl-rang">${lignes.map(tuileHTML).join("")}</div>` : lignes.map(ligneHTML).join(""));
      ouvre(source, html, pres); O.lignes = lignes;
    },
    /* la question : titre, phrase (HTML déjà échappé par l'appelant), boutons en pilules l'un sous l'autre (« Non » toujours en dernier).
       Bulle déjà ouverte (le menu) : la même bulle change de contenu. Sinon elle monte du bas avec la question. */
    question({ titre, texte, boutons }) {
      const html = `<div class="bl-q" role="alertdialog" aria-labelledby="bl-q-t"><h4 id="bl-q-t">${titre}</h4>${texte ? `<p>${texte}</p>` : ""}<div class="bl-bts">${boutons}</div></div>`;
      if (O && O.boite.isConnected) { contenu(html); O.lignes = []; const p = O.boite.querySelector(".bl-bt"); if (p) try { p.focus({ preventScroll: true }); } catch (x) {} }
      else ouvre(document.activeElement && E.contains(document.activeElement) ? document.activeElement : null, html);
    },
    /* une question arrive, mais il faut d'abord lire le coffre (supprimer-rdv.js) : la bulle reste ouverte, les lignes ne répondent plus */
    patiente() { if (!O) return; O.attend = true; O.boite.classList.add("bl-attend"); },
    ferme() { ferme(); },
    ouverte() { return !!O; },
    IC
  };

  document.addEventListener("keydown", e => { if (e.key === "Escape" && O) { e.stopPropagation(); e.preventDefault(); ferme(); } }, true);
  /* la fiche se ferme (rendez-vous annulé, supprimé, absence notée, ou fermée autrement) : la bulle part avec elle.
     22/12 (défaut n° 10 de l'essai de l'acompte, Marie : « le SMS proposé disparaît avant qu'on ait pu le lire ») : seulement la bulle née avec une fiche.
     « Prévenir Jade ? » monte APRÈS la fermeture de la fiche ; puis l'agenda se relit derrière et l'écran se redessine (sa classe est réécrite, sans changer) :
     la bulle se refermait à ce moment-là, environ 1 seconde après être montée. Elle reste maintenant jusqu'à « Envoyer », « Non, merci » ou un toucher à côté. */
  new MutationObserver(() => { if (O && O.fiche && !E.classList.contains("fe")) ferme(); }).observe(E, { attributes: true, attributeFilter: ["class"] });
})();
