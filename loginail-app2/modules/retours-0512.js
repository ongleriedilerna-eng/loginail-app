/* ===== 05/12 (Marie, retours dictés sur l'appli) — chargé en dernier =====
   1. Planning : semaine (ou journée) fermée → le rond montre un cadenas FERMÉ foncé (avant : blanc sur blanc, on ne voyait rien).
   2. Liste d'attente : glisser une cliente vers la gauche → « Effacer » rouge ; rester appuyée → petit menu Proposer / Effacer de la liste.
   3. « Une place pour… » : « Lui envoyer » et « L'appeler » côte à côte (clairs) ; un seul bouton foncé « Elle a dit oui » ;
      « Proposer à la suivante » et « Elle a dit non » en simples mots → plus rien ne ressemble aux boutons du haut.
      Le titre « Une place pour Prénom Nom » reste sur UNE ligne (l'écriture rapetisse un peu si le nom est long).
   4. Importer mes clientes : 3e ligne « Les écrire à la main » (ouvre Nouvelle cliente).
   5. Nouvelle cliente : sous Notes, « Le temps qu'il lui faut » (Normal / + 15 / + 30 / + 45) et « Sa vie » (comme dans sa fiche),
      à toucher tout de suite. Rangés comme dans la fiche : notes = { v: 1, t, s: [{ q, r }] } (fiche.js) ; clientes.minutes_en_plus (temps-plus.js).
   Pour tous les salons, toutes les couleurs de l'appli. */
