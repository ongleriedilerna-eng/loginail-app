/* ===== 20/12 (D373) · « FERMER MON SALON » DESSINÉ COMME « MA CAISSE » ET « TA DÉCLARATION URSSAF » =====
   Marie : « Fermer quelques jours… quand je l'ouvre, ça fait très ancien, ça fait pas Apple Design et c'est pas très cool à utiliser » ;
   « exactement comme le truc de l'URSSAF et de la caisse » ; maquette avant / après : « oui, et met en ligne ».
   · Jour / Semaine / Mois et La journée / Le matin / L'après-midi = le sélecteur gris de l'URSSAF, rond blanc qui GLISSE
     (au toucher, ou tiré au doigt : il suit 1:1, résiste au bord, se pose où on le lance) ; « Quel moment ? » enlevé (les mots suffisent) ;
   · en bas, le bloc bleu nuit de Ma caisse : combien de jours en grand, les dates dessous, le bouton blanc dedans ;
     plus de bouton gris « Choisis tes jours » (conseil des vidéos : jamais un bouton grisé sans dire pourquoi) : « 0 jour,
     tes clientes peuvent réserver », et toucher le bloc fait bouger le calendrier ;
   · « Déjà fermé » : les jours fériés rangés dans une seule ligne qui s'ouvre ; ses propres fermetures restent visibles ;
     « Du 28 décembre au 30 décembre » → « Du 28 au 30 décembre » ;
   · une seule phrase sous le titre ; la petite phrase du bas (« Pour rouvrir… ») enlevée ;
   · calendrier, lignes, boutons : coins 20 px, sans ombre, boutons ronds de 52 px (aussi « Fermer lundi 21 ? » du Planning,
     « Lundi 21 décembre » et « 2 clientes ont déjà rendez-vous »).
   Ce que fait la fenêtre (suite.js, rdv.js, fermer-site.js, jour-complet.js) ne change pas : seulement le dessin, refait juste après
   chaque réécriture de la fenêtre (comme egal-planning.js). Chargé en dernier. */
