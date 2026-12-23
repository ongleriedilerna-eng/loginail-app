/* ===== 05/12 (Marie : « tu m'as toujours pas mis la maquette v9 comme je la vois dans mon téléphone ») · ACCUEIL = LA MAQUETTE v9 =====
   Référence : maquettes/v9-apple-2027-0312/index.html?seul (onglet Accueil). Chargé juste avant fix-planning.js.
   Ne change que le dessin et les textes fixes : chaque bouton garde ses data-… et ses écouteurs d'avant.
   1 · la page : cartes à 16 px du bord, titres à 20 px, grand titre « Jeudi 3 décembre » en 34 px (comme la maquette, il passe à la ligne s'il le faut)
   2 · la carte « Prochain rendez-vous » : toujours ce titre ; l'heure et le rond sur la même ligne ; le rond de la maquette (anneau simple)
       qui dit « 25 min » ; plus loin dans la journée « 2 h 15 » sur une ligne (05/12) ; un autre jour « 4 / demain » (jamais « 8h59 »)
   3 · « À faire », « Elles devraient revenir », « Demain », « Raccourcis » : les tailles et les textes de la maquette */
(function () {
  if (typeof VUES === "undefined" || !VUES.acc) return;
  const JC = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const CHEV = '<svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const R = 35, TOUR = 2 * Math.PI * R;   /* l'anneau de la maquette : viewBox 80, rayon 35, trait 5 */
  const anneau = () => `<svg viewBox="0 0 80 80" aria-hidden="true"><circle class="eg-f" cx="40" cy="40" r="${R}"/><circle class="eg-v" cx="40" cy="40" r="${R}" stroke-dasharray="${TOUR.toFixed(1)}" stroke-dashoffset="${TOUR.toFixed(1)}" transform="rotate(-90 40 40)"/></svg><b></b><span></span>`;

  /* ---------- le rond : ce qu'il écrit ---------- */
  function texteRond(deb, now) {
    const d = new Date(deb), mn = Math.max(0, Math.round((deb - now) / 60000));
    /* 07/12 (Marie : « je veux pas "mardi 8", je veux les heures et le temps qu'il reste à côté de la prochaine cliente ») :
       un autre jour aussi, le rond dit le temps qui reste : « 15 h 20 » jusqu'à 24 h, puis « 2 j » et « 4 h » dessous */
    /* 12/12 (Marie : « 2 j 12 h, ça fait pas beau ») : un autre jour, un gros chiffre et « jours » dessous, comme « 25 / min » ;
       on compte en jours du calendrier (samedi soir pour lundi = « 2 jours »), plus d'heures */
    if (mn >= 1440) { const n0 = new Date(now), j = Math.max(1, Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(n0.getFullYear(), n0.getMonth(), n0.getDate())) / 864e5)), mot = j > 1 ? "jours" : "jour";
      return { b: String(j), s: mot, lab: "dans " + j + " " + mot + ", " + JC[d.getDay()] + " " + d.getDate() + " à " + hFr(d) }; }
    if (mn < 60) return { b: String(mn), s: "min", lab: "dans " + mn + " min" };
    const h = Math.floor(mn / 60), m = mn % 60;
    /* 05/12 (Marie : « il y a marqué 2 heures et en bas 22 minutes, il faut l'écrire d'une seule traite ») : « 2 h 22 » sur une ligne, rien dessous */
    return { b: h + " h" + (m ? " " + String(m).padStart(2, "0") : ""), s: "", lab: "dans " + h + " h" + (m ? " " + String(m).padStart(2, "0") : "") };
  }
  const hFr = d => d.getMinutes() ? `${d.getHours()} h ${String(d.getMinutes()).padStart(2, "0")}` : `${d.getHours()} h`;
  /* 12/12 (Marie, vidéo) : l'Accueil se redessine (à l'ouverture après la « photo », chaque minute, après un rechargement) ; le nouveau rond
     repartait vide et se remplissait à chaque fois. Un rond neuf se pose directement à sa place ; seul le temps qui passe le fait bouger. */
  function metRonds() {
    const now = Date.now();
    document.querySelectorAll("#E .eg-rond[data-deb]").forEach(r => {
      const deb = +new Date(r.dataset.deb), dep = +new Date(r.dataset.dep || deb - 7200000), t = texteRond(deb, now);
      const autre = deb - now > 864e5;
      /* la part de l'anneau : le temps qui reste depuis la fin de la cliente d'avant (sinon 2 h avant) ; plus d'un jour : anneau plein */
      const f = autre ? 1 : Math.max(0, Math.min(1, (deb - now) / Math.max(60000, deb - dep)));
      const b = r.querySelector("b"), s = r.querySelector("span"), v = r.querySelector(".eg-v");
      const neuf = !b.textContent; if (neuf) v.style.transition = "none";
      if (b.textContent !== t.b) b.textContent = t.b;
      if (s.textContent !== t.s) s.textContent = t.s;
      b.classList.toggle("eg-long", t.b.length > 3);
      b.classList.toggle("eg-hm", t.b.length > 4);   /* « 2 h 22 » : un peu plus petit pour tenir dans l'anneau */
      b.classList.toggle("eg-hm2", t.b.length > 6);   /* « 12 h 05 » : encore un peu plus petit */
      v.setAttribute("stroke-dashoffset", (TOUR * (1 - f)).toFixed(1));
      if (neuf) { v.getBoundingClientRect(); v.style.removeProperty("transition"); }
      r.classList.toggle("eg-vite", !autre && deb - now <= 600000);   /* 10 min avant : l'anneau passe au rouge (de l'appli, pas dans la maquette) */
      r.setAttribute("aria-label", t.lab);
    });
  }
  new MutationObserver(() => { if (document.querySelector("#E .eg-rond[data-deb] b:empty")) metRonds(); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(metRonds, 20000); document.addEventListener("visibilitychange", () => { if (!document.hidden) metRonds(); });

  /* ---------- l'Accueil, après v9.js et fix-accueil.js ---------- */
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); let f;
    try { f = document.createElement("div"); f.innerHTML = h; } catch (e) { return h; }
    try {
      const q = s => f.querySelector(s);
      /* la carte : « Prochain rendez-vous » toujours (la maquette) ; l'heure à gauche, le rond à droite */
      const pc = q(".v-prochain:not(.fa-vide)");
      if (pc) {
        const lab = pc.querySelector(".v-lab"), g = pc.querySelector(".v-grand"), vr = pc.querySelector(".v-rond");
        if (lab) lab.textContent = "Prochain rendez-vous";
        const haut = document.createElement("div"); haut.className = "eg-haut";
        const gauche = document.createElement("div"); if (lab) gauche.appendChild(lab); if (g) gauche.appendChild(g); haut.appendChild(gauche);
        const r = document.createElement("div"); r.className = "eg-rond";
        if (vr) { r.dataset.deb = vr.dataset.debut || ""; r.dataset.dep = vr.dataset.depuis || ""; r.setAttribute("aria-label", vr.getAttribute("aria-label") || ""); vr.remove(); }
        else { const x = (S.rdv || []).concat(S.tous || []).find(y => y.id === pc.dataset.rdv); if (x) r.dataset.deb = x.debut; }
        /* 06/12 (Marie : « si c'est demain, faut pas le rond avec écrit 7 demain ») : un autre jour, pas de rond ; le jour se dit dans le titre,
           « Prochain rendez-vous, demain » (ou « …, mardi 8 »), l'heure en grand dessous comme d'habitude */
        /* 07/12 : un autre jour aussi, le rond du temps qui reste (plus de « Prochain rendez-vous, mardi 8 » ni de petit calendrier) */
        r.setAttribute("role", "img"); r.innerHTML = anneau(); haut.appendChild(r);
        pc.prepend(haut);
        /* « Pose gel, remplissage, 45 € » */
        pc.querySelectorAll(".v-cli small").forEach(s => { s.textContent = s.textContent.replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase()); });
      }
      /* la flèche des lignes : celle de la maquette (9 × 15, trait de 2) */
      f.querySelectorAll(".v9-chev").forEach(c => { c.innerHTML = CHEV; });
      /* « À faire » : les mots de la maquette */
      f.querySelectorAll('[data-v9-glisse] .v9-av[data-a="ms-legal"] .v9-tx span').forEach(s => { if (/quand tu as 2 minutes/i.test(s.textContent)) s.textContent = "Quand tu as 2 minutes"; });
      /* « Elles devraient revenir » : « 51 jours de retard », « dans 1 jour » (jamais « j ») */
      f.querySelectorAll(".rv2-p small").forEach(x => { x.textContent = x.textContent.replace(/(\d+) j\b/, (m, n) => n + (n === "1" ? " jour" : " jours")); });
      /* Raccourcis : la phrase de la maquette */
      f.querySelectorAll('.v9-av[data-v9="dispos"] .v9-tx span').forEach(s => { s.textContent = "Ta story de la semaine ou du mois, en 1 clic"; });
      return f.innerHTML;
    } catch (e) { console.error(e); return h; }
  };

  /* ---------- les fenêtres qui s'ouvrent depuis l'Accueil (cloche, « ? », avis Google, anniversaires, fête) ----------
     Le haut des fenêtres de la maquette : titre à gauche (24 px), petite phrase dessous, croix grise ronde en haut à droite.
     Seulement les fenêtres de l'Accueil (« Partager mes dispos », « En attente », « Mes infos légales », « Mon bilan » et la fiche
     du rendez-vous appartiennent à d'autres écrans : on n'y touche pas). */
  const JC2 = ["Dim.", "Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam."], MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const LOUPE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>';
  const MIENNES = /^(Réservations en ligne|L’assistante Loginail|Besoin d’aide \?|Demande des avis Google|Avis Google|Anniversaire|\d+ anniversaires|C’est la fête|La fête du jour)/;
  const accOn = () => { const v = E.querySelector(":scope>.vue.on"); return !!v && v.dataset.p === "acc"; };
  const sansAcc = t => String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const presta = t => String(t || "").replace(/\s+-\s+(\S)/g, (m, l) => ", " + l.toLowerCase());
  const initiales = (r, nom) => { const c = (r && r.clientes) || (r && (S.clientes || []).find(x => x.id === r.cliente_id));
    const p = String((c && c.prenom) || "").replace(/^@+/, "").trim(), n = String((c && c.nom) || "").trim();
    return ((p[0] || "") + (n[0] || "")).toUpperCase() || String(nom || "?").trim().split(/\s+/).map(x => x[0] || "").join("").slice(0, 2).toUpperCase(); };

  /* la cloche : « Emma Petit / Sam. 12 déc., 11 h, Pose gel, remplissage », les initiales, la flèche ; en haut « 5 nouvelles » */
  function cloche(fc) {
    const l = fc.querySelector(".v-cl-liste"), sous = fc.querySelector(":scope>.sous"); if (!l) return;
    const tous = (S.rdv || []).concat(S.cloche || [], S.tous || []); let n = 0, a = 0;
    const L = [...l.querySelectorAll(".v-l[data-rdv]")].map(x => { const id = x.dataset.rdv, r = tous.find(y => String(y.id) === id), annul = x.classList.contains("v-annul");
      if (annul) a++; else n++;
      const nom = r ? nomRdv(r) : ((x.querySelector(".v-t") || {}).firstChild || {}).textContent || "";
      let sous2 = "";
      if (r) { const d = new Date(r.debut), t = presta(titreRdv(r)); sous2 = `${JC2[d.getDay()]} ${d.getDate()} ${MC[d.getMonth()]}, ${hFr(d)}${t ? ", " + t : ""}`; }
      return `<div class="v9-r"><div class="v9-av eg-cl${annul ? " eg-annul" : ""}" data-rdv="${esc(id)}" role="button" tabindex="0"><span class="eg-init">${esc(initiales(r, nom))}</span><div class="v9-tx"><b>${esc(nom)}</b>${sous2 ? `<span>${esc(sous2)}</span>` : ""}${annul && r && r.garantie_etat === "du" ? `<span class="eg-prel">Trop tard : tu peux prélever ${esc(euros(+r.garantie))}</span>` : ""}</div>${annul ? '<span class="v9-val eg-rouge">Annulé</span>' : ""}<span class="v9-chev">${CHEV}</span></div></div>`; });
    l.outerHTML = `<div class="v9-liste eg-liste eg-cloche">${L.join("")}</div>`;   /* eg-cloche : un appui = le planning (modules/agenda-vues.js, 07/12) */
    if (sous && (n || a)) sous.textContent = [n ? `${n} nouvelle${n > 1 ? "s" : ""}` : "", a ? `${a} annulée${a > 1 ? "s" : ""}` : ""].filter(Boolean).join(", ");
  }
  /* « ? » : 05/12 (Marie : « on met directement Écrire sur WhatsApp ») : plus de questions toutes prêtes, une vraie personne répond.
     Le message est déjà écrit avec son prénom et son salon (comme « Besoin d’aide ? » de la maquette v9). */
  function aide(fc) {
    const x = fc.querySelector(":scope>.fe-x");
    fc.innerHTML = `<h3>Besoin d’aide ?</h3><div class="sous">On te répond vite, sur WhatsApp</div>
      <div class="eg-msg eg-aide-msg">${esc(window.__aideMsg ? window.__aideMsg() : "Bonjour Loginail, j’ai une question :")}</div>
      <button class="eg-gros" data-ai="autre">Écrire sur WhatsApp</button>`;
    if (x) fc.prepend(x);
  }
  document.addEventListener("input", e => { const i = e.target; if (!i || !i.matches || !i.matches("#E .fc [data-eg-aide]")) return;
    const v = sansAcc(i.value.trim()), fc = i.closest(".fc"); let vu = 0;
    fc.querySelectorAll(".eg-faq details").forEach(d => { const ok = !v || sansAcc(d.textContent).includes(v); d.hidden = !ok; if (ok) vu++; if (v.length > 3 && ok) d.open = true; });
    const r = fc.querySelector(".eg-rien"); if (r) r.hidden = !!vu; }, true);
  /* les avis Google : sans lien de fiche, la maquette ouvre directement le réglage (le lien et le message) */
  function avisForm(fc) {
    const so = fc.querySelector(":scope>.sous"); if (so) so.textContent = "Chaque soir, après ta dernière cliente";
    const li = fc.querySelector("#av-lien"), tx = fc.querySelector("#av-tx");
    if (li) { const lab = li.previousElementSibling, ch = document.createElement("div"); ch.className = "eg-champ";
      li.before(ch); const lb = document.createElement("label"); lb.setAttribute("for", "av-lien"); lb.textContent = "Le lien de ta fiche Google"; ch.append(lb, li);
      if (lab && lab.classList.contains("lab2")) lab.remove(); li.classList.remove("champ"); if (!/✓/.test(li.placeholder)) li.placeholder = "Colle ton lien ici"; }
    if (tx) { const lab = tx.previousElementSibling; if (lab && lab.classList.contains("lab2")) { lab.className = "eg-h2"; lab.textContent = "Ton message"; } tx.classList.remove("champ"); tx.classList.add("eg-msg"); }
    fc.querySelectorAll(":scope>.sous").forEach((s, i) => { if (!i) return; s.className = "eg-astuce"; s.removeAttribute("style"); s.textContent = s.textContent.replace(/\s·\s/g, ", ").replace(/\s›\s/g, ", puis "); });
    const loi = fc.querySelector(".avg-loi"); if (loi) loi.className = "eg-astuce";
    const ok = fc.querySelector('[data-av="ok"]'); if (ok) { ok.className = "eg-gros"; ok.removeAttribute("style"); }
    const lt = fc.querySelector(".lien-t"); if (lt) lt.className = "eg-doux";
  }
  /* la petite carte sous « Elles devraient revenir » (reviennent.js) : des virgules, jamais « · » */
  const sansPoints = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!/\s·\s/.test(n.nodeValue)) continue; const q = n.parentNode && n.parentNode.closest && n.parentNode.closest(".q");
      n.nodeValue = q ? presta(n.nodeValue.replace(/\s·\s(\S)/g, (m, l) => ", " + l.toLowerCase())) : n.nodeValue.replace(/\s·\s/g, ", "); } };
  /* 06/12 (Marie : « dans Accueil, c'est beaucoup trop bas… il faut que tout soit au même niveau que Décembre, Clientes et Réglages ») :
     la date tient sur UNE ligne, comme les titres des autres onglets ; seulement si elle est trop longue pour l'écran, elle rétrécit juste ce qu'il faut */
  const TT = 28.33;
  const uneLigne = () => {
    const h = E.querySelector(':scope>.vue.on[data-p="acc"] .v-haut .tete h1'); if (!h) return;
    /* la place : la largeur de l'écran moins ses marges (16 px de chaque côté + 4 px des titres) ; le titre ne doit jamais l'élargir */
    const v = h.closest(".vue"), cs = getComputedStyle(v);
    const dispo = Math.floor(v.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4), cle = h.textContent + "|" + dispo;
    if (dispo <= 0 || h.dataset.egL === cle) return;
    h.style.removeProperty("font-size"); h.style.removeProperty("line-height");
    const r = document.createRange(); r.selectNodeContents(h);
    const besoin = Math.ceil(r.getBoundingClientRect().width), t = besoin > dispo ? Math.floor(TT * dispo / besoin * 10) / 10 : 0;
    if (t) { h.style.setProperty("font-size", t + "px", "important"); h.style.setProperty("line-height", (t * 1.296).toFixed(1) + "px", "important"); }
    h.dataset.egL = cle;
  };
  const traite = () => {
    uneLigne();
    E.querySelectorAll(':scope>.vue.on[data-p="acc"] .rv2-o .rv2-c').forEach(sansPoints);
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc"); if (!fc) return;
    const h3 = fc.querySelector(":scope>h3"), t = h3 ? h3.textContent.trim() : "", aideT = t === "L’assistante Loginail" || t === "Besoin d’aide ?",
      /* 06/12 (Marie : « on avait dit qu'on mettait le WhatsApp directement ») : le « ? » est maintenant dans Réglages,
         la fenêtre « Besoin d'aide ? » (WhatsApp direct, sans questions) doit aussi s'y appliquer, pas seulement sur l'Accueil */
      a = E.classList.contains("fe") && (accOn() || aideT) && MIENNES.test(t) && !fc.querySelector(".v9s");
    /* 23/12 : pendant qu'elle se ferme, elle garde son dessin (avant, il s'enlevait tout de suite : la croix sautait à gauche, les cases perdaient leur forme) */
    if (!E.classList.contains("fe")) return;
    f.classList.toggle("eg-f", a); if (!a || fc.dataset.egVu === t + fc.childElementCount) return;
    if (t === "Réservations en ligne") cloche(fc);
    else if (t === "L’assistante Loginail" && fc.querySelector(".ai-l")) aide(fc);
    else if (t === "Demande des avis Google") { const reg = fc.querySelector('[data-av="reg"]'); if (reg && !fc.querySelector('[data-av="dem"]')) { reg.click(); return; } }
    else if (t === "Avis Google" && fc.querySelector("#av-lien")) avisForm(fc);
    fc.querySelectorAll(".v9-chev").forEach(c => { if (!c.querySelector('svg[width="9"]')) c.innerHTML = CHEV; });
    fc.dataset.egVu = t + fc.childElementCount;
  };
  new MutationObserver(() => { try { traite(); } catch (e) { console.error(e); } }).observe(E, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  /* l'écriture des titres arrive un peu après l'ouverture, et le téléphone peut tourner : on remesure */
  const remesure = () => { const h = E.querySelector('.vue[data-p="acc"] .v-haut .tete h1'); if (h) delete h.dataset.egL; uneLigne(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remesure);
  addEventListener("resize", remesure);

  /* ---------- le dessin (valeurs de la maquette v9) ---------- */
  const A = 'html.v9 body #E .vue[data-p="acc"]';
  const st = document.createElement("style"); st.id = "egal-accueil-css";
  st.textContent = `
/* 1 · la page : cartes à 16 px, titres à 20 px (la maquette) */
${A}{padding-left:16px!important;padding-right:16px!important}
${A} .v-haut .tete>div:first-child{padding:0 0 0 4px!important;min-width:0;max-width:100%;flex:1 1 100%}
/* LoginailTitre = General Sans grossie de 120 % (polices.css) : 28,33 px ici = 34 px de la maquette */
${A} .v-haut .tete h1{font:700 28.33px/36.72px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.68px!important;white-space:nowrap!important;overflow:visible!important;text-overflow:clip!important;margin:0!important;padding:2px 0 0!important;color:var(--n9-nuit)!important}
${A} .v-haut .tete h1 em{font:inherit!important;color:inherit!important;white-space:nowrap!important;display:inline!important}
${A} .v-haut .tete{margin-top:-2px!important}
${A} .v-haut .tete>.v-btns{margin-right:4px}
/* 2 · la carte « Prochain rendez-vous » */
${A} .v-prochain{margin-top:22px!important}
${A} .v-prochain .eg-haut{display:flex;align-items:center;justify-content:space-between;gap:12px}
${A} .v-prochain .eg-haut>div:first-child{min-width:0}
${A} .v-prochain .v-lab{display:block;padding:0!important;margin:0!important}
${A} .v-prochain .v-grand{margin:6px 0 0!important;padding:0!important}
${A} .v-prochain .v-grand b{font:300 44px/1 Jost,sans-serif!important;letter-spacing:-.02em!important;display:block}
${A} .eg-cal{flex:none;width:64px;margin-left:auto;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px var(--n9-trait),0 6px 16px -8px rgba(28,43,75,.25);text-align:center}
${A} .eg-cal i{display:block;font:600 11.5px/1 Jost,sans-serif;letter-spacing:.06em;font-style:normal;color:#fff;background:var(--n9-bleu);padding:6px 0 5px}
${A} .eg-cal b{display:block;font:500 30px/1 Jost,sans-serif;color:var(--n9-nuit);padding:7px 0 9px}
${A} .eg-rond{position:relative;width:78px;height:78px;flex:none;display:grid;place-items:center;align-content:center;pointer-events:none}
${A} .eg-rond svg{position:absolute;inset:0;width:100%;height:100%}
/* 10/12 (Marie : « le rond autour de l'heure est trop foncé et vénère ») : trait plus fin, bleu adouci (la couleur de l'appli mêlée à son ciel) */
${A} .eg-rond circle{fill:none;stroke-width:3.5}
${A} .eg-rond .eg-f{stroke:var(--n9-past)}
${A} .eg-rond .eg-v{stroke:color-mix(in srgb,var(--n9-bleu) 50%,var(--n9-ciel));stroke-linecap:round;transition:stroke-dashoffset .6s cubic-bezier(.2,.8,.2,1),stroke .3s}
${A} .eg-rond.eg-vite .eg-v{stroke:#E5484D}
${A} .eg-rond b{position:relative;font:500 26px/1 Jost,sans-serif!important;color:var(--n9-nuit);letter-spacing:-.02em;font-variant-numeric:lining-nums;white-space:nowrap}
${A} .eg-rond b.eg-long{font-size:22px!important}
${A} .eg-rond b.eg-hm{font-size:19px!important;letter-spacing:-.02em}
${A} .eg-rond b.eg-hm2{font-size:16px!important}
${A} .eg-rond span{position:relative;font:400 12px/1.1 Jost,sans-serif;color:var(--n9-gris);white-space:nowrap}
${A} .eg-rond span:empty{display:none}
${A} .v-prochain .v-cli{display:flex;align-items:center;gap:12px;margin-top:14px!important}
${A} .v-prochain .v-cli>div{letter-spacing:-.005em}
${A} .v-prochain .v-cli small{letter-spacing:0}
${A} .v-prochain .v-actions{display:flex;gap:10px!important;margin-top:16px!important}
${A} .v-prochain .v-actions .v-btn{flex:1;padding:0!important}
${A} .v-prochain .v-chiffres>div{border:0!important}
/* les « premiers pas » (de l'appli, pas dans la maquette) : une carte blanche comme les autres */
${A} .pp{background:#fff!important;border-radius:22px!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;margin:22px 0 0!important;padding:16px 16px 10px!important;color:var(--n9-nuit)!important}
${A} .pp.pp-bravo{padding-bottom:14px!important}
${A} .pp h3{font:500 17px/1.2 Jost,sans-serif!important;color:var(--n9-nuit)!important}
${A} .pp-h span{font:400 14px Jost,sans-serif!important;color:var(--n9-gris)!important}
${A} .pp-bar{background:var(--n9-past)!important}
${A} .pp-bar i{background:var(--n9-bleu)!important}
${A} .pp .pp-fin{font:400 14px/1.3 Jost,sans-serif!important;color:var(--n9-gris)!important}
${A} .pp .pp-x{background:var(--n9-past)!important;color:var(--n9-bleu)!important;box-shadow:none!important}
/* 3 · titres, listes, astuce */
${A} .v9-h2,${A} .rv2-k{margin:30px 4px 10px!important}
${A} .v9-astuce{padding:8px 8px 0!important;margin:0!important}
${A} .v9-liste{border-radius:22px!important}
${A} .v9-chev{display:flex;color:#B4BDCA!important;opacity:1!important}
${A} .v9-chev svg{width:9px!important;height:15px!important}
/* « Elles devraient revenir » : l'anneau de 70 px, l'initiale sur fond ciel */
${A} .rv2-l{margin:0 -16px!important;padding:2px 20px 0!important;gap:18px!important}
${A} .rv2-p{width:auto!important;min-width:70px;padding:0!important;border-radius:0!important;display:flex!important;flex-direction:column;align-items:center;gap:7px}
${A} .rv2-rd{width:70px!important;height:70px!important;margin:0!important;display:grid!important;place-items:center}
${A} .rv2-rd circle{stroke-width:2.86!important}
${A} .rv2-rd .f{stroke:var(--n9-past)!important}
${A} .rv2-p:not(.retard) .rv2-rd .v{stroke:var(--n9-bleu)!important}
${A} .rv2-av{position:relative;width:56px!important;height:56px!important;border-radius:50%;background:var(--n9-ciel)!important;display:grid!important;place-items:center;font:500 22px Jost,sans-serif!important;color:var(--n9-nuit)!important;margin:0!important;inset:auto!important}
${A} .rv2-p b{font:500 14px Jost,sans-serif!important;color:var(--n9-nuit)!important;max-width:110px}
${A} .rv2-p small{font:400 13px Jost,sans-serif!important;margin:-6px 0 0!important}
${A} .rv2-p:not(.retard) small{color:var(--n9-gris)!important}
${A} .rv2-p.on .rv2-av{box-shadow:0 0 0 2px var(--n9-nuit)}
/* les fenêtres de l'Accueil : le haut de la maquette (titre à gauche 24 px, phrase, croix grise), listes à 16 px du bord */
html.v9 body #E .feuille.eg-f{padding:7px 16px calc(env(safe-area-inset-bottom) + 40px)!important}
html.v9 body #E .feuille.eg-f .poig{margin:0 auto 11px!important;width:38px!important;height:5px!important;border-radius:3px!important;background:rgba(31,43,64,.18)!important}
html.v9 body #E .feuille.eg-f .fc>h3{font:700 20px/27.6px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.48px!important;color:var(--n9-nuit)!important;text-align:left!important;margin:0!important;padding:0 52px 0 4px!important;white-space:normal!important}
html.v9 body #E .feuille.eg-f .fc>.sous{font:400 15px/22px Jost,sans-serif!important;color:var(--n9-gris)!important;text-align:left!important;margin:3px 0 0!important;padding:0 52px 0 4px!important}
html.v9 body #E .feuille.eg-f .fc>.sous+*{margin-top:12px!important}
html.v9 body #E .feuille.eg-f .fe-x{top:22px!important;right:16px!important;width:36px!important;height:36px!important;padding:0!important;border:0!important;border-radius:50%!important;background:rgba(31,43,64,.07)!important;color:var(--n9-nuit)!important;box-shadow:none!important;font-size:0!important;display:grid!important;place-items:center!important}
html.v9 body #E .feuille.eg-f .fe-x::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
html.v9 body #E .feuille.eg-f .fe-x:active{transform:scale(.88)}
html.v9 body #E .feuille.eg-f .fc>.sous+.v9-liste{margin-top:6px!important}
/* la cloche */
html.v9 body #E .feuille.eg-f .eg-cl .eg-init{width:40px;height:40px;border-radius:50%;background:var(--n9-ciel);display:grid;place-items:center;flex:none;font:500 15px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 body #E .feuille.eg-f .eg-cl .v9-tx b{display:block;font:500 16px/20px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 body #E .feuille.eg-f .eg-cl .v9-tx span{display:block;font:400 14px/18.2px Jost,sans-serif;color:var(--n9-gris);margin-top:2px}
html.v9 body #E .feuille.eg-f .eg-cl.eg-annul .v9-tx span{text-decoration:line-through}
html.v9 body #E .feuille.eg-f .eg-cl.eg-annul .v9-tx span.eg-prel{text-decoration:none;color:var(--n9-bleu,#2F4C7A);white-space:normal}
html.v9 body #E .feuille.eg-f .eg-rouge{color:#D93A3F!important;font:400 15px Jost,sans-serif}
html.v9 body #E .feuille.eg-f .v9-chev{display:flex;color:#B4BDCA}
/* l'assistante */
html.v9 body #E .feuille.eg-f .eg-cherche{display:flex;align-items:center;gap:8px;height:40px;border-radius:12px;background:rgba(31,43,64,.06);padding:0 12px;color:var(--n9-gris);margin:4px 0 0!important}
html.v9 body #E .feuille.eg-f .eg-cherche span{display:flex}
html.v9 body #E .feuille.eg-f .eg-cherche input{flex:1;min-width:0;border:0;outline:0;background:none;font:400 17px Jost,sans-serif;color:var(--n9-nuit);padding:0;-webkit-appearance:none;appearance:none}
html.v9 body #E .feuille.eg-f .eg-cherche input::placeholder{color:#8B95A6}
html.v9 body #E .feuille.eg-f .eg-h2{font:500 20px Jost,sans-serif!important;letter-spacing:-.2px;color:var(--n9-nuit)!important;padding:30px 4px 10px!important;margin:0!important;text-transform:none!important}
html.v9 body #E .feuille.eg-f .eg-faq details{background:#fff;border-radius:16px;margin-bottom:8px;padding:0 16px;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 body #E .feuille.eg-f .eg-faq details[hidden]{display:none}
html.v9 body #E .feuille.eg-f .eg-faq summary{list-style:none;cursor:pointer;padding:14px 0;font:500 15.5px Jost,sans-serif;color:var(--n9-nuit);display:flex;justify-content:space-between;gap:10px;-webkit-user-select:none;user-select:none}
html.v9 body #E .feuille.eg-f .eg-faq summary::-webkit-details-marker{display:none}
html.v9 body #E .feuille.eg-f .eg-faq summary::after{content:"+";font:400 20px/1 Jost,sans-serif;color:var(--n9-gris);transition:transform .25s var(--n9-ressort)}
html.v9 body #E .feuille.eg-f .eg-faq details[open] summary::after{transform:rotate(45deg)}
html.v9 body #E .feuille.eg-f .eg-faq details p{font:400 14.5px/1.45 Jost,sans-serif;color:var(--n9-gris);padding:0 0 14px;margin:0;white-space:pre-line;text-align:left}
html.v9 body #E .feuille.eg-f .eg-astuce{font:400 13px Jost,sans-serif!important;color:var(--n9-gris)!important;padding:8px 8px 0!important;margin:0!important;text-align:left!important}
html.v9 body #E .feuille.eg-f .eg-faq+.eg-astuce,html.v9 body #E .feuille.eg-f .eg-rien+.eg-astuce{margin-top:6px!important}
html.v9 body #E .feuille.eg-f .eg-gros{display:block;width:100%;height:54px;margin:16px 0 8px;border:0;border-radius:27px;background:var(--n9-nuit);color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;transition:transform .12s ease-out}
html.v9 body #E .feuille.eg-f .eg-gros.clair{background:#fff;color:var(--n9-bleu);box-shadow:inset 0 0 0 1px rgba(47,76,122,.25)}
html.v9 body #E .feuille.eg-f .eg-gros:active{transform:scale(.97)}
html.v9 body #E .feuille.eg-f .eg-doux{display:block;margin:4px auto 0;border:0;background:none;font:400 15px Jost,sans-serif;color:var(--n9-gris);cursor:pointer;padding:6px 12px}
/* avis Google : le champ et le message de la maquette */
html.v9 body #E .feuille.eg-f .eg-champ{background:#fff;border-radius:16px;padding:10px 16px;box-shadow:0 1px 2px rgba(28,43,75,.04)}
html.v9 body #E .feuille.eg-f .eg-champ label{display:block;font:400 13px Jost,sans-serif;color:var(--n9-gris)}
html.v9 body #E .feuille.eg-f .eg-champ input{display:block;width:100%;box-sizing:border-box;border:0!important;outline:0;background:none!important;box-shadow:none!important;font:400 17px Jost,sans-serif;color:var(--n9-nuit);padding:3px 0 2px!important;margin:0!important;height:auto!important;border-radius:0!important}
html.v9 body #E .feuille.eg-f .eg-champ input::placeholder{color:#8B95A6}
html.v9 body #E .feuille.eg-f .eg-msg{display:block;width:100%;box-sizing:border-box;min-height:136px;border:0!important;outline:0;resize:none;background:#fff!important;border-radius:22px 22px 22px 6px!important;padding:14px 16px!important;font:400 16px/1.45 Jost,sans-serif!important;color:var(--n9-nuit)!important;box-shadow:0 1px 2px rgba(28,43,75,.04)!important;margin:0!important}
html.v9 body #E .feuille.eg-f .eg-aide-msg{min-height:0;margin-top:14px!important}
@media (prefers-reduced-motion:reduce){${A} .eg-rond .eg-v{transition:none}}
`;
  document.head.appendChild(st);
})();
