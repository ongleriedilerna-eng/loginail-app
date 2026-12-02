/* Loginail · D195 (02/12 soir, Marie : 2 vidéos, Snapchat et iara → « La 1 (Snapchat) ») : dans « Mon site », TIRER VERS LE BAS = PERSONNALISER.
   Maquette qui fait foi : site/idees/glisser-0212/v1.html (+ commun.js). Réglé avec les compétences apple-design et gestures.
   · Derrière le panneau de Mon site : son VRAI site (son brouillon), un peu zoomé, avec la bulle « Tire vers le bas pour changer ton site » ;
     à la 1re ouverture, le panneau descend un peu puis remonte (on montre le geste).
   · Elle tire le panneau (seulement s'il est tout en haut) ou son site vers le bas : ça suit le doigt 1:1, élastique vers le haut ;
     au lâcher, on projette la vitesse (Apple) : au-delà de 25 % de la course → son site se pose en carte entière (coins arrondis, ombre),
     la barre du bas s'en va ; ressort sans rebond (réponse 0,42 s), un léger rebond seulement après un geste rapide.
   · Ouvert : « × » (tout revient) et « Enregistrer » (gardé + « Ton site est à jour ✓ ») ; 5 ronds (En-tête, Fond, Couleurs, Écriture, Charms)
     qui montrent ce qu'elle a ; un tiroir « Choisis ton … » en grille de 3 avec les VRAIS choix de Personnaliser ; un toucher = son site change en direct.
   · « Personnaliser mon site » ouvre le même mode ; « Tous les réglages › » (dans le tiroir) ouvre l'ancien Personnaliser, pour le détail.
   Le site affiché et les choix viennent de loginail.fr (loginail-creer/glisser.html → personnaliser.html?glisser, perso/glisser.js) : le moteur de
   Personnaliser y pose chaque choix ; l'appli ne fait que le geste, la carte, les ronds et le tiroir. */