(function () {
  const COURBE = "cubic-bezier(.32,.72,0,1)";
  const calme = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const P = "html body #E#E#E#E";
  const st = document.createElement("style"); st.id = "egal-fermer-css";
  st.textContent = `
/* --- le sélecteur de l'URSSAF --- */
${P} .feuille .cg-p.egf-seg{position:relative!important;display:flex!important;flex-wrap:nowrap!important;gap:0!important;background:rgba(28,43,75,.07)!important;border-radius:99px!important;padding:3px!important;margin:0 0 14px!important;touch-action:pan-y;user-select:none;-webkit-user-select:none}
${P} .feuille .cg-p.egf-seg button{position:relative!important;z-index:1;flex:1 1 0!important;min-width:0!important;height:36px!important;padding:0 4px!important;margin:0!important;border:0!important;border-radius:99px!important;background:none!important;box-shadow:none!important;color:#6E7A8E!important;font:400 15px/1 Jost,sans-serif!important;white-space:nowrap;transition:color .25s!important;-webkit-tap-highlight-color:transparent}
${P} .feuille .cg-p.egf-seg button.on{color:var(--n9-nuit,#1C2B4B)!important;font-weight:500!important}
${P} .feuille .cg-p.egf-seg button:active{transform:none!important}
${P} .feuille .egf-pouce{position:absolute;top:3px;bottom:3px;left:3px;border-radius:99px;background:#fff;box-shadow:0 3px 8px -3px rgba(28,43,75,.28),0 0 0 .5px rgba(28,43,75,.05);will-change:transform;z-index:0;pointer-events:none}
${P} .feuille .egf-cache{display:none!important}
@media (max-width:350px){${P} .feuille .cg-p.egf-seg button{font-size:13.5px!important}}
/* --- le calendrier : coins 20 px, sans ombre ; aujourd'hui = un point, pas un souligné --- */
${P} .feuille .cg-cal{border-radius:20px!important;box-shadow:none!important;padding:12px 10px 10px!important;margin:0 0 14px!important}
${P} .feuille .cg-nav b{font:600 16px/1.2 Jost,sans-serif!important}
${P} .feuille .cg-c{position:relative}
${P} .feuille .cg-c.auj b{text-decoration:none!important;font-weight:600}
${P} .feuille .cg-c.auj:not(.on):not(.ferme):not(.cg-pont)::after{content:"";position:absolute;left:50%;bottom:4px;width:4px;height:4px;margin-left:-2px;border-radius:50%;background:currentColor}
/* --- Jour : Du / Au dans une carte blanche, comme les réglages de l'iPhone --- */
${P} .feuille .egf-dates{background:#fff;border-radius:20px;padding:0 16px;margin:0 0 14px}
${P} .feuille .egf-r{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px}
${P} .feuille .egf-r+.egf-r{border-top:.5px solid rgba(28,43,75,.1)}
${P} .feuille .egf-r>.lab2{margin:0!important;font:400 16px/1 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important}
${P} .feuille .egf-r>:is(#cg-du,#cg-au){display:block!important;width:auto!important;min-width:0!important;height:36px!important;margin:0!important;padding:0 12px!important;border:0!important;border-radius:10px!important;background:rgba(28,43,75,.07)!important;font:400 16px/36px Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important}
/* --- le bloc bleu nuit de Ma caisse, le bouton dedans --- */
${P} .feuille .egf-bloc{text-align:center;margin:2px 0 0!important;padding:20px 18px 18px!important;border-radius:28px!important}
${P} .feuille .egf-bloc .cs-lab{display:block;font:400 14.5px/1.3 Jost,sans-serif;opacity:.85;margin:0}
${P} .feuille .egf-bloc .egf-n{font:700 46px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;margin:6px 0 8px;white-space:nowrap}
${P} .feuille .egf-bloc .egf-q{min-height:1.3em;opacity:.85;font-size:15px}
${P} .feuille .egf-bloc [data-su="cg-ok"]{display:block!important;width:100%!important;height:52px!important;margin:16px 0 0!important;padding:0 16px!important;border:0!important;border-radius:99px!important;background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;font:500 17px/1 Jost,sans-serif!important;box-shadow:none!important;opacity:1!important;transition:transform .12s ease-out,background-color .25s,color .25s!important}
${P} .feuille .egf-bloc [data-su="cg-ok"]:active{transform:scale(.97)!important}
${P} .feuille .egf-bloc [data-su="cg-ok"]:disabled{background:rgba(255,255,255,.12)!important;color:rgba(255,255,255,.85)!important;pointer-events:none}
@supports (corner-shape:squircle){${P} .feuille .egf-bloc [data-su="cg-ok"]{corner-shape:round}}
/* --- Déjà fermé --- */
${P} .feuille .rv-ferm>.lab2{display:block!important;margin:26px 2px 8px!important;font:500 15px/1.3 Jost,sans-serif!important;color:var(--n9-nuit,#1C2B4B)!important;text-transform:none!important;letter-spacing:0!important;opacity:1!important}
${P} .feuille .rv-ferm>.su-carte{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:none!important;padding:0 16px!important;overflow:hidden}
${P} .feuille .rv-ferm .su-lg{min-height:58px;padding:10px 0!important;border:0!important;display:flex;align-items:center;justify-content:space-between;gap:12px}
${P} .feuille .rv-ferm .su-lg+.su-lg{border-top:.5px solid rgba(28,43,75,.1)!important}
${P} .feuille .rv-ferm .su-lg>div{font:400 16px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
${P} .feuille .rv-ferm .su-lg>div span{display:block;font-size:13.5px;color:#6E7A8E;margin-top:2px}
${P} .feuille .rv-ferm .su-b{height:34px!important;padding:0 14px!important;border:0!important;border-radius:99px!important;background:rgba(28,43,75,.07)!important;color:var(--n9-nuit,#1C2B4B)!important;font:500 14px/34px Jost,sans-serif!important;box-shadow:none!important;transition:transform .12s ease-out}
${P} .feuille .rv-ferm .su-b:active{transform:scale(.94)}
${P} .feuille .rv-ferm .egf-ferh{width:100%;background:none;border:0;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit;color:inherit}
${P} .feuille .rv-ferm .egf-ferh i{font-style:normal;display:flex;align-items:center;gap:8px;color:#6E7A8E;font-size:15px}
${P} .feuille .rv-ferm .egf-ferh svg{transition:transform .3s ${COURBE}}
${P} .feuille .rv-ferm.egf-ouvert .egf-ferh svg{transform:rotate(90deg)}
${P} .feuille .rv-ferm .su-lg.egf-fer{display:none!important}
${P} .feuille .rv-ferm .su-lg.egf-fer>div span{display:none}
${P} .feuille .rv-ferm.egf-ouvert .su-lg.egf-fer{display:flex!important}
/* --- les autres fenêtres de la fermeture (« 2 clientes ont déjà rendez-vous », « Lundi 21 décembre » du Planning) : boutons ronds --- */
${P} .feuille .fc:is(:has(>.cg-t),:has(>.fs-titre),:has(>[data-jc])) .btn{height:52px!important;border-radius:99px!important;font:500 17px/1 Jost,sans-serif!important;box-shadow:none!important}
${P} .feuille .fc:is(:has(>.cg-t),:has(>.fs-titre),:has(>[data-jc])) .btn.clair{background:#fff!important;color:var(--n9-nuit,#1C2B4B)!important;border:0!important}
${P} .feuille .fc:has(>.cg-t) .su-carte.cg-conf{background:#fff!important;border:0!important;border-radius:20px!important;box-shadow:none!important}
${P} .feuille .fc:has(>[data-jc])>.jc-etat{border-radius:20px!important;box-shadow:none!important;border:0!important;padding:14px 16px!important;font-size:15px!important;line-height:1.4!important}
${P} .feuille .fc:has(>[data-jc]) .btn+.btn{margin-top:10px!important}
${P} .feuille .fc>.jc-note.fs-t{background:#fff;border-radius:20px;padding:14px 16px;margin:14px 0 6px!important;text-align:left!important;font:400 15px/1.4 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
@media (prefers-reduced-motion:reduce){${P} .feuille .rv-ferm .egf-ferh svg{transition:none}}`;
  document.head.appendChild(st);

  const MOIS_L = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const JOURS_L = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const Maj = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const date = s => new Date(s + "T12:00:00");
  const jm = (d, mois) => `${JOURS_L[d.getDay()]} ${d.getDate()}${mois ? " " + MOIS_L[d.getMonth()] : ""}`;

  /* ---------- le rond blanc du sélecteur ---------- */
  let AVANT = null, NOUS = false, TIRE = null;
  const xDe = p => { try { return new DOMMatrix(getComputedStyle(p).transform).m41; } catch (e) { return 0; } };
  const groupe = g => g.classList.contains("cg-sem") ? "sem" : "mo";
  function poseRond(g) {
    const bs = [...g.querySelectorAll("button")], n = bs.length || 1, on = Math.max(0, bs.findIndex(b => b.classList.contains("on")));
    const p = document.createElement("div"); p.className = "egf-pouce"; p.style.width = `calc((100% - 6px) / ${n})`; g.prepend(p);
    p.style.transform = `translateX(${on * 100}%)`;
    const A = AVANT && AVANT[groupe(g)];
    if (A && Date.now() - A.t < 900 && !calme()) { const to = on * p.offsetWidth; if (Math.abs(to - A.x) > 1) p.animate([{ transform: `translateX(${A.x}px)` }, { transform: `translateX(${to}px)` }], { duration: 420, easing: COURBE }); }
  }
  /* toucher un mot : on retient où était le rond (suite.js réécrit la fenêtre), il repart de là */
  window.addEventListener("click", e => { const b = e.target.closest && e.target.closest('#E .feuille .cg-p.egf-seg button'); if (!b) return;
    const g = b.parentElement, p = g.querySelector(".egf-pouce"); AVANT = AVANT || {}; AVANT[groupe(g)] = { x: p ? xDe(p) : 0, t: Date.now() }; }, true);
  /* tirer le rond au doigt */
  window.addEventListener("pointerdown", e => { const g = e.target.closest && e.target.closest("#E .feuille .cg-p.egf-seg"); if (!g) return;
    const p = g.querySelector(".egf-pouce"); if (!p) return;
    const bs = [...g.querySelectorAll("button")], w = p.offsetWidth, on = Math.max(0, bs.findIndex(b => b.classList.contains("on")));
    /* on ne tire que si le doigt est posé sur le rond ; ailleurs, c'est un simple toucher */
    const r = g.getBoundingClientRect(), k = (g.offsetWidth / (r.width || 1)) || 1, xi = (e.clientX - r.left) * k - 3;
    if (xi < on * w - 4 || xi > (on + 1) * w + 4) return;
    e.stopPropagation();
    p.getAnimations().forEach(a => a.cancel());
    TIRE = { g, p, bs, w, k, id: e.pointerId, x0: e.clientX, depart: xDe(p), max: (bs.length - 1) * w, bouge: false, pts: [[e.clientX, e.timeStamp]] }; }, true);
  window.addEventListener("pointermove", e => { if (!TIRE) return; const d = (e.clientX - TIRE.x0) * TIRE.k;
    if (!TIRE.bouge) { if (Math.abs(d) < 6) return; TIRE.bouge = true; try { TIRE.g.setPointerCapture(TIRE.id); } catch (_) {} }
    let x = TIRE.depart + d; const M = TIRE.max, W = TIRE.w;
    if (x < 0) x = -(-x * W * .55) / (W + .55 * -x); else if (x > M) x = M + ((x - M) * W * .55) / (W + .55 * (x - M));   /* résiste au bord */
    TIRE.p.style.transform = `translateX(${x}px)`; TIRE.pts.push([e.clientX, e.timeStamp]); if (TIRE.pts.length > 5) TIRE.pts.shift(); }, true);
  const lache = e => { if (!TIRE) return; const T = TIRE; setTimeout(() => { TIRE = null; }, 0);
    if (!T.bouge) return;   /* un simple toucher : le clic normal s'en occupe */
    const x = xDe(T.p), a = T.pts[0], z = T.pts[T.pts.length - 1], v = (z[1] - a[1]) > 0 ? (z[0] - a[0]) * T.k / (z[1] - a[1]) * 1000 : 0;
    const fin = x + (v / 1000) * .99 / (1 - .99);   /* où le lancer l'emmène (projection d'Apple, version vive) */
    const i = Math.max(0, Math.min(T.bs.length - 1, Math.round(fin / T.w)));
    if (!T.bs[i].classList.contains("on")) { AVANT = AVANT || {}; AVANT[groupe(T.g)] = { x, t: Date.now() }; NOUS = true; T.bs[i].click(); NOUS = false; }
    else { const to = i * T.w; if (!calme()) T.p.animate([{ transform: `translateX(${x}px)` }, { transform: `translateX(${to}px)` }], { duration: 320, easing: COURBE }); T.p.style.transform = `translateX(${to}px)`; } };
  window.addEventListener("pointerup", lache, true);
  window.addEventListener("pointercancel", lache, true);

  /* ---------- le bloc bleu nuit : combien, quand ---------- */
  function lisBouton(t) {
    const rouvre = /^Rouvrir/.test(t);
    let n = 0, un = "jour", plu = "jours";
    const m = t.match(/(\d+)\s+(jours|matins|après-midis)/);
    if (m) n = +m[1];
    else if (/ce jour|ce matin|cet après-midi/.test(t)) n = 1;
    if (/matin/.test(t)) { un = "matin"; plu = "matins"; } else if (/après-midi/.test(t)) { un = "après-midi"; plu = "après-midis"; }
    return { rouvre, n, gros: n ? `${n} ${n > 1 ? plu : un}` : "0 jour" };
  }
  function quand(fc, n) {
    const du = fc.querySelector("#cg-du"), au = fc.querySelector("#cg-au");
    let L;
    if (du && au && du.value) { L = []; for (let d = date(du.value); d <= date(au.value || du.value) && L.length < 70; d.setDate(d.getDate() + 1)) L.push(new Date(d)); }
    else if (window.__cgSel) L = window.__cgSel().map(date);   /* 23/12 : tous les jours choisis, même ceux d'un autre mois */
    else L = [...fc.querySelectorAll(".cg-jours .cg-c.on[data-cgd]")].map(c => date(c.dataset.cgd));
    if (!n) return "Tes clientes peuvent réserver";
    if (!L.length || L.length < n) return n > 1 ? "Sur plusieurs semaines" : "";
    L.sort((a, b) => a - b);
    const suite = L.every((d, i) => !i || (d - L[i - 1]) <= 864e5 * 1.1);
    if (L.length === 1) return Maj(jm(L[0], true));
    const a = L[0], b = L[L.length - 1], meme = a.getMonth() === b.getMonth();
    if (suite) return L.length === 2 ? `${Maj(jm(a, !meme))} et ${jm(b, true)}` : `Du ${jm(a, !meme)} au ${jm(b, true)}`;
    if (meme && L.length <= 5) return `Le ${L.slice(0, -1).map(d => d.getDate()).join(", ")} et ${b.getDate()} ${MOIS_L[b.getMonth()]}`;
    return `Du ${a.getDate()} ${MOIS_L[a.getMonth()]} au ${b.getDate()} ${MOIS_L[b.getMonth()]}`;
  }
  function majBloc(fc) {
    const bl = fc.querySelector(".egf-bloc"), ok = bl && bl.querySelector('[data-su="cg-ok"]'); if (!ok) return;
    const L = lisBouton(ok.textContent.trim());
    const lab = L.rouvre ? "Déjà fermé sur ton site" : "Fermé sur ton site", q = quand(fc, L.n);
    const a = bl.querySelector(".egf-lab"), g = bl.querySelector(".egf-n"), s = bl.querySelector(".egf-q");
    if (a.textContent !== lab) a.textContent = lab;
    g.style.fontSize = L.gros.length > 9 ? "36px" : "";
    if (g.textContent !== L.gros) { const avant = g.textContent; g.textContent = L.gros; if (avant && !calme()) g.animate([{ opacity: .35, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: COURBE }); }
    if (s.textContent !== q) s.textContent = q;
  }

  /* ---------- on range la fenêtre (elle est réécrite à chaque choix) ---------- */
  let OUVERT = false;
  function range() {
    const E = document.getElementById("E"); if (!E) return;
    const fc = E.querySelector(".feuille .fc"); if (!fc) return;
    const ok = fc.querySelector('[data-su="cg-ok"]');
    if (ok) {
      fc.querySelectorAll(":scope>.cg-p").forEach(g => { if (!g.classList.contains("egf-seg")) { g.classList.add("egf-seg"); poseRond(g); } });
      /* la phrase sous le titre : une seule (4 lignes coupées « toi- / même » sur un petit iPhone) */
      const so = fc.querySelector(":scope>h3.cg-t+.sous"), CT = "Ton site ne prend plus de réservation ces jours-là.";
      if (so && so.textContent !== CT && /^Ton site ne prend aucune/.test(so.textContent)) so.textContent = CT;
      /* « Quel moment ? » : les mots suffisent */
      fc.querySelectorAll(":scope>.lab2").forEach(l => { if (/^Quel moment/.test(l.textContent.trim()) && !l.classList.contains("egf-cache")) l.classList.add("egf-cache"); });
      /* la petite phrase du bas (« Pour rouvrir : touche un jour au cadenas… ») : le bouton Rouvrir suffit */
      fc.querySelectorAll(":scope>.sous").forEach(s => { if (/^Pour rouvrir/.test(s.textContent.trim()) && !s.classList.contains("egf-cache")) s.classList.add("egf-cache"); });
      /* Jour : Du / Au dans une carte */
      const du = fc.querySelector(":scope>#cg-du"), au = fc.querySelector(":scope>#cg-au");
      if (du && au && !fc.querySelector(".egf-dates")) {
        const ld = du.previousElementSibling, la = au.previousElementSibling, c = document.createElement("div"); c.className = "egf-dates";
        ld.before(c);
        [[ld, du], [la, au]].forEach(([l, i]) => { const r = document.createElement("div"); r.className = "egf-r"; if (l && l.classList.contains("lab2")) r.appendChild(l); r.appendChild(i); c.appendChild(r); });
      }
      /* le bloc bleu nuit, le bouton dedans */
      let bl = fc.querySelector(".egf-bloc");
      if (!bl) { bl = document.createElement("div"); bl.className = "noire cs-noire egf-bloc";
        bl.innerHTML = `<small class="cs-lab egf-lab"></small><div class="egf-n"></div><small class="cs-lab egf-q"></small>`;
        ok.before(bl); bl.appendChild(ok); ok.removeAttribute("style"); }
      const rv = bl.querySelector(".rv-ferm"); if (rv) bl.after(rv);
      majBloc(fc);
    }
    /* Déjà fermé : les jours fériés dans une seule ligne qui s'ouvre */
    const rv = fc.querySelector(".rv-ferm");
    if (rv && !rv.dataset.egf) {
      rv.dataset.egf = "1";
      /* « Du 28 décembre au 30 décembre » → « Du 28 au 30 décembre » (tient sur une ligne) */
      rv.querySelectorAll(".su-lg>div").forEach(d => { const t = d.firstChild; if (t && t.nodeType === 3) t.textContent = t.textContent.replace(/^Du (\d+) (\S+) au \1 \2$/, "$1 $2").replace(/^Du (\d+) (\S+) au (\d+) \2$/, "Du $1 au $3 $2"); });
      const lignes = [...rv.querySelectorAll(".su-lg")], fer = lignes.filter(l => { const s = l.querySelector("span"); return s && /^Férié/.test(s.textContent.trim()); });
      if (fer.length > 1) {
        fer.forEach(l => l.classList.add("egf-fer"));
        const h = document.createElement("button"); h.type = "button"; h.className = "su-lg egf-ferh";
        h.innerHTML = `<div>Jours fériés<span>Fermés sur ton site</span></div><i>${fer.length}<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></i>`;
        h.setAttribute("aria-expanded", String(OUVERT));
        fer[0].before(h); fer.forEach(l => h.parentNode.appendChild(l));
        rv.classList.toggle("egf-ouvert", OUVERT);
      }
    }
  }
  /* ouvrir / refermer les jours fériés */
  document.addEventListener("click", e => { const h = e.target.closest && e.target.closest("#E .feuille .egf-ferh"); if (!h) return;
    e.stopPropagation(); const rv = h.closest(".rv-ferm"); OUVERT = !rv.classList.contains("egf-ouvert");
    rv.classList.toggle("egf-ouvert", OUVERT); h.setAttribute("aria-expanded", String(OUVERT));
    if (OUVERT && !calme()) rv.querySelectorAll(".egf-fer").forEach((l, i) => l.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "none" }], { duration: 280, delay: Math.min(i, 8) * 18, easing: COURBE, fill: "backwards" }));
    if (OUVERT) { const f = h.closest(".feuille"); if (f) setTimeout(() => f.scrollTo({ top: f.scrollTop + h.getBoundingClientRect().top - f.getBoundingClientRect().top - 120, behavior: calme() ? "auto" : "smooth" }), 60); } }, true);
  /* aucun jour choisi et on touche le bloc : le calendrier bouge un peu, et la phrase dit quoi faire */
  document.addEventListener("click", e => { const bl = e.target.closest && e.target.closest("#E .feuille .egf-bloc"); if (!bl) return;
    const ok = bl.querySelector('[data-su="cg-ok"]'); if (!ok || !ok.disabled) return;
    const cal = bl.parentElement.querySelector(".cg-cal, .egf-dates");
    if (cal && !calme()) cal.animate([{ transform: "none" }, { transform: "scale(1.02)" }, { transform: "none" }], { duration: 380, easing: COURBE });
    try { dit("Touche tes jours sur le calendrier"); } catch (_) {} });

  const go = () => { const E = document.getElementById("E"); if (!E) return setTimeout(go, 200);
    new MutationObserver(() => { try { range(); } catch (x) { console.error(x); } }).observe(E, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["class", "disabled"] });
    document.addEventListener("change", () => { const fc = E.querySelector(".feuille .fc"); if (fc) try { majBloc(fc); } catch (x) {} }); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
