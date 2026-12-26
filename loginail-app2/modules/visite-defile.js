/* ===== 26/12 (D536) : LA VISITE DE L'APPLI, « LE DÉFILÉ » (remplace « la caméra » du 24/12, visite-camera.js) =====
   Marie, sur la visite d'avant : « c'est pas assez bien, c'est pas assez joli, c'est pas assez intuitif », « il faut que tu lui montres c'est où le bouton », puis « là, c'est bien ».
   Cinq cartes qu'on glisse, comme « Ton site va faire des jalouses. » (site-defile.js) : sa journée, son planning, ses places libres en story, ses clientes, ses notes et réservations.
   Dans chaque carte, un doigt touche les boutons de l'appli et l'écran s'ouvre. Ce sont des photos de l'appli (loginail-app2/visite/defile-*.webp, salon d'exemple) :
   rien n'est touché, ouvert ni enregistré dans la sienne pendant la visite. Seul le soleil est dessiné ici : il suit son doigt.
   Toucher la carte = le geste suivant (tout à gauche : celui d'avant) ; « Suivant » ou glisser = la carte d'à côté ; « Passer » (D504) = son Accueil.
   Une seule valeur, V.p (0 = première carte), que le doigt, le bouton et l'arrivée font bouger : tout le reste s'en déduit, et ça se rattrape à tout moment.
   Quand ça s'ouvre : visite.js. La carte qui suit, sur son Accueil : la-suite.js (« On reste dans le coin. »). */
