/* ===== 05/12 (D218, Marie : « Je garde la nouvelle ») · fiche-rdv : la fenêtre qui s'ouvre quand on touche un rendez-vous =====
   Maquette qui fait foi : maquettes/clic-rdv-0512/ (nouvelle-fiche.js, dans le dossier Loginail).
   Chargé EN DERNIER. Ne change QUE le dessin : aucun bouton n'est déplacé dans la page (les autres modules les retrouvent là où
   ils les ont mis) ; tout est rangé par la grille CSS (display:contents + order). Mêmes data-*, mêmes écouteurs, mêmes calculs.
   · en haut : initiales + nom + « Samedi 5 décembre, 9 h à 10 h 15 » (plus le numéro écrit, plus la ligne « 9 h à 10 h 15, Pose gel, 45 € ») ;
   · 4 ronds avec le mot dessous : Appeler, Message, Déplacer, Modifier ;
   · une liste blanche : la prestation et son prix, « Ajouter autre chose », la fidélité et son « + 1 » (plus la phrase « En touchant… ») ;
   · « Encaisser 45 € » en grand, puis « C'est fini » et « Paiera plus tard » ;
   · à part, plus bas : « Elle n'est pas venue », « Annuler le rendez-vous », « Supprimer le rendez-vous » (en rouge) ;
   · la fenêtre s'arrête aux 2/3 de l'écran (au moins 500 px sur les petits iPhone, pour voir « Encaisser » ; le rendez-vous touché est entouré) et monte en grand dès qu'on fait défiler. */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof E === "undefined" || !E) return;
  const F = "html.v9 body #E .feuille.eg-rdv.r5";
  const ITEMS = [".fc>*", ".fiche-t>*", ".ronds>*", ".rv-duo>*", ".fr-bas>*", ".fr-btns>*", ".petits>*"].map(s => F + " " + s).join(",");
  const masque = d => `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>")}")`;
  const I_DEP = masque('<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M10 15h5M13 13l2 2-2 2"/>');
  const I_MOD = masque('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>');
  const I_PLUS = masque('<path d="M12 5v14M5 12h14"/>');

  const st = document.createElement("style"); st.id = "fiche-rdv-css";
  st.textContent = `
/* la fenêtre : aux 2/3, en grand dès qu'on fait défiler */
${F}{height:min(max(66%, 500px), calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px)))!important;transition:height .38s cubic-bezier(.2,.9,.3,1)}
${F}.r5-grand{height:calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))!important}
/* la grille : tout ce qui est dedans se range ici, ligne par ligne */
${F} .fc{display:grid!important;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:8px;align-items:start;text-align:left}
${F} :is(.fiche-t,.fiche-t>.ronds,.rv-duo,.fr-bas,.fr-btns,.petits){display:contents!important}
${ITEMS}{grid-column:1/-1;order:40}
/* 07/12 : la croix « qui tient » (croix-bande.js) est aussi rangée par la grille : sans ça elle tombait au milieu, sur « Encaisser ». Toujours la 1re, à droite */
${F} .fc>.fe-x.cb-tient{order:0!important;grid-column:1/-1;justify-self:end;margin-left:0!important}
${F} :is(.rv-ct,.rv-fid-n,.fiche-t .sous){display:none!important}
${F} .fr-lignes:not(:has(.fr-l+.fr-l)){display:none!important}

/* en haut : initiales, nom, jour et heure */
${F} .fiche-t>div:first-child{order:10;position:relative;min-height:46px;padding:2px 52px 0 58px;margin:12px 0 0;box-sizing:border-box}
${F} .r5-ini{position:absolute;left:0;top:0;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--n9-ciel);color:var(--n9-nuit);font:500 16px Jost,sans-serif}
${F} .fiche-t>div:first-child h3{margin:0!important;font-size:22px!important;line-height:1.2!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${F} .r5-quand{margin:2px 0 0;font:400 15px/1.35 Jost,sans-serif;color:var(--n9-gris)}
${F} .r5-quand span{white-space:nowrap}
${F} .fc>.sous.r5-enl{order:12;margin:10px 0 0 58px!important;text-align:left!important;font:400 13.5px/1.35 Jost,sans-serif!important;color:var(--n9-gris)!important}

/* les 4 ronds, le mot dessous */
${F} :is(.ronds>button,.rv-duo>button){grid-column:span var(--r5s,3);order:20;position:relative;display:block!important;width:auto!important;height:auto!important;margin:20px 0 0!important;padding:60px 0 0!important;border:0!important;border-radius:0!important;
  background:none!important;box-shadow:none!important;color:var(--n9-nuit)!important;font:400 12.5px/1.2 Jost,sans-serif!important;text-align:center!important;cursor:pointer;-webkit-tap-highlight-color:transparent}
${F} .ronds>button[data-href^="sms"]{order:21}
${F} .rv-duo>[data-a="decaler"]{order:22}
${F} .rv-duo>[data-rv="modifier"]{order:23}
${F} :is(.ronds>button,.rv-duo>button)::before{content:"";position:absolute;left:50%;top:0;width:54px;height:54px;margin-left:-27px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(28,43,75,.06);transition:transform .1s ease-out,background-color .1s}
${F} :is(.ronds>button,.rv-duo>button):active::before{transform:scale(.92);background:var(--n9-ciel)}
${F} .ronds>button svg{position:absolute!important;left:50%;top:16px;width:22px!important;height:22px!important;margin-left:-11px;z-index:1;fill:none!important;stroke:currentColor!important;stroke-width:1.8!important}
${F} .ronds>button::after{content:attr(aria-label)!important;display:block}
${F} .rv-duo>button::after{content:"";position:absolute;left:50%;top:16px;width:22px;height:22px;margin-left:-11px;background:currentColor;-webkit-mask:var(--r5i) center/22px no-repeat;mask:var(--r5i) center/22px no-repeat}
${F} .rv-duo>[data-a="decaler"]{--r5i:${I_DEP}}
${F} .rv-duo>[data-rv="modifier"]{--r5i:${I_MOD}}

/* la liste blanche : prestation, « Ajouter autre chose », fidélité */
${F} .fr-box{order:30;margin:20px 0 0!important;padding:0!important;background:#fff!important;border:0!important;border-radius:18px 18px 0 0!important;box-shadow:none!important;overflow:hidden}
${F} .fc:not(:has(.rv-fid)) .fr-box{border-radius:18px!important}
${F} .fr-ligne{display:flex!important;flex-wrap:wrap;align-items:center;gap:0 12px;padding:0!important;margin:0!important}
${F} .fr-ligne>b{flex:1;min-width:0;min-height:52px;display:flex;align-items:center;padding-left:16px;font:500 15px/1.3 Jost,sans-serif!important;color:var(--n9-nuit)!important;text-decoration:none!important}
${F} .fr-ligne>.fr-px{padding-right:16px;font:500 15px Jost,sans-serif!important;color:var(--n9-nuit)!important}
${F} .fr-ligne>.fr-rond{order:3;flex:1 0 100%;box-sizing:border-box;min-width:0;display:flex!important;align-items:center;justify-content:flex-start!important;gap:12px;height:52px!important;margin:0!important;padding:0 16px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:inset 0 1px 0 var(--n9-trait)!important;
  color:var(--n9-bleu)!important;font:500 15px Jost,sans-serif!important;text-align:left;cursor:pointer}
${F} .fr-ligne>.fr-rond svg{width:18px!important;height:18px!important;margin:0!important;stroke-width:2!important;flex:none}
${F} .fr-ligne>.fr-rond:active{background:rgba(31,43,64,.04)!important}
${F} .fr-tir .fr-dedans{padding:0 16px 14px}
${F} .rv-fid{order:31;margin:0!important;padding:12px 16px!important;background:#fff!important;border-radius:0 0 18px 18px!important;box-shadow:inset 0 1px 0 var(--n9-trait)!important;font:400 15px Jost,sans-serif!important;color:var(--n9-nuit)!important}
${F} .fc:not(:has(.fr-box)) .rv-fid{margin-top:20px!important;border-radius:18px!important;box-shadow:none!important}
${F} .rv-fid .t small{color:var(--n9-gris)!important;font-size:13px!important}
${F} .rv-fid button{height:34px!important;padding:0 14px!important;border-radius:17px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;font:500 14px Jost,sans-serif!important}

/* les gros boutons (ceux des autres modules aussi : « Remettre le rendez-vous », « Revoir son ticket »… prennent la même forme) */
${F} .fc .btn:not([data-s="fini"]){min-height:52px;border-radius:26px!important}
${F} .fr-lignes{order:48;margin:14px 4px 0!important}
${F} .fc>.sous.r5-etat{order:35;margin:22px 0 0!important;text-align:center!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important}
${F} .fc>.sous.r5-etat.r5-fini::before{content:"";display:inline-block;width:16px;height:16px;margin:0 6px -2px 0;background:currentColor;-webkit-mask:${masque('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>')} center/16px no-repeat;mask:${masque('<path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.4"/>')} center/16px no-repeat}
${F} :is([data-a="encaisser"],[data-a="qr-voir"]){order:50;height:56px!important;margin:22px 0 0!important;border-radius:28px!important;font:500 17px Jost,sans-serif!important}
${F} [data-a="encaisser"]{background:var(--n9-nuit)!important;color:#fff!important}
${F} .fc>.sous:not(.r5-enl):not(.r5-etat){order:49;margin:22px 0 0!important;text-align:center!important;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)!important}
${F} .fr-btns>[data-s="fini"],${F} .fc>[data-s="fini"]{order:53;height:48px!important;margin:8px 0 0!important;border:0!important;border-radius:24px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important}
${F} .fc:has([data-dtplt]) [data-a="statut"][data-s="fini"]{grid-column:span 6}
${F} .fc:not(:has([data-a="encaisser"])) [data-a="statut"][data-s="fini"]{height:56px!important;margin-top:22px!important;border-radius:28px!important;background:var(--n9-nuit)!important;color:#fff!important;font-size:17px!important}
${F} [data-dtplt]{order:52;grid-column:span 6;height:48px!important;margin:8px 0 0!important;padding:0 8px!important;border:0!important;border-radius:24px!important;background:var(--n9-ciel)!important;color:var(--n9-nuit)!important;
  font:500 15px Jost,sans-serif!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${F} :is([data-a="encaisser"],[data-s="fini"],[data-dtplt]):active{transform:scale(.97)}
/* 06/12 (Marie : « C'est fini doit être à droite, et c'est pas droit avec l'autre ») : « Paiera plus tard » à gauche, « C'est fini » à droite,
   les deux exactement pareils (même boîte, texte centré pareil, même hauteur, même haut) */
${F} .fc:has([data-dtplt]) :is([data-a="statut"][data-s="fini"],[data-dtplt]){display:flex!important;align-items:center;justify-content:center;align-self:start;box-sizing:border-box!important;width:auto!important;min-height:0!important;height:48px!important;margin:8px 0 0!important;padding:0 8px!important;line-height:1.2!important;vertical-align:top;position:relative!important;top:0!important;transform:none}
${F} .fc:has([data-dtplt]) :is([data-a="statut"][data-s="fini"],[data-dtplt]):active{transform:scale(.97)}

/* à part, plus bas : pas venue, annuler, supprimer */
${F} .petits>*{order:70;display:flex!important;align-items:center;justify-content:flex-start!important;width:100%!important;min-height:52px;margin:0!important;padding:0 16px!important;border:0!important;border-radius:0!important;background:#fff!important;
  color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important;text-align:left!important;text-decoration:none!important;box-sizing:border-box;cursor:pointer}
${F} .petits>*+*{box-shadow:inset 0 1px 0 var(--n9-trait)!important}
${F} .petits>:first-child{margin-top:26px!important;border-radius:18px 18px 0 0!important}
${F} .petits>:last-child{border-radius:0 0 18px 18px!important}
${F} .petits>:only-child{border-radius:18px!important}
${F} .petits>:is([data-s="annule"],[data-sr],[data-a="rdv-suppr"],.sr-b){color:#B23A3A!important}
${F} .petits>[data-s="prevu"]{color:var(--n9-bleu)!important}
${F} .petits>*:active{background:#F1F4F8!important}

/* le rendez-vous touché, entouré dans le planning */
html.v9 body #E .r5-choisi{box-shadow:inset 0 0 0 2px var(--n9-nuit)!important}
@media (prefers-reduced-motion:reduce){${F}{transition:none}}
`;
  document.head.appendChild(st);

  const ini = n => String(n || "").replace(/^@+/, "").trim().split(/\s+/).map(m => m[0] || "").join("").slice(0, 2).toUpperCase() || "?";
  const hDit = d => d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  const texte = (el, t) => { if (el && el.textContent !== t) el.textContent = t; };
  const libelle = (b, t) => { if (!b) return; const n = [...b.childNodes].reverse().find(x => x.nodeType === 3 && x.textContent.trim()); if (n) { if (n.textContent !== t) n.textContent = t; } else if (!b.children.length) texte(b, t); };
  let choisi = null, fe = null;

  const marque = id => {
    const t = id ? [...E.querySelectorAll('.vue.on [data-rdv="' + id + '"]')].find(x => x.offsetParent) : null;
    if (t === choisi) return;
    if (choisi) choisi.classList.remove("r5-choisi");
    choisi = t || null;
    if (!choisi) return;
    choisi.classList.add("r5-choisi");
  };

  const range = () => {
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc");
    const rdv = !!(fc && E.classList.contains("fe") && fc.querySelector(".fiche-t[data-rvx]"));
    if (!rdv) { if (f && f.classList.contains("r5")) f.classList.remove("r5", "r5-grand"); if (choisi) marque(null); return; }
    if (!f.classList.contains("eg-rdv")) return;   /* egal-planning pose eg-rdv : on attend son tour */
    if (!f.classList.contains("r5")) { f.classList.add("r5"); f.classList.remove("r5-grand"); f.scrollTop = 0; }
    /* 07/12 (Marie : « supprimer le rdv s'affiche pas, je dois descendre… ça le fait sur Céline et pas sur Morgane ») :
       si le rendez-vous a plus de lignes que les 2/3 de l'écran, la fenêtre s'ouvre tout de suite en grand : tout se voit, jusqu'à « Supprimer ». */
    if (!f.classList.contains("r5-grand") && f.scrollHeight > f.clientHeight + 2) { f.style.transition = "none"; f.classList.add("r5-grand"); f.offsetHeight; f.style.transition = ""; }
    if (fe !== f) { fe = f; f.addEventListener("scroll", () => { if (f.classList.contains("r5") && f.scrollTop > 6 && !f.classList.contains("r5-grand")) f.classList.add("r5-grand"); }, { passive: true }); }

    const id = (fc.querySelector("[data-id]") || {}).dataset?.id || "";
    const r = (S.rdv || []).find(x => x.id === id) || (S.cloche || []).find(x => x.id === id);
    /* en haut : initiales + « jour, heure » */
    const bloc = fc.querySelector(".fiche-t>div:first-child"), h3 = bloc && bloc.querySelector("h3");
    if (bloc && h3) {
      let i = bloc.querySelector(".r5-ini"); if (!i) { i = document.createElement("span"); i.className = "r5-ini"; i.setAttribute("aria-hidden", "true"); bloc.prepend(i); }
      texte(i, ini(h3.textContent));
      const jour = (bloc.querySelector(".fixp-date") || {}).textContent || (r ? (d => { const t = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); return t.charAt(0).toUpperCase() + t.slice(1); })(new Date(r.debut)) : "");
      const h = r ? hDit(new Date(r.debut)) + " à " + hDit(new Date(r.fin)) : "";
      let p = bloc.querySelector(".r5-quand"); if (!p) { p = document.createElement("p"); p.className = "r5-quand"; h3.after(p); }
      if (p.textContent !== (h ? jour + ", " + h : jour)) { p.textContent = h ? jour + ", " : jour; if (h) { const sp = document.createElement("span"); sp.textContent = h; p.append(sp); } }   /* l'heure ne se coupe jamais au milieu */
    }
    /* les petites lignes grises : « Réservé en ligne… » sous le nom, « Rendez-vous fini » au-dessus des boutons */
    fc.querySelectorAll(":scope>.sous").forEach(s => {
      const t = s.textContent.trim(), enl = /^Réservé en ligne/.test(t), etat = /^(Rendez-vous fini|Pas venue|Annulé)/.test(t);
      if (s.classList.contains("r5-enl") !== enl) s.classList.toggle("r5-enl", enl);
      if (s.classList.contains("r5-etat") !== etat) s.classList.toggle("r5-etat", etat);
      const fini = /^Rendez-vous fini/.test(t); if (s.classList.contains("r5-fini") !== fini) s.classList.toggle("r5-fini", fini);
    });
    /* les mots de la maquette */
    libelle(fc.querySelector(".fr-ligne>.fr-rond"), "Ajouter autre chose");
    libelle(fc.querySelector("[data-dtplt]"), "Paiera plus tard");
    libelle(fc.querySelector('.petits>[data-a="statut"][data-s="absente"]'), "Elle n’est pas venue");
    /* combien de ronds en haut (3 quand Déplacer n'existe pas : rendez-vous fini) : chacun prend 12 / n colonnes */
    const n = String(12 / (Math.min(4, fc.querySelectorAll(".fiche-t .ronds>button, .rv-duo>button").length) || 4));
    if (fc.style.getPropertyValue("--r5s") !== n) fc.style.setProperty("--r5s", n);
    marque(id);
  };

  new MutationObserver(() => { try { range(); } catch (e) { console.warn(e); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
})();
