/* ===== 23/11 (Marie, D109-D110) : les prestations du rendez-vous, en deux familles =====
   Maquette qui fait foi : maquettes/idee-prestations-rdv-2311.html (« Nouveau rendez-vous en grand » et « Fin du rendez-vous »).
   1 · Nouveau rendez-vous : « Comme la dernière fois », « Quelle prestation ? » (une pose et/ou une dépose, une seule de chaque),
       puis « Et avec ça ? » dès qu'une pose est choisie (4 petits plus les plus pris, « Voir les X autres » + recherche),
       « par ongle » = − n + dans la case ; le total en bas saute quand il change.
   2 · Fin du rendez-vous (D120, 25/11) : la prestation prévue dans une carte avec un rond + ; il fait descendre « Elle a pris autre chose ? » et tous les petits plus en 2 colonnes ; le détail (prévu, petits plus, acompte, reste)
       et [C'est fini] [Encaisser · reste] collés en bas ; le ticket détaille chaque petit plus (note détaillée obligatoire).
   La famille vient de LOGI_PRESTA.estPlus (loginail-creer/prestations-detail.js), la même règle que le site des clientes.
   Titre d'un rendez-vous : « Pose américaine + Chrome + Strass et bijoux ×3 » (LOGI_PRESTA.morceaux le relit). */
