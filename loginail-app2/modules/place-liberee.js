/* ===== 05/12 (Marie : « quand une place se libère, un truc dans Accueil, on clique dessus et ça la met dans ma story » ; maquette validée, « mets-le de suite en ligne ») =====
   Quand un rendez-vous à venir est annulé (par la cliente ou par la pro), une carte arrive sur l'Accueil, sous « Ta prochaine cliente » :
   « Une place s'est libérée · Lundi 7 décembre à 14 h 00 · Inès a annulé il y a 5 min » → « Partager en story ».
   La feuille montre l'image « Place libérée » (fond, écriture et couleurs de SON site, même dessin que « Nouvelle dispo » de dispos.js)
   et « Enregistrer mon image » (Photos dans l'appli iPhone, menu Partager dans Safari) ; son lien de réservation est copié comme pour « Mes dispos ».
   Instagram ne laisse aucune appli publier à la place de quelqu'un : c'est elle qui touche « Ta story ».
   Jamais le prénom de la cliente sur l'image (seulement le jour et l'heure) ; le prénom n'apparaît que dans SON appli.
   La carte part : « Pas cette fois », image enregistrée, place reprise par un autre rendez-vous, ou heure passée.
   Rien à changer sur le serveur : on lit les annulations déjà chargées (S.cloche : depuis la dernière visite de la cloche ; S.rdv : la semaine).
   Chargé après accueil-0112.js et v9.js (il a le dernier mot sur l'Accueil). Pour tous les salons, les 3 styles. */
