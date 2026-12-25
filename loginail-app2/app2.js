/* Loginail · la vraie appli, version 2 (06/11) : le design de la démo + les vraies données du coffre.
   Étape 1 : connexion, accueil, agenda façon papier, fiche rendez-vous, nouveau rendez-vous, clientes, mon site, réglages. */
const sb = window.SB_DEMO || supabase.createClient("https://scfhaombuptmrlkdhcsl.supabase.co", "sb_publishable_lYx1ZH0k3EFrUhZ3v0W8gw_yhGPOhbq", { auth: { persistSession: true, detectSessionInUrl: true } });
const E = document.getElementById("E");
const $ = (q, z) => (z || document).querySelector(q);
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const JOURS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"], COURT = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const hm = d => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
const euros = n => { if (n == null) return ""; const v = Math.round(n * 100) / 100; return (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", ",")) + " €"; };   /* 09/12 (Marie : « Oui, corrige ») : les centimes toujours à 2 chiffres, « 640,50 € » et plus « 640,5 € » */
const duree = m => m < 60 ? m + " min" : Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
const plusJours = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const lundiDe = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; };
const memeJour = (a, b) => a.toDateString() === b.toDateString();
const nomCli = c => c ? [c.prenom, c.nom].filter(Boolean).join(" ") : "";
/* 17/12 (Marie : « au lieu de lui mettre le J, je mets le K vu que c'est à côté […] afficher en mode vous vouliez plutôt dire ») :
   quand ce qu'elle tape ne trouve AUCUNE fiche, « Tu voulais dire ? » propose les fiches presque pareilles (3 au plus).
   Une lettre voisine sur le clavier de l'iPhone (AZERTY) compte pour une demi-faute, deux lettres inversées (« Mraie ») pour 3/4,
   une lettre en trop, en moins ou autre pour une faute. On compare au début de chaque mot du nom (elle n'a pas fini de taper).
   Autorisé : 1 faute de 4 à 7 lettres, 2 à partir de 8 ; rien avant 4 lettres ni si elle tape un numéro.
   Sert à Clientèle (app2.js), Nouveau rendez-vous (nouveau-rdv.js) et Liste d'attente (attente-pro.js). */
const presque = (() => {
  const plat = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/^@+/, "").trim();
  const pos = {}; ["azertyuiop", "qsdfghjklm", "wxcvbn"].forEach((l, r) => [...l].forEach((c, i) => pos[c] = [r, i]));
  const voisin = (a, b) => { const x = pos[a], y = pos[b]; return !!(x && y && Math.abs(x[0] - y[0]) <= 1 && Math.abs(x[1] - y[1]) <= 1); };
  const dist = (a, b) => {   /* distance « à la main » : remplacer, ajouter, enlever, inverser */
    const m = a.length, n = b.length, d = []; for (let i = 0; i <= m; i++) { d[i] = [i]; } for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      const s = a[i - 1] === b[j - 1] ? 0 : voisin(a[i - 1], b[j - 1]) ? .5 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + s);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + .75);
    }
    return d[m][n]; };
  return (q, liste) => {
    const t = plat(q).replace(/\s+/g, " "); if (t.length < 4 || /\d/.test(t)) return [];
    const ok = t.replace(/ /g, "").length >= 8 ? 2 : t.replace(/ /g, "").length >= 4 ? 1 : 0; if (!ok) return [];
    const note = c => { const nom = plat(nomCli(c)), bouts = [nom, ...nom.split(/[\s-]+/)]; let best = 9;
      for (const w of bouts) for (const k of [t.length - 1, t.length, t.length + 1]) if (k > 0) best = Math.min(best, dist(t, w.slice(0, k)));
      return best; };
    return (liste || []).map(c => ({ c, n: note(c) })).filter(x => x.n > 0 && x.n <= ok)
      .sort((x, y) => x.n - y.n || nomCli(x.c).localeCompare(nomCli(y.c), "fr")).slice(0, 3).map(x => x.c); };
})();
/* 21/11 (Marie) : l'Instagram de la cliente, gardé sans le @ ni l'adresse (« @lea.nails », « instagram.com/lea.nails/ » → « lea.nails ») */
const igPropre = v => String(v || "").trim().replace(/^@+/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@+/, "").replace(/[/?#].*$/, "").replace(/\s+/g, "").toLowerCase();
const I = {
  acc: '<svg viewBox="0 0 24 24"><path d="M4 11l8-6.5 8 6.5V20H4z"/></svg>',
  ag: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  cl: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/></svg>',
  si: '<svg viewBox="0 0 24 24"><rect x="6" y="2.8" width="12" height="18.4" rx="3"/><path d="M10.5 18h3"/></svg>',
  re: '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
  lo: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>',
  tel: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
  msg: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z"/></svg>' };
/* 30/11 (D174, Marie : « plus comme Apple, plus rond ») : les icônes de la barre du bas, traits ronds ; l'onglet choisi montre la version PLEINE (.ic-p), les autres le trait (.ic-t). Clientes = 2 personnes. */
const T = 'fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"';
const P = 'fill="currentColor" fill-rule="evenodd"';
const ICO_BAS = {
  acc: [`<path ${T} d="M4 10.4 11.1 4.5a1.4 1.4 0 0 1 1.8 0L20 10.4V19a2 2 0 0 1-2 2h-3.3v-5a1 1 0 0 0-1-1h-3.4a1 1 0 0 0-1 1v5H6a2 2 0 0 1-2-2z"/>`,
        `<path ${P} d="M4 10.4 11.1 4.5a1.4 1.4 0 0 1 1.8 0L20 10.4V19a2 2 0 0 1-2 2h-3.3v-5a1 1 0 0 0-1-1h-3.4a1 1 0 0 0-1 1v5H6a2 2 0 0 1-2-2z"/>`],
  ag:  [`<g ${T}><rect x="3.5" y="5" width="17" height="15.5" rx="4"/><path d="M3.5 9.8h17M8 3v3.6M16 3v3.6"/></g><g fill="currentColor"><circle cx="8.3" cy="13.6" r="1.1"/><circle cx="12" cy="13.6" r="1.1"/><circle cx="15.7" cy="13.6" r="1.1"/><circle cx="8.3" cy="17" r="1.1"/><circle cx="12" cy="17" r="1.1"/></g>`,
        `<path ${P} d="M7.5 5V3.6a.95.95 0 0 1 1.9 0V5h5.2V3.6a.95.95 0 0 1 1.9 0V5h.5a4 4 0 0 1 4 4v7.5a4 4 0 0 1-4 4h-10a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4zM4.5 10.4v6.1a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-6.1z M8.3 12.5a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z M12 12.5a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z M15.7 12.5a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z M8.3 15.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z M12 15.9a1.1 1.1 0 1 0 0 2.2a1.1 1.1 0 1 0 0-2.2z"/>`],
  cl:  [`<g ${T}><circle cx="9" cy="8.6" r="3.3"/><path d="M3.2 19.6c.6-3.4 3-5.3 5.8-5.3s5.2 1.9 5.8 5.3"/><path d="M15.4 5.6a3 3 0 0 1 0 5.8M17.4 14.6c1.8.6 3 2.2 3.4 4.6"/></g>`,
        `<g ${P}><circle cx="9" cy="8.6" r="3.6"/><path d="M2.6 19.3c.6-3.6 3.2-5.7 6.4-5.7s5.8 2.1 6.4 5.7a1.1 1.1 0 0 1-1.1 1.3H3.7a1.1 1.1 0 0 1-1.1-1.3z"/><path d="M15.6 5.1a3.6 3.6 0 0 1 0 7c-.6.1-.9-.6-.5-1a4.6 4.6 0 0 0 0-5c-.4-.4-.1-1.1.5-1z M17.6 14c2.2.6 3.6 2.4 4 5.1a1.1 1.1 0 0 1-1.1 1.4h-2.2c.4-2.4-.3-4.6-1.6-6-.3-.3 0-.6.9-.5z"/></g>`],
  si:  [`<g ${T}><rect x="6.3" y="2.6" width="11.4" height="18.8" rx="3.3"/><path d="M10.6 18h2.8"/></g>`,
        `<path ${P} d="M9.6 2.6h4.8a3.3 3.3 0 0 1 3.3 3.3v12.2a3.3 3.3 0 0 1-3.3 3.3H9.6a3.3 3.3 0 0 1-3.3-3.3V5.9a3.3 3.3 0 0 1 3.3-3.3z M10.6 17.1a.9.9 0 0 0 0 1.8h2.8a.9.9 0 0 0 0-1.8z"/>`],
  re:  [`<g ${T}><path d="M12.2 2.8h-.4a1.8 1.8 0 0 0-1.8 1.8v.2a1.8 1.8 0 0 1-.9 1.5l-.4.2a1.8 1.8 0 0 1-1.8 0l-.2-.1a1.8 1.8 0 0 0-2.4.7l-.2.3a1.8 1.8 0 0 0 .7 2.4l.2.1a1.8 1.8 0 0 1 .9 1.6v.5a1.8 1.8 0 0 1-.9 1.6l-.2.1a1.8 1.8 0 0 0-.7 2.4l.2.3a1.8 1.8 0 0 0 2.4.7l.2-.1a1.8 1.8 0 0 1 1.8 0l.4.2a1.8 1.8 0 0 1 .9 1.5v.2a1.8 1.8 0 0 0 1.8 1.8h.4a1.8 1.8 0 0 0 1.8-1.8v-.2a1.8 1.8 0 0 1 .9-1.5l.4-.2a1.8 1.8 0 0 1 1.8 0l.2.1a1.8 1.8 0 0 0 2.4-.7l.2-.3a1.8 1.8 0 0 0-.7-2.4l-.2-.1a1.8 1.8 0 0 1-.9-1.6v-.5a1.8 1.8 0 0 1 .9-1.6l.2-.1a1.8 1.8 0 0 0 .7-2.4l-.2-.3a1.8 1.8 0 0 0-2.4-.7l-.2.1a1.8 1.8 0 0 1-1.8 0l-.4-.2a1.8 1.8 0 0 1-.9-1.5v-.2a1.8 1.8 0 0 0-1.8-1.8z"/><circle cx="12" cy="12" r="2.8"/></g>`,
        `<path ${P} d="M12.2 2.8h-.4a1.8 1.8 0 0 0-1.8 1.8v.2a1.8 1.8 0 0 1-.9 1.5l-.4.2a1.8 1.8 0 0 1-1.8 0l-.2-.1a1.8 1.8 0 0 0-2.4.7l-.2.3a1.8 1.8 0 0 0 .7 2.4l.2.1a1.8 1.8 0 0 1 .9 1.6v.5a1.8 1.8 0 0 1-.9 1.6l-.2.1a1.8 1.8 0 0 0-.7 2.4l.2.3a1.8 1.8 0 0 0 2.4.7l.2-.1a1.8 1.8 0 0 1 1.8 0l.4.2a1.8 1.8 0 0 1 .9 1.5v.2a1.8 1.8 0 0 0 1.8 1.8h.4a1.8 1.8 0 0 0 1.8-1.8v-.2a1.8 1.8 0 0 1 .9-1.5l.4-.2a1.8 1.8 0 0 1 1.8 0l.2.1a1.8 1.8 0 0 0 2.4-.7l.2-.3a1.8 1.8 0 0 0-.7-2.4l-.2-.1a1.8 1.8 0 0 1-.9-1.6v-.5a1.8 1.8 0 0 1 .9-1.6l.2-.1a1.8 1.8 0 0 0 .7-2.4l-.2-.3a1.8 1.8 0 0 0-2.4-.7l-.2.1a1.8 1.8 0 0 1-1.8 0l-.4-.2a1.8 1.8 0 0 1-.9-1.5v-.2a1.8 1.8 0 0 0-1.8-1.8z M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z"/>`]
};
const icoBas = k => `<svg class="ic-t" viewBox="0 0 24 24" aria-hidden="true">${ICO_BAS[k][0]}</svg><svg class="ic-p" viewBox="0 0 24 24" aria-hidden="true">${ICO_BAS[k][1]}</svg>`;
const ONG = [["acc", "Accueil"], ["ag", "Planning"], ["cl", "Clientèle"], ["si", "Mon site"], ["re", "Réglages"]];
const S = { user: null, profil: {}, prestations: [], clientes: [], rdv: [], site: null, onglet: "acc", lundi: lundiDe(new Date()), jour: new Date(), cherche: "", vis: {}, tri: (() => { try { return localStorage.getItem("loginail-tri") || "az"; } catch (e) { return "az"; } })() };
let OUV = 8 * 60, FERM = 20 * 60; const R = 30;
/* les modules « Mon site » de la démo (style, contenu, photos, légal…) s'appuient sur ces trois-là */
const MSF = {}, MS = {}, croix = "";
/* tout ce que ces modules enregistrent (dans le brouillon du téléphone) part aussi dans le coffre */
const _setItem = Storage.prototype.setItem;
Storage.prototype.setItem = function (k, v) { _setItem.call(this, k, v); if (this === localStorage && k === "loginail-brouillon" && !window.__pasSync) pousseSite(); };
/* les changements faits dans le site ouvert en grand (même appareil) partent aussi dans le coffre */
addEventListener("storage", e => { if (e.key === "loginail-brouillon") pousseSite(); });
addEventListener("message", m => { if (m.data === "loginail-site-enregistre") pousseSite(); });
/* 22/11 (liste unique) : une modification pas encore partie n'est jamais écrasée par un rechargement.
   _aEnvoyer = le compte dont le brouillon attend de partir (jamais envoyé dans un autre compte) ; _version = chaque modification. */
let _tp, _aEnvoyer = null, _version = 0, _envoi = Promise.resolve();
/* 25/12 (Marie : « j'ai ouvert des mois et ça a relancé Loginail ») : si l'iPhone coupe la page juste après un réglage, il n'était pas encore parti (0,7 s d'attente) et l'appli, en se rouvrant,
   reprenait l'ancien réglage du serveur : le mois qu'elle venait d'ouvrir était perdu. Un petit mot « ça attend de partir » reste dans le téléphone jusqu'à l'envoi ;
   à l'ouverture (10 min au plus, même compte), c'est la copie du téléphone qui gagne, et elle part. */
const ATTEND = "loginail-attend", noteAttend = u => { try { if (window.SB_DEMO) return; if (u) _setItem.call(localStorage, ATTEND, JSON.stringify({ u, t: Date.now() })); else localStorage.removeItem(ATTEND); } catch (e) {} };
const reprendAttend = () => { try { const o = JSON.parse(localStorage.getItem(ATTEND) || "null"); if (!o) return false; if (S.user && o.u === S.user.id && Date.now() - o.t < 6e5 && (brouillon() || {}).nom) { if (!_aEnvoyer) { _aEnvoyer = o.u; _version++; } return true; } noteAttend(); } catch (e) {} return false; };
const envoieSite = () => { clearTimeout(_tp); return _envoi = _envoi.then(async () => {
  if (!_aEnvoyer || !S.user) return;
  if (_aEnvoyer !== S.user.id) { _aEnvoyer = null; return; }
  if (!S.site) return; const d = brouillon(); if (!d) return;
  delete d.univers; delete d.exempleFictif; delete d._charmsU;
  const qui = S.user.id; _aEnvoyer = null; let error;
  try { ({ error } = await sb.from("sites").update({ donnees: d, maj: new Date().toISOString() }).eq("pro_id", qui)); } catch (e) { error = e; }
  if (error) { _aEnvoyer = qui; console.error(error); dit("Pas enregistré en ligne, réessaie"); } else { if (!_aEnvoyer) noteAttend(); if (S.site) S.site.donnees = d; }
}).catch(e => console.error(e)); };
const pousseSite = () => { if (!S.user || !S.site) return; _aEnvoyer = S.user.id; noteAttend(_aEnvoyer); _version++; clearTimeout(_tp); _tp = setTimeout(envoieSite, 700); };
addEventListener("online", () => envoieSite());
/* elle quitte l'appli juste après un changement : on envoie tout de suite, sans attendre les 700 ms */
document.addEventListener("visibilitychange", () => { if (document.hidden && _aEnvoyer) envoieSite(); });
addEventListener("pagehide", () => { if (_aEnvoyer) envoieSite(); }); /* l'agenda papier : 8 h → 20 h, 30 px par demi-heure */

/* ---------- le squelette (comme la démo) ---------- */
function squelette() {
  E.innerHTML = ONG.map(o => `<div class="vue" data-p="${o[0]}"></div>`).join("")
    + `<nav class="ong o1">${ONG.map(o => `<button data-go="${o[0]}">${icoBas(o[0])}<span>${o[1]}</span></button>`).join("")}</nav>`
    + '<div class="voile" data-a="fermer"></div><div class="feuille"><div class="poig"></div><div class="fc"></div></div><div class="toast"></div>';
}
/* 13/11 (Apple) : sur iPhone, un fichier ne se télécharge pas : on l'ouvre avec « Partager » (Enregistrer dans Fichiers, Mail…) */
async function partageFichier(blob, nom, fait) { try { const f = new File([blob], nom, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: nom }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
  /* 16/11 (Apple) : dans l'appli iPhone, un lien de téléchargement ne fait rien → on ne dit jamais « téléchargé ✓ » si ce n'est pas vrai */
  if (!/^https?:$/.test(location.protocol)) { dit("Partage impossible : demande le fichier via l’aide."); return; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom; document.body.appendChild(a); a.click(); a.remove(); dit(fait); }
let dit = t => { const z = $(".toast", E); if (!z) return; z.textContent = t; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 2200); };
/* 18/11 (Marie, D4 + D5) : l'adresse qu'on partage. Son .fr dès qu'il est en service (après le 1er paiement) ; sinon, pendant le mois offert, loginail.fr/nom-du-salon */
const lienDuSite = st => { if (!st || !st.slug) return ""; const d = String((st.donnees && st.donnees.domaine) || "").trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, ""); return /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d) ? "https://" + d : "https://loginail.fr/" + st.slug; };
/* 16/12 (Marie : « nouveau bug », ‹ et × coupés au bord, ‹ collée au nom) : une fenêtre neuve repart d'une boîte propre. Avant, la boîte gardait
   les marques de la fenêtre d'avant (v9-fc de la fiche d'une cliente, v9-mod de Modifier…) : fiche → ‹ → rendez-vous = la croix mesurée avec
   les bords de la fiche, collée au bord droit ; puis la fiche suivante mesurée avec ceux du rendez-vous. */
const ouvre = h => { const fc = $(".feuille .fc", E); fc.className = "fc"; for (const k of Object.keys(fc.dataset)) delete fc.dataset[k]; fc.removeAttribute("style"); fc.innerHTML = '<button class="fe-x" data-a="fermer" aria-label="Fermer">×</button>' + h; E.classList.add("fe"); $(".feuille", E).scrollTop = 0; };
/* 21/11 (Marie, iPhone : « j'ai ajouté une cliente, je ne peux plus aller sur Clientes ») : sur iPhone, toucher « Ajouter » ne quitte pas la case
   où on écrivait ; la fenêtre partait avec la case encore active (clavier, écran décalé, touchers à côté). On quitte la case et on remet l'écran en place. */
const ecranEnPlace = () => setTimeout(() => { const a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) return; if (window.scrollX || window.scrollY) window.scrollTo(0, 0); }, 120);
/* 02/12 (Marie : « quand je ferme Modifier, je veux être de retour sur le rendez-vous, pas que ça ferme tout ») :
   une fenêtre ouverte DEPUIS une autre porte un petit repère <i data-retour="rdv:…"> ou "cli:…" ; la croix, le voile ou le glissé vers le bas
   ramènent alors à la fenêtre d'avant au lieu de tout fermer. */
function fermeOuRetour() {
  const m = E.classList.contains("fe") && $(".feuille .fc [data-retour]", E), v = m ? String(m.dataset.retour).split(":") : [];
  if (v[0] === "rdv" && (S.rdv || []).concat(S.cloche || []).some(x => x.id === v[1])) return feuilleRdv(v[1]);
  if (v[0] === "cli" && (S.clientes || []).some(c => c.id === v[1])) return feuilleCliente(v[1]);
  ferme();
}
const ferme = () => { const a = document.activeElement; if (a && a.closest && a.closest(".feuille") && a.blur) a.blur(); E.classList.remove("fe"); ecranEnPlace(); };
if (matchMedia("(pointer:coarse)").matches) document.addEventListener("focusout", ecranEnPlace);
/* 21/11 (Marie) : quand on part sur une autre appli (Insta…) et qu'on revient, le clavier ne se rouvre plus tout seul par-dessus ce qu'on écrivait */
document.addEventListener("visibilitychange", () => { if (document.hidden && document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
/* 21/11 (Marie) : la case Instagram commence déjà par « @ » ; si elle n’écrit rien, le « @ » seul s’efface */
document.addEventListener("focusin", e => { const i = e.target; if (i && i.id === "c-ig" && !i.value) { i.value = "@"; setTimeout(() => { try { i.setSelectionRange(1, 1); } catch (x) {} }, 0); } });
document.addEventListener("focusout", e => { const i = e.target; if (i && i.id === "c-ig" && i.value.trim() === "@") i.value = ""; });
document.addEventListener("input", e => { const i = e.target; if (i && i.id === "c-ig" && /^@@/.test(i.value)) { i.value = i.value.replace(/^@+/, "@"); } });   /* 21/11 : « @ » déjà mis + « @ » tapé = un seul */
const majMots = s => String(s || "").replace(/(^|[\s'’-])(\p{Ll})/gu, (x, a, b) => a + b.toUpperCase());
const oups = e => { console.error(e); dit("Oups, ça n’a pas marché. Réessaie."); };
const tete = (t, s, d) => `<div class="tete"><div><small>${s || ""}</small><h1>${t}</h1></div>${d || ""}</div>`;

/* ---------- connexion (code ou lien par e-mail, sans mot de passe) ---------- */
/* 20/12 (Marie : « Oui, remplace-la ») : plus de page de connexion « ordinateur » (l'ancienne, rose, de novembre) : sur ordinateur aussi,
   c'est l'écran du téléphone (modules/premiere-ouverture.js), dans le cadre téléphone. */
/* 25/11 (D123) : dans l'appli iPhone, on crée son compte ici (code par e-mail, mail « Bienvenue » avec le code : serveur/mails/activer.html, .Data.appli) */
const appliIphone = () => { try { return !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform()); } catch (e) { return false; } };
function ecranConnexion(envoye) {
  /* 23/12 : cette page est l'ANCIENNE entrée ; la vraie (modules/premiere-ouverture.js) la remplace dès que son fichier est lu. Sur un réseau lent, l'appli savait « personne n'est connecté »
     AVANT d'avoir lu ce fichier : la vieille page s'affichait quelques secondes, puis la vraie la remplaçait d'un coup. Tant que les fichiers de l'appli ne sont pas tous lus (window.__dcl, index.html),
     on ne dessine rien : l'écran de l'ouverture reste, puis on redemande l'entrée, qui est alors la vraie (elle arrive aussi vite qu'avant : mesuré, ≈ 0,6 s). Si ce fichier manque vraiment, cette page reste le filet. */
  if (!envoye && window.__dcl === 0) { document.addEventListener("DOMContentLoaded", () => { if (!S.user && !E.querySelector(".po:not(.tot),.cx,.ong")) window.ecranConnexion(); }, { once: true }); return; }
  if (!envoye && !appliIphone()) S.cxNeuve = false;
  E.innerHTML = `<div class="vue on"><div class="cx"><div class="marque">LOGINAIL</div>
    ${envoye ? (/[?&]parcours/.test(location.search) ? `<h1>Ceci est un essai.</h1><div class="ok">Aucun e-mail n’est envoyé ici. Tape <b>6 chiffres au hasard</b> pour entrer et voir l’appli d’une nouvelle prothésiste.</div>` : `<h1>Regarde tes e-mails.</h1><div class="ok">Nous venons d’envoyer un e-mail à <b>${esc(envoye)}</b>. ${S.cxNeuve ? "Tape le code à 6 chiffres qu’il contient." : "Le code est dans son titre."}</div>`) + `
      <input id="cx-code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="Le code" style="text-align:center;letter-spacing:.3em;font-size:20px" data-mail="${esc(envoye)}">
      <button class="btn" data-a="cx-code">Me connecter</button><button class="lien-t" data-a="cx-retour">Changer d’adresse</button>`
    : S.cxNeuve ? `<h1>Crée ton compte.</h1><p>L’appli est gratuite. Entre ton adresse e-mail : on t’envoie un code pour entrer, sans mot de passe.</p>
      <input id="cx-mail" type="email" inputmode="email" autocomplete="email" placeholder="ton@adresse.fr"><button class="btn" data-a="cx-envoi">Recevoir mon code</button>
      <button class="lien-t" data-a="cx-deja">J’ai déjà un compte</button>`
    : `<h1>Ton espace pro.</h1><p>Entre ton adresse e-mail : on t’envoie un code pour te connecter, sans mot de passe.</p>
      <input id="cx-mail" type="email" inputmode="email" autocomplete="email" placeholder="ton@adresse.fr"><button class="btn" data-a="cx-envoi">Recevoir mon code</button>
      ${appliIphone() ? `<div class="cx-neuve" style="margin-top:26px;border-radius:18px;background:#fff;padding:14px 16px;font-size:13.5px;line-height:1.5;text-align:left"><b style="font-weight:500">Nouvelle sur Loginail ?</b><br>Crée ton compte en 1 minute : l’appli est gratuite.<button data-a="cx-creer" style="display:block;margin-top:8px;padding:0;border:0;background:none;font:inherit;font-weight:500;text-decoration:underline;text-underline-offset:3px;color:inherit;cursor:pointer">Créer mon compte ›</button></div>` : ""}
      ${/^https?:$/.test(location.protocol) && !appliIphone() && !/[?&]parcours/.test(location.search) ? `<div class="cx-neuve" style="margin-top:26px;border-radius:18px;background:#fff;padding:14px 16px;font-size:13.5px;line-height:1.5;text-align:left"><b style="font-weight:500">Pas encore de compte ?</b><br>Ton espace pro se crée en même temps que ton site, en 3 minutes.<a href="https://loginail.fr" style="display:block;margin-top:8px;font-weight:500;text-decoration:underline;text-underline-offset:3px;color:inherit">Créer mon site sur loginail.fr ›</a></div>` : ""}`}
    <p class="cx-legal" style="margin-top:22px;font-size:12px;line-height:1.5;opacity:.7">En te connectant, tu acceptes ${/^https?:$/.test(location.protocol) ? 'nos <a data-a="lien3" style="text-decoration:underline">conditions</a> et ' : ""}notre <a data-a="lien2" style="text-decoration:underline">politique de confidentialité</a>.</p>
    </div></div><div class="toast"></div>`;
}

/* ---------- les données ---------- */
async function chargeTout() {
  const attendait = reprendAttend(); await envoieSite(); const version = _version;   /* d'abord ce qui attend de partir */
  /* 15/12 (ouverture lente) : la semaine se lit EN MÊME TEMPS que le profil, les clientes et le site (avant : après eux = une attente de plus) */
  const semaine = chargeSemaine(); semaine.catch(() => {});
  const [p, pr, cl, st] = await Promise.all([
    sb.from("profils").select("*").eq("id", S.user.id).maybeSingle(),
    sb.from("prestations").select("*").order("ordre").order("cree_le"),
    sb.from("clientes").select("*").order("prenom"),
    sb.from("sites").select("slug,en_ligne,maj,donnees").maybeSingle()]);
  if (p.error || pr.error || cl.error) throw p.error || pr.error || cl.error;
  S.profil = p.data || {}; S.prestations = pr.data || []; S.clientes = cl.data || [];
  /* 20/12 (Marie : « la carte de fidélité se désactive toute seule ») : un changement fait PENDANT la lecture (ou pas encore parti) gardait
     bien le brouillon, mais S.site reprenait l'ancienne copie du serveur : l'écran montrait l'ancien réglage, puis le nouveau une fois envoyé.
     Maintenant, tant qu'un changement d'ici attend de partir, le site garde la copie du téléphone. */
  if (!st.error) { const ici = (_aEnvoyer || version !== _version) && ((brouillon() || {}).nom ? brouillon() : S.site && S.site.donnees);
    S.site = st.data || null; if (S.site && ici) S.site.donnees = ici; }   /* 04/12 (T-46) : une lecture du site ratée ne fait plus croire « pas de site » */
  if (!_aEnvoyer && version === _version && S.site && S.site.donnees && S.site.donnees.nom) { window.__pasSync = 1; localStorage.setItem("loginail-brouillon", JSON.stringify(S.site.donnees)); window.__pasSync = 0; }
  if (attendait && _aEnvoyer) pousseSite();   /* 25/12 : coupée avant l'envoi (son site n'était pas encore lu) : ça part maintenant */
  await semaine; chargeVisites();
}
/* 22/11 (liste unique) : l'agenda lit la liste du site, donc on la relit aussi au retour dans l'appli et en tirant pour actualiser */
async function rafraichitSite() {
  if (!S.site || E.classList.contains("fe")) return;   /* jamais sous une feuille ouverte : elle modifie une prestation par sa place */
  await envoieSite(); if (_aEnvoyer) return; const version = _version, qui = S.user && S.user.id;
  const { data, error } = await sb.from("sites").select("slug,en_ligne,maj,donnees").maybeSingle();
  if (error || !data || _aEnvoyer || version !== _version || !S.user || S.user.id !== qui || E.classList.contains("fe")) return;
  S.site = data;
  if (data.donnees && data.donnees.nom) { window.__pasSync = 1; localStorage.setItem("loginail-brouillon", JSON.stringify(data.donnees)); window.__pasSync = 0; }
}
/* 12/11 (Marie) : pour chaque cliente — combien de fois elle est venue, sa dernière visite, son prochain rendez-vous */
/* 04/12 (T-50) : le serveur rend 1 000 lignes au plus par demande ; on lit page par page (1 000 à la fois) jusqu'au bout.
   fabrique = () => la demande (sans range) ; rend { data, error } comme une demande normale. */
async function toutLire(fabrique, cle) {   /* 23/12 : « cle » = la colonne qui range les lignes (« id » partout, sauf la table « sites » qui n'en a pas) */
  const q0 = fabrique(); if (!q0 || typeof q0.range !== "function") return await q0;   /* salon d'essai : tout d'un coup */
  const PAGE = 1000, tout = [];
  for (let i = 0; i < 500; i++) {
    const { data, error } = await (i ? fabrique() : q0).order(cle || "id", { ascending: true }).range(i * PAGE, i * PAGE + PAGE - 1);
    if (error) return { data: null, error }; tout.push(...(data || [])); if (!data || data.length < PAGE) break; }
  return { data: tout, error: null };
}
/* 04/12 (T-50) : par pages, plus rien de coupé ; (T-46) une lecture ratée garde les chiffres d'avant au lieu de tout remettre à zéro */
async function chargeVisites() { try { const { data, error } = await toutLire(() => sb.from("rendez_vous").select("id,cliente_id,prestation_id,titre,debut,fin,prix,statut,source,cree_le")); if (error || !data) return; S.tous = data; garderDeplaces(); const m = {}, n = new Date().toISOString();
    (data || []).forEach(r => { if (!r.cliente_id || r.statut === "annule" || r.statut === "absente") return; const v = m[r.cliente_id] || (m[r.cliente_id] = { n: 0, der: "", proch: "" });
      if (r.fin < n || r.statut === "fini") { v.n++; if (r.debut > v.der) v.der = r.debut; } else if (!v.proch || r.debut < v.proch) v.proch = r.debut; });
    /* 12/12 : sur l'Accueil aussi, quand la carte « Prochain rendez-vous » dépend de « tous » (personne aujourd'hui : la 1re cliente d'un autre jour) */
    const accTous = S.onglet === "acc" && !!E.querySelector('.vue.on[data-p="acc"] .v-prochain:is(.fa-vide,.v-demain)');
    S.vis = m; if ((S.onglet === "cl" || accTous) && E.querySelector(".ong") && !E.classList.contains("fe") && !E.querySelector(".feuille.on,.voile.on")) rendu(); } catch (e) {} }
/* 21/11 (Marie) : « Pas venues depuis 2 mois » et « Anniversaire ce mois » sont dans le rond (plus de rangée de pilules) */
const TRIS = [["az", "A à Z"], ["vues", "Vues récemment"], ["proch", "Prochain rendez-vous"], ["neuves", "Fiches récentes"], ["partie", "Sans visite depuis 2 mois"], ["anniv", "Anniversaire ce mois"]];
/* 23/12 (Marie : « le bouton les trois traits pour changer l'ordre, c'est nul ») : le bouton dit le tri choisi, en mots (courts : il est à côté de la recherche), avec les deux petits chevrons de l'iPhone */
const TRI_COURT = { proch: "Prochain rdv", partie: "Sans visite", anniv: "Anniversaires" };
const triMot = () => TRI_COURT[S.tri] || (TRIS.find(t => t[0] === S.tri) || TRIS[0])[1];
const triBouton = () => `<span class="tri-mot">${triMot()}</span><svg viewBox="0 0 10 16" width="9" height="14" aria-hidden="true"><path d="M1.5 6L5 2.5 8.5 6M1.5 10L5 13.5 8.5 10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const MOISC = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."], jourCourt = d => { const x = new Date(d); return x.getDate() + " " + MOISC[x.getMonth()]; };
/* 17/11 : les créneaux annulés que la pro a supprimés, en attente que l'e-mail de la cliente parte (voir « rdv-suppr ») */
const SUPP = (() => { try { return JSON.parse(localStorage.getItem("loginail-a-suppr") || "{}"); } catch (e) { return {}; } })();
const suppGarde = () => { try { localStorage.setItem("loginail-a-suppr", JSON.stringify(SUPP)); } catch (e) {} };
function suppLater(id, quand) { SUPP[id] = quand; suppGarde(); suppPasse(); }
async function suppPasse() { for (const id of Object.keys(SUPP)) { if (Date.now() < SUPP[id]) { setTimeout(suppPasse, SUPP[id] - Date.now() + 500); continue; }
  try { const { error } = await sb.from("rendez_vous").delete().eq("id", id); if (!error) { delete SUPP[id]; suppGarde(); } } catch (e) {} } }
/* 02/12 : relire la semaine sans faire attendre (après un enregistrement déjà montré à l'écran) */
function relitDerriere() { return chargeSemaine().then(() => { chargeVisites(); rendu(); }).catch(e => console.warn(e)); }
/* 17/12 (Marie : « j'ai pris une cliente pour la déplacer, ça a mis grave du temps, elle s'est pas déplacée tout de suite ») :
   avant, au lâcher, l'appli attendait le serveur (enregistrer, puis relire toute la semaine : 1,5 s en Jour, 2,2 s en 3 jours et Semaine
   avec un internet moyen), et un dessin pendant l'attente la remettait à son ancienne place avant qu'elle saute à la nouvelle.
   Maintenant (glisser en Jour, suite.js ; en 3 jours et Semaine, semaine-glisse.js) : elle est posée TOUT DE SUITE (dessin + « Déplacé à … »),
   l'enregistrement part derrière ; tant qu'il n'a pas répondu, une relecture du serveur ne la remet pas à l'ancienne place ;
   s'il rate (pas d'internet, place prise en ligne entre-temps), elle revient à sa place et un message le dit. */
var DEP_ATT = {};   /* id → { debut, fin, p } : montrés à l'écran, pas encore confirmés par le serveur */
function poseLocal(id, debut, fin) { [S.rdv, S.tous, S.cloche].forEach(l => (Array.isArray(l) ? l : []).forEach(x => { if (x && x.id === id) { x.debut = debut; x.fin = fin; } })); }
function garderDeplaces() { for (const id in DEP_ATT) poseLocal(id, DEP_ATT[id].debut, DEP_ATT[id].fin); }
/* envoi() : enregistre ; rend null si c'est bon, sinon le message à dire */
function deplaceVite(r, deb, fin, envoi) {
  const id = r.id, avant = { debut: r.debut, fin: r.fin }, d = deb.toISOString(), f = fin.toISOString();
  poseLocal(id, d, f); r.debut = d; r.fin = f;
  const p = (async () => { try { return await envoi(); } catch (e) { console.warn(e); return "Oups, ça n’a pas marché. Réessaie."; } })();
  const moi = DEP_ATT[id] = { debut: d, fin: f, p };
  p.then(err => {
    if (DEP_ATT[id] === moi) delete DEP_ATT[id];
    if (err) { if (window.vibreDeplace) try { vibreDeplace("non"); } catch (_) {} poseLocal(id, avant.debut, avant.fin); r.debut = avant.debut; r.fin = avant.fin; if (window.hiCache) hiCache(); rendu(); dit(err); }
    relitDerriere();
  });
  return p;
}
window.__attendDeplace = id => (DEP_ATT[id] ? DEP_ATT[id].p : Promise.resolve(null));
/* 02/12 (Marie : « l'appli met du temps, je mets du temps à enregistrer ») : avant, les 4 lectures partaient l'une APRÈS l'autre
   (4 allers-retours avec le serveur à chaque enregistrement) ; maintenant elles partent toutes en même temps (1 seul temps d'attente). */
let SEQ_SEM = 0;
/* 23/12 (tour complet, G3 : « un vieux rendez-vous déjà encaissé propose encore Encaisser ») : S.tickets ne garde que les tickets
   créés depuis le 1er du mois dernier. Un rendez-vous plus ancien, déjà encaissé, n'avait donc « pas de ticket » : sa fiche reproposait
   « Encaisser », et un toucher créait un 2e ticket, daté d'aujourd'hui. Quand la semaine affichée contient des rendez-vous plus vieux
   que cette fenêtre, on lit LEURS tickets (une seule lecture en plus, seulement dans ce cas). Rangés à part (TK_VIEUX, par rendez-vous) :
   S.tickets garde son sens (les 2 derniers mois), les totaux ne changent pas. */
const TK_VIEUX = {};
async function ticketsAnciens(d0) {
  if (S.profil && S.profil.caisse_active === false) return;
  const connus = new Set((S.tickets || []).map(t => t.rendez_vous_id));
  const ids = (S.rdv || []).filter(r => r.cliente_id && !r.exemple && r.statut !== "annule" && new Date(r.debut) < d0 && !TK_VIEUX[r.id] && !connus.has(r.id)).map(r => r.id);   /* jamais les « Cliente d'exemple » (exemples.js) : le serveur ne les connaît pas */
  if (!ids.length) return;
  try { const { data, error } = await sb.from("tickets").select("*").in("rendez_vous_id", ids).order("cree_le", { ascending: true });
    if (error || !data) return; data.forEach(t => { if (t.rendez_vous_id && !TK_VIEUX[t.rendez_vous_id]) TK_VIEUX[t.rendez_vous_id] = t; }); } catch (e) { console.warn(e); }
}
async function chargeSemaine() {
  const n0 = ++SEQ_SEM, de = S.lundi, a = plusJours(S.lundi, 7), sel = "*, clientes(id,prenom,nom,telephone), prestations(id,nom)";
  /* 25/11 (Marie : « 2 fois, l'accueil ne mettait ni la prochaine cliente ni celle en cours ») : S.rdv ne contenait que la semaine
     affichée dans l'Agenda. Si elle avait regardé une autre semaine (ou le dimanche → « Demain »), aujourd'hui n'y était pas et
     l'accueil était vide. On ajoute donc toujours aujourd'hui et demain (l'agenda trie par jour : ça ne change rien à ce qu'il montre). */
  const j0 = new Date(); j0.setHours(0, 0, 0, 0); const j2 = plusJours(j0, 2), horsSemaine = j0 < de || j2 > a;
  /* 16/11 : la cloche de l'accueil (réservations en ligne et annulations des clientes depuis hier), quelle que soit la semaine du rendez-vous */
  /* 04/12 (corrections A-17) : depuis sa dernière visite de la cloche (au moins 24 h, au plus 14 jours), comme la cloche de l'Accueil (vernis.js) */
  let vuC = 0; try { vuC = +new Date(localStorage.getItem("loginail-cloche-vu") || 0) || 0; } catch (x) {}
  const hier = new Date(Math.max(Date.now() - 14 * 864e5, Math.min(Date.now() - 864e5, vuC))).toISOString(), d0 = new Date(); d0.setDate(1); d0.setMonth(d0.getMonth() - 1); d0.setHours(0, 0, 0, 0);
  const sur = p => Promise.resolve(p).catch(e => ({ error: e }));
  const [sem, auj, cA, cB, t] = await Promise.all([
    sb.from("rendez_vous").select(sel).gte("debut", de.toISOString()).lt("debut", a.toISOString()).order("debut"),
    horsSemaine ? sur(sb.from("rendez_vous").select(sel).gte("debut", j0.toISOString()).lt("debut", j2.toISOString()).order("debut")) : null,
    sur(sb.from("rendez_vous").select(sel).eq("source", "en_ligne").gt("cree_le", hier)),
    sur(sb.from("rendez_vous").select(sel).eq("statut", "annule").gt("annule_le", hier)),
    sur(sb.from("tickets").select("*").gte("cree_le", d0.toISOString()).order("cree_le", { ascending: false }))]);
  if (n0 !== SEQ_SEM) return;   /* 04/12 (T-55) : une réponse plus vieille qu'une relecture partie après elle est ignorée (la plus récente gagne) */
  if (+de !== +S.lundi) return;   /* 22/11 : la réponse d'une semaine déjà quittée n'écrase pas celle affichée */
  if (sem.error) throw sem.error; S.rdv = (sem.data || []).filter(r => !SUPP[r.id]); if (Object.keys(SUPP).length) suppPasse();
  if (auj && !auj.error) { const deja = new Set(S.rdv.map(x => x.id)); S.rdv = S.rdv.concat((auj.data || []).filter(x => !SUPP[x.id] && !deja.has(x.id))); }
  S.cloche = [...((cA && cA.data) || []), ...((cB && cB.data) || [])];
  garderDeplaces();   /* 17/12 : un déplacement pas encore confirmé reste à sa nouvelle place */
  if (t && !t.error && t.data) S.tickets = t.data; else if (!S.tickets) S.tickets = [];   /* 04/12 (T-46) : jamais vidé par une lecture ratée */
  await ticketsAnciens(d0);   /* 23/12 (G3) : rien à lire tant qu'on regarde les 2 derniers mois */
}
/* 22/11 (Marie : « oui, une seule ») : dès qu'elle a un site, SA liste (celle que les clientes réservent) sert partout : Réglages, agenda, Mon site.
   L'ancienne table « prestations » ne sert plus que sans site, et à garder le lien des rendez-vous (modules/liste-unique.js). */
const prixDe = v => { if (v == null || String(v).trim() === "") return null; const n = +String(v).replace(",", "."); return isNaN(n) ? null : n; };   /* vide = sans prix, jamais 0 € */
const listeUnique = () => !!(S.site && S.site.donnees && S.site.donnees.nom);
const prestasDuSite = () => { if (!listeUnique()) return []; const b = brouillon(); return (b && b.nom ? b : S.site.donnees).prestations || []; };
/* 23/12 (Marie : « Oui, code-le ») : les tarifs préparés à l'avance (tarifs-janvier.js). Une prestation garde « prix » (celui d'aujourd'hui) et
   prixLe = { le: "2027-01-01", prix: 60 }. Le prix suit la DATE DU RENDEZ-VOUS (comme le serveur, sql/87) :
   prestasDispo() = les prix d'aujourd'hui ; prestasDispo(date) = ceux de ce jour-là ; prestasDispo(rendez-vous) = ceux de son jour, mais un
   rendez-vous déjà pris à l'ancien prix le garde pour ce qu'il a déjà. */
const _fmtJour = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris" });
const jourParis = d => _fmtJour.format(d == null ? new Date() : new Date(d));
const prixAuJour = (p, jour) => { const x = p && p.prixLe, n = x && x.le && x.le <= jour ? prixDe(x.prix) : null; return prixDe(p.prix) == null ? null : n == null ? prixDe(p.prix) : n; };
/* sans site : la même chose, rangée dans la table prestations (colonnes prix_le, prix_apres, prix_avant) */
const deTable = p => ({ nom: p.nom, prix: p.prix, prixLe: p.prix_le ? { le: p.prix_le, prix: p.prix_apres } : undefined, prixAvant: p.prix_avant != null ? { prix: p.prix_avant } : undefined });
/* « Pose + Strass ×3 » → la somme avec prix(p) ; null si un nom n'est pas dans la liste, ou si rien n'a de prix */
const sommeTitre = (titre, l, prix) => { let s = 0, vu = false;
  for (const t of String(titre || "").split(" + ").map(x => x.trim()).filter(Boolean)) { let p = l.find(x => x.nom === t), n = 1;
    if (!p) { const m = t.match(/^(.*?)\s*×\s*(\d+)$/); if (m) { p = l.find(x => x.nom === m[1]); n = +m[2] || 1; } } if (!p) return null;
    const v = prix(p); if (v != null) { s += v * n; vu = true; } }
  return vu ? Math.round(s * 100) / 100 : null; };
/* le prix à noter pour un rendez-vous pris aujourd'hui : s'il est au tarif d'aujourd'hui, il passe à celui de son jour ; un prix à part ne bouge pas.
   En janvier, reprendre un rendez-vous de décembre (encore à l'ancien prix, prixAvant) donne aussi le nouveau. */
const ancienPrix = p => prixDe(p.prixLe ? p.prix : p.prixAvant ? p.prixAvant.prix : p.prix);
const prixSuite = (titre, prix, deb) => { const l = prestasDispo(), v = prixDe(prix); if (v == null || !l.some(p => p.prixLe || p.prixAvant)) return prix;
  if (sommeTitre(titre, l, p => p.prix) !== v && sommeTitre(titre, l, ancienPrix) !== v) return prix; const j = jourParis(deb), n = sommeTitre(titre, l, p => prixAuJour(p, j)); return n == null ? prix : n; };
const prestasDispo = quand => { const l = prestasDuSite(), r = quand && quand.debut ? quand : null, auj = jourParis(); let jour = null, garde = null;
  const prixP = p => { if (!p.prixLe && !(r && p.prixAvant)) return prixDe(p.prix); if (jour == null) { jour = quand ? jourParis(r ? r.debut : quand) : auj;
      const L = listeUnique() ? l : S.prestations.map(deTable), t = r && (r._d109 ? r._d109.titre : r.titre), px = r && prixDe(r._d109 ? r._d109.prix : r.prix);
      garde = t && px != null && sommeTitre(t, L, ancienPrix) === px ? new Set(t.split(" + ").map(x => x.replace(/\s*×\s*\d+$/, "").trim())) : null; }
    return garde && garde.has(p.nom) ? ancienPrix(p) : prixAuJour(p, jour); };
  /* le jour est passé mais « prix » pas encore remplacé (tarifs-janvier.js, serveur) : l'ancien prix passe dans prixAvant */
  const suite = p => p.prixLe && p.prixLe.le <= auj ? { prixAvant: { prix: p.prix } } : { prixLe: p.prixLe, prixAvant: p.prixAvant };
  if (!listeUnique()) return S.prestations.map(p => { const x = deTable(p); return Object.assign({ id: p.id, nom: p.nom, duree: p.duree_min, prix: prixP(x) }, suite(x)); });
  /* 20/12 (D356) : une prestation « Par taille » : l'agenda propose ses tailles (« Pose américaine M », vrai prix, vraie durée), pas la prestation « dès » */
  return l.filter(p => !(p && Array.isArray(p.tailles) && p.tailles.length && l.some(x => x && x.tailleDe === p.nom)))
    .map(p => ({ id: (S.prestations.find(x => x.nom === p.nom) || {}).id || null, nom: p.nom, duree: +p.duree || (window.LOGI_PRESTA && LOGI_PRESTA.estPlus && LOGI_PRESTA.estPlus(p) ? 10 : 60), prix: prixP(p), ...suite(p), famille: p.famille, emo: p.emo, parOngle: p.parOngle, typePrix: p.typePrix, tailleDe: p.tailleDe })); };
const titreRdv = r => (r.clientes && r.titre) || r.prestations?.nom || "";   /* 13/11 : titre = « Pose gel + Nail art » quand il y a plusieurs prestations */
const nomRdv = r => r.clientes ? nomCli(r.clientes) : (r.titre || "Bloqué");

/* ---------- les pages ---------- */
function vueAccueil() {
  const maint = new Date(), auj = S.rdv.filter(r => memeJour(new Date(r.debut), maint) && r.statut !== "annule");
  const ici = auj.find(r => r.cliente_id && new Date(r.debut) <= maint && new Date(r.fin) > maint && r.statut === "prevu");
  const proch = auj.find(r => r !== ici && new Date(r.fin) > maint && r.statut === "prevu");
  const nouv = S.rdv.filter(r => r.source === "en_ligne" && new Date(r.cree_le) > plusJours(maint, -1)).length;
  let h = tete("Bonjour" + (S.profil.prenom ? " " + esc(S.profil.prenom) : ""), `${JOURS[(maint.getDay() + 6) % 7]} ${maint.getDate()} ${MOIS[maint.getMonth()]}`);
  if (nouv) h += `<div class="nouv" data-go="ag"><i></i><span><b>Depuis hier :</b> ${nouv} réservation${nouv > 1 ? "s" : ""} en ligne</span><span class="fl">›</span></div>`;
  if (ici) h += `<div class="noire prochain" data-rdv="${ici.id}" style="margin-bottom:10px"><small>En ce moment au salon</small><div class="nom" style="margin-top:6px">${esc(nomRdv(ici))}</div><div class="pr">${esc(titreRdv(ici))} · jusqu’à ${hm(new Date(ici.fin))}</div></div>`;
  if (proch) { const d = new Date(proch.debut), mn = Math.round((d - maint) / 60000);
    h += `<div class="noire prochain" data-rdv="${proch.id}"><small>Prochain rendez-vous</small><div class="l1"><b>${hm(d)}</b><span>${mn > 0 ? "dans " + (mn >= 60 ? duree(mn) : mn + " min") : "en cours"}</span></div><div class="nom">${esc(nomRdv(proch))}</div><div class="pr">${esc(titreRdv(proch))}${proch.prix ? " · " + euros(proch.prix) : ""}</div>
      <div class="bts">${proch.clientes?.telephone ? `<button data-href="tel:${esc(proch.clientes.telephone.replace(/\s/g, ""))}">Appeler</button><button data-href="sms:${esc(proch.clientes.telephone.replace(/\s/g, ""))}">Message</button>` : ""}</div></div>`; }
  h += `<div class="k">Aujourd’hui · ${auj.length} rendez-vous <a data-go="ag">Planning</a></div>`;
  h += auj.length ? `<div class="carte">${auj.slice(0, S.accTout ? 999 : 5).map(ligneRdv).join("")}${auj.length > 5 ? `<button class="acc-plus" data-su="acc-plus">${S.accTout ? "Voir moins" : "Voir les " + (auj.length - 5) + " autres rendez-vous"}</button>` : ""}</div>`
    : `<div class="blanche vide2"><div class="t"><b>Pas de rendez-vous aujourd’hui</b><span>Les réservations de ton site arrivent ici toutes seules.</span></div><button class="pil noir" data-a="nouveau">Ajouter</button></div>`;
  return h;
}
const ligneRdv = r => { const d = new Date(r.debut), st = { fini: "fini", absente: "absence" }[r.statut];
  return `<div class="rdv" data-rdv="${r.id}"><div class="h">${hm(d)}</div><div class="t"><b>${esc(nomRdv(r))}${r.source === "en_ligne" ? '<em class="en-ligne">Réservé en ligne</em>' : ""}</b><span>${esc(titreRdv(r))}${r.prix ? " · " + euros(r.prix) : ""}</span></div>${st ? `<em style="font-style:normal;font-size:12px;color:var(--gris)">${st}</em>` : r.acompte ? '<div class="ac"><i></i>acompte</div>' : ""}</div>`; };

/* 12/11 (Marie) : le mois entier, dans un panneau de verre blanc */
function calMois() { const v = S.moisVu || (S.moisVu = new Date(S.jour.getFullYear(), S.jour.getMonth(), 1)), an = v.getFullYear(), mo = v.getMonth(), nb = new Date(an, mo + 1, 0).getDate(), dec = (new Date(an, mo, 1).getDay() + 6) % 7, auj = new Date();
  let c = ""; for (let i = 0; i < dec; i++) c += "<span></span>";
  for (let d = 1; d <= nb; d++) { const x = new Date(an, mo, d), sel = memeJour(x, S.jour), au = memeJour(x, auj);
    c += `<button data-a="mois-j" data-d="${x.toISOString()}" style="aspect-ratio:1;border:0;border-radius:50%;padding:0;font:inherit;font-size:14px;background:${sel ? "#1E1C1B" : "none"};color:${sel ? "#fff" : "inherit"};${au && !sel ? "box-shadow:inset 0 0 0 1.5px #1E1C1B;" : ""}${au ? "display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05" : ""}">${d}${au ? '<i style="font-style:normal;font-size:8px;letter-spacing:.06em;text-transform:uppercase;line-height:1;margin-top:1px">auj.</i>' : ""}</button>`; }
  return `<div class="calm" style="position:absolute;right:0;top:56px;z-index:30;width:min(310px,calc(100vw - 40px));border-radius:26px;padding:14px 14px 12px;background:rgba(255,255,255,.9);backdrop-filter:blur(20px) saturate(1.3);-webkit-backdrop-filter:blur(20px) saturate(1.3);border:1px solid rgba(255,255,255,.9);box-shadow:0 24px 50px -22px rgba(0,0,0,.5)">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><button data-a="mois-nav" data-n="-1" aria-label="Mois d’avant" style="width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.8);font-size:18px;padding:0">‹</button><b style="font-weight:500;font-size:15px;text-transform:capitalize">${MOIS[mo]} ${an}</b><button data-a="mois-nav" data-n="1" aria-label="Mois d’après" style="width:34px;height:34px;border:0;border-radius:50%;background:rgba(255,255,255,.8);font-size:18px;padding:0">›</button></div>
    <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center">${["L", "M", "M", "J", "V", "S", "D"].map(l => `<small style="font-size:10.5px;font-weight:500;opacity:.5;padding:4px 0">${l}</small>`).join("")}${c}</div></div>`; }
/* 23/12 (Marie : « les horaires c'est par rapport au site pour les résas ; quand je veux pas que l'agenda suive, faut que ça mette 8h jusqu'à 20h,
   comme ça je peux proposer des créneaux en photo sur Insta à 8h ») : « L'agenda suit mes horaires » éteint = 8 h → 20 h (avant : 7 h → 22 h),
   dans le Planning ET dans « Partager mes dispos » (grille, message, image). Le site, lui, garde toujours ses horaires.
   Si ses horaires vont plus loin (7 h ou 21 h), on ne les coupe pas. */
const heuresAgenda = () => [8, 20];
const agendaSuit = () => localStorage.getItem("loginail-agenda-horaires") === "oui";
const hMin = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5), hTxt = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
/* les horaires vus par la pro : ceux du site, élargis à 8 h → 20 h quand l'agenda ne les suit pas ; h.site = ceux du site. Un jour fermé reste fermé. */
const horairesPro = hor => agendaSuit() ? hor : (hor || []).map(h => h && h.d && h.f
  ? Object.assign({}, h, { d: hTxt(Math.min(hMin(h.d), heuresAgenda()[0] * 60)), f: hTxt(Math.max(hMin(h.f), heuresAgenda()[1] * 60)), site: h }) : h);
/* « Journée bloquée » va de l'ouverture à la fermeture du SITE, « Bloqué jusqu'au soir » s'arrête à la fermeture : ils ferment aussi les heures ajoutées
   avant et après. z = [début, fin] en minutes, sans cliente ; rend [début, fin] agrandi. */
const blocPro = (h, z, titre) => { if (!h || !h.site) return z; const a = hMin(h.site.d), b = hMin(h.site.f), tout = z[0] <= a && z[1] >= b, bl = /^(Bloqué|Fermé)/.test(titre || "");
  return [tout || (bl && z[0] <= a && z[1] > a) ? Math.min(z[0], 0) : z[0], tout || (bl && z[1] >= b && z[0] < b) ? Math.max(z[1], 1440) : z[1]]; };
function vueAgenda() {
  const L = S.lundi, F = plusJours(L, 6), j = S.jour;
  /* 13/11 (Marie) : la journée suit ses horaires (ceux de son site) ; s'il y a un rendez-vous plus tôt ou plus tard, on l'affiche quand même */
  /* 22/11 (Marie) : par défaut l'agenda montre 8 h → 20 h (23/12 ; avant 7 h → 22 h) ; seulement si elle choisit « Mon agenda suit mes horaires », ses horaires à elle */
  const suitH = agendaSuit(), hor = ((S.site && S.site.donnees && S.site.donnees.horaires) || (brouillon() || {}).horaires || [])[(j.getDay() + 6) % 7], mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5);
  const fermeJ = suitH && hor === null, duJ = S.rdv.filter(r => memeJour(new Date(r.debut), j) && r.statut !== "annule");
  /* 13/11 (Marie) : une demi-heure de marge avant et après ses horaires (9h-18h → 8h30-18h30), c'est plus joli */ OUV = suitH && hor && hor.d ? Math.floor(mn(hor.d) / 30) * 30 - 30 : heuresAgenda()[0] * 60; FERM = suitH && hor && hor.f ? Math.ceil(mn(hor.f) / 30) * 30 + 30 : heuresAgenda()[1] * 60;
  /* 20/12 (Marie : « j'ai mis 9-17 sur mon site, ça a changé mon planning, je préférais en 8-18:30, c'était plus joli ») : les horaires du site ne font plus
     rétrécir le planning ; il montre toujours AU MOINS 8 h → 18 h 30, et s'agrandit seulement si les horaires (ou un rendez-vous) vont plus loin */
  if (suitH) { OUV = Math.min(OUV, 8 * 60); FERM = Math.max(FERM, 18 * 60 + 30); }
  else if (hor && hor.d && hor.f) { OUV = Math.min(OUV, Math.floor(mn(hor.d) / 60) * 60); FERM = Math.max(FERM, Math.ceil(mn(hor.f) / 60) * 60); }
  duJ.forEach(r => { const a = new Date(r.debut), b = new Date(r.fin); if (b - a > 20 * 3600000) return; OUV = Math.min(OUV, Math.floor((a.getHours() * 60 + a.getMinutes()) / 60) * 60); FERM = Math.max(FERM, Math.ceil((b.getHours() * 60 + b.getMinutes()) / 60) * 60); });
  const rond = "width:46px;height:46px;border-radius:50%;border:0;display:grid;place-items:center;padding:0";
  let h = tete("Planning", `${MOIS[j.getMonth()]} ${j.getFullYear()}`, `<div style="display:flex;gap:8px;position:relative"><button data-a="mois" aria-label="Voir le mois" style="${rond};background:#fff"><svg viewBox="0 0 24 24" width="20" height="20"><rect x="4" y="5.5" width="16" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button><button data-a="nouveau" aria-label="Nouveau rendez-vous" style="${rond};background:var(--v-acc,#B5475E);color:#fff;font-size:26px;font-weight:300;line-height:1">+</button>${S.moisOuvert ? calMois() : ""}</div>`);
  /* 22/11 (Marie) : « Fermé ce jour » s'écrit dans cette ligne (vernis.js), plus de bloc qui pousse les heures */
  h += `<div class="nav-sem"${fermeJ ? " data-ferme" : ""}><button data-a="sem" data-n="-7" aria-label="Semaine d’avant">‹</button><span>Du ${L.getDate()} ${MOIS[L.getMonth()]} au ${F.getDate()} ${MOIS[F.getMonth()]}</span><button data-a="sem" data-n="7" aria-label="Semaine d’après">›</button></div>`;
  h += '<div class="semaine">' + [0, 1, 2, 3, 4, 5, 6].map(i => { const d = plusJours(L, i), n = S.rdv.filter(r => memeJour(new Date(r.debut), d) && r.statut !== "annule").length;
    return `<button class="${n ? "plein" : ""}${memeJour(d, j) ? " on" : ""}" data-jour="${d.toISOString()}"><small>${memeJour(d, new Date()) ? "auj." : COURT[i]}</small><b>${d.getDate()}</b><i></i></button>`; }).join("") + "</div>";
  /* 12/12 (Marie : « ça sert à rien que ça reste affiché ») : un rendez-vous annulé ne s'affiche plus dans le Jour, comme en Semaine et en Mois ; il reste dans la cloche, l'historique et la fiche de la cliente */
  const duJour = S.rdv.filter(r => memeJour(new Date(r.debut), j) && r.statut !== "annule");
  h += `<div class="k">${JOURS[(j.getDay() + 6) % 7]} ${j.getDate()} ${MOIS[j.getMonth()]} · ${duJour.filter(r => r.statut !== "annule").length} rendez-vous</div>`;
  let g = '<div class="pap">';
  for (let m = OUV; m < FERM; m += 30) g += `<div class="pl${m % 60 ? "" : " plein"}" data-a="creneau" data-m="${m}">${m % 60 ? "" : `<span>${m / 60}h</span>`}</div>`;
  duJour.forEach(r => { const d = new Date(r.debut), f = new Date(r.fin), m0 = d.getHours() * 60 + d.getMinutes(), m1 = f.getHours() * 60 + f.getMinutes();
    const top = Math.max(0, (m0 - OUV) / 30 * R), haut = Math.max(R / 2, (Math.min(m1, FERM) - Math.max(m0, OUV)) / 30 * R);
    g += `<div class="pr${r.source === "en_ligne" ? " ligne-en" : ""}${r.statut === "annule" ? " barre" : ""}" data-rdv="${r.id}" style="top:${top}px;height:${haut}px"><b><strong>${hm(d)} – ${hm(f)}</strong> ${esc(nomRdv(r))}${r.source === "en_ligne" ? '<em class="en-ligne">Réservé en ligne</em>' : ""}</b><span>${esc(titreRdv(r))}${r.acompte ? " · acompte " + euros(r.acompte) : ""}</span></div>`; });
  h += g + "</div>";
  return h;
}
function vueClientes() {
  const q = S.cherche.trim().toLowerCase(), V = S.vis || {}, v = c => V[c.id] || { n: 0, der: "", proch: "" };
  /* 21/11 (Marie) : « manon » trouve aussi « Manön », « @manon.nails » et « manon_nails » (sans majuscules, sans accents, sans points) */
  const plat = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(), serre = s => plat(s).replace(/[^a-z0-9]/g, "");
  const qp = plat(q).replace(/^@+/, ""), qs = serre(q), qt = q.replace(/[\s.\-]/g, "");
  /* 04/12 (C-13) : chaque mot cherché séparément, dans n'importe quel ordre (« moreau inès ») ; « +33 6… » trouve « 06… » */
  const mots = qp.split(/\s+/).filter(Boolean), qn = qt.replace(/^\+33|^0033/, "0").replace(/[^\d]/g, "");
  let L = S.clientes.filter(c => !q || plat(nomCli(c)).includes(qp) || (mots.length > 1 && mots.every(m => plat(nomCli(c) + " " + (c.instagram || "")).includes(m))) || (qs && (serre(nomCli(c)).includes(qs) || serre(c.instagram).includes(qs))) || (/\d/.test(qt) && (c.telephone || "").replace(/[\s.\-]/g, "").includes(qt)) || (qn.length >= 4 && /^[\d\s.+\-()]+$/.test(q) && (c.telephone || "").replace(/^\+33|^0033/, "0").replace(/\D/g, "").includes(qn)));
  /* 04/12 (C-15) : A à Z à la française (accents ignorés), le prénom puis le nom */
  if (S.tri === "az") { const fr = new Intl.Collator("fr", { sensitivity: "base" }); L = L.slice().sort((x, y) => fr.compare(String(x.prenom || "").replace(/^@+/, ""), String(y.prenom || "").replace(/^@+/, "")) || fr.compare(x.nom || "", y.nom || "")); }
  if (S.tri === "vues") L = L.slice().sort((x, y) => (v(y).der || "").localeCompare(v(x).der || ""));
  else if (S.tri === "proch") L = L.slice().sort((x, y) => (v(x).proch || "9").localeCompare(v(y).proch || "9"));
  else if (S.tri === "neuves") L = L.slice().sort((x, y) => (y.cree_le || "").localeCompare(x.cree_le || ""));
  const sous = c => { const w = v(c); return S.tri === "vues" ? (w.der ? "Dernière visite le " + jourCourt(w.der) : "Aucune visite") : S.tri === "proch" ? (w.proch ? "Prochain : " + jourCourt(w.proch) : "Pas de rendez-vous prévu") : S.tri === "neuves" && c.cree_le ? "Fiche créée le " + jourCourt(c.cree_le) : (c.telephone || "Pas de numéro"); };
  return tete("Clientèle", `${S.clientes.length} fiche${S.clientes.length > 1 ? "s" : ""}`)
    + `<div style="display:flex;gap:8px;align-items:center;position:relative"><label class="cherche" style="flex:1;margin:0">${I.lo}<input id="cherche" value="${esc(S.cherche)}" placeholder="Rechercher un nom" style="border:0;background:none;font:inherit;font-size:16px;flex:1;outline:none;min-width:0">${`<button data-a="cherche-x" aria-label="${S.cherche ? "Effacer" : "Fermer"} la recherche" class="cherche-x"><svg viewBox="0 0 24 24" width="9" height="9"><path d="M7 7l10 10M17 7L7 17"/></svg></button>`}</label>
      <button data-a="tri-menu" aria-haspopup="true" aria-expanded="${!!S.triOuvert}" aria-label="Trier : ${(TRIS.find(t => t[0] === S.tri) || TRIS[0])[1]}">${triBouton()}</button>
      ${S.triOuvert ? `<div class="tris" style="position:absolute;right:0;top:58px;z-index:20;background:#fff;border-radius:18px;padding:6px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45);min-width:230px">${TRIS.map(t => `<button data-a="tri" data-t="${t[0]}" style="display:flex;justify-content:space-between;align-items:center;width:100%;border:0;background:${S.tri === t[0] ? "rgba(30,28,27,.06)" : "none"};border-radius:12px;padding:12px 14px;font:inherit;font-size:14.5px;text-align:left">${t[1]}<span>${S.tri === t[0] ? "✓" : ""}</span></button>`).join("")}</div>` : ""}</div>`
    + `<button class="btn" data-a="cli-nouv" style="width:100%;margin-top:10px">Ajouter une fiche</button>`
    + ((() => { const ligne = c => `<div class="cli" data-cli="${c.id}"><div class="av">${esc((String(c.prenom || "").replace(/^@+/, "") || "?")[0].toUpperCase())}${esc((c.nom || "")[0] || "")}</div><div class="t"><b>${esc(nomCli(c))}</b><span>${esc(sous(c))}</span></div><em style="font-style:normal;font-size:12px;opacity:.6;white-space:nowrap">${v(c).n ? v(c).n + " visite" + (v(c).n > 1 ? "s" : "") + " ›" : "›"}</em></div>`;
      /* 17/12 : rien trouvé → « Tu voulais dire ? » (une lettre voisine du clavier, voir presque) ; sinon « Personne ne correspond » */
      if (!L.length) { const P = q ? presque(q, S.clientes) : []; return P.length ? `<div class="k tvd">Tu voulais dire ?</div><div class="carte">${P.map(ligne).join("")}</div>` : null; }
      if (S.tri !== "az" || q) return `<div class="k">${q ? "Résultats" : (TRIS.find(t => t[0] === S.tri) || TRIS[0])[1]}</div><div class="carte">${L.map(ligne).join("")}</div>`;
      /* A à Z : une lettre par groupe, et les lettres sur le côté (comme les contacts de l'iPhone) */
      const init = c => { const l = (String(c.prenom || "").replace(/^@+/, "") || "#").normalize("NFD").replace(/[\u0300-\u036f]/g, "")[0].toUpperCase(); return /[A-Z]/.test(l) ? l : "#"; }, G = {}; L.forEach(c => (G[init(c)] = G[init(c)] || []).push(c));
      const lettres = Object.keys(G).sort((x, y) => x === "#" ? 1 : y === "#" ? -1 : x.localeCompare(y));
      return `<div class="k">Toute ma clientèle</div><div class="carte" style="margin-right:16px">${lettres.map(l => G[l].map((c, i) => i ? ligne(c) : ligne(c).replace('<div class="cli"', `<div class="cli" id="L-${l === "#" ? "0" : l}"`)).join("")).join("")}</div>`
        + ""; })()
    ?? (`<div class="blanche vide"><b>${q ? "Personne ne correspond" : "Pas encore de fiche"}</b><span>${q ? "Essaie un autre nom ou un autre numéro." : "Elles s’ajoutent toutes seules quand elles réservent sur ton site."}</span></div>`));
}

function vueSite() {
  if (MS.rgk) return MS.rgk().replace(/<div class="tete">.*?<\/div><\/div>/, tete("Modifier mon site", S.site?.en_ligne ? "En ligne · " + esc(S.site.slug) : "Pas encore en ligne"))
    + `<div class="k">Mettre en ligne</div><div class="liste"><div class="ligne" data-a="site"><div class="t">Mon adresse<span>${S.site ? esc(S.site.slug) : "Pas encore en ligne"}</span></div><span class="fl">›</span></div></div>`;
  const s = S.site, b = brouillon();
  return tete("Mon site", s?.en_ligne ? "En ligne" : "Pas encore en ligne")
    + `<div class="noire siteb"><small>Mon site</small><div class="ms-nom"><b>${esc((b && b.nom) || S.profil?.nom_salon || "Ton salon")}</b><span>${s ? esc(s.slug) : "Pas encore d’adresse"}</span></div><div class="enl"><i></i>${s?.en_ligne ? "En ligne · réservations ouvertes" : "Hors ligne"}</div>
      <div class="bts">${s?.en_ligne ? `<button class="plein" data-href="${(/^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr") ? "" : "https://loginail.fr/"}loginail-creer/pret.html?public&appli=voir&s=${esc(s.slug)}" data-neuf>Voir mon site</button>` : ""}<button data-a="site">${s?.en_ligne ? "Mettre à jour" : "Mettre en ligne"}</button></div></div>`
    + (b ? `<div class="k">Mon style</div><div class="liste">${[["style", "Changer de style", "Des sites à glisser : garde tes coups de cœur"], ["perso", "Personnaliser", "La forme, le fond, les couleurs, l’écriture"], ["charms", "Mes charms", (b.stickers || []).length ? b.stickers.length + " charm" + (b.stickers.length > 1 ? "s" : "") + " posé" + (b.stickers.length > 1 ? "s" : "") : "Pose-les où tu veux sur ton site"]].map(l => `<div class="ligne" data-pont="${l[0]}"><div class="t">${l[1]}<span>${l[2]}</span></div><span class="fl">›</span></div>`).join("")}</div>` : "")
    + (b ? "" : `<div class="blanche vide" style="margin-top:12px"><b>Ton site n’est pas encore créé.</b><span>Il apparaîtra ici dès qu’il sera prêt.</span></div>`);
}
function vueReglages() {
  const L = (t, sous, a, fin) => `<div class="ligne"${a ? ` data-a="${a}"` : ""}><div class="t">${t}${sous ? `<span>${sous}</span>` : ""}</div>${fin ?? (a ? '<span class="fl">›</span>' : "")}</div>`;
  const regles = (S.site && S.site.donnees && S.site.donnees.regles) || {};
  return tete("Réglages", S.user.email)
    + `<div class="k">Mon salon</div><div class="liste">${L("Mon salon", esc([S.profil.prenom, S.profil.nom_salon, S.profil.ville].filter(Boolean).join(" · ") || "Prénom, nom du salon, téléphone"), "salon")}
      ${L("Mes prestations", prestasDispo().length ? prestasDispo().length + " prestation" + (prestasDispo().length > 1 ? "s" : "") : "À ajouter", "prestas")}</div>`
    + `<div class="k">Mes réservations</div><div class="liste">${L("Réservation en ligne", S.site ? (S.site.en_ligne ? "Tes clientes réservent sur ton site" : "Fermée : ton site s’affiche, sans réservation") : "Mets d’abord ton site en ligne", S.site ? null : "site", S.site ? `<button class="sw${S.site.en_ligne ? " on" : ""}" data-a="resa-sw" aria-label="Réservation en ligne"></button>` : undefined)}
      ${L("Acompte, retard, annulation", (regles.acompte === false ? (regles.protege === "garantie" ? "Carte en garantie" : "Sans acompte") : "Acompte " + (regles.montant || "15 €")) + " · annulation " + (regles.annulation || "48 h avant"), "ms-bon")}</div>`
    + `<div class="k">SMS à mes clientes</div><div class="liste">${L("Rappel la veille", "Voir le message et recevoir un essai", "sms-info")}</div>`
    + `<div class="k">Ma caisse</div><div class="liste">${L("Ma caisse", CAISSE() ? "Encaissé ce mois-ci : " + (euros(totalMois()) || "0 €") : "Pas utilisée", "caisse")}</div>`
    + `<div class="k">Mes données</div><div class="liste">${L("Télécharger mes données", "Clientes, rendez-vous, tickets, site", "export")}${L("Supprimer mon compte", "Tout est effacé, pour toujours", "suppr")}</div>`
    + `<div class="k">Aide et infos</div><div class="liste">${L("Besoin d’aide ?", "Écrire à Loginail sur WhatsApp", "aide")}${L("Mentions légales", "", "lien", "")}${L("Confidentialité", "", "lien2", "")}</div>`
    + `<div class="k">Mon compte</div><div class="liste">${window.__abo ? window.__abo.ligneReglages(L) : ""}${L("Se déconnecter", "", "deco", "")}</div>`;
}
async function exporteDonnees() {
  const t = ["profils", "prestations", "clientes", "rendez_vous", "tickets", "sites", "notes_pro"], out = { exporte_le: new Date().toISOString(), compte: S.user.email };
  /* 23/12 : « Télécharger mes données » répondait « Oups » sur TOUS les vrais comptes : la table « sites » n'a pas de colonne « id » (sa clé est pro_id), le serveur refusait le rangement (erreur 42703). Le salon d'essai ne le montrait pas. Obligatoire (RGPD). */
  for (const n of t) { const { data, error } = await toutLire(() => sb.from(n).select("*"), n === "sites" ? "pro_id" : "id"); if (error) { if (n === "notes_pro") continue; return oups(error); } out[n] = data; }   /* 16/12 : « Mes notes » (sql/72) ; ignoré tant que la table n'existe pas */   /* 04/12 (T-50) : par pages, l'export est complet */
  partageFichier(new Blob([JSON.stringify(out, null, 2)], { type: "application/json" }), "mes-donnees-loginail-" + new Date().toISOString().slice(0, 10) + ".json", "Tes données sont téléchargées ✓");
}
/* 25/12 (demandé par Apple) : un compte ouvert avec « Continuer avec Apple » coupe aussi son lien avec Apple quand elle le supprime.
   Apple redonne un code (Face ID) qui vaut 5 minutes ; la fonction « apple-oubli » l'échange et coupe le lien. Rien n'est gardé.
   Une panne d'Apple n'empêche jamais de supprimer le compte. */
const compteApple = () => { const m = (S.user && S.user.app_metadata) || {}; return !window.SB_DEMO && (m.provider === "apple" || (m.providers || []).includes("apple")); };
/* 25/12 (Lilian : « et si 100 prothésistes s'inscrivent d'un coup ? ») : le code par e-mail refusé (429). Deux cas : elle a redemandé trop vite (Supabase donne les secondes),
   ou trop de codes partis en une heure pour tout le monde : « attends une minute » serait faux. Apple n'est proposé qu'à une NOUVELLE (sinon elle pourrait ouvrir un 2e compte). */
window.__attenteCode = (error, neuve) => { const s = /after (\d+) second/i.exec((error && error.message) || "");
  if (s) return +s[1] > 1 ? `Attends encore ${s[1]} secondes avant de redemander un code.` : "Attends encore un instant avant de redemander un code.";
  return "Beaucoup de demandes en ce moment. " + (neuve && outilApple() ? "Passe par «\u00a0Continuer avec\u00a0Apple\u00a0», ou réessaie un peu plus tard." : "Réessaie un peu plus tard."); };
const outilApple = () => (window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.SignInWithApple) || null;
let sansApple = false;
async function codeApple() {   /* le code, null (pas concernée, ou panne), ou "ferme" : elle a fermé la fenêtre d'Apple */
  if (!compteApple() || !outilApple() || sansApple) return null;
  try { const r = await outilApple().authorize({ clientId: "fr.loginail.app", redirectURI: "https://app.loginail.fr/", scopes: "email name" }); return (r && r.response && r.response.authorizationCode) || null; }
  catch (e) { if (/cancel|1001/i.test(String(e && (e.message || e.code || e)))) return "ferme"; console.warn("apple", e); return null; }
}
async function coupeApple(code) {
  try { const r = await Promise.race([sb.functions.invoke("apple-oubli", { body: { code } }), new Promise(f => setTimeout(() => f({ error: new Error("trop long") }), 12000))]); if (r.error) throw r.error; }
  catch (e) { console.warn("apple-oubli", e); }
}
function feuilleSuppr() {
  sansApple = false;
  ouvre(`<h3>Supprimer mon compte</h3><div class="sous">Ton site, tes clientes, tes rendez-vous et tes tickets seront effacés <b>pour toujours</b>. Pense à télécharger tes données avant.</div>
    <button class="btn clair" data-a="export">Télécharger mes données d’abord</button>
    <div class="lab2" style="margin-top:16px">Pour confirmer, écris SUPPRIMER</div><input class="champ" id="suppr-ok" autocomplete="off" autocapitalize="characters">
    <button class="btn" data-a="suppr-ok" style="background:#A04A4A">Supprimer définitivement</button>
    <div class="sous" style="margin-top:12px;font-size:12px">${appliIphone() ? "Ton abonnement Apple ne s’arrête pas tout seul : arrête-le aussi dans Réglages › ton nom › Abonnements. " : "Si tu as un abonnement, arrête-le aussi dans les réglages de ton iPhone (ton nom › Abonnements). "}Les tickets déjà donnés à tes clientes ne seront plus consultables.${compteApple() ? (outilApple() ? " Apple va te demander de confirmer, pour couper le lien avec Loginail." : "") + " Si Loginail reste dans Réglages › ton nom › Connexion avec Apple, tu peux l’y enlever." : ""}</div>`);
}
const VUES = { acc: vueAccueil, ag: vueAgenda, cl: vueClientes, si: vueSite, re: vueReglages };
/* 22/12 (Marie : « quand j'appuie plusieurs fois sur Planning, les prénoms grandissent, rétrécissent », « dans Mon site, ça saute ») :
   retoucher l'onglet déjà ouvert refaisait TOUT l'écran de zéro. Si rien n'a changé (même dessin), on ne refait plus rien :
   on remonte seulement en haut. « rappui » ne vaut que pour ce toucher ; tous les autres redessins restent comme avant. */
let rappui = false;
function rendu() {
  if (S.bloque) return;   /* 25/11 (D123) : écran d'abonnement affiché, on ne redessine pas l'appli par-dessus (rechargement toutes les minutes, retour dans l'appli) */
  E.querySelectorAll(":scope>.vue").forEach(v => { const on = v.dataset.p === S.onglet; v.classList.toggle("on", on); if (on) { const h = VUES[v.dataset.p](); if (rappui && v._dessin === h && v.childElementCount) return; v._dessin = h; if (!garde(v, h) && !gardeHaut(v, h) && !gardeRonds(v, h) && !(window.__gardeBloc && window.__gardeBloc(v, h))) { v.innerHTML = h; const hh = v.querySelector(":scope>.v-haut"); if (hh) hh._cle = cleHaut(hh); if (v.dataset.p === "ag") v.querySelectorAll(RONDS_AG + ">button").forEach(b => { b._src = b.outerHTML; }); } } else { v._dessin = null; if (v.firstChild && !(window.__gardeBloc && window.__gardeBloc(v, ""))) v.innerHTML = ""; }   /* 21/12 : la rangée « Choisir mon look » reste (cachée), ses petits sites ne se rechargent pas (choisir-look.js) */ /* 13/11 (iPhone) : les pages cachées sont vidées, sinon l'iPhone envoyait parfois le toucher sur la page d'avant */ });
  E.querySelectorAll("[data-go]").forEach(b => b.classList.toggle("on", b.dataset.go === S.onglet && !!b.closest(".ong")));
  try { msFond(); } catch (e) { console.warn(e); }
}
/* 21/11 (Marie, iPhone : « quand je tape un nom, ça accroche ») : avant, chaque lettre refaisait TOUTE la page, case de recherche comprise ;
   l'iPhone perdait la case, le clavier sautait et les suggestions du clavier se cassaient. Maintenant, pendant qu'elle écrit, la case
   (et ce qui l'entoure) reste la même : on ne change que ce qui est autour (la liste). */
/* 20/12 (Marie : « quand j'appuie sur Trier, on a l'impression que j'appuie pas », et le sablier et « Importer mes clientes » clignotaient) :
   ouvrir, fermer ou choisir un tri redessinait TOUT Clientèle, ronds du haut compris ; l'iPhone redessine leur verre (le flou) en retard → ils clignotaient,
   et le rond Trier, remplacé sous le doigt, ne répondait pas. Maintenant, si le haut n'a pas changé (à part le rond de tri et son menu),
   on le garde tel quel : seuls le rond de tri, son menu et la liste en dessous changent. */
const cleHaut = n => { const c = n.cloneNode(true); c.querySelectorAll(".tris").forEach(x => x.remove()); const b = c.querySelector('[data-a="tri-menu"]'); if (b) { ["class", "style", "aria-label", "aria-expanded"].forEach(a => b.removeAttribute(a)); b.textContent = ""; } return c.outerHTML; };
function gardeHaut(v, h) {
  if (v.dataset.p !== "cl") return false;
  const vieux = v.querySelector(":scope>.v-haut"); if (!vieux || !vieux._cle) return false;
  const t = document.createElement("div"); t.innerHTML = h; const neuf = t.querySelector(":scope>.v-haut");
  if (!neuf || cleHaut(neuf) !== vieux._cle) return false;
  const tv = vieux.querySelector('[data-a="tri-menu"]'), tn = neuf.querySelector('[data-a="tri-menu"]');
  if (tv && tn) {
    ["class", "style", "aria-label", "aria-expanded"].forEach(a => tn.hasAttribute(a) ? tv.setAttribute(a, tn.getAttribute(a)) : tv.removeAttribute(a));
    if (tv.innerHTML !== tn.innerHTML) tv.innerHTML = tn.innerHTML;   /* 23/12 : le mot du tri choisi */
    const mv = vieux.querySelector(".tris"), mn = neuf.querySelector(".tris");
    if (mv && mn) mv.replaceWith(mn); else if (mv) mv.remove(); else if (mn) tv.after(mn);
  }
  const avant = [], apres = []; let vu = false;
  [...t.childNodes].forEach(n => { if (n === neuf) vu = true; else (vu ? apres : avant).push(n); });
  [...v.childNodes].forEach(n => { if (n !== vieux && !(n.classList && n.classList.contains("v-ban"))) n.remove(); });
  vieux.before(...avant); v.append(...apres);
  return true;
}
/* 23/12 (Marie : « le Fermer mon salon clignote quand je vais à gauche et à droite du planning ») : chaque glissé (et la relecture de la semaine juste après)
   refaisait TOUT le Planning, ronds du haut compris : le cadenas renaissait vide, recevait son dessin et son verre après coup, et l'iPhone redessinait
   ce verre (le flou) en retard. Maintenant les ronds (et la ligne qui les porte) restent LES MÊMES, jamais retirés de la page : on ne change
   que ce qui est autour. Un rond qui arrive, qui part, ou son petit nombre qui change : seul celui-là bouge. _src = le rond tel que l'écran l'a écrit. */
const RONDS_AG = ":scope>.v-haut>.tete>.v-ronds";
function gardeRonds(v, h) {
  if (v.dataset.p !== "ag") return false;
  const z = v.querySelector(RONDS_AG); if (!z || !z.firstElementChild) return false;
  const t = document.createElement("div"); t.innerHTML = h; const nz = t.querySelector(RONDS_AG); if (!nz) return false;
  const cle = b => ["su", "plus", "av", "at", "atp", "md", "a", "s5"].map(k => b.dataset[k] || "").join("|");
  const restent = new Map([...z.children].filter(b => b._src).map(b => [cle(b), b])), neufs = [...nz.children], L = [];
  neufs.forEach(n => {
    const src = n.outerHTML, b = restent.get(cle(n)); n._src = src;
    if (!b) return L.push(n);
    restent.delete(cle(n));
    if (b._src !== src) {
      const d = document.createElement("div"); d.innerHTML = b._src; const o = d.firstElementChild, dess = x => [...x.querySelectorAll("svg")].map(s => s.outerHTML).join("");
      if (dess(o) !== dess(n)) { b.replaceWith(n); return L.push(n); }
      o.classList.forEach(c => { if (!n.classList.contains(c)) b.classList.remove(c); }); n.classList.forEach(c => { if (!o.classList.contains(c)) b.classList.add(c); });
      [...o.attributes].forEach(x => { if (x.name !== "class" && !n.hasAttribute(x.name)) b.removeAttribute(x.name); });
      const sans = x => [...x.childNodes].filter(y => y.nodeName !== "svg"), txt = x => sans(x).map(y => y.outerHTML || y.data).join("");
      if (txt(o) !== txt(n)) { sans(b).forEach(y => y.remove()); b.append(...sans(n)); }
      b._src = src;
    }
    [...n.attributes].forEach(x => { if (x.name !== "class" && x.name !== "style" && b.getAttribute(x.name) !== x.value) b.setAttribute(x.name, x.value); });
    b.removeAttribute("data-tv-ok");   /* agenda-vues.js remesure le nom du mois à chaque dessin */
    L.push(b);
  });
  [...z.childNodes].forEach(x => { if (!L.includes(x)) x.remove(); });
  L.forEach((b, i) => { if (b.parentNode !== z) i ? L[i - 1].after(b) : z.prepend(b); });
  for (let a = z, b = nz; a !== v; a = a.parentNode, b = b.parentNode) {
    [...a.attributes].forEach(x => b.hasAttribute(x.name) || a.removeAttribute(x.name)); [...b.attributes].forEach(x => a.getAttribute(x.name) !== x.value && a.setAttribute(x.name, x.value));
    const pa = a.parentNode, ap = [...b.parentNode.childNodes], i = ap.indexOf(b);
    [...pa.childNodes].forEach(x => { if (x !== a) x.remove(); }); a.before(...ap.slice(0, i)); a.after(...ap.slice(i + 1));
  }
  return true;
}
function garde(v, h) {
  const vive = document.activeElement; if (!vive || vive.id !== "cherche" || !v.contains(vive)) return false;
  const t = document.createElement("div"); t.innerHTML = h; let n = t.querySelector("#cherche"); if (!n) return false;
  const chemin = []; for (let a = vive, b = n; ; a = a.parentNode, b = b.parentNode) { if (!a || !b) return false; chemin.push([a, b]); if (b.parentNode === t) { if (a.parentNode !== v) return false; break; } }
  for (const [a, b] of chemin) { const pa = a.parentNode, pb = b.parentNode, ap = [...pb.childNodes], i = ap.indexOf(b);
    if (pa !== v) { [...pa.attributes].forEach(x => pb.hasAttribute(x.name) || pa.removeAttribute(x.name)); [...pb.attributes].forEach(x => pa.getAttribute(x.name) !== x.value && pa.setAttribute(x.name, x.value)); }
    [...pa.childNodes].forEach(x => x !== a && x.remove()); ap.slice(0, i).forEach(x => pa.insertBefore(x, a)); ap.slice(i + 1).forEach(x => pa.appendChild(x)); }
  return true;
}
/* 09/11 (Marie) : « Mon site » a le même fond que son site (le fond choisi dans le nuancier) */
let F100P = null;
function msFond() {
  const b = brouillon(), fo = (b && b.fond) || (S.site && S.site.donnees && S.site.donnees.fond) || "", on = S.onglet === "si" && !!fo;
  E.classList.toggle("ms-f", on); if (!on) return;
  if (E.dataset.msFond === fo && E.querySelector(":scope>.fond-site")) return;
  const pose = () => { const i = window.F100 && F100.idx[fo]; if (i == null) { E.classList.remove("ms-f"); return; } F100.poseFond(document, i, false); E.dataset.msFond = fo; };
  if (window.F100) return pose();
  if (!F100P) F100P = window.__chargeF100 ? __chargeF100() : Promise.resolve(false);   /* 04/12 (T-52) : les fonds de loginail.fr lus dans une boîte fermée (fix-donnees-memoire.js), plus exécutés dans l'appli */
  F100P.then(pose);
}

/* ---------- les feuilles ---------- */
function feuilleRdv(id) {
  const r = S.rdv.find(x => x.id === id) || (S.cloche || []).find(x => x.id === id); if (!r) return; const d = new Date(r.debut), f = new Date(r.fin), t = r.clientes?.telephone?.replace(/\s/g, "");
  ouvre(`<div class="fiche-t"><div><h3 style="text-align:left;margin:0">${esc(nomRdv(r))}</h3><div class="sous" style="text-align:left;margin:2px 0 0">${[hm(d) + " – " + hm(f), esc(titreRdv(r)), r.prix ? euros(r.prix) : ""].filter(Boolean).join(" · ")}</div></div>
    ${t ? `<div class="ronds"><button data-href="tel:${esc(t)}" aria-label="Appeler">${I.tel}</button><button data-href="sms:${esc(t)}" aria-label="Message">${I.msg}</button></div>` : ""}</div>
    ${r.source === "en_ligne" ? `<div class="sous" style="text-align:left;margin:10px 0 0">Réservé en ligne${window.LOGI_ACOMPTE && LOGI_ACOMPTE.paypal && LOGI_ACOMPTE.paypal(r) ? " · acompte par PayPal" : r.acompte && !r.acompte_etat ? " · acompte de " + euros(r.acompte) + (r.acompte_paye ? " payé" : " (à régler au salon)") : ""}</div>${window.LOGI_ACOMPTE ? LOGI_ACOMPTE.fiche(r) : ""}` : ""}
    ${CAISSE() && r.cliente_id && r.statut !== "annule" && r.statut !== "absente" ? (ticketDe(r) ? `<div class="sous" style="text-align:left;margin:12px 0 0">Encaissé ✓ · ticket n° ${esc(ticketDe(r).numero)}</div><button class="btn clair" data-a="qr-voir" data-t="${ticketDe(r).id}" style="margin-top:10px">Revoir son ticket</button>`
      : exempleEncaisse(r) ? `<div class="sous" style="text-align:left;margin:12px 0 0">Encaissé ✓<br>Cliente d’exemple : rien n’est compté dans ta caisse.</div>`
      : `<button class="btn" data-a="encaisser" data-id="${r.id}" style="margin-top:16px">Encaisser${prixBouge(r) ? "" : " · " + euros(resteDe(r))}</button>`) : ""}
    ${r.statut === "prevu" ? `<button class="btn${CAISSE() && r.cliente_id ? " clair" : ""}" data-a="statut" data-s="fini" data-id="${r.id}" style="margin-top:${CAISSE() && r.cliente_id ? 8 : 16}px">C’est fini</button>
    <div class="petits"><button data-a="decaler" data-id="${r.id}">Décaler</button><button data-a="statut" data-s="absente" data-id="${r.id}">Absence</button><button data-a="statut" data-s="annule" data-id="${r.id}">Annuler ${r.cliente_id ? "son" : "le"} rendez-vous</button></div>`
    : `<div class="sous" style="margin-top:14px">${{ fini: "Rendez-vous fini", absente: "Absence", annule: "Annulé" }[r.statut]}</div><div class="petits">${r.statut === "annule" ? `<button data-a="rdv-suppr" data-id="${r.id}">Supprimer le créneau</button>` : `<button data-a="statut" data-s="prevu" data-id="${r.id}">Remettre comme prévu</button>`}</div>`}`);
}
let N = {};
function feuilleNouveau(m) {   /* 17/11 (Marie) : d'abord la cliente, puis la prestation, puis l'heure */
  const j = new Date(S.jour); j.setHours(0, 0, 0, 0); N = { jour: j, m: m ?? 9 * 60, cli: null, presta: null };
  const P = prestasDispo();
  /* 22/11 (Marie, version A choisie) : fenêtre plus petite. Date et heure en 2 pastilles sous le titre (l'heure s'ouvre en touchant la pastille),
     les prestations sur une seule ligne qui glisse, le bouton dit l'heure de fin. */
  const hh = `${String(Math.floor(N.m / 60)).padStart(2, "0")}:${String(N.m % 60).padStart(2, "0")}`;
  ouvre(`<div class="n-tete"><h3>Nouveau rendez-vous</h3><div class="n-ph"><span class="n-p"><svg viewBox="0 0 24 24"><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/></svg>${COURT[(j.getDay() + 6) % 7]}. ${j.getDate()} ${MOISC[j.getMonth()]}</span><label class="n-p n-ph-h"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg><span id="n-h-t">${hh.replace(/^0/, "")}</span><input id="n-h" type="time" value="${hh}" step="900" aria-label="Heure"></label></div></div>
    <div style="display:flex;gap:8px;align-items:center"><input class="champ" id="n-cli" placeholder="Tape la 1re lettre : A, B, C…" autocomplete="off" autocapitalize="words" style="flex:1;min-width:0;margin:0"><button class="n-plus" data-a="n-neuve" id="n-neuve" aria-label="Nouvelle fiche"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="10" cy="8" r="3.4"/><path d="M3.8 19c.6-3.4 3.2-5.4 6.2-5.4s5.6 2 6.2 5.4"/><path d="M19 8v6M16 11h6"/></svg></button></div><div id="n-sug" class="n-sug"></div><datalist id="n-cl">${S.clientes.map(c => `<option value="${esc(nomCli(c))}">`).join("")}</datalist>
    <div id="n-neuve-z" hidden><div class="lab2">Son téléphone <small style="text-transform:none;letter-spacing:0;opacity:.6">facultatif</small></div><input class="champ" id="n-tel" inputmode="tel" placeholder="06 12 34 56 78" autocomplete="off"></div>
    <div class="lab2">Prestation</div><div class="chips n-glisse">${P.map((p, i) => `<button class="chip" data-np="${i}">${esc(p.nom)}<span>${duree(p.duree || 60)}</span></button>`).join("") || '<span class="sous">Ajoute tes prestations dans Réglages</span>'}</div>
    <button class="btn" data-a="nouveau-ok" style="margin-top:16px">Enregistrer</button>`);
  nFin();
}
{ const st = document.createElement("style"); st.textContent = `
.cherche-x{flex:none;width:19px;height:19px;margin:0 -4px 0 4px;border:0;border-radius:50%;background:rgba(30,28,27,.28);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;animation:chx .18s ease both;position:relative}
.cherche-x::after{content:"";position:absolute;inset:-12px}
.cherche-x svg{stroke:currentColor;stroke-width:3;fill:none;stroke-linecap:round}
.cherche-x:active{background:rgba(30,28,27,.45)}
@keyframes chx{from{opacity:0;transform:scale(.6)}}`; document.head.appendChild(st); }
/* l'heure dans la pastille et l'heure de fin dans le bouton « Enregistrer · 12:00 – 13:30 » */
function nFin() {
  const i = document.getElementById("n-h"), t = document.getElementById("n-h-t"), b = document.querySelector('.fc [data-a="nouveau-ok"]'); if (!i || !b) return;
  const [h, m] = (i.value || "09:00").split(":").map(Number), deb = h * 60 + m, f = deb + ((N.presta && N.presta.duree) || 0), hx = x => Math.floor(x / 60) % 24 + ":" + String(x % 60).padStart(2, "0");
  if (t) t.textContent = hx(deb);
  /* 24/11 nuit (Marie : « je dois encore appuyer 2 fois sur Enregistrer ») : on ne réécrit le bouton que si son texte change vraiment
     (réécrit sous le doigt, l'iPhone perd le toucher) */
  const hNeuf = N.presta ? `Enregistrer <span style="opacity:.6;font-size:.9em">· ${hx(deb)} – ${hx(f)}</span>` : "Enregistrer";
  if (b._h !== hNeuf) { b._h = hNeuf; b.innerHTML = hNeuf; }
}
document.addEventListener("input", e => { if (e.target.id === "n-h") nFin(); });
document.addEventListener("change", e => { if (e.target.id === "n-h") nFin(); });
{ const st = document.createElement("style"); st.textContent = `
.n-tete h3{text-align:left;margin:0 44px 8px 0;font-size:26px}
.n-ph{display:flex;gap:6px;margin-bottom:14px;flex-wrap:wrap}
.n-p{position:relative;height:34px;padding:0 13px;border-radius:999px;background:#fff;border:1px solid rgba(30,28,27,.12);display:inline-flex;align-items:center;gap:6px;font-size:14px;color:inherit;white-space:nowrap}
.n-p svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.6;flex:none}
.n-ph-h{cursor:pointer;transition:transform .12s}.n-ph-h:active{transform:scale(.96)}
.n-ph-h input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;margin:0;padding:0;font-size:16px;-webkit-appearance:none;appearance:none;cursor:pointer}
.fc .chips.n-glisse{display:flex!important;flex-wrap:nowrap;gap:7px;overflow-x:auto;scrollbar-width:none;margin:0 -24px;padding:0 24px 2px;scroll-padding:0 24px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;-webkit-mask:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 36px),transparent);mask:linear-gradient(90deg,transparent 0,#000 14px,#000 calc(100% - 36px),transparent)}
.feuille:has(.n-tete){padding-bottom:calc(env(safe-area-inset-bottom,0px) + 22px)!important}
.fc .chips.n-glisse::-webkit-scrollbar{display:none}
.fc .chips.n-glisse .chip{flex:none;width:auto!important;min-height:50px;max-width:200px;scroll-snap-align:start;transition:background .18s,color .18s,transform .12s}
.fc .chips.n-glisse .chip:active{transform:scale(.96)}
.fc .chips.n-glisse + .rv-tot:empty{display:none}
/* 22/11 (Marie : « je tape M, ça va jusqu'en haut ») : les clientes proposées sur UNE ligne qui glisse, la fenêtre ne grandit presque plus */
.fc .n-sug{flex-direction:row!important;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;gap:6px!important;margin:8px -24px 0!important;padding:0 24px 2px}
.fc .n-sug::-webkit-scrollbar{display:none}
.fc .n-sug button{width:auto!important;flex:none;border-radius:999px!important;padding:4px 13px 4px 4px!important;border:1px solid rgba(30,28,27,.1)!important;white-space:nowrap;animation:nsg .18s ease both}
.fc .n-sug button span{display:none}
.fc .n-sug .sous{flex:none;align-self:center;white-space:nowrap;margin:0!important}
@keyframes nsg{from{opacity:0;transform:translateY(4px)}}`; document.head.appendChild(st); }
/* 22/11 (Marie) : « Nouveau jour » dit le jour de la semaine. Une case date ne sait pas l'écrire : on l'écrit dessous,
   et la vraie case, transparente, garde le calendrier du téléphone. */
const jourLong = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
["input", "change"].forEach(ev => document.addEventListener(ev, e => { if (e.target.id !== "dc-j") return;
  const t = document.getElementById("dc-j-t"); if (t) t.textContent = e.target.value ? jourLong(new Date(e.target.value + "T12:00:00")) : "Choisis un jour"; }));
/* à la souris, le calendrier ne s'ouvrait que sur sa petite icône */
document.addEventListener("click", e => { if (e.target.id === "dc-j" && e.target.showPicker && matchMedia("(pointer:fine)").matches) try { e.target.showPicker(); } catch (x) {} });
{ const st = document.createElement("style"); st.textContent = `
#E .dc-jour{position:relative;box-sizing:border-box;height:52px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:16px}
#E .dc-jour span{white-space:nowrap}
#E .dc-jour svg{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6}
#E .dc-jour:focus-within{outline:1.5px solid var(--v-acc,#B5475E)}
#E .dc-jour input{position:absolute;inset:0;width:100%;height:100%;min-width:0;margin:0;padding:0;border:0;opacity:0;font-size:16px;-webkit-appearance:none;appearance:none;cursor:pointer}`; document.head.appendChild(st); }
function feuilleCliente(id) {
  const c = id ? S.clientes.find(x => x.id === id) || {} : {};
  const w = id && (S.vis || {})[id];
  ouvre(`<h3>${id ? esc(nomCli(c)) : "Nouvelle fiche"}</h3>${w && (w.n || w.proch) ? `<div class="sous" style="text-align:left;margin:4px 0 0">${w.n ? w.n + " visite" + (w.n > 1 ? "s" : "") + (w.der ? " · dernière le " + jourCourt(w.der) : "") : "Aucune visite"}${w.proch ? " · prochain rendez-vous le " + jourCourt(w.proch) : ""}</div>` : ""}<div class="form" style="margin-top:12px">
    <label>Prénom<input id="c-p" value="${esc(c.prenom)}" autocomplete="off" autocapitalize="words"></label><label>Nom<input id="c-n" value="${esc(c.nom)}" autocomplete="off" autocapitalize="words"></label>
    <label>Téléphone<input id="c-t" value="${esc(c.telephone)}" inputmode="tel"></label><label>Instagram<input id="c-ig" value="${c.instagram ? "@" + esc(c.instagram) : ""}" placeholder="@son.compte" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label><label>E-mail<input id="c-e" value="${esc(c.email)}" inputmode="email"></label>
    <label><span>Anniversaire <small>facultatif</small></span><input id="c-a" type="date" value="${esc(c.anniversaire || "")}"></label></div>
    <label style="display:flex;align-items:center;gap:10px;margin:12px 2px 0;font-size:13.5px;text-align:left"><input id="c-oka" type="checkbox" ${c.ok_sms_anniv ? "checked" : ""} style="width:20px;height:20px;flex:none">Lui envoyer un SMS pour son anniversaire (accord donné)</label>
    <div class="lab2">Notes</div><textarea class="msg" id="c-no" rows="1" placeholder="Par exemple : aime les formes amande">${esc(c.notes)}</textarea>
    <button class="btn" data-a="cli-ok" data-id="${id || ""}">${id ? "Enregistrer" : "Ajouter"}</button>`);
}
const brouillon = () => { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || null; } catch (e) { return null; } };
const enSlug = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
function feuilleSite() {
  const b = brouillon(), slug = S.site?.slug || enSlug(b?.nom || S.profil.nom_salon);
  ouvre(`<h3>Mon site sur internet</h3><div class="sous">Les réservations arrivent toutes seules dans ton Planning.</div>
    <div class="lab2">Son adresse</div><input class="champ" id="site-slug" value="${esc(slug)}" autocapitalize="off" autocomplete="off">
    <div class="sous" style="text-align:left;font-size:12px">Seulement des lettres, des chiffres et des tirets.</div>
    <button class="btn" data-a="site-ok"${b ? "" : " disabled"}>${S.site?.en_ligne ? "Mettre à jour mon site" : "Mettre mon site en ligne"}</button>`);
}
/* 20/12 : la case « Fiche Google » reste vide ; en gris, le nom de la fiche déjà reliée (jamais le long lien de Google, illisible) */
/* 23/12 (Marie : le lien « Partager » de Google refusé) : Google donne maintenant share.google/… (ou g.co/kgs/…, ou l'adresse de la recherche).
   Ces liens donnent le nom du salon, pas son adresse : on envoie aussi sa ville et son téléphone, pour ne jamais lire la fiche d'un autre salon du même nom. */
