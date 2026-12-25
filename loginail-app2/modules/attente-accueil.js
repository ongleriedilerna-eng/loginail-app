/* ===== 17/12 (D320, Marie : « les clientes en attente d'une place, en gros, dans l'Accueil », « Je garde A »,
   « dès qu'une place se libère », « qu'elle puisse choisir si ou non elle envoie le SMS »,
   « il faut que la prothésiste puisse activer ou non le fait qu'elles soient prévenues automatiquement ») =====
   Remplace place-attente.js (la ligne « Une place pour … » de « À faire ») et le raccourci « En attente d'une place » (v9.js).
   1 · Accueil : une partie « En attente » (« 2 clientes ») à la fin des parties de l'Accueil.
       S'il y a une place qui tient la prestation d'une cliente : une CARTE DE LA COULEUR DE L'APPLI, texte blanc centré :
       « Une place pour Manon », « Demain, 10 h 15 » en gros, « Pose américaine, n'importe quel jour »,
       puis « Pas cette fois » (la place suivante) / « Lui proposer » (Messages de SON téléphone, texte au « vous » déjà écrit, D67).
       Si Loginail l'a déjà prévenue tout seul (prevenue_le, moins de 24 h) : « Prévenue automatiquement » au lieu des boutons.
       Dessous, une carte blanche avec les autres clientes qui attendent (toucher = la liste d'attente).
   2 · Une cliente « Dès qu'une place se libère » (jour vide sur le serveur, "tous" dans l'appli, attente.js) :
       on lui cherche la 1re place des 3 semaines qui viennent.
   3 · L'interrupteur « Les prévenir automatiquement » (profils.attente_auto, sql/73), en bas de « En attente d'une place »
       (v9-clientes.js appelle window.__attAuto.html()). Éteint au départ : rien ne part tout seul.
       Allumé : quand un rendez-vous est annulé, la fonction « attente » du serveur prévient (e-mail du site, SMS avec Loginail Plus).
       Sans Loginail Plus : toucher l'interrupteur ouvre Loginail Plus (pas de site en ligne ni de SMS sans lui, D140).
   Calcul de la place : horaires (pause comprise, pause souple), rendez-vous et créneaux bloqués (S.rdv + S.tous),
   au moins 30 min après maintenant, au quart d'heure ; jour fermé ou complet (jour-complet.js) = rien.
   Ordre : la place la plus proche ; à la même place, celle qui a demandé CE jour passe avant « n'importe quel jour », puis la première inscrite.
   Pour tous les salons, les 3 styles. Chargé en dernier (après accueil-parties.js).
   18/12 (D336, Marie : « Je garde D », puis « quand il n'y a qu'une seule personne […] comme ce qu'il y a aujourd'hui ») :
     · UNE seule cliente qui a une place : la carte de couleur reste. Après « Pas cette fois » ou « Lui proposer », plus de saut
       vers un autre jour (une cliente « n'importe quel jour » faisait défiler ses jours) : la carte devient sa ligne.
     · DEUX clientes ou plus : plus de carte de couleur, une liste. Chaque ligne : prénom, prestation, « Libre aujourd'hui à 16 h 15 »
       (sa 1re place, écrite en toutes lettres) ou « Pas encore de place libre », et « Proposer » (Messages) → « Proposé ✓ ».
       Toucher la ligne = la liste d'attente ; 5 lignes au plus, puis « Voir les N autres ».
     Maquette : maquettes/attente-liste-1812/.
   20/12 (D363, Marie : « c'est une fille qui est venue il y a 4 jours, ça sert à rien que la place soit proposée […]
     au bout de 2 semaines, voire 2 semaines et demie, que ça propose ») : pas de place proposée moins de DELAI jours après sa dernière visite.
     · Sa dernière visite = S.vis (app2.js, chargeVisites : passée, ni annulée ni absente) ; sa fiche = cliente_id, sinon le même numéro.
     · « N'importe quel jour » : on cherche sa place à partir de visite + 14 jours.
     · Un jour précis : la règle ne joue que si elle est venue APRÈS s'être inscrite (elle a eu sa place entre-temps) ;
       inscrite après sa visite pour ce jour-là, c'est voulu (une réparation, les pieds…) : on propose.
     · Une place écartée pour ça et aucune autre : sa ligne dit « Venue il y a 4 jours » au lieu de « Pas encore de place libre ».
     Même règle dans la fonction « attente » du serveur (SMS et e-mail automatiques) : serveur/a-deployer-attente-delai.
   23/12 (Marie : « les En attente, si je glisse, faut que ça me propose d'enlever, comme Rappel SMS pas parti ») : la ligne (ou la carte)
     se glisse vers la gauche (glisse-supprimer.js, même corbeille). Elle quitte l'ACCUEIL seulement : la cliente reste dans la liste
     d'attente (Clientèle › sablier). Retenu dans le téléphone par inscription : si elle s'inscrit de nouveau, elle revient. */
