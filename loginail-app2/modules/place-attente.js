/* ===== 05/12 (Marie : « j'ai rajouté 2 personnes en attente, alors qu'il y a de la disponibilité […] tu fais le même délire [que la story], mais pour prévenir que le créneau est disponible » ; maquette site-tel/attente-place.html, « Oui, code-la ») =====
   Avant : la liste d'attente ne prévenait personne tant qu'aucun rendez-vous n'était annulé. Une cliente mise en attente
   un jour où il reste de la place attendait pour rien.
   Maintenant : si une cliente attend un jour où il reste un trou assez long pour SA prestation, une carte arrive sur l'Accueil
   (même place et même dessin que « Une place s'est libérée », place-liberee.js, juste au-dessus) :
   « Tu as une place pour Sarah · Aujourd'hui à 12 h 00 · Semi-permanent · Léa et Inès attendent aussi ce jour-là »
   → « Lui proposer par SMS » (Messages de son téléphone, texte au « vous » déjà écrit : gratuit, rien ne part tout seul) · « Pas cette fois ».
   Pas dans la cloche : la cloche = ce que les clientes ont fait (réservations, annulations).
   Le trou : horaires du salon (pause du midi comprise), rendez-vous et créneaux bloqués de ce jour (S.rdv + S.tous), au moins
   30 min après maintenant, au quart d'heure ; journée fermée ou complète (jour-complet.js) = rien. Même calcul que les jours
   « complet » de « Mettre en attente » (attente-pro.js). Première inscrite = première servie.
   La carte part : SMS ouvert ou « Pas cette fois » (on passe à la suivante), place reprise, jour passé.
   Rien à changer sur le serveur : on lit la liste déjà chargée (window.__att, attente.js). Pour tous les salons, les 3 styles. */
