/* ===== 23/12 (Marie : « souhaitez-vous modifier vos tarifs pour janvier […] 2 semaines avant », « Oui, code-le ») =====
   Du 18 au 31 décembre, l'Accueil propose « Tu changes tes tarifs en janvier ? ». Elle prépare ses prix, ils changent tout seuls le 1er janvier.
   - Rangé dans la prestation : prixLe = { le: "2027-01-01", prix: 60 } (« Par taille » : + tailles: { S: 33 }) ; « prix » reste celui d'aujourd'hui.
     Sans site : table prestations (prix_le, prix_apres). Les calculs (prixAuJour, prixSuite, prestasDispo(date)) sont dans app2.js.
   - Le prix suit la date du rendez-vous, ici, sur son site (resa-simu.js) et au serveur (sql/87). Un rendez-vous déjà pris garde son prix.
   - Le jour J : le serveur remplace « prix » (toutes les heures) ; ici aussi, dès que l'appli s'ouvre. L'ancien prix reste dans prixAvant.
   - 24/12 (Marie : « tout en haut, une fois qu'ils sont prêts, on s'en fout de modifier, on n'a qu'à descendre. Et il faut aussi qu'on puisse glisser pour supprimer ») :
     prêts, ce n'est plus une carte en haut mais UNE petite ligne sous « Demain », matin comme soir (pas de « Demain » : après les parties du jour, avant « À faire »). La toucher ouvre ses prix ;
     la glisser l'enlève de l'Accueil (glisse-supprimer.js) et ne touche PAS aux prix préparés. « Garder mes prix d'aujourd'hui » : la question revient en haut.
   - Cette carte prend la place de « Ton site pour Noël » pendant ces 2 semaines. « Je garde mes prix » : plus rien jusqu'à l'année d'après. */
