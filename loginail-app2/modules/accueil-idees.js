/* ===== 22/12 (Marie : « des choses que je peux mettre en plus dedans, dans À faire, dans les raccourcis », puis « Oui, code les 3 ») =====
   Maquette qui fait foi : maquettes/accueil-idees-2212/ (http://192.168.1.13:8792/accueil-idees-2212.html).
   1 · À faire, quand la journée est finie : « 2 clientes à encaisser, 100 € aujourd'hui » → la liste, « Encaisser » sur chaque ligne (une seule cliente = Encaisser tout de suite) ;
       après un paiement, « C'est bon » ramène à la liste s'il en reste. Seulement pour celle qui se sert de la caisse (au moins un ticket depuis 2 mois) :
       les autres verraient cette ligne chaque soir pour rien ; et tant que les tickets ne sont pas lus (ouverture, pas de réseau), rien ne s'affiche.
   2 · À faire, la veille et le jour même : « Emma te doit 20 € » → son rendez-vous, descendu jusqu'à « C'est payé » (dettes.js).
   3 · Raccourcis : « Noter une dépense » (Loginail Plus, depenses.js) ; une fois notée, retour à l'Accueil et pas à Mon bilan.
   Glisser une ligne : « à encaisser » revient le lendemain soir ; « te doit » ne revient plus pour ce rendez-vous (la somme reste sur sa fiche).
   À charger APRÈS glisse-supprimer.js (il avale le toucher qui suit un glissement). */
