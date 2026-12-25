/* ===== 24/12 (Design + Produit) : LA VISITE DE L'APPLI, « LA CAMÉRA » (remplace les carrés bleus posés sur l'appli, D513) =====
   Marie : « le fait qu'il y ait le carré bleu et que derrière on puisse quand même voir, je trouve pas ça ouf », « je pense qu'on peut faire beaucoup mieux », puis « La A, la caméra ».
   Fond uni (le bleu ciel, qui suit la couleur de son appli) : rien à deviner derrière. Son écran recule dans un cadre, le titre au-dessus, « Suivant » en dessous ;
   la caméra va sur le vrai bouton, un doigt le touche, et la page s'ouvre pour de vrai. Toucher la gauche de l'écran = l'étape d'avant, ailleurs = la suite. « Passer » (D504) en haut à droite.
   C'est SA vraie appli, donc rien ne doit changer chez elle : la cloche garde ses réservations « non vues », une fiche « Nouvelle » n'est jamais ouverte,
   son Planning retrouve la vue qu'elle avait (à chaque fois qu'on le quitte), rien n'est jamais allumé ni enregistré.
   Le cadre est posé AU-DESSUS de l'appli (une ombre pleine) : l'appli n'est jamais découpée (avec clip-path, Safari se figeait 2 fois sur 3 à l'essai). Quand ça s'ouvre : visite.js. */