const lienGoogleDe = t => { t = String(t || "").trim(); const h = (t.match(/https?:\/\/\S+/i) || [])[0] || (/^\S+\.\S+\/\S+$/.test(t) ? "https://" + t : "");
  return /^https?:\/\/(([a-z0-9-]+\.)*(google\.(com|[a-z]{2}|com?\.[a-z]{2})|goo\.gl)|share\.google|g\.co\/kgs)\//i.test(h) ? h : ""; };
const lienPartageGoogle = l => /^https?:\/\/(share\.google\/|g\.co\/kgs\/|(www\.)?google\.(com|[a-z]{2}|com?\.[a-z]{2})\/(search\?|share\.google\?))/i.test(l);
window.lienGoogleDe = lienGoogleDe; window.lienPartageGoogle = lienPartageGoogle;
const ficheGoogleAide = () => { const b = (S.site && brouillon()) || {}; return b.placeId ? `${String(b.nomGoogle || b.nom || "Reliée").trim()} ✓` : "Colle ton lien Google Maps"; };
function feuilleSalon() {
  const p = S.profil;
  /* 17/12 (Marie : « Mon salon et Le salon, c'est trop similaire ; mets Mon salon à l'intérieur de Le salon ») : UNE fenêtre « Le salon » =
     la photo du salon en haut (modules/photos.js, PH2_BLOC) + prénom, ville, téléphone, fiche Google (23/12 : le nom a sa propre ligne). */
  ouvre(`<h3>Le salon</h3>${window.PH2_BLOC ? PH2_BLOC("salon") : ""}<div class="form" style="margin-top:12px"><label>Mon prénom<input id="s-p" value="${esc(p.prenom)}"></label>
    <label>Téléphone<input id="s-t" value="${esc(p.telephone)}" inputmode="tel"></label><label>Ville<input id="s-v" value="${esc(p.ville)}"></label><label>Fiche Google<input id="s-g" value="" placeholder="${esc(ficheGoogleAide())}" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false"></label></div><button class="btn" data-a="salon-ok">Enregistrer</button>`);
}
/* 23/12 (Marie : « si je commence par le nom, bah le nom ») : le nom, écrit en premier sur le site, a sa ligne en premier dans Mon site (avant : dans « Le salon ») */
const nomSalon = () => (S.site && (brouillon() || {}).nom) || (S.profil && S.profil.nom_salon) || "";
function feuilleNomSalon() {
  ouvre(`<h3>Nom du salon</h3><div class="sous">Tout en haut de ton site</div><div class="form" style="margin-top:12px"><label>Nom du salon<input id="s-s" value="${esc(nomSalon())}" placeholder="Nom de ton salon" autocomplete="off"></label></div><button class="btn" data-a="nom-salon-ok">Enregistrer</button>`);
}
/* 23/12 (D446, Marie : « Oui, ajoute-la ») : son Instagram, affiché sur le site, ne se changeait plus après la création. Rangé dans b.insta = "@nom" ; vide = la partie disparaît du site */
const nomInsta = v => { v = String(v || "").trim(); const u = v.match(/instagram\.com\/([^/?#\s]+)/i); return (u ? u[1] : v).replace(/^@+/, "").trim(); };
function feuilleInsta() {
  const ig = nomInsta((brouillon() || {}).insta);
  ouvre(`<h3>Mon Instagram</h3><div class="sous">En bas de ton site</div><div class="form" style="margin-top:12px"><label>Ton nom Instagram<input id="s-ig" value="${ig ? "@" + esc(ig) : ""}" placeholder="@ton.instagram" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></label></div><button class="btn" data-a="mon-insta-ok">Enregistrer</button>`);
}
function feuillePrestas() {
  if (listeUnique() && MSF["ms-presta"]) return ouvre(MSF["ms-presta"]());   /* le même écran que Mon site › Prestations et prix */
  ouvre(`<h3>Mes prestations</h3><div class="liste" style="margin-top:12px">${S.prestations.map(p => `<div class="ligne" data-a="presta" data-id="${p.id}"><div class="t">${esc(p.nom)}<span>${duree(p.duree_min)}</span></div><em>${euros(p.prix) || "Sans prix"}</em><span class="fl">›</span></div>`).join("") || '<div class="ligne"><div class="t">Aucune prestation</div></div>'}</div>
    <button class="btn" data-a="presta" data-id="">Ajouter une prestation</button>`);
}
/* 22/11 (Marie : « y a des prestations qui durent moins de 30 min ») : 15, 30, 45 min, 1 h, 1 h 30, 2 h, 2 h 30.
   Une durée déjà enregistrée hors de la liste (1 h 15, 3 h…) garde sa pastille : avant, enregistrer la remplaçait par 1 h sans le dire. */
const DUREES_PRESTA = [15, 30, 45, 60, 90, 120, 150, 180];   /* 180 = « 3 h et + » (modules/retours-2211.js) */
const dureesPour = v => [...new Set(+v > 0 ? [...DUREES_PRESTA, +v] : DUREES_PRESTA)].sort((a, b) => a - b);
function feuillePresta(id) {
  const p = id ? S.prestations.find(x => x.id === id) || {} : { duree_min: 60 };
  ouvre(`<h3>${id ? esc(p.nom) : "Nouvelle prestation"}</h3><div class="form" style="margin-top:12px"><label>Nom<input id="p-n" value="${esc(p.nom)}"></label><label>Prix en €<input id="p-p" value="${p.prix ?? ""}" inputmode="decimal"></label></div>
    <div class="lab2">Durée</div><div class="chips ch-dur">${dureesPour(p.duree_min).map(d => `<button class="chip${d === p.duree_min ? " on" : ""}" data-nd="${d}">${duree(d)}</button>`).join("")}</div>
    <button class="btn" data-a="presta-ok" data-id="${id || ""}" style="margin-top:14px">Enregistrer</button>${id ? `<div class="petits"><button data-a="presta-suppr" data-id="${id}">Supprimer</button></div>` : ""}`);
}

/* ---------- la caisse (06/11) : encaisser, le ticket (QR code ou e-mail), ma caisse, le livre des recettes ---------- */
const TICKET_URL = id => (/^https?:$/.test(location.protocol) ? location.origin : "https://app.loginail.fr") + "/loginail-creer/ticket.html?t=" + id;   /* plus tard : https://loginail.fr/ticket?t=… */
const MOYENS = [["virement", "Par virement"], ["especes", "En espèces"], ["carte", "Par carte"]];
const NOM_MOYEN = { especes: "espèces", carte: "carte", virement: "virement", en_ligne: "en ligne" };
/* 16/12 (D315) : payé avec le lien de la pro (PayPal, Lydia…) = ticket « en_ligne » + details.paye_par (modules/lien-paiement.js) */
const nomMoyenT = t => t.details?.paye_par?.par === "lien" ? (t.details.paye_par.nom || "mon lien") : (NOM_MOYEN[t.moyen] || "");
const CAISSE = () => S.profil.caisse_active !== false;
const ticketDe = r => (S.tickets || []).find(t => t.rendez_vous_id === r.id) || TK_VIEUX[r.id];   /* 23/12 (G3) : aussi le ticket d'un vieux rendez-vous */
/* 23/12 : le rendez-vous d'une « Cliente d'exemple » (modules/exemples.js) n'a jamais de ticket ; « encaissé » pour de faux = noté dans ce téléphone seulement */
const rdvExemple = r => !!r && (r.exemple === true || String(r.id).indexOf("exemple-") === 0);
const exempleEncaisse = r => rdvExemple(r) && !!(window.__exempleEncaisse && __exempleEncaisse(r.id));
const resteDe = r => Math.max(0, (+r.prix || 0) - (r.acompte_paye ? +r.acompte || 0 : 0));
const duMois = () => { const m = new Date(); return (S.tickets || []).filter(t => { const d = new Date(t.cree_le); return d.getMonth() === m.getMonth() && d.getFullYear() === m.getFullYear(); }); };
/* 09/12 (D241, idée de Marie : « une fille qui commence l'appli au milieu du mois ») : « Déjà encaissé avant Loginail ».
   Un seul montant pour le mois où elle commence ; il s'ajoute au total du mois et à l'URSSAF, il ne fait pas de ticket. */
const cleMois = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
const avantLog = () => { const a = S.profil.deja_encaisse; return a && a.mois === cleMois(new Date()) ? a : null; };
const montantAvant = () => +(avantLog()?.montant) || 0;
/* le même montant pour Mon bilan (suite.js, depenses.js) et la déclaration URSSAF (urssaf.js) : compté si son mois tombe dans [de, a[ */
function avantEntre(de, a) { const x = S.profil && S.profil.deja_encaisse, m = x && /^(\d{4})-(\d\d)$/.exec(x.mois || ""); if (!m || !(+x.montant > 0)) return 0;
  const d = new Date(+m[1], +m[2] - 1, 1); return d >= de && d < a ? +x.montant : 0; }
const premierMois = () => cleMois(new Date(S.profil.cree_le || S.user?.created_at || Date.now())) === cleMois(new Date());
const totalMois = () => duMois().reduce((a, t) => a + (+t.total || 0), 0) + montantAvant();
const legal = () => { const D = (S.site && S.site.donnees) || {}, L = D.legal || {};
  return { salon: L.entreprise || D.nom || S.profil.nom_salon || "", nomComplet: L.nomComplet || "", adresse: L.adresse || [D.rue, [D.cp, D.ville].filter(Boolean).join(" ")].filter(Boolean).join(", "), siret: L.siret || "", tvaNon: L.tvaNon !== false }; };
let K = {};
/* 22/11 (Marie, D80) : avec « à partir de » ou « sur devis », le vrai prix se décide au salon */
const prixBouge = r => { if (prixDe(r.prix) == null) return true; const t = String(titreRdv(r) || "").split(" + ");
  return prestasDuSite().some(p => t.includes(p.nom) && LOGI_PRESTA.type(p) !== "fixe"); };
const finalDe = () => { const s = String($("#k-prix", E)?.value || "").replace(/[\s€]/g, "").replace(",", "."); return /^\d+(\.\d{1,2})?$/.test(s) ? +s : null; };
/* 01/12 (D182) : payé en partie (ou en entier) avec une carte cadeau (modules/cartes.js) : déjà encaissée le jour où elle a été vendue, on ne la compte pas une 2e fois */
/* 14/12 (D283) : une carte « prestation » paie la prestation EN ENTIER, même si son prix a monté depuis la vente (le plus grand entre
   ce qui a été payé et le prix d'aujourd'hui, __ccEnc.prix) ; jamais plus que le total : une option en plus reste à payer */
const ccDe = (r, f) => K.cc ? Math.round(Math.min(K.cc.presta && window.__ccEnc && __ccEnc.prix ? __ccEnc.prix(K.cc) : +K.cc.reste || 0, Math.max(0, (f || 0) - (r.acompte_paye ? +r.acompte || 0 : 0))) * 100) / 100 : 0;
const aPayer = (r, f) => Math.round(Math.max(0, (f || 0) - (r.acompte_paye ? +r.acompte || 0 : 0) - ccDe(r, f)) * 100) / 100;
const ecritEuros = n => euros(n) || "0 €";
function majFinal() {
  const r = K.r, f = finalDe(); if (!r || !$("#k-prix", E)) return;
  E.querySelectorAll("[data-k-total]").forEach(x => { x.textContent = ecritEuros(f || 0); });
  E.querySelectorAll("[data-k-reste]").forEach(x => { x.textContent = ecritEuros(aPayer(r, f)); });
  E.querySelectorAll("[data-k-cc]").forEach(x => { x.textContent = "− " + ecritEuros(ccDe(r, f)); });
  $('[data-a="encaisser-ok"]', E).textContent = f == null ? "Écris le prix final" : "Encaisser " + ecritEuros(aPayer(r, f));
}
document.addEventListener("input", e => { if (e.target.id === "k-prix") majFinal(); });
document.addEventListener("click", e => { const b = e.target.closest?.("[data-kp]"); if (!b || !K.r) return; e.stopPropagation();
  const i = $("#k-prix", E); if (!i) return;
  i.value = b.dataset.kp === "depart" ? String(prixDe(K.r.prix) ?? "").replace(".", ",") : String(Math.round(((finalDe() || 0) + +b.dataset.kp) * 100) / 100).replace(".", ",");
  majFinal(); }, true);
function feuilleEncaisser(id) {
  const r = S.rdv.find(x => x.id === id); if (!r) return; const ex = rdvExemple(r);   /* une cliente d'exemple : jamais de vraie carte cadeau dessus */
  K = { r, moyen: "especes", envoi: "qr", cc: window.__ccEnc && !ex ? __ccEnc.pre() : null };
  const reste = resteDe(r), d = new Date(r.debut), lg = legal();
  ouvre(`<h3>Encaisser</h3><div class="sous">${esc(nomRdv(r))} · ${esc(titreRdv(r))}</div>
    <div class="lab2" style="text-align:center"><label for="k-prix">Prix final</label></div>
    <div class="k-final"><input id="k-prix" inputmode="decimal" autocomplete="off" value="${String(prixDe(r.prix) ?? "").replace(".", ",")}" placeholder="0"><span>€</span></div>
    <div class="k-plus">${[5, 10, 15].map(n => `<button type="button" data-kp="${n}">+ ${n} €</button>`).join("")}${prixDe(r.prix) == null ? "" : '<button type="button" data-kp="depart">Prix de départ</button>'}</div>
    ${r.acompte_paye && +r.acompte ? `<div class="k-reste"><span>Acompte déjà payé : ${euros(+r.acompte)}</span><span>Reste : <b data-k-reste>${ecritEuros(reste)}</b></span></div>` : ""}
    ${ex ? "" : `<div id="k-cc">${window.__ccEnc ? __ccEnc.ligne(r) : ""}</div>`}
    <div class="lab2" style="text-align:center">Elle paie</div><div class="pc-g" style="justify-content:center">${MOYENS.map(m => `<button class="chip${m[0] === "especes" ? " on" : ""}" data-km="${m[0]}">${m[1]}</button>`).join("")}</div>
    <div class="lab2">Son ticket <button data-a="voir-ticket" style="float:right;border:0;background:none;font:inherit;font-size:11px;letter-spacing:0;text-transform:none;text-decoration:underline;cursor:pointer;color:var(--noir)">Voir son ticket ›</button></div>
    <div class="nt-papier" id="k-pap" hidden><div class="nt-h"><div><b>${esc(lg.salon)}</b><span>${esc(lg.adresse)}</span></div><div class="nt-n">Ticket n° (à l’encaissement)<span>${d.toLocaleDateString("fr-FR")}</span></div></div>
      <div class="nt-cl">Pour : ${esc(nomRdv(r))}</div><div class="nt-l"><span>${esc(titreRdv(r) || "Prestation")} · 1</span><b data-k-total>${ecritEuros(+r.prix || 0)}</b></div><div class="nt-l nt-t"><span>Total</span><b data-k-total>${ecritEuros(+r.prix || 0)}</b></div>
      ${r.acompte_paye && +r.acompte ? `<div class="nt-l nt-g"><span>Acompte déjà payé</span><b>− ${euros(+r.acompte)}</b></div>` : ""}<div class="nt-l nt-g"><span>Payé au salon</span><b data-k-reste>${ecritEuros(reste)}</b></div>
      <div class="nt-pied">${lg.tvaNon ? "TVA non applicable, art. 293 B du CGI · " : ""}${lg.siret ? "SIRET " + esc(lg.siret) : '<span style="color:#A04A4A">SIRET à compléter dans Mon site</span>'}</div></div>
    <button class="btn" data-a="encaisser-ok" style="margin-top:16px">${prixDe(r.prix) == null ? "Écris le prix final" : "Encaisser " + ecritEuros(reste)}</button>
    <div style="text-align:center;font-size:12.5px;color:var(--v-doux,#776D64);margin-top:10px;line-height:1.45">${ex ? "C’est une cliente d’exemple : essaie, rien n’est compté." : "Ensuite, un scan du QR code, et le ticket arrive sur le téléphone."}</div>`);
  if (K.cc) majFinal();
}
/* 04/12 (T-47) : encaisser sans laisser l'argent « dans le vide ». Le serveur ne sait pas encore tout faire d'un coup (proposition :
   une seule fonction serveur « encaisser », voir docs/preuves/v10-audit-0412/corrections-donnees.md). En attendant, côté téléphone :
   1) on regarde d'abord si ce rendez-vous a déjà un ticket tout frais (un essai d'avant coupé par le réseau) : on le reprend, jamais 2 tickets ;
   2) le ticket (l'argent) est écrit en premier ; un numéro pris en même temps par un autre téléphone est redemandé ;
   3) la carte cadeau est débitée à partir de son solde RELU sur le serveur, une seule fois par ticket ;
   4) le passage à « fini » est vérifié ; chaque envoi raté pour cause de réseau est réessayé une fois ;
   5) s'il reste quelque chose à faire, elle le lit clairement, et toucher « Encaisser » à nouveau finit le travail sans doublon. */
const sansReseau = e => !!e && !e.code && /fetch|network|load failed|réseau|internet|timeout|abort/i.test(String(e.message || e));
async function deuxFois(f) { let r; try { r = await f(); } catch (e) { r = { data: null, error: e }; }
  if (r && r.error && sansReseau(r.error)) { await new Promise(o => setTimeout(o, 900)); try { r = await f(); } catch (e) { r = { data: null, error: e }; } }
  return r; }
/* 23/12 (tour complet du 23/12, G2 « un seul Encaisser peut créer deux tickets » et G3 « un vieux rendez-vous déjà encaissé
   propose encore Encaisser ») : UN rendez-vous = UN ticket, jamais deux, jamais zéro.
   a) on cherche d'abord N'IMPORTE QUEL ticket de ce rendez-vous (avant : seulement ceux de moins de 15 minutes → un rendez-vous
      encaissé la veille, ou sur un autre appareil 20 minutes plus tôt, recevait un 2e ticket) ;
   b) l'envoi du ticket n'est plus refait à l'aveugle (deuxFois ne sert plus qu'aux lectures et aux gestes sans danger). Avant : la
      réponse du 1er envoi se perdait, le 2e envoi tombait sur « numéro déjà pris » (pris par le 1er, bien arrivé), l'appli croyait à
      un autre téléphone, redemandait un numéro et créait un 2e ticket. Maintenant, réponse perdue ou « déjà pris » : on RELIT le serveur ;
   c) un encaissement déjà parti pour ce rendez-vous (réseau lent, elle a refermé puis rouvert la fenêtre) n'en lance pas un 2e ;
   d) la façon de payer et la carte cadeau sont celles de la fenêtre où elle a touché « Encaisser » (k), pas celles d'une fenêtre rouverte entre-temps.
   Ce qui reste au serveur : deux appareils qui encaissent le même rendez-vous à la même seconde. La règle « un ticket par rendez-vous »
   est prête (serveur/a-deployer-caisse-2312/) ; une fois posée, l'appli lit son refus (« déjà pris ») et reprend le ticket de l'autre appareil. */
const ticketDuRdv = id => deuxFois(() => sb.from("tickets").select("*").eq("rendez_vous_id", id).order("cree_le", { ascending: false }).limit(1));
/* un numéro interne tiré au hasard par le téléphone, aussi impossible à deviner que ceux du serveur (c'est le secret du lien du ticket,
   lire_ticket) : jamais calculé à partir d'autre chose, jamais avec Math.random. Rien si le téléphone ne sait pas tirer au sort. */
const numeroSecret = () => { try { const b = new Uint8Array(16); crypto.getRandomValues(b); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
  const h = [...b].map(v => (v + 256).toString(16).slice(1)).join(""); return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`; } catch (e) { return null; } };
/* écrit UN ticket. relit() = « le serveur l'a-t-il déjà ? ». tid (facultatif) = son numéro interne choisi d'avance, le même à chaque
   essai : il sert quand rien d'autre ne permet de retrouver le ticket (une somme due payée, modules/dettes.js).
   Rend { t } (écrit), { t, repris } (il existait déjà), { error } (rien d'écrit, vérifié) ou { error, flou } (pas pu vérifier). */
async function ecritTicket(tid, relit, ligne) {
  let avecId = !!tid, coupures = 0, error = null;
  for (let i = 0; i < 4; i++) {
    const n = await deuxFois(() => sb.rpc("prochain_numero")); if (n.error) return { error: n.error };
    let ins; try { ins = await sb.from("tickets").insert(Object.assign(avecId ? { id: tid } : {}, ligne, { numero: n.data })).select().single(); } catch (e) { ins = { data: null, error: e }; }
    if (ins && ins.data) return { t: ins.data };
    error = (ins && ins.error) || new Error("ticket");
    const perdu = sansReseau(error), pris = String(error.code) === "23505";
    if (perdu || pris) {
      /* réponse perdue (le ticket a pu arriver quand même) ou « déjà pris » (ce ticket existe, ou un autre appareil vient de prendre le numéro) */
      const re = await relit(); if (re.error) return { error: re.error, flou: true };
      if ((re.data || [])[0]) return { t: re.data[0], repris: pris };
      if (perdu) { if (!avecId || coupures++) return { error }; await new Promise(o => setTimeout(o, 900)); }   /* un seul 2e essai, et seulement avec un numéro interne (le serveur refuse alors un doublon) */
      continue;   /* « déjà pris » sans ticket pour nous = le numéro du ticket : on en redemande un */
    }
    if (avecId) { avecId = false; continue; }   /* le serveur ne veut pas de notre numéro interne (ne devrait pas arriver) : on écrit comme avant, sans */
    break;
  }
  return { error };
}
const ENC_COURS = {};
async function encaisser(total) {
  const k = K, r = k.r; if (!r) return;
  const c = ENC_COURS[r.id]; if (c && Date.now() - c.t < 25000) return dit("Un instant : cet encaissement est déjà en cours.");
  const moi = ENC_COURS[r.id] = { t: Date.now() };
  try { return await encaisseVrai(k, r, total); } finally { if (ENC_COURS[r.id] === moi) delete ENC_COURS[r.id]; }
}
/* 23/12 (Marie : « Corrige-le ») : « Encaisser » sur le rendez-vous d'une « Cliente d'exemple » répondait « Pas de réseau » : l'appli
   demandait au serveur le ticket d'un rendez-vous qui n'existe que dans ce téléphone. Une cliente d'exemple s'encaisse POUR DE FAUX :
   la nouvelle pro voit le geste jusqu'au bout (« 55 € encaissés ») et lit que rien n'est compté.
   Rien ne part au serveur : ni ticket, ni numéro de ticket, ni carte cadeau, ni e-mail ; rien dans « Ma caisse », le bilan ou l'URSSAF.
   Le rendez-vous prend son prix final et passe à « fini » : gardé dans ce téléphone, comme tout changement sur un exemple. */
async function encaisseExemple(r, total) {
  const maj = {}; if (prixDe(r.prix) !== total || r._neuf) { maj.prix = total; if (r._neuf) maj.titre = r.titre; } if (r.statut === "prevu") maj.statut = "fini";
  if (Object.keys(maj).length) {
    let f; try { f = await sb.from("rendez_vous").update(maj).eq("id", r.id).select("id"); } catch (e) { f = { data: null, error: e }; }
    if (!f || f.error || !(f.data || []).length) return oups((f && f.error) || new Error("exemple"));
    if ("prix" in maj) { delete r._neuf; r._d109 = null; } Object.assign(r, maj);
  }
  if (window.__exempleEncaisse) __exempleEncaisse(r.id, true);
  try { await chargeSemaine(); } catch (e) { console.warn(e); } chargeVisites(); rendu();
  montreQR({ exemple: true, total }, true);
  return null;
}
/* rend le ticket quand il existe (écrit ou repris), rien sinon (elle a lu pourquoi) */
async function encaisseVrai(k, r, total) {
  if (rdvExemple(r)) return encaisseExemple(r, total);
  const reste = aPayer(r, total), lg = legal(), d = new Date(r.debut); let cc = ccDe(r, total);
  /* 1) ce rendez-vous a déjà un ticket (peu importe quand, peu importe l'appareil) ? on le reprend */
  const dej = await ticketDuRdv(r.id);
  if (dej.error) return dit("Pas de réseau : rien n’est encaissé. Réessaie.");
  let t = (dej.data || [])[0] || null, repris = !!t;
  if (!t) {
    /* le rendez-vous prend le prix final : le bilan et la fiche de la cliente disent comme le ticket */
    /* 23/11 (D109) : les petits plus ajoutés à la fin du rendez-vous changent aussi son titre (modules/prestations-rdv.js) */
    if (prixDe(r.prix) !== total || r._neuf) { const { error } = await deuxFois(() => sb.from("rendez_vous").update(r._neuf ? { prix: total, titre: r.titre } : { prix: total }).eq("id", r.id)); if (error) return oups(error); r.prix = total; delete r._neuf; r._d109 = null; }
    const details = Object.assign(lg, { cliente: nomRdv(r), date_presta: d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" }), lignes: window.__lignesTicket ? __lignesTicket(r, total) : [{ nom: titreRdv(r) || "Prestation", prix: total, qte: 1 }] });
    if (cc > 0 && k.cc.presta && window.__ccEnc && __ccEnc.libre && !(await __ccEnc.libre(k.cc))) {
      k.cc = null; if (k === K) { const z = document.getElementById("k-cc"); if (z) z.innerHTML = __ccEnc.ligne(r); majFinal(); } return dit("Cette carte a déjà servi"); }
    /* 15/12 (Marie) : l'acompte reçu par PayPal est écrit tel quel dans le livre des recettes (l'argent est sur son PayPal, pas sur sa banque) */
    { const ap = r.acompte_paye && window.LOGI_ACOMPTE && LOGI_ACOMPTE.par ? LOGI_ACOMPTE.par(r) : null; if (ap) details.acompte_par = ap; }
    if (k.paye_par) details.paye_par = k.paye_par;   /* 16/12 (D315) : « Oui, j'ai reçu » avec le lien de la pro */
    if (cc > 0) { details.lignes = details.lignes.concat([{ nom: "Payé avec la carte cadeau n° " + String(k.cc.numero).padStart(4, "0") + (k.cc.presta ? " · " + k.cc.presta : "") + " (déjà encaissée)", prix: -cc, qte: 1 }]); details.carte_cadeau = { id: k.cc.id, numero: String(k.cc.numero).padStart(4, "0"), montant: cc }; }
    /* 2) le ticket, une seule fois (ecritTicket) : réponse perdue ou « déjà pris » → on relit les tickets de ce rendez-vous */
    const w = await ecritTicket(null, () => ticketDuRdv(r.id), { rendez_vous_id: r.id, total: Math.round((total - cc) * 100) / 100, acompte_deduit: r.acompte_paye ? +r.acompte || 0 : 0, paye_au_salon: reste, moyen: k.moyen, envoye_par: k.envoi, details });
    t = w.t || null; if (w.repris) repris = true;
    if (!t) return w.flou && sansReseau(w.error) ? dit("Pas de réseau. Touche Encaisser à nouveau : rien ne sera compté deux fois.") : sansReseau(w.error) ? dit("Pas de réseau : rien n’est encaissé. Réessaie.") : oups(w.error || new Error("ticket"));
  }
  if (t.rendez_vous_id && !(S.tickets || []).some(x => x.id === t.id)) TK_VIEUX[t.rendez_vous_id] = t;   /* la fiche dit « Encaissé ✓ » tout de suite, même pour un vieux ticket */
  const aFaire = [];
  /* 3) la carte cadeau (celle notée sur le ticket : la même si on reprend un essai coupé) */
  const ccT = t.details && t.details.carte_cadeau; if (ccT) cc = +ccT.montant || 0;
  if (cc > 0 && window.__ccEnc) { const c = (k.cc && (!ccT || k.cc.id === ccT.id)) ? k.cc : { id: ccT.id, numero: ccT.numero };
    let ok = false; try { ok = await __ccEnc.utilise(c, cc, r, t); } catch (e) { console.error(e); } if (ok === false) aFaire.push("la carte cadeau n’est pas débitée"); }
  /* 4) le rendez-vous passe à « fini » (vérifié) */
  if (r.statut === "prevu" || repris) { const f = await deuxFois(() => sb.from("rendez_vous").update({ statut: "fini" }).eq("id", r.id).select("id"));
    if (f.error || !(f.data || []).length) aFaire.push("le rendez-vous n’est pas encore marqué fini"); else r.statut = "fini"; }
  try { await chargeSemaine(); } catch (e) { console.warn(e); } chargeVisites(); rendu();
  /* 5) ce qui reste à faire, dit clairement (toucher « Encaisser » à nouveau finit sans refaire de ticket) */
  const reste2 = aFaire.length ? `Ticket n° ${t.numero} enregistré ✓ mais ${aFaire.join(" et ")} : touche Encaisser à nouveau` : "";
  if (k.envoi === "qr") { montreQR(t, !reste2 && !repris); if (reste2) dit(reste2); else if (repris) dit(`Déjà encaissé : ticket n° ${t.numero} ✓`); return t; }
  const mail = S.clientes.find(c => c.id === r.cliente_id)?.email || "";
  const corps = `Bonjour ${r.clientes?.prenom || ""},\n\nVoici votre ticket n° ${t.numero} :\n${TICKET_URL(t.id)}\n\nMerci et à bientôt !\n${lg.salon}`;
  location.href = `mailto:${encodeURIComponent(mail)}?subject=${encodeURIComponent("Votre ticket · " + lg.salon)}&body=${encodeURIComponent(corps)}`;
  ferme(); dit(reste2 || "Encaissé ✓ · ton e-mail s’ouvre"); return t;
}
/* 13/12 (idées des vidéos, Marie : « Oui, on continue ») : encaisser = le plus gros moment de sa journée ; avant, on tombait sur un QR froid
   (« Le ticket, si besoin »). Maintenant, juste après un encaissement : un rond qui se gonfle, une coche qui se dessine, « 45 € encaissés ».
   Revoir un vieux ticket (qr-voir) : la fenêtre d'avant, sans fête. Pas de vibration (Marie, 02/12). Réduire les animations : tout est déjà posé. */
function montreQR(t, fete) {
  let svg = ""; if (!t.exemple) try { const q = qrcode(0, "M"); q.addData(TICKET_URL(t.id)); q.make(); svg = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); } catch (e) {}
  if (fete && !document.getElementById("enc-fete-st")) { const st = document.createElement("style"); st.id = "enc-fete-st";
    st.textContent = `.enc-fete{text-align:center;padding:4px 0 2px}
.enc-rond{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:var(--acc,#2F4C7A);display:grid;place-items:center;animation:encRond .55s linear(0,.058,.193,.358,.523,.67,.791,.884,.951,.995,1.021,1.034,1.038,1.037,1.032,1.025,1.019,1.013,1.008,1.005,1.002,1) both}
.enc-rond path{stroke-dasharray:20;stroke-dashoffset:20;animation:encCoche .34s cubic-bezier(.3,0,.2,1) .22s forwards}
.enc-somme{font:700 30px/1.1 "General Sans",Jost,sans-serif;letter-spacing:-.02em;color:var(--noir,#1C2B4B);margin:0;animation:encTexte .3s ease-out .12s both}
@keyframes encRond{from{transform:scale(.4)}to{transform:scale(1)}}
@keyframes encCoche{to{stroke-dashoffset:0}}
@keyframes encTexte{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.enc-rond,.enc-somme{animation:none}.enc-rond path{stroke-dashoffset:0;animation:none}}`;
    document.head.appendChild(st); }
  const haut = fete
    ? `<div class="enc-fete" role="status"><div class="enc-rond" aria-hidden="true"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><p class="enc-somme">${euros(+t.total || 0)} encaissés</p></div><div class="sous">${t.exemple ? "C’est une cliente d’exemple : rien n’est compté dans ta caisse.<br>Avec une vraie cliente, le QR code de son ticket s’affiche ici." : "Le ticket, si elle le veut : un scan avec l’appareil photo de son téléphone."}</div>`
    : `<h3>Le ticket, si besoin</h3><div class="sous">Un scan avec l’appareil photo du téléphone, et le ticket est gardé.<br>Pas besoin de ticket ? Touche « C’est bon ».</div>`;
  ouvre(`${haut}
    ${t.exemple ? "" : `<div style="width:${fete ? 190 : 220}px;margin:6px auto 18px;background:#fff;border-radius:18px;padding:12px">${svg}</div>`}
    <button class="btn" data-a="fermer"${t.exemple ? ' style="margin-top:18px"' : ""}>${fete ? "C’est bon" : "C’est bon, encaissé ✓"}</button>`);
}
function feuilleCaisse() {
  const m = new Date(), L = duMois();
  const par = k => L.filter(t => t.moyen === k).reduce((a, t) => a + (+t.paye_au_salon || 0), 0), enl = L.reduce((a, t) => a + (+t.acompte_deduit || 0), 0);
  const auj = L.filter(t => memeJour(new Date(t.cree_le), m));
  ouvre(`<h3>Ma caisse</h3><div class="sous">${MOIS[m.getMonth()]} ${m.getFullYear()}</div>
    <div class="liste"><div class="ligne"><div class="t">Utiliser la caisse<span>Facultatif, tu l’arrêtes quand tu veux</span></div><button class="sw${CAISSE() ? " on" : ""}" data-a="caisse-sw"></button></div></div>
    <div class="noire cs-noire" style="text-align:center;margin-top:12px"><small class="cs-lab">Encaissé ce mois-ci</small><div class="cs-tot">${euros(totalMois()) || "0 €"}</div><small class="cs-lab">${!L.length && montantAvant() ? "Tout vient d’avant Loginail" : L.length + " ticket" + (L.length > 1 ? "s" : "") + (montantAvant() ? ", et " + euros(montantAvant()) + " avant Loginail" : "")}</small></div>
    ${premierMois() && !avantLog() ? `<div class="avl-carte"><b>Tu as commencé Loginail en cours de mois ?</b><span>Ajoute ce que tu avais déjà encaissé depuis le 1er ${MOIS[m.getMonth()]}. Ton total et ta déclaration URSSAF seront justes.</span><button class="btn" data-a="avant">Ajouter ce montant</button><div class="petits"><button data-a="avant-non">Pas besoin</button></div></div>` : ""}
    <div class="liste" style="margin-top:10px">${montantAvant() ? `<div class="ligne" data-a="avant"><div class="t">Avant Loginail<span>Touche pour modifier</span></div><em>${euros(montantAvant())}</em><span class="fl">›</span></div>` : ""}${[["especes", "Espèces"], ["carte", "Carte"], ["virement", "Virement"]].map(x => `<div class="ligne"><div class="t">${x[1]}</div><em>${euros(par(x[0])) || "0 €"}</em></div>`).join("")}<div class="ligne"><div class="t">Acomptes en ligne</div><em>${euros(enl) || "0 €"}</em></div></div>
    <div class="liste" style="margin-top:10px"><div class="ligne"><div class="t">À déclarer à l’URSSAF<span>Le total du mois, prêt pour ta déclaration</span></div><em>${euros(totalMois()) || "0 €"}</em></div></div>
    <button class="btn" data-a="livre" style="margin-top:12px">Télécharger mon livre des recettes</button>
    <div class="k">Aujourd’hui</div>${auj.length ? `<div class="liste">${auj.map(t => `<div class="ligne" data-a="qr-voir" data-t="${t.id}"><div class="t">${esc(t.details?.cliente || "")}<span>${esc((t.details?.lignes || [])[0]?.nom || "")}, ${esc(nomMoyenT(t))}</span></div><em>${euros(t.total)}</em><span class="fl">›</span></div>`).join("")}</div>` : '<div class="blanche vide"><b>Rien encaissé aujourd’hui</b><span>Pour encaisser, touche le rendez-vous de ta cliente dans ton Planning, puis « Encaisser ».</span></div>'}`);
}
function feuilleAvant() { const a = avantLog(), m = new Date(), v = a && +a.montant ? euros(+a.montant).replace(" €", "") : "";
  ouvre(`<h3>Déjà encaissé avant Loginail</h3><div class="sous">Tout ce que tu as encaissé depuis le 1er ${MOIS[m.getMonth()]}, avant d’utiliser l’appli : espèces, carte et virement.</div>
    <label class="avl-champ"><input id="av-m" inputmode="decimal" autocomplete="off" placeholder="0" value="${v}" aria-label="Montant en euros"><span>€</span></label>
    <div class="sous" style="margin-top:10px">Il s’ajoute à « Encaissé ce mois-ci » et à ta déclaration URSSAF. Il ne crée pas de ticket.</div>
    <button class="btn" data-a="avant-ok" style="margin-top:14px">Enregistrer</button>${v ? `<div class="petits"><button data-a="avant-x">Enlever ce montant</button></div>` : ""}`); }
/* 27/11 (Marie : « ça oui ») : le livre des recettes d'UN MOIS au choix ou de TOUTE L'ANNÉE (avant : le mois en cours seulement,
   alors qu'il faut le garder et que le comptable le demande en janvier). Lu sur le serveur (S.tickets ne garde que 2 mois). */
const LIVRE = { an: new Date().getFullYear() };
function feuilleLivre() {
  const auj = new Date(), an = LIVRE.an, ans = [auj.getFullYear() - 1, auj.getFullYear()];
  ouvre(`<h3>Mon livre des recettes</h3><div class="sous">Tout ce que tu as encaissé avec « Encaisser », jour par jour : le fichier que ton comptable te demande.</div>
    <div class="lv-ans" role="tablist">${ans.map(y => `<button role="tab" data-a="livre-an" data-y="${y}" class="${y === an ? "on" : ""}" aria-selected="${y === an}">${y}</button>`).join("")}</div>
    <button class="btn" data-a="livre-dl" data-y="${an}" style="width:100%;margin-top:4px">Toute l’année ${an}</button>
    <div class="k" style="margin-top:16px">Ou un seul mois</div>
    <div class="lv-mois">${MOIS.map((m, i) => { const futur = an > auj.getFullYear() || (an === auj.getFullYear() && i > auj.getMonth());
      return `<button data-a="livre-dl" data-y="${an}" data-m="${i}"${futur ? " disabled" : ""}>${m.charAt(0).toUpperCase() + m.slice(1)}</button>`; }).join("")}</div>`);
}
async function livreDesRecettes(an, mois /* null = toute l'année */) {
  const de = new Date(an, mois == null ? 0 : mois, 1), a = mois == null ? new Date(an + 1, 0, 1) : new Date(an, mois + 1, 1);
  const nomP = mois == null ? "l’année " + an : MOIS[mois] + " " + an;
  dit("Je prépare ton livre des recettes…");
  const { data, error } = await toutLire(() => sb.from("tickets").select("*").gte("cree_le", de.toISOString()).lt("cree_le", a.toISOString()).order("cree_le", { ascending: true }));   /* 04/12 (T-50) : plus de 1 000 tickets = toutes les pages */
  if (error) return oups(error);
  const L = (data || []).slice().sort((x, y) => new Date(x.cree_le) - new Date(y.cree_le));
  if (!L.length) return dit(`Rien d’encaissé pour ${nomP}`);
  const q = v => '"' + String(v ?? "").replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""') + '"',   /* 04/12 (T-57) : un nom qui commence par = + - @ ne devient jamais une formule dans Excel */ n = v => String(Math.round((+v || 0) * 100) / 100).replace(".", ",");
  const lignes = [["Date", "Ticket", "Cliente", "Prestation", "Montant", "Mode de règlement"].map(q).join(";")]
    .concat(L.map(t => [new Date(t.cree_le).toLocaleDateString("fr-FR"), t.numero, t.details?.cliente, (t.details?.lignes || []).map(l => l.nom).join(" + "), n(t.total), nomMoyenT(t) + (+t.acompte_deduit ? " (dont acompte " + (t.details?.acompte_par === "paypal" ? "PayPal " : "en ligne ") + n(t.acompte_deduit) + ")" : "")].map(q).join(";")))
    .concat([["", "", "", "Total", n(L.reduce((s, t) => s + (+t.total || 0), 0)), ""].map(q).join(";")]);
  const nom = `livre-des-recettes-${an}${mois == null ? "" : "-" + String(mois + 1).padStart(2, "0")}.csv`;
  partageFichier(new Blob(["﻿" + lignes.join("\r\n")], { type: "text/csv;charset=utf-8" }), nom, `Livre des recettes de ${nomP} téléchargé ✓`);
}
(() => { const st = document.createElement("style");
  st.textContent = `#E .lv-ans{display:flex;background:color-mix(in srgb,var(--v-rose,#F5E6E4) 70%,#E9E2DC);border-radius:99px;padding:3px;margin:14px 0 10px}
#E .lv-ans button{flex:1;height:36px;border:0;border-radius:99px;background:none;font:inherit;font-size:14px;color:var(--gris,#776D64);cursor:pointer;transition:background .2s,color .2s}
#E .lv-ans button.on{background:#fff;color:var(--v-fonce,#1E1C1B);box-shadow:0 2px 8px -4px rgba(0,0,0,.3)}
#E .lv-mois{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
#E .lv-mois button{min-height:44px;border-radius:14px;border:1px solid rgba(30,28,27,.12);background:#fff;font:inherit;font-size:14px;color:inherit;cursor:pointer;transition:transform .12s}
#E .lv-mois button:active{transform:scale(.96)}#E .lv-mois button:disabled{opacity:.35;cursor:default}
#E .avl-carte{display:flex;flex-direction:column;gap:6px;text-align:left;padding:18px 16px 12px;margin-top:10px;background:#fff;border-radius:20px;box-shadow:0 1px 2px rgba(28,43,75,.06)}
#E .avl-carte b{font-size:16px;line-height:1.3}
#E .avl-carte>span{font-size:14px;line-height:1.45;color:var(--gris,#776D64)}
#E .avl-carte .btn{margin-top:10px}#E .avl-carte .petits{margin-top:4px}
#E .avl-champ{display:flex;align-items:baseline;justify-content:center;gap:6px;margin:20px 0 4px;padding:12px 18px;border-radius:20px;background:#fff;border:1px solid rgba(30,28,27,.14)}
#E .avl-champ:focus-within{border-color:var(--v-acc,#B03562)}
#E .avl-champ input{width:5ch!important;height:auto!important;border:0!important;background:none!important;box-shadow:none!important;font:inherit;font-size:42px!important;font-weight:600!important;line-height:1.1!important;text-align:right;color:inherit;outline:0;padding:0!important;font-variant-numeric:tabular-nums}
#E .avl-champ span{font-size:30px;font-weight:500}`;
  document.head.appendChild(st); })();

/* ---------- Photos de mes ongles (réalisations) : ajouter, enlever ---------- */
MSF["ms-photos"] = () => { const b = brouillon() || {}, L = (b.photos || []).map((p, i) => [p, i]).filter(x => x[1] !== b.salon);
  return `<h3>Photos de mes ongles</h3><div class="sous">Elles s’affichent dans « Réalisations » sur ton site</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${L.map(([p, i]) => `<div style="position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#EFEAE4"><img src="${esc(p.url.startsWith("..") ? p.url.slice(1) : p.url)}" alt="" style="width:100%;height:100%;object-fit:cover"><button data-a="ph-x" data-i="${i}" aria-label="Enlever" style="position:absolute;top:4px;right:4px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(30,28,27,.75);color:#fff;font-size:15px;line-height:26px;padding:0;cursor:pointer">×</button></div>`).join("")}</div>
    <input type="file" accept="image/*" multiple hidden id="ph-in"><button class="btn" data-a="ph-ajout" style="margin-top:14px">Ajouter des photos</button>`; };
E.addEventListener("change", ev => { if (ev.target.id !== "ph-in") return; const fs = [...ev.target.files].slice(0, 12); let n = fs.length; if (!n) return; dit(n > 1 ? "J’ajoute tes " + n + " photos…" : "J’ajoute ta photo…");
  fs.forEach(f => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, 900 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
    const b = brouillon() || {}; b.photos = b.photos || []; b.photos.push({ url: c.toDataURL("image/jpeg", .8), auteurs: [] }); localStorage.setItem("loginail-brouillon", JSON.stringify(b));
    if (--n === 0) { ouvre(MSF["ms-photos"]()); dit("Photos ajoutées ✓"); rendu(); } }; im.src = r.result; }; r.readAsDataURL(f); }); });

/* ---------- les gestes ---------- */
{ const vers = ev => { const x = document.elementFromPoint(ev.clientX, ev.clientY), l = x && x.dataset && x.dataset.l; if (!l) return; const ids = [...E.querySelectorAll('[id^="L-"]')]; if (!ids.length) return;
    const cible = ids.find(z => (z.id === "L-0" ? "[" : z.id.slice(2)) >= (l === "#" ? "[" : l)) || ids[ids.length - 1]; const vu = E.querySelector(".vue.on"); if (vu) vu.scrollTop = Math.max(0, cible.offsetTop - 10); };
  const droit = () => { if (E.scrollTop) E.scrollTop = 0; if (E.scrollLeft) E.scrollLeft = 0; const t = E.parentElement; if (t && t.scrollTop) t.scrollTop = 0; }; E.addEventListener("scroll", droit); setInterval(droit, 400);
  E.addEventListener("pointerdown", ev => { if (ev.target.closest(".idx")) { ev.preventDefault(); vers(ev); } });
  E.addEventListener("pointermove", ev => { if (ev.target.closest(".idx") && (ev.buttons || ev.pointerType === "touch")) vers(ev); }); }
/* 20/12 : tirer la fenêtre vers le bas avec le pouce → modules/feuille-pouce.js (elle suit le pouce, plus de fermeture d'un coup à 90 px) */
/* 21/11 : une seule mise à jour par image, même si elle tape vite ; la case n'est plus refaite (voir garde) */
/* 23/12 soir : toucher la croix de la recherche ne quitte pas la case (sinon la loupe se refermait sous le doigt avant que la croix réponde) */
E.addEventListener("mousedown", ev => { if (ev.target.closest && ev.target.closest(".cherche-x")) ev.preventDefault(); });
let _rc = 0; E.addEventListener("input", ev => { if (ev.target.id === "cherche") { S.cherche = ev.target.value; if (_rc) return; _rc = requestAnimationFrame(() => { _rc = 0; rendu(); const i = $("#cherche", E); if (i && document.activeElement !== i) { const pos = i.value.length; i.focus(); i.setSelectionRange(pos, pos); } }); } });
/* 04/12 (T-45) : les boutons d'app2.js protégés du double toucher (__unSeul, modules/fix-donnees-memoire.js) ; « encaisser-ok » se protège déjà lui-même */
const PLACE = {}, GARDE_PLACE = new Set(["cl", "re"]);
/* la place = la ligne en haut de l'écran (sa fiche ou son texte) et sa hauteur : on revient sur la même ligne, même si la liste a bougé de quelques pixels */
const placeDe = v => { const r = v.getBoundingClientRect(), x = r.left + Math.min(120, r.width / 3);
  for (let y = r.top + 140; y < r.bottom - 100; y += 24) { const e = document.elementFromPoint(x, y), l = e && e.closest && e.closest("[data-cli],.ligne,button,[data-a]");
    if (l && v.contains(l)) return { y: v.scrollTop, cle: l.dataset.cli ? '[data-cli="' + l.dataset.cli + '"]' : null, txt: l.dataset.cli ? null : (l.textContent || "").trim().slice(0, 40), haut: l.getBoundingClientRect().top - r.top }; }
  return { y: v.scrollTop }; };
const remetPlace = (v, pl) => { if (!v || !pl) return; let l = pl.cle ? v.querySelector(pl.cle) : null;
  if (!l && pl.txt) l = [...v.querySelectorAll(".ligne,button,[data-a]")].find(e => (e.textContent || "").trim().slice(0, 40) === pl.txt);
  if (!l) { v.scrollTop = pl.y; return; } const d = (l.getBoundingClientRect().top - v.getBoundingClientRect().top) - pl.haut; if (Math.abs(d) > 1) v.scrollTop += d; };
/* 24/12 (Marie : « quand on réappuie dessus, ça se remet en haut, mais ça fait pas le défilement, du coup ça fait pas quali ») : toucher l'onglet où
   l'on est déjà fait DÉFILER la page jusqu'en haut, très vite (moins d'une demi-seconde), comme Instagram. Avant : elle sautait en haut d'un coup.
   Part de là où elle est, part doucement et freine en arrivant ; un doigt posé sur la page l'arrête tout de suite. Très loin (longue liste de clientes) :
   on part de 5 écrans plus bas que le haut, sinon l'iPhone n'a pas le temps de dessiner ce qui passe. « Réduire les animations » : tout de suite en haut. */
let monteStop = null, monteVue = null;
function monteEnHaut(v) {
  if (monteStop) { if (monteVue === v) return; monteStop(); }
  const h = v.clientHeight || 700, de = Math.min(v.scrollTop, h * 5);
  if (de <= 1 || matchMedia("(prefers-reduced-motion: reduce)").matches) { v.scrollTop = 0; return; }
  const duree = 300 + Math.min(180, de / h * 60), GESTES = ["touchstart", "wheel", "mousedown"]; let id = 0, avant = 0, passe = 0;
  const stop = () => { cancelAnimationFrame(id); GESTES.forEach(g => v.removeEventListener(g, stop)); monteStop = monteVue = null; };
  monteStop = stop; monteVue = v; GESTES.forEach(g => v.addEventListener(g, stop, { passive: true }));
  const pas = t => {
    if (!v.isConnected || !v.classList.contains("on")) return stop();
    passe += avant ? Math.min(34, Math.max(0, t - avant)) : 0; avant = t;   /* si le téléphone se fige un instant, elle reprend où elle en était : jamais de saut */
    const k = Math.min(1, passe / duree);
    v.scrollTop = k < 1 ? de * Math.pow(1 - Math.pow(k, 1.4), 3.2) : 0;
    if (k < 1) id = requestAnimationFrame(pas); else stop(); };
  id = requestAnimationFrame(pas);
}
const GARDE_1 = new Set(["nouveau-ok", "cli-ok", "presta-ok", "presta-suppr", "statut", "rdv-suppr", "decaler-ok", "site-ok", "salon-ok", "nom-salon-ok", "mon-insta-ok", "caisse-sw", "avant-ok", "resa-sw", "export", "livre-dl"]);
E.addEventListener("click", async ev => {
  const t = ev.target;
  const hr = t.closest("[data-href]"); if (hr) { if (hr.hasAttribute("data-neuf")) window.open(hr.dataset.href, "_blank", "noopener"); else location.href = hr.dataset.href; return; }
  /* 14/12 (vidéos : « revenir au même endroit de la liste ») : Clientèle et Réglages gardent leur place quand on change d'onglet et qu'on revient ;
     toucher l'onglet où l'on est déjà remonte en haut (comme sur l'iPhone). Les autres onglets repartent en haut, comme avant. */
  const go = t.closest("[data-go]"); if (go) { const v0 = E.querySelector(".vue.on"), de = S.onglet, vers = go.dataset.go;
    if (v0 && de && GARDE_PLACE.has(de)) PLACE[de] = placeDe(v0);
    const y0 = v0 && vers === de ? v0.scrollTop : 0; if (monteStop && vers !== de) monteStop();
    S.onglet = vers; ferme(); rappui = vers === de; try { rendu(); } finally { rappui = false; } const v1 = E.querySelector(".vue.on"); if (!v1) return;
    if (vers === de) { if (Math.abs(v1.scrollTop - y0) > 1) v1.scrollTop = y0; monteEnHaut(v1); return; }
    const pl = vers !== de && GARDE_PLACE.has(vers) && PLACE[vers];
    v1.scrollTop = pl ? pl.y : 0;
    if (pl) { let mis = v1.scrollTop, fini = false; const recale = () => { const v = E.querySelector(".vue.on"); if (fini || !v || v !== v1) return; if (Math.abs(v.scrollTop - mis) > 2 && Math.abs(v.scrollTop - pl.y) > 2 && Math.abs(v.scrollTop - mis) < 80) { fini = true; return; } remetPlace(v, pl); mis = v.scrollTop; };
      v1.addEventListener("touchstart", () => { fini = true; }, { once: true, passive: true }); requestAnimationFrame(recale); setTimeout(recale, 120); setTimeout(recale, 400); }
    return; }
  const jr = t.closest("[data-jour]"); if (jr) { S.jour = new Date(jr.dataset.jour); rendu(); return; }
  const rd = t.closest("[data-rdv]"); if (rd) return feuilleRdv(rd.dataset.rdv);
  const cl = t.closest("[data-cli]"); if (cl) return feuilleCliente(cl.dataset.cli);
  const np = t.closest("[data-np]"); if (np) { np.parentElement.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b === np)); N.presta = prestasDispo()[+np.dataset.np]; nFin(); return; }
  const nd = t.closest("[data-nd]"); if (nd) { nd.parentElement.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b === nd)); return; }
  const km = t.closest("[data-km]"); if (km) { km.parentElement.querySelectorAll(".chip").forEach(b => b.classList.toggle("on", b === km)); K.moyen = km.dataset.km; return; }
  const ke = t.closest("[data-ke]"); if (ke) { ke.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === ke)); K.envoi = ke.dataset.ke; return; }
  const a = t.closest("[data-a]"); if (!a) return; const k = a.dataset.a;
  /* 04/12 (T-45, C-05) : les boutons qui enregistrent ne comptent qu'un toucher jusqu'à la réponse du serveur (grisés, « Un instant… ») */
  const unSeul = GARDE_1.has(k) && window.__unSeul ? __unSeul(a) : undefined; if (unSeul === null) return;
  try {
    if (k.startsWith("ms-") && MSF[k]) return ouvre(MSF[k](a));
    if (k === "fermer") fermeOuRetour();
    else if (k === "cx-envoi") { const m = $("#cx-mail", E).value.trim(); if (!/^\S+@\S+\.\S+$/.test(m)) return dit("Vérifie ton adresse e-mail");
      if (m.toLowerCase() === "demo@loginail.fr" && !/[?&]parcours/.test(location.search)) { try { localStorage.setItem("loginail-demo", "1"); } catch (x) {} location.reload(); return; }   /* 12/11 : le salon de démonstration (aucun e-mail envoyé) */
      a.disabled = true; a.textContent = "Envoi…"; const neuve = !!S.cxNeuve && appliIphone();
      const { error } = await sb.auth.signInWithOtp({ email: m, options: { shouldCreateUser: neuve, ...(neuve ? { data: { appli: 1 } } : {}), emailRedirectTo: /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "https://app.loginail.fr/" } });
      if (error) { a.disabled = false; a.textContent = "Recevoir mon code"; return dit(error.status === 429 ? __attenteCode(error, neuve) : /signups? not allowed|not found|otp_disabled/i.test((error.code || "") + " " + (error.message || "")) ? (appliIphone() ? "Aucun compte avec cette adresse : touche « Créer mon compte »" : "Aucun compte avec cette adresse") : "Oups, réessaie"); } ecranConnexion(m); }
    else if (k === "cx-creer") { S.cxNeuve = true; ecranConnexion(); }
    else if (k === "cx-retour") ecranConnexion();
    else if (k === "cx-deja") { S.cxNeuve = false; ecranConnexion(); }
    else if (k === "cx-code") { const c = $("#cx-code", E), code = c.value.replace(/\D/g, ""); if (code.length < 6) return dit("Tape les chiffres du code");
      a.disabled = true; a.textContent = "Un instant…"; const { data, error } = await sb.auth.verifyOtp({ email: c.dataset.mail, token: code, type: "email" });
      if (error) { a.disabled = false; a.textContent = "Me connecter"; return dit("Code incorrect ou expiré"); } if (data.session) demarre(data.session); }
    else if (k === "sem") { S.lundi = plusJours(S.lundi, +a.dataset.n); S.jour = plusJours(S.jour, +a.dataset.n); await chargeSemaine(); rendu(); }
    else if (k === "creneau") feuilleNouveau(+a.dataset.m);
    else if (k === "nouveau") feuilleNouveau(null);
    else if (k === "n-neuve") { $("#n-neuve-z", E).hidden = false; a.classList.add("on"); const c = $("#n-cli", E); c.placeholder = "Nouvelle fiche : prénom et nom"; c.removeAttribute("list"); c.focus(); }
    else if (k === "mois") { S.moisOuvert = !S.moisOuvert; S.moisVu = new Date(S.jour.getFullYear(), S.jour.getMonth(), 1); rendu(); }
    else if (k === "mois-nav") { S.moisVu = new Date(S.moisVu.getFullYear(), S.moisVu.getMonth() + +a.dataset.n, 1); rendu(); }
    else if (k === "mois-j") { S.jour = new Date(a.dataset.d); S.lundi = lundiDe(S.jour); S.moisOuvert = false; await chargeSemaine(); rendu(); }
    else if (k === "nouveau-ok") { const [hh, mm] = ($("#n-h", E).value || "09:00").split(":").map(Number), deb = new Date(N.jour); deb.setHours(hh, mm, 0, 0);
      const p = N.presta; let fin = new Date(deb.getTime() + (p?.duree || 60) * 60000); const saisie = $("#n-cli", E).value.trim();
      let cli = S.clientes.find(c => nomCli(c).toLowerCase() === saisie.toLowerCase());
      if (!cli && saisie) { const mots = saisie.split(/\s+/), prenom = mots.shift(); const { data, error } = await sb.from("clientes").insert({ prenom, nom: mots.join(" ") || null, telephone: ($("#n-tel", E) && $("#n-tel", E).value.trim()) || null }).select().single(); if (error) return oups(error); cli = data; S.clientes.push(data); }
      /* 24/11 (D114) : le temps en plus de cette cliente ; 16/12 : seulement ce qui tient avant la suivante (temps-plus.js, plusQuiTient) */
      const tpV = cli && p && window.plusCliente ? plusCliente(cli) : 0, tp = tpV && window.plusQuiTient ? plusQuiTient(fin, tpV, S.rdv) : tpV; if (tp) fin = new Date(+fin + tp * 60000);
      /* 25/11 (Marie : « je finis à 21h… je veux pas "déjà pris", je veux "souhaitez-vous ajouter ce créneau ?" ») : on dit ce qui gêne et on demande */
      const gene = S.rdv.filter(r => r.statut !== "annule" && new Date(r.debut) < fin && new Date(r.fin) > deb);
      if (gene.length && !window.__forceCreneau) return window.__demandeCreneau ? window.__demandeCreneau(gene, deb, fin) : dit("Ce créneau est déjà pris");
      window.__forceCreneau = false;
      const { error } = await sb.from("rendez_vous").insert({ cliente_id: cli?.id || null, prestation_id: p?.id || null, titre: cli ? (p?.nom || null) : (saisie || "Bloqué"), debut: deb.toISOString(), fin: fin.toISOString(), prix: p ? prixSuite(p.nom, p.prix ?? null, deb) : null, note: (cli && $("#n-note", E) && $("#n-note", E).value.trim()) || null });
      if (error) return oups(error); ferme(); try { await chargeSemaine(); } catch (x) { console.warn(x); }   /* 04/12 : le rendez-vous EST noté ; une relecture ratée ne dit plus « Oups » (qui faisait réessayer = doublon) */
      rendu(); chargeVisites(); dit(tp ? `Rendez-vous enregistré ✓ · + ${tp} min pour ${cli.prenom || "elle"}` : "Rendez-vous enregistré ✓"); }
    else if (k === "statut") { const { error } = await sb.from("rendez_vous").update(a.dataset.par === "cliente_salon" ? { statut: a.dataset.s, annule_par: "cliente_salon" } : { statut: a.dataset.s }).eq("id", a.dataset.id); if (error) return oups(error);
      const r0 = (S.rdv || []).concat(S.tous || []).find(x => x.id === a.dataset.id), c0 = r0 && r0.cliente_id && (S.clientes || []).find(x => x.id === r0.cliente_id);
      const annul = !c0 || new Date(r0.debut) < new Date() ? "Rendez-vous annulé" : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((c0.email || "").trim()) ? "Annulé · la cliente reçoit un e-mail dans 1 minute" : a.dataset.par === "cliente_salon" || (window.__smsAnnulPrevu && __smsAnnulPrevu(r0)) ? "Rendez-vous annulé" : "Annulé · pense à prévenir la cliente (pas d’e-mail)";   /* 16/12 : pas d'e-mail mais un numéro → la question « Prévenir X ? » (prevenir-sms.js) */
      /* 02/12 : on montre tout de suite le nouvel état, la relecture du serveur se fait derrière (plus d'attente) */
      if (r0) { r0.statut = a.dataset.s; if (a.dataset.s === "annule") r0.annule_le = new Date().toISOString(); }
      ferme(); rendu();
      /* 24/12 (Marie) : « Rouvrir ce créneau ? » d'un rendez-vous perso : « Créneau réouvert » + « Refermer » en bas (rouvert.js) */
      const rv = a.dataset.s === "annule" && r0 && !r0.cliente_id && window.__rouvert ? __rouvert.avant([r0], true) : null;
      if (rv) __rouvert.montre(rv); else dit({ fini: "C’est noté ✓", absente: "Absence notée", annule: annul, prevu: "Remis comme prévu" }[a.dataset.s]); relitDerriere(); }
    /* 17/11 (Marie) : rendez-vous annulé → « Supprimer le créneau » : il disparaît de l'agenda.
       Si la pro vient d'annuler et que l'e-mail « Rendez-vous annulé » n'est pas encore parti (il part 1 minute après), on attend 2 minutes avant d'effacer pour de bon. */
    else if (k === "rdv-suppr") { const id = a.dataset.id, r0 = (S.rdv || []).concat(S.cloche || []).find(x => x.id === id);
      const attendre = r0 && (r0.annule_par === "pro" || r0.annule_par === "cliente_salon") && !r0.mail_annul_envoye && r0.annule_le && Date.now() - new Date(r0.annule_le) < 3 * 60000;
      if (attendre) { suppLater(id, new Date(r0.annule_le).getTime() + 2 * 60000); }
      else { const { error } = await sb.from("rendez_vous").delete().eq("id", id); if (error) return oups(error); }
      ferme(); await chargeSemaine(); rendu(); dit("Créneau supprimé ✓"); }
    else if (k === "cherche-x") { /* 21/11 (Marie) : la croix efface la recherche, le clavier reste ouvert */ const i0 = $("#cherche", E); if (!S.cherche && !(i0 && i0.value)) { if (i0) i0.blur(); return; }   /* 23/12 soir : rien d’écrit → la recherche redevient une loupe */ S.cherche = ""; if (i0) { i0.value = ""; i0.focus(); } rendu(); }
    else if (k === "tri-menu") { S.triOuvert = !S.triOuvert; rendu(); }
    else if (k === "tri") { S.tri = a.dataset.t; S.triOuvert = false; try { localStorage.setItem("loginail-tri", S.tri); } catch (x) {} rendu(); }
    else if (k === "sms-info") ouvre(`<h3>Rappel la veille</h3><div class="sous">La veille au soir, chaque cliente qui a rendez-vous le lendemain reçoit un SMS. Tu n’as rien à faire.</div>
      <div class="lab2">Le message</div><div class="blanche" style="font-size:13.5px;line-height:1.5;padding:12px 14px;text-align:left">Bonjour Jade ! RDV demain 9h00, ${esc([S.profil.adresse, S.profil.ville].filter(Boolean).join(" ") || "l’adresse de ton salon")}.${S.profil.telephone ? " Tél " + esc(S.profil.telephone) + "." : ""}</div>
      <div class="sous" style="margin-top:10px;font-size:12px">Il faut le numéro de portable de la cliente dans sa fiche.</div>
      <button class="btn" data-a="sms-test" style="margin-top:16px">Recevoir un essai sur mon téléphone</button>
      <div class="sous" style="margin-top:8px;font-size:12px">L’essai arrive sur le numéro de ton salon${S.profil.telephone ? " (" + esc(S.profil.telephone) + ")" : ""}. 3 essais par jour au plus.</div>`);
    else if (k === "sms-test") { if (!S.profil.telephone) return dit("Ajoute d’abord ton numéro dans Mon site › Le salon"); a.disabled = true; a.textContent = "Envoi…";
      let r = null; try { r = sb.functions ? await sb.functions.invoke("sms", { body: { action: "test" } }) : { data: { demo: true } }; } catch (x) { r = { error: x }; }
      a.disabled = false; a.textContent = "Recevoir un essai sur mon téléphone"; const d = r && r.data;
      dit(d && d.demo ? "Dans le salon d’essai, aucun SMS ne part" : d && d.envoye ? "SMS envoyé : regarde ton téléphone ✓" : d && d.erreur ? d.erreur : "L’essai n’est pas parti. Réessaie plus tard."); }
    else if (k === "decaler") { const r = S.rdv.find(x => x.id === a.dataset.id); if (!r) return; const d = new Date(r.debut), p2 = n => String(n).padStart(2, "0");
      ouvre(`<h3>Déplacer le rendez-vous</h3><div class="sous">${esc(nomRdv(r))} · ${esc(titreRdv(r))}</div>
        <div class="lab2">Nouveau jour</div><div class="champ dc-jour"><span id="dc-j-t" aria-hidden="true">${jourLong(d)}</span>${I.ag}<input id="dc-j" type="date" aria-label="Nouveau jour" value="${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}"></div>
        <div class="lab2">Nouvelle heure</div><input class="champ" id="dc-h" type="time" value="${p2(d.getHours())}:${p2(d.getMinutes())}" step="300" style="font-size:16px;width:100%;min-width:0;box-sizing:border-box;-webkit-appearance:none;appearance:none;display:block">
        <button class="btn" data-a="decaler-ok" data-id="${r.id}" style="margin-top:16px">Déplacer</button>`); }
    else if (k === "decaler-ok") { const r = S.rdv.find(x => x.id === a.dataset.id), j = $("#dc-j", E).value, h = $("#dc-h", E).value; if (!r || !j || !h) return dit("Choisis le jour et l’heure");
      const deb = new Date(j + "T" + h + ":00"), fin = new Date(deb.getTime() + (new Date(r.fin) - new Date(r.debut))), j0 = new Date(deb); j0.setHours(0, 0, 0, 0); const j1 = plusJours(j0, 1);
      a.disabled = true; const { data: autres } = await sb.from("rendez_vous").select("id,debut,fin,statut,titre,cliente_id").gte("debut", j0.toISOString()).lt("debut", j1.toISOString()); /* 21/12 (Marie : « je la déplace à 19h40, j'arrive pas ») : le verrou « 🔒 Complet » (maximum de clientes, 0 h → 24 h) ne ferme que le site : il ne gêne jamais un déplacement */
      const gene = (autres || []).filter(x => x.id !== r.id && x.statut !== "annule" && !(!x.cliente_id && /^🔒 Complet/.test(x.titre || "")) && new Date(x.debut) < fin && new Date(x.fin) > deb), force = window.__forceDep === `${r.id} ${j} ${h}`;
      /* 21/12 : un moment fermé ou bloqué (pas une cliente) : « Tu veux la déplacer quand même ? » (mes-dispos.js) ; une cliente déjà là refuse toujours */
      if (gene.some(x => x.cliente_id)) { a.disabled = false; return dit("Ce créneau est déjà pris"); }
      if (gene.length && !force) { a.disabled = false; return window.__dqDemande ? window.__dqDemande(gene[0], r.id, j, h) : dit("Ce créneau est déjà pris"); }
      window.__forceDep = null;
      const { error } = await sb.from("rendez_vous").update({ debut: deb.toISOString(), fin: fin.toISOString() }).eq("id", r.id); if (error) { a.disabled = false; return oups(error); }
      const deb0 = r.debut; r.debut = deb.toISOString(); r.fin = fin.toISOString();   /* 02/12 : montré tout de suite, relu derrière */
      /* 11/12 (D263) : le bandeau « Déplacé à … » + « Annuler » (modules/historique.js) remplace « Rendez-vous décalé ✓ » */
      /* 21/12 : parti de « Modifier » avec des changements pas enregistrés : Modifier revient avec eux (modules/rdv.js, rvApresDeplace) */
      const mod = !!window.rvApresDeplace && await window.rvApresDeplace(r.id, deb0, deb);
      if (!mod) ferme(); rendu(); if (mod) { /* Modifier est revenue : elle dit « Déplacé à … ✓ » elle-même */ } else if (window.hiDeplace) hiDeplace(r.id, deb0, deb); else dit("Rendez-vous décalé ✓"); relitDerriere(); }
    else if (k === "cli-nouv") feuilleCliente(null);
    else if (k === "cli-ok") { const v = { prenom: majMots($("#c-p", E).value.trim()), nom: majMots($("#c-n", E).value.trim()) || null, telephone: $("#c-t", E).value.trim() || null, email: $("#c-e", E).value.trim() || null, anniversaire: $("#c-a", E).value || null, notes: $("#c-no", E).value.trim() || null, ok_sms_anniv: !!($("#c-oka", E) && $("#c-oka", E).checked), instagram: igPropre($("#c-ig", E) && $("#c-ig", E).value) || null };
      if (!$("#c-ig", E)) delete v.instagram;   /* 09/12 (Marie) : plus de case Instagram ; on ne touche pas à celui déjà enregistré */
      if (!v.prenom && v.instagram) v.prenom = "@" + v.instagram;   /* 21/11 : une cliente venue par Insta, sans prénom connu */
      if (!v.prenom) return dit("Écris au moins son prénom ou son Instagram");   /* 14/12 (Marie : « je peux plus mettre l’Instagram ? ») : la case Instagram revient */ const id = a.dataset.id;
      /* 04/12 (T-48) : la case « Notes » cachée (ou pas touchée) ne réécrit plus le bloc des notes : une dette ou un point de fidélité noté entre-temps reste */
      { const tn = $("#c-no", E); if (id && tn && (tn.style.display === "none" || tn.value === tn.defaultValue)) delete v.notes; }
      const { data: ligne, error } = id ? await sb.from("clientes").update(v).eq("id", id).select().maybeSingle() : await sb.from("clientes").insert(v).select().single(); if (error) return oups(error);
      /* 04/12 (T-46) : si la relecture rate, on garde la liste d'avant (+ la fiche qu'on vient d'enregistrer) au lieu de tout vider */
      const { data, error: e2 } = await sb.from("clientes").select("*").order("prenom");
      if (!e2 && data) S.clientes = data; else if (ligne) { const i = S.clientes.findIndex(c => c.id === ligne.id); if (i < 0) S.clientes.push(ligne); else S.clientes[i] = Object.assign({}, S.clientes[i], ligne); }
      rendu(); if (id) feuilleCliente(id); else ferme(); dit("C’est enregistré ✓"); }
    else if (k === "site") feuilleSite();
    else if (k === "site-ok") { const b = brouillon(), slug = enSlug($("#site-slug", E).value); if (!b) return dit("Crée d’abord ton site"); if (slug.length < 3) return dit("Au moins 3 lettres");
      const d = Object.assign({}, b); delete d.univers; delete d.exempleFictif; delete d._charmsU;
      const { data, error } = await sb.from("sites").upsert({ pro_id: S.user.id, slug, donnees: d, en_ligne: true, maj: new Date().toISOString() }).select().single();
      if (error) return /duplicate|unique/i.test(error.message) ? dit("Cette adresse est déjà prise") : oups(error); S.site = data; ferme(); rendu(); dit("Ton site est en ligne ✓"); }
    else if (k === "salon") feuilleSalon();
    else if (k === "nom-salon") feuilleNomSalon();
    else if (k === "mon-insta") feuilleInsta();
    else if (k === "mon-insta-ok") {   /* le brouillon part en ligne tout seul (pousseSite) */
      const ig = nomInsta($("#s-ig", E).value); if (ig && !/^[a-z0-9._]{1,30}$/i.test(ig)) return dit("Vérifie ton nom Instagram");
      const b = brouillon(); if (!b) return dit("Crée d’abord ton site");
      const v = ig ? "@" + ig : ""; if ((b.insta || "") !== v) { b.insta = v; localStorage.setItem("loginail-brouillon", JSON.stringify(b)); }
      ferme(); rendu(); dit("C’est enregistré ✓"); }
    else if (k === "nom-salon-ok") {   /* 23/12 : écrit EXACTEMENT comme elle le tape (20/12), dans sa fiche ET sur son site */
      const nom = $("#s-s", E).value.trim(); if (!nom) return dit("Écris le nom de ton salon");
      const { data, error } = await sb.from("profils").update({ nom_salon: nom }).eq("id", S.user.id).select().single(); if (error) return oups(error); S.profil = data;
      const b = S.site && brouillon(); if (b && b.nom !== nom) { b.nom = nom; localStorage.setItem("loginail-brouillon", JSON.stringify(b)); }
      ferme(); rendu(); dit("C’est enregistré ✓"); }
    else if (k === "salon-ok") {
      /* 20/12 (Marie : « qu'elle puisse mettre sa page Google autre part, genre dans les réglages ») : « Fiche Google ».
         Elle colle le lien de sa fiche Google Maps → on lit sa note, son nombre d'avis et ses avis (fonction lire-fiche, comme à la création)
         → son site les montre, et « Demande des avis Google » (avis.js) se sert de la même fiche (profils.place_id). Seulement Google (D359). */
      const bg = S.site && brouillon(), gv = (($("#s-g", E) || {}).value || "").trim();
      if (bg && gv) {   /* elle a collé un lien : on (re)lit sa fiche */
        const lg = lienGoogleDe(gv), vg = $("#s-v", E).value.trim(), tg = $("#s-t", E).value.trim();
        if (!lg) return dit("Ce n’est pas un lien Google");
        if (lienPartageGoogle(lg) && !vg && !tg) { $("#s-v", E).focus(); return dit("Écris aussi ta ville"); }
        const t0 = a.textContent; a.disabled = true; a.textContent = "Je lis tes avis…"; let g = null;
        try { g = window.SB_DEMO ? { placeId: "demo", lienGoogle: lg, note: 4.9, nbAvis: 48, sourceAvis: "Google", avis: [] } : (await sb.functions.invoke("lire-fiche", { body: { lien: lg, ville: vg, telephone: tg } })).data; } catch (x) { console.warn(x); }
        a.disabled = false; a.textContent = t0;
        if (!(g && !g.erreur && g.placeId && (g.sourceAvis || "Google") === "Google")) { if (lienPartageGoogle(lg)) { $("#s-v", E).focus(); return dit(vg ? "Fiche pas trouvée : vérifie ta ville" : "Écris aussi ta ville"); } return dit("Fiche Google pas trouvée"); }   /* 24/12 : lien share.google sans la bonne ville */
        Object.assign(bg, { placeId: g.placeId, nomGoogle: g.nom || bg.nomGoogle || "", lienGoogle: g.lienGoogle || lg, note: g.note || null, nbAvis: g.nbAvis || 0, sourceAvis: "Google",
          avis: (g.avis || []).filter(x => x && x.texte).map(x => ({ auteur: x.auteur, note: x.note, texte: x.texte })) });
        localStorage.setItem("loginail-brouillon", JSON.stringify(bg)); pousseSite();
        await sb.from("profils").update({ place_id: g.placeId === "demo" ? null : g.placeId }).eq("id", S.user.id); if (S.profil) S.profil.place_id = g.placeId === "demo" ? null : g.placeId;   /* 23/12 : le lien d'avis suit tout de suite (fidelite.js, avis.js) */
      }
      const v = { prenom: $("#s-p", E).value.trim() || null, telephone: $("#s-t", E).value.trim() || null, ville: $("#s-v", E).value.trim() || null };
      const avant = S.profil || {};
      const { data, error } = await sb.from("profils").update(v).eq("id", S.user.id).select().single(); if (error) return oups(error); S.profil = data;
      /* 20/12 (Marie : « dans Salon, si je l'écris en petit, il faut que ce soit petit ; si je l'écris en grand, en grand ») : ce qu'elle tape ici
         va AUSSI sur son site, EXACTEMENT comme elle l'a écrit (avant : seulement dans sa fiche, le site gardait le nom de Google, « DILERNA »).
         Le nom a sa fenêtre (nom-salon-ok, 23/12) ; prénom, ville, téléphone : seulement ceux qu'elle vient de changer. Le brouillon part en ligne tout seul (pousseSite). */
      const b = S.site && brouillon(); if (b) { let ch = false; const met = (k, x) => { if (x && b[k] !== x) { b[k] = x; ch = true; } };
        if (v.prenom !== (avant.prenom || null)) met("prenom", v.prenom);
        if (v.ville !== (avant.ville || null)) met("ville", v.ville); if (v.telephone !== (avant.telephone || null)) met("telephone", v.telephone);
        if (ch) localStorage.setItem("loginail-brouillon", JSON.stringify(b)); }
      ferme(); rendu(); dit("C’est enregistré ✓"); }
    else if (k === "prestas") feuillePrestas();
    else if (k === "presta") feuillePresta(a.dataset.id || null);
    else if (k === "presta-ok") { const nom = $("#p-n", E).value.trim(); if (!nom) return dit("Écris le nom"); const d = $(".chip.on[data-nd]", E);
      const v = { nom, prix: prixDe($("#p-p", E).value), duree_min: d ? +d.dataset.nd : 60 }, id = a.dataset.id;
      { const p0 = id && S.prestations.find(p => p.id === id); if (p0 && p0.prix_le && prixDe(p0.prix) !== v.prix) v.prix_le = v.prix_apres = null; }   /* 23/12 : elle change le prix : celui préparé pour janvier est à refaire */
      const range = async () => (id ? await sb.from("prestations").update(v).eq("id", id) : await sb.from("prestations").insert(v)).error;
      let error = await range();
      if (error && error.code === "23502" && v.prix === null) { v.prix = 0; error = await range(); }   /* 22/11 : cet ancien écran (sans site) marche aussi si la colonne refuse le vide (sql/01 : not null) */
      if (error) return oups(error);
      const { data, error: e2 } = await sb.from("prestations").select("*").order("ordre").order("cree_le"); if (!e2 && data) S.prestations = data;   /* 04/12 (T-46) : une relecture ratée ne vide plus la liste */
      feuillePrestas(); rendu(); dit("C’est enregistré ✓"); }
    else if (k === "presta-suppr") { const { error } = await sb.from("prestations").delete().eq("id", a.dataset.id); if (error) return oups(error);
      S.prestations = S.prestations.filter(p => p.id !== a.dataset.id); feuillePrestas(); rendu(); }
    else if (k === "encaisser") feuilleEncaisser(a.dataset.id);
    else if (k === "voir-ticket") { const p = $("#k-pap", E); p.hidden = !p.hidden; a.textContent = p.hidden ? "Voir son ticket ›" : "Cacher le ticket ‹"; }
    else if (k === "encaisser-ok") { const f = finalDe(); if (f == null) { $("#k-prix", E)?.focus(); return dit("Écris le prix final"); }
      a.disabled = true; a.textContent = "Un instant…"; await encaisser(f); if (a.isConnected && $("#k-prix", E)) { a.disabled = false; majFinal(); } }
    else if (k === "qr-voir") { const t = (S.tickets || []).find(x => x.id === a.dataset.t) || Object.values(TK_VIEUX).find(x => x.id === a.dataset.t); if (t) montreQR(t); }
    else if (k === "caisse") feuilleCaisse();
    else if (k === "caisse-sw") { const on = !CAISSE(); const { data, error } = await sb.from("profils").update({ caisse_active: on }).eq("id", S.user.id).select().single(); if (error) return oups(error); S.profil = data; feuilleCaisse(); rendu(); dit(on ? "Caisse activée" : "Caisse arrêtée · tes tickets sont gardés"); }
    else if (k === "avant") feuilleAvant();
    else if (k === "avant-ok" || k === "avant-x" || k === "avant-non") { const v = { mois: cleMois(new Date()) };
      if (k === "avant-ok") { const s = String($("#av-m", E)?.value || "").replace(/[\s€]/g, "").replace(",", "."); if (!/^\d+(\.\d{1,2})?$/.test(s) || +s <= 0) { $("#av-m", E)?.focus(); return dit("Écris un montant, par exemple 640"); } v.montant = +s; }
      else if (k === "avant-non") v.non = true;
      const { data, error } = await sb.from("profils").update({ deja_encaisse: v }).eq("id", S.user.id).select().single(); if (error) return oups(error); S.profil = data; feuilleCaisse(); rendu();
      dit(k === "avant-ok" ? "Ajouté à ton total ✓" : k === "avant-x" ? "Montant enlevé" : "C’est noté"); }
    else if (k === "livre") feuilleLivre();
    else if (k === "livre-an") { LIVRE.an = +a.dataset.y; feuilleLivre(); }
    else if (k === "livre-dl") await livreDesRecettes(+a.dataset.y, a.dataset.m == null ? null : +a.dataset.m);
    else if (k === "ph-ajout") $("#ph-in", E).click();
    else if (k === "ph-x") { const b = brouillon() || {}, i = +a.dataset.i; b.photos.splice(i, 1); if (b.salon != null && b.salon > i) b.salon--; if (b.principale != null && b.principale >= b.photos.length) b.principale = 0;
      localStorage.setItem("loginail-brouillon", JSON.stringify(b)); { const fe = $(".feuille", E), y = fe ? fe.scrollTop : 0; ouvre(MSF["ms-photos"]()); if (fe) fe.scrollTop = y; } rendu(); dit("Photo enlevée"); }   /* 12/12 : la fenêtre ne remonte plus tout en haut */
    else if (k === "resa-sw") { const on = !S.site.en_ligne; const { data, error } = await sb.from("sites").update({ en_ligne: on }).eq("pro_id", S.user.id).select("slug,en_ligne,maj,donnees").single();
      if (error) return oups(error); S.site = data; rendu(); dit(on ? "Réservation en ligne ouverte ✓" : "Réservation en ligne fermée"); }
    else if (k === "export") await exporteDonnees();
    else if (k === "suppr") feuilleSuppr();
    else if (k === "suppr-ok") { if (($("#suppr-ok", E).value || "").trim().toUpperCase() !== "SUPPRIMER") return dit("Écris SUPPRIMER pour confirmer");
      a.disabled = true; a.textContent = "Suppression…"; const code = await codeApple();
      if (code === "ferme") { sansApple = true; a.disabled = false; a.textContent = "Supprimer définitivement"; return dit("Rien n’est supprimé. Touche encore pour supprimer sans Apple."); }
      if (window.__prestaFiche && !(await window.__prestaFiche.effaceTout())) { a.disabled = false; a.textContent = "Supprimer définitivement"; return dit("Tes photos n’ont pas toutes pu être effacées : réessaie avec une bonne connexion."); }
      if (code) await coupeApple(code);
      const { error } = await sb.rpc("supprimer_mon_compte"); if (error) { a.disabled = false; a.textContent = "Supprimer définitivement"; return oups(error); }
      const parti = S.user.id; ferme(); try { localStorage.removeItem("loginail-brouillon"); } catch (e) {} oublieInstant(); await sb.auth.signOut(); S.user = null;
      if (!window.SB_DEMO) try { __memoire.oublieCompte(parti); __poseTeinte(); __iconeSuit(); __prochaineCliente.maj(); } catch (e) { console.warn(e); }   /* 24/12 : plus rien d'elle dans le téléphone, l'appli et son icône reviennent en Ciel, la carte de l'écran verrouillé part */
      ecranConnexion(); }
    else if (k === "aide") window.open("https://wa.me/33745266189?text=" + encodeURIComponent("Bonjour Loginail, j’ai besoin d’aide : "), "_blank", "noopener");   /* 12/11 (Marie) : WhatsApp, son numéro pour commencer */
    else if (k === "lien") window.open("https://loginail.fr/mentions-legales.html?appli=1", "_blank", "noopener");
    else if (k === "lien2") window.open("https://loginail.fr/confidentialite.html?appli=1", "_blank", "noopener");
    else if (k === "lien3") window.open("https://loginail.fr/conditions-abonnement.html?appli=1", "_blank", "noopener");
    else if (k === "reessayer") { const { data } = await sb.auth.getSession(); S.user = null; demarre(data.session); }
    /* 26/11 (Marie : « se déconnecter, faut un "vous voulez vraiment vous déconnecter ?" ») : on demande d'abord (au « tu », D67) */
    else if (k === "deco" && S.user && $(".feuille .fc", E)) ouvre(`<h3>Tu veux vraiment te déconnecter ?</h3><div class="sous">Tes rendez-vous et tes clientes restent bien enregistrés.</div><button class="btn" data-a="fermer" style="width:100%;margin-top:18px">Rester connectée</button><button class="btn clair" data-a="deco-oui" style="width:100%;margin-top:8px">Me déconnecter</button>`);   /* 04/12 (R-37) : le bouton plein = rester */
    else if (k === "deco" || k === "deco-oui") { if (k === "deco-oui") ferme(); oublieInstant(); await sb.auth.signOut(); S.user = null; ecranConnexion(); }
  } catch (e) { oups(e); } finally { if (unSeul) unSeul(); }
});

