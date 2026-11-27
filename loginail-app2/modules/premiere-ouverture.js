/* ===== 27/11 · D128 « LE LIEN AVANT LE COMPTE » : la toute 1re ouverture de l'appli (Marie : « ok top ») =====
   Maquette qui fait foi : site-perso-d127/idees/creer-dans-appli-2611/premiere-ouverture.html (+ liens-2.html, colonne.js).
   Sur téléphone (appli iPhone, ou Safari sur téléphone), quand personne n'est connecté :
   0 · Bienvenue, UNE SEULE FOIS : « Ton site de prothésiste / Prêt en 1 minute. » nacré, « Colle ton lien · Choisis ton style · Active ton site »
       qui apparaissent un par un ; « ça vibre et BAM » en 3 s (sa page de réservation grise tremble, flash, son site habillé d'un coup,
       les charms arrivent en volant) ; le bouton « Créer mon site ✦ » nacré grossit et lâche des paillettes ; « J'ai déjà un compte ».
   1 · Colle ton lien ; « Où trouver ton lien ? » = 6 boutons blancs en 2 rangées de 3 (sans pastille), l'explication s'ouvre dessous.
   2 · On prépare ton site… = la VRAIE création de loginail.fr (appli-pont.html?p=creer&po=1), sans sa page 1 ; puis Personnaliser s'ouvre tout seul,
       en « écran + colonne à droite » (site : loginail-creer/perso/colonne.js). « J'ai fini mon site » → son site revient ici (gardé dans le téléphone).
   3 · Garde ton site : son e-mail (le compte n'est créé QU'ICI) · 4 · Ton code (pas de mot de passe)
   5 · Mets ton site en ligne = abonnement Apple, 1er mois offert (modules/abonnement.js), ou « Plus tard » = son site reste un brouillon
       (pas payé = pas d'accès : l'appli reste fermée sur « Ton site t'attend »).
   6 · L'Accueil : « Ton site est en ligne ✦ » (son site est rangé après le paiement : rangeBrouillonOublie, app2.js).
   Sur ordinateur : rien ne change (la page de connexion). ?parcours = essai sans e-mail ni paiement (Apple simulé). */
