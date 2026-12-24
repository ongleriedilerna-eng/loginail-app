/* ===== 26/11 (Marie : « À déclarer à l'URSSAF ce mois […] ok on fait ça », version A, maquette maquettes/urssaf-2611/) =====
   · Accueil : une carte rose « À déclarer à l'URSSAF » SEULEMENT les derniers jours avant la date limite (à partir du 20),
     jusqu'à ce qu'elle touche « J'ai déclaré ✓ ». · « Mon bilan » : toujours, en bas.
   · Montant = ce qu'elle a ENCAISSÉ dans l'appli (tickets, acompte compris) ; si elle n'utilise pas la caisse : les prix des rendez-vous faits.
     Les rendez-vous faits sans ticket sont montrés à part (« si elle t'a payée, ajoute-la »), jamais ajoutés tout seuls.
   · Tous les mois (limite : dernier jour du mois suivant) ou tous les 3 mois (30 avril, 31 juillet, 31 octobre, 31 janvier) : son choix, gardé dans le téléphone.
   · La loi : déclarer même à 0 €. Pas de calcul des cotisations (taux à vérifier avant).
   · Essai : ?urssaf-jour=2026-11-25 fait comme si on était ce jour-là.
   27/11 · D131 (Marie : « faut pas faire peur aux pros qui déclarent rien ou pas beaucoup », maquettes/urssaf-doux-2711, version 1) :
     la carte ne montre JAMAIS de montant (juste la date) ; dans le détail, le montant reste caché derrière « Voir mon chiffre » (rien n'est lu
     sur le serveur avant) ; plus de « rendez-vous pas encaissés ici » ni « ajoute-la » ; « Ne plus me le rappeler » + interrupteur Réglages › Rappel URSSAF.
     Loginail n'envoie rien à l'URSSAF ni aux impôts. Jamais de bouton pour effacer des encaissements (D131). */
