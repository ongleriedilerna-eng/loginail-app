/* Loginail · Mon site, version LÉGÈRE (03/12, Marie : « c'était mieux comment ils avaient fait iara… juste ça bouge un petit peu, c'est rigolo » ;
   « carte blanche »). Remplace D195 (tirer vers le bas = personnaliser), jugé lourd et lent.
   Maquette qui fait foi : site/idees/glisser-0212/v2.html (« Le site qui s'agrandit », comme iara). Réglé avec apple-design et gestures.
   · Derrière le panneau de Mon site : son site TEL QUE SES CLIENTES LE VOIENT (la même page que « Voir mon site », sans aucun studio).
   · On tire le panneau vers le BAS : il descend en élastique, son site GRANDIT sous le doigt ; on lâche : tout revient, avec un petit rebond.
   · Vers le HAUT : le panneau monte et cache presque tout son site (une bande de ~90 px reste) ; il y reste.
   · Toucher son site = « Voir mon site ». Le bouton « Personnaliser mon site » ouvre l'écran Personnaliser habituel.
   · Pendant un geste, rien d'autre ne bouge (« tirer pour actualiser » est coupé sur Mon site : actualise.js). */
(function () {
  if (typeof E === "undefined" || !E || /[?&]demo/.test(location.search)) return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)");

  const CSS = `
#gl-scene{position:absolute;inset:0;z-index:0;overflow:hidden;background:#EDE6E1;display:none;touch-action:none}
#E.gl-si #gl-scene{display:block}
/* son site, à 390 px de large comme sur un téléphone, mis à l'échelle ; sa photo en attendant qu'il soit chargé */
#gl-scene .gl-carte{position:absolute;left:0;top:0;width:390px;height:844px;transform-origin:0 0;overflow:hidden;background:#F6F3EF center/cover;will-change:transform}
#gl-scene .gl-carte iframe{position:absolute;inset:0;width:390px;height:844px;border:0;pointer-events:none;opacity:0;transition:opacity .35s ease;background:transparent}
#gl-scene.gl-vu .gl-carte iframe{opacity:1}
#E.gl-si>.vue.gl-vue{top:var(--gl-h,277px)!important;border-radius:28px 28px 0 0;padding-top:24px!important;overscroll-behavior-y:none;box-shadow:0 -10px 30px -18px rgba(0,0,0,.35);will-change:transform}
#E.gl-si.gl-haut>.vue.gl-vue{top:var(--gl-top,90px)!important}
#E.gl-si.gl-tire>.vue.gl-vue{bottom:calc(var(--gl-top,90px) - var(--gl-h,277px))!important}
#E.gl-si>.gi-bande{display:none!important}
/* pendant le geste, le panneau EST le doigt : aucune transition de l'appli ne doit le retarder */
#E.gl-tire>.vue.gl-vue,#E.gl-net>.vue.gl-vue{transition:none!important}
#gl-poignee{position:absolute;left:50%;top:calc(var(--gl-h,277px) + 9px);width:40px;height:5px;margin-left:-20px;border-radius:3px;background:rgba(30,28,27,.16);z-index:2;pointer-events:none;display:none}
#E.gl-si #gl-poignee{display:block}
#E.gl-si.gl-haut #gl-poignee{top:calc(var(--gl-top,90px) + 9px)}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="glisser-site">${CSS}</style>`);

  /* ---- le décor (posé une fois dans #E, il vit en dehors de la page Mon site, qui est souvent redessinée) ---- */
  const scene = document.createElement("div"); scene.id = "gl-scene"; scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = '<div class="gl-carte"></div>';
  const carte = scene.firstChild;
  const poignee = document.createElement("div"); poignee.id = "gl-poignee";
  const pose = () => { if (scene.isConnected) return; E.prepend(scene); E.append(poignee); };

  /* ---- son site, derrière : la page « Voir mon site » (même adresse que monsite.js) ---- */
  let fr = null, pret = false, brVu = "", tCharge = 0, vuGeste = false;
  const brouillonTxt = () => { try { return localStorage.getItem("loginail-brouillon") || ""; } catch (e) { return ""; } };
  const photo = () => { try { const b = brouillon() || {}, p = (b.photos || [])[b.principale || 0]; return p && p.url ? String(p.url) : ""; } catch (e) { return ""; } };
  function charge() {
    pret = false; scene.classList.remove("gl-vu"); tCharge = Date.now();
    if (fr) fr.remove();
    const ph = photo(); carte.style.backgroundImage = ph ? `url("${ph.replace(/"/g, "%22")}")` : "";
    fr = document.createElement("iframe"); fr.title = "Mon site"; fr.tabIndex = -1; fr.setAttribute("aria-hidden", "true");
    const f = fr; f.src = "loginail-creer/pret.html?public&appli=" + Date.now();
    f.onload = () => { if (f !== fr || !/pret\.html/.test(f.contentWindow && f.contentWindow.location.href || "")) return;
      pret = true; scene.classList.add("gl-vu"); brVu = brouillonTxt(); montreGeste(); };
    brVu = brouillonTxt(); carte.appendChild(f);
  }

  /* ---- mesures ---- */
  let H = 0, W = 0, HAUT = 0, COURSE = 1, s0 = 1, safeT = 0, TOP = 90, PH = -.4;
  const sonde = document.createElement("div"); sonde.style.cssText = "position:absolute;top:0;height:env(safe-area-inset-top);visibility:hidden;pointer-events:none";
  function mesure() {
    if (!sonde.isConnected) E.appendChild(sonde);
    H = E.clientHeight; W = E.clientWidth; if (!H || !W) return;
    HAUT = Math.round(Math.min(H * .40, 330)); COURSE = H - HAUT; s0 = W / 390; safeT = sonde.offsetHeight || 0;
    TOP = Math.round(Math.max(90, safeT + 70)); PH = (TOP - HAUT) / COURSE;
    E.style.setProperty("--gl-h", HAUT + "px"); E.style.setProperty("--gl-top", TOP + "px");
    rend(p);
  }

  /* ---- p : PH (en haut) · 0 (au milieu, posé) · > 0 (tiré vers le bas, élastique) — tout suit p ---- */
  let p = 0, anim = null;
  const vue = () => E.querySelector(':scope>.vue.on[data-p="si"]');
  function rend(x) {
    p = x; const v = vue(), fixe = E.classList.contains("gl-haut");
    const ty = fixe ? 0 : x * COURSE;
    if (v) v.style.transform = ty ? `translateY(${ty.toFixed(2)}px)` : "";
    poignee.style.transform = ty ? `translateY(${ty.toFixed(2)}px)` : "";
    /* son site : ancré en haut, il grandit avec le doigt ; vers le haut, il remonte un peu moins vite que le panneau (profondeur) */
    const t = Math.max(0, ty), k = Math.min(1, t / HAUT || 0);
    const z = s0 * 1.08 * (1 + t / (HAUT || 1) * .9), y = -16 * (1 - k) + (ty < 0 ? ty * .35 : 0);
    carte.style.transform = `translate(${((W - 390 * z) / 2).toFixed(2)}px,${y.toFixed(2)}px) scale(${z.toFixed(4)})`;
    E.classList.toggle("gl-tire", x !== 0 && !fixe);
  }
  /* ressort façon Apple : réponse en secondes, amortissement 1 = sans rebond ; part de la position et de la vitesse ACTUELLES (on peut le rattraper) */
  function ressort(o) {
    let x = o.de, v = o.vitesse || 0, der = performance.now(), id = 0, fini = false;
    const r = o.response || .42, d = o.amorti == null ? 1 : o.amorti, k = Math.pow(2 * Math.PI / r, 2), cc = 4 * Math.PI * d / r, eps = o.precision || .0008;
    const stop = () => { cancelAnimationFrame(id); fini = true; };
    if (doux.matches) { o.maj(o.vers); o.fin && o.fin(); return { stop() {} }; }
    const pas = t => { if (fini) return; const dt = Math.min(.05, Math.max(0, (t - der) / 1000)); der = t; const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n;
      for (let i = 0; i < n; i++) { const a = -k * (x - o.vers) - cc * v; v += a * h; x += v * h; }
      if (Math.abs(x - o.vers) < eps && Math.abs(v) < eps * 20) { o.maj(o.vers); fini = true; o.fin && o.fin(); return; }
      o.maj(x); id = requestAnimationFrame(pas); };
    id = requestAnimationFrame(pas); return { stop };
  }
  const elastique = (d, dim, c = .55) => (d * dim * c) / (dim + c * Math.abs(d));
  const projette = (v, dec = .994) => (v / 1000) * dec / (1 - dec);
  /* passer de « posé en haut » (top) à « suit le doigt » (décalage) : même place à l'écran, sans transition entre les deux */
  const net = f => { E.classList.add("gl-net"); f(); requestAnimationFrame(() => requestAnimationFrame(() => E.classList.remove("gl-net"))); };
  const libere = () => { if (E.classList.contains("gl-haut")) net(() => { E.classList.remove("gl-haut"); rend(p); }); };
  /* retour : sans rebond quand on revient d'en haut ; un petit rebond quand on lâche le site tiré vers le bas (le doigt lui a donné de l'élan) */
  function va(vers, v) { if (anim) anim.stop(); libere();
    const deBas = p > 0;
    anim = ressort({ de: p, vers, vitesse: (v || 0) / COURSE, response: deBas ? .5 : .42, amorti: deBas ? .72 : Math.abs(v || 0) > 600 ? .86 : 1, maj: rend,
      fin: () => { anim = null;
        if (vers === 0) net(() => { rend(0); E.classList.remove("gl-tire"); });
        if (vers === PH) net(() => { E.classList.add("gl-haut"); rend(PH); }); } }); }

  /* ---- le geste : le panneau (sa liste tout en haut) ou son site ; suit le doigt 1:1 ---- */
  let p0 = 0;
  const peut = () => actif && !E.classList.contains("fe") && !E.querySelector(".ms2-grand,.pont") && (vue() ? vue().scrollTop <= 0 : false);
  let tapeOk = false;
  function tirer(el, surSite) {
    let y0 = 0, x0 = 0, enCours = false, suivi = false, hist = [];
    const debut = (x, y) => { y0 = y; x0 = x; enCours = peut(); suivi = false; tapeOk = !!surSite; hist = [{ y, t: performance.now() }]; };
    const bouge = (x, y, ev) => { if (!enCours) return; const dy = y - y0, dx = x - x0;
      if (!suivi) { if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
        tapeOk = false;
        if (Math.abs(dx) > Math.abs(dy) || !peut() || (dy < 0 && p <= PH + .002)) { enCours = false; return; }
        suivi = true; y0 = y; if (anim) { anim.stop(); anim = null; } libere(); p0 = p; }
      if (ev.cancelable) ev.preventDefault();
      hist.push({ y, t: performance.now() }); if (hist.length > 6) hist.shift();
      let d = p0 * COURSE + (y - y0); const dH = PH * COURSE;
      if (d < dH) d = dH - elastique(dH - d, H);
      else if (d > 0) d = elastique(d, H, .62);   /* vers le bas : de plus en plus dur, comme un élastique */
      rend(d / COURSE); };
    const fin = () => { if (!suivi) { enCours = false; return; } suivi = false; enCours = false;
      const a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b.t - a.t); let v = (b.y - a.y) / dt * 1000; if (performance.now() - b.t > 90) v = 0;
      if (p > 0) return va(0, 0);
      const ou = p * COURSE + projette(v);
      va(ou < PH * COURSE / 2 ? PH : 0, v); };
    el.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY); else enCours = false; }, { passive: true });
    el.addEventListener("touchmove", e => bouge(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    el.addEventListener("touchend", fin); el.addEventListener("touchcancel", fin);
    let souris = false;
    el.addEventListener("mousedown", e => { if (e.button) return; souris = true; debut(e.clientX, e.clientY); });
    addEventListener("mousemove", e => { if (souris) bouge(e.clientX, e.clientY, e); });
    addEventListener("mouseup", () => { if (souris) { souris = false; fin(); } });
    /* un glissé ne doit pas finir en « clic » sur le bouton touché au départ */
    el.addEventListener("click", e => { if (Math.abs(p) > .02 && !E.classList.contains("gl-haut")) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  tirer(scene, true);
  /* toucher son site (sans glisser) = « Voir mon site » */
  scene.addEventListener("click", () => { if (!tapeOk || Math.abs(p) > .02 || E.classList.contains("gl-haut")) return;
    const v = vue(), b = v && v.querySelector('[data-ms2="voir"],[data-ms2="grand"]'); if (b) b.click(); });
  let vueTiree = null;

  /* ---- quand Mon site est à l'écran ---- */
  let actif = false;
  function suit() {
    const v = vue(), b = brouillon();
    const on = !!(v && S.onglet === "si" && b && b.nom && S.site);
    if (on !== actif) { actif = on; E.classList.toggle("gl-si", on);
      if (on) { pose(); mesure(); if (!fr || brouillonTxt() !== brVu) charge(); }
      else { if (anim) anim.stop(); E.classList.remove("gl-haut"); rend(0); E.classList.remove("gl-tire"); } }
    if (on) { if (!v.classList.contains("gl-vue")) v.classList.add("gl-vue");
      if (p && !anim) rend(p);   /* l'appli a redessiné la page : on remet tout à sa place */
      if (vueTiree !== v) { vueTiree = v; tirer(v); }
      /* elle a changé son site ailleurs dans l'appli : on relit son site derrière, au calme (au plus une fois toutes les 4 s) */
      if (p === 0 && !anim && fr && pret && brouillonTxt() !== brVu && Date.now() - tCharge > 4000) charge(); }
    E.querySelectorAll(":scope>.vue.gl-vue").forEach(x => { if (x !== v || !on) { x.classList.remove("gl-vue"); x.style.transform = ""; } });
  }
  let raf = 0;
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; suit(); }); }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", () => { if (actif) mesure(); });

  /* on montre le geste une fois : le panneau descend un peu (son site grandit) puis revient */
  function montreGeste() {
    if (vuGeste || doux.matches || !actif || p !== 0) return;
    let deja = false; try { deja = sessionStorage.getItem("gl-geste2") === "1"; } catch (e) {}
    if (deja) { vuGeste = true; return; }
    vuGeste = true; try { sessionStorage.setItem("gl-geste2", "1"); } catch (e) {}
    setTimeout(() => { if (!actif || p !== 0 || (vue() && vue().scrollTop > 0)) return;
      anim = ressort({ de: 0, vers: 46 / COURSE, response: .4, maj: rend, fin: () => setTimeout(() => { if (Math.abs(p - 46 / COURSE) < .01) va(0, 0); }, 200) }); }, 700);
  }

  window.GLISSER = { get pret() { return pret; }, get p() { return p; } };
  suit();
})();
