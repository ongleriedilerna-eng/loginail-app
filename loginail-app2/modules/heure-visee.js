/* Loginail · 24/12 (Marie, Planning : « il faudrait une petite animation foncée où je vois où est-ce que je clique […] 14h, je clique dessus,
   mais imagine, sans faire exprès, je clique sur 13h » ; puis « on peut faire plus joli » → « La 1, la bulle »).
   Une demi-heure ne fait que 20 px de haut, un doigt en couvre 40 : rien ne disait quelle heure on visait.
   Maintenant : le doigt posé sur une heure vide, la case devient foncée (la couleur de l'appli) et une bulle sort AU-DESSUS du doigt avec l'heure
   en grand, comme les lettres du clavier de l'iPhone. En 3 jours et en Semaine, le jour est écrit aussi (« samedi 26 »).
   - C'est l'heure que la fenêtre va VRAIMENT proposer : même calcul que le toucher (suite.js __creneauVise, agenda-vues.js __minuteVisee) ;
     juste sous une cliente qui finit à 10 h 15, la bulle dit 10 h 15.
   - 25/12 (Marie : « il faudrait que je puisse glisser et que ça affiche le reste, 13, 14, 15h… que ça glisse avec le pouce et avec la vibration ») :
     mauvaise heure ? Elle garde le pouce posé (0,25 s) et le glisse : la bulle le suit, l'heure change, un cran de vibration à chaque heure
     (vibreCran, apple.js : se sent dans l'appli iPhone, pas dans Safari). Elle lâche : la fenêtre s'ouvre à cette heure-là.
     Sur une cliente, elle saute à l'heure libre la plus proche. En 3 jours et en Semaine, on change aussi de jour. Tout en haut ou tout en bas,
     les heures défilent. Lâcher en dehors des heures (sur les dates, sur la barre du bas) = rien ne s'ouvre.
     Le pouce qui part tout de suite fait toujours défiler la page ou glisser la journée, comme avant.
   - Elle fait défiler : rien ne s'allume. C'est appui-vrai.js qui dit quand on appuie vraiment (« appui » / « appui-leve » / « appui-fin »).
   - Après un toucher, la bulle reste un instant, puis part pendant que la fenêtre monte (elle est sous le voile : z-index 79).
   - Couleur : celle de l'appli, un peu foncée, pour que le blanc se lise aussi en rose poudré ou en lilas.
   Rien ne prend le doigt (pointer-events) ni ne pousse le reste (position absolue). « Réduire les animations » : elle apparaît sans grandir. */
