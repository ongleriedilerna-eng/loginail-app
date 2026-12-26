/* 18/12 · D340 (Marie : « changer souvent son look » ; « Version A » ; puis le soir « La 1, la ligne ») — Mon site : « Choisir un look » ; puis « La 1, se déplie » : titre « Choisir mon look » qui se déplie.
   Maquette qui fait foi : maquettes/changer-look-1212/ (look.js, look-sans-bouton.html version 1, LISEZ-MOI.md).
   1) Plus de gros bouton « Mettre mon site en ligne » : en brouillon seulement, UNE ligne blanche comme « Réservation en ligne »
      (globe, « Mettre mon site en ligne », cadenas « Plus »), même action que l'ancien bouton. Avec Loginail Plus (site en ligne) : rien (D191).
   2) « Personnaliser mon look » est remplacé par UNE rangée « Choisir un look » : « + Nouveau look », son look (coché, « Sur mon site »),
      la fête du moment, ses looks enregistrés (le plus récent d'abord), puis les looks tout prêts ; 22/12 (D392) : tous, dans une bande qu'on glisse.
   3) Un toucher sur un look = la fenêtre du bas : la photo, puis son VRAI site avec ce look, qui bouge (loginail.fr : appli-pont.html?p=apercu
      → glisse-calque.html?apercu, perso/look-apercu.js) ; « Le mettre sur mon site » / « Le remettre… », « Modifier » (= Personnaliser avec ce look),
      « Supprimer ce look » (avec « Annuler »).
   4) Accueil : 20 jours avant une fête (Noël : 30), la carte « Ton site pour Noël » (« Essayer sur mon site » / « Pas cette année »).
   OÙ C'EST GARDÉ (décision Produit, 18/12) : dans son site lui-même (le brouillon « loginail-brouillon », qui part tout seul sur le serveur dans
   sites.donnees, voir pousseSite d'app2.js) : donnees.looks = ses looks enregistrés (30 au plus, MAXL ; chacun = tout le design de son site : en-tête, fond,
   couleurs, écriture, charms et leurs places…), donnees.lookNom / lookBase = le nom et le look de départ de celui qui est sur son site,
   donnees.looksCaches = les looks tout prêts qu'elle a supprimés, donnees.fetesNon = « Pas cette année ». Rien de personnel : seulement du design.
   Les photos des looks tout prêts sont dans l'appli (loginail-app2/looks/*.webp, son site de démo habillé avec chaque look) ; un look à elle garde
   la photo du look d'où il vient (ou la photo de son salon) ; l'aperçu, lui, montre toujours SON vrai site. */