(function () {
  const A = window.__att; if (!A || typeof VUES === "undefined") return;
  const p2 = n => String(n).padStart(2, "0");
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const html = s => typeof esc === "function" ? esc(s) : String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const CLE = "loginail-attente-proposee";   /* les places déjà proposées ou refusées (« Pas cette fois »), dans le téléphone */
  const vues = () => { try { return JSON.parse(localStorage.getItem(CLE) || "[]"); } catch (e) { return []; } };
  const CACHE = "loginail-attente-enlevee";   /* 23/12 : les inscriptions enlevées de l'Accueil en glissant */
  const enlevees = () => { try { return JSON.parse(localStorage.getItem(CACHE) || "[]"); } catch (e) { return []; } };
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
  const deYmd = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const ymd = d => d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
  const meme = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const prenom = s => String(s || "").replace(/^@+/, "").trim().split(/\s+/)[0] || "";
  const ini = s => (String(s || "").replace(/^@+/, "").trim()[0] || "?").toUpperCase();
  const tous = a => a.jour === "tous";
  const hor = j => { const h = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || null;
    if (!Array.isArray(h) || h.length !== 7) return { d: "09:00", f: "19:00" }; return h[(j.getDay() + 6) % 7]; };

  /* le début du premier trou assez long pour cette durée, ce jour-là (en minutes de la journée), ou null */
  const trou = (j, duree) => { const T = trous(j, duree); return T.length ? T[0][0] : null; };
  /* tous les trous assez longs de ce jour : [début, fin] (22/12 : attente-journee.js les montre dans le Planning) */
  function trous(j, duree) {
    if (typeof window.__jourComplet === "function" && window.__jourComplet(j)) return [];
    const h0 = hor(j); if (!h0) return []; const h = window.PS ? PS.h(h0, j) : h0;   /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour */
    let a = mn(h.d) ?? 540; const b = mn(h.f) ?? 1140, pd = mn(h.pd), pf = mn(h.pf);
    if (meme(j, new Date())) { const n = new Date(); a = Math.max(a, Math.ceil((n.getHours() * 60 + n.getMinutes() + 30) / 15) * 15); }
    const pris = [...new Map([...(S.rdv || []), ...(S.tous || [])].map(r => [r.id, r])).values()]
      .filter(r => r && r.statut !== "annule" && meme(new Date(r.debut), j))
      .map(r => { const d = new Date(r.debut), f = new Date(r.fin); return [d.getHours() * 60 + d.getMinutes(), meme(f, j) ? f.getHours() * 60 + f.getMinutes() : 1440]; });
    if (pd != null && pf != null && pf > pd) pris.push([pd, pf]);
    pris.sort((x, y) => x[0] - y[0]);
    const T = []; let t = a; for (const [d, f] of pris) { const e = Math.min(d, b); if (e - t >= duree) T.push([t, e]); t = Math.max(t, f); }
    if (b - t >= duree) T.push([t, b]);
    return T;
  }
  const heure = t => t % 60 ? `${Math.floor(t / 60)} h ${p2(t % 60)}` : `${Math.floor(t / 60)} h`;
  const leJour = j => { const auj = new Date(), dem = new Date(); dem.setDate(dem.getDate() + 1);
    return meme(j, auj) ? "aujourd’hui" : meme(j, dem) ? "demain" : `${JL[j.getDay()]} ${j.getDate()}`; };
  const quand = a => tous(a) ? "dès qu’une place se libère" : leJour(deYmd(a.jour));

  /* 20/12 (D363) : sa dernière visite { j : le jour (minuit), t : l'heure exacte }, ou null (jamais venue, fiche introuvable) */
  const DELAI = 14;
  const t9 = s => String(s || "").replace(/\D/g, "").slice(-9);
  const plat = s => prenom(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function venue(a) {
    const C = S.clientes || [], V = S.vis || {};
    let L = a.cliente_id ? C.filter(c => c.id === a.cliente_id) : [];
    if (!L.length) { const t = t9(a.telephone); if (t.length === 9) L = C.filter(c => t9(c.telephone) === t);
      /* un numéro pour deux fiches (mère et fille) : celle qui a le même prénom, sinon on ne devine pas */
      if (L.length > 1) L = L.filter(c => plat(c.prenom) === plat(a.prenom)); }
    const der = L.map(c => (V[c.id] || {}).der || "").sort().pop();
    const d = der ? new Date(der) : null; if (!d || isNaN(d)) return null;
    return { j: new Date(d.getFullYear(), d.getMonth(), d.getDate()), t: +d };
  }
  const venueTx = v => { const auj = new Date(); auj.setHours(0, 0, 0, 0); const n = Math.round((auj - v.j) / 864e5);
    return n <= 0 ? "Venue aujourd’hui" : n === 1 ? "Venue hier" : `Venue il y a ${n} jours`; };

  /* qui attend encore (un jour passé, ou aujourd'hui sans plus aucune place = plus sur l'Accueil) et la place à proposer */
  function etat() {
    const auj = new Date(); auj.setHours(0, 0, 0, 0);
    const non = new Set(enlevees()), L0 = (A.liste() || []).filter(a => a && (tous(a) || (deYmd(a.jour) && deYmd(a.jour) >= auj)))
      .filter(a => tous(a) || !meme(deYmd(a.jour), auj) || trou(deYmd(a.jour), +a.duree || 60) != null);
    const L = L0.filter(a => !non.has(String(a.id)));
    /* une même cliente sur plusieurs jours = une seule ligne (son 1er jour) */
    const vuQui = new Map(), U = [];
    L.slice().sort((x, y) => tous(x) - tous(y) || String(x.jour).localeCompare(String(y.jour)) || String(x.cree_le || "").localeCompare(String(y.cree_le || "")))
      .forEach(a => { const k = String(a.telephone || "").replace(/\D/g, "") || a.prenom; if (vuQui.has(k)) { vuQui.get(k).push(a); return; } vuQui.set(k, [a]); U.push(a); });   /* 22/12 : on garde TOUS ses jours (avant : seulement le 1er, une place libérée un autre jour passait inaperçue) */
    const lignesDe = a => [...vuQui.values()].find(l => l[0] === a) || [a];
    /* 18/12 (D336) : la 1re place de CHAQUE cliente (son jour, ou les 3 semaines si « n'importe quel jour ») ;
       lu = tous ses rendez-vous sont lus (S.tous) : avant, on ne devine pas un trou */
    const lu = Array.isArray(S.tous);
    const CH = vues().filter(k => k.startsWith("ch|"));
    const T = U.map(a0 => { let a = a0, pl = null, tot = null; const J = new Map();
      for (const a1 of lu ? lignesDe(a0) : []) { if (!pl) a = a1; const jours = tous(a1) ? Array.from({ length: 21 }, (_, k) => { const d = new Date(auj); d.setDate(d.getDate() + k); return d; }) : [deYmd(a1.jour)];
        /* 20/12 (D363) : pas avant sa dernière visite + 14 jours (un jour précis demandé APRÈS sa visite : c'est voulu, on propose) */
        const v = venue(a1), des = v && (tous(a1) || !(+new Date(a1.cree_le || 0) > v.t)) ? new Date(v.j.getFullYear(), v.j.getMonth(), v.j.getDate() + DELAI) : null;
        for (const j of jours) { const t = trou(j, +a1.duree || 60); if (t == null) continue;
          if (des && j < des) { tot = v; continue; }   /* une place libre, mais trop tôt pour elle */
          J.set(ymd(j), j); if (!pl) pl = { j, t, k: a1.id + "|" + ymd(j) + "|" + t }; } }
      if (!pl) a = a0;
      /* 22/12 : l'heure qu'elle a choisie elle-même dans le Planning (« ch| »), tant qu'elle est encore libre, passe avant la 1re place */
      else { const m = CH.map(k => k.split("|")).filter(k => k[1] === String(a.id)).pop(), j = m && deYmd(m[2]), t = m && +m[3], d = +a.duree || 60;
        if (j && j >= auj && trous(j, d).some(([x, y]) => t >= x && t + d <= y)) pl = { j, t, k: a.id + "|" + ymd(j) + "|" + t }; }
      return { a, pl, ids: lignesDe(a0).map(x => x.id), tot: pl ? null : tot, jours: [...J.values()].sort((x, y) => x - y) }; });
    /* ordre : celles qui ont une place (la plus proche ; même place : CE jour avant « n'importe quel jour », puis la 1re inscrite), puis les autres */
    T.sort((x, y) => (!x.pl - !y.pl) || (x.pl && y.pl && ((+x.pl.j - +y.pl.j) || (x.pl.t - y.pl.t))) || (tous(x.a) - tous(y.a)) || String(x.a.cree_le || "").localeCompare(String(y.a.cree_le || "")));
    return { U, T, lu, moins: L.length < L0.length };
  }

  /* l'interrupteur, gardé sur le serveur (profils.attente_auto, sql/73) */
  const plus = () => !window.LP_PRO || LP_PRO.est();
  const auto = () => !!(S.profil && S.profil.attente_auto === true) && plus();
  /* 19/12 (Marie : la place annulée proposée toute seule = Loginail Plus) : sans Plus, la pastille « cadenas Plus » des Réglages
     (pro.js) à la place de l'interrupteur ; allumé, la phrase dit aussi le soir (les SMS attendent 8 h, fonction « attente »). */
  const phrase = () => auto() ? "Une place annulée leur est proposée toute seule. Le soir, le SMS part à 8\u00a0h."
    : plus() ? "Rien ne part tout seul : quand une place se libère, l’Accueil te le dit et tu choisis."
    : "Une place annulée leur est proposée toute seule, même le soir.";
  const CAD = '<svg viewBox="0 0 12 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="1.3" y="5.6" width="9.4" height="6.6" rx="2"/><path d="M3.4 5.6V4a2.6 2.6 0 0 1 5.2 0v1.6"/></svg>';
  window.__attAuto = {
    on: auto,
    html: () => plus()
      ? `<div class="aa-auto"><div><b>Les prévenir automatiquement</b><small>${phrase()}</small></div><button type="button" class="sw${auto() ? " on" : ""}" role="switch" aria-checked="${auto()}" data-aa-auto aria-label="Les prévenir automatiquement"></button></div>`
      : `<div class="aa-auto" data-aa-auto role="button" tabindex="0" aria-label="Les prévenir automatiquement : avec Loginail Plus"><div><b>Les prévenir automatiquement</b><small>${phrase()}</small></div><span class="pro-cad aa-cad">${CAD}Plus</span></div>`,
    note: () => auto() ? "Quand un rendez-vous est annulé, Loginail la prévient tout seul (tu peux l’éteindre dans ta liste d’attente)."
      : "Rien ne part tout seul : quand une place se libère, l’Accueil te le dit et c’est toi qui choisis de la prévenir."
  };
  let occupe = false;
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("#E [data-aa-auto]"); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    if (!plus()) { try { LP_PRO.ouvre(); } catch (x) {} return; }
    if (occupe || !S.user) return; occupe = true;
    const on = !auto(), montre = v => { b.classList.toggle("on", v); b.setAttribute("aria-checked", v); const sm = b.parentElement.querySelector("small"); if (sm) sm.textContent = phrase(); };
    b.classList.toggle("on", on); b.setAttribute("aria-checked", on);   /* l'interrupteur bouge tout de suite ; il revient si le serveur dit non */
    try {
      const { data, error } = await sb.from("profils").update({ attente_auto: on }).eq("id", S.user.id).select().single();
      if (error) throw error;
      S.profil = data || Object.assign(S.profil || {}, { attente_auto: on }); montre(on);
      dit(on ? "C’est allumé ✓" : "C’est coupé");
    } catch (x) { console.warn("attente_auto", x); montre(auto()); dit("Oups, ça n’a pas marché. Réessaie."); }
    finally { occupe = false; }
  }, true);

  const CHEV = '<svg width="8" height="13" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const recente = a => { const t = +new Date(a.prevenue_le || 0); return t && Date.now() - t < 864e5; };
  const tel = a => String(a.telephone || "").replace(/[^\d+]/g, "");
  const nbsp = x => String(x).replace(/ /g, "\u00a0");
  const Jour = x => x.charAt(0).toUpperCase() + x.slice(1);
  /* le SMS tout prêt, au « vous » (D67) */
  function sms(a, j, t) { const p = prenom(a.prenom), salon = String((S.profil && S.profil.nom_salon) || "").trim(), moi = prenom(S.profil && S.profil.prenom);
    const jl = meme(j, new Date()) ? "aujourd’hui" : `${JL[j.getDay()]} ${j.getDate()} ${ML[j.getMonth()]}`;
    const txt = `Bonjour${p ? " " + p : ""} ! ${moi ? "C’est " + moi + (salon ? " de " + salon : "") + ". " : salon ? "C’est " + salon + ". " : ""}Une place est libre ${jl} à ${heure(t).replace(" h ", "h").replace(/ h$/, "h")}${a.presta ? " pour votre " + String(a.presta).trim().toLowerCase() : ""}. Cela vous intéresse ?`;
    return `sms:${tel(a)}?&body=${encodeURIComponent(txt)}`; }
  const MAX = 5;
  /* 22/12 : pour le Planning de sa place (attente-journee.js) */
  const garde = (...K) => { try { localStorage.setItem(CLE, JSON.stringify(vues().filter(x => !K.includes(x)).concat(K).slice(-80))); } catch (x) {} };
  window.__attPlaces = { trous, heure, sms, prenom, propose: (a, j, t) => { const k = a.id + "|" + ymd(j) + "|" + t; garde(k, "ch|" + k); } };
  const combien = n => `${n} cliente${n > 1 ? "s" : ""}`;
  function partie() {
    const { U, T, lu, moins } = etat(); if (!U.length) return "";
    const n = U.length, vu = new Set(vues());
    const propose = x => x.pl && vu.has(x.pl.k), refuse = x => x.pl && vu.has("non|" + x.pl.k);
    let h = `<div class="ap-sec"><h2>En attente</h2><span>${combien(n)}</span></div>`;
    /* 23/12 : la corbeille derrière la ligne (glisse-supprimer.js touche le bouton caché) */
    const enl = x => `<button class="v9-enl" data-v9="enlever">Enlever</button><button class="v9-cache" data-aa-off="${html(x.ids.join(","))}" data-nom="${html(prenom(x.a.prenom))}" hidden></button>`;
    /* UNE seule cliente, une place pas encore proposée ni refusée : la carte de couleur (D320) */
    const x0 = T[0];
    /* une autre vient d'être enlevée : celle qui reste garde sa ligne (elle ne devient pas la carte d'un coup) */
    if (n === 1 && !moins && x0.pl && !propose(x0) && !refuse(x0) && (tel(x0.a) || recente(x0.a))) { const a = x0.a, p = prenom(a.prenom);
      return h + `<div data-aa-glisse><div class="v9-r aa-r" data-v9x><div class="v9-av aa-c aa-a" data-aa="voir" data-aj-id="${html(a.id)}" role="button" tabindex="0"><div class="aa-a-k">Une place pour ${html(p || "ta cliente")}</div><div class="aa-a-h">${Jour(leJour(x0.pl.j))}, ${heure(x0.pl.t)}</div>`
        + `<div class="aa-a-p">${html(String(a.presta || "Une prestation").trim())}${tous(a) ? ", n’importe quel jour" : ""}</div>`
        + (recente(a) ? `<div class="aa-a-auto"><span aria-hidden="true"></span>Prévenue automatiquement</div>`
          : `<div class="aa-a-b"><button class="aa-a-non" data-aa="non" data-k="${html(x0.pl.k)}">Pas cette fois</button><a class="aa-a-oui" href="${html(sms(a, x0.pl.j, x0.pl.t))}" data-aa="sms" data-k="${html(x0.pl.k)}">Lui proposer</a></div>`) + `</div>${enl(x0)}</div></div>`; }
    /* sinon : la liste, une ligne par cliente */
    const ligne = x => { const { a, pl, tot } = x;
      const q = pl ? `<span class="aa-q">${nbsp("Libre " + leJour(pl.j))} ${nbsp("à " + heure(pl.t))}</span>` : tot ? `<span class="aa-q non">${venueTx(tot)}</span>` : lu ? `<span class="aa-q non">Pas encore de place libre</span>` : "";
      const b = recente(a) ? `<span class="aa-ok">Prévenue ✓</span>` : !pl || !tel(a) ? "" : vu.has(pl.k) ? `<span class="aa-ok">Proposé ✓</span>`
        : `<a class="aa-pro" href="${html(sms(a, pl.j, pl.t))}" data-aa="sms" data-k="${html(pl.k)}">Proposer</a>`;
      return `<div class="v9-r aa-r" data-v9x><div class="v9-av aa-l" data-aa="voir"${pl ? ` data-aj-id="${html(a.id)}"` : ""} role="button" tabindex="0"><span class="aa-av">${html(ini(a.prenom))}</span><div class="aa-tx"><b>${html(prenom(a.prenom))}</b><small>${html(String(a.presta || "Une prestation").trim())}</small>${q}</div>${b}</div>${enl(x)}</div>`; };
    const reste = T.length - MAX;
    h += `<div class="ap-carte aa-liste" data-aa-glisse>` + T.slice(0, reste > 0 ? MAX : T.length).map(ligne).join("")
      + (reste > 0 ? `<div class="aa-l aa-plus" data-aa="voir" role="button" tabindex="0"><div class="aa-tx"><b>Voir ${reste > 1 ? "les " + reste + " autres" : "l’autre"}</b></div><span class="aa-chev">${CHEV}</span></div>` : "") + `</div>`;
    return h;
  }

  function refait(h) {
    const f = document.createElement("div"); f.innerHTML = h;
    const ap = f.querySelector(".ap"); if (!ap) return h;
    /* le raccourci « En attente d'une place » (v9.js) monte ici ; « À faire » se recompte, et part s'il est vide */
    f.querySelectorAll('.v9-r .v9-av[data-atp="voir"], .v9-r[data-atp="voir"]').forEach(x => x.closest(".v9-r").remove());
    f.querySelectorAll(".v9-liste").forEach(l => { const t = l.previousElementSibling, sm = t && t.classList.contains("v9-h2") && t.querySelector("small");
      if (!l.querySelector(".v9-r")) { if (t && t.classList.contains("v9-h2")) t.remove(); l.remove(); } else if (sm && /^\d+$/.test(sm.textContent.trim())) sm.textContent = l.querySelectorAll(".v9-r").length; });
    const p = partie(); if (p) ap.insertAdjacentHTML("beforeend", p);
    return f.innerHTML;
  }
  const pose = () => { if (pose.fait) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); try { return refait(h); } catch (e) { console.error(e); return h; } };
    try { if (typeof rendu === "function" && S.user) rendu(); } catch (e) {} };
  if (window.__dcl) pose(); else document.addEventListener("DOMContentLoaded", pose);

  /* « Pas cette fois » / « Lui proposer » / « Proposer » : on retient la place (refusée = « non|… »), la carte devient la ligne.
     Toucher une ligne = la liste d'attente (le même toucher que le rond sablier de Clientèle, v9-clientes.js).
     Sur window en capture : passe AVANT l'écoute [data-atp="voir"] (sinon « Proposer » ouvrirait aussi la liste). */
  addEventListener("click", e => {
    const off = e.target.closest && e.target.closest("#E [data-aa-off]");
    if (off) { e.stopPropagation(); e.preventDefault();
      const ids = off.dataset.aaOff.split(","); try { localStorage.setItem(CACHE, JSON.stringify(enlevees().filter(x => !ids.includes(x)).concat(ids).slice(-200))); } catch (x) {}
      const l = off.closest("[data-aa-glisse]"), t = l && l.previousElementSibling, sp = t && t.classList.contains("ap-sec") && t.querySelector("span"), n = etat().U.length;
      if (sp && n) sp.textContent = combien(n);
      if (n && l && l.querySelector(".aa-plus")) setTimeout(() => { try { rendu(); } catch (x) {} }, 0);   /* la suivante prend la place libérée */
      dit("Supprimé de tes raccourcis"); return; }   /* 25/12 (Marie : « supprimé de vos raccourcis ») ; avant : « Léa reste dans ta liste d’attente » */
    const b = e.target.closest && e.target.closest("#E [data-aa]"); if (!b || !b.closest('.vue[data-p="acc"]')) return;
    if (b.closest(".v9-r.ouvre")) return;   /* la ligne est en train d'être glissée : glisse-supprimer.js avale le toucher */
    e.stopPropagation(); if (b.dataset.aa !== "sms") e.preventDefault();
    /* 22/12 : elle a une place → le Planning de ce jour-là, avec sa case (attente-journee.js) ; pas de place → la liste d'attente, comme avant */
    if (b.dataset.aa === "voir" && b.dataset.ajId && window.__attJour) { const x = etat().T.find(x => String(x.a.id) === b.dataset.ajId); if (x && x.pl) { window.__attJour(x); return; } }
    if (b.dataset.aa === "voir") { const v = document.createElement("button"); v.type = "button"; v.hidden = true; v.setAttribute("data-atp", "voir");
      if (b.classList.contains("aa-plus")) v.setAttribute("data-att-tout", "");   /* 20/12 : « Voir les N autres » = la liste entière, en grand (v9-clientes.js) */
      (b.closest(".vue") || document.getElementById("E")).appendChild(v); v.click(); v.remove(); return; }
    const k = b.dataset.aa === "non" ? "non|" + b.dataset.k : b.dataset.k;
    try { localStorage.setItem(CLE, JSON.stringify(vues().filter(x => x !== k).concat(k).slice(-80))); } catch (x) {}
    const c = b.closest(".aa-c");
    setTimeout(() => { if (c && c.isConnected) replie(c); else try { rendu(); } catch (x) {} }, b.dataset.aa === "sms" ? 800 : 0);
  }, true);

  /* 20/12 (Marie : « ça s'éteint d'un coup […] ça s'en va mais pas de manière belle ») : avant, la carte bleue pâlissait 0,16 s
     puis l'Accueil était redessiné : la ligne blanche remplaçait la carte d'un coup. Maintenant la carte SE REPLIE en sa ligne :
     son texte s'efface (0,15 s), puis la même boîte rapetisse jusqu'à la taille de la ligne en passant du bleu au blanc (0,42 s,
     la courbe des fenêtres de l'iPhone) et le prénom apparaît dedans. La page ne saute pas : on garde le défilement, elle remonte avec la boîte. */
  const DOUX = "cubic-bezier(.32,.72,0,1)";
  function replie(c) {
    const calme = !c.animate || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cs = getComputedStyle(c), H1 = c.getBoundingClientRect().height, bg = cs.backgroundColor, om = cs.boxShadow;
    const kids = [...c.children];
    if (!calme) kids.forEach(k => k.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: 150, easing: "ease-in", fill: "forwards" }));
    setTimeout(() => {
      let sc = c.parentElement; while (sc && sc !== document.body && !(sc.scrollHeight > sc.clientHeight && /(auto|scroll)/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
      const haut = sc && sc !== document.body ? sc.scrollTop : null, hautW = scrollY;
      try { rendu(); } catch (x) {}
      const n = document.querySelector('#E .vue[data-p="acc"] .aa-liste'); if (!n) return;
      if (calme) { if (n.animate) n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); return; }
      const ns = getComputedStyle(n), H2 = n.getBoundingClientRect().height;
      n.style.overflow = "hidden"; n.style.boxSizing = "border-box";
      const a = n.animate([{ height: H1 + "px", backgroundColor: bg, boxShadow: om }, { height: H2 + "px", backgroundColor: ns.backgroundColor, boxShadow: ns.boxShadow }], { duration: 420, easing: DOUX });
      [...n.children].forEach(k => k.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 280, delay: 140, easing: "ease-out", fill: "backwards" }));
      if (haut != null) sc.scrollTop = haut; else if (scrollY !== hautW) scrollTo(0, hautW);
      const fin = () => { n.style.overflow = ""; n.style.boxSizing = ""; }; a.onfinish = fin; a.oncancel = fin;
    }, calme ? 0 : 150);
  }

  const st = document.createElement("style");
  const P = 'html body #E .vue[data-p="acc"]';
  /* 20/12 : l'Accueil est redessiné en entier (rendu) ; le moteur de Safari « ancrait » alors le défilement sur un autre élément
     et la page sautait d'environ 90 px (mesuré : 788 → 877). Sans ancrage, la page reste où elle est et ce qui est dessous remonte avec la carte. */
  st.textContent = `
#E .vue[data-p="acc"]{overflow-anchor:none}
${P} .aa-l{display:flex;align-items:center;gap:12px;padding:12px 18px;cursor:pointer;-webkit-tap-highlight-color:transparent}
${P} .ap-carte.aa-liste{padding:8px 0 6px;overflow:hidden}
${P} .aa-liste .aa-r .aa-l::before{display:none}
${P} .aa-liste>*+*::before{content:"";position:absolute;z-index:2;top:0;left:18px;right:18px;border-top:1px solid var(--n9-trait)}
${P} .aa-plus{position:relative}
${P} .aa-l:active{background:color-mix(in srgb,var(--n9-past,#E6F1FB) 60%,#fff)}${P} .aa-l:has(.aa-pro:active),${P} .aa-r.ouvre .aa-l:active{background:#fff}   /* 25/12 (Marie) : la ligne touchée se teinte, comme dans Réglages (avant : elle pâlissait et gonflait) ; « Proposer » touché : seulement lui */
${P} [data-aa-glisse]>.aa-r:has(>.aa-a){overflow:visible}
${P} .aa-r .aa-a{display:block;min-height:0}${P} .aa-r.ouvre .aa-a,${P} .aa-r.ouvre .aa-a:active{background:var(--n9-bleu)}
@media (max-width:359px){${P} .ap-carte.aa-liste{padding:6px 0 4px}${P} .aa-l{padding-left:16px;padding-right:16px}${P} .aa-liste>*+*::before{left:16px;right:16px}}
${P} .aa-av{width:38px;height:38px;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);display:grid;place-items:center;font:500 14px Jost,sans-serif;flex:none}
${P} .aa-tx{flex:1;min-width:0}
${P} .aa-tx b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit)}
${P} .aa-tx small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .aa-chev{color:var(--n9-gris);opacity:.6;flex:none}
${P} .aa-a{cursor:pointer;-webkit-tap-highlight-color:transparent;background:var(--n9-bleu);color:#fff;border-radius:24px;padding:20px 18px 18px;text-align:center;box-shadow:0 14px 34px -22px var(--n9-bleu)}
${P} .aa-a-k{font:500 14px/1.3 Jost,sans-serif;opacity:.82}
${P} .aa-a-h{font:700 30px/1.1 LoginailTitre,Jost,sans-serif;font-size:min(30px,calc((100vw - 70px) / 11.8));letter-spacing:-.02em;margin-top:6px;white-space:nowrap}   /* sur UNE ligne, même « Dimanche 28, 10 h 45 » sur un iPhone de 320 px */
${P} .aa-a-p{font:400 14px/1.35 Jost,sans-serif;opacity:.82;margin-top:6px}
${P} .aa-a-b{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
${P} .aa-a-b>*{height:46px;border-radius:23px;border:0;display:flex;align-items:center;justify-content:center;font:500 15.5px Jost,sans-serif;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
${P} .aa-a-b>*:active{transform:scale(.97)}
${P} .aa-a-non{background:rgba(255,255,255,.16);color:#fff}
${P} .aa-a-oui{background:#fff;color:var(--n9-bleu)}
${P} .aa-a-l{margin-top:10px;padding:6px 18px}
${P} .aa-a-l .aa-l:first-child{padding-top:12px}${P} .aa-a-l .aa-l:last-child{padding-bottom:12px}
${P} .aa-a-auto{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:14px;height:40px;border-radius:20px;background:rgba(255,255,255,.16);font:500 15px Jost,sans-serif}
${P} .aa-a-auto span{width:18px;height:18px;border-radius:50%;background:#fff;display:grid;place-items:center}
${P} .aa-a-auto span::after{content:"";width:4px;height:8px;border:solid var(--n9-bleu);border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}
@media (prefers-reduced-motion:reduce){${P} .aa-a-b>*{transition:none}}
${P} .aa-q{display:block;font:600 14px/1.3 Jost,sans-serif;color:var(--n9-bleu);margin-top:3px}
${P} .aa-q.non{font-weight:400;color:var(--n9-gris)}
${P} .aa-pro{flex:none;height:36px;padding:0 15px;border-radius:18px;background:var(--n9-ciel);color:var(--n9-nuit);font:500 14.5px Jost,sans-serif;display:flex;align-items:center;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
${P} .aa-pro:active{transform:scale(.96)}
${P} .aa-ok{flex:none;font:500 14px Jost,sans-serif;color:var(--n9-gris)}
${P} .aa-plus .aa-tx b{color:var(--n9-bleu)}
@media (prefers-reduced-motion:reduce){${P} .aa-pro{transition:none}}
#E .fc .aa-auto{display:flex;align-items:center;gap:14px;margin:12px 16px 0;padding:14px 16px;border-radius:18px;background:#fff;text-align:left}
#E .fc .aa-auto>div{flex:1;min-width:0}
#E .fc .aa-auto b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--v-fonce,#1F2B40)}
#E .fc .aa-auto small{display:block;font:400 13px/1.35 Jost,sans-serif;color:var(--v-doux,#6E7A8E);margin-top:3px}
#E .fc .aa-auto .sw{flex:none;margin-left:0;pointer-events:auto;cursor:pointer}
#E .fc .aa-auto[data-aa-auto]{cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
#E .fc .aa-auto[data-aa-auto]:active{transform:scale(.98)}
#E .fc .aa-auto .aa-cad{margin-left:0}
@media (prefers-reduced-motion:reduce){#E .fc .aa-auto[data-aa-auto]{transition:none}}`;
  document.head.appendChild(st);
})();