(function () {
  const H = window.__apAide; if (!H || typeof VUES === "undefined") return;
  const svg = c => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${c}</svg>`;
  const CHEV = '<span class="v9-chev"><svg width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg></span>';
  const IC = { caisse: svg('<path d="M4 10h16v9H4zM7 10V5h10v5M8 14h.01M12 14h.01M16 14h.01"/>'), billet: svg('<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>'),
    ticket: svg('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>') };
  const NB = "\u00a0", eur = n => euros(n).replace(" €", NB + "€"), prix = r => prixDe(r.prix) || 0;
  const prenom = c => String(c.prenom || "").replace(/^@+/, "").trim() || nomCli(c);
  const ligne = (ic, t, s, attr, non) => `<div class="v9-r"${non ? " data-v9x" : ""}><div class="v9-av"${attr} role="button" tabindex="0"><span class="v9-ic">${ic}</span><div class="v9-tx"><b>${t}</b><span>${s}</span></div>${CHEV}</div>${non ? `<button class="v9-enl" data-v9="enlever">Enlever</button><button class="v9-cache" data-ei="${non}" hidden></button>` : ""}</div>`;

  /* les lignes enlevées en glissant : gardées dans le téléphone (les 30 dernières) */
  const CLE = "loginail-accueil-vus", vus = () => { try { return JSON.parse(localStorage.getItem(CLE)) || []; } catch (e) { return []; } };
  const cache = k => { try { localStorage.setItem(CLE, JSON.stringify(vus().filter(x => x !== k).concat(k).slice(-30))); } catch (e) {} };
  const cleJour = () => "enc-" + new Date().toDateString();

  const aEncaisser = () => { if (!CAISSE() || !(S.tickets || []).length) return []; const now = new Date(), J = H.duJour(H.tous(), now);
    if (J.some(r => new Date(r.fin) > now && r.statut === "prevu")) return [];   /* seulement quand la journée est finie */
    return J.filter(r => r.statut !== "absente" && !r.exemple && !H.ticket(r) && prix(r) > 0); };
  const doivent = () => { const now = new Date(), deja = new Set(), masques = vus(), out = [];
    [0, 1].forEach(n => H.duJour(H.tous(), plusJours(H.minuit(now), n)).forEach(r => { const c = S.clientes.find(x => x.id === r.cliente_id);
      if (!c || r.exemple || deja.has(c.id) || new Date(r.fin) < now || masques.includes("doit-" + r.id)) return; const m = window.__duPour ? __duPour(r) : 0; if (m > 0) { deja.add(c.id); out.push({ r, c, m, n }); } }));
    return out; };

  function ajoute(h) {
    const f = document.createElement("div"); f.innerHTML = h;
    const enc = vus().includes(cleJour()) ? [] : aEncaisser(), L = [];
    if (enc.length) L.push(ligne(IC.caisse, enc.length > 1 ? `${enc.length} clientes à encaisser` : `${esc(prenom(enc[0].clientes || {}))} à encaisser`, `${eur(enc.reduce((s, r) => s + prix(r), 0))} aujourd’hui`, ' data-ei="liste"', "non-liste"));
    doivent().forEach(x => L.push(ligne(IC.billet, `${esc(prenom(x.c))} te doit ${eur(x.m)}`, `Rendez-vous ${x.n ? "demain" : "aujourd’hui"} à ${H.hFr(new Date(x.r.debut))}`, ` data-ei="doit" data-id="${esc(x.r.id)}"`, `non-doit-${esc(x.r.id)}`)));
    const ap = f.querySelector(".ap");
    if (L.length && ap) {
      let liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)");
      if (!liste) { (f.querySelector(".rs-liste") || ap).insertAdjacentHTML("afterend", '<div class="v9-h2">À faire <small></small></div><div class="v9-liste" data-v9-glisse></div>'); liste = f.querySelector("[data-v9-glisse]:not(.rs-liste)"); }
      liste.insertAdjacentHTML("afterbegin", L.join(""));   /* l'argent d'abord */
      const sm = liste.previousElementSibling && liste.previousElementSibling.querySelector("small"); if (sm) sm.textContent = liste.querySelectorAll(".v9-r").length;
    }
    const b = f.querySelector('.v9-av[data-su="bilan"]');
    if (b) b.closest(".v9-r").insertAdjacentHTML("beforebegin", ligne(IC.ticket, "Noter une dépense", window.LP_PRO && LP_PRO.est() ? "Tes gels, ton loyer, ton matériel" : "Avec Loginail Plus", ' data-ei="depense"'));
    return f.innerHTML;
  }
  /* posé après accueil-parties.js et attente-accueil.js, qui refont l'Accueil à DOMContentLoaded */
  const pose = () => { if (pose.fait) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(); if (!S.user) return h; try { return ajoute(h); } catch (e) { console.error(e); return h; } };
    if (S.user && S.onglet === "acc") rendu(); };
  if (window.__dcl) pose(); else document.addEventListener("DOMContentLoaded", pose);

  /* ---------- la liste « À encaisser » ---------- */
  let LISTE = null, DEP = false;   /* LISTE : le rendez-vous qu'on encaisse depuis la liste */
  /* « Encaisser » et la fiche lisent S.rdv (la semaine affichée dans le Planning) : un rendez-vous d'une autre semaine y est ajouté d'abord */
  const pret = async id => { if ((S.rdv || []).some(r => r.id === id)) return true;
    const { data, error } = await sb.from("rendez_vous").select("*, clientes(id,prenom,nom,telephone), prestations(id,nom)").eq("id", id).single();
    if (error || !data) { dit("Pas de réseau, réessaie"); return false; } S.rdv = (S.rdv || []).concat([data]); return true; };
  const liste = () => { const l = aEncaisser(); if (!l.length) return ferme(); LISTE = null;
    ouvre(`<h3>À encaisser</h3><div class="sous">${eur(l.reduce((s, r) => s + prix(r), 0))} aujourd’hui</div><div class="v9-liste ei-liste">${l.map(r =>
      `<div class="v9-r"><div class="v9-av" data-ei="un" data-id="${esc(r.id)}" role="button" tabindex="0"><span class="ei-in">${esc(H.initiales(r))}</span><div class="v9-tx"><b>${esc(nomRdv(r))}</b><span>${esc(H.presta(titreRdv(r)))}, ${eur(prix(r))}</span></div><span class="v9-agir">Encaisser</span></div></div>`).join("")}</div>`); };
  const st = document.createElement("style");
  st.textContent = `html.v9 body #E .ei-liste{margin:16px 0 6px;text-align:left}html.v9 body #E#E .ei-in{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%!important;background:var(--n9-ciel)!important;font:500 15px Jost,sans-serif;color:var(--n9-nuit)}html.v9 #E .ei-liste .v9-tx b,html.v9 #E .ei-liste .v9-tx span{overflow-wrap:anywhere}`;
  document.head.appendChild(st);

  window.addEventListener("click", async e => { const t = e.target; if (!t.closest) return;
    /* « C'est bon » après un encaissement : la liste revient s'il en reste (la petite fenêtre ramène où elle était) */
    if (LISTE && t.closest('.feuille [data-a="fermer"]') && document.querySelector("#E .fc .enc-fete")) { const la = K && K.r && K.r.id === LISTE; LISTE = null; if (la && aEncaisser().length) { e.stopPropagation(); e.preventDefault(); return liste(); } }
    /* dépense notée ou « Retour » : l'Accueil, pas Mon bilan */
    const bi = t.closest('[data-su="bilan"]'); if (bi && DEP) { DEP = false; if (bi.hidden) { e.stopPropagation(); e.preventDefault(); ferme(); rendu(); return; } }
    if (t.closest('.fe-x,[data-a="fermer"]')) { DEP = false; }
    const a = t.closest("#E [data-ei]"); if (!a) return; e.stopPropagation(); e.preventDefault();
    const k = a.dataset.ei, id = a.dataset.id;
    if (k.startsWith("non-")) { cache(k === "non-liste" ? cleJour() : k.slice(4)); return rendu(); }
    if (k === "liste") { const l = aEncaisser(); if (l.length === 1) { const un = l[0].id; if (await pret(un)) feuilleEncaisser(un); return; } return liste(); }
    if (k === "un") { if (await pret(id)) { LISTE = id; feuilleEncaisser(id); } return; }
    if (k === "doit") { if (!(await pret(id))) return; feuilleRdv(id);   /* la somme due se voit tout de suite : la fiche descend jusqu'à « C'est payé » */
      setTimeout(() => { const b = document.querySelector("#E .fc .dt-ban"); if (b) b.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }, 520); return; }
    if (k === "depense") { DEP = true; const b = document.createElement("button"); b.dataset.dep = "ajoute"; b.hidden = true; document.getElementById("E").appendChild(b); b.click(); b.remove(); }
  }, true);
})();
