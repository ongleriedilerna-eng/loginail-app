/* ===== 22/12 (Marie : « tu mets écrire directement sur le planning […] elle l'écrit, et puis elle continue après ») : ÉCRIRE SUR SON PLANNING =====
   Son planning du Jour, tel quel (D400 : on garde son dessin). Elle touche une heure, elle écrit le prénom dans la case, touche la prestation :
   le rendez-vous est posé, et la case d'après se place toute seule à la suite. Un autre jour : on touche le jour en haut, on continue à écrire.
   La petite rangée au-dessus du clavier dit toujours quoi faire : l'heure (les 4 quarts), puis ses clientes, puis ses prestations.
   Le curseur ne quitte jamais une case entre deux rendez-vous : le clavier reste ouvert. window.ecrirePlanning({ fini }) l'ouvre. */
(function () {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style"), V = 'html.v9 body #E#E#E .vue[data-p="ag"]';
  st.textContent = `
html body #E#E#E#E.pe>:is(.ong,.v-fab,.md-bas,.jc-rond,.vf-bas,.v-idx,.d118-ret){display:none!important}
#E.pe .ppg,#E.pe .dc-in{display:none!important}
#E.pe .vue[data-p="ag"] .pap{padding-bottom:460px!important}
#E.pe .vue[data-p="ag"] .k .x-et{display:none!important}
html body #E#E#E#E.pe-serre .vue[data-p="ag"] .semaine{display:none!important}
#E .pe-fin{flex:none;height:36px;margin-left:auto;padding:0 16px;border:0;border-radius:999px;background:#fff;font:500 15px/36px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .pe-fin:active,#E .pe-r button:active{transform:scale(.97)}
#E .pe-cl{position:absolute;left:0;right:0;top:0;z-index:6;touch-action:pan-y}
#E .pe-b{position:absolute;left:70px;right:16px;z-index:7;box-sizing:border-box;min-height:40px;padding:0 12px;display:flex;align-items:center;gap:10px;border-radius:0;background:var(--n9-past,#DCEBFA);box-shadow:inset 3px 0 0 var(--v-acc,#2F4C7A);transition:top .24s cubic-bezier(.23,1,.32,1)}
#E .pe-b b{flex:none;font:400 14px/1 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);font-variant-numeric:tabular-nums}
#E .pe-b input{all:unset;flex:1;min-width:0;height:40px;font:500 17px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-text-fill-color:currentColor;cursor:text}
#E .pe-b input::placeholder{color:#7F93AD;-webkit-text-fill-color:#7F93AD;font-weight:400}
#E .pe-px{position:absolute;left:70px;top:300px;width:60px;height:30px;opacity:0;border:0;padding:0;font-size:16px;pointer-events:none}
#E .pe-r{position:absolute;left:0;right:0;bottom:var(--pe-kb,0px);z-index:60;display:flex;align-items:center;gap:8px;height:60px;box-sizing:border-box;padding:8px 14px;overflow-x:auto;scrollbar-width:none;background:var(--creme,#EEF3F8);box-shadow:0 -.5px 0 rgba(31,43,64,.1);transition:bottom .3s cubic-bezier(.32,.72,0,1)}
#E .pe-r::-webkit-scrollbar{display:none}
#E .pe-r button{flex:none;height:44px;padding:0 16px;border:0;border-radius:999px;background:#fff;font:400 16px/1 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap;cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
#E .pe-r button.on{background:var(--v-acc,#2F4C7A);color:#fff}
#E .pe-r span{flex:1;font-size:15px;text-align:center;color:var(--gris,#6E7A8E)}
#E .pe-x .btn{display:block;width:calc(100% - 32px);margin:18px 16px 0}
#E .pe-d{position:relative;height:192px;margin:16px 16px 0;border-radius:18px;background:#fff;overflow:hidden}
#E .pe-d u{display:block;height:56px;padding:0 0 0 14px;margin-top:0;font:400 13px/1 Jost,sans-serif;color:var(--gris,#6E7A8E);text-decoration:none;box-shadow:inset 0 .5px 0 rgba(31,43,64,.12);position:relative;top:18px;line-height:22px}
#E .pe-d i{position:absolute;left:62px;right:12px;height:54px;box-sizing:border-box;padding:8px 12px;background:var(--n9-past,#DCEBFA);box-shadow:inset 3px 0 0 var(--v-acc,#2F4C7A);font-style:normal;animation:pe-a .3s cubic-bezier(.23,1,.32,1) both}
#E .pe-d i b{display:block;font:500 16px/1.2 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}#E .pe-d i span{font:400 13px/1.3 Jost,sans-serif;color:var(--gris,#6E7A8E)}
#E .pe-d .d1{top:19px;animation-delay:1.1s}#E .pe-d .d2{top:75px;animation-delay:2s}
#E .pe-d em{position:absolute;left:190px;top:34px;width:26px;height:26px;border-radius:50%;background:var(--v-acc,#2F4C7A);opacity:0;animation:pe-t .5s cubic-bezier(.23,1,.32,1) .65s}
@keyframes pe-a{from{opacity:0;transform:translateY(-6px)}}@keyframes pe-t{0%{opacity:0;transform:scale(1.5)}50%{opacity:.45;transform:scale(1)}100%{opacity:0;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){#E .pe-d i,#E .pe-d em{animation:none}#E .pe-b,#E .pe-r{transition:none}}`;
  document.head.appendChild(st);

  const HT = m => `${Math.floor(m / 60)} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`;
  const plat = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const maju = s => s.trim().replace(/\s+/g, " ").replace(/(^|[\s'-])\p{L}/gu, x => x.toUpperCase());
  let P = null;   /* { m: la minute, cli, neuve, debut: la 1re heure touchée, fini, onglet } */
  const vue = () => E.querySelector('.vue.on[data-p="ag"]'), pap = () => { const v = vue(); return v && v.querySelector(".pap"); };
  const cases = () => [...(pap() || document).querySelectorAll(".pl[data-m]")];
  const jourM = d => { d = new Date(d); return d.getHours() * 60 + d.getMinutes(); };
  const duJour = () => (S.rdv || []).filter(r => r.statut !== "annule" && new Date(r.debut).toDateString() === S.jour.toDateString()).map(r => ({ a: jourM(r.debut), b: jourM(r.fin) || 1440 }));
  /* la 1re heure libre à partir de m (null : la journée est finie) */
  function libre(m) { const L = duJour(); for (let k = 0; k < 40; k++) { const x = L.find(r => m >= r.a && m < r.b); if (!x) break; m = x.b; } m = Math.ceil(m / 15) * 15; return m <= 20 * 60 ? m : null; }
  function yDe(m) { const L = cases(); if (!L.length) return null; const a = L[0], h = L.length > 1 ? L[1].offsetTop - a.offsetTop : a.offsetHeight; return a.offsetTop + (m - +a.dataset.m) / 30 * h; }
  const champ = () => E.querySelector(".pe-b input"), rang = () => E.querySelector(".pe-r");
  const clientes = () => (S.clientes || []).filter(c => !c.exemple && !String(c.id).startsWith("exemple-"));
  const prestas = () => typeof prestasDispo === "function" ? prestasDispo() : [];

  /* ---------- le clavier : la rangée se pose juste au-dessus ---------- */
  let KB = 0;
  const kbMesure = () => { const v = window.visualViewport; return v ? Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) : 0; };
  function clavier() { if (!P) return; if (window.scrollY || window.scrollX) window.scrollTo(0, 0);
    const f = document.activeElement, ecrit = f && (f === champ() || f.classList.contains("pe-px")), m = kbMesure();
    if (m > 80) KB = m;
    const prevu = window.__CLAV || (matchMedia("(pointer:coarse)").matches ? KB || (innerHeight > 740 ? 380 : 304) : 0);
    E.classList.toggle("pe-serre", !!ecrit && E.clientHeight < 620);   /* très petit iPhone : la ligne des jours se cache pendant qu'elle tape */
    E.style.setProperty("--pe-kb", (ecrit ? (m > 80 ? m : P.vu && !window.__CLAV ? 0 : prevu) : 0) + "px"); }
  let tkb; const clavierBientot = () => { clavier(); clearTimeout(tkb); tkb = setTimeout(() => { if (P) { P.vu = true; clavier(); montre(); } }, 900); };

  /* la case où elle écrit reste entre les jours et la rangée */
  function montre() { const p = pap(), b = p && p.querySelector(".pe-b"); if (!b) return; const r = rang().getBoundingClientRect(), t = p.getBoundingClientRect(), y = parseFloat(b.style.top), h = Math.max(80, r.top - t.top);
    const but = Math.max(0, y - Math.min(90, h / 3)); if (Math.abs(p.scrollTop - but) > 30 || y < p.scrollTop || y + b.offsetHeight > p.scrollTop + h) p.scrollTo({ top: but, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }

  /* ---------- la case et la rangée ---------- */
  function place() {   /* (re)pose la couche des touchers, la case et le bouton « J'ai fini » dans le planning tel qu'il vient d'être dessiné */
    const v = vue(), p = pap(); if (!P || !v || !p) return;
    v.classList.add("v9-replie");
    const k = v.querySelector(".k"); if (k && !k.querySelector(".pe-fin")) k.insertAdjacentHTML("beforeend", '<button class="pe-fin" type="button" data-pe="fini">J’ai fini</button>');
    if (!p.querySelector(".pe-cl")) { const c = document.createElement("div"); c.className = "pe-cl"; const L = cases(), d = L[L.length - 1]; c.style.height = (d ? d.offsetTop + d.offsetHeight : p.scrollHeight) + "px"; p.appendChild(c); }
    let b = p.querySelector(".pe-b");
    if (P.m == null) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("div"); b.className = "pe-b"; b.innerHTML = '<b></b><input placeholder="Prénom de la cliente" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Prénom de la cliente">'; p.appendChild(b); b.querySelector("input").value = P.txt || ""; }
    b.style.top = yDe(P.m) + "px"; b.querySelector("b").textContent = HT(P.m);
  }
  function rangee() {
    const r = rang(); if (!P || !r) return; let h = "";
    if (P.m == null) h = `<span>${P.plein ? "Journée remplie. Touche un autre jour" : "Touche une heure pour écrire"}</span>`;
    else if (P.cli || P.neuve) { const d = P.cli && (S.tous || []).filter(x => x.cliente_id === P.cli.id && x.prestation_id).sort((a, b) => a.debut < b.debut ? 1 : -1)[0], L = prestas().slice();
      if (d) L.sort((a, b) => (b.id === d.prestation_id) - (a.id === d.prestation_id));   /* celle de sa dernière visite en premier */
      P.pr = L; h = L.map((p, i) => `<button type="button" data-pe-p="${i}">${esc(p.nom)}</button>`).join("") || '<button type="button" data-pe-p="-1" class="on">Poser le rendez-vous</button>'; }
    else if (!(P.txt || "").trim()) { const q = Math.floor(P.m / 60) * 60; h = [0, 15, 30, 45].map(x => `<button type="button" data-pe-h="${q + x}" class="${q + x === P.m ? "on" : ""}">${HT(q + x)}</button>`).join(""); }
    else { const f = plat(P.txt.trim()), L = clientes().filter(c => { const n = plat(nomCli(c)); return n.startsWith(f) || n.split(/[\s-]+/).some(w => w.startsWith(f)); }).slice(0, 6);
      h = L.map(c => `<button type="button" data-pe-c="${esc(c.id)}">${esc(nomCli(c))}</button>`).join("") + (L.some(c => plat(nomCli(c)) === f) ? "" : `<button type="button" data-pe-n>Nouvelle : ${esc(maju(P.txt))}</button>`); }
    if (r.innerHTML !== h) { r.innerHTML = h; r.scrollLeft = 0; }
  }
  function ecrisA(m) {   /* la case va à cette heure, vide, le curseur dedans */
    P.m = m; P.cli = P.neuve = null; P.txt = ""; place(); rangee(); const i = champ(); if (i) { i.value = ""; i.focus({ preventScroll: true }); } clavierBientot(); montre();
  }
  function choisitCli(c, neuve) { P.cli = c; P.neuve = neuve; P.txt = c ? nomCli(c) : neuve; const i = champ(); if (i) i.value = P.txt; rangee(); }

  /* ---------- poser : tout de suite à l'écran, enregistré derrière, à la suite ---------- */
  let file = Promise.resolve(), no = 0;
  function pose(p) {
    const deb = new Date(S.jour); deb.setHours(0, P.m, 0, 0); let fin = new Date(+deb + ((p && +p.duree) || 60) * 60000); const cli = P.cli, neuve = P.neuve;
    let c = cli; if (!c) { c = { id: "pe-c" + ++no, prenom: neuve.split(" ")[0], nom: neuve.split(" ").slice(1).join(" ") || null }; S.clientes.push(c); }
    const r = { id: "pe-r" + ++no, cliente_id: c.id, clientes: { prenom: c.prenom, nom: c.nom, telephone: c.telephone || null }, prestation_id: (p && p.id) || null, titre: (p && p.nom) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p ? prixSuite(p.nom, p.prix ?? null, deb) : null, statut: "prevu", source: "manuel" };
    /* elle recopie de vraies heures : un rendez-vous qu'elle vient d'écrire s'arrête quand le suivant commence, et celui-ci s'arrête au suivant déjà posé */
    const raccourcis = (S.rdv || []).filter(x => P.ecrits.includes(x) && +new Date(x.debut) < +deb && +new Date(x.fin) > +deb); raccourcis.forEach(x => { x.fin = deb.toISOString(); });
    const apres = (S.rdv || []).filter(x => x.statut !== "annule" && +new Date(x.debut) > +deb && +new Date(x.debut) < +fin).map(x => +new Date(x.debut)); if (apres.length) { fin = new Date(Math.min(...apres)); r.fin = fin.toISOString(); }
    P.ecrits.push(r); S.rdv.push(r); if (S.tous) S.tous.push(r); P.n++;
    file = file.then(async () => { try {
      if (String(c.id).startsWith("pe-c")) { const { data, error } = await sb.from("clientes").insert({ prenom: c.prenom, nom: c.nom }).select().single(); if (error) throw error; const vieux = c.id; Object.assign(c, data); (S.rdv || []).concat(S.tous || []).forEach(x => { if (x.cliente_id === vieux) x.cliente_id = c.id; }); }
      const { data, error } = await sb.from("rendez_vous").insert({ cliente_id: c.id, prestation_id: r.prestation_id, titre: r.titre, debut: r.debut, fin: r.fin, prix: r.prix }).select("id").single(); if (error) throw error; r.id = data.id;
      for (const x of raccourcis) { const { error: e2 } = await sb.from("rendez_vous").update({ fin: x.fin }).eq("id", x.id); if (e2) throw e2; }
      const w = new Date(S.lundi), t = +new Date(r.debut); if (t >= +w && t < +plusJours(w, 7) && !S.rdv.some(x => x.id === r.id)) { S.rdv.push(r); rendu(); }   /* la semaine relue pendant l'enregistrement */
    } catch (e) { console.error(e); const enl = L => { const i = (L || []).indexOf(r); if (i >= 0) L.splice(i, 1); }; enl(S.rdv); enl(S.tous); dit(`${c.prenom} n’a pas été enregistrée. Réessaie.`); rendu(); } });
    const m = libre(jourM(fin) || 1440); P.plein = m == null; P.m = m; P.cli = P.neuve = null; P.txt = "";
    rendu(); if (m == null) { rangee(); const i = document.activeElement; if (i && i.blur) i.blur(); clavier(); } else ecrisA(m);
  }

  /* l'appli redessine le planning (un jour touché, une synchro) : le curseur attend dans une case invisible, puis revient. Le clavier ne bouge pas. */
  const r0 = rendu; rendu = function () {
    const ici = P && document.activeElement && (document.activeElement === champ() || document.activeElement.classList.contains("pe-px")), p = P && pap(), y = p ? p.scrollTop : 0, j = P && P.jour;
    if (ici) E.querySelector(".pe-px").focus({ preventScroll: true });
    const v = r0.apply(this, arguments);
    if (P) { const neuf = j !== S.jour.toDateString(); if (S.onglet !== "ag") { quitte(); return v; }
      if (neuf) { P.jour = S.jour.toDateString(); P.plein = false; P.cli = P.neuve = null; P.txt = ""; P.m = P.debut == null ? null : libre(P.debut); P.plein = P.debut != null && P.m == null; }
      place(); rangee(); const q = pap(); if (q && !neuf) q.scrollTop = y; if (ici && champ()) champ().focus({ preventScroll: true }); if (neuf) montre(); }
    return v; };

  function quitte() {
    if (!P) return; const f = P.fini, n = P.n; P = null; const i = document.activeElement; if (i && i.blur) i.blur(); E.classList.remove("pe", "pe-serre"); E.style.removeProperty("--pe-kb");
    E.querySelectorAll(".pe-r,.pe-px,.pe-b,.pe-cl,.pe-fin").forEach(x => x.remove()); const v = vue(); if (v) v.classList.remove("v9-replie");
    file.then(() => { try { relitDerriere(); } catch (e) {} if (f) f(n); });
    if (n) dit(n > 1 ? `${n} rendez-vous ajoutés ✓` : "Rendez-vous ajouté ✓");
  }
  /* 22/12 (Marie : « je veux pas quand même que ça aille direct dans un planning ») : d'abord, on montre le geste ; elle entre quand elle veut */
  function explique(o) {
    ouvre(`<div class="v9s pe-x"><div class="v9s-tete"><h3>Écris sur ton planning</h3><p>Touche une heure, écris son prénom, choisis la prestation. La suivante se place toute seule.</p></div>
      <div class="pe-d" aria-hidden="true"><u>9 h</u><u>10 h</u><u>11 h</u><i class="d1"><b>Inès</b><span>Pose gel</span></i><i class="d2"><b>Sarah</b><span>Remplissage</span></i><em></em></div>
      <button class="btn" type="button" data-pe-go>Ouvrir mon planning</button></div>`);
    const b = E.querySelector(".fc [data-pe-go]"); if (b) b.onclick = e => { e.stopPropagation(); window.ecrirePlanning(Object.assign({}, o, { direct: true })); };
  }
  window.ecrirePlanning = function (o) {
    if (P) return; o = o || {}; if (!o.direct) return explique(o); try { ferme(); } catch (e) {}
    if (!S.jour) S.jour = new Date(); S.onglet = "ag"; if (window.__agVue) window.__agVue("jour", S.jour);
    P = { m: null, n: 0, ecrits: [], fini: o.fini, jour: S.jour.toDateString() }; E.classList.add("pe");
    E.insertAdjacentHTML("beforeend", '<input class="pe-px" tabindex="-1" aria-hidden="true"><div class="pe-r"></div>'); rendu(); clavier();
  };

  addEventListener("mousedown", e => { if (P && e.target.closest && e.target.closest(".pe-r button,.pe-cl,.semaine button") && document.activeElement && document.activeElement.tagName === "INPUT") e.preventDefault(); }, true);
  addEventListener("click", e => {
    if (!P || !e.target.closest) return; const t = e.target, stop = () => { e.stopPropagation(); e.preventDefault(); };
    if (t.closest(".pe-fin")) { stop(); return quitte(); }
    if (t.closest(".pe-cl")) { stop(); const L = cases(), y = e.clientY; let x = L.find(l => { const b = l.getBoundingClientRect(); return y >= b.top && y < b.bottom; }) || L[L.length - 1]; if (!x) return;
      const m = libre(+x.dataset.m); if (m == null) return; P.debut = P.debut == null || m < P.debut ? m : P.debut; return ecrisA(m); }
    const b = t.closest(".pe-r button"); if (!b) return; stop();
    if (b.dataset.peH) return ecrisA(+b.dataset.peH);
    if (b.dataset.peC) return choisitCli(clientes().find(c => String(c.id) === b.dataset.peC));
    if (b.dataset.peN != null) return choisitCli(null, maju(P.txt));
    if (b.dataset.peP) return pose((P.pr || [])[+b.dataset.peP]);
  }, true);
  addEventListener("input", e => { if (P && e.target === champ()) { P.txt = e.target.value; P.cli = P.neuve = null; rangee(); } }, true);
  addEventListener("keydown", e => { if (!P || e.key !== "Enter" || e.target !== champ()) return; e.preventDefault(); e.stopPropagation();
    const b = rang().querySelector(".pe-r [data-pe-c],.pe-r [data-pe-n]"); if (b) b.click(); }, true);   /* la touche du clavier : la 1re cliente proposée */
  /* revenu tout en haut, l'appli redéplie le grand mois : pas pendant qu'elle écrit (la case passerait sous le clavier) */
  addEventListener("scroll", () => { if (P) requestAnimationFrame(() => { const v = P && vue(); if (v) v.classList.add("v9-replie"); }); }, { capture: true, passive: true });
  addEventListener("focusin", () => { if (P) clavierBientot(); }); addEventListener("focusout", () => { if (P) setTimeout(clavier, 60); });
  if (window.visualViewport) ["resize", "scroll"].forEach(x => visualViewport.addEventListener(x, clavier));
})();
