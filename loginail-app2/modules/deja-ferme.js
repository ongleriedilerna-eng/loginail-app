/* ===== 23/12 · « DÉJÀ FERMÉ » PLUS COURT (Marie : « Déjà fermé c'est trop long, que ça en affiche quelques-uns ») =====
   Fenêtre « Fermer mon salon ». La liste est écrite par rdv.js, rangée par egal-fermer.js (D373 : les fériés dans une ligne) ; ici, juste après :
   ses 3 prochaines fermetures, puis « Voir les 17 autres », qui ouvre le reste sur place, puis les jours fériés (Marie, 23/12 : « Version A » ;
   refusé : B, une seule ligne qui ouvre une page). Jusqu'à 4 fermetures, tout reste affiché.
   Rouvrir depuis la liste : la fenêtre reste ouverte (avant, elle se fermait à chaque jour rouvert) et un jour férié rouvert
   ne se referme plus tout seul le lendemain (évènement « loginail-rouvre », feries-fermes.js, comme fermer-site.js). Chargé après egal-fermer.js. */
(function () {
  const MONTRE = 3;
  const COURBE = "cubic-bezier(.32,.72,0,1)";
  const calme = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const E = document.getElementById("E"); if (!E) return;
  const P = "html body #E#E#E#E";
  const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const st = document.createElement("style"); st.id = "deja-ferme-css";
  st.textContent = `
${P} .feuille .rv-ferm .su-lg.df-cache{display:none!important}
${P} .feuille .rv-ferm .su-lg>div span:empty{display:none}
${P} .feuille .rv-ferm .df-b{width:100%;background:none;border:0;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;font:inherit;color:inherit}
${P} .feuille .rv-ferm .df-b:active>*{opacity:.55}
${P} .feuille .rv-ferm .df-b i{font-style:normal;display:flex;align-items:center;gap:8px;color:#6E7A8E;font-size:15px}
${P} .feuille .rv-ferm .df-b svg{transition:transform .3s ${COURBE}}
${P} .feuille .rv-ferm .df-plus svg{transform:rotate(90deg)}
${P} .feuille .rv-ferm.df-ouvert .df-plus svg{transform:rotate(-90deg)}
@media (prefers-reduced-motion:reduce){${P} .feuille .rv-ferm .df-b svg{transition:none}}`;
  document.head.appendChild(st);

  let OUVERT = false;

  function range() {
    const rv = E.querySelector(".feuille .fc .rv-ferm"); if (!rv || !rv.dataset.egf || rv.dataset.df) return;
    rv.dataset.df = "1";
    const siennes = [...rv.querySelectorAll(".su-lg:not(.egf-fer)")].filter(l => l.querySelector("[data-rvf]"));
    /* ses fermetures d'abord, à la suite ; les jours fériés toujours en dernier */
    const h = rv.querySelector(".egf-ferh"); if (h) h.parentNode.append(h, ...rv.querySelectorAll(".egf-fer"));
    if (siennes.length <= MONTRE + 1) return;   /* « Voir l'autre » prendrait autant de place que la ligne elle-même */
    const reste = siennes.slice(MONTRE), b = document.createElement("button"); b.type = "button"; b.className = "su-lg df-b df-plus";
    b.innerHTML = `<div></div><i>${CHEV}</i>`; b.dataset.n = reste.length;
    reste[reste.length - 1].after(b); reste.forEach(l => l.classList.add("df-sup")); pose(rv, OUVERT);
  }
  function pose(rv, o) {
    rv.classList.toggle("df-ouvert", o); const b = rv.querySelector(".df-plus"); if (!b) return;
    rv.querySelectorAll(".df-sup").forEach(l => l.classList.toggle("df-cache", !o));
    b.firstChild.textContent = o ? "Réduire" : `Voir les ${b.dataset.n} autres`; b.setAttribute("aria-expanded", String(o));
  }

  /* ---------- toucher ---------- */
  window.addEventListener("click", e => {
    const q = s => e.target.closest && e.target.closest(s);
    const plus = q("#E .feuille .df-plus");
    if (plus) { e.stopPropagation(); const rv = plus.closest(".rv-ferm"); OUVERT = !OUVERT; pose(rv, OUVERT);
      if (OUVERT && !calme()) rv.querySelectorAll(".df-sup").forEach((l, i) => l.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: Math.min(i, 8) * 18, easing: COURBE, fill: "backwards" }));
      if (!OUVERT) { const f = rv.closest(".feuille"), k = rv.getBoundingClientRect().top - f.getBoundingClientRect().top; if (k < 0) f.scrollTop += k - 60; }
      return; }
    const r = q("#E .feuille .rv-ferm [data-rvf]");
    if (r) { e.stopPropagation(); e.preventDefault(); if (!r.disabled) rouvre(r); }
  }, true);

  async function rouvre(b) {
    const ids = b.dataset.rvf.split(","), R = (S.tous || []).concat(S.rdv || []).filter((r, i, l) => ids.includes(String(r.id)) && l.findIndex(x => x.id === r.id) === i);
    b.disabled = true; const t = window.__rouvert && __rouvert.avant(R);
    const { error } = await sb.from("rendez_vous").delete().in("id", ids);
    if (error) { b.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
    R.forEach(r => { const d = new Date(r.debut); d.setHours(0, 0, 0, 0); document.dispatchEvent(new CustomEvent("loginail-rouvre", { detail: { jour: d } })); });
    const relit = () => { const m = E.querySelector('.feuille .fc .cg-mo button.on'); if (E.classList.contains("fe") && m) m.click(); };
    if (t) __rouvert.montre(t, relit); else dit(ids.length > 1 ? ids.length + " jours rouverts ✓" : "Jour rouvert ✓");   /* 24/12 : « Refermer » en bas (rouvert.js) */
    /* la ligne se referme, puis la fenêtre se relit (le calendrier perd ses cadenas) sans bouger de place */
    const l = b.closest(".su-lg"), plie = l && !calme() ? l.animate([{ height: l.offsetHeight + "px", minHeight: 0, opacity: 1, overflow: "hidden" }, { height: 0, minHeight: 0, paddingTop: 0, paddingBottom: 0, opacity: 0, overflow: "hidden" }], { duration: 260, easing: COURBE, fill: "forwards" }).finished.catch(() => {}) : null;
    await Promise.all([chargeSemaine(), chargeVisites(), plie]);
    rendu(); relit();
  }

  new MutationObserver(() => { if (!E.classList.contains("fe")) OUVERT = false; try { range(); } catch (x) { console.error(x); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "data-egf"] });
})();
