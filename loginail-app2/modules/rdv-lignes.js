/* ===== 23/12 nuit (Marie, après avoir essayé la dictée : « c'est pas top […] pourquoi pas les écrire : cliente, prestation, le jour, avec l'heure,
   sur une ligne pour que ce soit plus simple ») : ÉCRIRE SES RENDEZ-VOUS, UNE LIGNE CHACUN =====
   Cliente | Prestation | Jour | Heure. Les mêmes règles que « Écrire mes clientes » (importer.js) : la touche bleue du clavier = la case d'après,
   une ligne vide toujours prête en bas, un seul bouton qui compte (« Ajouter 3 rendez-vous »), ce qui est écrit est gardé si elle quitte.
   - Juste au-dessus du bouton, ce qu'elle peut toucher au lieu d'écrire : ses clientes, ses prestations, les jours, les heures libres.
     Celle en bleu est celle que prend la touche bleue.
   - Le jour : 2412 → 24/12, le / tout seul ; l'heure : 9 → 9 h, 1430 → 14 h 30 ; complet = la case d'après toute seule (le clavier des chiffres n'a pas de touche bleue).
   - On ne devine jamais : 2 Inès, une date tout juste passée, une case oubliée = on lui demande, en orange, sous la ligne.
   window.rdvLignes({ fini }) l'ouvre ; [data-noter] ouvre le choix (écrire, sur le planning, coller, dicter : premiers-pas-guide.js). */
