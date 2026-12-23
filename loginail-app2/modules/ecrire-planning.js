/* ===== 22/12 (Marie : « tu mets écrire directement sur le planning […] elle l'écrit, et puis elle continue après ») : ÉCRIRE SUR SON PLANNING =====
   23/12 (Marie : « il vaut mieux que ça soit en semaine et qu'elle puisse bien choisir ») : SA Semaine, telle quelle (D400 : on garde son dessin).
   Elle touche un jour et une heure ; en bas, la barre dit lesquels (les 4 quarts pour ajuster), elle écrit le prénom, touche la cliente.
   Le clavier descend et découvre toutes ses prestations d'un coup ; un toucher : c'est posé, la case d'après se place à la suite, ou elle touche un autre jour.
   Glisser = une autre semaine. Toucher un rendez-vous qu'elle vient d'écrire : « Enlever ». window.ecrirePlanning({ fini }) l'ouvre.
   La grille garde sa taille : la barre et le clavier passent devant, la grille défile dessous jusqu'à la case (rien ne se resserre). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style");
  st.textContent = `
html body #E#E#E#E.pe>:is(.ong,.v-fab,.md-bas,.jc-rond,.vf-bas,.v-idx,.d118-ret){display:none!important}
#E.pe .ppg,#E.pe .dc-in{display:none!important}
html body #E#E#E#E.pe .vue[data-p="ag"] :is(.av-tete,.k){display:none!important}
html body #E#E#E#E.pe .vue[data-p="ag"] .nav-sem{display:flex!important;align-items:center;margin-bottom:12px!important}
html body #E#E#E#E.pe-serre .vue[data-p="ag"] .nav-sem{display:none!important}
html body #E#E#E#E.pe .vue[data-p="ag"] .nav-sem>.pe-fin{display:block!important;flex:none;width:auto!important;height:44px!important;margin:0 0 0 auto!important;padding:0 18px!important;border:0;border-radius:999px;background:#fff;font:500 16px/44px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .pe-fin:active,#E .pe-r button:active{transform:scale(.97)}
html body #E#E#E#E.pe .vue[data-p="ag"] .av-g{position:relative;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
#E.pe .av-g::-webkit-scrollbar{display:none}
html body #E#E#E#E.pe .vue[data-p="ag"] .av-g>:is(.av-tj,em){position:sticky;top:0;z-index:4;border-radius:0!important;background-color:var(--v-c,#EEF3F8)!important}
#E .pe-cl{position:absolute;left:0;right:0;top:0;z-index:6;touch-action:pan-y;cursor:pointer}
#E .pe-b{position:absolute;left:1px;right:1px;z-index:3;box-sizing:border-box;overflow:hidden;padding:3px 2px 0 5px;border-radius:4px;background:#fff;box-shadow:inset 0 0 0 1.5px var(--v-acc,#2F4C7A);font:400 9.5px/11px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);pointer-events:none;transition:top .24s cubic-bezier(.23,1,.32,1),height .24s cubic-bezier(.23,1,.32,1);animation:pe-a .2s cubic-bezier(.23,1,.32,1)}
#E .pe-b b{display:block;font-weight:500;font-variant-numeric:tabular-nums}
#E .pe-b span{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:500}
#E .pe-r{position:absolute;left:0;right:0;bottom:0;z-index:60;box-sizing:border-box;background:var(--creme,#EEF3F8);box-shadow:0 -.5px 0 rgba(31,43,64,.14);transform:translateY(var(--pe-y,100%));transition:transform .34s cubic-bezier(.32,.72,0,1)}
#E .pe-r button{border:0;background:#fff;color:var(--n9-nuit,#1C2B4B);cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .pe-dis{display:none;height:68px;flex-direction:column;justify-content:center;gap:4px;text-align:center;font:500 17px/1.15 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .pe-dis small{font:400 14px/1.2 Jost,sans-serif;color:var(--gris,#6E7A8E)}
#E .pe-r.vide .pe-dis{display:flex}#E .pe-r.vide :is(.pe-l,.pe-c,.pe-p){display:none}
#E .pe-l{display:flex;align-items:center;gap:12px;height:44px;margin:8px 14px 0;padding:0 14px;border-radius:14px;background:#fff}
#E .pe-l b{flex:none;font:500 15px/1 Jost,sans-serif;color:var(--v-acc,#2F4C7A);font-variant-numeric:tabular-nums;white-space:nowrap}
#E .pe-l input{all:unset;flex:1;min-width:0;height:44px;font:500 17px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-text-fill-color:currentColor;cursor:text}
#E .pe-l input::placeholder{color:#7F93AD;-webkit-text-fill-color:#7F93AD;font-weight:400}
#E .pe-c{display:flex;align-items:center;gap:8px;height:60px;box-sizing:border-box;padding:8px 14px;overflow-x:auto;scrollbar-width:none}
#E .pe-c::-webkit-scrollbar,#E .pe-p::-webkit-scrollbar{display:none}
#E .pe-c button{flex:none;height:44px;padding:0 16px;border-radius:999px;font:400 16px/1 Jost,sans-serif;white-space:nowrap}
#E .pe-c.h button{flex:1 1 0;padding:0}
#E .pe-c button.on{background:var(--v-acc,#2F4C7A);color:#fff}
#E .pe-p{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:minmax(58px,auto);align-content:start;gap:8px;box-sizing:border-box;padding:4px 14px calc(20px + env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
#E .pe-p button{display:flex;align-items:center;gap:10px;min-width:0;padding:8px 12px;border-radius:14px;text-align:left}
#E .pe-p i{flex:none;width:12px;height:12px;border-radius:50%}
#E .pe-p span{min-width:0;font:500 15px/1.2 Jost,sans-serif;overflow-wrap:anywhere}
#E .pe-p small{display:block;margin-top:2px;font:400 13px/1.2 Jost,sans-serif;color:var(--gris,#6E7A8E)}
#E .pe-p .seul{grid-column:1/-1;justify-content:center}
#E .pe-x .btn{display:block;width:calc(100% - 32px);margin:18px 16px 0}
#E .pe-d{position:relative;display:grid;grid-template-columns:repeat(5,1fr);height:196px;margin:16px 16px 0;padding:0 6px;border-radius:18px;background:#fff;overflow:hidden}
#E .pe-d u{position:relative;padding-top:12px;font:400 12px/1.2 Jost,sans-serif;color:var(--gris,#6E7A8E);text-align:center;text-decoration:none}
#E .pe-d u+u{border-left:1px solid rgba(31,43,64,.08)}
#E .pe-d u b{display:block;font:500 16px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .pe-d i{position:absolute;left:3px;right:3px;height:52px;box-sizing:border-box;padding:6px 2px 0;border-radius:6px;background:var(--n9-past,#DCEBFA);font:500 13px/1.25 Jost,sans-serif;font-style:normal;color:var(--n9-nuit,#1C2B4B);animation:pe-h .3s cubic-bezier(.23,1,.32,1) both}
#E .pe-d i small{display:block;font:400 11px/1.2 Jost,sans-serif;color:var(--gris,#6E7A8E)}
#E .pe-d em{position:absolute;left:50%;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:var(--v-acc,#2F4C7A);opacity:0;animation:pe-t .5s cubic-bezier(.23,1,.32,1) both}
@keyframes pe-a{from{opacity:0}}@keyframes pe-h{from{opacity:0;transform:translateY(-6px)}}@keyframes pe-t{0%{opacity:0;transform:scale(1.5)}50%{opacity:.45;transform:scale(1)}100%{opacity:0;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){#E .pe-d i,#E .pe-d em,#E .pe-b{animation:none}#E .pe-b,#E .pe-r{transition:none}}`;
  document.head.appendChild(st);

  const HT = m => `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`, H2 = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const plat = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const maju = s => s.trim().replace(/\s+/g, " ").replace(/(^|[\s'-])\p{L}/gu, x => x.toUpperCase());
  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  let P = null;   /* { j: le jour, m: la minute, cli, neuve, txt, sel: un rendez-vous qu'elle vient d'écrire, ecrits, neuves, l: la semaine, fini } */
  const vue = () => E.querySelector('.vue.on[data-p="ag"]'), grille = () => { const v = vue(); return v && v.querySelector(".av-g[data-av-z]"); };
  const jourM = d => { d = new Date(d); return d.getHours() * 60 + d.getMinutes(); };
  /* un jour « Fermé » ferme le site, pas son planning : elle peut y écrire (comme le Planning, agenda-vues.js) */
  const compte = r => r.statut !== "annule" && !(!r.cliente_id && /^(Fermé|🔒 Journée fermée|🔒 Complet)/.test(r.titre || ""));
  const duJour = () => (S.rdv || []).filter(r => compte(r) && new Date(r.debut).toDateString() === P.j.toDateString()).map(r => ({ a: jourM(r.debut), b: jourM(r.fin) || 1440 }));
  /* la 1re heure libre à partir de m (null : la journée est finie) */
  function libre(m) { const L = duJour(); for (let k = 0; k < 40; k++) { const x = L.find(r => m >= r.a && m < r.b); if (!x) break; m = x.b; } m = Math.ceil(m / 15) * 15; return m <= 21 * 60 ? m : null; }
  /* les traits des heures donnent l'échelle : [minute, place] du 1er, et les points par minute */
  function echelle(z) { const U = [...z.querySelector(".av-col").querySelectorAll("u[data-m]")]; if (U.length < 2) return null; const a = U[0], b = U[U.length - 1], ya = parseFloat(a.style.top), yb = parseFloat(b.style.top); return { m: +a.dataset.m, y: ya, p: (yb - ya) / (b.dataset.m - a.dataset.m) }; }
  const champ = () => E.querySelector(".pe-l input"), rang = () => E.querySelector(".pe-r"), ecrit = () => { const i = champ(); return !!i && document.activeElement === i; };
  const clientes = () => (S.clientes || []).filter(c => !c.exemple && !String(c.id).startsWith("exemple-"));
  const prestas = () => typeof prestasDispo === "function" ? prestasDispo() : [];
  const JC = ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."];

  /* ---------- la barre du bas : sa hauteur visible suit le clavier ; sous elle, à la place du clavier, les prestations ---------- */
  const BARRE = 112, VIDE = 68;
  let KB = 0;
  const kbMesure = () => { const v = window.visualViewport, m = v ? Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) : 0; if (m > 80) KB = m; else if (P && P.h0 - innerHeight > 80) KB = P.h0 - innerHeight; return m; };
  const parDefaut = () => innerHeight > 740 ? 380 : 304;
  const bas = () => { const c = E.querySelector(".pe-safe"); return c ? c.offsetHeight : 0; };
  let VISIBLE = VIDE;
  function clavier() { if (!P) return; if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
    const r = rang(); if (!r) return; const m = kbMesure(), tape = ecrit(), doux = matchMedia("(pointer:coarse)").matches, pan = window.__CLAV || KB || parDefaut();
    const leve = P.cli || P.neuve ? pan : tape ? (m > 80 ? m : P.vu && !window.__CLAV ? 0 : window.__CLAV || (doux ? KB || parDefaut() : 0)) : bas();
    E.classList.toggle("pe-serre", E.clientHeight < 620 && (tape || !!(P.cli || P.neuve)));   /* très petit iPhone : le mois se cache pendant qu'elle écrit */
    r.style.height = BARRE + pan + "px"; r.querySelector(".pe-p").style.height = pan + "px";
    VISIBLE = P.m == null && !P.sel ? VIDE + bas() : BARRE + leve;
    r.style.setProperty("--pe-y", BARRE + pan - VISIBLE + "px"); cale(); }
  let tkb; const clavierBientot = () => { clavier(); clearTimeout(tkb); tkb = setTimeout(() => { if (P) { P.vu = true; clavier(); montre(); } }, 900); };

  /* la grille : toujours la même taille (agenda-vues.js la demande ici) ; ce que la barre cache s'ajoute sous la grille, pour pouvoir défiler */
  window.__peDispo = haut => P ? Math.max(300, P.h0 - haut - VIDE - bas() - 8) : 0;
  const HT_J = 58;
  function cale() { const z = grille(); if (!P || !z || !z.dataset.cale) return; const e = echelle(z), c = z.querySelector(".pe-cl"); if (!e || !c) return;
    const R = Math.round(e.y + e.p * (+z.dataset.fin - e.m)), rz = z.getBoundingClientRect(), re = E.getBoundingClientRect(), k = re.width / E.offsetWidth || 1, plein = z.clientHeight, vu = Math.max(60, Math.min(plein, E.offsetHeight - VISIBLE - (rz.top - re.top) / k - 4));
    z.style.setProperty("grid-template-rows", `${HT_J}px ${R}px`, "important"); c.style.height = HT_J + R + Math.max(0, plein - vu) + "px"; P.vuH = vu; P.R = R; }
  function montre(dur) { const z = grille(); if (!P || !z || !P.vuH) return; const e = echelle(z); if (!e) return; let but = 0;
    if (P.m != null || P.sel) { const m = P.sel ? jourM(P.sel.debut) : P.m, y = e.y + (m - e.m) * e.p, h = P.vuH - HT_J, c = Math.min(60 * e.p, h);
      if (y >= z.scrollTop + 4 && y + c <= z.scrollTop + h) return; if (y + c > h) but = Math.max(0, y - Math.max(0, h - c) * .4); }
    if (Math.abs(z.scrollTop - but) > 2) z.scrollTo({ top: but, behavior: dur || calme.matches ? "auto" : "smooth" }); }

  /* ---------- la case dans la grille ---------- */
  function place() {   /* (re)pose ce qu'il faut sur la semaine telle qu'elle vient d'être dessinée */
    const v = vue(), z = grille(); if (!P || !v || !z) return;
    const n = v.querySelector(".nav-sem"); if (n && !n.querySelector(".pe-fin")) n.insertAdjacentHTML("beforeend", '<button class="pe-fin" type="button">J’ai fini</button>');
    if (!z.querySelector(".pe-cl")) { const c = document.createElement("div"); c.className = "pe-cl"; z.appendChild(c); }
    laCase(); cale();
  }
  function laCase() { const z = grille(); if (!z) return; let b = z.querySelector(".pe-b"); const e = echelle(z), col = P.m != null && e && [...z.querySelectorAll(".av-col")].find(c => new Date(c.dataset.avJ).toDateString() === P.j.toDateString());
    if (!col) { if (b) b.remove(); return; }
    if (b && b.parentNode !== col) { b.remove(); b = null; }
    if (!b) { b = document.createElement("div"); b.className = "pe-b"; b.innerHTML = "<b></b><span></span>"; col.appendChild(b); }
    const suiv = duJour().map(x => x.a).filter(a => a > P.m).sort((x, y) => x - y)[0];
    b.style.top = e.y + (P.m - e.m) * e.p + "px"; b.style.height = Math.max(15, Math.min(60, (suiv || 1440) - P.m) * e.p - 1) + "px";
    b.firstChild.textContent = H2(P.m); b.lastChild.textContent = maju(P.txt || ""); }

  /* ---------- la barre ---------- */
  const met = (el, h) => { if (el.innerHTML !== h) { el.innerHTML = h; el.scrollLeft = 0; el.scrollTop = 0; } };
  function barre() {
    const r = rang(); if (!P || !r) return; const vide = P.m == null && !P.sel, c = r.querySelector(".pe-c"), i = champ();
    r.classList.toggle("vide", vide); r.querySelector(".pe-l").style.pointerEvents = P.sel ? "none" : "";
    if (vide) return met(r.querySelector(".pe-dis"), P.plein ? "Journée remplie<small>Touche un autre jour</small>" : "Touche un jour et une heure<small>Glisse pour changer de semaine</small>");
    const d = P.sel ? new Date(P.sel.debut) : P.j, m = P.sel ? jourM(d) : P.m;
    r.querySelector(".pe-l b").textContent = `${JC[d.getDay()]} ${d.getDate()}, ${HT(m)}`;
    if (P.sel) { i.value = nomRdv(P.sel); c.classList.add("h"); return met(c, '<button type="button" data-pe-garde>Garder</button><button type="button" data-pe-ote>Enlever</button>'); }
    const choisie = P.cli || P.neuve, f = plat((P.txt || "").trim());
    c.classList.toggle("h", !!choisie || !f);
    if (choisie || !f) { const q = Math.floor(P.m / 60) * 60; met(c, [0, 15, 30, 45].map(x => `<button type="button" data-pe-h="${q + x}" class="${q + x === P.m ? "on" : ""}">${HT(q + x)}</button>`).join("")); }
    else { const L = clientes().filter(c => { const n = plat(nomCli(c)); return n.startsWith(f) || n.split(/[\s-]+/).some(w => w.startsWith(f)); }).slice(0, 6);
      met(c, L.map(c => `<button type="button" data-pe-c="${esc(c.id)}">${esc(nomCli(c))}</button>`).join("") + (L.some(c => plat(nomCli(c)) === f) ? "" : `<button type="button" data-pe-n>Nouvelle : ${esc(maju(P.txt))}</button>`)); }
    if (choisie) { const d = P.cli && (S.tous || []).filter(x => x.cliente_id === P.cli.id && x.prestation_id).sort((a, b) => a.debut < b.debut ? 1 : -1)[0], L = prestas().slice();
      if (d) L.sort((a, b) => (b.id === d.prestation_id) - (a.id === d.prestation_id));   /* celle de sa dernière visite en premier */
      const CP = window.__couleursPresta, rond = p => { const k = CP && CP.pour({ cliente_id: 1, titre: p.nom }); return k ? `<i style="background:${esc(k)}"></i>` : ""; };
      P.pr = L; met(r.querySelector(".pe-p"), L.map((p, n) => `<button type="button" data-pe-p="${n}">${rond(p)}<span>${esc(p.nom)}<small>${duree(+p.duree || 60)}</small></span></button>`).join("") || '<button type="button" class="seul" data-pe-p="-1"><span>Poser le rendez-vous</span></button>'); }
  }
  function ecrisA(j, m, garde) {   /* la case va à ce jour, à cette heure ; le curseur dans la barre */
    P.j = new Date(j); S.jour = new Date(j); P.m = m; P.sel = null; P.plein = false;
    if (!garde) { P.cli = P.neuve = null; P.txt = ""; }
    const i = champ(); barre(); i.value = P.txt || ""; laCase(); if (!P.cli && !P.neuve) i.focus({ preventScroll: true }); clavierBientot(); montre();
  }
  function choisitCli(c, neuve) { P.cli = c; P.neuve = neuve; P.txt = c ? nomCli(c) : neuve; const i = champ(); i.value = P.txt; barre(); laCase(); i.blur(); clavier(); montre(); }
  function choisitRdv(r) { P.sel = r; P.m = null; P.cli = P.neuve = null; P.txt = ""; barre(); laCase(); champ().blur(); clavier(); montre(); }
  function repos(plein) { P.m = null; P.sel = P.cli = P.neuve = null; P.txt = ""; P.plein = !!plein; barre(); laCase(); champ().blur(); clavier(); montre(); }

  /* ---------- poser : tout de suite à l'écran, enregistré derrière, à la suite ---------- */
  let file = Promise.resolve(), no = 0;
  function pose(p) {
    const deb = new Date(P.j); deb.setHours(0, P.m, 0, 0); let fin = new Date(+deb + ((p && +p.duree) || 60) * 60000); const cli = P.cli, neuve = P.neuve, jour = P.j;
    let c = cli; if (!c) { c = { id: "pe-c" + ++no, prenom: neuve.split(" ")[0], nom: neuve.split(" ").slice(1).join(" ") || null }; S.clientes.push(c); P.neuves.push(c); }
    const r = { id: "pe-r" + ++no, cliente_id: c.id, clientes: { prenom: c.prenom, nom: c.nom, telephone: c.telephone || null }, prestation_id: (p && p.id) || null, titre: (p && p.nom) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p ? prixSuite(p.nom, p.prix ?? null, deb) : null, statut: "prevu", source: "manuel" };
    /* elle recopie de vraies heures : un rendez-vous qu'elle vient d'écrire s'arrête quand le suivant commence, et celui-ci s'arrête au suivant déjà posé */
    const raccourcis = (S.rdv || []).filter(x => P.ecrits.includes(x) && +new Date(x.debut) < +deb && +new Date(x.fin) > +deb); raccourcis.forEach(x => { x.fin = deb.toISOString(); });
    const apres = (S.rdv || []).filter(x => x.statut !== "annule" && +new Date(x.debut) > +deb && +new Date(x.debut) < +fin).map(x => +new Date(x.debut)); if (apres.length) { fin = new Date(Math.min(...apres)); r.fin = fin.toISOString(); }
    P.ecrits.push(r); r.pe0 = r.id; S.rdv.push(r); if (S.tous) S.tous.push(r); P.n++;
    file = file.then(async () => { try {
      if (String(c.id).startsWith("pe-c")) { const { data, error } = await sb.from("clientes").insert({ prenom: c.prenom, nom: c.nom }).select().single(); if (error) throw error; const vieux = c.id; Object.assign(c, data); (S.rdv || []).concat(S.tous || []).forEach(x => { if (x.cliente_id === vieux) x.cliente_id = c.id; }); }
      const { data, error } = await sb.from("rendez_vous").insert({ cliente_id: c.id, prestation_id: r.prestation_id, titre: r.titre, debut: r.debut, fin: r.fin, prix: r.prix }).select("id").single(); if (error) throw error; r.id = data.id;
      for (const x of raccourcis) { const { error: e2 } = await sb.from("rendez_vous").update({ fin: x.fin }).eq("id", x.id); if (e2) throw e2; }
      const w = new Date(S.lundi), t = +new Date(r.debut); if (t >= +w && t < +plusJours(w, 7) && !S.rdv.some(x => x.id === r.id)) { S.rdv.push(r); rendu(); }   /* la semaine relue pendant l'enregistrement */
    } catch (e) { console.error(e); const enl = L => { const i = (L || []).indexOf(r); if (i >= 0) L.splice(i, 1); }; enl(S.rdv); enl(S.tous); dit(`${c.prenom} n’a pas été enregistrée. Réessaie.`); rendu(); } });
    const m = libre(jourM(fin) || 1440); P.cli = P.neuve = null; P.txt = ""; P.m = null;
    rendu(); if (m == null) repos(true); else ecrisA(jour, m);
  }
  /* elle s'est trompée : le rendez-vous qu'elle vient d'écrire s'enlève, et la case se rouvre à cette heure-là */
  function ote(r) {
    const enl = (L, x) => { const i = (L || []).indexOf(x); if (i >= 0) L.splice(i, 1); }, id0 = r.id, c = P.neuves.find(x => x.id === r.cliente_id), d = new Date(r.debut);
    S.rdv = (S.rdv || []).filter(x => x.id !== id0); S.tous = (S.tous || []).filter(x => x.id !== id0); enl(P.ecrits, r); P.n--;
    const seule = c && !(S.tous || []).concat(S.rdv).some(x => x.cliente_id === c.id); if (seule) { enl(S.clientes, c); enl(P.neuves, c); }   /* une cliente créée à l'instant pour ce rendez-vous-là */
    file = file.then(async () => { try { if (String(r.id).startsWith("pe-")) return;
      const { error } = await sb.from("rendez_vous").delete().eq("id", r.id); if (error) throw error;
      const f = L => (L || []).filter(x => x.id !== r.id); S.rdv = f(S.rdv); S.tous = f(S.tous);
      if (seule && !String(c.id).startsWith("pe-")) await sb.from("clientes").delete().eq("id", c.id);
    } catch (e) { console.error(e); if (!S.rdv.includes(r)) S.rdv.push(r); if (S.tous && !S.tous.includes(r)) S.tous.push(r); if (seule && !S.clientes.includes(c)) S.clientes.push(c); dit("Pas enlevé. Réessaie."); rendu(); } });
    P.sel = null; rendu(); ecrisA(d, jourM(d));
  }

  /* l'appli redessine la semaine (posé, relue, glissée) : la case revient à sa place ; la barre et le clavier, eux, ne bougent pas */
  const r0 = rendu; rendu = function () {
    const z = P && grille(), y = z ? z.scrollTop : 0, v = r0.apply(this, arguments);
    if (P) { if (S.onglet !== "ag") { quitte(); return v; }
      const autre = P.l && +S.lundi !== P.l; P.l = +S.lundi; place(); P.y = y; const q = grille(); if (q) q.scrollTop = y; if (autre) repos(); }
    return v; };
  /* agenda-vues.js donne sa taille à la nouvelle grille juste après le dessin : la barre se recale derrière, avant l'affichage */
  new MutationObserver(() => { const z = P && grille(); if (!z || z.dataset.pe === z.dataset.cale || !z.dataset.cale) return; z.dataset.pe = z.dataset.cale; place(); if (P.y) z.scrollTop = P.y; montre(P.m != null || !!P.sel); }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-cale"] });
  /* la semaine voisine, pendant le glissé : à la même hauteur que celle qu'elle regarde */
  window.__peVoisin = (el, z) => { if (!P || !P.R) return; el.style.setProperty("grid-template-rows", `${HT_J}px ${P.R}px`, "important"); const c = document.createElement("div"); c.className = "pe-cl"; c.style.height = z.querySelector(".pe-cl").style.height; el.appendChild(c); el.scrollTop = z.scrollTop; };

  function quitte() {
    if (!P) return; const f = P.fini, n = P.n; P = null; const i = document.activeElement; if (i && i.blur) i.blur(); E.classList.remove("pe", "pe-serre");
    E.querySelectorAll(".pe-r,.pe-safe,.pe-b,.pe-cl,.pe-fin").forEach(x => x.remove()); if (S.onglet === "ag") rendu();
    file.then(() => { try { relitDerriere(); } catch (e) {} if (f) f(n); });
    if (n > 0) dit(n > 1 ? `${n} rendez-vous ajoutés ✓` : "Rendez-vous ajouté ✓");
  }
  /* 22/12 (Marie : « je veux pas quand même que ça aille direct dans un planning ») : d'abord, on montre le geste ; elle entre quand elle veut */
  function explique(o) {
    const L = typeof lundiDe === "function" ? lundiDe(new Date()) : new Date(), J = ["lun.", "mar.", "mer.", "jeu.", "ven."], X = { 1: ["Inès", "10 h", 58, .65], 3: ["Sarah", "14 h", 122, 1.75] };
    ouvre(`<div class="v9s pe-x"><div class="v9s-tete"><h3>Écris sur ton planning</h3><p>Touche un jour et une heure, écris son prénom, choisis la prestation. C’est posé.</p></div>
      <div class="pe-d" aria-hidden="true">${J.map((j, i) => { const x = X[i]; return `<u>${j}<b>${plusJours(L, i).getDate()}</b>${x ? `<i style="top:${x[2]}px;animation-delay:${x[3] + .45}s">${x[0]}<small>${x[1]}</small></i><em style="top:${x[2] + 13}px;animation-delay:${x[3]}s"></em>` : ""}</u>`; }).join("")}</div>
      <button class="btn" type="button" data-pe-go>Ouvrir mon planning</button></div>`);
    const b = E.querySelector(".fc [data-pe-go]"); if (b) b.onclick = e => { e.stopPropagation(); window.ecrirePlanning(Object.assign({}, o, { direct: true })); };
  }
  window.ecrirePlanning = function (o) {
    if (P) return; o = o || {}; if (!o.direct) return explique(o); try { ferme(); } catch (e) {}
    if (!S.jour) S.jour = new Date(); S.onglet = "ag"; { const i = document.activeElement; if (i && i.blur) i.blur(); }
    P = { j: S.jour, m: null, n: 0, ecrits: [], neuves: [], fini: o.fini, h0: E.offsetHeight }; E.classList.add("pe");
    E.insertAdjacentHTML("beforeend", '<div class="pe-safe" style="position:absolute;visibility:hidden;pointer-events:none;width:0;height:env(safe-area-inset-bottom,0px)"></div><div class="pe-r vide"><div class="pe-dis" role="status"></div><div class="pe-l"><b></b><input placeholder="Prénom de la cliente" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Prénom de la cliente"></div><div class="pe-c"></div><div class="pe-p"></div></div>');
    barre(); if (window.__agVue) window.__agVue("semaine", S.jour); rendu(); clavier();
  };

  /* toucher la barre ou la grille ne retire pas le curseur de la case */
  addEventListener("mousedown", e => { if (P && e.target.closest && e.target.closest(".pe-c button,.pe-cl") && ecrit()) e.preventDefault(); }, true);
  /* pincer changerait de vue : pas pendant qu'elle écrit */
  addEventListener("touchstart", e => { if (P && e.touches.length > 1) e.stopImmediatePropagation(); }, { capture: true, passive: true });
  function touche(x, y) {
    const z = grille(), e = z && echelle(z); if (!e) return; const cols = [...z.querySelectorAll(".av-col")], col = cols.find(c => { const b = c.getBoundingClientRect(); return x >= b.left && x < b.right; }) || (x < cols[0].getBoundingClientRect().left ? null : cols[6]); if (!col) return;
    const j = new Date(col.dataset.avJ), rc = col.getBoundingClientRect(), k = rc.height / col.offsetHeight || 1, tete = z.querySelector(".av-tj").getBoundingClientRect(), avant = P.j; P.j = j; let m;
    if (y < tete.bottom) m = libre(9 * 60);   /* la date : sa 1re heure libre */
    else {
      const b = [...col.querySelectorAll(".av-b[data-rdv]")].find(b => { const r = b.getBoundingClientRect(); return y >= r.top && y <= r.bottom && x >= r.left && x <= r.right; }), r = b && P.ecrits.find(r => String(r.id) === b.dataset.rdv || r.pe0 === b.dataset.rdv)   /* enregistré entre-temps : la case dessinée garde son 1er numéro */;
      if (r) { P.j = avant; return choisitRdv(r); }
      m = libre(Math.max(0, Math.floor((e.m + ((y - rc.top) / k - e.y) / e.p) / 30) * 30)); }
    if (m == null) return repos(true);
    /* le prénom déjà écrit suit la case : elle a juste changé d'avis sur l'heure */
    ecrisA(j, m, !!(P.txt || "").trim() && !P.sel);
  }
  addEventListener("click", e => {
    if (!P || !e.target.closest) return; const t = e.target, stop = () => { e.stopPropagation(); e.preventDefault(); };
    if (t.closest(".pe-fin")) { stop(); return quitte(); }
    if (t.closest(".pe-cl")) { if (e.defaultPrevented) return; stop(); return touche(e.clientX, e.clientY); }
    const b = t.closest(".pe-r button"); if (!b) return; stop();
    if (b.dataset.peH) return ecrisA(P.j, +b.dataset.peH, true);
    if (b.dataset.peC) return choisitCli(clientes().find(c => String(c.id) === b.dataset.peC));
    if (b.dataset.peN != null) return choisitCli(null, maju(P.txt));
    if (b.dataset.peOte != null) return ote(P.sel);
    if (b.dataset.peGarde != null) return repos();
    if (b.dataset.peP) return pose((P.pr || [])[+b.dataset.peP]);
  }, true);
  addEventListener("input", e => { if (P && e.target === champ()) { P.txt = e.target.value; P.cli = P.neuve = null; barre(); laCase(); } }, true);
  addEventListener("keydown", e => { if (!P || e.key !== "Enter" || e.target !== champ()) return; e.preventDefault(); e.stopPropagation();
    const b = rang().querySelector("[data-pe-c],[data-pe-n]"); if (b) b.click(); }, true);   /* la touche du clavier : la 1re cliente proposée */
  /* elle retouche le prénom : les clientes reviennent à la place des prestations */
  addEventListener("focusin", e => { if (!P || e.target !== champ()) return; if (P.cli || P.neuve) { P.cli = P.neuve = null; barre(); } clavierBientot(); }); addEventListener("focusout", () => { if (P) setTimeout(clavier, 60); });
  addEventListener("resize", () => { if (P) clavier(); });
  if (window.visualViewport) ["resize", "scroll"].forEach(x => visualViewport.addEventListener(x, clavier));
})();
