/* 10/12 (Marie : « dans la photo faut qu'elle puisse modifier, agrandir sa photo. Pareil pour le salon ») :
   « Ma photo » et « Le salon » (Mon site) ouvrent le même écran noir que la photo de l'en-tête (D171, loginail-creer/perso/photo-entete.js) :
   · le cadre a la forme où la photo se verra sur son site : un rond pour « Ma photo », un rectangle debout (4 sur 5) pour le salon ;
   · 1 doigt = placer ; 2 doigts ou le curseur = agrandir (×1 à ×4) ; jamais de trou : au-delà, la photo résiste comme un élastique
     puis revient en douceur (ressort sans rebond, 0,35 s ; apple-design) ;
   · « Changer de photo » = les photos de son iPhone ; « Enlever » = une question ;
   · « Annuler » = rien ne change ; « C'est bon » = la photo recadrée part sur son site.
   La photo d'origine et le cadrage sont gardés : elle peut revenir plus tard et dé-zoomer.
   PHOTO_CADRE.ouvre({ src, forme: "rond" | "salon" | "carre" | "haut", cadrage, titre, neuve, nette }) → Promise :
     { url, orig, cadrage } (C'est bon) · { enleve: true } (Enlever) · null (Annuler) */
(() => {
  const D = document;
  const FORMES = { rond: { w: 1, h: 1, sortie: [600, 600] }, salon: { w: 4, h: 5, sortie: [880, 1100] },
    carre: { w: 1, h: 1, sortie: [1000, 1000], source: 1800, poids: 330000 },
    haut: { w: 4, h: 5, sortie: [1200, 1500], source: 2200, poids: 700000 } };   /* 24/12 : la photo du haut de son site, pendant la création */   /* 24/12 : les photos d'une option ou d'une prestation, carrées comme sur son site */
  const CSS = `
#pcEdit{position:fixed;inset:0;z-index:2147483000;background:#121722;color:#fff;display:flex;flex-direction:column;opacity:0;pointer-events:none;transition:opacity .2s ease;font-family:Jost,sans-serif;-webkit-user-select:none;user-select:none}
#pcEdit.ouvert{opacity:1;pointer-events:auto}
#pcEdit .pcCol{flex:1;display:flex;flex-direction:column;width:100%;max-width:520px;margin:0 auto;min-height:0}
#pcEdit .pcHaut{height:calc(58px + env(safe-area-inset-top));display:flex;align-items:center;justify-content:space-between;padding:env(safe-area-inset-top) 16px 0;flex:none}
#pcEdit .pcHaut button{background:none;border:0;color:#CFD8E3;font:400 16px Jost,sans-serif;padding:10px 4px;min-width:70px;min-height:44px;text-align:left;cursor:pointer}
#pcEdit .pcHaut b{font:700 17px "General Sans",Jost,sans-serif}
#pcEdit .pcHaut span{min-width:70px}
#pcEdit .pcScene{flex:1;position:relative;overflow:hidden;touch-action:none;min-height:0;cursor:grab}
#pcEdit .pcScene img{position:absolute;max-width:none;max-height:none;user-select:none;-webkit-user-drag:none;pointer-events:none}
#pcEdit .pcCadre{position:absolute;pointer-events:none;transform:scale(.94);transition:transform .22s cubic-bezier(.2,.8,.2,1);overflow:hidden}
#pcEdit.ouvert .pcCadre{transform:none}
#pcEdit .pcVoile{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
#pcEdit .pcCadre::before{content:"";position:absolute;inset:0;opacity:0;transition:opacity .15s;
  background:linear-gradient(90deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0),
             linear-gradient(180deg,transparent calc(33.33% - .5px),rgba(255,255,255,.35) 0 calc(33.33% + .5px),transparent 0 calc(66.66% - .5px),rgba(255,255,255,.35) 0 calc(66.66% + .5px),transparent 0)}
#pcEdit .pcScene.bouge .pcCadre::before{opacity:1}
#pcEdit .pcAide{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:13.5px;color:#CFD8E3;transition:opacity .3s;pointer-events:none;padding:0 16px}
#pcEdit .pcAide.cache{opacity:0}
#pcEdit .pcReg{display:flex;align-items:center;gap:12px;padding:16px 28px 6px;flex:none}
#pcEdit .pcReg svg{flex:none;fill:none;stroke:#CFD8E3;stroke-width:1.6}
#pcEdit input[type=range]{flex:1;border:0;outline:none;margin:0;-webkit-appearance:none;appearance:none;height:28px;background:transparent}
#pcEdit input[type=range]::-webkit-slider-runnable-track{height:3px;border-radius:3px;background:#4A5266}
#pcEdit input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;margin-top:-10.5px;box-shadow:0 2px 6px rgba(0,0,0,.4)}
#pcEdit input[type=range]::-moz-range-track{height:3px;border-radius:3px;background:#4A5266}
#pcEdit input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:#fff;border:0}
#pcEdit .pcActions{display:flex;justify-content:center;gap:10px;padding:10px 18px 6px;flex:none}
#pcEdit .pcActions button{flex:1;max-width:170px;height:46px;border-radius:99px;border:1px solid #3E4658;background:#1C2232;color:#fff;font:400 14.5px Jost,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;transition:transform .1s ease-out}
#pcEdit .pcActions button:active,#pcEdit .pcOk:active{transform:scale(.97)}
#pcEdit .pcActions button svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.7}
#pcEdit .pcActions button.rouge{color:#FF8A8A}
#pcEdit .pcActions button{white-space:nowrap}
@media (max-width:350px){#pcEdit .pcActions{gap:8px;padding:10px 14px 6px}#pcEdit .pcActions button{font-size:13.5px;gap:5px}}
#pcEdit .pcFin{padding:8px 18px calc(16px + env(safe-area-inset-bottom));display:flex;justify-content:center;flex:none}
#pcEdit .pcOk{width:100%;max-width:340px;height:52px;border:0;border-radius:99px;font:500 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);background:#fff;cursor:pointer;transition:transform .1s ease-out}
#pcConf{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .18s;font-family:Jost,sans-serif}
#pcConf.ouvert{opacity:1;pointer-events:auto}
#pcConf .pcFeuille{width:100%;max-width:520px;background:#fff;color:var(--n9-nuit,#1C2B4B);border-radius:22px 22px 0 0;padding:22px 20px calc(18px + env(safe-area-inset-bottom));text-align:center;transform:translateY(30px);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
#pcConf.ouvert .pcFeuille{transform:none}
#pcConf b{font:700 18px "General Sans",Jost,sans-serif;display:block;margin-bottom:6px}
#pcConf p{margin:0 0 16px;font-size:13.5px;color:#5A6B85}
#pcConf button{display:block;width:100%;height:50px;border-radius:99px;border:0;font:500 15.5px Jost,sans-serif;margin-top:8px;cursor:pointer}
#pcConf .pcOui{background:var(--n9-nuit,#1C2B4B);color:#fff}#pcConf .pcNon{background:var(--n9-fond,#EEF3F9);color:var(--n9-nuit,#1C2B4B)}
@media (prefers-reduced-motion:reduce){#pcEdit,#pcEdit .pcCadre,#pcConf,#pcConf .pcFeuille{transition:none}}`;
  { const st = D.createElement("style"); st.id = "pcCss"; st.textContent = CSS; D.head.appendChild(st); }

  const ed = D.createElement("div"); ed.id = "pcEdit"; ed.setAttribute("aria-hidden", "true"); ed.setAttribute("role", "dialog");
  ed.innerHTML = `<div class="pcCol">
    <div class="pcHaut"><button type="button" class="pcAnnuler">Annuler</button><b class="pcTitre">Ta photo</b><span></span></div>
    <div class="pcScene"><img class="pcImg" alt=""><svg class="pcVoile" aria-hidden="true"></svg><div class="pcCadre"></div><div class="pcAide">Glisse pour la placer · pince pour l'agrandir</div></div>
    <div class="pcReg">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>
      <input type="range" class="pcZoom" min="1" max="4" step="0.01" value="1" aria-label="Agrandir la photo">
      <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3"/></svg>
    </div>
    <div class="pcActions">
      <button type="button" class="pcChanger"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>Changer de photo</button>
      <button type="button" class="pcEnlever rouge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>Enlever</button>
    </div>
    <div class="pcFin"><button type="button" class="pcOk">C'est bon</button></div>
    <input type="file" class="pcFichier" accept="image/*" hidden>
  </div>`;
  const conf = D.createElement("div"); conf.id = "pcConf";
  conf.innerHTML = `<div class="pcFeuille" role="dialog"><b class="pcConfT">Enlever ta photo ?</b><p>Tu pourras en remettre une quand tu veux.</p>
    <button type="button" class="pcOui">Oui, enlever</button><button type="button" class="pcNon">Non, la garder</button></div>`;
  const pose = () => { if (!ed.isConnected) D.body.append(ed, conf); };
  const q = s => ed.querySelector(s), sc = q(".pcScene"), img = q(".pcImg"), cad = q(".pcCadre"), voile = q(".pcVoile"), aide = q(".pcAide"), zoom = q(".pcZoom");
  const dire = t => { try { dit(t); } catch (e) {} };

  /* le même calcul que l'en-tête : l'image couvre toujours tout le cadre */
  const borne = (v, a, b) => Math.min(Math.max(a, b), Math.max(Math.min(a, b), v));
  const place = (nw, nh, fw, fh, c) => { const k = Math.max(fw / nw, fh / nh) * c.s, w = nw * k, h = nh * k;
    const cx = borne(c.cx, fw / 2 / w, 1 - fw / 2 / w), cy = borne(c.cy, fh / 2 / h, 1 - fh / 2 / h);
    return { w, h, x: fw / 2 - cx * w, y: fh / 2 - cy * h, cx, cy }; };
  const elast = (o, dim) => (o * dim * .55) / (dim + .55 * Math.abs(o));   /* l'élastique d'Apple */
  /* une photo venue d'ailleurs (exemples, photos importées) : on la demande « autorisée » pour pouvoir la découper ; sinon on la prend quand même */
  const charge1 = (src, cors) => new Promise(ok => { const i = new Image(); if (cors) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const charge = async src => (!/^(data|blob):/.test(src) && await charge1(src, true)) || charge1(src, false);
  /* une photo de l'iPhone → une image légère (l'original gardé pour pouvoir recadrer plus tard) */
  const enImage = (fi, max) => new Promise(ok => { const r = new FileReader(); r.onerror = () => ok(null); r.onload = async () => { const im = await charge(r.result); if (!im) return ok(null);
    const k = Math.min(1, max / Math.max(im.width, im.height)), cv = D.createElement("canvas");
    cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height); ok(cv.toDataURL("image/jpeg", .82)); }; r.readAsDataURL(fi); });

  let br = null, F = {}, fo = FORMES.rond, fin = null, image = null, nette = null;
  const ouvert = () => ed.classList.contains("ouvert");
  const chemin = (w, h) => { if (fo === FORMES.rond) { const r = w / 2; return `M0 ${r}A${r} ${r} 0 1 0 ${w} ${r}A${r} ${r} 0 1 0 0 ${r}Z`; }
    const r = 18; return `M${r} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`; };
  const placeCadre = () => { const W = sc.clientWidth, H = sc.clientHeight, ratio = fo.w / fo.h;
    let fw = Math.min(W - 48, 360), fh = fw / ratio; if (fh > H - 90) { fh = H - 90; fw = fh * ratio; }
    F = { w: fw, h: fh, x: (W - fw) / 2, y: (H - fh) / 2 - 14 };
    Object.assign(cad.style, { width: fw + "px", height: fh + "px", left: F.x + "px", top: F.y + "px", borderRadius: fo === FORMES.rond ? "50%" : "18px" });
    const d = chemin(fw, fh), t = `translate(${F.x} ${F.y})`;
    voile.setAttribute("viewBox", `0 0 ${W} ${H}`);
    voile.innerHTML = `<defs><mask id="pcMasque" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/><path transform="${t}" d="${d}" fill="#000"/></mask></defs>
      <rect width="${W}" height="${H}" fill="rgba(20,18,18,.62)" mask="url(#pcMasque)"/>
      <path transform="${t}" d="${d}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.5"/>`; };
  const dessine = libre => { if (!br || !br.w) return; const p = place(br.w, br.h, F.w, F.h, br);
    let x = p.x, y = p.y;
    if (libre) { x += elast(F.w / 2 - br.cx * p.w - p.x, F.w); y += elast(F.h / 2 - br.cy * p.h - p.y, F.h); }   /* pendant le geste : ça dépasse un peu et ça résiste */
    else { br.cx = p.cx; br.cy = p.cy; }
    Object.assign(img.style, { width: p.w + "px", height: p.h + "px", left: F.x + x + "px", top: F.y + y + "px" }); zoom.value = br.s; };
  /* au lâcher : retour en douceur à une place permise (ressort sans rebond, réponse 0,35 s) */
  let ressort = 0;
  const revient = () => { if (!br || !br.w) return; cancelAnimationFrame(ressort);
    const s1 = Math.min(4, Math.max(1, br.s)), p1 = place(br.w, br.h, F.w, F.h, { s: s1, cx: br.cx, cy: br.cy }), a = { s: br.s, cx: br.cx, cy: br.cy }, b = { s: s1, cx: p1.cx, cy: p1.cy };
    if (Math.abs(a.s - b.s) < 1e-3 && Math.abs(a.cx - b.cx) < 1e-4 && Math.abs(a.cy - b.cy) < 1e-4) return dessine();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { Object.assign(br, b); return dessine(); }
    const w = 2 * Math.PI / .35, t0 = performance.now();
    const pas = now => { const t = (now - t0) / 1000, f = (1 + w * t) * Math.exp(-w * t);   /* amortissement critique */
      br.s = b.s + (a.s - b.s) * f; br.cx = b.cx + (a.cx - b.cx) * f; br.cy = b.cy + (a.cy - b.cy) * f;
      if (f < .002) { Object.assign(br, b); dessine(); return; } dessine(true); ressort = requestAnimationFrame(pas); };
    ressort = requestAnimationFrame(pas); };

  const met = async (src, cd) => { const im = await charge(src); if (!im) { dire("Oups, cette photo n'a pas marché : essaie une autre"); return false; }
    image = im; br = Object.assign({ src, s: 1, cx: .5, cy: .5 }, cd || {}); br.w = im.naturalWidth; br.h = im.naturalHeight; img.src = src; return true; };
  const ouvre = async o => { pose(); fo = FORMES[o.forme] || FORMES.rond;
    q(".pcTitre").textContent = o.titre || "Ta photo"; ed.setAttribute("aria-label", o.titre || "Ta photo");
    conf.querySelector(".pcConfT").textContent = o.forme === "salon" ? "Enlever la photo du salon ?" : o.forme === "carre" ? "Enlever cette photo ?" : "Enlever ta photo ?";
    if (!(await met(o.src, o.neuve ? null : o.cadrage))) return null;
    ed.classList.add("ouvert"); ed.setAttribute("aria-hidden", "false"); aide.classList.remove("cache");
    placeCadre(); dessine();
    nette = o.nette || null;
    return new Promise(ok => { fin = ok; }); };
  const ferme = r => { ed.classList.remove("ouvert"); ed.setAttribute("aria-hidden", "true"); conf.classList.remove("ouvert"); cancelAnimationFrame(ressort);
    const f = fin; fin = null; if (f) f(r); };

  /* « C'est bon » : on découpe exactement ce qu'on voit dans le cadre */
  const decoupe = () => { const p = place(br.w, br.h, F.w, F.h, br), r = fo.poids ? Math.min(1, Math.max(.4, F.w * br.w / p.w / fo.sortie[0])) : 1,   /* carré : jamais plus grand que la vraie photo */
      ow = Math.round(fo.sortie[0] * r), oh = Math.round(fo.sortie[1] * r), k = ow / F.w, cv = D.createElement("canvas");
    cv.width = ow; cv.height = oh; const g = cv.getContext("2d"); g.imageSmoothingQuality = "high";
    g.drawImage(image, p.x * k, p.y * k, p.w * k, p.h * k);
    let d = ""; for (const q of fo.poids ? [.85, .75, .62, .5] : [.85]) { d = cv.toDataURL("image/jpeg", q); if (!fo.poids || d.length <= fo.poids) break; } return d; };
  q(".pcAnnuler").onclick = () => ferme(null);
  /* nette : la même photo en plus grand, préparée seulement à « C'est bon » : le faire pendant qu'elle place sa photo figeait l'écran une demi-seconde. Le cadrage est en proportions : rien ne bouge */
  const affine = async () => { const f = nette, b = br; nette = null; if (!f) return; try { const u = await f(), im = u && await charge(u); if (im && br === b && fin && im.naturalWidth > b.w) { image = im; b.src = u; b.w = im.naturalWidth; b.h = im.naturalHeight; } } catch (e) {} };
  let finit = false;
  q(".pcOk").onclick = async () => { if (finit) return; if (!br) return ferme(null); if (nette) { finit = true; await affine(); finit = false; if (!fin) return; } revient(); cancelAnimationFrame(ressort);
    const s1 = Math.min(4, Math.max(1, br.s)), p1 = place(br.w, br.h, F.w, F.h, { s: s1, cx: br.cx, cy: br.cy }); Object.assign(br, { s: s1, cx: p1.cx, cy: p1.cy });
    let url = ""; try { url = decoupe(); } catch (e) {}
    if (!url) { dire("Oups, cette photo n'a pas marché : essaie une autre"); return; }
    ferme({ url, orig: br.src, cadrage: { s: +br.s.toFixed(3), cx: +br.cx.toFixed(4), cy: +br.cy.toFixed(4) } }); };
  zoom.oninput = () => { if (!br) return; cancelAnimationFrame(ressort); br.s = Math.max(1, +zoom.value); dessine(); aide.classList.add("cache"); };

  /* glisser (1 doigt) et agrandir (2 doigts), comme la photo de l'en-tête */
  const doigts = new Map(); let dep = null;
  const etat = () => { const p = [...doigts.values()];
    const c = p.length >= 2 ? { x: (p[0].x + p[1].x) / 2, y: (p[0].y + p[1].y) / 2 } : p[0];
    const d = p.length >= 2 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0;
    return { c, d, s: br.s, cx: br.cx, cy: br.cy }; };
  sc.addEventListener("pointerdown", e => { if (!br) return; cancelAnimationFrame(ressort); try { sc.setPointerCapture(e.pointerId); } catch (x) {} doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); dep = etat(); sc.classList.add("bouge"); aide.classList.add("cache"); });
  sc.addEventListener("pointermove", e => { if (!doigts.has(e.pointerId) || !dep) return; e.preventDefault();
    doigts.set(e.pointerId, { x: e.clientX, y: e.clientY }); const now = etat();
    if (dep.d && now.d) { const brut = Math.log(dep.s * now.d / dep.d), lo = 0, hi = Math.log(4);   /* en « log » : agrandir et rapetisser se sentent pareil */
      br.s = Math.exp(brut > hi ? hi + elast(brut - hi, 1) : brut < lo ? lo + elast(brut - lo, 1) : brut); }
    const k = Math.max(F.w / br.w, F.h / br.h) * br.s;
    br.cx = dep.cx - (now.c.x - dep.c.x) / (br.w * k); br.cy = dep.cy - (now.c.y - dep.c.y) / (br.h * k); dessine(true); });
  const leve = e => { doigts.delete(e.pointerId); dep = doigts.size ? etat() : null; if (!doigts.size) { sc.classList.remove("bouge"); revient(); } };
  sc.addEventListener("pointerup", leve); sc.addEventListener("pointercancel", leve);
  sc.addEventListener("wheel", e => { if (!br) return; e.preventDefault(); br.s = Math.min(4, Math.max(1, br.s * (e.deltaY < 0 ? 1.08 : 1 / 1.08))); dessine(); aide.classList.add("cache"); }, { passive: false });
  ["gesturestart", "gesturechange"].forEach(t => ed.addEventListener(t, e => e.preventDefault()));   /* Safari : pas de zoom de toute la page */

  const fi = q(".pcFichier");
  q(".pcChanger").onclick = () => fi.click();
  fi.onchange = async () => { const f = fi.files[0]; fi.value = ""; if (!f) return; const u = await enImage(f, fo.source || (fo === FORMES.rond ? 1000 : 1400));
    if (!u) return dire("Oups, cette photo n'a pas marché : essaie une autre"); nette = null; if (await met(u, null)) dessine(); };
  q(".pcEnlever").onclick = () => conf.classList.add("ouvert");
  conf.querySelector(".pcNon").onclick = () => conf.classList.remove("ouvert");
  conf.onclick = e => { if (e.target === conf) conf.classList.remove("ouvert"); };
  conf.querySelector(".pcOui").onclick = () => ferme({ enleve: true });
  addEventListener("resize", () => { if (ouvert()) { placeCadre(); dessine(); } });
  addEventListener("keydown", e => { if (e.key === "Escape" && ouvert()) { conf.classList.contains("ouvert") ? conf.classList.remove("ouvert") : ferme(null); } });

  window.PHOTO_CADRE = { ouvre, ferme, enImage };
})();