/* ---------- démarrage ---------- */
/* 12/11 (Marie) : l'appli se ferme si l'abonnement n'est pas actif. 25/11 (D123) : ALLUMÉ — l'abonnement se prend DANS l'appli iPhone
   (Apple, modules/abonnement.js : écran « Ton 1er mois est offert », achat, restauration). Le serveur répond par compte_actif()
   et bloque aussi les écritures (serveur/sql/43-abonnement-apple.sql). */
const BLOCAGE_ABONNEMENT = true;
async function compteBloque() { if (!BLOCAGE_ABONNEMENT || window.SB_DEMO) return false;
  if ((window.__dcl === 0 || document.readyState === "loading")) await new Promise(r => document.addEventListener("DOMContentLoaded", r, { once: true }));   /* modules/abonnement.js est chargé après app2.js */
  return window.__abo ? window.__abo.bloque() : false; }
const ecranInactif = () => window.__abo.ecran();
/* 21/11 : filet de sécurité. Si la page d'après l'e-mail (loginail-creer/fin.html) n'a pas rangé son brouillon
   (bug du vrai compte de Marie : le lien l'avait renvoyée sur l'accueil de l'appli), l'appli le range à la connexion.
   Même logique que range() de fin.html ; seulement s'il n'y a pas encore de site. */
