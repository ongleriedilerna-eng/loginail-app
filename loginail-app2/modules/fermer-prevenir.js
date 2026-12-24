/* ===== 07/12 · « Fermer et prévenir » (Marie : « On la garde ») =====
   Après « Fermer ces jours », une fenêtre « Prévenir tes clientes ? » :
     1) un VRAI message en haut de son site : la fermeture est rangée dans les données du site (donnees.fermetures) ;
        le site (loginail-creer/fermeture-site.js) l'affiche jusqu'au dernier jour fermé, puis plus rien ;
        si elle rouvre ces jours, le message s'enlève aussi (on garde seulement les jours encore fermés dans l'agenda) ;
     2) une VRAIE image pour sa story (1080 × 1920, photo de son site) : « Dans mes photos » ; « Copier le texte ».
   Les clientes des salons sont vouvoyées (D67). Même phrase que sur le site : texteSite() ci-dessous = celle de fermeture-site.js. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const MO = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const p2 = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const deIso = s => { const [a, m, j] = s.split("-").map(Number); return new Date(a, m - 1, j); };
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const n1 = d => d.getDate() === 1 ? "1er" : d.getDate();
  const j = d => `${n1(d)} ${MO[d.getMonth()]}`;
  /* « du 14 au 20 décembre », « le 15 décembre », « les 9 et 11 décembre » */
  const quand = L => { if (L.length === 1) return "le " + j(L[0]);
    const suite = L.every((d, i) => !i || (d - L[i - 1]) <= 864e5 * 2.5), a = L[0], b = L[L.length - 1];
    if (suite) return a.getMonth() === b.getMonth() ? `du ${n1(a)} au ${j(b)}` : `du ${j(a)} au ${j(b)}`;
    if (L.length <= 4 && L.every(d => d.getMonth() === a.getMonth())) return "les " + L.slice(0, -1).map(n1).join(", ") + " et " + j(b);
    return `du ${j(a)} au ${j(b)}`; };
  const horaires = () => (typeof brouillon === "function" && (brouillon() || {}).horaires) || (S.site && S.site.donnees && S.site.donnees.horaires) || [];
  /* le jour où elle rouvre : le lendemain du dernier jour fermé, en sautant ses jours de repos */
  const reprise = (L, H) => { const r = new Date(L[L.length - 1]); r.setDate(r.getDate() + 1);
    for (let k = 0; k < 7 && H[(r.getDay() + 6) % 7] === null; k++) r.setDate(r.getDate() + 1); return r; };
  /* LA phrase du site (pareille dans fermeture-site.js) */
  const texteSite = (L, m, H) => { const dem = m === "ma" ? "le matin" : m === "ap" ? "l’après-midi" : "", enCours = L[0] <= auj();
    if (dem) return `Le salon ${enCours ? "est" : "sera"} fermé ${quand(L)}, ${dem}.`;
    if (enCours) return `Le salon est fermé ${L.length === 1 ? "aujourd’hui" : "jusqu’au " + j(L[L.length - 1])}. Réouverture le ${j(reprise(L, H))}.`;
    return `Le salon sera fermé ${quand(L)}. Pensez à réserver avant.`; };

  /* ---------- 1 · les fermetures rangées dans les données du site ---------- */
  const br = () => (typeof brouillon === "function" && brouillon()) || {};
  const ecritBr = f => { const b = br(); f(b); localStorage.setItem("loginail-brouillon", JSON.stringify(b)); if (S.site) S.site.donnees = Object.assign({}, S.site.donnees, b); };
  const range = (L, m) => ecritBr(b => { const a = iso(auj());
    const F = (b.fermetures || []).filter(f => f && f.jours && f.jours.length && f.jours[f.jours.length - 1] >= a);   /* les finies partent */
    F.push({ jours: L.map(iso), m: m === "ma" || m === "ap" ? m : "" }); F.sort((x, y) => x.jours[0].localeCompare(y.jours[0])); b.fermetures = F.slice(-12); });
  /* elle a rouvert des jours (ou c'est fini) : on garde seulement les jours encore fermés dans l'agenda */
  const accorde = () => { const b = br(); if (!b.fermetures || !Array.isArray(S.tous)) return;
    const a = iso(auj()), ferm = new Set(S.tous.filter(r => !r.cliente_id && /^Fermé/.test(r.titre || "") && r.statut !== "annule").map(r => iso(new Date(r.debut))));
    const F = b.fermetures.map(f => Object.assign({}, f, { jours: (f.jours || []).filter(x => x >= a && ferm.has(x)) })).filter(f => f.jours.length);
    if (JSON.stringify(F) === JSON.stringify(b.fermetures)) return;
    ecritBr(x => { if (F.length) x.fermetures = F; else delete x.fermetures; }); };
  if (typeof chargeVisites === "function") { const cv0 = chargeVisites; chargeVisites = async function () { const r = await cv0.apply(this, arguments); try { accorde(); } catch (e) { console.warn(e); } return r; }; }

  /* ---------- 2 · la story (1080 × 1920) ---------- */
  const W = 1080, H = 1920;
  const urlPhoto = css => { const m = /url\((["']?)(.*?)\1\)/.exec(css || ""); if (!m || !m[2]) return ""; try { return new URL(m[2].replace(/&quot;/g, ""), document.baseURI).href; } catch (e) { return ""; } };
  const charge = src => new Promise((ok, ko) => { const i = new Image(); if (/^https?:/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  const pilule = (cx, x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
  const ajuste = (cx, t, police, taille, max) => { let s = taille; cx.font = police.replace("{s}", s); while (cx.measureText(t).width > max && s > 20) { s -= 2; cx.font = police.replace("{s}", s); } return s; };
  async function dessineStory(Q) {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d");
    cx.fillStyle = "#3a3340"; cx.fillRect(0, 0, W, H);
    const src = urlPhoto(Q.img);
    if (src) try { const im = await charge(src), k = Math.max(W / im.naturalWidth, H / im.naturalHeight), w = im.naturalWidth * k, h = im.naturalHeight * k;
      cx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); cx.getImageData(0, 0, 1, 1); }   /* getImageData : si la photo « salit » l'image, on repart sans elle */
    catch (e) { cx.fillStyle = "#3a3340"; cx.fillRect(0, 0, W, H); const g = cx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#C9B6C3"); g.addColorStop(1, "#1C2B4B"); cx.fillStyle = g; cx.fillRect(0, 0, W, H); }
    const v = cx.createLinearGradient(0, 0, 0, H); v.addColorStop(0, "rgba(0,0,0,.08)"); v.addColorStop(1, "rgba(0,0,0,.58)"); cx.fillStyle = v; cx.fillRect(0, 0, W, H);
    try { await Promise.all(["700 60px LoginailTitre", "400 40px Jost", "500 40px Jost"].map(f => document.fonts.load(f, Q.nom + Q.t + Q.d + Q.r + Q.adr))); } catch (e) {}
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = "#fff"; cx.shadowColor = "rgba(0,0,0,.35)"; cx.shadowBlur = 24;
    const mil = 930;
    if ("letterSpacing" in cx) cx.letterSpacing = "6px";
    ajuste(cx, Q.nom.toUpperCase(), "500 {s}px Jost, sans-serif", 34, W - 200); cx.globalAlpha = .92; cx.fillText(Q.nom.toUpperCase(), W / 2, mil - 230); cx.globalAlpha = 1;
    if ("letterSpacing" in cx) cx.letterSpacing = "0px";
    ajuste(cx, Q.t, "700 {s}px LoginailTitre, 'General Sans', Jost, sans-serif", 170, W - 140); cx.fillText(Q.t, W / 2, mil - 70);
    ajuste(cx, Q.d, "400 {s}px Jost, sans-serif", 60, W - 160); cx.fillText(Q.d, W / 2, mil + 70);
    cx.shadowBlur = 0; cx.font = "500 40px Jost, sans-serif"; const pw = Math.min(W - 160, cx.measureText(Q.r).width + 100), ph = 96;
    cx.fillStyle = "rgba(255,255,255,.94)"; pilule(cx, (W - pw) / 2, mil + 170, pw, ph, ph / 2); cx.fill();
    cx.fillStyle = "#1C2B4B"; ajuste(cx, Q.r, "500 {s}px Jost, sans-serif", 40, pw - 60); cx.fillText(Q.r, W / 2, mil + 170 + ph / 2 + 2);
    if (Q.adr) { cx.fillStyle = "#fff"; cx.shadowBlur = 18; cx.globalAlpha = .92; ajuste(cx, Q.adr, "400 {s}px Jost, sans-serif", 36, W - 200); cx.fillText(Q.adr, W / 2, H - 380); cx.globalAlpha = 1; }
    return new Promise(ok => c.toBlob(ok, "image/png"));
  }
  const MEDIA = () => { try { return Capacitor.isNativePlatform() && Capacitor.Plugins.Media && Capacitor.Plugins.Media.savePhoto ? Capacitor.Plugins.Media : null; } catch (e) { return null; } };
  const enDataUrl = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(blob); });
  const enregistre = (blob, nom) => { const M = MEDIA(); if (!M) return Promise.resolve(partageFichier(blob, nom + ".png", "Image enregistrée ✓"));
    return enDataUrl(blob).then(u => M.savePhoto({ path: u, fileName: nom })).then(() => dit("Image enregistrée dans tes photos ✓"))
      .catch(err => { const m = String((err && err.message) || err || ""); if (/denied|refus|permission|authori/i.test(m)) dit("Autorise Loginail dans Réglages › Loginail › Photos"); else partageFichier(blob, nom + ".png", "Image enregistrée ✓"); }); };

  /* ---------- 3 · la fenêtre « Prévenir tes clientes ? » ---------- */
  let P = null;
  const textes = () => { const L = P.L, Hr = horaires(), dem = P.moment === "ma" ? "le matin" : P.moment === "ap" ? "l’après-midi" : "", q = quand(L), rep = reprise(L, Hr);
    return { site: texteSite(L, P.moment, Hr), q, dem,
      story: { nom: P.nom, adr: P.adr, img: P.img, t: dem ? `Fermé ${dem}` : "Fermé", d: q.replace(/^./, c => c.toUpperCase()), r: dem ? "Réservez sur mon site" : `Réouverture le ${j(rep)}` },
      copie: texteSite(L, P.moment, Hr) + (P.adr ? ` Réservez sur ${P.adr}` : "") }; };
  const feuille = () => { const T = textes(), img = P.img ? esc(`background-image:${P.img}`) : "";
    ouvre(`<h3 class="fp-t">Prévenir tes clientes&nbsp;?</h3><div class="sous fp-s">Ton salon ${P.L[0] <= auj() ? "est" : "sera"} fermé ${esc(T.q)}${T.dem ? ", " + T.dem : ""}. <span style="white-space:nowrap">Dis-le</span> à tes clientes, c’est gratuit.</div>
      <div class="fp-bloc"><div class="fp-l"><div><b>Un message sur mon site</b><small>Il s’enlève tout seul après</small></div><button type="button" class="sw${P.site ? " on" : ""}" role="switch" aria-checked="${P.site}" data-fp="site" aria-label="Un message sur mon site"></button></div>
        <div class="fp-site${P.site ? "" : " off"}" style="${img}"><div class="fp-band">${esc(T.site)}</div><div class="fp-nom">${esc(P.nom)}</div></div></div>
      <div class="fp-bloc"><div class="fp-l"><div><b>Une image pour ma story</b><small>Instagram, WhatsApp, Facebook</small></div><button type="button" class="sw${P.story ? " on" : ""}" role="switch" aria-checked="${P.story}" data-fp="story" aria-label="Une image pour ma story"></button></div>
        ${P.story ? `<div class="fp-story-z"><div class="fp-story" style="${img}"><div class="fp-voile"></div><div class="fp-st"><small>${esc(P.nom)}</small><b>${esc(T.story.t)}</b><span>${esc(T.story.d)}</span><i>${esc(T.story.r)}</i><em>${esc(P.adr)}</em></div></div>
        <div class="fp-btns"><button type="button" class="btn clair" data-fp="enr">Dans mes photos</button><button type="button" class="btn clair" data-fp="copie">Copier le texte</button></div></div>` : ""}</div>
      <button class="btn fp-ok" data-fp="ok">${P.site || P.story ? "C’est bon" : "Ne prévenir personne"}</button>`);
    /* l'image se prépare tout de suite : au toucher, le partage part sans attendre (Safari l'exige) */
    if (P.story && !P.blob) { const p = P; p.prep = p.prep || dessineStory(T.story).then(b => { p.blob = b; return b; }).catch(e => { console.warn("story", e); return null; }); }
  };
  document.addEventListener("loginail-ferme", e => {
    if (e.detail && e.detail.refait) return;   /* 24/12 : « Refermer » (rouvert.js) remet juste comme avant : rien à prévenir */
    /* on ferme depuis le Planning, Mon site n'est pas à l'écran : on lit sa photo et son nom dans l'écran Mon site (sans l'afficher) */
    let src = document.querySelector(".v-apercu");
    if (!src) { try { const t = document.createElement("div"); t.innerHTML = VUES.si(); src = t.querySelector(".v-apercu"); } catch (x) {} }
    const ap = src && src.querySelector(".v-img"), m = ap && /url\([^)]*\)/.exec(ap.getAttribute("style") || ""), bg = m ? m[0] : "";
    const nom = (src && src.querySelector(".v-nomsite") || {}).textContent || "Mon salon", adr = ((src && src.querySelector(".v-bas") || {}).textContent || "").trim();
    const L = (e.detail.jours || []).map(d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }).sort((a, b) => a - b); if (!L.length) return;
    P = { L, moment: e.detail.moment, img: bg && bg !== "none" ? bg : "", nom: nom.trim(), adr: S.site && S.site.slug ? "loginail.fr/" + S.site.slug : (adr.match(/loginail\.fr\/[a-z0-9-]+/) || [""])[0], site: true, story: true };
    /* 20/12 (Marie : « à chaque fois, ça s'ouvre en grand… c'est chiant » ; choix « A : le bandeau ») : la grande fenêtre ne s'ouvre plus
       toute seule ; un bandeau en bas « Mercredi 23 fermé ✓ » + « Prévenir » reste 10 s ; « Prévenir » ouvre la fenêtre d'avant.
       Maquette : http://192.168.1.13:8792/prevenir-2012/index.html (téléphone A). */
    setTimeout(() => { if (!P) return; const z = E.querySelector(".toast"); if (z) z.classList.remove("on"); bandeau(P); }, 450);   /* le petit « 6 jours fermés ✓ » s'efface : le bandeau le redit */
  });
  let BD = null;
  const JS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const finBandeau = vite => { const b = BD; if (!b) return; BD = null; clearTimeout(b.t); b.cache.forEach(x => x.classList.remove("fp-cache"));
    b.el.classList.remove("on"); setTimeout(() => b.el.remove(), vite ? 0 : 300); };
  function bandeau(p) {
    const L = p.L, dem = p.moment === "ma" ? " le matin" : p.moment === "ap" ? " l’après-midi" : "";
    const quoi = L.length === 1 ? `${JS[L[0].getDay()].replace(/^./, c => c.toUpperCase())} ${n1(L[0])} fermé${dem}` : `${L.length} jours fermés`;
    montre({ titre: quoi + " ✓", sous: "Tes clientes ne sont pas encore prévenues", bouton: "Prévenir", ms: 10000, fait: () => { finBandeau(true); if (P) feuille(); } });
  }
  /* 24/12 : le même bandeau pour « Fermé · Prévenir » et « Créneau réouvert · Refermer » (rouvert.js). fait() qui répond false = raté : le bandeau reste, elle peut réessayer. */
  function montre({ titre, sous, bouton, fait, ms }) {
    finBandeau(true);
    const el = document.createElement("div"); el.className = "fp-band"; el.setAttribute("role", "status");
    el.innerHTML = `<div><b>${esc(titre)}</b><small>${esc(sous)}</small></div><button type="button">${esc(bouton)}</button>`;
    const bt = el.lastChild;
    bt.addEventListener("click", async e => { e.stopPropagation(); e.preventDefault(); if (bt.disabled) return; bt.disabled = true;
      const moi = BD; if (moi) clearTimeout(moi.t);
      const r = await fait(); if (!moi || BD !== moi) return;
      if (r === false) { bt.disabled = false; moi.t = setTimeout(() => finBandeau(), ms); } else finBandeau(); });
    /* les ronds flottants du bas (+, calendrier, retour) s'effacent le temps du bandeau */
    const H = E.getBoundingClientRect().bottom;
    const cache = [...E.querySelectorAll("button")].filter(x => { if (x.closest(".feuille")) return false; const r = x.getBoundingClientRect(), q = getComputedStyle(x).position; return r.width && r.top > H - 260 && r.bottom < H - 70 && (q === "fixed" || q === "absolute"); });
    cache.forEach(x => x.classList.add("fp-cache"));
    E.appendChild(el); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
    BD = { el, cache, t: setTimeout(() => finBandeau(), ms) };
  }
  window.__bandeau = { montre, fin: finBandeau };
  document.addEventListener("click", async e => { const a = e.target.closest && e.target.closest("[data-fp]"); if (!a || !P) return; e.stopPropagation(); const k = a.dataset.fp;
    if (k === "site" || k === "story") { P[k] = !P[k]; feuille(); return; }
    if (k === "enr") { const p = P, nomF = "fermeture-" + iso(p.L[0]);
      if (p.blob) return enregistre(p.blob, nomF);
      a.disabled = true; a.textContent = "Un instant…"; const b = await (p.prep || dessineStory(textes().story)); a.disabled = false; a.textContent = "Dans mes photos";
      return b ? enregistre(b, nomF) : dit("Oups, l’image n’a pas pu se faire. Réessaie."); }
    if (k === "copie") { const t = textes().copie;
      try { await navigator.clipboard.writeText(t); dit("Texte copié ✓"); } catch (x) { const z = document.createElement("textarea"); z.value = t; document.body.appendChild(z); z.select(); try { document.execCommand("copy"); dit("Texte copié ✓"); } catch (y) { dit("Copie impossible"); } z.remove(); }
      return; }
    if (k === "ok") { const s = P.site, st = P.story, L = P.L, m = P.moment; P = null;
      if (s) { try { range(L, m); } catch (x) { console.error(x); } }
      ferme(); dit(s ? "Le message est sur ton site ✓" : st ? "C’est noté ✓" : "D’accord"); }
  }, true);
  window.__fermeTexte = texteSite;   /* pour les essais */
  const st = document.createElement("style");
  st.textContent = `
#E .fp-band{position:absolute;left:14px;right:14px;bottom:90px;z-index:95;display:flex;align-items:center;gap:10px;padding:10px 10px 10px 16px;border-radius:18px;background:var(--n9-nuit,#1C2B4B);color:#fff;box-shadow:0 10px 30px -8px rgba(28,43,75,.45);transform:translateY(16px);opacity:0;transition:transform .32s cubic-bezier(.2,.9,.25,1),opacity .2s ease}
#E .fp-band.on{transform:none;opacity:1}
#E .fp-band div{flex:1;min-width:0}
#E .fp-band b{display:block;font:500 15px/1.2 Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .fp-band small{display:block;font:400 12.5px/1.3 Jost,sans-serif;opacity:.75;margin-top:2px}
#E .fp-band button{flex:none;border:0;border-radius:99px;background:#fff;color:var(--n9-nuit,#1C2B4B);font:500 14px Jost,sans-serif;padding:10px 14px;min-height:44px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease}
#E .fp-band button:active{transform:scale(.95)}
#E .fp-band button:disabled{opacity:.6}
#E .fp-cache{opacity:0!important;pointer-events:none!important;transition:opacity .2s ease}
@media (prefers-reduced-motion:reduce){#E .fp-band{transform:none;transition:opacity .2s ease}#E .fp-band button:active{transform:none}}
html body #E .feuille .fc>h3.fp-t{font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.04em!important;text-transform:uppercase!important;text-align:center!important;margin:6px 40px 0!important;padding:0!important;color:var(--n9-nuit,#1C2B4B)!important;text-wrap:balance}
#E .feuille h3.fp-t{text-align:center;font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.04em;text-transform:uppercase;color:var(--n9-nuit,#1C2B4B);margin:4px 30px 0}
#E .feuille .fp-s{text-align:center;font:400 13.5px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin:6px 8px 16px}
#E .feuille .fp-bloc{background:#fff;border-radius:18px;padding:12px 14px 14px;margin:0 0 12px}
#E .feuille .fp-l{display:flex;align-items:center;justify-content:space-between;gap:12px}
#E .feuille .fp-l b{display:block;font:500 15px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .feuille .fp-l small{display:block;font:400 12.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin-top:2px}
#E .feuille .fp-l .sw{flex:none}
#E .feuille .fp-site{position:relative;margin-top:12px;height:120px;border-radius:12px;overflow:hidden;background:#d9cfd3 center/cover;transition:opacity .2s ease-out}
#E .feuille .fp-site.off{opacity:.35}
#E .feuille .fp-band{position:absolute;left:0;right:0;top:0;background:var(--n9-nuit,#1C2B4B);color:#fff;font:400 12.5px/1.35 Jost,sans-serif;text-align:center;padding:8px 12px;text-wrap:balance}
#E .feuille .fp-nom{position:absolute;left:12px;bottom:10px;color:#fff;font:700 17px/1.1 "General Sans",Jost,sans-serif;text-shadow:0 1px 8px rgba(0,0,0,.4)}
#E .feuille .fp-story-z{margin-top:12px;display:flex;flex-direction:column;align-items:center;gap:10px}
#E .feuille .fp-story{position:relative;width:168px;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#d9cfd3 center/cover;box-shadow:0 6px 20px rgba(28,43,75,.18)}
#E .feuille .fp-voile{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55))}
#E .feuille .fp-st{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding:12px;gap:4px;text-shadow:0 1px 8px rgba(0,0,0,.35)}
#E .feuille .fp-st small{font:500 10px/1.2 Jost,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.9}
#E .feuille .fp-st b{font:700 26px/1 "General Sans",Jost,sans-serif;margin:6px 0 2px}
#E .feuille .fp-st span{font:400 13px/1.25 Jost,sans-serif}
#E .feuille .fp-st i{font:500 11px/1.2 Jost,sans-serif;font-style:normal;margin-top:10px;background:rgba(255,255,255,.92);color:var(--n9-nuit,#1C2B4B);border-radius:12px;padding:6px 10px;text-shadow:none;white-space:nowrap}
#E .feuille .fp-st em{font:400 9.5px/1.2 Jost,sans-serif;font-style:normal;opacity:.9;position:absolute;bottom:10px;left:0;right:0}
#E .feuille .fp-btns{display:flex;gap:8px;width:100%}
#E .feuille .fp-btns .btn{flex:1;margin:0!important;height:44px;min-height:0;font-size:14px;padding:0 8px}
#E .feuille .fp-btns .btn:disabled{opacity:.6}
#E .feuille .fp-ok{width:100%;margin-top:4px}
@media (prefers-reduced-motion:reduce){#E .feuille .fp-site{transition:none}}`;
  document.head.appendChild(st);
})();
