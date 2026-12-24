/* ===== 24/12 (Marie : « si on est jeudi et que vendredi je bosse pas, ne me mets pas la journée de samedi, trouve un truc pour quand je bosse pas ») =====
   Accueil du soir : demain est un jour de repos → plus JAMAIS la journée d'après à sa place. La carte « Demain » montre le soleil qui se repose, « Pas de cliente demain ».
   Deux dessins (Marie : « Les deux ») : UN jour = la grasse matinée (couette et masque de nuit) ; plusieurs jours, week-end, vacances = les lunettes de soleil.
   · repos = aucune cliente demain ET (jour fermé dans ses horaires, ou journée fermée / bloquée : férié, vacances, jour off). Une cliente ce jour-là = la carte « Demain » normale (demain-soleil.js).
   · un jour ouvert mais encore vide n'est pas un repos : rien ne change.
   · plusieurs jours de suite : « C'est le week-end », « 3 jours de repos », « En vacances », avec le jour où elle reprend.
   · toucher la carte : le soleil ouvre l'œil et dit quand elle reprend (jour, heure de la 1re cliente), puis se rendort tout seul (3,5 s, comme les autres soleils).
   Le mouvement joue UNE fois à l'arrivée, puis seulement sous le doigt ; « Réduire les animations » : aucun déplacement. Couleurs de l'appli (--n9-…).
   Appelé par accueil-parties.js (window.__demainRepos) ; sans ce fichier, la carte d'avant revient. */
