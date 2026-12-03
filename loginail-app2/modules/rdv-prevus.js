/* ===== 03/12 (Marie : « Oui, la recopie ») : « Recopie ton ancien agenda » =====
   Pour la prothésiste qui arrive avec des rendez-vous déjà prévus dans Planity, Treatwell, Booksy, son iPhone ou un carnet.
   Un seul écran : on choisit le jour, on touche l'heure, on touche la cliente, on touche la prestation → posé. 3 touchers.
   On reste sur l'écran pour enchaîner ; l'heure suivante libre est proposée.
   Les rendez-vous sont enregistrés comme avec le « + » du Planning (même table, mêmes champs) : le SMS de rappel de la veille
   part pareil, si la cliente a un numéro. Ouvert par le bouton 2 de « Tes 3 premiers pas » (modules/premiers-pas.js, data-a="recopie"). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const JOURS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const MOISL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const st = document.createElement("style");
  st.textContent = `
#E .rp{position:absolute;inset:0;z-index:80;background:var(--creme,#F6F3EF);display:flex;flex-direction:column;transform:translateY(100%);transition:transform .38s cubic-bezier(.32,.72,0,1)}
#E .rp.on{transform:none}
#E .rp-h{padding:calc(env(safe-area-inset-top,0px) + 16px) 20px 0;position:relative;text-align:center}
#E .rp-h h2{margin:4px 40px 2px;font:700 19px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--noir,#1E1C1B)}
#E .rp-h p{margin:0 auto;max-width:300px;font-size:13px;line-height:1.4;color:var(--gris,#776D64)}
#E .rp-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);right:14px;width:36px;height:36px;border-radius:50%;border:0;background:#fff;display:grid;place-items:center;cursor:pointer;color:inherit}
#E .rp-x svg{width:14px;height:14px;stroke:currentColor;stroke-width:2.2;fill:none;stroke-linecap:round}
#E .rp-nb{display:block;margin:4px auto 0;font-size:13px;font-weight:500;color:var(--v-acc,#B5475E);min-height:20px;transition:transform .2s}
#E .rp-nb.pop{animation:rpnb .35s cubic-bezier(.3,1.6,.5,1)}
@keyframes rpnb{40%{transform:scale(1.12)}}
#E .rp-mois{margin:4px 0 6px;text-align:center;font-size:13px;color:var(--gris,#776D64)}
#E .rp-j{display:flex;gap:6px;overflow-x:auto;padding:0 16px 8px;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}
#E .rp-j::-webkit-scrollbar{display:none}
#E .rp-j button{flex:none;width:44px;height:54px;border-radius:14px;border:0;background:#fff;color:inherit;font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;scroll-snap-align:start;transition:transform .12s,background .18s,color .18s}
#E .rp-j button:active{transform:scale(.95)}
#E .rp-j button small{font-size:10.5px;color:var(--gris,#776D64)}
#E .rp-j button b{font-size:16px;font-weight:500}
#E .rp-j button i{font-style:normal;font-size:10px;height:12px;color:var(--v-acc,#B5475E)}
#E .rp-j button.on{background:var(--v-acc,#B5475E);color:#fff}
#E .rp-j button.on small,#E .rp-j button.on i{color:#fff}
#E .rp-c{flex:1;overflow-y:auto;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 86px);-webkit-overflow-scrolling:touch}
#E .rp-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#E .rp-g button{height:40px;border-radius:12px;border:1px solid rgba(30,28,27,.1);background:#fff;color:inherit;font:inherit;font-size:14.5px;cursor:pointer;transition:transform .12s,border-color .2s;padding:0 4px;overflow:hidden}
#E .rp-g button:active{transform:scale(.96)}
#E .rp-g button.suiv{border-color:var(--v-acc,#B5475E);box-shadow:0 0 0 1px var(--v-acc,#B5475E) inset}
#E .rp-g .pris{grid-column:1/-1;height:auto;min-height:40px;display:flex;align-items:center;gap:10px;padding:6px 12px;border-radius:12px;background:var(--v-rose,#F5E6E4);border-color:transparent;text-align:left;cursor:default}
#E .rp-g .pris b{font-weight:500;font-size:14px;flex:none}
#E .rp-g .pris span{font-size:13.5px;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .rp-g .pris.neuf{animation:rpin .45s cubic-bezier(.2,.8,.2,1)}
@keyframes rpin{from{opacity:0;transform:scale(.94)}}
#E .rp-autre{position:relative;display:block;width:max-content;margin:12px auto 0;border:0;background:none;font:inherit;font-size:13.5px;color:var(--gris,#776D64);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .rp-sms{margin:16px 6px 0;font-size:12.5px;line-height:1.45;color:#8A817A;text-align:center}
#E .rp-b{position:absolute;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 16px)}
#E .rp-b .btn{width:100%;height:48px}
#E .rp-voile{position:absolute;inset:0;z-index:81;background:rgba(30,28,27,.28);opacity:0;pointer-events:none;transition:opacity .25s}
#E .rp-voile.on{opacity:1;pointer-events:auto}
#E .rp-f{position:absolute;left:0;right:0;bottom:0;z-index:82;background:var(--creme,#F6F3EF);border-radius:24px 24px 0 0;padding:10px 16px calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateY(105%);transition:transform .34s cubic-bezier(.32,.72,0,1);max-height:82%;overflow-y:auto}
#E .rp-f.on{transform:none}
#E .rp-f .poi{width:36px;height:5px;border-radius:3px;background:rgba(30,28,27,.18);margin:0 auto 10px}
#E .rp-f h3{margin:0 0 10px;text-align:center;font:700 16px/1.25 LoginailTitre,Jost,sans-serif;color:var(--noir,#1E1C1B)}
#E .rp-f .lab2{text-align:left}
#E .rp-cl{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
#E .rp-cl button,#E .rp-pr button{border:1px solid rgba(30,28,27,.12);background:#fff;color:inherit;font:inherit;cursor:pointer;transition:transform .12s,background .18s,color .18s}
#E .rp-cl button{height:36px;padding:0 13px;border-radius:999px;font-size:14px}
#E .rp-cl button.on{background:var(--noir,#1E1C1B);color:#fff;border-color:transparent}
#E .rp-cl button.neuve{border-style:dashed;color:var(--gris,#776D64)}
#E .rp-cl button:active,#E .rp-pr button:active{transform:scale(.96)}
#E .rp-pr{display:grid;grid-template-columns:1fr 1fr;gap:8px;transition:opacity .2s}
#E .rp-pr.att{opacity:.4;pointer-events:none}
#E .rp-pr button{min-height:46px;padding:6px 10px;border-radius:14px;text-align:left;font-size:13.5px;line-height:1.25;display:flex;flex-direction:column;justify-content:center}
#E .rp-pr button span{font-size:11.5px;color:var(--gris,#776D64);margin-top:2px}
#E .rp-pr button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:transparent}
#E .rp-pr button.on span{color:#fff}
#E .rp-f .champ{margin:0}
@media (prefers-reduced-motion:reduce){#E .rp,#E .rp-f{transition:none}#E .rp-g .pris.neuf,#E .rp-nb.pop{animation:none}}`;
  document.head.appendChild(st);

  const j0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const plusJ = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const hx = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  const memeJour = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  let R = null;   /* l'état de l'écran */
  /* 03/12 : jamais les « Cliente d'exemple » (modules/exemples.js) : un rendez-vous posé sur l'une d'elles ne partirait pas au serveur */
  const vraies = () => (S.clientes || []).filter(c => !c.exemple && !String(c.id).startsWith("exemple-"));

  function duJour(d) {
    return (S.tous || []).filter(r => !r.exemple && r.statut !== "annule" && memeJour(new Date(r.debut), d))
      .map(r => { const a = new Date(r.debut), b = new Date(r.fin); return { r, m0: a.getHours() * 60 + a.getMinutes(), m1: b.getHours() * 60 + b.getMinutes() }; })
      .sort((x, y) => x.m0 - y.m0);
  }
  const nomDe = r => { const c = S.clientes.find(c => c.id === r.cliente_id); return c ? (c.prenom || nomCli(c)) : (r.titre || "Pris"); };
  const prestaDe = r => { const p = (S.prestations || []).find(p => p.id === r.prestation_id); return p ? p.nom : (r.titre || ""); };

  function ecran() {
    const z = document.createElement("div"); z.className = "rp"; z.innerHTML = `
      <div class="rp-h"><button class="rp-x" data-rp="x" aria-label="Fermer"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
        <h2>Recopie ton agenda</h2><p>Pour chaque rendez-vous : l'heure, la cliente, la prestation.</p>
        <span class="rp-nb" id="rp-nb"></span></div>
      <div class="rp-mois" id="rp-mois"></div>
      <div class="rp-j" id="rp-j"></div>
      <div class="rp-c"><div class="rp-g" id="rp-g"></div>
        <label class="rp-autre">Une autre heure<input type="time" id="rp-t" step="900" value="10:15" style="position:absolute;opacity:0;width:1px;height:1px"></label>
        <p class="rp-sms">La veille, le SMS de rappel part tout seul, comme pour tes autres rendez-vous.</p></div>
      <div class="rp-b"><button class="btn" data-rp="fini">J'ai fini</button></div>
      <div class="rp-voile" data-rp="ferme-f"></div>
      <div class="rp-f" id="rp-f"></div>`;
    E.appendChild(z); return z;
  }

  function jours() {
    const z = R.z.querySelector("#rp-j"), d0 = j0();
    z.innerHTML = Array.from({ length: 42 }, (_, i) => { const d = plusJ(d0, i), n = duJour(d).filter(x => x.r.cliente_id).length;
      return `<button data-rp-j="${i}" class="${memeJour(d, R.jour) ? "on" : ""}"><small>${i === 0 ? "auj." : JOURS[d.getDay()]}</small><b>${d.getDate()}</b><i>${n ? n : ""}</i></button>`; }).join("");
  }
  const nomJour = d => ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][d.getDay()] + " " + d.getDate() + " " + MOISL[d.getMonth()];

  function heures() {
    const pris = duJour(R.jour), g = R.z.querySelector("#rp-g"); let h = "", deja = new Set();
    R.z.querySelector("#rp-mois").textContent = nomJour(R.jour);
    const occupe = m => pris.find(x => m >= x.m0 && m < x.m1);
    let suiv = null;
    if (R.dernier && memeJour(R.dernier.jour, R.jour)) { for (let m = R.dernier.m1; m < 20 * 60; m += 15) if (!occupe(m)) { suiv = m; break; } }
    for (let m = 9 * 60; m < 19 * 60 + 30; m += 30) {
      const x = occupe(m);
      if (x) { if (deja.has(x)) continue; deja.add(x);
        h += `<div class="pris${R.neuf === x.r.id ? " neuf" : ""}"><b>${hx(x.m0)}</b><span>${esc(nomDe(x.r))}${prestaDe(x.r) ? ", " + esc(prestaDe(x.r)) : ""}</span></div>`; continue; }
      if (suiv != null && suiv < m && suiv > m - 30 && !h.includes(`data-rp-h="${suiv}"`)) h += `<button data-rp-h="${suiv}" class="suiv">${hx(suiv)}</button>`;
      h += `<button data-rp-h="${m}" class="${suiv === m ? "suiv" : ""}">${hx(m)}</button>`;
    }
    g.innerHTML = h; R.neuf = null;
    const n = (S.tous || []).filter(r => R.ajoutes.has(r.id)).length;
    R.z.querySelector("#rp-nb").textContent = n ? `${n} rendez-vous recopié${n > 1 ? "s" : ""}` : "";
  }

  function choisis(m) {
    R.m = m; R.cli = null; R.neuve = false; R.force = false;
    const f = R.z.querySelector("#rp-f"), P = prestasDispo();
    const cl = vraies().slice(0, 7);
    f.innerHTML = `<div class="poi"></div><h3>${nomJour(R.jour).replace(/ \d{4}$/, "")} à ${hx(m)}</h3>
      <input class="champ" id="rp-q" placeholder="Qui ? Tape la 1re lettre" autocomplete="off" autocapitalize="words">
      <div class="rp-cl" id="rp-cl">${puces(cl, "")}</div>
      <div id="rp-tel-z" hidden><div class="lab2">Son portable <small style="text-transform:none;letter-spacing:0;opacity:.6">pour le SMS de rappel</small></div><input class="champ" id="rp-tel" inputmode="tel" placeholder="06 12 34 56 78" autocomplete="off"></div>
      <div class="lab2">Prestation</div>
      <div class="rp-pr att" id="rp-pr">${P.map((p, i) => `<button data-rp-p="${i}">${esc(p.nom)}<span>${duree(p.duree || p.duree_min || 60)}</span></button>`).join("") || '<span class="sous">Ajoute d’abord tes prestations dans Réglages</span>'}</div>`;
    R.z.querySelector(".rp-voile").classList.add("on"); requestAnimationFrame(() => f.classList.add("on"));
  }
  function puces(l, q) {
    return l.map(c => `<button data-rp-c="${c.id}" class="${R.cli && R.cli.id === c.id ? "on" : ""}">${esc(nomCli(c))}</button>`).join("")
      + (q ? `<button class="neuve${R.neuve ? " on" : ""}" data-rp="neuve">Nouvelle : ${esc(q)}</button>` : "");
  }
  function filtre() {
    const q = R.z.querySelector("#rp-q").value.trim(), n = q.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
    const l = vraies().filter(c => nomCli(c).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").split(/\s+/).some(w => w.startsWith(n))).slice(0, 7);
    R.z.querySelector("#rp-cl").innerHTML = puces(q ? l : vraies().slice(0, 7), q);
  }
  const fermeF = () => { R.z.querySelector("#rp-f").classList.remove("on"); R.z.querySelector(".rp-voile").classList.remove("on"); const a = document.activeElement; if (a && a.blur) a.blur(); };

  async function pose(p) {
    if (R.envoi) return; R.envoi = true;
    try {
      let c = R.cli;
      if (!c && !R.neuve) return;
      if (!c && R.neuve) { const q = R.z.querySelector("#rp-q").value.trim().split(/\s+/);
        const tel = R.z.querySelector("#rp-tel").value.trim() || null;
        const { data, error } = await sb.from("clientes").insert({ prenom: q[0], nom: q.slice(1).join(" ") || null, telephone: tel }).select().single(); if (error) throw error;
        c = data; S.clientes.push(c); }
      const tp = window.plusCliente ? plusCliente(c) || 0 : 0;   /* 24/11 (D114) : le temps en plus de cette cliente */
      const dur = (p.duree || p.duree_min || 60) + tp, deb = new Date(R.jour); deb.setHours(0, R.m, 0, 0); const fin = new Date(+deb + dur * 60000);
      const gene = (S.tous || []).some(r => !r.exemple && r.statut !== "annule" && new Date(r.debut) < fin && new Date(r.fin) > deb);
      /* 25/11 (Marie) : on ne refuse pas, on prévient ; un 2e toucher l'ajoute quand même */
      if (gene && !R.force) { R.force = true; R.z.querySelectorAll("#rp-pr button").forEach(b => b.classList.remove("on")); dit("Déjà un rendez-vous à cette heure. Touche encore pour l’ajouter."); return; }
      const { data, error } = await sb.from("rendez_vous").insert({ cliente_id: c.id, prestation_id: p.id || null, titre: p.nom || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p.prix ?? null }).select().single();
      if (error) throw error;
      R.ajoutes.add(data.id); R.neuf = data.id; R.dernier = { jour: new Date(R.jour), m1: R.m + dur };
      await chargeVisites(); fermeF(); heures(); jours();
      const nb = R.z.querySelector("#rp-nb"); nb.classList.remove("pop"); void nb.offsetWidth; nb.classList.add("pop");
      dit(`${c.prenom || nomCli(c)} à ${hx(R.m)} ✓`);
    } catch (e) { console.error(e); dit("Oups, ça n’a pas marché. Réessaie."); }
    finally { R.envoi = false; }
  }

  window.ouvreRecopie = async function () {
    if (R && R.z.isConnected) return;
    try { await chargeVisites(); } catch (e) {}
    E.scrollTop = 0;   /* l'écran se pose toujours sur tout le téléphone */
    R = { jour: j0(), ajoutes: new Set(), z: ecran() }; jours(); heures();
    requestAnimationFrame(() => requestAnimationFrame(() => R.z.classList.add("on")));
  };

  E.addEventListener("change", e => { if (e.target.id === "rp-t" && e.target.value) { const [h, m] = e.target.value.split(":").map(Number); choisis(h * 60 + m); } });
  E.addEventListener("input", e => { if (e.target.id === "rp-q") { R.cli = null; R.neuve = false; filtre(); R.z.querySelector("#rp-pr").classList.add("att"); } });
  E.addEventListener("click", e => {
    if (!R || !R.z.isConnected || !R.z.contains(e.target)) return;
    const t = e.target.closest("button,[data-rp]"); if (!t) return; e.stopPropagation();
    const k = t.dataset.rp;
    if (k === "x" || k === "fini") { R.z.classList.remove("on"); setTimeout(() => { R.z.remove(); relitDerriere(); }, 380); if (k === "fini") dit("Bravo, ton planning est à jour"); return; }
    if (k === "ferme-f") return fermeF();
    if (k === "neuve") { R.cli = null; R.neuve = true; filtre(); R.z.querySelector("#rp-tel-z").hidden = false; R.z.querySelector("#rp-pr").classList.remove("att"); return; }
    if (t.dataset.rpJ != null) { R.jour = plusJ(j0(), +t.dataset.rpJ); R.dernier = null; jours(); heures(); return; }
    if (t.dataset.rpH != null) return choisis(+t.dataset.rpH);
    if (t.dataset.rpC) { R.cli = S.clientes.find(c => String(c.id) === t.dataset.rpC); R.neuve = false; R.z.querySelector("#rp-tel-z").hidden = true; R.z.querySelectorAll("#rp-cl button").forEach(b => b.classList.toggle("on", b === t)); R.z.querySelector("#rp-pr").classList.remove("att"); return; }
    if (t.dataset.rpP != null) { if (!R.cli && !R.neuve) return; R.z.querySelectorAll("#rp-pr button").forEach(b => b.classList.toggle("on", b === t)); pose(prestasDispo()[+t.dataset.rpP]); }
  }, true);
})();
/* le bouton 2 de « Tes 3 premiers pas » */
addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-a="recopie"]'); if (!b || !window.ouvreRecopie) return; e.preventDefault(); e.stopPropagation(); ouvreRecopie(); }, true);