/* 27/11 (D128) : aussi pour « Créer mon site » DANS l'appli (modules/creer-site.js) : le site arrive de Personnaliser (b0), pas de l'e-mail */
async function rangeBrouillonOublie(user, b0, enBrouillon) {   /* 24/12 : enBrouillon = son site n'est pas fini (elle est sortie avant « J'ai fini ») : jamais en ligne, même abonnée */
  /* 27/11 (D128, « le lien avant le compte ») : son site fait à la 1re ouverture est dans le téléphone, en entier : c'est lui qu'on range (celui du compte est allégé) */
  const bPo = !b0 && window.__po ? window.__po.brouillon() : null; if (bPo && window.__po.lis().seul) enBrouillon = true;
  /* 28/11 (gratuit) : elle vient de payer depuis « Mettre mon site en ligne » → son site passe en ligne */
  const libre = !!(window.__abo && window.__abo.gratuit && window.__abo.gratuit());
  if (!libre && window.__po && window.__po.veutEnLigne()) { const { data: s0 } = await sb.from("sites").select("slug,en_ligne").maybeSingle();
    if (s0 && !s0.en_ligne) { const { error } = await sb.from("sites").update({ en_ligne: true }).eq("pro_id", user.id); if (!error) S.poMisEnLigne = true; }
    window.__po.veutEnLigne(false); if (s0) return; }
  const b = b0 || bPo || user.user_metadata?.brouillon; if (!b || typeof b !== "object" || (window.SB_DEMO && !b0 && !bPo)) return;
  const { data: deja, error: e0 } = await sb.from("sites").select("slug").maybeSingle(); if (e0 || deja) return;
  const pf = await sb.from("profils").select("nom_salon").eq("id", user.id).maybeSingle();
  if (!pf.data?.nom_salon) { const { error } = await sb.from("profils").update({
    prenom: b.prenom || null, nom_salon: b.nom || null, telephone: b.telephone || null,
    adresse: b.rue || null, code_postal: b.cp || null, ville: b.ville || null,
    place_id: b.placeId || null, latitude: b.position?.latitude ?? null, longitude: b.position?.longitude ?? null,
    site_style: b.style || 1, site_couleur: b.couleur || "noir", site_mode: b.mode || "jour", presentation: b.presentation || null }).eq("id", user.id); if (error) throw error; }
  const { count } = await sb.from("prestations").select("id", { count: "exact", head: true });
  if (!count && b.prestations?.length) { const { error } = await sb.from("prestations").insert(b.prestations.map((p, i) => ({ nom: String(p.nom || "Prestation"), prix: (p.prix === "" || p.prix == null || isNaN(+p.prix)) ? null : +p.prix, duree_min: parseInt(p.duree) || 60, ordre: i }))); if (error) throw error; }
  const { count: nh } = await sb.from("horaires").select("jour", { count: "exact", head: true });
  if (!nh && Array.isArray(b.horaires)) { const { error } = await sb.from("horaires").upsert(b.horaires.map((h, j) => ({
    pro_id: user.id, jour: j, ouvert: !!h, debut: h?.d || "09:00", fin: h?.f || "18:00", pause_debut: h?.pd || null, pause_fin: h?.pf || null }))); if (error) throw error; }
  const d = { ...b }; delete d.univers; delete d.exempleFictif; delete d._charmsU;
  const base = String(b.nom || b.prenom || "mon-salon").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 34) || "mon-salon";
  for (let n = 1; n <= 30; n++) { const slug = (n === 1 ? base : base + "-" + n).padEnd(3, "0");
    const { error } = await sb.from("sites").insert({ pro_id: user.id, slug, donnees: d, en_ligne: !libre && !enBrouillon }); if (!error) break;
    if (!/duplicate|unique/i.test(error.message)) throw error; }
  if (!b0 && !window.SB_DEMO) await sb.auth.updateUser({ data: { brouillon: null } });
}
/* 08/12 : le « dernier écran » gardé dans le téléphone (une seule case, d'UN compte), pour ouvrir l'appli tout de suite.
   Effacé à la déconnexion ; jamais montré à un autre compte ; ignoré s'il a plus de 14 jours. */
