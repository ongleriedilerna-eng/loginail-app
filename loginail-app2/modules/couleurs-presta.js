/* ===== 15/12 (Marie) : « Rdv perso code couleur pour chaque truc perso et pour chaque prestation. Ça ira dans « Mes prestations » » =====
   Retouches de Marie (15/12, après essai) :
   « pour les ronds, faut qu'on puisse comprendre qu'on peut cliquer dessus » → dans la LISTE, le rond n'est plus qu'une pastille (on ne la touche pas) ;
   « quand j'ai cliqué dans Pose gel, comme pour option à côté il y a l'emoji, il faut qu'on mette la couleur » → dans la FICHE de la prestation,
     à la place du rond de l'emoji (caché pour une prestation) : le rond de SA couleur, et les 12 couleurs juste en dessous ;
   « des couleurs en rapport avec l'application […] je veux pas une couleur foncée, une couleur claire » → les 12 couleurs ont TOUTES la même force :
     celle d'un rendez-vous d'aujourd'hui (couleur de l'appli à 60 %, D254) ; seule la teinte tourne (12 teintes, 30° l'une de l'autre).
     La 1re = exactement la couleur d'aujourd'hui. Si elle change la couleur de l'appli, les 12 suivent.
   Rendez-vous perso : sous les prestations ; on touche la ligne → les 12 couleurs.
   Le Planning (Jour et Semaine) prend la couleur de la prestation ou du perso (cadenas D268 gardé).
   15/12 nuit (D306) : « Partager mes dispos » aussi (mes-dispos.js demande la couleur d'un rendez-vous à window.__couleursPresta.pour).
   Gardées sur le serveur (profils.couleurs_rdv, sql/63) + copie dans le téléphone. Chargé après perso-visible.js. */
