/* ===== 16/12 (Marie : « une cliente voulait que je lui commande une couleur… j'ai aucun endroit où me le rappeler ;
   un petit rond en mode notes, à côté de réservation, juste pour noter, pour acheter des trucs », puis « Oui, fais-la ») =====
   « MES NOTES », pour tous les salons :
   1 · un rond « notes » sur l'Accueil, à gauche de la cloche ; le petit chiffre = les notes pas encore faites
   2 · il ouvre « Mes notes » (fenêtre du bas, croix à droite) : on écrit, « Ajouter » ; « Pour une cliente » relie la note à une fiche
   3 · on touche le rond devant la note = c'est fait (barrée, elle descend dans « Fait ») ; « Effacer ce qui est fait »
   4 · une note reliée à une cliente s'affiche sur sa carte de l'Accueil (« Ensuite », « Demain »…) : on y pense le jour où elle vient
   Gardé sur le serveur : table notes_pro (serveur/sql/72-notes.sql), chaque pro ne voit que ses notes ; relu quand l'appli revient devant
   (notes écrites sur un autre appareil). Tant que la table n'existe pas : gardé dans le téléphone, puis envoyé tout seul dès qu'elle existe.
   Démo (?salon-essai) : dans le téléphone, avec 3 notes d'exemple. */