const INSTANT = "loginail-instant";
function lisInstant(qui) { try { const o = JSON.parse(localStorage.getItem(INSTANT) || "null");
    if (!o || o.u !== qui || !o.d || Date.now() - o.t > 14 * 864e5) return null; return o.d; } catch (e) { return null; } }
/* 12/12 (Marie, vidéo : « il reste des bugs ») : « tous » (tous ses rendez-vous) n'était pas gardé : le samedi soir, l'écran gardé montrait
   « Personne de prévu pour l'instant » (la prochaine cliente, mardi, est dans « tous »), puis sautait sur la vraie carte. Il est gardé aussi ;
   si le téléphone manque de place, on garde le reste sans lui (comme avant) plutôt que rien. */
function gardeInstant() { if (!S.user || !S.pret) return; const d = {};
  ["profil", "prestations", "clientes", "site", "rdv", "cloche", "tickets", "vis", "tous"].forEach(k => { if (S[k] !== undefined) d[k] = S[k]; });
  const ecrit = () => localStorage.setItem(INSTANT, JSON.stringify({ u: S.user.id, t: Date.now(), d }));
  try { ecrit(); } catch (e) { try { delete d.tous; ecrit(); } catch (x) { try { localStorage.removeItem(INSTANT); } catch (y) {} } }
  /* 14/12 (Marie : « le logo reste trop longtemps ») : la photo de l'Accueil est ce qui évite le logo à l'ouverture. Un salon avec beaucoup de
     clientes et de rendez-vous remplissait la place du téléphone avec l'écran gardé, et la photo ne rentrait plus (logo à chaque ouverture).
     Maintenant, si la photo ne rentre pas, l'écran gardé se garde sans « tous » pour lui faire de la place. */
  if (gardePhoto() === false && d.tous) { try { delete d.tous; ecrit(); } catch (x) {} gardePhoto(); } }
