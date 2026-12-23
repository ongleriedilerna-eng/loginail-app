/* ===== 04/12 (D210, Marie : « la maquette V9, je veux que tu me la mettes de partout ») · v9-rdv : Planning › « Partager mes créneaux » et « + » =====
   Maquette qui fait foi : site/idees/apple-2027-0312/index.html (téléphone « Version 9 », feuilles « Partager mes créneaux » et « Nouveau rendez-vous »).
   Chargé EN DERNIER. Ne touche pas aux calculs :
   · « Mes dispos » (mes-dispos.js) garde tout son code : on change seulement l'apparence (fenêtre en grand qui monte du bas,
     heures libres en VERT, la légende « Libre », « Copier mes dispos » foncé et « Enregistrer l'image » au trait).
   · « + » (plus-quand.js) garde son calendrier, ses raccourcis, ses heures libres collées aux rendez-vous et sa lecture de l'agenda.
     On l'habille comme la maquette « Nouveau rendez-vous » : la cliente en haut (même recherche que l'ancienne fenêtre : #n-cli, suite.js),
     la prestation dans une pilule ⌄ (sa liste s'ouvre en bulle par-dessus, l'écran ne descend pas), le calendrier dans une carte blanche,
     les heures libres en vert (celle choisie en vert plein), et le gros bouton « Noter le rendez-vous jeu 3 déc. à 12 h ».
     Toucher une heure la CHOISIT (avant : ouvrait l'ancienne fenêtre) ; « Noter » enregistre comme « Enregistrer » de l'ancienne fenêtre (app2.js, nouveau-ok) :
     même cliente retrouvée ou créée, même temps en plus (temps-plus.js), vérification « déjà pris » juste avant d'écrire.
     Si l'heure vient d'être prise, on passe par l'ancienne fenêtre, qui pose sa question « Tu veux ajouter ce rendez-vous quand même ? ».
   Les autres façons de noter un rendez-vous (heure vide du planning, fiche cliente, « Noter le RDV » de Mes dispos, liste d'attente) ne changent pas. */