(function () {
  const E = document.getElementById("E"), T = E.parentElement, RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const st = document.createElement("style"); st.textContent = `
.vd{position:absolute;inset:0;z-index:60;overflow:hidden;border-radius:inherit;background:#EAF4FD;color:#1C2B4B;font:400 17px/1.35 Jost,sans-serif;opacity:0;transition:opacity .28s ease;touch-action:none;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.vd.on{opacity:1}.vd *{box-sizing:border-box}.vd img{display:block;max-width:none;pointer-events:none;-webkit-user-drag:none}
.vd-ciel i{position:absolute;inset:0;opacity:0}.vd-ciel i:nth-child(1){background:linear-gradient(#C8E6FC,#EAF4FD)}.vd-ciel i:nth-child(2){background:linear-gradient(#D5DDF5,#F0F2FB)}.vd-ciel i:nth-child(3){background:linear-gradient(#B4D2F5,#E2EEFB)}.vd-ciel i:nth-child(4){background:linear-gradient(#F9C4DD,#FCEBF3)}.vd-ciel i:nth-child(5){background:linear-gradient(#FFCDB0,#FFEBDD)}
.vd-tete{position:absolute;left:0;right:0;top:calc(max(env(safe-area-inset-top),18px) + 4px);height:44px;display:flex;align-items:center;gap:14px;padding:0 10px 0 22px;z-index:12}
.vd-pts{flex:1;display:flex;gap:6px}.vd-pts i{flex:1;height:4px;border-radius:4px;background:rgba(28,43,75,.17);overflow:hidden}
.vd-pts i::after{content:"";display:block;height:100%;border-radius:4px;background:#1C2B4B;transform:scaleX(var(--k,0));transform-origin:0 50%;transition:transform .35s}
.vd-passe{flex:none;height:44px;padding:0 12px;border:0;background:none;color:inherit;font:500 16px Jost,sans-serif;cursor:pointer}
.vd-mot{position:absolute;left:20px;right:20px;text-align:center;pointer-events:none;will-change:transform,opacity}
.vd-mot h2{margin:0;font:700 32px/1.08 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;word-spacing:.05em;text-wrap:balance}
.vd-mot p{display:grid;margin:9px 0 0;font-size:17.5px;line-height:1.35}.vd-mot span{grid-area:1/1;opacity:0;transform:translateY(5px);transition:opacity .16s,transform .16s;text-wrap:balance}.vd-mot .on{opacity:1;transform:none;transition:opacity .3s .14s,transform .4s .14s cubic-bezier(.32,.72,0,1)}
.vd-petit .vd-mot h2{font-size:24px}.vd-petit .vd-mot p{margin-top:6px;font-size:15.5px}
.vd-scene{position:absolute;inset:0;touch-action:none;cursor:grab}
.vd-c{position:absolute;left:50%;top:0;border-radius:32px;overflow:hidden;background:#F1EFF2;box-shadow:0 34px 60px -34px rgba(28,43,75,.7);will-change:transform;pointer-events:none}
.vd-film{position:absolute;left:0;top:0;width:393px;height:852px;transform-origin:0 0;transition:transform .75s cubic-bezier(.32,.72,0,1)}.vd-film>*{position:absolute}
.vd-fond{left:0;top:0;transition:opacity .4s}.vd-fond,.vd-fond img,.vd-mois{width:393px;height:852px}.vd-fond.loin{opacity:.38}
.vd-fe{left:0;right:0;bottom:0;overflow:hidden;border-radius:34px 34px 0 0;background:#EEF3F8;box-shadow:0 -10px 40px -12px rgba(28,43,75,.35);transform:translateY(105%);transition:transform .55s cubic-bezier(.32,.72,0,1)}.vd-fe.on{transform:none}.vd-fe img{width:393px;transition:transform 1.1s cubic-bezier(.5,0,.1,1)}
.vd-mois{left:0;top:0;opacity:0;transform:scale(1.35);transform-origin:50% 40%;transition:opacity .4s,transform .6s cubic-bezier(.32,.72,0,1)}.vd-mois.on{opacity:1;transform:none}
.vd-story{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 46%;border-radius:32px;opacity:0;transform:scale(.2);transform-origin:50% 92%;transition:transform .6s cubic-bezier(.32,.72,0,1),opacity .2s}.vd-story.on{opacity:1;transform:none}
.vd-sec,.vd-sec *{transition:none!important}
.vd-do{z-index:9;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:rgba(28,43,75,.28);border:3px solid #fff;box-shadow:0 4px 14px rgba(28,43,75,.35);opacity:0}
.vd-do::after{content:"";position:absolute;inset:-3px;border-radius:50%;border:3px solid #1C2B4B;opacity:0}
.vd-do.va{animation:vdDo 1.15s cubic-bezier(.32,.72,0,1) both}.vd-do.va::after{animation:vdOnde .55s .74s ease-out both}
@keyframes vdDo{0%{opacity:0;transform:translate(46px,70px)}45%{opacity:1;transform:none}62%{transform:none}74%{transform:scale(.72)}88%{opacity:1;transform:none}100%{opacity:0;transform:none}}@keyframes vdOnde{0%{opacity:.9;transform:scale(.7)}100%{opacity:0;transform:scale(1.9)}}
.vd-do.p1{animation:vdP1 1.3s cubic-bezier(.4,0,.2,1) both}.vd-do.p2{animation:vdP2 1.3s cubic-bezier(.4,0,.2,1) both}
@keyframes vdP1{0%,25%{transform:translate(-110px,110px)}80%,100%{transform:translate(-30px,30px)}0%,100%{opacity:0}25%,80%{opacity:1}}@keyframes vdP2{0%,25%{transform:translate(110px,-110px)}80%,100%{transform:translate(30px,-30px)}0%,100%{opacity:0}25%,80%{opacity:1}}
.vd-jo{left:16px;top:202px;width:361px;height:199px;border-radius:24px;background:linear-gradient(#C7E5FC,#E0F0FC)}.vd-jo svg{position:absolute;left:35px;top:15px;width:291px;height:160px;overflow:visible}.vd-jo>span{position:absolute;top:169px;width:80px;margin-left:-40px;text-align:center;font-size:14px}
.vd-rdv{fill:none;stroke:#2F4C7A;stroke-width:12;stroke-linecap:round;transition:opacity .2s}.choix .vd-rdv{opacity:.35}.choix .vd-rdv.on{opacity:1}.vd-vide{fill:none;stroke:#1C2B4B;stroke-opacity:.35;stroke-width:3;stroke-dasharray:.1 9;stroke-linecap:round}
.vd-so{pointer-events:auto;cursor:grab;touch-action:none}.vd-so .h{fill:#fff;opacity:.6}.vd-so .o{fill:#fff;filter:drop-shadow(0 2px 5px rgba(28,43,75,.35))}.vd-so .z{fill:transparent}
.vd-tx{position:absolute;left:0;right:0;top:77px;text-align:center}.vd-tx b{display:block;font:700 28px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em}.vd-tx i{display:block;margin-top:5px;font-size:15px;line-height:1.25;font-style:normal}
.vd-btn{position:absolute;left:22px;right:22px;max-width:460px;margin:0 auto;bottom:calc(max(env(safe-area-inset-bottom),14px) + 6px);height:54px;border:0;border-radius:16px;background:#1C2B4B;color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;transition:transform .1s;z-index:12}.vd-btn:active{transform:scale(.97)}
.vd-petit .vd-btn{height:48px}
@media (prefers-reduced-motion:reduce){.vd-film,.vd-fe img{transition:none}.vd-fe,.vd-mois,.vd-story{transform:none;opacity:0;transition:opacity .25s}.vd-fe.on,.vd-mois.on,.vd-story.on{opacity:1}.vd-do.va{animation-name:vdDoux}.vd-do.va::after{animation:none}.vd-btn:active{transform:none}@keyframes vdDoux{0%,100%{opacity:0}30%,80%{opacity:1}}}`;
  document.head.appendChild(st);

  /* ---------- les cinq cartes ----------
     h : le titre. pas = ses gestes : t la phrase · f ce qu'on regarde [x, y, grossi] sur l'écran de 393 × 852 · o ce qui est ouvert · ms le temps de lire, avant que
     le doigt touche d (ou que deux doigts pincent), puis le geste suivant · g de combien la fiche a défilé. Le dernier geste reste. */
  const im = n => `loginail-app2/visite/defile-${n}.webp`, img = n => `<img src="${im(n)}" alt="" draggable="false">`;
  const fond = n => `<div class="vd-fond">${img(n)}</div>`, fe = (n, y) => `<div class="vd-fe" data-o="${n}" style="top:${y}px">${img(n)}</div>`;
  const L = [
    { h: "Ta journée, d’un coup d’œil.", film: fond("acc") + '<div class="vd-jo"><svg viewBox="0 0 320 176"></svg><div class="vd-tx"></div><span style="left:53px">9 h</span><span style="left:310px">18 h 30</span></div>' + fe("heure", 77), pas: [
      { t: "Fais glisser le soleil : tu vois qui vient.", f: [196, 300, 1], o: [], ms: 3900, d: [196, 366] },
      { t: "Touche-le : clientes, prix, places libres.", f: [196, 300, 1], o: ["heure"] }] },
    { h: "Ton planning, tout s’ouvre d’un doigt.", film: fond("sem") + `<img class="vd-mois" data-o="mois" src="${im("mois")}" alt="" draggable="false">` + fe("rdv", 275), pas: [
      { t: "Voilà ta semaine. Touche une cliente.", f: [196, 300, 1], o: [], ms: 1900, d: [111, 322] },
      { t: "Déplace, écris-lui, encaisse : tout est là.", f: [196, 560, 1], o: ["rdv"], ms: 3200 },
      { t: "Et pince avec deux doigts…", f: [196, 300, 1], o: [], ms: 500, pince: [196, 420] },
      { t: "Tu vois ton mois, et chaque journée.", f: [196, 300, 1], o: ["mois"] }] },
    { h: "Tes places libres, en une story.", film: fond("sem") + fe("dispos", 0), plus: `<img class="vd-story" data-o="story" src="${im("story")}" alt="" draggable="false">`, pas: [
      { t: "Dans ton planning, touche ce bouton.", f: [292, 723, 1.35], o: [], ms: 1500, d: [292, 723] },
      { t: "En vert, tes places encore libres.", f: [196, 330, 1], o: ["dispos"], ms: 2600 },
      { t: "Puis touche « Semaine ».", f: [196, 800, 1.2], o: ["dispos"], ms: 900, d: [197, 796] },
      { t: "Ta story est prête, dans tes photos.", f: [196, 800, 1.2], o: ["dispos", "story"] }] },
    { h: "Tes clientes, tu te souviens de tout.", film: fond("cli") + fe("fiche", 31), pas: [
      { t: "Dans Clientèle, touche son prénom.", f: [196, 300, 1], o: [], ms: 1500, d: [150, 281] },
      { t: "Appelle, écris, prends son rendez-vous.", f: [196, 330, 1], o: ["fiche"], ms: 2900 },
      { t: "Ses poses en photo, avec ses visites.", f: [196, 330, 1], o: ["fiche"], g: .8, ms: 2900 },
      { t: "Son café, son chat, sa forme préférée.", f: [196, 500, 1], o: ["fiche"], g: 1 }] },
    { h: "Tes notes et tes réservations.", film: fond("acc") + fe("notes", 440) + fe("resa", 154), pas: [
      { t: "Une idée entre deux clientes ? Touche ici.", f: [330, 90, 1.35], o: [], ms: 1500, d: [297, 82] },
      { t: "Tu l’écris, et tu la coches quand c’est fait.", f: [196, 620, 1], o: ["notes"], ms: 2900 },
      { t: "La cloche te dit qui a réservé en ligne.", f: [330, 90, 1.35], o: [], ms: 1500, d: [351, 82] },
      { t: "Dès que ton site est en ligne, tout arrive ici.", f: [196, 400, 1], o: ["resa"] }] }];
  const N = L.length, nb = s => s.replace(/« /g, "«\u00a0").replace(/ ([:?!»])/g, "\u00a0$1"), borne = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const W = () => E.offsetWidth, H = () => E.offsetHeight, ech = () => (E.getBoundingClientRect().width / W()) || 1;   /* sur ordinateur, le faux téléphone est rétréci : le doigt se compte à son échelle */

  let V = null;
  const q = (s, r) => (r || V.o).querySelector(s), qa = (s, r) => [...(r || V.o).querySelectorAll(s)];

  /* ---------- le ressort (sans rebond) : repart d'où il est, avec la vitesse du doigt ---------- */
  function va(i, rep) { V.but = borne(i, 0, N - 1); V.rep = rep || .5; if (RM()) { V.p = V.but; V.v = 0; peint(); return; } if (!V.raf) { V.av = performance.now(); V.raf = requestAnimationFrame(avance); } }
  function avance(t) { if (!V) return; const dt = Math.min(.05, Math.max(0, t - V.av) / 1000), w = 2 * Math.PI / V.rep, x = V.p - V.but, e = Math.exp(-w * dt), c = V.v + w * x; V.av = t; V.p = V.but + (x + c * dt) * e; V.v = (V.v - w * c * dt) * e;
    if (Math.abs(V.p - V.but) < .0006 && Math.abs(V.v) < .004) { V.p = V.but; V.v = 0; V.raf = 0; } else V.raf = requestAnimationFrame(avance);
    peint(); }
  const tiens = () => { cancelAnimationFrame(V.raf); V.raf = 0; V.v = 0; };
  /* un glissement : fait(chemin, évènement), lache(vitesse par seconde), touche(évènement) si le doigt n'a pas bougé ; en points de l'appli */
  function glisse(el, { debut, fait, lache, touche }) { let g = null;
    el.addEventListener("pointerdown", e => { if (g || e.button || !V || V.fini) return; g = { id: e.pointerId, x: e.clientX, y: e.clientY, k: ech(), b: false, h: [[e.timeStamp, e.clientX]] }; try { el.setPointerCapture(e.pointerId); } catch (x) {} debut(e); });
    el.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id || !V || V.fini) return; if (!g.b) { if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 6 * g.k) return; g.b = true; g.x = e.clientX; return; }
      g.h.push([e.timeStamp, e.clientX]); if (g.h.length > 5) g.h.shift(); fait((e.clientX - g.x) / g.k, e); });
    const fin = e => { if (!g || e.pointerId !== g.id) return; const d = g; g = null; if (!V || V.fini) return; if (!d.b) return e.type === "pointerup" ? touche(e) : lache(0);
      const a = d.h[0], b = d.h[d.h.length - 1]; lache(b[0] > a[0] && e.timeStamp - b[0] < 80 ? (b[1] - a[1]) / d.k / (b[0] - a[0]) * 1000 : 0); };
    el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin); }

  /* ---------- le soleil (le même que sur son Accueil, demain-soleil.js) : 9 h à gauche, 18 h 30 à droite ---------- */
  const RDV = [[9, 10.5, "9 h", "Alice", "Pose gel, 55 €"], [10.75, 12.25, "10 h 45", "Anaïs", "Pose gel, 55 €"], [15.5, 16.75, "15 h 30", "Chloé", "Remplissage, 45 €"], [17.25, 18.5, "17 h 15", "Clara", "Remplissage, 45 €"]];
  const part = h => (h - 9) / 9.5, point = t => { const g = Math.PI * (1 - t); return [160 + 134 * Math.cos(g), 156 - 134 * Math.sin(g)]; }, arc = (a, b) => `M${point(a)}A134 134 0 0 1 ${point(b)}`;
  const ARCS = `<path class="vd-vide" d="${arc(part(12.25) + .03, part(15.5) - .025)}"/>` + RDV.map(r => `<path class="vd-rdv" d="${arc(part(r[0]) + (r[0] > 9 ? .016 : 0), part(r[1]) - (r[1] < 18.5 ? .016 : 0))}"/>`).join("") + '<g class="vd-so"><circle class="h" r="27"/><circle class="o" r="15"/><circle class="z" r="36"/></g>';
  /* on = elle (ou la visite) le fait glisser : on dit qui vient à cette heure-là ; sinon, le résumé de la journée */
  function soleil(t, on) { V.t = t; q(".vd-so").setAttribute("transform", `translate(${point(t)})`); const h = 9 + t * 9.5, i = RDV.findIndex(r => h >= r[0] && h <= r[1] + .02), dit = !on ? "" : i < 0 ? "libre" : i; if (dit === V.dit) return; V.dit = dit;
    q(".vd-jo").classList.toggle("choix", !!on); qa(".vd-rdv").forEach((s, k) => s.classList.toggle("on", k === i));
    q(".vd-tx").innerHTML = !on ? "<b>4 clientes</b><i>200 € à encaisser<br>Tu finis à 18 h 30</i>" : i < 0 ? "<b>Libre</b><i>12 h 15 à 15 h 30</i>" : `<b>${RDV[i][2]}</b><i>${RDV[i][3]}<br>${RDV[i][4]}</i>`; }
  function promene() { V.tenu = false; soleil(0, false); if (RM()) return; const v = V, t0 = performance.now() + 500;
    const f = t => { if (V !== v || v.tenu || v.ici !== 0 || v.et[0] !== 0) return; const k = borne((t - t0) / 2700), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; soleil(e, k > 0); if (k < 1) requestAnimationFrame(f); else tard(450, () => { if (!v.tenu) soleil(1, false); }); }; requestAnimationFrame(f); }

  /* ---------- les gestes d'une carte ---------- */
  const tard = (ms, f) => { const v = V; v.mins.push(setTimeout(() => { if (V === v && !v.fini) f(); }, ms)); };
  const stop = () => { V.mins.forEach(clearTimeout); V.mins = []; qa(".vd-do").forEach(d => d.classList.remove("va", "p1", "p2")); };
  /* la caméra : le point regardé vient au milieu de la carte, sans jamais montrer un bord ; les 50 points du haut de l'écran sont vides (l'heure de l'iPhone) */
  function camera(i) { const [x, y, z] = L[i].pas[V.et[i]].f, e = V.cw / 393 * z; q(".vd-film", V.k[i]).style.transform = `translate3d(${borne(V.cw / 2 - x * e, V.cw - 393 * e, 0)}px,${borne(V.ch / 2 - y * e, V.ch - 852 * e, -50 * e)}px,0) scale(${e})`; }
  function tape(i) { const s = L[i].pas[V.et[i]], a = s.d || s.pince, D = qa(".vd-do", V.k[i]);
    if (a) (s.pince ? RM() ? [] : D : [D[0]]).forEach((d, k) => { d.style.left = a[0] + "px"; d.style.top = a[1] + "px"; d.offsetWidth; d.classList.add(s.pince ? (k ? "p2" : "p1") : "va"); });
    tard(s.d ? 880 : s.pince ? 760 : 0, () => etape(i, V.et[i] + 1)); }
  /* muet : la carte est rangée à son premier geste sans rien jouer (elle n'est pas devant) */
  function etape(i, n, muet) { if (!muet) stop(); V.et[i] = n; const s = L[i].pas[n], k = V.k[i], F = q('[data-o="fiche"] img', k);
    qa("[data-o]", k).forEach(e => e.classList.toggle("on", s.o.includes(e.dataset.o))); q(".vd-fond", k).classList.toggle("loin", s.o.some(o => o !== "dispos" && q(`.vd-fe[data-o="${o}"]`, k)));
    if (F) F.style.transform = `translateY(${-(F.offsetHeight - 821) * (s.g || 0)}px)`;
    camera(i); qa("span", V.mots[i]).forEach((e, j) => { e.classList.toggle("on", j === n); e.setAttribute("aria-hidden", j !== n); }); if (muet) return;
    V.pts[i].style.setProperty("--k", (n + 1) / L[i].pas.length); if (i === 0) { q(".vd-so").style.pointerEvents = n ? "none" : ""; if (!n) promene(); }   /* sa journée ouverte par-dessus : le soleil, caché dessous, ne s'attrape plus */ if (s.ms) tard(s.ms, () => tape(i)); }
  const range = i => { V.k[i].classList.add("vd-sec"); etape(i, 0, true); V.k[i].offsetWidth; V.k[i].classList.remove("vd-sec"); };
  /* une carte arrive devant : les autres se remettent au début ; elle joue quand ses photos sont là (réseau lent : au bout de 4 secondes, quoi qu'il arrive) */
  function arrive(i) { stop(); V.ici = i; V.k.forEach((_, k) => k !== i && V.et[k] && range(k)); V.mots.forEach((m, k) => m.setAttribute("aria-hidden", k !== i)); V.pts.forEach((b, k) => b.style.setProperty("--k", k < i ? 1 : 0));
    const v = V; let fait = false; const go = () => { if (fait || V !== v || v.fini || v.ici !== i) return; fait = true; etape(i, 0); };
    if (qa("img", v.k[i]).every(x => x.complete)) return go(); tard(4000, go); v.photos[i].then(go); }

  /* ---------- la place de chaque chose ---------- */
  function mesure() { const s = V.o.style; s.left = E.offsetLeft + "px"; s.top = E.offsetTop + "px"; s.right = s.bottom = "auto"; s.width = W() + "px"; s.height = H() + "px"; s.borderRadius = getComputedStyle(E).borderRadius;   /* sur ordinateur, le faux téléphone garde son bord noir */
    const bas = H() < 620, petit = bas || W() < 350; V.o.classList.toggle("vd-petit", petit); const t = V.tete.offsetTop + (bas ? 42 : 52); V.mots.forEach(m => m.style.top = t + "px");
    const h = t + Math.max(...V.mots.map(m => m.offsetHeight)) + (bas ? 10 : 20), b = V.btn.offsetTop - (bas ? 12 : 22); V.ch = Math.min(b - h, 600); V.cw = Math.min(W() - 64, V.ch * .8, 340); V.y = h + (b - h - V.ch) / 2;
    V.k.forEach((k, i) => { k.classList.add("vd-sec"); k.style.width = V.cw + "px"; k.style.height = V.ch + "px"; k.style.marginLeft = -V.cw / 2 + "px"; camera(i); k.offsetWidth; k.classList.remove("vd-sec"); }); peint(); }
  function peint() { const p = V.p, n = Math.round(borne(p, 0, N - 1)); V.ciel.forEach((c, i) => c.style.opacity = i ? borne(p - i + 1) : 1);
    V.k.forEach((c, i) => { const d = i - p, a = Math.min(1, Math.abs(d)); c.style.visibility = Math.abs(d) < 2 ? "" : "hidden"; c.style.zIndex = 9 - Math.round(Math.abs(d)); c.style.transform = `translate3d(${d * (V.cw + 16)}px,${V.y + a * 6}px,0) rotate(${borne(d, -1, 1) * 3}deg) scale(${1 - .1 * a})`; });
    V.mots.forEach((m, i) => { const d = i - p; m.style.opacity = borne(1 - Math.abs(d) * 2.4); m.style.transform = `translate3d(${d * 90}px,0,0)`; });
    if (V.pret && n !== V.ici && Math.abs(n - p) < .12) arrive(n);
    if (n !== V.dernier) { V.dernier = n; V.btn.textContent = n === N - 1 ? "C’est parti" : "Suivant"; V.passe.style.visibility = n === N - 1 ? "hidden" : ""; } }

  /* ---------- ouvrir, fermer ---------- */
  /* ce qui était ouvert dans l'appli se referme ; le bilan de sa journée a sa propre fenêtre (accueil-recap.js) */
  const fermeF = () => { const r = window.__apRecap; if (r && r.ouvert()) return r.ferme(); const x = E.classList.contains("fe") && E.querySelector('.feuille [data-a="fermer"]'); if (x) x.click(); };
  const surAccueil = () => { if (S.onglet !== "acc") { const b = E.querySelector(':scope>nav.ong [data-go="acc"]'); if (b) b.click(); if (S.onglet !== "acc") S.onglet = "acc"; } try { rendu(); } catch (e) {} };
  /* note() : elle est allée au bout, avant que son Accueil se redessine · fin() : son Accueil est revenu en entier */
  function ouvre(depart, note, fin) { if (V) return; const o = document.createElement("div"), d0 = borne(depart || 0, 0, N - 1) | 0;
    o.className = "vd vis sc-haut";   /* « vis » : les autres petites explications (épingler, pincer…) attendent qu'elle parte · « sc-haut » : pas de photo de l'écran pendant la visite (gardePhoto, app2.js) */
    o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "La visite de l’appli");
    o.innerHTML = `<div class="vd-ciel" aria-hidden="true">${"<i></i>".repeat(N)}</div><div class="vd-scene"></div>${L.map(l => `<div class="vd-mot" aria-live="polite"><h2>${nb(l.h)}</h2><p>${l.pas.map(s => `<span>${nb(s.t)}</span>`).join("")}</p></div>`).join("")}${L.map(l => `<div class="vd-c" aria-hidden="true"><div class="vd-film">${l.film}<i class="vd-do"></i><i class="vd-do"></i></div>${l.plus || ""}</div>`).join("")}<div class="vd-tete"><span class="vd-pts" aria-hidden="true">${"<i></i>".repeat(N)}</span><button class="vd-passe" type="button">Passer</button></div><button class="vd-btn" type="button">Suivant</button>`;
    V = { o, note, fin, p: RM() ? d0 : d0 + .9, v: 0, but: d0, rep: .8, raf: 0, av: 0, ici: -1, dernier: -1, et: L.map(() => 0), mins: [], t: 0, dit: null, cw: 300, ch: 480, y: 0 }; const v = V;
    v.ciel = qa(".vd-ciel i"); v.mots = qa(".vd-mot"); v.k = qa(".vd-c"); v.pts = qa(".vd-pts i"); v.tete = q(".vd-tete"); v.btn = q(".vd-btn"); v.passe = q(".vd-passe"); q(".vd-jo svg").innerHTML = ARCS; soleil(0, false);
    v.photos = v.k.map(k => Promise.all(qa("img", k).map(x => x.decode ? x.decode().catch(() => {}) : null)));
    document.documentElement.classList.add("tour-vrai"); E.classList.remove("bas-petit"); E.setAttribute("aria-hidden", "true"); T.appendChild(o); L.forEach((_, i) => etape(i, 0, true)); mesure();
    try { window.__laSuite.note("vue"); } catch (e) {}   /* elle l'a vue commencer : elle ne redémarre plus toute seule, et sa carte dit « Revoir » (la-suite.js) */
    /* elle ne se ferme que si le bouton dit « C'est parti » : touché très vite, « Suivant » s'arrête à la dernière carte */
    v.btn.onclick = () => { if (V.fini) return; V.dernier === N - 1 ? ferme(true) : va(V.but + 1, .55); }; v.passe.onclick = () => ferme();
    let p0 = 0; glisse(q(".vd-scene"), { debut: () => { tiens(); p0 = V.p; }, fait: dx => { const x = p0 - dx / (V.cw + 16); V.p = x < 0 ? x * .3 : x > N - 1 ? N - 1 + (x - N + 1) * .3 : x; peint(); },
      lache: vit => { V.v = -vit / (V.cw + 16); va(Math.round(borne(V.p + V.v * .16, Math.round(V.p) - 1, Math.round(V.p) + 1)), .42); },
      touche: e => { const i = Math.round(borne(V.p, 0, N - 1)), r = o.getBoundingClientRect(), g = (e.clientX - r.left) / r.width < .28; if (Math.abs(V.p - i) > .05 || i !== V.ici) return va(i, .4); va(i);
        if (g) V.et[i] ? etape(i, V.et[i] - 1) : va(i - 1, .55); else if (V.et[i] < L[i].pas.length - 1) etape(i, V.et[i] + 1); else if (i < N - 1) va(i + 1, .55); } });
    const sv = q(".vd-jo svg"); glisse(q(".vd-so"), { debut: () => { stop(); V.tenu = true; }, touche: () => etape(0, 1), lache: () => tard(2200, () => tape(0)),
      fait: (dx, e) => { const r = sv.getBoundingClientRect(), z = 320 / r.width, x = (e.clientX - r.left) * z - 160, y = 156 - (e.clientY - r.top) * z; let a = Math.atan2(y, x); if (a < 0) a = x < 0 ? Math.PI : 0; soleil(borne(1 - a / Math.PI), true); } });
    /* rien de ce qu'elle fait ici n'arrive à l'appli (glisser d'un onglet à l'autre, tirer pour actualiser…) */
    ["touchstart", "touchmove", "touchend", "pointerdown", "pointermove", "pointerup", "click"].forEach(t => o.addEventListener(t, e => e.stopPropagation(), { passive: true }));
    addEventListener("resize", mesure); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => V === v && !v.fini && mesure());
    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
    setTimeout(() => { if (V !== v || v.fini) return; fermeF(); surAccueil(); }, 340);   /* une fois cachée : son Accueil dessous, sans la carte qui proposait la visite */
    setTimeout(() => { if (V !== v || v.fini) return; v.pret = true; va(d0, .8); peint(); }, 200); }

  function ferme(auBout) { if (!V || V.fini) return; const v = V; stop(); tiens(); v.fini = true; removeEventListener("resize", mesure); fermeF();
    v.rendue = true; document.documentElement.classList.remove("tour-vrai"); if (auBout === true && v.note) v.note(); surAccueil(); const s = E.querySelector(".vue.on"); if (s) s.scrollTop = 0;   /* son Accueil et ses cartes sont prêts dessous : rien ne saute quand la visite s'efface */
    requestAnimationFrame(() => v.o.classList.remove("on")); setTimeout(() => { v.o.remove(); E.removeAttribute("aria-hidden"); V = null; if (v.fin) v.fin(); }, RM() ? 60 : 320); }

  window.__visiteDefile = { ouvre, ferme, ouverte: () => !!V && !V.rendue, etat: () => V && { n: V.ici, e: V.ici < 0 ? 0 : V.et[V.ici], l: N, pas: L.map(x => x.pas.length), p: V.p, fini: !!V.fini } };
})();
