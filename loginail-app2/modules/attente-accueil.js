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
   Pour tous les salons, les 3 styles. Chargé en dernier (après accueil-parties.js). */
(function () {
  const A = window.__att; if (!A || typeof VUES === "undefined") return;
  const p2 = n => String(n).padStart(2, "0");
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const html = s => typeof esc === "function" ? esc(s) : String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const CLE = "loginail-attente-proposee";   /* les places déjà proposées ou refusées (« Pas cette fois »), dans le téléphone */
  const vues = () => { try { return JSON.parse(localStorage.getItem(CLE) || "[]"); } catch (e) { return []; } };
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
  function trou(j, duree) {
    if (typeof window.__jourComplet === "function" && window.__jourComplet(j)) return null;
    const h0 = hor(j); if (!h0) return null; const h = window.PS ? PS.h(h0, j) : h0;   /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour */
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
  const heure = t => t % 60 ? `${Math.floor(t / 60)} h ${p2(t % 60)}` : `${Math.floor(t / 60)} h`;
  const leJour = j => { const auj = new Date(), dem = new Date(); dem.setDate(dem.getDate() + 1);
    return meme(j, auj) ? "aujourd’hui" : meme(j, dem) ? "demain" : `${JL[j.getDay()]} ${j.getDate()}`; };
  const quand = a => tous(a) ? "dès qu’une place se libère" : leJour(deYmd(a.jour));

  /* qui attend encore (un jour passé, ou aujourd'hui sans plus aucune place = plus sur l'Accueil) et la place à proposer */
  function etat() {
    const auj = new Date(); auj.setHours(0, 0, 0, 0);
    const L = (A.liste() || []).filter(a => a && (tous(a) || (deYmd(a.jour) && deYmd(a.jour) >= auj)))
      .filter(a => tous(a) || !meme(deYmd(a.jour), auj) || trou(deYmd(a.jour), +a.duree || 60) != null);
    /* une même cliente sur plusieurs jours = une seule ligne (son 1er jour) */
    const vuQui = new Set(), U = [];
    L.slice().sort((x, y) => tous(x) - tous(y) || String(x.jour).localeCompare(String(y.jour)) || String(x.cree_le || "").localeCompare(String(y.cree_le || "")))
      .forEach(a => { const k = String(a.telephone || "").replace(/\D/g, "") || a.prenom; if (vuQui.has(k)) return; vuQui.add(k); U.push(a); });
    let place = null;
    if (Array.isArray(S.tous)) {   /* tant que tous ses rendez-vous ne sont pas lus, on ne devine pas un trou */
      const vu = new Set(vues()), C = [];
      for (const a of L) {
        if (!String(a.telephone || "").replace(/\D/g, "")) continue;
        const jours = tous(a) ? Array.from({ length: 21 }, (_, k) => { const d = new Date(auj); d.setDate(d.getDate() + k); return d; }) : [deYmd(a.jour)];
        for (const j of jours) { const t = trou(j, +a.duree || 60); if (t == null) continue; const k = a.id + "|" + ymd(j) + "|" + t; if (vu.has(k)) continue; C.push({ a, j, t, k }); break; }
      }
      C.sort((x, y) => (+x.j - +y.j) || (x.t - y.t) || (tous(x.a) - tous(y.a)) || String(x.a.cree_le || "").localeCompare(String(y.a.cree_le || "")));
      place = C[0] || null;
    }
    return { U, place };
  }

  /* l'interrupteur, gardé sur le serveur (profils.attente_auto, sql/73) */
  const plus = () => !window.LP_PRO || LP_PRO.est();
  const auto = () => !!(S.profil && S.profil.attente_auto === true) && plus();
  const phrase = () => auto() ? "Quand un rendez-vous est annulé, Loginail les prévient tout seul, par e-mail ou par SMS."
    : plus() ? "Rien ne part tout seul : quand une place se libère, l’Accueil te le dit et tu choisis."
    : "Avec Loginail Plus, quand un rendez-vous est annulé, elles sont prévenues toutes seules.";
  window.__attAuto = {
    on: auto,
    html: () => `<div class="aa-auto"><div><b>Les prévenir automatiquement</b><small>${phrase()}</small></div><button type="button" class="sw${auto() ? " on" : ""}" role="switch" aria-checked="${auto()}" data-aa-auto aria-label="Les prévenir automatiquement"></button></div>`,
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
  function partie() {
    const { U, place } = etat(); if (!U.length) return "";
    const n = U.length;
    let h = `<div class="ap-sec"><h2>En attente</h2><span>${n} cliente${n > 1 ? "s" : ""}</span></div>`;
    if (place) { const a = place.a, p = prenom(a.prenom), salon = String((S.profil && S.profil.nom_salon) || "").trim(), moi = prenom(S.profil && S.profil.prenom);
      const j = place.j, jl = meme(j, new Date()) ? "aujourd’hui" : `${JL[j.getDay()]} ${j.getDate()} ${ML[j.getMonth()]}`;
      const txt = `Bonjour${p ? " " + p : ""} ! ${moi ? "C’est " + moi + (salon ? " de " + salon : "") + ". " : salon ? "C’est " + salon + ". " : ""}Une place est libre ${jl} à ${heure(place.t).replace(" h ", "h").replace(/ h$/, "h")}${a.presta ? " pour votre " + String(a.presta).trim().toLowerCase() : ""}. Cela vous intéresse ?`;
      const tel = String(a.telephone || "").replace(/[^\d+]/g, ""), Jour = s => s.charAt(0).toUpperCase() + s.slice(1);
      h += `<div class="aa-c aa-a"><div class="aa-a-k">Une place pour ${html(p || "ta cliente")}</div><div class="aa-a-h">${Jour(leJour(j))}, ${heure(place.t)}</div>`
        + `<div class="aa-a-p">${html(String(a.presta || "Une prestation").trim())}${tous(a) ? ", n’importe quel jour" : ""}</div>`
        + (recente(a) ? `<div class="aa-a-auto"><span aria-hidden="true"></span>Prévenue automatiquement</div></div>`
          : `<div class="aa-a-b"><button class="aa-a-non" data-aa="non" data-k="${html(place.k)}">Pas cette fois</button><a class="aa-a-oui" href="sms:${html(tel)}?&body=${encodeURIComponent(txt)}" data-aa="sms" data-k="${html(place.k)}">Lui proposer</a></div></div>`); }
    const autres = U.filter(a => !place || a !== place.a && String(a.telephone || "").replace(/\D/g, "") !== String(place.a.telephone || "").replace(/\D/g, "")).slice(0, 4);
    if (autres.length) h += `<div class="ap-carte aa-liste${place ? " aa-a-l" : ""}">` + autres.map(a => `<div class="aa-l" data-atp="voir" role="button" tabindex="0"><span class="aa-av">${html(ini(a.prenom))}</span><div class="aa-tx"><b>${html(prenom(a.prenom))}</b><small>${html(String(a.presta || "Une prestation").trim())}, ${quand(a)}</small></div><span class="aa-chev">${CHEV}</span></div>`).join("") + `</div>`;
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

  /* « Pas cette fois » / « Lui proposer » : on retient la place, on passe à la suivante */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#E .aa-c [data-aa]"); if (!b) return;
    e.stopPropagation(); if (b.dataset.aa === "non") e.preventDefault();
    try { localStorage.setItem(CLE, JSON.stringify(vues().filter(x => x !== b.dataset.k).concat(b.dataset.k).slice(-80))); } catch (x) {}
    const c = b.closest(".aa-c"); if (c && b.dataset.aa === "non" && c.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) c.animate([{ opacity: 1 }, { opacity: .35 }], { duration: 160, fill: "forwards" });
    setTimeout(() => { try { rendu(); } catch (x) {} }, b.dataset.aa === "sms" ? 800 : 170);
  }, true);

  const st = document.createElement("style");
  const P = 'html body #E .vue[data-p="acc"]';
  st.textContent = `
${P} .aa-l{display:flex;align-items:center;gap:12px;padding:12px 0;cursor:pointer;-webkit-tap-highlight-color:transparent}
${P} .aa-l + .aa-l{border-top:1px solid var(--n9-trait)}
${P} .aa-liste .aa-l:first-child{padding-top:2px}${P} .aa-liste .aa-l:last-child{padding-bottom:0}
${P} .aa-l:active{opacity:.6}
${P} .aa-av{width:38px;height:38px;border-radius:50%;background:var(--n9-ciel);color:var(--n9-nuit);display:grid;place-items:center;font:500 14px Jost,sans-serif;flex:none}
${P} .aa-tx{flex:1;min-width:0}
${P} .aa-tx b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--n9-nuit)}
${P} .aa-tx small{display:block;font:400 13.5px/1.3 Jost,sans-serif;color:var(--n9-gris);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .aa-chev{color:var(--n9-gris);opacity:.6;flex:none}
${P} .aa-a{background:var(--n9-bleu);color:#fff;border-radius:24px;padding:20px 18px 18px;text-align:center;box-shadow:0 14px 34px -22px var(--n9-bleu)}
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
#E .fc .aa-auto{display:flex;align-items:center;gap:14px;margin:12px 16px 0;padding:14px 16px;border-radius:18px;background:#fff;text-align:left}
#E .fc .aa-auto>div{flex:1;min-width:0}
#E .fc .aa-auto b{display:block;font:500 16px/1.25 Jost,sans-serif;color:var(--v-fonce,#1F2B40)}
#E .fc .aa-auto small{display:block;font:400 13px/1.35 Jost,sans-serif;color:var(--v-doux,#6E7A8E);margin-top:3px}
#E .fc .aa-auto .sw{flex:none;margin-left:0;pointer-events:auto;cursor:pointer}`;
  document.head.appendChild(st);
})();