(function () {
  if (typeof E === "undefined" || !E || /[?&]demo/.test(location.search)) return;
  const LOCAL = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITE = LOCAL ? "../" : "https://loginail.fr/", SITEO = LOCAL ? location.origin : "https://loginail.fr";
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const CARTE_H = 580;   /* la hauteur du site montrée dans la carte (en px du site, 390 de large) */

  const CSS = `
#gl-scene{position:absolute;inset:0;z-index:0;overflow:hidden;background:#EDE6E1;display:none;touch-action:none}
#E.gl-si #gl-scene{display:block}
#gl-scene .gl-carte{position:absolute;left:0;top:0;width:390px;height:${CARTE_H}px;transform-origin:0 0;overflow:hidden;background:#F6F3EF center/cover;will-change:transform}
#gl-scene iframe{position:absolute;left:0;top:0;width:390px;height:844px;border:0;pointer-events:none;opacity:0;transition:opacity .35s ease}
#gl-scene.gl-vu iframe{opacity:1}
#E.gl-si>.vue.gl-vue{top:var(--gl-h,277px)!important;border-radius:28px 28px 0 0;padding-top:24px!important;overscroll-behavior-y:none;box-shadow:0 -10px 30px -18px rgba(0,0,0,.35);will-change:transform}
#E.gl-si>.gi-bande{display:none!important}
/* pendant le geste, le panneau EST le doigt : aucune transition de l'appli ne doit le retarder */
#E.gl-tire>.vue.gl-vue,#E.gl-tire>nav.ong{transition:none!important}
#gl-poignee{position:absolute;left:50%;top:calc(var(--gl-h,277px) + 9px);width:40px;height:5px;margin-left:-20px;border-radius:3px;background:rgba(30,28,27,.16);z-index:2;pointer-events:none;display:none}
#E.gl-si #gl-poignee{display:block}
#gl-bulle{position:absolute;left:50%;top:calc(var(--gl-h,277px) - 54px);transform:translateX(-50%);display:none;align-items:center;gap:7px;white-space:nowrap;padding:8px 14px;border-radius:20px;
  background:rgba(30,28,27,.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#fff;font-size:13px;z-index:1;pointer-events:none}
#E.gl-si #gl-bulle{display:flex}
#gl-bulle svg{animation:glFl 1.6s ease-in-out infinite}
@keyframes glFl{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}
#E.gl-ouvert #gl-scene{z-index:72}
#E.gl-ouvert .vf-bas{opacity:0!important}
#E.gl-ouvert>nav.ong{opacity:0!important;translate:0 120px!important;pointer-events:none!important}
.gl-barre{position:absolute;left:0;right:0;top:calc(10px + env(safe-area-inset-top));display:flex;justify-content:space-between;padding:0 14px;z-index:76;pointer-events:none;opacity:0;transition:opacity .2s}
#E.gl-ouvert .gl-barre{opacity:1}
.gl-barre button{pointer-events:none;height:40px;border:0;border-radius:22px;background:rgba(255,255,255,.75);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);
  font:500 14.5px Jost,system-ui,sans-serif;color:#1E1C1B;box-shadow:0 4px 14px -8px rgba(0,0,0,.4);transition:transform .1s ease-out;cursor:pointer}
#E.gl-ouvert .gl-barre button{pointer-events:auto}
.gl-barre button:active{transform:scale(.94)}
.gl-barre .gl-x{width:40px;padding:0;font-size:22px;line-height:40px}
.gl-barre .gl-ok{padding:0 18px;background:#1E1C1B;color:#fff}
.gl-ronds{position:absolute;left:0;right:0;display:flex;justify-content:space-around;padding:0 6px;z-index:75;pointer-events:none}
.gl-rond{display:flex;flex-direction:column;align-items:center;gap:5px;width:64px;border:0;background:none;padding:0;opacity:0;transform:translateY(16px) scale(.6);pointer-events:none;cursor:pointer;font:inherit}
#E.gl-ouvert .gl-rond{pointer-events:auto}
.gl-rond .r{width:54px;height:54px;border-radius:50%;background:#fff center/cover;box-shadow:0 0 0 2.5px rgba(255,255,255,.95),0 6px 16px -6px rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;overflow:hidden;transition:box-shadow .2s,transform .12s ease-out}
.gl-rond:active .r{transform:scale(.92)}
.gl-rond.on .r{box-shadow:0 0 0 2.5px #fff,0 0 0 5px #B5475E,0 6px 16px -6px rgba(0,0,0,.45)}
.gl-rond .r svg{width:62%;height:auto;max-height:80%}
.gl-rond .r img{width:78%;height:78%;object-fit:contain}
.gl-rond small{font-size:11.5px;font-weight:500;color:#1E1C1B;background:rgba(255,255,255,.8);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:2px 8px;border-radius:10px;white-space:nowrap}
.gl-tiroir{position:absolute;left:0;right:0;bottom:0;background:#FBF8F5;border-radius:24px 24px 0 0;z-index:74;transform:translateY(105%);box-shadow:0 -10px 30px -16px rgba(0,0,0,.3);
  padding:0 0 env(safe-area-inset-bottom);display:flex;flex-direction:column}
.gl-tiroir .gl-pg{width:40px;height:5px;border-radius:3px;background:#D9D0CA;margin:8px auto 8px;flex:none}
.gl-tiroir .gl-th{display:flex;align-items:baseline;justify-content:space-between;padding:0 16px 10px;flex:none}
.gl-tiroir h3{margin:0;font:600 20px/1.1 'Literata Fin','Literata Italique',Georgia,serif}
.gl-tiroir .gl-plus{border:0;background:none;padding:6px 0 6px 10px;font:500 13px Jost,system-ui,sans-serif;color:#B5475E;cursor:pointer}
.gl-grille{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:0 14px 14px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;flex:1;min-height:0;align-content:start}
.gl-tuile{position:relative;border:0;padding:0;border-radius:16px;background:#F6EFEC;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06);
  transition:transform .1s ease-out;cursor:pointer;font:inherit;color:#1E1C1B}
.gl-tuile:active{transform:scale(.95)}
.gl-tuile.on{box-shadow:inset 0 0 0 3px #B5475E}
.gl-tuile.on::after{content:"✓";position:absolute;top:7px;right:7px;width:22px;height:22px;border-radius:50%;background:#B5475E;color:#fff;font-size:13px;line-height:22px;text-align:center}
.gl-tuile em{position:relative;font-style:normal;font-size:11.5px;background:rgba(255,255,255,.88);border-radius:9px;padding:2px 8px;margin:0 4px 7px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100% - 8px)}
.gl-tuile .gl-f{position:absolute;inset:0;background-color:#eee}
.gl-tuile .gl-sv{position:absolute;inset:8px 8px 30px;display:flex;align-items:center;justify-content:center}
.gl-tuile .gl-sv svg{height:100%;width:auto;max-width:100%;overflow:visible;filter:drop-shadow(0 3px 5px rgba(0,0,0,.18))}
.gl-rond .r.gl-re{background:#F6EFEC}.gl-rond .r.gl-re svg{width:auto;height:78%;max-height:78%;overflow:visible}
.gl-rond .r .gl-ch0{width:70%;height:70%;object-fit:contain;filter:grayscale(1);opacity:.35}
.gl-tuile .gl-aa{position:absolute;inset:0 0 24px;display:flex;align-items:center;justify-content:center;font-size:32px;line-height:1;color:#2B2220}
.gl-tuile .gl-chs{position:absolute;inset:8px 6px 28px;display:flex;align-items:center;justify-content:center}
.gl-tuile .gl-chs img{width:38%;margin:0 -4%;object-fit:contain;filter:drop-shadow(0 3px 4px rgba(0,0,0,.15))}
.gl-tuile .gl-rien{font-size:13px;color:#857b72;position:absolute;inset:0 0 24px;display:flex;align-items:center;justify-content:center}
.gl-tuile.gl-assort .gl-f{background:conic-gradient(from 200deg,#F2B8A6,#D9C6EE,#C9D9C4,#F7E08A,#F2B8A6)}
.gl-attente{grid-column:1/-1;text-align:center;color:#857b72;font-size:14px;padding:26px 0}
@media (max-width:340px){.gl-rond{width:56px}.gl-rond .r{width:50px;height:50px}.gl-rond small{font-size:10.5px;padding:2px 6px}}
@media (prefers-reduced-motion:reduce){#gl-bulle svg{animation:none}.gl-rond{transform:none!important;transition:opacity .2s!important}.gl-tiroir{transition:opacity .2s!important}}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="glisser-site">${CSS}</style>`);

  /* ---- le décor (posé une fois dans #E, il vit en dehors de la page Mon site, qui est souvent redessinée) ---- */
  const RONDS = [["entete", "En-tête"], ["fond", "Fond"], ["couleur", "Couleurs"], ["ecriture", "Écriture"], ["charms", "Charms"]];
  const TITRES = { entete: "Choisis ton en-tête", fond: "Choisis ton fond", couleur: "Choisis ta couleur", ecriture: "Choisis ton écriture", charms: "Choisis tes charms" };
  const scene = document.createElement("div"); scene.id = "gl-scene"; scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = '<div class="gl-carte"></div>';
  const carte = scene.firstChild;
  const bulle = document.createElement("div"); bulle.id = "gl-bulle"; bulle.setAttribute("aria-hidden", "true");
  bulle.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1.5v10M2.5 7.5 7 12l4.5-4.5"/></svg>Tire vers le bas pour changer ton site';
  const poignee = document.createElement("div"); poignee.id = "gl-poignee";
  const barre = document.createElement("div"); barre.className = "gl-barre";
  barre.innerHTML = '<button type="button" class="gl-x" aria-label="Annuler">×</button><button type="button" class="gl-ok">Enregistrer</button>';
  const ronds = document.createElement("div"); ronds.className = "gl-ronds";
  ronds.innerHTML = RONDS.map(([k, n]) => `<button type="button" class="gl-rond" data-k="${k}"><span class="r"></span><small>${n}</small></button>`).join("");
  const tiroir = document.createElement("div"); tiroir.className = "gl-tiroir";
  tiroir.innerHTML = '<div class="gl-pg"></div><div class="gl-th"><h3></h3><button type="button" class="gl-plus">Tous les réglages ›</button></div><div class="gl-grille"></div>';
  const grille = tiroir.querySelector(".gl-grille");
  const pose = () => { if (scene.isConnected) return; E.prepend(scene); E.append(bulle, poignee, tiroir, ronds, barre); };

  /* ---- son site, derrière (loginail.fr, le moteur de Personnaliser) ---- */
  let fr = null, L = null, ET = {}, pret = false, brVu = "", vuGeste = false;
  const brouillonTxt = () => { try { return localStorage.getItem("loginail-brouillon") || ""; } catch (e) { return ""; } };
  const photo = () => { try { const b = brouillon() || {}, p = (b.photos || [])[b.principale || 0]; return p && p.url ? String(p.url) : ""; } catch (e) { return ""; } };
  function charge() {
    pret = false; L = null; scene.classList.remove("gl-vu");
    if (fr) fr.remove();
    const ph = photo(); carte.style.backgroundImage = ph ? `url("${ph.replace(/"/g, "%22")}")` : "";
    fr = document.createElement("iframe"); fr.title = "Mon site"; fr.tabIndex = -1; carte.appendChild(fr);
    brVu = brouillonTxt(); fr.src = `${SITE}loginail-creer/glisser.html?t=${Date.now()}`;
  }
  const envoie = o => { try { fr && fr.contentWindow && fr.contentWindow.postMessage(o, SITEO); } catch (e) {} };
  /* seulement le look : le reste de son site (prestations, photos…) peut avoir changé dans l'appli depuis que le cadre l'a lu */
  const LOOK = ["entete", "police", "fond", "couleur", "vif", "nomc", "blocs", "libre", "stickers", "charms", "forme", "formeD", "effets", "cadrage", "style", "epure", "coffin", "arrondi", "mode", "paillettes"];
  let apres = null;
  addEventListener("message", m => {
    if (m.origin !== SITEO || !fr || m.source !== fr.contentWindow || !m.data || typeof m.data !== "object") return;
    const d = m.data;
    if (d.loginail === "pret" && d.glisser) envoie({ loginail: "brouillon", br: brouillon() || {} });
    else if (d.loginail === "g-listes" && d.listes) {
      L = d.listes; ET = d.etat || {}; pret = true; scene.classList.add("gl-vu");
      let f = document.getElementById("gl-fontes"); if (!f) { f = document.createElement("style"); f.id = "gl-fontes"; document.head.appendChild(f); } f.textContent = L.fontes || "";
      majRonds(); if (ouvert) choisit(cat); montreGeste(); }
    else if (d.loginail === "g-etat" && d.etat) { ET = d.etat; majRonds(); marque(); }
    else if (d.loginail === "g-enregistre") {
      const fin = apres; apres = null;
      if (!d.br) { try { dit("Pas enregistré, réessaie"); } catch (e) {} return; }
      const b = brouillon() || {}; LOOK.forEach(k => { if (k in d.br) b[k] = d.br[k]; });
      localStorage.setItem("loginail-brouillon", JSON.stringify(b)); brVu = brouillonTxt();
      try { rendu(); } catch (e) {}
      if (fin) fin(); else try { dit("Ton site est à jour ✓"); } catch (e) {} }
  });

  /* ---- mesures ---- */
  let H = 0, W = 0, HAUT = 0, COURSE = 1, s0 = 1, HAUTO = 56, zO = .5, hT = 200, safeT = 0;
  const sonde = document.createElement("div"); sonde.style.cssText = "position:absolute;top:0;height:env(safe-area-inset-top);width:0;visibility:hidden;pointer-events:none";
  function mesure() {
    if (!sonde.isConnected) E.appendChild(sonde);
    H = E.clientHeight; W = E.clientWidth; if (!H || !W) return;
    HAUT = Math.round(Math.min(H * .40, 330)); COURSE = H - HAUT; s0 = W / 390; safeT = sonde.offsetHeight || 0;
    E.style.setProperty("--gl-h", HAUT + "px");
    hT = Math.round(H * .32); tiroir.style.height = hT + "px";
    grille.style.gridAutoRows = Math.floor((W - 28 - 18) / 3) + "px";
    ronds.style.bottom = (hT + 12) + "px";
    HAUTO = safeT + 60;
    const rondH = W < 341 ? 74 : 78, dispo = H - hT - 12 - rondH - 12 - HAUTO;
    zO = Math.max(.25, Math.min(s0 * .86, dispo / CARTE_H));
    rend(p);
  }

  /* ---- p = 0 (fermé) → 1 (son site posé en carte, en entier) : tout suit p ---- */
  let p = 0, anim = null, ouvert = false, cat = "entete";
  const vue = () => E.querySelector(':scope>.vue.on[data-p="si"]');
  function rend(x) {
    p = x; const c = Math.max(0, Math.min(1, x)), v = vue(), nav = E.querySelector(":scope>nav.ong");
    if (v) v.style.transform = x ? `translateY(${(x * COURSE).toFixed(2)}px)` : "";
    poignee.style.transform = x ? `translateY(${(x * COURSE).toFixed(2)}px)` : "";
    if (nav) { nav.style.translate = c ? `0 ${(c * 120).toFixed(1)}px` : ""; nav.style.opacity = c ? String(Math.max(0, 1 - c * 1.4)) : ""; }
    const zC = s0 * 1.10, z = zC + (zO - zC) * c, y = -18 * (1 - c) + HAUTO * c;
    carte.style.transform = `translate(${((W - 390 * z) / 2).toFixed(2)}px,${y.toFixed(2)}px) scale(${z.toFixed(4)})`;
    carte.style.borderRadius = (26 * c / z).toFixed(1) + "px";
    carte.style.boxShadow = c ? `0 ${(30 * c / z).toFixed(1)}px ${(60 * c / z).toFixed(1)}px -${(20 * c / z).toFixed(1)}px rgba(60,30,30,${(.45 * c).toFixed(2)})` : "";
    bulle.style.opacity = String(Math.max(0, 1 - c * 5));
    E.classList.toggle("gl-tire", x > 0);
  }
  /* ressort façon Apple : amortissement 1 = sans rebond, réponse en secondes ; démarre de la position et de la vitesse ACTUELLES (on peut le rattraper) */
  function ressort(o) {
    let x = o.de, v = o.vitesse || 0, der = performance.now(), id = 0, fini = false;
    const r = o.response || .42, d = o.amorti == null ? 1 : o.amorti, k = Math.pow(2 * Math.PI / r, 2), cc = 4 * Math.PI * d / r, eps = o.precision || .0008;
    const stop = () => { cancelAnimationFrame(id); fini = true; };
    if (doux.matches) { o.maj(o.vers); o.fin && o.fin(); return { stop() {} }; }
    const pas = t => { if (fini) return; const dt = Math.min(.1, Math.max(0, (t - der) / 1000)); der = t; const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n;   /* le vrai temps écoulé (même si l'écran saute des images), en petits pas */
      for (let i = 0; i < n; i++) { const a = -k * (x - o.vers) - cc * v; v += a * h; x += v * h; }
      if (Math.abs(x - o.vers) < eps && Math.abs(v) < eps * 20) { o.maj(o.vers); fini = true; o.fin && o.fin(); return; }
      o.maj(x); id = requestAnimationFrame(pas); };
    id = requestAnimationFrame(pas); return { stop };
  }
  const elastique = (d, dim, c = .55) => (d * dim * c) / (dim + c * Math.abs(d));
  const projette = (v, dec = .994) => (v / 1000) * dec / (1 - dec);
  function va(vers, v) { if (anim) anim.stop();
    anim = ressort({ de: p, vers, vitesse: (v || 0) / COURSE, response: .42, amorti: Math.abs(v || 0) > 600 ? .86 : 1, maj: rend,
      fin: () => { anim = null; if (vers === 1 && !ouvert) montreOutils(); if (vers === 0) { rend(0); E.classList.remove("gl-tire"); } } }); }

  /* ---- le geste : tirer le panneau (tout en haut) ou son site vers le bas ; suit le doigt 1:1 ---- */
  let p0 = 0;
  const peut = () => actif && !ouvert && !E.classList.contains("fe") && !E.querySelector(".ms2-grand,.pont") && (vue() ? vue().scrollTop <= 0 : false);
  function tirer(el) {
    let y0 = 0, x0 = 0, enCours = false, suivi = false, hist = [];
    const debut = (x, y) => { y0 = y; x0 = x; enCours = peut(); suivi = false; hist = [{ y, t: performance.now() }]; };
    const bouge = (x, y, ev) => { if (!enCours) return; const dy = y - y0, dx = x - x0;
      if (!suivi) { if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
        if (Math.abs(dx) > Math.abs(dy) || dy <= 0 || !peut()) { enCours = false; return; }
        suivi = true; y0 = y; if (anim) anim.stop(); p0 = p; }
      if (ev.cancelable) ev.preventDefault();
      hist.push({ y, t: performance.now() }); if (hist.length > 6) hist.shift();
      let d = p0 * COURSE + (y - y0); if (d < 0) d = -elastique(-d, H); rend(d / COURSE); };
    const fin = () => { if (!suivi) { enCours = false; return; } suivi = false; enCours = false;
      const a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b.t - a.t); let v = (b.y - a.y) / dt * 1000; if (performance.now() - b.t > 90) v = 0;
      const ou = p * COURSE + projette(v); va(ou > COURSE * .25 ? 1 : 0, v); };
    el.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY); else enCours = false; }, { passive: true });
    el.addEventListener("touchmove", e => bouge(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    el.addEventListener("touchend", fin); el.addEventListener("touchcancel", fin);
    let souris = false;
    el.addEventListener("mousedown", e => { if (e.button) return; souris = true; debut(e.clientX, e.clientY); });
    addEventListener("mousemove", e => { if (souris) bouge(e.clientX, e.clientY, e); });
    addEventListener("mouseup", () => { if (souris) { souris = false; fin(); } });
    /* un glissé de souris ne doit pas finir en « clic » sur le bouton touché au départ */
    el.addEventListener("click", e => { if (p > .02 || ouvert) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  tirer(scene);
  let vueTiree = null;

  /* ---- ouvert : la barre, les ronds, le tiroir ---- */
  function montreOutils() {
    ouvert = true; E.classList.add("gl-ouvert"); envoie({ loginail: "g-ouvre" });
    [...ronds.children].forEach((r, i) => { r.style.transition = `opacity .25s ${60 + i * 45}ms, transform .5s cubic-bezier(.2,1.25,.35,1) ${60 + i * 45}ms`; r.style.opacity = 1; r.style.transform = "none"; });
    tiroir.style.transition = "transform .45s cubic-bezier(.2,.9,.25,1) .12s"; tiroir.style.transform = "none";
    choisit(cat);
  }
  function cacheOutils(ensuite) {
    ouvert = false; E.classList.remove("gl-ouvert");
    [...ronds.children].forEach(r => { r.style.transition = "opacity .15s, transform .2s"; r.style.opacity = 0; r.style.transform = "translateY(16px) scale(.6)"; });
    tiroir.style.transition = "transform .28s cubic-bezier(.4,0,1,1)"; tiroir.style.transform = "translateY(105%)";
    setTimeout(() => { va(0, 0); ensuite && ensuite(); }, 150);
  }
  barre.querySelector(".gl-x").onclick = () => { envoie({ loginail: "g-annule" }); cacheOutils(); };
  barre.querySelector(".gl-ok").onclick = () => { if (!pret) { cacheOutils(); return; } envoie({ loginail: "g-enregistre" }); cacheOutils(); };
  /* l'ancien Personnaliser, pour le détail : on garde ce qu'elle vient de choisir, puis on l'ouvre */
  tiroir.querySelector(".gl-plus").onclick = () => {
    const ouvreAncien = () => { const v = vue(); if (!v) return; const b = document.createElement("button"); b.hidden = true; b.dataset.ms2 = "nouveau"; b.dataset.v = "perso"; b.dataset.ancien = "1"; v.appendChild(b); b.click(); b.remove(); };
    if (pret) { apres = ouvreAncien; envoie({ loginail: "g-enregistre" }); cacheOutils(); } else cacheOutils(ouvreAncien); };

  /* ce qu'elle a, dans chaque rond */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  /* 03/12 (Marie : « Oui, corrige », les cases En-tête montraient toutes la même icône de téléphone) : un VRAI petit aperçu =
     la forme de l'en-tête (le même dessin que sur son site, FORMES_PHOTO.clip, case 398 × 474) découpée dans SA photo principale */
  let nAp = 0;
  const apercu = o => { if (!o.clip) return o.svg || ""; const id = "gl-c" + (++nAp), ph = photo();
    const img = ph ? `<image href="${esc(ph)}" x="0" y="0" width="398" height="474" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`
      : `<rect width="398" height="474" fill="#D8C3BC" clip-path="url(#${id})"/>`;
    return `<svg viewBox="14 14 370 418" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><clipPath id="${id}"><path d="${esc(o.clip)}"/></clipPath></defs>${img}</svg>`; };
  const trouve = (k, v) => (L && L[k === "charms" ? "charms" : k] || []).find(o => o.k === v);
  function majRonds() {
    const r = k => ronds.querySelector(`[data-k="${k}"] .r`);
    if (!L) { RONDS.forEach(([k]) => { r(k).innerHTML = ""; r(k).style.background = "#fff"; }); }
    else {
      /* 03/12 (Marie : « Oui, corrige ») : le rond montre SON en-tête (la forme avec sa photo), pas l'icône de téléphone */
      const e = trouve("entete", ET.entete) || L.entete[0]; r("entete").innerHTML = e ? apercu(e) : ""; r("entete").classList.add("gl-re");
      const f = trouve("fond", ET.fond); r("fond").innerHTML = f ? `<i class="gl-rf" style="position:absolute;inset:0;border-radius:50%;${esc(f.css)}"></i>` : ""; r("fond").style.position = "relative";
      const c = trouve("couleur", ET.couleur); r("couleur").innerHTML = ""; r("couleur").style.background = c && c.c ? c.c : "conic-gradient(from 200deg,#F2B8A6,#D9C6EE,#C9D9C4,#F7E08A,#F2B8A6)";
      const w = trouve("ecriture", ET.ecriture); r("ecriture").innerHTML = `<span style="font-family:${esc(w ? w.fam : "Georgia")},Georgia,serif;font-size:22px;line-height:1;color:#2B2220">Aa</span>`;
      /* pas de charm : un petit charm grisé (plus le « ∅ ») */
      const ch0 = (L.charms.find(c => c.im && c.im.length) || { im: [] }).im[0];
      r("charms").innerHTML = ET.premierCharm ? `<img src="${esc(ET.premierCharm)}" alt="">` : ch0 ? `<img class="gl-ch0" src="${esc(ch0)}" alt="Aucun">` : '<span style="font-size:11px;color:#857b72">Aucun</span>';
    }
    ronds.querySelectorAll(".gl-rond").forEach(x => x.classList.toggle("on", x.dataset.k === cat));
  }
  ronds.addEventListener("click", e => { const r = e.target.closest(".gl-rond"); if (r) choisit(r.dataset.k); });

  /* le tiroir : les vrais choix, en grille de 3 */
  let vois = null;
  const tuile = (k, o) => {
    if (k === "entete") return `<div class="gl-sv">${apercu(o)}</div><em>${esc(o.n)}</em>`;
    if (k === "fond") return `<i class="gl-f" data-css="${esc(o.css)}"></i><em>${esc(o.n)}</em>`;
    if (k === "couleur") return o.c ? `<i class="gl-f" style="background:${esc(o.c)}"></i><em>${esc(o.n)}</em>` : `<i class="gl-f"></i><em>${esc(o.n)}</em>`;
    if (k === "ecriture") return `<span class="gl-aa" style="font-family:${esc(o.fam)},Georgia,serif">Aa</span><em>${esc(o.n)}</em>`;
    return o.im.length ? `<span class="gl-chs">${o.im.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join("")}</span><em>${esc(o.n)}</em>` : `<span class="gl-rien">Aucun</span><em>${esc(o.n)}</em>`;
  };
  const courant = k => k === "charms" ? (ET.charms || (ET.nbCharms ? "" : "__aucun")) : ET[k];
  function marque() { const v = courant(cat); grille.querySelectorAll(".gl-tuile").forEach(t => t.classList.toggle("on", t.dataset.v === v)); }
  function choisit(k) {
    cat = k; tiroir.querySelector("h3").textContent = TITRES[k]; majRonds();
    if (!L) { grille.innerHTML = '<div class="gl-attente">Ton site arrive…</div>'; return; }
    const liste = L[k] || [];
    grille.innerHTML = liste.map(o => `<button type="button" class="gl-tuile${k === "couleur" && !o.c ? " gl-assort" : ""}" data-v="${esc(o.k)}" aria-label="${esc(o.n)}">${tuile(k, o)}</button>`).join("");
    marque(); grille.scrollTop = 0;
    const on = grille.querySelector(".gl-tuile.on"), t0 = grille.firstElementChild;
    if (on && t0 && on.offsetTop - t0.offsetTop > grille.clientHeight - on.offsetHeight) grille.scrollTop = on.offsetTop - t0.offsetTop - 8;
    /* les vignettes des fonds ne se dessinent que quand on les voit (plus de 500 fonds) */
    if (vois) vois.disconnect();
    if (k === "fond") { vois = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { const f = x.target; f.setAttribute("style", f.dataset.css || ""); vois.unobserve(f); } }), { root: grille, rootMargin: "200px" });
      grille.querySelectorAll(".gl-f[data-css]").forEach(f => vois.observe(f)); }
  }
  grille.addEventListener("click", e => { const t = e.target.closest(".gl-tuile"); if (!t || !pret) return;
    const v = t.dataset.v; grille.querySelectorAll(".gl-tuile").forEach(x => x.classList.toggle("on", x === t));
    if (cat === "charms") { ET.charms = v; } else ET[cat] = v;
    envoie({ loginail: "g-choix", k: cat, v }); majRonds(); });

  /* ---- quand Mon site est à l'écran ---- */
  let actif = false;
  function suit() {
    const v = vue(), b = brouillon();
    const on = !!(v && S.onglet === "si" && b && b.nom && S.site);
    if (on !== actif) { actif = on; E.classList.toggle("gl-si", on);
      if (on) { pose(); mesure(); if (!fr || (brouillonTxt() !== brVu && !ouvert)) charge(); }
      else { if (ouvert) { envoie({ loginail: "g-annule" }); cacheOutils(); } if (anim) anim.stop(); rend(0); E.classList.remove("gl-tire"); } }
    if (on) { if (!v.classList.contains("gl-vue")) v.classList.add("gl-vue");
      if (p && !anim) rend(p);   /* l'appli a redessiné un morceau (barre, page) pendant que c'est ouvert : on remet tout à sa place */
      if (vueTiree !== v) { vueTiree = v; tirer(v); }
      /* elle a changé son site ailleurs dans l'appli (prestations, photos…) : on relit son site derrière, au calme */
      if (!ouvert && p === 0 && fr && pret && brouillonTxt() !== brVu) charge(); }
    E.querySelectorAll(":scope>.vue.gl-vue").forEach(x => { if (x !== v || !on) { x.classList.remove("gl-vue"); x.style.transform = ""; } });
  }
  let raf = 0;
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; suit(); }); }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", () => { if (actif) mesure(); });

  /* on montre le geste une fois : le panneau descend un peu puis remonte */
  function montreGeste() {
    if (vuGeste || doux.matches || !actif || ouvert || p !== 0) return;
    let deja = false; try { deja = sessionStorage.getItem("gl-geste") === "1"; } catch (e) {}
    if (deja) { vuGeste = true; return; }
    vuGeste = true; try { sessionStorage.setItem("gl-geste", "1"); } catch (e) {}
    setTimeout(() => { if (!actif || ouvert || p !== 0 || (vue() && vue().scrollTop > 0)) return;
      anim = ressort({ de: 0, vers: .13, response: .45, maj: rend, fin: () => setTimeout(() => { if (!ouvert && Math.abs(p - .13) < .01) va(0, 0); }, 260) }); }, 700);
  }

  /* « Personnaliser mon site » ouvre le même mode (monsite.js appelle GLISSER.ouvre) */
  window.GLISSER = { ouvre() { if (!actif) return false; if (!ouvert) va(1, 0); return true; }, get ouvert() { return ouvert; }, get pret() { return pret; } };
  suit();
})();