(function () {
  const AUJ = () => { const q = new URLSearchParams(location.search).get("urssaf-jour"); return q && /^\d{4}-\d\d-\d\d$/.test(q) ? new Date(q + "T12:00:00") : new Date(); };
  const MOISM = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const uid = () => (S.user && S.user.id) || "x";
  const lit = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const ecrit = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const RYTHME = () => lit("loginail-urssaf-rythme-" + uid(), "mois") === "trim" ? "trim" : "mois";
  const eu = v => (Math.round(v * 100) % 100 ? (+v).toFixed(2).replace(".", ",") : String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " ")) + " €";
  const jourM = d => `${d.getDate()} ${MOISM[d.getMonth()]}`;
  const Maj = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* la période à déclarer (finie) et celle en cours */
  function finie(r, d) {
    const y = d.getFullYear(), m = d.getMonth();
    if (r === "mois") return { de: new Date(y, m - 1, 1), a: new Date(y, m, 1), limite: new Date(y, m + 1, 0), fenetre: d.getDate() >= 20 };
    const q = Math.floor(m / 3);
    return { de: new Date(y, (q - 1) * 3, 1), a: new Date(y, q * 3, 1), limite: new Date(y, q * 3 + 1, 0), fenetre: m % 3 === 0 && d.getDate() >= 20 };
  }
  function enCours(r, d) {
    const y = d.getFullYear(), m = d.getMonth();
    if (r === "mois") return { de: new Date(y, m, 1), a: new Date(y, m + 1, 1), limite: new Date(y, m + 2, 0), enCours: true };
    const q = Math.floor(m / 3);
    return { de: new Date(y, q * 3, 1), a: new Date(y, q * 3 + 3, 1), limite: new Date(y, q * 3 + 4, 0), enCours: true };
  }
  const nomP = p => { const f = new Date(p.a - 1); return p.de.getMonth() === f.getMonth() ? `${Maj(MOISM[p.de.getMonth()])} ${p.de.getFullYear()}` : `${Maj(MOISM[p.de.getMonth()])} – ${MOISM[f.getMonth()]} ${f.getFullYear()}`; };
  const cleFait = (r, p) => `loginail-urssaf-fait-${uid()}-${r}-${p.de.getFullYear()}-${p.de.getMonth() + 1}`;
  const fait = (r, p) => lit(cleFait(r, p), "") === "1";
  const cleOff = () => "loginail-urssaf-off-" + uid();
  const OFF = () => lit(cleOff(), "") === "1";
  /* 27/11 (Marie : « une croix et ça lui enlève et basta ») : la croix cache la carte de l'Accueil jusqu'à la prochaine déclaration */
  const cleCache = p => `loginail-urssaf-cache-${uid()}-${p.r}-${p.de.getFullYear()}-${p.de.getMonth() + 1}`;
  /* ce qu'on montre : la période finie tant qu'elle n'est pas déclarée, sinon celle en cours */
  const laPeriode = () => { const r = RYTHME(), d = AUJ(), f = finie(r, d), mois = r === "mois";
    return (mois ? !fait(r, f) : f.fenetre && !fait(r, f)) ? Object.assign(f, { r }) : Object.assign(enCours(r, d), { r }); };

  /* le montant : tickets de la période + rendez-vous faits sans ticket (à part) */
  const CACHE = {};
  const prix = r => { const v = typeof prixDe === "function" ? prixDe(r.prix) : parseFloat(String(r.prix || "").replace(",", ".")); return v > 0 ? +v : 0; };
  async function montant(p) {
    const k = p.r + "|" + +p.de + "|" + (typeof CAISSE === "function" && CAISSE() ? 1 : 0) + "|" + (S.tickets || []).length + "|" + (S.rdv || []).length + "|" + (typeof avantEntre === "function" ? avantEntre(p.de, p.a) : 0);   /* un nouveau ticket = on recompte */
    if (CACHE[k] && Date.now() - CACHE[k].t < 120000) return CACHE[k];
    const de = p.de.toISOString(), a = p.a.toISOString(), now = AUJ();
    const [t, rv] = await Promise.all([
      sb.from("tickets").select("total,cree_le,rendez_vous_id").gte("cree_le", de).lt("cree_le", a),
      sb.from("rendez_vous").select("id,prix,statut,cliente_id,debut,fin").gte("debut", de).lt("debut", a)]);
    if ((t && t.error) || (rv && rv.error)) throw (t.error || rv.error);
    const T = (t && t.data) || [], vus = new Set(T.map(x => x.rendez_vous_id)), caisse = typeof CAISSE === "function" ? CAISSE() : true;
    const faits = ((rv && rv.data) || []).filter(r => r.cliente_id && r.statut !== "annule" && r.statut !== "absente" && new Date(r.fin) <= now);
    const sansT = faits.filter(r => !vus.has(r.id));
    const v = caisse ? { total: T.reduce((s, x) => s + (+x.total || 0), 0), horsCaisse: sansT.reduce((s, r) => s + prix(r), 0), nHors: sansT.length, caisse }
      : { total: faits.reduce((s, r) => s + prix(r), 0), horsCaisse: 0, nHors: 0, caisse };
    v.total += (typeof avantEntre === "function" ? avantEntre(p.de, p.a) : 0);   /* D241 : « Déjà encaissé avant Loginail » (le mois où elle a commencé) */
    return (CACHE[k] = Object.assign(v, { t: Date.now() }));
  }

  const IC = '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>';
  const OEIL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/></svg>';
  const CADENAS = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
  /* D131 : aucun montant sur la carte, juste la date */
  const carte = (p, rappel) => { const c = `<button class="urs${rappel ? " rappel" : ""}" data-urs="ouvre"><span class="ic">${IC}</span><span class="t"><b>Ta déclaration URSSAF</b><small>${p.enCours ? nomP(p) + " · en cours" : "À faire avant le " + jourM(p.limite)}</small></span>${rappel ? "" : '<span class="fl" aria-hidden="true">›</span>'}</button>`;
    return rappel ? `<div class="urs-w">${c}<button class="urs-x" data-urs="cache" aria-label="Cacher jusqu’à la prochaine déclaration">×</button></div>` : c; };

  /* ---------- 1 · l'Accueil : seulement avant la date limite ---------- */
  const acc0 = VUES.acc;
  /* 24/12 (Marie : « ça fait peur quand t'arrives et tu vois ça […] au bout d'une semaine ») : rien sur l'Accueil la 1re semaine du compte ;
     la carte de « Mon bilan » et l'interrupteur de Réglages sont là dès le début, pour celle qui les cherche. */
  const arrive = () => { const c = S.user && S.user.created_at; return !!c && AUJ() - new Date(c) < 7 * 864e5; };
  VUES.acc = () => { const h = acc0(); if (!S.user || OFF() || arrive()) return h;
    const p = laPeriode(); if (p.enCours || !finie(p.r, AUJ()).fenetre || lit(cleCache(p), "") === "1") return h;
    const f = document.createElement("div"); f.innerHTML = h; const haut = f.querySelector(".v-haut");
    if (haut) haut.insertAdjacentHTML("afterend", carte(p, true)); else f.insertAdjacentHTML("afterbegin", carte(p, true));
    return f.innerHTML; };

  /* ---------- 2 · « Mon bilan » : toujours, en bas ---------- */
  new MutationObserver(() => { const h = E.querySelector(".fc h3"); if (!h || h.textContent.trim() !== "Mon bilan" || E.querySelector(".fc .urs")) return;
    h.parentElement.insertAdjacentHTML("beforeend", `<div class="urs-k">Pour l’URSSAF</div>${carte(laPeriode(), false)}`); }).observe(E, { childList: true, subtree: true });

  /* ---------- 3 · le détail ----------
     20/12 (D368, Marie : « Oui, je la garde ») : dessiné comme « Ma caisse » : titre à gauche, « Voir mon chiffre » et le chiffre dans le bloc bleu nuit
     (.noire.cs-noire), encadrés blancs ; plus de rose ni de beige.
     20/12 (Marie : « quand je glisse, faut que ça aille dans tous les 3 mois […] fluide comme Apple, il faut pas que ça saute ; quand je fais tous les 3 mois,
     ça se remet en bas ») : changer de rythme ne redessine plus la fenêtre (avant : ouvre() à nouveau, la fenêtre changeait de hauteur et redescendait,
     et l'écran de derrière descendait) ; on change seulement ce qui change, et la fenêtre garde EXACTEMENT sa hauteur :
     · la phrase du haut tient sur une ligne (« Octobre – décembre 2026 · en cours ») ; la phrase du bloc a toujours la place de 2 lignes ;
     · période pas finie : la place du bouton « J'ai déclaré » est gardée par « Rien à déclarer pour l'instant » ;
     · le rond blanc GLISSE d'un côté à l'autre (courbe des fenêtres de l'iPhone), depuis là où il est, même en plein vol ;
     · on peut le TIRER au doigt : il suit 1:1 après 6 px, résiste aux bords, se pose du côté où on le lance (projection de la vitesse, comme Apple) ;
     · les textes qui changent : fondu court. « Réduire les animations » : tout est posé tout de suite. */
  const COURBE = "cubic-bezier(.32,.72,0,1)", calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const enHaut = p => nomP(p) + (p.enCours ? " · en cours" : " · à faire avant le " + jourM(p.limite));
  const sousChiffre = p => (typeof CAISSE === "function" && !CAISSE() ? "d’après les prix de tes rendez-vous faits" : "ce que tu as encaissé dans l’appli") + (p.enCours ? "" : " en " + nomP(p).toLowerCase());
  const VOIR = `<button class="urs-voir" data-urs="voir">${OEIL}Voir mon chiffre</button>`;
  const leBas = p => p.enCours ? '<div class="urs-pas">Rien à déclarer pour l’instant</div>' : '<button class="btn bp-p urs-fait" data-urs="fait">J’ai déclaré ✓</button>';
  const cote = r => r === "trim" ? 1 : 0;
  function detail() {
    const p = laPeriode(), r = p.r;
    ouvre(`<div class="urs-f"><h3>Ta déclaration URSSAF</h3><div class="sous" data-urs-h>${enHaut(p)}</div>
      <div class="urs-bas" role="tablist"><i class="urs-pouce" aria-hidden="true" style="transform:translateX(${cote(r) * 100}%)"></i>${[["mois", "Tous les mois"], ["trim", "Tous les 3 mois"]].map(([k, t]) => `<button role="tab" data-urs="rythme" data-r="${k}" class="${k === r ? "on" : ""}" aria-selected="${k === r}">${t}</button>`).join("")}</div>
      <div class="urs-page"><div class="noire cs-noire urs-bloc"><div data-urs-g>${VOIR}</div><div class="urs-s" data-urs-s>${sousChiffre(p)}</div></div>
      <div class="urs-prive">${CADENAS}<span>Ce chiffre reste dans ton téléphone. <b>Loginail n’envoie rien</b> à l’URSSAF ni aux impôts : c’est toi qui déclares.</span></div>
      <div data-urs-b>${leBas(p)}</div>
      <div class="urs-liens"><button class="urs-lien" data-urs="site">Site de l’URSSAF</button>${OFF() ? "" : '<button class="urs-lien" data-urs="stop">Ne plus me le rappeler</button>'}</div></div></div>`);
  }
  /* le rond blanc : où il est vraiment à l'écran (en plein vol compris), puis le faire glisser du côté k depuis là */
  const xDe = el => { const t = getComputedStyle(el).transform; return t && t !== "none" ? new DOMMatrix(t).m41 : 0; };
  function glisse(po, k, depuis) {
    po.getAnimations().forEach(a => a.cancel());
    const fin = `translateX(${k * 100}%)`; po.style.transform = fin;   /* en % de sa largeur : juste même si la fenêtre change de taille */
    if (depuis == null || calme() || !po.animate) return;
    po.animate([{ transform: `translateX(${depuis}px)` }, { transform: fin }], { duration: 420, easing: COURBE });
  }
  /* changer de rythme : on garde la fenêtre, on change seulement ce qui change */
  /* sens : -1 = vers « Tous les 3 mois » (la page part à gauche), 1 = vers « Tous les mois » ; page : où était la page tirée au pouce (sinon null) */
  function changeRythme(r, depuis, page) {
    if (r !== RYTHME()) {
      ecrit("loginail-urssaf-rythme-" + uid(), r);
      /* seule la carte de l'Accueil montre la période : on ne redessine l'écran de derrière que si c'est l'Accueil, et APRÈS le glissé
         (redessiner tout un écran pendant le glissé le faisait démarrer en retard ; en Réglages sans Plus, l'écran descendait de 79 px) */
      clearTimeout(changeRythme.t);
      if (S.onglet === "acc") changeRythme.t = setTimeout(() => { const v = E.querySelector(".vue.on"), haut = v ? v.scrollTop : null;
        try { rendu(); } catch (x) { console.warn(x); }
        if (v && haut != null) requestAnimationFrame(() => { if (v.scrollTop !== haut) v.scrollTop = haut; }); }, calme() ? 0 : 450);
    }
    const f = E.querySelector(".fc .urs-f"); if (!f) return detail();
    const p = laPeriode();
    f.querySelectorAll('[data-urs="rythme"]').forEach(b => { const on = b.dataset.r === p.r; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    const po = f.querySelector(".urs-pouce"); if (po) glisse(po, cote(p.r), depuis);
    const anime = !calme() && !!f.animate;
    const h = f.querySelector("[data-urs-h]"); if (h && h.textContent !== enHaut(p)) { h.textContent = enHaut(p); if (anime) h.animate([{ opacity: .15 }, { opacity: 1 }], { duration: 240, easing: "ease-out" }); }
    const s = f.querySelector("[data-urs-s]"); if (s) s.textContent = sousChiffre(p);
    const g = f.querySelector("[data-urs-g]"); if (g && !g.querySelector('[data-urs="voir"]')) g.innerHTML = VOIR;   /* D131 : le chiffre de l'autre période n'est lu que si elle le demande */
    const b = f.querySelector("[data-urs-b]"); if (b && !!b.querySelector(".urs-pas") !== !!p.enCours) b.innerHTML = leBas(p);
    /* 20/12 (Marie : « je glisse à gauche → tous les 3 mois, je glisse à droite → tous les mois ») : la nouvelle page arrive du côté opposé,
       depuis là où était l'ancienne si elle a été tirée au pouce (sinon d'un petit pas) ; 380 ms, courbe des fenêtres de l'iPhone */
    const pg = f.querySelector(".urs-page"); if (!pg) return;
    pg.getAnimations().forEach(a => a.cancel()); pg.style.transform = ""; pg.style.opacity = "";
    if (!anime) return;
    const sens = p.r === "trim" ? -1 : 1, de = page != null ? page - sens * pg.clientWidth : -sens * 56;
    pg.animate([{ transform: `translateX(${de}px)`, opacity: page != null ? .55 : .2 }, { transform: "none", opacity: 1 }], { duration: 380, easing: COURBE });
  }
  /* le montant n'est lu (sur le serveur) que si elle le demande */
  async function voir() {
    const g = E.querySelector(".fc [data-urs-g]"); if (!g) return; g.innerHTML = '<div class="urs-gros">…</div>';
    try { const v = await montant(laPeriode()); const x = E.querySelector(".fc [data-urs-g]"); if (x) x.innerHTML = `<div class="urs-gros urs-montre">${eu(v.total)}</div>`; }
    catch (e) { console.warn("urssaf", e); const x = E.querySelector(".fc [data-urs-g]"); if (x) x.innerHTML = VOIR; dit("Pas de réseau : réessaie dans un instant"); }
  }
  /* tirer le rond au doigt. Le doigt n'est pris que quand ça glisse vraiment (6 px, plutôt de côté) : un simple toucher reste un toucher. */
  let T = null, avale = 0;
  addEventListener("pointerdown", e => { const bas = e.target.closest && e.target.closest("#E .fc .urs-bas"); T = null;
    if (!bas || e.button > 0 || !e.isPrimary) return; const po = bas.querySelector(".urs-pouce"); if (!po) return;
    T = { bas, po, id: e.pointerId, x0: e.clientX, y0: e.clientY, z: bas.getBoundingClientRect().width / (bas.offsetWidth || 1) || 1, bouge: false, pts: [] }; }, true);
  addEventListener("pointermove", e => { if (!T || e.pointerId !== T.id) return;
    const dx = (e.clientX - T.x0) / T.z, dy = (e.clientY - T.y0) / T.z;
    if (!T.bouge) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { T = null; return; }   /* elle fait défiler la fenêtre */
      T.bouge = true; T.x0 = e.clientX; T.depart = xDe(T.po); T.max = T.po.offsetWidth;   /* repris là où il est, même en plein vol */
      T.po.getAnimations().forEach(a => a.cancel());
      try { T.bas.setPointerCapture(T.id); } catch (x) {}
      T.bas.classList.add("urs-tenu");
    }
    if (e.cancelable) e.preventDefault();
    let x = T.depart + (e.clientX - T.x0) / T.z; const M = T.max, c = .55;
    if (x < 0) x = -(-x * M * c) / (M + c * -x); else if (x > M) x = M + ((x - M) * M * c) / (M + c * (x - M));   /* résiste au bord */
    T.po.style.transform = `translateX(${x}px)`;
    T.pts.push([x, e.timeStamp]); if (T.pts.length > 5) T.pts.shift(); }, { capture: true, passive: false });
  const lache = (e, annule) => { if (!T || (e && e.pointerId !== T.id)) return; const t = T; T = null;
    if (!t.bouge) return;   /* un simple toucher : le clic s'en occupe */
    avale = Date.now(); t.bas.classList.remove("urs-tenu");
    const x = xDe(t.po), a = t.pts[0], z = t.pts[t.pts.length - 1];
    const v = !annule && a && z && z[1] - a[1] > 0 && performance.now() - z[1] < 120 ? (z[0] - a[0]) / (z[1] - a[1]) * 1000 : 0;   /* px/s ; doigt resté immobile = pas d'élan */
    const k = x + (v / 1000) * .99 / (1 - .99) > t.max / 2 ? 1 : 0;   /* où le lancer l'emmène (projection d'Apple, version vive) */
    const r = k ? "trim" : "mois";
    if (r !== RYTHME()) changeRythme(r, x); else glisse(t.po, k, x); };
  addEventListener("pointerup", e => lache(e, false), true);
  addEventListener("pointercancel", e => lache(e, true), true);

  /* 20/12 (Marie : « tu n'as pas compris : je veux pouvoir swipe avec le pouce ; je glisse à droite → tous les mois, je glisse à gauche → tous les 3 mois ») :
     tout ce qui est SOUS le sélecteur est une page qu'on tourne au pouce. Après 9 px, si le geste est plus de côté que vertical, elle suit le pouce 1:1
     et le rond blanc avance avec elle ; vers le côté où il n'y a rien, ça résiste (moitié moins). Au lâcher : plus de 30 % de la largeur, ou un lancer
     rapide (projection de la vitesse) → l'autre choix ; sinon elle revient (300 ms). Un geste vertical reste à la fenêtre (fermer, défiler). */
  let PG = null;
  addEventListener("pointerdown", e => { PG = null; if (T || e.button > 0 || !e.isPrimary) return;
    const pg = e.target.closest && e.target.closest("#E .fc .urs-page"); if (!pg) return;
    const f = pg.closest(".urs-f"), po = f && f.querySelector(".urs-pouce"); if (!po) return;
    PG = { f, pg, po, id: e.pointerId, x0: e.clientX, y0: e.clientY, z: pg.getBoundingClientRect().width / (pg.offsetWidth || 1) || 1, sens: 0, pts: [] }; }, true);
  addEventListener("pointermove", e => { if (!PG || e.pointerId !== PG.id) return;
    const dx = (e.clientX - PG.x0) / PG.z, dy = (e.clientY - PG.y0) / PG.z;
    if (!PG.sens) {
      if (Math.hypot(dx, dy) < 9) return;
      if (Math.abs(dy) >= Math.abs(dx)) { PG = null; return; }   /* vertical : c'est pour la fenêtre */
      PG.sens = 1; PG.on = cote(RYTHME()); PG.W = PG.pg.offsetWidth; PG.M = PG.po.offsetWidth;
      PG.pg.getAnimations().forEach(a => a.cancel()); PG.po.getAnimations().forEach(a => a.cancel());
      try { PG.f.setPointerCapture(PG.id); } catch (x) {}
    }
    if (e.cancelable) e.preventDefault();
    const d = (e.clientX - PG.x0) / PG.z, W = PG.W, libre = PG.on === 0 ? d < 0 : d > 0;   /* on ne peut aller que vers l'autre choix */
    const x = libre ? d : (d * W * .55) / (W + .55 * Math.abs(d)) * .5;
    PG.pg.style.transform = `translateX(${x}px)`; PG.pg.style.opacity = String(1 - Math.min(.45, Math.abs(x) / W * .6));
    PG.po.style.transform = `translateX(${Math.max(-6, Math.min(PG.M + 6, PG.on * PG.M - x / W * PG.M))}px)`;   /* le rond avance avec la page */
    PG.pts.push([x, e.timeStamp]); if (PG.pts.length > 5) PG.pts.shift(); }, { capture: true, passive: false });
  const lachePage = (e, annule) => { if (!PG || (e && e.pointerId !== PG.id)) return; const t = PG; PG = null; if (!t.sens) return;
    avale = Date.now();   /* le clic qui suit le glissé ne doit rien déclencher */
    const x = xDe(t.pg), a = t.pts[0], z = t.pts[t.pts.length - 1];
    const v = !annule && a && z && z[1] - a[1] > 0 && performance.now() - z[1] < 120 ? (z[0] - a[0]) / (z[1] - a[1]) * 1000 : 0;
    const fin = x + (v / 1000) * .99 / (1 - .99);
    const k = t.on === 0 ? (fin < -t.W * .3 ? 1 : 0) : (fin > t.W * .3 ? 0 : 1);
    if (!annule && k !== t.on) return changeRythme(k ? "trim" : "mois", xDe(t.po), x);
    /* pas assez loin : la page et le rond reviennent à leur place */
    const op = t.pg.style.opacity || "1"; t.pg.style.transform = ""; t.pg.style.opacity = "";
    const ici = xDe(t.po); glisse(t.po, t.on, null);
    if (!calme() && t.pg.animate) { t.pg.animate([{ transform: `translateX(${x}px)`, opacity: op }, { transform: "none", opacity: 1 }], { duration: 300, easing: COURBE });
      t.po.animate([{ transform: `translateX(${ici}px)` }, { transform: `translateX(${t.on * 100}%)` }], { duration: 300, easing: COURBE }); } };
  addEventListener("pointerup", e => lachePage(e, false), true);
  addEventListener("pointercancel", e => lachePage(e, true), true);
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-urs]"); if (!b) return; e.preventDefault(); e.stopPropagation(); const k = b.dataset.urs;
    if (Date.now() - avale < 400 && b.closest(".urs-f")) return;   /* le clic qui suit un glissé (rond ou page) : déjà fait */
    if (k === "ouvre") return detail();
    if (k === "voir") return voir();
    if (k === "cache") { ecrit(cleCache(laPeriode()), "1"); const w = b.closest(".urs-w");
      const fin = () => { rendu(); dit("Cachée jusqu’à la prochaine déclaration"); };
      if (w && w.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) { const a = w.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 200, easing: "ease-in" }); a.onfinish = fin; } else fin(); return; }
    if (k === "stop") { ecrit(cleOff(), "1"); ferme(); rendu(); return dit("C’est fait. Tu peux le remettre dans Réglages › Rappel URSSAF"); }
    if (k === "re-sw") { const off = !OFF(); ecrit(cleOff(), off ? "1" : ""); rendu(); return dit(off ? "Rappel URSSAF éteint" : "Rappel URSSAF allumé : la date, quelques jours avant"); }
    if (k === "rythme") { if (Date.now() - avale < 400 || b.dataset.r === RYTHME()) return;   /* le clic qui suit un glissé : déjà fait */
      const po = b.parentElement.querySelector(".urs-pouce"); return changeRythme(b.dataset.r, po ? xDe(po) : null); }
    if (k === "fait") { const p = laPeriode(); ecrit(cleFait(p.r, p), "1"); ferme(); rendu(); return dit("Noté ✓ Je te le rappellerai la prochaine fois"); }
    if (k === "site") window.open("https://www.autoentrepreneur.urssaf.fr", "_blank", "noopener"); }, true);

  /* ---------- 4 · Réglages › Rappel URSSAF (D131) ---------- */
  const re0 = VUES.re;
  VUES.re = () => { const h = re0(); if (!S.user) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const lig = `<div class="ligne"><span class="s5-ic">${IC.replace(/width="21" height="21"/, 'width="17" height="17"')}</span><div class="t">Rappel URSSAF<span>La date de ta déclaration, quelques jours avant</span></div><button class="sw${OFF() ? "" : " on"}" data-urs="re-sw" aria-label="Rappel URSSAF"></button></div>`;
    const k = [...f.querySelectorAll(".k")].find(x => x.textContent.trim() === "Ma caisse"), l = k && k.nextElementSibling;
    if (l && l.classList.contains("liste")) l.insertAdjacentHTML("beforeend", lig); else f.insertAdjacentHTML("beforeend", `<div class="k">Pour l’URSSAF</div><div class="liste">${lig}</div>`);
    return f.innerHTML; };

  const st = document.createElement("style");
  st.textContent = `#E .urs{display:flex;align-items:center;gap:12px;width:100%;margin:12px 0 4px;padding:13px 14px;border:0;border-radius:20px;background:#fff;box-shadow:none;font:inherit;text-align:left;color:var(--v-fonce,#1C2B4B);cursor:pointer;transition:transform .12s}
#E .urs:active{transform:scale(.98)}
#E .urs .ic{flex:none;width:38px;height:38px;border-radius:12px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);display:grid;place-items:center}
#E .urs .t{flex:1;min-width:0}#E .urs .t b{display:block;font-weight:500;font-size:15px}#E .urs .t small{display:block;font-size:12.5px;color:var(--gris,#6E7A8E);margin-top:1px}
#E .urs .fl{flex:none;color:#A9B4C4;font-size:20px;line-height:1}
#E .urs.rappel{animation:urs-in .3s ease-out;padding-right:48px}
#E .urs-w{position:relative}
#E .urs-x{position:absolute;top:50%;right:6px;transform:translateY(-50%);width:44px;height:44px;border:0;border-radius:50%;background:none;color:#A9B4C4;font:300 24px/1 Jost,sans-serif;cursor:pointer;display:grid;place-items:center}
#E .urs-x:active{background:rgba(28,43,75,.06)}
html body #E .urs-k{font-size:15px;font-weight:500;letter-spacing:normal;text-transform:none;color:var(--v-fonce,#1C2B4B);margin:20px 2px 8px}
#E .urs-f h3,#E .urs-f [data-urs-h]{text-align:left}
#E .urs-f [data-urs-h]{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .urs-bas{position:relative;display:flex;background:rgba(28,43,75,.06);border-radius:99px;padding:3px;margin:12px 0 4px;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
#E .urs-pouce{position:absolute;top:3px;bottom:3px;left:3px;width:calc(50% - 3px);border-radius:99px;background:#fff;box-shadow:0 2px 8px -4px rgba(0,0,0,.3);will-change:transform;pointer-events:none}
#E .urs-bas button{position:relative;z-index:1;flex:1;height:36px;border:0;border-radius:99px;background:none;font:inherit;font-size:13.5px;color:var(--gris,#6E7A8E);cursor:pointer;transition:color .25s;-webkit-tap-highlight-color:transparent}
#E .urs-bas button.on{color:var(--v-fonce,#1C2B4B)}
#E .urs-bas.urs-tenu{cursor:grabbing}
#E .urs-bloc{text-align:center;margin-top:14px;padding:22px 22px 20px}
#E .urs-gros{font:700 46px/52px LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;font-variant-numeric:lining-nums;text-align:center;color:#EEF3F8;margin:6px 0 12px}
#E .urs-voir{display:flex;align-items:center;justify-content:center;gap:7px;width:-webkit-fit-content;width:fit-content;height:52px;padding:0 26px;margin:6px auto 12px;border:0;border-radius:99px;background:rgba(255,255,255,.16);box-shadow:none;font:inherit;font-size:15px;color:#EEF3F8;cursor:pointer;transition:transform .12s}
#E .urs-voir:active{transform:scale(.97)}
#E .urs-s{height:2.7em;line-height:1.35;display:flex;align-items:center;justify-content:center;font-size:15px;color:#EEF3F8;opacity:.85}
#E .urs-montre{animation:urs-in .25s ease-out}
#E .urs-prive{display:flex;gap:9px;align-items:flex-start;background:#fff;border-radius:20px;padding:14px 16px;font-size:13.5px;color:var(--v-fonce,#1C2B4B);line-height:1.42;margin-top:12px}
#E .urs-prive svg{flex:none;margin-top:1px;color:var(--gris,#6E7A8E)}#E .urs-prive b{font-weight:500}
html body #E .fc .urs-fait{width:100%;margin-top:14px}
#E .urs-pas{display:grid;place-items:center;width:100%;height:52px;margin-top:14px;border-radius:999px;background:rgba(28,43,75,.06);color:var(--gris,#6E7A8E);font-size:15px}
html.v9 #E#E:is(:has(>.vue.on:is([data-p="si"],[data-p="re"])),.c1-coul)>.feuille .urs-pas{height:54px}
#E .urs-lig{display:flex;justify-content:space-between;gap:10px;font-size:14px;padding:9px 2px;border-bottom:1px solid var(--v-trait,#EFE9E4)}#E .urs-lig span{color:var(--gris)}#E .urs-lig b{font-weight:500;white-space:nowrap}
#E .urs-info{background:#fff;border-radius:14px;padding:11px 13px;font-size:13px;color:var(--v-fonce,#1C2B4B);line-height:1.45;margin-top:12px}#E .urs-info b{font-weight:500}
#E .urs-f{touch-action:pan-y}
#E .urs-page{will-change:transform}
#E .urs-liens{display:flex;justify-content:center;gap:22px;margin-top:6px}
html body #E .urs-liens .urs-lien{width:auto;margin:0;white-space:nowrap}
#E .urs-lien{display:block;width:100%;min-height:44px;margin-top:6px;border:0;background:none;font:inherit;font-size:13.5px;color:var(--gris,#6E7A8E);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
@keyframes urs-in{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){#E .urs.rappel,#E .urs-montre{animation:none}}`;
  document.head.appendChild(st);
})();