(function () {
  if (typeof VUES === "undefined") return;
  const CLE = "loginail-notes-v1";
  const DEMO = () => !!window.SB_DEMO;
  const uid = () => (typeof S !== "undefined" && S.user && S.user.id) || "";
  const cleLoc = () => DEMO() ? CLE : CLE + "-" + uid();
  const uuid = () => { try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (+c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> +c / 4).toString(16)); };
  const cli = cid => ((typeof S !== "undefined" && S.clientes) || []).find(c => c.id === cid);
  const nomC = c => c ? (typeof nomCli === "function" ? nomCli(c) : [c.prenom, c.nom].filter(Boolean).join(" ")) : "";
  const message = t => { if (typeof dit === "function") dit(t); };

  /* ---------- où sont gardées les notes ---------- */
  let NOTES = null, POUR_QUI = null, SERVEUR = false, CHARGE = null;
  const litLoc = () => { try { return JSON.parse(localStorage.getItem(cleLoc())) || []; } catch (e) { return []; } };
  const ecritLoc = L => { try { L.length ? localStorage.setItem(cleLoc(), JSON.stringify(L)) : localStorage.removeItem(cleLoc()); } catch (e) {} };
  const lit = () => NOTES || [];
  const ecrit = L => { NOTES = L; if (!SERVEUR) ecritLoc(L); };
  const deLigne = r => ({ id: r.id, t: r.texte, c: r.cliente_id || null, fait: !!r.fait });
  const versLigne = n => ({ id: n.id, texte: n.t, cliente_id: n.c || null, fait: !!n.fait, fait_le: n.fait ? new Date().toISOString() : null });
  const pasDeTable = e => !!e && (["42P01", "PGRST205", "PGRST204", "PGRST200"].includes(e.code) || /notes_pro/.test(e.message || ""));

  async function charge() {
    const qui = DEMO() ? "demo" : uid(); if (!qui) return;
    if (POUR_QUI !== qui) { POUR_QUI = qui; NOTES = null; SERVEUR = false; }   /* une autre pro s'est connectée sur ce téléphone */
    if (DEMO()) { if (!NOTES || !seme()) { graine(); NOTES = litLoc(); } return; }
    const loc = litLoc();
    try {
      const { data, error } = await sb.from("notes_pro").select("id,texte,cliente_id,fait,cree_le").order("cree_le", { ascending: false });
      if (POUR_QUI !== qui) return;
      if (error) { if (pasDeTable(error)) SERVEUR = false; else console.warn(error); if (!NOTES || !SERVEUR) NOTES = loc; return; }
      SERVEUR = true; let L = data.map(deLigne);
      /* les notes écrites quand la table n'existait pas encore : envoyées une par une (une fiche effacée entre-temps n'empêche pas les autres) */
      const reste = [];
      for (const n of loc.filter(n => !L.some(x => x.id === n.id))) {
        const { error: e2 } = await sb.from("notes_pro").insert(versLigne(n.c && !cli(n.c) ? Object.assign({}, n, { c: null }) : n));
        if (e2) reste.push(n); else L.unshift(n);
      }
      ecritLoc(reste); NOTES = L;
    } catch (e) { console.warn(e); if (!NOTES) NOTES = loc; }
  }
  const seme = () => { try { return !!localStorage.getItem(CLE + "-graine"); } catch (e) { return true; } };
  const recharge = () => { if (!CHARGE) CHARGE = charge().finally(() => { CHARGE = null; go(); const z = document.getElementById("nt-liste"); if (z) z.innerHTML = liste(); }); return CHARGE; };

  /* chaque changement : tout de suite à l'écran, puis sur le serveur ; si le serveur refuse (pas de réseau…), on le dit et on remet comme avant */
  async function envoie(f, annule) {
    if (!SERVEUR || DEMO()) return;
    try { const { error } = await f(sb.from("notes_pro")); if (error) throw error; }
    catch (e) { console.warn(e); annule && annule(); message("Pas de connexion, réessaie."); redessine(); }
  }

  /* démo : trois notes d'exemple, dont une pour la 1re cliente de demain (pour voir le rappel sur sa carte) */
  function graine() {
    if (localStorage.getItem(CLE + "-graine") || typeof S === "undefined" || !(S.rdv || []).length) return;
    const dem = new Date(); dem.setDate(dem.getDate() + 1);
    const r = [...(S.tous || []), ...(S.rdv || [])].filter(x => x.cliente_id && x.statut !== "annule" && new Date(x.debut).toDateString() === dem.toDateString())
      .sort((a, b) => a.debut.localeCompare(b.debut))[0];
    const L = [{ id: uuid(), t: "Racheter du top coat", fait: false }, { id: uuid(), t: "Limes 180/240", fait: false }];
    if (r) L.unshift({ id: uuid(), t: "Commander le rouge cerise", c: r.cliente_id, fait: false });
    ecritLoc(L); localStorage.setItem(CLE + "-graine", "1");
  }

  const SV = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC_NOTE = SV('<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>');
  const IC_CLI = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5"/></svg>';
  const COCHE = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  const st = document.createElement("style");
  st.textContent = `
#E .v-btns{display:flex;gap:10px;align-items:center}
#E .nt-b{position:relative}
#E .nt-b:active,#E .nt-ok:active,#E .nt-pour:active{transform:scale(.94);transition:transform .1s ease-out}
.nt h3{margin:0 0 14px;text-align:left}
.nt-ecrire{display:flex;gap:8px;align-items:center}
.nt-ecrire input{flex:1;min-width:0;height:48px;border:0;border-radius:16px;background:#fff;padding:0 14px;font:400 16px Jost,sans-serif;color:var(--n9-nuit,#1E2A44);outline:none}
.nt-ok{height:48px;padding:0 16px;border:0;border-radius:16px;background:var(--n9-nuit,#1E2A44);color:#fff;font:500 15px Jost,sans-serif}
.nt-ok:disabled{opacity:.35}
.nt-pour{margin:10px 0 0;display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px;border:0;border-radius:17px;background:#fff;color:var(--n9-nuit,#1E2A44);font:400 14px Jost,sans-serif}
.nt-pour.on{background:var(--n9-nuit,#1E2A44);color:#fff}
.nt-pour i{font-style:normal;opacity:.6;margin-left:2px}
.nt-cherche{margin-top:10px}
.nt-cherche input{width:100%;height:42px;border:0;border-radius:14px;background:#fff;padding:0 14px;font:400 16px Jost,sans-serif;outline:none;box-sizing:border-box}
.nt-res{margin-top:6px}
.nt-res button{display:block;width:100%;text-align:left;border:0;background:none;padding:10px 4px;font:400 15px Jost,sans-serif;color:var(--n9-nuit,#1E2A44);border-bottom:1px solid rgba(30,42,68,.07)}
.nt-k{margin:22px 0 4px;font:500 15px Jost,sans-serif;color:#8A94A6}
.nt-l{width:100%;border:0;background:none;text-align:left;font:inherit;color:inherit;margin:0;-webkit-tap-highlight-color:transparent;touch-action:manipulation;cursor:pointer;display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-bottom:1px solid rgba(30,42,68,.07);animation:nt-in .22s ease-out}
.nt-l:last-child{border-bottom:0}
.nt-c{flex:none;width:24px;height:24px;margin-top:1px;border-radius:50%;border:1.8px solid #B7C2D3;background:none;padding:0;display:grid;place-items:center;color:#fff;transition:background .15s,border-color .15s,transform .1s}
.nt-c svg{opacity:0;transform:scale(.6);transition:opacity .15s,transform .2s cubic-bezier(.2,.9,.3,1.2)}
.nt-l.fait .nt-c{background:var(--v-acc,#5B7AAA);border-color:var(--v-acc,#5B7AAA)}
.nt-l.fait .nt-c svg{opacity:1;transform:none}
.nt-l:active .nt-c{transform:scale(.88)}
.nt-tx{display:block;flex:1;min-width:0}
.nt-tx b{display:block;font:400 16px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1E2A44);word-wrap:break-word}
.nt-tx small{display:flex;align-items:center;gap:5px;margin-top:3px;font-size:13px;color:var(--v-acc,#5B7AAA)}
.nt-l.fait .nt-tx b{color:#9AA3B2;text-decoration:line-through}
.nt-l.fait .nt-tx small{color:#9AA3B2}
.nt-vide{padding:26px 0 8px;text-align:center;color:#8A94A6;font-size:14px;line-height:1.45}
.nt-eff{display:block;margin:14px auto 0;border:0;background:none;color:#8A94A6;font:400 14px Jost,sans-serif;padding:8px}
#E .nt-carte{display:flex;align-items:center;gap:8px;margin:12px 0 0;padding:10px 12px;border-radius:14px;background:var(--n9-fond,#EEF3F8);font:400 14px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1E2A44)}
#E .nt-carte+.ap-btns{margin-top:12px!important}
#E .nt-carte svg{flex:none;color:var(--v-acc,#5B7AAA)}
#E .nt-carte b{font-weight:500}
@keyframes nt-in{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){.nt-l{animation:none}.nt-c,.nt-c svg{transition:none}}`;
  document.head.appendChild(st);

  /* ---------- le rond de l'Accueil + la note sur la carte de la cliente ---------- */
  function pose() {
    const L = lit(), aFaire = L.filter(n => !n.fait).length;
    const btns = document.querySelector("#E .vue[data-p='acc'] .v-haut-acc .v-btns");
    if (btns) {
      let b = btns.querySelector(".nt-b");
      if (!b) { b = document.createElement("button"); b.className = "ai-b nt-b v9-bulle"; b.dataset.nt = "ouvre"; b.innerHTML = IC_NOTE; btns.prepend(b); }
      let bd = b.querySelector(".v-badge");
      if (aFaire && !bd) { bd = document.createElement("span"); bd.className = "v-badge"; b.appendChild(bd); }
      if (bd) { if (aFaire) { if (bd.textContent !== String(aFaire)) bd.textContent = aFaire; } else bd.remove(); }
      const lab = aFaire ? `Mes notes : ${aFaire} à faire` : "Mes notes";
      if (b.getAttribute("aria-label") !== lab) b.setAttribute("aria-label", lab);
    }
    document.querySelectorAll("#E .vue[data-p='acc'] .ap-carte[data-rdv]").forEach(k => {
      const r = [...(S.rdv || []), ...(S.tous || [])].find(x => x.id === k.dataset.rdv), ns = r && r.cliente_id ? L.filter(n => !n.fait && n.c === r.cliente_id) : [];
      /* 22/12 (D424) : la carte « Demain » parle de toute la journée : les notes de TOUTES ses clientes, chacune avec son prénom */
      const jour = k.querySelector(".ds"), J = jour ? jour.dataset.ds.split(",").map(i => [...(S.rdv || []), ...(S.tous || [])].find(x => x.id === i)).filter((x, i, T) => x && x.cliente_id && T.findIndex(y => y && y.cliente_id === x.cliente_id) === i) : [];
      const pour = J.map(x => [String(((S.clientes || []).find(c => c.id === x.cliente_id) || x.clientes || {}).prenom || "").replace(/^@+/, "").trim() || nomRdv(x), L.filter(n => !n.fait && n.c === x.cliente_id).map(n => n.t).join(", ")]).filter(p => p[1]);
      const tx = jour ? pour.map(p => p.join(" : ")).join(" / ") : ns.map(n => n.t).join(", "), z = k.querySelector(".nt-carte");
      if (!tx) { if (z) z.remove(); return; }
      if (z && z.dataset.tx === tx) return;
      const h = `${IC_NOTE.replace(/width="20" height="20"/, 'width="17" height="17"')}<span>${jour ? pour.map(p => `<b>Pour ${esc(p[0])} :</b> ${esc(p[1])}`).join("<br>") : `<b>Ta note :</b> ${esc(tx)}`}</span>`;
      const n = z || document.createElement("div"); n.className = "nt-carte"; n.dataset.nt = "ouvre"; n.dataset.tx = tx; n.innerHTML = h;
      if (!z) { const cl = k.querySelector(".ap-cli"); cl ? cl.after(n) : k.appendChild(n); }
    });
  }

  /* ---------- la fenêtre « Mes notes » ---------- */
  let POUR = null, CHERCHE = false;
  const ligne = n => { const c = n.c && cli(n.c);
    /* 20/12 (Marie : « si j'appuie juste sur la ligne, c'est censé barrer ») : toute la ligne est le bouton, pas seulement le rond */
    return `<button class="nt-l${n.fait ? " fait" : ""}" data-nt="coche" data-id="${esc(n.id)}" aria-pressed="${n.fait}"><span class="nt-c" aria-hidden="true">${COCHE}</span>
      <span class="nt-tx"><b>${esc(n.t)}</b>${c ? `<small>${IC_CLI}Pour ${esc(nomC(c))}</small>` : ""}</span></button>`; };
  function liste() {
    const L = lit(), a = L.filter(n => !n.fait), f = L.filter(n => n.fait);
    if (!L.length) return `<div class="nt-vide">Une couleur à commander, du matériel à racheter…<br>Note-le ici, tu ne l'oublieras plus.</div>`;
    return (a.length ? a.map(ligne).join("") : `<div class="nt-vide">Tout est fait.</div>`)
      + (f.length ? `<div class="nt-k">Fait</div>${f.map(ligne).join("")}<button class="nt-eff" data-nt="efface">Effacer ce qui est fait</button>` : "");
  }
  const pourBtn = () => { const c = POUR && cli(POUR);
    return c ? `<button class="nt-pour on" data-nt="pour">${IC_CLI}Pour ${esc(nomC(c))}<i>×</i></button>` : `<button class="nt-pour" data-nt="pour">${IC_CLI}Pour une cliente</button>`; };
  function resultats(q) {
    q = String(q || "").trim().toLowerCase(); const C = (S.clientes || []).filter(c => !q || nomC(c).toLowerCase().includes(q)).sort((a, b) => nomC(a).localeCompare(nomC(b))).slice(0, 5);
    return C.length ? C.map(c => `<button data-nt="choisit" data-id="${esc(c.id)}">${esc(nomC(c))}</button>`).join("") : `<div class="nt-vide" style="padding:12px 0">Aucune cliente à ce nom</div>`;
  }
  function ouvreNotes() {
    POUR = null; CHERCHE = false;
    ouvre(`<div class="nt"><h3>Mes notes</h3>
      <div class="nt-ecrire"><input id="nt-in" type="text" maxlength="300" enterkeyhint="done" autocomplete="off" autocapitalize="sentences" placeholder="Écris une note…" aria-label="Écris une note"><button class="nt-ok" data-nt="ajoute" disabled>Ajouter</button></div>
      <div id="nt-pour">${pourBtn()}</div><div id="nt-ch"></div>
      <div id="nt-liste" style="margin-top:14px">${liste()}</div></div>`);
    recharge();   /* une note écrite sur un autre appareil apparaît */
  }
  const redessine = () => { const z = document.getElementById("nt-liste"); if (z) z.innerHTML = liste(); pose(); };
  const majPour = () => { const p = document.getElementById("nt-pour"), c = document.getElementById("nt-ch"); if (p) p.innerHTML = pourBtn();
    if (c) c.innerHTML = CHERCHE ? `<div class="nt-cherche"><input id="nt-cl" type="text" autocomplete="off" placeholder="Son prénom…" aria-label="Chercher une cliente"><div class="nt-res" id="nt-res">${resultats("")}</div></div>` : ""; };
  function ajoute() {
    const i = document.getElementById("nt-in"), t = i && i.value.trim().slice(0, 300); if (!t) return;
    const n = { id: uuid(), t, c: POUR || null, fait: false }, pour = POUR;
    ecrit([n].concat(lit()));
    i.value = ""; POUR = null; CHERCHE = false; majPour(); redessine();
    const b = document.querySelector(".nt-ok"); if (b) b.disabled = true; i.focus();
    envoie(q => q.insert(versLigne(n)), () => { ecrit(lit().filter(x => x.id !== n.id));   /* pas enregistrée : le texte revient dans la case */
      const j = document.getElementById("nt-in"); if (j && !j.value) { j.value = t; POUR = pour; majPour(); const ok = document.querySelector(".nt-ok"); if (ok) ok.disabled = false; } });
  }

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-nt]"); if (!t) return;
    const k = t.dataset.nt; e.preventDefault(); e.stopPropagation();
    if (k === "ouvre") return ouvreNotes();
    if (k === "ajoute") return ajoute();
    if (k === "coche") { const L = lit(), n = L.find(x => x.id === t.dataset.id); if (!n) return; n.fait = !n.fait; ecrit(L);
      const l = t.closest(".nt-l"); if (l) { l.classList.toggle("fait", n.fait); l.setAttribute("aria-pressed", n.fait); }   /* la coche se voit tout de suite, la note descend juste après */
      setTimeout(redessine, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 450);
      envoie(q => q.update({ fait: n.fait, fait_le: n.fait ? new Date().toISOString() : null }).eq("id", n.id), () => { n.fait = !n.fait; ecrit(lit()); });
      return; }
    if (k === "efface") { const avant = lit(), ids = avant.filter(n => n.fait).map(n => n.id); ecrit(avant.filter(n => !n.fait)); redessine();
      envoie(q => q.delete().in("id", ids), () => ecrit(avant)); return; }
    if (k === "pour") { if (POUR) { POUR = null; CHERCHE = false; } else CHERCHE = !CHERCHE; majPour(); const c = document.getElementById("nt-cl"); if (c) c.focus(); return; }
    if (k === "choisit") { POUR = t.dataset.id; CHERCHE = false; majPour(); const i = document.getElementById("nt-in"); if (i) i.focus(); return; }
  }, true);
  document.addEventListener("input", e => {
    if (e.target.id === "nt-in") { const b = document.querySelector(".nt-ok"); if (b) b.disabled = !e.target.value.trim(); }
    if (e.target.id === "nt-cl") { const r = document.getElementById("nt-res"); if (r) r.innerHTML = resultats(e.target.value); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "nt-in" && !e.isComposing) { e.preventDefault(); ajoute(); } });

  /* l'Accueil se redessine souvent : on remet le rond et les notes des cartes après chaque dessin ;
     les notes sont lues dès que l'appli sait qui est connectée, puis relues quand l'appli revient devant */
  let att = 0;
  function go() { if (att) return; att = requestAnimationFrame(() => { att = 0;
    try { const qui = DEMO() ? "demo" : uid(); if (qui && !CHARGE && (qui !== POUR_QUI || (qui === "demo" && !seme() && (S.rdv || []).length))) recharge(); pose(); } catch (er) { console.warn(er); } }); }
  const E0 = document.getElementById("E");
  if (E0) new MutationObserver(go).observe(E0, { childList: true, subtree: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && POUR_QUI) recharge(); });
  /* 25/12 : une cliente supprimée (aide.js) emporte les notes reliées à elle */
  document.addEventListener("loginail-cliente-partie", e => { const id = e.detail && e.detail.id; if (!id || !NOTES) return; ecrit(NOTES.filter(n => n.c !== id)); redessine(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
