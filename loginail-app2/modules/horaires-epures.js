/* ===== 24/12 (Marie : « c'est pas joli », « ça dépend des jours et tout », puis « Épurée ») : LA liste des horaires, une seule pour toute l'appli =====
   Un jour par ligne : son nom, ses heures, un interrupteur. Un jour avec une pause montre ses quatre heures : le matin (9 h à 12 h), l'après-midi dessous (14 h à 19 h). Une dernière ligne, « Midi », règle la pause de tous les jours d'un coup ;
   un jour dont la pause a été touchée garde la sienne (ou « sans pause »).
   Posée à trois endroits : premiers pas (premiers-pas-guide.js), création du site (premiere-ouverture.js), Mon site › Mes horaires (contenu.js).
   Ce qu'elle rend est ce que tout le reste lit déjà : horaires[jour] = { d, f, pd, pf } ou null (jour fermé) ; la pause se lit jour par jour.
     const e = __horaires.etat(horaires, depart)   depart : rien d'écrit encore → mardi à samedi, 9 h – 19 h
     __horaires.html(e, { bas, carte, neuf, note, change })   le texte à poser ; __horaires.lire(e) → horaires ; __horaires.de(fenêtre) → l'état posé dedans */
(() => {
  const E = document.getElementById("E"); if (!E) return;
  const JN = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  const mn = v => { const m = /^(\d{1,2}):(\d{2})/.exec(v || ""); return m ? +m[1] * 60 + +m[2] : null; };
  const hh = m => `${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const T = m => `${m / 60 | 0} h${m % 60 ? " " + String(m % 60).padStart(2, "0") : ""}`;   /* « 9 h », « 9 h 30 » */
  const TOT = 5 * 60, TARD = 23 * 60 + 45, POSES = new Map(); let N = 0;

  /* ---------- l'état ---------- */
  const tient = (x, p) => p.pd > x.d && p.pf < x.f && p.pd < p.pf;   /* une journée courte (10 h – 15 h) n'a pas de pause si la pause n'est pas dedans */
  /* la pause de CE jour : la sienne si elle l'a touchée, sinon celle de la ligne « Midi » */
  const pause = (e, x) => { if (!e.midi.on || x.sans) return null; const p = x.sa || e.midi; return tient(x, p) ? p : null; };
  function etat(H, depart) {
    H = Array.isArray(H) ? H : []; const lus = JN.map((j, k) => { const x = H[k], d = x && mn(x.d), f = x && mn(x.f); if (d == null || f == null) return null; const pd = mn(x.pd), pf = mn(x.pf); return { d, f, p: pd != null && pf != null && pd < pf ? { pd, pf } : null }; });
    const deja = lus.some(Boolean), x0 = lus.find(Boolean) || { d: 540, f: 1140 };
    /* la pause de « Midi » = la plus courante de ses jours */
    const n = {}; lus.forEach(x => { if (x && x.p) { const c = x.p.pd + "-" + x.p.pf; n[c] = (n[c] || 0) + 1; } });
    const c = Object.keys(n).sort((a, b) => n[b] - n[a])[0], midi = { on: !!c, pd: c ? +c.split("-")[0] : 720, pf: c ? +c.split("-")[1] : 840 };
    return { midi, j: lus.map((x, k) => { const y = { on: deja ? !!x : !!depart && k >= 1 && k <= 5, d: (x || x0).d, f: (x || x0).f, sa: null, sans: false };
      if (x && x.p && (x.p.pd !== midi.pd || x.p.pf !== midi.pf)) y.sa = x.p;
      if (x && !x.p && midi.on && tient(y, midi)) y.sans = true;
      return y; }) };
  }
  const lire = e => e.j.map(x => { if (!x.on) return null; const p = pause(e, x); return Object.assign({ d: hh(x.d), f: hh(x.f) }, p ? { pd: hh(p.pd), pf: hh(p.pf) } : {}); });

  /* ---------- le dessin ---------- */
  const choix = (a, b, v, sans) => { /* sans : [valeur, mots], le choix posé avant les heures */ const L = []; for (let m = Math.ceil(a / 15) * 15; m <= b; m += 15) L.push(m); if (v != null && !L.includes(v)) { L.push(v); L.sort((x, y) => x - y); }
    return (sans ? `<option value="${sans[0]}"${v == null ? " selected" : ""}>${sans[1]}</option>` : "") + L.map(m => `<option value="${m}"${m === v ? " selected" : ""}>${T(m)}</option>`).join(""); };
  const roue = (c, lab) => `<label class="he-q q-${c}"><span></span><select data-he-v="${c}" aria-label="${lab}"></select></label>`;
  const rang = (k, nom) => { const m = k === "m";
    return `<div class="he-r${m ? " he-mi" : ""}" data-he-k="${k}" style="--i:${m ? 7 : k}"><span class="he-n">${m ? nom : nom.slice(0, 3) + `<u>${nom.slice(3)}</u>`}</span><div class="he-c"><div class="he-t">${m ? `${roue("d", "Midi, début de la pause")}<em>à</em>${roue("f", "Midi, fin de la pause")}<small>je ferme le midi</small>`
      : `${roue("d", nom + ", début")}<em>à</em>${roue("pd", nom + ", fin du matin")}${roue("pf", nom + ", début de l'après-midi")}<em class="e2">à</em>${roue("f", nom + ", fin")}`}</div><span class="he-f">${m ? "Je reste ouverte" : "Fermé"}</span></div><button type="button" class="he-s" data-he-s role="switch" aria-label="${m ? "Je ferme le midi" : nom}"><span></span></button></div>`; };
  function html(e, o) {
    o = o || {}; [...POSES.keys()].forEach(i => { if (!E.querySelector(`[data-he="${i}"]`)) POSES.delete(i); });
    const id = String(++N), z = document.createElement("div"); POSES.set(id, { e, o });
    z.innerHTML = `<div class="he${o.carte ? " he-carte" : ""}${o.neuf ? " he-neuf" : ""}" data-he="${id}"><div class="he-l">${JN.map((n, k) => rang(k, n)).join("")}</div><div class="he-l he-lm">${rang("m", "Midi")}</div>${o.note ? `<p class="he-note">${o.note}</p>` : ""}${o.bas ? `<div class="he-z"><p class="he-err" aria-live="polite"></p>${o.bas}</div>` : ""}</div>`;
    maj(z.firstChild, e);
    z.querySelectorAll("option").forEach(x => { if (x.selected) x.setAttribute("selected", ""); else x.removeAttribute("selected"); });   /* le texte garde l'heure choisie */
    return z.innerHTML;
  }
  /* tout se met à jour SUR PLACE ; la roue qu'elle tient (garde) n'est jamais refaite sous son doigt */
  function maj(Z, e, garde) {
    const met = (r, c, v, a, b, sans, mot) => { const s = r.querySelector(`[data-he-v="${c}"]`); s.previousElementSibling.textContent = v == null ? mot || "" : T(v); if (s !== garde) s.innerHTML = choix(a, b, v, sans); };
    Z.querySelectorAll(".he-r").forEach(r => { const k = r.dataset.heK, m = k === "m", x = m ? e.midi : e.j[k];
      r.classList.toggle("on", x.on); r.querySelector(".he-s").setAttribute("aria-checked", x.on); r.querySelectorAll("select").forEach(s => { s.disabled = !x.on; });
      const long = (g, d) => r.classList.toggle("he-long", g.some(v => v % 60) && d.some(v => v % 60));
      if (m) { long([x.pd], [x.pf]); met(r, "d", x.pd, TOT, TARD - 15); met(r, "f", x.pf, x.pd + 15, TARD); return; }
      const p = pause(e, x); r.classList.toggle("he-p", !!p); r.classList.toggle("he-sp", !e.midi.on); long(p ? [x.d, p.pf] : [x.d], p ? [p.pd, x.f] : [x.f]);
      met(r, "d", x.d, TOT, TARD - 15); met(r, "f", x.f, x.d + 15, TARD);
      met(r, "pd", p ? p.pd : null, x.d + 15, x.f - 30, ["non", "Pas de pause"], "sans pause"); met(r, "pf", p ? p.pf : null, (p ? p.pd : x.d) + 15, x.f - 15, p && ["matin", "Fermée l’après-midi"]); });
  }
  /* « 10 h 45 à 19 h 45 » : si une ligne n'a plus la place, tous les jours s'écrivent en court (« Mer »), sur n'importe quel téléphone */
  const court = Z => { Z.classList.remove("he-court"); const g = [...Z.querySelectorAll(".he-r.on")].some(r => { const n = document.createRange(); n.selectNodeContents(r.querySelector(".he-n")); return r.querySelector(".he-t").getBoundingClientRect().left - n.getBoundingClientRect().right < 8; }); Z.classList.toggle("he-court", g); };
  const pose = z => { const Z = z && z.closest && z.closest("[data-he]"), P = Z && POSES.get(Z.dataset.he); return P ? { Z, e: P.e, o: P.o } : null; };
  const de = f => { const z = f && f.querySelector("[data-he]"), P = z && POSES.get(z.dataset.he); return P ? P.e : null; };
  const dit = (f, t) => { const z = f && f.querySelector(".he-err"); if (z) z.textContent = t || ""; };
  /* « Midi » allumé, chaque jour prend une ligne de plus : ce qu'elle touche reste sous son doigt, la fenêtre défile d'autant */
  const suite = (P, garde, touche) => { const y = touche && touche.getBoundingClientRect().top; P.Z.classList.remove("he-neuf"); P.Z.classList.add("he-vit"); maj(P.Z, P.e, garde); court(P.Z);
    if (touche) { const d = touche.getBoundingClientRect().top - y; let f = P.Z; while (f && f !== E && !(/auto|scroll/.test(getComputedStyle(f).overflowY) && f.scrollHeight > f.clientHeight + 1)) f = f.parentElement; if (f && Math.abs(d) > 1) f.scrollTop += d; }
    dit(P.Z, ""); if (P.o.change) P.o.change(P.e); };

  /* ---------- ses touchers ---------- */
  document.addEventListener("change", ev => { const s = ev.target; if (!s.dataset || !s.dataset.heV) return; const P = pose(s); if (!P) return;
    const e = P.e, k = s.closest(".he-r").dataset.heK, c = s.dataset.heV, v = +s.value, m = e.midi;
    /* un début posé après la fin : la fin suit, la durée ne change pas */
    if (k === "m") { if (c === "d") { const l = m.pf - m.pd; m.pd = v; if (m.pf <= v) m.pf = Math.min(TARD, v + l); } else m.pf = v; return suite(P, s); }
    const x = e.j[k];
    if (c === "d") { const l = x.f - x.d; x.d = v; if (x.f <= v) x.f = Math.min(TARD, v + l); }
    else if (c === "f") x.f = v;
    else if (s.value === "non") x.sans = true;
    else if (s.value === "matin") x.f = pause(e, x).pd;   /* « vendredi, que jusqu'à 12 h » : l'après-midi s'en va */
    else { const av = pause(e, x), p = Object.assign({}, av || x.sa || m), l = p.pf - p.pd; if (c === "pd") { p.pd = v; if (!av || p.pf <= v) p.pf = Math.min(x.f - 15, v + l); } else p.pf = v;
      x.sans = false; x.sa = p.pd === m.pd && p.pf === m.pf ? null : { pd: p.pd, pf: p.pf }; }
    suite(P, s); });
  document.addEventListener("click", ev => { const b = ev.target.closest && ev.target.closest("[data-he-s]"); if (!b) return; const P = pose(b); if (!P) return;
    const k = b.closest(".he-r").dataset.heK, x = k === "m" ? P.e.midi : P.e.j[k]; x.on = !x.on; suite(P, null, b); });

  /* le bouton reste en bas de la fenêtre : il descend jusqu'au bord, quel que soit le blanc que la fenêtre garde sous elle */
  const cale = () => { E.querySelectorAll("[data-he]:not([data-he-vu])").forEach(x => { x.setAttribute("data-he-vu", ""); court(x); }); const Z = E.querySelector(".feuille [data-he]:not([data-he-cale])"), z = Z && Z.querySelector(".he-z"); if (!z) return; Z.setAttribute("data-he-cale", "");
    const f = Z.closest(".feuille"), pb = x => parseFloat(getComputedStyle(x).paddingBottom) || 0, g = Z.getBoundingClientRect(), F = f.getBoundingClientRect(), pf = pb(f); let p = pf; for (let x = Z.parentElement; x && x !== f; x = x.parentElement) p += pb(x);
    Z.style.marginBottom = -p + "px"; z.style.bottom = -pf + "px"; z.style.setProperty("--he-fond", getComputedStyle(f).backgroundColor);
    const m = Math.round(g.left - F.left); z.style.margin = `0 ${-m}px`; z.style.paddingLeft = z.style.paddingRight = m + "px"; };
  new MutationObserver(cale).observe(E, { childList: true, subtree: true });

  const st = document.createElement("style"), R = "html body #E .he"; st.textContent = `
${R}{color:#1C2B4B;text-align:left;user-select:none;-webkit-user-select:none;font:400 16px Jost,sans-serif}
${R} *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
${R} .he-r{position:relative;display:flex;align-items:center;min-height:60px;border-top:1px solid #E9EFF6}
${R} .he-r:first-child{border-top:0}
${R} .he-lm{margin-top:12px;border-radius:18px;background:#EEF6FD;padding:0 14px;margin-left:-14px;margin-right:-14px}
${R}.he-carte .he-l{background:#fff;border-radius:22px;padding:0 16px;margin-left:0;margin-right:0;box-shadow:0 1px 2px rgba(28,43,75,.04)}
${R} .he-n{flex:none;font:700 17.5px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;transition:color .25s}
${R} .he-n u{text-decoration:none}${R}.he-court .he-n u{display:none}
${R} .he-r:not(.on) .he-n{color:#98A5B8}
${R} .he-c{position:relative;flex:1;min-width:0;min-height:58px;display:flex;align-items:center;justify-content:flex-end;padding-right:14px}
/* 24/12 (Marie : « quand j'active midi, faut qu'on voie mieux le bas aussi, qu'il y ait les 4 ») : le matin, l'après-midi dessous, quatre pastilles pareilles ; sans pause, une seule ligne */
${R} .he-t{display:grid;grid-template-columns:auto auto auto;row-gap:6px;align-items:center;justify-content:end;transition:opacity .25s;white-space:nowrap;font:500 17.5px/29px Jost,sans-serif;color:#2F6CA8;text-align:center}
${R} .he-r:not(.on) .he-t{opacity:0;visibility:hidden}
${R} .he-r:not(.on) .q-pd,${R} .he-r:not(.on) .q-pf,${R} .he-r:not(.on) .e2,${R} .he-r:not(.on) small{display:none}
${R} .he-t em{grid-column:2;font-style:normal!important;font-weight:400;color:#7A879B!important;-webkit-text-fill-color:currentColor!important;padding:0 4px}
${R} .he-q{position:relative;display:block;height:29px;padding:0 8px;border-radius:10px;background:#E6F1FB;cursor:pointer}${R}:not(.he-carte) .he-mi .he-q{background:#fff}
${R} .he-q:active{opacity:.5}
${R} .he-q select{position:absolute;left:-6px;top:-7px;width:calc(100% + 12px);height:43px;opacity:0;margin:0;padding:0;border:0;min-height:0;font-size:16px;-webkit-appearance:none;appearance:none;cursor:pointer}
${R} .q-d,${R} .q-pf{grid-column:1}${R} .q-f,${R} .q-pd{grid-column:3}
${R} .q-d,${R} .q-d+em,${R} .q-f{grid-row:1}
${R} .he-p.on .q-pd{grid-row:1}${R} .he-p.on .q-pf,${R} .he-p.on .e2,${R} .he-p.on .q-f{grid-row:2}
${R} .he-p.on{min-height:80px}${R} .he-p .he-q select{top:-3px;height:35px}
${R} .he-r:not(.he-mi):not(.he-p) .q-pf,${R} .he-r:not(.he-mi):not(.he-p) .e2,${R} .he-sp .q-pd{display:none}
/* « sans pause », « je ferme le midi » : une petite ligne sous les heures */
${R} .he-r.on:not(.he-mi):not(.he-p):not(.he-sp) .he-t,${R} .he-mi .he-t{row-gap:2px}
${R} .he-r:not(.he-p) .q-pd,${R} .he-t small{grid-column:1/-1;grid-row:2;justify-self:end;height:18px;padding:0;background:none;font:400 14px/18px Jost,sans-serif}${R} .he-t small{color:#64718A}
${R} .he-r:not(.he-p) .q-pd select{top:0;height:25px}${R} .he-r:not(.he-p):not(.he-sp) .q-d select,${R} .he-r:not(.he-p):not(.he-sp) .q-f select{height:36px}
${R} .he-long .he-t{font-size:16px}${R} .he-long .he-q{padding:0 5px}
${R}.he-vit .he-p .q-pf,${R}.he-vit .he-p .e2,${R}.he-vit .he-p .q-f{animation:he-vient .28s cubic-bezier(.32,.72,0,1)}@keyframes he-vient{from{opacity:0;transform:translateY(-10px)}}
${R} .he-f{position:absolute;right:14px;font:400 16px/1 Jost,sans-serif;color:#7A879B;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}
${R} .he-r:not(.on) .he-f{opacity:1}
${R} .he-s{flex:none;width:48px;height:44px;min-height:0;margin:0;padding:0;border:0;background:none;box-shadow:none;cursor:pointer;display:flex;align-items:center}
${R} .he-s>span{position:relative;display:block;width:48px;height:29px;border-radius:15px;background:#DFE7F1;transition:background .25s}
${R} .he-s>span::after{content:"";position:absolute;left:2px;top:2px;width:25px;height:25px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(28,43,75,.18);transition:transform .3s cubic-bezier(.32,.72,0,1)}
${R} .on .he-s>span{background:#8CC4F0}${R} .on .he-s>span::after{transform:translateX(19px)}
${R} .he-note{margin:10px 4px 0;font:400 14px/1.4 Jost,sans-serif;color:#64718A}
${R} .he-z{position:sticky;z-index:2;padding-top:16px;padding-bottom:calc(env(safe-area-inset-bottom,0px) + 28px)!important;background:linear-gradient(rgba(255,255,255,0),var(--he-fond,#fff) 14px)}
${R} .he-z .he-err{margin:0;font-size:14px;line-height:1.35;color:#B3261E;text-align:center}${R} .he-z .he-err:not(:empty){margin:0 0 8px}
${R} .he-z button{margin:0!important}
/* à l'arrivée, ses jours s'allument l'un après l'autre */
@keyframes he-fond{from{background:#DFE7F1}}@keyframes he-rond{from{transform:none}}@keyframes he-mots{from{opacity:0}}@keyframes he-ferme{from{opacity:1}}@keyframes he-nom{from{color:#98A5B8}}
${R}.he-neuf .on .he-s>span{animation:he-fond .3s cubic-bezier(.32,.72,0,1) calc(260ms + var(--i)*55ms) backwards}
${R}.he-neuf .on .he-s>span::after{animation:he-rond .3s cubic-bezier(.32,.72,0,1) calc(260ms + var(--i)*55ms) backwards}
${R}.he-neuf .on .he-t{animation:he-mots .3s ease calc(260ms + var(--i)*55ms) backwards}
${R}.he-neuf .on .he-f{animation:he-ferme .2s ease calc(260ms + var(--i)*55ms) backwards}
${R}.he-neuf .on .he-n{animation:he-nom .3s ease calc(260ms + var(--i)*55ms) backwards}
/* petit iPhone : « Ven », sinon le jour touche ses heures */
@media (max-width:360px){${R} .he-n{font-size:16px}${R} .he-n u{display:none}${R} .he-t{font-size:16px}${R} .he-q{padding:0 6px}${R} .he-long .he-t{font-size:15px}${R} .he-long .he-q{padding:0 4px}${R} .he-c{padding-right:10px}${R} .he-f{right:10px;font-size:15px}${R} .he-lm{margin-left:-6px;margin-right:-6px;padding:0 6px}${R}.he-carte .he-l{padding:0 12px}}
@media (prefers-reduced-motion:reduce){${R} *,${R} *::before,${R} *::after{transition:none!important;animation:none!important}}`;
  document.head.appendChild(st);
  window.__horaires = { etat, lire, html, de, dit };
})();
