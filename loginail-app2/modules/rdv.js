/* ===== 13/11 (Marie) Les rendez-vous : plusieurs prestations, modifier (prestations, prix, note), remplacer un rendez-vous annulé,
   « Pas venue » visible dans l'agenda, le nom ouvre la fiche, rouvrir des jours fermés. =====
   Plusieurs prestations : la 1re dans prestation_id, toutes dans titre (« Pose gel + Nail art »), durée et prix additionnés.
   La note va dans la colonne « note » (fichier sql 14) ; si elle n'existe pas encore sur le serveur, le reste s'enregistre quand même. */
(function () {
  const st = document.createElement("style");
  st.textContent = `.pap .pr.abs{background:repeating-linear-gradient(135deg,#F1ECE6 0 6px,#E9E2DA 6px 12px)!important;opacity:.75}
.pap .pr .tagx{display:inline-block;margin-left:6px;border-radius:999px;background:var(--v-acc,#B5475E);color:#fff;padding:1px 7px;font-size:10px;font-weight:500;letter-spacing:.04em;vertical-align:1px}
.rv-tot{display:flex;justify-content:space-between;margin-top:10px;font-size:13px;color:var(--v-doux,#6B625C)}
.rv-note{margin-top:12px;border-radius:14px;background:#fff;padding:10px 13px;font-size:13.5px;line-height:1.45;text-align:left}.rv-note b{display:block;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--v-doux,#8A847E);font-weight:500;margin-bottom:3px}
#E .fc .rv-duo{display:flex;gap:8px;margin-top:12px}
#E .fc .rv-duo .btn{flex:1 1 0;width:auto;min-width:0;height:46px;margin:0;border-radius:999px;white-space:nowrap}
.fc .fiche-t h3[data-cli]{cursor:pointer;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.fc .fiche-t .rv-ct{margin:6px 0 0;text-align:left;color:var(--gris);font-size:13px;line-height:1.45;-webkit-user-select:text;user-select:text;overflow-wrap:anywhere}
.fc .fiche-t .ronds.rv-ca{display:grid;grid-template-columns:repeat(2,40px);gap:8px;flex:none}.fc .fiche-t .ronds.rv-ca button{width:40px;height:40px}
`;
  document.head.appendChild(st);
  const P = () => prestasDispo(MD && !document.querySelector(".fc .chips[data-multi]") ? MD.r : null),   /* 23/12 : les prix du jour de CE rendez-vous (tarifs-janvier.js) */
    /* 22/12 (Marie : « j'arrive même pas à trouver nail art ») : « Nail art ×3 » est relu comme « Nail art », 3 ongles. Avant, le nom entier était cherché :
       l'option n'était pas dans « Modifier », et « Enregistrer » l'effaçait du rendez-vous sans rien dire. */
    lisT = r => String(r.titre || (r.prestations && r.prestations.nom) || "").split(" + ").map(s => s.trim()).filter(Boolean).map(s => { if (P().some(p => p.nom === s)) return { nom: s, n: 1 }; const m = s.match(/^(.*?)\s*×\s*(\d+)$/); return m ? { nom: m[1], n: +m[2] || 1, brut: s } : { nom: s, n: 1 }; }),
    parTitre = r => { const t = lisT(r).map(x => x.nom); return P().map((p, i) => t.includes(p.nom) ? i : -1).filter(i => i >= 0); },
    nbTitre = r => { const N = {}; lisT(r).forEach(x => { const i = P().findIndex(p => p.nom === x.nom); if (i >= 0 && x.n > 1) N[i] = x.n; }); return N; },
    /* un nom qui n'est plus dans ses prestations (renommée depuis), à côté d'une prestation connue : il reste dans le rendez-vous, avec son − */
    inconnus = r => parTitre(r).length ? lisT(r).filter(x => !P().some(p => p.nom === x.nom)).map(x => x.brut || x.nom) : [];
  const somme = (l, N = {}) => { const LP = window.LOGI_PRESTA, n = i => N[i] || 1, d = i => (P()[i].duree || 60) * (n(i) > 1 && LP && LP.parOngle(P()[i]) ? Math.ceil(n(i) / 2) : 1);
    return { duree: l.reduce((s, i) => s + d(i), 0) || 60, prix: l.length && l.every(i => P()[i].prix == null) ? null : l.reduce((s, i) => s + (+P()[i].prix || 0) * n(i), 0), nom: l.map(i => P()[i].nom + (n(i) > 1 ? " ×" + n(i) : "")).join(" + ") }; };

  /* 1 · nouveau rendez-vous : on peut toucher plusieurs prestations */
  let SEL = [];
  const majTot = () => { const z = document.querySelector(".fc .rv-tot"); if (!z) return; const t = somme(SEL); z.innerHTML = SEL.length ? `<span>${SEL.length > 1 ? SEL.length + " prestations · " : ""}${duree(t.duree)}</span><b>${euros(t.prix)}</b>` : ""; };
  new MutationObserver(() => { const c = document.querySelector(".fc .chips"); if (!c || c.dataset.multi || !c.querySelector("[data-np]")) return;   /* 22/11 : seulement les prestations, pas les pastilles de durée */ c.dataset.multi = "1"; SEL = []; c.insertAdjacentHTML("afterend", '<div class="rv-tot"></div>');
    const lab = c.previousElementSibling; if (lab && lab.classList.contains("lab2")) lab.innerHTML = 'Prestations <small style="text-transform:none;letter-spacing:0;opacity:.6">' + (c.classList.contains("n-glisse") ? "une ou plusieurs · glisse pour voir les autres" : "touches-en une ou plusieurs") + '</small>'; }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".fc .chips[data-multi] [data-np]"); if (!b) return; e.stopPropagation(); const i = +b.dataset.np, k = SEL.indexOf(i);
    if (k >= 0) SEL.splice(k, 1); else SEL.push(i); b.classList.toggle("on", k < 0);
    const t = somme(SEL); N.presta = SEL.length ? { id: P()[SEL[0]].id, nom: t.nom, duree: t.duree, prix: t.prix } : null; majTot(); if (typeof nFin === "function") nFin(); }, true);

  /* 2 · le rendez-vous : Modifier, la note, le nom qui ouvre la fiche, remplacer s'il est annulé */
  new MutationObserver(() => { const z = document.querySelector(".fc .fiche-t"); if (!z || z.dataset.rvx) return; z.dataset.rvx = "1";
    const id = (document.querySelector('.fc [data-a="statut"]') || document.querySelector('.fc [data-a="decaler"]') || document.querySelector('.fc [data-a="rdv-suppr"]') || {}).dataset?.id; const r = id && (S.rdv.find(x => x.id === id) || (S.cloche || []).find(x => x.id === id)); if (!r) return;
    const h = z.querySelector("h3"); if (h && r.cliente_id) { h.dataset.cli = r.cliente_id;   /* 25/11 (Marie) : plus de « Voir sa fiche › », toucher le nom suffit */
      const so = h.nextElementSibling;
      /* 25/11 (Marie) : ses contacts sous son nom, comme sur sa fiche (numéro, @Insta) + les ronds Appeler / Message / Instagram.
         On lit la fiche complète (S.clientes) : le rendez-vous ne porte que le téléphone, et parfois rien (réservé en ligne). */
      const c = S.clientes.find(y => y.id === r.cliente_id) || r.clientes || {}, t = String(c.telephone || "").replace(/[^\d+]/g, ""), ig = String(c.prenom || "")[0] === "@" && !c.nom ? "" : (c.instagram || "");
      const lig = [c.telephone ? esc(c.telephone) : "", ig ? "@" + esc(ig) : "", !c.telephone && !c.instagram && c.email ? esc(c.email) : ""].filter(Boolean);
      (so || h).insertAdjacentHTML("afterend", `<div class="rv-ct">${lig.length ? lig.join("<br>") : "Pas de numéro"}</div>`);
      const rd = z.querySelector(".ronds"), IG = '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="#1E1C1B" stroke="none"/></svg>';
      let b = (t ? `<button data-href="tel:${esc(t)}" aria-label="Appeler">${I.tel}</button><button data-href="sms:${esc(t)}" aria-label="Message">${I.msg}</button>` : "")
        + (c.instagram ? `<button data-href="https://www.instagram.com/${encodeURIComponent(c.instagram)}/" data-neuf aria-label="Son Instagram">${IG}</button>` : "")
        + (!t && c.email ? `<button data-href="mailto:${esc(c.email)}" aria-label="Lui écrire un e-mail">${I.msg}</button>` : "");
      if (b) { if (rd) rd.innerHTML = b; else z.insertAdjacentHTML("beforeend", `<div class="ronds">${b}</div>`); const rr = z.querySelector(".ronds"); rr.classList.toggle("rv-ca", rr.children.length > 2); } }
    let x = ""; if (r.note) x += `<div class="rv-note"><b>Note</b>${esc(r.note)}</div>`;
    if (r.statut === "annule" && r.cliente_id) x += `<button class="btn" data-rv="remplacer" data-id="${r.id}" style="margin-top:14px">Mettre une autre cliente à la place</button>`;
    /* 22/11 (Marie) : deux pilules sur la même ligne, « Modifier » et « Déplacer » */
    let duo = "";
    if (r.cliente_id && r.statut !== "annule") duo += `<button class="btn clair" data-rv="modifier" data-id="${r.id}" aria-label="Modifier le rendez-vous">Modifier</button>`;
    /* 13/11 (Marie) : Déplacer bien visible, à côté de Modifier (le petit « Décaler » du bas disparaît) */
    if (r.statut === "prevu") { duo += `<button class="btn clair" data-a="decaler" data-id="${r.id}" aria-label="Déplacer le rendez-vous">Déplacer</button>`; const pd = document.querySelector('.fc .petits [data-a="decaler"]'); if (pd) pd.remove(); }
    if (duo) x += `<div class="rv-duo">${duo}</div>`;
    { const c = r.cliente_id && S.clientes.find(y => y.id === r.cliente_id); if (c && window.__fid && __fid.on() && r.statut !== "annule") { const e = __fid.etat(c);
      x += `<div class="rv-fid"><div class="t">Fidélité<small>${e.pret ? "Carte complète : " + esc(e.f.cadeau) : `${e.fait} sur ${e.f.n}`}</small>${window.__carteFid ? __carteFid.mini(e.fait, e.f.n) : ""}</div></div>${r.statut === "prevu" ? `<div class="rv-fid-n">« C’est fini » ou « Encaisser » ajoute 1 point tout seul.</div>` : ""}`; } }   /* 16/12 (Marie) : plus de bouton « + 1 » : un point = seulement « C’est fini » ou « Encaisser » */
    z.insertAdjacentHTML("afterend", x); }).observe(document.body, { childList: true, subtree: true });

  /* 24/11 (Marie, D113) : « Horaire » 10:00 → 11:30 avec − / + (15 min) : une cliente plus lente garde son vrai temps.
     La durée part de la vraie durée du rendez-vous (avant, « Enregistrer » la remettait à celle de la prestation).
     Le + s'arrête au rendez-vous suivant ; changer de prestation remet la durée prévue. */
  let MD = null; window.__rvEnCours = () => MD && MD.r;
  const PAS = 15, NB = "\u00a0";
  const hl = d => d.getHours() + NB + "h" + (d.getMinutes() ? NB + String(d.getMinutes()).padStart(2, "0") : "");   /* « 15 h 30 », « 17 h » : ne se coupe jamais en deux lignes */
  const colle = t => String(t).replace(/(\d) (h|min)/g, "$1" + NB + "$2").replace(/h (\d)/g, "h" + NB + "$1");
  const calme = matchMedia("(prefers-reduced-motion:reduce)");
  const prevue = () => MD.inc.length ? Math.max(15, MD.d0 + (MD.sel.length ? somme(MD.sel, MD.n).duree : 0) - somme(parTitre(MD.r), nbTitre(MD.r)).duree) : MD.sel.length ? somme(MD.sel, MD.n).duree + (window.plusCliente ? plusCliente(MD.cli || S.clientes.find(c => c.id === MD.r.cliente_id)) : 0) : MD.d0;   /* + le temps en plus de la cliente (D114) */
  /* 25/11 (Marie : « quand j'appuie sur Modifier, je veux pouvoir changer la personne qui a le rendez-vous ») : la cliente en haut,
     avec « Changer » → on tape la 1re lettre, comme dans « Nouveau rendez-vous » ; un nom inconnu crée la cliente à l'enregistrement.
     Le rappel SMS part à la nouvelle cliente (le serveur lit son numéro au moment d'envoyer). */
  { const st = document.createElement("style"); st.textContent = `
/* 20/12 (D370, Marie : « Oui, on la garde ») : la cliente SANS cadre (rond bleu ciel, comme dans la fenêtre du rendez-vous), puis trois cartes
   blanches aux coins de 22 px, sans contour : « Quand », les prestations (modifier-presta.js), Prix + Note. Plus d'étiquettes au-dessus des cases. */
#E .fc #rv-cl{margin:12px 0 0}
#E .fc .rv-cl{display:flex;align-items:center;gap:12px;animation:rvcl .2s ease-out}
#E .fc .rv-cl i{flex:none;width:42px;height:42px;border-radius:50%;background:var(--n9-ciel,#C8E6FC);display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:500;letter-spacing:.02em}
#E .fc .rv-cl b{flex:1;min-width:0;font:500 17px/1.2 Jost,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:left}
#E .fc .rv-cl b small{display:block;margin-top:2px;font:400 14px/1.3 Jost,sans-serif;color:var(--gris,#6E7A8E);overflow:hidden;text-overflow:ellipsis}
#E .fc .rv-cl button,#E .fc .rv-pil{flex:none;height:38px;margin:0;padding:0 16px;border:0;border-radius:999px;background:#fff;font:500 14.5px/1 Jost,sans-serif;color:var(--v-acc,#2F4C7A);transition:transform .12s ease-out;-webkit-tap-highlight-color:transparent}
#E .fc .rv-pil{height:36px;background:var(--v-c,#EEF3F8)}
#E .fc .rv-cl button:active,#E .fc .rv-pil:active{transform:scale(.95)}
#E .fc .rv-q,#E .fc .rv-pn{background:#fff;border-radius:22px;text-align:left}
#E .fc .rv-q{margin:16px 0 0;padding:16px 16px 15px}
#E .fc .rv-pn{margin:10px 0 0;overflow:hidden}
/* « Quand » : le jour + Déplacer, l'heure en grand, la réglette, la durée, et la phrase qui dit si ça rentre */
#E .fc .rv-qh{display:flex;align-items:center;gap:10px;min-height:36px;margin:-4px -4px 0 0}
#E .fc .rv-jour{flex:1;min-width:0;font-size:15px;line-height:1.25;color:var(--gris,#6E7A8E)}
#E .fc .rv-h{display:block;margin-top:2px;font:700 clamp(23px,6.7vw,26px)/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.025em;white-space:nowrap;font-variant-numeric:tabular-nums}
#E .feuille .fc .rv-h em:not(#a){font:400 20px/1 Jost,sans-serif!important;font-style:normal!important;letter-spacing:0!important;color:var(--gris,#6E7A8E)!important;margin:0 .12em!important;white-space:pre}
#E .fc .rv-h span{display:inline-block}
#E .fc .rv-h span.pop{animation:rvpop .28s cubic-bezier(.2,.8,.3,1)}
@keyframes rvpop{from{opacity:.25;transform:translateY(5px)}}
#E .fc .rv-rr{display:flex;align-items:center;gap:8px;margin:16px -4px 0}
#E .fc .rv-pm{flex:none;width:44px;height:44px;margin:0;border:0;border-radius:50%;background:var(--v-c,#EEF3F8);color:inherit;font:400 24px/1 Jost,sans-serif;padding:0 0 3px;display:grid;place-items:center;transition:transform .12s ease-out,opacity .2s;-webkit-tap-highlight-color:transparent}
#E .fc .rv-pm:active{transform:scale(.9)}
#E .fc .rv-pm:disabled{opacity:.3}
/* la réglette : toute sa largeur = du début jusqu'au rendez-vous suivant (le trait) ; plein = ce rendez-vous, clair = le temps libre.
   touch-action:pan-y : la fenêtre se tire toujours vers le bas, même le doigt posé dessus. */
#E .fc .rv-reg{flex:1;min-width:0;position:relative;height:44px;touch-action:pan-y;cursor:grab;outline:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .fc .rv-reg:focus-visible .rv-poi{box-shadow:0 0 0 3px var(--v-acc,#2F4C7A)}
#E .fc .rv-rail{position:absolute;left:14px;right:14px;top:16px;height:12px;border-radius:6px;background:#DFE8F1;background:color-mix(in srgb,var(--v-acc,#2F4C7A) 7%,var(--v-c,#EEF3F8));overflow:hidden}   /* #DFE8F1 en Ciel, la même teinte claire dans les autres couleurs d'appli */
#E .fc .rv-reg.loin .rv-rail{-webkit-mask:linear-gradient(90deg,#000 62%,transparent);mask:linear-gradient(90deg,#000 62%,transparent)}
#E .fc .rv-fill{position:absolute;inset:0;transform-origin:0 50%;background:var(--v-acc,#2F4C7A);will-change:transform}
#E .fc .rv-reg.trop .rv-fill{background:repeating-linear-gradient(-45deg,var(--v-acc,#2F4C7A) 0 6px,#7F93B3 6px 10px);background:repeating-linear-gradient(-45deg,var(--v-acc,#2F4C7A) 0 6px,color-mix(in srgb,var(--v-acc,#2F4C7A) 62%,#fff) 6px 10px)}
#E .fc .rv-suiv{position:absolute;right:11px;top:10px;width:3px;height:24px;border-radius:2px;background:var(--v-encre,#1C2B4B);transition:opacity .2s}
#E .fc .rv-reg.loin .rv-suiv{opacity:0}
#E .fc .rv-poi{position:absolute;left:0;top:8px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 5px rgba(28,43,75,.28),0 0 0 .5px rgba(28,43,75,.1);will-change:transform}
#E .fc .rv-poi::after{content:"";position:absolute;inset:-9px}
#E .fc .rv-poi b{position:absolute;inset:0;border-radius:50%;background:#fff;transition:transform .18s cubic-bezier(.2,.8,.3,1)}
#E .fc .rv-reg.tire{cursor:grabbing}
#E .fc .rv-reg.tire .rv-poi b{transform:scale(1.22);box-shadow:0 3px 10px rgba(28,43,75,.25)}
#E .fc .rv-reg.pose .rv-fill,#E .fc .rv-reg.pose .rv-poi{transition:transform .34s cubic-bezier(.22,1,.36,1)}
#E .fc .rv-dur{margin:10px 0 0;font-size:15.5px;line-height:1.35}
#E .fc .rv-dur b{font-weight:600}
#E .fc .rv-dur span{color:var(--gris,#6E7A8E)}
#E .fc .rv-dur button{margin:0;padding:0;border:0;background:none;font:inherit;color:var(--v-acc,#2F4C7A);text-decoration:underline;text-underline-offset:3px}
#E .fc .rv-etat{margin:2px 0 0;font-size:15.5px;line-height:1.35;color:var(--gris,#6E7A8E)}
#E .fc .rv-etat.alerte{color:var(--v-encre,#1C2B4B);font-weight:600}
/* Prix et Note : deux lignes de 56 px dans une seule carte ; la note se déplie */
#E .fc .rv-l{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;margin:0;padding:0 16px;box-sizing:border-box;border:0;border-radius:0;background:none;color:inherit;font:inherit;font-size:16px;text-align:left;-webkit-tap-highlight-color:transparent}
#E .fc .rv-l+.rv-l{border-top:1px solid rgba(28,43,75,.08)}
#E .fc .rv-l>span:first-child{flex:none}
#E .fc .rv-px{margin-left:auto;display:flex;align-items:center;gap:6px;height:40px;padding:0 14px;border-radius:12px;background:var(--v-c,#EEF3F8);font-weight:600;font-size:17px}
#E .fc .rv-px:focus-within{box-shadow:0 0 0 2px var(--v-acc,#2F4C7A)}
#E .fc #rv-prix{width:64px;height:38px;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;outline:none;text-align:right;font:600 17px/1 Jost,sans-serif!important;color:inherit;font-variant-numeric:tabular-nums;-webkit-appearance:none;appearance:none}
#E .feuille .fc .rv-l em:not(#a){margin-left:auto;min-width:0;font-style:normal!important;font-size:15px;color:var(--v-acc,#2F4C7A);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#E .feuille .fc .rv-l em.texte:not(#a){color:var(--gris,#6E7A8E);font-weight:400}
#E .fc button.rv-l:active{background:rgba(28,43,75,.04)}
#E .fc .rv-nd{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.22,1,.36,1)}
#E .fc .rv-pn.ouverte .rv-nd{grid-template-rows:1fr}
#E .fc .rv-nd>div{min-height:0;overflow:hidden}
#E .fc #rv-note{display:block;width:calc(100% - 24px);height:84px;margin:0 12px 12px;padding:10px 12px;box-sizing:border-box;border:0;border-radius:14px;background:var(--v-c,#EEF3F8);box-shadow:none;outline:none;resize:none;font:inherit;font-size:16px;line-height:1.4;color:inherit;-webkit-appearance:none;appearance:none}
@media(prefers-reduced-motion:reduce){#E .fc .rv-reg.pose .rv-fill,#E .fc .rv-reg.pose .rv-poi,#E .fc .rv-nd{transition:none}#E .fc .rv-h span.pop{animation:none}}
#E .fc .rv-cl-f{position:relative;animation:rvcl .2s ease-out}
#E .fc .rv-cl-f .champ{font-size:16px;width:100%;box-sizing:border-box;margin:0}
#E .fc .rv-cl-g{display:block;margin:7px 2px 0 auto;padding:2px 0;border:0;background:none;font:inherit;font-size:12.5px;color:var(--gris,#8A847E);text-decoration:underline;text-underline-offset:3px}
@keyframes rvcl{from{opacity:0;transform:translateY(3px)}}
/* 27/11 (Marie : « je modifie l'heure et le bouton Enregistrer se met en bas, on le voit plus ») : Enregistrer reste collé en bas de la feuille, toujours visible */
#E .fc .rv-bas{position:sticky;bottom:0;z-index:3;margin:14px -24px 0;padding:10px 24px calc(env(safe-area-inset-bottom,0px) + 22px);background:var(--v-c,#F4EFEB);box-shadow:0 -10px 20px -14px rgba(30,28,27,.25)}
#E .fc .rv-bas .btn{margin:0!important;width:100%}
#E .feuille:has(.rv-bas){padding-bottom:0!important}`; document.head.appendChild(st); }
  const iniC = c => ((String(c.prenom || "").replace(/^@+/, ""))[0] || "") + ((c.nom || "")[0] || "");
  const sansA = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim().replace(/^@+/, "");
  const cliAvant = () => S.clientes.find(c => c.id === MD.r.cliente_id) || MD.r.clientes || { prenom: nomRdv(MD.r) };
  const cliZone = cherche => { const z = document.querySelector("#rv-cl"); if (!z) return; const c = MD.cli || cliAvant(), change = MD.cli && MD.cli.id !== MD.r.cliente_id;
    if (cherche) { z.innerHTML = `<div class="rv-cl-f"><input class="champ" id="rv-cli" placeholder="Tape la 1re lettre : A, B, C…" autocomplete="off" autocapitalize="words" enterkeyhint="done"><div id="rv-sug" class="n-sug n-sug-f"></div></div>
      <button type="button" class="rv-cl-g" data-rv="cli-garder">Garder ${esc(nomCli(c))}</button>`; const i = z.querySelector("#rv-cli"); if (i) i.focus(); return; }
    z.innerHTML = `<div class="rv-cl"><i>${esc(iniC(c).toUpperCase())}</i><b>${esc(nomCli(c))}<small>${change ? "à la place de " + esc(nomCli(cliAvant())) : esc(c.telephone || "")}</small></b><button type="button" data-rv="cli-changer">Changer</button></div>`; };
  const cliPropose = () => { const i = document.querySelector("#rv-cli"), z = document.querySelector("#rv-sug"); if (!i || !z) return; const q = sansA(i.value); if (!q) { z.innerHTML = ""; return; }
    const mots = c => { const ig = sansA(c.instagram); return [sansA(c.prenom), sansA(c.nom), sansA(nomCli(c)), ig, ...ig.split(/[^a-z0-9]+/)].filter(Boolean); };
    const l = S.clientes.filter(c => q.length < 2 ? [sansA(c.prenom), sansA(c.instagram)].some(m => m && m.startsWith(q)) : mots(c).some(m => m.startsWith(q)))
      .sort((a, b) => (sansA(b.prenom).startsWith(q) - sansA(a.prenom).startsWith(q)) || sansA(nomCli(a)).localeCompare(sansA(nomCli(b)), "fr"));
    z.innerHTML = l.slice(0, 4).map(c => `<button type="button" data-rv="cli-pick" data-c="${c.id}"><i>${esc(iniC(c).toUpperCase())}</i>${esc(nomCli(c))}</button>`).join("")
      + (l.length > 4 ? `<div class="sous" style="font-size:12px;margin:2px 0 0">+ ${l.length - 4} autre${l.length - 4 > 1 ? "s" : ""} : tape la suite du prénom</div>` : "")
      + (!l.length ? `<div class="sous" style="font-size:12.5px;text-align:left">Aucune fiche à ce nom : elle sera créée.</div>` : ""); };
  document.addEventListener("input", e => { if (e.target.id === "rv-cli") cliPropose(); });
  /* nouvelle cliente choisie : si la durée était « comme prévu », elle suit son temps en plus (D114) */
  const cliChoisie = c => { const avant = prevue(), suit = MD.dur === avant; MD.cli = c; cliZone(false); if (suit && prevue() !== avant) MD.dur = prevue(); horaire(); };
  /* le rendez-vous d'après, le même jour (D113 : le + et le rond s'arrêtent là) */
  /* 21/12 : les rendez-vous du jour. Après un déplacement vers un jour que l'appli n'a pas en mémoire (une autre semaine), ce sont ceux relus pour ce jour (MD.jour). */
  const autour = () => (MD && MD.jour) || S.rdv;
  const suivant = () => { const deb = new Date(MD.r.debut); return autour().filter(x => x.id !== MD.r.id && x.statut !== "annule" && new Date(x.debut) >= deb && new Date(x.debut).toDateString() === deb.toDateString()).sort((a, b) => new Date(a.debut) - new Date(b.debut))[0] || null; };
  const nomSuivant = x => { if (!x.cliente_id) return /pause/i.test(x.titre || "") ? "ta pause" : "ton créneau bloqué"; const c = S.clientes.find(y => y.id === x.cliente_id); return (c ? String(c.prenom || "").replace(/^@+/, "") : "") || nomRdv(x) || "le rendez-vous suivant"; };
  /* 20/12 (D370) : la carte « Quand ». Elle répond à « est-ce que ça rentre ? » AVANT d'enregistrer : la réglette (plein = ce rendez-vous,
     clair = le temps libre jusqu'à la cliente suivante) et une phrase. La durée se règle avec − / + (15 min), en tirant le rond, ou au clavier.
     La carte est posée une fois (feuilleModif) ; horaire() ne change que ce qui a changé, pour que le rond tienne sous le doigt. */
  const txt = (e, t) => { if (e && e.textContent !== t) { e.textContent = t; return true; } return false; };
  let G = null;   /* le rond tenu : { reg, W, x0, id, dec, sx, bouge } */
  const poseRond = (f, anime) => { const reg = document.querySelector(".fc #rv-hor .rv-reg"); if (!reg) return; const W = Math.max(1, reg.clientWidth - 28);
    reg.classList.toggle("pose", !!anime && !calme.matches);
    reg.querySelector(".rv-fill").style.transform = `scaleX(${Math.max(0, Math.min(1, f)).toFixed(4)})`;
    reg.querySelector(".rv-poi").style.transform = `translateX(${Math.max(-6, Math.min(W + 6, f * W)).toFixed(2)}px)`; };
  /* si la fenêtre change de largeur (téléphone tourné, tablette), le rond reprend sa place */
  let RO = null;
  const surveille = () => { if (RO) RO.disconnect(); RO = null; const reg = document.querySelector(".fc #rv-hor .rv-reg"); if (!reg || !window.ResizeObserver) return;
    RO = new ResizeObserver(() => { if (MD && !G && reg.isConnected) poseRond(MD.dur / MD.span, false); }); RO.observe(reg); };
  const horaire = neuf => { const q = document.querySelector(".fc #rv-hor"); if (!q || !MD) return;
    const deb = new Date(MD.r.debut), fin = new Date(+deb + MD.dur * 60000), pv = prevue(), x = suivant(), nx = x ? new Date(x.debut) : null;
    const jusque = nx ? Math.round((nx - deb) / 60000) : Infinity, libre = nx ? Math.round((nx - fin) / 60000) : null, trop = libre != null && libre < 0;
    MD.max = nx ? Math.max(PAS, Math.floor(jusque / PAS) * PAS) : Infinity;
    /* l'échelle : toute la réglette = le temps jusqu'au rendez-vous suivant ; s'il est à plus de 3 h après la fin (ou s'il n'y en a pas) : la durée + 2 h */
    if (MD.base == null) MD.base = jusque > MD.dur + 180 ? MD.dur + 120 : jusque;
    if (!G) MD.span = Math.max(MD.base, MD.dur, PAS);
    const reg = q.querySelector(".rv-reg"), j = deb.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    txt(q.querySelector(".rv-jour"), j[0].toUpperCase() + j.slice(1)); txt(q.querySelector(".rv-deb"), hl(deb));
    const sf = q.querySelector(".rv-fin"); if (txt(sf, hl(fin)) && !neuf) { sf.classList.remove("pop"); void sf.offsetWidth; sf.classList.add("pop"); }
    const du = q.querySelector(".rv-dur"), hd = `<b>${colle(duree(MD.dur))}</b>` + (MD.dur !== pv ? `<span>, prévu ${colle(duree(pv))}.</span> <button type="button" data-rv="dur" data-d="${pv}">Remettre</button>` : `<span>, comme prévu</span>`);
    if (du.dataset.h !== hd) { du.dataset.h = hd; du.innerHTML = hd; }
    const et = q.querySelector(".rv-etat");
    txt(et, colle(libre == null ? "Rien après, tu as le temps" : trop ? `Dépasse de ${duree(-libre)} sur ${nomSuivant(x)}` : libre === 0 ? `Juste avant ${nomSuivant(x)}${x.cliente_id || !/pause/i.test(x.titre || "") ? ", sans pause" : ""}` : `${duree(libre)} de libre avant ${nomSuivant(x)}, à ${hl(nx)}`));
    et.classList.toggle("alerte", trop); reg.classList.toggle("trop", trop); reg.classList.toggle("loin", jusque > MD.span);
    reg.setAttribute("aria-valuenow", MD.dur); reg.setAttribute("aria-valuemin", PAS); reg.setAttribute("aria-valuemax", nx ? MD.max : Math.max(MD.span, MD.dur)); reg.setAttribute("aria-valuetext", duree(MD.dur) + ", fin à " + hl(fin));
    q.querySelector('[data-p="-15"]').disabled = MD.dur <= PAS; q.querySelector('[data-p="15"]').disabled = !!nx && MD.dur + PAS > jusque;
    if (!G) poseRond(MD.dur / MD.span, !neuf); };
  /* la note : repliée, ce qui est écrit se lit sur sa ligne */
  const noteMot = () => { const pn = document.querySelector(".fc .rv-pn"), n = pn && pn.querySelector("#rv-note"), em = pn && pn.querySelector('[data-rv="note"] em'); if (!em || !n) return;
    const v = n.value.trim(), o = pn.classList.contains("ouverte"); txt(em, o ? "Fermer" : v || "Ajouter"); em.classList.toggle("texte", !o && !!v); };
  document.addEventListener("input", e => { if (e.target.id === "rv-note") noteMot(); });
  /* g (21/12) : ce qu'elle avait changé sans l'enregistrer, quand la fenêtre revient après « Déplacer » (voir rvApresDeplace plus bas) */
  const feuilleModif = (r, g) => { const d0 = Math.max(15, Math.round((new Date(r.fin) - new Date(r.debut)) / 60000) || 60); MD = { r, sel: g ? g.sel.slice() : parTitre(r), n: g ? Object.assign({}, g.n) : nbTitre(r), inc: g ? g.inc.slice() : inconnus(r), d0, dur: g ? g.dur : d0, cli: g ? g.cli : null, jour: (g && g.jour) || null }; G = null;
    const t = somme(MD.sel, MD.n), note = g ? g.note : r.note || "", ouv = g ? g.ouverte : !!r.note;
    ouvre(`<h3>Modifier le rendez-vous</h3>
      <div id="rv-cl"></div>
      <div class="rv-q" id="rv-hor"><div class="rv-qh"><span class="rv-jour"></span>${r.statut === "prevu" ? `<button type="button" class="rv-pil" data-a="decaler" data-id="${esc(r.id)}" aria-label="Déplacer le rendez-vous">Déplacer</button>` : ""}</div>
        <b class="rv-h"><span class="rv-deb"></span><em> à </em><span class="rv-fin"></span></b>
        <div class="rv-rr"><button type="button" class="rv-pm" data-rv="pas" data-p="-15" aria-label="15 minutes de moins">−</button>
          <div class="rv-reg" role="slider" tabindex="0" aria-label="Durée du rendez-vous"><div class="rv-rail"><i class="rv-fill"></i></div><i class="rv-suiv"></i><i class="rv-poi"><b></b></i></div>
          <button type="button" class="rv-pm" data-rv="pas" data-p="15" aria-label="15 minutes de plus">+</button></div>
        <p class="rv-dur"></p><p class="rv-etat"></p></div>
      <div class="chips">${P().map((p, i) => `<button class="chip${MD.sel.includes(i) ? " on" : ""}" data-rvp="${i}" data-n="${MD.n[i] || 1}">${esc(p.nom)}<span>${duree(p.duree || 60)}</span></button>`).join("")}${MD.inc.map(x => `<button class="chip on" data-rva="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <div class="rv-pn${ouv ? " ouverte" : ""}"><label class="rv-l"><span>Prix</span><span class="rv-px"><input id="rv-prix" inputmode="decimal" autocomplete="off" aria-label="Prix en euros" value="${esc(String(g ? g.prix : r.prix ?? t.prix ?? ""))}">€</span></label>
        <button type="button" class="rv-l" data-rv="note" aria-expanded="${ouv ? "true" : "false"}"><span>Note</span><em></em></button>
        <div class="rv-nd"><div><textarea id="rv-note" aria-label="Note" placeholder="Veut du rouge, 10 min de retard la dernière fois…">${esc(note)}</textarea></div></div></div>
      <div class="rv-bas"><button class="btn" data-rv="ok">Enregistrer</button></div><i hidden data-retour="rdv:${esc(r.id)}"></i>`); cliZone(false); horaire(true); noteMot(); surveille();
    /* un nom tapé dans « Changer » sans toucher la liste : il revient aussi (sans rouvrir le clavier) */
    if (g && g.tape) { cliZone(true); const i = document.querySelector("#rv-cli"); if (i) { i.value = g.tape; i.blur(); cliPropose(); } } };

  /* 21/12 (Marie : « Oui, fais-le ») · « Déplacer » touché DANS Modifier, avec des changements pas encore enregistrés (une prestation ajoutée,
     la durée, le prix, la note, une autre cliente) : avant, le déplacement fermait tout et ces changements étaient perdus sans rien dire.
     Maintenant, une fois le rendez-vous déplacé (c'est enregistré tout de suite, comme avant), Modifier revient avec la nouvelle heure
     et tout ce qu'elle avait changé : elle voit si ça rentre à cette heure-là, et touche « Enregistrer ».
     Rien de changé dans Modifier = comme avant : la fenêtre se ferme, avec le bandeau « Déplacé à … Annuler » (D263).
     Le bouton « Déplacer » de la fiche du rendez-vous ne passe pas par ici (tout autre « Déplacer » touché efface DEP). */
  let DEP = null;
  const pareil = (a, b) => a.length === b.length && a.every(i => b.includes(i));
  const garde = () => { const q = x => document.querySelector(".fc " + x), p = q("#rv-prix"), n = q("#rv-note"), pn = q(".rv-pn"), ic = q("#rv-cli"), r = MD.r, s0 = parTitre(r);
    const g = { id: r.id, r, sel: MD.sel.slice(), n: Object.assign({}, MD.n), inc: MD.inc.slice(), dur: MD.dur, cli: MD.cli && MD.cli.id !== r.cliente_id ? MD.cli : null, prix: p ? p.value : "", note: n ? n.value : "", ouverte: !!pn && pn.classList.contains("ouverte"), tape: ic ? ic.value.trim() : "" };
    return !pareil(g.sel, s0) || somme(g.sel, g.n).nom !== somme(g.sel, nbTitre(r)).nom || g.inc.length !== inconnus(r).length || g.dur !== MD.d0 || g.cli || g.tape || g.prix.trim() !== String(r.prix ?? somme(s0, nbTitre(r)).prix ?? "") || g.note.trim() !== String(r.note || "").trim() ? g : null; };
  /* sur window, en capture : avant mes-dispos.js, qui remplace la fenêtre dès ce toucher (après, le prix et la note ne sont plus à l'écran) */
  window.addEventListener("click", e => { const a = e.target.closest && e.target.closest('[data-a="decaler"]'); if (a) DEP = MD && a.closest(".fc #rv-hor") && a.dataset.id === MD.r.id ? garde() : null; }, true);
  /* appelée par les deux « Déplacer » (petite fenêtre : app2.js, decaler-ok ; grand agenda : mes-dispos.js, deplace) une fois le rendez-vous déplacé.
     Répond true = « Modifier est revenue, ne ferme pas la fenêtre et ne mets pas le bandeau ». */
  window.rvApresDeplace = async (id, deb0, deb) => { const g = DEP; DEP = null; if (!g || g.id !== id) return false;
    deb = new Date(deb); const j0 = new Date(deb); j0.setHours(0, 0, 0, 0); const auj = new Date(); auj.setHours(0, 0, 0, 0);
    /* un jour hors de la semaine en mémoire : on relit ce jour-là, sinon « Rien après, tu as le temps » serait faux */
    if (!((S.lundi && j0 >= S.lundi && j0 < plusJours(S.lundi, 7)) || (j0 >= auj && j0 < plusJours(auj, 2)))) {
      let rep; try { rep = await sb.from("rendez_vous").select("*, clientes(id,prenom,nom,telephone), prestations(id,nom)").gte("debut", j0.toISOString()).lt("debut", plusJours(j0, 1).toISOString()).order("debut"); } catch (x) { rep = { error: x }; }
      if (!rep || rep.error || !rep.data) return false;
      /* sans les verrous « 🔒 Journée fermée » / « 🔒 Complet » (toute la journée, sans cliente) : comme dans S.rdv (jour-complet.js), ils ne gênent jamais la pro */
      g.jour = rep.data.filter(x => !(window.__estVerrou && window.__estVerrou(x))); }
    let r = S.rdv.find(x => x.id === id) || (g.jour || []).find(x => x.id === id);
    if (!r) r = Object.assign({}, g.r, { debut: deb.toISOString(), fin: new Date(+deb + (new Date(g.r.fin) - new Date(g.r.debut))).toISOString() });
    if (!S.rdv.some(x => x.id === id)) S.rdv.push(r);
    feuilleModif(r, g);
    dit(new Date(deb0).toDateString() === deb.toDateString() ? `Déplacé à ${hl(deb)} ✓` : `Déplacé au ${deb.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" })} à ${hl(deb)} ✓`);
    return true; };

  /* le rond : il suit le doigt, là où on l'a attrapé (même rattrapé pendant qu'il revient) ; la durée change par crans de 15 min ; au bout,
     il résiste (élastique) puis revient au cran quand on lâche. Mini 15 min, maxi le rendez-vous suivant, comme le + (D113). Pas de vibration. */
  const elast = (d, c) => d * c * .55 / (c + .55 * Math.abs(d));
  const suit = (e, anime) => { if (!G || !MD) return; const brut = (e.clientX - G.dec - G.x0) / G.W * MD.span, lo = PAS, hi = Math.max(lo, Math.min(MD.max, MD.span));
    poseRond((brut < lo ? lo + elast(brut - lo, 40) : brut > hi ? hi + elast(brut - hi, 40) : brut) / MD.span, anime);
    const cran = Math.max(lo, Math.min(Math.floor(hi / PAS) * PAS, Math.round(brut / PAS) * PAS)); if (cran !== MD.dur) { MD.dur = cran; horaire(); } };
  document.addEventListener("pointerdown", e => { const reg = e.target.closest && e.target.closest(".fc #rv-hor .rv-reg"); if (!reg || !MD || e.button > 0) return;
    const W = Math.max(1, reg.clientWidth - 28), x0 = reg.getBoundingClientRect().left + 14, rond = e.target.closest(".rv-poi"), ici = rond ? rond.getBoundingClientRect().left + 14 : 0;
    G = { reg, W, x0, id: e.pointerId, dec: rond ? e.clientX - ici : 0, sx: e.clientX, bouge: !rond };
    try { reg.setPointerCapture(e.pointerId); } catch (x) {} reg.classList.add("tire");
    if (rond) poseRond((ici - x0) / W, false); else suit(e, true); });
  document.addEventListener("pointermove", e => { if (!G || e.pointerId !== G.id) return; if (!G.bouge && Math.abs(e.clientX - G.sx) < 4) return; G.bouge = true; suit(e); });
  const lache = e => { if (!G || e.pointerId !== G.id) return; const reg = G.reg; G = null; reg.classList.remove("tire"); if (MD) horaire(); };
  document.addEventListener("pointerup", lache); document.addEventListener("pointercancel", lache);
  document.addEventListener("keydown", e => { const reg = e.target.closest && e.target.closest(".fc #rv-hor .rv-reg"); if (!reg || !MD) return; const d = /^Arrow(Right|Up)$/.test(e.key) ? PAS : /^Arrow(Left|Down)$/.test(e.key) ? -PAS : 0; if (!d) return;
    e.preventDefault(); const b = reg.parentNode.querySelector(`[data-p="${d}"]`); if (b && !b.disabled) { MD.dur = Math.max(PAS, MD.dur + d); horaire(); } });

  document.addEventListener("click", async e => { const a = e.target.closest && e.target.closest("[data-rv],[data-rvp],[data-rva]"); if (!a) return; e.stopPropagation();
    if (a.dataset.rva != null) { if (!MD) return; MD.inc = MD.inc.filter(x => x !== a.dataset.rva); horaire(); return; }   /* son prix et son temps ne sont plus connus : on ne touche ni à l'un ni à l'autre */
    if (a.dataset.rvp != null) { const i = +a.dataset.rvp, k = MD.sel.indexOf(i), av = MD.sel.length ? somme(MD.sel, MD.n).prix : 0; if (k >= 0) { MD.sel.splice(k, 1); delete MD.n[i]; } else MD.sel.push(i); a.classList.toggle("on", k < 0); const p = document.querySelector("#rv-prix"); if (p && MD.sel.length) { const s = somme(MD.sel, MD.n).prix, x = parseFloat(String(p.value).replace(",", ".")); p.value = MD.inc.length && !isNaN(x) ? Math.max(0, Math.round((x + (s || 0) - (av || 0)) * 100) / 100) : s ?? ""; } MD.dur = prevue(); horaire(); return; }
    const k = a.dataset.rv, r = S.rdv.find(x => x.id === a.dataset.id) || (MD && MD.r);
    if (k === "dur") { MD.dur = Math.max(15, +a.dataset.d); horaire(); return; }
    if (k === "pas") { if (a.disabled) return; MD.dur = Math.max(15, MD.dur + (+a.dataset.p)); horaire(); return; }
    if (k === "note") { const pn = a.closest(".rv-pn"), n = pn.querySelector("#rv-note"), o = pn.classList.toggle("ouverte"); a.setAttribute("aria-expanded", o); noteMot();
      /* la case prend le doigt tout de suite (sur iPhone, le clavier ne sort que pendant le toucher), puis on la montre une fois dépliée */
      if (o) { n.focus({ preventScroll: true }); setTimeout(() => { if (n.isConnected && pn.classList.contains("ouverte")) n.scrollIntoView({ block: "center", behavior: calme.matches ? "auto" : "smooth" }); }, 320); } else n.blur(); return; }
    if (k === "cli-changer") return cliZone(true);
    if (k === "cli-garder") return cliChoisie(MD.cli && MD.cli.id !== MD.r.cliente_id ? MD.cli : null);
    if (k === "cli-pick") { e.preventDefault(); const c = S.clientes.find(y => y.id === a.dataset.c); if (c) cliChoisie(c.id === MD.r.cliente_id ? null : c); return; }
    if (k === "modifier") feuilleModif(r);
    else if (k === "remplacer") { const d = new Date(r.debut); S.jour = new Date(d); S.jour.setHours(0, 0, 0, 0); feuilleNouveau(d.getHours() * 60 + d.getMinutes()); }
    else if (k === "ok") { const r0 = S.rdv.find(x => x.id === MD.r.id && +new Date(x.debut) === +new Date(MD.r.debut)) || MD.r, t = MD.sel.length ? somme(MD.sel, MD.n) : null, deb = new Date(r0.debut), prix = parseFloat(String(document.querySelector("#rv-prix").value).replace(",", ".")), note = document.querySelector("#rv-note").value.trim();
      const v = { prix: isNaN(prix) ? null : prix, fin: new Date(+deb + MD.dur * 60000).toISOString() }; if (t) Object.assign(v, { prestation_id: P()[MD.sel[0]].id, titre: t.nom = [t.nom].concat(MD.inc).join(" + ") });
      if (+new Date(v.fin) !== +new Date(r0.fin) && autour().some(x => x.id !== r0.id && x.statut !== "annule" && new Date(x.debut) < new Date(v.fin) && new Date(x.fin) > deb)) return dit("La nouvelle durée déborde sur un autre rendez-vous");
      a.disabled = true;
      /* la cliente : celle choisie, ou le nom tapé sans toucher la liste (trouvée par son nom, sinon créée) */
      let cli = MD.cli; const ic = document.querySelector("#rv-cli"), tape = ic ? ic.value.trim() : "";
      if (tape) { cli = S.clientes.find(c => sansA(nomCli(c)) === sansA(tape));
        if (!cli) { const mots = tape.split(/\s+/), prenom = mots.shift(), rc = await sb.from("clientes").insert({ prenom, nom: mots.join(" ") || null }).select().single();
          if (rc.error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); } cli = rc.data; S.clientes.push(cli); } }
      const autre = cli && cli.id !== r0.cliente_id ? cli : null; if (autre) v.cliente_id = autre.id;
      let { error } = await sb.from("rendez_vous").update(Object.assign({}, v, { note: note || null })).eq("id", r0.id);
      if (error && /note/.test(error.message || "")) { ({ error } = await sb.from("rendez_vous").update(v).eq("id", r0.id)); if (!error) dit("Enregistré (la note sera disponible bientôt)"); }
      if (error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
      /* 02/12 (Marie : « quand je ferme Modifier, je veux revenir sur le rendez-vous » + « je mets du temps à enregistrer ») :
         le rendez-vous est mis à jour tout de suite à l'écran, on revient sur SA fenêtre, et la relecture du serveur se fait derrière. */
      Object.assign(r0, v, { note: note || null }); if (autre) r0.clientes = { id: autre.id, prenom: autre.prenom, nom: autre.nom, telephone: autre.telephone };
      if (t) r0.prestations = { id: v.prestation_id, nom: t.nom };
      if (!S.rdv.some(x => x.id === r0.id)) S.rdv.push(r0);   /* 21/12 : déplacé dans une autre semaine juste avant, il n'est plus dans la semaine relue */
      MD = null; feuilleRdv(r0.id); rendu(); dit(autre ? `Rendez-vous modifié ✓ · maintenant pour ${autre.prenom || nomCli(autre)}` : "Rendez-vous modifié ✓");
      if (typeof relitDerriere === "function") relitDerriere(); else { chargeSemaine().then(rendu); chargeVisites(); } } }, true);

  /* 3 · l'agenda : « Pas venue » et « Annulé » écrits sur le rendez-vous ; la note en petit */
  const ag0 = VUES.ag;
  VUES.ag = () => { let h = ag0(); S.rdv.forEach(r => { const re = new RegExp(`(<div class="pr[^"]*)("[^>]*data-rdv="${r.id}"[^>]*>)([\\s\\S]*?)(</b>)`);
      if (r.statut === "absente") h = h.replace(re, (m, a, b, c, d) => a + ' abs' + b + c + '<em class="tagx">Absence</em>' + d);
      else if (r.statut === "annule" && r.cliente_id) h = h.replace(re, (m, a, b, c, d) => a + b + c + '<em class="tagx" style="background:#8A847E">Annulé</em>' + d);
      else if (r.statut === "fini") h = h.replace(re, (m, a, b, c, d) => a + b + c + '<em class="tagx" style="background:#E3DBD2;color:var(--v-fonce,#1E1C1B)">Fini</em>' + d); }); return h; };

  /* 4 · congés : rouvrir des jours fermés d'un coup */
  new MutationObserver(() => { const b = document.querySelector('.fc [data-su="cg-ok"]'); if (!b || document.querySelector(".fc .rv-ferm")) return;
    const now = new Date(); now.setHours(0, 0, 0, 0); const F = (S.tous || []).concat(S.rdv).filter((r, i, l) => !r.cliente_id && /^Fermé/.test(r.titre || "") && r.statut !== "annule" && new Date(r.debut) >= now && l.findIndex(x => x.id === r.id) === i).sort((x, y) => x.debut.localeCompare(y.debut));
    /* 07/12 : un matin ou un après-midi fermé reste seul sur sa ligne (« 9 décembre, l’après-midi ») */
    const mo = r => new Date(r.fin) - new Date(r.debut) >= 20 * 36e5 ? "" : new Date(r.debut).getHours() ? ", l’après-midi" : ", le matin";
    if (!F.length) return; const G = []; F.forEach(r => { const d = new Date(r.debut), g = G[G.length - 1], m = mo(r); if (g && !m && !g.m && (d - g.fin) <= 864e5 * 1.5 && g.t === r.titre) { g.fin = d; g.ids.push(r.id); } else G.push({ deb: d, fin: d, t: r.titre, ids: [r.id], m }); });
    const j = d => `${d.getDate()} ${MOIS[d.getMonth()]}`;
    b.insertAdjacentHTML("afterend", `<div class="rv-ferm"><div class="lab2" style="margin-top:22px">Déjà fermé</div><div class="su-carte">${G.map(g => `<div class="su-lg"><div>${g.ids.length > 1 ? "Du " + j(g.deb) + " au " + j(g.fin) : j(g.deb) + g.m}<span>${esc(g.t.replace(/^Fermé( · )?/, ""))}</span></div><button class="su-b" data-rvf="${g.ids.join(",")}">Rouvrir</button></div>`).join("")}</div></div>`); }).observe(document.body, { childList: true, subtree: true });
  document.addEventListener("click", async e => { const a = e.target.closest && e.target.closest("[data-rvf]"); if (!a) return; e.stopPropagation(); const ids = a.dataset.rvf.split(","); a.disabled = true;
    const { error } = await sb.from("rendez_vous").delete().in("id", ids); if (error) { a.disabled = false; return dit("Oups, ça n’a pas marché. Réessaie."); }
    await chargeSemaine(); chargeVisites(); ferme(); rendu(); dit(ids.length > 1 ? ids.length + " jours rouverts ✓" : "Jour rouvert ✓"); }, true);
})();