(function () {
  const JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
  const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const grand = s => s.charAt(0).toUpperCase() + s.slice(1);
  const hDit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");   /* « 12 h », « 12 h 30 » */
  const sansAcc = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  const LOUPE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';
  const FL = '<svg class="v9r-fl" viewBox="0 0 14 14" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5l4.5 4.5L11.5 5"/></svg>';
  const GA = '<svg viewBox="0 0 8 14" width="8" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 1.5L1.5 7l5 5.5"/></svg>';
  const DR = '<svg viewBox="0 0 8 14" width="8" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l5 5.5-5 5.5"/></svg>';

  /* ce que la feuille « + » retient pendant qu'elle est ouverte (plus-quand.js la redessine à chaque toucher) */
  const V = { cli: "", j: null, h: null, enCours: false };

  /* ---------- outils ---------- */
  const laCliente = nom => { const q = sansAcc(nom); return q ? (S.clientes || []).find(c => sansAcc(nomCli(c)) === q) || null : null; };
  const initiales = c => ((String(c.prenom || "").replace(/^@+/, "")[0] || "") + (String(c.nom || "")[0] || "")).toUpperCase() || "?";
  const prestaDe = nom => { const l = typeof prestasDispo === "function" ? prestasDispo() : []; const i = l.findIndex(p => String(p.nom) === nom); return i < 0 ? null : Object.assign({ i }, l[i]); };
  const jourChoisi = pq => { const b = pq.querySelector(".pq-d.choisi"); return b ? new Date(+b.dataset.pqD) : null; };
  const nomPresta = pq => { const b = pq.querySelector(".pq-presta b"); return b ? b.textContent : ""; };

  /* ---------- la cliente (en haut) ---------- */
  function blocCliente() {
    const c = laCliente(V.cli);
    if (c) return `<div class="v9r-cli"><div class="v9r-choisie"><span class="v9r-ini">${esc(initiales(c))}</span><b>${esc(nomCli(c))}</b><button type="button" data-v9r-x aria-label="Changer de cliente">Changer</button></div></div>`;
    /* id « n-cli » / « n-sug » : la recherche de l'ancienne fenêtre (suite.js) propose les clientes dès la 1re lettre */
    return `<div class="v9r-cli"><div class="v9r-ch">${LOUPE}<input id="n-cli" type="search" placeholder="Ta cliente : tape son prénom" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(V.cli)}" aria-label="Ta cliente"><div id="n-sug" class="n-sug n-sug-f"></div></div></div>`;
  }
  function redessineCliente(pq, focus) {
    const z = pq.querySelector(".v9r-cli"); if (!z) return;
    z.outerHTML = blocCliente(); majBouton(pq);
    if (focus) { const i = pq.querySelector("#n-cli"); if (i) i.focus(); }
  }

  /* ---------- les heures, la phrase, le bouton ---------- */
  function heures(pq) {
    /* 1re fois : les heures de plus-quand.js deviennent les nôtres (toucher = choisir, plus ouvrir l'ancienne fenêtre) */
    const sug = pq.querySelector(".pq-h .sug");
    pq.querySelectorAll(".pq-h [data-pq-h]").forEach(b => { b.dataset.v9rH = b.dataset.pqH; b.removeAttribute("data-pq-h"); b.textContent = hDit(+b.dataset.v9rH); b.classList.remove("sug"); b.type = "button"; });
    const hs = [...pq.querySelectorAll(".pq-h [data-v9r-h]")];
    const vals = hs.map(b => +b.dataset.v9rH), j = jourChoisi(pq);
    if (!j || V.j !== +j) { V.j = j ? +j : null; V.h = sug ? +sug.dataset.v9rH : null; }
    if (V.h == null || !vals.includes(V.h)) V.h = vals.length ? vals[0] : null;
    hs.forEach(b => { const on = +b.dataset.v9rH === V.h; b.classList.toggle("choisi", on); b.setAttribute("aria-pressed", on); });
    const ph = pq.querySelector(".pq-phrase");
    if (ph && j) ph.innerHTML = V.h != null ? `${grand(JC[j.getDay()])} ${j.getDate()} ${MC[j.getMonth()]} à ${hDit(V.h)}` : `${grand(JC[j.getDay()])} ${j.getDate()} ${MC[j.getMonth()]} : plus de place`;
    /* 05/12 (Marie) : toucher un jour montre SA journée : les clientes déjà là en cases bleues (heure + prénom), entre les heures libres en vert (heure + « libre »), toutes les cases pareilles */
    const lab = pq.querySelector(".pq-lab"); if (lab && j) lab.textContent = `Ton ${JL[j.getDay()]} ${j.getDate()} ${MC[j.getMonth()]}`;
    pris(pq, j);
    majBouton(pq);
  }
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function pris(pq, j) {
    pq.querySelectorAll(".v9r-pris").forEach(x => x.remove());
    if (!j) return;
    const j1 = +j + 864e5, L = (S.tous || []).filter(r => r.statut !== "annule" && +new Date(r.debut) >= +j && +new Date(r.debut) < j1).sort((a, b) => a.debut < b.debut ? -1 : 1);
    if (!L.length) return;
    let h = pq.querySelector(".pq-h");
    if (!h) { const v = pq.querySelector(".pq-vide"); if (!v) return; h = document.createElement("div"); h.className = "pq-h"; v.before(h); }
    const bt = [...h.querySelectorAll("[data-v9r-h]")];
    L.forEach(r => {
      const d = new Date(r.debut), m = d.getHours() * 60 + d.getMinutes(), c = r.cliente_id && (S.clientes || []).find(x => x.id === r.cliente_id);
      const qui = c ? String(c.prenom || "").replace(/^@+/, "").trim() || nomCli(c) : (r.titre || "Pris");
      const s = document.createElement("span"); s.className = "v9r-pris"; s.setAttribute("aria-label", `${hDit(m)}, ${qui}, déjà pris`);
      s.innerHTML = `<b>${hDit(m)}</b><small>${esc(qui)}</small>`;
      const apres = bt.find(b => +b.dataset.v9rH > m); apres ? h.insertBefore(s, apres) : h.appendChild(s);
    });
  }
  function majBouton(pq) {
    const b = pq.querySelector("[data-v9r-ok]"); if (!b) return;
    const j = jourChoisi(pq), c = laCliente(V.cli), pr = c ? String(c.prenom || "").replace(/^@+/, "").trim() : "";   /* le prénom seulement quand la cliente est choisie */
    const t = j && V.h != null ? `Noter ${pr ? pr : "le rendez-vous"} ${JC[j.getDay()].replace(".", "")} ${j.getDate()} ${MC[j.getMonth()]} à ${hDit(V.h)}` : "Noter le rendez-vous";
    if (b.textContent !== t) b.textContent = t;
    b.classList.toggle("eteint", !(j && V.h != null));
  }

  /* ---------- la feuille « + » habillée (à chaque dessin de plus-quand.js) ---------- */
  function habillePq(pq) {
    if (pq.dataset.v9r) return; pq.dataset.v9r = "1";
    const tete = pq.querySelector(".pq-tete"), h3 = tete && tete.querySelector("h3"); if (!tete || !h3) return;
    h3.textContent = "Nouveau rendez-vous";
    h3.insertAdjacentHTML("afterend", blocCliente());
    /* la prestation : une pilule avec ⌄, dessous sa durée et son prix */
    const pb = tete.querySelector(".pq-presta"), du = tete.querySelector(".pq-dur");
    if (pb) { pb.insertAdjacentHTML("beforeend", FL); const p = prestaDe(nomPresta(pq)); if (du && p) du.textContent = duree(+p.duree || 60) + (p.prix != null ? ", " + euros(p.prix) : ""); }
    /* la liste des prestations : sa durée et son prix */
    pq.querySelectorAll(".pq-menu [data-pq-p]").forEach(o => { const p = prestaDe((o.querySelector("b") || {}).textContent || ""), sm = o.querySelector("small"); if (p && sm && p.prix != null) sm.textContent = duree(+p.duree || 60) + ", " + euros(p.prix); });
    /* le calendrier, la phrase et les heures dans une carte blanche */
    const corps = pq.querySelector(".pq-corps");
    if (corps) {
      const carte = document.createElement("div"); carte.className = "v9r-carte";
      [".pq-phrase", ".pq-mois", ".pq-g", "#pq-hz"].forEach(s => { const x = corps.querySelector(s); if (x) carte.appendChild(x); });
      corps.appendChild(carte);
      const mo = carte.querySelector(".pq-mois");
      if (mo) { const [a, b] = mo.querySelectorAll("button"); if (a) a.innerHTML = GA; if (b) b.innerHTML = DR; const s = document.createElement("span"); if (a) s.appendChild(a); if (b) s.appendChild(b); mo.appendChild(s); }
      corps.insertAdjacentHTML("beforeend", '<button type="button" class="v9r-ok" data-v9r-ok>Noter le rendez-vous</button>');
    }
    heures(pq);
  }

  /* ---------- « Noter le rendez-vous » : comme « Enregistrer » de l'ancienne fenêtre (app2.js, nouveau-ok) ---------- */
  async function noter(pq, b) {
    if (V.enCours) return;
    const nom = V.cli.trim();
    if (!nom) { const z = pq.querySelector(".v9r-cli"); if (z) { z.classList.remove("secoue"); void z.offsetWidth; z.classList.add("secoue"); } const i = pq.querySelector("#n-cli"); if (i) i.focus(); return; }
    const j = jourChoisi(pq); if (!j || V.h == null) return;
    if (!laCliente(nom) && window.__fixCliente && window.__fixCliente(pq, nom)) return;   /* P-36 (fix-planning.js) : des clientes ressemblent → « Laquelle ? » avant de créer */
    const p = prestaDe(nomPresta(pq)), m = V.h, deb = new Date(j); deb.setHours(0, m, 0, 0);
    const j0 = new Date(j); j0.setHours(0, 0, 0, 0);
    V.enCours = true; const t0 = b.textContent; b.textContent = "Un instant…"; b.classList.add("eteint");
    const lache = msg => { V.enCours = false; if (b.isConnected) { b.textContent = t0; b.classList.remove("eteint"); } if (msg) dit(msg); };
    try {
      let cli = laCliente(nom);
      let fin = new Date(+deb + ((p && +p.duree) || 60) * 6e4);
      /* juste avant d'écrire : rien de pris pendant ce moment (une réservation en ligne a pu arriver) */
      const { data: autres, error: e1 } = await sb.from("rendez_vous").select("id,debut,fin,statut,cliente_id,titre").lt("debut", plusJours(j0, 1).toISOString()).gt("fin", j0.toISOString());
      if (e1 || !autres) return lache("Pas de réseau : réessaie dans un instant");
      if (autres.some(y => y.statut !== "annule" && new Date(y.debut) < fin && new Date(y.fin) > deb)) { V.enCours = false; return classique(j0, m, p, nom); }
      /* 24/11 (D114) : le temps en plus de cette cliente ; 16/12 : seulement ce qui tient avant la suivante (temps-plus.js, plusQuiTient) */
      const tpV = cli && p && window.plusCliente ? plusCliente(cli) : 0, tp = tpV && window.plusQuiTient ? plusQuiTient(fin, tpV, autres) : tpV; if (tp) fin = new Date(+fin + tp * 6e4);
      if (!cli) { const mots = nom.split(/\s+/), prenom = mots.shift();
        const { data, error } = await sb.from("clientes").insert({ prenom, nom: mots.join(" ") || null, telephone: null }).select().single();
        if (error) { lache(); return oups(error); } cli = data; S.clientes.push(data); }
      const { error } = await sb.from("rendez_vous").insert({ cliente_id: cli.id, prestation_id: (p && p.id) || null, titre: (p && p.nom) || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: p && p.prix != null ? prixSuite(p.nom, p.prix, deb) : null, note: null });
      if (error) { lache(); return oups(error); }
      /* le planning se met sur ce jour : elle voit le rendez-vous à sa place */
      ferme(); S.jour = new Date(j0); S.lundi = lundiDe(j0); S.papY = null;
      try { await chargeSemaine(); } catch (x) {}
      rendu(); try { chargeVisites(); } catch (x) {}
      V.enCours = false; V.cli = "";
      dit(tp ? `Rendez-vous enregistré ✓, + ${tp} min pour ${cli.prenom || "elle"}` : "Rendez-vous enregistré ✓");
    } catch (x) { console.error(x); lache("Oups, ce n’est pas enregistré. Réessaie."); }
  }
  /* l'heure vient d'être prise : l'ancienne fenêtre, remplie, qui pose sa question « quand même ? » */
  async function classique(j0, m, p, nom) {
    S.jour = new Date(j0); S.lundi = lundiDe(j0);
    try { await chargeSemaine(); rendu(); } catch (x) {}
    feuilleNouveau(m);
    setTimeout(() => {
      if (p) { const c = E.querySelector(`.fc .chips [data-np="${p.i}"], .fc .pr-z [data-np="${p.i}"]`); if (c && !c.classList.contains("on")) c.click(); }
      const i = E.querySelector("#n-cli"); if (i) { i.value = nom; i.dispatchEvent(new Event("change", { bubbles: true })); }
      const ok = E.querySelector('.fc [data-a="nouveau-ok"]'); if (ok) ok.click();
    }, 0);
  }

  /* ---------- les touchers (après plus-quand.js, qui laisse passer ce qui n'est pas à lui) ---------- */
  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    /* une nouvelle ouverture du « + » : on repart de zéro */
    if (t.closest('[data-a="nouveau"]') && !t.closest(".feuille")) { V.cli = ""; V.j = null; V.h = null; return; }
    const pq = t.closest(".feuille .pq"); if (!pq || !pq.dataset.v9r) return;
    const h = t.closest("[data-v9r-h]");
    if (h) { e.preventDefault(); e.stopPropagation(); V.h = +h.dataset.v9rH; heures(pq); if (navigator.vibrate) navigator.vibrate(4); return; }
    if (t.closest("[data-v9r-x]")) { e.preventDefault(); e.stopPropagation(); V.cli = ""; redessineCliente(pq, true); return; }
    const ok = t.closest("[data-v9r-ok]");
    if (ok) { e.preventDefault(); e.stopPropagation(); noter(pq, ok); return; }
  }, true);
  /* la cliente tapée ou choisie dans la liste (suite.js remplit #n-cli puis envoie « change ») */
  ["input", "change"].forEach(ty => document.addEventListener(ty, e => {
    const i = e.target; if (!i || i.id !== "n-cli" || !i.closest(".pq")) return;
    V.cli = i.value; const pq = i.closest(".pq");
    /* un instant après : suite.js vide encore #n-sug juste après son « change » */
    if (ty === "change" && laCliente(V.cli)) { setTimeout(() => { if (pq.isConnected && laCliente(V.cli)) redessineCliente(pq); }, 0); return; }
    majBouton(pq);
  }));
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target && e.target.id === "n-cli" && e.target.closest(".pq")) { e.preventDefault(); e.target.blur(); } });

  /* ---------- Mes dispos : la légende « Libre » ---------- */
  function habilleMd(md) {
    const li = md.querySelector(".md-ligne");
    if (li && !li.querySelector(".v9r-leg")) li.insertAdjacentHTML("afterbegin", '<span class="v9r-leg"><i></i>Libre</span>');
    const c = md.querySelector(".md-choisi");
    if (li && c) li.classList.toggle("v9r-indice", /^Touche une heure pour choisir/.test(c.textContent) || !c.textContent.trim());
  }

  /* ---------- on suit la feuille ---------- */
  const obs = new MutationObserver(() => {
    const f = E.querySelector(".feuille"); if (!f) return;
    const pq = f.querySelector(".fc>.pq"), md = f.querySelector(".fc>.md");
    /* la feuille garde sa forme jusqu'à ce qu'une autre prenne sa place (sinon elle saute en se fermant) */
    if (f.classList.contains("v9r-f") !== !!(pq || md)) f.classList.toggle("v9r-f", !!(pq || md));
    if (f.classList.contains("v9r-nr") !== !!pq) f.classList.toggle("v9r-nr", !!pq);
    /* Mes dispos s'ouvrait en carré de verre au milieu (verre.js) : en v9, elle monte du bas comme les autres feuilles */
    if (E.classList.contains("v9-md") !== !!md) E.classList.toggle("v9-md", !!md);
    if (pq) habillePq(pq);
    if (md) habilleMd(md);
  });
  const lance = () => { if (typeof E !== "undefined" && E) obs.observe(E, { childList: true, subtree: true }); else setTimeout(lance, 200); };
  lance();

  /* ---------- le style (valeurs de la maquette) ---------- */
  const VERT = "#2F7A52", VERT_F = "#E5F3EA", VERT_T = "#25603F";
  const st = document.createElement("style"); st.id = "v9-rdv-css";
  st.textContent = `
/* la feuille : en grand, elle monte du bas jusque sous l'heure ; poignée ; ✕ rond */
html.v9 #E .feuille.v9r-f{top:auto!important;height:calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))!important;max-height:none!important;border-radius:28px 28px 0 0!important;background:var(--n9-fond)!important}
html.v9 #E .feuille.v9r-f>.poig{width:38px;height:5px;border-radius:3px;background:rgba(31,43,64,.18)}
/* Mes dispos : plus le carré de verre (verre.js), une feuille qui monte du bas */
html.v9 body #E.v9-md .feuille{left:0!important;right:0!important;top:auto!important;bottom:0!important;height:calc(100% - max(54px, env(safe-area-inset-top,0px) + 10px))!important;max-height:none!important;border:0!important;border-radius:28px 28px 0 0!important;background:var(--n9-fond)!important;box-shadow:0 -8px 30px rgba(10,16,30,.12)!important;padding:12px 0 0!important;opacity:1!important}
html.v9 body #E.v9-md.fe .feuille{transform:none!important;pointer-events:auto!important;transition:none!important;animation:v9r-monte .42s cubic-bezier(.2,.9,.3,1) backwards!important}
html.v9 body #E.v9-md:not(.fe) .feuille{transform:translateY(105%)!important;pointer-events:none!important;animation:none!important;transition:transform .32s cubic-bezier(.3,.7,.3,1)!important}
@keyframes v9r-monte{from{transform:translateY(100%)}}
html.v9 body #E.v9-md .feuille>.poig{display:block!important;position:absolute;top:7px;left:50%;margin-left:-19px;z-index:3}
@media (prefers-reduced-motion:reduce){html.v9 body #E.v9-md.fe .feuille{animation:none!important}html.v9 body #E.v9-md:not(.fe) .feuille{transition:none!important}}
html.v9 #E .feuille.v9r-f .fe-x{width:36px!important;height:36px!important;top:24px!important;right:16px!important;border-radius:50%!important;border:0!important;background:rgba(31,43,64,.07)!important;box-shadow:none!important;color:var(--n9-nuit)!important;font-size:0!important;display:grid;place-items:center;z-index:8}
html.v9 #E .feuille.v9r-f .fe-x::before{content:"";width:14px;height:14px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
html.v9 #E .feuille.v9r-f .fe-x:active{transform:scale(.88)}

/* ===== « + » : Nouveau rendez-vous ===== */
html.v9 #E .feuille.v9r-nr{padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 28px)!important;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain}
html.v9 #E .feuille.v9r-nr .pq-tete{align-items:stretch;padding:10px 0 0;text-align:left}
html.v9 #E .feuille .pq h3{margin:0 48px 0 4px!important;font:700 24px/1.15 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;text-transform:none!important;color:var(--n9-nuit)!important;min-height:36px;display:flex;align-items:center}
html.v9 #E .v9r-cli{margin:16px 28px 12px 0}
html.v9 #E .v9r-cli.secoue{animation:v9rSec .35s}
@keyframes v9rSec{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
html.v9 #E .v9r-ch{position:relative;display:flex;align-items:center;gap:8px;height:40px;border-radius:12px;background:rgba(31,43,64,.06);padding:0 12px;color:var(--n9-gris)}
html.v9 #E .v9r-ch svg{flex:none}
html.v9 #E .v9r-ch input{flex:1;min-width:0;height:100%;border:0!important;background:none!important;outline:0;box-shadow:none!important;padding:0!important;margin:0!important;font:400 17px Jost,sans-serif;color:var(--n9-nuit);-webkit-appearance:none;appearance:none}
html.v9 #E .v9r-ch input::placeholder{color:#8B95A6}
html.v9 #E .v9r-ch input::-webkit-search-cancel-button{display:none}
html.v9 #E .v9r-ch .n-sug{position:absolute!important;left:0!important;right:-28px!important;top:calc(100% + 6px)!important;z-index:9;display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;margin:0!important;padding:0!important;gap:0!important;overflow:hidden!important;background:#fff!important;border-radius:16px!important;box-shadow:0 12px 32px -10px rgba(28,43,75,.28),0 0 0 .5px rgba(31,43,64,.06)!important;animation:none!important}
html.v9 #E .v9r-ch .n-sug:empty{display:none!important}
html.v9 #E .v9r-ch .n-sug button{width:100%!important;border-radius:0!important;border:0!important;border-bottom:.5px solid var(--n9-trait)!important;padding:9px 12px!important;background:#fff!important;font:500 15.5px Jost,sans-serif!important;color:var(--n9-nuit)!important;gap:10px;animation:none!important;box-shadow:none!important}
html.v9 #E .v9r-ch .n-sug button:last-of-type{border-bottom:0!important}
html.v9 #E .v9r-ch .n-sug button:active{background:var(--n9-past)!important}
html.v9 #E .v9r-ch .n-sug button i{width:32px;height:32px;background:var(--n9-ciel);color:var(--n9-nuit);font-size:12.5px}
html.v9 #E .v9r-ch .n-sug button span{display:inline!important;margin-left:auto;font:400 12.5px Jost,sans-serif;color:var(--n9-gris);opacity:1}
html.v9 #E .v9r-ch .n-sug .sous{padding:9px 12px;margin:0!important;font-size:13px!important;color:var(--n9-gris)!important;text-align:left;white-space:normal!important}
html.v9 #E .v9r-choisie{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px}
html.v9 #E .v9r-ini{width:34px;height:34px;border-radius:50%;background:var(--n9-ciel);display:grid;place-items:center;font:500 13px Jost,sans-serif;color:var(--n9-nuit);flex:none}
html.v9 #E .v9r-choisie b{flex:1;min-width:0;font:500 16px Jost,sans-serif;color:var(--n9-nuit);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.v9 #E .v9r-choisie button{border:0;background:none;color:var(--n9-bleu);font:500 14.5px Jost,sans-serif;cursor:pointer;padding:6px 0}
/* la prestation : une pilule ⌄ au milieu */
html.v9 #E .feuille .pq-presta{align-self:center;display:inline-flex;align-items:center;gap:6px;max-width:100%;margin:0!important;padding:7px 14px!important;border-radius:18px;background:var(--n9-past)!important;color:var(--n9-nuit)!important;font:500 15.5px/1.25 Jost,sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-align:center}
html.v9 #E .feuille .pq-presta b{font-weight:500;min-width:0}
html.v9 #E .feuille .pq-presta b::after{display:none!important}
html.v9 #E .feuille .pq-presta .v9r-fl{flex:none;transition:transform .25s var(--n9-ressort)}
html.v9 #E .feuille .pq.menu-on .pq-presta .v9r-fl{transform:rotate(180deg)}
html.v9 #E .feuille .pq-presta.seule .v9r-fl{display:none}
html.v9 #E .feuille .pq-dur{align-self:center;margin:4px 0 0;font:400 13px Jost,sans-serif!important;color:var(--n9-gris)!important}
/* la liste des prestations : une bulle par-dessus, celle choisie en vert */
html.v9 #E .feuille .pq-menu{left:0;right:0;background:#fff;border:0;border-radius:18px;padding:6px;box-shadow:0 18px 44px -12px rgba(28,43,75,.32),0 0 0 .5px rgba(31,43,64,.06)}
html.v9 #E .feuille .pq-menu button{min-height:48px;border-radius:12px;padding:6px 12px;font:400 15.5px Jost,sans-serif}
html.v9 #E .feuille .pq-menu button b{font-weight:400;color:var(--n9-nuit)}
html.v9 #E .feuille .pq-menu button small{color:var(--n9-gris);white-space:nowrap}
html.v9 #E .feuille .pq-menu button.on{background:${VERT_F}}
html.v9 #E .feuille .pq-menu button.on b{color:${VERT_T};font-weight:500}
html.v9 #E .feuille .pq-menu button.on small{color:${VERT_T}}
html.v9 #E .feuille .pq.menu-on .pq-corps{filter:none;opacity:.35}
/* les raccourcis */
html.v9 #E .feuille .pq-racc{gap:6px;margin:16px -16px 12px;padding:0 16px}
html.v9 #E .feuille .pq-racc button{height:auto;padding:9px 14px;border:0;border-radius:14px;background:#fff;font:500 13px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille .pq-racc button.on{background:var(--n9-nuit);color:#fff;border:0}
/* la carte blanche : la date choisie, le mois, les heures libres */
html.v9 #E .v9r-carte{background:#fff;border-radius:20px;padding:12px 12px 14px;margin:0 -4px}
html.v9 #E .feuille .pq-phrase{min-height:0;margin:2px 2px 12px;font:400 14.5px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille .pq-mois{margin:0 0 6px;padding:0 2px}
html.v9 #E .feuille .pq-mois b{font:600 16px LoginailTitre,Jost,sans-serif!important;color:var(--n9-nuit)}
html.v9 #E .feuille .pq-mois span{display:flex;gap:6px}
html.v9 #E .feuille .pq-mois button{width:34px;height:34px;border:0;border-radius:50%;background:rgba(31,43,64,.05);display:grid;place-items:center;color:var(--n9-nuit);transition:transform .12s}
html.v9 #E .feuille .pq-mois button:active{transform:scale(.88)}
html.v9 #E .feuille .pq-mois button[disabled]{opacity:.3}
html.v9 #E .feuille .pq-g{gap:2px 0}
html.v9 #E .feuille .pq-g .e{font:500 11.5px Jost,sans-serif;color:var(--n9-gris);opacity:1;padding:4px 0}
html.v9 #E .feuille .pq-d{width:36px;height:36px;font:500 15px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille .pq-d.gris,html.v9 #E .feuille .pq-d.complet{opacity:1;color:#B4BDCA;text-decoration:none}
html.v9 #E .feuille .pq-d.libre::after{bottom:3px;width:4px;height:4px;margin-left:-2px;background:var(--n9-bleu)}
html.v9 #E .feuille .pq-d.auj{box-shadow:inset 0 0 0 1.5px var(--n9-nuit)}
html.v9 #E .feuille .pq-d.choisi{background:var(--n9-nuit);color:#fff;box-shadow:none}
html.v9 #E .feuille .pq-d.choisi::after{background:#fff}
html.v9 #E .feuille .pq-g.filtre .pq-d:not(.garde):not(.choisi){opacity:.35}
html.v9 #E .feuille .pq-lab{margin:10px 2px 8px;font:500 12px Jost,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#3F8A5F;opacity:1}
html.v9 #E .feuille .pq-h{display:flex;flex-wrap:wrap;gap:8px}
/* 05/12 (Marie) : cases toutes pareilles, 4 par ligne ; vert = libre, bleu = déjà prise ; le bouton « Noter » collé en bas (il ne bouge plus d'un jour à l'autre) */
html.v9 #E .feuille .pq .pq-h{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
html.v9 #E .feuille .pq .pq-h>button,html.v9 #E .feuille .pq .pq-h>.v9r-pris{width:100%;max-width:none;min-width:0;height:52px;margin:0;padding:0 4px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;box-sizing:border-box;font:600 15px/1.15 Jost,sans-serif;white-space:nowrap;overflow:hidden}
html.v9 #E .feuille .pq .pq-h>button::after{content:"libre";font:400 12px/1.2 Jost,sans-serif;opacity:.8}
html.v9 #E .feuille .pq .pq-h>.v9r-pris{background:var(--n9-ciel,#C8E6FC);color:var(--n9-nuit,#1C2B4B);cursor:default}
html.v9 #E .feuille .pq .pq-h>.v9r-pris b{font:600 15px/1.15 Jost,sans-serif}
html.v9 #E .feuille .pq .pq-h>.v9r-pris small{max-width:100%;overflow:hidden;text-overflow:ellipsis;font:400 12px/1.2 Jost,sans-serif}
html.v9 #E .feuille .pq .pq-corps{padding-bottom:96px}
html.v9 #E .feuille .pq [data-v9r-ok]{position:fixed;left:16px;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));width:auto;margin:0;z-index:5;box-shadow:0 8px 24px -8px rgba(28,43,75,.45)}
html.v9 #E .feuille .pq::after{content:"";position:fixed;left:0;right:0;bottom:0;height:96px;background:linear-gradient(color-mix(in srgb,var(--n9-fond,#EEF3F8) 0%,transparent),var(--n9-fond,#EEF3F8) 45%);pointer-events:none;z-index:4}
@media (max-width:359px){html.v9 #E .feuille .pq .pq-h{grid-template-columns:repeat(3,minmax(0,1fr))}}
html.v9 #E .feuille .pq-h button{flex:1 0 auto;min-width:60px;max-width:calc(25% - 6px);height:36px;padding:0 10px;border:0;border-radius:14px;background:${VERT_F};color:${VERT_T};font:400 14.5px Jost,sans-serif;white-space:nowrap;animation:none}
html.v9 #E .feuille .pq-h button.choisi{background:${VERT};color:#fff}
html.v9 #E .feuille .pq-vide{font:400 14px Jost,sans-serif;color:var(--n9-gris);opacity:1}
html.v9 #E .feuille .pq-autre{margin:12px auto 0;font:400 14px Jost,sans-serif;color:var(--n9-gris);opacity:1;text-underline-offset:3px}
html.v9 #E .v9r-ok{display:block;width:100%;height:54px;margin:16px 0 0;border:0;border-radius:27px;background:var(--n9-nuit);color:#fff;font:500 16.5px Jost,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 16px;cursor:pointer;transition:transform .12s ease-out,opacity .15s}
html.v9 #E .v9r-ok:active{transform:scale(.97)}
html.v9 #E .v9r-ok.eteint{opacity:.45}
@media (max-width:359px){html.v9 #E .feuille .pq h3{font-size:20px!important}html.v9 #E .v9r-ok{font-size:15px}html.v9 #E .feuille .pq-h button{min-width:54px;max-width:calc(25% - 6px)}html.v9 #E .feuille .pq-racc{flex-wrap:nowrap;overflow-x:auto}html.v9 #E .feuille .pq-d{width:34px;height:34px}}

/* ===== Partager mes créneaux (Mes dispos) ===== */
html.v9 #E .feuille.v9r-f.md-f{padding:12px 0 0!important}
html.v9 #E .feuille.v9r-f .md-tete{padding:44px 56px 0}
html.v9 #E .feuille.v9r-f .md h3{font:500 12.5px/1.2 Jost,sans-serif!important;letter-spacing:.14em!important;color:var(--n9-gris)!important}
html.v9 #E .feuille.v9r-f .md-presta{margin-top:6px;padding:4px 6px!important;font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.14em;color:var(--n9-nuit)!important}
html.v9 #E .feuille.v9r-f .md-filtres{gap:18px;margin:6px 16px 4px}
html.v9 #E .feuille.v9r-f .md-filtres button{height:auto;padding:6px 10px!important;border-radius:14px;font:400 15px Jost,sans-serif!important;color:var(--n9-gris)}
html.v9 #E .feuille.v9r-f .md-filtres .on{background:var(--n9-nuit)!important;color:#fff!important;font-weight:400}
html.v9 #E .feuille.v9r-f .md-filtres .on span{text-decoration:none}
html.v9 #E .feuille.v9r-f .md-liste{border-top:0;padding:0 0 8px}
html.v9 #E .feuille.v9r-f .md-st{padding:4px 8px 6px}
html.v9 #E .feuille.v9r-f .md-st b{font:500 17px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille.v9r-f .md-st small{font:400 12.5px Jost,sans-serif;color:var(--n9-bleu)}
html.v9 #E .feuille.v9r-f .md-fl{width:36px;height:36px;font-size:0!important;color:var(--n9-nuit);display:grid;place-items:center}
html.v9 #E .feuille.v9r-f .md-fl::before{content:"";width:9px;height:15px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 14'%3E%3Cpath d='M6.5 1.5L1.5 7l5 5.5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 14'%3E%3Cpath d='M6.5 1.5L1.5 7l5 5.5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
html.v9 #E .feuille.v9r-f .md-fl[data-md="sap"]::before{transform:scaleX(-1)}
/* la semaine dans une carte blanche */
html.v9 #E .feuille.v9r-f .md-sg{background:#fff;border-radius:18px;padding:6px 4px 8px 0}
html.v9 #E .feuille.v9r-f .md-ax span{font:400 10.5px Jost,sans-serif;color:#98A2B3}
html.v9 #E .feuille.v9r-f .md-cjt{font:400 11.5px/1.2 Jost,sans-serif;color:var(--n9-gris);border-bottom:.5px solid var(--n9-trait)}
html.v9 #E .feuille.v9r-f .md-cjt b{font:500 16px Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille.v9r-f .md-cjt.auj b{color:var(--n9-bleu)}
html.v9 #E .feuille.v9r-f .md-cjt.auj{color:var(--n9-gris)}
html.v9 #E .feuille.v9r-f .md-cj.gris .md-cjt b{color:#B4BDCA}
html.v9 #E .feuille.v9r-f .md-cjc{border-left:0}
html.v9 #E .feuille.v9r-f .md-cjc i{border-top:.5px solid var(--n9-trait)}
html.v9 #E .feuille.v9r-f .md-cj.gris .md-cjc{background:repeating-linear-gradient(135deg,rgba(31,43,64,.05) 0 5px,transparent 5px 10px)}
/* les heures libres en vert. 11/12 (Marie : « les créneaux dispo sur le site et dans les horaires en vert foncé, ceux hors heures site en vert clair ») :
   puis « juste inverse les couleurs, fais pas plus foncé ») : on échange seulement les deux verts d'avant : heures du site = l'ancien vert du midi.
   Les heures de la pause (md-midi) prennent l'ancien vert clair : mes-dispos.js. */
html.v9 #E .feuille.v9r-f .md-bl{background:#A8D5B8!important;color:#1D5034!important;border-radius:8px;font:500 11.5px Jost,sans-serif!important}
html.v9 #E .feuille.v9r-f .md-bl.on{background:#1D5034!important;color:#fff!important}
html.v9 #E .feuille.v9r-f .md-pr{border-radius:8px;background:#fff;box-shadow:inset 0 0 0 1px var(--n9-trait)}
html.v9 #E .feuille.v9r-f .md-pr b{font:500 10.5px/1.15 Jost,sans-serif;color:var(--n9-nuit)}
html.v9 #E .feuille.v9r-f .md-pr small{font:400 10px Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .feuille.v9r-f .md-pr.bas{justify-content:center}
/* en bas : la légende « Libre », puis Copier (foncé) et Enregistrer l'image (au trait) */
html.v9 #E .feuille.v9r-f .md-bas{border-top:0;padding:4px 16px calc(env(safe-area-inset-bottom,0px) + 56px)}
html.v9 #E .feuille.v9r-f .md-ligne{margin:6px 0 12px;align-items:center}
html.v9 #E .v9r-leg{flex:none;display:inline-flex;align-items:center;font:400 13.5px Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .v9r-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;background:#9CCFB0;margin-right:6px}
html.v9 #E .md-ligne.v9r-indice .md-choisi{display:none}
html.v9 #E .feuille.v9r-f .md-choisi{font:400 13.5px Jost,sans-serif;color:var(--n9-gris)}
html.v9 #E .feuille.v9r-f .md-boutons{gap:10px}
html.v9 #E .feuille.v9r-f .md-boutons .md-envoi{height:46px;border-radius:23px;background:var(--n9-nuit)!important;color:#fff!important;font:500 15px Jost,sans-serif!important}
html.v9 #E .feuille.v9r-f .md-boutons .md-story{height:46px;border-radius:23px;background:none!important;box-shadow:inset 0 0 0 1.5px var(--n9-nuit)!important;color:var(--n9-nuit)!important;font:500 15px Jost,sans-serif!important}
@media (max-height:700px){html.v9 #E .feuille.v9r-f .md-tete{padding-top:14px}html.v9 #E .feuille.v9r-f .md-bas{padding-bottom:calc(env(safe-area-inset-bottom,0px) + 14px)}html.v9 #E .feuille.v9r-f .md-ligne{margin:4px 0 8px}}
@media (max-width:360px){html.v9 #E .feuille.v9r-f .md-presta{font-size:15px!important;letter-spacing:.1em}html.v9 #E .feuille.v9r-f .md-tete{padding-left:48px;padding-right:48px}html.v9 #E .feuille.v9r-f .md-boutons .md-envoi,html.v9 #E .feuille.v9r-f .md-boutons .md-story{font-size:13.5px!important}html.v9 #E .feuille.v9r-f .md-filtres{gap:10px}}
@media (prefers-reduced-motion:reduce){html.v9 #E .v9r-cli.secoue{animation:none}}`;
  document.head.appendChild(st);
})();
