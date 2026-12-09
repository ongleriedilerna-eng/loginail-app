/* ===== 27/11 (Marie, version A de maquettes/reprendre-rdv-2711) : « Le suivant » sur la fiche cliente =====
   Sous « Prendre un rendez-vous », quand elle a déjà un rendez-vous prévu : un bouton qui montre DÉJÀ le rendez-vous d'après
   (« Le suivant : mar. 12 janv., 9 h 30 »), calculé sur SON rythme (2, 3, 4 semaines… d'après ses visites ; 3 semaines si on ne sait pas encore),
   à la même heure, seulement si c'est libre (horaires du site, pause, congés, jours fériés, autres rendez-vous).
   09/12 (Marie : « quand on clique dessus […] je préférais qu'on puisse voir que ça s'ouvre et qu'on voit en fait les carrés ») :
   un toucher ouvre la fenêtre « Nouveau rendez-vous » (nouveau-rdv.js, la même que « Prendre un rendez-vous »), DÉJÀ REMPLIE :
   elle, sa prestation et ses petits plus (ceux de son dernier rendez-vous prévu), la semaine du suivant, le jour et l'heure choisis
   dans les carrés ; elle peut tout changer (autre jour, autre semaine, autre heure), puis « Noter le rendez-vous ».
   Avant : un rideau sous le bouton (2 / 3 / 4 / 5 semaines + 3 heures « Noter »), qu'on ne voyait pas s'ouvrir en bas de l'écran.
   Pour tous les salons, les 3 styles. Rien à changer sur le serveur. Branché dans fiche.js par window.__suivantFiche(c, RDV). */