/* ===== 13/11 (Marie) : après « Encaisser », on propose le prochain rendez-vous ; les jours fermés sont grisés ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `.semaine button.fj{opacity:.38}.semaine button.fj b{text-decoration:line-through;text-decoration-thickness:1px}
.pap.pap-ferme{background:repeating-linear-gradient(135deg,rgba(30,28,27,.035) 0 7px,transparent 7px 14px)}`;
  document.head.appendChild(st);
  const hor = d => ((S.site && S.site.donnees && S.site.donnees.horaires) || (brouillon() || {}).horaires || [])[(d.getDay() + 6) % 7];
  const ag1 = VUES.ag;
  VUES.ag = () => { let h = ag1().replace(/(<button class=")([^"]*)(" data-jour="([^"]+)")/g, (m, a, c, b, iso) => hor(new Date(iso)) === null ? a + c + " fj" + b : m);
    if (hor(S.jour) === null) h = h.replace('<div class="pap">', '<div class="pap pap-ferme">'); return h; };
  /* encaisser : on retient le rendez-vous, puis on propose le suivant (comme après « C'est fini ») */
  let ENC = null;
  const propose = () => { const r = ENC && S.rdv.find(x => x.id === ENC); ENC = null; if (!r || !r.cliente_id) return; const b = document.querySelector('.fc [data-su="rep-ok"], .fc [data-su="plustard"], .fc [data-su="rep-fin"]'); if (b) return;   /* 10/12 : la feuille n'a plus de « Choisir » */
    const ev = new MouseEvent("click", { bubbles: true }), f = document.createElement("button"); f.dataset.a = "statut"; f.dataset.s = "fini"; f.dataset.id = r.id; f.style.display = "none";
    /* on réutilise la feuille « Son prochain rendez-vous ? » de suite.js, sans rien changer au rendez-vous */
    document.dispatchEvent(new CustomEvent("loginail-reprendre", { detail: r })); };
  document.addEventListener("click", e => { const t = e.target.closest ? e.target : null; if (!t) return;
    const en = t.closest('[data-a="encaisser"]'); if (en) { ENC = en.dataset.id; return; }
    if (t.closest('[data-a="encaisser-ok"]')) { setTimeout(() => { if (ENC && !E.classList.contains("fe")) propose(); }, 1400); return; }
    const ok = t.closest('.fc [data-a="fermer"]'); if (ok && ENC && /encaiss/i.test(ok.textContent)) setTimeout(propose, 350); }, true);
})();

/* ===== 13/11 (Marie, idée B) : « + 1 point » à la main ENLEVÉ le 16/12 (Marie : la fidélité, c'est seulement « C'est fini » ou « Encaisser ») ===== */
(function () {
  const st = document.createElement("style");
  st.textContent = `/* 01/12 (D183) : le dessin de .rv-fid est dans modules/cartes.js */
.rv-fid-n{font-size:12px;opacity:.6;margin:6px 2px 0;text-align:left}`;
  document.head.appendChild(st);
})();
