/* ===== 07/12 · IDÉE « Fermer et prévenir » (MAQUETTE, Marie : « montre ton idée ») =====
   Après « Fermer ces jours », une fenêtre « Prévenir tes clientes ? » :
     1) un message en haut de son site (« Le salon est fermé du 14 au 20 décembre. Réservez dès le 21 décembre. »), enlevé tout seul après ;
     2) une image pour sa story Instagram (photo de son site + « Fermé du 14 au 20 décembre ») : Enregistrer l'image / Copier le texte.
   Les clientes des salons sont vouvoyées (D67). MAQUETTE : rien n'est encore écrit sur le site, l'image n'est pas encore fabriquée. */
(function () {
  const E = document.getElementById("E"); if (!E) return;
  const MO = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const j = d => `${d.getDate() === 1 ? "1er" : d.getDate()} ${MO[d.getMonth()]}`;
  /* « du 14 au 20 décembre », « le 15 décembre », « les 9 et 11 décembre » */
  const quand = L => { if (L.length === 1) return "le " + j(L[0]);
    const suite = L.every((d, i) => !i || (d - L[i - 1]) <= 864e5 * 2.5), a = L[0], b = L[L.length - 1];
    if (suite) return a.getMonth() === b.getMonth() ? `du ${a.getDate() === 1 ? "1er" : a.getDate()} au ${j(b)}` : `du ${j(a)} au ${j(b)}`;
    if (L.length <= 4 && L.every(d => d.getMonth() === a.getMonth())) return "les " + L.slice(0, -1).map(d => d.getDate() === 1 ? "1er" : d.getDate()).join(", ") + " et " + j(b);
    return `du ${j(a)} au ${j(b)}`; };
  let P = null;
  const feuille = () => { const L = P.L, b = L[L.length - 1], q = quand(L), dem = P.moment === "ma" ? "le matin" : P.moment === "ap" ? "l’après-midi" : "";
    const apres = new Date(b); apres.setDate(apres.getDate() + 1);
    /* le prochain jour où elle travaille (pas un dimanche fermé) */
    const H = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || [];
    for (let k = 0; k < 7 && H[(apres.getDay() + 6) % 7] === null; k++) apres.setDate(apres.getDate() + 1);
    const site = `Le salon est fermé ${q}${dem ? ", " + dem : ""}.` + (dem ? "" : ` Réservez dès le ${j(apres)}.`);
    const story = { t: dem ? `Fermé ${dem}` : "Fermé", d: q.replace(/^./, c => c.toUpperCase()), r: dem ? "Réservez sur mon site" : `Réservez dès le ${j(apres)}` };
    const img = P.img ? esc(`background-image:${P.img}`) : "";
    ouvre(`<h3 class="fp-t">Prévenir tes clientes ?</h3><div class="sous fp-s">Ton salon est fermé ${esc(q)}${dem ? ", " + dem : ""}. Dis-le à tes clientes, c’est gratuit.</div>
      <div class="fp-bloc"><div class="fp-l"><div><b>Un message sur mon site</b><small>Il s’enlève tout seul après</small></div><button type="button" class="sw${P.site ? " on" : ""}" role="switch" aria-checked="${P.site}" data-fp="site" aria-label="Un message sur mon site"></button></div>
        <div class="fp-site${P.site ? "" : " off"}" style="${img}"><div class="fp-band">${esc(site)}</div><div class="fp-nom">${esc(P.nom)}</div></div></div>
      <div class="fp-bloc"><div class="fp-l"><div><b>Une image pour ma story</b><small>Instagram, WhatsApp, Facebook</small></div><button type="button" class="sw${P.story ? " on" : ""}" role="switch" aria-checked="${P.story}" data-fp="story" aria-label="Une image pour ma story"></button></div>
        ${P.story ? `<div class="fp-story-z"><div class="fp-story" style="${img}"><div class="fp-voile"></div><div class="fp-st"><small>${esc(P.nom)}</small><b>${esc(story.t)}</b><span>${esc(story.d)}</span><i>${esc(story.r)}</i><em>${esc(P.adr)}</em></div></div>
        <div class="fp-btns"><button type="button" class="btn clair" data-fp="enr">Dans mes photos</button><button type="button" class="btn clair" data-fp="copie">Copier le texte</button></div></div>` : ""}</div>
      <button class="btn fp-ok" data-fp="ok">${P.site || P.story ? "C’est bon" : "Ne prévenir personne"}</button>`);
  };
  document.addEventListener("loginail-ferme", e => {
    /* 07/12 soir : on ferme depuis le Planning, Mon site n'est pas à l'écran : on lit sa photo et son nom dans l'écran Mon site (sans l'afficher) */
    let src = document.querySelector(".v-apercu");
    if (!src) { try { const t = document.createElement("div"); t.innerHTML = VUES.si(); src = t.querySelector(".v-apercu"); } catch (x) {} }
    const ap = src && src.querySelector(".v-img"), m = ap && /url\([^)]*\)/.exec(ap.getAttribute("style") || ""), bg = m ? m[0] : "";
    const nom = (src && src.querySelector(".v-nomsite") || {}).textContent || "Mon salon", adr = ((src && src.querySelector(".v-bas") || {}).textContent || "").trim();
    P = { L: e.detail.jours, moment: e.detail.moment, img: bg && bg !== "none" ? bg : "", nom: nom.trim(), adr: S.site && S.site.slug ? "loginail.fr/" + S.site.slug : (adr.match(/loginail\.fr\/[a-z0-9-]+/) || [""])[0], site: true, story: true };
    setTimeout(() => { if (!P) return; const z = E.querySelector(".toast"); if (z) z.classList.remove("on"); feuille(); }, 450);   /* le petit « 6 jours fermés ✓ » s'efface : la fenêtre le redit */
  });
  document.addEventListener("click", e => { const a = e.target.closest && e.target.closest("[data-fp]"); if (!a || !P) return; e.stopPropagation(); const k = a.dataset.fp;
    if (k === "site" || k === "story") { P[k] = !P[k]; feuille(); }
    else if (k === "enr") dit("Maquette : l’image ira dans tes photos");
    else if (k === "copie") dit("Maquette : le texte sera copié");
    else if (k === "ok") { const s = P.site, st = P.story; P = null; ferme(); dit(s ? "Le message est sur ton site ✓" : st ? "C’est noté ✓" : "D’accord"); }
  }, true);
  const st = document.createElement("style");
  st.textContent = `
html body #E .feuille .fc>h3.fp-t{font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.04em!important;text-transform:uppercase!important;text-align:center!important;margin:6px 40px 0!important;padding:0!important;color:var(--n9-nuit,#1C2B4B)!important}
#E .feuille h3.fp-t{text-align:center;font:500 17px/1.25 Jost,sans-serif!important;letter-spacing:.04em;text-transform:uppercase;color:var(--n9-nuit,#1C2B4B);margin:4px 30px 0}
#E .feuille .fp-s{text-align:center;font:400 13.5px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin:6px 8px 16px}
#E .feuille .fp-bloc{background:#fff;border-radius:18px;padding:12px 14px 14px;margin:0 0 12px}
#E .feuille .fp-l{display:flex;align-items:center;justify-content:space-between;gap:12px}
#E .feuille .fp-l b{display:block;font:500 15px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .feuille .fp-l small{display:block;font:400 12.5px/1.3 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);margin-top:2px}
#E .feuille .fp-l .sw{flex:none}
#E .feuille .fp-site{position:relative;margin-top:12px;height:120px;border-radius:12px;overflow:hidden;background:#d9cfd3 center/cover;transition:opacity .2s ease-out}
#E .feuille .fp-site.off{opacity:.35}
#E .feuille .fp-band{position:absolute;left:0;right:0;top:0;background:var(--n9-nuit,#1C2B4B);color:#fff;font:400 12.5px/1.35 Jost,sans-serif;text-align:center;padding:8px 12px;text-wrap:balance}
#E .feuille .fp-nom{position:absolute;left:12px;bottom:10px;color:#fff;font:700 17px/1.1 "General Sans",Jost,sans-serif;text-shadow:0 1px 8px rgba(0,0,0,.4)}
#E .feuille .fp-story-z{margin-top:12px;display:flex;flex-direction:column;align-items:center;gap:10px}
#E .feuille .fp-story{position:relative;width:168px;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#d9cfd3 center/cover;box-shadow:0 6px 20px rgba(28,43,75,.18)}
#E .feuille .fp-voile{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55))}
#E .feuille .fp-st{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#fff;padding:12px;gap:4px;text-shadow:0 1px 8px rgba(0,0,0,.35)}
#E .feuille .fp-st small{font:500 10px/1.2 Jost,sans-serif;letter-spacing:.12em;text-transform:uppercase;opacity:.9}
#E .feuille .fp-st b{font:700 26px/1 "General Sans",Jost,sans-serif;margin:6px 0 2px}
#E .feuille .fp-st span{font:400 13px/1.25 Jost,sans-serif}
#E .feuille .fp-st i{font:500 11px/1.2 Jost,sans-serif;font-style:normal;margin-top:10px;background:rgba(255,255,255,.92);color:var(--n9-nuit,#1C2B4B);border-radius:12px;padding:6px 10px;text-shadow:none;white-space:nowrap}
#E .feuille .fp-st em{font:400 9.5px/1.2 Jost,sans-serif;font-style:normal;opacity:.9;position:absolute;bottom:10px;left:0;right:0}
#E .feuille .fp-btns{display:flex;gap:8px;width:100%}
#E .feuille .fp-btns .btn{flex:1;margin:0!important;height:44px;min-height:0;font-size:14px;padding:0 8px}
#E .feuille .fp-ok{width:100%;margin-top:4px}
@media (prefers-reduced-motion:reduce){#E .feuille .fp-site{transition:none}}`;
  document.head.appendChild(st);
})();
