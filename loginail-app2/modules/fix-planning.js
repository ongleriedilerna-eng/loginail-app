/* ===== 04/12 (audit v10, « Réparer d'abord ») · fix-planning : les défauts graves du Planning, sans changer le look v9.
   Chargé EN DERNIER (après v9-clientes.js). Chaque bloc dit quel défaut il répare (docs/preuves/v10-audit-0412/planning.md).
   Rien ici ne parle au serveur autrement que l'appli le fait déjà. ===== */
(function () {
  if (typeof E === "undefined" || !E) return;
  const vueAg = () => E.querySelector('.vue.on[data-p="ag"]');
  const modeAg = () => { try { return localStorage.getItem("loginail-agenda-vue") || "jour"; } catch (e) { return "jour"; } };
  const doux = matchMedia("(prefers-reduced-motion:reduce)");
  const num = x => parseFloat(x);

  /* ---------- le style ---------- */
  const st = document.createElement("style"); st.id = "fix-planning-css";
  st.textContent = `
/* P-02 : les lignes d'heure sont descendues de 10 px (v9.js, padding-top de .pap) mais pas les blocs : rendez-vous, trait « maintenant »
   et pause du midi descendent d'autant, ils retombent pile sur leur heure */
html.v9 #E .vue[data-p="ag"] .pap>:is(.pr,.v-now,.v-pause){margin-top:10px}
/* P-01 / A-10 : « Aujourd'hui » à sa vraie largeur (une pilule blanche comme les ronds), sans la flèche */
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.su-auj2.v9-bulle{width:auto!important;min-width:40px;max-width:none!important;padding:0 14px!important;border-radius:20px!important;display:inline-flex!important;align-items:center;justify-content:center;font:500 14px/1 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;white-space:nowrap;overflow:visible}
html.v9 #E .vue :is(.v-ronds,.v-btns)>button.su-auj2.v9-bulle>svg{display:none!important}
@media (max-width:350px){html.v9 #E .vue :is(.v-ronds,.v-btns)>button.su-auj2.v9-bulle{padding:0 11px!important;font-size:13px!important}}
/* P-14 : la bande des 7 jours tient toujours dans l'écran (7 colonnes égales, rond plus petit en 320) */
html.v9 #E .vue[data-p="ag"] .semaine{grid-template-columns:repeat(7,minmax(0,1fr))!important}
html.v9 #E .vue[data-p="ag"] .semaine button{min-width:0!important}
@media (max-width:350px){html.v9 #E .vue[data-p="ag"] .semaine{gap:0!important}html.v9 #E .vue[data-p="ag"] .semaine button b{width:36px!important;height:36px!important;font-size:15px!important}}
/* P-07 / P-08 : deux rendez-vous en même temps = côte à côte, un fin bord blanc entre les deux */
html.v9 #E .vue[data-p="ag"] .pap .pr.fixp-col{box-shadow:0 0 0 1.5px var(--n9-fond,#EEF3F8)!important;padding-right:6px!important}
html.v9 #E .vue[data-p="ag"] .pap .pr.fixp-col>b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}
/* P-10 : sur un jour fermé, le mot « Fermé » suit l'écran au lieu de rester en haut du bloc */
html.v9 #E .vue[data-p="ag"] .pap .pr.fixp-ferme{overflow:visible}
html.v9 #E .vue[data-p="ag"] .pap .pr.fixp-ferme>b{position:sticky;top:8px}
/* P-37 : « Enregistrer » sans cliente : la case secoue */
#E .fixp-secoue{animation:fixpSecoue .36s cubic-bezier(.36,.07,.19,.97)}
@keyframes fixpSecoue{20%{transform:translateX(-6px)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@media (prefers-reduced-motion:reduce){#E .fixp-secoue{animation:none}}
/* P-38 : « ajouter quand même ? » dans une petite fenêtre par-dessus, plus cachée sous le bouton */
#E .fixp-q{position:absolute;inset:0;z-index:300;display:grid;place-items:center;padding:24px;background:rgba(10,16,30,.36);animation:fixpQv .18s ease-out both}
#E .fixp-q>div{width:min(320px,100%);box-sizing:border-box;background:#fff;border-radius:22px;padding:20px 18px 16px;text-align:center;box-shadow:0 24px 60px -20px rgba(10,16,30,.5);animation:fixpQ .22s cubic-bezier(.2,.9,.3,1) both}
#E .fixp-q b{display:block;font:500 17px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .fixp-q p{margin:6px 0 0;font:400 14px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fixp-q .fixp-bt{display:flex;gap:8px;margin-top:16px}
#E .fixp-q button{flex:1;height:46px;border-radius:23px;border:0;font:500 15px Jost,sans-serif;cursor:pointer;background:rgba(31,43,64,.07);color:var(--n9-nuit,#1C2B4B)}
#E .fixp-q button.oui{background:var(--n9-nuit,#1C2B4B);color:#fff}
@keyframes fixpQv{from{opacity:0}}@keyframes fixpQ{from{opacity:0;transform:scale(.94)}}
@media (prefers-reduced-motion:reduce){#E .fixp-q,#E .fixp-q>div{animation:none}}
/* P-36 : la liste « laquelle ? » sous la case cliente du « + » */
#E .n-sug .fixp-nouv{background:none!important;box-shadow:none!important;border:1px dashed rgba(31,43,64,.25)!important;justify-content:center}
#E .n-sug .fixp-dit{font:500 13px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);padding:2px 4px 4px}
/* P-43 : en 320, le gros bouton du « + » garde l'heure (texte plus petit, sur 2 lignes s'il le faut) */
@media (max-width:350px){html.v9 #E .feuille .pq [data-v9r-ok]{white-space:normal!important;text-wrap:balance;font-size:14px!important;line-height:1.2!important;height:auto!important;min-height:52px;padding-top:8px!important;padding-bottom:8px!important;text-overflow:clip!important}}
/* P-21 : en Semaine, la ligne des dates reste au-dessus des rendez-vous, sur fond plein */
html.v9 #E .vue[data-p="ag"] .av-g{grid-template-rows:54px minmax(0,1fr)}   /* la date (petit jour + rond de 32 px) demande 52 px : elle ne déborde plus sur les heures */
html.v9 #E .vue[data-p="ag"] .av-g>.av-tj{position:relative;z-index:4;height:54px!important;margin:0!important;padding:4px 0 0!important}
`;
  document.head.appendChild(st);

  /* ---------- P-03 / P-04 / P-05 : le haut du Planning se replie seulement quand le doigt fait VRAIMENT défiler les heures ----------
     (v9-ecrans.js le repliait après n'importe quel mouvement : glissé de côté, placement automatique ; et il se repliait même quand
     la journée, une fois le haut replié, tenait en entier → plié / déplié sans fin.) On corrige après lui, sans toucher son code :
     · un doigt « vertical » = il a plus bougé de haut en bas que de côté (ou la molette) ;
     · on ne replie que si, une fois replié, il reste encore des heures à faire défiler ;
     · changement de jour, de vue ou d'onglet = le haut revient. */
  let vert = 0, x0 = 0, y0 = 0;
  addEventListener("touchstart", e => { const t = e.touches[0]; if (t) { x0 = t.clientX; y0 = t.clientY; } }, { capture: true, passive: true });
  addEventListener("touchmove", e => { const t = e.touches[0]; if (!t) return; const dx = Math.abs(t.clientX - x0), dy = Math.abs(t.clientY - y0); if (dy > 8 && dy > dx * 1.2) vert = Date.now(); }, { capture: true, passive: true });
  addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) vert = Date.now(); }, { capture: true, passive: true });
  const pliable = v => [...v.querySelectorAll(".v-haut-ag>:is(.tete,.nav-sem)")].reduce((s, x) => s + x.offsetHeight, 0);
  let avant = null;
  addEventListener("scroll", ev => { const p = ev.target; avant = p instanceof Element && p.matches('.vue[data-p=ag] .pap') ? p.closest(".vue").classList.contains("v9-replie") : null; }, { capture: true, passive: true });
  E.addEventListener("scroll", ev => {
    const p = ev.target; if (avant == null || !(p instanceof Element) || !p.matches('.vue[data-p=ag] .pap')) return;
    const v = p.closest(".vue"), y = p.scrollTop, reste = p.scrollHeight - p.clientHeight;
    let veut = avant;
    if (y < 4) veut = false;
    else if (!avant && y > 24 && Date.now() - vert < 700 && reste - pliable(v) > 24) veut = true;
    if (v.classList.contains("v9-replie") !== veut) v.classList.toggle("v9-replie", veut);
    avant = null;
  }, { capture: true, passive: true });

  /* ---------- P-07 / P-08 : rendez-vous qui se chevauchent (vraiment, ou parce qu'un bloc court a une hauteur mini) → en colonnes ---------- */
  const colonnes = p => {
    /* 11/12 : un jour fermé où la pro a quand même noté un rendez-vous : le bloc « Fermé » reste au fond, le rendez-vous passe par-dessus en entier (pas de colonnes) */
    const L = [...p.querySelectorAll(":scope>.pr:not(.barre):not(.fixp-ferme)")].filter(x => x.offsetParent).map(el => ({ el, a: num(el.style.top), b: num(el.style.top) + num(el.style.height) })).filter(x => !isNaN(x.a) && !isNaN(x.b)).sort((x, y) => x.a - y.a || y.b - x.b);
    L.forEach(x => { x.el.classList.remove("fixp-col"); x.el.style.left = ""; x.el.style.width = ""; x.el.style.right = ""; });
    if (L.length < 2) return;
    const g0 = L[0].el, gauche = g0.offsetLeft, large = g0.offsetWidth;
    let groupe = [], fin = -1;
    const pose = () => {
      if (groupe.length < 2) { groupe = []; return; }
      const cols = []; groupe.forEach(x => { let c = cols.findIndex(f => f <= x.a + .5); if (c < 0) { c = cols.length; cols.push(0); } cols[c] = x.b; x.c = c; });
      const n = cols.length; if (n < 2) { groupe = []; return; }
      const w = large / n;
      groupe.forEach(x => { x.el.classList.add("fixp-col"); x.el.style.left = (gauche + x.c * w).toFixed(1) + "px"; x.el.style.right = "auto"; x.el.style.width = (w - 2).toFixed(1) + "px"; });
      groupe = [];
    };
    L.forEach(x => { if (x.a >= fin - .5) { pose(); fin = -1; } groupe.push(x); fin = Math.max(fin, x.b); });
    pose();
  };

  /* ---------- P-05 : une journée qui dépasse de quelques pixels seulement (9 h – 18 h avec « suivre mes horaires ») tient sans glisser ---------- */
  const tient = p => {
    if (p.dataset.fixpFit) return; p.dataset.fixpFit = "1";
    const pl = p.querySelectorAll(".pl"), k = +p.dataset.k || 1; if (!pl.length || k >= 1.19) return;   /* jour avec un rendez-vous très court : on garde ses 72 px */
    const trop = p.scrollHeight - p.clientHeight; if (trop <= 0 || trop > 64) return;
    const plh = pl[0].offsetHeight, cs = getComputedStyle(p), place = p.clientHeight - num(cs.paddingTop) - num(cs.paddingBottom) - 1;
    const r = place / (pl.length * plh); if (!(r < 1) || r < .82) return;
    p.style.setProperty("--plh", (plh * r).toFixed(2) + "px"); p.dataset.k = (k * r).toFixed(3);
    p.querySelectorAll(".pr,.v-now").forEach(x => { const t = num(x.style.top), h = num(x.style.height);
      if (!isNaN(t)) x.style.top = (t * r).toFixed(1) + "px"; if (!isNaN(h)) { x.style.height = (h * r).toFixed(1) + "px"; if (x.classList.contains("pr")) { x.classList.toggle("v-une", h * r < 34); x.classList.toggle("v-deux", h * r >= 34 && h * r < 49.5); } } });
  };

  const marqueFerme = p => p.querySelectorAll(":scope>.pr").forEach(x => { const r = (S.rdv || []).find(y => String(y.id) === x.dataset.rdv); x.classList.toggle("fixp-ferme", !!(r && !r.cliente_id && /^Fermé/.test(r.titre || ""))); });
  const arrange = p => { if (!p) return; try { tient(p); marqueFerme(p); colonnes(p); } catch (e) { console.warn(e); } };
  /* la journée voisine (pendant un glissé, jour-glisse.js) a le même dessin */
  const aj0 = window.__agAjuste; if (aj0) window.__agAjuste = p => { aj0(p); arrange(p); };

  /* ---------- P-12 : en arrivant sur un autre jour, on se place sur son 1er rendez-vous (ou l'ouverture) ; aujourd'hui, juste avant maintenant ---------- */
  const place = (p, direct) => {
    const n = p.querySelector(".v-now"), prs = [...p.querySelectorAll(":scope>.pr:not(.barre)")].filter(x => x.offsetParent);
    let y;
    if (n && memeJour(S.jour, new Date())) y = n.offsetTop - 90;
    else if (prs.length) y = Math.min(...prs.map(x => x.offsetTop)) - 30;
    else { const hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || []) [(S.jour.getDay() + 6) % 7], m = hor && hor.d ? +String(hor.d).slice(0, 2) * 60 + +String(hor.d).slice(3, 5) : 540;
      const l = [...p.querySelectorAll(".pl")].find(x => +x.dataset.m >= m); y = l ? l.offsetTop - 20 : 0; }
    y = Math.max(0, Math.min(Math.round(y), p.scrollHeight - p.clientHeight));
    if (Math.abs(p.scrollTop - y) < 4) return;
    S.papY = y;
    if (direct || doux.matches || !p.scrollTo) p.scrollTop = y; else p.scrollTo({ top: y, behavior: "smooth" });
  };

  /* ---------- P-10 / D351 (20/12, Marie : « la pause et les jours fermés se ressemblent trop » ; « fermé en grille unie… on comprend
     bien que c'est fermé » ; « on pourrait pas écrire fermé ? », choix « B : à côté de la date » ; puis « le jour fermé, en Jour, se voit mal :
     qu'on écrive fermé à côté de mardi 22 décembre tout simplement ») — maquette docs/preuves/pause-ferme-2012/ou-ecrire-ferme.html (B) :
     · les rayures = SEULEMENT la pause (couleur d'appli, un peu plus foncée qu'avant) ;
     · une journée fermée (bloc « Fermé » de toute la journée, verrou « 🔒 Journée fermée », ou jour où le salon n'ouvre jamais) ou complète
       (maximum de clientes) = gris UNI, sans rayures ; un moment fermé (le matin…) = le même gris uni, avec son mot en petit ;
     · vue Jour : à droite de la date, « 🔒 Fermé » ou « 🔒 Complet » dans la couleur de l'appli, à la place de « X rendez-vous » ;
     · 3 jours et Semaine : « Fermé » / « Complet » en petit, centré en haut de la colonne du jour.
     24/12 (Marie : « quand c'est complet, il y a pas besoin que ce soit grisé… quand c'est fermé, oui ») : le gris = SEULEMENT fermé ;
       un jour complet garde le fond d'un jour ouvert, avec le mot « Complet » aux mêmes endroits.
     L'état se relit à chaque dessin : rouvrir la journée fait partir le mot tout de suite. */
  const ag0 = VUES.ag;
  const CADJ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const CADO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/></svg>';
  const fermeH = j => { const h = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || []; return Array.isArray(h) && h.length === 7 && h[(j.getDay() + 6) % 7] === null; };
  const estFerme = r => r && !r.cliente_id && r.statut !== "annule" && /^(Fermé|🔒 Journée fermée)/.test(r.titre || "");
  const entier = r => new Date(r.fin) - new Date(r.debut) >= 20 * 36e5;
  const rdvDe = id => (S.rdv || []).concat(S.tous || []).find(r => String(r.id) === String(id));
  /* liste = les rendez-vous de la semaine voisine qu'on fait glisser (sinon S.rdv, la semaine affichée) : le jour arrive déjà juste */
  const etatJ = (j, liste) => {
    const k = window.__jcEtat ? window.__jcEtat(j, liste) : "ouvert";
    if (k === "ferme" || fermeH(j) || (liste || S.rdv || []).concat(S.tous || []).some(r => estFerme(r) && entier(r) && memeJour(new Date(r.debut), j))) return "ferme";
    return k === "complet" ? "complet" : "ouvert";
  };
  window.__etatJour = etatJ;
  const MOT = { ferme: "Fermé", complet: "Complet" };
  /* 3 jours et Semaine (et la semaine voisine qu'on fait glisser) : gris uni + le mot SOUS LE NUMÉRO DU JOUR, dans la ligne des dates.
     20/12 soir (Marie : « le mardi 22, Mathéa est à 8 h et l'écriture Fermé est dessus… sous les numéros qu'on met complet ou fermé,
     et on monte un petit peu les chiffres ») : avant, le mot était posé en haut de la colonne, par-dessus le rendez-vous de la 1re heure. */
  const colonnes3 = (f, liste) => f.querySelectorAll(".av-col[data-av-j]").forEach(c => {
    c.querySelectorAll(":scope>.x-fc").forEach(x => x.remove());
    const e = etatJ(new Date(c.dataset.avJ), liste);
    c.classList.toggle("d351-f", e === "ferme");
    c.querySelectorAll(".av-b.bloc:not(.perso)").forEach(b => { const r = b.dataset.rdv && (rdvDe(b.dataset.rdv) || (liste || []).find(x => String(x.id) === String(b.dataset.rdv))); b.classList.add(r && entier(r) ? "d351-plein" : "d351-part"); });
    const g = c.parentElement, tj = g && [...g.children].find(x => x.classList && x.classList.contains("av-tj") && x.dataset.avJ === c.dataset.avJ);
    if (tj) {
      tj.querySelectorAll(":scope>.x-ft").forEach(x => x.remove()); tj.classList.toggle("x-tjf", e !== "ouvert");
      const al = (tj.getAttribute("aria-label") || "").replace(/ \((fermé|complet)\)/, "");
      if (e !== "ouvert") { tj.insertAdjacentHTML("beforeend", `<small class="x-ft">${MOT[e]}</small>`); tj.setAttribute("aria-label", al + ` (${MOT[e].toLowerCase()})`); }
      else tj.setAttribute("aria-label", al);
    }
  });
  (window.__voisinDeco = window.__voisinDeco || []).push((f, j, rdv) => colonnes3(f, rdv));
  VUES.ag = function () { const h = ag0.apply(this, arguments);
    try {
      const f = document.createElement("div"); f.innerHTML = h;
      const p = f.querySelector(".pap");
      if (p) {
        const e = etatJ(new Date(S.jour));
        p.classList.toggle("jc-ferme", e === "ferme");
        p.querySelectorAll(":scope>.pr[data-rdv]").forEach(x => { const r = rdvDe(x.dataset.rdv); if (estFerme(r)) x.classList.add(entier(r) ? "d351-plein" : "d351-part"); });
        const k = f.querySelector(".k.v9-jour");
        /* 20/12 (D351, Marie : « si elle clique là-dessus, que ça puisse réouvrir ou refermer… c'est bien qu'il y ait marqué fermé, ouvert » ;
           choix « 1 : petite fenêtre », maquette docs/preuves/pause-ferme-2012/toucher-cadenas.html) : tout jour à venir (aujourd'hui compris)
           a un BOUTON « Ouvert » / « Fermé » / « Complet » à droite de la date ; le toucher = data-jc="rond" → la petite fenêtre de
           jour-complet.js (Rouvrir ma journée / Fermer ma journée / Changer mon maximum), jamais de changement direct en un toucher.
           Jour fermé par ses horaires (ou par un bloc « Fermé » de toute la journée) : « Fermé » écrit, sans bouton (rien à rouvrir ici).
           Jour passé : « X rendez-vous » comme avant. */
        const jv = new Date(S.jour); jv.setHours(0, 0, 0, 0); const auj = new Date(); auj.setHours(0, 0, 0, 0);
        /* 20/12 soir : un jour fermé par « Fermer ce jour sur mon site » / « Fermer plusieurs jours » (bloc « Fermé » de toute la journée,
           fermer-site.js) se rouvre aussi en touchant « Fermé » : c'est alors la fenêtre de fermer-site.js (« Rouvrir ce jour sur mon site »). */
        const kjc = window.__jcEtat ? window.__jcEtat(jv) : "ouvert";
        const parBloc = e === "ferme" && kjc !== "ferme" && !!window.fsJour && (S.rdv || []).concat(S.tous || []).some(r => estFerme(r) && entier(r) && memeJour(new Date(r.debut), jv));
        const touche = jv >= auj && (e === "ouvert" || e === kjc || parBloc);
        if (k && touche) { k.classList.add("v9-jf"); const sp = k.querySelector("span");
          const mot = e === "ouvert" ? "Ouvert" : MOT[e], aide = e === "ouvert" ? "toucher pour fermer la journée" : e === "complet" ? "toucher pour changer le maximum" : "toucher pour rouvrir la journée";
          const bt = `<button type="button" class="x-et" ${parBloc ? `data-x-fs="${+jv}"` : 'data-jc="rond"'} data-e="${e}" aria-label="${mot}, ${aide}">${e === "ouvert" ? CADO : CADJ}${mot}</button>`;
          if (sp) sp.outerHTML = bt; else k.insertAdjacentHTML("beforeend", bt); }
        else if (k && e !== "ouvert") { k.classList.add("v9-jf"); const sp = k.querySelector("span"); if (sp) sp.outerHTML = `<em class="x-fe2">${CADJ}${MOT[e]}</em>`; }
      }
      colonnes3(f);
      return f.innerHTML;
    } catch (e) { console.warn(e); return h; } };
  document.addEventListener("click", async ev => {
    const b = ev.target.closest && ev.target.closest(".k.v9-jour .x-et[data-x-fs]"); if (!b || !window.fsJour) return;
    ev.preventDefault(); ev.stopPropagation(); const d = new Date(+b.dataset.xFs);
    try { const c = await window.fsJour.contenu(d); ouvre(window.fsJour.titre(d) + c); } catch (x) { console.error(x); dit("Oups, ça n’a pas marché. Réessaie."); }
  }, true);
  { const s = document.createElement("style");
    const AG = 'html body #E#E .vue[data-p="ag"]', GRIS = "rgba(28,43,75,.075)";
    s.textContent = `${AG} .pap.jc-ferme,${AG} .pap.jc-ferme .pl{background-image:none!important}
${AG} .pap.jc-ferme .pl{background-color:rgba(28,43,75,.07)!important}
${AG} .av-col.jc-ferme,${AG} .av-col.ferme,${AG} .av-col.d351-f{background-image:none!important;background-color:${GRIS}!important}
/* 20/12 (D369, Marie : « la colonne d'aujourd'hui, c'est la même que celle de dimanche et c'est la même de quand je ferme un jour » ; choix « La 2 bleu ciel ») :
   Semaine et 3 jours, toute la colonne d'aujourd'hui en bleu ciel léger (#DDEBFA en Ciel, --v-auj de vernis.js) ; les autres couleurs d'appli :
   la même teinte claire tirée de leur pastel (h1). Fermé ou complet : reste bleu ciel, jamais le gris (le mot reste sous la date). Le rond, « auj. »
   et le trait de l'heure ne changent pas. Plus fort que le gris ci-dessus (6 #E) : gagne aussi sur la semaine voisine qu'on fait glisser. */
html body #E#E#E#E#E#E .vue[data-p="ag"] .av-col.auj{background-image:none!important;background-color:var(--v-auj,color-mix(in srgb,var(--v-h1,#C8E6FC) 70%,#fff))!important}
${AG} .pap .pr.d351-plein,${AG} .av-g .av-b.bloc.d351-plein{background:transparent!important;box-shadow:none!important;border:0!important}
${AG} .pap .pr.d351-plein>*,${AG} .av-g .av-b.bloc.d351-plein>*{visibility:hidden}
/* 21/12 (Marie : « j'ai voulu cliquer sur l'horaire du 14 pour mettre une pause, ça m'a demandé si je voulais réouvrir ce jour…
   c'est uniquement si je clique sur mardi 22 qu'il faut me proposer ça ») : le bloc « Fermé » de toute la journée (invisible, seul le gris reste)
   laisse passer le doigt : toucher une heure d'un jour fermé = la fenêtre de l'heure (Nouveau rendez-vous, Pause…), comme un jour ouvert.
   Rouvrir le jour = toucher la date (« mar. 22 » en 3 jours / Semaine, « Fermé » à côté de la date en Jour). */
${AG} .pap .pr.d351-plein,${AG} .av-g .av-b.bloc.d351-plein{pointer-events:none!important}
${AG} .pap .pr.d351-part,${AG} .av-g .av-b.bloc.d351-part{background:${GRIS}!important;box-shadow:none!important;border:0!important}
${AG} .pap .pr.d351-part>b,${AG} .av-g .av-b.bloc.d351-part,${AG} .av-g .av-b.bloc.d351-part *{color:rgba(28,43,75,.55)!important}
${AG} .av-g .av-b.bloc.d351-part{text-align:center}
${AG} .av-col.d351-f .av-b.bloc.d351-part>*{visibility:hidden}
${AG} .av-col{position:relative}
/* 20/12 soir : « Fermé » / « Complet » sous le numéro du jour ; la ligne des dates passe de 54 à 58 px et le numéro monte un peu */
${AG} .av-g{grid-template-rows:58px minmax(0,1fr)!important}
${AG} .av-g>.av-tj{display:flex!important;flex-direction:column;align-items:center;justify-content:flex-start;height:58px!important;padding:3px 0 0!important}   /* un bouton centre son contenu : en colonne depuis le haut, tous les numéros sont à la même hauteur, avec ou sans mot */
${AG} .av-g.defile>em{height:58px!important}
${AG} .av-g>.av-tj>b{margin-top:1px!important}
${AG} .av-g>.av-tj>.x-ft{display:block;max-width:calc(100% + 4px);margin:0 -2px;font:500 10px/12px Jost,sans-serif!important;letter-spacing:0;color:var(--v-acc,#2F4C7A);white-space:nowrap;overflow:hidden;text-overflow:clip;pointer-events:none}
${AG} .av-g3>.av-tj>.x-ft{font-size:11.5px!important}
${AG} .k.v9-jour .x-fe2{display:inline-flex;align-items:center;gap:5px;flex:none;margin-left:10px;font:500 15px Jost,sans-serif!important;font-style:normal;color:var(--v-acc,#2F4C7A)!important;white-space:nowrap}
${AG} .k.v9-jour .x-fe2 svg,${AG} .k.v9-jour .x-et svg{width:15px;height:15px;flex:none}
${AG} .k.v9-jour .x-et{display:inline-flex;align-items:center;gap:5px;flex:none;margin:-12px -10px -12px 10px;padding:12px 10px;min-height:44px;box-sizing:border-box;border:0;background:none;font:500 15px Jost,sans-serif!important;font-style:normal;color:var(--v-acc,#2F4C7A)!important;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:manipulation;transition:transform .12s ease,opacity .12s ease}
${AG} .k.v9-jour .x-et[data-e="ouvert"]{color:#5B6B85!important}
${AG} .k.v9-jour .x-et:active{transform:scale(.92);opacity:.7}
@media (prefers-reduced-motion:reduce){${AG} .k.v9-jour .x-et{transition:opacity .12s ease}${AG} .k.v9-jour .x-et:active{transform:none}}
${AG} .k.v9-jf b{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
html body #E#E .v-pause:not(.v-pause-t),html body #E#E .v-pause.ps-gl{background:repeating-linear-gradient(135deg,var(--rvc-r1,color-mix(in srgb,var(--v-acc,#2F4C7A) 14%,#fff)) 0 7px,var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 28%,#fff)) 7px 14px)!important}
html body #E#E .av-pz,html body #E#E .av-pz.pz-tenu{background:repeating-linear-gradient(135deg,var(--rvc-r1,color-mix(in srgb,var(--v-acc,#2F4C7A) 14%,#fff)) 0 7px,var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 30%,#fff)) 7px 14px)!important}`;
    document.head.appendChild(s); }

  /* ---------- après chaque dessin ---------- */
  let cle = "";
  const r0 = rendu;
  rendu = function () {
    const out = r0.apply(this, arguments);
    try {
      const k = [S.onglet, modeAg(), S.jour ? new Date(S.jour).toDateString() : ""].join("|"), change = k !== cle, autreJour = !!cle && cle.split("|")[2] !== k.split("|")[2] && S.onglet === "ag" && modeAg() === "jour", arrive = !cle.startsWith("ag|"); cle = k;
      /* P-04 : changement de jour, de vue ou d'onglet → le haut revient */
      if (change) E.querySelectorAll('.vue[data-p="ag"].v9-replie').forEach(v => v.classList.remove("v9-replie"));
      const p = E.querySelector('.vue.on[data-p="ag"] .pap');
      if (p) { arrange(p); if (autreJour && window.__jgHeure == null) place(p, arrive); }   /* 24/12 : en venant d'un autre onglet, déjà à la bonne heure (rien ne défile tout seul) */   /* 12/12 : au glissé, jour-glisse.js garde la même heure */
      mois();
    } catch (e) { console.warn(e); }
    return out;
  };

  /* ---------- A-10 : appli restée ouverte la nuit → à minuit, le Planning passe au nouveau jour (s'il montrait « aujourd'hui ») ---------- */
  let ajd = new Date().toDateString();
  const minuit = async () => {
    const n = new Date(); if (n.toDateString() === ajd) return;
    const hier = ajd; ajd = n.toDateString();
    if (!S.jour || new Date(S.jour).toDateString() !== hier) return;   /* elle regardait un autre jour : on n'y touche pas */
    S.jour = n; S.lundi = lundiDe(n); S.papY = null; S.moisVu = null;
    if (E.classList.contains("fe")) return;   /* une fenêtre est ouverte : le prochain dessin prendra le nouveau jour */
    try { await chargeSemaine(); } catch (e) {}
    rendu();
  };
  setInterval(minuit, 20000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) minuit(); });
  addEventListener("focus", minuit);

  /* ---------- P-28 : en Mois, les 6 semaines tiennent toujours au-dessus de la barre du bas et du « + » ---------- */
  const mois = () => {
    E.querySelectorAll('.vue[data-p="ag"] .av-m.v9-m').forEach(m => {
      const bs = m.querySelectorAll(":scope>button[data-av-j]"); if (!bs.length) return;
      bs.forEach(b => { b.style.removeProperty("height"); const x = b.querySelector("b"); if (x) { x.style.removeProperty("width"); x.style.removeProperty("height"); x.style.removeProperty("font-size"); } });
      const lignes = Math.ceil(bs.length / 7), h0 = bs[0].offsetHeight, haut = bs[0].getBoundingClientRect().top;
      const ong = E.querySelector(".ong"), fab = E.querySelector(".v-fab:not([hidden])");
      const rE = E.getBoundingClientRect(), fixe = x => x.offsetParent === E ? rE.top + x.offsetTop * (rE.height / (E.offsetHeight || 1) || 1) : x.getBoundingClientRect().top, hautBarre = ong && fixe(ong);   /* 22/12 : la place fixe de la barre, pas sa taille quand elle grossit sous le doigt */
      const bas = Math.min(ong ? hautBarre : innerHeight, fab && fab.offsetParent ? fixe(fab) : innerHeight) - 6;   /* 24/12 : le rond « + » aussi : il grossit en arrivant, et les cases du mois changeaient de hauteur (petit iPhone) */
      const ech = E.getBoundingClientRect().height / (E.offsetHeight || 1) || 1;
      const h = Math.floor((bas - haut) / ech / lignes - 4);   /* 4 = l'écart entre deux lignes */
      if (!(h < h0) || h < 30) return;
      bs.forEach(b => { b.style.setProperty("height", h + "px", "important"); if (h < 48) { const x = b.querySelector("b"); if (x) { const t = Math.max(24, h - 12); x.style.setProperty("width", t + "px"); x.style.setProperty("height", t + "px"); x.style.setProperty("font-size", "15px", "important"); } } });
    });
  };
  let mt = 0;
  new MutationObserver(() => { if (mt) return; mt = requestAnimationFrame(() => { mt = 0; if (S.onglet === "ag" && E.querySelector('.vue[data-p="ag"] .av-m.v9-m')) mois(); }); }).observe(E, { childList: true, subtree: true });
  addEventListener("resize", () => { if (S.onglet === "ag") mois(); });

  /* ---------- P-37 : « Enregistrer » de l'ancienne fenêtre sans cliente posait un créneau « Bloqué » et disait « Rendez-vous enregistré ✓ » ----------
     Sans cliente, rien n'est écrit : la case secoue (bloquer passe par « Bloquer ce créneau »). */
  addEventListener("click", e => {
    const ok = e.target && e.target.closest && e.target.closest('.feuille .fc [data-a="nouveau-ok"]'); if (!ok) return;
    const i = E.querySelector(".fc #n-cli"); if (!i || i.value.trim()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const z = i.closest(".v9r-ch,.champ-cli,label,div") || i; z.classList.remove("fixp-secoue"); void z.offsetWidth; z.classList.add("fixp-secoue");
    try { i.focus({ preventScroll: true }); } catch (x) { i.focus(); }
    if (i.scrollIntoView) i.scrollIntoView({ block: "center", behavior: doux.matches ? "auto" : "smooth" });
    if (navigator.vibrate) navigator.vibrate(8);
  }, true);

  /* ---------- P-38 : « ajouter quand même ? » : une petite fenêtre par-dessus (avant : en bas, cachée sous la barre, le bouton tournait sans fin) ---------- */
  const hDit = d => d.getHours() + " h" + (d.getMinutes() ? " " + String(d.getMinutes()).padStart(2, "0") : "");
  /* le bouton « Enregistrer » montrait ses 3 points (boutons-verre.js) : on lui dit que l'enregistrement est abandonné */
  const lacheBouton = () => { const f = document.createElement("i"); f.className = "fe-x fixp-faux"; f.hidden = true; E.appendChild(f); try { f.click(); } finally { f.remove(); } };
  addEventListener("click", e => { if (e.target && e.target.classList && e.target.classList.contains("fixp-faux")) e.stopImmediatePropagation(); }, true);
  if (window.__demandeCreneau) window.__demandeCreneau = (gene, deb, fin) => {
    const fc = E.querySelector(".feuille .fc"), ok = fc && fc.querySelector('[data-a="nouveau-ok"]'); if (!ok) return dit("Ce créneau est déjà pris");
    lacheBouton(); E.querySelector(".fixp-q")?.remove();
    const cli = gene.filter(r => r.cliente_id), qui = r => (r.clientes && (r.clientes.prenom || nomCli(r.clientes))) || ((S.clientes || []).find(c => c.id === r.cliente_id) || {}).prenom || "Une cliente";
    const titre = cli.length ? `${esc(qui(cli[0]))} est déjà là de ${hDit(new Date(cli[0].debut))} à ${hDit(new Date(cli[0].fin))}.` : "Ce moment est bloqué" + (gene[0].titre && !/^🔒/.test(gene[0].titre) ? ` (« ${esc(gene[0].titre)} »)` : "") + ".";
    E.insertAdjacentHTML("beforeend", `<div class="fixp-q" role="alertdialog" aria-modal="true" aria-labelledby="fixp-q-t"><div><b id="fixp-q-t">${titre}</b><p>Tu veux ajouter ce rendez-vous quand même, de ${hDit(deb)} à ${hDit(fin)} ?</p><div class="fixp-bt"><button type="button" data-fixp-q="non">Non</button><button type="button" class="oui" data-fixp-q="oui">Oui, l’ajouter</button></div></div></div>`);
    const b = E.querySelector('.fixp-q [data-fixp-q="oui"]'); if (b) try { b.focus({ preventScroll: true }); } catch (x) {}
  };
  addEventListener("click", e => {
    const q = e.target && e.target.closest && e.target.closest(".fixp-q"); if (!q || e.target.closest("[data-fixp-abs]")) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const b = e.target.closest("[data-fixp-q]"); if (!b && e.target !== q) return;   /* un toucher dans la carte, à côté des boutons : rien */
    q.remove();
    if (b && b.dataset.fixpQ === "oui") { const ok = E.querySelector('.feuille .fc [data-a="nouveau-ok"]'); if (ok) { window.__forceCreneau = true; ok.click(); } }
  }, true);
  /* ---------- P-50 : « Pas venue » sur un rendez-vous qui n'a pas encore commencé : on demande avant (avant : marqué tout de suite, sans retour) ---------- */
  let absOk = "";
  addEventListener("click", e => {
    const a = e.target && e.target.closest && e.target.closest('.feuille [data-a="statut"][data-s="absente"][data-id]'); if (!a) return;
    if (absOk === a.dataset.id) { absOk = ""; return; }
    const r = (S.rdv || []).concat(S.tous || []).find(x => String(x.id) === a.dataset.id); if (!r || new Date(r.debut) <= new Date()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    E.querySelector(".fixp-q")?.remove();
    const qui = r.clientes ? (r.clientes.prenom || nomCli(r.clientes)) : (((S.clientes || []).find(c => c.id === r.cliente_id) || {}).prenom || "Elle");
    /* 15/12 nuit (D305) : la question s'affiche dans la bulle du bas (bulle-rdv.js), plus au milieu de l'écran ; « Oui » bleu nuit, « Non » en dernier */
    __bulle.question({ titre: "Son rendez-vous n’a pas encore commencé", texte: `${esc(qui)} a rendez-vous à ${hDit(new Date(r.debut))}. Noter une absence quand même ?`,
      boutons: `<button type="button" class="bl-bt nuit" data-fixp-abs="${esc(a.dataset.id)}">Oui</button><button type="button" class="bl-bt non" data-bl="non">Non</button>` });
  }, true);
  addEventListener("click", e => {
    const b = e.target && e.target.closest && e.target.closest("[data-fixp-abs]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const id = b.dataset.fixpAbs; __bulle.ferme();
    const a = E.querySelector(`.feuille [data-a="statut"][data-s="absente"][data-id="${CSS.escape(id)}"]`); if (a) { absOk = id; a.click(); }
  }, true);

  /* ---------- P-48 : la fiche d'un rendez-vous dit quel jour (ouverte depuis la Semaine, on ne savait pas si c'était jeudi ou vendredi) ---------- */
  const dateFiche = () => {
    const ft = E.querySelector(".feuille .fc .fiche-t:not([data-fixp-d])"); if (!ft) return;
    const b = E.querySelector('.feuille .fc [data-id]'), r = b && (S.rdv || []).concat(S.cloche || [], S.tous || []).find(x => String(x.id) === b.dataset.id);
    const h = ft.querySelector("h3"); if (!r || !h) return; ft.dataset.fixpD = "1";
    let t = new Date(r.debut).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }); if (new Date(r.debut).getFullYear() !== new Date().getFullYear()) t += " " + new Date(r.debut).getFullYear();
    h.insertAdjacentHTML("afterend", `<div class="sous fixp-date" style="text-align:left;margin:2px 0 0">${t.charAt(0).toUpperCase() + t.slice(1)}</div>`);
  };
  new MutationObserver(() => { if (E.classList.contains("fe")) dateFiche(); }).observe(E, { childList: true, subtree: true });

  /* la fenêtre se ferme : la question part avec elle */
  new MutationObserver(() => { if (!E.classList.contains("fe")) E.querySelector(".fixp-q")?.remove(); }).observe(E, { attributes: true, attributeFilter: ["class"] });

  /* ---------- P-36 : « + » : « clara » tapé sans toucher la proposition créait une 2e Clara, sans nom ni téléphone ----------
     v9-rdv.js nous demande avant de créer une cliente (window.__fixCliente) : s'il existe des clientes qui ressemblent,
     on les propose (« Laquelle ? ») avec un bouton clair « Nouvelle cliente : clara ». Rien n'est créé sans ce bouton. */
  const sa = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/^@+/, "");
  let neuveOk = "";
  window.__fixCliente = (pq, nom) => {
    const q = sa(nom); if (!q || neuveOk === q) return false;
    const mots = c => { const ig = sa(c.instagram); return [sa(c.prenom), sa(c.nom), sa(nomCli(c)), ig, ...ig.split(/[^a-z0-9]+/)].filter(Boolean); };
    const l = (S.clientes || []).filter(c => mots(c).some(m => m.startsWith(q)) || sa(nomCli(c)).startsWith(q))
      .sort((a, b) => sa(nomCli(a)).localeCompare(sa(nomCli(b)), "fr"));
    if (!l.length) return false;
    const z = pq.querySelector("#n-sug"), inp = pq.querySelector("#n-cli"); if (!z) return false;
    z.innerHTML = `<div class="fixp-dit">${l.length > 1 ? "Laquelle ?" : "C’est cette fiche ?"}</div>` + l.slice(0, 4).map(c => `<button type="button" data-su="n-pick" data-n="${esc(nomCli(c))}"><i>${esc(((String(c.prenom || "").replace(/^@+/, ""))[0] || "") + ((c.nom || "")[0] || "")).toUpperCase()}</i>${esc(nomCli(c))}${c.telephone ? `<span>${esc(c.telephone)}</span>` : ""}</button>`).join("")
      + `<button type="button" class="fixp-nouv" data-fixp-neuve="${esc(nom.trim())}">Nouvelle fiche : ${esc(nom.trim())}</button>`;
    const c = pq.querySelector(".v9r-cli"); if (c) { c.classList.remove("secoue"); void c.offsetWidth; c.classList.add("secoue"); }
    if (inp && inp.parentElement && inp.parentElement.scrollIntoView) inp.parentElement.scrollIntoView({ block: "nearest" });
    return true;
  };
  document.addEventListener("click", e => {
    const b = e.target && e.target.closest && e.target.closest("[data-fixp-neuve]"); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    neuveOk = sa(b.dataset.fixpNeuve); const z = b.closest("#n-sug"); if (z) z.innerHTML = "";
    const ok = E.querySelector(".feuille .pq [data-v9r-ok]"); if (ok) ok.click();
  }, true);
  /* une nouvelle saisie : il faudra redemander */
  document.addEventListener("input", e => { if (e.target && e.target.id === "n-cli" && sa(e.target.value) !== neuveOk) neuveOk = ""; });
  addEventListener("click", e => { if (e.target && e.target.closest && e.target.closest('[data-a="nouveau"]') && !e.target.closest(".feuille")) neuveOk = ""; }, true);
})();
