/* ===== 23/12 (Marie : « photos de mes prestations, on peut faire le même truc qu'il y a dans Personnaliser », puis « Oui, code-la ») =====
   Mon site › « Mes réalisations » : deux côtés, comme Personnaliser (« Tes photos » | « Le style »), on touche ou on glisse.
   · Tes photos : la case « + Ajouter » en premier (plus de gros bouton sous la grille), une croix par photo ;
     enlever = bulle « Photo enlevée » + « Annuler » (avant : la photo était perdue) ; toucher une photo = noter son vernis (vernis-photo.js) ;
   · Le style : les cases de designs-site.js (Le carrousel, Le mur, Les stories), enregistrées dès qu'on touche.
   Le titre dit « Mes réalisations », comme la ligne de Mon site et comme la partie du site (avant : « Photos de mes ongles »).
   Chargé APRÈS vernis-photo.js et designs-site.js : on range ce qu'ils fabriquent, on ne le refait pas. Maquette : maquettes/moi-photos-2312/ du dossier Loginail. */
(function () {
  if (typeof MSF === "undefined" || typeof MSF["ms-photos"] !== "function") return;
  const CLE = "loginail-brouillon", COURBE = "cubic-bezier(.32,.72,0,1)";
  const lit = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (_) { return {}; } };
  const ecrit = b => { try { localStorage.setItem(CLE, JSON.stringify(b)); return true; } catch (_) { try { dit("Pas assez de place sur le téléphone"); } catch (x) {} return false; } };
  const calme = () => { try { return matchMedia("(prefers-reduced-motion:reduce)").matches; } catch (_) { return false; } };
  const P = "html body #E#E#E#E .feuille";
  const st = document.createElement("style"); st.id = "realisations-cotes-css";
  st.textContent = `
${P} .rc-seg{position:relative;display:flex;background:rgba(28,43,75,.07);border-radius:99px;padding:3px;margin:14px 0;user-select:none;-webkit-user-select:none}
${P} .rc-seg button{position:relative;z-index:1;flex:1 1 0;min-width:0;height:38px;padding:0 4px;margin:0;border:0;border-radius:99px;background:none;box-shadow:none;color:#6E7A8E;font:400 16px/1 Jost,sans-serif;transition:color .25s;-webkit-tap-highlight-color:transparent}
${P} .rc-seg button::after{content:"";position:absolute;inset:-4px 0}
${P} .rc-seg button.on{color:var(--n9-nuit,#1C2B4B);font-weight:500}
${P} .rc-seg i{position:absolute;top:3px;bottom:3px;left:3px;width:calc((100% - 6px)/2);border-radius:99px;background:#fff;box-shadow:0 3px 8px -3px rgba(28,43,75,.28),0 0 0 .5px rgba(28,43,75,.05);will-change:transform;pointer-events:none}
${P} .rc-vue{display:flex;align-items:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:none;transition:height .3s ${COURBE}}
${P} .rc-vue::-webkit-scrollbar{display:none}
${P} .rc-c{flex:0 0 100%;box-sizing:border-box;padding-bottom:8px;scroll-snap-align:start;scroll-snap-stop:always;min-width:0}
${P} .rc-aide{margin:0 0 12px;text-align:center;font:400 15px/1.35 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
${P} .rc-c .vp-g{gap:8px}
${P} .rc-c .vp-t{border-radius:16px}
${P} .rc-c .vp-t [data-a="ph-x"]{top:6px!important;right:6px!important;width:28px!important;height:28px!important;background:rgba(28,43,75,.62)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
${P} .rc-c .vp-t [data-a="ph-x"]::after{content:"";position:absolute;inset:-8px}
${P} .rc-plus{display:flex;flex-direction:column;gap:6px;align-items:center;justify-content:center;aspect-ratio:1;min-width:0;border-radius:16px;border:1.5px dashed rgba(28,43,75,.22);background:#fff;color:var(--n9-nuit,#1C2B4B);font:500 14px/1 Jost,sans-serif;margin:0;padding:0;box-shadow:none;transition:transform .12s ease-out;-webkit-tap-highlight-color:transparent}
${P} .rc-plus:active{transform:scale(.95)}
${P} .rc-c .dz-aff{margin:0;padding:0;border:0}
${P} .rc-c .dz-aff-t{display:none}
.rc-annule{position:fixed;left:50%;bottom:calc(30px + env(safe-area-inset-bottom,0px));z-index:2147483000;transform:translate(-50%,16px);display:flex;align-items:center;gap:8px;height:48px;padding:0 6px 0 18px;border-radius:99px;background:var(--v-fonce,#1C2B4B);color:#fff;font:400 15px/1 Jost,sans-serif;white-space:nowrap;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s,transform .35s ${COURBE},visibility 0s .35s}
.rc-annule.on{opacity:1;visibility:visible;transform:translate(-50%,0);pointer-events:auto;transition:opacity .2s,transform .35s ${COURBE}}
.rc-annule button{position:relative;height:36px;margin:0;border:0;border-radius:99px;background:rgba(255,255,255,.16);color:#fff;padding:0 14px;font:500 15px/1 Jost,sans-serif;-webkit-tap-highlight-color:transparent}
.rc-annule button::after{content:"";position:absolute;inset:-6px}
@media (prefers-reduced-motion:reduce){${P} .rc-vue{transition:none}.rc-annule,.rc-annule.on{transform:translate(-50%,0);transition:opacity .2s}}`;
  document.head.appendChild(st);

  /* ---------- la fenêtre ---------- */
  let COTE = 0;   /* 0 = Tes photos, 1 = Le style ; gardé tant que la fenêtre est ouverte (elle est réécrite à chaque photo) */
  const avant = MSF["ms-photos"];
  MSF["ms-photos"] = (...a) => {
    const h = avant(...a), d = document.createElement("div"); d.innerHTML = h;
    const g = d.querySelector(".vp-g"), dz = d.querySelector(".dz-aff"), inp = d.querySelector("#ph-in");
    if (!g || !dz || !inp) return h;   /* quelque chose manque : la fenêtre d'avant, entière */
    const n = g.querySelectorAll(".vp-t").length;
    g.insertAdjacentHTML("afterbegin", '<button type="button" class="rc-plus" data-a="ph-ajout"><svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Ajouter</button>');
    const bt = (i, t) => `<button type="button" role="tab" data-rc="${i}" class="${COTE === i ? "on" : ""}" aria-selected="${COTE === i}">${t}</button>`;
    return `<h3>Mes réalisations</h3><div class="rc-seg" role="tablist"><i style="transform:translateX(${COTE * 100}%)"></i>${bt(0, "Tes photos")}${bt(1, "Le style")}</div>
    <div class="rc-vue"><div class="rc-c"><div class="rc-aide">${n ? "Touche une photo pour noter son vernis" : "Ajoute tes plus belles poses"}</div>${g.outerHTML}</div>
    <div class="rc-c"><div class="rc-aide">Comment tes photos s’affichent sur ton site</div>${dz.outerHTML}</div></div>${inp.outerHTML}`;
  };

  /* le rond blanc suit le doigt (il lit où en est le glissement) ; la fenêtre prend la hauteur du côté affiché */
  function branche(v) {
    v._rc = 1;
    const fc = v.parentElement, c = [...v.children], rond = fc.querySelector(".rc-seg i"), bs = [...fc.querySelectorAll(".rc-seg button")];
    /* la zone qui glisse va d'un bord à l'autre de la fenêtre, le contenu garde la marge */
    const fe = v.closest(".feuille"), m = Math.max(0, Math.round((fe.clientWidth - v.offsetWidth) / 2));
    v.style.marginLeft = v.style.marginRight = -m + "px"; c.forEach(x => { x.style.paddingLeft = x.style.paddingRight = m + "px"; });
    const haut = () => { if (c[COTE].offsetHeight) v.style.height = c[COTE].offsetHeight + "px"; };
    v.scrollLeft = COTE * v.clientWidth; haut();
    if (window.ResizeObserver) { const o = new ResizeObserver(haut); c.forEach(x => o.observe(x)); }
    v.addEventListener("scroll", () => { if (!v.clientWidth || !v.isConnected) return;
      const x = v.scrollLeft / v.clientWidth, k = x > .5 ? 1 : 0; rond.style.transform = `translateX(${x * 100}%)`;
      if (k !== COTE) { COTE = k; bs.forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-selected", i === k); }); haut(); } }, { passive: true });
  }
  new MutationObserver(() => { const v = E.querySelector(".feuille .rc-vue"); if (v && !v._rc) branche(v); if (COTE && !E.classList.contains("fe")) COTE = 0; })
    .observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  /* ---------- enlever, annuler ---------- */
  let PARTIE = null, tA = 0;
  /* seulement la grille : la fenêtre entière ne se réécrit pas (sinon elle pâlit un instant à chaque photo) */
  const refait = () => { const c = E.querySelector(".feuille .rc-vue .rc-c"); if (c) { const d = document.createElement("div"); d.innerHTML = MSF["ms-photos"](); const n = d.querySelector(".rc-c"); if (n) c.innerHTML = n.innerHTML; } try { rendu(); } catch (_) {} };
  const cache = () => { clearTimeout(tA); PARTIE = null; window.__photoEnlevee = ""; const a = document.querySelector(".rc-annule"); if (a) a.classList.remove("on"); };
  const montre = () => { let a = document.querySelector(".rc-annule");
    if (!a) { a = document.createElement("div"); a.className = "rc-annule"; a.setAttribute("role", "status"); a.innerHTML = '<span>Photo enlevée</span><button type="button" data-rc-annule>Annuler</button>'; document.body.appendChild(a); void a.offsetWidth; }
    a.classList.add("on"); clearTimeout(tA); tA = setTimeout(cache, 6000); };
  function enleve(i, url) {
    const b = lit(), L = b.photos || [];
    /* la liste a bougé entre-temps (deux croix touchées coup sur coup) : on retrouve la photo par son adresse */
    if (!L[i] || L[i].url !== url) i = L.findIndex((p, k) => p && p.url === url && k !== b.salon);
    if (i < 0 || !L[i] || i === b.salon) return refait();
    const ph = L.splice(i, 1)[0], p = b.principale;
    if (b.salon != null && b.salon > i) b.salon--;
    if (p != null) { if (p > i) b.principale--; else if (p >= L.length) b.principale = 0; }
    if (!ecrit(b)) return refait();
    PARTIE = { ph, i, principale: p === i }; window.__photoEnlevee = ph.url || "";   /* photos-coffre.js : son fichier n'est pas effacé pendant « Annuler » */
    refait(); montre();
  }
  /* on remet SEULEMENT la photo enlevée, à sa place : ce qui a été ajouté ou rangé dans le coffre entre-temps reste */
  function remet() {
    const Q = PARTIE; if (!Q) return cache(); const b = lit(), L = b.photos = b.photos || [], i = Math.min(Q.i, L.length);
    L.splice(i, 0, Q.ph); if (b.salon != null && b.salon >= i) b.salon++;
    if (Q.principale) b.principale = i; else if (b.principale != null && b.principale >= i && L.length > 1) b.principale++;
    if (!ecrit(b)) return; cache(); refait();
  }
  window.addEventListener("click", e => { const t = e.target; if (!t || !t.closest) return;
    if (t.closest("[data-rc-annule]")) { e.stopPropagation(); return remet(); }
    const o = t.closest("#E .feuille [data-rc]");
    if (o) { e.stopPropagation(); const v = E.querySelector(".feuille .rc-vue"); if (v) v.scrollTo({ left: +o.dataset.rc * v.clientWidth, behavior: calme() ? "auto" : "smooth" }); return; }
    const x = t.closest('#E .feuille .rc-vue [data-a="ph-x"]'); if (!x) return;
    e.stopPropagation(); e.preventDefault();
    const c = x.closest(".vp-t"), i = +x.dataset.i; if (c._part) return; c._part = 1;
    const L = lit().photos || [], url = L[i] && L[i].url;
    if (calme() || !c.animate) return enleve(i, url);
    c.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.6)" }], { duration: 180, easing: "cubic-bezier(.4,0,1,1)", fill: "forwards" });
    setTimeout(() => enleve(i, url), 180); }, true);
})();