/* 10/12 (Marie : « l'ouverture prend 3 s, il faut 0,2 s ») : la « photo » de l'Accueil (page + ses styles), posée par index.html dès la 1re image,
   avant la lecture des ~120 fichiers de l'appli. Prise seulement sur l'Accueil, sans fenêtre ouverte (l'appli rouvre toujours sur l'Accueil). */
const PHOTO = "loginail-photo";
/* seulement les styles qui servent à l'écran (≈ 700 Ko → quelques dizaines) : la photo se lit plus vite */
const PSEUDO = /::?(before|after|hover|active|focus-visible|focus-within|focus|placeholder|selection|marker|first-letter|first-line|visited|-webkit-[a-z-]+)/g;
const sertPhoto = sel => { try { if (document.querySelector(sel)) return true; } catch (e) {}
  const s2 = sel.replace(PSEUDO, ""); if (s2 === sel) return false;
  try { return !!document.querySelector(s2.replace(/(^|[\s>+~,(])(?=[\s>+~,)]|$)/g, "$1*")); } catch (e) { return true; } };
const reglesPhoto = rs => { let t = ""; for (const r of rs) {
    if (r.type === 1) { if (sertPhoto(r.selectorText)) t += r.cssText + "\n"; }
    else if (r.type === 4 || r.type === 12) { const i = reglesPhoto(r.cssRules); if (i) t += (r.type === 4 ? "@media " + r.media.mediaText : "@supports " + r.conditionText) + "{" + i + "}\n"; }
    else if (r.type !== 7) t += r.cssText + "\n"; }   /* 7 = animations : coupées sur la photo */
  return t; };