(function () {
  "use strict";
  if (typeof VUES === "undefined" || !VUES.si) return;
  const R = document.documentElement;

  /* ---------- les looks ---------- */
  const FETES = [
    { n: "Saint-Valentin", titre: "Ton site pour la Saint-Valentin", cou: "de la Saint-Valentin", mode: "Saint-Valentin", j: [2, 14], avant: 20 },
    { n: "Printemps", titre: "Ton site pour le printemps", cou: "du printemps", mode: "printemps", j: [3, 20], avant: 20 },
    { n: "Été", titre: "Ton site pour l'été", cou: "de l'été", mode: "été", j: [6, 21], avant: 20 },
    { n: "Halloween", titre: "Ton site pour Halloween", cou: "d'Halloween", mode: "Halloween", j: [10, 31], avant: 20 },
    { n: "Noël", titre: "Ton site pour Noël", cou: "de Noël", mode: "Noël", j: [12, 25], avant: 30 }];
  /* les looks de Marie dans la rangée (loginail.fr/loginail-creer/perso/looks-marie.js, même ordre) ; 23/12 : 8 looks et pas plus, UNE COULEUR CHACUN
     (« il y a beaucoup trop de trucs », puis « trop de couleurs similaires » ; « Oui, tes 8 ») */
  const MARIE = ["Miami", "Citron chrome", "Baddie bleue", "Zèbre fuchsia", "Vert acide", "Disco vinyle", "Chrome glacé", "Rio"];
  /* tous les autres (les 10 d'avant, et le reste des 25 de la story) : seulement à la création de son site, dans « Lequel te ressemble ? » (site-a-toi.js) : elle en prend un, elle n'a rien à supprimer après */
  const CREATION = ["Cyber disco", "Tête dans les nuages", "Piercings marine", "Gelée rose", "Princesse nacrée", "Été au Brésil", "Disco cerisier", "Léopard rose", "Tropical holo", "Sirène gothique", "Baladeur rose", "Après-ski", "Damier rose", "Cœurs chromés", "Chrome noir", "Sunny", "Fleurs de verre", "Vichy bleu", "Papillon holo", "Perles et strass", "Cerise coquette", "Rubis léopard", "Orchidée", "Strass et damier", "Zèbre glacier", "Léopard lilas"];
  const slug = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const VG = n => "loginail-app2/looks/" + slug(n) + ".webp";
  const aPhoto = n => !!n && (MARIE.includes(n) || CREATION.includes(n) || FETES.some(f => f.n === n));
  const Q = location.search;
  /* la fête du moment : de J-20 (Noël J-30) jusqu'au jour J ; &fete=Noël pour les essais */
  const feteIci = () => { const q = new URLSearchParams(Q).get("fete"); if (q) return FETES.find(f => f.n === q) || null;
    const d = new Date(); return FETES.find(f => { const fin = new Date(d.getFullYear(), f.j[0] - 1, f.j[1], 23, 59), debut = new Date(fin - f.avant * 864e5); debut.setHours(0, 0, 0, 0); return d >= debut && d <= fin; }) || null; };

  /* ---------- son site (le brouillon, qui part sur le serveur tout seul) ---------- */
  /* le design de son site (ce que Personnaliser change) : un look enregistré = une copie de ces clés */
  const CLES = ["style", "epure", "coffin", "arrondi", "couleur", "mode", "univers", "fond", "police", "paillettes", "charms", "entete", "nomc", "blocs", "vif", "libre", "stickers", "forme", "formeD", "effets", "cadrage"];
  const NOTRE = ["looks", "lookNom", "lookBase", "lookPret", "looksCaches", "fetesNon", "lookN"];   /* nos clés : l'appli seule les écrit */
  const clone = o => JSON.parse(JSON.stringify(o));
  /* 20/12 : sur UNE seule adresse (essais, lien du téléphone sur le Wi-Fi), les pages de son site (aperçu, petits sites) écrivent dans la même mémoire
     que l'appli le temps de se charger (sans ses looks enregistrés). « connu » = son site tel que L'APPLI l'a écrit en dernier (les pages du site ne
     passent pas par ici) : on lit celui-là, et on le remet dès qu'une page a fini. En ligne (deux adresses), rien de tout ça ne sert. */
  const K = "loginail-brouillon", LOC = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  let connu = null; try { connu = localStorage.getItem(K); } catch (e) {}
  try { const s0 = Storage.prototype.setItem, r0 = Storage.prototype.removeItem;
    Storage.prototype.setItem = function (k, v) { s0.call(this, k, v); if (this === localStorage && k === K) connu = String(v); };
    Storage.prototype.removeItem = function (k) { r0.call(this, k); if (this === localStorage && k === K) connu = null; }; } catch (e) {}
  const lu = () => LOC && connu != null ? connu : localStorage.getItem(K);
  /* 22/12 : pendant la création, son site n'est pas encore écrit ; si elle s'arrête avant la fin (efface), ce que la page cachée a laissé dans la mémoire commune part */
  const remet = efface => { if (!LOC || window.__svBr) return; if (connu == null) { if (efface === true) try { localStorage.removeItem(K); } catch (e) {} return; } try { if (localStorage.getItem(K) !== connu) localStorage.setItem(K, connu); } catch (e) {} };
  const lit = () => { try { return JSON.parse(lu()) || {}; } catch (e) { return {}; } };
  let ecrits = 0;   /* 20/12 : chaque écriture de son site (les vignettes vivantes, sur une seule adresse, savent si elles peuvent remettre la mémoire) */
  const ecrit = d => { try { localStorage.setItem("loginail-brouillon", JSON.stringify(d)); ecrits++; return true; } catch (e) { mot("Plus de place sur ce téléphone"); return false; } };
  const prend = d => { const s = {}; CLES.forEach(k => { if (d[k] !== undefined) s[k] = clone(d[k]); }); return s; };
  const pose = (d, s) => { CLES.forEach(k => { if (s[k] !== undefined) d[k] = clone(s[k]); else delete d[k]; }); return d; };
  const sansNous = br => { const b = Object.assign({}, br); NOTRE.forEach(k => delete b[k]); return b; };
  const sansDesign = br => { const b = sansNous(br); CLES.forEach(k => delete b[k]); return b; };
  const etat = () => { const d = lit(); return { d, looks: Array.isArray(d.looks) ? d.looks : [], caches: Array.isArray(d.looksCaches) ? d.looksCaches : [], non: d.fetesNon || {}, nom: d.lookNom || "", base: d.lookBase || "", pret: !!d.lookPret }; };
  const ajd = () => { const x = new Date(); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const quandTxt = x => { if (x.q) return x.q; if (!x.quand) return ""; if (x.quand === ajd()) return "Jusqu'à aujourd'hui"; const p = x.quand.split("-"); return "Jusqu'au " + (+p[2]) + " " + MOIS[+p[1] - 1]; };
  const MAXL = 30;   /* 23/12 (Marie : « elle a plein de trucs dans choisir mon look, et à chaque fois qu'elle les regarde, elle se dit : ils étaient vraiment stylés ») : avant 8, et le 9e effaçait le plus ancien sans rien dire */
  const nid = () => "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  /* la photo de son salon (celle du haut de Mon site), pour ses looks à elle qui ne viennent d'aucun look tout prêt */
  let photoSalon = "";
  const lirePhoto = racine => { const p = racine && racine.querySelector(".v9-photo:not(.sans)"), u = p && p.style.backgroundImage; if (u && !/url\(["']?["']?\)/.test(u)) photoSalon = u; };
  const sienne = () => { if (!photoSalon) lirePhoto(document.querySelector('.vue[data-p="si"]')); return photoSalon; };
  const fondDe = base => aPhoto(base) ? `url('${VG(base)}')` : sienne();

  /* les looks tout prêts qu'on lui montre (sans celui qui est sur son site, sans ceux qu'elle a supprimés ; une fête seulement à sa période) */
  const duMoment = n => { const fi = feteIci(); return !!fi && fi.n === n; };
  const prets = e => FETES.map(f => f.n).filter(duMoment).concat(MARIE).filter(n => !(e.pret && e.nom === n) && !e.caches.includes(n) && !e.looks.some(x => x.pret && x.t === n));

  /* ---------- les dessins ---------- */
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const COCHE = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const CROIX = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const CAD = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
  const GLOBE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.3 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.3-3.5-8.5s1.1-6.1 3.5-8.5z"/></svg>';
  const CRAYON = '<svg class="cl-cr" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/></svg>';
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const fondStyle = u => u ? ` style="background-image:${esc(u).replace(/&#39;/g, "'")}"` : "";
  /* une case : o = { k: "pret" | "moi" | "sur", n, t, q, base } */
  const tuile = (o, cl = "") => { const u = o.k === "pret" ? `url('${VG(o.n)}')` : fondDe(o.base), nom = o.k === "pret" ? o.n : (o.t || "Mon look");
    return `<button type="button" class="cl-t${o.k === "sur" ? " on" : ""}${u ? "" : " cl-vide"}${cl}" data-cl="${o.k}"${o.id ? ` data-id="${esc(o.id)}"` : ""}${o.k === "pret" ? ` data-n="${esc(o.n)}"` : ""} aria-label="${esc(nom)}"><span class="im"${fondStyle(u)}>${o.k === "pret" && duMoment(o.n) ? `<i class="fete">${esc(o.n)}</i>` : ""}${u ? "" : `<i class="cl-sn">${esc(nom)}</i>`}${o.k === "sur" ? `<i class="ok">${COCHE}</i>` : ""}</span><span class="nm">${esc(nom)}</span>${o.q ? `<span class="q">${esc(o.q)}</span>` : ""}</button>`; };
  const liste = e => { const pr = prets(e);
    return [...pr.filter(duMoment).map(n => ({ k: "pret", n })), ...e.looks.map(x => ({ k: "moi", id: x.id, t: x.t, base: x.base, q: quandTxt(x) })), ...pr.filter(n => !duMoment(n)).map(n => ({ k: "pret", n }))]; };
  const sur = e => ({ k: "sur", t: e.nom || "Mon look", base: e.base, q: "Sur mon site" });
  let deplie = false;   /* reste ouvert sur Mon site (et après « Le mettre sur mon site ») ; 20/12 (Marie) : se referme dès qu'on va sur un autre onglet (Réglages…), replié au retour */
  const DCHEV = CHEV.replace('class="v9l-chev"', 'class="cl-chev"');
  /* 22/12 (Marie : « je voulais plus Voir tous […] elle les a tous ») : TOUS les looks dans la rangée, on glisse ; plus de case « Voir tous » */
  /* 22/12 (D392) : la rangée devient une bande qu'on glisse (voir « la bande » plus bas) ; la fenêtre « Tous les looks » n'existe plus */
  const rangee = () => { const e = etat(), tout = liste(e);
    /* 18/12 soir (Marie : « La 1, se déplie ») : un TITRE « Choisir mon look » comme « Mes réservations », petite flèche ; replié au départ */
    return `<button type="button" class="cl-dep" data-cl="dep" aria-expanded="${deplie}"><h2 class="v9l-k cl-k">Choisir mon look</h2>${DCHEV}</button><div class="cl-pli${deplie ? " on" : ""}"><div class="cl-pli-in"><div class="cl-rang"><button type="button" class="cl-t cl-plus" data-cl="nouveau" aria-label="Faire un nouveau look"><span class="im">${PLUS}</span><span class="nm">Nouveau look</span></button>${tuile(sur(e))}${tout.map(o => tuile(o)).join("")}</div></div></div>`; };
  const pro = () => { try { return !!(window.LP_PRO && LP_PRO.est()); } catch (e) { return false; } };
  const ligneEnLigne = () => `<div class="v9l-liste cl-enl"><div class="v9l" data-cl="enligne" role="button"><div class="v9l-ico">${window.V9ICO ? V9ICO("globe", 18) : GLOBE}</div><div class="v9l-txt"><b>Mettre mon site en ligne</b></div>${pro() ? CHEV : `<span class="v9l-plus">${CAD}Plus</span>`}</div></div>`;

  /* ---------- Mon site : la ligne et la rangée, posées dans le dessin de l'écran (rien ne saute) ---------- */
  const si0 = VUES.si;
  VUES.si = () => {
    const h = si0(); if (!h || h.indexOf("v-haut-si") < 0) return h;
    try {
      const t = document.createElement("template"); t.innerHTML = h; const f = t.content, haut = f.querySelector(".v-haut-si"); if (!haut) return h;
      f.querySelectorAll(".psi-gros,.v9-sous").forEach(x => x.remove()); lirePhoto(f);
      /* en brouillon seulement (l'ancien bouton n'apparaissait que là : le « Mettre mon site en ligne » caché de la carte .po-fete) */
      if (haut.querySelector(".po-fete button") && !(S.site && S.site.en_ligne)) haut.insertAdjacentHTML("beforeend", ligneEnLigne());
      const b = document.createElement("div"); b.className = "cl-look"; b.innerHTML = rangee(); haut.after(b);
      return t.innerHTML;
    } catch (e) { console.error(e); return h; }
  };
  new MutationObserver(() => { if (deplie && typeof S === "object" && S && S.onglet && S.onglet !== "si") { deplie = false; genFin(); rend(); } if (typeof planifie === "function") planifie(); try { bande.demande(); } catch (e) {} }).observe(document.getElementById("E") || document.body, { childList: true, subtree: true });
  /* ---------- 21/12 (Marie : « ça met du temps à s'afficher dans Choisir mon look, Mon look 2, Mon look 3 ») : la rangée RESTE ----------
     Avant : chaque fois que Mon site se redessinait (retour sur l'onglet, un look posé, un nom changé…), la rangée était refaite de zéro, et ses petits
     sites (un vrai site chargé par case, 1 à 3 s chacun sur un iPhone) repartaient tous du début, un par un.
     Maintenant : la rangée est gardée telle quelle. Elle ne quitte jamais la page (un cadre qu'on déplace se recharge) : on change seulement ce qui a
     changé autour d'elle (gardeBloc) et dedans (accorde : les cases restent à leur place dans la page, leur ORDRE à l'écran est donné par « order »).
     Un petit site n'est rechargé que si ce qu'il montre a changé (cleMini). Pendant qu'on est sur un autre onglet, la rangée attend, cachée. */
  const cleT = t => t.dataset.cl + "|" + (t.dataset.id || t.dataset.n || "");
  const majTuile = (a, n) => { const h = n.outerHTML, appui = a.classList.contains("appui");
    a.className = n.className + (appui ? " appui" : "");
    [...a.attributes].forEach(x => { if (x.name !== "class" && x.name !== "style" && !n.hasAttribute(x.name)) a.removeAttribute(x.name); });
    [...n.attributes].forEach(x => { if (x.name !== "class" && x.name !== "style") a.setAttribute(x.name, x.value); });
    const ia = a.querySelector(":scope>.im"), inn = n.querySelector(":scope>.im");
    if (ia && inn) { const bg = inn.style.backgroundImage; ia.style.backgroundImage = bg || ""; [...ia.childNodes].forEach(c => { if (!(c.classList && c.classList.contains("viv"))) c.remove(); }); ia.append(...inn.childNodes); }
    [...a.childNodes].forEach(c => { if (c !== ia) c.remove(); }); a.append(...[...n.childNodes].filter(c => c !== inn));
    a._html = h; };
  const accorde = bloc => { const t = document.createElement("template"); t.innerHTML = rangee();
    const dep = bloc.querySelector(".cl-dep"), pli = bloc.querySelector(".cl-pli"), rang = bloc.querySelector(".cl-rang"), nrang = t.content.querySelector(".cl-rang");
    if (!dep || !pli || !rang || !nrang) { bloc.innerHTML = rangee(); return; }
    dep.setAttribute("aria-expanded", deplie); pli.classList.toggle("on", deplie);
    const vieux = new Map([...rang.children].map(x => [cleT(x), x]));
    [...nrang.children].forEach((n, i) => { const k = cleT(n), a = vieux.get(k), h = n.outerHTML;
      if (a) { vieux.delete(k); if (a._html !== h) majTuile(a, n); a.style.order = i; }
      else { n._html = h; n.style.order = i; rang.appendChild(n); } });
    vieux.forEach(x => x.remove()); rang._cl = 1; try { bande.demande(); } catch (e) {} };
  /* Mon site se redessine (h = son nouveau dessin ; "" = on quitte l'onglet) : tout change SAUF la rangée, qui reste dans la page. true = c'est fait. */
  const gardeBloc = (v, h) => { try {
    if (!v || v.dataset.p !== "si") return false;
    const vieux = [...v.children].find(x => x.classList.contains("cl-look")); if (!vieux) return false;
    /* 22/12 (retour de Lylian) : tant qu'elle n'a pas Loginail Plus, SON site en grand (site-a-toi.js) reste lui aussi dans la page, sinon il clignoterait à chaque redessin */
    const grand = [...v.children].find(x => x.classList.contains("sv")) || null;
    if (!h) { [...v.childNodes].forEach(n => { if (n !== vieux && n !== grand) n.remove(); }); vieux.hidden = true; if (grand) grand.hidden = true; return true; }
    const t = document.createElement("template"); t.innerHTML = h;
    const neuf = [...t.content.children].find(x => x.classList.contains("cl-look")); if (!neuf) return false;
    const avant = [], apres = []; let vu = false;
    const grandN = [...t.content.children].find(x => x.classList.contains("sv")), meme = grand && grandN && grand.dataset.cle === grandN.dataset.cle;
    [...t.content.childNodes].forEach(n => { if (n === neuf) vu = true; else if (meme && n === grandN) return; else (vu ? apres : avant).push(n); });
    [...v.childNodes].forEach(n => { if (n !== vieux && !(meme && n === grand)) n.remove(); });
    vieux.before(...avant); vieux.after(...apres); vieux.hidden = false; if (meme) grand.hidden = false; accorde(vieux); return true;
  } catch (e) { console.error(e); return false; } };
  window.__gardeBloc = gardeBloc;
  const redessine = () => { document.querySelectorAll('.vue[data-p="si"]').forEach(vu => { const b = vu.querySelector(".cl-look"); if (b) accorde(b); });
    if (lue) poseTout();   /* 25/12 : le look qu'elle vient de poser, et celui d'avant, ont leur photo tout de suite */
    poseFete(); };
  /* après Personnaliser, l'appli redessine Mon site avec VUES.si (monsite.js) : rien à faire de plus */

  /* ---------- l'Accueil : la carte de la fête ---------- */
  const carteFete = f => `<div class="pl-c cl-fe" data-fete="${esc(f.n)}"><span class="im" style="background-image:url('${VG(f.n)}')"></span>
    <b>${esc(f.titre)}</b><span class="q">Un toucher et ton site se met aux couleurs ${esc(f.cou)}. Tu remets ton look d'avant quand tu veux.</span>
    <div class="bts"><button type="button" class="pl-b" data-cl="fete">Essayer sur mon site</button><button type="button" class="pl-non" data-cl="fete-non">Pas cette année</button></div></div>`;
  /* 22/12 (Marie, retour de Lylian : « au lieu de mettre Ton site pour Noël, parce que là […] pour l'instant, il y ait son site […] faut qu'elle y pense ») :
     tant que son site n'est pas en ligne, pas de carte de fête : à sa place, SON site (site-a-toi.js) */
  const feteVisible = () => { const f = feteIci(); if (!f || !S.site || !S.site.en_ligne) return null; const e = etat(); if (e.non[f.n] === new Date().getFullYear() || e.nom === f.n) return null; return f; };
  /* posé après accueil-parties.js (qui refait l'Accueil au DOMContentLoaded) : la carte arrive tout en haut, sous la date */
  const poseAcc = () => { if (!VUES.acc || poseAcc.fait) return; poseAcc.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); const f = window.__tarifsPrevus && __tarifsPrevus.visible() ? null : feteVisible(); /* 23/12 : « Tu changes tes tarifs en janvier ? » prend sa place */ if (!f || !h || h.indexOf("v-haut-acc") < 0) return h;
      try { const t = document.createElement("template"); t.innerHTML = h; const a = t.content.querySelector(".v-haut-acc"); if (!a) return h; a.insertAdjacentHTML("afterend", carteFete(f)); return t.innerHTML; } catch (e) { return h; } };
    try { if (document.querySelector('#E .vue.on[data-p="acc"]') && typeof rendu === "function" && feteVisible()) rendu(); } catch (e) {} };
  if (window.__dcl || document.readyState !== "loading") setTimeout(poseAcc, 0); else document.addEventListener("DOMContentLoaded", () => setTimeout(poseAcc, 0));
  const poseFete = () => { const f = feteVisible(); document.querySelectorAll(".cl-fe").forEach(c => { if (!f || c.dataset.fete !== f.n) c.remove(); }); };

  /* ---------- les styles ---------- */
  /* la bande (D392) : une case = 72 × 141, 8 points entre deux, donc un look tous les 80 points ; celle du milieu × 1,25 */
  const B_W = 72, B_H = 141, B_ECART = 8, B_PAS = B_W + B_ECART, B_GROS = 1.25, B_PLUS = B_W * (B_GROS - 1);
  const C = "var(--n9-nuit,#1C2B4B)", Cx = p => `color-mix(in srgb,var(--n9-nuit,#1C2B4B) ${p}%,transparent)`;
  const st = document.createElement("style");
  st.textContent = `
html body #E#E .vue[data-p="si"] .vf-duo{display:none!important}
html #E .vue[data-p="si"] .cl-enl{margin:18px 0 0!important}
#E .cl-look{margin:18px -16px 4px}
#E .cl-look[hidden]{display:none!important}
#E .cl-look h2.cl-k{margin:0 16px 10px}
html #E#E .cl-look h2.cl-k{padding-left:20px!important;padding-right:20px!important}
.cl-dep{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:44px;border:0;padding:0 36px 0 0;margin:0;background:none;cursor:pointer;text-align:left;font:inherit;-webkit-tap-highlight-color:transparent;color:${C}}
.cl-dep h2{pointer-events:none}
/* 24/12 (Marie : « le mot, il saute un petit peu ») : sous le doigt, les boutons grossissent (barre-doigt.js) ou rétrécissent (apple.css) ; celui-ci prend toute
   la largeur, le mot partait de 6 points sur le côté puis revenait. Un titre ne bouge pas : il pâlit seulement, le temps de l'appui. */
html body #E#E .cl-dep:is(:active,.bd-pop,.bd-lache){transform:none!important;filter:none!important;animation:none!important}
html body #E#E .cl-dep:is(:active,.bd-pop){opacity:.6!important}
.cl-dep .cl-chev{flex:none;margin-top:20px;opacity:.55;transition:transform .35s cubic-bezier(.32,.72,0,1)}
.cl-dep[aria-expanded="true"] .cl-chev{transform:rotate(90deg)}
.cl-pli{display:grid;grid-template-rows:0fr}   /* la hauteur : « deroule », avec le défilement */
.cl-pli.on{grid-template-rows:1fr}
.cl-pli-in{overflow:hidden;min-height:0}
.cl-pli .cl-rang{opacity:0;transform:translateY(-6px);transition:opacity .25s,transform .4s cubic-bezier(.32,.72,0,1)}
.cl-pli.on .cl-rang{opacity:1;transform:none;transition-delay:.06s}
@media (prefers-reduced-motion:reduce){.cl-pli .cl-rang,.cl-dep .cl-chev{transition:none}}
/* 22/12 (D392) : la bande qu'on glisse. Cases de 72 × 141, 8 points entre deux ; le premier et le dernier look peuvent venir au milieu (marges de côté) ;
   22 points au-dessus et 34 dessous : la place de celle du milieu, qui grossit (× 1,25 = 90 × 176). Le défilement reste celui du téléphone. */
#E .cl-rang{position:relative;display:flex;gap:${B_ECART}px;overflow-x:auto;overflow-y:hidden;padding:22px calc(50% - ${B_W / 2}px) 34px;scroll-snap-type:x mandatory;scroll-padding:0;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
#E .cl-rang::-webkit-scrollbar{display:none}
#E .cl-rang.cl-libre{scroll-snap-type:none}
#E .cl-rang.cl-tire{cursor:grabbing}
.cl-t{position:relative;flex:none;width:${B_W}px;scroll-snap-align:center;transform-origin:50% ${B_H / 2}px;will-change:transform;border:0;padding:0;background:none;cursor:pointer;font:500 13px/1.25 Jost,sans-serif;color:${C};text-align:center;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
.cl-t .im{position:relative;display:block;width:${B_W}px;height:${B_H}px;border-radius:12px;overflow:hidden;background:#fff center top/cover no-repeat;box-shadow:0 1px 2px rgba(41,20,24,.08),0 6px 16px -10px rgba(41,20,24,.35);transition:transform .16s cubic-bezier(.32,.72,0,1);isolation:isolate;transform:translateZ(0)}
/* 20/12 (Marie : « quand je glisse, le rond validé clignote, il s'active, il se désactive ») : avant, la case s'enfonçait (:active) dès que le doigt
   la touchait, même pour glisser la rangée : sur iPhone, son site en petit (le cadre vivant) se redessinait à chaque fois et passait par-dessus la coche.
   Maintenant la case s'enfonce seulement pour un vrai toucher (comme les listes d'Apple), et la coche a sa propre couche, toujours au-dessus. */
.cl-t.appui .im{transform:translateZ(0) scale(.95)}
.cl-t .nm{display:block;margin-top:8px;padding:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cl-t .q{display:block;font-size:12px;font-weight:400;color:${Cx(55)};margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* le nom et la petite ligne : seulement sous le look du milieu, en entier, centrés sous lui (la bande règle leur opacité) */
.cl-t .nm,.cl-t .q{width:max-content;max-width:200px;margin-left:50%;transform:translateX(-50%);opacity:0}
.cl-t.on .im{box-shadow:0 0 0 2.5px ${C},0 6px 16px -10px rgba(41,20,24,.35)}
.cl-t .ok{position:absolute;right:6px;bottom:6px;width:20px;height:20px;border-radius:50%;background:${C};display:grid;place-items:center;box-shadow:0 0 0 2px #fff}
.cl-t .ok svg{width:11px;height:11px}
.cl-t .fete{position:absolute;left:5px;top:5px;max-width:calc(100% - 10px);padding:3px 7px;border-radius:99px;background:#fff;color:#B3263A;font:600 11px/1.2 Jost,sans-serif;font-style:normal;box-shadow:0 2px 8px -4px rgba(0,0,0,.4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cl-t.cl-vide .im{background:linear-gradient(var(--n9-ciel,#D9E7F5),#fff);display:grid;place-items:center}
.cl-t .cl-sn{font:600 13px/1.2 Jost,sans-serif;font-style:normal;padding:0 8px;color:${C}}
.cl-t .im .viv.vu~.cl-sn{display:none}   /* 23/12 : pas encore de photo : son nom n'attend que l'image ; dès qu'elle est là, il ne s'écrit plus par-dessus (il est déjà sous la case) */
.cl-plus .im{background:transparent;box-shadow:inset 0 0 0 1.5px ${Cx(28)};display:grid;place-items:center;color:${C}}
/* 20/12 : la vignette vivante (son vrai site en tout petit) ; la coche et les mots restent au-dessus */
.cl-t .im .viv{position:absolute;left:0;top:0;width:393px;border:0;transform-origin:0 0;opacity:0;transition:opacity .45s ease;pointer-events:none;background:#fff;z-index:0}
.cl-t .im .viv.vu{opacity:1}
.cl-t .im .viv.fige{transition:opacity .2s ease}
.cl-t .im .viv.plat{width:100%;height:100%;object-fit:cover;object-position:center top}
body>.cl-gen{position:fixed}
.cl-gen{position:absolute;left:0;top:0;width:393px;height:770px;border:0;opacity:0;pointer-events:none;z-index:-1}
.cl-t .ok,.cl-t .fete,.cl-t .cl-sn{z-index:2;transform:translateZ(0)}
/* 20/12 : le nom de ses looks se touche pour le changer */
.cl-f .cl-ren{display:inline-flex;align-items:center;justify-content:center;gap:7px;max-width:100%;margin:12px auto 0;padding:4px 10px;min-height:36px;border:0;border-radius:12px;background:none;cursor:pointer;font:600 19px/1.25 Jost,sans-serif;color:${C};-webkit-tap-highlight-color:transparent}
.cl-f .cl-ren:active{background:${Cx(8)}}
.cl-f .cl-ren .tn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cl-f .cl-ren .cl-cr{flex:none;box-sizing:content-box;padding:6px;border-radius:50%;background:${Cx(8)}}
.cl-nomv{position:absolute;inset:0;z-index:130;background:rgba(20,16,18,0);transition:background .2s}
.cl-nomv.on{background:rgba(20,16,18,.3)}
.cl-nomf{position:absolute;left:50%;top:calc(var(--sat,env(safe-area-inset-top,0px)) + 64px);width:min(300px,calc(100% - 40px));transform:translate(-50%,0) scale(1.06);opacity:0;transition:opacity .2s,transform .25s cubic-bezier(.32,.72,0,1);padding:18px 16px 0;border-radius:18px;background:#fff;text-align:center;box-shadow:0 20px 40px -18px rgba(20,16,18,.5);overflow:hidden}
.cl-nomv.on .cl-nomf{opacity:1;transform:translate(-50%,0) scale(1)}
.cl-nomf b{display:block;font:600 17px/1.3 Jost,sans-serif;color:${C}}
.cl-nomf input{display:block;width:100%;box-sizing:border-box;margin:12px 0 16px;padding:10px 12px;border:1px solid ${Cx(18)};border-radius:10px;background:#fff;font:400 17px Jost,sans-serif;color:${C};outline:none;-webkit-appearance:none}
.cl-nomf input:focus{border-color:${C}}
.cl-nomf .bb{display:grid;grid-template-columns:1fr 1fr;margin:0 -16px;border-top:1px solid ${Cx(12)}}
.cl-nomf .bb button{height:48px;border:0;background:none;font:500 17px Jost,sans-serif;color:${C};cursor:pointer;-webkit-tap-highlight-color:transparent}
.cl-nomf .bb button:active{background:${Cx(6)}}
.cl-nomf .an{border-right:1px solid ${Cx(12)}!important;font-weight:400!important}
.cl-nomf .okb{font-weight:600!important}
@media (prefers-reduced-motion:reduce){.cl-nomf{transition:opacity .2s;transform:translate(-50%,0)}}
/* la carte de la fête, sur l'Accueil */
#E .cl-fe{text-align:left;display:grid;grid-template-columns:64px 1fr;gap:4px 14px;align-items:start}
#E .cl-fe .im{grid-row:1 / span 2;width:64px;height:125px;border-radius:12px;background:#fff center top/cover no-repeat;box-shadow:0 6px 14px -9px rgba(41,20,24,.45)}
#E .cl-fe b{grid-column:2}
#E .cl-fe .q{grid-column:2;margin-top:0!important;font:400 14px/1.4 Jost,sans-serif!important;color:${Cx(70)}!important}
#E .cl-fe .bts{grid-column:1 / -1;display:grid;gap:2px;margin-top:8px}
#E .cl-fe .pl-b{display:flex;align-items:center;justify-content:center;width:100%;border:0;cursor:pointer}
/* les fenêtres du bas (aperçu, tous les looks, nouveau look) */
.cl-voile{position:absolute;inset:0;z-index:98;background:rgba(20,16,18,0);transition:background .3s}
.cl-voile.on{background:rgba(20,16,18,.4)}
.cl-f{position:absolute;left:8px;right:8px;bottom:calc(var(--sab,env(safe-area-inset-bottom,0px)) + 8px);padding:16px 18px 14px;border-radius:30px;background:#fff;text-align:center;transform:translateY(calc(100% + 40px));will-change:transform;touch-action:none;font-size:16px}
.cl-f button{font-size:inherit}
.cl-f .poig{display:block;width:36px;height:5px;margin:-8px auto 6px;border-radius:3px;background:${Cx(16)}}
.cl-fx{position:absolute;right:12px;top:12px;width:36px;height:36px;border:0;border-radius:50%;padding:0;background:${Cx(8)};color:${C};display:grid;place-items:center;cursor:pointer;z-index:2}
.cl-fx::before{content:"";position:absolute;inset:-6px}
.cl-ap .ph{position:relative;display:block;--h:min(52vh,440px);height:var(--h);width:calc(var(--h) * 300 / 586);margin:6px auto 0;border-radius:24px;overflow:hidden;isolation:isolate;background:#fff center top/cover no-repeat;box-shadow:0 0 0 1px rgba(0,0,0,.05),0 14px 30px -16px rgba(20,16,18,.55)}
.cl-ap .ph.cl-vide{background:linear-gradient(var(--n9-ciel,#D9E7F5),#fff)}
.cl-ap .viv{position:absolute;left:0;top:0;width:393px;border:0;transform-origin:0 0;opacity:0;transition:opacity .3s ease;pointer-events:none;background:#fff;z-index:1}
.cl-ap .viv.vu{opacity:1}
/* 20/12 (Marie : « quand j'ouvre mon look, ça ouvre la photo de mon salon ») : en attendant son site, plus jamais une autre image : la petite roue d'Apple */
.cl-ap .ph{background-color:${Cx(5)}}
.cl-att{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 12%,${Cx(55)});-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));animation:cl-tourne .8s linear infinite;opacity:0;transition:opacity .2s .25s}
.cl-ap .ph:not(.ok) .cl-att{opacity:1}
.cl-ap .ph.ok .cl-att,.cl-ap .ph.rate .cl-att{animation:none;visibility:hidden}
@keyframes cl-tourne{to{transform:rotate(1turn)}}
.cl-voile.cache{visibility:hidden;pointer-events:none!important;background:transparent!important}
.cl-grandit .ms2-grand.ms2-glisse{opacity:0}
/* 23/12 (Marie : « je clique sur Modifier et des fois ça me remet en arrière ») : pendant que son site grandit, Personnaliser est dessous, invisible, mais il
   recevait les doigts : toucher en haut à gauche = sa flèche ‹ = tout se fermait. Tant qu'on ne voit pas ses boutons (jusqu'à la fin du fondu), le haut ne répond pas (un glissé sur le site, si). */
.cl-garde .ms2-grand.ms2-glisse::after{content:"";position:absolute;left:0;right:0;top:0;height:calc(env(safe-area-inset-top) + 64px);z-index:3}
.cl-garde .ms2-grand.ms2-glisse .ms2-x{pointer-events:none}
@media (prefers-reduced-motion:reduce){.cl-att{animation-duration:2s}}
.cl-ap .tps{position:absolute;left:8px;bottom:8px;z-index:2;padding:3px 8px;border-radius:99px;background:rgba(0,0,0,.6);color:#fff;font:500 11px Jost,sans-serif}
.cl-f b.ti{display:block;margin-top:12px;font:600 19px/1.25 Jost,sans-serif;color:${C}}
.cl-f .qq{display:block;margin-top:2px;font:400 14px/1.35 Jost,sans-serif;color:${Cx(60)}}
.cl-f .bt{display:flex;align-items:center;justify-content:center;width:100%;height:52px;border:0;border-radius:26px;font:500 16px Jost,sans-serif;cursor:pointer;margin-top:8px;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,opacity .2s}
.cl-f .bt:active{transform:scale(.97)}
.cl-f .bt.prem{margin-top:14px}
.cl-f .oui{background:${C};color:#fff}.cl-f .mod,.cl-f .non{background:${Cx(8)};color:${C}}
.cl-f .bt.att{opacity:.6;pointer-events:none}
.cl-f .sup{display:block;margin:6px auto 0;padding:10px 16px;min-height:44px;border:0;background:none;font:500 15px Jost,sans-serif;color:#C0392B;cursor:pointer}
.cl-ch .cl-f{padding-top:22px}
.cl-ch p{margin:6px 0 16px;font:400 14.5px/1.4 Jost,sans-serif;color:${Cx(65)}}
/* le petit mot en haut (avec « Annuler ») */
.cl-mot{position:absolute;left:50%;top:calc(var(--sat,env(safe-area-inset-top,0px)) + 18px);z-index:120;display:flex;align-items:center;gap:14px;max-width:calc(100% - 32px);transform:translate(-50%,-10px);opacity:0;padding:12px 18px;border-radius:16px;background:${C};color:#fff;font:500 14.5px/1.3 Jost,sans-serif;white-space:nowrap;transition:opacity .25s,transform .3s cubic-bezier(.32,.72,0,1);pointer-events:none}
.cl-mot.on{opacity:1;transform:translate(-50%,0)}
.cl-mot button{border:0;background:none;color:#fff;font:600 14.5px Jost,sans-serif;text-decoration:underline;padding:6px 0;cursor:pointer;pointer-events:auto}
@media (max-width:340px){.cl-ap .ph{--h:min(46vh,440px)}.cl-f{padding:14px 14px 12px}.cl-f .bt{height:48px}.cl-f .bt.prem{margin-top:10px}.cl-f b.ti{margin-top:8px;font-size:18px}}
@media (max-height:600px){.cl-ap .ph{--h:min(40vh,440px)}}
@media (prefers-reduced-motion:reduce){.cl-t .im,.cl-f .bt{transition:none}.cl-mot{transition:opacity .2s}}`;
  document.head.appendChild(st);

  /* ---------- le petit mot ---------- */
  const ecran = () => { const v = document.querySelector("#E .vue.on") || document.querySelector(".vue.on"); return (v && v.closest(".ecran")) || document.getElementById("E"); };
  let motT = 0;
  const mot = (t, action, faire) => { const ec = ecran(); if (!ec) return; document.querySelectorAll(".cl-mot").forEach(x => x.remove()); clearTimeout(motT);
    const m = document.createElement("div"); m.className = "cl-mot"; m.setAttribute("role", "status"); const s = document.createElement("span"); s.textContent = t; m.appendChild(s); ec.appendChild(m);
    if (action) { const b = document.createElement("button"); b.type = "button"; b.textContent = action; b.onclick = e => { e.stopPropagation(); clearTimeout(motT); faire(); m.classList.remove("on"); setTimeout(() => m.remove(), 300); }; m.appendChild(b); }
    requestAnimationFrame(() => m.classList.add("on")); motT = setTimeout(() => { m.classList.remove("on"); setTimeout(() => m.remove(), 400); }, action ? 4500 : 2600); };

  /* ---------- les fenêtres du bas : montent du bas, se tirent vers le bas au doigt (1:1, élan projeté, ressort), toucher à côté = fermer ---------- */
  const moins = matchMedia("(prefers-reduced-motion: reduce)");
  function Ressort(o) { const rep = o.rep || 0.42, am = o.am == null ? 1 : o.am, k = Math.pow(2 * Math.PI / rep, 2), c = 4 * Math.PI * am / rep;
    let x = o.de, v = o.v || 0, raf = 0, av = 0; const h = { stop() { cancelAnimationFrame(raf); } };
    const pas = t => { const dt = Math.min(0.064, (t - av) / 1000); av = t; const n = Math.max(1, Math.ceil(dt / 0.004)), p = dt / n;
      for (let i = 0; i < n; i++) { const a = -k * (x - o.vers) - c * v; v += a * p; x += v * p; }
      if (Math.abs(x - o.vers) < 0.5 && Math.abs(v) < 4) { o.maj(o.vers); if (o.fin) o.fin(); return; } o.maj(x); raf = requestAnimationFrame(pas); };
    raf = requestAnimationFrame(t => { av = t; pas(t + 16); }); return h; }
  const projette = v => (v / 1000) * 0.99 / (1 - 0.99);
  /* fen : { voile, f (la feuille), poignee (où on peut tirer), fermer } */
  /* 20/12 : opts.voile = une fenêtre déjà posée (cachée) qu'on réutilise : on change tout SAUF sa photo (.ph), où son site est déjà chargé ;
     html va après la photo, opts.avant avant. À la fermeture, elle se cache au lieu de partir (son site reste prêt pour le prochain toucher). */
  function fenetre(cl, html, opts = {}) {
    const ec = ecran(), ac = new AbortController(), sig = { signal: ac.signal }; let voile = opts.voile, f;
    if (voile) { if (voile._stop) voile._stop();
      f = voile.querySelector(".cl-f"); const ph = f.querySelector(".ph");
      [...f.childNodes].forEach(n => { if (n !== ph) n.remove(); });
      ph.insertAdjacentHTML("beforebegin", opts.avant || ""); ph.insertAdjacentHTML("afterend", html);
      f.removeAttribute("aria-hidden"); if (opts.label) f.setAttribute("aria-label", opts.label);
      voile.style.pointerEvents = ""; voile.style.background = "rgba(20,16,18,0)"; voile.classList.remove("cache"); }
    else { voile = document.createElement("div"); voile.className = "cl-voile " + cl;
      voile.innerHTML = `<div class="cl-f" role="dialog" aria-modal="true"${opts.label ? ` aria-label="${esc(opts.label)}"` : ""}>${html}</div>`;
      ec.appendChild(voile); f = voile.querySelector(".cl-f"); }
    let y = 0, anim = null, ferme = false;
    const H = () => f.offsetHeight + 40;
    const met = v => { y = v; f.style.transform = `translateY(${v}px)`; voile.style.background = `rgba(20,16,18,${(0.4 * Math.max(0, 1 - v / H())).toFixed(3)})`; };
    const va = (vers, v0, fin) => { if (anim) anim.stop(); if (moins.matches) { f.style.transition = "opacity .2s"; f.style.opacity = vers > 0 ? 0 : 1; met(vers > 0 ? 0 : 0); f.style.transform = "none"; const t = setTimeout(() => fin && fin(), vers > 0 ? 200 : 0); anim = { stop() { clearTimeout(t); } }; return; }
      anim = Ressort({ de: y, vers, v: v0 || 0, rep: vers > 0 ? 0.32 : 0.42, am: 1, maj: met, fin: () => { anim = null; if (fin) fin(); } }); };
    /* rouverte pendant qu'elle se fermait : l'ancienne fermeture s'arrête là */
    voile._stop = () => { if (anim) anim.stop(); anim = null; ac.abort(); };
    const cache = () => { ac.abort(); if (voile._stop) voile._stop = null; if (!opts.garde) return voile.remove();
      voile.classList.add("cache"); voile.style.background = ""; f.setAttribute("aria-hidden", "true"); f.style.transform = ""; f.style.opacity = ""; f.style.transition = ""; };
    /* 19/12 (Marie : « des fois ça bouge, des fois ça bouge pas ») : une fenêtre qui se ferme ne prend plus les doigts. Avant, après « Modifier »,
       son voile restait au-dessus de Personnaliser tant que l'animation de fermeture n'était pas finie (longue pendant que son site se charge) :
       le 1er glissé sur son site tombait dans le voile et ne faisait rien. */
    const fen = { voile, f, fermer(apres) { if (ferme) return; ferme = true; voile.style.pointerEvents = "none"; if (opts.fin) opts.fin(); va(H(), fen._v || 0, () => { cache(); if (apres) apres(); }); }, get ferme() { return ferme; } };
    if (moins.matches) { f.style.opacity = 0; f.style.transform = "none"; requestAnimationFrame(() => { f.style.transition = "opacity .2s"; f.style.opacity = 1; voile.style.background = "rgba(20,16,18,.4)"; }); }
    else { met(H()); requestAnimationFrame(() => { if (!ferme) va(0); }); }
    const ne = performance.now(); voile.addEventListener("click", e => { if (e.target === voile && performance.now() - ne > 450) fen.fermer(); }, sig);   /* 25/12 : deux appuis rapides sur un look : le 2e ne referme pas la fenêtre qui monte */
    const x = f.querySelector(".cl-fx"); if (x) x.addEventListener("click", () => fen.fermer(), sig);
    /* tirer vers le bas (gestures : le doigt garde sa prise, 10 px avant de décider, élastique vers le haut) */
    const zone = opts.tire ? f.querySelector(opts.tire) : f; let g = null;
    zone.addEventListener("pointerdown", e => { if (ferme || e.button > 0 || e.target.closest("button,.cl-rang,.gr")) return; g = { id: e.pointerId, y0: e.clientY, d0: y, pris: false, pts: [[e.clientY, performance.now()]] }; }, sig);
    zone.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return; const dy = e.clientY - g.y0;
      if (!g.pris) { if (Math.abs(dy) < 10) return; g.pris = true; if (anim) { anim.stop(); anim = null; } try { zone.setPointerCapture(e.pointerId); } catch (_) {} g.y0 = e.clientY; g.d0 = y; }
      const d = g.d0 + (e.clientY - g.y0); met(d >= 0 ? d : -(Math.abs(d) * 60 * 0.55) / (60 + 0.55 * Math.abs(d)));
      g.pts.push([e.clientY, performance.now()]); while (g.pts.length > 2 && performance.now() - g.pts[0][1] > 100) g.pts.shift(); }, sig);
    const lache = e => { if (!g || e.pointerId !== g.id) return; const pris = g.pris, pts = g.pts; g = null; if (!pris) return;
      const a = pts[0], b = pts[pts.length - 1], dt = (b[1] - a[1]) / 1000, v = dt > 0 && performance.now() - b[1] < 80 ? (b[0] - a[0]) / dt : 0;
      if (y + projette(v) > H() / 3 || y > H() / 2) { fen._v = v; fen.fermer(); } else va(0, v); };
    zone.addEventListener("pointerup", lache, sig); zone.addEventListener("pointercancel", lache, sig);
    return fen;
  }

  /* ---------- l'aperçu vivant : son site (loginail.fr) avec ce look ---------- */
  const LOCAL = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr", SITE = LOCAL ? "../" : "https://loginail.fr/", SITEO = LOCAL ? location.origin : "https://loginail.fr";
  const TEMPS = /[?&]temps\b/.test(Q);
  window.__lookTemps = [];
  let ap = null;   /* l'aperçu ouvert : { o, x, nom, fen, p (la fenêtre préparée), t0 } */
  /* ---------- 20/12 (Marie : « quand je clique dessus, ça met beaucoup de temps à s'ouvrir ») : son site PRÉPARÉ À L'AVANCE ----------
     Avant : chaque toucher chargeait son site depuis le début dans la fenêtre (3 à 5 s, la photo de son salon pendant ce temps).
     Maintenant : dès que « Choisir mon look » est ouvert et calme, son site se charge en douce dans la fenêtre de l'aperçu, cachée (une seule).
     Toucher « Mon look » = la fenêtre monte, son site est déjà là. Toucher un look tout prêt = ce look posé SUR PLACE dans son site déjà chargé
     (« look-montre », moins d'une seconde) ; ses looks à elle (et le site d'avant cette version) : rechargé comme avant.
     prep = { voile, ph, cadre, br, cle (son site quand on l'a chargé), montre ("" = son site, un nom = ce look, "moi:id"), vivant, change, moi, attend[] } */
  let prep = null, demandes = 0;
  /* 25/12 (Marie : « j'ai ouvert des mois et ça a relancé Loginail avec le logo ») : ces réglages ne se voient pas sur l'image de son site. Avant, chaque mois touché
     rechargeait tout son site derrière la fenêtre et rendait à refaire l'image de tous les looks : trop lourd, l'iPhone pouvait couper la page. */
  const INVISIBLES = ["moisFermes", "moisOuverts", "moisAuto", "pauses"], vuSeul = o => { const x = Object.assign({}, o); INVISIBLES.forEach(k => delete x[k]); return x; };
  const cleSite = () => { try { return JSON.stringify(vuSeul(sansNous(lit()))); } catch (e) { return ""; } };
  const pont = n => `${SITE}appli-pont.html?p=apercu${n ? "&look=" + encodeURIComponent(n) : ""}&t=${Date.now()}`;
  const ecrire = (p, o) => { try { p.cadre.contentWindow.postMessage(o, SITEO); } catch (e) {} };
  /* la taille de son site dans la photo (refaite à chaque ouverture : rien ne recharge) */
  const mesure = p => { const ph = p.ph, v = p.cadre; if (!v || !ph.clientWidth) return; const k = ph.clientWidth / 393; v.style.height = Math.round(ph.clientHeight / k) + "px"; v.style.transform = `scale(${k})`; };
  const jette = () => { const p = prep; prep = null; if (!p) return; p.attend.splice(0).forEach(fn => fn(null)); if (p.cadre) { try { p.cadre.src = "about:blank"; } catch (e) {} } p.voile.remove(); };
  /* (re)charge son site dans la fenêtre : n = un look tout prêt posé dessus ; br = son site à montrer (un de ses looks) */
  /* 23/12 (Marie : « quand je clique sur un look, ça met mon site au lieu de direct me le mettre lui ») : la fabrique des petites images et cette fenêtre
     passent par la MÊME mémoire de loginail.fr ; chargées en même temps, l'une lisait le site de l'autre. Une seule à la fois : la fabrique s'arrête
     (ce qu'elle faisait reste à faire, elle reprend après). */
  const charge = (n = "", br = null, montre = n) => { const p = prep; genFin();
    if (p.cadre) { try { p.cadre.src = "about:blank"; } catch (e) {} p.cadre.remove(); }
    p.br = br || sansNous(lit()); p.moi = !!br; p.cle = cleSite(); p.montre = montre; p.vivant = false; p.rate = false; p.change = false; p.demande = 0; p.t0 = performance.now();
    p.ph.classList.remove("ok", "rate"); p.ph.style.backgroundImage = "";
    const v = document.createElement("iframe"); v.className = "viv"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.title = "Aperçu"; p.cadre = v;
    p.ph.appendChild(v); mesure(p); v.src = pont(n); };
  const prechauffe = () => { const ec = ecran(); if (!ec) return;
    if (prep && (!prep.voile.isConnected || prep.voile.parentNode !== ec)) jette();
    if (!prep) { const voile = document.createElement("div"); voile.className = "cl-voile cl-ap cache";
      voile.innerHTML = `<div class="cl-f" role="dialog" aria-modal="true" aria-hidden="true"><span class="ph"><i class="cl-att" aria-hidden="true"></i></span></div>`;
      ec.appendChild(voile); prep = { voile, ph: voile.querySelector(".ph"), attend: [] }; }
    charge(); };
  /* son site est-il encore le bon ? (elle a changé de look, de photo… depuis : on le recharge) */
  const aJour = p => p && p.voile.isConnected && p.voile.parentNode === ecran() && p.cle === cleSite();
  const enCharge = () => prep && prep.cadre && !prep.vivant && !prep.rate;
  /* montre son site (ou un look) dans la fenêtre préparée ; true = déjà là */
  const montre = (p, want, o, x) => {
    if (p.montre === want && !p.rate) return p.vivant;
    p.ph.classList.remove("ok"); p.cadre.style.transition = "none"; p.cadre.classList.remove("vu"); void p.cadre.offsetWidth; p.cadre.style.transition = "";
    if (p.change && p.vivant && !p.moi && o.k !== "moi") { p.demande = ++demandes; p.montre = want; p.vivant = false; p.t0 = performance.now(); ecrire(p, { loginail: "look-montre", n: want, id: p.demande }); return false; }
    if (o.k === "moi") charge("", sansNous(pose(lit(), x.s)), want); else charge(want);
    return false; };
  /* 23/12 : le look touché est là TOUT DE SUITE : son image de la rangée (la même, déjà dans le téléphone), en attendant qu'il bouge */
  const imageDirecte = (p, k) => { p.ph.querySelectorAll(".cl-direct").forEach(v => v.remove()); const e = images.get(QUI() + "|" + k), l = p.ph.clientWidth / 393; if (!l) return;
    /* son image n'est pas encore fabriquée : le modèle du look (looks-modeles.js), avec sa photo et son nom */
    if (!e) { const M = window.__modele, h = M && k.startsWith("pret:") ? M.html(k.slice(5), lit(), { h: Math.ceil(p.ph.clientHeight / l) }) : ""; if (!h) return;
      p.cadre.insertAdjacentHTML("beforebegin", h); const m = p.cadre.previousElementSibling; m.classList.add("cl-direct"); m.style.setProperty("--mo-z", l.toFixed(4)); m.style.cssText += ";z-index:1;width:393px;height:var(--mo-h);border-radius:0;background:var(--mo-c)";   /* « .ph div » (index.html) l'aplatissait */
      m.querySelectorAll(".mo-tx").forEach(x => { x.style.cssText += ";height:auto;width:353px;border-radius:24px;background:var(--mo-c)"; }); M.regle(m); return; }
    const v = document.createElement("iframe"); v.className = "viv cl-direct"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.title = "Aperçu"; v.setAttribute("sandbox", "allow-same-origin");
    v.style.height = Math.round(p.ph.clientHeight / l) + "px"; v.style.transform = `scale(${l})`; v.onload = () => v.classList.add("vu"); v.srcdoc = e.html; p.ph.insertBefore(v, p.cadre); };
  const devoile = p => { p.cadre.classList.add("vu"); p.ph.classList.add("ok"); setTimeout(() => { if (p.cadre && p.cadre.classList.contains("vu")) p.ph.querySelectorAll(".cl-direct").forEach(v => v.remove()); }, 400);
    if (ap && ap.p === p) { const ms = Math.round(performance.now() - ap.t0); window.__lookTemps.push({ look: ap.o.n || ap.nom || "", ms, pret: !!ap.deja });
      if (TEMPS) { p.ph.querySelectorAll(".tps").forEach(s => s.remove()); const s = document.createElement("span"); s.className = "tps"; s.textContent = "Arrivé en " + (ms / 1000).toFixed(1).replace(".", ",") + " s"; p.ph.appendChild(s); } } };
  addEventListener("message", m => {
    const p = prep; if (m.origin !== SITEO || !m.data || typeof m.data !== "object" || !p || !p.cadre || m.source !== p.cadre.contentWindow) return;
    const d = m.data;
    if (d.loginail === "pret") return ecrire(p, { loginail: "brouillon", br: p.br });
    if (d.loginail === "look-vivant") { if (d.change) p.change = true;
      if (d.id != null && d.id !== p.demande) return;   /* un look demandé avant le dernier toucher */
      p.vivant = true; remet();
      if (ap && ap.p === p) devoile(p); else { ecrire(p, { loginail: "look-pause", on: true }); p.cadre.classList.add("vu"); p.ph.classList.add("ok"); }
      planifie(); return; }
    if (d.loginail === "look-br" || (d.loginail === "look-rate" && p.attend.length)) { const l = p.attend.splice(0); l.forEach(fn => fn(d.loginail === "look-br" ? d.br : null)); remet(); return; }
    if (d.loginail === "look-rate") {
      /* le look n'a pas pu se poser sur place : on recharge, comme avant */
      if (d.id != null) { if (d.id === p.demande) charge(p.montre); return; }
      p.rate = true; p.ph.classList.add("rate"); if (ap && ap.p === p) p.ph.style.backgroundImage = ap.u || ""; planifie(); }
  });
  /* L'aperçu ne change JAMAIS son site. En ligne, loginail.fr et l'appli ont chacun leur mémoire ; sur une seule adresse (essais sur l'ordinateur,
     lien du téléphone), la page de l'aperçu écrit dans la même mémoire que l'appli : à la fermeture, on remet son site tel qu'il était (puis il repart sur le serveur). */
  const propre = a => { remet();
    /* la fenêtre cachée revient à son site à elle (sur place si possible), sans bouger */
    const p = a.p; if (!p || prep !== p) return;
    setTimeout(() => { if (prep !== p || (ap && ap.p === p) || modif) return;   /* 23/12 : jamais pendant Personnaliser (voir « libere ») */
      if (!aJour(p)) { if (!enCharge()) charge(); return; }
      if (p.montre === "" && !p.rate) { if (p.vivant) ecrire(p, { loginail: "look-pause", on: true }); return; }
      montre(p, "", { k: "sur" }); }, 450); };
  /* ---------- 21/12 (Marie : « Ton site arrive, ça donne pas envie d'attendre » ; choix B « Ton look grandit », « faut que ça arrive direct en bonne qualité ») ----------
     « Modifier » = son site, déjà vivant dans la photo de la fenêtre, grandit jusqu'à tout l'écran. Ce n'est pas une image agrandie : c'est la page
     elle-même, posée tout de suite à sa vraie taille puis montrée réduite et qui s'agrandit (transform + clip-path) : elle reste nette du début à la fin.
     Pendant ce temps Personnaliser se charge dessous, invisible ; dès qu'il montre son site (« studio-pret »), la photo s'efface et la fenêtre
     se range sans bouger. Plus d'écran « Ton site arrive… » sur ce chemin. Son site pas encore là dans la photo = comme avant. */
  const ESS = "cubic-bezier(.32,.72,0,1)";   /* la courbe des fenêtres d'iOS */
  let grand = null;
  /* 23/12 (Marie : « des fois, ça me remet en arrière ») : l'aperçu, la fabrique d'images et Personnaliser rangent tous le site à montrer au MÊME endroit
     (la mémoire de loginail.fr). Un aperçu encore en train de charger quand elle touche « Modifier » écrivait après Personnaliser : il s'ouvrait sur
     l'ancien look. Un aperçu pas fini est donc arrêté là (il se recharge au retour), et rien ne se charge à côté tant que Personnaliser est ouvert. */
  const libere = p => { if (!p.cadre) return; try { p.cadre.src = "about:blank"; } catch (e) {} p.cadre.remove(); p.cadre = null; p.vivant = false; p.rate = true; p.cle = null; p.attend.splice(0).forEach(fn => fn(null)); };
  const grandit = (a, ouvrir) => {
    const p = a.p, f = a.fen.f, ph = p && p.ph, v = p && p.cadre;
    if (grand || !ph || !v || !ph.isConnected || p.rate || !v.classList.contains("vu")) { a.fen.fermer(); return ouvrir(); }
    const voile = p.voile, er = voile.getBoundingClientRect(), fr = f.getBoundingClientRect(), r0 = ph.getBoundingClientRect();
    const W = er.width, H = er.height, s = r0.width / W, k = W / 393, D = moins.matches ? 0 : 520;
    voile.style.pointerEvents = "none";
    /* la place de la photo reste prise : la fenêtre ne bouge pas pendant que la photo grandit */
    const garde = document.createElement("span"); garde.style.cssText = `display:block;width:${r0.width}px;height:${r0.height}px;margin:6px auto 0`; ph.before(garde);
    ph.style.cssText = `position:absolute;left:${er.left - fr.left}px;top:${er.top - fr.top}px;width:${W}px;height:${H}px;margin:0;border-radius:0;box-shadow:none;z-index:3;transform-origin:0 0`;
    v.style.height = Math.round(H / k) + "px"; v.style.transform = `scale(${k})`;
    const autres = [...f.children].filter(n => n !== ph && n !== garde);
    const anims = [
      ph.animate([{ transform: `translate(${r0.left - er.left}px,${r0.top - er.top}px) scale(${s})`, clipPath: `inset(0px 0px ${Math.max(0, H - r0.height / s)}px 0px round ${24 / s}px)` },
                  { transform: "translate(0px,0px) scale(1)", clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: D, easing: ESS, fill: "both" }),
      f.animate([{ backgroundColor: "#fff" }, { backgroundColor: "rgba(255,255,255,0)" }], { duration: D * .5, fill: "forwards" }),
      ...autres.map(n => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: D * .35, fill: "forwards" }))];
    document.documentElement.classList.add("cl-grandit", "cl-garde");   /* Personnaliser se charge dessous sans se montrer */
    ouvrir();
    const g = grand = { fait: 0 };
    const fini = () => { if (g.fait) return; g.fait = 1; clearTimeout(t);
      const voit = () => document.documentElement.classList.remove("cl-garde"); setTimeout(voit, 600);   /* au plus tard */
      document.documentElement.classList.remove("cl-grandit");
      const fin = ph.animate([{ opacity: 1 }, { opacity: 0 }], { duration: moins.matches ? 0 : 220, fill: "forwards" });
      const range = () => { voit(); a.fen.fermer(() => { anims.concat(fin).forEach(x => x.cancel()); ph.style.cssText = ""; garde.remove(); mesure(p); if (grand === g) grand = null; }); };
      fin.onfinish = range; fin.oncancel = range; };
    g.fini = fini;
    const t = setTimeout(fini, 9000);   /* Personnaliser trop lent : on le montre quand même */
  };
  addEventListener("message", m => { if (!grand || m.origin !== SITEO || !m.data || m.data.loginail !== "studio-pret") return;
    const fr = document.querySelector(".ms2-glisse iframe"); if (fr && m.source !== fr.contentWindow) return;
    setTimeout(grand.fini, 250); });   /* le temps que l'attente de Personnaliser parte */
  /* le design de son site avec ce look (look tout prêt : demandé à l'aperçu, qui l'a posé sur son vrai site) */
  const designDe = a => new Promise(ok => { const p = a.p; if (!p || !p.cadre || prep !== p) return ok(null); const fn = br => ok(br ? prend(br) : null); p.attend.push(fn);
    ecrire(p, { loginail: "look-garde" });
    setTimeout(() => { const i = p.attend.indexOf(fn); if (i >= 0) { p.attend.splice(i, 1); ok(null); } }, 30000); });

  const apercu = o => {
    const e = etat(), x = o.k === "moi" ? e.looks.find(l => l.id === o.id) : null; if (o.k === "moi" && !x) return;
    if (ap && !ap.fen.ferme) ap.fen.fermer();
    const nom = o.k === "pret" ? o.n : (o.k === "sur" ? (e.nom || "Mon look") : x.t), u = o.k === "pret" ? `url('${VG(o.n)}')` : fondDe(o.k === "sur" ? e.base : x.base);
    const sous = o.k === "sur" ? "Il est sur ton site en ce moment" : o.k === "moi" ? (quandTxt(x) || "Ton look") : "Voilà ton site avec ce look";
    const avant = `<span class="poig" aria-hidden="true"></span><button type="button" class="cl-fx" aria-label="Fermer">${CROIX}</button>`;
    const apres = `${o.k === "moi" ? `<button type="button" class="ti cl-ren" aria-label="Changer le nom : ${esc(nom)}"><span class="tn">${esc(nom)}</span>${CRAYON}</button>` : `<b class="ti">${esc(nom)}</b>`}<span class="qq">${esc(sous)}</span>
      ${o.k === "sur" ? "" : `<button type="button" class="bt prem oui">${o.k === "moi" && !x.q ? "Le remettre sur mon site" : "Le mettre sur mon site"}</button>`}<button type="button" class="bt mod${o.k === "sur" ? " prem" : ""}">Modifier</button>
      ${o.k === "sur" ? "" : `<button type="button" class="sup">Supprimer ce look</button>`}`;
    /* 20/12 : la fenêtre préparée (son site déjà chargé dedans) ; à défaut, on la prépare maintenant */
    if (!aJour(prep)) { if (prep && prep.voile.isConnected && prep.voile.parentNode === ecran()) charge(); else prechauffe(); }
    const p = prep; if (!p) return;
    const a = { o, x, nom, p, u, t0: performance.now() };
    p.ph.style.backgroundImage = "";
    a.deja = montre(p, o.k === "sur" ? "" : o.k === "pret" ? o.n : "moi:" + x.id, o, x);
    mesure(p); if (a.deja) p.ph.querySelectorAll(".cl-direct").forEach(v => v.remove()); else imageDirecte(p, o.k === "sur" ? "sur" : o.k === "pret" ? "pret:" + o.n : "moi:" + x.id);
    if (p.vivant) ecrire(p, { loginail: "look-pause", on: false });
    a.fen = fenetre("cl-ap", apres, { voile: p.voile, avant, garde: true, label: nom, fin: () => { if (ap === a) ap = null; if (p.vivant) ecrire(p, { loginail: "look-pause", on: true }); propre(a); if (a.renomme) redessine(); setTimeout(planifie, 600); } });
    ap = a;
    if (a.deja) devoile(p); else if (p.rate) p.ph.style.backgroundImage = u || "";
    const f = a.fen.f;
    const oui = f.querySelector(".oui"); if (oui) oui.onclick = async () => {
      if (o.k === "moi") { a.fen.fermer(); return metSurSite(x.s, { id: x.id, t: x.t, base: x.base, pret: !!x.pret }); }
      oui.classList.add("att"); oui.textContent = "Je le pose sur ton site…";
      const s = await designDe(a); if (!s) { oui.classList.remove("att"); oui.textContent = "Le mettre sur mon site"; return mot("Réessaie dans un instant"); }
      a.fen.fermer(); metSurSite(s, { t: o.n, base: o.n, pret: true }); };
    f.querySelector(".mod").onclick = async () => { const m = f.querySelector(".mod");
      if (o.k === "sur") return grandit(a, () => personnaliser({ k: "sur" }, null));
      if (o.k === "moi") return grandit(a, () => personnaliser({ k: "moi", id: x.id, t: x.t, base: x.base }, x.s));
      m.classList.add("att"); m.textContent = "Un instant…";
      const s = await designDe(a); if (!s) { m.classList.remove("att"); m.textContent = "Modifier"; return mot("Réessaie dans un instant"); }
      grandit(a, () => personnaliser({ k: "pret", t: o.n, base: o.n }, s)); };
    const ren = f.querySelector(".cl-ren"); if (ren) ren.onclick = () => renomme(x.id, nt => { a.nom = nt; ren.querySelector(".tn").textContent = nt; ren.setAttribute("aria-label", "Changer le nom : " + nt); });
    const sup = f.querySelector(".sup"); if (sup) sup.onclick = () => { a.fen.fermer();
      const d = lit(), garde = clone({ looks: d.looks || [], looksCaches: d.looksCaches || [] });
      if (o.k === "moi") d.looks = (d.looks || []).filter(l => l.id !== x.id); else d.looksCaches = [...new Set([...(d.looksCaches || []), o.n])];
      if (!ecrit(d)) return; redessine();
      mot("Look supprimé", "Annuler", () => { const d2 = lit(); d2.looks = garde.looks; d2.looksCaches = garde.looksCaches; ecrit(d2); redessine(); }); };
  };

  /* ---------- 20/12 (Marie : « quand elle clique sur Mon look 2, elle peut modifier le prénom ») : changer le nom d'un de ses looks ----------
     Une petite fenêtre en HAUT de l'écran (le clavier de l'iPhone ne la cache pas), comme les fenêtres d'Apple : « Annuler » / « OK ». */
  /* sur une seule adresse (essais, lien du téléphone), la mémoire peut être prêtée à une page de son site : on part de « connu » (lu) */
  const brut = lu;
  const renomme = (id, apres) => { let d0 = {}; try { d0 = JSON.parse(brut()) || {}; } catch (e) {} const x = (d0.looks || []).find(l => l.id === id); if (!x) return;
    const ec = ecran(), v = document.createElement("div"); v.className = "cl-nomv";
    v.innerHTML = `<div class="cl-nomf" role="dialog" aria-modal="true" aria-label="Nom de ce look"><b>Nom de ce look</b><input type="text" maxlength="28" enterkeyhint="done" autocomplete="off" autocapitalize="sentences" spellcheck="false" value="${esc(x.t || "Mon look")}"><div class="bb"><button type="button" class="an">Annuler</button><button type="button" class="okb">OK</button></div></div>`;
    ec.appendChild(v); const i = v.querySelector("input");
    requestAnimationFrame(() => v.classList.add("on")); i.focus(); try { i.select(); } catch (_) {}
    let fini = false;
    const ferme = () => { if (fini) return; fini = true; i.blur(); v.classList.remove("on"); setTimeout(() => v.remove(), 220); };
    const garde = () => { const nt = i.value.replace(/\s+/g, " ").trim(); ferme(); if (!nt || nt === x.t) return;
      const b = brut(); let d = {}; try { d = JSON.parse(b) || {}; } catch (e) { return; } const l = (d.looks || []).find(z => z.id === id); if (!l) return; l.t = nt;
      if (!ecrit(d)) return;
      if (ap) ap.renomme = true; else redessine(); if (apres) apres(nt); };
    v.querySelector(".an").onclick = ferme; v.querySelector(".okb").onclick = garde;
    i.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.preventDefault(); garde(); } else if (ev.key === "Escape") ferme(); });
    v.addEventListener("click", ev => { if (ev.target === v) ferme(); }); };

  /* ---------- 20/12 (Marie : « l'image de Mon look, ce soit la photo avec le prénom, Réserver un créneau, comme les autres ») ----------
     La vignette de « Mon look » et de ses looks à elle = SON VRAI site en tout petit (le même aperçu que la grande fenêtre, appli-pont.html?p=apercu&mini=1),
     posé par-dessus la photo quand il est arrivé, puis arrêté (mini=1 : plus rien ne bouge, rien ne fatigue le téléphone). Un seul à la fois,
     seulement les vignettes qu'on voit (rangée dépliée ou « Voir tous »), jamais pendant l'aperçu ou Personnaliser. */
  /* 20/12 (Marie : « il faut que ce soit sa photo à elle qui s'affiche de partout, comme ça elle se projette encore plus ») : les looks tout prêts
     (Noël, Cyber disco… et dans « Voir tous ») = aussi SON site en petit, avec ce look (&look=). L'image du look d'exemple reste dessous le temps
     qu'il arrive. Ordre : son look et ses looks à elle, puis la fenêtre de l'aperçu préparée, puis les looks tout prêts qu'on voit, un par un.
     Au plus MAXV petits sites en même temps (le téléphone ne doit pas s'essouffler) : au-delà, ceux qu'on ne voit plus repartent. */
  /* ---------- 21/12 nuit (Marie : « Ouais, tu peux le faire et que ce soit sa photo. En en-tête, c'est sa photo qui doit s'afficher. ») : des IMAGES ----------
     Une case ne charge plus son site entier. Le site fabrique UNE fois l'image de chaque look (« look-fige », loginail-creer/perso/look-apercu.js :
     le premier écran de SON site, figé : sa photo, son en-tête, son nom, le fond, les charms ; ~100 Ko, aucun programme dedans) ; l'appli la garde
     dans le téléphone (IndexedDB « loginail-looks ») et l'affiche tout de suite, même après avoir fermé l'appli. Elle n'est refaite que si ce qu'elle
     montre a changé (cle = l'empreinte de son site + du look) ; en attendant la nouvelle, l'ancienne reste affichée.
     La fabrication : UN seul cadre caché (gen), jamais sous son doigt ; il charge son site une fois, puis pose les looks tout prêts sur place
     (« look-montre », ~1 s chacun) ; un de ses looks à elle = son site rechargé avec ce look. */
  let mini = null, miniT = 0, dernierGeste = 0;
  const miniBr = t => { if (t.dataset.cl === "sur" || t.dataset.cl === "pret") return sansNous(lit()); const x = etat().looks.find(l => l.id === t.dataset.id); return x ? sansNous(pose(lit(), x.s)) : null; };
  const cleT2 = t => t.dataset.cl === "sur" ? "sur" : t.dataset.cl === "moi" ? "moi:" + t.dataset.id : "pret:" + t.dataset.n;
  const QUI = () => { try { return (typeof S === "object" && S && S.user && S.user.id) || "essai"; } catch (e) { return "essai"; } };
  const hache = s => { let h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); } return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + s.length.toString(36); };
  /* l'empreinte de son site : la même quel que soit l'ordre de ses réglages (le serveur les range autrement) et sans les réglages vides */
  const canon = v => Array.isArray(v) ? v.map(canon) : v && typeof v === "object" ? Object.keys(v).sort().reduce((o, k) => { const x = v[k]; if (x !== "" && x != null) o[k] = canon(x); return o; }, {}) : v;
  const empreinte = o => { const x = vuSeul(o); delete x.regles; delete x.avantRdv; return hache(JSON.stringify(canon(x))); };   /* ses règles et ses conseils sont plus bas dans la page : ils ne changent pas l'image */
  const images = new Map();   /* « qui|case » → { cle, html } */
  let base = null, lue = false;
  const range = (k, v) => { images.set(k, v); setTimeout(() => document.dispatchEvent(new CustomEvent("lgn-look-image")), 0); try { if (base) base.transaction("images", "readwrite").objectStore("images").put(v, k); } catch (e) {} };
  const oublie = k => { images.delete(k); try { if (base) base.transaction("images", "readwrite").objectStore("images").delete(k); } catch (e) {} };
  (async () => {
    base = await new Promise(ok => { try { const r = indexedDB.open("loginail-looks", 1); r.onupgradeneeded = () => r.result.createObjectStore("images"); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (e) { ok(null); } });
    if (base) await new Promise(ok => { try { const tx = base.transaction("images"), rq = tx.objectStore("images").openCursor(); rq.onsuccess = () => { const c = rq.result; if (!c) return; if (c.value && c.value.plat && c.value.v !== V_PLAT) c.value.plat = ""; if (c.value && c.value.html) images.set(c.key, c.value); c.continue(); }; tx.oncomplete = tx.onerror = tx.onabort = () => ok(); } catch (e) { ok(); } });
    lue = true; planifie(); document.dispatchEvent(new CustomEvent("lgn-look-image"));
  })();
  const visible = el => { const r = el.getBoundingClientRect(), rep = el.closest(".cl-look") ? 500 : 0;   /* la rangée : aussi juste sous le bas de l'écran */
    if (!r.width || r.bottom < -rep || r.top > innerHeight + rep || r.right < -rep || r.left > innerWidth + rep * 1.6) return false;
    return true; };   /* même repliée (elle a sa place sous le titre) : quand elle touche « Choisir mon look », ses looks sont déjà là */
  /* 23/12 : jusqu'à 36 looks à la création, et 8 à elle dans la rangée : une case partie loin sur le côté rend sa place (le téléphone ne doit pas s'essouffler), et l'image d'un look (tout prêt ou à elle) n'est fabriquée
     que s'il est assez près dans la rangée (une quinzaine de cases) ou dans les cartes (5 de chaque côté) ; les suivants dès qu'elle s'en approche */
  const loin = el => { const r = el.getBoundingClientRect(); return !!r.width && (r.right < -900 || r.left > innerWidth + 1100); };
  const pres = (b, R) => b.sorte === "sur" || (window.__svRang && window.__svRang(b.k) <= 5) || (R[b.k] !== undefined && R[b.k] < 15);
  /* à combien de cases du milieu de l'écran est chaque look de la rangée : celui qu'elle a sous les yeux d'abord */
  const rangs = () => { const R = {}; document.querySelectorAll(".cl-look .cl-t").forEach(t => { const r = t.getBoundingClientRect(); if (r.width) R[cleT2(t)] = Math.abs(r.left + r.width / 2 - innerWidth / 2) / 80; }); return R; };
  /* ---------- 25/12 (Marie : « Choisir mon look, quand je clique dessus ça met du temps ; j'ai cliqué vite deux trois fois, ça m'a refait charger l'appli ») : des PHOTOS PLATES ----------
     Mesuré : rangée FERMÉE, jusqu'à 15 cases portaient chacune une page web entière (3 000 éléments, 200 animations en pause), plus son site chargé en cachette :
     l'appui attendait 0,6 s et plus, et l'iPhone finissait par couper la page. Maintenant chaque look figé (html) est photographié UNE fois (« plat », un JPEG
     d'environ 50 Ko, gardé avec lui) et la case ne montre que cette photo. La page figée ne sert plus dans la rangée que si la photo n'a pas pu se faire.
     Pièges : Safari dessine parfois la page sans ses images les premières fois → on redessine, et on compare avec la même page SANS images ; les grandes images
     sont réduites avant (« Citron chrome », 17 charms : 7 Mo d'un coup, Safari refusait la page ; 200 points par charm suffisent) ; Safari pose les ombres (box-shadow) à côté, en gris → enlevées, elles ne se voient pas à cette taille. */
  const P_L = 393, P_K = .75; let platEnCours = false;
  const attends = ms => new Promise(ok => setTimeout(ok, ms));
  const enDonnees = b => new Promise((ok, non) => { const l = new FileReader(); l.onload = () => ok(l.result); l.onerror = non; l.readAsDataURL(b); });
  const cherche = async u => { const q = await fetch(u); if (!q.ok) throw new Error(q.status + " " + u); return q.blob(); };
  const reduite = async (u, max) => { const b = await cherche(u); if (!/^image\/(png|jpe?g|webp)/.test(b.type)) return enDonnees(b);
    const o = URL.createObjectURL(b); try { const i = new Image(); i.src = o; await i.decode(); const k = max / Math.max(i.naturalWidth, i.naturalHeight); if (k >= 1) return enDonnees(b);
      const c = document.createElement("canvas"); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
      return c.toDataURL(b.type === "image/jpeg" ? "image/jpeg" : "image/png", .85); } finally { URL.revokeObjectURL(o); } };
  /* 26/12 (Marie : « il y a des photos qui ne s'affichent pas, Citron chrome, Baddie bleue… ») : une image de look n'est gardée que si sa photo est VRAIMENT dessinée dedans et que deux dessins de suite
     sont pareils (l'iPhone dessine parfois la page avant ses images). Sinon la jolie vignette toute prête reste : jamais une case vide. V_PLAT : les images d'avant sont refaites une fois. */
  const RIEN = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", V_PLAT = 2;
  const photoDedans = (a, nu) => { let oui = 0, n = 0; for (let y = 9; y < 18; y++) for (let x = 9; x < 15; x++) { const k = (y * 24 + x) * 4; n++; if (Math.abs(a[k] - nu[k]) + Math.abs(a[k + 1] - nu[k + 1]) + Math.abs(a[k + 2] - nu[k + 2]) > 24) oui++; } return oui / n > .6; };
  const photographie = async (html, H) => {
    const D = new DOMParser().parseFromString(html, "text/html"), ici = (D.querySelector("base") || {}).href || SITE, faits = new Map(), siennes = new Set(); let manque = false;   /* siennes = ses photos (pas le fond ni les charms) */
    const une = (u, max) => { const k = new URL(u, ici).href; if (!faits.has(k)) faits.set(k, max ? reduite(k, max).catch(() => cherche(k).then(enDonnees)) : cherche(k).then(enDonnees)); return faits.get(k); };
    const css = async t => { const us = [...new Set([...t.matchAll(/url\((['"]?)(?!data:|#|%23)([^'")]+)\1\)/g)].map(m => m[2]))]; for (const u of us) t = t.split(u).join(await une(u).catch(() => { if (/\.(webp|png|jpe?g|svg)/i.test(u)) manque = true; return RIEN; })); return t; };
    D.documentElement.classList.remove("lgn-nom");   /* 26/12 : le site cachait encore son nom (il attend son écriture) quand l'image a été prise */
    for (const x of D.querySelectorAll("style")) x.textContent = await css(x.textContent);
    for (const x of D.querySelectorAll("[style]")) { const t = x.getAttribute("style"); if (/url\(/.test(t)) x.setAttribute("style", await css(t)); }
    for (const x of D.querySelectorAll("img[src]")) { const u = x.getAttribute("src"); if (!u.startsWith("data:")) { const ch = !!x.closest(".lgn-sticker,.lgn-st"), v = await une(u, ch ? 200 : 420).catch(() => { if (!ch) manque = true; return RIEN; }); x.setAttribute("src", v); if (!ch && v !== RIEN) siennes.add(v); } x.removeAttribute("srcset"); }
    const plus = D.createElement("style"); plus.textContent = "*,*::before,*::after{box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"; D.head.appendChild(plus);
    if (manque) return "";   /* sa photo ou le fond n'est pas arrivé : on garde la vignette */
    const page = new XMLSerializer().serializeToString(D.documentElement); let sans = page; siennes.forEach(u => { sans = sans.split(u).join(RIEN); }); if (!siennes.size) sans = page.replace(/data:image\/[^"')&\s]+/g, "data:,");
    const dessin = async t => { const i = new Image(); i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${P_L}" height="${H}"><foreignObject width="100%" height="100%">${t}</foreignObject></svg>`); await i.decode(); return i; };
    const toile = (l, h) => { const c = document.createElement("canvas"); c.width = l; c.height = h; return c; };
    const grain = i => { const c = toile(24, 48), g = c.getContext("2d", { willReadFrequently: true }); g.drawImage(i, 0, 0, 24, 48); return g.getImageData(0, 0, 24, 48).data; };
    const nu = grain(await dessin(sans)), im = await dessin(page);
    let av = ""; for (let n = 0; n < 9; n++) { await attends(n ? 200 : 60); const a = grain(im), s = a.join(), pareil = s === av; av = s;
      if (!pareil || !photoDedans(a, nu)) continue;   /* pas encore toutes ses images dedans */
      await attends(120); const c = toile(Math.round(P_L * P_K), Math.round(H * P_K)), g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      return c.toDataURL("image/jpeg", .86); }
    return ""; };
  /* une photo à la fois, quand elle ne touche à rien ; true = il y en avait une à faire */
  const photoSuivante = R => { if (platEnCours) return true; const q = QUI() + "|", H = Math.round(B_H * P_L / B_W);
    const k = Object.keys(R).sort((a, b) => R[a] - R[b]).find(x => { const e = images.get(q + x); return e && e.html && !e.plat && !e.platRate && R[x] < 15; }); if (!k) return false;
    const e = images.get(q + k); platEnCours = true;
    photographie(e.html, H).catch(x => { console.warn("photo du look", k, x); return ""; }).then(p => { platEnCours = false; if (p) { e.plat = p; e.v = V_PLAT; } else e.platRate = true;   /* raté : pas gardé dans le téléphone, on réessaie à la prochaine ouverture de l'appli */
      if (p && images.get(q + k) === e) try { if (base) base.transaction("images", "readwrite").objectStore("images").put(e, q + k); } catch (x) {}
      planifie(); }); return true; };
  /* l'image gardée, posée dans la case (un cadre sans programme : sandbox) ; la nouvelle passe par-dessus l'ancienne, puis l'ancienne part */
  const poseImage = im => { const t = im.closest(".cl-t"), e = images.get(QUI() + "|" + cleT2(t)); if (!e) return;
    const vs = [...im.querySelectorAll(":scope > .viv")], der = vs[vs.length - 1];
    if (e.plat) { if (der && der._plat === e.plat) return; const i = new Image(); i.className = "viv fige plat"; i.alt = ""; i.draggable = false; i._plat = e.plat; i.decoding = "async";
      i.onload = () => { i.classList.add("vu"); setTimeout(() => vs.forEach(x => x.remove()), 350); }; i.src = e.plat; if (der) der.after(i); else im.prepend(i); return; }
    /* pas encore de photo : la page figée, seulement rangée ouverte et sous ses yeux ; un modèle a déjà la sienne dessous, il attend */
    const r = im.getBoundingClientRect(); if (!deplie || r.right < 0 || r.left > innerWidth || t.dataset.cl === "pret") return;
    if (der && (der._html === e.html || (der._plat && !e.platRate))) return;   /* l'ancienne photo reste le temps que la nouvelle se fasse */
    const k = im.clientWidth / 393; if (!k) return;
    const v = document.createElement("iframe"); v.className = "viv fige"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.title = "Aperçu"; v.setAttribute("sandbox", "allow-same-origin"); v._html = e.html;
    v.style.height = Math.round(im.clientHeight / k) + "px"; v.style.transform = `scale(${k})`;
    v.onload = () => { v.classList.add("vu"); v._quand = performance.now(); setTimeout(() => vs.forEach(x => x.remove()), 350); };
    v.srcdoc = e.html; if (der) der.after(v); else im.prepend(v); };
  /* ce qu'il reste à fabriquer (recalculé seulement quand son site change) : son look, ses looks à elle, puis les looks tout prêts */
  /* 24/12 (Marie : « j'ai encore fait partir de zéro, c'est tout blanc derrière ») : son site SANS look prend le fond de départ de Personnaliser (perso-pilote.js, P.FOND_DEPART). L'image gardée du temps du départ blanc
     ressortait, puisque ses textes et ses photos n'avaient pas changé. Changer ce mot à chaque changement du fond de départ : l'image est refaite. */
  const DEPART = "aura";
  let besoinsVu = null, besoins = [];
  const rates = new Map();
  /* 22/12 : window.__svBr = le site qu'elle est en train de créer (pas encore écrit) : ses images se préparent dès la dernière étape (premiere-ouverture.js, crPrepare) */
  const calcule = () => { const neuf = window.__svBr || null, b = neuf ? neuf : lu() + "|" + QUI() + "|" + images.size; if (b === besoinsVu) return; besoinsVu = b;
    const e = neuf ? { d: {}, looks: [], caches: [], non: {}, nom: "", base: "", pret: false } : etat(), site = sansNous(neuf || lit()), hs = empreinte(site), q = QUI() + "|"; besoins = [];
    const veut = (k, cle, sorte, n, br) => { const x = images.get(q + k); if (!x || x.cle !== cle) besoins.push({ k, cle, sorte, n, br }); };
    veut("sur", (site.fond ? "" : DEPART + "|") + hs, "sur", "", site);
    e.looks.forEach(x => { const br = sansNous(pose(lit(), x.s)); veut("moi:" + x.id, "2312|" + empreinte(br), "moi", "", br); });   /* 2312 : refaites une fois (avant, certaines montraient son site d'aujourd'hui à la place du look) */
    (neuf ? [...new Set(prets(e).concat(CREATION, "Printemps"))] : prets(e)).forEach(n => veut("pret:" + n, hs + "|" + n, "pret", n, site));   /* neuf : pendant la création, tous les modèles */
    /* le ménage : les images des looks qu'elle n'a plus */
    const bons = new Set(["sur", ...e.looks.map(x => "moi:" + x.id), ...FETES.map(f => "pret:" + f.n), ...MARIE.concat(neuf ? CREATION : []).map(n => "pret:" + n)]);
    [...images.keys()].forEach(key => { if (key.startsWith(q) && !bons.has(key.slice(q.length))) oublie(key); }); };
  /* le cadre caché qui fabrique : gen = { cadre, site (l'empreinte du site chargé), moi, vivant, change, b (le besoin en cours), id, to } */
  let gen = null;
  const genFin = () => { const g = gen; gen = null; if (!g) return; clearTimeout(g.to); try { g.cadre.src = "about:blank"; } catch (e) {} g.cadre.remove(); remet(); };
  const genRate = () => { const g = gen; if (!g) return; if (g.b) rates.set(g.b.k + "|" + g.b.cle, Date.now()); genFin(); planifie(); };
  const genLance = b => {
    const surPlace = gen && gen.vivant && gen.change && !gen.moi && b.sorte !== "moi" && gen.cadre.isConnected && gen.site === empreinte(b.br);
    if (!surPlace) { genFin(); const ec = document.querySelector("#E .sv-attend-tous") ? document.body : ecran(); if (!ec) return;   /* pendant la création, les écrans se remplacent : le cadre reste à part, il continue de l'un à l'autre */
      const v = document.createElement("iframe"); v.className = "cl-gen"; v.tabIndex = -1; v.setAttribute("aria-hidden", "true"); v.title = "Aperçu";
      gen = { cadre: v, br: b.br, site: empreinte(b.br), moi: b.sorte === "moi", vivant: false, change: false };
      v.src = `${SITE}appli-pont.html?p=apercu&mini=1${b.n ? "&look=" + encodeURIComponent(b.n) : ""}&t=${Date.now()}`; ec.appendChild(v); }
    else { gen.vivant = false; gen.id = ++demandes; try { gen.cadre.contentWindow.postMessage({ loginail: "look-montre", n: b.n || "", id: gen.id }, SITEO); } catch (e) {} }
    gen.b = b; gen.neuf = !surPlace; clearTimeout(gen.to); gen.to = setTimeout(genRate, 25000); };
  addEventListener("message", m => { const g = gen; if (!g || m.origin !== SITEO || !m.data || typeof m.data !== "object" || m.source !== g.cadre.contentWindow) return;
    const d = m.data;
    if (d.loginail === "pret") return g.cadre.contentWindow.postMessage({ loginail: "brouillon", br: g.br }, SITEO);
    if (d.loginail === "look-vivant") { if (d.change) g.change = true; if (!g.neuf && d.id !== g.id) return; g.vivant = true; remet();
      /* le temps que tout soit posé (écriture, charms qui arrivent), puis on demande l'image */
      const b = g.b; setTimeout(() => { if (gen !== g || g.b !== b) return; g.fige = ++demandes; try { g.cadre.contentWindow.postMessage({ loginail: "look-fige", id: g.fige }, SITEO); } catch (e) {} }, g.neuf ? 1100 : 600); return; }
    if (d.loginail === "look-fige") { if (d.id !== g.fige || !g.b) return; const b = g.b; g.b = null; clearTimeout(g.to);
      if (d.html && d.html.length > 2000) { range(QUI() + "|" + b.k, { cle: b.cle, html: d.html, quand: Date.now() }); window.__lookTemps.push({ image: b.k, ko: Math.round(d.html.length / 1024), surPlace: !g.neuf }); }
      else rates.set(b.k + "|" + b.cle, Date.now());
      try { g.cadre.contentWindow.postMessage({ loginail: "look-pause", on: true }, SITEO); } catch (e) {}
      clearTimeout(miniT); miniT = setTimeout(lanceMini, 40); return; }
    if (d.loginail === "look-rate") genRate(); });
  /* 25/12 : son site préparé pour l'aperçu est le plus lourd : seulement quand elle ne touche plus à rien depuis 2,5 s (sinon il se chargeait pendant qu'elle ouvre ou glisse) ; un look touché avant montre son image tout de suite */
  const tropTot = calme => { if (calme >= 2500) return false; clearTimeout(miniT); miniT = setTimeout(lanceMini, 2520 - calme); return true; };
  const poseTout = () => { document.querySelectorAll('.cl-look .cl-t .im').forEach(im => { const c = im.closest(".cl-t").dataset.cl; if (loin(im)) return im.querySelectorAll(":scope > .viv").forEach(x => x.remove()); if ((c === "sur" || c === "moi" || c === "pret") && visible(im)) poseImage(im); }); };
  const lanceMini = () => { if (!lue || document.hidden) return;
    /* 1) les images qu'on a : tout de suite, dans toutes les cases qu'on voit */
    poseTout();
    if (gen && !gen.cadre.isConnected) genFin();   /* son écran est parti avec lui : on ne l'attend pas */
    /* 2) celles qui manquent : fabriquées une par une, seulement sur Mon site, jamais sous son doigt ni pendant l'aperçu ou Personnaliser */
    if ((gen && gen.b) || ap || modif || doigt || enCharge() || document.querySelector(".ms2-grand")) return;
    /* 25/12 : une fenêtre du bas est ouverte (mois ouverts, horaires, photos…) : elle ne voit pas ses looks et elle est en train de régler → rien ne se charge derrière ; ça repart quand la fenêtre se ferme */
    if (feuilleOuverte()) { if (gen) genFin(); return; }
    /* 22/12 : aussi l'image de SON look (elle seule) quand l'Accueil ou l'écran « Regarde-moi ça. » l'attend (site-a-toi.js) */
    const surMonSite = !!document.querySelector('.vue.on[data-p="si"] .cl-look, #E .sv-attend-tous'), seulement = !surMonSite && !!document.querySelector("#E .sv-attend-sur"); if (!surMonSite && !seulement) { if (gen) genFin(); return; }
    const calme = performance.now() - dernierGeste; const pause = surMonSite && !deplie && !window.__svBr && document.querySelector('.vue.on[data-p="si"] .cl-look') ? 2500 : 350, urgent = Date.now() < presseJ && perime();   /* 25/12 : rangée fermée, rien de lourd tant qu'elle vient d'arriver : l'appui sur le titre répond tout de suite */
    if (!urgent && calme < pause) { clearTimeout(miniT); miniT = setTimeout(lanceMini, pause + 20 - calme); return; }
    if (!window.__svBr && document.querySelector("#E .po-cree.sv-attend-tous")) return;   /* création : son site n'est pas encore rassemblé */
    calcule();
    const R = rangs(); if (!urgent && !seulement && !window.__svBr && photoSuivante(R)) return;
    const rang = b => b.sorte === "sur" ? -10 : Math.min(window.__svRang ? window.__svRang(b.k) : 99, R[b.k] === undefined ? 99 : R[b.k]) - (b.sorte === "moi" ? 4 : 0);   /* 24/12 : les siens un peu avant : un modèle a déjà sa photo en attendant, un look à elle n'a rien */
    besoins.sort((a, b) => rang(a) - rang(b));   /* d'abord ceux qu'elle a sous les yeux */
    const q = QUI() + "|", b = besoins.find(x => { if (seulement ? x.k !== "sur" : !pres(x, R)) return false; const i = images.get(q + x.k); if (i && i.cle === x.cle) return false; const r = rates.get(x.k + "|" + x.cle); return !r || Date.now() - r > 60000; });
    if (!b) { if (gen) genFin(); if (deplie && surMonSite && !window.__svBr && !aJour(prep) && !tropTot(calme)) prechauffe(); return; }
    /* la fenêtre de l'aperçu : son site prêt avant qu'elle touche (dès que son look a son image) */
    if (deplie && b.sorte !== "sur" && [...document.querySelectorAll('.cl-t[data-cl="sur"]')].some(visible) && !aJour(prep)) { if (gen) genFin(); if (tropTot(calme)) return; if (prep && prep.voile.isConnected && prep.voile.parentNode === ecran()) charge(); else prechauffe(); return; }
    genLance(b); };
  /* 25/12 : rangée fermée depuis 4 s = son site préparé en cachette rend sa mémoire (avant, il restait là dans tous les onglets) */
  let rendT = 0; const rend = () => { clearTimeout(rendT); rendT = setTimeout(() => { if (deplie || ap || modif || grand || !prep || !prep.voile.classList.contains("cache")) return; jette(); }, 4000); };
  const planifie = () => { clearTimeout(miniT); miniT = setTimeout(lanceMini, 300); };
  /* 26/12 (Marie : « le rond de ma story, il faut attendre super longtemps ») : elle attend sa story → l'image de SON site passe avant tout le reste (looks, photos, pause) */
  let presseJ = 0;
  const presse = () => { presseJ = Date.now() + 12000; [...rates.keys()].forEach(k => { if (k.startsWith("sur|")) rates.delete(k); }); if (gen && gen.b && gen.b.k !== "sur") genFin(); if (gen && gen.b) return; clearTimeout(miniT); miniT = setTimeout(lanceMini, 0); };
  /* l'image gardée montre-t-elle encore l'ancien site ? (celle envoyée par « J'ai fini » est déjà la bonne, même si la définitive se refait derrière) */
  const perime = () => { besoinsVu = null; calcule(); const b = besoins.find(x => x.k === "sur"); if (!b) return false; const x = images.get(QUI() + "|sur"); if (x && x.neuf && x.vrai === undefined) x.vrai = b.cle; return !(x && x.vrai === b.cle); };
  const feuilleOuverte = () => { const e = document.getElementById("E"); return !!e && e.classList.contains("fe"); };
  { const e = document.getElementById("E"); let av = feuilleOuverte(); if (e) new MutationObserver(() => { const f = feuilleOuverte(); if (f === av) return; av = f; if (!f) planifie(); }).observe(e, { attributes: true, attributeFilter: ["class"] }); }
  document.addEventListener("scroll", () => { dernierGeste = performance.now(); planifie(); }, true);
  document.addEventListener("visibilitychange", planifie);

  /* ---------- mettre un look sur son site : celui d'avant part dans ses looks enregistrés ---------- */
  /* 25/12 (Marie : « on modifie le site de Noël, et au lieu de directement avoir son site, elle a ça », une carte vide) : l'image de son site gardée était celle d'avant,
     donc effacée, et la nouvelle mettait longtemps à se faire. Personnaliser envoie maintenant l'image avec « J'ai fini » (glisse-studio.js) : elle est là tout de suite ; la vraie est refaite derrière (cle vide). */
  let neuve = null; addEventListener("message", m => { if (m.origin !== SITEO || !m.data || m.data.loginail !== "enregistre") return; const h = m.data.rien ? "" : m.data.image; neuve = typeof h === "string" && h.length > 2000 && h.length < 3e6 ? { html: h, quand: Date.now() } : null; }, true);
  const poseNeuve = () => { if (!neuve || Date.now() - neuve.quand > 20000) return false; range(QUI() + "|sur", { cle: "", html: neuve.html, neuf: 1 }); return true; };
  const metSurSite = (s, meta, br) => {
    const d = br ? Object.assign(lit(), sansNous(br)) : lit();
    const avant = lit(), ancien = { id: nid(), t: avant.lookNom || "Mon look", base: avant.lookBase || "", pret: !!avant.lookPret, quand: ajd(), s: prend(avant) };
    d.looks = [ancien, ...(Array.isArray(avant.looks) ? avant.looks : []).filter(l => l.id !== meta.id)].slice(0, MAXL);
    pose(d, s); d.lookNom = meta.t; d.lookBase = meta.base || ""; d.lookPret = !!meta.pret;
    const fe = meta.pret && FETES.find(f => f.n === meta.t);
    if (fe) d.fetesNon = Object.assign({}, avant.fetesNon, { [fe.n]: new Date().getFullYear() });
    const q = QUI() + "|", iSur = images.get(q + "sur"), iNeuf = images.get(q + (meta.id ? "moi:" + meta.id : meta.pret ? "pret:" + meta.t : "?"));
    if (!ecrit(d)) return;
    /* 21/12 nuit : les images suivent tout de suite (celle de son look d'avant va dans ses looks gardés, celle du look posé devient « sur mon site ») ; elles sont refaites derrière */
    if (iSur) range(q + "moi:" + ancien.id, { cle: "", html: iSur.html, plat: iSur.plat, v: iSur.v }); if (br && poseNeuve()) {} else if (iNeuf) range(q + "sur", { cle: "", html: iNeuf.html, plat: iNeuf.plat, v: iNeuf.v }); else oublie(q + "sur");
    rafraichitMonSite(); mot(fe ? `Ton site est en mode ${fe.mode} ✓` : "Ton site est à jour ✓");
  };
  const rafraichitMonSite = () => { document.querySelectorAll('.vue[data-p="si"]').forEach(vu => { const y = vu.scrollTop; try { const h = VUES.si(); if (!gardeBloc(vu, h)) vu.innerHTML = h; } catch (e) {} vu.scrollTop = y; }); if (window.__fondHaut) __fondHaut(); redessine();
    if (document.querySelector('.vue.on[data-p="acc"]') && typeof rendu === "function") try { rendu(); } catch (e) {} };

  /* ---------- Modifier / + Nouveau look = Personnaliser (glisse.html), ouvert avec ce look déjà posé ---------- */
  let modif = null;   /* { k: "sur" | "moi" | "pret" | "nouveau", id, t, base, s } */
  window.__lookBrDepart = () => { genFin(); return modif && modif.s ? sansNous(pose(lit(), modif.s)) : null; };   /* 23/12 : Personnaliser et « Voir » lisent la même mémoire : la fabrique s'arrête d'abord */
  const personnaliser = (m, s) => { genFin(); if (enCharge()) libere(prep);   /* 23/12 */
    modif = Object.assign({}, m, { s: s || null, garde: lu() });
    const vu = document.querySelector('#E .vue[data-p="si"]') || document.querySelector(".vue.on"); if (!vu) { modif = null; return; }
    const b = document.createElement("button"); b.type = "button"; b.hidden = true; b.dataset.ms2 = "nouveau"; b.dataset.v = "perso"; vu.appendChild(b); b.click(); b.remove(); };
  /* « J'ai fini » de Personnaliser (monsite.js nous le passe d'abord) : true = c'est nous qui écrivons son site */
  /* le nom du look suit ce qu'elle a vraiment sur son site (premiere-ouverture.js, __lookNomme) */
  const nommeLook = fond => { if (window.__lookTable) window.__lookTable().then(() => { const d = lit(); if (window.__lookNomme(d, fond) && ecrit(d)) redessine(); }).catch(() => {}); };
  window.__lookFin = br => { const m = modif; modif = null; setTimeout(planifie, 1200); if (prep) propre({ p: prep }); const fond0 = m && m.garde ? (JSON.parse(m.garde) || {}).fond : lit().fond;
    /* sur une seule adresse (essais), Personnaliser écrit dans la même mémoire que l'appli : on repart de son site tel qu'il était */
    if (m && m.garde != null) try { if (localStorage.getItem("loginail-brouillon") !== m.garde) localStorage.setItem("loginail-brouillon", m.garde); } catch (e) {}
    /* Personnaliser ouvert d'ailleurs : son look a changé, ce n'est plus le look tout prêt d'origine */
    if (!m && br) { setTimeout(() => { poseNeuve(); const d = lit(); if (d.lookPret) { d.lookPret = false; ecrit(d); redessine(); } nommeLook(fond0); }, 0); return false; }
    if (!m || !br) return false;
    if (m.k === "sur") { const d = Object.assign(lit(), sansNous(br)); d.lookPret = false; if (!ecrit(d)) return true; poseNeuve(); nommeLook(fond0); setTimeout(() => { rafraichitMonSite(); mot("Ton site est à jour ✓"); }, 60); return true; }
    /* 25/12 : elle a pris un autre style pendant « Modifier » (Noël → un fond bleu) : le nom écrit sous son site est celui du look qu'elle a VRAIMENT (avant : « Noël » restait) */
    if (m.k === "moi" || m.k === "pret") { setTimeout(() => { const n = Object.assign({}, br, { lookNom: m.t || "", lookBase: m.base || "" }), T = window.__lookTable && window.__lookTable.T; try { if (T) window.__lookNomme(n, (m.s || {}).fond); } catch (e) {}
      metSurSite(prend(br), { id: m.id, t: n.lookNom || "", base: n.lookBase || "", pret: false }, br); if (!T) nommeLook((m.s || {}).fond); }, 60); return true; }
    if (m.k === "nouveau") { const d0 = lit(), n = (+d0.lookN || 1) + 1; d0.lookN = n; ecrit(d0); setTimeout(() => choixNouveau(br, "Mon look " + n), 380); return true; }
    return false; };
  const choixNouveau = (br, t) => { const base = lit().lookBase || "";
    const c = fenetre("cl-ch", `<b class="ti">Ton nouveau look est prêt</b><p>Tu le mets sur ton site maintenant, ou tu le gardes pour plus tard dans « Choisir mon look ».</p><button type="button" class="bt oui">Le mettre sur mon site</button><button type="button" class="bt non">Le garder pour plus tard</button>`, { label: "Ton nouveau look est prêt" });
    let fait = false;
    const garder = () => { if (fait) return; fait = true; const d = Object.assign(lit(), sansDesign(br));   /* ses textes et photos changés dans Personnaliser restent ; son look ne change pas */
      d.looks = [{ id: nid(), t, base, q: "Pas encore mis", s: prend(br) }, ...(Array.isArray(d.looks) ? d.looks : [])].slice(0, MAXL); if (!ecrit(d)) return; rafraichitMonSite(); mot("Gardé dans « Choisir mon look » ✓"); };
    c.f.querySelector(".oui").onclick = () => { fait = true; c.fermer(); metSurSite(prend(br), { t, base, pret: false }, br); };
    c.f.querySelector(".non").onclick = () => { c.fermer(); garder(); };
    c.voile.addEventListener("click", e => { if (e.target === c.voile) garder(); }); };

  /* ---------- 20/12 : la case s'enfonce seulement pour un vrai toucher ----------
     Comme les listes d'Apple dans ce qui défile : le doigt posé un court instant sans bouger = la case s'enfonce ; il glisse = rien ne s'allume
     (avant : chaque glissé de la rangée enfonçait et relâchait la case sous le doigt, et la coche de « Mon look » clignotait). Pendant que le doigt
     est posé, aucun petit site ne démarre (rien ne saccade sous le doigt). */
  let doigt = false, enf = null;
  ['pointerdown', 'wheel', 'touchmove'].forEach(t => document.addEventListener(t, () => { dernierGeste = performance.now(); }, { capture: true, passive: true }));
  const relache = () => { if (!enf) return; clearTimeout(enf.t); const c = enf.c; enf = null; c.classList.remove("appui"); };
  document.addEventListener("pointerdown", e => { const c = e.target.closest && e.target.closest(".cl-look .cl-t"); if (!c || e.button > 0) return;
    doigt = true; relache(); enf = { c, x: e.clientX, y: e.clientY, id: e.pointerId, t: setTimeout(() => { if (enf && enf.c === c) c.classList.add("appui"); }, 90) }; }, true);
  document.addEventListener("pointermove", e => { if (enf && e.pointerId === enf.id && Math.hypot(e.clientX - enf.x, e.clientY - enf.y) > 8) relache(); }, true);
  const leve = e => { doigt = false; if (!enf || e.pointerId !== enf.id) return planifie();
    /* un toucher très court : la case s'enfonce quand même, le temps d'une image */
    const c = enf.c; clearTimeout(enf.t); enf = null; if (e.type === "pointerup") { c.classList.add("appui"); setTimeout(() => c.classList.remove("appui"), 120); } else c.classList.remove("appui"); planifie(); };
  document.addEventListener("pointerup", leve, true); document.addEventListener("pointercancel", leve, true);
  document.addEventListener("scroll", e => { if (enf && e.target && e.target.contains && e.target.contains(enf.c)) relache(); }, true);

  /* ---------- 22/12 · D392 (Marie, devant la bande des stories d'Instagram : « au lieu d'appuyer sur Voir tous, elle les a tous », « même le petit
     côté où ça vibre », « un tout petit peu plus petit » ; puis « Oui, on la garde ») : LA BANDE ----------
     Maquette qui a fait foi : site/idees/bande-looks-2112/bande-looks.js. Tous les looks à la suite (72 × 141) ; celui du MILIEU grossit (90 × 176)
     et pousse ses voisins, il s'arrête toujours pile au milieu, son nom s'écrit seul dessous, en entier ; un cran (vibreCran, apple.js) à chaque look
     qui passe au milieu ; à l'ouverture (et au retour sur Mon site), « Mon look » est au milieu.
     Le doigt : c'est le défilement du téléphone lui-même (élan et arrêt d'Apple, « scroll-snap ») ; la taille de chaque case est recalculée à chaque
     image depuis sa distance au milieu. Un look touché sur le côté vient au milieu (ressort sans rebond, rattrapable). À la souris : on tire la bande.
     Pièges : Safari arrondit offsetLeft au point entier → les milieux sont COMPTÉS (une case tous les 80 points), pas mesurés ; on n'écrit que ce
     qui change ; quand c'est le programme qui bouge la bande, on redessine tout de suite (l'annonce du défilement arrive parfois tard). */
  const bande = (() => {
    const borne = (x, a, b) => Math.max(a, Math.min(b, x));
    const lent = matchMedia("(prefers-reduced-motion:reduce)");
    const cran = () => { try { if (window.vibreCran) window.vibreCran(); } catch (e) {} };
    /* les cases dans l'ordre où on les voit (accorde les range avec « order ») ; la case n est au milieu quand la bande a glissé de n × 80 points */
    const mesure = r => { const ts = [...r.children].filter(x => x.classList.contains("cl-t")), rang = new Map(ts.map((t, i) => [t, i]));
      ts.sort((a, b) => ((+a.style.order || 0) - (+b.style.order || 0)) || rang.get(a) - rang.get(b)); r._t = ts; };
    const place = i => i * B_PAS;
    /* à chaque image : u = distance au milieu, en cases. Celle du milieu grossit ; de 0 à 1 case d'écart elle rend sa place à la suivante
       (rien ne saute) ; chaque case se décale d'une demi-« place en plus » du côté où elle est ; le nom n'apparaît que tout près du milieu. */
    const ecrit = (x, v) => { if (x && x._bo !== v) { x._bo = v; x.style.opacity = v; } };
    const peint = r => { if (!r._t || !r.clientWidth) return;
      const pos = r.scrollLeft / B_PAS; let pres = -1, dmin = 1e9;
      for (let i = 0; i < r._t.length; i++) { const t = r._t[i], u = i - pos, a = Math.abs(u);
        const tr = a >= 1 ? `translate3d(${(B_PLUS / 2 * Math.sign(u)).toFixed(2)}px,0,0)` : `translate3d(${(B_PLUS / 2 * u).toFixed(2)}px,0,0) scale(${(1 + (B_GROS - 1) * (1 - a)).toFixed(4)})`;
        if (t._bt !== tr) { t._bt = tr; t.style.transform = tr; }
        const c = Math.max(0, 1 - 2.4 * a).toFixed(3);
        ecrit(t.querySelector(":scope>.nm"), c); ecrit(t.querySelector(":scope>.q"), c);
        if (a < dmin) { dmin = a; pres = i; } }
      if (pres !== r._i) { if (r._i != null && performance.now() > (r._muet || 0)) cran(); r._i = pres; }
      r._el = r._t[pres]; };
    /* aller se poser sur un look : un ressort sans rebond (amorti critique, réponse 0,38 s), qui repart de l'élan du geste ; on le rattrape à tout moment */
    const arrete = r => { if (r._anim) { cancelAnimationFrame(r._anim); r._anim = 0; r._muet = 0; } r.classList.remove("cl-libre"); };
    const ressort = (r, cible, v0) => { arrete(r);
      cible = borne(cible, 0, r.scrollWidth - r.clientWidth);
      if (lent.matches) { r.scrollLeft = cible; peint(r); return; }   /* « réduire les animations » : il se pose, sans ressort */
      r.classList.add("cl-libre");
      /* calculé d'après l'heure (la formule exacte du ressort), pas image par image : si le téléphone saute des images (une fenêtre qui
         s'ouvre en même temps), le look arrive quand même à l'heure, sans ralentir */
      const w = 2 * Math.PI / .38, A = r.scrollLeft - cible, B = (v0 || 0) + w * A, t0 = performance.now();
      const pas = t => { const s = Math.max(0, (t - t0) / 1000), e = Math.exp(-w * s), x = cible + (A + B * s) * e, v = (B - w * (A + B * s)) * e;
        if (Math.abs(x - cible) < .4 && Math.abs(v) < 12) { r.scrollLeft = cible; peint(r); r._anim = 0; r.classList.remove("cl-libre"); return; }
        r.scrollLeft = x; peint(r); r._anim = requestAnimationFrame(pas); };
      r._anim = requestAnimationFrame(pas); };
    const va = (r, i, v0) => ressort(r, place(i), v0);
    /* où l'élan l'emmène (la courbe du défilement d'Apple, un peu plus courte pour une souris) */
    const projette = v => (v / 1000) * .996 / (1 - .996);
    /* la souris (ordinateur, pour les essais) : on tire la bande ; lâchée, elle garde l'élan puis se pose. Le doigt, lui, garde le défilement du téléphone. */
    let avale = false;   /* le relâché d'un tiré : le toucher qui suit (s'il arrive) est avalé, même s'il arrive en retard ; remis à zéro au prochain appui */
    const souris = r => { let g = null;
      r.addEventListener("pointerdown", e => { arrete(r); avale = false; if (e.pointerType !== "mouse" || e.button) return; g = { id: e.pointerId, x0: e.clientX, s0: r.scrollLeft, pris: false, pts: [] }; });
      r.addEventListener("pointermove", e => { if (!g || e.pointerId !== g.id) return;
        if (!g.pris) { if (Math.abs(e.clientX - g.x0) < 6) return; g.pris = true; g.x0 = e.clientX; g.s0 = r.scrollLeft; r.classList.add("cl-libre", "cl-tire"); try { r.setPointerCapture(g.id); } catch (_) {} }
        r.scrollLeft = g.s0 - (e.clientX - g.x0); peint(r);
        const t = performance.now(); g.pts.push([e.clientX, t]); while (g.pts.length > 2 && t - g.pts[0][1] > 90) g.pts.shift(); });
      const fin = e => { if (!g || e.pointerId !== g.id) return; const o = g; g = null; if (!o.pris) return; r.classList.remove("cl-tire");
        const p = o.pts, der = p[p.length - 1]; let v = 0;
        if (p.length > 1 && performance.now() - der[1] < 80) { const dt = (der[1] - p[0][1]) / 1000; if (dt > .012) v = -(der[0] - p[0][0]) / dt; }
        const vise = borne(r.scrollLeft + projette(v), 0, r.scrollWidth - r.clientWidth);
        va(r, borne(Math.round(vise / B_PAS), 0, r._t.length - 1), v);
        avale = true; };   /* le relâché d'un tiré n'est pas un toucher : aucun look ne s'ouvre */
      r.addEventListener("pointerup", fin); r.addEventListener("pointercancel", fin); };
    let dem = 0;
    const demande = () => { if (!dem) dem = requestAnimationFrame(tour); };
    const prepare = r => { r._bande = 1;
      /* pendant qu'un redessin est demandé (des looks viennent d'arriver ou de partir), la liste des cases n'est plus juste : on attend lui */
      r.addEventListener("scroll", () => { if (!dem || !r._t || r._t.length === r.children.length) peint(r); }, { passive: true });
      ["touchstart", "wheel"].forEach(t => r.addEventListener(t, () => arrete(r), { passive: true }));
      try { new ResizeObserver(demande).observe(r); } catch (e) {}
      souris(r); };
    function tour() { dem = 0;
      document.querySelectorAll('#E .vue[data-p="si"] .cl-look .cl-rang').forEach(r => { if (!r._bande) prepare(r);
        const w = r.clientWidth, w0 = r._w || 0; r._w = w; if (!w) return;
        const el = r._el, avant = r._t; mesure(r); if (!r._t.length) return;
        /* la liste des cases a-t-elle changé ? (une image posée dans une case, ce n'est PAS un look en plus) */
        const change = !avant || avant.length !== r._t.length || avant.some((t, k) => t !== r._t[k]);
        if (!w0) {   /* la 1re fois, et à chaque retour sur Mon site : « Mon look » au milieu, sans cran */
          arrete(r); const i = r._t.findIndex(t => t.dataset.cl === "sur"); r._muet = performance.now() + 500; r._i = null; if (i >= 0) r.scrollLeft = place(i); }
        else if (change && el && !r._anim) {   /* un look ajouté ou enlevé avant celui du milieu : celui du milieu reste au milieu, sans cran */
          const i = r._t.indexOf(el);
          if (i >= 0) { r._i = i; if (Math.abs(r.scrollLeft - place(i)) > B_PAS / 2) r.scrollLeft = place(i); }
          else r._muet = performance.now() + 300; }
        peint(r); }); }
    /* un look touché sur le côté : sa fenêtre s'ouvre comme avant ET il vient se poser au milieu (sans cran pendant qu'il arrive) */
    const touche = t => { const r = t.parentNode; if (!r || !r._bande || !r._t) return; const i = r._t.indexOf(t); if (i >= 0 && i !== r._i) { r._muet = performance.now() + 700; va(r, i); } };
    addEventListener("resize", demande);
    return { demande, touche, avale: () => { const a = avale; avale = false; return a; } };
  })();

  /* ---------- 24/12 (Marie : « quand je descends la flèche, le mot saute […] mes réservations, il s'arrête, puis après il redescend ») ----------
     Avant : la rangée s'ouvrait, tout s'arrêtait, puis l'écran glissait dans un 2e mouvement pour la sortir de sous la barre du bas.
     Maintenant UN seul mouvement : la hauteur de la rangée et le défilement avancent ensemble, à chaque image. Retoucher la flèche en route repart d'où on en est. */
  const courbe = x => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (.96 * m * (1 - m) * (1 - m) + m * m * m < x) a = m; else b = m; }   /* cubic-bezier(.32,.72,0,1), la même que la flèche */
    const m = (a + b) / 2; return 2.16 * m * (1 - m) * (1 - m) + 3 * m * m * (1 - m) + m * m * m; };
  let stopPli = null, pliFini = 0, pliDebut = 0, descendu = null;   /* pliFini : 25/12, l'heure où la rangée a fini de bouger */   /* descendu : de combien la page est descendue toute seule en ouvrant */
  const deroule = (dep, pl) => { if (stopPli) stopPli();
    const haut = x => x.getBoundingClientRect().height, z0 = dep.getBoundingClientRect().width / (dep.offsetWidth || 1), z = z0 && Math.abs(z0 - 1) > .01 ? z0 : 1;   /* z : le téléphone est dessiné plus petit sur l'ordinateur */
    const sc = dep.closest(".vue"), h0 = haut(pl) / z, plein = haut(pl.querySelector(".cl-rang")) / z, h1 = deplie ? plein : 0;
    const nav = document.querySelector("#E nav, nav"), bas = nav ? nav.getBoundingClientRect().top : innerHeight;
    const s0 = sc ? sc.scrollTop : 0, manque = deplie && sc ? Math.max(0, pl.getBoundingClientRect().top + plein * z - (bas - 12)) / z : 0;
    /* 25/12 (vidéo de Marie) : refermée, la page restait décalée de 12 points. Si elle n'a pas fait défiler elle-même, on la remet où elle était ; seulement pour un petit décalage (40 au plus) : au-delà, le titre partirait loin de son doigt */
    const retour = !deplie && sc && descendu && descendu.sc === sc && Math.abs(s0 - descendu.fin) < 2 && s0 - descendu.de <= 40 ? descendu.de - s0 : 0;
    const bouge = manque || retour; descendu = null;
    pl.classList.toggle("on", deplie);   /* après les mesures : « on » donne tout de suite la hauteur finie */
    let raf = 0, t0 = 0, doigt = false; const lache = () => { doigt = true; };   /* elle fait défiler elle-même : on ne touche plus au défilement */
    const pose = p => { pl.style.gridTemplateRows = (h0 + (h1 - h0) * p) + "px"; if (bouge && !doigt) sc.scrollTop = s0 + bouge * p; };
    const fin = () => { cancelAnimationFrame(raf); if (sc) ["touchstart", "wheel"].forEach(n => sc.removeEventListener(n, lache)); stopPli = null; };
    stopPli = fin; if (sc) ["touchstart", "wheel"].forEach(n => sc.addEventListener(n, lache, { passive: true }));
    const arrive = () => { pliFini = performance.now(); pose(1); pl.style.gridTemplateRows = ""; if (manque && !doigt) descendu = { sc, de: s0, fin: sc.scrollTop }; fin(); };
    /* 25/12 : l'iPhone met parfois 0,1 s à dessiner les photos des looks ; la rangée sautait alors d'un coup à moitié ouverte. Elle n'avance jamais de plus de 25 ms par image (0,2 s rattrapée au plus) */
    let der = 0, reste = 200;
    const pas = t => { if (!t0) t0 = der = t; const perdu = Math.min(reste, Math.max(0, t - der - 25)); reste -= perdu; t0 += perdu; der = t; const p = Math.min(1, (t - t0) / 400);
      if (p < 1) { pose(courbe(p)); raf = requestAnimationFrame(pas); } else arrive(); };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) arrive(); else { pose(0); raf = requestAnimationFrame(pas); } };

  /* ---------- les touchers ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-cl]"); if (!t || !t.closest(".cl-look,.cl-voile,.cl-fe,.cl-enl")) return;
    const k = t.dataset.cl; e.preventDefault(); e.stopPropagation();
    if (t.classList.contains("cl-t") && t.closest(".cl-rang")) { if (bande.avale()) return; bande.touche(t); }   /* D392 : il vient au milieu */
    if (k === "dep") {
      /* 25/12 : elle retouche parce qu'elle ne voit encore rien → ces appuis-là ne comptent pas (e.timeStamp = quand son doigt a touché, même si le téléphone était occupé). Avant, le 2e refermait, le 3e rouvrait… */
      if (stopPli ? performance.now() - pliDebut < 3000 : e.timeStamp < pliFini) return;
      pliDebut = performance.now(); if (gen && gen.b) genFin();   /* rien ne se fabrique pendant qu'elle ouvre ; ça reprend après */
      deplie = !deplie; if (!deplie) rend(); setTimeout(planifie, 450); t.setAttribute("aria-expanded", deplie); const pl = t.nextElementSibling;
      if (pl) deroule(t, pl);
      return; }
    if (k === "enligne") { const b = document.querySelector('#E .vue[data-p="si"] .po-fete button'); if (b) b.click(); else { const p = document.createElement("i"); p.setAttribute("data-pro-ouvre", ""); (t.parentNode || E).appendChild(p); p.click(); p.remove(); } return; }   /* à côté du bouton, pas dedans : dedans, le toucher revenait ici sans fin (22/12) */
    if (k === "nouveau") return personnaliser({ k: "nouveau" }, null);
    if (k === "sur") return apercu({ k: "sur" });
    if (k === "moi") return apercu({ k: "moi", id: t.dataset.id });
    if (k === "pret") return apercu({ k: "pret", n: t.dataset.n });
    if (k === "fete") { const c = t.closest(".cl-fe"); return apercu({ k: "pret", n: c.dataset.fete }); }
    if (k === "fete-non") { const c = t.closest(".cl-fe"), d = lit(); d.fetesNon = Object.assign({}, d.fetesNon, { [c.dataset.fete]: new Date().getFullYear() }); ecrit(d);
      c.style.transition = "opacity .25s"; c.style.opacity = 0; setTimeout(() => c.remove(), 260); return; }
  }, true);

  /* l'écran Mon site déjà dessiné avant nous : on le redessine une fois */
  setTimeout(() => { try { if (document.querySelector('#E .vue[data-p="si"] .psi-gros')) rafraichitMonSite(); } catch (e) {} }, 0);
  /* arrete (24/12) : elle a pris son look, la page cachée qui fabrique les images rend sa mémoire tout de suite (site-a-toi.js) */
  window.__choisirLook = { nu: sansDesign, remet, arrete: () => { clearTimeout(miniT); genFin(); }, /* le look qu'elle vient de prendre devient l'image de son site tout de suite (la vraie est refaite derrière) ; rien = on l'oublie */ surSite: (k, sansCh) => { const q = QUI() + "|", x = k && images.get(q + k); if (poseNeuve()) return; if (!x) return oublie(q + "sur"); if (k !== "sur") range(q + "sur", { cle: "", html: sansCh ? x.html.replace("</head>", "<style>.lgn-sticker{display:none!important}</style></head>") : x.html, plat: sansCh ? "" : x.plat, v: x.v }); }, image: k => { const x = images.get(QUI() + "|" + k); return x ? x.html : ""; }, apercu: o => apercu(o), planifie: () => planifie(), presse, perime, etat, prets, feteIci, liste, deplie: () => deplie, images: () => [...images.keys()], besoins: () => { besoinsVu = null; calcule(); return besoins.map(x => x.k); }, fabrique: () => !!(gen && gen.b), prep: () => prep && { montre: prep.montre, vivant: prep.vivant, change: prep.change, rate: prep.rate } };   /* pour les essais */
})();
