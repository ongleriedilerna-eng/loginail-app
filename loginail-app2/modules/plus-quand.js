/* ===== 25/11 (Marie, D122) : le « + » demande d'abord « Quand ? » — CALENDRIER + RACCOURCIS =====
   Maquette qui fait foi : maquettes/plus-quand-3-2511.html (téléphone « 1+ »). Refusés avant : bande de jours (plus-quand-2511.html),
   liste des prochaines places et roue (plus-quand-2-2511.html, plus-quand-3-2511.html).
   Le « + » ne vient pas d'une heure de l'agenda : il ouvrait le jour regardé, à 9 h, et la date ne se touchait pas.
   Maintenant : 4 raccourcis (« Le plus tôt », « Cette semaine », « Un samedi », « Dans 3 sem. »), une phrase rose qui dit le choix,
   le calendrier du mois (point = de la place, complet barré, fermé/passé gris, aujourd'hui entouré), dessous les heures libres
   du jour (la 1re en rose). Une heure touchée → « Nouveau rendez-vous » habituel sur ce jour, à cette heure ;
   la pastille de la date ramène à « Quand ? ». Toucher une heure vide de l'agenda ne change pas (l'heure est déjà choisie).
   Chargé AVANT agenda-vues.js : sinon, en vue Semaine, son « Quel jour ? » passerait devant.
   Heures libres : pas de 30 min dans ses horaires, hors pause, place pour 1 h, sans chevauchement ; on ne lit que début, fin, état.
   27/11 (Marie : « le 28 j'ai quelqu'un de 10h à 13h, ça me met 8h, 8h30, 9h… ; pose américaine c'est 8h30, semi c'est 8h et 9h ») :
   des puces de prestation en haut (la même que « Mes dispos », retenue), et les heures se COLLENT aux rendez-vous pour sa durée
   (même calcul que colle() de mes-dispos.js). L'heure touchée ouvre « Nouveau rendez-vous » avec cette prestation déjà choisie.
   27/11 (Marie : « j'arrive pas à aller plus loin que février 2027 ») : 12 mois au lieu de 92 jours. On lit d'abord 92 jours
   (ou jusqu'au mois de départ), puis chaque mois quand elle y arrive avec « › » (et le suivant, à l'avance). Un jour pas encore lu
   reste gris : il n'est jamais montré libre par erreur. */
