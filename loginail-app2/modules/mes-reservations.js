/* ===== 12/12 (Marie : « un endroit dans Mon site pour fermer mon salon » ; « tous les mois marqués ouvert ou fermé, elle ferme janvier
   jusqu'à ce qu'elle décide de l'ouvrir » ; « un groupe exprès » ; « dans Accueil, lui rappeler quand elle a toujours pas ouvert décembre ») =====
   Maquette qui fait foi : tel/fermer-resa-1212 (« Après »), validée : « c'est bon, tu peux tout mettre en ligne et tu peux coder ».
   1) Mon site : un groupe « Mes réservations » tout en haut (avant « Ce que je propose ») :
      Réservation en ligne (le MÊME interrupteur que Réglages : data-a="resa-sw", resa-coupee.js) · Mes mois ouverts · Fermer quelques jours · Clientes par jour.
      Coupée → les 3 lignes du dessous pâlissent. Sans Loginail Plus : la seule ligne « Réservation en ligne » avec « Plus ».
   2) Mes mois ouverts : les 12 mois à venir, un interrupteur chacun. Fermés = sites.donnees.moisFermes ["2027-01", …], rangé dans le brouillon
      du site comme resaCoupee (il part tout seul au serveur, app2.js pousseSite). Le site n'en propose aucun jour (resa-simu.js) ; le serveur refuse (sql/60).
   3) Réglages › Avec Loginail Plus : « Mes mois ouverts » et « Fermer quelques jours » sous « Clientes par jour ».
   4) Accueil : un mois fermé qui commence dans 7 jours ou moins (ou le mois en cours fermé) → la carte « Janvier est fermé sur ton site » ; × = cachée 2 jours.
   5) window.__moisFerme(date) : sert aux autres écrans ; 15/12 (Marie) : « Partager mes dispos » et Mes dispos montrent QUAND MÊME les heures libres d’un mois fermé. */