(function () {
  const st = document.createElement("style");
  st.textContent = `
.sv-b{width:100%;margin-top:8px;border:0;border-radius:22px;background:var(--v-rose,#F5E6E4);color:var(--v-fonce,#1E1C1B);font:inherit;text-align:left;padding:11px 14px;display:flex;align-items:center;gap:12px;cursor:pointer;transition:transform .12s}
.sv-b:active{transform:scale(.97)}
.sv-ic{flex:none;width:38px;height:38px;border-radius:50%;background:#fff;color:var(--v-acc,#B5475E);display:grid;place-items:center}
.sv-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.sv-b>span:nth-child(2){flex:1;min-width:0}
.sv-b b{display:block;font-size:15px;font-weight:500;line-height:1.25}
.sv-b small{display:block;font-size:12.5px;color:var(--v-acc,#B5475E);margin-top:2px;line-height:1.3}
.sv-fl{flex:none;font-size:18px;color:var(--v-doux,#8A847E)}
@media (prefers-reduced-motion:reduce){.sv-b{transition:none}}`;
  document.head.appendChild(st);

  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5V8h-3.5"/></svg>';
  const J3 = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."], M3 = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const p2 = n => String(n).padStart(2, "0"), hh = d => d.getHours() + " h" + (d.getMinutes() ? " " + p2(d.getMinutes()) : "");
  const court = d => `${J3[d.getDay()]} ${d.getDate() === 1 ? "1er" : d.getDate()} ${M3[d.getMonth()]}`;
  const jourPlus = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const memeJ = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const maj = t => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;

  /* ses horaires (ceux de son site, comme suite.js) : null = fermé ce jour-là ; [début, fin, début pause, fin pause] en minutes */
  const brou = () => { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (e) { return {}; } };
  const ouvert = d => { const h = (brou().horaires || [])[(d.getDay() + 6) % 7], m = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
    return h === null ? null : h && h.d && h.f ? [m(h.d), m(h.f)].concat(h.pd && h.pf ? [m(h.pd), m(h.pf)] : []) : [9 * 60, 18 * 60]; };
  const tousRdv = () => { const m = new Map(); (S.tous || []).concat(S.rdv || []).forEach(r => m.set(r.id, r)); return [...m.values()].filter(r => r.statut !== "annule"); };
  const libre = (deb, fin) => !tousRdv().some(r => new Date(r.debut) < fin && new Date(r.fin) > deb);

  /* son rythme en semaines : l'écart du milieu entre ses 4 derniers rendez-vous (venue ou prévue), 3 si on ne sait pas encore */
  function rythme(rdvs) { const l = (rdvs || []).filter(r => r.statut !== "annule" && r.statut !== "absente").map(r => new Date(r.debut)).sort((a, b) => a - b);
    const ec = l.slice(1).map((d, i) => Math.round((d - l[i]) / 864e5)).filter(j => j >= 5).slice(-4).sort((a, b) => a - b);
    if (!ec.length) return { sem: 3, sur: false };
    return { sem: Math.max(1, Math.min(8, Math.round(ec[Math.floor(ec.length / 2)] / 7))), sur: true }; }

  /* le 1er créneau libre : le même jour de la semaine à la même heure d'abord, puis d'autres heures ce jour-là, puis les jours d'après */
  function creneau(base, sem) { const d0 = new Date(base.debut), dur = new Date(base.fin) - d0, mn = d0.getHours() * 60 + d0.getMinutes();
    for (let j = 0; j < 7; j++) { const jour = jourPlus(d0, sem * 7 + j), o = ouvert(jour); if (!o) continue;
      if (window.jourFerie && window.jourFerie(jour)) continue;
      for (const m of [mn, mn - 30, mn + 30, mn - 60, mn + 60, mn - 120, mn + 120, o[0]]) { const f = m + dur / 60000;
        if (m < o[0] || f > o[1]) continue; if (o[2] != null && m < o[3] && f > o[2]) continue;   /* pas sur sa pause */
        const deb = new Date(jour); deb.setHours(0, m, 0, 0);
        if (libre(deb, new Date(+deb + dur))) return deb; } }
    return null; }

  /* ce que la fenêtre « Nouveau rendez-vous » reçoit quand on touche le bouton */
  let PROP = null;
  function bloc(c, rdvs) {
    const now = new Date().toISOString(), proch = (rdvs || []).filter(r => r.statut === "prevu" && r.fin >= now).sort((a, b) => a.debut.localeCompare(b.debut));
    if (!proch.length) { PROP = null; return ""; }
    const BASE = proch[proch.length - 1], RY = rythme(rdvs);   /* on compte depuis son DERNIER rendez-vous prévu */
    const sem = RY.sem, d0 = new Date(BASE.debut), c1 = creneau(BASE, sem);
    const ideal = jourPlus(d0, sem * 7), pareil = c1 && memeJ(c1, ideal) && c1.getHours() === d0.getHours() && c1.getMinutes() === d0.getMinutes();
    /* pourquoi pas le même jour à la même heure : on dit la vraie raison (férié, fermé, pause, horaires, déjà pris) */
    const raison = pareil ? "" : (() => { const f = window.jourFerie && window.jourFerie(ideal), o = ouvert(ideal), mn = d0.getHours() * 60 + d0.getMinutes(), fm = mn + (new Date(BASE.fin) - d0) / 60000;
      if (f) return `le ${ideal.getDate() === 1 ? "1er" : ideal.getDate()} ${M3[ideal.getMonth()]}, c’est ${f}`; if (!o) return `tu es fermée le ${JL[ideal.getDay()]}`;
      if (o[2] != null && mn < o[3] && fm > o[2]) return `${hh(d0)} tombe sur ta pause`; if (mn < o[0] || fm > o[1]) return `${hh(d0)} est hors de tes horaires`;
      return c1 && memeJ(c1, ideal) ? `${hh(d0)} est déjà pris` : `le ${JL[ideal.getDay()]} ${ideal.getDate()} est complet`; })();
    const quand = `Dans ${sem} semaine${sem > 1 ? "s" : ""}${RY.sur ? ", son rythme" : ""}`;
    const note = `Le suivant : ${quand.charAt(0).toLowerCase() + quand.slice(1)}` + (c1 ? (pareil ? ", même jour, même heure." : `. ${maj(raison)} : voici le plus proche.`) : `. ${maj(raison)} : choisis un autre jour.`);
    PROP = { id: c.id, titre: BASE.titre || "", jour: c1 || ideal, heure: c1 ? c1.getHours() * 60 + c1.getMinutes() : null, note };
    const titre = c1 ? `Le suivant : ${court(c1)}, ${hh(c1)}` : `Le suivant dans ${sem} semaine${sem > 1 ? "s" : ""}`;
    const sous = c1 ? quand : `${quand}, ${raison}`;
    return `<div id="sv-bloc"><button class="sv-b" data-sv="ouvre" aria-haspopup="dialog"><span class="sv-ic">${IC}</span><span><b>${titre}</b><small>${sous}</small></span><span class="sv-fl">›</span></button></div>`; }
  window.__suivantFiche = (c, rdvs) => { try { return bloc(c, rdvs); } catch (e) { console.error(e); return ""; } };

  /* le toucher : la fenêtre « Nouveau rendez-vous » monte, déjà remplie, le jour et l'heure choisis dans les carrés */
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest('[data-sv="ouvre"]'); if (!a || !PROP || !window.ouvreNouveauRdv) return;
    const c = (S.clientes || []).find(x => x.id === PROP.id); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    window.ouvreNouveauRdv("plus", null, null, { cli: c, titre: PROP.titre, jourChoisi: PROP.jour, heure: PROP.heure, note: PROP.note }); }, true);
})();