/* 24/12 : jamais pendant la visite « la caméra » (visite-camera.js) : l'écran y est rapetissé et décalé, il se rouvrait comme ça la fois d'après. La photo d'avant reste. */
function gardePhoto() { try { if (document.querySelector(".sc-haut")) return; if (!S.user || !S.pret || S.onglet !== "acc" || E.classList.contains("fe") || E.classList.contains("photo") || !E.querySelector(".ong") || document.querySelector(".pont")) return;
    const css = [...document.querySelectorAll("style")].filter(s => !s.hasAttribute("data-fixe") && s.id !== "photo-css" && !s.closest("#E") && s.sheet)
      .map(s => { try { return reglesPhoto(s.sheet.cssRules); } catch (e) { return s.textContent; } }).join("\n");
    const c = E.cloneNode(true); c.querySelectorAll(".vue:not(.on),.feuille .fc,.toast").forEach(x => { x.innerHTML = ""; }); c.querySelectorAll(".pont,.voile.on").forEach(x => x.classList.contains("voile") ? x.classList.remove("on") : x.remove());
    const m = document.querySelector('meta[name="theme-color"]'), H = document.documentElement;
    const j = JSON.stringify({ u: S.user.id, t: Date.now(), css, h: H.className, hs: H.getAttribute("style") || "", ec: E.className, es: E.getAttribute("style") || "", tc: m ? m.content : "", e: c.innerHTML });
    if (j.length > 2e6) { localStorage.removeItem(PHOTO); return; } localStorage.setItem(PHOTO, j); return true; } catch (e) { try { localStorage.removeItem(PHOTO); } catch (x) {} return false; } }