(function () {
  const HORIZON = 366, D_ABORD = 92, TRANCHE = 28, PAS = 30, PLACE = 60;
  const JC = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."], JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const MC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const RACC = [["tot", "Le plus tôt"], ["sem", "Cette sem."], ["sam", "Un samedi"], ["s3", "Dans 3 sem."]];
  let Q = null;
  const CLE_P = "loginail-dispos-presta";
  /* les prestations, celles qu'elle fait le plus d'abord (comme « Mes dispos ») ; i = sa place dans prestasDispo() */
  function prestations() {
    const N = {}, depuis = Date.now() - 120 * 864e5;
    (S.tous || []).forEach(r => { if (r.cliente_id && r.titre && r.statut !== "annule" && +new Date(r.debut) > depuis) N[r.titre] = (N[r.titre] || 0) + 1; });
    /* 13/12 (Marie : des prestations, pas des options) : une option ne se cherche jamais seule, comme dans « Partager mes dispos » */
    const opt = p => !!(window.LOGI_PRESTA && LOGI_PRESTA.estPlus && LOGI_PRESTA.estPlus(p));
    return (typeof prestasDispo === "function" ? prestasDispo() : []).map((p, i) => ({ i, nom: String(p.nom), duree: +p.duree || 60, n: N[p.nom] || 0, o: opt(p) })).filter(p => !p.o).sort((a, b) => b.n - a.n || a.i - b.i);
  }
  const laPresta = () => Q && Q.P && Q.P[Q.p] || null;
  const enMin = t => { const [h, m] = String(t).split(":").map(Number); return h * 60 + (m || 0); };
  const horaires = () => { try { return ((S.site && S.site.donnees) || (window.brouillon && brouillon()) || {}).horaires || []; } catch (e) { return []; } };
  const hx = m => Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  const hDit = m => Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const auj0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const court = d => `${JC[d.getDay()]} ${d.getDate()} ${MC[d.getMonth()]}`;
  const grand = s => s.charAt(0).toUpperCase() + s.slice(1);
  const fin = () => plusJours(auj0(), HORIZON);

  /* null = fermé ou passé ; [] = complet */
  function libres(jour) {
    if (jour < auj0() || jour >= fin() || !Q || !Q.lu || jour >= Q.lu) return null;   /* pas encore lu = pas montré */
    const hor = horaires(), h0 = hor[(jour.getDay() + 6) % 7], h = window.PS ? PS.h(h0, jour) : h0;   /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */
    if (hor.length && !(h && h.d && h.f)) return null;
    const d0 = h && h.d ? enMin(h.d) : 9 * 60, f = h && h.f ? enMin(h.f) : 19 * 60;
    const pd = h && h.pd && h.pf ? enMin(h.pd) : null, pf = pd != null ? enMin(h.pf) : null;
    const now = new Date(), deja = memeJour(jour, now) ? now.getHours() * 60 + now.getMinutes() : -1, out = [];
    /* 27/11 : avec une prestation, les heures se collent aux rendez-vous (8h30 avant un 10h pour 1h30 ; 8h et 9h pour 1h) */
    const p = laPresta();
    if (p && window.colleDispos) {
      const murs = [], occ = (Q.occ || []).map(z => [(z[0] - jour) / 60000, (z[1] - jour) / 60000]);
      if (pd != null) murs.push([pd, pf]);
      if (deja > d0) murs.push([d0, deja]);
      return window.colleDispos(d0, f, Math.max(PAS, p.duree), murs, occ);
    }
    for (let t = d0; t + PLACE <= f; t += PAS) {
      if (pd != null && t < pf && t + PLACE > pd) continue;
      if (t < deja) continue;
      const a = new Date(jour); a.setHours(0, t, 0, 0); const b = +a + PLACE * 60000;
      if ((Q.occ || []).some(z => +a < z[1] && b > z[0])) continue;
      out.push(t);
    }
    return out;
  }
  /* par tranches, comme « Mes dispos » : au-delà de 1 000 lignes le serveur ne rend pas tout */
  const nbJours = (de, a) => Math.round((a - de) / 864e5);
  const finMois = m => { const f = new Date(m.getFullYear(), m.getMonth() + 1, 1); return f > fin() ? fin() : f; };
  async function lit(de, a) {
    const R = await Promise.all(Array.from({ length: Math.ceil(nbJours(de, a) / TRANCHE) }, (_, i) => { const t1 = plusJours(de, (i + 1) * TRANCHE);
      return sb.from("rendez_vous").select("debut,fin,statut").lt("debut", (t1 > a ? a : t1).toISOString()).gt("fin", plusJours(de, i * TRANCHE).toISOString()); }));
    if (R.some(r => r.error || !r.data)) throw new Error("agenda illisible");
    return R.flatMap(r => r.data).filter(r => r.statut !== "annule").map(r => [+new Date(r.debut), +new Date(r.fin)]);
  }
  /* lit la suite de l'agenda jusqu'à « a » (une lecture à la fois ; rien si la fenêtre a été refermée ou rouverte) */
  async function etend(a) {
    const q = Q; if (!q || !q.lu) return;
    if (a > fin()) a = fin();
    while (q.charge) await q.charge;
    if (a <= q.lu || Q !== q) return;
    const de = q.lu;
    q.charge = lit(de, a).then(o => { q.occ = q.occ.concat(o); q.lu = a; }, () => { if (Q === q && E.querySelector(".pq")) dit("Pas de connexion : réessaie"); });
    try { await q.charge; } finally { q.charge = null; }
    if (Q === q && E.querySelector(".pq")) dessine();
  }
  const finSemaine = () => plusJours(auj0(), 7 - (auj0().getDay() + 6) % 7);
  function garde(d) {
    const a = auj0();
    if (Q.rc === "sem") return d >= a && d < finSemaine();
    if (Q.rc === "sam") return d.getDay() === 6 && d >= a;
    if (Q.rc === "s3") return d >= plusJours(a, 19) && d <= plusJours(a, 25);
    return false;
  }
  function cherche(de, ok) { for (let i = 0; i < HORIZON; i++) { const x = plusJours(de, i), L = libres(x); if (L && L.length && ok(x)) return x; } return null; }
  const phrase = () => Q.jour ? `${grand(JL[Q.jour.getDay()])} ${Q.jour.getDate()} ${MC[Q.jour.getMonth()]}${Q.h != null ? " à " + hDit(Q.h) : ""}` : "";

  function calendrier() {
    const m = Q.mois, a = auj0(), p0 = (m.getDay() + 6) % 7, nb = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    const avantOk = m > new Date(a.getFullYear(), a.getMonth(), 1), apresOk = new Date(m.getFullYear(), m.getMonth() + 1, 1) < fin();
    let g = `<div class="pq-g${Q.rc && Q.rc !== "tot" ? " filtre" : ""}">` + ["L", "M", "M", "J", "V", "S", "D"].map(x => `<div class="e">${x}</div>`).join("") + "<div></div>".repeat(p0);
    for (let i = 1; i <= nb; i++) {
      const d = new Date(m.getFullYear(), m.getMonth(), i), L = Q.occ ? libres(d) : null, gris = !L, complet = L && !L.length;
      g += `<button class="pq-d${gris ? " gris" : ""}${complet ? " complet" : ""}${L && L.length ? " libre" : ""}${memeJour(d, a) ? " auj" : ""}${Q.jour && memeJour(d, Q.jour) ? " choisi" : ""}${garde(d) ? " garde" : ""}" data-pq-d="${+d}"${gris || complet ? " disabled" : ""}>${i}</button>`;
    }
    return `<div class="pq-mois"><button data-pq-m="-1"${avantOk ? "" : " disabled"} aria-label="Mois d'avant">‹</button><b>${grand(ML[m.getMonth()])} ${m.getFullYear()}</b><button data-pq-m="1"${apresOk ? "" : " disabled"} aria-label="Mois d'après">›</button></div>${g}</div>`;
  }
  function heures() {
    if (!Q.occ) return `<div class="pq-vide">Je regarde tes heures libres…</div>`;
    if (!Q.jour) return "";
    const L = libres(Q.jour) || [];
    return `<div class="pq-lab">Libre le ${court(Q.jour)}</div>` + (L.length ? `<div class="pq-h">${L.map(m => `<button data-pq-h="${m}"${m === Q.h ? ' class="sug"' : ""}>${hx(m)}</button>`).join("")}</div>` : `<div class="pq-vide">Plus rien de libre ce jour-là.</div>`)
      + `<button class="pq-autre" data-pq-autre>Une autre heure</button>`;
  }
  function dessine() {
    const y = (E.querySelector(".feuille") || {}).scrollTop || 0;
    /* 29/11 (Marie : « remplissage, pose américaine… il faut que ce soit comme quand on clique sur novembre ») : la prestation écrite comme le mois
       (majuscules espacées, D148) avec la petite flèche ; la toucher ouvre la liste dans un panneau de verre, le reste flouté — comme « Mes dispos ». */
    const p = laPresta(), seule = Q.P.length < 2;
    const tete = p ? `<button class="pq-presta${seule ? " seule" : ""}" data-pq-menu aria-haspopup="listbox" aria-expanded="false" aria-label="Changer de prestation"${seule ? " disabled" : ""}><b>${esc(p.nom)}</b></button><span class="pq-dur">${duree(p.duree)}</span>` : "";
    const menu = seule ? "" : `<div class="pq-menu" role="listbox" aria-label="Pour quelle prestation ?">${Q.P.map((x, k) => `<button role="option" data-pq-p="${k}"${k === Q.p ? ' class="on" aria-selected="true"' : ' aria-selected="false"'}><b>${esc(x.nom)}</b><small>${duree(x.duree)}</small></button>`).join("")}</div>`;
    const html = `<div class="pq${p ? "" : " sans-p"}"><div class="pq-tete"><h3>Quand ?</h3>${tete}</div>${menu}<div class="pq-corps"><div class="pq-racc">${RACC.map(([k, t]) => `<button data-pq-rc="${k}"${Q.rc === k ? ' class="on"' : ""}>${t}</button>`).join("")}</div>
      <div class="pq-phrase">${phrase()}</div>${calendrier()}<div id="pq-hz">${heures()}</div></div></div>`;
    /* 02/12 : rien n'a changé (l'agenda relu dit la même chose) → on ne redessine pas : sinon les heures refont leur petite entrée */
    if (Q.html === html && E.querySelector(".feuille .pq")) return;
    Q.html = html; ouvre(html);
    const f = E.querySelector(".feuille"); if (f) f.scrollTop = y;
  }
  /* 03/12 (Marie : « le bug de Quand ? est encore là ») : la correction du 02/12 se fiait à S.tous, qui ne garde que 1 000 rendez-vous
     (les plus anciens d'abord) : chez une vraie pro, les rendez-vous À VENIR manquaient → « Lundi à 9 h, 6 heures », puis le serveur
     répondait et la fenêtre sautait à « 11 h 30, 2 heures » en rétrécissant. Maintenant « Quand ? » garde SA PROPRE lecture des
     rendez-vous à venir (les 92 prochains jours), relue en fond dès que l'agenda est relu (ouverture, chaque enregistrement).
     À l'ouverture : lecture prête → bon jour et bonnes heures tout de suite ; sinon on attend la lecture AVANT d'ouvrir (jamais du faux). */
  const AV = { occ: null, de: 0, a: 0, cours: null };
  function avance() {
    if (typeof sb === "undefined" || !S.user) return Promise.resolve(null);
    const de = auj0(), a = plusJours(de, D_ABORD);
    const p = lit(de, a).then(o => { if (AV.cours === p) { AV.occ = o; AV.de = +de; AV.a = +a; } return o; }, () => null)
      .finally(() => { if (AV.cours === p) AV.cours = null; });
    return AV.cours = p;
  }
  const ch0 = window.chargeSemaine;
  if (typeof ch0 === "function") window.chargeSemaine = async function () { const r = await ch0.apply(this, arguments); avance(); return r; };
  async function ouvrir(depart) {
    const a = auj0(); let d = new Date(depart || S.jour || a); d.setHours(0, 0, 0, 0); if (d < a) d = a;
    const P = prestations(); let g = ""; try { g = localStorage.getItem(CLE_P) || ""; } catch (e) {}
    Q = { jour: d, mois: new Date(d.getFullYear(), d.getMonth(), 1), occ: null, rc: null, h: null, P, p: Math.max(0, P.findIndex(p => p.nom === g)) };
    const q = Q, a0 = plusJours(a, D_ABORD), a1 = finMois(Q.mois), jusqua = a1 > a0 ? a1 : a0;
    const pret = () => AV.occ && AV.de === +a && AV.a >= +jusqua;
    /* rien de prêt (appli tout juste ouverte, réseau lent) : le « + » respire doucement pendant la lecture, pour montrer qu'il a entendu */
    const fab = !pret() && document.querySelector('[data-a="nouveau"]:not([hidden])'); if (fab) fab.classList.add("pq-attend");
    if (!pret() && AV.cours && jusqua <= a0) await AV.cours;   /* une lecture est déjà en route : on l'attend */
    if (Q !== q) { if (fab) fab.classList.remove("pq-attend"); return; }
    let frais = false;
    if (pret()) { q.occ = AV.occ; q.lu = jusqua; }
    else {
      let o = null; try { o = await lit(a, jusqua); } catch (e) {}
      if (fab) fab.classList.remove("pq-attend");
      if (Q !== q) return;
      if (o) { q.occ = o; q.lu = jusqua; frais = true; if (jusqua <= a0) { AV.occ = o; AV.de = +a; AV.a = +a0; } }
      else {   /* sans connexion : la mémoire, mais seulement la semaine déjà lue (jamais un jour montré libre par erreur) */
        q.occ = (S.tous || []).concat(S.rdv || []).filter(r => r.statut !== "annule" && r.debut && r.fin).map(r => [+new Date(r.debut), +new Date(r.fin)]);
        q.lu = plusJours(a, 7);
      }
    }
    if (fab) fab.classList.remove("pq-attend");
    place(); dessine();
    if (frais) return;
    /* relu en fond : ne redessine que si quelque chose a vraiment changé (une réservation en ligne arrivée entre-temps) */
    let o = null; try { o = await lit(a, jusqua); } catch (e) {}
    if (!o || Q !== q || !E.querySelector(".pq")) return;
    q.occ = o; q.lu = jusqua; if (jusqua <= a0) { AV.occ = o; AV.de = +a; AV.a = +a0; }
    place(); dessine();
  }
  /* le jour montré : celui demandé s'il a de la place, sinon le 1er jour libre après ; l'heure en rose reste celle touchée si elle est encore libre */
  function place() {
    const L = libres(Q.jour); if (!(L && L.length)) { const d = cherche(Q.jour, () => true); if (d) { Q.jour = d; Q.mois = new Date(d.getFullYear(), d.getMonth(), 1); } }   /* le mois ne bouge que si le jour change */
    const H = libres(Q.jour) || []; if (!H.includes(Q.h)) Q.h = H[0] ?? null;
  }
  window.plusQuand = ouvrir;
  async function vers(jour, m) {
    /* l'agenda se met sur ce jour (la semaine est relue : « déjà pris » et l'agenda après « Enregistrer » sont justes) */
    S.jour = new Date(jour); S.lundi = lundiDe(S.jour);
    try { await chargeSemaine(); rendu(); } catch (e) {}
    const p = laPresta();
    feuilleNouveau(m);
    /* 27/11 : la prestation choisie dans « Quand ? » est déjà cochée */
    if (p) setTimeout(() => { const b = E.querySelector(`.fc .chips [data-np="${p.i}"], .fc .pr-z [data-np="${p.i}"]`); if (b && !b.classList.contains("on")) b.click(); }, 0);
  }
  /* la pastille de la date de « Nouveau rendez-vous » : un vrai bouton, qui ramène à « Quand ? » */
  const obs = new MutationObserver(() => {
    const p = E.querySelector(".feuille .fc .n-tete .n-p:not(.n-ph-h):not([data-pq-date])"); if (!p) return;
    p.setAttribute("data-pq-date", ""); p.setAttribute("role", "button"); p.setAttribute("aria-label", "Changer de jour");
    p.insertAdjacentHTML("beforeend", '<svg class="pq-fl" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>');
  });
  const lance = () => { if (typeof E !== "undefined" && E) obs.observe(E, { childList: true, subtree: true }); else setTimeout(lance, 200); };
  lance();

  const stop = e => { e.preventDefault(); e.stopImmediatePropagation(); };
  const menuPq = on => { const m = E.querySelector(".pq"); if (!m || m.classList.contains("menu-on") === on) return;
    const t = m.querySelector(".pq-tete"), l = m.querySelector(".pq-menu"); if (!l) return;
    if (on) l.style.top = t.offsetTop + t.offsetHeight + 4 + "px";
    m.classList.toggle("menu-on", on); const b = m.querySelector("[data-pq-menu]"); if (b) b.setAttribute("aria-expanded", on);
    if (on) { const o = l.querySelector(".on"); if (o) o.scrollIntoView({ block: "nearest" }); } };
  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const plus = t.closest('[data-a="nouveau"]');
    if (plus && !t.closest(".feuille")) {
      /* P-27 (04/12) : en Mois aussi (avant : « Touche d'abord le jour ») ; un jour passé regardé → aujourd'hui */
      const mo = S.onglet === "ag" && localStorage.getItem("loginail-agenda-vue") === "mois", a0 = new Date(); a0.setHours(0, 0, 0, 0);
      stop(e); ouvrir(mo && S.jour < a0 ? new Date() : S.jour); return;
    }
    if (t.closest("[data-pq-date]")) { stop(e); ouvrir(N && N.jour); return; }
    if (!Q || !t.closest(".pq")) return;
    if (t.closest("[data-pq-menu]")) { stop(e); menuPq(!E.querySelector(".pq.menu-on")); return; }
    const pp = t.closest("[data-pq-p]");
    if (!pp && E.querySelector(".pq.menu-on")) { stop(e); menuPq(false); return; }   /* toucher à côté de la liste la referme, sans rien choisir */
    if (pp) { stop(e); const k = +pp.dataset.pqP; if (k === Q.p) { menuPq(false); return; } Q.p = k; try { localStorage.setItem(CLE_P, Q.P[k].nom); } catch (x) {}
      if (Q.occ) { const L = libres(Q.jour); if (!(L && L.length)) { const d = cherche(Q.jour, () => true); if (d) { Q.jour = d; Q.mois = new Date(d.getFullYear(), d.getMonth(), 1); } }
        Q.h = (libres(Q.jour) || [])[0] ?? null; }
      dessine(); return; }
    const rc = t.closest("[data-pq-rc]");
    if (rc) {
      stop(e); if (!Q.occ) return; const k = rc.dataset.pqRc; Q.rc = Q.rc === k ? null : k;
      const a = auj0(), d = Q.rc === "tot" ? cherche(a, () => true) : Q.rc === "sem" ? cherche(a, garde) : Q.rc === "sam" ? cherche(a, x => x.getDay() === 6) : Q.rc === "s3" ? cherche(plusJours(a, 21), () => true) : null;
      if (Q.rc && !d) dit(Q.rc === "sem" ? "Plus de place cette semaine" : "Plus de place");
      if (d) { Q.jour = d; Q.h = libres(d)[0]; Q.mois = new Date(d.getFullYear(), d.getMonth(), 1); }
      dessine(); return;
    }
    const mo = t.closest("[data-pq-m]");
    if (mo) { stop(e); if (mo.disabled) return; Q.mois = new Date(Q.mois.getFullYear(), Q.mois.getMonth() + +mo.dataset.pqM, 1); dessine();
      if (Q.occ) etend(finMois(new Date(Q.mois.getFullYear(), Q.mois.getMonth() + 1, 1)));   /* ce mois-ci + le suivant, à l'avance */
      return; }
    const j = t.closest("[data-pq-d]");
    if (j) { stop(e); if (j.disabled) return; Q.jour = new Date(+j.dataset.pqD); Q.h = null; dessine();
      const z = E.querySelector("#pq-hz"); if (z) z.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }
    const h = t.closest("[data-pq-h]");
    if (h) { stop(e); h.classList.add("on"); const d = Q.jour, m = +h.dataset.pqH; setTimeout(() => vers(d, m), 140); return; }
    if (t.closest("[data-pq-autre]")) {
      stop(e);
      const hor = horaires()[(Q.jour.getDay() + 6) % 7]; vers(Q.jour, hor && hor.d ? enMin(hor.d) : 9 * 60).then(() => {
        const i = document.getElementById("n-h"); if (i) { try { i.focus(); i.showPicker && i.showPicker(); } catch (x) {} } });
    }
  }, true);

  const st = document.createElement("style"); st.textContent = `
.pq{position:relative}
.pq-tete{display:flex;flex-direction:column;align-items:center;padding:2px 40px 12px;text-align:center}
#E .feuille .pq h3{margin:0;font:500 11.5px/1.2 Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gris)}
#E .feuille .pq.sans-p h3{font-size:19px;color:var(--v-acc,#B5475E);margin-top:4px}
.pq-presta{max-width:100%;margin-top:8px;padding:4px;border:0;background:none;cursor:pointer;font:500 19px/1.25 Jost,sans-serif;color:var(--v-acc,#B5475E);letter-spacing:.16em;text-transform:uppercase;text-wrap:balance;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity .12s}
.pq-presta:active{opacity:.55}
.pq-presta b{font-weight:500}
.pq-presta b::after{content:"";display:inline-block;width:11px;height:11px;margin-left:4px;vertical-align:.1em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .2s}
.pq.menu-on .pq-presta b::after{transform:rotate(180deg)}
.pq-presta.seule b::after{display:none}
.pq-presta:disabled{cursor:default;opacity:1}
.pq-dur{margin-top:2px;font-size:13px;font-weight:500;color:var(--v-fonce,#1E1C1B)}
.pq-menu{position:absolute;left:-6px;right:-6px;top:90px;z-index:6;max-height:min(58vh,400px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:8px;border-radius:26px;background:#FFFDFC;border:1px solid rgba(255,255,255,.95);box-shadow:0 30px 60px -24px rgba(80,30,40,.45),0 0 0 1px rgba(30,28,27,.05);transform-origin:50% 0;opacity:0;transform:translateY(-8px) scale(.96);visibility:hidden;pointer-events:none;transition:opacity .16s ease-in,transform .16s ease-in,visibility 0s .16s}
.pq-menu::-webkit-scrollbar{display:none}
.pq.menu-on .pq-menu{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .22s cubic-bezier(.2,.9,.25,1),transform .22s cubic-bezier(.2,.9,.25,1)}
.pq-menu button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 16px;border:0;border-radius:18px;background:none;font:inherit;font-size:15.5px;line-height:1.2;text-align:left;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,transform .1s}
.pq-menu button b{min-width:0;font-weight:500;color:var(--v-fonce,#1E1C1B)}
.pq-menu button small{flex:none;font-size:13px;color:#7A716B}
.pq-menu button.on{background:var(--v-h2,#F6E1E5)}
.pq-menu button.on b,.pq-menu button.on small{color:var(--v-acc,#B5475E)}
.pq-menu button:active{transform:scale(.97)}
.pq-corps{transition:filter .2s,opacity .2s}
.pq.menu-on .pq-corps{filter:blur(3px);opacity:.5;pointer-events:none}
@media (prefers-reduced-motion:reduce){.pq-menu,.pq.menu-on .pq-menu,.pq-corps{transition:none}}
.pq-racc{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -24px 10px;padding:0 24px}
.pq-racc::-webkit-scrollbar{display:none}
@media (max-width:359px){.pq-racc{flex-wrap:wrap;overflow:visible}}
.pq-racc button{flex:none;height:36px;padding:0 11px;border-radius:999px;border:1px solid rgba(30,28,27,.14);background:#fff;font:inherit;font-size:13.5px;color:inherit;white-space:nowrap;cursor:pointer;transition:background .15s,color .15s,transform .12s}
.pq-racc button:active{transform:scale(.95)}
.pq-racc button.on{background:var(--v-h2,#F6E1E5);color:var(--v-acc,#B5475E);border-color:color-mix(in srgb,var(--v-acc,#B5475E) 45%,transparent);font-weight:500}
.pq-phrase{font-size:19px;font-weight:600;color:var(--v-acc,#B5475E);min-height:24px;margin:0 0 8px}
.pq-mois{display:flex;align-items:center;justify-content:space-between;margin:0 0 4px}
.pq-mois b{font-size:17px}
.pq-mois button{width:36px;height:36px;border-radius:50%;border:1px solid rgba(30,28,27,.12);background:#fff;font-size:18px;color:inherit;cursor:pointer;padding:0}
.pq-mois button[disabled]{opacity:.3;cursor:default}
.pq-g{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.pq-g .e{font-size:11px;opacity:.55;padding:4px 0;font-weight:600}
.pq-d{width:42px;height:42px;margin:0 auto;border:0;border-radius:50%;background:none;font:inherit;font-size:16px;color:inherit;cursor:pointer;position:relative;padding:0;transition:background .15s,color .15s,transform .12s,opacity .15s}
.pq-d:active{transform:scale(.9)}
.pq-d.gris{opacity:.28;cursor:default}
.pq-d.complet{opacity:.5;text-decoration:line-through;cursor:default}
.pq-d.libre::after{content:"";position:absolute;bottom:5px;left:50%;width:5px;height:5px;margin-left:-2.5px;border-radius:50%;background:var(--v-acc,#B5475E)}
.pq-d.auj{box-shadow:inset 0 0 0 2px var(--v-acc,#B5475E)}
.pq-d.choisi{background:var(--v-acc,#B5475E);color:#fff;opacity:1}.pq-d.choisi::after{background:#fff}
.pq-g.filtre .pq-d:not(.garde):not(.choisi){opacity:.22}
.pq-g.filtre .pq-d.garde.libre{font-weight:700}
.pq-lab{font-size:12px;text-transform:uppercase;letter-spacing:.08em;opacity:.55;margin:14px 0 7px;font-weight:600}
.pq-h{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.pq-h button{height:44px;border-radius:12px;background:#fff;border:1px solid rgba(30,28,27,.1);font:inherit;font-size:15px;color:inherit;cursor:pointer;transition:transform .12s,background .15s,color .15s;animation:pqh .2s ease both}
.pq-h button:active{transform:scale(.94)}
.pq-h button.sug,.pq-h button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:transparent}
@keyframes pqh{from{opacity:0;transform:translateY(5px)}}
.pq-vide{font-size:14px;opacity:.6;padding:10px 0}
.pq-autre{display:block;margin:12px auto 0;background:none;border:0;font:inherit;font-size:14px;opacity:.7;text-decoration:underline;cursor:pointer;color:inherit}
.pq-attend{animation:pqat 1s ease-in-out infinite alternate}
@keyframes pqat{to{opacity:.45}}
@media (prefers-reduced-motion:reduce){.pq-attend{animation:none;opacity:.6}}
[data-pq-date]{cursor:pointer;transition:transform .12s}[data-pq-date]:active{transform:scale(.95)}
.pq-fl{width:10px!important;height:10px!important;opacity:.5}`;
  document.head.appendChild(st);
})();