(function () {
  const LP = window.LOGI_PRESTA; if (!LP || !LP.estPlus) return;   /* K = la caisse (app2.js) */
  const P = () => prestasDispo();
  const st = document.createElement("style");
  st.textContent = `
#E .pr-z{text-align:left}
#E .pr-lab{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:14px 2px 8px;font-size:12.5px;color:var(--v-doux,#776D64);text-transform:none;letter-spacing:0}
#E .pr-lab b{font-weight:500;font-size:15px;color:var(--noir,#1E1C1B)}
#E .pr-cases{display:grid;grid-template-columns:1fr 1fr;gap:8px}
/* 25/11 (Marie, idée A) : nombre impair → la dernière prend toute la ligne, en plus fin (nom et prix sur une ligne) */
#E .pr-z>.pr-cases>.pr-ca.seule{grid-column:1/-1;min-height:50px}#E .pr-z>.pr-cases>.pr-ca.seule>span{display:flex;align-items:baseline;justify-content:center;gap:10px;flex-wrap:wrap;text-align:center}#E .pr-ca.seule small{margin:0}
#E .pr-ca{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-width:0;min-height:78px;box-sizing:border-box;margin:0;padding:12px;border:1px solid rgba(30,28,27,.12);border-radius:18px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:background .18s,color .18s,border-color .18s,transform .12s;-webkit-user-select:none;user-select:none}
#E .pr-ca.sans{min-height:66px;justify-content:center}
#E .pr-ca:active{transform:scale(.96)}
#E .pr-ca .em{font-size:20px;line-height:1}
#E .pr-ca b{display:block;font-weight:400;font-size:14.5px;line-height:1.2;overflow-wrap:anywhere}
#E .pr-ca small{display:block;margin-top:2px;font-size:12px;color:var(--v-doux,#776D64)}
#E .pr-ca.on{background:var(--v-acc,#B5475E);border-color:var(--v-fonce,#1E1C1B);color:#fff}
#E .pr-ca.on small{color:rgba(255,255,255,.7)}
#E .pr-cpt{display:none;position:absolute;right:7px;top:7px;align-items:center;gap:2px}
#E .pr-ca.on .pr-cpt{display:flex}
#E .pr-cpt em{min-width:16px;font-style:normal;font-size:14px;text-align:center}
#E .pr-cpt u{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;text-decoration:none;font-size:17px}
#E .pr-cases .pr-ca.autre{display:none}
#E .pr-cases.tout .pr-ca.autre{display:flex;animation:pr-ap .25s ease both}
#E .pr-cases .pr-ca.cache-r{display:none!important}
@keyframes pr-ap{from{opacity:0;transform:scale(.92)}}
#E .pr-voir{display:block;min-height:44px;margin:4px auto 0;padding:0 12px;border:0;background:none;color:var(--noir,#1E1C1B);font:inherit;font-size:13.5px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .pr-cases.tout+.pr-voir{display:none}
#E .pr-cherche{display:none;box-sizing:border-box;width:100%;height:42px;margin:2px 0 10px;padding:0 12px;border:1px solid rgba(30,28,27,.12);border-radius:12px;background:#fff;color:inherit;font:inherit;font-size:16px;outline:0}
#E .pr-cherche:focus{border-color:var(--v-fonce,#1E1C1B)}
#E .pr-ouvert .pr-cherche{display:block}
#E .pr-note{margin:10px 2px 0;font-size:12px;line-height:1.4;color:var(--v-doux,#776D64)}
/* 02/12 (Marie : « après avoir cliqué sur Pose américaine, Enregistrer descend car ça met "Et avec ça ?" ») : la place de « Et avec ça ? »
   est prise dès l'ouverture ; avant la pose il est seulement pâle et ne se touche pas → rien ne bouge sous le doigt */
#E .pr-ap{opacity:.35;pointer-events:none;transition:opacity .2s}
#E .pr-ap.vu{opacity:1;pointer-events:auto}
#E .pr-ap>div{overflow:hidden;min-height:0}
#E .pr-note-b{display:block;margin:14px auto 0;padding:6px 12px;border:0;background:none;font:inherit;font-size:13.5px;color:var(--gris,#8A847E);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .pr-note-z[hidden]{display:none}
#E .pr-bas .pr-tot{height:20px;overflow:hidden}#E .pr-bas .pr-tot span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .pr-bas .btn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .pr-der{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 4px;padding:11px 14px;border:0;border-radius:18px;background:var(--v-rose,#F5E6E4);color:inherit;font:inherit;text-align:left;cursor:pointer;transition:transform .12s,box-shadow .2s;animation:pr-ap .25s ease both}
#E .pr-der[hidden]{display:none}
#E .pr-der:active{transform:scale(.98)}
#E .pr-der i{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-size:16px}
#E .pr-der b{display:block;font-weight:500;font-size:14.5px}
#E .pr-der small{display:block;font-size:12.5px;color:var(--v-doux,#776D64);overflow-wrap:anywhere}
#E .pr-der.fait{box-shadow:0 0 0 2px var(--v-fonce,#1E1C1B)}
/* le total et le bouton restent collés en bas */
#E .pr-bas{position:sticky;bottom:calc(-1 * (env(safe-area-inset-bottom,0px) + 22px));z-index:3;margin:14px -24px 0;padding:12px 24px calc(env(safe-area-inset-bottom,0px) + 22px);background:var(--v-c,#F4EFEB);border-top:1px solid rgba(30,28,27,.08)}
#E .pr-bas .btn{margin:0!important;width:100%}
#E .pr-tot{display:flex;justify-content:space-between;align-items:baseline;gap:10px;min-height:20px;margin-bottom:8px;font-size:13.5px;color:var(--v-doux,#776D64)}
#E .pr-tot:empty{visibility:hidden}   /* 02/12 : la ligne garde sa place (rien ne bouge quand on choisit) */
#E .pr-tot span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .pr-tot b{flex:none;display:inline-block;font-weight:500;font-size:16px;color:var(--noir,#1E1C1B);transition:transform .2s}
#E .pr-tot b.saute,#E .fr-bas .btn.saute{transform:scale(1.15)}
#E .feuille:has(.pr-bas){padding-bottom:0!important}
/* fin du rendez-vous */
/* 25/11 (D120, Marie : « les cases sont trop grosses ») : la prestation prévue dans une carte, un petit rond + à droite ;
   le toucher fait descendre « Elle a pris autre chose ? » et tous les petits plus en 2 colonnes ; ouvert, le + devient × */
#E .fr-box{margin-top:14px;padding:4px 7px 4px 16px;border-radius:20px;background:#fff;text-align:left}
#E .fr-ligne{display:flex;align-items:center;gap:10px;min-height:52px;font-size:15px}
#E .fr-ligne b{flex:1;min-width:0;font-weight:500;overflow-wrap:anywhere;line-height:1.25}
#E .fr-ligne .fr-px{flex:none;color:var(--noir,#1E1C1B)}
/* 30/11 (Marie, version A choisie : « le petit plus, il est pas beau ») : plus de gros rond noir ; une petite pilule claire « + Ajouter »,
   ouverte = fond rose et le + tourne en × (maquette idee-plus-3011.html) */
#E .fr-rond{flex:none;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:5px;width:88px;height:34px;margin:0;padding:0 4px;border:1px solid rgba(30,28,27,.16);border-radius:99px;background:#fff;color:var(--v-fonce,#1E1C1B);font:inherit;font-size:13.5px;line-height:1;white-space:nowrap;cursor:pointer;transition:background .2s,border-color .2s,transform .12s;-webkit-tap-highlight-color:transparent}
#E .fr-rond svg{flex:none;width:15px;height:15px;transition:transform .28s cubic-bezier(.2,.85,.25,1)}
#E .fr-rond::after{content:"";position:absolute;inset:-6px -2px}
#E .fr-rond:active{transform:scale(.95)}
#E .fr-box.ouvert .fr-rond{background:var(--v-rose,#F4E3E3);border-color:transparent}
#E .fr-box.ouvert .fr-rond svg{transform:rotate(45deg)}
/* 22/12 (Marie : « ça m'a mis des carrés… et des emojis alors qu'on a dit qu'on enlevait les emojis ») : comme dans « Nouveau rendez-vous » (20/12),
   des LIGNES : nom, prix, rond qui se coche ; les 4 plus prises puis « Voir les X autres » ; « par ongle » choisi : − n + à la place du rond.
   Les options choisies s'écrivent sous la prestation, prix alignés (cachées tant que la liste est ouverte : elles y sont cochées). */
#E .fr-ex{order:3;flex:1 0 100%;box-sizing:border-box;min-width:0;display:flex;align-items:center;gap:12px;min-height:44px;margin:0;padding:4px 16px;border:0;background:none;box-shadow:inset 0 1px 0 var(--n9-trait,rgba(30,28,27,.08));color:var(--n9-nuit,#1C2B4B);font:500 16px/1.25 Jost,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;animation:pr-ap .25s ease both}
#E .fr-ex span{flex:1;min-width:0;overflow-wrap:anywhere}
#E .fr-ex em{flex:none;font-style:normal}
#E .fr-box.ouvert .fr-ex{display:none}
#E .fr-tir{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .35s cubic-bezier(.2,.85,.25,1),opacity .25s}
#E .fr-box.ouvert .fr-tir{grid-template-rows:1fr;opacity:1}
#E .fr-tir>div{overflow:hidden;min-height:0}
#E .fr-box:not(.ouvert) .fr-tir button{visibility:hidden}
#E .fr-op{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;box-sizing:border-box;margin:0;padding:6px 16px;border:0;border-radius:0;background:none;box-shadow:inset 0 1px 0 var(--n9-trait,rgba(30,28,27,.08));color:var(--n9-nuit,#1C2B4B);font:400 16px/1.25 Jost,sans-serif;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .12s}
#E .fr-op:active{background:rgba(28,43,75,.05)}
#E .fr-op>span:first-child{flex:1;min-width:0;overflow-wrap:anywhere}
#E .fr-op small{flex:none;font-size:15px;color:var(--n9-gris,#6B7588)}
#E .fr-op.on{font-weight:500}
#E .fr-op.on small{color:var(--n9-nuit,#1C2B4B)}
#E .fr-ord{flex:none;display:grid;place-items:center;box-sizing:border-box;width:24px;height:24px;border-radius:50%;border:1.5px solid #C9D2DE;color:#fff;transition:background-color .15s,border-color .15s}
#E .fr-ord svg{width:13px;height:13px;opacity:0;transform:scale(.5);transition:opacity .15s,transform .18s}
#E .fr-op.on .fr-ord{background:var(--n9-nuit,#1C2B4B);border-color:var(--n9-nuit,#1C2B4B)}
#E .fr-op.on .fr-ord svg{opacity:1;transform:none}
#E .fr-ocpt{flex:none;display:none;align-items:center;gap:2px}
#E .fr-op.on .fr-ocpt{display:flex}#E .fr-op.on .fr-ocpt+.fr-ord{display:none}
#E .fr-ocpt em{min-width:24px;font-style:normal;text-align:center}
#E .fr-ocpt u{position:relative;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--n9-ciel,#C8E6FC);text-decoration:none;font-size:18px;line-height:1}
#E .fr-ocpt u::after{content:"";position:absolute;inset:-8px -4px}
#E .fr-ocpt u:active{transform:scale(.92)}
/* 22/12 (Marie) : valider les options cochées */
#E .fr-op.fr-deja,#E .fr-rien{display:none}
#E .fr-ops.vide .fr-rien{display:block;margin:0;padding:16px;font:400 15px/1.35 Jost,sans-serif;color:var(--n9-gris,#6B7588);text-align:left}
#E .fr-ops.vide .fr-voir{display:none}
/* un petit « OK » au bout de la ligne « Ajouter autre chose » : la fenêtre ne grandit pas (Marie, 22/12 : « c'est trop gros, ça fait trop long ») */
#E .fr-ok{display:none;order:5;flex:none;width:76px;height:52px;margin:0;padding:0;border:0;background:none;box-shadow:inset 0 1px 0 var(--n9-trait,rgba(30,28,27,.08));align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .fr-ok span{display:grid;place-items:center;width:52px;height:34px;border-radius:17px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:500 15px Jost,sans-serif;animation:pr-ap .2s ease-out both;transition:transform .1s ease-out}
#E .fr-ok:active span{transform:scale(.94)}
#E .fr-ok:disabled{opacity:.6}
#E .fr-box.a-valider .fr-ok{display:flex}
html.v9 body #E .feuille.eg-rdv.r5 .fr-box.a-valider .fr-ligne>.fr-rond{flex:1 0 calc(100% - 76px)!important;margin-right:-12px!important}
#E .fr-ops:not(.tout) .fr-oautre,#E .fr-ops.tout .fr-voir{display:none}
#E .fr-voir{display:block;width:100%;min-height:48px;margin:0;padding:0 16px;border:0;background:none;box-shadow:inset 0 1px 0 var(--n9-trait,rgba(30,28,27,.08));color:var(--n9-bleu,#2F4C7A);font:500 15px Jost,sans-serif;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .fr-bas{position:sticky;bottom:calc(-1 * (env(safe-area-inset-bottom,0px) + 22px));z-index:3;margin:14px -24px 0;padding:10px 24px calc(env(safe-area-inset-bottom,0px) + 22px);background:var(--v-c,#F4EFEB);box-shadow:0 -10px 20px -14px rgba(30,28,27,.25)}
#E .feuille:has(.fr-bas){padding-bottom:0!important}
#E .fr-l{display:flex;justify-content:space-between;gap:10px;padding:3px 4px;font-size:13.5px;color:var(--v-doux,#776D64)}
#E .fr-l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .fr-l b{flex:none;font-weight:500}
#E .fr-l.plus{color:var(--noir,#1E1C1B)}
#E .fr-l.tot{margin-top:4px;padding-top:7px;border-top:1px solid rgba(30,28,27,.12);font-weight:500;color:var(--noir,#1E1C1B)}
#E .fr-btns{display:flex;gap:8px;margin-top:8px}
#E .fr-btns .btn{flex:1 1 0;min-width:0;width:auto!important;margin:0!important;white-space:nowrap;transition:transform .2s}
#E .fr-btns .btn.clair{flex:0 0 38%}
#E .fr-btns .btn:only-child{flex:1 1 auto}
/* 25/11 (Marie : « le "Et avec ça ?" faut le mettre en format ligne ») : dans Nouveau rendez-vous, les petits plus tiennent sur UNE ligne qui défile de côté ;
   l'écran ne descend plus tout seul et rien ne bouge sous le doigt. Par ongle : − n + dans la pastille. */
#E #pr-plus-n{display:flex!important;flex-wrap:nowrap;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;margin:0 -24px;padding:2px 24px 8px;scroll-padding:0 24px;scrollbar-width:none;-webkit-overflow-scrolling:touch;touch-action:pan-x}
#E #pr-plus-n::-webkit-scrollbar{display:none}
#E #pr-plus-n .pr-ca,#E #pr-plus-n .pr-ca.autre{display:flex!important;flex:none;flex-direction:row;align-items:center;justify-content:flex-start;gap:7px;min-height:0;height:46px;padding:0 15px 0 12px;border-radius:999px;white-space:nowrap;animation:none}
#E #pr-plus-n .pr-ca .em{font-size:17px}
#E #pr-plus-n .pr-ca>span:last-child{display:flex;align-items:baseline;gap:5px}
#E #pr-plus-n .pr-ca b{font-size:14px;overflow-wrap:normal}
#E #pr-plus-n .pr-ca small{margin:0;font-size:12px}
#E #pr-plus-n .pr-cpt{position:static;order:3;margin-left:4px;gap:1px}
#E #pr-plus-n .pr-cpt u{width:28px;height:28px;font-size:16px}
#E #pr-plus-n+.pr-voir{display:none!important}
@media (prefers-reduced-motion:reduce){#E .pr-ap,#E .pr-cases.tout .pr-ca.autre,#E .pr-der,#E .pr-tot b,#E .fr-btns .btn,#E .fr-tir,#E .fr-ok span,#E .fr-rond,#E .fr-ex,#E .fr-ord,#E .fr-ord svg{transition:none;animation:none}}`;
  document.head.appendChild(st);

  /* ---------- les morceaux communs ---------- */
  const montant = n => euros(n);   /* 09/12 : centimes à 2 chiffres */
  const prixPlus = (p, n, on) => { const t = LP.type(p); if (t === "devis") return "sur devis";
    return (t === "des" ? "dès " : "+") + montant(+p.prix * (n || 1)) + (LP.parOngle(p) && !on ? " / ongle" : ""); };
  const dureeDe = (p, n) => (+p.duree || (LP.estPlus(p) ? 10 : 60)) * (LP.parOngle(p) ? Math.ceil((n || 1) / 2) : 1);
  const plat = LP.plat;
  /* combien de fois chaque prestation a été prise (pour les 4 petits plus « les plus pris ») */
  function usages() {
    const l = P(), c = l.map(() => 0), idx = new Map(l.map((p, i) => [p.nom, i]));
    const vus = new Set(); (S.tous || []).concat(S.rdv || []).forEach(r => { if (vus.has(r.id) || r.statut === "annule") return; vus.add(r.id);
      LP.morceaux(r.titre).forEach(m => { const i = idx.get(m.nom); if (i != null) c[i]++; }); });
    return c;
  }
  const casePlus = (p, i, autre) => `<button type="button" class="pr-ca${autre ? " autre" : ""}" data-pr="${i}"><span class="em" aria-hidden="true">${esc(LP.emo(p))}</span>${LP.parOngle(p) ? `<span class="pr-cpt"><u data-prm="-1" aria-label="Un ongle de moins">−</u><em>1</em><u data-prm="1" aria-label="Un ongle de plus">+</u></span>` : ""}<span><b>${esc(p.nom)}</b><small class="px"></small></span></button>`;
  /* 22/12 : la même option en ligne, pour la fiche d'un rendez-vous (le « (par ongle) » du nom est déjà dit par le prix) */
  const nomLigne = p => LP.parOngle(p) ? String(p.nom).replace(/\s*\(?\s*par ongle\s*\)?/i, "").trim() || p.nom : p.nom;
  const ligneOpt = (p, i, autre) => `<button type="button" class="fr-op${autre ? " fr-oautre" : ""}" data-pr="${i}"><span>${esc(nomLigne(p))}</span><small class="px"></small>${LP.parOngle(p) ? `<span class="fr-ocpt"><u data-prm="-1" aria-label="Un ongle de moins">−</u><em>1</em><u data-prm="1" aria-label="Un ongle de plus">+</u></span>` : ""}<i class="fr-ord" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></button>`;
  /* les petits plus : les 4 plus pris d'abord, « Voir les X autres » ouvre le reste et une recherche */
  function blocPlus(titre, sous, id) {
    const l = P(), u = usages(), I = l.map((p, i) => i).filter(i => LP.estPlus(l[i])).sort((a, b) => u[b] - u[a] || a - b);
    if (!I.length) return "";
    return `<div class="pr-lab"><b>${titre}</b><span>${sous}</span></div><input class="pr-cherche" type="search" placeholder="Chercher : foil, perles, ombré…" aria-label="Chercher une option" autocomplete="off" enterkeyhint="search">
      <div class="pr-cases" id="${id}">${I.map((i, k) => casePlus(l[i], i, k > 3)).join("")}</div>${I.length > 4 ? `<button type="button" class="pr-voir">Voir les ${I.length - 4} autre${I.length - 4 > 1 ? "s" : ""}</button>` : ""}
      ${I.some(i => LP.parOngle(l[i])) ? `<p class="pr-note">« / ongle » : touche, puis + ou − pour le nombre d’ongles.</p>` : ""}`;
  }
  /* l'état des cases : SEL = { i: nombre } */
  function majCases(z, SEL) {
    const l = P();
    z.querySelectorAll(".pr-ca[data-pr],.fr-op[data-pr]").forEach(b => { const i = +b.dataset.pr, p = l[i]; if (!p) return; const on = i in SEL;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      const em = b.querySelector(".pr-cpt em,.fr-ocpt em"); if (em) em.textContent = SEL[i] || 1;
      const px = b.querySelector(".px"); if (!px) return;
      px.textContent = LP.estPlus(p) ? prixPlus(p, SEL[i], on) : [duree(+p.duree || 60), p.prix == null ? "sur devis" : (LP.type(p) === "des" ? "dès " : "") + montant(p.prix)].join(" · "); });
  }
  const saute = b => { if (!b) return; b.classList.remove("saute"); void b.offsetWidth; b.classList.add("saute"); setTimeout(() => b.classList.remove("saute"), 220); };
  /* le geste sur une case de petit plus ; vrai si quelque chose a changé */
  function touchePlus(t, SEL, ordre) {
    const c = t.closest(".pr-ca[data-pr],.fr-op[data-pr]"); if (!c) return false; const i = +c.dataset.pr, m = t.closest("[data-prm]");
    if (m && i in SEL) { SEL[i] = Math.max(0, SEL[i] + +m.dataset.prm); if (!SEL[i]) { delete SEL[i]; ordre.splice(ordre.indexOf(i), 1); } return true; }
    if (i in SEL) { delete SEL[i]; ordre.splice(ordre.indexOf(i), 1); } else { SEL[i] = 1; ordre.push(i); }
    return true;
  }
  /* « Voir les autres » et la recherche, dans les deux écrans */
  addEventListener("click", e => { const v = e.target.closest && e.target.closest("#E .pr-voir"); if (!v) return; e.stopPropagation();
    const z = v.parentNode; z.querySelector(".pr-cases").classList.add("tout"); z.classList.add("pr-ouvert"); }, true);
  document.addEventListener("input", e => { if (!e.target.classList || !e.target.classList.contains("pr-cherche")) return;
    const q = plat(e.target.value), l = P(); e.target.nextElementSibling.querySelectorAll(".pr-ca[data-pr]").forEach(b => b.classList.toggle("cache-r", !!q && !plat(l[+b.dataset.pr]?.nom).includes(q))); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("pr-cherche")) { e.preventDefault(); e.target.blur(); } });

  /* ===================== 1 · NOUVEAU RENDEZ-VOUS ===================== */
  let NS = null;   /* { base: {i:1}, plus: {i:n}, ordre: [i…], der: [[i,n]…] } */
  const estDep = i => LP.estDepose(P()[i]);
  const choisis = () => { const l = []; for (const i in NS.base) if (!estDep(+i)) l.push([+i, 1]); for (const i in NS.base) if (estDep(+i)) l.push([+i, 1]); NS.ordre.forEach(i => l.push([i, NS.plus[i]])); return l; };
  function totalDe(items) {
    const l = P(); if (!items.length) return null;
    const ps = items.map(([i, n]) => [l[i], n]);
    return { id: (ps.find(([p]) => !LP.estPlus(p)) || ps[0])[0].id, nom: ps.map(([p, n]) => p.nom + (n > 1 ? " ×" + n : "")).join(" + "),
      duree: ps.reduce((s, [p, n]) => s + dureeDe(p, n), 0) || 60,
      prix: ps.every(([p]) => p.prix == null) ? null : ps.reduce((s, [p, n]) => s + (+p.prix || 0) * n, 0) };
  }
  const aPose = () => Object.keys(NS.base).some(i => !estDep(+i)) || !P().some(p => !LP.estPlus(p));
  function majNouveau(fc, auto) {
    const z = fc.querySelector(".pr-z"); if (!z || !NS) return;
    const ap = z.querySelector(".pr-ap"), avant = ap && ap.classList.contains("vu");
    if (!aPose()) { NS.plus = {}; NS.ordre = []; }
    majCases(z, Object.assign({}, NS.base, NS.plus));
    if (ap) ap.classList.toggle("vu", aPose());
    const t = totalDe(choisis()); N.presta = t;
    const tot = fc.querySelector(".pr-tot"), b0 = tot.querySelector("b")?.textContent;
    tot.innerHTML = t ? `<span>${esc(duree(t.duree))} · ${esc(t.nom)}</span><b>${esc(t.prix == null ? "sur devis" : montant(t.prix))}</b>` : "";
    const b = tot.querySelector("b"); if (b && b0 && b0 !== b.textContent) saute(b);
    const de = fc.querySelector(".pr-der"); if (de) de.classList.toggle("fait", !!NS.der && JSON.stringify(NS.der) === JSON.stringify(choisis()));
    if (typeof nFin === "function") nFin();
    /* la pose choisie : on descend un peu pour montrer « Et avec ça ? » */
    /* 24/11 (Marie : « je dois appuyer 2 fois sur Enregistrer ») : sur iPhone, toucher pendant que la feuille défile ne fait qu'arrêter le défilement.
       Si elle touche avant, on ne descend plus ; pendant la descente, « Enregistrer » marche du premier coup (voir plus bas). */
    /* 25/11 : plus de descente automatique : « Et avec ça ? » tient sur une ligne, juste sous les prestations */
  }
  function poseNouveau() {
    const fc = E.querySelector(".feuille .fc"), chips = fc && fc.querySelector(".chips.n-glisse"); if (!chips) return;
    const l = P(); NS = { base: {}, plus: {}, ordre: [], der: null };
    const lab = chips.previousElementSibling, ok = fc.querySelector('[data-a="nouveau-ok"]');
    if (!l.length) return;
    const B = l.map((p, i) => i).filter(i => !LP.estPlus(l[i])), poses = B.filter(i => !estDep(i)), deps = B.filter(i => estDep(i));
    const z = document.createElement("div"); z.className = "pr-z";
    z.innerHTML = `<button type="button" class="pr-der" hidden><i aria-hidden="true">↺</i><span><b>Comme la dernière fois</b><small></small></span></button>`
      + (B.length ? `<div class="pr-lab"><b>Quelle prestation ?</b><span>${deps.length && poses.length ? "une pose et/ou une dépose" : "touche-la"}</span></div>
      <div class="pr-cases">${poses.concat(deps).map(i => `<button type="button" class="pr-ca sans" data-pr="${i}" data-np="${i}"><span><b>${esc(l[i].nom)}</b><small class="px"></small></span></button>`).join("")}</div>` : "")
      + `<div class="pr-ap${B.length ? "" : " vu"}"><div>${blocPlus("Et avec ça ?", "facultatif", "pr-plus-n").replace('class="pr-lab"', 'class="pr-lab" style="margin-top:20px"')}</div></div>`
      /* 25/11 (Marie) : une note pour CE rendez-vous, sous « Et avec ça ? » (la même que « Modifier › Note », visible dans la fiche du RDV) */
      /* 02/12 (Marie : « la note doit être plus en bas, pas forcément visible directement ») : un petit lien « + Ajouter une note » */
      + `<button type="button" class="pr-note-b" data-prnote>+ Ajouter une note</button><div class="pr-note-z" hidden><div class="pr-lab" style="margin-top:16px"><b>Une note</b><span>facultatif</span></div><textarea class="msg" id="n-note" rows="2" style="font-size:16px;height:64px;width:100%;box-sizing:border-box" placeholder="Par exemple : veut du rouge, ongle cassé à refaire"></textarea></div>`;
    if (lab && lab.classList.contains("lab2")) lab.remove();
    chips.replaceWith(z);
    if (ok) { const bas = document.createElement("div"); bas.className = "pr-bas"; bas.innerHTML = '<div class="pr-tot" aria-live="polite"></div>'; ok.replaceWith(bas); bas.appendChild(ok); }
    majNouveau(fc); pourCliente();
  }
  addEventListener("click", e => { const b = e.target.closest && e.target.closest("#E [data-prnote]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const z = b.nextElementSibling; b.remove(); if (!z) return; z.hidden = false; const t = z.querySelector("textarea"); if (t) t.focus(); }, true);
  /* « Comme la dernière fois » : ce qu'elle a pris la fois d'avant, en un geste */
  let tourD = 0;
  async function pourCliente() {
    const fc = E.querySelector(".feuille .fc"), de = fc && fc.querySelector(".pr-der"), i = E.querySelector("#n-cli"); if (!de || !i) return;
    const q = i.value.trim().toLowerCase(), cli = q && S.clientes.find(x => nomCli(x).toLowerCase() === q), n = ++tourD;
    if (!cli) { NS.der = null; de.hidden = true; return; }
    let l = (S.tous || []).concat(S.rdv || []).filter(r => r.cliente_id === cli.id);
    if (!(S.tous || []).length || (S.tous || []).length >= 1000) { try { const { data } = await sb.from("rendez_vous").select("id,titre,debut,statut,prix").eq("cliente_id", cli.id).lt("debut", new Date().toISOString()).order("debut", { ascending: false }).limit(5); if (data) l = l.concat(data); } catch (e) {} }
    if (n !== tourD || !de.isConnected) return;
    const maint = new Date().toISOString(), r = l.filter(x => x.debut < maint && x.statut !== "annule" && x.statut !== "absente").sort((a, b) => b.debut.localeCompare(a.debut))[0];
    const P0 = P(), idx = new Map(P0.map((p, k) => [p.nom, k])), items = [];
    if (r) LP.morceaux(r.titre).forEach(m => { const k = idx.get(m.nom); if (k != null && !items.some(x => x[0] === k)) items.push([k, m.n]); });
    /* même ordre que choisis() : la pose, la dépose, puis les petits plus */
    const rang = ([k]) => LP.estPlus(P0[k]) ? 2 : estDep(k) ? 1 : 0; items.sort((a, b) => rang(a) - rang(b));
    if (!items.length) { NS.der = null; de.hidden = true; return; }
    NS.der = items; const t = totalDe(items);
    de.querySelector("small").textContent = items.map(([k, m]) => P0[k].nom + (m > 1 ? " ×" + m : "")).map((s, k) => k ? s.charAt(0).toLowerCase() + s.slice(1) : s).join(" + ") + (t.prix == null ? "" : " · " + montant(t.prix));
    de.hidden = false; majNouveau(fc);
  }
  ["input", "change"].forEach(t => document.addEventListener(t, e => { if (e.target.id === "n-cli") pourCliente(); }));
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#n-sug")) setTimeout(pourCliente, 0); });

  /* 24/11 : la descente automatique vers « Et avec ça ? ». Un doigt posé l'annule ; un toucher sur un bouton pendant la descente compte quand même. */
  const DEF = { t: 0, fin: 0 };
  /* 24/11 nuit : un toucher sur « Enregistrer » compte TOUJOURS du premier coup, même si la feuille défile ou si le bouton change sous le doigt :
     on retient le bouton touché ; au lever du doigt (sans avoir glissé), on l'appuie nous-mêmes et on empêche le clic de l'iPhone (pas de double). */
  const OKS = '.feuille .fc [data-a="nouveau-ok"], .feuille .fc [data-cs-ok="presta"]';
  let TB = null;
  addEventListener("touchstart", e => { if (e.target.closest && e.target.closest(".feuille")) clearTimeout(DEF.t);
    const b = e.touches.length === 1 && e.target.closest && e.target.closest(OKS); TB = b ? { b, x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() } : null; }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (TB && Math.hypot(e.touches[0].clientX - TB.x, e.touches[0].clientY - TB.y) > 10) TB = null; }, { capture: true, passive: true });
  addEventListener("touchend", e => {
    const t = TB; TB = null; if (!t || e.changedTouches.length !== 1 || Date.now() - t.t > 900) return;
    const b = t.b; if (!b.isConnected || b.disabled) return;
    const p = e.changedTouches[0], r = b.getBoundingClientRect(); if (p.clientX < r.left - 6 || p.clientX > r.right + 6 || p.clientY < r.top - 6 || p.clientY > r.bottom + 6) return;
    DEF.fin = 0; e.preventDefault(); b.click();
  }, { capture: true, passive: false });
  addEventListener("scrollend", e => { if (e.target.classList && e.target.classList.contains("feuille")) DEF.fin = 0; }, true);

  /* 25/11 : « Tu veux ajouter ce rendez-vous quand même ? » quand l'heure tombe sur un créneau bloqué ou déjà pris (app2.js, nouveau-ok) */
  { const st2 = document.createElement("style"); st2.textContent = `#E .nc-conf{margin:0 0 10px;padding:12px 14px;border-radius:16px;background:var(--v-h2,#F7E9EC);text-align:left;animation:pr-ap .2s ease both}
#E .nc-conf b{display:block;font-weight:500;font-size:14.5px;color:var(--v-acc,#9A5B62)}#E .nc-conf small{display:block;margin-top:2px;font-size:12.5px;color:var(--v-doux,#776D64);line-height:1.35;overflow-wrap:anywhere}
#E .nc-conf div{display:flex;gap:8px;margin-top:10px}#E .nc-conf button{flex:1;height:42px;border-radius:99px;border:1px solid rgba(30,28,27,.14);background:#fff;color:inherit;font:inherit;font-size:14px;cursor:pointer}
#E .nc-conf button.oui{background:var(--v-acc,#B5475E);color:#fff;border-color:transparent}`; document.head.appendChild(st2); }
  const hmC = d => `${d.getHours()}h${String(d.getMinutes()).padStart(2, "0")}`.replace("h00", "h");
  window.__demandeCreneau = (gene, deb, fin) => {
    const fc = E.querySelector(".feuille .fc"), ok = fc && fc.querySelector('[data-a="nouveau-ok"]'); if (!ok) return dit("Ce créneau est déjà pris");
    fc.querySelector(".nc-conf")?.remove();
    const cli = gene.filter(r => r.cliente_id), qui = r => (r.clientes && (r.clientes.prenom || nomCli(r.clientes))) || (S.clientes.find(c => c.id === r.cliente_id) || {}).prenom || "une cliente";
    const quoi = cli.length ? `Il y a déjà ${esc(qui(cli[0]))} (${hmC(new Date(cli[0].debut))} – ${hmC(new Date(cli[0].fin))})` : `Ce moment est bloqué${gene[0].titre && !/^🔒/.test(gene[0].titre) ? " (« " + esc(gene[0].titre) + " »)" : ""}`;
    (ok.closest(".pr-bas") || ok).insertAdjacentHTML("beforebegin", `<div class="nc-conf" role="alert"><b>Tu veux ajouter ce rendez-vous quand même ?</b><small>${quoi}. ${hmC(deb)} – ${hmC(fin)}</small><div><button type="button" class="oui" data-ncf="oui">Oui, l’ajouter</button><button type="button" data-ncf="non">Non</button></div></div>`);
    const z = fc.querySelector(".nc-conf"); if (z && z.scrollIntoView) z.scrollIntoView({ block: "nearest" });
  };
  addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-ncf]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const fc = b.closest(".fc"), z = b.closest(".nc-conf"); if (z) z.remove();
    if (b.dataset.ncf === "oui") { const ok = fc && fc.querySelector('[data-a="nouveau-ok"]'); if (ok) { window.__forceCreneau = true; ok.click(); } }
  }, true);
  /* l'heure change : la question ne vaut plus */
  document.addEventListener("input", e => { if (e.target.id === "n-h") { E.querySelector(".fc .nc-conf")?.remove(); window.__forceCreneau = false; } });

  /* les gestes ; sur window, avant app2.js (qui ne garderait qu'une prestation) et rdv.js */
  addEventListener("click", e => {
    const t = e.target; if (!t.closest || !NS) return; const fc = t.closest(".feuille .fc"), z = fc && t.closest(".pr-z"); if (!z) return;
    const de = t.closest(".pr-der");
    if (de) { e.stopPropagation(); NS.base = {}; NS.plus = {}; NS.ordre = []; NS.der.forEach(([i, n]) => { if (LP.estPlus(P()[i])) { NS.plus[i] = n; NS.ordre.push(i); } else NS.base[i] = 1; }); return majNouveau(fc, true); }
    const c = t.closest(".pr-ca[data-pr]"); if (!c) return; e.stopPropagation(); e.preventDefault();
    const i = +c.dataset.pr, p = P()[i]; if (!p) return;
    if (LP.estPlus(p)) { touchePlus(t, NS.plus, NS.ordre); return majNouveau(fc); }
    /* une pose et/ou une dépose : une seule de chaque */
    const dep = estDep(i), deja = i in NS.base;
    Object.keys(NS.base).forEach(k => { if (estDep(+k) === dep) delete NS.base[k]; });
    if (!deja) NS.base[i] = 1;
    majNouveau(fc, true);
  }, true);

  /* on remplace la ligne de pastilles de feuilleNouveau (app2.js) */
  const fn0 = window.feuilleNouveau;
  if (typeof fn0 === "function") window.feuilleNouveau = feuilleNouveau = function (m) { const r = fn0.apply(this, arguments); try { poseNouveau(); } catch (x) { console.error(x); } return r; };

  /* ===================== 2 · FIN DU RENDEZ-VOUS : « Elle a pris autre chose ? » ===================== */
  let FX = null;   /* { r, plus: {i:n}, ordre: [] } */
  const baseDe = r => { if (!r._d109) r._d109 = { prix: r.prix, titre: r.titre }; return r._d109; };
  function extras() { const l = P(); return FX.ordre.map(i => [l[i], FX.plus[i]]).filter(([p]) => p); }
  const sommeExtras = () => { const x = extras(); return x.every(([p]) => prixDe(p.prix) == null) ? (x.length ? null : 0) : x.reduce((s, [p, n]) => s + (+p.prix || 0) * n, 0); };
  const titreAvec = r => { const b = baseDe(r), x = extras(), M = LP.morceaux(b.titre || titreRdv(r));
    /* 22/12 : déjà dans le rendez-vous (« Strass ×2 ») et encore choisie : on additionne, le nom ne s'écrit pas deux fois */
    if (x.some(([p]) => M.some(m => m.nom === p.nom))) return M.map(m => { const e = x.find(([p]) => p.nom === m.nom); return [m.nom, m.n + (e ? e[1] : 0)]; })
      .concat(x.filter(([p]) => !M.some(m => m.nom === p.nom)).map(([p, n]) => [p.nom, n])).map(([nom, n]) => nom + (n > 1 ? " ×" + n : "")).join(" + ");
    return [b.titre || titreRdv(r)].concat(x.map(([p, n]) => p.nom + (n > 1 ? " ×" + n : ""))).filter(Boolean).join(" + "); };
  const acompteDe = r => r.acompte_paye ? +r.acompte || 0 : 0;
  function majFin() {
    const fc = E.querySelector(".feuille .fc"); if (!FX || !fc || !fc.querySelector(".fr-box")) return;
    const box = fc.querySelector(".fr-box");
    /* 22/12 : une option déjà dans le rendez-vous n'est plus proposée (sauf « par ongle ») ; pour l'enlever : toucher la prestation */
    { const l = P(), noms = LP.morceaux(baseDe(FX.r).titre || titreRdv(FX.r)).map(m => m.nom);
      box.querySelectorAll(".fr-op[data-pr]").forEach(o => { const i = +o.dataset.pr, p = l[i], la = !!p && !LP.parOngle(p) && noms.includes(p.nom); o.classList.toggle("fr-deja", la);
        if (la && i in FX.plus) { delete FX.plus[i]; FX.ordre = FX.ordre.filter(k => k !== i); } });
      const ops = box.querySelector(".fr-ops"); if (ops) ops.classList.toggle("vide", !ops.querySelector(".fr-op:not(.fr-deja)")); }
    majCases(box, FX.plus); box.classList.toggle("a-valider", FX.ordre.length > 0);
    const r = FX.r, b = baseDe(r), p0 = prixDe(b.prix), x = extras(), sx = sommeExtras(), ac = acompteDe(r), connu = p0 != null && sx != null && !prixBouge(Object.assign({}, r, { prix: b.prix, titre: b.titre }));
    /* les petits plus choisis restent écrits sous la pose (nom, prix ; 22/12 : plus d'emoji) ; les toucher rouvre la liste */
    box.querySelectorAll(".fr-ex").forEach(e => e.remove());
    box.querySelector(".fr-ligne>.fr-rond").insertAdjacentHTML("beforebegin", x.map(([p, n]) => { const px = prixDe(p.prix);
      return `<button type="button" class="fr-ex"><span>${esc(nomLigne(p) + (n > 1 ? " ×" + n : ""))}</span><em>${px == null ? "sur devis" : esc(montant(px * n))}</em></button>`; }).join(""));
    const total = connu ? p0 + sx : null, reste = total == null ? null : Math.max(0, total - ac);
    fc.querySelector(".fr-lignes").innerHTML = `<div class="fr-l"><span>Prévu · ${esc(b.titre || titreRdv(r) || "Rendez-vous")}</span><b>${p0 == null ? "" : esc(montant(p0))}</b></div>`
      + (x.length ? `<div class="fr-l plus"><span>+ ${esc(x.map(([p, n]) => p.nom + (n > 1 ? " ×" + n : "")).join(", "))}</span><b>${sx == null ? "" : esc(montant(sx))}</b></div>` : "")
      + (ac ? `<div class="fr-l"><span>Acompte déjà payé</span><b>− ${esc(montant(ac))}</b></div>` : "")
      + (reste != null && (x.length || ac) ? `<div class="fr-l tot"><span>Reste à payer</span><b>${esc(montant(reste))}</b></div>` : "");
    const en = fc.querySelector('.fr-bas [data-a="encaisser"]');
    if (en) { const mot = "Encaisser" + (reste == null ? "" : " · " + montant(reste)); if (en.textContent !== mot) { const av = en.textContent; en.textContent = mot; if (av) saute(en); } }
  }
  function poseFin(id) {
    FX = null; const fc = E.querySelector(".feuille .fc"); if (!fc) return;
    const r = S.rdv.find(x => x.id === id) || (S.cloche || []).find(x => x.id === id); if (!r || !r.cliente_id) return;
    const en = fc.querySelector('[data-a="encaisser"][data-id]'), fini = fc.querySelector('[data-a="statut"][data-s="fini"]'); if (!fini && !en) return;
    /* 16/12 (Marie : « oui, fais-le aussi ») : un rendez-vous marqué « C'est fini » mais pas encore encaissé (« Encaisser » est là) garde
       sa prestation (la toucher pour la changer) et « Ajouter autre chose ». Encaissé : son ticket est fait, on n'y touche plus. */
    if (!(r.statut === "prevu" || (r.statut === "fini" && en))) return;
    /* D120 : tous les petits plus, les plus pris d'abord ; 22/12 : les 4 premiers, puis « Voir les X autres » */
    const l = P(), u = usages(), I = l.map((p, i) => i).filter(i => LP.estPlus(l[i])).sort((a, c) => u[c] - u[a] || a - c); if (!I.length) return;
    FX = { r, plus: {}, ordre: [] }; const vues = I.length > 5 ? 4 : I.length, b = baseDe(r), p0 = prixDe(b.prix);
    const z = document.createElement("div"); z.className = "fr-box";
    z.innerHTML = `<div class="fr-ligne"><b>${esc(b.titre || titreRdv(r) || "Rendez-vous")}</b><span class="fr-px">${p0 == null ? "" : esc(montant(p0))}</span><button type="button" class="fr-rond" aria-expanded="false" aria-label="Autre chose en plus ?"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Ajouter</button><button type="button" class="fr-ok" aria-label="Ajouter au rendez-vous"><span>OK</span></button></div>`
      + `<div class="fr-tir"><div><div class="fr-ops" id="pr-plus-f">${I.map((i, k) => ligneOpt(l[i], i, k >= vues)).join("")}${I.length > vues ? `<button type="button" class="fr-voir">Voir les ${I.length - vues} autres</button>` : ""}<p class="fr-rien">Toutes tes options sont déjà dans ce rendez-vous.</p></div></div></div>`;
    (en || fini).before(z);   /* puis remontée sous « Modifier / Déplacer », au-dessus de la fidélité (maquette D, voir plus bas) */
    const bas = document.createElement("div"); bas.className = "fr-bas"; bas.innerHTML = '<div class="fr-lignes" aria-live="polite"></div><div class="fr-btns"></div>';
    fc.appendChild(bas);
    const btns = bas.querySelector(".fr-btns");
    if (fini) { fini.classList.add("clair"); fini.style.marginTop = ""; btns.appendChild(fini); }
    if (en) { en.style.marginTop = ""; btns.appendChild(en); }
    majFin();
  }
  const fr0 = window.feuilleRdv;
  if (typeof fr0 === "function") window.feuilleRdv = feuilleRdv = function (id) {
    /* elle avait ouvert « Encaisser » puis fermé sans encaisser : le rendez-vous redevient comme prévu */
    const r0 = S.rdv.find(x => x.id === id); if (r0 && r0._neuf && r0._d109) { r0.titre = r0._d109.titre; r0.prix = r0._d109.prix; delete r0._neuf; }
    const v = fr0.apply(this, arguments); try { poseFin(id); } catch (x) { console.error(x); } return v; };
  /* le petit texte de fidélité (suite.js le met au-dessus de « C'est fini ») reste dans la page, pas dans la barre du bas */
  new MutationObserver(() => { const n = E.querySelector(".fr-bas .rv-fid-n"), b = n && E.querySelector(".fr-bas"); if (b) b.before(n);
    /* 02/12 (Marie : « Pas venue et Annuler le rdv doivent être sous "C'est fini" ») : la petite ligne passe dans la barre du bas, sous les boutons */
    { const bas = E.querySelector(".fc .fr-bas"), bt = bas && bas.querySelector(".fr-btns"), pt = bt && E.querySelector(".fc > .petits");
      if (pt && bt.nextElementSibling !== pt) bt.after(pt); }
    /* D120 : la carte de la pose vient sous « Modifier / Déplacer » (rdv.js les pose juste après) et au-dessus de la fidélité */
    const c = E.querySelector(".fc .fr-box"); if (!c) return; const f = E.querySelector(".fc .rv-fid"), d = E.querySelector(".fc .rv-duo");
    if (f && f.previousElementSibling !== c) f.before(c); else if (!f && d && d.nextElementSibling !== c) d.after(c); }).observe(E, { childList: true, subtree: true });

  /* toucher un petit plus ; « Encaisser » et « C'est fini » emportent les petits plus (sur window : avant app2.js, rdv.js et suite.js) */
  /* 02/12 (Marie : « quand je clique sur la prestation, je veux pouvoir modifier directement au lieu de cliquer sur Modifier ») :
     toucher la ligne de la prestation (ou l'heure · prestation · prix sous le nom) ouvre « Modifier le rendez-vous » */
  /* 16/12 (Marie : « si je clique directement sur semi-renforcé, faut que dessus je puisse le changer… quand je fais Modifier, je dois supprimer
     pour choisir la prestation, puis en choisir une autre ») : toucher la ligne de la prestation déplie, juste dessous, la liste des prestations
     (celle prise est cochée). En toucher une autre la REMPLACE, enregistré tout de suite : nom, prix, heure de fin et « Encaisser » suivent.
     · une pose remplace la pose, une dépose remplace la dépose ; les petits plus du rendez-vous restent ;
     · le prix et la durée gardent ce qu'elle avait ajouté à la main (on enlève l'ancienne prestation, on ajoute la nouvelle) ;
     · l'heure de fin ne bouge pas si le rendez-vous a déjà commencé, ni si la nouvelle durée déborde sur la cliente suivante (c'est dit) ;
     · « Modifier » garde tout le reste (heure, prix à la main, note, cliente). La ligne sous le nom ouvre toujours « Modifier ». */
  const sansPlus = () => P().map((p, i) => [p, i]).filter(([p]) => !LP.estPlus(p));
  const itemsDe = titre => { const l = P(); return LP.morceaux(titre).map(m => [l.findIndex(p => p.nom === m.nom), m.n]); };
  const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function listeChange(box) {
    const r = FX && FX.r; if (!r) return "";
    /* 22/12 (Marie : « il n'y a que pose américaine quand je clique dessus ») : les options aussi. En haut, ce qui est dans le rendez-vous (coché) ;
       puis les autres prestations (en toucher une remplace) ; puis les options (en toucher une l'ajoute ou l'enlève, la liste reste ouverte) */
    const it = itemsDe(baseDe(r).titre || titreRdv(r)), pris = it.map(([i]) => i), nb = i => (it.find(([k]) => k === i) || [0, 1])[1], u = usages(),
      l = sansPlus(), O = P().map((p, i) => [p, i]).filter(([p]) => LP.estPlus(p)).sort((a, b) => u[b[1]] - u[a[1]] || a[1] - b[1]);
    const ligne = ([p, i]) => { const on = pris.includes(i), px = prixDe(p.prix);
      const opt = LP.estPlus(p), n = on ? nb(i) : 1;
      return `<button type="button" class="fr-cr${on ? " on" : ""}" data-frc="${i}"${opt ? ` data-opt="1"` : ""} aria-pressed="${on}"><span><b>${esc(p.nom + (n > 1 ? " ×" + n : ""))}</b><small>${esc(duree(opt ? dureeDe(p, n) : +p.duree || 60))}</small></span><em>${px == null ? "sur devis" : (LP.type && LP.type(p) === "des" ? "dès " : "") + esc(montant(px * n))}</em><i>${on ? CHEV : ""}</i></button>`; };
    const g = (t, L) => L.length ? `<div class="fr-cg">${t}</div>` + L.map(ligne).join("") : "", oui = ([, i]) => pris.includes(i), non = x => !oui(x);
    return (l.length + O.length > 8 ? `<input class="fr-cherche" type="search" placeholder="Chercher une prestation" autocomplete="off" enterkeyhint="search">` : "")
      + (O.length ? g("Dans ce rendez-vous", l.filter(oui).concat(O.filter(oui))) + g(l.some(oui) ? "Changer la prestation" : "Prestations", l.filter(non)) + g("Options", O.filter(non)) : l.map(ligne).join(""));
  }
  function ouvreChange(ligne) {
    const box = ligne.closest(".fr-box"); if (!box || !FX) return false;
    if (P().length < 2) return false;   /* une seule prestation au salon : rien à proposer, on garde « Modifier » */
    let z = ligne.querySelector(":scope>.fr-ch");
    if (!z) { z = document.createElement("div"); z.className = "fr-ch"; z.innerHTML = '<div><div class="fr-ch-in"></div></div>'; ligne.append(z); }
    const o = !ligne.classList.contains("fr-ch-ouvert");
    if (o) { z.querySelector(".fr-ch-in").innerHTML = listeChange(box);
      if (box.classList.contains("ouvert")) { const rd = box.querySelector(".fr-rond"); if (rd) rd.click(); } }   /* « Ajouter autre chose » se referme */
    void z.offsetHeight; ligne.classList.toggle("fr-ch-ouvert", o); ligne.setAttribute("aria-expanded", o);
    /* la liste passe sous le bas de l'écran : on la fait remonter doucement */
    if (o) setTimeout(() => { if (!ligne.classList.contains("fr-ch-ouvert")) return; const f = ligne.closest(".feuille"); if (!f) return;
      const zb = z.getBoundingClientRect(), fb = f.getBoundingClientRect(), trop = zb.bottom - fb.bottom + 16;
      if (trop > 0) f.scrollBy({ top: Math.min(trop, zb.top - fb.top - 80), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }, 330);
    return true;
  }
  const fermeChange = ligne => { if (ligne) { ligne.classList.remove("fr-ch-ouvert"); ligne.setAttribute("aria-expanded", "false"); } };
  let enCours = false;
  /* 22/12 : cocher ou décocher une option (enregistré tout de suite). Le prix et la durée suivent, en gardant ce qu'elle avait mis à la main ;
     les autres noms du rendez-vous, même inconnus, ne bougent pas. Plusieurs touchers de suite partent l'un après l'autre. */
  let FILE = Promise.resolve(), NO = 0, SUR = null;
  function changeOption(i, bouton) {
    const r = FX && FX.r, p = P()[i]; if (!r || !p || enCours) return;
    const fc = E.querySelector(".feuille .fc"), ligne = fc && fc.querySelector(".fr-box .fr-ligne"); if (!ligne) return;
    const b = baseDe(r), M = LP.morceaux(b.titre || titreRdv(r)), ici = M.filter(m => m.nom === p.nom), ote = ici.length > 0;
    const reste = M.filter(m => m.nom !== p.nom); if (ote && !reste.length) return dit("C’est tout ce qu’il y a dans ce rendez-vous");
    const L = ote ? reste : M.concat([{ nom: p.nom, n: 1 }]), nom = L.map(m => m.nom + (m.n > 1 ? " ×" + m.n : "")).join(" + ");
    const nb = ote ? ici.reduce((s, m) => s + m.n, 0) : 1, sens = ote ? -1 : 1, pu = prixDe(p.prix), p0 = prixDe(b.prix);
    const prix = p0 == null || pu == null ? p0 : Math.max(0, Math.round((p0 + sens * pu * nb) * 100) / 100);
    const deb = new Date(r.debut), d0 = Math.max(15, Math.round((new Date(r.fin) - deb) / 60000) || 60), mn = dureeDe(p, nb);
    const cli = S.clientes.find(c => c.id === r.cliente_id), tps = window.plusCliente ? plusCliente(cli) : 0;
    /* enlevée : jamais plus court que ce qui reste (son temps n'avait peut-être pas pu être ajouté), jamais plus long qu'avant */
    const besoin = L.reduce((s, m) => { const q = P().find(x => x.nom === m.nom); return s + (q ? dureeDe(q, m.n) : 0); }, 0) + tps;
    const dn = ote ? Math.min(d0, Math.max(15, d0 - mn, besoin)) : d0 + mn;
    let fin = r.fin, mot = "";
    if (dn !== d0 && deb > new Date()) { const f = new Date(+deb + dn * 60000);
      if (!ote && S.rdv.some(x => x.id !== r.id && x.statut !== "annule" && new Date(x.debut) < f && new Date(x.fin) > deb)) mot = " · l’heure de fin reste " + hDit(new Date(r.fin));
      else { fin = f.toISOString(); mot = " · tu finis à " + hDit(f); } }
    const pose = (v, avecBouton) => { [r, S.rdv.find(x => x.id === r.id)].forEach(x => { if (!x) return; Object.assign(x, v, { prestations: Object.assign({}, x.prestations, { nom: v.titre }) }); x._d109 = { prix: v.prix, titre: v.titre }; });
      if (ligne.isConnected) { const t = ligne.querySelector(":scope>b"), x = ligne.querySelector(":scope>.fr-px"), noms = LP.morceaux(v.titre).map(m => m.nom);
        if (t) t.textContent = v.titre; if (x) { x.textContent = prixDe(v.prix) == null ? "" : montant(prixDe(v.prix)); if (avecBouton) saute(x); }
        ligne.querySelectorAll(".fr-cr[data-opt]").forEach(c => { const q = P()[+c.dataset.frc], on = !!q && noms.includes(q.nom); if (c.classList.contains("on") === on) return;
          c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); c.querySelector("i").innerHTML = on ? CHEV : "";
          if (!on) { c.querySelector("b").textContent = q.nom; c.querySelector("small").textContent = duree(dureeDe(q, 1)); if (prixDe(q.prix) != null) c.querySelector("em").textContent = (LP.type && LP.type(q) === "des" ? "dès " : "") + montant(prixDe(q.prix)); } });
        majFin(); }
      try { rendu(); } catch (z) { console.warn(z); } };
    const v = { titre: nom, prix, fin }, no = ++NO;
    if (!SUR || SUR.id !== r.id) SUR = { id: r.id, v: { titre: b.titre || titreRdv(r), prix: b.prix, fin: r.fin } };
    const sur = SUR; pose(v, true);
    FILE = FILE.then(async () => { let error; try { ({ error } = await sb.from("rendez_vous").update(v).eq("id", r.id)); } catch (x) { error = x; }
      if (!error) sur.v = v;
      if (no !== NO) return;   /* un autre toucher suit : c'est lui qui conclut */
      SUR = null;
      if (error) { pose(sur.v); return dit("Oups, ça n’a pas marché. Réessaie."); }
      dit((ote ? "Enlevé ✓" : "Ajouté ✓") + mot);
      if (typeof relitDerriere === "function") relitDerriere(); });
  }
  async function change(i, bouton) {
    const r = FX && FX.r, l = P(), np = l[i]; if (!r || !np || enCours) return;
    const fc = E.querySelector(".feuille .fc"), ligne = fc && fc.querySelector(".fr-box .fr-ligne"); if (!ligne) return;
    const b = baseDe(r), avant = itemsDe(b.titre || titreRdv(r)), dep = estDep(i);
    /* ce qu'on remplace : la pose (ou la dépose) ; et un nom qui n'est plus dans ses prestations (renommée depuis, « Remplissage » tout court…) :
       sinon la nouvelle s'AJOUTERAIT à côté de l'ancienne (« Remplissage + Semi-permanent mains », 75 €) */
    const vieux = avant.filter(([k]) => k < 0 || (!LP.estPlus(l[k]) && estDep(k) === dep)), inconnu = vieux.some(([k]) => k < 0);
    if (vieux.length === 1 && vieux[0][0] === i) { fermeChange(ligne); return; }   /* elle retouche la même : on referme */
    const garde = avant.filter(x => !vieux.includes(x)), poses = garde.filter(([k]) => !LP.estPlus(l[k]));
    const items = (dep ? poses.concat([[i, 1]]) : [[i, 1]].concat(poses)).concat(garde.filter(x => !poses.includes(x)));
    const nom = items.map(([k, n]) => l[k].nom + (n > 1 ? " ×" + n : "")).join(" + ");
    /* le prix : l'ancien, moins l'ancienne prestation, plus la nouvelle (garde une remise ou un supplément) ;
       si l'ancienne n'est plus connue, ou sans prix : la somme de ce qui reste */
    const pv = vieux.map(([k]) => k < 0 ? null : prixDe(l[k].prix)), p0 = prixDe(b.prix), pn = prixDe(np.prix);
    let prix; if (p0 != null && pn != null && pv.every(v => v != null)) prix = Math.max(0, Math.round((p0 - pv.reduce((s, v) => s + v, 0) + pn) * 100) / 100);
    else { const ps = items.map(([k, n]) => [l[k], n]); prix = ps.every(([p]) => prixDe(p.prix) == null) ? null : ps.reduce((s, [p, n]) => s + (prixDe(p.prix) || 0) * n, 0) + (+r.frais_deplacement || 0); }   /* 20/12 (D360) : les frais de déplacement restent dans le prix */
    /* la durée : pareil (son temps en plus et les minutes ajoutées à la main restent) ; ancienne inconnue = la somme + son temps en plus */
    const deb = new Date(r.debut), d0 = Math.max(15, Math.round((new Date(r.fin) - deb) / 60000) || 60);
    const cli = S.clientes.find(c => c.id === r.cliente_id), tps = window.plusCliente ? plusCliente(cli) : 0;
    const dn = Math.max(15, inconnu ? items.reduce((s, [k, n]) => s + dureeDe(l[k], n), 0) + tps : d0 - vieux.reduce((s, [k, n]) => s + dureeDe(l[k], n), 0) + dureeDe(np, 1));
    let fin = r.fin, mot = "";
    if (dn !== d0 && deb > new Date()) {
      const f = new Date(+deb + dn * 60000), gene = S.rdv.find(x => x.id !== r.id && x.statut !== "annule" && new Date(x.debut) < f && new Date(x.fin) > deb);
      if (gene) mot = " · l’heure de fin reste " + hDit(new Date(r.fin));   /* la suivante arrive avant : on ne déborde pas sur elle */
      else { fin = f.toISOString(); mot = " · tu finis à " + hDit(f); }
    }
    const p1 = items.find(([k]) => k >= 0 && !LP.estPlus(l[k])), v = { titre: nom, prestation_id: p1 ? l[p1[0]].id : np.id, prix, fin };
    const ancien = { titre: r.titre, prestation_id: r.prestation_id, prix: r.prix, fin: r.fin, prestations: r.prestations, _d109: r._d109 };
    /* tout de suite à l'écran (la coche, puis la liste se referme), le serveur derrière */
    if (bouton) { ligne.querySelectorAll(".fr-cr").forEach(x => { const on = x === bouton; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); x.querySelector("i").innerHTML = on ? CHEV : ""; }); }
    Object.assign(r, v, { prestations: { id: v.prestation_id, nom } }); r._d109 = { prix: v.prix, titre: v.titre };
    const montre = () => { const t = ligne.querySelector(":scope>b"), x = ligne.querySelector(":scope>.fr-px");
      if (t) { t.textContent = nom; t.classList.remove("fr-pop"); void t.offsetWidth; t.classList.add("fr-pop"); }
      if (x) { x.textContent = prix == null ? "" : montant(prix); saute(x); }
      majFin(); try { rendu(); } catch (z) { console.warn(z); } };
    setTimeout(() => { fermeChange(ligne); montre(); }, bouton ? 160 : 0);
    enCours = true; await FILE;   /* une option vient d'être touchée : son enregistrement passe d'abord */
    const { error } = await sb.from("rendez_vous").update(v).eq("id", r.id);
    enCours = false;
    if (error) { Object.assign(r, ancien); setTimeout(() => { if (ligne.isConnected) { const t = ligne.querySelector(":scope>b"), x = ligne.querySelector(":scope>.fr-px"); if (t) t.textContent = ancien.titre || titreRdv(r); if (x) x.textContent = prixDe(ancien.prix) == null ? "" : montant(prixDe(ancien.prix)); majFin(); } rendu(); }, 200);
      return dit("Oups, ça n’a pas marché. Réessaie."); }
    dit("Changé ✓" + mot);
    if (typeof relitDerriere === "function") relitDerriere();
  }
  const hDit = d => d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    const cr = t.closest("#E .fc .fr-box .fr-cr[data-frc]");
    if (cr) { e.stopPropagation(); e.preventDefault(); if (cr.dataset.opt) changeOption(+cr.dataset.frc, cr); else change(+cr.dataset.frc, cr); return; }
    if (t.closest("#E .fc .fr-box .fr-ch")) { e.stopPropagation(); return; }   /* la case « Chercher » */
    const l = t.closest("#E .fc .fr-box .fr-ligne, #E .fc .fiche-t .sous"); if (!l || t.closest(".fr-rond,button,a")) return;
    e.stopPropagation(); e.preventDefault();
    if (l.classList.contains("fr-ligne") && ouvreChange(l)) return;
    const m = E.querySelector('.fc [data-rv="modifier"]'); if (m) m.click(); }, true);
  /* « Ajouter autre chose » s'ouvre : la liste des prestations se referme */
  addEventListener("click", e => { const rd = e.target.closest && e.target.closest("#E .fc .fr-box :is(.fr-rond,.fr-ex)"); if (rd) fermeChange(rd.closest(".fr-box").querySelector(".fr-ligne.fr-ch-ouvert")); }, true);
  document.addEventListener("input", e => { if (!e.target.classList || !e.target.classList.contains("fr-cherche")) return;
    const q = plat(e.target.value).trim(), l = P(); e.target.parentNode.querySelectorAll(".fr-cr[data-frc]").forEach(b => { b.hidden = !!q && !plat(l[+b.dataset.frc]?.nom).includes(q); });
    e.target.parentNode.querySelectorAll(".fr-cg").forEach(t => { let n = t.nextElementSibling, vu = false; while (n && !n.classList.contains("fr-cg")) { vu = vu || !n.hidden; n = n.nextElementSibling; } t.hidden = !vu; }); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.classList && e.target.classList.contains("fr-cherche")) { e.preventDefault(); e.target.blur(); } });
  { const st = document.createElement("style"); st.textContent = `#E .fc .fr-box .fr-ligne b,#E .fc .fiche-t .sous{cursor:pointer}
#E .fc .fr-box .fr-ligne>b{text-decoration:underline;text-decoration-color:rgba(30,28,27,.25);text-decoration-thickness:1px;text-underline-offset:4px}
#E .fr-bas .petits{margin:6px 0 0}
/* 16/12 : la prestation se touche pour la changer : une petite flèche vers le bas après son nom (elle se retourne quand la liste est ouverte) */
#E .fc .fr-box .fr-ligne{flex-wrap:wrap;-webkit-tap-highlight-color:transparent}
#E .fc .fr-box .fr-ligne>b{transition:opacity .12s}
#E .fc .fr-box .fr-ligne>b:active{opacity:.5}
#E .fc .fr-box .fr-ligne>b::after{content:"";display:inline-block;flex:none;width:13px;height:13px;margin:0 0 0 7px;vertical-align:-1px;background:currentColor;opacity:.4;
  -webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/13px no-repeat;
  mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/13px no-repeat;
  transition:transform .3s cubic-bezier(.22,1,.36,1)}
#E .fc .fr-box .fr-ligne.fr-ch-ouvert>b::after{transform:rotate(180deg)}
#E .fc .fr-box .fr-ligne>b.fr-pop{animation:frpop .28s ease-out}
@keyframes frpop{0%{opacity:.2;transform:translateY(5px)}}
#E .fc .fr-box .fr-ch{order:2;flex:1 0 100%;min-width:0;display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.22,1,.36,1)}
#E .fc .fr-box .fr-ligne.fr-ch-ouvert>.fr-ch{grid-template-rows:1fr}
#E .fc .fr-box .fr-ch>div{min-height:0;overflow:hidden}
#E .fc .fr-box .fr-ch-in{padding:0 0 6px;box-shadow:inset 0 1px 0 var(--n9-trait,rgba(30,28,27,.08))}
#E .fc .fr-box .fr-cr{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;margin:0;padding:4px 12px 4px 16px;box-sizing:border-box;border:0;border-radius:0;background:none;color:var(--n9-nuit,#1E1C1B);font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background-color .12s}
#E .fc .fr-box .fr-cr[hidden],#E .fc .fr-box .fr-cg[hidden]{display:none}
#E .fc .fr-box .fr-cg{padding:14px 16px 2px;font:400 13px/1.25 Jost,sans-serif;color:var(--n9-gris,#8A847E);text-align:left}
#E .fc .fr-box .fr-cr:active{background:rgba(31,43,64,.05)}
#E .fc .fr-box .fr-cr>span{flex:1;min-width:0}
#E .fc .fr-box .fr-cr b{display:block;text-decoration:none;font:400 15px/1.25 Jost,sans-serif;overflow-wrap:anywhere}
#E .fc .fr-box .fr-cr small{display:block;margin-top:1px;font-size:12.5px;color:var(--n9-gris,#8A847E)}
#E .fc .fr-box .fr-cr em{flex:none;font-style:normal;font-size:14.5px;color:var(--n9-gris,#8A847E)}
#E .fc .fr-box .fr-cr i{flex:none;width:20px;height:20px;color:var(--n9-bleu,var(--v-acc,#2F4C7A))}
#E .fc .fr-box .fr-cr i svg{width:20px;height:20px;display:block}
#E .fc .fr-box .fr-cr.on b{font-weight:500}
#E .fc .fr-box .fr-cr.on em{color:var(--n9-nuit,#1E1C1B)}
#E .fc .fr-box .fr-cherche{display:block;width:calc(100% - 24px);box-sizing:border-box;margin:8px 12px 4px;height:40px;padding:0 14px;border:0;border-radius:12px;background:rgba(30,28,27,.05);font:inherit;font-size:16px;color:inherit;outline:none}
@media(prefers-reduced-motion:reduce){#E .fc .fr-box .fr-ch,#E .fc .fr-box .fr-ligne>b::after{transition:none}#E .fc .fr-box .fr-ligne>b.fr-pop{animation:none}}`; document.head.appendChild(st); }
  /* 22/12 (Marie : « elle m'a dit je veux rajouter une French… je voulais juste appuyer sur OK ») : les options cochées s'enregistrent dans le
     rendez-vous sans l'encaisser ni le finir. Le prix et l'heure de fin suivent, comme quand on touche la prestation. */
  async function ajouteAuRdv(bouton) {
    const r = FX && FX.r; if (!r || !FX.ordre.length || enCours) return;
    enCours = true; bouton.disabled = true; await FILE;
    const b = baseDe(r), x = extras(), sx = sommeExtras(), p0 = prixDe(b.prix), v = { titre: titreAvec(r), prix: p0 == null ? b.prix : Math.round((p0 + (sx || 0)) * 100) / 100, fin: r.fin };
    const deb = new Date(r.debut), f = new Date(+new Date(r.fin) + x.reduce((s, [p, n]) => s + dureeDe(p, n), 0) * 60000); let mot = "";
    if (deb > new Date()) {
      if (S.rdv.some(y => y.id !== r.id && y.statut !== "annule" && new Date(y.debut) < f && new Date(y.fin) > deb)) mot = " · l’heure de fin reste " + hDit(new Date(r.fin));
      else { v.fin = f.toISOString(); mot = " · tu finis à " + hDit(f); }
    }
    let error; try { ({ error } = await sb.from("rendez_vous").update(v).eq("id", r.id)); } catch (z) { error = z; }
    enCours = false; bouton.disabled = false;
    if (error) return dit("Oups, ça n’a pas marché. Réessaie.");   /* ses choix restent cochés */
    [r, S.rdv.find(y => y.id === r.id)].forEach(y => { if (!y) return; Object.assign(y, v, { prestations: Object.assign({}, y.prestations, { nom: v.titre }) }); y._d109 = { prix: v.prix, titre: v.titre }; delete y._neuf; });
    if (FX && FX.r === r && bouton.isConnected) {
      FX.plus = {}; FX.ordre = [];
      const box = bouton.closest(".fr-box"), t = box.querySelector(".fr-ligne>b"), px = box.querySelector(".fr-ligne>.fr-px"), rd = box.querySelector(".fr-rond");
      box.classList.remove("ouvert"); rd.setAttribute("aria-expanded", "false"); rd.setAttribute("aria-label", "Autre chose en plus ?");
      t.textContent = v.titre; t.classList.remove("fr-pop"); void t.offsetWidth; t.classList.add("fr-pop");
      px.textContent = prixDe(v.prix) == null ? "" : montant(prixDe(v.prix)); saute(px); majFin();
    }
    try { rendu(); } catch (z) { console.warn(z); }
    dit("Ajouté ✓" + mot);
    if (typeof relitDerriere === "function") relitDerriere();
  }
  let rejoue = false;
  addEventListener("click", async e => {
    const t = e.target; if (!t.closest || !FX) return; const fc = t.closest(".feuille .fc"); if (!fc || !fc.querySelector(".fr-box")) return;
    const okb = t.closest(".fr-box .fr-ok"); if (okb) { e.stopPropagation(); e.preventDefault(); ajouteAuRdv(okb); return; }
    const voir = t.closest(".fr-box .fr-voir"); if (voir) { e.stopPropagation(); e.preventDefault(); voir.parentNode.classList.add("tout"); return; }
    const rond = t.closest(".fr-box .fr-rond") || (t.closest(".fr-box .fr-ex") && fc.querySelector(".fr-box .fr-rond"));
    if (rond) { e.stopPropagation(); e.preventDefault(); const box = rond.closest(".fr-box"), o = box.classList.toggle("ouvert");
      rond.setAttribute("aria-expanded", o); rond.setAttribute("aria-label", o ? "Fermer" : "Autre chose en plus ?");
      /* ouvert : on montre la liste entière si elle passe sous les boutons du bas */
      if (o) setTimeout(() => { if (!box.isConnected || !box.classList.contains("ouvert")) return; const f = box.closest(".feuille"), bas = fc.querySelector(".fr-bas"); if (!f || !bas) return;
        const trop = box.getBoundingClientRect().bottom - bas.getBoundingClientRect().top + 12; if (trop > 0) f.scrollBy({ top: Math.min(trop, box.getBoundingClientRect().top - f.getBoundingClientRect().top - 8), behavior: "smooth" }); }, 360);
      return; }
    if (t.closest(".fr-box .fr-op[data-pr]")) { e.stopPropagation(); e.preventDefault(); touchePlus(t, FX.plus, FX.ordre); return majFin(); }
    const r = FX.r, b = baseDe(r);
    if (t.closest('[data-a="encaisser"]')) {   /* la caisse s'ouvre avec le prix et les lignes à jour ; rien n'est écrit tant qu'elle n'encaisse pas */
      if (FX.ordre.length) { const sx = sommeExtras(), p0 = prixDe(b.prix); r.titre = titreAvec(r); r.prix = p0 == null ? b.prix : p0 + (sx || 0); r._neuf = true; }
      else { r.titre = b.titre; r.prix = b.prix; delete r._neuf; }
      return;
    }
    const fini = t.closest('[data-a="statut"][data-s="fini"]');
    if (fini && FX.ordre.length && !rejoue) {
      e.stopImmediatePropagation(); e.stopPropagation(); e.preventDefault(); if (fini.disabled) return; fini.disabled = true;
      const sx = sommeExtras(), p0 = prixDe(b.prix), v = { titre: titreAvec(r), prix: p0 == null ? b.prix : p0 + (sx || 0) };
      const { error } = await sb.from("rendez_vous").update(v).eq("id", r.id);
      fini.disabled = false; if (error) return oups(error);
      Object.assign(r, v); r._d109 = { prix: v.prix, titre: v.titre }; FX.plus = {}; FX.ordre = [];
      rejoue = true; try { fini.click(); } finally { rejoue = false; }
    }
  }, true);

  /* ===================== 3 · LE TICKET : une ligne par prestation et par petit plus ===================== */
  /* → [{ nom, prix (à l'unité), qte }] ; la 1re prestation prend la différence quand le prix final a changé (« à partir de ») */
  window.__lignesTicket = (r, total) => {
    const l = P(), m = LP.morceaux(titreRdv(r)), seul = [{ nom: titreRdv(r) || "Prestation", prix: total, qte: 1 }];
    if (m.length < 2) return seul;
    const L = m.map(x => { const p = l.find(y => y.nom === x.nom); return { nom: x.nom, prix: p ? prixDe(p.prix) : null, qte: x.n }; });
    if (L.slice(1).some(x => x.prix == null)) return seul;
    const reste = Math.round((total - L.slice(1).reduce((s, x) => s + x.prix * x.qte, 0)) * 100) / 100;
    if (reste < 0 || L[0].qte !== 1) return seul;
    L[0].prix = reste; return L;
  };
  /* l'aperçu du ticket dans « Encaisser » montre les mêmes lignes, et suit le prix final */
  const mf0 = window.majFinal;
  function lignesApercu() {
    const pap = E.querySelector(".fc #k-pap"), r = K && K.r; if (!pap || !r) return;
    const f = finalDe(), L = window.__lignesTicket(r, f == null ? 0 : f), l1 = pap.querySelector(".nt-l"); if (!l1) return;
    pap.querySelectorAll(".nt-l.pr-tk").forEach(x => x.remove());
    if (L.length < 2) { l1.style.display = ""; return; }
    l1.style.display = "none";   /* « hidden » ne suffit pas : .nt-l est en display:flex */
    l1.insertAdjacentHTML("beforebegin", L.map(x => `<div class="nt-l pr-tk"><span>${esc(x.nom)} · ${x.qte}</span><b>${esc(ecritEuros(x.prix * x.qte))}</b></div>`).join(""));
  }
  if (typeof mf0 === "function") window.majFinal = majFinal = function () { const v = mf0.apply(this, arguments); try { lignesApercu(); } catch (x) { console.error(x); } return v; };
  const fe0 = window.feuilleEncaisser;
  if (typeof fe0 === "function") window.feuilleEncaisser = feuilleEncaisser = function () { const v = fe0.apply(this, arguments); try { lignesApercu(); } catch (x) { console.error(x); } return v; };
})();

/* 25/11 (Marie, idée A) : la dernière case seule sur sa ligne quand il y en a un nombre impair (on ne compte que les cases visibles) */
(function () {
  const range = () => document.querySelectorAll("#E .pr-z>.pr-cases").forEach(z => {
    const v = [...z.children].filter(b => b.classList.contains("pr-ca") && getComputedStyle(b).display !== "none"), der = v.length % 2 ? v[v.length - 1] : null;
    z.querySelectorAll(".pr-ca").forEach(b => { const on = b === der; if (b.classList.contains("seule") !== on) b.classList.toggle("seule", on); }); });
  let f = 0; new MutationObserver(() => { cancelAnimationFrame(f); f = requestAnimationFrame(range); }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
})();