(() => {
  const E = document.getElementById("E"); if (!E || window.__heureVisee) return; window.__heureVisee = true;
  const st = document.createElement("style"); st.textContent = `
#E .hv-case{position:absolute;left:1px;right:1px;z-index:7;box-sizing:border-box;border-radius:4px;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B));pointer-events:none;animation:hv-fondu .12s ease-out both}
#E .hv-bulle{position:absolute;z-index:79;box-sizing:border-box;min-width:78px;padding:11px 16px 12px;border-radius:18px;text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums;color:#fff;-webkit-text-fill-color:#fff;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B));pointer-events:none;transform-origin:var(--hv-x,50%) calc(100% + 8px);box-shadow:0 14px 30px -10px color-mix(in srgb,var(--v-acc,#2F4C7A) 70%,transparent),0 2px 6px rgba(28,43,75,.12);animation:hv-pop .26s cubic-bezier(.2,1.3,.4,1) both}
#E .hv-bulle b{display:block;font:700 19px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em}
#E .hv-bulle small{display:block;margin-bottom:5px;font:400 12.5px/1 Jost,sans-serif}
#E .hv-bulle::after{content:"";position:absolute;left:var(--hv-x,50%);bottom:-5px;width:14px;height:14px;margin-left:-7px;border-radius:0 0 4px 0;transform:rotate(45deg);background:color-mix(in srgb,var(--v-acc,#2F4C7A) 74%,var(--v-fonce,#1C2B4B))}
#E .hv-case.hv-part{animation:none;opacity:0;transition:opacity .18s ease-out}
#E .hv-bulle.hv-part{animation:none;opacity:0;transform:scale(.95);transition:opacity .18s ease-out,transform .18s cubic-bezier(.23,1,.32,1)}
@keyframes hv-pop{from{opacity:0;transform:scale(.6)}40%{opacity:1}to{opacity:1;transform:none}}
@keyframes hv-fondu{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){#E .hv-bulle{animation-name:hv-fondu}#E .hv-bulle.hv-part{transform:none}}`;
  document.head.appendChild(st);

  const GARDE = 240;   /* après un toucher : on a le temps de la lire, elle part quand la fenêtre arrive */
  const ecrit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  /* la place d'une heure, lue sur les vrais traits : [minute, haut en px] du plus tôt au plus tard */
  const place = (T, m) => { if (T.length < 2) return null; let i = T.findIndex(t => t[0] > m) - 1; if (i < -1) i = T.length - 2; i = Math.max(0, Math.min(T.length - 2, i));
    const a = T[i], b = T[i + 1]; return a[1] + (m - a[0]) / (b[0] - a[0]) * (b[1] - a[1]); };
  const minute = (iso, jour) => { const d = new Date(iso); return d.toDateString() === jour.toDateString() ? d.getHours() * 60 + d.getMinutes() : null; };
  /* une demi-heure, moins si la cliente d'après arrive avant */
  const fin = (m, jour) => Math.min(m + 30, ...S.rdv.filter(r => r.statut !== "annule" && !(!r.cliente_id && /^(Fermé|🔒)/.test(r.titre || ""))).map(r => minute(r.debut, jour)).filter(x => x != null && x > m));

  let V = null;   /* ce qui est allumé : { p : l'appui, n : [la case, la bulle], leve : le doigt s'est levé } */
  const enleve = v => { v.n.forEach(n => n.classList.add("hv-part")); setTimeout(() => v.n.forEach(n => n.remove()), 200); };
  const eteint = garde => { const v = V; V = null; if (!v) return; garde ? setTimeout(() => enleve(v), garde) : enleve(v); };
  const cree = (parent, cls, css) => { const n = document.createElement("div"); n.className = cls; n.setAttribute("aria-hidden", "true"); Object.assign(n.style, css); parent.appendChild(n); return n; };

  const poseBulle = (n, kase, col, p) => {
    const e = E.getBoundingClientRect(), k = e.width / E.offsetWidth || 1, W = E.offsetWidth, r = kase.getBoundingClientRect(), haut = (r.top - e.top) / k;
    const l = n.offsetWidth, x = col ? (r.left + r.width / 2 - e.left) / k : (p.x - e.left) / k, g = Math.max(10, Math.min(W - 10 - l, x - l / 2));
    n.style.left = g + "px"; n.style.top = Math.max(10, Math.min(haut - 14, (p.y - e.top) / k - 34) - n.offsetHeight) + "px"; n.style.setProperty("--hv-x", Math.max(20, Math.min(l - 20, x - g)) + "px");
  };
  /* la bulle est posée sur l'écran (pas dans la grille, qui la couperait en haut) : au-dessus du doigt, sa pointe vers la case, jamais hors de l'écran */
  const bulle = (kase, col, m, jour, p) => {
    const n = cree(E, "hv-bulle", {}); if (col) n.appendChild(document.createElement("small")).textContent = jour.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric" });
    n.appendChild(document.createElement("b")).textContent = ecrit(m); poseBulle(n, kase, col, p);
    return n;
  };

  /* la case foncée, à l'heure m */
  const placeCase = (kase, T, m, jour) => { const h = place(T, m), b = place(T, fin(m, jour)); if (h == null) return false; kase.style.top = h + "px"; kase.style.height = Math.max(8, b - h - 1) + "px"; return true; };
  const traitsJour = zone => { const L = [...zone.querySelectorAll(".pl[data-m]")], d = L[L.length - 1], T = L.map(x => [+x.dataset.m, x.offsetTop]); if (d) T.push([+d.dataset.m + 30, d.offsetTop + d.offsetHeight]); return T; };
  const traitsCol = col => [...col.querySelectorAll("u[data-m]")].map(u => [+u.dataset.m, u.offsetTop]);
  const largeurJour = pl => ({ left: pl.offsetLeft + 4 + "px", right: "auto", width: pl.offsetWidth - 4 + "px" });   /* pile la largeur des rendez-vous */
  const minuteJour = (pl, y, jour) => { const b = pl.getBoundingClientRect(), m0 = +pl.dataset.m; return window.__creneauVise(m0, b.height ? m0 + Math.max(0, Math.min(.99, (y - b.top) / b.height)) * 30 : null, jour).m; };
  const minuteCol = (col, y, jour) => window.__creneauVise(window.__minuteVisee(col, y, jour), null, jour).m;

  const montre = (cible, p) => {
    /* toucher très rapide : la fenêtre est déjà en train de monter quand « appui » arrive ; on montre la bulle quand même, derrière elle */
    if (S.onglet !== "ag" || E.querySelector(".vue.on .calm")) return;
    const pl = cible.closest('.vue.on .pap .pl[data-a="creneau"]'), col = !pl && !cible.closest(".av-b,.av-tj,button") && cible.closest(".vue.on .av-g .av-col[data-av-j]");
    let zone, T, m, jour, cadre = {};
    if (pl && window.__creneauVise) {
      zone = pl.closest(".pap"); jour = S.jour; m = minuteJour(pl, p.y, jour); T = traitsJour(zone); cadre = largeurJour(pl);
    } else if (col && window.__minuteVisee && window.__creneauVise) {
      zone = col; jour = new Date(col.dataset.avJ); m = minuteCol(col, p.y, jour); T = traitsCol(col);
    } else return;
    if (place(T, m) == null) return;
    const kase = cree(zone, "hv-case", cadre); placeCase(kase, T, m, jour);
    V = { p, n: [kase], m, jour, zone, col: col || null }; V.n.push(bulle(kase, col, m, jour, p));
  };
  const allume = e => { if (V && V.p === e.detail) return; eteint(); try { montre(e.target, e.detail); } catch (x) { console.warn(x); eteint(); } };
  E.addEventListener("appui", allume);
  /* toucher très rapide : dès que le doigt se lève, sans attendre la fenêtre (secours : elle s'éteint même si « appui-fin » n'arrive pas) */
  E.addEventListener("appui-leve", e => { allume(e); const v = V; if (v) { v.leve = true; setTimeout(() => { if (V === v) eteint(); }, 900); } });
  /* la fenêtre s'ouvre (ou va s'ouvrir) : on garde la bulle un instant ; elle a glissé le doigt : elle s'éteint tout de suite */
  addEventListener("pointerup", () => { if (V) V.leve = true; }, { capture: true, passive: true });
  addEventListener("appui-fin", e => { if (V && V.p === e.detail && !(D && D.on)) eteint(V.leve ? GARDE : 0); });

  /* ---------- 25/12 : le pouce reste posé et glisse d'une heure à l'autre ---------- */
  const TENIR = 250, PART = 6, BORD = 46, DEHORS = 26, COTE = 10;
  let D = null;   /* le doigt : { x0, y0, x, y, on : la bulle est à elle, souris, t : la minuterie, vise : ce qu'on ouvrira, dehors } */
  const cran = () => { try { window.vibreCran && window.vibreCran(); } catch (x) {} };
  const zoneDe = v => v.col ? (v.col.isConnected ? v.col : [...E.querySelectorAll(".vue.on .av-g .av-col[data-av-j]")].find(c => c.dataset.avJ === v.col.dataset.avJ)) : E.querySelector(".vue.on .pap");
  /* la partie des heures qu'on voit : ni sous les dates, ni sous la barre du bas */
  const cadreVu = z => { let h = 0, b = E.getBoundingClientRect().bottom, sc = null; for (let n = z; n && n !== E; n = n.parentElement) { const s = getComputedStyle(n); if (s.overflowY === "visible") continue; const r = n.getBoundingClientRect(); h = Math.max(h, r.top); b = Math.min(b, r.bottom);
      if (!sc && /auto|scroll/.test(s.overflowY) && n.scrollHeight > n.clientHeight + 1) sc = n; }
    const o = E.querySelector(".ong.o1"), t = o && o.getBoundingClientRect(); if (t && t.height && t.top > h + 80) b = Math.min(b, t.top); const z0 = z.getBoundingClientRect(); return { h: Math.max(h, z0.top), b: Math.min(b, z0.bottom), sc }; };
  /* sur une cliente (ou une pause) : l'endroit libre le plus proche, juste au-dessus ou juste en dessous */
  const libreA = (z, y, c) => {
    const B = [...z.children].filter(n => !n.matches(".pl,u,.hv-case") && getComputedStyle(n).pointerEvents !== "none").map(n => n.getBoundingClientRect()).filter(r => r.height > 6).map(r => [r.top, r.bottom]).sort((p, q) => p[0] - q[0]);
    const P = []; B.forEach(r => { const d = P[P.length - 1]; if (d && r[0] - d[1] < 5) d[1] = Math.max(d[1], r[1]); else P.push([...r]); });
    const s = P.find(r => y >= r[0] - 1 && y <= r[1] + 1); if (!s) return y;
    const L = [s[0] - 3, s[1] + 3].filter(v => v > c.h && v < c.b).sort((p, q) => Math.abs(p - y) - Math.abs(q - y)); return L.length ? L[0] : null;
  };
  const viseA = (z, y0, c) => {
    const y = libreA(z, Math.max(c.h + 2, Math.min(c.b - 2, y0)), c); if (y == null) return null;
    if (V.col) { const jour = new Date(z.dataset.avJ); return { el: z, y, jour, m: minuteCol(z, y, jour) }; }
    const pl = [...z.querySelectorAll('.pl[data-a="creneau"]')].find(n => { const r = n.getBoundingClientRect(); return y >= r.top && y < r.bottom; }); return pl && { el: pl, y, jour: S.jour, m: minuteJour(pl, y, S.jour) };
  };
  const cache = oui => { if (D.dehors === oui) return; D.dehors = oui; V.n.forEach(n => { n.style.transition = "opacity .14s ease-out"; n.style.opacity = oui ? "0" : ""; }); };
  /* le pouce est là : la bulle le suit pile, la case et l'heure sautent de cran en cran */
  const suit = () => {
    let z = zoneDe(V); if (!z) return finit(false);
    if (V.col) { const L = [...z.parentElement.querySelectorAll(".av-col[data-av-j]")], r = z.getBoundingClientRect();   /* un autre jour : il faut vraiment y entrer (10 px), un pouce descend rarement tout droit */
      if (D.x < r.left - COTE || D.x > r.right + COTE) z = L.find(n => { const q = n.getBoundingClientRect(); return D.x >= q.left && D.x < q.right; }) || z; }
    const c = cadreVu(z); D.cadre = c; const sort = D.y < c.h - DEHORS || D.y > c.b + DEHORS;
    cache(sort); if (sort) return;
    const [kase, bul] = V.n; let v = viseA(z, D.y, c);
    /* juste sur la limite entre deux heures, le doigt tremble : on garde l'heure d'avant sur 3 px */
    if (v && D.vise && z === V.zone && v.m !== V.m) { const w = viseA(z, D.y + (v.m > V.m ? -3 : 3), c); if (w && w.m === V.m) v = w; }
    if (v) { const neuf = v.m !== V.m || z !== V.zone; D.vise = v;
      if (z !== V.zone || !kase.isConnected) { z.appendChild(kase); if (V.col) V.col = z; V.zone = z; }
      placeCase(kase, V.col ? traitsCol(z) : traitsJour(z), v.m, v.jour);
      if (neuf) { V.m = v.m; V.jour = v.jour; bul.querySelector("b").textContent = ecrit(v.m); const j = bul.querySelector("small"); if (j) j.textContent = v.jour.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric" }); cran(); } }
    poseBulle(bul, kase, V.col, D);
  };
  /* tout en haut ou tout en bas de l'écran : les heures défilent toutes seules, doucement, un peu plus vite tout au bord */
  const defile = () => { if (!D || !D.on) return; const c = D.cadre, sc = c && c.sc; if (sc && !D.dehors) { const v = D.y < c.h + BORD ? D.y - c.h - BORD : D.y > c.b - BORD ? D.y - c.b + BORD : 0, a = sc.scrollTop; if (v && D.bouge) { D.reste = (D.reste || 0) + Math.max(-2.4, Math.min(2.4, v / 22)); const px = Math.trunc(D.reste); if (px) { D.reste -= px; sc.scrollTop = a + px; if (sc.scrollTop !== a) suit(); } } else D.reste = 0; }   /* au plus une demi-heure tous les 0,15 s : on a le temps de lire */ if (D && D.on) D.raf = requestAnimationFrame(defile); };
  const prend = () => { if (!D || !V || V.leve || E.classList.contains("fe")) return; D.on = true; const b = V.n[1]; b.style.minWidth = b.offsetWidth + "px"; suit(); if (D) D.raf = requestAnimationFrame(defile); };
  const finit = ouvre => { const d = D; D = null; if (!d) return; clearTimeout(d.t); cancelAnimationFrame(d.raf); if (!d.on) return;
    window.__hvAvale = Date.now();   /* le « clic » du navigateur qui suit n'ouvre rien : c'est nous qui ouvrons, à l'heure de la bulle (agenda-vues.js) */
    const v = d.vise, ok = ouvre && v && !d.dehors && v.el.isConnected; eteint(ok ? GARDE : 0); if (!ok) return;
    setTimeout(() => { if (!v.el.isConnected || E.classList.contains("fe")) return; const r = v.el.getBoundingClientRect(); window.__s5t = null;
      const e = new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: r.left + r.width / 2, clientY: v.y }); e.hvGlisse = true; v.el.dispatchEvent(e); }, 0); };
  const pose = (x, y, souris) => { finit(false); D = { x0: x, y0: y, x, y, souris, on: false, t: setTimeout(prend, TENIR) }; };
  const bouge = (x, y, e) => { if (!D) return; D.x = x; D.y = y;
    if (!D.on) { if (Math.hypot(x - D.x0, y - D.y0) > PART) finit(false); return; }   /* parti tout de suite : elle fait défiler, ou glisse la journée */
    if (e.cancelable) e.preventDefault(); e.stopPropagation(); D.bouge = D.bouge || Math.hypot(x - D.x0, y - D.y0) > PART; if (V) suit(); };
  const surHeure = t => S.onglet === "ag" && !E.classList.contains("fe") && t.closest && !!t.closest('.vue.on .pap .pl[data-a="creneau"],.vue.on .av-g .av-col[data-av-j]') && !t.closest(".av-b,.av-tj,button");
  const tBouge = e => { if (e.touches.length > 1) return finit(false); bouge(e.touches[0].clientX, e.touches[0].clientY, e); };
  const tLeve = e => { if (D && D.on && e.cancelable) e.preventDefault(); finit(true); };
  addEventListener("touchstart", e => { if (e.touches.length !== 1 || !surHeure(e.target)) return finit(false); const t = e.touches[0]; pose(t.clientX, t.clientY, false);
    /* le Planning se redessine sous son doigt : ses gestes n'arrivent plus qu'au morceau touché, on les prend sur lui */
    const n = e.target, mv = x => { if (!n.isConnected) tBouge(x); }, fi = x => { n.removeEventListener("touchmove", mv); n.removeEventListener("touchend", fi); n.removeEventListener("touchcancel", fi); if (!n.isConnected) x.type === "touchend" ? tLeve(x) : finit(false); };
    n.addEventListener("touchmove", mv, { passive: false }); n.addEventListener("touchend", fi, { passive: false }); n.addEventListener("touchcancel", fi); }, { capture: true, passive: true });
  addEventListener("touchmove", e => { if (D && !D.souris) tBouge(e); }, { capture: true, passive: false });
  addEventListener("touchend", e => { if (D && !D.souris) tLeve(e); }, { capture: true, passive: false });
  addEventListener("touchcancel", () => finit(false), { capture: true, passive: true });
  /* à la souris (ordinateur) */
  addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.button && surHeure(e.target)) pose(e.clientX, e.clientY, true); }, true);
  addEventListener("pointermove", e => { if (D && D.souris && e.pointerType === "mouse") bouge(e.clientX, e.clientY, e); }, true);
  addEventListener("pointerup", e => { if (D && D.souris && e.pointerType === "mouse") finit(true); }, true);
  addEventListener("blur", () => finit(false));
})();
