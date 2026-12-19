/* Loginail · D195 (02/12 soir, Marie : 2 vidéos, Snapchat et iara → « La 1 (Snapchat) ») : dans « Mon site », TIRER VERS LE BAS = PERSONNALISER.
   Maquette qui fait foi : site/idees/glisser-0212/v1.html (+ commun.js). Réglé avec les compétences apple-design et gestures.
   · Derrière le panneau de Mon site : son VRAI site (son brouillon), un peu zoomé, avec la bulle « Tire vers le bas pour changer ton site » ;
     à la 1re ouverture, le panneau descend un peu puis remonte (on montre le geste).
   · 03/12 (Marie) : le panneau a 3 places, il suit le doigt (ressort, vitesse projetée, élastique aux bouts) :
     en haut (il cache presque tout son site, une bande d'environ 90 px reste) · au milieu · tout en bas = personnaliser.
     On ne le tire que quand sa liste est tout en haut ; sinon la liste défile normalement.
   · Ouvert : « × » (tout revient) et « Enregistrer » (gardé + « Ton site est à jour ✓ ») ; en dessous, le VRAI studio Personnaliser de l'appli
     (ses 5 ronds et son panneau, rangés exactement pareil), avec son tiroir à 3 places. Tout ça vit sur loginail.fr
     (loginail-creer/glisser.html → personnaliser.html?glisser&studio, perso/glisser.js) : l'appli ne fait que le panneau, la barre du haut et le geste.
   · 03/12 (Marie) : plus de gros bouton « Personnaliser mon site » (le geste le remplace) ; « Tous les réglages › » reste dans le tiroir. */
