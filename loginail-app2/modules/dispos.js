/* ===== 16/11 (Marie, décision D23) : « Partager mes dispos » =====
   En bas de l'Accueil, un bouton fabrique la story Instagram de la semaine (version « Carnet », maquettes/dispos-story.html) :
   le fond, l'écriture du nom et 2 charms de SON site, puis une ligne par jour ouvert avec ses places LIBRES.
   L'image (1080 × 1920) est dessinée dans le téléphone : aucun serveur, 0 €.
   Jamais un prénom ni une prestation de cliente : on ne lit que le début et la fin des rendez-vous.
   Ce fichier est chargé APRÈS vernis.js (il ajoute le bouton sous l'accueil déjà dessiné). */
(function () {
  const W = 1080, H = 1920, K = 3;                        /* la maquette est dessinée en 360 × 640 : tout × 3 */
  /* 07/12 (Marie : « loginail.fr est écrit trop petit, ça ne fait pas assez de pub ») : la marque en grand, dans l'écriture Loginail (General Sans 700,
     LOGINAIL en majuscules, D202), plus foncée ; même place qu'avant, sur les 3 images (semaine, mois, une heure) */
  /* 07/12 suite (Marie : « loginail.fr aussi, la même écriture que L M M et les chiffres, mais plus fin et moins gros ») : Jost 400, espacé */
  /* 07/12 : le haut de TOUTES les images, comme « MES DISPOS / SEMI-PERMANENT MAINS / DU 14 AU 19 DÉCEMBRE · CRÉNEAUX DE 45 MIN » (Marie : « c'est joli, la même partout ») :
     petit (Jost 300 espacé), grand (Jost 500 espacé, couleur du site), info (Jost 400 espacé). Rend le y d'après. */
  const ENTETE = (cx, y, k, CW, PADX, t, a, petit, grand, info) => {
    const ls = "letterSpacing" in cx; cx.textAlign = "center"; cx.textBaseline = "alphabetic"; y += 8 * K * k;
    if (petit) { const zM = 12.5 * K * k; cx.font = `300 ${zM}px Jost, sans-serif`; if (ls) cx.letterSpacing = `${.32 * zM}px`; cx.fillStyle = t; cx.globalAlpha = .8;
      cx.fillText(petit.toUpperCase(), W / 2 + (ls ? .16 * zM : 0), y + 26 * K * k); cx.globalAlpha = 1; if (ls) cx.letterSpacing = "0px"; }
    y += 36 * K * k;
    const G = String(grand || "").toUpperCase(); let fs = 21 * K * k; const f2 = z => { cx.font = `500 ${z}px Jost, sans-serif`; if (ls) cx.letterSpacing = `${.2 * z}px`; };
    f2(fs); while (fs > 10 * K * k && cx.measureText(G).width > CW - 2 * PADX) { fs -= .5 * K; f2(fs); }
    cx.fillStyle = a; cx.fillText(G, W / 2 + (ls ? .1 * fs : 0), y + 29 * K * k); if (ls) cx.letterSpacing = "0px"; cx.fillStyle = t;
    y += (40 + 8) * K * k;
    if (info) { const T = info.toUpperCase(); let fq = 12 * K * k; cx.globalAlpha = .65;
      const larg = () => { cx.font = `400 ${fq}px Jost, sans-serif`; if (ls) cx.letterSpacing = `${.08 * fq}px`; return cx.measureText(T).width; };
      while (fq > 7 * K && larg() > CW - 2 * PADX) fq -= .5 * K; cx.fillText(T, W / 2, y + 11 * K * k); if (ls) cx.letterSpacing = "0px"; cx.globalAlpha = 1; }
    return y + 28 * K * k; };
  const ENTETE_H = 8 + 36 + 48 + 28;   /* sa hauteur (× K × k) */
  const TITRE_T = 26;   /* 07/12 (Marie : « Mes dispos de janvier et Nouvelle dispo n'ont pas la même typographie ») : UNE taille pour les 3 titres (× K, jamais × k) */
  const MARQUE = (cx, x, y, z) => { z *= .8; cx.save(); cx.globalAlpha = .8; cx.font = `400 ${z}px Jost, sans-serif`; const ls = "letterSpacing" in cx;
    if (ls) cx.letterSpacing = `${.14 * z}px`; cx.fillText("LOGINAIL.FR", x + (ls ? .07 * z : 0), y); cx.restore(); };
  const SIGNATURE = ["mon planning s'est fait tout seul · ", "loginail.fr"];
  const PAS = 30, MAX = 6;                                 /* les horaires du site de réservation tombent toutes les 30 min ; plus de 6 → « + N autres » */
  const lit = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const ecrit = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5);
  const hTxt = m => String(Math.floor(m / 60)).padStart(2, "0") + "H" + String(m % 60).padStart(2, "0");   /* 09H00, 14H30 (21/11 nuit, Marie : H majuscule, toujours 2 chiffres de chaque côté : tout fait la même largeur) */
  /* 21/11 nuit (Marie) : « elles réservent par Insta ou en ligne ? » → le bas de l'image change ; et l'écriture des heures (A Jost, B Cormorant, C Italiana) */
  const RESA = () => lit("loginail-dispos-resa", "ligne") === "insta" ? "insta" : "ligne";
  const POLICE_H = () => "500 {f}px Jost, sans-serif";   /* 21/11 nuit : Jost choisie par Marie (« plus doux » que Fredoka) */
  const hMois = hTxt;
  /* 21/11 nuit (Marie : « le 09 n'est pas aligné au 11 ») : dans Jost le 1 est plus étroit que le 0 → chaque CHIFFRE prend la même largeur
     (celle du plus large), comme sur un réveil : 09H, 11H, 13H tombent pile les uns sous les autres */
  const largeurFixe = (cx, txt) => { const d = Math.max(...[..."0123456789"].map(c => cx.measureText(c).width)); return { d, w: [...txt].reduce((s2, c) => s2 + (/\d/.test(c) ? d : cx.measureText(c).width), 0) }; };
  const ecritFixe = (cx, txt, x, y, al) => { const { d, w } = largeurFixe(cx, txt), a0 = cx.textAlign; let xx = al === "center" ? x - w / 2 : al === "right" ? x - w : x;
    [...txt].forEach(c => { if (/\d/.test(c)) { cx.textAlign = "center"; cx.fillText(c, xx + d / 2, y); xx += d; } else { cx.textAlign = "left"; cx.fillText(c, xx, y); xx += cx.measureText(c).width; } }); cx.textAlign = a0; };
  const TXT_INSTA = "réserve en DM ♡";
  /* 11/12 (Marie : « si j'ai pas activé la résa en ligne on met pas "réserve ici" mais "réserve en message", et sinon "réserve sur loginail.fr/ et le nom du salon" ») :
     la pastille sous la carte dit où réserver. 11/12 (Marie : « lien en bio insta ? ») : résa ouverte = « réserve : lien en bio » (une adresse écrite ne se touche pas dans une story). Résa en ligne = site en ligne avec son adresse ET réservation pas coupée (resa-coupee.js). */
  const resaOuverte = () => !!(lien() && !((donnees().resaCoupee || {}).on));
  const txtResa = () => RESA() === "insta" ? TXT_INSTA : resaOuverte() ? "réserve : lien en bio" : "réserve en message";
  /* une adresse longue : l'écriture rapetisse pour que la pastille reste dans l'image */
  const fontResa = (cx, K, max) => { let f = 11 * K; cx.font = `400 ${f}px Jost, sans-serif`; while (cx.measureText(txtResa()).width + 24 * K > max && f > 7 * K) { f -= .5 * K; cx.font = `400 ${f}px Jost, sans-serif`; } return txtResa(); };
  const JC = ["Lun.", "Mar.", "Mer.", "Jeu.", "Ven.", "Sam.", "Dim."];

  /* ---------- 1 · les places libres (horaires d'ouverture − rendez-vous) ---------- */
  /* 29/11 (Marie : « Partager mes dispos ne change pas quand je change le fond ») : ce qu'elle vient de choisir (le brouillon du téléphone)
     passe avant la copie déjà partie en ligne, comme site() plus bas. Avant, l'image gardée en mémoire restait l'ancienne
     tant que l'envoi n'était pas fini (et pour toujours s'il ratait). */
  const donnees = () => Object.assign({}, S.site && S.site.donnees, brouillon());
  const horaires = () => horairesPro(donnees().horaires || []);   /* 23/12 : 8 h → 20 h quand l'agenda ne suit pas ses horaires (app2.js) */
  /* la prestation la plus courte (au moins 30 min : c'est le pas du site de réservation) */
  /* 21/11 soir : la durée HABITUELLE (médiane), plus la plus courte — sinon « 9h, 9h30, 10h… » pour une seule cliente */
  /* 13/12 (Marie : « uniquement des prestations, pas des options ») : une option (nail art, chrome…) ne fait jamais une dispo seule */
  const sansOptions = () => prestasDispo().map((p, i) => [p, i]).filter(([p]) => !(window.LOGI_PRESTA && LOGI_PRESTA.estPlus && LOGI_PRESTA.estPlus(p)));
  const dureeMin = () => { const l = sansOptions().map(([p]) => +p.duree).filter(x => x > 0).sort((a, b) => a - b);
    return Math.max(PAS, l.length ? l[Math.floor(l.length / 2)] : 60); };
  /* 26/11 (Marie : « vendredi 27 écrit 8h 9h 10h 11h […] une fille va prendre 8h et je vais avoir deux créneaux de trou ») :
     la story se fait POUR UNE PRESTATION (pose américaine 1h30, semi 1h…) : les heures sont calculées pour SA durée, collées les unes
     aux autres, et la durée est écrite sous chaque heure. Celles qu'elle fait le plus d'abord ; même choix gardé que le rond « Mes dispos ». */
  const CLE_P = "loginail-dispos-presta";
  function prestas() {
    const N = {}, depuis = Date.now() - 120 * 864e5;
    (S.tous || []).forEach(r => { if (r.cliente_id && r.titre && r.statut !== "annule" && +new Date(r.debut) > depuis) N[r.titre] = (N[r.titre] || 0) + 1; });
    return sansOptions().map(([p, i]) => ({ i, nom: String(p.nom), duree: Math.max(PAS, +p.duree || 60), vraie: +p.duree || 60, n: N[p.nom] || 0 })).sort((a, b) => b.n - a.n || a.i - b.i);
  }
  const laPresta = () => { const P = prestas(), g = lit(CLE_P, ""); return P.find(p => p.nom === g) || P[0] || null; };
  const dureeTxt = m => m >= 60 ? Math.floor(m / 60) + "h" + (m % 60 ? String(m % 60).padStart(2, "0") : "") : m + " min";
  /* 27/11 (Marie : « 10h-midi pris, pose américaine 1h30 : ça met 8h au lieu de 8h30 ») : les heures se collent aux rendez-vous.
     Copie exacte de colle() dans mes-dispos.js : si l'une change, changer l'autre. */
  function colle(ouv, fin, dur, murs, rdv) {
    const B = murs.map(z => [z[0], z[1], 0]).concat(rdv.map(z => [z[0], z[1], 1])).filter(z => z[1] > ouv && z[0] < fin).sort((x, y) => x[0] - y[0]);
    const pas = Math.ceil(dur / PAS) * PAS, out = [];
    const range = (a, b, g, d) => {
      const s0 = ouv + Math.ceil((a - ouv) / PAS) * PAS, sN = ouv + Math.floor((b - dur - ouv) / PAS) * PAS;
      if (sN < s0) return;
      const n = Math.floor((sN - s0) / pas) + 1;
      for (let k = 0; k < n; k++) out.push(d && !g ? sN - (n - 1 - k) * pas : s0 + k * pas);
    };
    /* 29/11 (Marie : « 8h-14h d'affilée, Léana à 16h45, pose américaine : tu me proposes 14h, la logique c'est 15h ») :
       après 4 h ou plus de clientes d'affilée (moins de 30 min entre deux = d'affilée), si une cliente arrive ensuite,
       les heures se collent à CELLE D'APRÈS (15h → 16h45) : la pro souffle après sa grosse matinée. Sinon, rien ne change. */
    const LONGUE = 240;
    let cur = ouv, g = 0, deb = ouv;
    B.forEach(z => {
      if (z[0] > cur) range(cur, z[0], g && !(z[2] && cur - deb >= LONGUE), z[2]);
      if (z[1] > cur) { if (!(g && z[2] && z[0] - cur < PAS)) deb = z[0]; cur = z[1]; g = z[2]; }
      else if (z[1] === cur && z[2]) { if (!g) deb = z[0]; g = 1; }
    });
    if (fin > cur) range(cur, fin, g, 0);
    return out;
  }
  /* une période (une semaine ou un mois) : pour chaque jour, ouvert ou fermé, et ses places libres */
  async function periode(de, a, dur0) {
    /* on ne demande que l'heure de début, de fin, l'état et s'il y a une cliente (pour reconnaître les congés) : jamais le nom ni la prestation */
    const { data, error } = await sb.from("rendez_vous").select("debut,fin,statut,cliente_id,titre").lt("debut", a.toISOString()).gt("fin", de.toISOString());
    if (error) throw error;
    /* 20/12 : le verrou « 🔒 Complet » (maximum de clientes, sql/40) ferme seulement le site ; l'image montre ses vraies heures libres (même règle que mes-dispos.js) */
    const pris = (data || []).filter(r => r.statut !== "annule" && !(!r.cliente_id && /^🔒 Complet/.test(r.titre || "")));
    const H = horaires(), dur = dur0 || dureeMin(), now = new Date(), jours = [];
    for (let d = new Date(de); d < a; d = plusJours(d, 1)) {
      const i = (d.getDay() + 6) % 7, h = window.__horDispo ? window.__horDispo(d, H) : H[i], auj = memeJour(d, now);   /* 24/12 : ou un jour de repos qu'elle a ouvert dans Partager mes dispos */
      if (!h || !h.d || !h.f) { jours.push({ d, i, ferme: true, libres: [] }); continue; }
      /* 15/12 (Marie : « même si c'est fermé sur mon site, je veux quand même partager mes dispos ») : un mois fermé dans Mon site › Mes mois ouverts
         ne ferme QUE la réservation en ligne ; ici on montre ses vraies heures libres (avant : photo vide, plus d'heures du tout). */
      const debut = mn(h.d), finJ = mn(h.f); let pd = h.pd ? mn(h.pd) : null, pf = h.pf ? mn(h.pf) : null;
      const passe = d < now && !auj;                                       /* jours passés : plus rien à réserver */
      const deja = auj ? now.getHours() * 60 + now.getMinutes() + 60 : -1;   /* comme le site : pas dans l'heure qui vient */
      const occ = pris.map(r => { const m = [(new Date(r.debut) - d) / 60000, (new Date(r.fin) - d) / 60000]; return (!r.cliente_id && m[0] < 1440 && m[1] > 0 ? blocPro(h, m, r.titre) : m).concat(!r.cliente_id); });   /* en minutes depuis minuit de ce jour (marche aussi pour les congés de plusieurs jours) */
      /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */
      if (window.PS && (PS.regle(h) || PS.jourP(d))) { const hs = h.site || h, p = PS.place(hs, d, occ, PS.score1h(hs, occ, d)); pd = p ? p[0] : null; pf = p ? p[1] : null; }   /* 15/12 nuit : aussi la pause d'un jour (durée choisie, ou « pas de pause ») */
      /* congés : un moment bloqué (sans cliente) couvre toute la journée → comme fermé */
      if (occ.some(z => z[2] && z[0] <= debut && z[1] >= finJ)) { jours.push({ d, i, ferme: true, conges: true, libres: [] }); continue; }
      /* deux places proposées ne se chevauchent jamais (sinon 9h, 9h30, 10h… pour une seule cliente)
         et (27/11) elles se collent aux rendez-vous pris : même calcul que colle() dans mes-dispos.js */
      const murs = [];
      if (pd != null && pf != null) murs.push([pd, pf]);
      if (deja > debut) murs.push([debut, deja]);
      const libres = passe ? [] : colle(debut, finJ, dur, murs, occ.map(z => [z[0], z[1]]));
      jours.push({ d, i, passe, libres });
    }
    return jours;
  }
  /* une semaine : seulement les jours ouverts, à partir d'aujourd'hui */
  async function semaine(n, p) {
    const lun = plusJours(lundiDe(new Date()), 7 * n);
    return { lun, p, jours: (await periode(lun, plusJours(lun, 7), p && p.duree)).filter(j => !j.ferme && !j.passe) };
  }
  /* le mois suivant : tous les jours (le calendrier montre aussi les jours fermés, très effacés) */
  /* 27/11 (Marie : « partager mes dispos du mois, ou celles du mois prochain ») : un mois au choix (0 = ce mois-ci), pour la prestation choisie ;
     les jours déjà passés sont pâles, comme les jours fermés */
  async function mois(n, p) {
    const t = new Date(), de = new Date(t.getFullYear(), t.getMonth() + (n || 0), 1), a = new Date(t.getFullYear(), t.getMonth() + (n || 0) + 1, 1);
    return { mois: de.getMonth(), an: de.getFullYear(), p, jours: await periode(de, a, p && p.duree) };
  }

  /* ---------- 2 · le site de la pro : fond, écriture du nom, couleur, charms ---------- */
  const COUL = { noir: "#1E1C1B", choco: "#4A3226", marine: "#24344F", taupe: "#5E5149", greige: "#5F574F", beige: "#6B5A43", peche: "#7A5444", sauge: "#4F5A45", sable: "#80633F", nude: "#8A6656", lin: "#6E6253", rose: "#9A5D6B", bleup: "#4F6F93", lilas: "#7B62A8", jaune: "#6A4E1C", menthe: "#3D7A66", abricot: "#B05E3A", ciel: "#2F7BA0", rosep: "#B4587A", poudre: "#9C6B66", framboise: "#A8325A", lavande: "#6A50B0", pechep: "#B8673E", corail: "#C0503A", cerise: "#A01C2E", bordeaux: "#6E1A2C", rougefonce: "#6A1016", rouille: "#8E3B1E", moutarde: "#8A6512", fuchsia: "#B3125F", kaki: "#5E5E3A", sapin: "#2F5A45", anthracite: "#3A3D42", cobalt: "#2F4FC0", bleunuit: "#1F2E5C", prune: "#5E2E54", terracotta: "#A24E2E", caramel: "#8E5A26", vanille: "#8A7230", olive: "#5C5E2A", emeraude: "#1A6648", turquoise: "#237A78", perle: "#55565E", verttendre: "#6B8560", vertdeau: "#4F8574", glycine: "#7A5A8C", lilaspoudre: "#8A6A86", nacre: "#9A6E70", cremedoree: "#8A6B3E", miel: "#8E6420", feuillage: "#6A6E45", mousse: "#5E7454" };
  /* les écritures du nom (les mêmes que loginail-site/options-site.js) : [famille, taille] */
  const POL = { elegante: ["Italiana", 1], manuscrite: ["'Great Vibes'", 1.15], ronde: ["'Bagel Fat One'", .8], retro: ["'Abril Fatface'", .82], calligraphie: ["'Pinyon Script'", 1.05], parisienne: ["Parisienne", 1.05], chic: ["'Playfair Display'", .88], luxe: ["Cinzel", .78], surf: ["Pacifico", .85], seventies: ["Shrikhand", .82], bulle: ["'Rubik Bubbles'", .85], bonbon: ["'Cherry Bomb One'", .85], y2k: ["Monoton", .72], gothique: ["UnifrakturMaguntia", .95], feutre: ["'Permanent Marker'", .85], moderne: ["Jost", .9] };
  const base = () => { const s = document.querySelector('script[src*="fonds-100.js"]'); return s ? s.src.replace(/[^/]*(\?.*)?$/, "") : window.__F100_BASE || new URL("loginail-site/", location.href).href; };
  /* 04/12 (T-52) : les fonds de loginail.fr lus dans une boîte fermée (fix-donnees-memoire.js), plus exécutés dans l'appli */
  const chargeFonds = () => new Promise(res => { if (window.F100) return res(); addEventListener("f100", () => res(), { once: true });
    if (window.__chargeF100) __chargeF100().then(() => res()); else res();
    setTimeout(res, 6000); });
  let polOk = null;
  const chargePolices = () => polOk || (polOk = Promise.all([new Promise(res => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "loginail-site/polices-sites.css";
    l.onload = l.onerror = () => res(); document.head.appendChild(l);
    const st = document.createElement("style"); st.textContent = ["BagelFatOne-400-latin|Bagel Fat One", "PermanentMarker-400-latin|Permanent Marker"].map(x => { const [f, n] = x.split("|"); return `@font-face{font-family:'${n}';font-display:swap;src:url(loginail-site/polices/${f}.woff2) format('woff2')}`; }).join("");
    document.head.appendChild(st); setTimeout(res, 3000); }), polSite()]));
  /* 27/11 (Marie : « l'écriture de mon site ne change pas dans mes dispos ») : la story ne connaissait que les 16 écritures ci-dessus,
     le site en a une centaine (Pin-up, Féminine… dans les 10 de Personnaliser, D127) : les autres retombaient sur « Manuscrite ».
     On lit donc la liste et les polices du site EN LIGNE (loginail.fr les autorise, gratuit) : une écriture ajoutée au site marche ici aussi.
     Sans réseau : la liste ci-dessus. */
  let PL = null, plOk = null;
  const polSite = () => plOk || (plOk = fetch("https://loginail.fr/loginail-site/options-site.js").then(r => r.ok ? r.text() : Promise.reject(r.status)).then(t => {
      const o = {}; t.replace(/\["([a-z0-9]+)","[^"]*","([^"]+)",\s*([\d.]+),\s*"([^"]*)"\]/g, (m, c, f, k, src) => { o[c] = [f, +k, src]; });
      if (!Object.keys(o).length) throw new Error("liste vide");
      const sur = "https://loginail.fr/loginail-site/", st = document.createElement("style");
      st.textContent = Object.values(o).filter(x => x[2].indexOf("loc:") === 0).map(x => `@font-face{font-family:${x[0]};font-display:swap;src:url(${sur}polices/${x[2].slice(4)}.woff2) format('woff2')}`).join("");
      document.head.appendChild(st);
      return new Promise(res => { const l = document.createElement("link"); l.rel = "stylesheet"; l.href = sur + "polices-sites.css"; l.onload = l.onerror = () => res(); document.head.appendChild(l); setTimeout(res, 3000); }).then(() => { PL = o; });
    }).catch(e => { console.warn("écritures du site", e); plOk = null; }));
  /* les fonds récents ne sont pas tous dans la copie rangée avec l'appli : on lit alors ceux du site (loginail.fr les autorise, gratuit) */
  const SITE = "https://loginail.fr/loginail-site/";
  let FD = null, FDok = null;
  /* 04/12 (T-52) : avant, ce fichier était exécuté ici avec « new Function » ; maintenant les fonds viennent de la boîte fermée (données seulement) */
  const fondsDuSite = () => FD || (FD = (window.__chargeF100 ? __chargeF100() : Promise.resolve(false)).then(ok => { if (!ok || !window.FONDS100) { FD = null; return null; } return (FDok = window.FONDS100); }));
  const leFond = nom => { if (!nom) return null;
    if (window.F100 && F100.idx[nom] != null) { const i = F100.idx[nom]; return { html: F100.tuile(i), base: base(), sombre: !!FONDS100.f[i][2] }; }
    const x = FDok && FDok.f.find(y => y[0] === nom); return x ? { html: x[1], base: SITE, sombre: !!x[2] } : null; };
  /* 27/11 : ce qu'elle vient de choisir dans Personnaliser (le brouillon) passe avant la copie lue au démarrage */
  const site = () => { const b = Object.assign({}, S.site && S.site.donnees, brouillon()), fd = leFond(b.fond);
    const sombre = b.mode === "nuit" || !!(fd && fd.sombre);
    const pol = (PL && PL[b.police] && PL[b.police].slice(0, 2)) || POL[b.police] || POL.manuscrite, acc = COUL[b.nomc] || COUL[b.couleur] || getComputedStyle(document.documentElement).getPropertyValue("--v-acc").trim() || "#B5475E";
    const charms = [...new Set((b.stickers || []).map(c => c && c.n).filter(n => n && n !== "__etoile"))].slice(0, 2);
    return { nom: b.nom || S.profil.nom_salon || "Mon salon", fond: fd, sombre, pol, acc, charms }; };

  /* ---------- 3 · dessiner le fond de son site dans l'image (les fonds sont des couleurs, dégradés, motifs ou photos) ---------- */
  const img0 = src => new Promise((ok, ko) => { const i = new Image(); if (/^https?:/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  /* 05/12 : les photos de fonds et les charms (loginail.fr) gardées en mémoire : une photo de fond (jusqu'à 500 Ko) n'est plus retéléchargée
     à chaque image (semaine, mois, voisines) ; 8 au plus */
  const IMGS = new Map();
  const img = src => { if (!/^https?:/.test(src)) return img0(src); if (IMGS.has(src)) return IMGS.get(src);
    const p = img0(src); IMGS.set(src, p); p.catch(() => IMGS.delete(src)); if (IMGS.size > 8) IMGS.delete(IMGS.keys().next().value); return p; };
  const coupe = (s, sep) => { const r = []; let n = 0, cur = ""; for (const c of s) { if (c === "(") n++; if (c === ")") n--; if (c === sep && !n) { r.push(cur.trim()); cur = ""; } else cur += c; } if (cur.trim()) r.push(cur.trim()); return r; };
  /* les arrêts de couleur d'un dégradé : [couleur, position (0-1 ou px)] ; 05/12 : « 0 » sans unité aussi (rayures et vichy : « rgba(…) 0 14px »), avant la couleur entière était refusée */
  const arrets = (l, long) => { const out = [];
    l.forEach(a => { const m = a.match(/^(.*?)((?:\s+(?:-?[\d.]+(?:%|px)|0))*)$/); const c = m[1].trim(), ps = m[2].trim().split(/\s+/).filter(Boolean).map(p => p.endsWith("%") ? parseFloat(p) / 100 : parseFloat(p) * K / long);
      if (!ps.length) out.push([c, null]); ps.forEach(p => out.push([c, p])); });
    if (out.length && out[0][1] == null) out[0][1] = 0; if (out.length && out[out.length - 1][1] == null) out[out.length - 1][1] = 1;
    for (let i = 1; i < out.length; i++) if (out[i][1] == null) { let j = i; while (out[j][1] == null) j++; const a = out[i - 1][1], b = out[j][1]; for (let k = i; k < j; k++) out[k][1] = a + (b - a) * (k - i + 1) / (j - i + 1); }
    for (let i = 1; i < out.length; i++) out[i][1] = Math.max(out[i][1], out[i - 1][1]);
    return out; };
  const ajoute = (g, l, rep) => { const fin = l[l.length - 1][1]; if (!rep || fin <= 0) { l.forEach(([c, p]) => g.addColorStop(Math.min(1, Math.max(0, p)), c)); return; }
    for (let o = 0; o < 1; o += fin) l.forEach(([c, p]) => { const q = o + p; if (q <= 1) g.addColorStop(q, c); }); };
  function degrade(cx, txt, w, h) {
    const rep = txt.startsWith("repeating-"), rad = /radial/.test(txt), inn = txt.slice(txt.indexOf("(") + 1, txt.lastIndexOf(")")), parts = coupe(inn, ",");
    if (!rad) { let ang = 180; if (/^-?[\d.]+deg$/.test(parts[0])) ang = parseFloat(parts.shift()); else if (/^to /.test(parts[0])) ang = { "to top": 0, "to right": 90, "to bottom": 180, "to left": 270 }[parts.shift()] ?? 180;
      const a = ang * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), L = Math.abs(w * dx) + Math.abs(h * dy);
      const g = cx.createLinearGradient(w / 2 - dx * L / 2, h / 2 - dy * L / 2, w / 2 + dx * L / 2, h / 2 + dy * L / 2);
      ajoute(g, arrets(parts, L), rep); cx.fillStyle = g; cx.fillRect(0, 0, w, h); return; }
    let forme = "ellipse", px = .5, py = .5, taille = null;
    if (/(^|\s)(circle|ellipse|at)\b/.test(parts[0]) || /px/.test(parts[0]) && !/[#(]/.test(parts[0])) { const t = parts.shift(); if (/circle/.test(t)) forme = "circle";
      const at = t.split(" at ")[1]; if (at) { const v = at.trim().split(/\s+/); const val = (s, tot) => s.endsWith("%") ? parseFloat(s) / 100 : s.endsWith("px") ? parseFloat(s) * K / tot : { left: 0, top: 0, center: .5, right: 1, bottom: 1 }[s] ?? .5; px = val(v[0], w); py = val(v[1] || "center", h); }
      const sz = t.split(" at ")[0].match(/[\d.]+px/g); if (sz) taille = sz.map(x => parseFloat(x) * K); }
    const cxp = px * w, cyp = py * h, sx = Math.max(cxp, w - cxp), sy = Math.max(cyp, h - cyp);
    let rx, ry; if (taille) { rx = taille[0]; ry = taille[1] || taille[0]; } else if (forme === "circle") rx = ry = Math.hypot(sx, sy); else { rx = sx * Math.SQRT2; ry = sy * Math.SQRT2; }
    cx.save(); cx.translate(cxp, cyp); cx.scale(1, ry / rx); const g = cx.createRadialGradient(0, 0, 0, 0, 0, rx); ajoute(g, arrets(parts, rx), rep);
    cx.fillStyle = g; cx.fillRect(-cxp, -cyp * rx / ry, w, h * rx / ry); cx.restore(); }
  async function image(cx, url, taille, pos, w, h, b0) {
    let src = url.replace(/^url\((['"]?)(.*)\1\)$/, "$2"), vecto = src.startsWith("data:image/svg");
    if (!vecto && !/^(https?:|data:|blob:)/.test(src)) src = (b0 || base()) + src;
    if (vecto) { /* un motif dessiné : on le refait à la bonne taille pour qu'il reste net */
      let s = decodeURIComponent(src.slice(src.indexOf(",") + 1)); const tete = s.match(/<svg[^>]*>/)[0], lw = tete.match(/\swidth="([\d.]+)/), lh = tete.match(/\sheight="([\d.]+)/), vb = tete.match(/viewBox="[\d.\s-]*?\s([\d.]+)\s([\d.]+)"/);
      let tw, th; const iw = lw ? +lw[1] : vb ? +vb[1] : 100, ih = lh ? +lh[1] : vb ? +vb[2] : 100;
      if (taille === "cover" || (!lw && !lh)) { tw = w; th = h; } else { const m = (taille || "auto").match(/^([\d.]+)px/); tw = m ? +m[1] * K : iw * K; th = tw * ih / iw; }
      let t2 = tete.replace(/\s(width|height)="[^"]*"/g, ""); if (!vb) t2 = t2.replace("<svg", `<svg viewBox="0 0 ${iw} ${ih}"`); t2 = t2.replace("<svg", `<svg width="${Math.round(tw)}" height="${Math.round(th)}"`);
      s = s.replace(tete, t2); const im = await img("data:image/svg+xml;charset=utf-8," + encodeURIComponent(s));
      if (tw >= w && th >= h) { cx.drawImage(im, (w - tw) / 2, (h - th) / 2, tw, th); return; }
      const t = document.createElement("canvas"); t.width = Math.max(1, Math.round(tw)); t.height = Math.max(1, Math.round(th)); t.getContext("2d").drawImage(im, 0, 0, t.width, t.height);
      const p = cx.createPattern(t, "repeat"), ox = pos === "center" ? ((w - t.width) / 2) % t.width : 0, oy = pos === "center" ? ((h - t.height) / 2) % t.height : 0;
      cx.save(); cx.translate(ox, oy); cx.fillStyle = p; cx.fillRect(-ox, -oy, w, h); cx.restore(); return; }
    const im = await img(src);
    if (taille === "cover" || !taille || taille === "auto") { const k = taille === "cover" || !taille ? Math.max(w / im.naturalWidth, h / im.naturalHeight) : 1.5;
      if (taille === "cover" || !taille) { cx.drawImage(im, (w - im.naturalWidth * k) / 2, (h - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k); return; }
      const t = document.createElement("canvas"); t.width = im.naturalWidth * k; t.height = im.naturalHeight * k; t.getContext("2d").drawImage(im, 0, 0, t.width, t.height); cx.fillStyle = cx.createPattern(t, "repeat"); cx.fillRect(0, 0, w, h); return; }
    const m = taille.match(/^([\d.]+)px/), tw = m ? +m[1] * K : im.naturalWidth, th = tw * im.naturalHeight / im.naturalWidth, t = document.createElement("canvas"); t.width = tw; t.height = th; t.getContext("2d").drawImage(im, 0, 0, tw, th);
    cx.fillStyle = cx.createPattern(t, "repeat"); cx.fillRect(0, 0, w, h); }
  async function fond(cx, s) {
    const teinte = getComputedStyle(document.documentElement), h1 = teinte.getPropertyValue("--v-h1").trim() || "#F2D7D6", h2 = teinte.getPropertyValue("--v-h2").trim() || "#F7ECEA";
    const doux = () => { const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, h1); g.addColorStop(1, h2); cx.fillStyle = g; cx.fillRect(0, 0, W, H); };
    doux(); if (!s.fond) return;
    const html = s.fond.html, st = ((html.match(/class="tuile[^"]*"\s+style="([^"]*)"/) || [])[1] || "").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    const P = {}; coupe(st, ";").forEach(d => { const k = d.indexOf(":"); if (k > 0) P[d.slice(0, k).trim()] = d.slice(k + 1).trim(); });
    if (P.background && !P["background-image"]) { if (/^(#|rgb)/.test(P.background)) P["background-color"] = P.background; else P["background-image"] = P.background; }
    if (P["background-color"]) { cx.fillStyle = P["background-color"]; cx.fillRect(0, 0, W, H); }
    const couches = P["background-image"] && P["background-image"] !== "none" ? coupe(P["background-image"], ",").reverse() : [];
    const tailles = coupe(P["background-size"] || "auto", ",").reverse(), pos = (P["background-position"] || "").trim();
    for (let n = 0; n < couches.length; n++) { const c = couches[n], t = tailles[n] || tailles[0];
      try { if (/gradient\(/.test(c)) degrade(cx, c, W, H); else if (/^url\(/.test(c)) await image(cx, c, t, pos, W, H, s.fond.base); } catch (e) { console.warn("fond", e); } }
    await objets(cx, s); }
  /* 05/12 (Marie : « le fond de Partager mes dispos ne suit pas le fond de mon site ») : les 77 fonds « qui bougent » (cerises qui tombent,
     paillettes, nœuds qui flottent, aura…) sont faits de petits objets posés sur le fond ; l'image n'en gardait que la couleur unie.
     Maintenant : on pose le fond en vrai (caché, à la taille du téléphone 360 × 640), on fige les objets là où ils sont à cet instant,
     et on les photographie par-dessus le fond déjà dessiné. Si le téléphone refuse la photo, l'image reste comme avant (fond sans objets). */
  const AVEC_OBJETS = h => /<(i|span|div|b|em|svg|img|p)\b/i.test(h.replace(/^\s*<div class="tuile[^>]*>/, ""));
  const FIGE = ["top", "left", "right", "bottom", "width", "height", "margin-top", "margin-left", "transform", "translate", "rotate", "scale", "opacity", "filter", "background-position", "background-size", "color"];
  let policesFond = null;
  /* les écritures des fonds à mots (MY NAILS ARE BETTER…) : une photo de fond ne voit pas les polices de l'appli, on les glisse dedans
     (seulement pour un fond qui a des mots) */
  const polFond = css => policesFond || (policesFond = Promise.all((css.match(/@font-face\s*\{[^}]*\}/g) || []).map(async r => {
      const u = (r.match(/url\((['"]?)([^'")]+)\1\)/) || [])[2]; if (!u || /^data:/.test(u)) return r;
      try { const b = await (await fetch(/^https?:/.test(u) ? u : base() + u)).blob(); const d = await new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(b); });
        return r.replace(u, d); } catch (e) { return ""; } })).then(l => l.join("")));
  async function objets(cx, s) {
    const html = s.fond && s.fond.html; if (!html || !AVEC_OBJETS(html)) return;
    const css = String((window.FONDS100 && FONDS100.css) || (FDok && FDok.css) || ""); if (!css) return;
    const w = W / K, h = H / K, boite = document.createElement("div");
    boite.className = "f100"; boite.setAttribute("aria-hidden", "true");
    boite.style.cssText = `position:fixed;left:${-3 * w}px;top:0;width:${w}px;height:${h}px;overflow:hidden;pointer-events:none`;
    boite.innerHTML = html; const t = boite.firstElementChild; if (!t) return;
    t.style.setProperty("width", "100%", "important"); t.style.setProperty("height", "100%", "important"); t.style.setProperty("border-radius", "0", "important");
    (document.body || document.documentElement).appendChild(boite);
    try {
      await new Promise(ok => { requestAnimationFrame(() => requestAnimationFrame(ok)); setTimeout(ok, 120); });   /* écran caché : pas d’image suivante, on n’attend pas */
      /* chaque objet garde la place, la taille et l'angle qu'il a à cet instant (lu d'abord pour tous, puis écrit) */
      const els = [t, ...t.querySelectorAll("*")], vus = els.map(e => { const c = getComputedStyle(e); return FIGE.map(p => [p, c.getPropertyValue(p)]); });
      els.forEach((e, i) => { vus[i].forEach(([p, v]) => { if (v) e.style.setProperty(p, v, "important"); });
        e.style.setProperty("animation", "none", "important"); e.style.setProperty("transition", "none", "important"); });
      /* le fond lui-même est déjà dessiné : ici, seulement les objets */
      t.style.setProperty("background", "none", "important"); t.style.setProperty("box-shadow", "none", "important");
      const st = document.createElement("style"); st.textContent = (t.textContent.trim() ? await polFond(css) : "") + css.replace(/@font-face\s*\{[^}]*\}/g, "") + "*{animation:none!important;transition:none!important}";
      const page = document.createElement("div"); page.className = "f100"; page.style.cssText = `position:relative;width:${w}px;height:${h}px;overflow:hidden;transform:scale(${K});transform-origin:0 0`;   /* × 3 ici : Safari n'agrandit pas un « foreignObject » par le viewBox */
      page.appendChild(st); page.appendChild(t);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><foreignObject x="0" y="0" width="${W}" height="${H}">${new XMLSerializer().serializeToString(page)}</foreignObject></svg>`;
      const im = await img("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
      const tmp = document.createElement("canvas"); tmp.width = W; tmp.height = H; const tx = tmp.getContext("2d"); tx.drawImage(im, 0, 0, W, H);
      tx.getImageData(0, 0, 1, 1);   /* lève une erreur si le téléphone a « sali » la photo (l'image ne pourrait plus partir) : on garde alors le fond seul */
      cx.drawImage(tmp, 0, 0);
    } catch (e) { console.warn("objets du fond", e); }
    finally { boite.remove(); } }

  /* 24/12 (D502) : le même fond pour « Ta story » (ta-story.js). pret() = son site ; pret("Damier rose et chrome") = le fond d'un look, pour l'exemple. */
  window.__storyFond = { fond, copie: () => copie(), pret: async nom => { await Promise.all([chargeFonds(), chargePolices()]); const n = nom || Object.assign({}, S.site && S.site.donnees, brouillon()).fond;
    if (n && !(window.F100 && F100.idx[n] != null)) await fondsDuSite().catch(() => {}); return nom ? { fond: leFond(nom) } : site(); } };

  /* ---------- 4 · la story « Carnet » ---------- */
  /* 27/11 (Marie : « quand c'est complet, j'aime pas la manière dont c'est écrit ») : avant, « complet » en italique pâle, perdu dans la case.
     28/11 : Marie choisit A (contre un tampon de travers) : une étiquette pleine, couleur du site, « COMPLET » en capitales espacées.
     x = centre (al « c ») ou bord gauche (al « g ») ; z = échelle ; a = couleur du site ; fg = texte sur l'étiquette ; max = largeur de la case */
  const complet = (cx, x, y, z, a, fg, al, max) => { cx.save(); cx.textAlign = "center"; cx.textBaseline = "middle"; const ls = "letterSpacing" in cx, mot = "COMPLET";
    const larg = q => { cx.font = `500 ${10.5 * q}px Jost, sans-serif`; if (ls) cx.letterSpacing = `${1.4 * q}px`; return cx.measureText(mot).width + 20 * q; };
    if (max) while (z > .5 && larg(z) > max) z *= .94;   /* une case étroite (le mois) : l'étiquette rétrécit pour tenir dedans */
    const w = larg(z), h = 24 * z, x0 = al === "g" ? x : x - w / 2;
    cx.fillStyle = a; rond(cx, x0, y - h / 2, w, h, h / 2); cx.fill(); cx.fillStyle = fg; cx.fillText(mot, x0 + w / 2 + (ls ? .7 * z : 0), y + 1);
    if (ls) cx.letterSpacing = "0px"; cx.restore(); };
  const rond = (cx, x, y, w, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); };
  const pilule = (cx, txt, cxm, y, gras, t0 = 12, fondA = .58) => { const q = t0 / 12; cx.font = `400 ${t0 * K}px Jost, sans-serif`; let w = 0; txt.forEach((t, i) => { cx.font = `${i === txt.length - 1 && gras ? 500 : 400} ${t0 * K}px Jost, sans-serif`; w += cx.measureText(t).width; });
    const pw = w + 26 * K * q, ph = 27 * K * q, x = cxm - pw / 2; cx.fillStyle = `rgba(30,20,22,${fondA})`; rond(cx, x, y, pw, ph, ph / 2); cx.fill();
    cx.fillStyle = "#fff"; cx.textBaseline = "middle"; let xx = x + 13 * K * q; txt.forEach((t, i) => { cx.font = `${i === txt.length - 1 && gras ? 500 : 400} ${t0 * K}px Jost, sans-serif`; cx.textAlign = "left"; cx.fillText(t, xx, y + ph / 2 + 1); xx += cx.measureText(t).width; }); };
  /* 19/11 (Marie : « mon planning s'est fait tout seul » trop gros, « un peu abusé ») : signature plus petite, plus douce, plus bas
     (toujours au-dessus de la barre « Envoyer un message » d'Instagram, qui couvre le bas de la story).
     Choix de Marie (version 1) : la phrase entière, en petite pilule transparente. */
  const signature = cx => pilule(cx, SIGNATURE, W / 2, 1600, true, 9, .32);
  const melange = (a, b, t) => { const p = c => { c = c.replace("#", ""); if (c.length === 3) c = c.replace(/./g, "$&$&"); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
    try { const x = p(a), y = p(b); return "rgb(" + x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(",") + ")"; } catch (e) { return a; } };
  /* ---------- 4 bis · la story du MOIS : même carte Carnet, un calendrier lundi → dimanche ---------- */
  const charmSur = async (cx, n, x, y, w, r) => { try { const im = await img(base() + "charms/" + n + ".png").catch(() => img(SITE + "charms/" + n + ".webp")).catch(() => img(SITE + "charms/" + n + ".png")), h = w * im.naturalHeight / im.naturalWidth; cx.save(); cx.translate(x + w / 2, y + h / 2); cx.rotate(r * Math.PI / 180);
      cx.shadowColor = "rgba(0,0,0,.25)"; cx.shadowBlur = 8 * K; cx.shadowOffsetY = 6 * K; cx.drawImage(im, -w / 2, -h / 2, w, h); cx.restore(); return true; } catch (e) { return false; } };
  const etoileSur = (cx, x, y, sz) => { cx.save(); cx.font = `${sz}px 'Cormorant Garamond', serif`; cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 12; /* 30/11 : jamais d'étoile ✦ */ cx.restore(); };
  async function dessineMois(cx, c, s, per, col) {
    /* 21/11 nuit (Marie : « 2 heures ça suffit pas », « on agrandit le calendrier ») : carte plus large et plus haute, jusqu'à 5 heures par jour */
    const { t, a, carte, pil, fgC } = col, CB_MAX = 1457; let TOP = 220; const X = 14 * K, CW = W - 2 * X, PX = 10 * K;
    const nomM = MOIS[per.mois], dec = (new Date(per.an, per.mois, 1).getDay() + 6) % 7, rangs = Math.ceil((dec + per.jours.length) / 7);
    const total = per.jours.reduce((n, j) => n + j.libres.length, 0);
    const astuce = !total ? "tout est déjà pris ce mois-ci ♡" : per.mois === 11 ? "les fêtes partent vite ♡" : "réserve vite ta place ♡";
    const police = fs => `400 ${fs}px ${s.pol[0]}, 'Great Vibes', cursive`;
    const nom = k => { const max = CW - 2 * PX; let fs = 32 * K * k * s.pol[1]; cx.font = police(fs); while (cx.measureText(s.nom).width > max && fs > 22 * K * k * s.pol[1]) { fs -= 2; cx.font = police(fs); }
      if (cx.measureText(s.nom).width <= max) return { l: [s.nom], fs };
      const m = s.nom.split(" "); let best = [s.nom], e = 1e9; for (let i = 1; i < m.length; i++) { const x = [m.slice(0, i).join(" "), m.slice(i).join(" ")], d = Math.max(...x.map(y => cx.measureText(y).width)); if (d < e) { e = d; best = x; } }
      while (Math.max(...best.map(y => cx.measureText(y).width)) > max && fs > 14 * K * k) { fs -= 2; cx.font = police(fs); } return { l: best, fs }; };
    const chDe = n => 19 + n * 13 + 6;   /* 21/11 nuit (Marie : « ça fait pâté ») : plus d'air entre les heures */   /* hauteur d'une case (sans × K) pour n lignes d'heures */
    const haut = (k, n) => { const N = nom(k); return { N, CH: 18 * K * k + N.l.length * N.fs * 1.05 + ENTETE_H * K + 14 * K * k + rangs * (chDe(n) + 4) * K * k + (12 + 13 + 8 + 18 + 14) * K * k }; };
    let LIG = 4; while (LIG > 4 && TOP + haut(1, LIG).CH > CB_MAX) LIG--;
    let k = 1, L = haut(1, LIG); for (let n = 0; n < 12 && TOP + L.CH > CB_MAX && k > .6; n++) { k = Math.max(.6, k * (CB_MAX - TOP) / L.CH - .005); L = haut(k, LIG); }
    /* 29/11 (Marie, version B) : comme la semaine, la carte va de 235 à 1585 px (elle grandit jusqu'à × 1,35) ; « réserve ici » tout en bas (1640) */
    TOP = 235; for (let n = 0; n < 14; n++) { const kk = Math.min(1.35, Math.max(.6, k * (1585 - TOP) / L.CH)); if (Math.abs(kk - k) < .003) break; k = kk; L = haut(k, LIG); }
    const CH = L.CH, CB = TOP + CH;
    cx.save(); cx.shadowColor = "rgba(30,20,22,.28)"; cx.shadowBlur = 40; cx.shadowOffsetY = 18; cx.fillStyle = carte; rond(cx, X, TOP, CW, CH, 26 * K); cx.fill(); cx.restore();
    cx.textAlign = "center"; cx.textBaseline = "alphabetic"; let y = TOP + 18 * K * k; cx.font = police(L.N.fs); cx.fillStyle = a;
    L.N.l.forEach(l => { y += L.N.fs * 1.05; cx.fillText(l, W / 2, y - L.N.fs * .18); });
    /* 07/12 : le même haut que la semaine (ENTETE) : MES DISPOS / JANVIER / [prestation ·] CRÉNEAUX DE 45 MIN */
    y = ENTETE(cx, y, 1, CW, PX, t, a, "MES DISPOS", nomM, [per.p ? per.p.nom : "", "créneaux de " + dureeTxt(per.p ? per.p.vraie : dureeMin())].filter(Boolean).join(" · "));
    /* le calendrier */
    const gx = 3 * K * k, cw = (CW - 2 * PX - 6 * gx) / 7, ch = chDe(LIG) * K * k, xc = i => X + PX + i * (cw + gx);
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = t; cx.globalAlpha = .55; cx.font = `500 ${10.5 * K * k}px Jost, sans-serif`;
    ["L", "M", "M", "J", "V", "S", "D"].forEach((l, i) => cx.fillText(l, xc(i) + cw / 2, y + 6 * K * k)); cx.globalAlpha = 1; y += 14 * K * k;
    const MAXH = () => Math.max(largeurFixe(cx, "10H00").w, ...per.jours.flatMap(j => j.libres.slice(0, 4).map(m => largeurFixe(cx, hMois(m)).w)));
    per.jours.forEach((j, n) => { const p = dec + n, cl = p % 7, rg = Math.floor(p / 7), x = xc(cl), yy = y + rg * (ch + 4 * K * k), mx = x + cw / 2, nb = j.libres.length;
      if (j.ferme || j.passe) { cx.globalAlpha = .18; cx.fillStyle = t; cx.font = `400 ${15 * K * k}px Jost, sans-serif`; cx.fillText(String(j.d.getDate()), mx, yy + 11 * K * k); cx.globalAlpha = 1; return; }
      if (!nb) { cx.globalAlpha = .4; cx.fillStyle = t; cx.font = `400 ${15 * K * k}px Jost, sans-serif`; cx.fillText(String(j.d.getDate()), mx, yy + 11 * K * k); cx.globalAlpha = 1;
        complet(cx, mx, yy + 32 * K * k, K * k, a, fgC, "c", cw - 8 * K * k); return; }
      cx.fillStyle = pil; rond(cx, x, yy, cw, ch, 12 * K * k); cx.fill();
      cx.fillStyle = t; cx.font = `500 ${15 * K * k}px Jost, sans-serif`; cx.fillText(String(j.d.getDate()), mx, yy + 11 * K * k);
      /* 21/11 soir (Marie : « afficher le nombre de places, c'est débile ») : les HEURES libres, comme les grands plannings : 10h, 14h30 +2 */
      /* 21/11 nuit (Marie : « j'aime quand c'est carré ») : 6 heures au plus, en 2 colonnes ; chaque heure calée à droite de sa colonne,
         les H tombent pile l'un sous l'autre ; même largeur de colonne pour tout le mois */
      const hs = j.libres.map(hMois).slice(0, LIG), mg = 4.5 * K * k, ecart = 4 * K * k, pol = f => POLICE_H().replace("{f}", f);
      cx.fillStyle = a; let fh = 10 * K * k; cx.font = pol(fh); let wc = MAXH(); while (fh > 6 * K * k && wc > cw - 2 * mg) { fh -= .5 * K; cx.font = pol(fh); wc = MAXH(); }
      /* 21/11 nuit : avec « 09H00 », une seule colonne (2 côte à côte devenaient minuscules), 4 heures au plus */
      const x1 = x + (cw - wc) / 2;
      hs.forEach((h, i) => ecritFixe(cx, h, x1, yy + (25.5 + i * 13) * K * k, "left")); cx.textAlign = "center"; });
    y += rangs * (ch + 4 * K * k) - 4 * K * k + 12 * K * k;
    /* la légende et la petite phrase */
    cx.fillStyle = t; cx.globalAlpha = .7; cx.font = `400 ${11 * K * k}px Jost, sans-serif`; cx.fillText(per.p ? `en couleur = les heures libres pour ${dureeTxt(per.p.vraie)}` : "en couleur = les heures encore libres", W / 2, y + 7 * K * k); cx.globalAlpha = 1; y += (13 + 8) * K * k;
    /* 21/11 nuit (Marie) : plus de « les fêtes partent vite » : à la place, juste « loginail.fr » (et plus de signature en bas) */
    MARQUE(cx, W / 2, y + 14 * K * k, 17 * K * k);
    /* les 2 charms (en haut, de chaque côté) ; sans charm, des étoiles ✦ */
    const c1 = s.charms[0] && await charmSur(cx, s.charms[0], 10 * K, TOP - 32 * K, 62 * K, -14), c2 = s.charms[1] && await charmSur(cx, s.charms[1], W - 10 * K - 52 * K, TOP - 22 * K, 52 * K, 12);
    if (!c1) { etoileSur(cx, X + 4 * K, TOP - 4 * K, 30 * K); etoileSur(cx, X + 22 * K, TOP - 22 * K, 14 * K); } if (!c2) { etoileSur(cx, W - X - 4 * K, TOP - 2 * K, 24 * K); etoileSur(cx, W - X - 22 * K, TOP - 20 * K, 12 * K); }
    /* « réserve ici : » en petit à gauche, sous la carte : elle pose son lien (le sticker d'Instagram) juste à côté */
    /* (Marie) la pilule en BLANC comme la carte, écriture de la carte */
    { const ici = fontResa(cx, K, W - 2 * X - 8 * K), tw = cx.measureText(ici).width, pw = tw + 24 * K, ph = 25 * K, px = X + 4 * K, py = 1640;
      cx.save(); cx.shadowColor = "rgba(30,20,22,.22)"; cx.shadowBlur = 24; cx.shadowOffsetY = 8; cx.fillStyle = carte; rond(cx, px, py, pw, ph, ph / 2); cx.fill(); cx.restore();
      cx.fillStyle = t; cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillText(ici, px + 12 * K, py + ph / 2 + 1); }
    return c; }

  /* ---------- 18/12 (Marie : « j'ai partagé des dispos, il y a marqué "mar 29" et après il y a les dispos, ça fait pas joli ; pas joli non plus
     quand je partage la semaine ; pour le mois, les écritures sont trop petites, il faut trouver une alternative ») : les dispos en LISTE ----------
     · un seul jour : la date en entier et en grand (« Mardi 29 décembre »), les heures en grosses pastilles dessous, au centre ;
     · plusieurs jours (3 jours, semaine, heures choisies) : une ligne par jour, le jour à gauche (« Mardi » / « 29 décembre »), ses heures à droite ;
     · le mois : seulement les jours qui ont encore des places, en lignes comme la semaine ; quand tout ne tient pas sans écrire petit,
       le mois part en 2 images (ou plus) qui se suivent dans la story (« 1/2 », « 2/2 »).
     Règle : sur l'image de 1080 px, jamais une écriture de moins de 34 px (heures, jours) ; si ça ne tient pas, une image de plus.
     Essai du mois : localStorage["essai-dispos-mois"] = "a" (cases sur 3 colonnes, par défaut : moins d'images) ou "b" (une ligne par jour, comme la semaine). */
  const JLG = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
  /* 18/12 (Marie : « B, une ligne par jour ») : le mois = une ligne par jour, comme la semaine (le dessin « a » en cases n'est plus utilisé) */
  const MOIS_ESSAI = () => "b";
  const MIN_PX = 34;
  const leJour = d => `${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
  /* o = { jours: [{ d, i, libres }], petit, grand, info, mode: "jour" | "lignes" | "cases", vide } → une image (canvas) */
  async function pageListe(s, col, o) {
    const c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d");
    await fond(cx, s);
    const { t, a, carte, pil, trait, fgC } = col, X = 11 * K, CW = W - 2 * X, PADX = 18 * K, TOP = 235, BAS = 1585;
    const police = fs => `400 ${fs}px ${s.pol[0]}, 'Great Vibes', cursive`;
    const nomL = k => { const max = CW - 2 * PADX; let fs = 32 * K * k * s.pol[1]; cx.font = police(fs);
      while (cx.measureText(s.nom).width > max && fs > 20 * K * k * s.pol[1]) { fs -= 2; cx.font = police(fs); }
      if (cx.measureText(s.nom).width <= max) return { l: [s.nom], fs };
      const m = s.nom.split(" "); let best = [s.nom], e = 1e9; for (let i = 1; i < m.length; i++) { const x = [m.slice(0, i).join(" "), m.slice(i).join(" ")], dd = Math.max(...x.map(y => cx.measureText(y).width)); if (dd < e) { e = dd; best = x; } }
      while (Math.max(...best.map(y => cx.measureText(y).width)) > max && fs > 14 * K * k) { fs -= 2; cx.font = police(fs); } return { l: best, fs }; };
    const fH = z => POLICE_H().replace("{f}", z), wH = z => { cx.font = fH(z); return Math.max(largeurFixe(cx, "10H00").w, ...o.jours.flatMap(j => j.libres.map(m => largeurFixe(cx, hTxt(m)).w))); };
    const J = o.jours, LH = 1.18; if (o.vide) o.mode = "lignes";
    /* les mesures pour une taille k (1 = la taille de départ) */
    const mise = k => {
      const N = nomL(Math.min(1, k)), tete = 22 * K * k + N.l.length * N.fs * 1.05 + ENTETE_H * K * k, pied = 44 * K * k;
      const R = { N, tete, pied, k };
      if (o.vide) R.corps = 110 * k;
      else if (o.mode === "jour") {
        const j = J[0], fD = 64 * k, fh = 58 * k, w = wH(fh) + 2 * 30 * k, ph = fh * 1.8, g = 24 * k, n = Math.min(3, Math.max(1, j.libres.length)), lignes = Math.ceil(j.libres.length / n) || 1;
        Object.assign(R, { fD, fh, w, ph, g, n, corps: fD * LH + 44 * k + lignes * ph + (lignes - 1) * g });
      } else if (o.mode === "lignes") {
        const fJ = 42 * k, fh = 42 * k, w = wH(fh) + 2 * 22 * k, ph = fh * 1.72, g = 14 * k, pad = 20 * k;
        cx.font = `500 ${fJ}px Jost, sans-serif`; const lw = Math.max(...J.map(j => cx.measureText(JLG[j.i]).width)); cx.font = `400 ${fJ}px Jost, sans-serif`;
        const LW = Math.max(lw, ...J.map(j => cx.measureText(leJour(j.d)).width)) + 30 * k, zone = CW - 2 * PADX - LW, n = Math.max(1, Math.floor((zone + g) / (w + g)));
        const hs = J.map(j => { const l = Math.max(1, Math.ceil(j.libres.length / n)); return Math.max(2 * fJ * LH, l * ph + (l - 1) * g) + 2 * pad; });
        Object.assign(R, { fJ, fh, w, ph, g, pad, LW, n, hs, corps: hs.reduce((x, y) => x + y, 0) });
      } else {   /* « cases » : 3 colonnes de cases (comme un calendrier, mais seulement les jours qui ont des places) ; dans chaque case, le jour puis ses heures */
        const C3 = 3, fJ = 38 * k, fh = 38 * k, gc = 8 * K * k, cw = (CW - 2 * PADX - (C3 - 1) * gc) / C3, ec = 22 * k; cx.font = fH(fh); const wh = wH(fh) + ec;
        const n = Math.max(1, Math.floor((cw - 28 * k + ec) / wh)), hc = J.map(j => 16 * k + fJ * LH + 6 * k + Math.max(1, Math.ceil(j.libres.length / n)) * fh * 1.4 + 12 * k);
        cx.font = `500 ${fJ}px Jost, sans-serif`; const lj = Math.max(...J.map(j => cx.measureText(`${JLG[j.i]} ${j.d.getDate()}`).width));
        const rangs = []; for (let i = 0; i < hc.length; i += C3) rangs.push(Math.max(...hc.slice(i, i + C3)));
        Object.assign(R, { C3, fJ, fh, gc, cw, wh, n, rangs, gr: gc, large: lj + 28 * k <= cw, corps: rangs.reduce((x, y) => x + y, 0) + Math.max(0, rangs.length - 1) * gc });
      }
      R.total = R.tete + 16 * K * k + R.corps + R.pied;
      /* trop large (les heures du jour seul, le nom du jour dans une case) : ça ne tient pas non plus */
      if (!o.vide && ((o.mode === "jour" && R.n * R.w + (R.n - 1) * R.g > CW - 2 * PADX) || (o.mode === "cases" && !R.large))) R.total = 1e9;
      return R; };
    /* la plus grande taille qui tient dans la carte (jamais sous MIN_PX pour les heures et les jours) */
    const kMin = o.mode === "jour" ? MIN_PX / 58 : o.mode === "lignes" ? MIN_PX / 42 : MIN_PX / 38, kMax = o.mode === "jour" ? 1.25 : 1.3;
    let lo = kMin, hi = kMax; if (mise(hi).total <= BAS - TOP) lo = hi; else for (let n = 0; n < 18; n++) { const m = (lo + hi) / 2; if (mise(m).total <= BAS - TOP) lo = m; else hi = m; }
    const M = mise(lo), k = lo, CH = BAS - TOP, extra = Math.max(0, CH - M.total);
    /* la carte */
    cx.save(); cx.shadowColor = "rgba(30,20,22,.28)"; cx.shadowBlur = 40; cx.shadowOffsetY = 18; cx.fillStyle = carte; rond(cx, X, TOP, CW, CH, 26 * K); cx.fill(); cx.restore();
    cx.textAlign = "center"; cx.textBaseline = "alphabetic"; let y = TOP + 22 * K * k + extra * (o.mode === "jour" ? .3 : .12); cx.font = police(M.N.fs); cx.fillStyle = a;
    M.N.l.forEach(l => { y += M.N.fs * 1.05; cx.fillText(l, W / 2, y - M.N.fs * .18); });
    y = ENTETE(cx, y, k, CW, PADX, t, a, o.petit, o.grand, o.info) + 16 * K * k;
    const x0 = X + PADX, x1 = X + CW - PADX;
    if (o.vide) { cx.fillStyle = t; cx.globalAlpha = .65; cx.font = `400 ${40 * k}px Jost, sans-serif`; cx.textBaseline = "middle"; cx.fillText(o.vide, W / 2, y + 50 * k); cx.globalAlpha = 1; }
    else if (o.mode === "jour") {
      const j = J[0]; y += extra * .25;
      cx.textBaseline = "middle"; cx.fillStyle = a; cx.font = `500 ${M.fD}px Jost, sans-serif`;
      const dt = `${JLG[j.i]} ${leJour(j.d)}`; let fD = M.fD; while (cx.measureText(dt).width > x1 - x0 && fD > MIN_PX) { fD -= 2; cx.font = `500 ${fD}px Jost, sans-serif`; }
      cx.fillText(dt, W / 2, y + M.fD * LH / 2); y += M.fD * LH + 44 * k;
      if (!j.libres.length) complet(cx, W / 2, y + M.ph / 2, 1.6 * K * k, a, fgC, "c");
      j.libres.forEach((m, q) => { const r = Math.floor(q / M.n), dansR = Math.min(M.n, j.libres.length - r * M.n), lx = W / 2 - (dansR * M.w + (dansR - 1) * M.g) / 2 + (q % M.n) * (M.w + M.g), ly = y + r * (M.ph + M.g);
        cx.fillStyle = pil; rond(cx, lx, ly, M.w, M.ph, M.ph / 2); cx.fill(); cx.fillStyle = t; cx.font = fH(M.fh); ecritFixe(cx, hTxt(m), lx + M.w / 2, ly + M.ph / 2 + 2, "center"); });
    } else if (o.mode === "lignes") {
      const sup = extra / Math.max(1, J.length) * .6;   /* la place qui reste : un peu plus d'air entre les jours */
      J.forEach((j, r) => { const h = M.hs[r] + sup, mil = y + h / 2;
        if (r) { cx.fillStyle = trait; cx.fillRect(x0, y, x1 - x0, 3); }
        cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillStyle = a; cx.font = `500 ${M.fJ}px Jost, sans-serif`; cx.fillText(JLG[j.i], x0, mil - M.fJ * LH / 2);
        cx.fillStyle = t; cx.globalAlpha = .75; cx.font = `400 ${M.fJ}px Jost, sans-serif`; cx.fillText(leJour(j.d), x0, mil + M.fJ * LH / 2); cx.globalAlpha = 1;
        const l = Math.max(1, Math.ceil(j.libres.length / M.n)), hp = l * M.ph + (l - 1) * M.g, yp = mil - hp / 2, xp = x0 + M.LW;
        if (!j.libres.length) complet(cx, xp, mil, 1.4 * K * k, a, fgC, "g");
        j.libres.forEach((m, q) => { const lx = xp + (q % M.n) * (M.w + M.g), ly = yp + Math.floor(q / M.n) * (M.ph + M.g);
          cx.fillStyle = pil; rond(cx, lx, ly, M.w, M.ph, M.ph / 2); cx.fill(); cx.fillStyle = t; cx.font = fH(M.fh); ecritFixe(cx, hTxt(m), lx + M.w / 2, ly + M.ph / 2 + 2, "center"); });
        y += h; });
    } else {
      const sup = extra / Math.max(1, M.rangs.length) * .6;
      J.forEach((j, q) => { const r = Math.floor(q / M.C3), cxx = x0 + (q % M.C3) * (M.cw + M.gc), cy = y + M.rangs.slice(0, r).reduce((u, v) => u + v + M.gr + sup, 0), h = M.rangs[r] + sup;
        cx.fillStyle = pil; rond(cx, cxx, cy, M.cw, h, 14 * K * k); cx.fill();
        cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillStyle = a; cx.font = `500 ${M.fJ}px Jost, sans-serif`; cx.fillText(`${JLG[j.i]} ${j.d.getDate() === 1 ? "1er" : j.d.getDate()}`, cxx + 14 * k, cy + 16 * k + M.fJ * LH / 2);
        cx.fillStyle = t; cx.font = fH(M.fh);
        j.libres.forEach((m, z) => ecritFixe(cx, hTxt(m), cxx + 14 * k + (z % M.n) * M.wh, cy + 16 * k + M.fJ * LH + 6 * k + (Math.floor(z / M.n) + .5) * M.fh * 1.4, "left")); });
    }
    /* en bas de la carte : loginail.fr ; dessous, à gauche : où réserver (comme avant) */
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = t; MARQUE(cx, W / 2, BAS - 22 * K * Math.min(1, k), 17 * K * Math.min(1, k));
    const charm = (n, x, yy, w, r) => charmSur(cx, n, x, yy, w, r);
    if (s.charms[0]) await charm(s.charms[0], 12 * K, TOP - 30 * K, 62 * K, -14); if (s.charms[1]) await charm(s.charms[1], W - 12 * K - 56 * K, BAS - 22 * K, 56 * K, 12);
    { const ici = fontResa(cx, K, W - 2 * X - 8 * K), tw = cx.measureText(ici).width, pw2 = tw + 24 * K, ph = 25 * K, px = X + 4 * K, py = 1640;
      cx.save(); cx.shadowColor = "rgba(30,20,22,.22)"; cx.shadowBlur = 24; cx.shadowOffsetY = 8; cx.fillStyle = carte; rond(cx, px, py, pw2, ph, ph / 2); cx.fill(); cx.restore();
      cx.fillStyle = t; cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillText(ici, px + 12 * K, py + ph / 2 + 1); }
    c.__tient = M.total <= CH + .5;
    return c; }
  /* coupe une liste de jours en autant d'images qu'il faut pour que tout tienne sans descendre sous MIN_PX (le plus égal possible) */
  async function enPages(s, col, o) {
    if (!o.jours.length) return pageListe(s, col, Object.assign({}, o, { info: typeof o.info === "function" ? o.info([]) : o.info }));
    for (let n = 1; n <= 6; n++) {
      const per = Math.ceil(o.jours.length / n), L = []; for (let i = 0; i < o.jours.length; i += per) L.push(o.jours.slice(i, i + per));
      const pages = []; let ok = true;
      for (let i = 0; i < L.length; i++) { const c = await pageListe(s, col, Object.assign({}, o, { jours: L[i], petit: L.length > 1 ? `${o.petit} · ${i + 1}/${L.length}` : o.petit, info: typeof o.info === "function" ? o.info(L[i]) : o.info }));
        if (!c.__tient && n < 6 && L[i].length > 1) { ok = false; break; } pages.push(c); }
      if (ok) { const c = pages[0]; c.suite = pages.slice(1); return c; }
    }
  }
  const quandTxt = J => { const j0 = J[0], j1 = J[J.length - 1]; if (!j0) return "";
    return j0 === j1 ? leJour(j0.d) : j0.d.getMonth() === j1.d.getMonth() ? `du ${j0.d.getDate() === 1 ? "1er" : j0.d.getDate()} au ${leJour(j1.d)}` : `du ${leJour(j0.d)} au ${leJour(j1.d)}`; };
  async function dessineListe(s, col, sem) {
    const cren = "créneaux de " + dureeTxt(sem.p ? sem.p.vraie : dureeMin());
    if (sem.mois != null) {   /* le mois : seulement les jours où il reste des places */
      /* comme l'ancien mois : 4 heures au plus par jour (les premières) */
      const J = sem.jours.filter(j => !j.ferme && !j.passe && j.libres.length).map(j => Object.assign({}, j, { libres: j.libres.slice(0, 4) })), b = MOIS_ESSAI() === "b";
      return enPages(s, col, { jours: J, mode: b ? "lignes" : "cases", petit: "Mes dispos", grand: MOIS[sem.mois], info: L => [L.length && J.length > L.length ? quandTxt(L) : sem.p ? sem.p.nom : "", cren].filter(Boolean).join(" · "),   /* plusieurs images : « du 1er au 14 janvier » (la prestation est dans « créneaux de … ») */
        vide: J.length ? "" : "tout est déjà pris ce mois-ci" });
    }
    const J = sem.jours, grand = sem.p ? sem.p.nom : sem.choix ? "À réserver" : sem.nb === 1 ? "De la journée" : sem.nb ? "Des " + sem.nb + " jours" : "De la semaine";
    if (J.length === 1) return pageListe(s, col, { jours: J, mode: "jour", petit: "Mes dispos", grand, info: cren });
    /* une semaine très remplie (6 jours × 6 heures) ne tient pas en lignes sans écrire petit : en cases ; sinon (rare) 2 images */
    const info = [quandTxt(J), cren].filter(Boolean).join(" · ");
    if (J.length > 2) { const c1 = await pageListe(s, col, { jours: J, mode: "lignes", petit: "Mes dispos", grand, info }); if (c1.__tient) return c1;
      const c2 = await pageListe(s, col, { jours: J, mode: "cases", petit: "Mes dispos", grand, info }); if (c2.__tient) return c2; }
    return enPages(s, col, { jours: J, mode: "lignes", petit: "Mes dispos", grand, info: L => [quandTxt(L), cren].filter(Boolean).join(" · "),
      vide: J.length ? "" : sem.nb === 1 ? "pas de dispo ce jour-là" : sem.nb ? "pas de dispo ces jours-là" : "pas de dispo cette semaine" });
  }

  async function dessine(sem) {
    await Promise.all([chargeFonds(), chargePolices()]);
    { const nom = Object.assign({}, S.site && S.site.donnees, brouillon()).fond; if (nom && !(window.F100 && F100.idx[nom] != null)) await fondsDuSite(); }
    const s = site(), c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d");
    await Promise.all([`700 40px LoginailTitre`, `60px ${s.pol[0]}`, `500 40px 'Cormorant Garamond'`, `600 40px 'Cormorant Garamond'`, `400 40px Italiana`, `300 12px Jost`, `400 12px Jost`, `500 12px Jost`, POLICE_H().replace("{f}", 40)].map(f => document.fonts.load(f, s.nom + "Mes dispos 0123456789hH♡").catch(() => {})));
    /* les couleurs de la carte : claire sur un fond clair, sombre sur un fond foncé */
    const t = s.sombre ? "#F3F0EC" : melange(s.acc, "#1E1C1B", .45), a = s.sombre ? melange(s.acc, "#FFFFFF", .7) : s.acc,
      carte = s.sombre ? "rgba(18,18,20,.82)" : "rgba(255,250,248,.93)", pil = s.sombre ? "rgba(255,255,255,.13)" : melange(s.acc, "#FFFFFF", .85), trait = s.sombre ? "rgba(255,255,255,.14)" : "rgba(30,28,27,.10)", fgC = s.sombre ? "#1E1C1B" : "#FFFFFF";
    /* 18/12 : la liste (jour, jours, semaine, heures choisies, mois) ; l'ancien dessin reste dessous, pas utilisé */
    if (!window.__dispoAncien) return dessineListe(s, { t, a, carte, pil, trait, fgC }, sem);
    await fond(cx, s);
    if (sem.mois != null) return dessineMois(cx, c, s, sem, { t, a, carte, pil, fgC });
    /* la mise en page (en px de l'image 1080 × 1920) : rien d'important dans les 250 px du haut ni les 340 px du bas (barres d'Instagram)
       carte de 270 à 1250 au plus · « réserve ici ↓ » à 1272 · place vide pour l'autocollant « Lien » · signature qui finit à 1575 */
    let TOP = 220; const CB_MAX = 1457, Y_ICI = 1272, Y_SIG = 1575 - 27 * K;
    /* 29/11 (Marie : « le carré est trop petit, pas assez lisible », version B) : carte presque bord à bord, de 235 à 1585 px,
       tout grandit pour la remplir ; « réserve ici » descendu tout en bas (1640) ; plus de « 45 min » sous chaque heure
       (déjà écrit en haut : « créneaux de 45 min ») → des heures plus grosses. */
    const BAS = 1585, Y_RESA = 1640;
    const X = 11 * K, CW = W - 2 * X, PADX = 16 * K;
    const police = (k, fs) => `400 ${fs}px ${s.pol[0]}, 'Great Vibes', cursive`;
    /* le nom : il rétrécit, puis passe sur 2 lignes s'il est très long */
    const nomLignes = k => { const max = CW - 2 * PADX; let fs = 34 * K * k * s.pol[1]; cx.font = police(k, fs);
      while (cx.measureText(s.nom).width > max && fs > 24 * K * k * s.pol[1]) { fs -= 2; cx.font = police(k, fs); }
      if (cx.measureText(s.nom).width <= max) return { l: [s.nom], fs };
      const m = s.nom.split(" "); let best = [s.nom], ecart = 1e9;
      for (let i = 1; i < m.length; i++) { const a = m.slice(0, i).join(" "), b = m.slice(i).join(" "), d = Math.max(cx.measureText(a).width, cx.measureText(b).width); if (d < ecart) { ecart = d; best = [a, b]; } }
      while (Math.max(...best.map(x => cx.measureText(x).width)) > max && fs > 14 * K * k) { fs -= 2; cx.font = police(k, fs); }
      return { l: best, fs }; };
    /* chaque jour tient sur UNE ligne : les premiers horaires, puis « + N autres » (jamais plus de 6 pastilles) */
    const pw = (txt, k) => { cx.font = /^\d/.test(txt) ? POLICE_H().replace("{f}", 13 * K * k) : `500 ${13 * K * k}px Jost, sans-serif`; return (/^\d/.test(txt) ? largeurFixe(cx, txt).w : cx.measureText(txt).width) + 20 * K * k; };
    /* 21/11 nuit (Marie : « pas de + 2 autres ») : comme le mois — 6 heures au plus, en pastilles TOUTES de la même largeur,
       rangées en colonnes (2e ligne si besoin), jamais de « + N autres » */
    const STY = "B",   /* 21/11 nuit : Marie choisit B (colonnes) ; A, C, D gardés ici au cas où */ JL = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];
    const RG = 28;   /* 29/11 (B) : plus de durée sous chaque heure */
    const ligneJour = j => j.libres.slice(0, 6).map(hTxt), gapP = k => 5 * K * k, zoneP = k => CW - 2 * PADX - 66 * K * k - 8 * K * k;
    const pwF = k => Math.max(pw("10H00", k), ...sem.jours.flatMap(j => ligneJour(j).map(t2 => pw(t2, k))));
    const parLigne = k => Math.max(1, Math.min(3, Math.floor((zoneP(k) + gapP(k)) / (pwF(k) + gapP(k)))));   /* 3 par ligne : 2 lignes de 3, bien carré */
    const hautRang = (li, k) => (44 + (Math.max(1, Math.ceil(li.h.length / parLigne(k))) - 1) * 32) * K * k;
    /* 29/11 (Marie : « ça m'a mis jeudi 11 janvier au lieu de lundi 11 janvier » : c'était le 11 FÉVRIER, rien ne le disait) :
       quand les jours sont sur plusieurs mois, le mois s'écrit en petit sous chaque numéro (« 11 » puis « févr. ») */
    const jA = sem.jours[0], jZ = sem.jours[sem.jours.length - 1], MM = jA && (jA.d.getMonth() !== jZ.d.getMonth() || jA.d.getFullYear() !== jZ.d.getFullYear()) ? 14 : 0;
    const mise = k => { const N = nomLignes(k), rangs = sem.jours.map(j => ({ lab: JC[j.i] + " " + j.d.getDate(), h: ligneJour(j) }));
      const tete = 26 * K * k + N.l.length * N.fs * 1.05 + (8 + 40 + 8 + 14 + 14 + 36) * K * k;
      /* 21/11 nuit : d'autres mises en page à comparer (« loginail-dispos-style » : A lignes, B colonnes, C cartes, D liste chic) */
      const nj = rangs.length, nl = li => Math.max(1, Math.ceil(li.h.length / 3)), nH = Math.max(1, ...rangs.map(li => li.h.length));
      const c0 = !nj ? 44 * K * k : STY === "B" ? Math.ceil(nj / 7) * (30 + 38 + MM + Math.max(2, nH) * RG + 14) * K * k : STY === "C" ? Math.ceil(nj / 2) * (30 + 2 * 21 + 12 + 8) * K * k : STY === "D" ? rangs.reduce((s2, li) => s2 + (16 + nl(li) * 21 + 8) * K * k, 0) : rangs.reduce((s2, li) => s2 + hautRang(li, k), 0);
      const corps = c0 + 12 * K * k + 26 * K * k; return { N, rangs, tete, CH: tete + corps }; };
    let k = 1, M = mise(1); for (let n = 0; n < 12 && TOP + M.CH > CB_MAX && k > .6; n++) { k = Math.max(.6, k * (CB_MAX - TOP) / M.CH - .005); M = mise(k); }
    /* la carte remplit de 235 à BAS : elle grandit (jusqu'à × 1,4), puis les colonnes s'allongent pour finir pile en bas */
    /* sans aucune dispo : la petite carte au milieu, comme avant (une grande carte presque vide ferait triste) */
    const VIDE = !M.rangs.length;
    if (VIDE) TOP = Math.max(200, 250 + (1330 - (M.CH + 41 * K)) / 2);
    else { TOP = 235; for (let n = 0; n < 14; n++) { const kk = Math.min(1.4, Math.max(.6, k * (BAS - TOP) / M.CH)); if (Math.abs(kk - k) < .003) break; k = kk; M = mise(k); } }
    const EXTRA = VIDE ? 0 : Math.max(0, BAS - TOP - M.CH), CH = M.CH + EXTRA, CB = TOP + CH;
    /* les 2 charms de son site, posés de travers comme sur la maquette (en haut à gauche, en bas à droite) */
    const charm = async (n, x, y, w, r) => { try { const im = await img(base() + "charms/" + n + ".png").catch(() => img(SITE + "charms/" + n + ".webp")).catch(() => img(SITE + "charms/" + n + ".png")), h = w * im.naturalHeight / im.naturalWidth; cx.save(); cx.translate(x + w / 2, y + h / 2); cx.rotate(r * Math.PI / 180);
        cx.shadowColor = "rgba(0,0,0,.25)"; cx.shadowBlur = 8 * K; cx.shadowOffsetY = 6 * K; cx.drawImage(im, -w / 2, -h / 2, w, h); cx.restore(); return true; } catch (e) { return false; } };
    const etoile = (x, y, sz) => { cx.save(); cx.font = `${sz}px 'Cormorant Garamond', serif`; cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 12; /* 30/11 : jamais d'étoile ✦ */ cx.restore(); };
    /* le carnet */
    cx.save(); cx.shadowColor = "rgba(30,20,22,.28)"; cx.shadowBlur = 40; cx.shadowOffsetY = 18; cx.fillStyle = carte; rond(cx, X, TOP, CW, CH, 26 * K); cx.fill(); cx.restore();
    cx.textAlign = "center"; cx.textBaseline = "alphabetic";
    let y = TOP + 26 * K * k; cx.font = police(k, M.N.fs); cx.fillStyle = a;
    M.N.l.forEach(l => { y += M.N.fs * 1.05; cx.fillText(l, W / 2, y - M.N.fs * .18); });
    /* 21/11 nuit (Marie) : « Mes dispos de la semaine », « la semaine » en italique dans la couleur du site (comme « décembre » sur le mois) */
    /* 27/11 (Marie : « j'avais écrit Pose américaine en grand, il y a écrit pose américaine avec un p petit ») : la prestation s'écrit
       EXACTEMENT comme elle l'a tapée, sur sa propre ligne sous « Mes dispos » (en italique, couleur du site) */
    /* 29/11 (Marie : « Mes dispos, cette écriture me gêne » → « C », maquettes/ecriture-mesdispos-2911) : petites majuscules fines (Jost 300), espacées, discrètes */
    /* 07/12 (Marie : « MES DISPOS / SEMI-PERMANENT MAINS est joli, les autres trop gros, la même écriture partout ; le temps des créneaux partout ») :
       le même haut sur toutes les images (ENTETE) ; sans prestation : « DE LA SEMAINE » (« À RÉSERVER » pour des heures choisies), créneaux = sa durée habituelle */
    const j0 = sem.jours[0], j1 = sem.jours[sem.jours.length - 1], quand = !j0 ? "" : j0.d.getMonth() === j1.d.getMonth() ? (j0 === j1 ? `le ${j0.d.getDate()} ${MOIS[j0.d.getMonth()]}` : `du ${j0.d.getDate()} au ${j1.d.getDate()} ${MOIS[j1.d.getMonth()]}`) : `du ${j0.d.getDate()} ${MOIS[j0.d.getMonth()]} au ${j1.d.getDate()} ${MOIS[j1.d.getMonth()]}`;
    y = ENTETE(cx, y, k, CW, PADX, t, a, "MES DISPOS", sem.p ? sem.p.nom : sem.choix ? "À réserver" : sem.nb === 1 ? "De la journée" : sem.nb ? "Des " + sem.nb + " jours" : "De la semaine", [quand, "créneaux de " + dureeTxt(sem.p ? sem.p.vraie : dureeMin())].filter(Boolean).join(" · "));
    if (!M.rangs.length) { cx.font = `italic 500 ${18 * K * k}px 'Cormorant Garamond', serif`; cx.globalAlpha = .6; cx.textBaseline = "middle"; cx.fillText(sem.nb === 1 ? "pas de dispo ce jour-là ♡" : sem.nb ? "pas de dispo ces jours-là ♡" : "pas de dispo cette semaine ♡", W / 2, y + 22 * K * k); cx.globalAlpha = 1; }
    const fontH = z => POLICE_H().replace("{f}", z), jr = li => sem.jours[M.rangs.indexOf(li)];
    if (STY === "B" && M.rangs.length) {   /* B · colonnes : un jour = une colonne, les heures les unes sous les autres */
      /* 29/11 : plus de 7 jours (des heures choisies sur plusieurs semaines) → les colonnes passent sur 2 lignes ou plus (une semaine = toujours 1 ligne) */
      const R = Math.ceil(M.rangs.length / 7), n = Math.ceil(M.rangs.length / R), g = 6 * K * k, ecR = 8 * K * k, cwB = (CW - 2 * PADX - (n - 1) * g) / n, hB = (30 + 38 + MM + Math.max(2, Math.max(1, ...M.rangs.map(li => li.h.length))) * RG + 6) * K * k + EXTRA / R, PAS = RG * K * k + EXTRA / R / Math.max(2, ...M.rangs.map(li => li.h.length));
      const y0B = y;
      let fh = 20 * K * k; cx.font = fontH(fh); while (fh > 7 * K && Math.max(...M.rangs.flatMap(li => li.h.map(h => largeurFixe(cx, h).w))) > cwB - 6 * K * k) { fh -= .5 * K; cx.font = fontH(fh); }
      M.rangs.forEach((li, c0) => { const c = c0 % n; y = y0B + Math.floor(c0 / n) * (hB + ecR); const x = X + PADX + c * (cwB + g), mx = x + cwB / 2, j = jr(li), plein = !li.h.length; cx.fillStyle = pil; if (plein) cx.globalAlpha = .45; rond(cx, x, y, cwB, hB, 14 * K * k); cx.fill(); cx.globalAlpha = 1;   /* 27/11 : un jour complet, case plus pâle */
        cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = t; cx.globalAlpha = .6; cx.font = `500 ${10 * K * k}px Jost, sans-serif`; cx.fillText(JC[j.i].replace(".", "").toUpperCase(), mx, y + 16 * K * k); cx.globalAlpha = 1;
        cx.fillStyle = a; if (plein) cx.globalAlpha = .45; cx.font = `500 ${20 * K * k}px Jost, sans-serif`; cx.fillText(String(j.d.getDate()), mx, y + 43 * K * k);   /* 07/12 : les chiffres en Jost, comme le mois */ cx.globalAlpha = 1;
        if (MM) { cx.fillStyle = a; cx.globalAlpha = plein ? .4 : .85; cx.font = `400 ${11 * K * k}px Jost, sans-serif`; cx.fillText(MOISC[j.d.getMonth()], mx, y + 62 * K * k); cx.globalAlpha = 1; }
        cx.fillStyle = t; cx.font = fontH(fh); if (plein) complet(cx, mx, y + (82 + MM) * K * k, K * k, a, fgC, "c", cwB - 10 * K * k);
        li.h.forEach((h, i) => { cx.fillStyle = t; cx.font = fontH(fh); ecritFixe(cx, h, mx, y + (82 + MM) * K * k + i * PAS, "center"); }); });
      y = y0B + R * hB + (R - 1) * ecR; }
    else if (STY === "C" && M.rangs.length) {   /* C · cartes : 2 jours par rangée, chaque jour sa petite carte, heures en 3 colonnes */
      const g = 8 * K * k, cwC = (CW - 2 * PADX - g) / 2, hC = (30 + 2 * 21 + 12) * K * k;
      M.rangs.forEach((li, i) => { const x = X + PADX + (i % 2) * (cwC + g), yy = y + Math.floor(i / 2) * (hC + g), j = jr(li); cx.fillStyle = pil; rond(cx, x, yy, cwC, hC, 16 * K * k); cx.fill();
        cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillStyle = a; cx.font = `500 ${15 * K * k}px Jost, sans-serif`; cx.fillText(JL[j.i] + " " + j.d.getDate(), x + 12 * K * k, yy + 17 * K * k);
        cx.fillStyle = t; let fh = 12.5 * K * k; cx.font = fontH(fh); const col = (cwC - 24 * K * k) / 3; while (fh > 7 * K && Math.max(0, ...li.h.map(h => largeurFixe(cx, h).w)) > col - 4 * K * k) { fh -= .5 * K; cx.font = fontH(fh); }
        if (!li.h.length) complet(cx, x + 12 * K * k, yy + 48 * K * k, K * k, a, fgC, "g");
        li.h.forEach((h, q) => ecritFixe(cx, h, x + 12 * K * k + (q % 3) * col, yy + (44 + Math.floor(q / 3) * 21) * K * k, "left")); });
      y += Math.ceil(M.rangs.length / 2) * (hC + g); }
    else if (STY === "D" && M.rangs.length) {   /* D · liste chic : le jour en italique à gauche, les heures en texte (sans pastille), 3 par ligne, bien en colonnes */
      M.rangs.forEach(li => { const j = jr(li), n = Math.max(1, Math.ceil(li.h.length / 3)), hD = (16 + n * 21 + 8) * K * k; cx.fillStyle = trait; cx.fillRect(X + PADX, y, CW - 2 * PADX, 3);
        cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillStyle = a; cx.font = `500 ${17 * K * k}px Jost, sans-serif`; cx.fillText(JL[j.i] + " " + j.d.getDate(), X + PADX, y + 26 * K * k);
        const x0 = X + PADX + 110 * K * k, col = (CW - 2 * PADX - 110 * K * k) / 3; cx.fillStyle = t; cx.font = fontH(14 * K * k);
        if (!li.h.length) complet(cx, x0, y + 26 * K * k, K * k, a, fgC, "g");
        li.h.forEach((h, q) => ecritFixe(cx, h, x0 + (q % 3) * col, y + (26 + Math.floor(q / 3) * 21) * K * k, "left")); y += hD; }); }
    else M.rangs.forEach(li => { cx.fillStyle = trait; cx.fillRect(X + PADX, y, CW - 2 * PADX, 3); const mil = y + 22 * K * k;
      cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillStyle = t; cx.font = `500 ${13.5 * K * k}px Jost, sans-serif`; cx.fillText(li.lab, X + PADX, mil);
      const x0 = X + PADX + 66 * K * k + 8 * K * k, w = pwF(k), n = parLigne(k);
      if (!li.h.length) complet(cx, x0, mil, K * k, a, fgC, "g");
      li.h.forEach((txt, i) => { const x = x0 + (i % n) * (w + gapP(k)), my = mil + Math.floor(i / n) * 32 * K * k, ph = 26 * K * k; cx.fillStyle = pil; rond(cx, x, my - ph / 2, w, ph, ph / 2); cx.fill();
        cx.fillStyle = t; cx.textAlign = "center"; cx.font = /^\d/.test(txt) ? POLICE_H().replace("{f}", 13 * K * k) : `500 ${13 * K * k}px Jost, sans-serif`; ecritFixe(cx, txt, x + w / 2, my + 1, "center"); });
      y += hautRang(li, k); });
    /* sans charm sur son site : de petites étoiles ✦ à la place */
    const c1 = s.charms[0] && await charm(s.charms[0], 12 * K, TOP - 30 * K, 62 * K, -14), c2 = s.charms[1] && await charm(s.charms[1], W - 12 * K - 56 * K, CB - 22 * K, 56 * K, 12);
    if (!c1) { etoile(X + 4 * K, TOP - 4 * K, 30 * K); etoile(X + 22 * K, TOP - 22 * K, 14 * K); } if (!c2) { etoile(W - X - 4 * K, CB + 2 * K, 24 * K); etoile(W - X + 12 * K, CB + 22 * K, 12 * K); }
    /* la pastille « réserve ici ↓ » au-dessus de la place vide pour l'autocollant « Lien », puis la signature (toujours là, non désactivable) */
    /* 21/11 nuit (Marie) : comme le mois — « loginail.fr » en petit dans la carte, pilule BLANCHE à gauche, plus de signature en bas */
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = t; MARQUE(cx, W / 2, CB - 22 * K * k, 17 * K * k);
    { const ici = fontResa(cx, K, W - 2 * X - 8 * K), tw = cx.measureText(ici).width, pw2 = tw + 24 * K, ph = 25 * K, px = X + 4 * K, py = VIDE ? Math.min(CB + 16 * K, 1500) : Y_RESA;
      cx.save(); cx.shadowColor = "rgba(30,20,22,.22)"; cx.shadowBlur = 24; cx.shadowOffsetY = 8; cx.fillStyle = carte; rond(cx, px, py, pw2, ph, ph / 2); cx.fill(); cx.restore();
      cx.fillStyle = t; cx.textAlign = "left"; cx.textBaseline = "middle"; cx.fillText(ici, px + 12 * K, py + ph / 2 + 1); }
    return c; }

  /* ---------- 24/11 nuit (Marie : « quand je clique sur un créneau… un "partager ma dispo" qui enregistre l'image "nouvelle dispo mardi 16 décembre à 10h30" ») ----------
     Une seule heure, aux couleurs et au fond de son site, comme « Mes dispos de la semaine ». Toucher → l'image part dans Photos (appli iPhone) ou le menu Partager. */
  const JLONG = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  async function dessineUne(deb, tit, pu) {   /* 07/12 : pu = la prestation choisie (sa durée s'écrit) */   /* 05/12 : tit = [début, fin en italique] (ex. « Place », « libérée » : modules/place-liberee.js) ; sans tit = « Nouvelle dispo » */
    await Promise.all([chargeFonds(), chargePolices()]);
    { const nom = Object.assign({}, S.site && S.site.donnees, brouillon()).fond; if (nom && !(window.F100 && F100.idx[nom] != null)) await fondsDuSite().catch(() => {}); }
    const s = site(), c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d");
    try { await Promise.all([`700 40px LoginailTitre`, `60px ${s.pol[0]}`, `500 40px 'Cormorant Garamond'`, `italic 500 40px 'Cormorant Garamond'`, `400 12px Jost`, `500 12px Jost`].map(f => document.fonts.load(f, s.nom + "Nouvelle dispo 0123456789H décembre"))); } catch (e) {}
    await fond(cx, s);
    const t = s.sombre ? "#F3F0EC" : melange(s.acc, "#1E1C1B", .45), a = s.sombre ? melange(s.acc, "#FFFFFF", .7) : s.acc,
      carte = s.sombre ? "rgba(18,18,20,.82)" : "rgba(255,250,248,.93)", pil = s.sombre ? "rgba(255,255,255,.13)" : melange(s.acc, "#FFFFFF", .85);
    const X = 40 * K, CW = W - 2 * X, PADX = 22 * K, CH = 330 * K, TOP = Math.round(250 + (1330 - CH - 41 * K) / 2), CB = TOP + CH;
    cx.save(); cx.shadowColor = "rgba(30,20,22,.28)"; cx.shadowBlur = 40; cx.shadowOffsetY = 18; cx.fillStyle = carte; rond(cx, X, TOP, CW, CH, 26 * K); cx.fill(); cx.restore();
    const etoile = (x, y, sz) => { cx.save(); cx.font = `${sz}px 'Cormorant Garamond', serif`; cx.fillStyle = "#fff"; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.shadowColor = "rgba(0,0,0,.3)"; cx.shadowBlur = 12; /* 30/11 : jamais d'étoile ✦ */ cx.restore(); };
    etoile(X + 4 * K, TOP - 4 * K, 30 * K); etoile(X + 22 * K, TOP - 22 * K, 14 * K); etoile(W - X - 4 * K, CB + 2 * K, 24 * K); etoile(W - X + 12 * K, CB + 22 * K, 12 * K);
    cx.textAlign = "center"; cx.textBaseline = "alphabetic";
    /* le nom du salon, dans son écriture */
    let fs = 30 * K * s.pol[1]; const pol = z => `400 ${z}px ${s.pol[0]}, 'Great Vibes', cursive`; cx.font = pol(fs);
    while (cx.measureText(s.nom).width > CW - 2 * PADX && fs > 14 * K) { fs -= 2; cx.font = pol(fs); }
    let y = TOP + 26 * K + fs * .85; cx.fillStyle = a; cx.fillText(s.nom, W / 2, y);
    /* 21/12 (Marie : « il y a juste marqué en grand 13h, je vois pas que c'est le 24 décembre » ; version E choisie : « tu mets jeudi 24 décembre, 13h »
       dans un rectangle arrondi) : la date ET l'heure ensemble, sur UNE ligne, dans la pastille (« Jeudi 24 décembre, 13H00 »). Avant : l'heure seule
       en très gros, la date en petit gris au-dessus (illisible dès qu'une prestation était choisie).
       En haut : NOUVELLE DISPO, puis la prestation et « créneau de 45 min » seulement si une prestation est choisie (20/12 : sans prestation, aucune durée). */
    { const pres = tit && tit[2] ? String(tit[2]).trim() : pu ? pu.nom : "", duT = pu ? "créneau de " + dureeTxt(pu.vraie) : "", petit = tit ? tit[0] + tit[1] : "Nouvelle dispo";
      const jl = JLONG[deb.getDay()], txt = `${jl.charAt(0).toUpperCase() + jl.slice(1)} ${deb.getDate() === 1 ? "1er" : deb.getDate()} ${MOIS[deb.getMonth()]}, ${hTxt(deb.getHours() * 60 + deb.getMinutes())}`;
      /* le bloc (haut + pastille) est centré entre le nom du salon et « loginail.fr » */
      const hTete = (pres ? ENTETE_H : 54) * K, RW = CW - 2 * 16 * K, RH = 64 * K, bas = CB - 42 * K, y0 = y + 2 * K;
      let yy = y0 + Math.max(0, (bas - y0 - hTete - RH) / 2);
      if (pres) yy = ENTETE(cx, yy, 1, CW, PADX, t, a, petit, pres, duT); else { ENTETE(cx, yy, 1, CW, PADX, t, a, petit, "", ""); yy += hTete; }
      /* la plus grande écriture qui tient sur une ligne (« Mercredi 23 septembre, 13H00 » rétrécit un peu) */
      let z = 24 * K; const fo = () => { cx.font = `500 ${z}px Jost, sans-serif`; }; fo(); while (cx.measureText(txt).width > RW - 30 * K && z > 12 * K) { z -= 2; fo(); }
      cx.fillStyle = pil; rond(cx, W / 2 - RW / 2, yy, RW, RH, 24 * K); cx.fill();
      cx.fillStyle = t; cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillText(txt, W / 2, yy + RH / 2 + 2); }
    cx.textBaseline = "middle"; cx.fillStyle = t; MARQUE(cx, W / 2, CB - 22 * K, 17 * K);
    { const ici = fontResa(cx, K, W - 2 * X - 8 * K), tw = cx.measureText(ici).width, pw2 = tw + 24 * K, ph = 25 * K, px = X + 4 * K, py = Math.min(CB + 16 * K, 1500);
      cx.save(); cx.shadowColor = "rgba(30,20,22,.22)"; cx.shadowBlur = 24; cx.shadowOffsetY = 8; cx.fillStyle = carte; rond(cx, px, py, pw2, ph, ph / 2); cx.fill(); cx.restore();
      cx.fillStyle = t; cx.textAlign = "left"; cx.fillText(ici, px + 12 * K, py + ph / 2 + 1); }
    return c;
  }
  window.__dispoUne = { dessine: dessineUne, partage: async (deb, tit) => {
    const c = await dessineUne(deb, tit), blob = await new Promise((ok, ko) => { try { c.toBlob(b => b ? ok(b) : ko(new Error("vide")), "image/jpeg", .93); } catch (e) { ko(e); } });
    if (RESA() === "ligne") copie();
    const nom = `${tit ? "place-liberee" : "nouvelle-dispo"}-${deb.getDate()}-${MOIS[deb.getMonth()]}-${deb.getHours()}h${String(deb.getMinutes()).padStart(2, "0")}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "") + ".jpg", M = MEDIA();
    if (!M) return partageFichier(blob, nom, "Image enregistrée ✓");
    try { await M.savePhoto({ path: await enDataUrl(blob), fileName: nom.replace(/\.jpg$/, "") }); dit("Image enregistrée dans tes photos ✓"); }
    catch (err) { const m = String((err && err.message) || err || ""); if (/denied|refus|permission|authori/i.test(m)) dit("Autorise Loginail dans Réglages › Loginail › Photos"); else partageFichier(blob, nom, "Image enregistrée ✓"); } } };

  /* ---------- 23/12 (Marie : « comme partager mes dispos, mais ça fait partager ma fiche Google […] une jolie story avec laissez-moi un avis ») ----------
     La story « avis Google » : même fond, même écriture et mêmes couleurs que son site, 3 dessins au choix (modules/fidelite.js).
     Dessous, une case blanche vide pour l'autocollant « Lien » d'Instagram. Jamais de note chiffrée (elle peut être vieille), jamais de cadeau contre un avis (interdit). */
  const etoile5 = (cx, x, y, r, rot, coul) => { cx.save(); cx.translate(x, y); cx.rotate(rot || 0); cx.beginPath();
    for (let i = 0; i < 10; i++) { const q = i % 2 ? r * .5 : r, an = -Math.PI / 2 + i * Math.PI / 5; cx[i ? "lineTo" : "moveTo"](Math.cos(an) * q, Math.sin(an) * q); }
    cx.closePath(); cx.fillStyle = cx.strokeStyle = coul; cx.lineJoin = "round"; cx.lineWidth = r * .26; cx.stroke(); cx.fill(); cx.restore(); };
  async function dessineAvis(n) {
    await Promise.all([chargeFonds(), chargePolices()]);
    { const nom = Object.assign({}, S.site && S.site.donnees, brouillon()).fond; if (nom && !(window.F100 && F100.idx[nom] != null)) await fondsDuSite().catch(() => {}); }
    const s = site(), c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d");
    c.__sansFond = !!(donnees().fond && !s.fond);   /* internet a manqué : on montre l'image, mais on ne la garde pas */
    const D = [["Laissez-moi", "un avis"], ["Vous aimez", "vos ongles ?"], ["Merci"]][n], pol = z => `400 ${z}px ${s.pol[0]}, 'Great Vibes', cursive`;
    try { await Promise.all([`60px ${s.pol[0]}`, `400 12px Jost`, `500 12px Jost`].map(f => document.fonts.load(f, s.nom + D.join(" ") + "?éà"))); } catch (e) {}
    await fond(cx, s);
    const t = s.sombre ? "#F3F0EC" : melange(s.acc, "#1E1C1B", .45), a = s.sombre ? melange(s.acc, "#FFFFFF", .7) : s.acc,
      carte = s.sombre ? "rgba(18,18,20,.82)" : "rgba(255,250,248,.93)", pil = s.sombre ? "rgba(255,255,255,.13)" : melange(s.acc, "#FFFFFF", .85);
    const X = 34 * K, CW = W - 2 * X, CH = 372 * K, TOP = 90 * K, CB = TOP + CH, M = W / 2;
    cx.save(); cx.shadowColor = "rgba(30,20,22,.28)"; cx.shadowBlur = 40; cx.shadowOffsetY = 18; cx.fillStyle = carte; rond(cx, X, TOP, CW, CH, 30 * K); cx.fill(); cx.restore();
    const ecris = (txt, y, z, max, coul, police) => { cx.font = police(z); while (cx.measureText(txt).width > max && z > 10 * K) { z -= 2; cx.font = police(z); } cx.fillStyle = coul; cx.textAlign = "center"; cx.fillText(txt, M, y); };
    const jost = g => z => `${g} ${z}px Jost, sans-serif`;
    cx.textBaseline = "alphabetic";
    /* le grand titre : toutes ses lignes à la même taille */
    const titre = (L, y, z, inter) => { cx.font = pol(z); while (Math.max(...L.map(x => cx.measureText(x).width)) > CW - 40 * K && z > 20 * K) { z -= 3; cx.font = pol(z); }
      cx.fillStyle = a; cx.textAlign = "center"; L.forEach((x, i) => cx.fillText(x, M, y + i * z * inter)); };
    ecris(s.nom, TOP + 46 * K, 21 * K * s.pol[1], CW - 50 * K, t, pol);
    if (n === 0) {
      titre(D, TOP + 122 * K, 50 * K * s.pol[1], 1.12);
      [-2, -1, 0, 1, 2].forEach(i => etoile5(cx, M + i * 50 * K, TOP + 252 * K + Math.abs(i) ** 2 * 5 * K, (23 - Math.abs(i) * 2.6) * K, i * .13, a));
      ecris("Un petit mot sur Google", TOP + 322 * K, 19 * K, CW - 44 * K, t, jost(500));
    } else if (n === 1) {
      titre(D, TOP + 112 * K, 46 * K * s.pol[1], 1.12);
      /* un avis encore vide, à remplir */
      const bx = X + 24 * K, by = TOP + 206 * K, bw = CW - 48 * K, bh = 118 * K; cx.fillStyle = pil; rond(cx, bx, by, bw, bh, 22 * K); cx.fill();
      [0, 1, 2, 3, 4].forEach(i => etoile5(cx, bx + (31 + i * 30) * K, by + 35 * K, 11.5 * K, 0, a));
      cx.textAlign = "left"; cx.fillStyle = t; cx.font = jost(400)(18 * K); cx.fillText("Écrivez votre avis ici", bx + 21 * K, by + 84 * K);
      const lw = cx.measureText("Écrivez votre avis ici").width; cx.fillStyle = a; cx.fillRect(bx + 25 * K + lw, by + 67 * K, 2 * K, 22 * K);
    } else {
      titre(D, TOP + 154 * K, 88 * K * s.pol[1], 1);
      [-2, -1, 0, 1, 2].forEach(i => etoile5(cx, M + i * 34 * K, TOP + 204 * K, 13 * K, 0, a));
      ecris("Votre avis sur Google", TOP + 264 * K, 19 * K, CW - 44 * K, t, jost(500));
      ecris("fait connaître mon salon", TOP + 292 * K, 19 * K, CW - 44 * K, t, jost(400));
    }
    cx.textAlign = "center"; cx.textBaseline = "middle"; cx.fillStyle = t; MARQUE(cx, M, CB - 21 * K, 15 * K);
    /* 2 de ses charms, posés sur les coins de la carte */
    if (s.charms[0]) await charmSur(cx, s.charms[0], W - X - 50 * K, TOP - 32 * K, 74 * K, .2);
    if (s.charms[1]) await charmSur(cx, s.charms[1], X - 22 * K, CB - 40 * K, 66 * K, -.2);
    /* 23/12 (Marie : « une case blanche avec rien, sur Insta tu peux directement mettre le truc ») : la place de l'autocollant « Lien », toujours blanche comme lui */
    { const pw = 236 * K, ph = 62 * K, py = CB + 24 * K; cx.save(); cx.shadowColor = "rgba(30,20,22,.24)"; cx.shadowBlur = 30; cx.shadowOffsetY = 10; cx.fillStyle = "#fff"; rond(cx, M - pw / 2, py, pw, ph, 20 * K); cx.fill(); cx.restore(); }
    return c;
  }
  const AVIS = {};
  window.__storyAvis = { NB: 3,
    cle: () => JSON.stringify(donnees()),
    image: n => { const k = n + "|" + JSON.stringify(donnees()); return AVIS[k] || (AVIS[k] = dessineAvis(n).then(c => { if (c.__sansFond) delete AVIS[k]; return new Promise((ok, ko) => c.toBlob(b => b ? ok({ blob: b, url: URL.createObjectURL(b) }) : ko(new Error("vide")), "image/jpeg", .93)); }).catch(e => { delete AVIS[k]; throw e; })); },
    /* le lien de SA fiche Google est copié dans le toucher ; l'image va dans Photos (appli iPhone) ou le menu Partager */
    partage: async (n, u) => { let copieOk = Promise.resolve(false); try { copieOk = navigator.clipboard.writeText(u).then(() => true, () => false); } catch (e) {}
      const v = await window.__storyAvis.image(n), P = MEDIA(), nom = "avis-google.jpg", ok = await copieOk;
      if (!P) return partageFichier(v.blob, nom, ok ? "Ton lien d’avis est copié ✓" : "Image enregistrée ✓");
      try { await P.savePhoto({ path: await enDataUrl(v.blob), fileName: "avis-google" }); dit(ok ? "Dans tes photos ✓ Ton lien est copié" : "Image enregistrée dans tes photos ✓"); }
      catch (err) { const m = String((err && err.message) || err || ""); if (/denied|refus|permission|authori/i.test(m)) dit("Autorise Loginail dans Réglages › Loginail › Photos"); else return partageFichier(v.blob, nom, "Image enregistrée ✓"); } } };

  /* ---------- 5 · la feuille d'aperçu ---------- */
  const lien = () => S.site && S.site.en_ligne && S.site.slug ? lienDuSite(S.site) : "";
  const copie = () => { const u = lien(); if (!u) return Promise.resolve(false); try { return navigator.clipboard.writeText(u).then(() => true, () => false); } catch (e) { return Promise.resolve(false); } };
  /* 27/11 (Marie : « il n'y a plus semaine ou mois », version B choisie) : « Semaine | Mois », puis ‹ › (ou glisser l'image)
     pour changer de semaine ou de mois. Ce qu'on montre = q : { t: "sem", n } (0 = cette semaine) ou { t: "mois", n } (0 = ce mois-ci). */
  let ETAT = { q: { t: "sem", n: 0 }, p: null, blob: null, url: "", jeton: 0 };
  /* 19/11 (Marie : « le carré met du temps à s'afficher », « à chaque onglet ça se ferme, ça se rouvre ») :
     les images sont préparées À L'AVANCE pendant qu'elle est sur l'Accueil.
     À l'ouverture et à chaque onglet, l'image est déjà là : tout s'affiche d'un coup, sans rond qui tourne.
     En même temps on relit ses rendez-vous : si une place a changé, l'image est redessinée et remplacée sans clignoter. */
  const CACHE = {}, EN_COURS = {};
  /* 29/11 (Marie : « je veux avoir dans 3 mois, 4 mois… montrer mes dispos quand je veux et le mois que je veux ») :
     12 mois (ce mois-ci + les 11 suivants, comme « + » › « Quand ? ») et les semaines qui vont avec ; avant : 3 mois, 12 semaines */
  const NSEM = 52, NMOIS = 11;
  const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
  const debMois = n => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + n, 1); };
  const nomMois = n => MOIS[debMois(n).getMonth()];
  /* « Janvier 2027 » : l'année seulement quand ce n'est plus celle-ci */
  const nomMoisAn = n => { const d = debMois(n); return cap(MOIS[d.getMonth()]) + (d.getFullYear() !== new Date().getFullYear() ? " " + d.getFullYear() : ""); };
  /* le mois d'une semaine (celui de son jeudi), et la semaine qui ouvre un mois */
  const moisDeSem = n => { const j = plusJours(lundiDe(new Date()), 7 * n + 3), t = new Date(); return (j.getFullYear() - t.getFullYear()) * 12 + j.getMonth() - t.getMonth(); };
  const semDeMois = n => n <= 0 ? 0 : Math.max(0, Math.min(NSEM - 1, Math.round((lundiDe(plusJours(debMois(n), 3)) - lundiDe(new Date())) / (7 * 864e5))));
  /* « Mois » ouvre ce mois-ci, ou le suivant si celui-ci finit dans moins de 7 jours */
  const moisA = () => { const d = new Date(), fin = new Date(d.getFullYear(), d.getMonth() + 1, 1), auj = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((fin - auj) / 864e5) < 7 ? 1 : 0; };
  const memeQ = (a, b) => !!a && !!b && a.t === b.t && (a.n || 0) === (b.n || 0);
  /* 29/11 (Marie : « quand je clique sur Partager en story, c'est uniquement les horaires que j'ai cliqués ») :
     q = { t: "choix" } = seulement les heures touchées dans « Mes dispos » (ETAT.choix : [{ d, t }], t en minutes depuis minuit),
     rangées par jour, même sur plusieurs semaines ; une seule heure = l'image « Nouvelle dispo » (dessineUne). */
  const cleChoix = () => (ETAT.choix || []).map(x => +x.d + ":" + x.t).join(",");
  const cleC = (q, p) => q.t + (q.t === "choix" ? cleChoix() : q.t === "jours" ? q.d0 + "-" + q.nb : q.n || 0) + "|" + (p ? p.nom + "|" + p.duree : "");
  const choixSem = p => { const G = new Map();
    (ETAT.choix || []).forEach(x => { const d = new Date(x.d.getFullYear(), x.d.getMonth(), x.d.getDate()), c = +d;
      if (!G.has(c)) G.set(c, { d, i: (d.getDay() + 6) % 7, libres: [] }); G.get(c).libres.push(x.t); });
    const jours = [...G.values()].sort((a, b) => a.d - b.d); jours.forEach(j => j.libres.sort((a, b) => a - b));
    return Promise.resolve({ lun: lundiDe(jours.length ? jours[0].d : new Date()), p, jours, choix: true }); };
  /* 13/12 : q = { t: "jours", d0, nb } = les jours regardés dans « Partager mes dispos » quand son Planning est en Jour (nb = 1) ou 3 jours (nb = 3) */
  const jours = async (q, p) => { const de = new Date(q.d0); return { lun: lundiDe(de), p, nb: q.nb, jours: (await periode(de, plusJours(de, q.nb), p && p.duree)).filter(j => !j.ferme && !j.passe) }; };
  const charge = (q, p) => q.t === "jours" ? jours(q, p) : q.t === "choix" ? choixSem(p) : q.t === "mois" ? mois(q.n, p) : semaine(q.n, p);
  const signe = sem => JSON.stringify(sem.jours.map(j => [+j.d, j.ferme ? 1 : 0, j.libres])) + "|" + RESA() + "|" + txtResa() + "|" + MOIS_ESSAI() + "|" + JSON.stringify(donnees());
  async function fabrique(q, p) { const k = cleC(q, p), sem = await charge(q, p), s = signe(sem), avant = CACHE[k];
    if (avant && avant.sig === s) return avant;
    const j1 = sem.choix && sem.jours.length === 1 && sem.jours[0].libres.length === 1 ? sem.jours[0] : null;
    const c = j1 ? await dessineUne(new Date(j1.d.getFullYear(), j1.d.getMonth(), j1.d.getDate(), 0, j1.libres[0]), null, sem.p) : await dessine(sem);
    const enBlob = cv => new Promise((ok, ko) => { try { cv.toBlob(b => b ? ok(b) : ko(new Error("vide")), "image/jpeg", .93); } catch (e) { ko(e); } });
    /* 18/12 : le mois peut faire 2 images (ou plus) : blobs = toutes, dans l'ordre ; blob = la 1re (l'aperçu) */
    const blob = await enBlob(c), blobs = [blob].concat(await Promise.all((c.suite || []).map(enBlob)));
    const v = { blob, blobs, url: URL.createObjectURL(blob), sig: s };
    if (avant) setTimeout(() => URL.revokeObjectURL(avant.url), 20000);
    return (CACHE[k] = v); }
  const obtenir = (q, p) => { const k = cleC(q, p); return EN_COURS[k] || (EN_COURS[k] = fabrique(q, p).finally(() => { delete EN_COURS[k]; })); };
  /* la vue d'à côté (glisser l'image, ou ‹ ›) ; null au bout */
  const voisin = (q, d) => { if (q.t === "choix" || q.t === "jours") return null;
    const n = (q.n || 0) + d, max = q.t === "sem" ? NSEM - 1 : NMOIS; return n < 0 || n > max ? null : { t: q.t, n }; };
  let dernierPrechauffe = 0;
  /* l'image affichée et ses voisines, pour la prestation choisie, se préparent pendant qu'elle regarde l'Accueil */
  const prechauffe = (force, p0) => { if (!S.user || (!force && Date.now() - dernierPrechauffe < 60000)) return; dernierPrechauffe = Date.now();
    const p = p0 === undefined ? laPresta() : p0, q0 = ETAT.q, L = [q0, voisin(q0, 1), voisin(q0, -1)].filter(Boolean);
    L.reduce((pr, q) => pr.then(() => obtenir(q, p)).catch(() => {}), Promise.resolve()); };
  const peutPartager = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([""], "a.jpg", { type: "image/jpeg" })] })); } catch (e) { return false; } };
  /* 19/11 : dans l'appli iPhone, l'image va DIRECTEMENT dans Photos (outil @capacitor-community/media) ; sinon le menu Partager */
  const MEDIA = () => { try { return Capacitor.isNativePlatform() && Capacitor.Plugins.Media && Capacitor.Plugins.Media.savePhoto ? Capacitor.Plugins.Media : null; } catch (e) { return null; } };
  const enDataUrl = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(blob); });
  const apercuHtml = v => `<img src="${v.url}" alt="Aperçu de ma story : mes dispos" draggable="false">`;
  async function prepare(q) {
    const j = ++ETAT.jeton, p = ETAT.p, deja = CACHE[cleC(q, p)];
    const montre = v => { ETAT.blob = v.blob; ETAT.blobs = v.blobs; ETAT.url = v.url; const zz = E.querySelector(".dsp-apercu"); if (zz) { const im = zz.querySelector("img");
        if (im) { if (im.getAttribute("src") !== v.url) im.src = v.url; } else zz.innerHTML = apercuHtml(v); zz.classList.remove("charge"); }
      const b = E.querySelector('[data-dsp="partage"]'); if (b) b.disabled = false; };
    if (deja) montre(deja); else { const z = E.querySelector(".dsp-apercu"); if (z) z.classList.add("charge"); const b = E.querySelector('[data-dsp="partage"]'); if (b) b.disabled = true; }
    try { const v = await obtenir(q, p); if (j === ETAT.jeton) montre(v); }
    catch (e) { console.error(e); if (j === ETAT.jeton && !deja) { const zz = E.querySelector(".dsp-apercu"); if (zz) { zz.classList.remove("charge"); zz.innerHTML = '<span class="dsp-oups">Oups, l’image n’a pas pu se faire.<br>Réessaie.</span>'; } } } }
  const copieTxt = u => RESA() === "insta" ? "<i></i>Tes clientes t’écriront en message privé" : u ? "<i></i>Ton lien de réservation est copié" : "Mets ton site en ligne pour avoir ton lien de réservation";
  /* le nom de ce qu'on montre : « 23 – 29 novembre · cette semaine », « Décembre · le mois prochain » */
  const nomSem = n => { const l = plusJours(lundiDe(new Date()), 7 * n), f = plusJours(l, 6);
    const t = l.getMonth() === f.getMonth() ? `${l.getDate()} – ${f.getDate()} ${MOIS[f.getMonth()]}` : `${l.getDate()} ${MOISC[l.getMonth()]} – ${f.getDate()} ${MOISC[f.getMonth()]}`;
    return `<b>${t}</b><small>${n === 0 ? "cette semaine" : n === 1 ? "semaine prochaine" : "dans " + n + " semaines"}</small>`; };
  /* les heures choisies : « 2 – 4 décembre · 4 heures choisies » */
  const nbH = n => n > 1 ? n + " heures" : "1 heure";
  const nomChoix = () => { const L = ETAT.choix || [], a = L[0] && L[0].d, z = L.length && L[L.length - 1].d; if (!a) return "";
    const t = memeJour(a, z) ? `${a.getDate()} ${MOIS[a.getMonth()]}` : a.getMonth() === z.getMonth() ? `${a.getDate()} – ${z.getDate()} ${MOIS[z.getMonth()]}` : `${a.getDate()} ${MOISC[a.getMonth()]} – ${z.getDate()} ${MOISC[z.getMonth()]}`;
    return `<b>${t}</b><small>${L.length > 1 ? nbH(L.length) + " choisies" : "l’heure choisie"}</small>`; };
  const modeDe = q => q.t === "mois" ? "mois" : q.t === "choix" ? "choix" : "sem";
  const nomQ = q => q.t === "choix" ? nomChoix() : q.t === "sem" ? nomSem(q.n || 0) : q.t === "mois" ? `<b>${nomMoisAn(q.n)}</b><small>${q.n === 0 ? "ce mois-ci" : q.n === 1 ? "le mois prochain" : "dans " + q.n + " mois"}</small>` : "";
  /* 29/11 : toucher le nom (« Janvier 2027 » ou la semaine) ouvre les 12 mois d'un coup, pour aller direct au mois voulu sans taper 10 fois sur › */
  const enTete = () => `<div class="dsp-bascule dsp-vues" role="tablist" aria-label="Semaine ou mois ?">${ETAT.choix ? `<button role="tab" data-dsp="mode" data-m="choix">${nbH(ETAT.choix.length)}</button>` : ""}<button role="tab" data-dsp="mode" data-m="sem">Semaine</button><button role="tab" data-dsp="mode" data-m="mois">Mois</button></div>
      <div class="dsp-sem"><button data-dsp="sav" aria-label="Avant">‹</button><button class="dsp-moisb" data-dsp="mmenu" aria-haspopup="listbox" aria-expanded="false" aria-label="Choisir le mois"></button><button data-dsp="sap" aria-label="Après">›</button></div>
      <div class="dsp-menu dsp-mm" role="listbox" aria-label="Quel mois ?"></div>`;
  const mmHtml = () => { const q = ETAT.q, cur = q.t === "mois" ? q.n || 0 : moisDeSem(q.n || 0), an0 = new Date().getFullYear();
    return Array.from({ length: NMOIS + 1 }, (_, n) => { const d = debMois(n), on = n === cur;
      return `<button role="option" data-dsp="mchoix" data-n="${n}" class="${on ? "on" : ""}" aria-selected="${on}"><b>${cap(MOIS[d.getMonth()])}</b>${d.getFullYear() !== an0 ? `<small>${d.getFullYear()}</small>` : ""}</button>`; }).join(""); };
  const majSem = () => { const q = ETAT.q;
    E.querySelectorAll('.dsp-vues [data-dsp="mode"]').forEach(b => { const on = b.dataset.m === modeDe(q); b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    const s = E.querySelector(".dsp-sem"); if (!s) return; s.querySelector(".dsp-moisb").innerHTML = nomQ(q); s.classList.toggle("choix", q.t === "choix");
    s.querySelector('[data-dsp="sav"]').disabled = !voisin(q, -1); s.querySelector('[data-dsp="sap"]').disabled = !voisin(q, 1); };
  /* 28/11 nuit (Marie : « Partager mes dispos aussi, mettre comme Mes dispos de l'autre », « Le haut, comme l'Agenda ») :
     plus de pastilles qui défilent ; « MES DISPOS » en petit, la prestation en majuscules espacées avec la petite flèche ⌄,
     la durée dessous ; la toucher = la liste des prestations dans un panneau, le reste se floute (comme mes-dispos.js) */
  const tete = () => { const P = prestas(), p = ETAT.p, seule = P.length < 2;
    return `<div class="dsp-tete"><h3>Mes dispos</h3>${p ? `<button class="dsp-presta${seule ? " seule" : ""}" data-dsp="pmenu" aria-haspopup="listbox" aria-expanded="false" aria-label="Changer de prestation"${seule ? " disabled" : ""}><b>${esc(p.nom)}</b></button><span class="dsp-dur">${duree(p.vraie)}</span>` : ""}</div>
      ${P.length > 1 ? `<div class="dsp-menu" role="listbox" aria-label="Pour quelle prestation ?">${P.map(x => `<button role="option" data-dsp="presta" data-nom="${esc(x.nom)}" class="${p && p.nom === x.nom ? "on" : ""}" aria-selected="${!!(p && p.nom === x.nom)}"><b>${esc(x.nom)}</b><small>${duree(x.vraie)}</small></button>`).join("")}</div>` : ""}`; };
  /* pmenu(true) : la liste des prestations ; pmenu(false) : ferme la liste ouverte, quelle qu'elle soit */
  const pmenu = on => { const d = E.querySelector(".fc .dsp"); if (!d) return;
    const t = d.querySelector(".dsp-tete"), l = d.querySelector(".dsp-menu:not(.dsp-mm)"), b = d.querySelector(".dsp-presta"), mb = d.querySelector(".dsp-moisb");
    if (mb) mb.setAttribute("aria-expanded", "false");
    if (!on || !l) { d.classList.remove("menu-on", "mm"); if (b) b.setAttribute("aria-expanded", "false"); return; }
    l.style.top = t.offsetTop + t.offsetHeight + 4 + "px";
    d.classList.remove("mm"); d.classList.add("menu-on"); if (b) b.setAttribute("aria-expanded", "true");
    const o = l.querySelector(".on"); if (o) o.scrollIntoView({ block: "nearest" }); };
  /* 29/11 : le panneau des 12 mois, sous le nom du mois (même verre que la liste des prestations, le reste flouté) */
  const mmenu = on => { const d = E.querySelector(".fc .dsp"); if (!d) return; const l = d.querySelector(".dsp-mm"), s = d.querySelector(".dsp-sem"), mb = d.querySelector(".dsp-moisb");
    if (!on || !l || !s) return pmenu(false);
    const b = d.querySelector(".dsp-presta"); if (b) b.setAttribute("aria-expanded", "false");
    l.innerHTML = mmHtml(); l.style.top = s.offsetTop + s.offsetHeight + 2 + "px";
    d.classList.add("mm", "menu-on"); if (mb) mb.setAttribute("aria-expanded", "true"); };
  /* toucher à côté de la liste la ferme, et rien d'autre (pas la fenêtre, pas le bouton touché dessous) */
  let avale = 0;
  addEventListener("pointerdown", e => { if (E.querySelector(".fc .dsp.menu-on") && !(e.target.closest && e.target.closest(".dsp-menu,.dsp-presta,.dsp-moisb"))) { e.preventDefault(); e.stopPropagation(); pmenu(false); avale = Date.now(); } }, true);
  addEventListener("click", e => { if (avale && Date.now() - avale < 700) { avale = 0; e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener("keydown", e => { if (e.key === "Escape" && E.querySelector(".fc .dsp.menu-on")) { e.stopPropagation(); pmenu(false); } }, true);
  /* changer de vue : l'image part du côté du doigt, la nouvelle arrive de l'autre côté */
  function versVue(q, sens) {
    const im = E.querySelector(".dsp-apercu img");
    if (!q || memeQ(q, ETAT.q)) { if (im) { im.style.transition = "transform .25s cubic-bezier(.2,.8,.2,1)"; im.style.transform = ""; } return; }
    ETAT.q = q; majSem();
    const go = () => { prepare(q).then(() => prechauffe(true, ETAT.p)); const i2 = E.querySelector(".dsp-apercu img"); if (!i2) return;
      i2.style.transition = "none"; i2.style.transform = `translateX(${sens * 70}%)`; i2.style.opacity = "0"; i2.getBoundingClientRect();
      i2.style.transition = "transform .28s cubic-bezier(.2,.8,.2,1),opacity .2s"; i2.style.transform = ""; i2.style.opacity = ""; };
    if (!im || !sens || matchMedia("(prefers-reduced-motion:reduce)").matches) return go();
    im.style.transition = "transform .16s ease-in,opacity .16s"; im.style.transform = `translateX(${-sens * 70}%)`; im.style.opacity = "0";
    setTimeout(go, 150); }
  function feuille(o) {
    o = o || {}; ecrit("loginail-dispos-vu", "1"); ETAT.blob = null; ETAT.blobs = null;
    /* depuis le rond « Mes dispos » de l'Agenda : SA semaine ; 29/11 : et si elle a touché des heures, seulement celles-là */
    ETAT.n0 = Math.max(0, Math.min(NSEM - 1, o.n || 0));
    ETAT.choix = o.choix && o.choix.length ? o.choix.map(x => ({ d: new Date(x.d), t: +x.t })).sort((a, b) => a.d - b.d || a.t - b.t) : null;
    ETAT.q = ETAT.choix ? { t: "choix" } : { t: "sem", n: ETAT.n0 };
    ETAT.p = (o.nom && prestas().find(p => p.nom === o.nom)) || laPresta();
    const u = lien(), c0 = CACHE[cleC(ETAT.q, ETAT.p)];
    ouvre(`<div class="dsp">${tete()}
      ${enTete()}
      <div class="dsp-apercu${c0 ? "" : " charge"}" aria-label="Glisse à gauche ou à droite pour changer">${c0 ? apercuHtml(c0) : ""}</div>
      <div class="dsp-resa"><span>Elles réservent</span><div class="dsp-bascule dsp-petit">${[["ligne", "En ligne"], ["insta", "Par Insta"]].map(([m, t]) => `<button data-dsp="resa" data-m="${m}" class="${RESA() === m ? "on" : ""}">${t}</button>`).join("")}</div></div>
      <button class="btn dsp-btn" data-dsp="partage"${c0 ? "" : " disabled"}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7.5 8.5L12 4l4.5 4.5"/><path d="M6 12v6.5A1.5 1.5 0 0 0 7.5 20h9a1.5 1.5 0 0 0 1.5-1.5V12"/></svg>Partager en story</button>
      ${!MEDIA() && peutPartager() ? `<div class="dsp-astuce">Puis touche « Enregistrer l’image »</div>` : ""}
      <div class="dsp-copie${u || RESA() === "insta" ? "" : " non"}" aria-live="polite">${copieTxt(u)}</div></div>`);
    E.querySelector(".feuille").classList.add("dsp-f"); majSem();
    if (u && RESA() === "ligne") copie().then(ok => { const m = E.querySelector(".dsp-copie"); if (m && !ok) { m.classList.add("attend"); m.innerHTML = "<i></i>Ton lien sera copié quand tu partageras"; } });
    prepare(ETAT.q).then(() => prechauffe(true, ETAT.p)); }
  /* 26/11 : le rond « Mes dispos » (mes-dispos.js) ouvre la story sur SA semaine et SA prestation */
  window.__dispoStory = (n, nom, choix) => feuille({ n: n || 0, nom, choix });
  /* 19/11 : « ?dispos=1 » ouvre directement « Mes dispos » (pour montrer les versions à Marie) */
  if (/[?&]dispos=1/.test(location.search)) document.addEventListener("loginail-pret", () => setTimeout(() => { try { feuille(); } catch (e) {} }, 1500), { once: true });
  /* l'appli ferme la feuille : on enlève notre marque */
  new MutationObserver(() => { if (!E.classList.contains("fe")) { const f = E.querySelector(".feuille.dsp-f"); if (f) f.classList.remove("dsp-f"); } }).observe(E, { attributes: true, attributeFilter: ["class"] });
  /* glisser l'image à gauche / à droite = la vue d'après / d'avant (l'image suit le doigt) */
  { let x0 = null, y0 = 0, dx = 0, hor = null, pid = null;
    const im = () => E.querySelector(".dsp-apercu img");
    E.addEventListener("pointerdown", e => { const z = e.target.closest && e.target.closest(".dsp-apercu"); if (!z || !im()) return; x0 = e.clientX; y0 = e.clientY; dx = 0; hor = null; pid = e.pointerId; }, true);
    E.addEventListener("pointermove", e => { if (x0 == null || e.pointerId !== pid) return; dx = e.clientX - x0; const dy = e.clientY - y0;
      if (hor == null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) hor = Math.abs(dx) > Math.abs(dy);
      if (!hor) return; e.preventDefault(); const bord = !voisin(ETAT.q, dx > 0 ? -1 : 1) ? .3 : 1, i = im();
      if (i) { i.style.transition = "none"; i.style.transform = `translateX(${dx * bord}px) rotate(${dx * bord / 60}deg)`; } }, { capture: true, passive: false });
    const fin = e => { if (x0 == null || (e && e.pointerId !== pid)) return; const d = dx, h = hor; x0 = null;
      if (!h) return; if (d < -50) versVue(voisin(ETAT.q, 1), 1); else if (d > 50) versVue(voisin(ETAT.q, -1), -1); else versVue(null, 0); };
    E.addEventListener("pointerup", fin, true); E.addEventListener("pointercancel", fin, true); }
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-dsp]"); if (!b) return; e.stopPropagation(); const k = b.dataset.dsp;
    if (k === "ouvre") return feuille();
    if (k === "sav" || k === "sap") { const d = k === "sap" ? 1 : -1; return versVue(voisin(ETAT.q, d), d); }
    if (k === "mode") { const m = b.dataset.m, m0 = modeDe(ETAT.q); if (m === m0) return; const ORD = ["choix", "sem", "mois"];
      /* Mois → ce mois-ci (ou le suivant si celui-ci finit dans moins de 7 jours) ; Semaine → cette semaine
         (29/11 : en venant des heures choisies, la semaine qu'elle regardait) ; « 4 heures » → ses heures choisies */
      return versVue(m === "choix" ? { t: "choix" } : m === "mois" ? { t: "mois", n: moisA() } : { t: "sem", n: m0 === "choix" ? ETAT.n0 || 0 : 0 }, ORD.indexOf(m) > ORD.indexOf(m0) ? 1 : -1); }
    if (k === "pmenu") { const d = E.querySelector(".fc .dsp"); return pmenu(!(d && d.classList.contains("menu-on") && !d.classList.contains("mm"))); }
    if (k === "mmenu") { if (ETAT.q.t === "choix") return; const d = E.querySelector(".fc .dsp"); return mmenu(!(d && d.classList.contains("mm"))); }
    if (k === "mchoix") { const n = +b.dataset.n || 0, q0 = ETAT.q; pmenu(false);
      /* en Mois : ce mois-là ; en Semaine : la 1re semaine de ce mois-là */
      const q = q0.t === "mois" ? { t: "mois", n } : { t: "sem", n: semDeMois(n) };
      return versVue(q, (q.n || 0) > (q0.n || 0) ? 1 : -1); }
    if (k === "presta") { const p = prestas().find(x => x.nom === b.dataset.nom); pmenu(false); if (!p || (ETAT.p && ETAT.p.nom === p.nom)) return; ETAT.p = p; ecrit(CLE_P, p.nom);
      b.parentElement.querySelectorAll("button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      const pb = E.querySelector(".dsp-presta b"), du = E.querySelector(".dsp-dur"); if (pb) pb.textContent = p.nom; if (du) du.textContent = duree(p.vraie);
      /* 29/11 : les heures choisies l'étaient pour l'autre prestation (sa durée) : on les oublie, retour à la semaine qu'elle regardait */
      if (ETAT.choix) { ETAT.choix = null; const tb = E.querySelector('.dsp-vues [data-m="choix"]'); if (tb) tb.remove(); if (ETAT.q.t === "choix") ETAT.q = { t: "sem", n: ETAT.n0 || 0 }; majSem(); }
      return prepare(ETAT.q).then(() => prechauffe(true, p)); }
    if (k === "resa") { const m = b.dataset.m; if (m === RESA()) return; ecrit("loginail-dispos-resa", m); b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
      const c = E.querySelector(".dsp-copie"), u = lien(); if (c) { c.classList.toggle("non", !u && m === "ligne"); c.classList.remove("attend"); c.innerHTML = copieTxt(u); }
      if (m === "ligne" && u) copie();
      prepare(ETAT.q); setTimeout(() => prechauffe(true, ETAT.p), 1500); return; }
    if (k === "partage") { if (!ETAT.blob) return;
      /* le lien d'abord (pendant que le toucher compte encore), puis le menu Partager du téléphone avec l'image */
      if (RESA() === "ligne") copie().then(ok => { const m = E.querySelector(".dsp-copie"); if (m && ok) { m.classList.remove("attend"); m.innerHTML = "<i></i>Ton lien de réservation est copié"; } });
      b.disabled = true; enregistre(ETAT.blobs || ETAT.blob, ETAT.q, ETAT.p).finally(() => { b.disabled = false; }); } }, true);
  const nomDe = (q, p) => {
    const d = q.t === "sem" ? plusJours(lundiDe(new Date()), 7 * (q.n || 0)) : q.t === "jours" ? new Date(q.d0) : new Date();
    const c0 = q.t === "choix" && ETAT.choix ? ETAT.choix[0].d : null;
    const nomF = (c0 ? `${nbH(ETAT.choix.length).replace(" ", "-")}-${c0.getDate()}-${MOIS[c0.getMonth()]}` : q.t === "mois" ? nomMois(q.n) : `${d.getDate()}-${MOIS[d.getMonth()]}`) + (p ? "-" + p.nom.toLowerCase().replace(/[^a-zà-ÿ0-9]+/g, "-").replace(/^-|-$/g, "") : "");
    return `mes-dispos-${nomF.normalize("NFD").replace(/[̀-ͯ]/g, "")}.jpg`; };
  /* l'image va dans Photos (appli iPhone) ; sinon le menu Partager du téléphone. Sert à « Partager en story » et à « Enregistrer l’image » (mes-dispos.js). */
  function enregistre(blob, q, p, fait) {
    /* 18/12 : plusieurs images (le mois en 2) : chacune dans Photos, dans l'ordre (-1, -2) ; sans l'appli, le menu Partager avec toutes */
    if (Array.isArray(blob) && blob.length > 1) return enregistrePlusieurs(blob, q, p, fait);
    if (Array.isArray(blob)) blob = blob[0];
    fait = fait || "Image enregistrée dans tes photos ✓";
    const nom = nomDe(q, p), M = MEDIA();
    if (!M) return Promise.resolve(partageFichier(blob, nom, "Image enregistrée ✓"));
    return enDataUrl(blob).then(u => M.savePhoto({ path: u, fileName: nom.replace(/\.jpg$/, "") }))
      .then(() => dit(fait))
      .catch(err => { const m = String((err && err.message) || err || "");
        if (/denied|refus|permission|authori/i.test(m)) dit("Autorise Loginail dans Réglages › Loginail › Photos");
        else partageFichier(blob, nom, "Image enregistrée ✓"); }); }
  async function enregistrePlusieurs(L, q, p, fait) {
    const base = nomDe(q, p).replace(/\.jpg$/, ""), M = MEDIA(), noms = L.map((b, i) => `${base}-${i + 1}.jpg`), n = L.length;
    const dit2 = f => dit((f || "Images enregistrées dans tes photos ✓").replace("Image enregistrée", n + " images enregistrées").replace("Dans tes photos", n + " images dans tes photos"));
    if (M) { try { for (let i = 0; i < n; i++) await M.savePhoto({ path: await enDataUrl(L[i]), fileName: noms[i].replace(/\.jpg$/, "") }); dit2(fait); return; }
      catch (err) { const m = String((err && err.message) || err || ""); if (/denied|refus|permission|authori/i.test(m)) { dit("Autorise Loginail dans Réglages › Loginail › Photos"); return; } } }
    try { const F = L.map((b, i) => new File([b], noms[i], { type: b.type })); if (navigator.canShare && navigator.canShare({ files: F })) { await navigator.share({ files: F, title: base }); return; } }
    catch (e) { if (e && e.name === "AbortError") return; }
    for (let i = 0; i < n; i++) await partageFichier(L[i], noms[i], i === n - 1 ? n + " images enregistrées ✓" : ""); }
  /* 29/11 (Marie : « Envoyer mes dispos » ou « Partager mes dispos » ; « partager, ça enregistre dans Photos ») :
     depuis le panneau « Mes dispos » de l'Agenda (bouton « Enregistrer l’image »), UN toucher = l'image de SA semaine et SA prestation va dans Photos, sans passer par l'aperçu.
     Le lien de réservation est copié en même temps (dans le toucher), pour le coller sur la story. */
  /* 29/11 (Marie : « oui, fais-le ») : si elle a touché des heures, l'image n'a QUE ces heures (1 heure = « Nouvelle dispo ») ; sinon toute la semaine */
  window.__dispoEnregistre = async (n, nom, choix, jr) => {
    const p = nom === "*toutes" ? null : (nom && prestas().find(x => x.nom === nom)) || laPresta();   /* 29/11 : « Toutes mes dispos » (mes-dispos.js) = sans prestation, durée habituelle */
    ETAT.choix = choix && choix.length ? choix.map(x => ({ d: new Date(x.d), t: +x.t })).sort((a, b) => a.d - b.d || a.t - b.t) : null;
    const q = ETAT.choix ? { t: "choix" } : jr ? { t: "jours", d0: +jr.d0, nb: Math.max(1, Math.min(7, jr.nb || 1)) } : { t: "sem", n: Math.max(0, Math.min(NSEM - 1, n || 0)) };
    const lienCopie = RESA() === "ligne" ? copie() : Promise.resolve(false);
    const v = await obtenir(q, p), ok = await lienCopie;
    return enregistre(v.blobs || v.blob, q, p, ok ? "Dans tes photos ✓ Ton lien est copié" : undefined); };
  /* 04/12 (corrections A-07 / A-21) : « Partager mes dispos » (v9-clientes.js) montre en aperçu L'IMAGE qui part (même fabrique, même cache),
     et partage le mois sans repasser par l'ancienne fenêtre. t = "sem" ou "mois", n = 0 (cette semaine / ce mois) ou 1 (la suivante) */
  window.__dispoImage = (t, n) => obtenir({ t, n: n || 0 }, laPresta());
  /* 05/12 (Marie : « des dispos qui sont toutes bleues ») : l'image déjà faite, tout de suite (sans relire l'agenda) ; null si pas encore faite */
  window.__dispoImageDeja = (t, n) => CACHE[cleC({ t, n: n || 0 }, laPresta())] || null;
  window.__dispoPartage = async (t, n) => { const q = { t, n: n || 0 }, p = lit(CLE_P, "") === "*toutes" ? null : laPresta(),   /* 06/12 : « Tout mon mois » depuis Mes dispos suit « Toutes mes dispos » */ lc = RESA() === "ligne" ? copie() : Promise.resolve(false);
    const v = await obtenir(q, p), ok = await lc; return enregistre(v.blobs || v.blob, q, p, ok ? "Dans tes photos ✓ Ton lien est copié" : undefined); };

  /* ---------- 6 · le bouton, tout en bas de l'Accueil (16/11, Marie : seulement dans l'Accueil, plus dans l'Agenda) ---------- */
  const vAcc = VUES.acc;
  VUES.acc = () => { const h = vAcc(); setTimeout(() => { if (window.F100) prechauffe(false); }, 1200);   /* 04/12 (T-30) : préparée d'avance seulement si les fonds sont déjà là (plus 2,77 Mo au 1er écran) */   /* 19/11 : les images se préparent pendant qu'elle regarde l'Accueil */
    const neuf = lit("loginail-dispos-vu", "") !== "1", s = (() => { try { return site(); } catch (e) { return { fond: null }; } })();
    const vig = s.fond ? `<span class="dsp-vig f100" aria-hidden="true">${s.fond.base === SITE ? s.fond.html.replace(/url\((?!['"]?(data:|https?:))(['"]?)/g, "url($2" + SITE) : s.fond.html}<i></i></span>` : '<span class="dsp-vig" aria-hidden="true"><i></i></span>';
    return h + `<button class="dsp-ouvre" data-dsp="ouvre">${neuf ? '<span class="dsp-neuf">nouveau</span>' : ""}${vig}<span class="dsp-t"><b>Partager mes dispos</b><small>Ta story de la semaine ou du mois, en 1 clic</small></span><span class="dsp-fl" aria-hidden="true">›</span></button>`; };
  /* la vignette montre son fond : on charge les fonds une fois, puis on redessine l'accueil s'il est ouvert */
  /* 04/12 (T-30) : plus chargés dès l'ouverture ; quand les fonds arrivent (Mon site, Partager mes dispos), l'Accueil se redessine */
  addEventListener("f100", () => { if (S.onglet === "acc" && E.querySelector(".ong") && !E.classList.contains("fe")) try { rendu(); } catch (e) {} });

  const st = document.createElement("style");
  st.textContent = `
#E .dsp-ouvre{position:relative;display:flex;align-items:center;gap:12px;width:100%;margin:26px 0 8px;padding:12px 14px;border-radius:18px;background:#fff;border:1px solid color-mix(in srgb,var(--v-acc) 35%,transparent);box-shadow:0 14px 30px -20px color-mix(in srgb,var(--v-fonce,#2A1B1E) 55%,transparent);font:inherit;text-align:left;color:inherit;cursor:pointer;transition:transform .12s}
#E .dsp-ouvre:active{transform:scale(.98)}
#E .dsp-ouvre .dsp-t{flex:1;min-width:0}
#E .dsp-ouvre b{display:block;font-weight:500;font-size:15px;color:var(--v-encre,#1E1C1B)}
#E .dsp-ouvre small{display:block;font-size:12.5px;color:var(--gris);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .dsp-fl{color:var(--v-acc);font-size:20px;flex:none}
#E .dsp-neuf{position:absolute;top:-9px;right:14px;font-size:10.5px;letter-spacing:.04em;background:var(--v-acc);color:#fff;border-radius:99px;padding:2px 8px;line-height:1.4}
#E .dsp-vig{position:relative;width:34px;height:52px;border-radius:8px;flex:none;overflow:hidden;background:linear-gradient(160deg,var(--v-h1,#F2D7D6),var(--v-acc,#B5475E));box-shadow:0 4px 10px -4px rgba(0,0,0,.35);animation:dspSouffle 2.6s ease-in-out infinite}
#E .dsp-vig>.tuile{position:absolute;inset:0;width:auto;height:auto;border-radius:0;background-size:cover}
#E .dsp-vig>i{position:absolute;inset:8px 5px;border-radius:4px;background:rgba(255,255,255,.85);z-index:2}
@keyframes dspSouffle{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(3deg) translateY(-2px)}}
#E .feuille.dsp-f{max-height:calc(100% - 40px)}
#E .dsp{position:relative}
/* 29/11 (Marie : « encore le même souci ») : le haut « MES DISPOS / prestation » passait par-dessus la croix × : la toucher ne fermait pas (comme mes-dispos.js) */
#E .feuille.dsp-f .fe-x{z-index:8}
#E .dsp-tete{display:flex;flex-direction:column;align-items:center;text-align:center;padding:2px 34px 0}
#E .dsp h3{margin:0;font:500 11.5px/1.2 Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gris);text-align:center}   /* 28/11 nuit : comme le rond « Mes dispos » de l'Agenda */
#E .dsp-presta{max-width:100%;margin-top:8px;padding:4px;border:0;background:none;cursor:pointer;font:500 19px/1.25 Jost,sans-serif;color:var(--v-acc,#B5475E);letter-spacing:.16em;text-transform:uppercase;text-wrap:balance;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;transition:opacity .12s}
#E .dsp-presta:active{opacity:.55}
#E .dsp-presta b{font-weight:500}
#E .dsp-presta b::after{content:"";display:inline-block;width:11px;height:11px;margin-left:4px;vertical-align:.1em;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .2s}
#E .dsp.menu-on .dsp-presta b::after{transform:rotate(180deg)}
#E .dsp-presta.seule b::after{display:none}
#E .dsp-presta:disabled{cursor:default;opacity:1}
#E .dsp-dur{margin-top:2px;font-size:13px;font-weight:500;color:var(--v-fonce)}
#E .dsp-menu{position:absolute;left:0;right:0;top:90px;z-index:6;max-height:min(62vh,400px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:8px;border-radius:26px;background:#FFFDFC;border:1px solid rgba(255,255,255,.95);box-shadow:0 30px 60px -24px rgba(80,30,40,.45),0 0 0 1px rgba(30,28,27,.05);transform-origin:50% 0;opacity:0;transform:translateY(-8px) scale(.96);visibility:hidden;pointer-events:none;transition:opacity .16s ease-in,transform .16s ease-in,visibility 0s .16s}
#E .dsp-menu::-webkit-scrollbar{display:none}
#E .dsp.menu-on .dsp-menu{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .22s cubic-bezier(.2,.9,.25,1),transform .22s cubic-bezier(.2,.9,.25,1)}
#E .dsp-menu button{display:flex;justify-content:space-between;align-items:center;gap:12px;width:100%;min-height:52px;padding:6px 16px;border:0;border-radius:18px;background:none;font:inherit;font-size:15.5px;line-height:1.2;text-align:left;cursor:pointer;transition:background .15s,transform .1s}
#E .dsp-menu button b{min-width:0;font-weight:500;color:var(--v-fonce)}
#E .dsp-menu button small{flex:none;font-size:13px;color:#7A716B}
#E .dsp-menu button.on{background:var(--v-h2,#F6E1E5)}
#E .dsp-menu button.on b,#E .dsp-menu button.on small{color:var(--v-acc,#B5475E)}
#E .dsp-menu button:active{transform:scale(.97)}
#E .dsp>*:not(.dsp-tete):not(.dsp-menu){transition:filter .2s,opacity .2s}
#E .dsp.menu-on>*:not(.dsp-tete):not(.dsp-menu){filter:blur(3px);opacity:.5;pointer-events:none}
#E .dsp-resa{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 12px;font-size:13px;color:var(--gris)}
#E .dsp-bascule.dsp-petit{margin:0;flex:none;width:200px}#E .dsp-bascule.dsp-petit button{height:32px;font-size:13px}
#E .dsp-bascule{display:flex;background:color-mix(in srgb,var(--v-rose,#F5E6E4) 70%,#E9E2DC);border-radius:99px;padding:3px;margin:12px 0 14px}
#E .dsp-bascule button{flex:1;min-width:0;padding:0 4px;white-space:nowrap;height:36px;border:0;border-radius:99px;background:transparent;font:inherit;font-size:13.5px;color:var(--gris);cursor:pointer;transition:background .2s,color .2s,box-shadow .2s}
#E .dsp-bascule button.on{background:#fff;color:var(--v-fonce);box-shadow:0 2px 8px -4px rgba(0,0,0,.3)}
#E .dsp-apercu{position:relative;width:min(206px,52vw);aspect-ratio:9/16;margin:0 auto 16px;border-radius:14px;overflow:hidden;background:linear-gradient(160deg,var(--v-h1,#F2D7D6),var(--v-h2,#F7ECEA));box-shadow:0 18px 34px -16px rgba(42,27,30,.5)}
#E .dsp-apercu img{display:block;width:100%;height:100%;animation:dspArrive .3s ease both}
#E .dsp-apercu.charge img{opacity:.45;transition:opacity .2s}
#E .dsp-apercu.charge::after{content:"";position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:2.5px solid rgba(255,255,255,.9);border-top-color:var(--v-acc);animation:dspTourne .8s linear infinite}
#E .dsp-astuce{text-align:center;font-size:12.5px;color:var(--gris);margin:-4px 0 6px}
#E .dsp-oups{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:16px;font-size:13px;color:var(--gris)}
@keyframes dspArrive{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
@keyframes dspTourne{to{transform:rotate(360deg)}}
#E .dsp-btn{display:flex;align-items:center;justify-content:center;gap:10px;background:var(--v-acc,#B5475E);transition:opacity .2s,transform .12s}
#E .dsp-btn:disabled{opacity:.55}
#E .dsp-copie{display:flex;align-items:center;justify-content:center;gap:8px;font-size:12.5px;color:#2E6B4F;margin-top:12px;text-align:center}
#E .dsp-copie i{width:7px;height:7px;border-radius:50%;background:#3D8B66;flex:none}
#E .dsp-copie.non,#E .dsp-copie.attend{color:var(--gris)}#E .dsp-copie.attend i{background:#C9BFB6}
#E .dsp-sem button:active{transform:scale(.96)}
#E .dsp-sem{display:flex;align-items:center;justify-content:space-between;margin:2px 0 8px}
#E .dsp-sem div{text-align:center;line-height:1.15}
#E .dsp-sem b{display:block;font-size:15.5px;font-weight:500;color:var(--v-fonce)}
#E .dsp-sem small{color:var(--v-acc);font-size:12.5px}
#E .dsp-sem button{width:44px;height:44px;border:0;border-radius:50%;background:none;font:inherit;font-size:26px;line-height:1;color:var(--v-fonce);cursor:pointer;transition:opacity .2s,transform .12s}
#E .dsp-sem button:disabled{opacity:.22;cursor:default}
#E .dsp-sem .dsp-moisb{flex:1;min-width:0;width:auto;height:auto;min-height:44px;padding:3px 6px;border-radius:14px;font-size:inherit;text-align:center;line-height:1.15;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
#E .dsp-sem .dsp-moisb:active{transform:scale(.97);opacity:.6}
#E .dsp-moisb b::after{content:"";display:inline-block;width:9px;height:9px;margin-left:5px;vertical-align:.12em;background:currentColor;opacity:.7;transition:transform .2s;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 5l5 5 5-5' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
#E .dsp.mm .dsp-moisb b::after{transform:rotate(180deg)}
#E .dsp-sem.choix .dsp-moisb b::after{display:none}#E .dsp-sem.choix .dsp-moisb{pointer-events:none}
#E .dsp-mm{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;max-height:none}
#E .dsp-mm button{flex-direction:column;justify-content:center;align-items:center;gap:1px;min-height:54px;padding:6px 2px;text-align:center}
#E .dsp-mm button small{font-size:11.5px}
#E .dsp.menu-on.mm .dsp-menu:not(.dsp-mm),#E .dsp.menu-on:not(.mm) .dsp-mm{opacity:0;visibility:hidden;pointer-events:none;transition:none}
#E .dsp.menu-on.mm>.dsp-sem{filter:none;opacity:1;pointer-events:auto}
#E .dsp-vues{margin:10px 0 6px}
#E .dsp-apercu{touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
#E .dsp-apercu img{-webkit-user-drag:none;will-change:transform}
@media (max-height:780px){#E .dsp-apercu{width:min(178px,46vw);margin-bottom:12px}#E .dsp-presta{font-size:17.5px;margin-top:4px}}
@media (max-height:620px){#E .dsp-apercu{width:min(140px,40vw)}}
@media (prefers-reduced-motion:reduce){#E .dsp-vig,#E .dsp-apercu img,#E .dsp-apercu.charge::after{animation:none}}`;
  document.head.appendChild(st);
})();