(function () {
  const NB = "\u00a0", JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const doux = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const h = d => `${d.getHours()}${NB}h` + (d.getMinutes() ? NB + String(d.getMinutes()).padStart(2, "0") : "");
  const HOR = () => (S.site && S.site.donnees && S.site.donnees.horaires) || ((typeof brouillon === "function" && brouillon()) || {}).horaires || [];
  const mn = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5);

  /* repos ce jour-là ? null, ou la raison (« Férié », « Vacances », « Formation »… ; "" = jour fermé dans ses horaires) */
  function repos(d, T, A) {
    if (A.duJour(T, d).length) return null;
    const H = HOR(), i = (d.getDay() + 6) % 7, o = H[i]; let hj = o && o.d && o.f ? o : null;
    if (!hj && window.__horDispo) try { const x = __horDispo(d, H); if (x && x.d && x.f) hj = x; } catch (e) {}   /* un jour de repos qu'elle a ouvert exprès */
    const j = +A.minuit(d), a = j + (hj ? mn(hj.d) : 540) * 6e4, b = j + (hj ? mn(hj.f) : 1080) * 6e4;
    const bloc = T.find(r => !r.cliente_id && r.statut !== "annule" && !/^🔒 Complet/.test(r.titre || "") && +new Date(r.debut) <= a && +new Date(r.fin) >= b);
    if (bloc) return (String(bloc.titre || "").match(/^Fermé · (.+)$/) || [])[1] || "";
    return H.length && !hj ? "" : null;
  }

  const F = {};
  /* un jour : sous la couette, masque de nuit */
  F.dodo = () => `<svg class="dr-svg" viewBox="0 0 320 150" aria-hidden="true"><defs><radialGradient id="drA" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset="1" class="dr-ombre"/></radialGradient></defs>
    <circle class="dr-halo" cx="160" cy="88" r="104"/><circle class="dr-halo" cx="160" cy="88" r="82"/>
    <rect class="dr-oreiller" x="58" y="50" width="204" height="120" rx="42"/>
    <g class="dr-tete"><circle cx="160" cy="80" r="60" fill="url(#drA)"/>
      <g class="dr-yeux"><g><ellipse cx="138" cy="80" rx="6.5" ry="8.5"/><path d="M130 73l-6-4M133.5 69.500l-3.5-6M139 68l0-6.5"/></g><g><ellipse cx="182" cy="80" rx="6.5" ry="8.5"/><path d="M190 73l6-4M186.5 69.500l3.5-6M181 68l0-6.5"/></g><circle cx="140.5" cy="76.5" r="2.3" fill="#fff"/><circle cx="184.5" cy="76.5" r="2.3" fill="#fff"/></g>
      <path class="dr-bouche" d="M152 98q8 7 16 0"/><ellipse class="dr-joue" cx="122" cy="95" rx="9" ry="5.5"/><ellipse class="dr-joue" cx="198" cy="95" rx="9" ry="5.5"/>
      <g class="dr-objet"><path class="dr-lien" d="M101 72q9 5 17 5M219 72q-9 5-17 5"/><path class="dr-masque" d="M160 66c12-6 42-8 47 6 4 13-4 29-21 30-14 1-17-10-26-10s-12 11-26 10c-17-1-25-17-21-30 5-14 35-12 47-6Z"/>
        <path class="dr-cils" d="M125 82q11 9 22 0M127.5 85.500l-3.5 4M136 87.500v5M144.5 85.500l3.5 4M173 82q11 9 22 0M175.5 85.500l-3.5 4M184 87.500v5M192.5 85.500l3.5 4"/></g></g>
    <path class="dr-couette" d="M-6 152C50 128 104 122 160 122s110 6 166 30v24H-6Z"/><path class="dr-pli" d="M70 135q-6 14-4 34M160 128v40M250 135q6 14 4 34"/>
    <path class="dr-rabat" d="M-6 138C50 113 104 107 160 107s110 6 166 31v20C270 133 216 127 160 127S50 133-6 158Z"/></svg>`;
  /* plusieurs jours, week-end, vacances : lunettes de soleil */
  F.lunettes = () => `<svg class="dr-svg" viewBox="0 0 320 190" aria-hidden="true"><defs><radialGradient id="drB" cx=".36" cy=".26" r=".88"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset="1" class="dr-ombre"/></radialGradient><clipPath id="drV"><path d="M178 92h50c3 24-6 40-25 40s-28-16-25-40ZM242 92h50c3 24-6 40-25 40s-28-16-25-40Z"/></clipPath></defs>
    <circle class="dr-halo" cx="235" cy="116" r="134"/><circle class="dr-halo" cx="235" cy="116" r="108"/>
    <g class="dr-tete"><circle cx="235" cy="116" r="82" fill="url(#drB)"/>
      <g class="dr-yeux"><ellipse cx="203" cy="104" rx="8.5" ry="11"/><ellipse cx="267" cy="104" rx="8.5" ry="11"/><path d="M193 95l-7-5M198 90.500l-4-7M205 89v-7.500M277 95l7-5M272 90.500l4-7M265 89v-7.5"/><circle cx="206" cy="99" r="3" fill="#fff"/><circle cx="270" cy="99" r="3" fill="#fff"/></g>
      <path class="dr-bouche" d="M216 150q21 18 40-3"/><ellipse class="dr-joue" cx="183" cy="146" rx="11" ry="6.5"/><ellipse class="dr-joue" cx="287" cy="146" rx="11" ry="6.5"/>
      <g class="dr-objet"><path class="dr-masque" d="M153 92l25-5h50q7-3 14 0h50l25 5-1 5-23 1c-1 21-10 34-27 34-18 0-27-14-27-33q-5-4-10 0c0 19-9 33-27 33-17 0-26-13-27-34l-23-1Z"/><g clip-path="url(#drV)"><path class="dr-reflet" d="M186 136l22-48h9l-22 48ZM250 136l22-48h9l-22 48Z"/></g></g></g></svg>`;

  /* la carte (html), ou "" si demain n'est pas un repos */
  window.__demainRepos = (now, sec) => {
    const A = window.__apAide, T = A.tous(), m = A.minuit(now), d1 = plusJours(m, 1), pq = repos(d1, T, A); if (pq === null) return "";
    let n = 1, vac = /^vacances/i.test(pq); while (n < 90) { const q = repos(plusJours(m, n + 1), T, A); if (q === null) break; vac = vac || /^vacances/i.test(q); n++; }
    const rep = n < 90 ? plusJours(m, n + 1) : null, L = rep ? A.duJour(T, rep) : [], loin = n > 5;
    const jr = rep ? loin ? `le ${rep.getDate() === 1 ? "1er" : rep.getDate()}${NB}${MOIS[rep.getMonth()]}` : JL[rep.getDay()] : "";
    const forma = /^formation/i.test(pq), V = n > 1 || forma ? "lunettes" : "dodo";   /* Marie : « Les deux » ; en formation, il ne dort pas */
    const gros = forma ? "En formation" : vac && n > 1 || n > 4 ? "En vacances" : n === 2 && d1.getDay() === 6 ? "Week-end" : n > 1 ? `${n}${NB}jours de repos` : "Grasse matinée";
    const sous = n > 1 ? rep ? `Pas de cliente avant ${jr}` : "Pas de cliente" : /^férié/i.test(pq) ? "C’est férié, pas de cliente" : "Pas de cliente demain";
    const r1 = !rep ? "Profite bien" : V === "lunettes" ? `Retour ${jr}` : `Tu reprends ${jr}`, r2 = !rep ? "Rien de prévu pour l’instant" : L.length ? `Première cliente à ${h(new Date(L[0].debut))}` : "Personne pour l’instant";
    const li = t => V === "lunettes" ? esc(t).replace(/^(En|Retour le|Retour|Profite|\d+\u00a0jours) /, "$1<br>") : esc(t);   /* lunettes : la coupure est choisie, jamais « Week- / end » */
    return sec("Demain", `${JL[d1.getDay()]} ${d1.getDate()}`) + `<div class="ap-carte ap-tap ap-repos dr-${V}${DEP.fait || doux() ? "" : " dr-eveil dr-avant"}" data-ap-repos role="button" tabindex="0" aria-label="Demain : ${esc(gros)}. ${esc(sous)}. ${esc(r1)}, ${esc(r2)}.">
      <div class="dr-tx"><div class="dr-t1"><b>${li(gros)}</b><p>${esc(sous)}</p></div><div class="dr-t2"><b>${li(r1)}</b><p>${esc(r2)}</p></div></div>${F[V]()}</div>`;
  };

  /* ---------- le mouvement ---------- */
  const DEP = { fait: false }; let retour = 0;
  function arrive(k) {
    if (k.__dr) return; k.__dr = 1; if (!k.classList.contains("dr-avant")) return;
    const seVoit = () => { const q = k.getBoundingClientRect(), e = q.width && document.elementFromPoint(q.left + q.width / 2, Math.min(innerHeight - 90, q.top + 40)); return !!(e && e.closest && e.closest(".ap-repos") === k); };
    const i = setInterval(() => { if (!k.isConnected || DEP.fait) { clearInterval(i); return; } if (!seVoit()) return; clearInterval(i); DEP.fait = true; setTimeout(() => k.classList.remove("dr-eveil", "dr-avant"), 650); }, 200);
  }
  const touche = k => { DEP.fait = true; clearTimeout(retour); k.classList.remove("dr-avant"); const vu = k.classList.toggle("dr-eveil", !k.classList.contains("dr-dit")); k.classList.toggle("dr-dit", vu);
    if (vu) retour = setTimeout(() => k.classList.remove("dr-eveil", "dr-dit"), 3500); };
  const EL = document.getElementById("E"), cherche = () => { const k = EL.querySelector('.vue[data-p="acc"] .ap-repos'); if (k) arrive(k); };
  if (EL) new MutationObserver(cherche).observe(EL, { childList: true, subtree: true });
  document.addEventListener("click", e => { const k = e.target.closest && e.target.closest("#E .ap-repos"); if (!k) return; e.stopPropagation(); touche(k); }, true);
  document.addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const k = e.target.closest && e.target.closest("#E .ap-repos"); if (k) { e.preventDefault(); touche(k); } }, true);

  const A = 'html body #E .vue[data-p="acc"] .ap-repos', st = document.createElement("style"); st.id = "demain-repos-css";
  st.textContent = `
${A}{position:relative;overflow:hidden;padding:0;background:var(--n9-ciel);background:linear-gradient(180deg,var(--n9-ciel),color-mix(in srgb,var(--n9-ciel) 55%,#fff));color:var(--n9-nuit);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
${A} .dr-svg{display:block;width:100%;overflow:visible;pointer-events:none}
${A} .dr-tx{position:relative;display:grid;grid-template-columns:minmax(0,1fr);z-index:1}${A} .dr-tx>div{grid-area:1/1;transition:opacity .22s ease-out}
${A} .dr-tx b{display:block;font:700 27px/1.12 LoginailTitre,Jost,sans-serif;letter-spacing:-.03em;color:var(--n9-nuit);white-space:nowrap}
${A} .dr-tx p{text-wrap:balance;margin:6px 0 0;font:400 15px/1.3 Jost,sans-serif;color:var(--n9-nuit);opacity:.88}
${A} .dr-t2{opacity:0}${A}.dr-dit .dr-t2{opacity:1}${A}.dr-dit .dr-t1{opacity:0}
${A} .dr-halo{fill:#fff;opacity:.28}${A} .dr-ombre{stop-color:color-mix(in srgb,var(--n9-ciel) 70%,#fff)}
${A} .dr-tete,${A} .dr-objet{transition:transform .55s cubic-bezier(.2,.9,.3,1)}
${A} .dr-yeux{fill:var(--n9-nuit)}${A} .dr-yeux path{fill:none;stroke:var(--n9-nuit);stroke-width:2.6;stroke-linecap:round}
${A} .dr-bouche{fill:none;stroke:var(--n9-nuit);stroke-width:3.2;stroke-linecap:round}${A} .dr-joue{fill:var(--n9-ciel)}
${A} .dr-masque{fill:var(--n9-nuit)}${A} .dr-lien{fill:none;stroke:var(--n9-nuit);stroke-width:5}
${A} .dr-cils{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}${A} .dr-reflet{fill:#fff;opacity:.3}
/* endormi ou derrière ses lunettes : les cils ne dépassent pas */
${A} .dr-yeux{opacity:0;transition:opacity .15s ease-out .3s}${A}.dr-eveil .dr-yeux{opacity:1;transition-delay:0s}
/* un jour */
${A}.dr-dodo .dr-tx{text-align:center;padding:22px 18px 4px}
${A} .dr-oreiller{fill:#fff;opacity:.8}
${A} .dr-couette{fill:color-mix(in srgb,var(--n9-ciel) 80%,var(--n9-bleu))}${A} .dr-pli{fill:none;stroke:#fff;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:5 7;opacity:.75}${A} .dr-rabat{fill:#fff;filter:drop-shadow(0 3px 5px rgba(28,43,75,.12))}
${A}.dr-dodo .dr-tete{transform:translateY(4px)}${A}.dr-dodo.dr-eveil .dr-tete{transform:translateY(-6px)}
${A}.dr-dodo.dr-eveil .dr-objet{transform:translateY(-45px)}
/* plusieurs jours */

${A}.dr-lunettes .dr-tx{position:absolute;left:18px;top:0;bottom:0;width:41%;align-items:center}
${A}.dr-lunettes .dr-tx b{font-size:26px;line-height:1.06}
${A}.dr-lunettes.dr-eveil .dr-objet{transform:translateY(27px)}${A}.dr-lunettes.dr-avant .dr-objet{transform:translateY(-150px)}
@media (max-width:359px){${A} .dr-tx b{font-size:23px}${A}.dr-lunettes .dr-tx b{font-size:21px}${A} .dr-tx p{font-size:14px}}
@media (prefers-reduced-motion:reduce){${A} .dr-tete,${A} .dr-objet{transition:none}}
`;
  document.head.appendChild(st);
})();