(function () {
  if (typeof E === "undefined" || !E || /[?&]demo/.test(location.search)) return;
  const LOCAL = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITE = LOCAL ? "../" : "https://loginail.fr/", SITEO = LOCAL ? location.origin : "https://loginail.fr";
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const CARTE_H = 580;   /* la hauteur du site montrée dans la carte (en px du site, 390 de large) — la même que loginail.fr */

  const CSS = `
#gl-scene{position:absolute;inset:0;z-index:0;overflow:hidden;background:#EDE6E1;display:none;touch-action:none}
#E.gl-si #gl-scene{display:block}
/* en attendant son site : sa photo, à la place de la carte */
#gl-scene .gl-carte{position:absolute;left:0;top:0;width:390px;height:${CARTE_H}px;transform-origin:0 0;overflow:hidden;background:#F6F3EF center/cover;will-change:transform;transition:opacity .35s ease}
#gl-scene.gl-vu .gl-carte{opacity:0}
#gl-scene iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none;opacity:0;transition:opacity .35s ease;background:transparent}
#gl-scene.gl-vu iframe{opacity:1}
#E.gl-ouvert #gl-scene iframe{pointer-events:auto}
#E.gl-si>.vue.gl-vue{top:var(--gl-h,277px)!important;border-radius:28px 28px 0 0;padding-top:24px!important;overscroll-behavior-y:none;box-shadow:0 -10px 30px -18px rgba(0,0,0,.35);will-change:transform}
/* en haut : le panneau est posé plus haut (vraie place : sa liste défile jusqu'en bas) ; pendant le geste, il est plus long par le bas (rien ne se découvre) */
#E.gl-si.gl-haut>.vue.gl-vue{top:var(--gl-top,90px)!important}
#E.gl-si.gl-tire>.vue.gl-vue{bottom:calc(var(--gl-top,90px) - var(--gl-h,277px))!important}
#E.gl-si>.gi-bande,#E.gl-si>.gi-vol{display:none!important}
#E.gl-si .psi-gros{display:none!important}
/* pendant le geste, le panneau EST le doigt : aucune transition de l'appli ne doit le retarder */
#E.gl-tire>.vue.gl-vue,#E.gl-tire>nav.ong,#E.gl-net>.vue.gl-vue{transition:none!important}
#gl-poignee{position:absolute;left:50%;top:calc(var(--gl-h,277px) + 9px);width:40px;height:5px;margin-left:-20px;border-radius:3px;background:rgba(30,28,27,.16);z-index:2;pointer-events:none;display:none}
#E.gl-si #gl-poignee{display:block}
#E.gl-si.gl-haut #gl-poignee{top:calc(var(--gl-top,90px) + 9px)}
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
#E.gl-ouvert.gl-plein .gl-barre{opacity:0}
.gl-barre button{pointer-events:none;height:40px;border:0;border-radius:22px;background:rgba(255,255,255,.75);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);
  font:500 14.5px Jost,system-ui,sans-serif;color:var(--v-fonce,#1E1C1B);box-shadow:0 4px 14px -8px rgba(0,0,0,.4);transition:transform .1s ease-out;cursor:pointer}
#E.gl-ouvert:not(.gl-plein) .gl-barre button{pointer-events:auto}
.gl-barre button:active{transform:scale(.94)}
.gl-barre .gl-x{width:40px;padding:0;font-size:22px;line-height:40px}
.gl-barre .gl-ok{padding:0 18px;background:var(--v-acc,#B5475E);color:#fff}
@media (prefers-reduced-motion:reduce){#gl-bulle svg{animation:none}}`;
  document.head.insertAdjacentHTML("beforeend", `<style id="glisser-site">${CSS}</style>`);

  /* ---- le décor (posé une fois dans #E, il vit en dehors de la page Mon site, qui est souvent redessinée) ---- */
  const scene = document.createElement("div"); scene.id = "gl-scene"; scene.setAttribute("aria-hidden", "true");
  scene.innerHTML = '<div class="gl-carte"></div>';
  const carte = scene.firstChild;
  const bulle = document.createElement("div"); bulle.id = "gl-bulle"; bulle.setAttribute("aria-hidden", "true");
  bulle.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 1.5v10M2.5 7.5 7 12l4.5-4.5"/></svg>Tire vers le bas pour changer ton site';
  const poignee = document.createElement("div"); poignee.id = "gl-poignee";
  const barre = document.createElement("div"); barre.className = "gl-barre";
  barre.innerHTML = '<button type="button" class="gl-x" aria-label="Annuler">×</button><button type="button" class="gl-ok">Enregistrer</button>';
  const pose = () => { if (scene.isConnected) return; E.prepend(scene); E.append(bulle, poignee, barre); };

  /* ---- son site, derrière (loginail.fr, le studio de Personnaliser) ---- */
  let fr = null, pret = false, brVu = "", vuGeste = false;
  const brouillonTxt = () => { try { return localStorage.getItem("loginail-brouillon") || ""; } catch (e) { return ""; } };
  /* 03/12 : en essai local (localhost, lien Wi-Fi), l'appli et le site partagent la même mémoire : le site y réécrit le brouillon en démarrant,
     et l'appli croyait que la pro avait changé son site → elle rechargeait tout (2 chargements, ~3 s figées). En ligne, les deux sont séparés. */
  const change = () => !LOCAL && brouillonTxt() !== brVu;
  const photo = () => { try { const b = brouillon() || {}, p = (b.photos || [])[b.principale || 0]; return p && p.url ? String(p.url) : ""; } catch (e) { return ""; } };
  function charge() {
    pret = false; scene.classList.remove("gl-vu");
    if (fr) fr.remove();
    const ph = photo(); carte.style.backgroundImage = ph ? `url("${ph.replace(/"/g, "%22")}")` : "";
    fr = document.createElement("iframe"); fr.title = "Mon site"; fr.tabIndex = -1; scene.appendChild(fr);
    brVu = brouillonTxt(); fr.src = `${SITE}loginail-creer/glisser.html?t=${Date.now()}`;
  }
  const envoie = o => { try { fr && fr.contentWindow && fr.contentWindow.postMessage(o, SITEO); } catch (e) {} };
  const geo = () => envoie({ loginail: "g-geo", W, H, HAUTO, s0, safeB });
  /* seulement le look : le reste de son site (prestations, photos…) peut avoir changé dans l'appli depuis que le cadre l'a lu */
  const LOOK = ["entete", "police", "fond", "couleur", "vif", "nomc", "blocs", "libre", "stickers", "charms", "forme", "formeD", "effets", "cadrage", "style", "epure", "coffin", "arrondi", "mode", "paillettes"];
  let apres = null;
  addEventListener("message", m => {
    if (m.origin !== SITEO || !fr || m.source !== fr.contentWindow || !m.data || typeof m.data !== "object") return;
    const d = m.data;
    if (d.loginail === "pret" && d.glisser) envoie({ loginail: "brouillon", br: brouillon() || {} });
    else if (d.loginail === "g-pret") { pret = true; scene.classList.add("gl-vu"); geo(); envoie({ loginail: "g-p", p }); if (ouvert) envoie({ loginail: "g-ouvre" }); montreGeste(); }
    else if (d.loginail === "g-plus") ouvreTout();
    else if (d.loginail === "croix") E.classList.toggle("gl-plein", d.vue === false);   /* le studio ouvre un écran plein (Ta photo, recadrer) : notre barre s'efface */
    else if (d.loginail === "g-enregistre") {
      const fin = apres; apres = null;
      if (!d.br) { try { dit("Pas enregistré, réessaie"); } catch (e) {} return; }
      const b = brouillon() || {}; LOOK.forEach(k => { if (k in d.br) b[k] = d.br[k]; });
      localStorage.setItem("loginail-brouillon", JSON.stringify(b)); brVu = brouillonTxt();
      try { rendu(); } catch (e) {}
      if (fin) fin(); else try { dit("Ton site est à jour ✓"); } catch (e) {} }
  });

  /* ---- mesures ---- */
  let H = 0, W = 0, HAUT = 0, COURSE = 1, s0 = 1, HAUTO = 56, safeT = 0, safeB = 0, TOP = 90, PH = -.4;
  const sonde = document.createElement("div"); sonde.style.cssText = "position:absolute;top:0;height:env(safe-area-inset-top);width:env(safe-area-inset-bottom);visibility:hidden;pointer-events:none";
  function mesure() {
    if (!sonde.isConnected) E.appendChild(sonde);
    H = E.clientHeight; W = E.clientWidth; if (!H || !W) return;
    HAUT = Math.round(Math.min(H * .40, 330)); COURSE = H - HAUT; s0 = W / 390; safeT = sonde.offsetHeight || 0; safeB = sonde.offsetWidth || 0;
    /* en haut : il reste une bande de son site d'environ 90 px sous la barre de l'heure */
    TOP = Math.round(Math.max(90, safeT + 70)); PH = (TOP - HAUT) / COURSE;
    E.style.setProperty("--gl-h", HAUT + "px"); E.style.setProperty("--gl-top", TOP + "px");
    HAUTO = safeT + 60;
    geo(); rend(p);
  }

  /* ---- p : PH (en haut) · 0 (au milieu) · 1 (son site posé en carte, le studio) — tout suit p ---- */
  let p = 0, anim = null, ouvert = false;
  const vue = () => E.querySelector(':scope>.vue.on[data-p="si"]');
  function rend(x) {
    p = x; const c = Math.max(0, Math.min(1, x)), v = vue(), nav = E.querySelector(":scope>nav.ong"), fixe = E.classList.contains("gl-haut");
    const ty = fixe ? 0 : x * COURSE;
    if (v) v.style.transform = ty ? `translateY(${ty.toFixed(2)}px)` : "";
    poignee.style.transform = ty ? `translateY(${ty.toFixed(2)}px)` : "";
    if (nav) { nav.style.translate = c ? `0 ${(c * 120).toFixed(1)}px` : ""; nav.style.opacity = c ? String(Math.max(0, 1 - c * 1.4)) : ""; }
    /* la photo d'attente prend la place de la carte (la vraie carte est dessinée par loginail.fr, au même rythme) */
    const zO = Math.max(.25, Math.min(s0 * .9, (H - Math.round(Math.max(230, Math.min(330, H * .42))) - (W < 341 ? 68 : 72) - 12 - HAUTO) / CARTE_H));
    const zC = s0 * 1.10, z = zC + (zO - zC) * c, y = -18 * (1 - c) + HAUTO * c;
    carte.style.transform = `translate(${((W - 390 * z) / 2).toFixed(2)}px,${y.toFixed(2)}px) scale(${z.toFixed(4)})`;
    carte.style.borderRadius = (26 * c / z).toFixed(1) + "px";
    bulle.style.opacity = String(x < 0 ? Math.max(0, 1 + x * 6) : Math.max(0, 1 - c * 5));
    E.classList.toggle("gl-tire", x !== 0 && !fixe);
    if (pret && !ouvert) envoie({ loginail: "g-p", p: x });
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
  /* passer de « posé en haut » (top) à « suit le doigt » (décalage) : même place à l'écran, sans transition entre les deux (sinon petit saut) */
  const net = f => { E.classList.add("gl-net"); f(); requestAnimationFrame(() => requestAnimationFrame(() => E.classList.remove("gl-net"))); };
  const libere = () => { if (E.classList.contains("gl-haut")) net(() => { E.classList.remove("gl-haut"); rend(p); }); };
  function va(vers, v) { if (anim) anim.stop(); libere();
    anim = ressort({ de: p, vers, vitesse: (v || 0) / COURSE, response: .42, amorti: Math.abs(v || 0) > 600 ? .86 : 1, maj: rend,
      fin: () => { anim = null; if (vers === 1 && !ouvert) montreOutils();
        if (vers === 0) net(() => { rend(0); E.classList.remove("gl-tire"); });
        if (vers === PH) net(() => { E.classList.add("gl-haut"); rend(PH); }); } }); }

  /* ---- le geste : tirer le panneau (sa liste tout en haut) ou son site ; vers le bas ou vers le haut ; suit le doigt 1:1 ---- */
  let p0 = 0;
  const peut = () => actif && !ouvert && !E.classList.contains("fe") && !E.querySelector(".ms2-grand,.pont") && (vue() ? vue().scrollTop <= 0 : false);
  function tirer(el) {
    let y0 = 0, x0 = 0, enCours = false, suivi = false, hist = [];
    const debut = (x, y) => { y0 = y; x0 = x; enCours = peut(); suivi = false; hist = [{ y, t: performance.now() }]; };
    const bouge = (x, y, ev) => { if (!enCours) return; const dy = y - y0, dx = x - x0;
      if (!suivi) { if (Math.abs(dy) < 8 && Math.abs(dx) < 8) return;
        /* vers le haut : seulement s'il n'est pas déjà en haut (sinon, c'est sa liste qui défile) */
        if (Math.abs(dx) > Math.abs(dy) || !peut() || (dy < 0 && p <= PH + .002)) { enCours = false; return; }
        suivi = true; y0 = y; if (anim) { anim.stop(); anim = null; } libere(); p0 = p; }
      if (ev.cancelable) ev.preventDefault();
      hist.push({ y, t: performance.now() }); if (hist.length > 6) hist.shift();
      let d = p0 * COURSE + (y - y0); const dH = PH * COURSE; if (d < dH) d = dH - elastique(dH - d, H); rend(d / COURSE); };
    const fin = () => { if (!suivi) { enCours = false; return; } suivi = false; enCours = false;
      const a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b.t - a.t); let v = (b.y - a.y) / dt * 1000; if (performance.now() - b.t > 90) v = 0;
      const ou = p * COURSE + projette(v);
      va(ou > COURSE * .25 ? 1 : ou < PH * COURSE / 2 ? PH : 0, v); };
    el.addEventListener("touchstart", e => { if (e.touches.length === 1) debut(e.touches[0].clientX, e.touches[0].clientY); else enCours = false; }, { passive: true });
    el.addEventListener("touchmove", e => bouge(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    el.addEventListener("touchend", fin); el.addEventListener("touchcancel", fin);
    let souris = false;
    el.addEventListener("mousedown", e => { if (e.button) return; souris = true; debut(e.clientX, e.clientY); });
    addEventListener("mousemove", e => { if (souris) bouge(e.clientX, e.clientY, e); });
    addEventListener("mouseup", () => { if (souris) { souris = false; fin(); } });
    /* un glissé ne doit pas finir en « clic » sur le bouton touché au départ */
    el.addEventListener("click", e => { if (p > .02 || ouvert || (anim && p < 0)) { e.stopPropagation(); e.preventDefault(); } }, true);
  }
  tirer(scene);
  let vueTiree = null;

  /* ---- ouvert : la barre du haut ; le studio (ronds + tiroir) arrive de loginail.fr ---- */
  function montreOutils() { ouvert = true; E.classList.add("gl-ouvert"); envoie({ loginail: "g-ouvre" }); }
  function cacheOutils(ensuite) {
    ouvert = false; E.classList.remove("gl-ouvert", "gl-plein");
    setTimeout(() => { va(0, 0); ensuite && ensuite(); }, 150);
  }
  barre.querySelector(".gl-x").onclick = () => { envoie({ loginail: "g-annule" }); cacheOutils(); };
  barre.querySelector(".gl-ok").onclick = () => { if (pret) envoie({ loginail: "g-enregistre" }); else envoie({ loginail: "g-ferme" }); cacheOutils(); };
  /* « Tous les réglages › » (dans le tiroir) : on garde ce qu'elle vient de choisir, puis on ouvre le Personnaliser en entier */
  function ouvreTout() {
    const ouvreAncien = () => { const v = vue(); if (!v) return; const b = document.createElement("button"); b.hidden = true; b.dataset.ms2 = "nouveau"; b.dataset.v = "perso"; b.dataset.ancien = "1"; v.appendChild(b); b.click(); b.remove(); };
    if (pret) { apres = ouvreAncien; envoie({ loginail: "g-enregistre" }); cacheOutils(); } else cacheOutils(ouvreAncien); }

  /* ---- quand Mon site est à l'écran ---- */
  let actif = false;
  function suit() {
    const v = vue(), b = brouillon();
    const on = !!(v && S.onglet === "si" && b && b.nom && S.site);
    if (on !== actif) { actif = on; E.classList.toggle("gl-si", on);
      if (on) { pose(); mesure(); if (!fr || (change() && !ouvert)) charge(); }
      else { if (ouvert) { envoie({ loginail: "g-annule" }); cacheOutils(); } if (anim) anim.stop(); E.classList.remove("gl-haut"); rend(0); E.classList.remove("gl-tire"); } }
    if (on) { if (!v.classList.contains("gl-vue")) v.classList.add("gl-vue");
      if (p && !anim) rend(p);   /* l'appli a redessiné un morceau (barre, page) pendant que c'est ouvert : on remet tout à sa place */
      if (vueTiree !== v) { vueTiree = v; tirer(v); }
      /* elle a changé son site ailleurs dans l'appli (prestations, photos…) : on relit son site derrière, au calme */
      if (!ouvert && p <= 0 && fr && pret && change()) charge(); }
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

  /* « Personnaliser mon site » (s'il reste un bouton quelque part) ouvre le même mode (monsite.js appelle GLISSER.ouvre) */
  window.GLISSER = { ouvre() { if (!actif) return false; if (!ouvert) va(1, 0); return true; }, get ouvert() { return ouvert; }, get pret() { return pret; }, get p() { return p; } };
  suit();
})();