(function () {
  const st = document.createElement("style");
  st.textContent = `#E .pl-c{margin:14px 0 6px;padding:16px 16px 12px;border-radius:22px;background:#fff;text-align:center;animation:pl-in .32s cubic-bezier(.2,.8,.2,1)}
#E .pl-c b{display:block;font:650 19px/1.2 LoginailTitre,Jost,sans-serif;color:var(--v-encre,#1E1C1B)}
#E .pl-c .q{display:block;margin-top:5px;font-size:15px;color:var(--v-encre,#1E1C1B)}
#E .pl-c .p{display:block;margin-top:2px;font-size:14px;color:var(--v-acc,#9A5B62)}
#E .pl-c small{display:block;margin-top:2px;font-size:12.5px;color:var(--v-doux,#8A847E)}
#E .pl-c .pl-b{display:block;width:100%;margin-top:12px;padding:13px;border:0;border-radius:99px;background:var(--v-acc,#9A5B62);color:#fff;font:500 15px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .pl-c .pl-b:active{transform:scale(.97)}
#E .pl-c .pl-non{margin-top:4px;padding:8px 12px;border:0;background:none;color:var(--v-doux,#8A847E);font:400 13px Jost,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
@keyframes pl-in{from{opacity:0;transform:translateY(6px)}}
#E .pl-voile{position:absolute;inset:0;z-index:9000;background:rgba(20,16,18,.38);opacity:0;transition:opacity .25s}
#E .pl-voile.on{opacity:1}
#E .pl-f{position:absolute;left:0;right:0;bottom:0;z-index:9001;max-height:calc(100% - 24px);overflow-y:auto;box-sizing:border-box;padding:10px 18px calc(18px + env(safe-area-inset-bottom));border-radius:26px 26px 0 0;background:#FBF8F5;text-align:center;transform:translateY(105%);transition:transform .42s cubic-bezier(.2,.9,.25,1);font-family:Jost,sans-serif}
#E .pl-f.on{transform:none}
#E .pl-f{overscroll-behavior:contain;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .pl-f .ap img{-webkit-user-drag:none}
#E .pl-f .poignee{width:38px;height:5px;margin:0 auto 12px;border-radius:9px;background:rgba(30,28,27,.16)}
#E .pl-f h3{margin:0 0 12px;font:650 18px LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#1E1C1B)}
#E .pl-f .ap{width:min(58vw,230px);aspect-ratio:9/16;margin:0 auto;border-radius:16px;overflow:hidden;background:#EEE7E2;box-shadow:0 10px 30px rgba(30,20,22,.18)}
#E .pl-f .ap img{display:block;width:100%;height:100%;object-fit:cover}
#E .pl-f .ok{margin:12px 6px 0;font-size:13.5px;line-height:1.4;color:#4F6B4A}
#E .pl-f .go{display:block;width:100%;margin-top:12px;padding:14px;border:0;border-radius:99px;background:var(--v-acc,#9A5B62);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .pl-f .go:active{transform:scale(.97)}
#E .pl-f .go[disabled]{opacity:.5}
#E .pl-f .ferme{margin-top:6px;padding:8px 14px;border:0;background:none;color:#8A847E;font:400 14px Jost,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){#E .pl-c{animation:none}#E .pl-f{transition:opacity .2s;transform:none;opacity:0}#E .pl-f.on{opacity:1}}`;
  document.head.appendChild(st);

  const JL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"], ML = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const p2 = n => String(n).padStart(2, "0");
  const CLE = "loginail-place-vue";
  const vues = () => { try { return JSON.parse(localStorage.getItem(CLE) || "[]"); } catch (e) { return []; } };
  const marqueVue = id => { try { localStorage.setItem(CLE, JSON.stringify(vues().filter(x => x !== id).concat(id).slice(-60))); } catch (e) {} };
  const html = s => typeof esc === "function" ? esc(s) : String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* la place libérée à montrer : la plus proche, annulée depuis moins de 3 jours, encore à venir, pas reprise, pas déjà écartée */
  function laPlace() {
    const maint = Date.now(), vu = new Set(vues()), tous = (S.rdv || []).concat(S.cloche || []), deja = new Set();
    const actifs = (S.rdv || []).filter(r => r.statut !== "annule");
    return tous.filter(r => { if (!r || deja.has(r.id)) return false; deja.add(r.id); return true; })
      .filter(r => r.statut === "annule" && r.annule_le && r.cliente_id && !vu.has(r.id)
        && maint - new Date(r.annule_le) < 3 * 864e5
        && new Date(r.debut) - maint > 30 * 60000
        && !actifs.some(x => new Date(x.debut) < new Date(r.fin) && new Date(x.fin) > new Date(r.debut)))
      .sort((a, b) => new Date(a.debut) - new Date(b.debut))[0] || null;
  }
  const quand = d => { const t = `${JL[d.getDay()]} ${d.getDate()} ${ML[d.getMonth()]} à ${d.getHours()} h ${p2(d.getMinutes())}`; return t.charAt(0).toUpperCase() + t.slice(1); };
  const ilYa = d => { const m = Math.max(1, Math.round((Date.now() - d) / 60000)); return m < 60 ? `il y a ${m} min` : m < 24 * 60 ? `il y a ${Math.round(m / 60)} h` : m < 48 * 60 ? "hier" : `il y a ${Math.floor(m / 1440)} jours`; };
  const qui = r => { const c = r.clientes || (S.clientes || []).find(x => x.id === r.cliente_id) || {}, p = String(c.prenom || "").trim().split(" ")[0];
    return r.annule_par === "pro" ? `Tu as annulé ${p ? "le rendez-vous de " + html(p) : "ce rendez-vous"}` : `${p ? html(p) : "Ta cliente"} a annulé`; };

  /* 05/12 (Marie) : ce qui était réservé sur cette place (« une place libérée juste pour du semi ») : le titre du rendez-vous (avec ses petits plus), sinon la prestation */
  const presta = r => String(r.titre || (r.prestations && r.prestations.nom) || ((S.prestations || []).find(x => x.id === r.prestation_id) || {}).nom || "").trim();

  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0();
    let r = null; try { r = laPlace(); } catch (e) {}
    if (!r) return h;
    const carte = `<div class="pl-c"><b>Une place s’est libérée</b><span class="q">${quand(new Date(r.debut))}</span>${presta(r) ? `<span class="p">${html(presta(r))}</span>` : ""}<small>${qui(r)} ${ilYa(new Date(r.annule_le))}</small>
      <button class="pl-b" data-pl="ouvre" data-id="${html(r.id)}">Partager en story</button><button class="pl-non" data-pl="non" data-id="${html(r.id)}">Pas cette fois</button></div>`;
    try { const f = document.createElement("div"); f.innerHTML = h;
      const ici = f.querySelector(".v-haut + .v9-h2") || f.querySelector(".v9-h2") || f.querySelector(".dm-r");   /* sous le haut de l'Accueil, avant « À faire » */
      if (ici) { ici.insertAdjacentHTML("beforebegin", carte); return f.innerHTML; } } catch (e) {}
    return carte + h;
  };

  const TIT = ["Place ", "libérée"];
  const IMG = {};
  const image = (deb, p) => { const k = +deb + "|" + (p || ""); return IMG[k] || (IMG[k] = window.__dispoUne.dessine(deb, TIT.concat(p || [])).then(c => new Promise((ok, ko) => c.toBlob(b => b ? ok(URL.createObjectURL(b)) : ko(new Error("vide")), "image/jpeg", .93))).catch(e => { delete IMG[k]; throw e; })); };
  const lienOk = () => { let insta = false; try { insta = localStorage.getItem("loginail-dispos-resa") === "insta"; } catch (e) {} return !insta && !!(S.site && S.site.en_ligne && S.site.slug); };

  function feuille(r) {
    const deb = new Date(r.debut);
    const v = document.createElement("div"), f = document.createElement("div"); v.className = "pl-voile"; f.className = "pl-f";
    f.setAttribute("role", "dialog"); f.setAttribute("aria-label", "Partager la place libérée en story");
    f.innerHTML = `<div class="poignee"></div><h3>Ta story est prête</h3><div class="ap"></div>
      <p class="ok">${lienOk() ? "Ton lien de réservation sera copié.<br>Dans Instagram, ajoute l’autocollant « Lien » et colle-le." : "Dans Instagram, choisis l’image dans tes photos."}</p>
      <button class="go">Enregistrer mon image</button><button class="ferme">Plus tard</button>`;
    (document.getElementById("E") || document.body).append(v, f);
    requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add("on"); f.classList.add("on"); }));
    image(deb, presta(r)).then(u => { const ap = f.querySelector(".ap"); if (ap) ap.innerHTML = `<img src="${u}" alt="Ma story : place libérée ${html(quand(deb))}">`; }).catch(() => {});
    /* 17/12 (Marie : « j'arrive pas à descendre avec le pouce pour enlever le truc ») : la feuille se tire vers le bas (feuille-tirable.js) */
    const ferme = window.__tirable(v, f);
    v.onclick = () => ferme(); f.querySelector(".ferme").onclick = () => ferme();
    const go = f.querySelector(".go");
    go.onclick = async () => { if (go.disabled) return; go.disabled = true;
      try { await window.__dispoUne.partage(deb, TIT.concat(presta(r) || [])); marqueVue(r.id); ferme(); rendu(); }
      catch (e) { go.disabled = false; try { dit("L’image n’a pas pu être enregistrée. Réessaie."); } catch (x) {} } };
  }

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-pl]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const r = (S.rdv || []).concat(S.cloche || []).find(x => x.id === b.dataset.id);
    if (b.dataset.pl === "ouvre" && r) feuille(r);
    else { marqueVue(b.dataset.id); rendu(); }
  }, true);

  /* l'image se prépare pendant qu'elle regarde l'Accueil : la feuille s'ouvre avec l'image déjà là */
  setInterval(() => { try { if (S.onglet === "acc" || document.querySelector("#E .pl-c")) { const r = laPlace(); if (r) image(new Date(r.debut), presta(r)).catch(() => {}); } } catch (e) {} }, 4000);
  try { if (typeof rendu === "function" && S.user) rendu(); } catch (e) {}
})();
