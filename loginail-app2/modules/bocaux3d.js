/* 28/11 (Marie : « un truc 3D de ouf, avec des bocaux, beaucoup plus joli, que ça flotte, que ça bouge un peu partout ») :
   la 1re ouverture — les lettres LOGINAIL en bocaux de verre (couvercle rose) qui flottent CHACUNE de leur côté, penchent et tournent en 3D ;
   les charms dedans glissent quand le bocal penche (sans rien toucher) ; autour, des charms qui dérivent partout, devant et derrière (flous).
   Le doigt (ou le téléphone qu'on penche, quand c'est permis) fait bouger la scène en relief ; toucher un bocal le secoue (bonus). */
(function () {
  const BOC = ["cerisedisco", "ceriseruban", "cerisecoeur", "cerisesrouges", "noeudcerise", "perle", "bouledisco", "coeurchrome", "coeurroseclair", "coeurcristal", "coeurperles",
    "etoilecristal", "etoile4", "diamant", "sucettecoeur", "bonbon", "papilloncyber", "saturne", "arcencielperles", "fleurivoire", "baguettemagique", "coquillagefrangipanier"];
  /* autour : [charm, x %, y %, largeur (× hauteur de la scène), profondeur 0 = devant … 2 = loin] */
  const AUTOUR = [["cerisedisco", 8, 10, .24, 0], ["coeurchrome", 86, 17, .21, 0], ["papilloncyber", 88, 78, .19, 0], ["bouledisco", 12, 82, .17, 1],
    ["perle", 50, 92, .11, 1], ["etoilecristal", 30, 4, .09, 2], ["sucettecoeur", 66, 3, .1, 2], ["coeurroseclair", 4, 46, .08, 2], ["noeudcerise", 95, 45, .1, 2],
    ["etoile4", 74, 90, .07, 2], ["diamant", 40, 50, .06, 2]];
  const charge = (src) => new Promise(ok => { const i = new Image(); i.onload = i.onerror = () => ok(i); i.src = src; });

  window.__bocaux3d = async function (z, IMG, calme) {
    if (!z) return;
    try { await document.fonts.load("100px BagelBocal"); } catch (e) {}
    if (!z.isConnected) return;
    const DPR = Math.min(2, window.devicePixelRatio || 1), Wz = z.clientWidth, Hz = z.clientHeight;
    const deux = Hz >= 240, LIGNES = deux ? ["LOGI", "NAIL"] : ["LOGINAIL"];
    const me = document.createElement("canvas").getContext("2d"), SY = 1.22;
    const larg = (t, fs) => { me.font = fs + "px BagelBocal"; return [...t].reduce((s, c) => s + me.measureText(c).width, 0) + fs * .1 * (t.length - 1); };
    const haut = fs => { me.font = fs + "px BagelBocal"; return me.measureText("L").actualBoundingBoxAscent * SY + fs * .17; };
    let FS = 220; const mW = Wz * (deux ? .7 : .86), mH = Hz * (deux ? .345 : .48);
    while ((LIGNES.some(t => larg(t, FS) > mW) || haut(FS) > mH) && FS > 20) FS--;
    const imgs = {}; await Promise.all(BOC.concat(AUTOUR.map(a => a[0])).map(async n => { if (!imgs[n]) imgs[n] = charge(IMG + "c-" + n + ".webp"); }));
    for (const n in imgs) imgs[n] = await imgs[n];
    if (!z.isConnected) return;

    /* ---- un bocal par lettre ---- */
    const bocaux = []; let k = 0;
    LIGNES.forEach((t, li) => {
      const total = larg(t, FS); let x0 = (Wz - total) / 2 + (deux ? (li ? 1 : -1) * Wz * .06 : 0);
      const yc = deux ? Hz * (li ? .72 : .27) : Hz * .5;
      for (const ch of t) { me.font = FS + "px BagelBocal"; const m = me.measureText(ch); bocaux.push(fabrique(ch, m, x0, yc, k++)); x0 += m.width + FS * .1; }
    });
    function fabrique(ch, m, x0, yc, i) {
      const w = m.width, a = m.actualBoundingBoxAscent * SY, pad = Math.max(8, FS * .16), cou = FS * .17;
      const cw = Math.ceil(w + pad * 2), chh = Math.ceil(a + cou + pad * 2 + FS * .14), base = pad + cou + a, top = base - a;
      const cv = document.createElement("canvas"); cv.width = cw * DPR; cv.height = chh * DPR;
      cv.style.cssText = `width:${cw}px;height:${chh}px;left:${x0 - pad}px;top:${yc - (base + pad) / 2}px`;
      const lettre = (g, how) => { g.save(); g.translate(pad, base); g.scale(1, SY); g.lineWidth = g.lineWidth / Math.sqrt(SY); g.font = FS + "px BagelBocal"; g[how](ch, 0, 0); g.restore(); };
      const calque = () => { const c = document.createElement("canvas"); c.width = cw * DPR; c.height = chh * DPR; const g = c.getContext("2d"); g.setTransform(DPR, 0, 0, DPR, 0, 0); return [c, g]; };
      /* l'intérieur du verre = là où les charms ont le droit d'être */
      const M = document.createElement("canvas"); M.width = cw; M.height = chh; const mg = M.getContext("2d"); mg.fillStyle = "#000"; lettre(mg, "fillText");
      mg.globalCompositeOperation = "destination-out"; mg.lineWidth = Math.max(2, FS * .07); mg.lineJoin = "round"; mg.strokeStyle = "#000"; lettre(mg, "strokeText");
      const A = mg.getImageData(0, 0, cw, chh).data, dedans = (x, y) => { x |= 0; y |= 0; return x >= 0 && y >= 0 && x < cw && y < chh && A[(y * cw + x) * 4 + 3] > 128; };
      const libre = (x, y, r) => { if (!dedans(x, y)) return false; for (let q = 0; q < 8; q++) { const t = q * Math.PI / 4; if (!dedans(x + Math.cos(t) * r, y + Math.sin(t) * r)) return false; } return true; };
      /* derrière les charms : verre teinté rose, ombre du fond */
      const [F, f] = calque();
      f.save(); f.shadowColor = "rgba(140,50,90,.34)"; f.shadowBlur = FS * .13 * DPR; f.shadowOffsetY = FS * .09 * DPR; f.fillStyle = "#000"; lettre(f, "fillText"); f.restore();
      f.globalCompositeOperation = "destination-out"; f.fillStyle = "#000"; lettre(f, "fillText"); f.globalCompositeOperation = "source-over";
      { const gr = f.createLinearGradient(0, top, 0, base); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(1, "rgba(255,226,238,.82)"); f.fillStyle = gr; lettre(f, "fillText"); }
      /* devant : paroi épaisse, reflets, fond du bocal, couvercle rose vissé */
      const [H, h] = calque(); h.lineJoin = "round";
      h.lineWidth = Math.max(4, FS * .075) * 1.6; h.strokeStyle = "rgba(255,240,247,.75)"; lettre(h, "strokeText");
      h.lineWidth = 1.6; h.strokeStyle = "rgba(255,255,255,.98)"; lettre(h, "strokeText");
      h.lineWidth = 1.2; h.strokeStyle = "rgba(176,53,98,.6)"; lettre(h, "strokeText");
      { const [R, r] = calque(); r.save(); r.translate(pad + w * .22, top + FS * .16); r.rotate(-.12);
        const gr = r.createLinearGradient(-6, 0, 8, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.9)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        r.fillStyle = gr; r.beginPath(); r.roundRect(-FS * .035, 0, FS * .07, a * .55, FS * .035); r.fill(); r.restore();
        r.fillStyle = "rgba(255,255,255,.95)"; r.beginPath(); r.arc(pad + w * .72, top + FS * .14, FS * .028, 0, Math.PI * 2); r.fill();
        const gb = r.createLinearGradient(0, base - FS * .16, 0, base); gb.addColorStop(0, "rgba(120,40,70,0)"); gb.addColorStop(1, "rgba(120,40,70,.2)"); r.fillStyle = gb; r.fillRect(0, base - FS * .16, cw, FS * .16);
        r.setTransform(1, 0, 0, 1, 0, 0); r.globalCompositeOperation = "destination-in"; r.drawImage(M, 0, 0, cw * DPR, chh * DPR); h.drawImage(R, 0, 0, cw, chh); }
      { const lw = Math.min(w * .64, FS * .52), x = pad + (w - lw) / 2, hh = cou * .8, y = top - cou * .64, gr = h.createLinearGradient(0, y, 0, y + hh);
        gr.addColorStop(0, "#FBD3E2"); gr.addColorStop(.5, "#E58BAE"); gr.addColorStop(1, "#B9577E");
        h.fillStyle = gr; h.beginPath(); h.roundRect(x, y, lw, hh, hh * .35); h.fill();
        h.strokeStyle = "rgba(255,255,255,.45)"; h.lineWidth = 1; for (let q = 1; q < 6; q++) { const xx = x + lw * q / 6; h.beginPath(); h.moveTo(xx, y + 2); h.lineTo(xx, y + hh - 2); h.stroke(); }
        h.fillStyle = "rgba(255,255,255,.6)"; h.beginPath(); h.roundRect(x + 3, y + 2, lw - 6, hh * .26, hh * .12); h.fill(); }
      /* les charms dedans */
      const R0 = Math.max(5, FS * .1), B = []; let essais = 0, voulu = Math.max(3, Math.min(11, Math.round(w * a / (R0 * R0 * 6.5))));
      while (B.length < voulu && essais < 20000) { essais++; const x = Math.random() * cw, y = Math.random() * chh, r = R0 * (.8 + Math.random() * .45);
        if (!libre(x, y, r) || B.some(b => Math.hypot(b.x - x, b.y - y) < (b.r + r) * .95)) continue;
        B.push({ x, y, r, vx: 0, vy: 0, a: Math.random() * 6.28, va: 0, im: imgs[BOC[(i * 5 + B.length) % BOC.length]] }); }
      cv.className = "po-b3-b"; z.appendChild(cv);
      const ctx = cv.getContext("2d");
      return { cv, ctx, F, H, B, libre, cw, chh, w, i, sec: 0, base,
        ph: i * .9 + Math.random() * .4, om: .9 + Math.random() * .35, bob: FS * (.09 + Math.random() * .05), dz: 6 + Math.random() * 4, dy: 14 + Math.random() * 8, dx: 8 + Math.random() * 6 };
    }

    /* ---- les charms autour ---- */
    const autour = AUTOUR.map(([n, x, y, s, p], q) => { const wpx = Math.round(Hz * s * (deux ? 1 : 1.25)), mg = Math.round(wpx * .3), im = document.createElement("canvas");
      im.width = (wpx + mg * 2) * DPR; im.height = (wpx + mg * 2) * DPR; im.className = "po-b3-c p" + p; { const g = im.getContext("2d"); g.scale(DPR, DPR);
        if (p < 2) { g.shadowColor = `rgba(120,40,70,${p ? .2 : .32})`; g.shadowBlur = wpx * .16 * DPR; g.shadowOffsetY = wpx * .12 * DPR; }
        if (imgs[n].naturalWidth) g.drawImage(imgs[n], mg, mg, wpx, wpx); }
      const wt = wpx + mg * 2; im.style.cssText = `width:${wt}px;height:${wt}px;left:${x}%;top:${y}%;margin:-${wt / 2}px 0 0 -${wt / 2}px`; z.appendChild(im);
      return { im, p, ph: q * 1.7, om: .25 + (q % 4) * .07, ax: Wz * (.03 + (2 - p) * .015), ay: Hz * (.035 + (2 - p) * .015), r0: (q % 2 ? 1 : -1) * (8 + q * 3) }; });

    /* ---- relief : le doigt qui glisse, ou le téléphone qui penche ---- */
    let tx = 0, ty = 0, px = 0, py = 0;
    z.addEventListener("pointermove", e => { const R = z.getBoundingClientRect(); tx = ((e.clientX - R.left) / R.width - .5) * 2; ty = ((e.clientY - R.top) / R.height - .5) * 2; });
    z.addEventListener("pointerleave", () => { tx = ty = 0; });
    const penche = e => { if (e.gamma == null) return; tx = Math.max(-1, Math.min(1, e.gamma / 25)); ty = Math.max(-1, Math.min(1, (e.beta - 45) / 25)); };
    addEventListener("deviceorientation", penche);
    z.addEventListener("pointerdown", e => { const b = bocaux.find(b => { const R = b.cv.getBoundingClientRect(); return e.clientX >= R.left && e.clientX <= R.right && e.clientY >= R.top && e.clientY <= R.bottom; }); if (b) b.sec = 4; });

    const G = .32, FREIN = .975, D = Math.PI / 180;
    let t0 = performance.now(), fin = false;
    function pasBocal(b, t) {
      const s = t * b.om + b.ph;
      const rz = b.dz * Math.sin(s * .8 + 1) + px * 4, ry = b.dy * Math.sin(s * .55) + px * 16, rx = 7 * Math.sin(s * .7 + 2) - py * 12;
      const y = -b.bob * (1 + Math.sin(s)) * .6 + py * 6, x = b.dx * .6 * Math.sin(s * .45 + b.i) + px * 10;
      b.cv.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${(10 * Math.sin(s * .6)).toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      /* la gravité vue depuis le bocal penché + le bocal qui monte/descend : les charms glissent tout seuls */
      const th = rz * D, acc = Math.cos(s) * .06;
      const gx = G * Math.sin(th), gy = G * Math.cos(th) + acc;
      for (const c of b.B) { c.vx += gx; c.vy += gy; if (b.sec > 0) { c.vx += (Math.random() - .5) * b.sec; c.vy += (Math.random() - .5) * b.sec - b.sec * .3; }
        c.vx *= FREIN; c.vy *= FREIN;
        const nx = c.x + c.vx; if (b.libre(nx, c.y, c.r)) c.x = nx; else { c.vx *= -.35; c.va += c.vy * .02; }
        const ny = c.y + c.vy; if (b.libre(c.x, ny, c.r)) c.y = ny; else { c.vy *= -.35; c.vx *= .9; c.va = c.vx / c.r; }
        c.va = c.va * .9 + (c.vx / c.r) * .1; c.a += c.va; c.va *= .96; }
      for (let i = 0; i < b.B.length; i++) for (let j = i + 1; j < b.B.length; j++) { const p = b.B[i], q = b.B[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, mn = (p.r + q.r) * .92;
        if (d < mn) { const k2 = (mn - d) / d / 2, ux = dx * k2, uy = dy * k2; if (b.libre(p.x - ux, p.y - uy, p.r)) { p.x -= ux; p.y -= uy; } if (b.libre(q.x + ux, q.y + uy, q.r)) { q.x += ux; q.y += uy; } } }
      b.sec *= .85; if (b.sec < .05) b.sec = 0;
      /* dessin : verre, charms, paroi, et un reflet qui glisse quand le bocal tourne (le relief) */
      const g = b.ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, b.cv.width, b.cv.height); g.drawImage(b.F, 0, 0); g.setTransform(DPR, 0, 0, DPR, 0, 0);
      for (const c of b.B) { g.save(); g.translate(c.x, c.y); g.rotate(c.a); const sz = c.r * 2.5; if (c.im.naturalWidth) g.drawImage(c.im, -sz / 2, -sz / 2, sz, sz); g.restore(); }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(b.H, 0, 0); g.setTransform(DPR, 0, 0, DPR, 0, 0);
      const sx = b.cw * (.5 + ry / 40); g.globalCompositeOperation = "source-atop";
      const gr = g.createLinearGradient(sx - b.cw * .25, 0, sx + b.cw * .25, b.chh * .3); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(.5, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.fillRect(0, 0, b.cw, b.base); g.globalCompositeOperation = "source-over";
    }
    function pas(now) {
      if (fin || !z.isConnected) { removeEventListener("deviceorientation", penche); return; }
      const t = (now - t0) / 1000; px += (tx - px) * .06; py += (ty - py) * .06;
      for (const b of bocaux) pasBocal(b, t);
      for (const c of autour) { const s = t * c.om + c.ph, k3 = (3 - c.p) / 3;
        c.im.style.transform = `translate3d(${(c.ax * Math.sin(s) + px * 18 * k3).toFixed(1)}px,${(c.ay * Math.sin(s * 1.3 + 1) + py * 12 * k3).toFixed(1)}px,0) rotate(${(c.r0 + 14 * Math.sin(s * .9)).toFixed(1)}deg)`; }
      requestAnimationFrame(pas);
    }
    bocaux.forEach(b => b.sec = 3.5);   /* à l'arrivée, les charms sautent dans les bocaux */
    if (calme) { pas(performance.now()); fin = true; } else requestAnimationFrame(pas);
    z.classList.add("on");
  };
})();