(() => {
  const TJ = { prix: {}, tout: 0, occupe: false };
  const an = () => { const d = new Date(); return d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(); }, le = () => an() + "-01-01";
  const NB = "\u00a0", eu = n => euros(n).replace(" €", NB + "€"), arr = v => Math.round(v * 100) / 100;
  const estPlus = p => !!(window.LOGI_PRESTA && LOGI_PRESTA.estPlus && LOGI_PRESTA.estPlus(p));
  const cleDe = (nom, prix) => nom + "|" + prixDe(prix);
  const liste = () => { const vus = new Set(); return prestasDispo().filter(p => p.prix > 0 && !vus.has(cleDe(p.nom, p.prix)) && vus.add(cleDe(p.nom, p.prix))).map(p => Object.assign(p, { k: cleDe(p.nom, p.prix) })); };
  const pret = () => liste().some(p => p.prixLe && p.prixLe.le === le());
  const NON = "loginail-tarifs-non", non = () => { try { return localStorage.getItem(NON) === an() + ":" + S.user.id; } catch (e) { return false; } };
  const VU = "loginail-tarifs-vu", vu = () => { try { return localStorage.getItem(VU) === an() + ":" + S.user.id; } catch (e) { return false; } };   /* la ligne « prêts » glissée */
  const visible = () => { if (!S.user) return false; const j = (new Date(an(), 0, 1) - new Date()) / 864e5; return j > 0 && j <= 14 && !non() && liste().length > 0; };

  /* ---------- la carte de l'Accueil ---------- */
  const COCHE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CHEV = '<svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const ligneP = () => `<div class="v9-liste tj-ligne" data-v9-glisse><div class="v9-r ap-l" data-v9x><div class="v9-av tj-pret" data-tj="ouvre" role="button" tabindex="0"><span class="v9-ic">${COCHE}</span><div class="v9-tx"><b>Tarifs de janvier prêts</b></div><span class="v9-chev">${CHEV}</span></div><button class="v9-enl" data-v9="enlever">Enlever</button><button class="v9-cache" data-tj="vu" hidden></button></div></div>`;
  const carte = () =>
    `<div class="pl-c tj-c"><b>Tu changes tes tarifs en janvier\u00a0?</b><span class="q">Prépare-les maintenant, ils changeront tout seuls le 1er janvier.</span>
       <button type="button" class="pl-b" data-tj="ouvre">Préparer mes tarifs</button><button type="button" class="pl-non" data-tj="non">Je garde mes prix</button></div>`;

  /* ---------- la fenêtre ---------- */
  const prixTj = p => TJ.prix[p.k] ?? p.prix, change = () => liste().filter(p => prixTj(p) !== p.prix).length;
  const gain = () => { const L = liste(), fin = Date.now(), deb = fin - 30 * 864e5;
    return (S.tous || []).filter(r => r.cliente_id && r.statut !== "annule" && r.statut !== "absente" && +new Date(r.debut) >= deb && +new Date(r.fin) <= fin)
      .reduce((s, r) => s + String(r.titre || "").split(" + ").reduce((t, x) => { let p = L.find(y => y.nom === x), n = 1; if (!p) { const m = x.match(/^(.*?)\s*×\s*(\d+)$/); if (m) { p = L.find(y => y.nom === m[1]); n = +m[2] || 1; } }
        return t + (p ? (prixTj(p) - p.prix) * n : 0); }, 0), 0); };
  const ligne = p => `<div class="tj-l" data-k="${esc(p.k)}"><div class="tj-n"><b>${esc(p.nom)}</b><span></span></div>
      <button type="button" class="tj-b" data-tj="moins" aria-label="Un euro de moins"><svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg></button>
      <label class="tj-p"><input inputmode="decimal" maxlength="7" value="${String(prixTj(p)).replace(".", ",")}" aria-label="Nouveau prix de ${esc(p.nom)}"><i>€</i></label>
      <button type="button" class="tj-b" data-tj="plus" aria-label="Un euro de plus"><svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10"/></svg></button></div>`;
  function fenetre() {
    const L = liste(); TJ.prix = {}; TJ.tout = 0; TJ.occupe = false;
    L.forEach(p => { if (p.prixLe && p.prixLe.le === le() && p.prixLe.prix > 0) TJ.prix[p.k] = +p.prixLe.prix; });
    const P = L.filter(p => !estPlus(p)), O = L.filter(estPlus);
    ouvre(`<h3>Tes tarifs de janvier</h3>
      ${P.length ? `<div class="tj-k">Tout augmenter d’un coup</div>
      <div class="tj-t">${[2, 5, 10].map(n => `<button type="button" data-tj="tout" data-e="${n}" aria-pressed="false">+${NB}${n}${NB}€</button>`).join("")}</div>
      <div class="tj-k">Tes prestations</div><div class="tj-g">${P.map(ligne).join("")}</div>` : ""}
      ${O.length ? `<div class="tj-k">Tes options</div><div class="tj-g">${O.map(ligne).join("")}</div>` : ""}
      <p class="tj-info">Les rendez-vous déjà pris gardent leur prix. Pour les autres, à partir du 1er janvier, c’est le nouveau.</p>
      ${pret() ? '<button type="button" class="tj-ann" data-tj="annule">Garder mes prix d’aujourd’hui</button>' : ""}
      <div class="tj-bas"><div class="tj-gain" aria-live="polite"></div><button type="button" class="btn" data-tj="ok"></button></div>`);
    const fe = E.querySelector(".feuille"), fc = fe.querySelector(".fc"), c1 = getComputedStyle(fc), c2 = getComputedStyle(fe), px = x => parseFloat(x) || 0;
    fc.classList.add("tj-f"); fc.style.setProperty("--tj-pb", px(c1.paddingBottom) + px(c2.paddingBottom) + "px"); fc.style.setProperty("--tj-pl", px(c1.paddingLeft) + px(c2.paddingLeft) + "px");
    fc.style.setProperty("--tj-fond", [c1, c2].map(c => c.backgroundColor).find(c => !/, 0\)$|transparent/.test(c)) || "#EEF3F8"); maj(true);
  }
  function maj(champs) {
    const f = E.querySelector(".tj-f"); if (!f) return; const L = new Map(liste().map(p => [p.k, p]));
    f.querySelectorAll(".tj-l").forEach(l => { const p = L.get(l.dataset.k); if (!p) return; const v = prixTj(p), i = l.querySelector("input");
      if (champs && document.activeElement !== i) i.value = String(v).replace(".", ",");
      l.classList.toggle("chg", v !== p.prix); l.querySelector(".tj-n span").textContent = v === p.prix ? "Ne change pas" : `Aujourd’hui ${eu(p.prix)}`; });
    f.querySelectorAll("[data-e]").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.e === TJ.tout)));
    const g = Math.round(gain()), n = change(), G = f.querySelector(".tj-gain"), ok = f.querySelector('[data-tj="ok"]');
    G.classList.toggle("on", g > 0); if (g > 0) G.innerHTML = `Sur tes 30 derniers jours, ça aurait fait <b>${eu(g)} de plus</b>.`;
    ok.disabled = !n || TJ.occupe; ok.textContent = TJ.occupe ? "Un instant…" : n ? "C’est prêt pour le 1er janvier" : "Choisis tes nouveaux prix";
  }
  const met = (k, v) => { const p = liste().find(x => x.k === k); if (!p) return; v = Math.min(9999, Math.max(1, arr(v))); if (v === p.prix) delete TJ.prix[k]; else TJ.prix[k] = v; };

  /* ---------- ranger : prix = { clé: nouveau prix } ; {} = elle garde ses prix d'aujourd'hui ---------- */
  function range(b, prix) {
    const l = b.prestations || [], quand = le();
    l.forEach(p => { if (!p) return; const n = prix[cleDe(p.nom, p.prix)]; if (n > 0 && prixDe(p.prix) > 0) p.prixLe = { le: quand, prix: n }; else delete p.prixLe; });
    parents(l, quand);
  }
  /* « Par taille » : la prestation « dès » suit ses tailles (la moins chère) */
  function parents(l, quand) {
    l.forEach(m => { if (!m || m.tailleDe || !Array.isArray(m.tailles) || !m.tailles.length) return; const T = l.filter(x => x && x.tailleDe === m.nom);
      if (!T.length) return; if (!T.some(x => x.prixLe)) { delete m.prixLe; return; }
      const prixT = t => { const x = T.find(y => y.taille === t.n); return x && x.prixLe ? x.prixLe.prix : prixDe(x ? x.prix : t.prix); }, tailles = {}; m.tailles.forEach(t => { const v = prixT(t); if (v != null) tailles[t.n] = v; });
      m.prixLe = { le: quand, prix: Math.min(...Object.values(tailles)), tailles }; });
  }
  async function enregistre(prix) {
    if (listeUnique()) { const b = brouillon() && brouillon().nom ? brouillon() : JSON.parse(JSON.stringify(S.site.donnees)); range(b, prix);
      try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); } catch (e) { dit("Pas de place sur ton téléphone : rien n’est enregistré"); return false; } return true; }
    for (const p of S.prestations) { const n = prix[cleDe(p.nom, p.prix)], v = n > 0 ? { prix_le: le(), prix_apres: n } : { prix_le: null, prix_apres: null };
      if ((p.prix_le || null) === v.prix_le && prixDe(p.prix_apres) === v.prix_apres) continue;
      const { error } = await sb.from("prestations").update(v).eq("id", p.id); if (error) { console.warn(error); dit("Oups, ça n’a pas marché. Réessaie."); return false; } Object.assign(p, v); }
    return true;
  }

  /* ---------- le jour J, si le serveur n'est pas encore passé ---------- */
  function plie(l) { const auj = jourParis(); let ch = false;
    (l || []).forEach(p => { const x = p && p.prixLe; if (!x || !x.le || x.le > auj) return; ch = true; delete p.prixLe; if (!(prixDe(x.prix) > 0) || prixDe(p.prix) == null) return;
      p.prixAvant = { prix: p.prix }; p.prix = prixDe(x.prix); if (x.tailles && Array.isArray(p.tailles)) p.tailles.forEach(t => { if (t && prixDe(x.tailles[t.n]) != null) t.prix = prixDe(x.tailles[t.n]); }); });
    return ch; }
  const jourJ = () => { try { if (!S.user || !S.site || E.classList.contains("fe") || !(localStorage.getItem("loginail-brouillon") || "").includes('"prixLe"')) return;
    const b = brouillon(); if (b && b.nom && plie(b.prestations)) { S.site.donnees = b; localStorage.setItem("loginail-brouillon", JSON.stringify(b)); rendu(); } } catch (e) { console.warn(e); } };
  setInterval(jourJ, 30000); document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(jourJ, 1500); });

  /* contenu.js : elle modifie une prestation. Même prix : son prix de janvier reste (aussi pour ses tailles, réécrites à chaque fois).
     Prix changé : le prix préparé ne veut plus rien dire, on l'enlève. Rend vrai s'il est perdu. */
  const memes = (a, b) => prixDe(a.prix) === prixDe(b.prix) && JSON.stringify((a.tailles || []).map(t => [t.n, prixDe(t.prix)])) === JSON.stringify((b.tailles || []).map(t => [t.n, prixDe(t.prix)]));
  window.__tarifsPrevus = { plie, visible, garde(avant, vieux, b, p) {
    if (!avant || !avant.prixLe) return false; const T = (b.prestations || []).filter(x => x && x.tailleDe && x.tailleDe === p.nom);
    if (!memes(avant, p)) { delete p.prixLe; return true; }
    T.forEach(x => { const o = vieux.find(y => y && y.tailleDe === avant.nom && y.taille === x.taille); if (o && o.prixLe) x.prixLe = o.prixLe; }); return false; } };

  /* ---------- les gestes ---------- */
  document.addEventListener("click", async e => {
    const a = e.target.closest && e.target.closest("[data-tj]"); if (!a) return; e.stopPropagation(); const k = a.dataset.tj; if (TJ.occupe) return;
    if (k === "ouvre") return fenetre();
    if (k === "vu") { try { localStorage.setItem(VU, an() + ":" + S.user.id); } catch (x) {} return rendu(); }   /* glissée : les prix préparés restent */
    if (k === "non") { try { localStorage.setItem(NON, an() + ":" + S.user.id); } catch (x) {} rendu(); return dit("D’accord, tes prix ne bougent pas"); }
    if (k === "tout") { const x = +a.dataset.e; TJ.tout = TJ.tout === x ? 0 : x; const L = liste(); L.forEach(p => { if (!estPlus(p)) met(p.k, p.prix + TJ.tout); }); return maj(true); }
    if (k === "plus" || k === "moins") { const c = a.closest(".tj-l").dataset.k, p = liste().find(x => x.k === c); if (!p) return; if (document.activeElement) document.activeElement.blur(); met(c, prixTj(p) + (k === "plus" ? 1 : -1)); TJ.tout = 0; return maj(true); }
    if (k === "ok" || k === "annule") { TJ.occupe = true; if (k === "ok") maj(false); const ok = await enregistre(k === "ok" ? TJ.prix : {}); TJ.occupe = false; if (!ok) return maj(true);
      try { localStorage.removeItem(VU); } catch (x) {}
      ferme(); rendu(); return dit(k === "ok" ? "C’est noté" : "Tes prix ne bougent pas"); }
  }, true);
  document.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".tj-pret")) { e.preventDefault(); fenetre(); } if (e.key === "Enter" && e.target.closest && e.target.closest(".tj-p")) e.target.blur(); });
  document.addEventListener("input", e => { const l = e.target.closest && e.target.closest(".tj-l"); if (!l) return; const v = parseFloat(e.target.value.replace(",", ".")); if (v > 0) { met(l.dataset.k, v); TJ.tout = 0; maj(false); } });
  document.addEventListener("focusout", e => { if (e.target.closest && e.target.closest(".tj-l")) setTimeout(() => maj(true), 0); });
  /* la fenêtre se ferme : son habit s'en va (la même boîte sert à toutes les fenêtres) */
  new MutationObserver(() => { if (!E.classList.contains("fe")) { const f = E.querySelector(".tj-f"); if (f) f.classList.remove("tj-f"); } }).observe(E, { attributes: true, attributeFilter: ["class"] });

  const N = "var(--n9-nuit,#1C2B4B)", G = "var(--n9-gris,#5B6B85)", st = document.createElement("style");
  st.textContent = `
#E .tj-c{margin-top:18px}
#E .tj-c .q{color:${G}!important;font:400 15px/1.35 Jost,sans-serif!important;text-wrap:balance}
#E .tj-c .pl-b{height:48px;padding:0;background:${N};font-size:16px}
#E .tj-c .pl-non{min-height:44px;font-size:15px;color:${G}}
html body #E .tj-ligne{margin:10px 0 0;border-radius:24px!important;box-shadow:0 1px 0 var(--n9-trait,#E3E9F1),0 14px 34px -26px rgba(28,43,75,.35)!important}
html body #E .tj-ligne.tj-seule{margin-top:22px}
#E .tj-c b{text-wrap:balance}
#E .tj-k{margin:20px 4px 8px;font:500 15px/1.2 Jost,sans-serif;color:${G};text-align:left}
#E .tj-t{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
#E .tj-t button{height:48px;border:0;border-radius:24px;background:var(--n9-past,#EEF6FD);color:${N};font:500 17px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out,background .2s,color .2s}
#E .tj-t button[aria-pressed="true"]{background:${N};color:#fff}#E .tj-t button:active,#E .tj-b:active{transform:scale(.95)}
#E .tj-g{border-radius:20px;background:#fff}
#E .tj-l{display:flex;align-items:center;gap:4px;min-height:64px;padding:6px 4px 6px 16px}
#E .tj-l+.tj-l{border-top:1px solid var(--n9-trait,#E3E9F1)}
#E .tj-n{flex:1;min-width:0;text-align:left}
#E .tj-n b{display:block;font:500 16px/1.2 Jost,sans-serif;color:${N}}
#E .tj-n span{display:block;margin-top:2px;font:400 14px/1.2 Jost,sans-serif;color:${G}}
#E .tj-b{flex:none;width:44px;height:44px;border:0;padding:0;background:none;color:${N};display:grid;place-items:center;cursor:pointer;touch-action:manipulation;transition:transform .1s ease-out}
#E .tj-b svg{box-sizing:border-box;width:32px;height:32px;padding:8px;border-radius:50%;background:var(--n9-past,#EEF6FD);fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round}
#E .tj-p{flex:none;display:flex;align-items:baseline;justify-content:center;width:62px;color:${G};font:700 17px LoginailTitre,Jost,sans-serif}
#E .tj-p input{width:38px;min-width:0;border:0;padding:8px 0;margin:0;background:none;text-align:right;font:inherit;color:inherit;outline:0;height:auto;border-radius:0}
#E .tj-p i{font-style:normal;margin-left:3px}
#E .tj-l.chg .tj-p{color:${N}}
#E .tj-info{margin:18px 4px 26px;font:400 15px/1.4 Jost,sans-serif;color:${G};text-align:left}
#E .tj-ann{display:block;width:100%;min-height:44px;border:0;background:none;color:${G};font:500 15px Jost,sans-serif;cursor:pointer}
#E .tj-bas{position:sticky;bottom:calc(var(--tj-pb,0px) * -1);z-index:2;margin:0 calc(var(--tj-pl,0px) * -1) calc(var(--tj-pb,0px) * -1);background:var(--tj-fond,#EEF3F8);padding:12px var(--tj-pl,0px) max(20px,calc(env(safe-area-inset-bottom,0px) + 8px))}
#E .tj-bas::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:22px;pointer-events:none;background:linear-gradient(transparent,var(--tj-fond,#EEF3F8))}
@media (max-width:359px){#E .tj-l{padding-left:12px;gap:0}#E .tj-b{width:40px}#E .tj-p{width:56px}#E .tj-n b{font-size:15px}}
#E .tj-bas .btn{width:100%;margin:0}#E .tj-bas .btn:disabled{opacity:.4}
#E .tj-gain{display:none;margin:0 0 10px;text-align:center;font:400 15px/1.35 Jost,sans-serif;color:${G}}#E .tj-gain.on{display:block}#E .tj-gain b{font-weight:600;color:${N}}
@media (prefers-reduced-motion:reduce){#E .tj-t button,#E .tj-b{transition:none}}`;
  document.head.appendChild(st);

  /* en tout dernier : accueil-parties.js range les cartes en lignes, celle-ci reste une carte en haut */
  const pose = () => { const acc0 = VUES.acc; VUES.acc = function () { const h = acc0.apply(this, arguments); if (!visible()) return h; const f = document.createElement("template"); f.innerHTML = h;
      const F = f.content, a = F.querySelector(".v-haut-acc") || F.querySelector(".v-haut"); if (!a) return h;
      if (!pret()) a.insertAdjacentHTML("afterend", carte());
      else { if (vu()) return h; let d = F.querySelector('.ap-carte[data-ap-recap="demain"],.ap-carte[data-ap-repos]'); if (d && d.nextElementSibling && d.nextElementSibling.classList.contains("ap-num")) d = d.nextElementSibling;   /* « Le numéro de … » reste collé à la carte du jour */
        if (!d) { const x = F.querySelector('.v9-av[data-v9="demain"]'); d = x && x.closest(".v9-liste"); }   /* en journée, « Demain » est une liste plus bas */
        const o = d || F.querySelector(".ap") || a; o.insertAdjacentHTML("afterend", ligneP()); if (!d) o.nextElementSibling.classList.add("tj-seule"); }
      return f.innerHTML; };
    if (S.user && S.onglet === "acc") rendu(); };
  document.readyState === "complete" ? pose() : addEventListener("DOMContentLoaded", pose);
})();