(function () {
  const LOC = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITE = LOC ? "../" : "https://loginail.fr/", SITEO = LOC ? location.origin : "https://loginail.fr";
  const IMG = "loginail-app2/bienvenue/";
  const CLE = "loginail-po", VU = "loginail-bienvenue";
  const ESSAI = /[?&]parcours/.test(location.search);
  const RM = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lis = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { return {}; } };
  const note = o => { try { localStorage.setItem(CLE, JSON.stringify(Object.assign(lis(), o))); } catch (e) {} };
  const oublie = () => { try { localStorage.removeItem(CLE); } catch (e) {} };
  const plein = () => document.documentElement.classList.contains("plein");
  const dort = ms => new Promise(r => setTimeout(r, ms));
  const PO = { connexion: false, ecran: "", tour: 0 };

  /* ---------- le lien (mêmes règles que la création de loginail.fr, creer.js) ---------- */
  const lienDe = t => { t = String(t || "").trim(); const h = t.match(/https?:\/\/\S+/)?.[0]; if (h) return h;
    const n = t.split(/\s+/).find(m => /^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(m)); return n ? "https://" + n : ""; };
  const estInsta = l => /(^|\/\/|\.)(instagram\.com|instagr\.am|tiktok\.com|facebook\.com|fb\.com)/i.test(l);
  const AIDE = { g: "Dans Google Maps, ouvre ta fiche → « Partager » → « Copier le lien ».", p: "Sur Planity, ouvre la page de ton salon → « Partager » (ou copie l'adresse en haut).",
    b: "Dans Booksy, ouvre ton profil → « Partager » → « Copier le lien ».", f: "Sur Fresha, ouvre la page de ton salon → « Partager » → « Copier le lien ».",
    i: "Sur iara, ouvre la page de ton salon et copie son adresse en haut.", n: "Sur Nailsy, ouvre ta page et copie son adresse (ou « Partager »)." };
  const PLAT = [["g", "Google Maps"], ["p", "Planity"], ["b", "Booksy"], ["f", "Fresha"], ["i", "iara"], ["n", "Nailsy"]];

  /* ---------- les charms du site « après » (le vrai site Sirène gothique de l'ouverture de Personnaliser), en px d'un iPhone de 390 ---------- */
  const CH = [["coquillenacre", 14, 24, 135, 149], ["coquillage", 26, 683, 51, 2], ["ammonite", 294, 631, 130, 14], ["huitreperle", 245, 496, 36, 27], ["corailperles", 26, 508, 55, -9],
    ["braceletcoquillages", -82, 222, 188, 278], ["coquillagecorail", 143, 126, 74, 37], ["conque", 267, 272, 74, 12], ["recifcorail", 105, 468, 91, -10], ["coquespirale", 9, 134, 59, -15],
    ["nautile", 281, 44, 103, 29], ["telephonecoquillage", 268, 143, 66, -14], ["coquillagerose", 328, 576, 47, -9], ["huitreouverte", -4, 550, 74, 6], ["bateaupapier", 138, 740, 113, 0]];
  const prog = n => `<div class="po-prog">${[1, 2, 3, 4, 5].map(k => `<i${k <= n ? ' class="on"' : ""}></i>`).join("")}</div>`;
  const bas = () => '<div class="voile" data-a="fermer"></div><div class="feuille"><div class="poig"></div><div class="fc"></div></div><div class="toast"></div>';

  /* ---------- les écrans ---------- */
  const H = {
    bienvenue: () => `<div class="po po-bienv"><div class="po-logo"><i></i>LOGINAIL</div>
      <div class="po-titre"><span class="po-k">Ton site de prothésiste</span><h2>Prêt en <em>1 minute.</em></h2>
        <p class="po-sous"><span>Colle ton lien</span><i>·</i><span>Choisis ton style</span><i>·</i><span>Active ton site</span></p></div>
      <div class="po-scene"><div class="po-aa">
        <img class="po-flt" src="${IMG}c-coquillenacre.webp" style="left:-58px;top:12%;width:56px" alt="">
        <img class="po-flt" src="${IMG}c-conque.webp" style="right:-54px;top:41%;width:48px;animation-delay:-1.6s" alt="">
        <img class="po-flt" src="${IMG}c-huitreperle.webp" style="left:-46px;bottom:11%;width:44px;animation-delay:-2.8s" alt="">
        <div class="po-onde"></div>
        <div class="po-mt" role="img" aria-label="Ta page de réservation devient ton site Loginail"><div class="po-di"></div><div class="po-ec">
          <div class="po-site"><img class="po-ap" src="${IMG}apres.webp" alt="">${CH.map(([n, x, y, w, r]) => `<span class="po-c" style="left:${x}px;top:${y}px;width:${w}px;height:${w}px;rotate:${r}deg"><img src="${IMG}c-${n}.webp" alt=""></span>`).join("")}</div>
          <img class="po-av" src="${IMG}avant.webp" alt=""><div class="po-reflet"></div><div class="po-flash"></div></div></div>
      </div></div>
      <div class="po-bas"><button class="po-btn nacre" data-po="lien">Créer mon site ✦</button><button class="po-lien" data-po="connexion">J’ai déjà un compte · me connecter</button></div></div>`,
    lien: () => { const s = lis(); return `<div class="po po-lienE"><div class="po-haut">${prog(1)}<button class="po-moi" data-po="connexion">Me connecter</button></div>
      <h2>Colle ton lien</h2><p>Ta fiche Google Maps, ta page sur une plateforme (Planity, Booksy…) ou ton site. On récupère ton nom, tes photos, tes prestations et tes horaires.</p>
      <label class="po-champ"><span aria-hidden="true">🔗</span><input id="po-l" type="url" inputmode="url" enterkeyhint="go" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Colle ton lien ici" value="${esc(s.lien || "")}"></label>
      <button class="po-coller" data-po="coller">Coller depuis le presse-papier</button>
      <div class="po-err" role="alert">${esc(s.erreur || "")}</div>
      <div class="po-ou">Où trouver ton lien ? Touche :</div>
      <div class="po-grille">${PLAT.map(([k, n]) => `<button data-aide="${k}">${n}</button>`).join("")}</div><div class="po-aide" aria-live="polite"></div>
      <div class="po-bas"><button class="po-btn" data-po="prepare"${s.lien ? "" : " disabled"}>Continuer</button><button class="po-lien" data-po="zero">Je n’ai pas de lien : je commence de zéro</button></div></div>`; },
    prepare: () => { const s = lis(), q = new URLSearchParams({ p: s.zero ? "zero" : "creer", po: "1", sat: String(sat()), t: Date.now() }); if (s.lien && !s.zero) q.set("lien", s.lien); if (ESSAI) q.set("demo", "1");   /* essai : pas de vraie lecture de lien (payante) */
      return `<div class="po po-prep"><div class="po-pont"><iframe title="On prépare ton site" src="${SITE}appli-pont.html?${q}"></iframe></div></div>`; },
    mail: () => { const s = lis(); return `<div class="po po-mail">${prog(3)}
      <h2>Garde ton site</h2><p>Ton adresse e-mail, pour retrouver ton site sur n’importe quel téléphone. Pas de mot de passe : on t’envoie un code.</p>
      <input class="po-saisie" id="po-m" type="email" inputmode="email" enterkeyhint="send" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="ton@adresse.fr" value="${esc(s.mail || "")}">
      <div class="po-bas"><button class="po-btn" data-po="envoi">Recevoir mon code</button>
        <div class="po-legal">En continuant, tu acceptes nos <a data-a="lien3">conditions</a> et notre <a data-a="lien2">politique de confidentialité</a>.</div></div></div>`; },
    code: () => { const s = lis(); return `<div class="po po-code">${prog(4)}
      <h2>Ton code</h2><p>${ESSAI ? "Ceci est un essai : aucun e-mail n’est envoyé. Tape <b>6 chiffres au hasard</b>." : `On vient de l’envoyer à <b>${esc(s.mail || "")}</b>.`}</p>
      <input class="po-chiffres" id="po-c" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="······" aria-label="Le code à 6 chiffres">
      <div class="po-petit">Pas reçu ? Regarde dans tes spams · <button data-po="renvoi">Renvoyer</button><br><button data-po="mail">Changer d’adresse</button></div>
      <div class="po-bas"><button class="po-btn" data-po="valide">Valider</button></div></div>`; },
    plustard: () => `<div class="po po-tard"><div class="po-logo"><i></i>LOGINAIL</div>
      <h2>Ton site <em>t’attend.</em></h2><p>Il est gardé dans ton compte, en brouillon. Tes clientes le verront dès que tu le mets en ligne.</p>
      <div class="po-prix"><b>1er mois offert</b><span>puis 49,99 € par mois · sans engagement</span></div>
      <div class="po-bas"><button class="po-btn nacre" data-po="abo">Mettre mon site en ligne ✦</button>
        <button class="po-lien" data-a="deco">Se déconnecter</button><button class="po-lien" data-a="suppr">Supprimer mon compte</button></div></div>`,
  };

  /* l'encoche de l'iPhone (la page de création, dans son cadre, ne la connaît pas) */
  function sat() { try { const d = document.createElement("div"); d.style.cssText = "position:fixed;top:0;left:0;height:0;padding-top:env(safe-area-inset-top);visibility:hidden;pointer-events:none";
    document.body.appendChild(d); const v = parseFloat(getComputedStyle(d).paddingTop) || 0; d.remove(); return Math.round(v); } catch (e) { return 0; } }

  function montre(k, sens) {
    PO.ecran = k; PO.tour++;
    document.documentElement.classList.remove("cx-ordi");
    if (k !== "plustard") S.bloque = false;
    E.innerHTML = H[k]() + bas();
    const el = E.querySelector(".po"); if (el && sens !== 0 && !RM()) el.classList.add(sens < 0 ? "entreG" : "entre");
    if (k === "bienvenue") { try { localStorage.setItem(VU, "1"); } catch (e) {} bienvenue(PO.tour); }
    if (k === "lien") { const i = $("#po-l", E); i.addEventListener("input", () => { const b = $('[data-po="prepare"]', E); if (b) b.disabled = !i.value.trim(); $(".po-err", E).textContent = ""; }); }
    if (k === "mail") setTimeout(() => { const i = $("#po-m", E); if (i && !i.value) i.focus(); }, 380);
    if (k === "code") { const i = $("#po-c", E); setTimeout(() => i && i.focus(), 380);
      i.addEventListener("input", () => { i.value = i.value.replace(/\D/g, "").slice(0, 6); if (i.value.length === 6) valide(); }); }
    if (k !== "prepare") note({ e: k === "bienvenue" ? "lien" : k === "plustard" ? "abo" : k });
  }
  window.__po = {
    actif: () => !!E.querySelector(".po"),
    /* son site fait dans la 1re ouverture (gardé dans le téléphone) : c'est lui qui est rangé dans son compte après le paiement */
    brouillon: () => { const s = lis(); if (!["mail", "code", "abo"].includes(s.e)) return null; try { const b = JSON.parse(localStorage.getItem("loginail-brouillon")); return b && b.nom ? b : null; } catch (e) { return null; } },
    montre, lis,
  };

  /* ---------- 0 · Bienvenue : « ça vibre et BAM » en 3 s ---------- */
  function cadre() { const sc = $(".po-scene", E), mt = $(".po-mt", E); if (!sc || !mt) return;
    const h = Math.max(180, Math.min(364, sc.clientHeight - 6)), w = h * 168 / 364;
    mt.style.height = h + "px"; mt.style.width = w + "px"; $(".po-aa", E).style.width = w + "px";
    mt.style.setProperty("--k", ((w - 10) / 390).toFixed(4)); }
  addEventListener("resize", () => { if (PO.ecran === "bienvenue") cadre(); });
  const tween = (ms, f, ease = k => 1 - Math.pow(1 - k, 3)) => new Promise(r => { const t = performance.now(); const p = n => { const k = Math.min(1, (n - t) / ms); f(ease(k)); k < 1 ? requestAnimationFrame(p) : r(); }; requestAnimationFrame(p); });
  function etincelle(site, c) { const x = parseFloat(c.style.left) + c.offsetWidth / 2, y = parseFloat(c.style.top) + c.offsetHeight / 2, b = document.createElement("span");
    b.className = "po-eclat"; b.style.left = x + "px"; b.style.top = y + "px";
    b.innerHTML = Array.from({ length: 6 }, (_, k) => `<i style="--a:${k * 60}deg">✦</i>`).join(""); site.appendChild(b); setTimeout(() => b.remove(), 700); }
  function vole(site, c, k) { const im = c.firstElementChild, gauche = parseFloat(c.style.left) < 180, dx = gauche ? -260 : 260, dy = -160 - (k % 3) * 60;
    c.style.opacity = 1;
    im.animate([{ transform: `translate(${dx}px,${dy}px) rotate(${gauche ? -60 : 60}deg) scale(.6)` }, { transform: "none" }], { duration: 750, easing: "cubic-bezier(.2,1.3,.4,1)", fill: "backwards" });
    setTimeout(() => etincelle(site, c), 640); }
  function boom() { const b = $(".po-bienv .po-btn", E); if (!b || RM()) return; const z = b.parentElement;
    b.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(.97)" }, { transform: "scale(1)" }], { duration: 600, easing: "cubic-bezier(.2,1.5,.4,1)" });
    const C = ["#E0507F", "#A77BD6", "#D9A15E", "#F06A9B", "#C98BD9"];
    for (let k = 0; k < 16; k++) { const p = document.createElement("span"); p.className = "po-pai"; p.textContent = k % 3 ? "✦" : "•"; p.style.color = C[k % C.length]; z.appendChild(p);
      const a = (k / 16) * Math.PI * 2 + Math.random() * .3, dx = Math.cos(a) * (120 + Math.random() * 40), dy = Math.sin(a) * (44 + Math.random() * 22);
      p.animate([{ transform: "translate(-50%,-50%) translate(0,0) scale(.3) rotate(0)", opacity: 1 }, { transform: `translate(-50%,-50%) translate(${dx * .7}px,${dy * .7}px) scale(1.2) rotate(90deg)`, opacity: 1, offset: .7 },
        { transform: `translate(-50%,-50%) translate(${dx}px,${dy}px) scale(.5) rotate(180deg)`, opacity: 0 }], { duration: 1100, easing: "ease-out" }).onfinish = () => p.remove(); } }
  async function bienvenue(n0) {
    cadre(); requestAnimationFrame(cadre);
    const ici = () => PO.ecran === "bienvenue" && PO.tour === n0 && E.querySelector(".po-bienv");
    /* les images d'abord (sinon le BAM tomberait sur un site pas encore là) */
    await Promise.all([...E.querySelectorAll(".po-bienv img")].map(i => i.decode ? i.decode().catch(() => {}) : null)); if (!ici()) return;
    const mt = $(".po-mt", E), av = $(".po-av", E), site = $(".po-site", E), aa = $(".po-aa", E), fl = $(".po-flash", E), od = $(".po-onde", E), rf = $(".po-reflet", E);
    const L = [...site.querySelectorAll(".po-c")].sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top));
    let tour = 0;
    const spectacle = async () => { const t = ++tour, stop = () => !ici() || t !== tour;
      /* sa page d'aujourd'hui (la page de réservation grise) */
      aa.classList.remove("crea"); av.style.opacity = 1; mt.style.transform = ""; L.forEach(c => c.style.opacity = 0);
      if (RM()) { av.style.opacity = 0; aa.classList.add("crea"); L.forEach(c => c.style.opacity = 1); return; }
      await dort(500); if (stop()) return;
      /* elle tremble de plus en plus fort (0,7 s)… */
      await tween(700, k => { const a = .4 + k * k * 3.6; mt.style.transform = `translate(${(Math.random() * 2 - 1) * a}px,${(Math.random() * 2 - 1) * a * .6}px) rotate(${(Math.random() * 2 - 1) * a * .35}deg) scale(${1 - k * .05})`; }, k => k); if (stop()) return;
      /* … et BAM : flash, onde rose, petit pop du téléphone, son site tout habillé d'un coup */
      mt.style.transform = ""; [fl, od, mt].forEach(e => e.classList.remove("on", "bam")); void fl.offsetWidth; fl.classList.add("on"); od.classList.add("on"); mt.classList.add("bam");
      av.style.opacity = 0; aa.classList.add("crea");
      await dort(220); if (stop()) return;
      /* puis les charms arrivent en volant, un par un */
      for (let k = 0; k < L.length; k++) { if (stop()) return; vole(site, L[k], k); await dort(Math.min(80, 900 / L.length)); }
      await dort(200); if (stop()) return;
      rf.classList.remove("on"); void rf.offsetWidth; rf.classList.add("on");
      await dort(100); if (stop()) return; boom();   /* « elle l'a vu, maintenant crée ton site » */
      await dort(2600); if (stop()) return;
      spectacle(); };
    mt.addEventListener("click", () => spectacle());   /* toucher le téléphone = relancer */
    spectacle();
  }

  /* ---------- le départ : quel écran, quand personne n'est connecté ---------- */
  function depart() {
    const s = lis();
    if (["abo", "plustard"].includes(s.e)) { PO.connexion = true; return window.ecranConnexion(); }   /* elle a déjà son compte : elle se connecte */
    if (["mail", "code"].includes(s.e) && window.__po.brouillon()) return montre("mail", 0);
    let vu = false; try { vu = localStorage.getItem(VU) === "1"; } catch (e) {}
    montre(vu ? "lien" : "bienvenue", 0);
  }
  const ec0 = window.ecranConnexion;
  window.ecranConnexion = function (envoye) {
    if (!envoye && plein() && !PO.connexion) return depart();
    ec0.apply(this, arguments);
    /* sur téléphone, « Nouvelle sur Loginail ? » ramène ici (plus vers loginail.fr ni l'ancien « Crée ton compte ») */
    if (!envoye && plein() && !S.cxNeuve) { E.querySelectorAll(".cx-neuve").forEach(x => x.remove());
      const p = E.querySelector(".cx [data-a='cx-envoi']"); if (p) p.insertAdjacentHTML("afterend", `<div class="cx-neuve po-neuve"><b>Nouvelle sur Loginail ?</b><br>Ton site est prêt en 1 minute, ton 1er mois est offert.<button data-po="lien">Créer mon site ›</button></div>`); }
  };
  /* l'appli a peut-être déjà affiché la connexion avant que ce fichier arrive */
  const tot = () => { if (!S.user && plein() && E.querySelector(".cx") && !E.querySelector("#cx-code") && !PO.connexion && !S.cxNeuve) depart(); };
  if (document.readyState === "complete") tot(); else addEventListener("load", tot);

  /* ---------- les boutons ---------- */
  E.addEventListener("click", async ev => {
    const t = ev.target;
    const ai = t.closest(".po [data-aide]");
    if (ai) { const z = $(".po-aide", E), on = !ai.classList.contains("on");
      E.querySelectorAll(".po-grille button").forEach(x => x.classList.toggle("on", on && x === ai)); z.textContent = on ? AIDE[ai.dataset.aide] : ""; z.classList.toggle("on", on);
      if (on) setTimeout(() => z.scrollIntoView({ behavior: "smooth", block: "nearest" }), 320); return; }
    const b = t.closest("[data-po]"); if (!b) { if (t.closest('[data-a="cx-creer"]') && plein()) { ev.stopImmediatePropagation(); PO.connexion = false; montre("lien"); } return; }
    const k = b.dataset.po; if (k === "apple-ok") return;   /* l'essai : géré plus bas */
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (k === "connexion") { PO.connexion = true; S.cxNeuve = false; window.ecranConnexion(); }
    else if (k === "lien") { PO.connexion = false; S.cxNeuve = false; montre("lien"); }
    else if (k === "coller") { const i = $("#po-l", E);
      try { const v = await navigator.clipboard.readText(); if (v && v.trim()) { i.value = v.trim(); i.dispatchEvent(new Event("input")); return; } } catch (e) {}
      i.focus(); $(".po-err", E).textContent = "Reste appuyée dans la case, puis touche « Coller »."; }
    else if (k === "prepare") { const v = $("#po-l", E).value, l = lienDe(v), err = $(".po-err", E);
      if (!l) { err.textContent = "Colle d’abord ton lien."; return; }
      if (estInsta(l)) { err.textContent = "Instagram ne suffit pas : colle ta fiche Google Maps, ta page Planity ou Booksy, ou ton site."; return; }
      $("#po-l", E).blur(); note({ lien: l, zero: false, erreur: "" }); montre("prepare"); }
    else if (k === "zero") { note({ zero: true, erreur: "" }); montre("prepare"); }
    else if (k === "mail") montre("mail", -1);
    else if (k === "envoi" || k === "renvoi") envoi(b, k === "renvoi");
    else if (k === "valide") valide();
    else if (k === "abo") { S.bloque = true; ESSAI ? simuleAbo() : window.__abo && window.__abo.ecran(); }
    else if (k === "plustard") { S.bloque = true; montre("plustard"); S.bloque = true; }
    else if (k === "partage") partage();
    else if (k === "fete-x") { S.poFete = ""; rendu(); }
  }, true);
  E.addEventListener("keydown", ev => { if (ev.key !== "Enter") return; const m = { "po-l": "prepare", "po-m": "envoi", "po-c": "valide" }[ev.target.id]; if (!m) return; ev.preventDefault(); const b = $(`[data-po="${m}"]`, E); if (b && !b.disabled) b.click(); });

  /* ---------- 2 · la création revient : son site, ou une erreur de lien ---------- */
  addEventListener("message", m => {
    if (m.origin !== SITEO || !m.data || typeof m.data !== "object" || PO.ecran !== "prepare" || !E.querySelector(".po-pont")) return;
    if (m.data.loginail === "po-erreur") { note({ erreur: String(m.data.erreur || "Ce lien n’a pas marché. Réessaie.") }); montre("lien", -1); return; }
    if (m.data.loginail === "enregistre" && m.data.br && typeof m.data.br === "object") {
      try { window.__pasSync = 1; localStorage.setItem("loginail-brouillon", JSON.stringify(m.data.br)); } catch (e) { console.error(e); } finally { window.__pasSync = 0; }
      note({ erreur: "" }); montre("mail");
    }
  });

  /* ---------- 3 · 4 · le compte : e-mail puis code ---------- */
  /* son site part avec le compte (allégé : sans les photos de prestations ni les images collées) ; il est rangé après le paiement */
  function leger() { const b = window.__po.brouillon() || {}, d = { ...b }; ["univers", "exempleFictif", "_charmsU"].forEach(k => delete d[k]);
    if (Array.isArray(d.prestations)) d.prestations = d.prestations.map(({ photosPresta, detail, ...p }) => p);
    if (Array.isArray(d.photos)) d.photos = d.photos.filter(p => !/^data:/.test(typeof p === "string" ? p : (p && p.url) || ""));
    return d; }
  async function envoi(b, re) {
    const s = lis(), m = re ? s.mail : ($("#po-m", E).value || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(m || "")) return dit("Vérifie ton adresse e-mail");
    const t0 = b.textContent; b.disabled = true; b.textContent = "Envoi…";
    const br = leger();
    const { error } = await sb.auth.signInWithOtp({ email: m, options: { shouldCreateUser: true, data: { appli: 1, prenom: br.prenom || undefined, brouillon: br },
      emailRedirectTo: /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "https://app.loginail.fr/" } });
    b.disabled = false; b.textContent = t0;
    if (error) return dit(error.status === 429 ? "Attends une minute avant de redemander" : "Oups, réessaie");
    note({ mail: m }); if (re) dit("Code renvoyé ✓"); else montre("code");
  }
  let enCours = false;
  async function valide() {
    const i = $("#po-c", E), c = i ? i.value.replace(/\D/g, "") : "", b = $('[data-po="valide"]', E);
    if (c.length < 6) return dit("Tape les 6 chiffres du code");
    if (enCours) return; enCours = true; if (b) { b.disabled = true; b.textContent = "Un instant…"; }
    note({ e: "abo" });   /* dès maintenant : l'écran d'abonnement sait qu'elle vient de créer son site */
    try {
      const { data, error } = await sb.auth.verifyOtp({ email: lis().mail, token: c, type: "email" });
      if (error || !data.session) { note({ e: "code" }); if (b) { b.disabled = false; b.textContent = "Valider"; } i.value = ""; i.focus(); return dit("Code incorrect ou expiré"); }
      if (ESSAI) { S.user = data.session.user; S.bloque = true; return simuleAbo(); }
      demarre(data.session);   /* compte pas encore abonné → modules/abonnement.js montre « Mets ton site en ligne » */
    } finally { enCours = false; }
  }

  /* ---------- 5 · l'essai (?parcours) : Apple est simulé ---------- */
  function simuleAbo() {
    window.__abo.ecran({ simule: true });
    const z = E.querySelector(".abt"); if (!z) return;
    z.insertAdjacentHTML("beforeend", `<div class="po-apple"><div class="t">App Store <small>(essai : rien n’est payé)</small></div><div class="l"><span>Loginail · Abonnement</span><span>1 mois gratuit</span></div><div class="l"><span>Ensuite</span><span>49,99 €/mois</span></div><button data-po="apple-ok">S’abonner (Face ID)</button></div>`);
  }
  E.addEventListener("click", async ev => {
    if (!ESSAI) return;
    if (ev.target.closest('[data-a="abo-acheter"]')) { ev.stopImmediatePropagation(); const a = E.querySelector(".po-apple"); if (a) a.classList.add("on"); }
    else if (ev.target.closest('[data-po="apple-ok"]')) { ev.stopImmediatePropagation(); S.bloque = false; dit("Bienvenue ✦"); S.user = null; demarre({ user: { id: "demo", email: lis().mail || "demo@loginail.fr" } }); }
  }, true);

  /* ---------- 6 · l'Accueil : « Ton site est en ligne ✦ » ---------- */
  document.addEventListener("loginail-pret", () => {
    const s = lis(); if (!["abo", "code", "mail"].includes(s.e) || !S.user) return;
    oublie();
    if (S.site && S.site.slug) { S.poFete = lienDuSite(S.site); S.onglet = "acc"; rendu(); }
  });
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!S.poFete) return h;
    const c = `<div class="po-fete"><button class="po-x" data-po="fete-x" aria-label="Fermer">×</button><b>Ton site est en ligne ✦</b><small>${esc(S.poFete.replace(/^https:\/\//, ""))} · tes clientes peuvent réserver.</small><button class="po-part" data-po="partage">Partager mon lien</button></div>`;
    const f = document.createElement("div"); f.innerHTML = h; const tt = f.querySelector(".tete") || (f.querySelector("h1") && f.querySelector("h1").parentElement);
    if (tt) tt.insertAdjacentHTML("afterend", c); else f.insertAdjacentHTML("afterbegin", c); return f.innerHTML; };
  async function partage() { const u = S.poFete || (S.site && lienDuSite(S.site)); if (!u) return;
    try { if (navigator.share) { await navigator.share({ title: "Mon site", url: u }); S.poFete = ""; rendu(); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    try { await navigator.clipboard.writeText(u); dit("Lien copié ✓"); } catch (e) { dit(u); } }

  /* ---------- le style ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .po{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:#FBF6F3;color:#1E1C1B;font:400 15px/1.45 Jost,sans-serif;text-align:left;
  padding:max(56px,calc(env(safe-area-inset-top) + 22px)) 22px calc(22px + env(safe-area-inset-bottom,0px));-webkit-user-select:none;user-select:none}
#E .po::-webkit-scrollbar{display:none}
#E .po>*{flex-shrink:0}
#E .po input{-webkit-user-select:text;user-select:text}
#E .po.entre{animation:poEntre .4s cubic-bezier(.2,.8,.2,1) both}#E .po.entreG{animation:poEntreG .4s cubic-bezier(.2,.8,.2,1) both}
@keyframes poEntre{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
@keyframes poEntreG{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:none}}
#E .po h2{font:400 31px/1.08 Italiana,'Cormorant Garamond',Georgia,serif;margin:0;color:#1E1C1B;letter-spacing:0;text-transform:none;border:0;padding:0}
#E .po h2 em{font-style:italic;font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;color:#B5475E}
#E .po p{font-size:13.5px;color:#6B625C;line-height:1.45;margin:10px 0 0}
#E .po p b{font-weight:500;color:#1E1C1B}
#E .po-prog{display:flex;gap:5px;flex:1}#E .po-prog i{flex:1;height:4px;border-radius:9px;background:#E6DDD6}#E .po-prog i.on{background:#B5475E}
#E .po>.po-prog{flex:none;margin-bottom:22px}
#E .po-haut{display:flex;align-items:center;gap:14px;margin-bottom:22px}
#E .po-moi{flex:none;border:0;background:none;padding:6px 0;font:400 13px Jost,sans-serif;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .po-bas{margin-top:auto;padding-top:18px;display:flex;flex-direction:column;align-items:center;position:relative}
#E .po-btn{flex:none;position:relative;overflow:hidden;width:100%;max-width:420px;height:54px;border:0;border-radius:99px;background:#2B1D20;color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;transition:opacity .2s,transform .12s;-webkit-tap-highlight-color:transparent}
#E .po-btn:active{transform:scale(.97)}#E .po-btn:disabled{opacity:.3}
#E .po-btn.nacre{background:linear-gradient(110deg,#E79BB8,#C7A2E3 30%,#F6C6D6 55%,#EDB59F 78%,#D894C4);background-size:260% 100%;animation:poNacre 4.5s ease-in-out infinite alternate;color:#fff;letter-spacing:.01em;text-shadow:0 1px 3px rgba(120,40,80,.35);box-shadow:0 12px 26px -12px rgba(190,80,140,.8),inset 0 1px 0 rgba(255,255,255,.5)}
#E .po-btn.nacre::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.3),transparent);animation:poBrille 3.2s ease-in-out infinite}
@keyframes poNacre{to{background-position:100% 0}}
@keyframes poBrille{0%,55%{left:-50%}100%{left:120%}}
#E .po-lien{border:0;background:none;font:400 13px Jost,sans-serif;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer;margin-top:12px;padding:4px 8px}
#E .po-legal{margin-top:12px;font-size:11.5px;line-height:1.45;color:#8A817A;text-align:center}#E .po-legal a{text-decoration:underline;cursor:pointer}
#E .po-pai{position:absolute;left:50%;top:45px;pointer-events:none;z-index:5;font-size:24px;line-height:1;text-shadow:0 0 8px rgba(255,255,255,.9),0 0 3px rgba(224,80,127,.5)}
/* 0 · Bienvenue */
#E .po-bienv{background:radial-gradient(120% 55% at 50% 0%,#EFE4EC 0%,#F6EEF1 40%,#FBF6F3 72%);overflow:hidden}
#E .po-logo{display:flex;align-items:center;gap:8px;font-size:11px;letter-spacing:.32em;color:#2B1D20}
#E .po-logo i{width:30px;height:16px;border-radius:99px;background:#1E1C1B;position:relative}#E .po-logo i::after{content:"";position:absolute;right:2px;top:2px;width:12px;height:12px;border-radius:50%;background:#fff}
#E .po-titre{margin-top:16px}
#E .po-k{display:block;font:500 10.5px Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#B5475E}
#E .po-bienv h2{font:500 37px/1 'Cormorant Garamond',Georgia,serif;letter-spacing:-.01em;margin:6px 0 0;white-space:nowrap;background:linear-gradient(100deg,#C9A3B8 0%,#B5475E 30%,#D9A9C6 48%,#9C7BB0 66%,#C97A97 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:poNacre 6s ease-in-out infinite alternate}
#E .po-bienv h2 em{font-style:italic;font-weight:500;color:transparent;-webkit-text-fill-color:transparent}
#E .po-sous{font:500 12.5px/1.45 Jost,sans-serif!important;color:#4F4643!important;margin:10px 0 0!important;white-space:nowrap;letter-spacing:.01em}
#E .po-sous span,#E .po-sous i{display:inline-block;opacity:0;transform:translateY(6px);animation:poUn .5s cubic-bezier(.2,.8,.2,1) forwards}
#E .po-sous i{font-style:normal;color:#C9A3B8;margin:0 6px}
#E .po-sous>:nth-child(1){animation-delay:.3s}#E .po-sous>:nth-child(2){animation-delay:.75s}#E .po-sous>:nth-child(3){animation-delay:.9s}#E .po-sous>:nth-child(4){animation-delay:1.35s}#E .po-sous>:nth-child(5){animation-delay:1.5s}
@keyframes poUn{to{opacity:1;transform:none}}
#E .po-scene{flex:1 1 auto!important;min-height:200px;display:flex;align-items:center;justify-content:center;margin-top:14px}
#E .po-aa{position:relative}
#E .po-mt{position:relative;z-index:2;width:168px;height:364px;border-radius:32px;background:#111;padding:5px;box-shadow:0 30px 46px -20px rgba(70,40,60,.55),0 0 0 1px rgba(255,255,255,.06) inset;cursor:pointer}
#E .po-mt.bam{animation:poBam .5s cubic-bezier(.2,1.6,.4,1) 1}
@keyframes poBam{0%{transform:scale(.92)}45%{transform:scale(1.07)}100%{transform:scale(1)}}
#E .po-di{position:absolute;top:10px;left:50%;transform:translateX(-50%);width:30%;height:15px;border-radius:10px;background:#111;z-index:9}
#E .po-ec{position:relative;width:100%;height:100%;border-radius:27px;overflow:hidden;background:#EDE3E8}
#E .po-site{position:absolute;left:0;top:0;width:390px;height:874px;transform-origin:0 0;transform:scale(var(--k,.405))}
#E .po-ap{position:absolute;inset:0;width:100%;height:100%;display:block}
#E .po-c{position:absolute;opacity:0;pointer-events:none}#E .po-c img{display:block;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3))}
#E .po-eclat{position:absolute;width:0;height:0;z-index:20;pointer-events:none}
#E .po-eclat i{position:absolute;left:0;top:0;font:normal 16px serif;color:#fff;text-shadow:0 0 8px #F7B6D2;animation:poEclat .6s ease-out forwards}
@keyframes poEclat{0%{transform:rotate(var(--a)) translate(0) scale(.4);opacity:1}100%{transform:rotate(var(--a)) translate(46px) scale(1);opacity:0}}
#E .po-av{position:absolute;inset:0;width:100%;height:100%;z-index:3;display:block}
#E .po-flash{position:absolute;inset:0;z-index:9;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 45%,#fff 0,#fff 35%,rgba(255,232,242,.9) 60%,rgba(247,182,210,0) 85%)}
#E .po-flash.on{animation:poFlash .55s ease-out 1}
@keyframes poFlash{0%{opacity:0}15%{opacity:1}100%{opacity:0}}
#E .po-onde{position:absolute;inset:0;z-index:1;border-radius:32px;pointer-events:none;border:2px solid rgba(247,182,210,.9);opacity:0}
#E .po-onde.on{animation:poOnde .7s ease-out 1}
@keyframes poOnde{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.35)}}
#E .po-reflet{position:absolute;inset:-20%;z-index:6;pointer-events:none;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,0) 44%,rgba(255,255,255,.75) 50%,rgba(255,240,248,0) 56%,transparent 60%);transform:translateX(-120%)}
#E .po-reflet.on{animation:poReflet 1.1s cubic-bezier(.3,.6,.3,1) 1}
@keyframes poReflet{to{transform:translateX(120%)}}
#E .po-flt{position:absolute;z-index:3;filter:drop-shadow(0 8px 10px rgba(60,30,50,.28));opacity:0;scale:.4;transition:opacity .5s ease,scale .5s cubic-bezier(.2,1.4,.4,1);animation:poFlotte 4.2s ease-in-out infinite}
#E .po-aa.crea .po-flt{opacity:1;scale:1}
@keyframes poFlotte{0%,100%{translate:0 0;rotate:-8deg}50%{translate:0 -10px;rotate:7deg}}
#E .po-bienv .po-bas{padding-top:14px}
/* 1 · Colle ton lien */
#E .po-champ{display:flex;align-items:center;gap:8px;height:54px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;padding:0 14px;margin-top:20px;transition:box-shadow .2s}
#E .po-champ:focus-within{box-shadow:0 0 0 2px #B5475E}
#E .po-champ input{flex:1;min-width:0;height:100%;border:0;outline:0;background:none;padding:0;margin:0;font:400 16px Jost,sans-serif!important;color:#1E1C1B}
#E .po-champ input::placeholder{color:#A49890}
#E .po-coller{display:block;width:100%;height:46px;margin-top:10px;border:0;border-radius:14px;background:#F5E6E4;color:#7A1F33;font:500 14px Jost,sans-serif;cursor:pointer}
#E .po-coller:active{transform:scale(.98)}
#E .po-err{min-height:0;font-size:13px;color:#A03A4A;line-height:1.4;margin-top:8px}#E .po-err:empty{margin:0}
#E .po-ou{font-size:12px;color:#8A817A;margin-top:16px}
#E .po-grille{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
#E .po-grille button{display:flex;align-items:center;justify-content:center;border:0;background:#fff;border-radius:99px;padding:9px 4px;font:400 13px Jost,sans-serif;color:#1E1C1B;white-space:nowrap;box-shadow:0 0 0 1px #E6DDD6;cursor:pointer;transition:background .15s,color .15s}
#E .po-grille button.on{background:#2B1D20;color:#fff;box-shadow:none}
#E .po-aide{margin-top:10px;font-size:12.5px;color:#4F4643;line-height:1.45;background:#fff;border-radius:14px;padding:0 12px;max-height:0;overflow:hidden;transition:max-height .3s,padding .3s}
#E .po-aide.on{max-height:120px;padding:10px 12px}
/* 2 · On prépare ton site : la vraie création, en plein écran */
#E .po-prep{padding:0;background:#FBF6F3;overflow:hidden}
#E .po-pont{position:absolute;inset:0}#E .po-pont iframe{width:100%;height:100%;border:0;display:block;background:#FBF6F3}
/* 3 · 4 · le compte */
#E .po-saisie{display:block;width:100%;height:54px;border-radius:16px;border:0;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;padding:0 16px;margin-top:20px;font:400 16px Jost,sans-serif!important;color:#1E1C1B;outline:0}
#E .po-saisie:focus{box-shadow:0 0 0 2px #B5475E}
#E .po-chiffres{display:block;width:100%;max-width:300px;height:62px;margin:22px auto 0;border:0;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px #E6DDD6;text-align:center;font:500 28px Jost,sans-serif!important;letter-spacing:.42em;padding:0 0 0 .42em;color:#1E1C1B;outline:0}
#E .po-chiffres:focus{box-shadow:0 0 0 2px #B5475E}#E .po-chiffres::placeholder{color:#D9D0CA}
#E .po-petit{font-size:12px;color:#8A817A;text-align:center;margin-top:12px;line-height:1.7}
#E .po-petit button{border:0;background:none;padding:0;font:inherit;color:#6B625C;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
/* 5 · Mets ton site en ligne (abonnement Apple) et « Plus tard » */
#E .po-prix{margin-top:18px;background:#fff;border-radius:20px;padding:16px;text-align:center}
#E .po-prix b{display:block;font:500 34px/1.1 'Cormorant Garamond',Georgia,serif;color:#B5475E}#E .po-prix span{font-size:13px;color:#4F4643}
#E .po-inclus{margin-top:12px;font-size:13.5px;color:#4F4643;line-height:1.8}#E .po-inclus i{font-style:normal;color:#B5475E;margin-right:6px}
#E .po-tard{text-align:left}#E .po-tard h2{margin-top:26px}
#E .po-apple{position:absolute;left:0;right:0;bottom:0;z-index:30;background:#F2F2F7;border-radius:16px 16px 0 0;padding:16px 18px calc(24px + env(safe-area-inset-bottom,0px));transform:translateY(105%);transition:transform .35s cubic-bezier(.2,.8,.2,1);font-family:-apple-system,Helvetica,sans-serif;box-shadow:0 -10px 30px -10px rgba(0,0,0,.3)}
#E .po-apple.on{transform:none}#E .po-apple .t{font-weight:600;font-size:15px}#E .po-apple .t small{font-weight:400;color:#8A817A;font-size:12px}
#E .po-apple .l{display:flex;justify-content:space-between;font-size:13px;padding:8px 0;border-bottom:1px solid #DDD}
#E .po-apple button{width:100%;height:48px;margin-top:14px;border:0;border-radius:12px;background:#0A84FF;color:#fff;font-size:15px;font-weight:600}
/* « Nouvelle sur Loginail ? » sur la page de connexion (téléphone) */
#E .po-neuve{margin-top:26px;border-radius:18px;background:#fff;padding:14px 16px;font-size:13.5px;line-height:1.5;text-align:left}
#E .po-neuve b{font-weight:500}#E .po-neuve button{display:block;margin-top:8px;padding:0;border:0;background:none;font:inherit;font-weight:500;text-decoration:underline;text-underline-offset:3px;color:inherit;cursor:pointer}
/* 6 · l'Accueil : « Ton site est en ligne ✦ » */
#E .po-fete{position:relative;margin:14px 0 6px;border-radius:22px;padding:18px 18px 16px;background:linear-gradient(155deg,#2B1D20,#5A2A36 60%,#8E3A52);color:#fff;box-shadow:0 22px 40px -24px rgba(43,29,32,.9);animation:poEntre .45s cubic-bezier(.2,.8,.2,1) both}
#E .po-fete b{display:block;font:400 25px/1.1 Italiana,'Cormorant Garamond',Georgia,serif;color:#fff;padding-right:30px}
#E .po-fete small{display:block;font-size:12.5px;opacity:.85;margin-top:6px;line-height:1.4;word-break:break-word}
#E .po-part{margin-top:12px;border:0;border-radius:99px;background:#fff;color:#2B1D20;font:500 13.5px Jost,sans-serif;padding:10px 16px;cursor:pointer}
#E .po-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;line-height:30px;padding:0;cursor:pointer}
@media (max-height:700px){#E .po-titre{margin-top:10px}#E .po-bienv h2{font-size:33px}#E .po h2{font-size:28px}#E .po-scene{margin-top:8px}#E .po>.po-prog,#E .po-haut{margin-bottom:16px}}
@media (max-width:360px){#E .po-bienv h2{font-size:31px}#E .po-sous{font-size:11px!important}#E .po-sous i{margin:0 3px}#E .po-grille button{font-size:12px}}
@media (prefers-reduced-motion:reduce){#E .po.entre,#E .po.entreG,#E .po-sous span,#E .po-sous i,#E .po-flt,#E .po-btn.nacre,#E .po-btn.nacre::after,#E .po-bienv h2{animation:none!important}#E .po-sous span,#E .po-sous i{opacity:1;transform:none}}`;
  document.head.appendChild(st);
})();