(function () {
  const E = document.getElementById("E"); if (!E || typeof S === "undefined") return;
  const h = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const vibre = g => { try { window.tic && tic(g || "choix"); } catch (_) {} };
  const reduit = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const POUB = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>';
  const BULLE = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v10H9l-4 3.5v-3.5H4z"/></svg>';
  const CRAYON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>';

  const st = document.createElement("style");
  st.textContent = `
/* 1 · cadenas fermé visible (le rond reste blanc, le cadenas est foncé) */
html.v9 body #E>.jc-rond.ferme{color:var(--n9-nuit,#1C2B4B)!important}

/* 2 · glisser pour effacer */
html.v9 #E .v9att .v9a-liste{position:relative}
html.v9 #E .v9att .v9a-l{background:#fff;z-index:1;touch-action:pan-y;will-change:transform;transition:transform .32s cubic-bezier(.2,.8,.2,1),background .15s}
html.v9 #E .v9att .v9a-l.r5-tenu{background:#F1F5FA;transition:transform .32s cubic-bezier(.2,.8,.2,1),background .3s}
html.v9 #E .v9att .v9a-l.r5-part{transition:height .26s ease,min-height .26s ease,padding .26s ease,opacity .2s;overflow:hidden;opacity:0}
html.v9 #E .r5-eff{position:absolute;right:0;z-index:0;display:flex;align-items:center;justify-content:center;gap:6px;width:96px;border:0;padding:0;background:#E5484D;color:#fff;font:500 15px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
html.v9 #E .r5-eff:active{background:#C93A3F}
.ep-menu [data-r5m="prop"]{order:1}.ep-menu [data-r5m="eff"]{order:2}

/* 3 · « Une place pour… » */
html.v9 #E .v9-pr h3.r5-ligne{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}
html.v9 #E .v9-pr .v9-pr-2{display:flex!important;gap:10px!important;margin-top:16px!important}
html.v9 #E .v9-pr .v9-pr-2>*{flex:1 1 0!important;min-width:0;height:50px!important;margin:0!important;border-radius:25px!important;border:0!important;background:var(--n9-past,#E3EEF9)!important;color:var(--n9-nuit,#1C2B4B)!important;font:500 16px Jost,sans-serif!important;gap:7px;display:flex!important;align-items:center;justify-content:center;text-decoration:none!important;white-space:nowrap;transition:transform .12s}
html.v9 #E .v9-pr .v9-pr-2>*:active{transform:scale(.96)}
html.v9 #E .v9-pr .v9-pr-fin .r5-bas{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:2px}
html.v9 #E .v9-pr .v9-pr-fin .r5-bas button{flex:none;height:44px!important;padding:0 6px!important;border-radius:12px!important;background:none!important;font:500 15.5px Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important}
html.v9 #E .v9-pr .v9-pr-fin .r5-bas button[data-v9pa="non"]{font-weight:400!important;color:var(--n9-gris,#6E7A8E)!important}
html.v9 #E .v9-pr .v9-pr-fin .r5-bas button:active{background:rgba(31,43,64,.06)!important}

/* 5 · Nouvelle cliente : le temps qu'il lui faut + sa vie */
html.v9 #E .r5-nv{margin-top:6px}
html.v9 #E .r5-nv .r5-k{display:block;font:500 20px Jost,sans-serif!important;letter-spacing:-.01em!important;text-transform:none!important;color:var(--n9-nuit,#1F2B40)!important;padding:30px 4px 10px!important;margin:0!important}
html.v9 #E .r5-tp{display:flex;gap:4px;background:#fff;border-radius:999px;padding:4px;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .r5-tp button{flex:1 1 0;min-width:0;height:40px;border:0;border-radius:999px;background:none;font:400 15px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap;cursor:pointer;transition:background .18s,color .18s}
html.v9 #E .r5-tp button.on{background:var(--n9-nuit,#1C2B4B);color:#fff}
html.v9 #E .r5-vie{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 #E .r5-vie>div{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 10px 6px 16px;box-sizing:border-box}
html.v9 #E .r5-vie>div+div::before{content:"";position:absolute;top:0;left:16px;right:0;border-top:.5px solid var(--n9-trait,#E6EBF2)}
html.v9 #E .r5-vie>div>span{flex:1;min-width:0;font:400 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
html.v9 #E .r5-vie input{flex:1;min-width:0;border:0;background:none;text-align:right;font:400 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);padding:8px 6px;outline:none}
html.v9 #E .r5-vie input::placeholder{color:#A9B2C0}
html.v9 #E .r5-on{display:flex;gap:2px;background:#F1F3F6;border-radius:999px;padding:3px;flex:none}
html.v9 #E .r5-on button{height:32px;min-width:48px;padding:0 10px;border:0;border-radius:999px;background:none;font:400 14px Jost,sans-serif;color:var(--n9-gris,#6E7A8E);cursor:pointer;transition:background .18s,color .18s}
html.v9 #E .r5-on button.on{background:var(--n9-nuit,#1C2B4B);color:#fff}
@media (max-width:350px){html.v9 #E .r5-tp button{font-size:13.5px}html.v9 #E .r5-on button{min-width:42px;padding:0 8px}html.v9 #E .v9-pr .v9-pr-2>*{font-size:15px!important}}
@media (prefers-reduced-motion:reduce){html.v9 #E .v9att .v9a-l,html.v9 #E .v9att .v9a-l.r5-part{transition:none}}`;
  document.head.appendChild(st);

  /* =====================================================================
     2. Liste d'attente : effacer (glisser à gauche, ou rester appuyée)
     ===================================================================== */
  /* même ordre que la liste (v9-clientes.js, ouvreAttente) */
  const triee = () => (window.__att ? window.__att.liste() : []).slice().sort((x, y) => String(x.jour).localeCompare(String(y.jour)) || String(x.cree_le || "").localeCompare(String(y.cree_le || "")));
  const prenomDe = a => String((a && a.prenom) || "").trim().split(" ")[0] || "Elle";
  const rouvre = () => { const v = E.querySelector('.vue.on [data-atp="voir"]') || E.querySelector('[data-atp="voir"]'); if (v) v.click(); else ferme(); };
  async function efface(i, ligne) {
    const a = triee()[i]; if (!a) return;
    if (ligne && !reduit()) { ligne.style.height = ligne.offsetHeight + "px"; ligne.getBoundingClientRect(); ligne.classList.add("r5-part"); ligne.style.height = "0px"; ligne.style.minHeight = "0px"; ligne.style.paddingTop = ligne.style.paddingBottom = "0px"; }
    E.querySelectorAll(".r5-eff").forEach(x => x.remove());
    try {
      const { error } = await sb.from("liste_attente").delete().eq("id", a.id); if (error) throw error;
      try { await window.__att.charge(true); } catch (_) {}
      vibre("succes");
      setTimeout(() => { if (E.querySelector(".fc .v9att")) rouvre(); rendu && rendu(); dit(`${prenomDe(a)} n’est plus en attente`); }, ligne && !reduit() ? 240 : 0);
    } catch (x) {
      if (ligne) { ligne.classList.remove("r5-part"); ligne.style.height = ligne.style.minHeight = ligne.style.paddingTop = ligne.style.paddingBottom = ""; ligne.style.transform = ""; }
      dit("Pas de connexion : réessaie");
    }
  }

  /* --- glisser --- */
  const OUV = -96; let G = null, MANGE = 0;
  const bouton = l => { const liste = l.parentElement; let b = liste.querySelector(".r5-eff");
    if (!b) { liste.insertAdjacentHTML("beforeend", `<button type="button" class="r5-eff">${POUB}Effacer</button>`); b = liste.querySelector(".r5-eff"); }
    b.style.top = l.offsetTop + "px"; b.style.height = l.offsetHeight + "px"; b.dataset.i = l.dataset.v9a; b.setAttribute("aria-label", "Effacer " + ((l.querySelector(".v9a-tx b") || {}).textContent || "") + " de la liste");
    return b; };
  const referme = (l, vite) => { if (!l) return; l.style.transition = vite ? "none" : ""; l.style.transform = ""; l.classList.remove("r5-ouv");
    setTimeout(() => { if (!E.querySelector(".v9att .v9a-l.r5-ouv")) E.querySelectorAll(".r5-eff").forEach(x => x.remove()); }, vite ? 0 : 320); };
  const ligneAtt = t => t && t.closest && t.closest(".fc .v9att .v9a-l[data-v9a]");
  E.addEventListener("pointerdown", e => {
    if (e.button) return; const l = ligneAtt(e.target);
    E.querySelectorAll(".v9att .v9a-l.r5-ouv").forEach(x => { if (x !== l) referme(x); });
    if (!l || e.target.closest(".r5-eff")) return;
    const x0 = l.classList.contains("r5-ouv") ? OUV : 0;
    G = { l, x: e.clientX, y: e.clientY, x0, dx: x0, sens: 0, h: [[e.clientX, e.timeStamp]] };
  }, { passive: true });
  E.addEventListener("pointermove", e => {
    if (!G) return; const dx = e.clientX - G.x, dy = e.clientY - G.y;
    if (!G.sens) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; G.sens = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (G.sens === "x") { annuleAppui(); try { G.l.setPointerCapture(e.pointerId); } catch (_) {} bouton(G.l); G.l.style.transition = "none"; } }
    if (G.sens !== "x") return;
    let v = G.x0 + dx; if (v > 0) v *= .2; if (v < OUV * 1.5) v = OUV * 1.5 + (v - OUV * 1.5) * .25;   /* un peu de résistance aux bords */
    G.dx = v; G.l.style.transform = `translateX(${v}px)`; G.h.push([e.clientX, e.timeStamp]); if (G.h.length > 5) G.h.shift();
  }, { passive: true });
  const lache = () => {
    if (!G) return; const g = G; G = null; if (g.sens !== "x") return;
    const [p0, p1] = [g.h[0], g.h[g.h.length - 1]], vit = p1[1] > p0[1] ? (p1[0] - p0[0]) / (p1[1] - p0[1]) : 0;   /* px par ms */
    const fin = g.dx + vit * 160;   /* là où l'élan l'emmène */
    g.l.style.transition = "";
    if (fin < OUV / 2) { g.l.style.transform = `translateX(${OUV}px)`; g.l.classList.add("r5-ouv"); vibre(); } else referme(g.l);
    MANGE = Date.now();   /* le doigt levé après un glissé n'ouvre pas « Proposer » */
  };
  E.addEventListener("pointerup", lache); E.addEventListener("pointercancel", lache);

  /* --- rester appuyée : petit menu (même look que l'appui long des clientes, epingle.js) --- */
  let T = null, X0 = 0, Y0 = 0, LIGNE = null;
  const annuleAppui = () => { clearTimeout(T); T = null; if (LIGNE) LIGNE.classList.remove("r5-tenu"); LIGNE = null; };
  const retireMenu = () => document.querySelectorAll(".ep-voile.r5,.ep-menu.r5").forEach(x => x.remove());
  function menu(l) {
    retireMenu(); const i = +l.dataset.v9a, a = triee()[i]; if (!a) return;
    const nom = (l.querySelector(".v9a-tx b") || {}).textContent || prenomDe(a), r = l.getBoundingClientRect(), prop = !!l.querySelector("[data-v9p]");
    document.body.insertAdjacentHTML("beforeend", `<div class="ep-voile r5"></div><div class="ep-menu r5" role="menu"><div class="ep-nom">${h(nom)}</div>`
      + (prop ? `<button data-r5m="prop" data-i="${i}">${BULLE}Proposer la place</button>` : "")
      + `<button data-r5m="eff" data-i="${i}" class="rouge">${POUB}Effacer de la liste</button></div>`);
    const m = document.querySelector(".ep-menu.r5"), mh = m.offsetHeight, bas = r.bottom + 8 + mh < innerHeight - 40;
    m.style.top = Math.max(60, Math.min(bas ? r.bottom + 8 : r.top - mh - 8, innerHeight - mh - 40)) + "px";
    m.style.left = Math.max(16, Math.min(r.left + 8, innerWidth - m.offsetWidth - 16)) + "px"; if (!bas) m.style.transformOrigin = "bottom left";
  }
  const debut = (l, x, y) => { annuleAppui(); LIGNE = l; X0 = x; Y0 = y; l.classList.add("r5-tenu");
    T = setTimeout(() => { T = null; l.classList.remove("r5-tenu"); MANGE = Date.now() + 400; vibre("moyen"); try { navigator.vibrate && navigator.vibrate(12); } catch (_) {} menu(l); }, 450); };
  document.addEventListener("touchstart", e => { const l = ligneAtt(e.target); if (!l || e.touches.length > 1 || e.target.closest("[data-v9p]")) return; debut(l, e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener("touchmove", e => { if (T && (Math.abs(e.touches[0].clientX - X0) > 8 || Math.abs(e.touches[0].clientY - Y0) > 8)) annuleAppui(); }, { passive: true });
  document.addEventListener("touchend", e => { if (T) annuleAppui(); else if (MANGE > Date.now() - 50 && e.cancelable && document.querySelector(".ep-menu.r5")) e.preventDefault(); }, { passive: false });
  document.addEventListener("touchcancel", annuleAppui, { passive: true });
  document.addEventListener("mousedown", e => { if (e.button || "ontouchstart" in window) return; const l = ligneAtt(e.target); if (l && !e.target.closest("[data-v9p]")) debut(l, e.clientX, e.clientY); });
  document.addEventListener("mousemove", e => { if (T && (Math.abs(e.clientX - X0) > 8 || Math.abs(e.clientY - Y0) > 8)) annuleAppui(); });
  document.addEventListener("mouseup", () => { if (T) annuleAppui(); });
  document.addEventListener("contextmenu", e => { if (ligneAtt(e.target)) e.preventDefault(); });

  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    /* le menu */
    if (t.closest(".ep-voile.r5")) { e.stopPropagation(); e.preventDefault(); retireMenu(); return; }
    const m = t.closest("[data-r5m]");
    if (m) { e.stopPropagation(); e.preventDefault(); const i = +m.dataset.i, k = m.dataset.r5m; retireMenu();
      const l = E.querySelector(`.fc .v9att .v9a-l[data-v9a="${i}"]`);
      if (k === "prop") { const p = l && l.querySelector("[data-v9p]"); if (p) p.click(); }
      else efface(i, l);
      return; }
    /* le bouton rouge derrière la ligne */
    const b = t.closest(".r5-eff");
    if (b) { e.stopPropagation(); e.preventDefault(); const i = +b.dataset.i; efface(i, E.querySelector(`.fc .v9att .v9a-l[data-v9a="${i}"]`)); return; }
    const l = ligneAtt(t);
    if (l && (Date.now() - MANGE < 450 || l.classList.contains("r5-ouv"))) { e.stopPropagation(); e.preventDefault(); if (l.classList.contains("r5-ouv") && Date.now() - MANGE >= 450) referme(l); return; }
    /* toucher ailleurs dans la fenêtre referme une ligne ouverte */
    if (!l && E.querySelector(".v9att .v9a-l.r5-ouv")) E.querySelectorAll(".v9att .v9a-l.r5-ouv").forEach(x => referme(x));
  }, true);

  /* =====================================================================
     3. « Une place pour… » : boutons rangés, titre sur une ligne
     ===================================================================== */
  const ajuste = h3 => { if (!h3 || !h3.isConnected) return; h3.style.fontSize = ""; let f = parseFloat(getComputedStyle(h3).fontSize) || 20;
    while (h3.scrollWidth > h3.clientWidth + 1 && f > 16) { f -= .5; h3.style.setProperty("font-size", f + "px", "important"); } };
  function proposer() {
    const pr = E.querySelector(".feuille .v9-pr"); if (!pr) return;
    const h3 = pr.querySelector("h3"); if (h3 && !h3.classList.contains("r5-ligne")) { h3.classList.add("r5-ligne"); }
    if (h3 && h3.dataset.r5t !== h3.textContent) { h3.dataset.r5t = h3.textContent; requestAnimationFrame(() => ajuste(h3)); }
    if (pr.dataset.r5) return; pr.dataset.r5 = "1";
    const env = pr.querySelector(".v9-pr-env"); let deux = pr.querySelector(".v9-pr-2");
    if (env) { if (!deux) { env.insertAdjacentHTML("afterend", '<div class="v9-pr-2"></div>'); deux = pr.querySelector(".v9-pr-2"); } deux.prepend(env); }
    const fin = pr.querySelector(".v9-pr-fin");
    if (fin && !fin.querySelector(".r5-bas")) { const s = fin.querySelector('[data-v9pa="suiv"]'), n = fin.querySelector('[data-v9pa="non"]');
      const bas = document.createElement("div"); bas.className = "r5-bas"; if (s) bas.appendChild(s); if (n) bas.appendChild(n); fin.appendChild(bas); }
  }
  addEventListener("resize", () => ajuste(E.querySelector(".feuille .v9-pr h3")));

  /* =====================================================================
     4. Importer : « Les écrire à la main »
     ===================================================================== */
  function importer() {
    const liste = E.querySelector(".fc .eg-imp .v9a-liste"); if (!liste || liste.querySelector("[data-r5-main]")) return;
    liste.insertAdjacentHTML("beforeend", `<div class="v9a-l" data-r5-main role="button" tabindex="0"><div class="v9a-av">${CRAYON}</div><div class="v9a-tx"><b>Les écrire à la main</b><span>Une par une</span></div><span class="eg-chev"></span></div>`);
  }
  addEventListener("click", e => {
    const l = e.target.closest && e.target.closest(".fc .eg-imp [data-r5-main]"); if (!l) return;
    e.stopPropagation(); e.preventDefault();
    if (typeof feuilleCliente === "function") feuilleCliente(null);
    else { const b = E.querySelector('.vue[data-p="cl"] [aria-label="Ajouter une cliente"]'); if (b) b.click(); }
  }, true);

  /* =====================================================================
     5. Nouvelle cliente : le temps qu'il lui faut + sa vie
     ===================================================================== */
  const VIE = [["couple", "En couple ?"], ["enfants", "Des enfants ?"], ["animal", "Un animal ?"], ["sport", "Fait du sport ?"], ["vacances", "Vacances bientôt ?"]];
  const PLUS = [0, 15, 30, 45];
  const neuve = () => { const ok = E.querySelector('.fc [data-a="cli-ok"]'); return ok && !ok.dataset.id ? ok : null; };
  function nouvelle() {
    const ok = neuve(), no = ok && E.querySelector(".fc #c-no"); if (!no || no.style.display === "none" || E.querySelector(".fc .r5-nv")) return;
    const k = t => `<div class="r5-k">${t}</div>`;
    no.insertAdjacentHTML("afterend", `<div class="r5-nv">${k("Le temps qu’il lui faut")}<div class="r5-tp" role="radiogroup" aria-label="Le temps qu’il lui faut">`
      + PLUS.map(m => `<button type="button" role="radio" data-r5tp="${m}" class="${m ? "" : "on"}" aria-checked="${!m}">${m ? "+ " + m : "Normal"}</button>`).join("") + `</div>`
      + k("Sa vie") + `<div class="r5-vie"><div><span>Son métier</span><input id="r5-metier" placeholder="Écrire" autocomplete="off" autocapitalize="sentences" maxlength="60"></div>`
      + VIE.map(([q, t]) => `<div><span>${t.replace(/ \?/, "&nbsp;?")}</span><div class="r5-on" data-r5q="${q}"><button type="button" data-r5r="oui">Oui</button><button type="button" data-r5r="non">Non</button></div></div>`).join("")
      + `</div></div>`);
  }
  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const tp = t.closest(".fc .r5-tp [data-r5tp]");
    if (tp) { e.stopPropagation(); e.preventDefault(); tp.parentElement.querySelectorAll("button").forEach(b => { const on = b === tp; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); }); vibre(); return; }
    const r = t.closest(".fc .r5-on [data-r5r]");
    if (r) { e.stopPropagation(); e.preventDefault(); const on = !r.classList.contains("on"); r.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("on")); r.classList.toggle("on", on); vibre(); return; }
  }, true);

  /* « Ajouter » : la note part au format de la fiche (le texte reste à l'écran), puis le temps en plus une fois la cliente créée */
  addEventListener("click", e => {
    const ok = e.target.closest && e.target.closest('.fc [data-a="cli-ok"]'); if (!ok || ok.dataset.id || !E.contains(ok)) return;
    const z = E.querySelector(".fc .r5-nv"), no = E.querySelector(".fc #c-no"); if (!z || !no) return;
    const s = [], met = (z.querySelector("#r5-metier").value || "").trim();
    if (met) s.push({ q: "travail", r: met.slice(0, 60) });
    z.querySelectorAll(".r5-on").forEach(g => { const b = g.querySelector("button.on"); if (b) s.push({ q: g.dataset.r5q, r: b.dataset.r5r }); });
    const plus = +((z.querySelector(".r5-tp .on") || {}).dataset || {}).r5tp || 0;
    const texte = no.value;
    if (s.length) { no.value = JSON.stringify({ v: 1, t: texte.trim(), s, fp: 0 }); setTimeout(() => { if (no.isConnected) no.value = texte; }, 0); }
    if (plus) {
      const avant = new Set((S.clientes || []).map(c => c.id)), pr = ((E.querySelector(".fc #c-p") || {}).value || "").trim().toLowerCase(), fin = Date.now() + 8000;
      const cherche = async () => {
        const c = (S.clientes || []).find(x => !avant.has(x.id) && String(x.prenom || "").trim().toLowerCase() === pr) || null;
        if (!c) { if (Date.now() < fin) setTimeout(cherche, 250); return; }
        const { error } = await sb.from("clientes").update({ minutes_en_plus: plus }).eq("id", c.id);
        if (!error) c.minutes_en_plus = plus;
      };
      setTimeout(cherche, 300);
    }
  }, true);

  /* ===================================================================== */
  let raf = 0;
  const tout = () => { raf = 0; try { proposer(); importer(); nouvelle(); } catch (x) { console.error(x); } };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(tout); }).observe(E, { childList: true, subtree: true });
  tout();
  window.__r5 = { triee, efface };   /* pour les essais */
})();