(function () {
  const E = document.getElementById("E"), T = E.parentElement, RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const st = document.createElement("style"); st.textContent = `
html.sc-on,html.sc-on body{overflow:hidden!important}   /* l'écran qui recule ne fait apparaître aucune barre de défilement (Chrome sur ordinateur) */
.sc-haut{position:absolute;inset:0;overflow:hidden;border-radius:inherit;color:var(--v-fonce,#1C2B4B);font-family:Jost,sans-serif;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
html.tour-vrai #E .vue[data-p="acc"]>.sv-acc{position:absolute!important;left:0;right:0;visibility:hidden!important;pointer-events:none}html.tour-vrai #E .sv-acc *{visibility:hidden!important;animation-play-state:paused!important}   /* l'aperçu de son site (site-a-toi.js) se balance et se dessine tout le temps : il attend la fin, la caméra restait bloquée plus d'une seconde (mesuré). Il garde sa taille, il en a besoin pour se dessiner */
html.sc-on:not(.plein) .tel{overflow:clip;overflow-clip-margin:content-box}   /* sur ordinateur : l'écran agrandi ne dépasse pas du faux téléphone */
.sc-haut{z-index:60;touch-action:manipulation}
.sc-tete{position:absolute;left:0;right:0;top:calc(max(env(safe-area-inset-top),var(--sc-enc,18px)) + 4px);height:44px;display:flex;align-items:center;gap:14px;padding:0 10px 0 22px;transition:opacity .25s;z-index:3}
.sc-pts{flex:1;display:flex;gap:5px}.sc-pts i{flex:1;height:4px;border-radius:4px;background:color-mix(in srgb,var(--v-fonce,#1C2B4B) 18%,transparent);overflow:hidden;position:relative}
.sc-pts i::after{content:"";position:absolute;inset:0;border-radius:4px;background:var(--v-fonce,#1C2B4B);transform:scaleX(0);transform-origin:0 50%;transition:transform .4s cubic-bezier(.32,.72,0,1)}.sc-pts i.on::after{transform:none}
.sc-passe{flex:none;height:44px;padding:0 12px;margin-right:-2px;border:0;background:none;color:inherit;font:500 16px Jost,sans-serif}.sc-passe[hidden]{display:block;visibility:hidden}
.sc-mot{position:absolute;left:24px;right:24px;text-align:center;transition:opacity .22s ease,transform .5s cubic-bezier(.2,.8,.2,1);z-index:2;pointer-events:none}
.sc-mot.part{opacity:0;transform:translateY(8px);transition-duration:.12s}
.sc-mot h2{margin:0;font:700 var(--sc-t,31px)/1.04 LoginailTitre,Jost,sans-serif;letter-spacing:-.025em;text-wrap:balance}
.sc-mot p{margin:9px auto 0;font:400 18px/1.32 Jost,sans-serif;max-width:310px;text-wrap:balance}
.sc-btn{position:absolute;left:20px;right:20px;max-width:460px;margin:0 auto;bottom:calc(max(env(safe-area-inset-bottom),var(--sc-bas,14px)) + 6px);height:54px;border:0;border-radius:27px;background:var(--v-fonce,#1C2B4B);color:#fff;font:500 18px Jost,sans-serif;transition:transform .12s,opacity .25s;z-index:3}
.sc-btn:active{transform:scale(.97)}
.sc-doigt{position:absolute;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;z-index:4;pointer-events:none}
.sc-doigt b{display:block;width:100%;height:100%;box-sizing:border-box;border-radius:50%;background:rgba(28,43,75,.42);border:2.5px solid #fff;box-shadow:0 4px 14px rgba(28,43,75,.35);opacity:0;transform:scale(1.5);transition:opacity .22s,transform .3s cubic-bezier(.2,.8,.2,1)}
.sc-doigt.on b{opacity:1;transform:none}.sc-doigt.tape b{transform:scale(.78);background:rgba(28,43,75,.72);transition-duration:.1s}
.sc-iris{position:absolute;left:0;top:0;pointer-events:none;box-shadow:0 0 0 5px #fff,0 26px 44px -10px rgba(28,43,75,.34),0 0 0 2400px var(--v-h1,#C8E6FC)}
@media (max-width:340px){.sc-mot p{font-size:16.5px}}`;
  document.head.appendChild(st);

  const sel = k => E.querySelector(k), dans = (p, x) => E.querySelector(`.vue.on[data-p="${p}"] ${x}`), LIGNE = ".cli[data-cli]";
  const nb = s => s.replace(/ ([:?!])/g, "\u00a0$1");
  const visible = c => { if (!c) return null; const r = c.getBoundingClientRect(); return r.width && r.height ? c : null; };
  /* p : la page · t, tx : titre et phrase · vise : le vrai bouton touché · onglet : c'est un rond du bas · fin : ce qu'on regarde une fois ouvert (haut, bas) · apres : la suite du geste */
  const rond = p => () => sel(`:scope>nav.ong [data-go="${p}"]`);
  const aVoir = id => { const c = (S.clientes || []).find(x => x.id === id); return !!(c && c.en_ligne_a_voir); };   /* l'ouvrir éteindrait sa pilule « Nouvelle » (nouvelle.js) */
  /* parmi les premières de sa liste, une fiche où elle a écrit quelque chose (sinon la première) : une fiche vide ne montre rien */
  const cliente = () => { const L = [...E.querySelectorAll('.vue.on[data-p="cl"] ' + LIGNE)].slice(0, 20).filter(l => visible(l) && !aVoir(l.dataset.cli)); return L.find(l => ((S.clientes || []).find(c => c.id === l.dataset.cli) || {}).notes) || L[0]; };
  /* pas encore d'horaires : « Mes dispos » n'aurait rien à montrer, on saute l'étape */
  const horaires = () => { try { return horairesPro(((S.site && S.site.donnees) || brouillon() || {}).horaires || []).some(h => h && h.d && h.f); } catch (e) { return false; } };
  const etapes = () => { const jour = dans("acc", ".ap-carte[data-ap-jour]"), JR = '.ap-carte[data-ap-recap="jour"]', finie = dans("acc", '.ap-carte[data-ap-recap="fini"]'), a = (S.clientes || []).length;
    return [
    /* 25/12 (Marie : « ta journée est à refaire ») : une nouvelle pro n'a encore personne, la visite lui ouvrait un Planning vide. On lui montre son soleil avec une journée
       d'EXEMPLE (c'est écrit), qui s'ouvre heure par heure ; elle s'en va dès l'étape d'après */
    V.exemple ? { p: "acc", ex: 1, t: "Ta journée", tx: "Un exemple : touche-la, elle s’ouvre heure par heure.", vise: () => dans("acc", JR) || dans("acc", '.ap-carte[data-ap-recap="demain"]'), fin: "haut" } :
    /* D509 : avec des clientes aujourd'hui, la carte ouvre « Heure par heure » (accueil-recap.js) ; sans, elle ouvre le Planning ; journée finie : son bilan */
    dans("acc", JR) ? { p: "acc", t: "Ta journée", tx: "Touche-la : elle s’ouvre, heure par heure.", vise: () => dans("acc", JR), fin: "haut" }
      : jour || !finie ? { p: "ag", de: "acc", t: "Ta journée", tx: "Tes rendez-vous, heure par heure.", vise: () => dans("acc", ".ap-carte[data-ap-jour]") || rond("ag")(), fin: "haut", apres: () => vue("jour") }
      : { p: "acc", t: "Ta journée", tx: "Elle est finie ? Son bilan t’attend ici.", vise: () => dans("acc", '.ap-carte[data-ap-recap="fini"]'), fin: "haut" },
    { p: "acc", t: "Tes notes", tx: "Une commande, une idée de pose : tout est là.", vise: () => sel('[data-nt="ouvre"]'), fin: "bas" },
    { p: "acc", t: "Tes réservations", tx: "Une cliente réserve en ligne ? Tu le vois ici.", vise: () => sel("[data-v-cloche]"), touche: cloche, fin: "bas" },
    { p: "ag", de: "acc", t: "Ton planning", tx: "Pince avec deux doigts : la semaine, le mois.", vise: rond("ag"), fin: "haut", apres: () => { vue("semaine"); tard(700, pince); } },
    horaires() && { p: "ag", t: "Tes dispos", tx: "Tes heures libres, prêtes à mettre en story.", vise: () => sel('.md-bas[data-md="ouvre"]'), fin: "haut" },
    a ? { p: "cl", t: "Tes clientes", tx: "Ses poses, son métier, son café : tu te souviens de tout.", vise: cliente, fin: "haut", apres: suiteFiche }
      : { p: "cl", de: "acc", t: "Tes clientes", tx: "Son métier, son chat, son café : tu te souviens de tout.", vise: rond("cl"), fin: "haut" },
    { p: "si", de: "cl", t: "Ton site", tx: "Fond, écriture, charms : il est à ton image.", vise: rond("si"), fin: "haut" },
    { p: "re", de: "si", t: "Tes réglages", tx: "Rappels, caisse, couleurs : c’est toi qui choisis.", vise: rond("re"), fin: "haut", apres: () => { const v = sel('.vue.on[data-p="re"]'); if (v) v.scrollTo({ top: 420, behavior: RM() ? "auto" : "smooth" }); } },
    { p: "re", t: "Ta carte de fidélité", tx: "Allume-la : les visites se comptent toutes seules.", vise: () => dans("re", '[data-v9f="fid"]'), fin: "bas" }].filter(Boolean).map(e => Object.assign(e, { t: nb(e.t), tx: nb(e.tx) })); };
  /* la cloche s'ouvre pour montrer, mais ses réservations restent « non vues » (vernis.js note l'heure à l'ouverture : on remet celle d'avant) */
  const cloche = c => { let v = null; try { v = localStorage.getItem("loginail-cloche-vu"); } catch (e) {} c.click();
    try { v == null ? localStorage.removeItem("loginail-cloche-vu") : localStorage.setItem("loginail-cloche-vu", v); } catch (e) {} };

  let V = null, M0 = null;
  /* la journée d'exemple : aujourd'hui tant que la journée n'est pas trop avancée (le soleil est à l'heure qu'il est), sinon demain (la carte du soir). Seulement affichée : accueil-parties.js la lit à la place de ses rendez-vous. */
  const EXEMPLE = [["Julie", "M.", 540, 90, "Pose gel", 55], ["Inès", "R.", 645, 75, "Remplissage", 45], ["Sarah", "B.", 840, 90, "Pose gel", 60], ["Camille", "L.", 945, 75, "Semi-permanent", 40]];
  const journee = () => { const n = new Date(), soir = n.getHours() * 60 + n.getMinutes() >= 900, le = (j, mn) => new Date(n.getFullYear(), n.getMonth(), n.getDate() + j, 0, mn).toISOString();
    const un = (e, i, j, k) => ({ id: "visite-ex-" + k + i, cliente_id: "visite-ex-c" + i, clientes: { id: "visite-ex-c" + i, prenom: e[0], nom: e[1] }, debut: le(j, e[2]), fin: le(j, e[2] + e[3]), titre: e[4], prix: e[5], statut: "prevu" });
    return EXEMPLE.map((e, i) => un(e, i, soir ? 1 : 0, "a")).concat(EXEMPLE.slice(0, 3).map((e, i) => Object.assign(un(e, i, -28, "b"), { statut: "fini" }))); };
  const exemple = on => { if (!!window.__journeeExemple === !!on) return; window.__journeeExemple = on ? journee() : null; if (S.onglet === "acc") try { rendu(); } catch (e) {} };
  const vue = m => { if (!window.__agVue || !window.__agMode || S.onglet !== "ag") return; if (M0 == null) M0 = window.__agMode(); if (window.__agMode() !== m) try { window.__agVue(m); } catch (e) {} };
  const tard = (ms, f) => { const j = V.j; V.mins.push(setTimeout(() => { if (V && V.j === j) f(); }, ms)); };
  const ouverte = () => E.classList.contains("fe"), fermeF = () => { const ar = window.__apRecap; if (ar && ar.ouvert()) { ar.ferme(); return true; }   /* le bilan de sa journée a sa propre fenêtre (accueil-recap.js) */
    const x = ouverte() && visible(sel('.feuille [data-a="fermer"]')); if (x) x.click(); return !!x; };
  /* on quitte son Planning : il retrouve d'abord la vue qu'elle avait (le changement de vue prend un instant, et peut être occupé) */
  const rends = (puis, n = 0) => { if (M0 == null || S.onglet !== "ag" || !window.__agVue || window.__agMode() === M0) { M0 = null; return puis(); }
    Promise.resolve(window.__agVue(M0)).then(ok => { if (!ok && n < 10) return setTimeout(() => rends(puis, n + 1), 150); M0 = null; puis(); }, () => { M0 = null; puis(); }); };
  const vaSur = p => { if (S.onglet === p) return false; const b = sel(`:scope>nav.ong [data-go="${p}"]`); if (b) b.click(); if (S.onglet !== p) { S.onglet = p; try { rendu(); } catch (e) {} } return true; };
  function suiteFiche() { tard(500, () => { const b = visible(sel('.feuille [data-fi="suite"]')); if (b) b.click(); tard(350, () => { const f = sel(".feuille"); if (f) f.scrollTo({ top: Math.min(520, f.scrollHeight), behavior: RM() ? "auto" : "smooth" }); }); }); }

  /* ---------- le ressort (sans rebond) : chaque valeur repart d'où elle est, on peut le couper à tout moment ---------- */
  const R = { v: {}, b: {}, d: {}, k: 0, t: 0, raf: 0, rep: .42 };
  function vers(b, rep) { Object.assign(R.b, b); R.rep = rep || .42; if (RM()) { Object.assign(R.v, R.b); Object.keys(R.b).forEach(k => R.d[k] = 0); peint(); return; } if (!R.raf) { R.t = performance.now(); R.raf = requestAnimationFrame(pas); } }
  function pas(n) { let dt = Math.min(.25, Math.max(0, n - R.t) / 1000); R.t = n; const w = 2 * Math.PI / R.rep; let vit = false;
    for (const k in R.b) { const x = R.v[k] - R.b[k], d = R.d[k] || 0, e = Math.exp(-w * dt), c = d + w * x; R.v[k] = R.b[k] + (x + c * dt) * e; R.d[k] = (d - w * c * dt) * e;
      if (Math.abs(R.v[k] - R.b[k]) > (k === "s" ? .0004 : .15) || Math.abs(R.d[k]) > (k === "s" ? .002 : 2)) vit = true; else { R.v[k] = R.b[k]; R.d[k] = 0; } }
    peint(); R.raf = vit && V ? requestAnimationFrame(pas) : 0; }

  const W = () => E.offsetWidth, H = () => E.offsetHeight;
  /* un élément de l'appli, en points de l'appli (même si l'écran est rapetissé) */
  const local = c => { const r = c.getBoundingClientRect(), o = E.getBoundingClientRect(), k = o.width / W(); return { x: (r.left - o.left) / k, y: (r.top - o.top) / k, w: r.width / k, h: r.height / k, c }; };

  function peint() { if (!V) return; const v = R.v;
    E.style.setProperty("transform", `translate(${v.x}px,${v.y}px) scale(${v.s})`, "important");
    V.doigts.forEach(D => { if (D.pt) D.o.style.transform = `translate(${v.x + D.pt[0] * v.s}px,${v.y + D.pt[1] * v.s}px)`; });
    /* le cadre, posé au-dessus de l'appli ; il ne bouge qu'à l'arrivée et au départ */
    const cl = [v.fx, v.fy, v.fw, v.fh, v.r].join(); if (cl === V.cl) return; V.cl = cl; const o = V.iris.style; o.transform = `translate(${v.fx}px,${v.fy}px)`; o.width = Math.max(0, v.fw) + "px"; o.height = Math.max(0, v.fh) + "px"; o.borderRadius = Math.max(0, v.r) + "px"; }

  /* ---------- le cadre et la caméra ---------- */
  const cadre = () => { const l = 20, y = V.yCadre, h = V.btn.offsetTop - 18 - y; return { fx: l, fy: y, fw: W() - 2 * l, fh: h, r: Math.max(34, (parseFloat(getComputedStyle(E).borderTopLeftRadius) || 0) * .95) }; };
  function camera(vise, rep) { V.cam = vise; const c = cadre(), base = (c.fw + 3) / W(); let s = base, cx = W() / 2, cy = 0;
    if (vise === "bas") cy = H(); else if (vise === "haut") cy = c.fh / 2 / s + (V.n >= 0 && V.l[V.n].p === "si" ? 14 : 38); else if (vise && vise.w) { s = Math.max(base, Math.min(1.1, c.fw * .92 / vise.w)); cx = vise.x + vise.w / 2; cy = vise.y + vise.h / 2; }
    /* l'écran dépasse d'un point et demi derrière le bord blanc : jamais un filet sombre entre les deux */
    const bx = (a, b, m) => Math.max(a, Math.min(b, m));
    vers(Object.assign(c, { s, x: bx(c.fx + c.fw - W() * s + 1.5, c.fx - 1.5, c.fx + c.fw / 2 - cx * s), y: bx(c.fy + c.fh - H() * s + 1.5, c.fy - 1.5, c.fy + c.fh / 2 - cy * s) }), rep || .5); }
  function mot(t, tx) { const m = V.mot; m.classList.add("part"); clearTimeout(V.tm); V.tm = setTimeout(() => { if (!V) return; m.querySelector("h2").textContent = t; m.querySelector("p").textContent = tx; m.classList.remove("part"); }, V.n < 0 ? 0 : 130); }
  const doigt = (k, pt) => { const D = V.doigts[k]; D.pt = pt; D.o.classList.remove("tape"); peint(); D.o.classList.add("on"); }, leve = () => V.doigts.forEach(D => D.o.classList.remove("on", "tape"));
  const tape = f => { V.doigts[0].o.classList.add("tape"); tard(150, () => { V.doigts[0].o.classList.remove("tape"); f(); tard(160, leve); }); };

  /* les deux doigts qui se rapprochent sur son planning : la semaine devient le mois, puis revient */
  function pince() { if (RM()) return; const z = visible(sel('.vue.on[data-p="ag"] [data-av-z]')) || sel(".vue.on"); if (!z) return; const r = local(z), cx = r.x + r.w / 2, cy = Math.min(r.y + r.h / 2, H() * .5);
    const g = (de, a, fin) => { const t0 = performance.now(); doigt(0, [cx - de, cy + de]); doigt(1, [cx + de, cy - de]); const j = V.j;
      const f = n => { if (!V || V.j !== j) return; const k = Math.max(0, Math.min(1, (n - t0 - 260) / 520)), e = 1 - Math.pow(1 - k, 3), d = de + (a - de) * e; V.doigts[0].pt = [cx - d, cy + d]; V.doigts[1].pt = [cx + d, cy - d]; peint(); k < 1 ? requestAnimationFrame(f) : (fin(), tard(260, leve)); }; requestAnimationFrame(f); };
    g(78, 26, () => vue("mois")); tard(2500, () => g(26, 78, () => vue("semaine"))); }

  /* prépare la page : ce qui était ouvert se referme, son Planning retrouve sa vue si on le quitte, le bon rond du bas est touché, le bouton est amené sous les yeux */
  function prepare(e, puis) { const page = e.de && S.onglet !== e.p ? (e.de === "acc" ? "acc" : S.onglet) : e.de === "acc" && e.vise() !== rond(e.p)() ? "acc" : e.p, j = V.j;
    tard(fermeF() ? 330 : 0, () => { exemple(e.ex); const va = () => { if (!V || V.j !== j) return; const ch = vaSur(page); tard(ch ? 420 : 30, () => { const v = sel(".vue.on"), c = visible(e.vise());
        if (v && c && v.contains(c)) { const L = local(c); v.scrollTop += L.y + L.h / 2 - H() * .5; } else if (v) v.scrollTop = 0;
        tard(60, () => puis(visible(e.vise()))); }); };
      page === "ag" ? va() : rends(va); }); }

  /* le vrai toucher, et on vérifie qu'il a marché : si son appli se redessinait pile à ce moment-là, il tombait dans le vide (vu une fois sur une trentaine d'essais) ; on recommence, 4 fois au plus */
  const fait = (e, nav) => nav || e.p !== S.onglet ? S.onglet === e.p : ouverte() || !!(window.__apRecap && window.__apRecap.ouvert());
  function appuie(e, nav, n) { if (fait(e, nav)) return; const c = visible(e.vise()); if (c) (e.touche || (x => x.click()))(c); if (n < 3) tard(260, () => appuie(e, nav, n + 1)); }

  function etape(i) { const e = V.l[i], n = V.l.length; V.j++; V.mins.forEach(clearTimeout); V.mins = []; leve(); mot(e.t, e.tx); V.n = i;
    V.pts.forEach((p, k) => p.classList.toggle("on", k <= i)); V.btn.textContent = i === n - 1 ? "C’est parti" : "Suivant"; V.passe.hidden = i === n - 1;
    camera(null, .5);
    prepare(e, c => { if (!c) { if (S.onglet !== e.p) vaSur(e.p); return; }   /* pas de bouton (rien à ouvrir) : sa page, avec la phrase */
      const nav = !!c.closest("nav.ong"); camera(nav ? "bas" : local(c), .5);
      tard(RM() ? 120 : 620, () => { c = visible(e.vise()) || c; const L = local(c); doigt(0, [L.x + L.w / 2, L.y + L.h / 2]);   /* son appli a pu se redessiner entre-temps : on reprend le bouton */
        tard(430, () => tape(() => { appuie(e, nav, 0);
          tard(120, () => camera(e.fin, .55)); if (e.apres) tard(420, e.apres); })); }); }); }

  const suite = () => { if (!V || V.fini) return; V.n < V.l.length - 1 ? etape(V.n + 1) : ferme(true); };
  const refait = () => { if (V && !V.fini) { mesure(); camera(V.cam, .3); } };
  /* la visite se pose exactement sur l'écran : sur ordinateur, le faux téléphone a un bord noir autour, il ne doit ni disparaître ni entrer dans le cadre */
  const pose = () => { const o = V.haut.style; o.left = E.offsetLeft + "px"; o.top = E.offsetTop + "px"; o.right = o.bottom = "auto"; o.width = W() + "px"; o.height = H() + "px"; o.borderRadius = getComputedStyle(E).borderRadius; };
  const mesure = () => { pose(); const p = W() < 340; V.haut.style.setProperty("--sc-t", p ? "24px" : "31px"); V.mot.style.top = V.tete.offsetTop + 58 + "px"; V.yCadre = V.tete.offsetTop + 58 + (p ? 27 : 32) + 9 + (p ? 44 : 48) + 20; };

  /* note() : elle est allée au bout, avant que son Accueil se redessine · fin() : son Accueil est revenu en entier */
  function ouvre(depart, note, fin) { if (V) return; const d = (c, h) => { const x = document.createElement("div"); x.className = c; x.innerHTML = h || ""; return x; };
    const haut = d("sc-haut vis", `<div class="sc-iris"></div><div class="sc-tete"><span class="sc-pts" aria-hidden="true"></span><button class="sc-passe" type="button">Passer</button></div><div class="sc-mot" aria-live="polite"><h2></h2><p></p></div><button class="sc-btn" type="button">Suivant</button>`);   /* « vis » : les autres petites explications (épingler, pincer…) attendent qu'elle parte */
    const q = k => haut.querySelector(k); haut.setAttribute("role", "dialog"); haut.setAttribute("aria-modal", "true"); haut.setAttribute("aria-label", "La visite de l’appli");
    V = { n: -1, j: 0, mins: [], haut, note, fin, iris: q(".sc-iris"), mot: q(".sc-mot"), tete: q(".sc-tete"), btn: q(".sc-btn"), passe: q(".sc-passe") };
    V.doigts = [0, 1].map(() => { const o = d("sc-doigt", "<b></b>"); haut.appendChild(o); return { o, pt: null }; });
    fermeF(); if (S.onglet !== "acc") vaSur("acc"); V.exemple = !dans("acc", '.ap-carte[data-ap-recap="jour"],.ap-carte[data-ap-recap="fini"]') && !!window.__apRecap && !!window.__demainSoleil; if (V.exemple && !depart) exemple(true); V.l = etapes(); q(".sc-pts").innerHTML = "<i></i>".repeat(V.l.length); V.pts = [...haut.querySelectorAll(".sc-pts i")];
    document.documentElement.classList.add("tour-vrai", "sc-on"); E.classList.remove("bas-petit"); E.setAttribute("aria-hidden", "true"); E.style.setProperty("transform-origin", "0 0", "important"); E.style.willChange = "transform"; T.appendChild(haut); mesure();
    R.b = {}; R.d = {}; R.v = { fx: 0, fy: 0, fw: W(), fh: H(), r: 0, s: 1, x: 0, y: 0 }; peint(); try { rendu(); } catch (e) {}   /* son Accueil, sans la carte qui proposait le tour */
    V.btn.onclick = e => { e.stopPropagation(); suite(); }; V.passe.onclick = e => { e.stopPropagation(); ferme(); };
    haut.onclick = e => { if (!V || V.fini) return; const r = haut.getBoundingClientRect(); if ((e.clientX - r.left) / r.width < .28) return V.n > 0 && etape(V.n - 1); suite(); };
    /* rien de ce qu'elle fait ici n'arrive à l'appli (glisser d'un onglet à l'autre, tirer pour actualiser…) */
    ["touchstart", "touchmove", "touchend", "pointerdown", "pointermove", "pointerup"].forEach(t => haut.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    addEventListener("resize", refait); etape(Math.max(0, Math.min(V.l.length - 1, depart || 0))); }

  function ferme(auBout) { if (!V || V.fini) return; const v = V; v.fini = true; v.j++; v.mins.forEach(clearTimeout); v.mins = []; leve(); removeEventListener("resize", refait);
    v.mot.classList.add("part"); v.tete.style.opacity = v.btn.style.opacity = 0;
    const fin = () => { cancelAnimationFrame(R.raf); R.raf = 0; V = null; v.haut.remove(); ["transform", "transform-origin", "will-change"].forEach(k => E.style.removeProperty(k)); E.removeAttribute("aria-hidden"); document.documentElement.classList.remove("sc-on"); if (v.fin) v.fin(); };
    tard(fermeF() ? 330 : 120, () => rends(() => { window.__journeeExemple = null; vaSur("acc");
      /* ses cartes (la suite, son site…) reviennent tout de suite, tant que l'écran est petit : rien ne saute une fois revenu en grand */
      v.rendue = true; document.documentElement.classList.remove("tour-vrai"); if (auBout === true && v.note) v.note(); try { rendu(); } catch (e) {}
      tard(260, () => { const s = sel(".vue.on"); if (s) s.scrollTop = 0; vers({ fx: 0, fy: 0, fw: W(), fh: H(), r: 0, s: 1, x: 0, y: 0 }, .5); tard(RM() ? 30 : 620, fin); }); })); }

  /* elle quitte l'appli au milieu de la visite : la vue de son Planning gardée dans le téléphone (agenda-vues.js) est la sienne, pas celle qu'on lui montrait */
  const quitte = () => { if (V && M0 != null) try { localStorage.setItem("loginail-agenda-vue", M0); } catch (e) {} };
  addEventListener("pagehide", quitte); document.addEventListener("visibilitychange", () => { if (document.hidden) quitte(); });

  window.__visiteCamera = { ouvre, ferme, ouverte: () => !!V && !V.rendue, etat: () => V && { n: V.n, l: V.l.length, fini: !!V.fini } };
})();