(function () {
  const A = window.__att; if (!A || typeof VUES === "undefined") return;
  const st = document.createElement("style");
  st.textContent = "#E .pa-c .pl-b{box-sizing:border-box;text-decoration:none;text-align:center}";
  document.head.appendChild(st);

  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const p2 = n => String(n).padStart(2, "0");
  const html = s => typeof esc === "function" ? esc(s) : String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const CLE = "loginail-attente-proposee";
  const vues = () => { try { return JSON.parse(localStorage.getItem(CLE) || "[]"); } catch (e) { return []; } };
  const marque = k => { try { localStorage.setItem(CLE, JSON.stringify(vues().filter(x => x !== k).concat(k).slice(-80))); } catch (e) {} };
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
  const deYmd = s => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(s || "")); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
  const meme = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const prenom = s => String(s || "").trim().split(/\s+/)[0] || "";
  const hor = j => { const h = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || null;
    if (!Array.isArray(h) || h.length !== 7) return { d: "09:00", f: "19:00" }; return h[(j.getDay() + 6) % 7]; };

  /* le début du premier trou assez long pour cette durée, ce jour-là (en minutes de la journée), ou null */
  function trou(j, duree) {
    if (typeof window.__jourComplet === "function" && window.__jourComplet(j)) return null;
    const h0 = hor(j); if (!h0) return null; const h = window.PS ? PS.h(h0, j) : h0;   /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */
    let a = mn(h.d) ?? 540; const b = mn(h.f) ?? 1140, pd = mn(h.pd), pf = mn(h.pf);
    if (meme(j, new Date())) { const n = new Date(); a = Math.max(a, Math.ceil((n.getHours() * 60 + n.getMinutes() + 30) / 15) * 15); }
    const pris = [...new Map([...(S.rdv || []), ...(S.tous || [])].map(r => [r.id, r])).values()]
      .filter(r => r && r.statut !== "annule" && meme(new Date(r.debut), j))
      .map(r => { const d = new Date(r.debut), f = new Date(r.fin); return [d.getHours() * 60 + d.getMinutes(), meme(f, j) ? f.getHours() * 60 + f.getMinutes() : 1440]; });
    if (pd != null && pf != null && pf > pd) pris.push([pd, pf]);
    pris.sort((x, y) => x[0] - y[0]);
    let t = a; for (const [d, f] of pris) { if (d - t >= duree) return t; t = Math.max(t, f); }
    return b - t >= duree ? t : null;
  }

  /* la cliente à qui proposer : jour le plus proche d'abord, puis la première inscrite */
  function laPlace() {
    if (!Array.isArray(S.tous)) return null;   /* tant que tous ses rendez-vous ne sont pas lus, on ne devine pas un trou */
    const auj = new Date(); auj.setHours(0, 0, 0, 0); const vu = new Set(vues());
    const L = (A.liste() || []).filter(a => a && a.telephone && deYmd(a.jour) && deYmd(a.jour) >= auj)
      .sort((x, y) => (x.jour < y.jour ? -1 : x.jour > y.jour ? 1 : new Date(x.cree_le || 0) - new Date(y.cree_le || 0)));
    for (const a of L) {
      const j = deYmd(a.jour), t = trou(j, +a.duree || 60); if (t == null) continue;
      const k = a.id + "|" + a.jour + "|" + t; if (vu.has(k)) continue;
      const autres = [...new Set(L.filter(x => x !== a && x.jour === a.jour).map(x => prenom(x.prenom)).filter(p => p && p !== prenom(a.prenom)))];
      return { a, j, t, k, autres };
    }
    return null;
  }
  const heure = t => `${Math.floor(t / 60)} h ${p2(t % 60)}`;
  const leJour = (j, maj) => { const auj = new Date(), dem = new Date(); dem.setDate(dem.getDate() + 1);
    const s = meme(j, auj) ? "aujourd’hui" : meme(j, dem) ? "demain" : `${JL[j.getDay()]} ${j.getDate()} ${ML[j.getMonth()]}`;
    return maj ? s.charAt(0).toUpperCase() + s.slice(1) : s; };
  const et = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " et " + l[l.length - 1];
  const ref = a => a.origine === "site" ? "Inscrite sur ton site" : "Sur ta liste d’attente";

  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0();
    let x = null; try { x = laPlace(); } catch (e) {}
    if (!x) return h;
    const p = prenom(x.a.prenom), salon = String((S.profil && S.profil.nom_salon) || "").trim(), moi = prenom(S.profil && S.profil.prenom);
    const txt = `Bonjour${p ? " " + p : ""} ! ${moi ? "C’est " + moi + (salon ? " de " + salon : "") + ". " : salon ? "C’est " + salon + ". " : ""}Une place est libre ${leJour(x.j)} à ${heure(x.t).replace(" h ", "h")}${x.a.presta ? " pour votre " + String(x.a.presta).trim().toLowerCase() : ""}. Cela vous intéresse ?`;
    const tel = String(x.a.telephone).replace(/[^\d+]/g, "");
    const bas = x.autres.length ? `${html(et(x.autres))} ${x.autres.length > 1 ? "attendent" : "attend"} aussi ce jour-là` : ref(x.a);
    const carte = `<div class="pl-c pa-c"><b>Tu as une place pour ${html(p || "ta cliente")}</b><span class="q">${leJour(x.j, 1)} à ${heure(x.t)}</span>${x.a.presta ? `<span class="p">${html(String(x.a.presta).trim())}</span>` : ""}<small>${bas}</small>
      <a class="pl-b" href="sms:${tel}?&body=${encodeURIComponent(txt)}" data-pa="sms" data-k="${html(x.k)}">Lui proposer par SMS</a><button class="pl-non" data-pa="non" data-k="${html(x.k)}">Pas cette fois</button></div>`;
    try { const f = document.createElement("div"); f.innerHTML = h;
      const ici = f.querySelector(".pl-c") || f.querySelector(".v-haut + .v9-h2") || f.querySelector(".v9-h2") || f.querySelector(".dm-r");   /* au-dessus de « Une place s'est libérée », sinon avant « À faire » */
      if (ici) { ici.insertAdjacentHTML("beforebegin", carte); return f.innerHTML; } } catch (e) {}
    return carte + h;
  };

  /* le SMS s'ouvre (le lien fait son travail) ; « Pas cette fois » : on passe à la suivante */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-pa]"); if (!b) return;
    if (b.dataset.pa === "non") { e.preventDefault(); e.stopPropagation(); }
    marque(b.dataset.k); setTimeout(() => { try { rendu(); } catch (x) {} }, b.dataset.pa === "sms" ? 800 : 0);
  }, true);
  try { if (typeof rendu === "function" && S.user) rendu(); } catch (e) {}
})();