(function () {
  const MOISN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const cleM = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  const debutM = (k = 0) => { const a = new Date(); return new Date(a.getFullYear(), a.getMonth() + k, 1); };
  const br = () => (typeof brouillon === "function" && brouillon()) || {};
  const fermes = () => { const b = br(), l = Array.isArray(b.moisFermes) ? b.moisFermes : S.site && S.site.donnees && S.site.donnees.moisFermes; return Array.isArray(l) ? l : []; };
  window.__moisFerme = d => { try { return fermes().includes(cleM(new Date(d))); } catch (e) { return false; } };
  /* on ne garde que les mois à venir (un mois passé n'a plus de sens) */
  const ecrit = l => { const min = cleM(debutM()), L = [...new Set(l)].filter(k => k >= min).sort(), b = br();
    if (L.length) b.moisFermes = L; else delete b.moisFermes;
    localStorage.setItem("loginail-brouillon", JSON.stringify(b));
    if (S.site) { S.site.donnees = Object.assign({}, S.site.donnees); if (L.length) S.site.donnees.moisFermes = L; else delete S.site.donnees.moisFermes; } };
  const pro = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  const resaOn = () => !!S.site && !(window.__resaCoupee && window.__resaCoupee());
  const Maj = s => s.charAt(0).toUpperCase() + s.slice(1);
  const MOIS12 = () => Array.from({ length: 12 }, (_, i) => debutM(i));
  const nomM = d => Maj(MOISN[d.getMonth()]) + (d.getMonth() === 0 && d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : "");
  /* ce qu'on lit sur la ligne : « Tous » ; « Jusqu'à janvier » (ouverts d'affilée, puis tout fermé) ; sinon « 3 fermés » */
  function resume() {
    const f = fermes(), ouv = MOIS12().map(d => !f.includes(cleM(d)));
    if (ouv.every(Boolean)) return "Tous";
    if (!ouv.some(Boolean)) return "Tous fermés";
    const der = ouv.lastIndexOf(true);
    if (ouv.slice(0, der + 1).every(Boolean)) return "Jusqu’à " + MOISN[MOIS12()[der].getMonth()];
    const n = ouv.filter(x => !x).length; return n + " fermé" + (n > 1 ? "s" : "");
  }
  const maxTxt = () => { const m = S.profil && S.profil.max_clientes; if (!Array.isArray(m) || m.every(x => x == null)) return "";
    return m.every(x => x === m[0]) ? m[0] + " max" : "Selon le jour"; };

  /* ---------- les lignes (mêmes habits que v9-ecrans.js) ---------- */
  const I = {
    resa: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5l2 2 4-4"/>',
    mois: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    jours: '<circle cx="12" cy="12" r="8.5"/><path d="M6.5 17.5l11-11"/>',
    max: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8M16 8h5M18.5 5.5v5"/>',
    cad: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>' };
  const ico = (k, t = 18) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const ligne = (k, t, at, droite, cl = "") => `<div class="v9l${cl}"${at}><div class="v9l-ico">${ico(k)}</div><div class="v9l-txt"><b>${t}</b></div>${droite}</div>`;
  const val = v => (v ? `<span class="v9l-val mr-v">${esc(v)}</span>` : "") + CHEV;
  const lMois = (cl = " mr-dep") => ligne("mois", "Mes mois ouverts", ' data-mr="mois" role="button"', val(resume()).replace("mr-v", "mr-v mr-vm"), cl);
  const lJours = (cl = " mr-dep") => ligne("jours", "Fermer quelques jours", ' data-mr="jours" role="button"', CHEV, cl);

  function groupe() {
    if (!pro()) return `<h2 class="v9l-k mr-k">Mes réservations</h2><div class="v9l-liste">${ligne("resa", "Réservation en ligne", " data-pro-ouvre role=\"button\"", `<span class="v9l-plus">${ico("cad", 13)}Plus</span>`)}</div>`;
    const on = resaOn();
    return `<h2 class="v9l-k mr-k">Mes réservations</h2><div class="v9l-liste mr-l${on ? "" : " mr-off"}">
${ligne("resa", "Réservation en ligne", "", `<span class="v9l-sw"><button class="sw${on ? " on" : ""}" data-a="resa-sw" aria-label="Réservation en ligne"></button></span>`, " fixe")}
${lMois()}${lJours()}${ligne("max", "Clientes par jour", ' data-mr="max" role="button"', val(maxTxt()), " mr-dep")}</div>`;
  }

  const st = document.createElement("style");
  st.textContent = `#E .mr-l .mr-dep{transition:opacity .25s ease}
#E .mr-l.mr-off .mr-dep{opacity:.4}
#E .mr-ch{margin-top:16px;border-radius:18px;background:#fff;overflow:hidden}
#E .mr-m{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;padding:10px 16px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
#E .mr-m + .mr-m{border-top:1px solid rgba(30,28,27,.07)}
#E .mr-m b{flex:1;font-weight:500;font-size:16px}
#E .mr-m small{font-size:13px;opacity:.55;transition:opacity .2s,color .2s}
#E .mr-m.off small{opacity:1;color:#A04A4A}
#E .mr-m .sw{pointer-events:none}
#E .mr-acc .urs-x{z-index:2}
#E .mr-acc .urs{margin-bottom:12px}`;
  document.head.appendChild(st);

  /* ---------- 1 · Mon site ---------- */
  const si0 = VUES.si;
  VUES.si = () => { const h = si0(); if (!S.user || h.includes("mr-k")) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const k = [...f.querySelectorAll(".v9l-k")].find(x => /Ce que je propose/.test(x.textContent)); if (!k) return h;
    k.insertAdjacentHTML("beforebegin", groupe()); return f.innerHTML; };

  /* ---------- 3 · Réglages › Réservation en ligne : la fenêtre (fleches-reglages.js, V9FEN["fl-resa-sw"]) reçoit les 2 lignes sous « Clientes par jour » ---------- */
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(), F = window.V9FEN; if (!S.user || !pro() || !S.site || !F) return h;
    const w = F["fl-resa-sw"]; if (w && typeof w[2] === "string" && !w[2].includes('data-mr="mois"')) w[2] = w[2].replace(/<\/div>\s*$/, lMois("") + lJours("") + "</div>");
    return h; };

  /* ---------- 2 · la fenêtre des mois ---------- */
  const lm = (d, f) => { const k = cleM(d), off = f.includes(k);
    return `<button class="mr-m${off ? " off" : ""}" data-mr="bascule" data-k="${k}" role="switch" aria-checked="${!off}"><b>${nomM(d)}</b><small>${off ? "Fermé" : "Ouvert"}</small><span class="sw${off ? "" : " on"}"></span></button>`; };
  function feuille() {
    const f = fermes();
    ouvre(`<h3>Mes mois ouverts</h3><div class="sous">Un mois fermé : tes clientes ne peuvent rien réserver ce mois-là sur ton site, jusqu’à ce que tu l’ouvres.</div>
<div class="mr-ch">${MOIS12().map(d => lm(d, f)).join("")}</div>`);
  }
  const caché = k => { try { return +localStorage.getItem("loginail-mf-cache-" + k) > Date.now(); } catch (e) { return false; } };

  /* ---------- 4 · Accueil ---------- */
  function aRappeler() {
    if (!pro() || !resaOn()) return null;
    const f = fermes(), now = new Date();
    for (const i of [0, 1]) { const d = debutM(i), k = cleM(d);
      if (f.includes(k) && (i === 0 || (d - now) / 864e5 <= 7) && !caché(k)) return d; }
    return null;
  }
  const IC = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4M9.5 13.5l5 5M14.5 13.5l-5 5"/></svg>';
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!S.user) return h; const d = aRappeler(); if (!d || h.includes("mr-acc")) return h;
    const c = `<div class="urs-w mr-acc"><button class="urs rappel" data-mr="acc" data-k="${cleM(d)}"><span class="ic">${IC}</span><span class="t"><b>${Maj(MOISN[d.getMonth()])} est fermé sur ton site</b><small>Tes clientes ne peuvent pas encore réserver</small></span></button><button class="urs-x" data-mr="acc-x" data-k="${cleM(d)}" aria-label="Cacher 2 jours">×</button></div>`;
    const f = document.createElement("div"); f.innerHTML = h; const haut = f.querySelector(".v-haut");
    if (haut) haut.insertAdjacentHTML("afterend", c); else f.insertAdjacentHTML("afterbegin", c);
    return f.innerHTML; };

  /* ---------- 6 · 16/12 (Marie : « quand réservation en ligne est en off, il n'y a rien qui s'affiche, et quand il est en on, les trucs défilent ») ----------
     Mon site › Mes réservations ET Réglages › Réservation en ligne : coupée = seule la ligne de l'interrupteur reste (avant : les lignes pâlissaient) ;
     ouverte = Qui peut réserver, Mes mois ouverts, Fermer quelques jours, Clientes par jour se déroulent sous l'interrupteur.
     On regarde l'écran après chaque dessin : l'animation ne se joue que si elle vient de changer l'interrupteur à cet endroit-là. */
  const st2 = document.createElement("style");
  st2.textContent = `#E .mr-plie{display:none!important}`;
  document.head.appendChild(st2);
  const VU = {};   /* « si » (Mon site) / « fen » (la fenêtre de Réglages) → ouverte ou non au dernier coup d'œil */
  const DUR = 320, COURBE = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres d'iOS, sans rebond */
  const doux = matchMedia("(prefers-reduced-motion: reduce)");
  const deroule = (lignes, ouvre_) => {
    lignes.forEach((l, i) => {
      if (l._mrAn) { l._mrAn.forEach(a => a.cancel()); l._mrAn = null; }
      l.classList.remove("mr-plie");
      if (doux.matches) { if (!ouvre_) l.classList.add("mr-plie"); return; }
      /* les lignes ont une hauteur mini (60 px) et du rembourrage : on les replie aussi, sinon elles ne descendent pas sous 60 px */
      const c = getComputedStyle(l), h = l.offsetHeight + "px";
      const haut = [{ height: h, minHeight: h, paddingTop: c.paddingTop, paddingBottom: c.paddingBottom, opacity: 1 }],
        bas = [{ height: "0px", minHeight: "0px", paddingTop: "0px", paddingBottom: "0px", opacity: 0 }];
      l.style.overflow = "hidden";
      const a = l.animate(ouvre_ ? bas.concat(haut) : haut.concat(bas), { duration: DUR, easing: COURBE, delay: ouvre_ ? i * 25 : 0 , fill: "backwards" });
      const t = l.querySelector(".v9l-ico,.v9l-txt"), b = t && t.parentNode.animate([{ transform: "translateY(" + (ouvre_ ? -8 : 0) + "px)" }, { transform: "translateY(" + (ouvre_ ? 0 : -8) + "px)" }], { duration: DUR, easing: COURBE, delay: ouvre_ ? i * 25 : 0, fill: "backwards" });
      l._mrAn = [a, b].filter(Boolean);
      a.onfinish = () => { l._mrAn = null; l.style.overflow = ""; if (!ouvre_) l.classList.add("mr-plie"); if (b) b.cancel(); };
    });
  };
  function plie() {
    const vus = {};
    E.querySelectorAll('[data-a="resa-sw"]').forEach(sw => {
      const liste = sw.closest(".v9l-liste"), moi = sw.closest(".v9l"); if (!liste || !moi || sw.hidden) return;
      const ou = liste.closest(".v9sh") ? "fen" : "si", on = sw.classList.contains("on");
      const lignes = [...liste.children].filter(l => l !== moi && l.classList.contains("v9l") && !l.hasAttribute("data-rc"));
      vus[ou] = 1;
      if (VU[ou] === undefined || VU[ou] === on) lignes.forEach(l => { if (!l._mrAn) l.classList.toggle("mr-plie", !on); });
      else deroule(lignes, on);
      VU[ou] = on;
    });
    Object.keys(VU).forEach(k => { if (!vus[k]) delete VU[k]; });   /* l'endroit a disparu (autre onglet, fenêtre fermée) : au retour, pas d'animation */
  }
  /* appelé juste après le dessin, avant que l'écran s'affiche (pas d'éclair des lignes) ; on ne change que des classes : ça ne se relance pas */
  new MutationObserver(() => { try { plie(); } catch (e) { console.warn(e); } }).observe(E, { childList: true, subtree: true });

  /* ---------- les touchers ---------- */
  /* « Fermer mon salon » et « Clientes par jour » existent déjà (suite.js, jour-complet.js) : on les ouvre avec un bouton éphémère */
  const declenche = at => { const b = document.createElement("button"); b.hidden = true; Object.assign(b.dataset, at); E.appendChild(b); b.click(); b.remove(); };
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("[data-mr]"); if (!a) return;
    e.stopPropagation(); e.preventDefault();
    const k = a.dataset.mr;
    if (a.classList.contains("mr-dep") && a.closest(".mr-off")) return dit("Ouvre d’abord la réservation en ligne");
    if (k === "mois" || k === "acc") return feuille();
    if (k === "jours") return declenche({ su: "conges", mois: "1" });
    if (k === "max") return declenche({ jc: "reglage" });
    if (k === "acc-x") { try { localStorage.setItem("loginail-mf-cache-" + a.dataset.k, String(Date.now() + 2 * 864e5)); } catch (x) {}
      const w = a.closest(".mr-acc"), fin = () => { rendu(); dit("Je te le redis dans 2 jours"); };
      if (w && w.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) { const an = w.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 200, easing: "ease-in" }); an.onfinish = fin; } else fin(); return; }
    if (k === "bascule") {
      const f = fermes().slice(), m = a.dataset.k, ferme_ = !f.includes(m), d = new Date(+m.slice(0, 4), +m.slice(5) - 1, 1);
      ecrit(ferme_ ? f.concat(m) : f.filter(x => x !== m));
      a.classList.toggle("off", ferme_); a.setAttribute("aria-checked", String(!ferme_));
      a.querySelector(".sw").classList.toggle("on", !ferme_); a.querySelector("small").textContent = ferme_ ? "Fermé" : "Ouvert";
      E.querySelectorAll(".mr-vm").forEach(x => x.textContent = resume());
      E.querySelectorAll(".mr-acc").forEach(x => x.remove());   /* l'Accueil se redessine au prochain passage */
      return dit(ferme_ ? `${nomM(d)} fermé sur ton site` : `${nomM(d)} ouvert : tes clientes peuvent réserver ✓`);
    }
  }, true);
})();