(function () {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style"), Z = "html body #E .rlg";
  st.textContent = `
html body #E .feuille .rlg .v9s-tete p{margin-top:2px}
${Z}-tab{margin:14px 16px 0;background:#fff;border-radius:18px;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none}
${Z}-tab::-webkit-scrollbar{display:none}
${Z}-l{position:relative}
${Z}-l+.rlg-l::before{content:"";position:absolute;left:14px;right:0;top:0;height:.5px;background:var(--n9-trait,rgba(31,43,64,.08))}
${Z}-g{display:grid;grid-template-columns:.84fr 1.16fr 91px 67px}
${Z}-g input{all:unset;box-sizing:border-box;min-width:0;width:100%;height:50px;padding:0 2px 0 9px;font:400 16px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-text-fill-color:currentColor;letter-spacing:-.015em;text-overflow:ellipsis;transition:background .15s ease-out;cursor:text}
${Z}-g input:first-child{padding-left:14px}
${Z}-g input+input{box-shadow:inset .5px 0 0 var(--n9-trait,rgba(31,43,64,.08))}
${Z}-g input[inputmode]{font-variant-numeric:tabular-nums;letter-spacing:-.02em;padding-right:0}
${Z}-g input::placeholder{color:#A9B2C0;-webkit-text-fill-color:#A9B2C0;opacity:1}
${Z}-g input:focus{background:var(--n9-past,#E6F1FB)}
${Z}-g input.rlg-m:not(:focus){background:#FDF1E3}
${Z}-g input.rlg-m:not(:focus)::placeholder{color:#B4600F;-webkit-text-fill-color:#B4600F}
${Z}-n{display:flex;align-items:center;gap:12px;padding:0 6px 0 14px;font:400 14px/1.35 Jost,sans-serif;color:#B4600F}
${Z}-n:empty{display:none}
${Z}-n span{flex:1;min-width:0;padding:4px 0 10px}
${Z}-n button{all:unset;flex:none;height:44px;margin-top:-6px;padding:0 8px;font:400 14px/44px Jost,sans-serif;color:var(--gris,#6E7A8E);cursor:pointer;touch-action:manipulation}
${Z}-l.rlg-neuve{animation:rlg-neuve .22s cubic-bezier(.2,.9,.3,1)}
@keyframes rlg-neuve{from{opacity:0;transform:translateY(-6px)}}
${Z}-p{display:none;align-items:center;gap:8px;height:44px;margin:10px 0 0;padding:0 16px;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
${Z}.rlg-ecrit .rlg-p{display:flex}
${Z}-p::-webkit-scrollbar{display:none}
${Z}-p button{all:unset;box-sizing:border-box;flex:none;height:44px;padding:0 16px;border-radius:999px;background:#fff;font:400 16px/44px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);white-space:nowrap;cursor:pointer;touch-action:manipulation;transition:transform .12s cubic-bezier(.23,1,.32,1)}
${Z}-p button:active{transform:scale(.97)}
${Z}-p button.on{background:var(--v-acc,#2F4C7A);color:#fff}
${Z}-p span{flex:none;font:400 15px/44px Jost,sans-serif;color:var(--gris,#6E7A8E);white-space:nowrap}
${Z} .rlg-ok{display:block;width:calc(100% - 32px);margin:14px 16px 0;touch-action:manipulation}
${Z}.rlg-ecrit .rlg-ok{margin-top:10px}
@media (max-height:600px){${Z}-tab{margin-top:4px}${Z}.rlg-ecrit .v9s-tete{display:none}${Z}.rlg-ecrit .rlg-g input{height:42px}${Z}.rlg-ecrit .rlg-p{height:40px;margin-top:6px}${Z}.rlg-ecrit .rlg-p button{height:40px;line-height:40px}html body #E#E#E .feuille .rlg.rlg-ecrit .btn.rlg-ok{height:44px!important;min-height:44px!important;margin-top:6px;padding-top:0!important;padding-bottom:0!important}}
@media (max-width:350px){${Z}-g{grid-template-columns:1fr 1.1fr 50px 62px}${Z}-g input{padding:0 3px 0 6px}${Z}-g input:first-child{padding-left:10px}}
@media (prefers-reduced-motion:reduce){${Z}-l.rlg-neuve{animation:none}}`;
  document.head.appendChild(st);

  const plat = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
  const maju = s => String(s || "").trim().replace(/\s+/g, " ").replace(/(^|[\s'-])\p{L}/gu, x => x.toUpperCase());
  const JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."], JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const auj = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const deux = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`, deIso = s => { const [a, m, j] = String(s).split("-"); return new Date(+a, m - 1, +j); };
  const hTxt = m => `${Math.floor(m / 60)} h${m % 60 ? " " + deux(m % 60) : ""}`;
  const clientes = () => (S.clientes || []).filter(c => !c.exemple && !String(c.id).startsWith("exemple-"));
  const prestas = () => (typeof prestasDispo === "function" ? prestasDispo() : []) || [];
  const etroit = () => innerWidth <= 350;

  const zone = () => E.querySelector(".fc .rlg"), lignes = () => [...(zone() || document).querySelectorAll(".rlg-l")];
  const cel = (l, k) => l.querySelector(`[data-rl="${k}"]`);
  const vide = l => ["c", "p", "j", "h"].every(k => !cel(l, k).value.trim());
  const champ = (k, ph, plus) => `<input data-rl="${k}" placeholder="${ph}" aria-label="${ph}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" ${plus}>`;
  const ligne = () => `<div class="rlg-l"><div class="rlg-g">${champ("c", "Cliente", 'autocapitalize="words"')}${champ("p", etroit() ? "Prestat." : "Prestation", 'autocapitalize="sentences"')}${champ("j", "Jour", 'inputmode="numeric"')}${champ("h", "Heure", 'inputmode="numeric"')}</div><div class="rlg-n"></div></div>`;

  /* ---------- lire une ligne ---------- */
  function cliente(l) {   /* { c } sa cliente, { neuve } une nouvelle, { deux } plusieurs au même nom, null = pas écrite */
    const i = cel(l, "c"), t = i.value.trim(); if (!t) return null;
    if (i.dataset.id) { const c = clientes().find(x => String(x.id) === i.dataset.id); if (c) return { c }; }
    if (i.dataset.neuve) return { neuve: maju(t) };
    const f = plat(t), L = clientes(), entier = L.filter(c => plat(nomCli(c)) === f); if (entier.length === 1) return { c: entier[0] };
    const pr = entier.length ? entier : L.filter(c => plat(c.prenom) === f);
    return pr.length === 1 ? { c: pr[0] } : pr.length ? { deux: pr } : { neuve: maju(t) };
  }
  /* « Pose gel - Remplissage » dans une petite case : on montre « Remplissage », le mot qui compte (s'il ne désigne qu'une prestation) */
  const court = nom => { const f = x => String(x).split(/\s[-–]\s/).pop().trim(), c = f(nom); return c && prestas().filter(p => plat(f(p.nom)) === plat(c)).length === 1 ? c : nom; };
  function presta(l) { const t = (cel(l, "p").dataset.nom || cel(l, "p").value).trim(); if (!t) return null; return prestas().find(p => plat(p.nom) === plat(t)) || prestas().find(p => plat(court(p.nom)) === plat(t)) || { nom: t.charAt(0).toUpperCase() + t.slice(1), libre: true }; }
  const jour = l => { const d = cel(l, "j").dataset.d; return d ? deIso(d) : null; };
  const heure = l => { const m = cel(l, "h").value.match(/^(\d{1,2}) h(?: (\d\d))?$/); return m ? +m[1] * 60 + (+m[2] || 0) : null; };
  const lit = l => { const d = jour(l), m = heure(l), p = presta(l); let deb = null, fin = null; if (d && m != null) { deb = new Date(d); deb.setHours(0, m, 0, 0); fin = new Date(+deb + ((p && +p.duree) || 60) * 6e4); } return { q: cliente(l), p, d, m, deb, fin }; };
  const bonne = r => !!(r.q && !r.q.deux && r.p && r.deb);
  const dejaLa = () => (S.tous || []).concat(S.rdv || []).filter((r, i, T) => r && r.statut !== "annule" && !r.exemple && !String(r.cliente_id).startsWith("exemple-") && T.findIndex(x => x && x.id === r.id) === i);
  const double = r => !!(r.q && r.q.c && r.deb && dejaLa().some(x => x.cliente_id === r.q.c.id && +new Date(x.debut) === +r.deb));

  /* ce qu'il faut lui dire sous la ligne (quand elle n'y écrit pas) */
  function note(l, fort) {
    const r = lit(l), manque = [["c", !r.q, "la cliente"], ["p", !r.p, "la prestation"], ["j", !r.d, "le jour"], ["h", r.m == null, "l’heure"]].filter(x => x[1]);
    ["c", "p", "j", "h"].forEach(k => cel(l, k).classList.toggle("rlg-m", !!fort && !vide(l) && manque.some(x => x[0] === k)));
    if (vide(l)) return "";
    if (r.q && r.q.deux) return `<span>Tu as ${r.q.deux.length} ${esc(maju(cel(l, "c").value))}. Touche son prénom pour choisir.</span>`;
    if (manque.length) return fort ? `<span>Il manque ${manque.map(x => x[2]).join(" et ").replace(/ et (?=.* et )/g, ", ")}</span><button type="button" data-rl-x>Enlever</button>` : "";
    if (double(r)) return `<span>Déjà dans ton planning, pas ajouté 2 fois</span>`;
    const a = dejaLa().find(x => +new Date(x.debut) <= +r.deb && +new Date(x.fin) > +r.deb), b = !a && lignes().find(x => { if (x === l) return false; const y = lit(x); return bonne(y) && +y.deb === +r.deb && x.compareDocumentPosition(l) & 4; });
    if (a) { const c = clientes().find(x => x.id === a.cliente_id) || a.clientes, d = new Date(a.debut); return `<span>${c && c.prenom ? "Tu as déjà " + esc(c.prenom) : "C’est déjà pris"} à ${hTxt(d.getHours() * 60 + d.getMinutes())}</span>`; }
    if (b) return `<span>${esc((q => q.c ? q.c.prenom : q.neuve || "Une cliente")(cliente(b) || {}))} est déjà à cette heure</span>`;
    return "";
  }

  /* ---------- ce qu'elle peut toucher au lieu d'écrire ---------- */
  const pris = (d, sauf) => dejaLa().map(x => [+new Date(x.debut), +new Date(x.fin)]).concat(lignes().filter(l => l !== sauf).map(lit).filter(r => r.deb).map(r => [+r.deb, +r.fin])).filter(x => new Date(x[0]).toDateString() === d.toDateString());
  const joli = d => d >= auj() && d - auj() < 200 * 864e5 ? `${JL[d.getDay()]} ${d.getDate()} ${ML[d.getMonth()]}` : `${d.getDate()} ${ML[d.getMonth()]} ${d.getFullYear()}`;
  function choix(i) {   /* [{ t: ce qu'on lit, … }] ; le 1er est celui de la touche bleue */
    const l = i.closest(".rlg-l"), k = i.dataset.rl, t = i.value.trim(), f = plat(t);
    if (k === "c") {
      const L = clientes().map(c => { const n = plat(nomCli(c)), p = plat(c.prenom); return { c, s: !f ? 1 : n === f ? 0 : p === f ? 1 : n.startsWith(f) ? 2 : n.split(/[\s-]+/).some(w => w.startsWith(f)) ? 3 : 9 }; }).filter(x => x.s < 9).sort((a, b) => a.s - b.s).slice(0, f ? 6 : 8);
      return L.map(x => ({ t: nomCli(x.c), id: x.c.id })).concat(f && !L.some(x => !x.s) ? [{ t: "Nouvelle : " + maju(t), neuve: maju(t) }] : []);
    }
    if (k === "p") {
      const q = cliente(l), P = prestas(), der = q && q.c && dejaLa().filter(x => x.cliente_id === q.c.id && x.prestation_id).sort((a, b) => a.debut < b.debut ? 1 : -1)[0];
      const L = P.map((p, n) => { const w = plat(p.nom), dit = !f ? 1 : w.startsWith(f) ? 0 : f.split(" ").every(x => w.split(/[^a-z0-9]+/).some(y => y.startsWith(x))) ? 1 : 9; return { p, s: dit * 100 + (der && der.prestation_id === p.id ? -1 : n) }; }).filter(x => x.s < 800).sort((a, b) => a.s - b.s);
      return L.map(x => ({ t: x.p.nom }));
    }
    if (k === "j") {
      if (t) { const L = dates(t); return L.map(d => ({ t: joli(d) + (d < auj() ? ", déjà passé" : ""), d })); }
      const L = [], avant = lignes()[lignes().indexOf(l) - 1], m = avant && jour(avant);
      if (m) L.push({ t: "Même jour", d: m });
      for (let n = 0; n < 21; n++) { const d = plusJours(auj(), n); if (!m || +d !== +m) L.push({ t: n === 0 ? "Aujourd’hui" : n === 1 ? "Demain" : `${maju(JC[d.getDay()])} ${d.getDate()}`, d }); }
      return L;
    }
    const n = t.replace(/\D/g, ""), d = jour(l) || auj(), P = pris(d, l), libre = m => { const x = new Date(d); x.setHours(0, m, 0, 0); return !P.some(y => +x >= y[0] && +x < y[1]); };
    const H = t.match(/^(\d{1,2}) h/); if (H) return / h \d/.test(t) ? [] : [0, 15, 30, 45].map(m => ({ t: hTxt(+H[1] * 60 + m), m: +H[1] * 60 + m }));
    const L = Array.from({ length: 25 }, (_, x) => 480 + x * 30).filter(m => (!n || String(Math.floor(m / 60)).startsWith(n)) && libre(m)), av = lignes()[lignes().indexOf(l) - 1], r = av && lit(av);
    const apres = r && r.deb && r.deb.toDateString() === d.toDateString() ? r.m + Math.ceil((r.fin - r.deb) / 18e5) * 30 : 0;   /* même jour que la ligne d'avant : on propose la suite */
    return L.filter(m => m >= apres).concat(L.filter(m => m < apres)).map(m => ({ t: hTxt(m), m }));
  }
  let CH = [];
  function montreChoix(i) {
    const z = zone(), b = z && z.querySelector(".rlg-p"); if (!b || !i) return; CH = choix(i); const k = i.dataset.rl, t = i.value.trim();
    const bleu = (k === "c" || k === "p") && t || k === "j" && t || k === "h" && / h$/.test(t);
    const h = CH.map((x, n) => `<button type="button" data-rl-c="${n}" class="${bleu && !n ? "on" : ""}">${esc(x.t)}</button>`).join("")
      || `<span>${k === "p" && t ? "Pas dans tes prestations, noté comme ça" : k === "c" ? "Écris son prénom" : k === "p" ? "Écris la prestation" : k === "j" ? (t.length < 5 ? "Le jour, puis le mois" : "Cette date n’existe pas") : ""}</span>`;
    if (b.innerHTML !== h) { b.innerHTML = h; b.scrollLeft = 0; }
  }

  /* ---------- le jour et l'heure se mettent en forme tout seuls ---------- */
  function dates(v) {   /* 24/12 → la prochaine ; tout juste passée (moins de 3 mois) et la prochaine dans plus de 8 mois : les deux, elle choisit */
    const m = String(v).match(/^(\d\d)\/(\d\d)?$/); if (!m) return []; const a = auj(), j = +m[1];
    if (!m[2]) { for (let k = 0; k < 3; k++) { const d = new Date(a.getFullYear(), a.getMonth() + k, j); if (d.getDate() === j && d >= a) return [d]; } return []; }
    const mo = +m[2] - 1, fait = an => { const d = new Date(an, mo, j); return d.getMonth() === mo && d.getDate() === j ? d : null; }, L = [0, 1, 2, 3, 4].map(k => fait(a.getFullYear() + k)).filter(Boolean), p = L.find(d => d >= a), av = [fait(a.getFullYear()), fait(a.getFullYear() - 1)].filter(d => d && d < a)[0];
    if (!p) return []; return av && a - av < 92 * 864e5 && p - a > 240 * 864e5 ? [p, av] : [p];
  }
  function fJour(d) {   /* des chiffres → [texte, fini ?] */
    if (!d) return ["", 0]; let j, r;
    if (d[0] > "3") { j = "0" + d[0]; r = d.slice(1); } else if (d.length < 2) return [d, 0]; else if (d[0] === "3" && d[1] > "1") { j = "03"; r = d.slice(1); } else { j = d.slice(0, 2); r = d.slice(2); }
    if (j === "00") return ["0", 0]; if (!r) return [j + "/", 0]; let m;
    if (r[0] > "1") m = "0" + r[0]; else if (r.length < 2) return [j + "/" + r, 0]; else m = r[0] === "1" && r[1] > "2" ? "01" : r.slice(0, 2);
    return m === "00" ? [j + "/0", 0] : [j + "/" + m, 1];
  }
  function fHeure(d) {
    if (!d) return ["", 0]; let H, r;
    if (d[0] <= "1") { if (d.length < 2) return [d, 0]; H = d.slice(0, 2); r = d.slice(2); } else if (d[0] === "2" && d[1] <= "1" && d.length > 1 && d[1] != null) { H = d.slice(0, 2); r = d.slice(2); } else { H = d[0]; r = d.slice(1); }
    r = r && r[0] > "5" ? "" : r.slice(0, 2); return [`${+H} h${r ? " " + r : ""}`, r.length === 2 ? 1 : 0];
  }
  const poseJour = (i, d) => { i.dataset.d = iso(d); i.value = i.dataset.v = `${deux(d.getDate())}/${deux(d.getMonth() + 1)}`; };
  /* quand elle n'est plus dans la case : « jeu. 24/12 », la semaine se vérifie d'un coup d'œil */
  const petit = c => c.nom ? `${c.prenom} ${c.nom.trim()[0].toUpperCase()}.` : nomCli(c);   /* « Agathe N. » : tient dans la case ; le nom entier revient quand elle la touche */
  const habille = i => { if (i.dataset.rl === "c" && i.dataset.id) { const c = clientes().find(x => String(x.id) === i.dataset.id); if (c) i.value = i === document.activeElement ? nomCli(c) : petit(c); return; }
    if (i.dataset.rl !== "j" || !i.dataset.d) return; const d = deIso(i.dataset.d), t = `${deux(d.getDate())}/${deux(d.getMonth() + 1)}`; i.value = i === document.activeElement || etroit() ? t : `${JC[d.getDay()]} ${t}`; i.dataset.v = t; };
  function forme(i, ev) {   /* vrai = la case est finie, on est passé à la suivante */
    const k = i.dataset.rl, efface = /^delete/.test((ev && ev.inputType) || ""), vieux = (i.dataset.v || "").replace(/\D/g, ""); let d = i.value.replace(/\D/g, "").slice(0, 6);
    if (efface && d === vieux) d = d.slice(0, -1);
    if (i.dataset.frais && !efface && ev && /^\d+$/.test(ev.data || "")) d = ev.data;   /* elle revient dans une case remplie et tape un chiffre : ça remplace (l'iPhone perd la sélection au toucher) */
    delete i.dataset.frais;
    const [v, fini] = (k === "j" ? fJour : fHeure)(d); i.value = i.dataset.v = v;
    if (k === "j") { delete i.dataset.d; if (fini) { const L = dates(v); if (L.length === 1) { poseJour(i, L[0]); if (!efface) { suivante(i); return true; } } } }
    else if (fini && !efface) { suivante(i); return true; }
    return false;
  }

  /* ---------- passer d'une case à l'autre ---------- */
  function suivante(i) {
    compte(); const T = lignes().flatMap(l => [...l.querySelectorAll("input")]), n = T.indexOf(i); if (n < 0) return;
    if (i.dataset.rl === "c" && !i.value.trim() && i.closest(".rlg-l") === lignes().pop()) return i.blur();   /* la ligne du bas encore vide : c'est fini, on range le clavier */
    const s = T[n + 1]; s ? s.focus({ preventScroll: true }) : i.blur();
  }
  function prend(i, x) {   /* elle a touché une proposition (ou la touche bleue) */
    const k = i.dataset.rl;
    if (k === "c") { delete i.dataset.id; delete i.dataset.neuve; if (x.id != null) { i.dataset.id = x.id; i.value = x.t; } else { i.dataset.neuve = "1"; i.value = x.neuve; } }
    else if (k === "p") { i.dataset.nom = x.t; i.value = court(x.t); } else if (k === "j") poseJour(i, x.d); else i.value = i.dataset.v = x.t;
    suivante(i);
  }

  /* ---------- la liste, la place, le bouton ---------- */
  const CLE = () => "loginail-rdv-lignes-" + ((S.user && S.user.id) || "");
  function garde() { try { const L = lignes().filter(l => !vide(l)).map(l => ({ c: (q => q && q.c ? nomCli(q.c) : cel(l, "c").value)(cliente(l)), id: cel(l, "c").dataset.id, neuve: cel(l, "c").dataset.neuve, p: cel(l, "p").dataset.nom || cel(l, "p").value, d: cel(l, "j").dataset.d, h: cel(l, "h").value })); L.length ? localStorage.setItem(CLE(), JSON.stringify(L)) : localStorage.removeItem(CLE()); } catch (e) {} }
  function relit() { try { return JSON.parse(localStorage.getItem(CLE()) || "[]").filter(r => r && typeof r === "object"); } catch (e) { return []; } }
  function ajouteLigne(r, neuve) {
    const t = zone().querySelector(".rlg-tab"); t.insertAdjacentHTML("beforeend", ligne()); const l = t.lastElementChild; if (neuve) l.classList.add("rlg-neuve");
    if (r) { const c = cel(l, "c"); c.value = r.c || ""; if (r.id) c.dataset.id = r.id; if (r.neuve) c.dataset.neuve = "1"; habille(c); if (r.p) { cel(l, "p").dataset.nom = r.p; cel(l, "p").value = court(r.p); } cel(l, "h").value = r.h || ""; if (r.d) { cel(l, "j").dataset.d = r.d; habille(cel(l, "j")); } }
  }
  let envoi = false;
  function compte(fort) {
    const z = zone(); if (!z) return; const L = lignes(), i = document.activeElement, ici = i && i.closest && z.contains(i) && i.closest(".rlg-l");
    if (!L.length || !vide(L[L.length - 1])) ajouteLigne(null, !!L.length);
    L.forEach(l => { const n = l.querySelector(".rlg-n"), h = l === ici ? "" : note(l, fort || l.dataset.fort); if (fort && !vide(l)) l.dataset.fort = "1"; if (n.innerHTML !== h) n.innerHTML = h; });
    z.classList.toggle("rlg-ecrit", !!ici); cale(!!ici); if (ici) montre(ici); if (envoi) return;
    const n = lignes().map(lit).filter(r => bonne(r) && !double(r)).length, b = z.querySelector(".rlg-ok"), mot = n ? `Ajouter ${n} rendez-vous` : "Ajouter";
    b.disabled = !lignes().some(l => !vide(l)); if (b.textContent !== mot) b.textContent = mot;
  }
  /* la liste s'arrête assez haut pour que les propositions et le bouton restent au-dessus du clavier (mêmes mesures qu'« Écrire mes clientes ») */
  function cale(ecrit) {
    const z = zone(), f = z.closest(".feuille"), t = z.querySelector(".rlg-tab"), b = z.querySelector(".rlg-ok"), p = z.querySelector(".rlg-p"), H = E.clientHeight, clav = !ecrit ? 60 : H > 740 ? 380 : 304;
    let y = 0; for (let e = t; e && e !== f; e = e.offsetParent) y += e.offsetTop;
    const mg = e => parseFloat(getComputedStyle(e).marginTop) || 0;
    t.style.maxHeight = Math.max(42, H - clav - (f ? f.offsetTop : 0) - y - mg(b) - b.offsetHeight - (ecrit ? p.offsetHeight + mg(p) : 0) - (H > 600 ? 8 : 4)) + "px";
  }
  function montre(l) { const t = l.closest(".rlg-tab"), T = t.getBoundingClientRect(), k = T.height / t.offsetHeight || 1, haut = (l.getBoundingClientRect().top - T.top) / k + t.scrollTop, bas = haut + l.offsetHeight; if (bas > t.scrollTop + t.clientHeight) t.scrollTop = bas - t.clientHeight; else if (haut < t.scrollTop) t.scrollTop = haut; }

  let FINI = null;
  window.rdvLignes = function (o) {
    FINI = (o && o.fini) || null; envoi = false;
    ouvre(`<div class="v9s rlg"><div class="v9s-tete"><h3>Écrire mes rendez-vous</h3><p>Une ligne par rendez-vous</p></div><div class="rlg-tab"></div><div class="rlg-p"></div><button class="btn rlg-ok" type="button" disabled>Ajouter</button></div>`);
    relit().forEach(r => ajouteLigne(r)); compte();
    const l = lignes().pop(); if (l) { const i = cel(l, "c"); i.focus({ preventScroll: true }); montreChoix(i); compte(); }   /* dans le toucher, sinon l'iPhone n'ouvre pas le clavier */
  };

  /* 24/12 (Marie : « on doit l'enlever à un moment donné, non ? ») : « En noter plusieurs d'un coup », en bas du + du Planning (nouveau-rdv.js).
     Les 30 jours partent de la 1re fois où elle la voit et repartent de zéro à chaque fois qu'elle s'en sert ; après, la ligne ne revient plus. */
  const CLEP = () => "loginail-plusieurs-" + ((S.user && S.user.id) || ""), TRENTE = 30 * 864e5;
  const sert = () => { try { localStorage.setItem(CLEP(), Date.now()); } catch (e) {} };
  window.rdvLignes.proposee = () => { try { const t = +localStorage.getItem(CLEP()); if (!t) { sert(); return true; } return Date.now() - t < TRENTE; } catch (e) { return true; } };

  async function enregistre() {
    const b = zone().querySelector(".rlg-ok"), L = lignes().map(l => ({ l, ...lit(l) })).filter(r => bonne(r) && !double(r)); if (!L.length || envoi) return;
    envoi = true; b.disabled = true; b.textContent = "Un instant…"; const neuves = {};
    try {
      for (const r of L) { if (r.q.c) { r.cli = r.q.c; continue; } const k = plat(r.q.neuve);
        if (!neuves[k]) { const w = r.q.neuve.split(" "), { data, error } = await sb.from("clientes").insert({ prenom: w[0], nom: w.slice(1).join(" ") || null }).select().single(); if (error) throw error; S.clientes.push(data); neuves[k] = data; }
        r.cli = neuves[k]; const i = cel(r.l, "c"); if (i) { delete i.dataset.neuve; i.dataset.id = r.cli.id; } }   /* un 2e essai ne la crée pas deux fois */
      const la = dejaLa(), R = L.map(r => {
        const autres = la.concat(L.filter(x => x !== r).map(x => ({ debut: x.deb, fin: new Date(+x.deb + 6e4), statut: "prevu", cliente_id: 1 })));
        const tpV = window.plusCliente ? plusCliente(r.cli) || 0 : 0, tp = tpV && window.plusQuiTient ? plusQuiTient(r.fin, tpV, autres) : tpV; let fin = +r.fin + tp * 6e4;
        const ap = autres.map(x => +new Date(x.debut)).filter(x => x > +r.deb && x < fin); if (ap.length) fin = Math.min(...ap);   /* elle recopie de vraies heures : il s'arrête quand le suivant commence (comme « écrire sur mon planning ») */
        return { cliente_id: r.cli.id, prestation_id: r.p.id || null, titre: r.p.nom, debut: r.deb.toISOString(), fin: new Date(fin).toISOString(), prix: r.p.libre ? null : prixSuite(r.p.nom, r.p.prix ?? null, r.deb) }; });
      const { error } = await sb.from("rendez_vous").insert(R); if (error) throw error;
      try { localStorage.removeItem(CLE()); } catch (e) {} if (window.rdvLignes.proposee()) sert();
      envoi = false; if (zone()) { zone().querySelector(".rlg-tab").innerHTML = ""; ferme(); } dit(R.length > 1 ? `${R.length} rendez-vous ajoutés ✓` : "Rendez-vous ajouté ✓");
      const f = FINI; try { chargeVisites(); } catch (e) {} Promise.resolve(relitDerriere()).then(() => f && f(R.length), () => f && f(R.length));
    } catch (e) { console.error(e); envoi = false; garde(); if (zone()) compte(); dit("Oups, ça n’a pas marché. Réessaie."); }
  }

  /* ---------- les touchers et le clavier ---------- */
  const cestElle = t => t && t.closest && t.closest(".fc .rlg") && t.matches("[data-rl]");
  addEventListener("input", e => { const i = e.target; if (!cestElle(i)) return; const k = i.dataset.rl;
    if (k === "c") { delete i.dataset.id; delete i.dataset.neuve; } if (k === "p") delete i.dataset.nom;
    if ((k === "j" || k === "h") && forme(i, e)) return garde();
    montreChoix(i); compte(); garde(); }, true);
  addEventListener("keydown", e => { const i = e.target; if (e.key !== "Enter" || e.isComposing || !cestElle(i)) return; e.preventDefault(); e.stopPropagation();
    const t = i.value.trim(), k = i.dataset.rl; if (!t) return suivante(i);
    if (k === "h" && / \d\d$/.test(t) || !CH.length) return suivante(i); prend(i, CH[0]); garde(); }, true);
  addEventListener("focusin", e => { const i = e.target; if (!cestElle(i)) return; habille(i); montreChoix(i); compte(); if ((i.dataset.rl === "j" || i.dataset.rl === "h") && i.value) i.dataset.frais = "1"; else delete i.dataset.frais; }, true);
  addEventListener("focusout", e => { const i = e.target; if (!cestElle(i)) return;
    setTimeout(() => { if (!zone()) return;
      if (i.dataset.rl === "c" && i.value.trim() && !i.dataset.id) { const q = cliente(i.closest(".rlg-l")); if (q && q.c) { i.dataset.id = q.c.id; } else i.value = maju(i.value); }
      if (i.dataset.rl === "j" && !i.dataset.d) { const L = dates(i.value); if (L.length === 1) poseJour(i, L[0]); }   /* « 24 » tout court : le prochain 24 */
      if (i.dataset.rl === "h") i.value = i.dataset.v = i.value.replace(/^(\d{1,2})$/, "$1 h").replace(/ h (00|\d)$/, (m, x) => x === "00" ? " h" : ` h ${x}0`);
      habille(i); lignes().slice(0, -1).forEach(l => { if (vide(l) && !l.contains(document.activeElement)) l.remove(); }); compte(); garde(); }, 0); }, true);
  /* toucher une proposition ou le bouton ne retire pas le curseur : le clavier reste ouvert */
  addEventListener("mousedown", e => { if (e.target.closest && e.target.closest(".fc .rlg-p button,.fc .rlg-ok")) e.preventDefault(); }, true);
  addEventListener("click", e => {
    const t = e.target; if (!t.closest) return; const stop = () => { e.stopPropagation(); e.preventDefault(); };
    if (t.closest("[data-noter]")) { stop(); return window.noterRdv ? window.noterRdv() : window.rdvLignes(); }
    if (t.closest("[data-plusieurs]")) { stop(); sert(); return window.rdvLignes(); }
    if (!t.closest(".fc .rlg")) return;
    const c = t.closest("[data-rl-c]"); if (c) { stop(); const i = document.activeElement; if (cestElle(i) && CH[+c.dataset.rlC]) { prend(i, CH[+c.dataset.rlC]); garde(); } return; }
    if (t.closest("[data-rl-x]")) { stop(); t.closest(".rlg-l").remove(); compte(); return garde(); }
    if (!t.closest(".rlg-ok")) return; stop(); if (envoi) return;
    const i = document.activeElement; if (cestElle(i)) i.blur();
    setTimeout(() => { if (!zone()) return; compte(true); if (lignes().every(l => vide(l) || bonne(lit(l)))) enregistre(); }, 10);   /* une case oubliée : elle passe en orange, rien n'est ajouté */
  }, true);
})();