function finPhoto() { if (!E.classList.contains("photo")) return; const st = document.getElementById("photo-css"); if (st) st.remove();
  (E.getAttribute("data-photo") || "").split(" ").forEach(c => c && E.classList.remove(c)); E.classList.remove("photo"); E.removeAttribute("data-photo");
  E.innerHTML = '<div class="charge">LOGINAIL</div>'; const o = document.getElementById("ouv"); if (o) o.style.display = ""; }
const oublieInstant = () => { try { localStorage.removeItem(INSTANT); localStorage.removeItem(PHOTO); } catch (e) {} };
document.addEventListener("visibilitychange", () => { if (document.hidden) gardeInstant(); });   /* l'appli passe derrière : on garde l'écran du moment */
addEventListener("pagehide", gardeInstant);
/* 09/12 (Marie : « c'est pas comme Insta, pas assez rapide ») : le dernier écran gardé attendait la réponse de Supabase (getSession). Après 1 h sans ouvrir
   l'appli (le matin, entre deux clientes), Supabase renouvelle d'abord la connexion PAR INTERNET : l'écran attendait le réseau (0,5 à 2 s).
   Maintenant, dès que l'appli est chargée, on montre le dernier écran du compte rangé dans le téléphone, sans attendre ; demarre() met à jour derrière. */
function montreInstantTot() { try { finPhoto(); if (S.user || E.querySelector(".ong")) return; let u;
    if (window.SB_DEMO) { if (localStorage.getItem("loginail-demo") !== "1" || /[?&](parcours|salon-neuf)/.test(location.search)) return;   /* salon d'essai (et compte de démonstration d'Apple) */
      const o = JSON.parse(localStorage.getItem(INSTANT) || "null"); u = o && o.u ? { id: o.u } : null; }
    else { const t = JSON.parse(localStorage.getItem("sb-scfhaombuptmrlkdhcsl-auth-token") || "null"); u = t && t.refresh_token ? t.user : null; }
    if (!u || !u.id) return;
    const inst = lisInstant(u.id); if (!inst) return;
    S.user = u; S.instant = u.id; S.pret = false; S.onglet = "acc"; Object.assign(S, inst); squelette(); rendu(); } catch (e) { console.error(e); S.instant = null; } }
if ((window.__dcl === 0 || document.readyState === "loading")) document.addEventListener("DOMContentLoaded", montreInstantTot, { once: true }); else setTimeout(montreInstantTot, 0);
async function demarre(session) {
  const deja = !!session && S.instant === session.user.id && !!E.querySelector(".ong"); S.instant = null;   /* 09/12 : écran gardé déjà montré par montreInstantTot */
  if (!session) { if (S.user) ferme(); /* 24/12 : déconnectée pendant qu’une fenêtre est ouverte (compte supprimé sur un autre téléphone…) : elle ne reste pas sur l’accueil */ S.user = null; oublieInstant(); ecranConnexion(); return; }   /* 08/12 : déconnectée (où que ce soit) = plus de dernier écran gardé */
  S.cxNeuve = false;
  /* 18/11 : au lancement, getSession et onAuthStateChange appellent tous les deux demarre → un seul chargement à la fois */
  /* 23/12 (Marie : « j'ai cliqué sur repartir de zéro, ça m'a mis dans l'accueil ») : pendant la création de son site, la barre du bas n'est plus dans la page.
     Dès que la connexion disait quelque chose (explications de Personnaliser notées dans son compte, retour dans l'appli, jeton renouvelé), l'appli se croyait
     fermée et redémarrait sur l'Accueil, son site perdu. « S.pret » = déjà chargée pour ce compte : on ne redémarre pas. */
  if (!deja && S.user?.id === session.user.id && (S.pret || E.querySelector(".ong") || S.demarre === session.user.id)) return;
  S.demarre = session.user.id; setTimeout(() => { if (S.demarre === session.user.id && !S.pret) S.demarre = null; }, 20000);
  /* 22/12 (Marie : « après mon code, l'animation du logo se fait mal, on dirait un bug ») : quand l'ouverture est déjà partie (elle vient de taper son code, ou de passer par Apple),
     la page n'est plus effacée d'un coup : le logo arrive d'abord en fondu par-dessus (window.__ouvCouvre, index.html), et la page n'est vidée qu'une fois cachée (« vide »).
     Le chargement part tout de suite, pendant le fondu : aucune attente en plus. À l'ouverture normale (logo encore là), rien ne change : « vide » n'existe pas. */
  S.user = session.user; S.pret = false; let couv = null; if (!deja) { S.onglet = "acc"; /* 17/11 (Marie) : après une connexion, toujours l'Accueil */ try { couv = window.__ouvCouvre ? window.__ouvCouvre() : null; } catch (e) { couv = null; } if (!couv) E.innerHTML = '<div class="charge">LOGINAIL</div>'; }
  const vide = couv ? couv.then(() => { if (S.user && S.user.id === session.user.id && !E.querySelector(".ong")) E.innerHTML = '<div class="charge">LOGINAIL</div>'; }) : null;
  /* 18/11 : « pret » = tout est chargé et affiché ; la notification attend ce moment pour ouvrir son rendez-vous */
  /* 08/12 (Marie : « ça dure 2 s quand j'ouvre l'appli ; j'aime bien la banque et Insta ») : avant, le logo restait tant qu'internet n'avait pas
     tout rendu (4 ou 5 allers-retours ≈ 2 s). Maintenant, comme Instagram : l'appli montre TOUT DE SUITE son dernier écran gardé dans le téléphone
     (même compte, moins de 14 jours), le logo part à 0,45 s, et les nouveautés arrivent derrière sans rien bouger. */
  const inst = deja ? null : lisInstant(session.user.id);
  if (inst) { if (vide) await vide; if ((window.__dcl === 0 || document.readyState === "loading")) await new Promise(r => document.addEventListener("DOMContentLoaded", r, { once: true }));
    if (S.user && S.user.id === session.user.id) { Object.assign(S, inst); squelette(); rendu(); } }
  const affiche = deja || (inst && E.querySelector(".ong"));
  /* 15/12 (Marie, vidéo : « c'est encore trop long ») : le contrôle de l'abonnement et le chargement de l'agenda partaient l'un APRÈS l'autre
     (plusieurs attentes d'internet à la suite, logo ≈ 3,5 s quand le téléphone n'avait pas d'écran gardé). Maintenant ils partent ensemble :
     une seule attente. Rien ne s'affiche avant la réponse du contrôle (un compte à fermer ne voit jamais l'Accueil). */
  try { S.bloque = false;
    const pBloque = compteBloque(), pCharge = (async () => {
      /* comme avant (compteBloque l'attendait d'abord) : tous les modules sont chargés, ils ajoutent leur part à chargeTout / chargeSemaine */
      if ((window.__dcl === 0 || document.readyState === "loading")) await new Promise(r => document.addEventListener("DOMContentLoaded", r, { once: true }));
      try { await rangeBrouillonOublie(session.user); } catch (e) { console.error(e); } await chargeTout(); })();
    pCharge.catch(() => {});   /* une erreur de chargement est lue plus bas (après le contrôle) */
    if (await pBloque) { if (vide) await vide; S.demarre = null; return ecranInactif(); } await pCharge; if (vide) await vide;
    if (E.querySelector(".po-cree,.po-look,.po-prep")) { /* 23/12 : elle a ouvert « Créer mon site » pendant le chargement (écran gardé, internet lent) : on ne la sort pas de là */ }
    else if (!affiche || !E.querySelector(".ong")) { squelette(); rendu(); }
    else if (!E.classList.contains("fe")) { const v = E.querySelector(".vue.on"), y = v ? v.scrollTop : 0; rendu(); const v2 = E.querySelector(".vue.on"); if (v2) v2.scrollTop = y; }   /* une feuille ouverte n'est pas refermée : la page se met à jour au prochain affichage */
    S.pret = true; S.demarre = null; gardeInstant(); document.dispatchEvent(new Event("loginail-pret")); } catch (e) { S.demarre = null; console.error(e); if (vide) await vide;
    if (affiche && S.user && E.querySelector(".ong")) { dit("Pas de connexion : tes dernières infos"); return; }   /* sans réseau, elle garde son dernier écran au lieu d'une page d'erreur */
    E.innerHTML = '<div class="charge" style="flex-direction:column;gap:14px">Connexion impossible<span style="font-size:13px;letter-spacing:0;opacity:.7;text-transform:none">Vérifie ta connexion internet.</span><button class="btn" data-a="reessayer" style="width:auto;padding:12px 26px">Réessayer</button><button class="lien-t" data-a="deco">Se déconnecter</button></div>'; }
}
sb.auth.onAuthStateChange((_e, s) => setTimeout(() => demarre(s), 0));
/* 21/11 : les boutons des mails mènent à app.loginail.fr/?token_hash=…&type=… (plus vers supabase.co = spams) : on valide le jeton ici */
(async () => {
  const q = new URLSearchParams(location.search), th = q.get("token_hash");
  if (th && !window.SB_DEMO) {
    try { await sb.auth.verifyOtp({ token_hash: th, type: q.get("type") || "email" }); } catch (e) {}
    ["token_hash", "type"].forEach(k => q.delete(k));
    history.replaceState(null, "", location.pathname + (q.toString() ? "?" + q : "") + location.hash);
  }
  const { data } = await sb.auth.getSession(); demarre(data.session);
})();
/* une réservation arrive pendant que l'appli est ouverte : on recharge toutes les minutes */
setInterval(async () => { if (!S.user || document.hidden || E.classList.contains("fe") || S.onglet === "cl") return; try { await chargeSemaine(); rendu(); } catch (e) {} }, 60000);

/* ---------- 09/11 (Marie) : « Mon site » → les pages de loginail.fr (cartes à glisser, personnalisation, présentoir des charms), par-dessus l'appli.
   On leur passe son site ; elles le renvoient modifié ; on l'enregistre (et il part en ligne tout seul). ---------- */
{ const SITE = (/^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr") ? "../" : "https://loginail.fr/", SITEO = (/^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr") ? location.origin : "https://loginail.fr";
  const st = document.createElement("style");
  st.textContent = `.pont{position:absolute;inset:0;z-index:200;border-radius:inherit;overflow:hidden;background:#F6F3EF;animation:monte .3s both}.pont iframe{width:100%;height:100%;border:0;display:block}
  .pont-x{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(30,28,27,.82);color:#fff;font-size:22px;line-height:38px;padding:0;cursor:pointer}`;
  document.head.appendChild(st);
  const ferme = () => { document.querySelectorAll(".pont").forEach(o => o.remove()); };
  document.addEventListener("click", e => { const l = e.target.closest("[data-pont]"); if (!l) return; e.stopPropagation(); ferme();
    const o = document.createElement("div"); o.className = "pont"; o.innerHTML = `<iframe title="Mon site" src="${SITE}appli-pont.html?p=${l.dataset.pont}&t=${Date.now()}"></iframe><button class="pont-x" aria-label="Fermer">×</button>`;
    (document.getElementById("E") || document.body).appendChild(o); o.querySelector(".pont-x").onclick = ferme; }, true);
  addEventListener("message", m => { if (m.origin !== SITEO || !m.data || typeof m.data !== "object" || document.querySelector(".po-pont")) return;   /* 27/11 (D128) : la 1re ouverture a sa propre création (modules/premiere-ouverture.js) */
    if (m.data.loginail === "pret") { const f = document.querySelector(".pont iframe"); if (f && f.contentWindow === m.source) f.contentWindow.postMessage({ loginail: "brouillon", br: brouillon() || {} }, SITEO); }
    if (m.data.loginail === "enregistre" && m.data.br) { const b = Object.assign(brouillon() || {}, m.data.br); localStorage.setItem("loginail-brouillon", JSON.stringify(b)); ferme(); try { rendu(); } catch (x) {} dit("Mon site est à jour ✓"); } });
}

/* 19/11 : la touche Entrée envoie le mail ou le code (comme le bouton) */
/* 21/11 (Marie) : fiche cliente, la touche Entrée du téléphone passe à la case suivante (Prénom → Nom → Téléphone → Instagram → E-mail) ;
   sur la dernière, elle range le clavier. Le clavier de l'iPhone affiche « suivant » au lieu de « retour ». */
const CASES_CLI = ["c-p", "c-n", "c-t", "c-ig", "c-e"];
/* 06/12 (Marie) : depuis iOS 26, « suivant » s'affiche en flèche bizarre → on garde la flèche classique ↵ du clavier ; elle passe quand même à la case suivante (ci-dessous). */
document.addEventListener("keydown", ev => { if (ev.key !== "Enter" || ev.isComposing) return; const i = CASES_CLI.indexOf(ev.target.id); if (i < 0) return; ev.preventDefault();
  const suiv = CASES_CLI.slice(i + 1).map(x => document.getElementById(x)).find(x => x && x.offsetParent);
  if (suiv) { suiv.focus(); const n = suiv.value.length; try { suiv.setSelectionRange(n, n); } catch (e) {} } else ev.target.blur(); });
E.addEventListener("keydown", ev => { if (ev.key !== "Enter") return; const b = ev.target.id === "cx-mail" ? $('[data-a="cx-envoi"]', E) : ev.target.id === "cx-code" ? $('[data-a="cx-code"]', E) : null; if (b && !b.disabled) { ev.preventDefault(); b.click(); } });
