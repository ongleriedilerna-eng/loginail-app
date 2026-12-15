/* ===== 15/12 (Marie) : « Rdv perso code couleur pour chaque truc perso et pour chaque prestation. Ça ira dans « Mes prestations » » =====
   1 · Mon site › Mes prestations, onglet Prestations : un rond de couleur devant chaque prestation ; on le touche → 12 couleurs, on choisit.
   2 · Juste en dessous, « Rendez-vous perso » : chaque rendez-vous perso (Dentiste, Pause déjeuner…) a sa couleur, et on peut en ajouter.
   3 · Le Planning (Jour et Semaine) prend la couleur de la prestation, ou celle du rendez-vous perso (le cadenas de D268 reste).
   Les options (petits plus) n'ont pas de couleur : elles vont avec une prestation, elles n'ont pas leur case dans le Planning.
   « Partager mes dispos » ne change pas (c'est ce que voient les clientes).
   MAQUETTE À TESTER : les couleurs sont gardées dans le téléphone (localStorage), pas encore sur le serveur.
   Chargé après perso-visible.js ; ne touche qu'au dessin. */
(function () {
  /* rangées pour que les couleurs données au départ soient bien différentes l'une de l'autre */
  const PAL = [["Rose", "#F4B6C2"], ["Lagon", "#A6D7DD"], ["Miel", "#F1D58E"], ["Lavande", "#CDBEF0"], ["Menthe", "#BFE3C6"], ["Pêche", "#F7C59F"],
    ["Ciel", "#B7CDF1"], ["Lilas", "#E5BCE8"], ["Sauge", "#A8CBB1"], ["Framboise", "#E893AC"], ["Sable", "#DFCDB6"], ["Gris", "#CACACF"]];
  const CLE = "loginail-couleurs-1512";
  const plat = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let M = { c: {}, perso: [] };
  try { const g = JSON.parse(localStorage.getItem(CLE) || "null"); if (g && g.c) M = { c: g.c, perso: g.perso || [] }; } catch (e) {}
  const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(M)); } catch (e) {} };
  /* sans choix : une couleur fixe tirée du nom (toujours la même pour le même nom) */
  const deNom = n => { const p = plat(n); let h = 7; for (const ch of p) h = (h * 31 + ch.codePointAt(0)) >>> 0; return PAL[h % PAL.length][1]; };
  const couleur = n => M.c[plat(n)] || deNom(n);
  const S_ = () => { try { return S; } catch (e) { return null; } };

  /* les rendez-vous perso connus : ceux qu'elle a ajoutés ici + ceux de son Planning (pas les « Fermé… ») */
  function persos() {
    const vus = new Set(), out = [];
    const met = n => { const t = String(n || "").trim(), p = plat(t); if (!t || vus.has(p) || /^ferm/.test(p)) return; vus.add(p); out.push(t); };
    M.perso.forEach(met);
    const s = S_(); if (s && s.rdv) s.rdv.filter(r => !r.cliente_id && r.statut !== "annule").forEach(r => met(r.titre));
    return out;
  }

  const st = document.createElement("style"); st.id = "couleurs-presta";
  const J = 'html.v9 body #E#E#E#E#E#E .vue[data-p="ag"] .pap .pr[data-rdv]', W = 'html.v9 body #E#E#E#E#E#E .vue[data-p="ag"] .av-g .av-b[data-rdv]';
  st.textContent = `
#E .cp-pt{flex:none;position:relative;width:22px;height:22px;margin:0 12px 0 0;padding:0;border:0;border-radius:50%;background:var(--cp);box-shadow:inset 0 0 0 1px rgba(30,28,27,.10);cursor:pointer;transition:transform .15s,background .2s}
#E .cp-pt::after{content:"";position:absolute;inset:-11px}
#E .cp-pt:active{transform:scale(.88)}
#E .cp-pal{display:flex;flex-wrap:wrap;gap:10px;padding:6px 4px 14px 34px;animation:cp-in .18s ease-out both}
#E .cp-pal button{position:relative;width:32px;height:32px;border-radius:50%;border:0;padding:0;background:var(--cp);box-shadow:inset 0 0 0 1px rgba(30,28,27,.10);cursor:pointer;transition:transform .12s}
#E .cp-pal button:active{transform:scale(.9)}
#E .cp-pal button.on{box-shadow:0 0 0 2px var(--v-c,#fff),0 0 0 4px var(--v-fonce,#1E1C1B)}
#E .cp-pal button.on::after{content:"";position:absolute;inset:8px;background:var(--v-fonce,#1E1C1B);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/contain no-repeat}
@keyframes cp-in{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){#E .cp-pal{animation:none}}
#E .cp-perso{margin-top:26px}
#E .cp-perso .cs-st{display:block!important}
#E .cp-l{display:flex;align-items:center;min-height:54px;padding:0;font-size:15px;border-bottom:1px solid rgba(30,28,27,.07)}
#E .cp-l:last-child{border-bottom:0}
#E .cp-l span{flex:1;min-width:0;overflow-wrap:anywhere}
#E .cp-l small{flex:none;margin-left:10px;font-size:12px;color:var(--v-doux,#8A847E)}
#E .cp-aj{display:block;width:100%;min-height:46px;margin:10px 0 0;border:0;border-radius:16px;background:#fff;font:inherit;font-size:14.5px;color:var(--v-fonce,#1E1C1B);cursor:pointer}
#E .cp-form{display:flex;gap:8px;margin:10px 0 0}
#E .cp-form input{flex:1;min-width:0;height:46px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;padding:0 14px;font:inherit;font-size:16px;outline:0;color:inherit}
#E .cp-form input:focus{border-color:var(--v-fonce,#1E1C1B)}
#E .cp-form button{flex:none;height:46px;padding:0 18px;border:0;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:14.5px;cursor:pointer}
#E .fc:has([data-pr-q]:not(:placeholder-shown)) .cp-perso{display:none}
/* le Planning : la couleur de la prestation / du perso (passé = la même, en très pâle) */
${J}[style*="--cp"]:not(.eg-passe):not(.barre),${W}[style*="--cp"]:not(.eg-passe){background:var(--cp)!important;box-shadow:none!important}
${J}[style*="--cp"].eg-passe:not(.barre),${W}[style*="--cp"].eg-passe{background:color-mix(in srgb,var(--cp) 38%,#fff)!important}
${J}[style*="--cp"]:not(.eg-passe) :is(b,strong,span,small):not(.en-ligne),${W}[style*="--cp"]:not(.eg-passe) *{color:#2A2326!important}
${W}[style*="--cp"]:not(.bloc)::after{background:color-mix(in srgb,var(--cp) 55%,#2A2326)!important}
${J}[style*="--cp"]:not(.v-bloc)::before{background:color-mix(in srgb,var(--cp) 55%,#2A2326)!important}
`;
  document.head.appendChild(st);

  /* ---------- le Planning ---------- */
  function nomDe(r) {
    if (!r || /^Ferm/.test(r.titre || "")) return null;
    if (!r.cliente_id) return r.titre || null;
    const s = S_(), p = s && s.prestations && s.prestations.find(x => x.id === r.prestation_id);
    return (p && p.nom) || r.titre || null;
  }
  function peint() {
    const s = S_(); if (!s || !s.rdv) return;
    E.querySelectorAll('.vue[data-p="ag"] .pap .pr[data-rdv], .vue[data-p="ag"] .av-g .av-b[data-rdv]').forEach(el => {
      const n = nomDe(s.rdv.find(x => x.id === el.dataset.rdv)), c = n ? couleur(n) : "";
      if (el.style.getPropertyValue("--cp") !== c) { if (c) el.style.setProperty("--cp", c); else el.style.removeProperty("--cp"); }
    });
  }

  /* ---------- Mes prestations ---------- */
  const rond = (n, quoi) => `<button type="button" class="cp-pt" data-cp="${esc(n)}" style="--cp:${couleur(n)}" aria-label="Couleur de ${esc(quoi)} dans le Planning"></button>`;
  const ligneNom = l => { const t = l.querySelector(".t"), n = t && t.firstChild; return n && n.nodeType === 3 ? n.textContent.trim() : ""; };
  function habille() {
    const fc = E.querySelector(".feuille .fc.v9-pr2"); if (!fc) return;
    const sec = fc.querySelector('[data-cs-sec="presta"]'); if (!sec) return;
    sec.querySelectorAll(".ligne[data-cs-p]").forEach(l => {
      const n = ligneNom(l); if (!n) return;
      const b = l.querySelector(":scope>.cp-pt");
      if (!b) l.insertAdjacentHTML("afterbegin", rond(n, n));
      else if (b.dataset.cp !== n) b.dataset.cp = n;
    });
    fc.querySelectorAll(".cp-pt").forEach(b => { const c = couleur(b.dataset.cp); if (b.style.getPropertyValue("--cp") !== c) b.style.setProperty("--cp", c); });
    const sp = sec.querySelector(".cs-sp"); if (sp && !sp.dataset.cp) { sp.dataset.cp = "1"; sp.textContent = sp.textContent.trim() + " Touche le rond pour choisir sa couleur dans le Planning."; }
    if (!sec.querySelector(".cp-perso")) sec.insertAdjacentHTML("beforeend", blocPerso());
  }
  function blocPerso() {
    const l = persos();
    return `<div class="cp-perso"><div class="cs-st">Rendez-vous perso</div><p class="cs-sp">Ce qui bloque ton Planning sans cliente : dentiste, pause, école… Chacun sa couleur.</p>
      <div class="liste cp-liste">${l.length ? l.map(n => `<div class="cp-l">${rond(n, n)}<span>${esc(n)}</span></div>`).join("") : `<div class="cp-l"><span style="color:var(--v-doux,#8A847E)">Pas encore de rendez-vous perso.</span></div>`}</div>
      <button type="button" class="cp-aj">+ Ajouter un rendez-vous perso</button></div>`;
  }
  const refait = () => { const z = E.querySelector(".feuille .fc.v9-pr2 .cp-perso"); if (z) z.outerHTML = blocPerso(); };
  function ouvrePal(b) {
    const l = b.closest(".ligne,.cp-l"), deja = l && l.nextElementSibling && l.nextElementSibling.classList.contains("cp-pal");
    E.querySelectorAll(".cp-pal").forEach(x => x.remove()); if (!l || deja) return;
    const n = b.dataset.cp, c = couleur(n);
    l.insertAdjacentHTML("afterend", `<div class="cp-pal" data-cp="${esc(n)}" role="radiogroup" aria-label="Couleur de ${esc(n)}">${PAL.map(([nm, h]) => `<button type="button" role="radio" style="--cp:${h}" data-h="${h}" aria-label="${nm}" aria-checked="${h === c}"${h === c ? ' class="on"' : ""}></button>`).join("")}</div>`);
  }

  /* touchers : avant ceux de la liste (sinon toucher le rond ouvrirait la fiche de la prestation) */
  addEventListener("click", e => {
    const t = e.target; if (!t.closest || !t.closest("#E .feuille")) return;
    const pt = t.closest(".cp-pt"); if (pt) { e.preventDefault(); e.stopPropagation(); ouvrePal(pt); return; }
    const h = t.closest(".cp-pal [data-h]");
    if (h) { e.preventDefault(); e.stopPropagation(); const pal = h.parentNode, n = pal.dataset.cp; M.c[plat(n)] = h.dataset.h; garde();
      E.querySelectorAll(".cp-pt").forEach(b => { if (plat(b.dataset.cp) === plat(n)) b.style.setProperty("--cp", h.dataset.h); });
      pal.querySelectorAll("[data-h]").forEach(x => { const on = x === h; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); });
      setTimeout(() => pal.remove(), 260); peint(); return; }
    if (t.closest(".cp-aj")) { e.preventDefault(); e.stopPropagation(); const a = t.closest(".cp-aj");
      a.outerHTML = `<form class="cp-form"><input enterkeyhint="done" autocapitalize="sentences" placeholder="Ex. : Dentiste, École, Sport" aria-label="Nom du rendez-vous perso"><button type="submit">Ajouter</button></form>`;
      setTimeout(() => { const i = E.querySelector(".cp-form input"); if (i) i.focus(); }, 30); return; }
    if (t.closest(".cp-form")) e.stopPropagation();
  }, true);
  /* le rond et la palette ne lancent pas le glissé ni l'appui de la ligne */
  ["pointerdown", "touchstart", "mousedown"].forEach(k => addEventListener(k, e => { if (e.target.closest && e.target.closest("#E .feuille :is(.cp-pt,.cp-pal,.cp-form)")) e.stopPropagation(); }, { capture: true, passive: true }));
  document.addEventListener("submit", e => {
    const f = e.target.closest && e.target.closest(".cp-form"); if (!f) return; e.preventDefault();
    const n = f.querySelector("input").value.replace(/\s+/g, " ").trim();
    if (n) { if (!persos().some(x => plat(x) === plat(n))) { M.perso.push(n.charAt(0).toUpperCase() + n.slice(1)); garde(); } }
    attribue(); refait();
    if (n) { const b = [...E.querySelectorAll(".cp-perso .cp-pt")].find(x => plat(x.dataset.cp) === plat(n)); if (b) ouvrePal(b); }
  }, true);

  /* au départ, chaque prestation puis chaque perso reçoit une couleur PAS ENCORE PRISE (gardée tout de suite) ; après 12, on recommence */
  function attribue() {
    const s = S_(); if (!s) return;
    const LP = window.LOGI_PRESTA, noms = (s.prestations || []).filter(p => !(LP && LP.estPlus && LP.estPlus(p))).map(p => p.nom).concat(persos()), pris = new Set(Object.values(M.c)); let neuf = false;
    noms.forEach(n => { const k = plat(n); if (!k || M.c[k]) return; const libre = PAL.find(([, h]) => !pris.has(h)); const h = libre ? libre[1] : deNom(n); M.c[k] = h; pris.add(h); neuf = true; });
    if (neuf) garde();
  }
  let att = 0;
  const tout = () => { att = 0; attribue(); habille(); peint(); };
  const boot = () => { if (typeof E === "undefined" || !E) return setTimeout(boot, 200); new MutationObserver(() => { if (!att) att = requestAnimationFrame(tout); }).observe(E, { childList: true, subtree: true }); tout(); };
  boot();
  window.__couleursPresta = { couleur, PAL };
})();