(function () {
  const N = 12, CLE = "loginail-couleurs";
  const plat = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const S_ = () => { try { return S; } catch (e) { return null; } };
  const SB_ = () => { try { return sb; } catch (e) { return null; } };
  /* D300 · gardées sur le serveur (profils.couleurs_rdv, sql/63 : privé, lisible seulement par la pro) + une copie dans le téléphone,
     rangée par compte (deux comptes sur le même téléphone ne se mélangent pas). Sans la colonne (sql/63 pas encore lancé) : le téléphone seul. */
  const propre = g => g && typeof g === "object" && g.c && typeof g.c === "object" ? { c: Object.fromEntries(Object.entries(g.c).filter(([, v]) => Number.isInteger(v) && v >= 0 && v < N)), perso: Array.isArray(g.perso) ? g.perso.filter(x => typeof x === "string").slice(0, 60) : [], ...(g.sans === true ? { sans: true } : {}) } : null;
  let M = { c: {}, perso: [] }, QUI = null, attente = 0, sansServeur = false;
  const cleTel = () => CLE + ":" + (QUI || "?");
  function charge() {   /* une fois par compte, dès que le profil est là */
    const s = S_(), u = s && s.user && s.user.id; if (!u || u === QUI || !s.profil || !s.profil.id) return;
    QUI = u; let tel = null; try { tel = propre(JSON.parse(localStorage.getItem(cleTel()) || "null")); } catch (e) {}
    const serv = propre(s.profil.couleurs_rdv);
    M = serv || tel || { c: {}, perso: [], sans: true };   /* 19/12 soir (Marie : « je veux que ce soit que la couleur classique ») : une pro qui n'a encore rien choisi = tout son Planning dans la couleur de son appli ; elle allume « Une couleur par prestation » dans Mes prestations si elle veut */
    if (!serv && tel) envoie();   /* choisies avant que le serveur les garde : on les y met */
  }
  function envoie() {
    clearTimeout(attente); if (sansServeur) return;
    attente = setTimeout(async () => { const b = SB_(), s = S_(); if (!b || !s || !s.user || s.user.id !== QUI) return;
      try { const { data, error } = await b.from("profils").update({ couleurs_rdv: M }).eq("id", QUI).select().single();
        if (error) { if (/couleurs_rdv|column|PGRST204|42703/i.test((error.code || "") + " " + (error.message || ""))) sansServeur = true; return; }
        if (data) s.profil = data; } catch (e) {} }, 700);
  }
  const garde = () => { if (!QUI) return; try { localStorage.setItem(cleTel(), JSON.stringify(M)); } catch (e) {} envoie(); };

  /* ---------- les 12 couleurs (15/12 soir, Marie : « va dans Nuancer ton appli et regarde comment c"est dans le planning,
     tu mets les couleurs qu"il y a comme ça ») : 12 couleurs du Nuancier de mon appli (Rouge, Corail, Mandarine, Moutarde, Pistache, Menthe, Turquoise, Ciel, Pervenche, Lilas, Fuchsia, Rose bonbon),
     peintes EXACTEMENT comme un rendez-vous du Planning : la couleur à 32 % sur du blanc (--rv-fonce, agenda-vues.js). ---------- */
  /* 25/12 (D531) : les vraies teintes claires du Planning (vernis.js) : Ciel n'est plus gris. PLEIN = la même, pour la cliente en cours (écriture blanche). */
  const PAL = ["#F6BDC2", "#F2C7BF", "#F7CCB3", "#E5D5AF", "#D1DCB9", "#B7DFD0", "#B0DEE0", "#BFDDF8", "#CAD3F3", "#DFCEED", "#F4BAD2", "#F7C4DC"];
  const PLEIN = ["#C0202E", "#C24A35", "#B75219", "#916A11", "#5F7C28", "#2A8061", "#0E7D83", "#2F4C7A", "#576BBE", "#8961A5", "#B8185A", "#C2437D"];
  const calcule = () => false;
  calcule();
  /* au départ, des couleurs bien différentes les unes des autres */
  const ORDRE = [0, 6, 3, 9, 1, 7, 4, 10, 2, 8, 5, 11];
  const deNom = n => { const p = plat(n); let h = 7; for (const ch of p) h = (h * 31 + ch.codePointAt(0)) >>> 0; return h % N; };
  /* 20/12 (D356) : une taille (« Pose américaine M », réservée en ligne) prend la couleur de sa prestation (« Pose américaine ») */
  const mere = n => { try { const t = plat(String(n || "").split(" + ")[0]), l = typeof prestasDuSite === "function" ? prestasDuSite() : [];
    const p = (l || []).find(x => x && x.tailleDe && plat(x.nom) === t); return p ? p.tailleDe : null; } catch (e) { return null; } };
  const rang = n => { const k = M.c[plat(n)]; if (Number.isInteger(k)) return k; const m = mere(n); return m && Number.isInteger(M.c[plat(m)]) ? M.c[plat(m)] : deNom(n); };
  const couleur = n => PAL[rang(n)];

  /* les rendez-vous perso connus : ceux qu'elle a ajoutés ici + ceux de son Planning (pas les « Fermé… ») */
  /* 18/12 (Marie : « quand je swipe la semaine, […] il vient toujours après ») : un perso qu'on n'a encore jamais vu (« Pause déjeuner »
     la semaine d'après) recevait sa couleur seulement à l'arrivée : gris pendant le glissé, rose une fois posée.
     La semaine voisine donne maintenant ses rendez-vous (extra) : la couleur est choisie avant qu'elle ne glisse. */
  function persos(extra) {
    const vus = new Set(), out = [];
    const met = n => { const t = String(n || "").trim(), p = plat(t); if (!t || vus.has(p) || /^ferm/.test(p)) return; vus.add(p); out.push(t); };
    M.perso.forEach(met);
    const s = S_(); [s && s.rdv, extra].forEach(l => (l || []).filter(r => r && !r.cliente_id && r.statut !== "annule").forEach(r => met(r.titre)));
    return out;
  }
  function attribue(extra) {
    const s = S_(); if (!s) return;
    const LP = window.LOGI_PRESTA, noms = (s.prestations || []).filter(p => !(LP && LP.estPlus && LP.estPlus(p))).map(p => p.nom).concat(persos(extra));
    const pris = new Set(Object.values(M.c)); let neuf = false;
    noms.forEach(n => { const k = plat(n); if (!k || Number.isInteger(M.c[k])) return; const libre = ORDRE.find(i => !pris.has(i)); M.c[k] = libre === undefined ? deNom(n) : libre; pris.add(M.c[k]); neuf = true; });
    if (neuf) garde();
  }

  const CRAYON = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231E1C1B' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M15.5 5.5l3 3L9 18l-4 1 1-4z'/%3E%3C/svg%3E") center/9px no-repeat`;
  const COCHE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/contain no-repeat`;
  const st = document.createElement("style"); st.id = "couleurs-presta";
  const J = 'html.v9 body #E#E#E#E#E#E .vue[data-p="ag"] .pap .pr[data-rdv]', W = 'html.v9 body #E#E#E#E#E#E .vue[data-p="ag"] .av-g .av-b[data-rdv]';
  st.textContent = `
/* la liste : une simple pastille, comme l'emoji des options */
/* 15/12 nuit (Marie) : « direct, quand elle est dans mes prestations, il faut qu'elle puisse cliquer sur le rond […] un rond plus gros, avec un petit icône »
   → le rond (30 px) se touche directement ; un petit crayon en bas à droite dit qu'on peut le changer. */
#E .cp-pt{position:relative;flex:none;width:30px;height:30px;margin:0 14px 0 0;border-radius:50%;background:var(--cp);box-shadow:inset 0 0 0 1px rgba(30,28,27,.08);cursor:pointer;transition:transform .12s,background-color .2s;-webkit-tap-highlight-color:transparent}
#E .cp-pt::before{content:"";position:absolute;inset:-8px}
#E .cp-pt::after{content:"";position:absolute;right:-4px;bottom:-4px;width:16px;height:16px;border-radius:50%;background:#fff ${CRAYON};box-shadow:0 1px 3px rgba(30,28,27,.22)}
#E .cp-pt:active{transform:scale(.9)}
#E .cp-pt.ouvert{box-shadow:0 0 0 2px var(--v-c,#fff),0 0 0 4px var(--v-fonce,#1E1C1B)}
#E .cp-liste-p>.cp-pal{padding:6px 0 16px 0;animation:cp-in .18s ease-out both}
@media (prefers-reduced-motion:reduce){#E .cp-liste-p>.cp-pal{animation:none}}
/* les 12 couleurs (coche + contour sur la choisie) */
/* 17/12 (Marie : « la couleur sur 2 lignes, ça m'énerve », « sur une ligne et ça défile, avec les points et le trait ») :
   6 couleurs par page sur UNE ligne, on glisse pour les 6 autres ; dessous, le trait = la page ouverte, le point = l'autre (comme le Nuancier) */
/* 17/12 (Marie : « faut vraiment que ce soit aligné, là c'est très sur la gauche », puis « ça sert à rien de les espacer comme ça ») :
   les 6 couleurs gardent un petit écart régulier (16 px, moins sur un petit écran) et le groupe est CENTRÉ */
#E .cp-pal{max-width:none;container-type:inline-size}
#E .cp-pages{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;touch-action:pan-x;padding:6px 0;margin:0 -5px}
#E .cp-pages::-webkit-scrollbar{display:none}
#E .cp-page{flex:0 0 100%;display:grid;grid-template-columns:repeat(6,34px);justify-content:center;column-gap:clamp(8px,calc((100% - 214px) / 5),16px);padding:0 5px;box-sizing:border-box;scroll-snap-align:start;scroll-snap-stop:always}
#E .cp-points{display:flex;justify-content:center;align-items:center;margin:2px 0 0}
#E .cp-points button{width:16px;height:24px;border:0;padding:0;background:none;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:width .3s cubic-bezier(.2,.8,.2,1)}
#E .cp-points button::after{content:"";width:8px;height:8px;border-radius:4px;background:rgba(30,28,27,.2);transition:width .3s cubic-bezier(.2,.8,.2,1),background-color .3s}
#E .cp-points button.on{width:32px}#E .cp-points button.on::after{width:22px;background:var(--v-fonce,#1E1C1B)}
@media (prefers-reduced-motion:reduce){#E .cp-points button,#E .cp-points button::after{transition:none}}
#E .cp-pal [data-k]{position:relative;width:34px;height:34px;border-radius:50%;border:0;padding:0;background:var(--cp);box-shadow:inset 0 0 0 1px rgba(30,28,27,.08);cursor:pointer;transition:transform .12s}
#E .cp-pal [data-k]::before{content:"";position:absolute;inset:-5px}
#E .cp-pal [data-k]:active{transform:scale(.9)}
#E .cp-pal [data-k].on{box-shadow:0 0 0 2px var(--v-c,#fff),0 0 0 4px var(--v-fonce,#1E1C1B)}
#E .cp-pal [data-k].on::after{content:"";position:absolute;inset:9px;background:var(--v-fonce,#1E1C1B);-webkit-mask:${COCHE};mask:${COCHE}}
/* place étroite (petit téléphone, dans une carte) : ronds de 30 px pour garder un vrai écart entre eux */
@container (max-width:290px){#E .cp-page{grid-template-columns:repeat(6,30px);column-gap:clamp(8px,calc((100% - 190px) / 5),16px)}#E .cp-pal [data-k]{width:30px;height:30px}#E .cp-pal [data-k].on::after{inset:8px}}
/* la fiche de la prestation : le rond de sa couleur, à la place du rond de l'emoji */
#E .cs-nl .cp-rond{flex:none;align-self:center;width:46px;height:46px;margin-right:10px;border-radius:50%;background:var(--cp);box-shadow:inset 0 0 0 1px rgba(30,28,27,.08);transition:background .2s}
#E .cp-fi{margin:12px 0 4px}
#E .cp-fi .pf-lab{margin-bottom:10px}
#E .fc:has([data-cs-fam="plus"].on) :is(.cp-fi,.cp-rond){display:none}
/* les rendez-vous perso */
#E .cp-perso{margin-top:26px}
#E .cp-perso .cs-st{display:block!important}
#E .cp-l{display:flex;align-items:center;width:100%;min-height:54px;padding:0;border:0;border-bottom:1px solid rgba(30,28,27,.07);background:none;font:inherit;font-size:15px;color:inherit;text-align:left;cursor:pointer}
#E .cp-l:last-child{border-bottom:0}
#E .cp-l>span{flex:1;min-width:0;overflow-wrap:anywhere}
#E .cp-l>small{flex:none;margin-left:10px;font-size:13px;color:var(--v-doux,#8A847E)}
#E .cp-l>i{flex:none;margin-left:6px;font-style:normal;color:var(--v-doux,#8A847E);transition:transform .2s}
#E .cp-l.ouvert>i{transform:rotate(90deg)}
#E .cp-liste>.cp-pal{padding:4px 0 16px 0;animation:cp-in .18s ease-out both}
@keyframes cp-in{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){#E .cp-liste>.cp-pal{animation:none}}
#E .cp-aj{display:block;width:100%;min-height:46px;margin:10px 0 0;border:0;border-radius:16px;background:#fff;font:inherit;font-size:14.5px;color:var(--v-fonce,#1E1C1B);cursor:pointer}
#E .cp-form{display:flex;gap:8px;margin:10px 0 0}
#E .cp-form input{flex:1;min-width:0;height:46px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;padding:0 14px;font:inherit;font-size:16px;outline:0;color:inherit}
#E .cp-form input:focus{border-color:var(--v-fonce,#1E1C1B)}
#E .cp-form button{flex:none;height:46px;padding:0 18px;border:0;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:14.5px;cursor:pointer}
#E .fc:has([data-pr-q]:not(:placeholder-shown)) :is(.cp-perso,.cp-sans){display:none}
/* l'interrupteur « Une couleur par prestation » */
#E .cp-sans{margin-top:26px}
#E .cp-sans .cs-st{display:block!important}
#E .cp-sans .ligne{display:flex;align-items:center;gap:12px;min-height:62px}
#E .cp-sans .t{flex:1;min-width:0;font-size:15px}
#E .cp-sans .t small{display:block;margin-top:3px;font-size:13px;line-height:1.3;color:var(--v-doux,#8A847E)}
#E .cp-sans .sw{flex:none}
/* éteint : plus aucune couleur de prestation (les choix restent gardés) */
html.cp-sans-c #E :is(.cp-pt,.cp-phr,.cp-perso,.cp-fi,.cp-rond){display:none!important}
/* le Planning : la couleur de la prestation / du perso (passé = la même, en très pâle) */
${J}[style*="--cp"]:not(.eg-passe):not(.barre),${W}[style*="--cp"]:not(.eg-passe){background:var(--cp)!important;box-shadow:none!important}
${J}[style*="--cp"].eg-passe:not(.barre),${W}[style*="--cp"].eg-passe{background:color-mix(in srgb,var(--cp) 38%,#fff)!important}
${J}[style*="--cp"]:not(.eg-passe) :is(b,strong,span,small):not(.en-ligne),${W}[style*="--cp"]:not(.eg-passe) *{color:var(--rv-txt,#1F2B40)!important}
${W}[style*="--cp"]:not(.bloc)::after,${J}[style*="--cp"]:not(.v-bloc)::before{background:color-mix(in srgb,var(--cp) 50%,#1E1C1B)!important}
`;
  document.head.appendChild(st);

  /* ---------- le Planning ---------- */
  function nomDe(r) {
    if (!r || /^Ferm/.test(r.titre || "")) return null;
    if (!r.cliente_id) return r.titre || null;
    const s = S_(), p = s && s.prestations && s.prestations.find(x => x.id === r.prestation_id);
    return (p && p.nom) || r.titre || null;
  }
  /* 15/12 (Marie : « quand je swipe les semaines, les couleurs, elles viennent après. Pareil quand je swipe les jours ») :
     la semaine / la journée voisine qu'on fait glisser (agenda-vues.js, jour-glisse.js) n'était peinte qu'APRÈS le geste
     (ses rendez-vous ne sont pas dans S.rdv, la semaine affichée), et chaque nouveau dessin une image plus tard.
     Maintenant : la voisine est peinte au moment où elle est fabriquée (avec ses propres rendez-vous), et le Planning
     redessiné est peint avant que l'écran ne s'affiche (dans l'observateur, pas à l'image suivante). */
  function peint(racine, liste) {
    const s = S_(); if (!s || !s.rdv) return;
    const par = new Map();
    [s.tous, s.rdv, liste].forEach(l => (l || []).forEach(r => r && r.id != null && par.set(String(r.id), r)));
    const q = racine ? ".pr[data-rdv], .av-b[data-rdv]" : '.vue[data-p="ag"] .pap .pr[data-rdv], .vue[data-p="ag"] .av-g .av-b[data-rdv]';
    (racine || E).querySelectorAll(q).forEach(el => {
      const r = par.get(el.dataset.rdv); if (!r && !M.sans) return;   /* pas connu ici (semaine voisine lue à l'avance) : on garde ce qui est posé */
      const n = M.sans ? null : nomDe(r), c = n ? couleur(n) : "";
      if (el.style.getPropertyValue("--cp") !== c) { if (c) { el.style.setProperty("--cp", c); el.style.setProperty("--cp-p", PLEIN[PAL.indexOf(c)]); } else { el.style.removeProperty("--cp"); el.style.removeProperty("--cp-p"); } }
    });
  }

  /* ---------- Mes prestations ---------- */
  const PAR_PAGE = 6;
  const pal = (k, n) => `<div class="cp-pal" data-cp="${esc(n)}" role="radiogroup" aria-label="Couleur de ${esc(n)} dans ton Planning"><div class="cp-pages">${PAL.map((h, i) => `${i % PAR_PAGE === 0 ? `${i ? "</div>" : ""}<div class="cp-page">` : ""}<button type="button" role="radio" style="--cp:${h}" data-k="${i}" aria-label="Couleur ${i + 1} sur ${N}" aria-checked="${i === k}"${i === k ? ' class="on"' : ""}></button>`).join("")}</div></div>${points(k)}</div>`;
  const NB_PAGES = Math.ceil(PAL.length / PAR_PAGE);
  const points = k => NB_PAGES < 2 ? "" : `<div class="cp-points">${Array.from({ length: NB_PAGES }, (_, i) => `<button type="button" aria-label="Couleurs, page ${i + 1} sur ${NB_PAGES}"${i === Math.floor(Math.max(0, k) / PAR_PAGE) ? ' class="on" aria-current="true"' : ""}></button>`).join("")}</div>`;
  /* la page ouverte suit le doigt (trait) ; une nouvelle palette s'ouvre directement sur la page de sa couleur */
  const pageDe = z => Math.round(z.scrollLeft / Math.max(1, z.clientWidth));
  const marquePage = z => { const pts = z.parentNode.querySelector(".cp-points"); if (!pts) return; const n = pageDe(z);
    [...pts.children].forEach((b, i) => { const on = i === n; if (b.classList.contains("on") !== on) b.classList.toggle("on", on); b.setAttribute("aria-current", on ? "true" : "false"); }); };
  const posePages = () => E.querySelectorAll(".cp-pages:not([data-pose])").forEach(z => { z.dataset.pose = "1";
    const on = z.querySelector("[data-k].on"), n = on ? Math.floor(+on.dataset.k / PAR_PAGE) : 0;
    const va = () => { z.scrollLeft = n * z.clientWidth; marquePage(z); }; va(); requestAnimationFrame(va); });
  addEventListener("scroll", e => { const z = e.target; if (z && z.classList && z.classList.contains("cp-pages")) marquePage(z); }, true);
  const ligneNom = l => { const t = l.querySelector(".t"), n = t && t.firstChild; return n && n.nodeType === 3 ? n.textContent.trim() : ""; };
  function habille() {
    const fc = E.querySelector(".feuille .fc"); if (!fc) return;
    /* la liste */
    const sec = fc.classList.contains("v9-pr2") && fc.querySelector('[data-cs-sec="presta"]');
    if (sec) {
      sec.querySelectorAll(".ligne[data-cs-p]").forEach(l => {
        const n = ligneNom(l); if (!n) return;
        let b = l.querySelector(":scope>.cp-pt"); if (!b) { l.insertAdjacentHTML("afterbegin", `<i class="cp-pt" role="button" tabindex="0" aria-expanded="false"></i>`); b = l.firstElementChild; }
        b.dataset.cp = n; b.setAttribute("aria-label", "Changer la couleur de " + n);
        l.parentNode.classList.add("cp-liste-p");
      });
      const sp = sec.querySelector(":scope>.cs-sp"); if (sp && !sp.dataset.cp) { sp.dataset.cp = "1"; sp.insertAdjacentHTML("beforeend", `<span class="cp-phr"> Touche le rond pour changer sa couleur dans ton Planning.</span>`); }
      if (!sec.querySelector(".cp-sans")) sec.insertAdjacentHTML("beforeend", blocSans());
      if (!sec.querySelector(".cp-perso")) sec.insertAdjacentHTML("beforeend", blocPerso());
    }
    fc.querySelectorAll(".cp-pt[data-cp], .cp-perso .cp-l[data-cp] .cp-pt").forEach(b => { const c = couleur(b.dataset.cp || b.parentNode.dataset.cp); if (b.style.getPropertyValue("--cp") !== c) b.style.setProperty("--cp", c); });
    /* la fiche d'une prestation */
    const nl = fc.querySelector(".cs-nl"), nom = nl && nl.querySelector("[data-cs-nom]");
    if (nl && nom && fc.querySelector("[data-cs-ok]") && !nl.querySelector(".cp-rond")) {
      const n0 = nom.value.trim(), k = n0 ? rang(n0) : ORDRE.find(i => !Object.values(M.c).includes(i)) ?? 0;
      fc.dataset.cpN0 = n0; fc.dataset.cpK = k;
      nl.insertAdjacentHTML("afterbegin", `<span class="cp-rond" aria-hidden="true" style="--cp:${PAL[k]}"></span>`);
      const apres = fc.querySelector(".cs-auto") || fc.querySelector(".cs-fam") || nl.closest(".form");
      apres.insertAdjacentHTML("afterend", `<div class="cp-fi"><div class="pf-lab"><span>Sa couleur dans ton Planning</span></div>${pal(k, n0 || "cette prestation")}</div>`); posePages();
    }
  }
  /* 15/12 nuit (Marie) : « pour les filles comme moi qui ont pas envie d'avoir toutes les couleurs différentes […] je veux juste les couleurs de l'appli »
     → un interrupteur « Une couleur par prestation » sous la liste. Éteint : plus de pastilles ni de choix de couleur,
     et tout le Planning revient dans la couleur de l'appli (comme avant D300). Les couleurs choisies restent gardées pour le jour où elle le rallume. */
  const blocSans = () => `<div class="cp-sans"><div class="cs-st">Couleurs dans mon Planning</div>
      <div class="liste"><div class="ligne"><div class="t">Une couleur par prestation<small>${M.sans ? "Éteint : tout ton Planning est dans la couleur de ton appli" : "Allumé : chaque prestation a sa couleur dans ton Planning"}</small></div><button type="button" class="sw${M.sans ? "" : " on"}" data-cp-sw role="switch" aria-checked="${!M.sans}" aria-label="Une couleur par prestation"></button></div></div></div>`;
  function marque() { const h = document.documentElement; if (h.classList.contains("cp-sans-c") !== !!M.sans) h.classList.toggle("cp-sans-c", !!M.sans); }
  function blocPerso() {
    const l = persos();
    return `<div class="cp-perso"><div class="cs-st">Rendez-vous perso</div><p class="cs-sp">Ce qui bloque ton Planning sans cliente : dentiste, pause, école… Touche le rond pour choisir sa couleur.</p>
      <div class="liste cp-liste">${l.length ? l.map(n => `<button type="button" class="cp-l" data-cp="${esc(n)}" aria-expanded="false"><i class="cp-pt" aria-hidden="true" style="--cp:${couleur(n)}"></i><span>${esc(n)}</span><small>Couleur</small><i aria-hidden="true">›</i></button>`).join("") : `<div class="cp-l" style="cursor:default"><span style="color:var(--v-doux,#8A847E)">Pas encore de rendez-vous perso.</span></div>`}</div>
      <button type="button" class="cp-aj">+ Ajouter un rendez-vous perso</button></div>`;
  }
  const refait = () => { const z = E.querySelector(".feuille .fc.v9-pr2 .cp-perso"); if (z) z.outerHTML = blocPerso(); };
  function ouvrePerso(l) {
    const deja = l.classList.contains("ouvert");
    E.querySelectorAll(".cp-liste>.cp-pal").forEach(x => x.remove()); E.querySelectorAll(".cp-l.ouvert").forEach(x => { x.classList.remove("ouvert"); x.setAttribute("aria-expanded", "false"); });
    if (deja) return;
    l.classList.add("ouvert"); l.setAttribute("aria-expanded", "true"); l.insertAdjacentHTML("afterend", pal(rang(l.dataset.cp), l.dataset.cp)); posePages();
  }

  function ouvreRond(b) {
    const l = b.closest(".ligne"), deja = b.classList.contains("ouvert");
    E.querySelectorAll(".cp-liste-p>.cp-pal, .cp-liste>.cp-pal").forEach(x => x.remove());
    E.querySelectorAll(".cp-pt.ouvert, .cp-l.ouvert").forEach(x => { x.classList.remove("ouvert"); x.setAttribute("aria-expanded", "false"); });
    if (deja || !l) return;
    b.classList.add("ouvert"); b.setAttribute("aria-expanded", "true"); l.insertAdjacentHTML("afterend", pal(rang(b.dataset.cp), b.dataset.cp)); posePages();
  }
  addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("#E .ligne > .cp-pt")) { e.preventDefault(); ouvreRond(e.target); } }, true);
  addEventListener("click", e => {
    const t = e.target; if (!t.closest || !t.closest("#E .feuille")) return;
    const rd = t.closest(".ligne[data-cs-p] > .cp-pt"); if (rd) { e.preventDefault(); e.stopPropagation(); ouvreRond(rd); return; }
    const h = t.closest(".cp-pal [data-k]");
    const pt = t.closest(".cp-points button");
    if (pt) { e.preventDefault(); e.stopPropagation(); const z = pt.parentNode.parentNode.querySelector(".cp-pages"), n = [...pt.parentNode.children].indexOf(pt);
      if (z) z.scrollTo({ left: n * z.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); return; }
    if (h) { e.preventDefault(); e.stopPropagation(); const p = h.closest(".cp-pal"), k = +h.dataset.k;
      p.querySelectorAll("[data-k]").forEach(x => { const on = x === h; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); });
      const fc = p.closest(".fc");
      if (p.closest(".cp-fi")) { fc.dataset.cpK = k; const r = fc.querySelector(".cp-rond"); if (r) r.style.setProperty("--cp", PAL[k]); return; }   /* fiche : gardé à « Enregistrer » */
      const n = p.dataset.cp; M.c[plat(n)] = k; garde();
      E.querySelectorAll(`.cp-l[data-cp]`).forEach(l => { if (plat(l.dataset.cp) === plat(n)) l.querySelector(".cp-pt").style.setProperty("--cp", PAL[k]); });
      E.querySelectorAll(".ligne[data-cs-p] > .cp-pt").forEach(b => { if (plat(b.dataset.cp) === plat(n)) b.style.setProperty("--cp", PAL[k]); });
      setTimeout(() => { const l = p.previousElementSibling; if (!l) return; if (l.classList.contains("ouvert")) ouvrePerso(l); const b = l.querySelector(":scope>.cp-pt.ouvert"); if (b) ouvreRond(b); }, 280); peint(); return; }
    const sw = t.closest("[data-cp-sw]");
    if (sw) { e.preventDefault(); e.stopPropagation(); M.sans = !M.sans; if (!M.sans) delete M.sans; garde(); marque();
      sw.classList.toggle("on", !M.sans); sw.setAttribute("aria-checked", String(!M.sans));
      const sm = sw.parentNode.querySelector("small"); if (sm) sm.textContent = M.sans ? "Éteint : tout ton Planning est dans la couleur de ton appli" : "Allumé : chaque prestation a sa couleur dans ton Planning";
      if (M.sans) E.querySelectorAll(".cp-liste>.cp-pal").forEach(x => x.remove()); peint(); return; }
    if (!t.closest(".cp-pal")) { const o = E.querySelector(".cp-liste-p>.cp-pal"); if (o) ouvreRond(E.querySelector(".cp-pt.ouvert") || o); }
    const l = t.closest(".cp-l[data-cp]"); if (l) { e.preventDefault(); e.stopPropagation(); ouvrePerso(l); return; }
    /* « Enregistrer » dans la fiche : la couleur choisie va au nom enregistré */
    const ok = t.closest("[data-cs-ok]"), fc = ok && ok.closest(".fc");
    if (fc && fc.dataset.cpK !== undefined && !M.sans && !fc.querySelector('[data-cs-fam="plus"].on')) {
      const nv = (fc.querySelector("[data-cs-nom]") || {}).value; if (nv && nv.trim()) { M.c[plat(nv)] = +fc.dataset.cpK; garde(); } }
    if (t.closest(".cp-aj")) { e.preventDefault(); e.stopPropagation(); const a = t.closest(".cp-aj");
      a.outerHTML = `<form class="cp-form"><input enterkeyhint="done" autocapitalize="sentences" placeholder="Ex. : Dentiste, École, Sport" aria-label="Nom du rendez-vous perso"><button type="submit">Ajouter</button></form>`;
      setTimeout(() => { const i = E.querySelector(".cp-form input"); if (i) i.focus(); }, 30); return; }
    if (t.closest(".cp-form")) e.stopPropagation();
  }, true);
  /* les couleurs et les lignes perso ne lancent pas le glissé des onglets */
  ["pointerdown", "touchstart", "mousedown"].forEach(k => addEventListener(k, e => { if (e.target.closest && e.target.closest("#E .feuille :is(.cp-pal,.cp-l,.cp-form,.cp-sans .sw,.ligne>.cp-pt)")) e.stopPropagation(); }, { capture: true, passive: true }));
  document.addEventListener("submit", e => {
    const f = e.target.closest && e.target.closest(".cp-form"); if (!f) return; e.preventDefault();
    const n = f.querySelector("input").value.replace(/\s+/g, " ").trim();
    if (n && !persos().some(x => plat(x) === plat(n))) { M.perso.push(n.charAt(0).toUpperCase() + n.slice(1)); garde(); }
    attribue(); refait();
    if (n) { const l = [...E.querySelectorAll(".cp-perso .cp-l[data-cp]")].find(x => plat(x.dataset.cp) === plat(n)); if (l) ouvrePerso(l); }
  }, true);

  let att = 0;
  const tout = () => { att = 0; charge(); if (!QUI) return; if (calcule()) { E.querySelectorAll(".cp-pal [data-k]").forEach(b => b.style.setProperty("--cp", PAL[+b.dataset.k])); E.querySelectorAll(".cp-rond").forEach(r => { const fc = r.closest(".fc"); r.style.setProperty("--cp", PAL[+fc.dataset.cpK || 0]); }); } marque(); attribue(); habille(); peint(); };
  const boot = () => { if (typeof E === "undefined" || !E) return setTimeout(boot, 200);
    /* à l'image suivante ; si l'écran ne dessine pas (onglet caché), 80 ms plus tard */
    const plus_tard = () => { if (att) return; att = requestAnimationFrame(tout); setTimeout(() => { if (att) { cancelAnimationFrame(att); tout(); } }, 80); };
    /* le Planning redessiné : les couleurs tout de suite (avant l'affichage), le reste à l'image suivante */
    new MutationObserver(() => { try { charge(); if (QUI) peint(); } catch (e) {} plus_tard(); }).observe(E, { childList: true, subtree: true });
    /* la semaine voisine qu'on fait glisser : peinte dès qu'elle est fabriquée, avec ses rendez-vous à elle */
    (window.__voisinDeco = window.__voisinDeco || []).push((f, j, rdv) => { charge(); if (QUI) { attribue(rdv); peint(f, rdv); } });
    /* la journée voisine (jour-glisse.js passe par __agAjuste pour la mettre à l'échelle) */
    const aj0 = window.__agAjuste;
    if (aj0 && !aj0.cp) { window.__agAjuste = p => { aj0(p); try { charge(); if (QUI && p && p.closest(".jg-voisine")) peint(p); } catch (e) {} }; window.__agAjuste.cp = 1; }
    new MutationObserver(plus_tard).observe(document.documentElement, { attributes: true, attributeFilter: ["style", "class"] });
    tout(); };
  boot();
  /* D306 : la couleur d'un rendez-vous, exactement comme le Planning (même nom, « Une couleur par prestation » éteint = rien : la couleur de l'appli) */
  const pour = r => { try { charge(); } catch (e) {} if (M.sans) return ""; const n = nomDe(r); return n ? couleur(n) : ""; };
  window.__couleursPresta = { couleur, palette: () => PAL, plein: c => PLEIN[PAL.indexOf(c)] || "", pour };
})();
