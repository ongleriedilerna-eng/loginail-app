/* ===== 30/11 (Marie, D172 + D173 + D177 + D178) : MES DÉPENSES dans « Mon bilan » + petit lien « Mon bilan › » sur l'Accueil =====
   Maquettes qui font foi : maquettes/depenses-3011/index.html (téléphone « A · Dans Mon bilan ») et
   maquettes/bilan-accueil-3011/index.html (téléphone « A · Petit lien »).
   D177 (Marie : « je te fais confiance… réfléchis comme une prothésiste ») :
   · « Ce qu'il me reste » = gagné − À METTRE DE CÔTÉ POUR L'URSSAF − dépensé (sinon on lui montre de l'argent qui n'est pas à elle).
     Taux micro-entreprise, artisan, prestations (BIC) 2026 : 21,2 % + 0,3 % formation = 21,5 % ; ACRE : 10,9 % (créée avant
     le 1/7/2026) ou 16,2 % (depuis) ; + 1,7 % si l'impôt est payé avec (versement libératoire) ; ou « ne pas compter ».
     C'est une estimation (le vrai montant = sa déclaration). Réglage gardé sur le téléphone (localStorage).
   · Dépense « Tous les mois » (loyer, assurance, abonnements…) : notée une fois, comptée chaque mois jusqu'à ce qu'elle l'arrête.
   · Début de mois : si le reste est négatif, une phrase rassure (les rendez-vous à venir vont le remplir) ; ligne « Le mois dernier ».
   · Gratuit (D159) : Mon bilan comme avant + carte cadenas → écran « Passe à Loginail Pro ».
   · Serveur : table public.depenses + dossier privé « depenses » (serveur/sql/46-depenses.sql) ; noter = Pro seulement.
   Rien n'est changé dans suite.js : on complète sa feuille « Mon bilan » une fois ouverte. */
(function () {
  const CATS = [["produits", "Produits", "💅"], ["materiel", "Matériel", "🛠️"], ["loyer", "Loyer", "🏠"], ["formation", "Formation", "🎓"], ["autre", "Autre", "🧾"]];
  const cat = k => CATS.find(c => c[0] === k) || CATS[4];
  const D = { liste: null, charge: null };
  const pro = () => !!(window.LP_PRO && LP_PRO.est());
  const eu = n => { n = Math.round(n); return (n < 0 ? "− " : "") + (euros(Math.abs(n)) || "0 €").replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  const eu2 = n => { n = Math.round(n * 100) / 100; return (n < 0 ? "− " : "") + (euros(Math.abs(n)) || "0 €"); };
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const jourDe = s => { const [a, m, j] = String(s).slice(0, 10).split("-").map(Number); return new Date(a, m - 1, j); };
  const moisDe = (d, k) => new Date(d.getFullYear(), d.getMonth() + (k || 0), 1);
  const lit = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const ecrit = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  /* ---------- l'URSSAF à mettre de côté ---------- */
  const TAUX = [["21.5", "Le cas le plus courant", "21,5 %"], ["10.9", "J’ai l’ACRE · entreprise créée avant juillet 2026", "10,9 %"], ["16.2", "J’ai l’ACRE · entreprise créée depuis juillet 2026", "16,2 %"], ["0", "Je ne suis pas en micro-entreprise : ne pas compter", ""]];
  const tauxBase = () => lit("loginail-urssaf-taux", "21.5"), vl = () => lit("loginail-urssaf-vl", "") === "1";
  const taux = () => { const b = +tauxBase(); return b ? b + (vl() ? 1.7 : 0) : 0; };
  const tauxTexte = () => String(Math.round(taux() * 10) / 10).replace(".", ",") + " %";

  /* ---------- ce qu'elle a gagné (même calcul que Mon bilan de suite.js : rendez-vous faits, sans annulés ni absentes) ---------- */
  const gagne = (a, b) => { const now = new Date();
    return Math.round((S.tous || []).filter(r => r.cliente_id && r.statut !== "annule" && r.statut !== "absente" && new Date(r.debut) >= a && new Date(r.debut) < b && new Date(r.fin) <= now)
      .reduce((s, r) => s + (+r.prix || 0), 0) + (typeof avantEntre === "function" ? avantEntre(a, b) : 0)); };   /* D241 : + « Déjà encaissé avant Loginail » */
  /* les dépenses comptées dans un mois : celles notées ce mois-là + celles « tous les mois » qui courent encore */
  const duMois = m0 => { const m1 = moisDe(m0, 1);
    return (D.liste || []).filter(d => { const j = jourDe(d.jour);
      if (d.chaque_mois) return j < m1 && (!d.fin || jourDe(d.fin) >= m0);
      return j >= m0 && j < m1; }); };
  const bilan = m0 => { const g = gagne(m0, moisDe(m0, 1)), u = Math.round(g * taux()) / 100, d = duMois(m0).reduce((s, x) => s + (+x.montant || 0), 0);
    return { g, u, d, reste: g - u - d }; };

  /* ---------- lire ses dépenses : depuis le 1er du mois dernier, + toutes les « tous les mois » ---------- */
  const lis = () => { if (!S.user) return Promise.resolve();
    const du = iso(moisDe(new Date(), -1));
    return D.charge = Promise.all([sb.from("depenses").select("*").gte("jour", du), sb.from("depenses").select("*").eq("chaque_mois", true)])
      .then(([a, b]) => { if (a.error || b.error) { console.warn(a.error || b.error); D.liste = D.liste || []; return; }
        const vu = {}; D.liste = (a.data || []).concat(b.data || []).filter(x => !vu[x.id] && (vu[x.id] = 1)); trie(); })
      .catch(e => { console.warn(e); D.liste = D.liste || []; }); };
  const trie = () => (D.liste || []).sort((a, b) => String(b.jour).localeCompare(String(a.jour)) || String(b.cree_le || "").localeCompare(String(a.cree_le || "")));

  /* ---------- le dessin ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .dp-reste{text-align:center;padding:20px 16px 14px}
#E .dp-reste>small{display:block;font-size:13px;color:var(--v-doux,#8A847E)}
/* 20/12 (D368, Marie : « Oui, je la garde ») : en haut de « Mon bilan », le bloc bleu nuit de « Ma caisse » (.noire.cs-noire, .cs-tot), puis des carrés blancs
   et des lignes blanches comme les siens ; plus de rose ni de beige, plus de texte marron, plus de chiffres en écriture fine. */
#E .fc .su-carte.dp-haut{background:none;border:0;padding:0;border-radius:0;box-shadow:none;text-align:center}
#E .dp-haut .cs-noire{margin-top:14px}
#E .dp-gros{font:700 42px/1.1 LoginailTitre,Jost,-apple-system,sans-serif;letter-spacing:-.02em;color:var(--v-fonce,#1C2B4B);margin:6px 0 12px;font-variant-numeric:tabular-nums}
#E .dp-gros.moins{color:var(--gris,#6E7A8E)}
html body #E .fc .dp-cases{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 0;text-align:left}
html body #E .fc .dp-cases>div{background:#fff;border:0;border-radius:20px;padding:14px 14px 13px;box-shadow:0 1px 2px rgba(28,43,75,.06);text-align:left}
html body #E .fc .dp-cases span{display:block;font-size:13px;line-height:1.2;color:var(--gris,#6E7A8E);margin-bottom:6px}
html body #E .fc .dp-cases b{display:block;font:600 22px/1.1 Jost,-apple-system,sans-serif;letter-spacing:-.01em;color:var(--v-fonce,#1C2B4B);margin:0;font-variant-numeric:tabular-nums;white-space:nowrap}
html body #E .fc .dp-cases b.moins{color:var(--gris,#6E7A8E)}
html body #E .fc .dp-cases small{display:block;font-size:12.5px;color:var(--gris,#6E7A8E);margin-top:3px}
#E .dp-mois{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;padding:15px 18px;background:#fff;border-radius:20px;font-size:15px;color:var(--v-fonce,#1C2B4B);text-align:left}
#E .dp-mois b{font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
#E .dp-mois b.moins{color:var(--gris,#6E7A8E)}
#E .dp-recu{border-top:1px solid rgba(30,28,27,.08);padding-top:6px;text-align:left}
#E .dp-r{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;font-size:14px;color:var(--v-fonce,#1E1C1B)}
#E .dp-r b{font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}
#E .dp-r span small{display:block;font-size:11.5px;color:var(--v-acc,#B5475E);margin-top:1px}
#E .dp-r.touche{cursor:pointer}
#E .dp-pt{display:block;font-size:12px;color:var(--v-doux,#8A847E);margin-top:8px;line-height:1.4}
#E .dp-reste>small.dp-tot{margin-top:16px;text-wrap:balance}
#E .dp-der{display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid rgba(30,28,27,.08);margin-top:12px;padding-top:11px;font-size:13.5px;color:var(--v-doux,#8A847E);text-align:left}
#E .dp-der small{display:block;font-size:11px;margin-top:1px}
#E .dp-der b{font-weight:500;color:var(--v-fonce,#1E1C1B);white-space:nowrap;font-variant-numeric:tabular-nums}
#E .dp-der b.moins{color:var(--v-doux,#8A847E)}
#E .dp-rassure{display:block;font-size:13px;color:var(--v-fonce,#1C2B4B);background:#fff;border-radius:16px;padding:11px 14px;margin-top:10px;line-height:1.4;text-align:left}
#E .dp-b{display:block;width:100%;margin:10px 0 0;border:0;border-radius:99px;padding:15px 18px;background:var(--v-acc,#B5475E);color:#fff;font:500 15px Jost,-apple-system,sans-serif;cursor:pointer;transition:transform .12s,opacity .2s}
#E .dp-b:active{transform:scale(.97)}
#E .dp-b:disabled{opacity:.35}
#E .dp-b.clair{background:#fff;color:var(--v-acc,#B5475E);border:1px solid var(--v-acc,#B5475E)}
html body #E .fc .dp-k{font-size:15px;font-weight:500;letter-spacing:normal;text-transform:none;color:var(--v-fonce,#1C2B4B);margin:20px 2px 8px;text-align:left}
#E .dp-cat{margin:6px 0 12px}
#E .dp-cat div{display:flex;justify-content:space-between;font-size:14px;color:var(--v-fonce,#1E1C1B)}
#E .dp-cat b{font-weight:500}
#E .dp-barre{height:6px;border-radius:3px;background:rgba(30,28,27,.07);margin-top:6px;overflow:hidden}
#E .dp-barre i{display:block;height:100%;border-radius:3px;background:var(--v-acc,#B5475E)}
#E .dp-l{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid rgba(30,28,27,.08);cursor:pointer}
#E .dp-l:last-child{border-bottom:0}
#E .dp-ic{flex:none;width:34px;height:34px;border-radius:50%;background:var(--v-rose,#F5E6E4);display:grid;place-items:center;font-size:15px}
#E .dp-l .t{flex:1;min-width:0;font-size:15px;color:var(--v-fonce,#1E1C1B)}
#E .dp-l .t span{display:block;font-size:12px;color:var(--v-doux,#8A847E);margin-top:1px}
#E .dp-l em{font-style:normal;font-weight:500;font-size:15px;white-space:nowrap}
#E .dp-vide{font-size:13px;color:var(--v-doux,#8A847E);text-align:center;padding:14px 0}
#E .dp-lock{text-align:center;padding:20px 16px;margin-top:10px}
#E .dp-lock b{display:block;font-weight:500;font-size:16px;margin:10px 0 4px}
#E .dp-lock p{font-size:13px;color:var(--v-doux,#8A847E);line-height:1.45;margin:0}
#E .dp-cad{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:99px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);font-size:12px;font-weight:500}
#E .dp-cad svg{width:11px;height:12px}
#E .dp-feu{text-align:center}
#E .dp-mt{font:700 46px/1.15 LoginailTitre,Jost,-apple-system,sans-serif;letter-spacing:-.02em;color:var(--v-fonce,#1C2B4B);margin:8px 0 12px;font-variant-numeric:tabular-nums}
#E .dp-mt.vide{color:rgba(28,43,75,.22)}
#E .dp-cats{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:12px}
#E .dp-cats button{border:1px solid rgba(30,28,27,.12);border-radius:99px;background:#fff;padding:8px 12px;font:14px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);cursor:pointer;transition:background .15s,color .15s}
#E .dp-cats button.on{background:var(--v-acc,#B5475E);border-color:var(--v-acc,#B5475E);color:#fff}
#E .dp-pave{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
#E .dp-pave button{border:0;border-radius:14px;background:#fff;padding:10px 0;font:400 22px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);cursor:pointer;transition:background .1s}
#E .dp-pave button:active{background:var(--v-rose,#F5E6E4)}
#E .dp-bas{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}
#E .dp-ph,#E .dp-jour,#E .dp-rep{position:relative;display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(30,28,27,.12);border-radius:14px;padding:8px 11px;font:13px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);background:#fff;cursor:pointer;overflow:hidden;transition:background .15s,color .15s}
#E .dp-ph{border:1px dashed var(--v-acc,#B5475E);color:var(--v-acc,#B5475E);background:none}
#E .dp-ph.ok,#E .dp-rep.on{border-style:solid;border-color:var(--v-acc,#B5475E);background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E)}
#E .dp-ph input,#E .dp-jour input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
#E .dp-img{display:block;max-width:100%;max-height:300px;margin:12px auto;border-radius:14px}
#E .dp-sup{display:block;margin:12px auto 0;border:0;background:none;color:#A33;font:14px Jost,-apple-system,sans-serif;padding:8px;cursor:pointer}
#E .dp-stop{display:block;margin:12px auto 0;border:0;background:none;color:var(--v-acc,#B5475E);font:14px Jost,-apple-system,sans-serif;padding:8px;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
#E .dp-tx{display:flex;align-items:center;gap:10px;width:100%;margin:6px 0 0;padding:13px 14px;border:1px solid rgba(30,28,27,.1);border-radius:16px;background:#fff;font:14px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);text-align:left;cursor:pointer}
#E .dp-tx b{margin-left:auto;font-weight:500;white-space:nowrap}
#E .dp-tx.on{border-color:var(--v-acc,#B5475E);box-shadow:0 0 0 1px var(--v-acc,#B5475E)}
#E .dp-tx i{flex:none;width:18px;height:18px;border-radius:50%;border:1.5px solid rgba(30,28,27,.25)}
#E .dp-tx.on i{border:5px solid var(--v-acc,#B5475E)}
#E .dp-tx.case i{border-radius:5px}
#E .dp-tx.case.on i{border:0;background:var(--v-acc,#B5475E)}
#E .dp-acc{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:10px 0 0;padding:14px 18px;border-radius:22px;background:#fff;cursor:pointer;text-align:left}
/* 02/12 : même « verre » que les autres cartes de l’Accueil (D186, boutons-verre.js) */
html body #E .vue .dp-acc{background:rgba(255,255,255,.58);border:1px solid rgba(255,255,255,.8);box-shadow:inset 0 1px 0 #fff,0 6px 20px color-mix(in srgb,var(--v-acc,#B5475E) 7%,transparent)}
#E .dp-acc b{display:block;font-weight:500;font-size:15px;color:var(--v-acc,#B5475E)}
#E .dp-acc span{display:block;font-size:12px;color:var(--v-doux,#8A847E);margin-top:1px}
#E .dp-acc i{font-style:normal;color:var(--v-acc,#B5475E);font-size:18px}
#E .fc .dp-urs{display:flex;align-items:center;gap:12px;margin-top:10px;padding:14px 16px;background:#fff;border:0;border-radius:20px;box-shadow:none;cursor:pointer;text-align:left}
#E .dp-urs div{flex:1;min-width:0}
#E .dp-urs b{display:block;font-weight:500;font-size:16px;color:var(--v-fonce,#1C2B4B)}
#E .dp-urs span{display:block;font-size:12.5px;color:var(--gris,#6E7A8E);margin-top:2px;line-height:1.35}
#E .dp-urs i{font-style:normal;color:#A9B4C4;font-size:18px}
#E .dp-voir{display:block;margin:14px auto 4px;border:0;background:none;font:500 14px Jost,-apple-system,sans-serif;color:var(--v-acc,#B5475E);padding:8px 12px;cursor:pointer}
#E .dp-det[hidden]{display:none}
#E .dp-q{display:flex;align-items:center;gap:12px;margin:14px 0 6px;padding:12px 14px;border-radius:16px;background:var(--v-rose,#F5E6E4);text-align:left}
#E .dp-q div{flex:1;min-width:0}
#E .dp-q b{display:block;font-weight:500;font-size:15px;color:var(--v-fonce,#1E1C1B)}
#E .dp-q div span{display:block;font-size:12.5px;color:var(--v-doux,#8A847E);margin-top:1px}
#E .dp-q em{font-style:normal;font-weight:500;font-size:16px;white-space:nowrap;font-variant-numeric:tabular-nums}
#E .dp-q .dp-ic{background:#fff}
#E .dp-b.rouge{background:#B3261E}`;
  document.head.appendChild(st);
  const CAD = '<svg viewBox="0 0 12 13" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="1.5" y="5.5" width="9" height="6.5" rx="1.5"/><path d="M3.5 5.5V4a2.5 2.5 0 0 1 5 0v1.5"/></svg>';

  /* ---------- compléter la feuille « Mon bilan » de suite.js ---------- */
  const feuilleBilan = () => { const fc = E.querySelector(".feuille .fc"), h = fc && fc.querySelector("h3"); return h && /Mon bilan/.test(h.textContent) && !fc.querySelector(".dp-feu") ? fc : null; };
  const lignes = (l, m0) => l.length ? l.map(d => { const c = cat(d.categorie), j = jourDe(d.jour);
    const quand = d.chaque_mois ? "Tous les mois" + (d.fin && jourDe(d.fin) < moisDe(m0, 1) ? " · dernier mois" : "") : jourCourt(j);
    return `<div class="dp-l" data-dep-voir="${esc(d.id)}"><div class="dp-ic" aria-hidden="true">${c[2]}</div><div class="t">${c[1]}<span>${d.note ? esc(d.note) + " · " : ""}${quand}${d.photo ? " · 📷" : ""}</span></div><em>− ${eu2(+d.montant)}</em></div>`; }).join("")
    : '<div class="dp-vide">Aucune dépense notée ce mois-ci.</div>';
  function complete() {
    const fc = feuilleBilan(); if (!fc) return;
    fc.querySelectorAll("[data-dep-bloc]").forEach(x => x.remove());
    const carte = fc.querySelector(".su-carte"), note = [...fc.querySelectorAll(".sous")].pop();
    if (!carte) return;
    if (!carte.dataset.dpAvant) carte.dataset.dpAvant = carte.innerHTML;
    if (!pro()) { /* gratuit : Mon bilan comme avant + la carte cadenas */
      carte.innerHTML = carte.dataset.dpAvant;
      carte.insertAdjacentHTML("afterend", `<div class="su-carte dp-lock" data-dep-bloc><span class="dp-cad">${CAD} Plus</span><b>Ce qu’il te reste vraiment</b>
        <p>Combien mettre de côté pour l’URSSAF, tes dépenses (produits, loyer…), et ce qu’il te reste pour toi, chaque mois.</p><button class="dp-b" data-dep="pro">Passer à Loginail Plus</button></div>`);
      return;
    }
    /* D178 (Marie, 01/12 : « simple, efficace… une prothésiste qui va dans le bilan a une question ») :
       en haut, UNE réponse : « Pour toi ce mois-ci ». Puis ce qu'elle doit FAIRE : garder X € pour l'URSSAF, noter une dépense.
       Tout le reste (le calcul, où part mon argent, mes dépenses, les chiffres du mois, la déclaration) est replié dans « Voir le détail ». */
    const m0 = moisDe(new Date()), m1 = moisDe(m0, 1), c = bilan(m0), av = bilan(moisDe(m0, -1)), now = new Date();
    /* la phrase sous le chiffre de suite.js (« 10 rendez-vous faits ce mois-ci · 200 € de plus… ») : elle part dans le détail, comme avant */
    const lu = document.createElement("div"); lu.innerHTML = carte.dataset.dpAvant;   /* lue dans la carte d'origine : complete() repasse après chaque changement */
    const pt = [...lu.querySelectorAll("[data-su-pt]")].map(x => x.textContent).join(" · ");
    const prevu = Math.round((S.tous || []).filter(r => r.cliente_id && r.statut === "prevu" && new Date(r.fin) > now && new Date(r.debut) < m1).reduce((s, r) => s + (+r.prix || 0), 0));
    const fin = Math.round((c.g + prevu) * (1 - taux() / 100) - c.d);
    carte.classList.add("dp-haut"); carte.style.padding = "";
    /* 05/12 (Marie : « un vrai bilan : ce que tu as déjà, ce que tu peux encore avoir, le mois dernier… des détails, mais surtout de la simplicité ») :
       2 cases (déjà / encore à venir), puis le total de fin de mois en grand, puis le mois dernier. Tout compté « pour toi » (D177). */
    const vient = Math.max(0, fin - c.reste);
    /* 20/12 (D368) : le total de fin de mois en grand dans le bloc bleu nuit de « Ma caisse », puis les 2 carrés, puis le mois dernier en ligne blanche */
    carte.innerHTML = `<div class="noire cs-noire"><small class="cs-lab">Pour toi à la fin du mois</small><div class="cs-tot">${eu(fin)}</div><small class="cs-lab p">Une fois l’URSSAF et tes dépenses enlevées</small></div>
      ${fin < 0 ? `<span class="dp-rassure">C’est normal en début de mois : tes dépenses sont déjà comptées, tes rendez-vous vont le remplir.</span>` : ""}
      <div class="dp-cases"><div><span>Déjà</span><b${c.reste < 0 ? ' class="moins"' : ""}>${eu(c.reste)}</b><small>rendez-vous faits</small></div>
        <div><span>Encore à venir</span><b>${vient ? "+ " + eu(vient) : "0 €"}</b><small>${prevu > 0 ? "rendez-vous pris" : "aucun rendez-vous pris"}</small></div></div>
      ${av.g || av.d ? `<div class="dp-mois"><span>Le mois dernier</span><b${av.reste < 0 ? ' class="moins"' : ""}>${eu(av.reste)} pour toi</b></div>` : ""}`;
    const urs = taux() ? `<div class="su-carte dp-urs" data-dep-bloc data-dep="taux" role="button"><div><b>Garde ${eu(Math.max(0, c.u))} pour l’URSSAF</b><span>Mets-les de côté : tu les paieras à ta déclaration.</span></div><i aria-hidden="true">›</i></div>`
      : `<button class="dp-stop" data-dep-bloc data-dep="taux" style="margin-top:4px">L’URSSAF n’est pas comptée · changer</button>`;
    carte.insertAdjacentHTML("afterend", urs + `<button class="dp-b" data-dep-bloc data-dep="ajoute">+ J’ai dépensé</button><button class="dp-voir" data-dep-bloc data-dep="det">${D.det ? "Cacher le détail" : "Voir le détail"} <span>${D.det ? "‹" : "›"}</span></button>`);
    /* le détail : tout ce qui suivait la carte (chiffres du mois, note, déclaration URSSAF) part dedans, une seule fois */
    let det = fc.querySelector(".dp-det"); const voir = fc.querySelector(".dp-voir");
    if (!det) { det = document.createElement("div"); det.className = "dp-det"; }
    voir.after(det); det.hidden = !D.det;
    let n = det.nextSibling; while (n) { const x = n.nextSibling; det.appendChild(n); n = x; }
    const mois = duMois(m0), tot = c.d || 1;
    const parCat = CATS.map(k => [k, mois.filter(d => d.categorie === k[0]).reduce((s, d) => s + (+d.montant || 0), 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
    let add = `<div class="su-carte dp-reste" data-dep-bloc style="margin-top:6px"><div class="dp-recu" style="border:0;padding:0">
        <div class="dp-r"><span>Gagné</span><b>${eu(c.g)}</b></div>
        <div class="dp-r touche" data-dep="taux"><span>URSSAF à garder<small>${taux() ? "environ " + tauxTexte() + " · changer ›" : "pas comptée · changer ›"}</small></span><b>${c.u ? "− " + eu(c.u) : "0 €"}</b></div>
        <div class="dp-r"><span>Dépensé</span><b>${c.d ? "− " + eu(c.d) : "0 €"}</b></div>
        <div class="dp-r" style="border-top:1px solid rgba(30,28,27,.08);margin-top:4px;padding-top:10px"><span>Pour toi</span><b>${eu(c.reste)}</b></div></div>${pt ? `<span class="dp-pt">${pt}</span>` : ""}</div>`;
    if (parCat.length) add += `<div class="dp-k" data-dep-bloc>Où part mon argent</div><div class="su-carte" data-dep-bloc style="padding:10px 16px">${parCat.map(([k, m]) => `<div class="dp-cat"><div><span>${k[2]} ${k[1]}</span><b>${eu2(m)}</b></div><div class="dp-barre"><i style="width:${Math.max(3, Math.round(m / tot * 100))}%"></i></div></div>`).join("")}</div>`;
    add += `<div class="dp-k" data-dep-bloc>Mes dépenses du mois</div><div class="su-carte" data-dep-bloc>${lignes(mois.slice(0, 40), m0)}</div><div class="dp-k" data-dep-bloc>Mon mois</div>`;
    det.insertAdjacentHTML("afterbegin", add);
    if (note && !note.dataset.dpAvant) { note.dataset.dpAvant = 1; note.insertAdjacentHTML("beforeend", "<br>L’URSSAF est une estimation : le vrai montant est celui de ta déclaration. Tes dépenses ne changent pas ce que tu déclares."); }
  }
  const rouvreBilan = () => { const b = document.createElement("button"); b.dataset.su = "bilan"; b.hidden = true; E.appendChild(b); b.click(); b.remove(); };

  /* ---------- « Ce que je mets de côté pour l'URSSAF » ---------- */
  function feuilleTaux() {
    const t = tauxBase();
    ouvre(`<div class="dp-feu"><h3>Pour l’URSSAF</h3><div class="sous">En micro-entreprise, tu paies un pourcentage de ce que tu gagnes. Loginail le met de côté dans ton bilan pour que tu ne le dépenses pas.</div>
      <div style="margin-top:14px">${TAUX.map(x => `<button class="dp-tx${t === x[0] ? " on" : ""}" data-dep-taux="${x[0]}"><i></i><span>${x[1]}</span><b>${x[2]}</b></button>`).join("")}</div>
      ${+t ? `<button class="dp-tx case${vl() ? " on" : ""}" data-dep="vl" style="margin-top:12px"><i></i><span>Je paie aussi mon impôt avec (versement libératoire)</span><b>+ 1,7 %</b></button>` : ""}
      <div class="sous" style="margin-top:12px;font-size:12px">Taux 2026 pour une prothésiste ongulaire (artisan, prestations de services), formation professionnelle comprise. Pas sûre ? Regarde ton espace autoentrepreneur.urssaf.fr.</div>
      <button class="dp-b" data-dep="retour" style="margin-top:14px">C’est bon</button></div>`);
  }

  /* ---------- « J'ai dépensé » ---------- */
  const F = { s: "", cat: "", photo: null, jour: null, rep: false, repTouche: false };
  const bonMontant = () => { const v = parseFloat(F.s.replace(",", ".")); return v > 0 && v < 100000 ? Math.round(v * 100) / 100 : 0; };
  const jourTexte = j => memeJour(j, new Date()) ? "Aujourd’hui" : memeJour(j, plusJours(new Date(), -1)) ? "Hier" : jourCourt(j);
  function feuilleAjout() {
    Object.assign(F, { s: "", cat: "", photo: null, jour: new Date(), rep: false, repTouche: false });
    ouvre(`<div class="dp-feu"><h3>J’ai dépensé</h3><div class="dp-mt vide" id="dp-mt">0 €</div>
      <div class="dp-cats">${CATS.map(c => `<button data-dep-cat="${c[0]}">${c[2]} ${c[1]}</button>`).join("")}</div>
      <div class="dp-pave">${["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"].map(t => `<button data-dep-t="${t}" aria-label="${t === "⌫" ? "Effacer" : t}">${t}</button>`).join("")}</div>
      <div class="dp-bas"><label class="dp-jour"><span id="dp-jt">📅 Aujourd’hui</span><input type="date" id="dp-j" value="${iso(F.jour)}" max="${iso(new Date())}"></label>
        <button class="dp-rep" data-dep="rep" id="dp-rep">🔁 Tous les mois</button>
        <label class="dp-ph" id="dp-ph"><span id="dp-pt">📷 Ticket</span><input type="file" accept="image/*" id="dp-f"></label></div>
      <button class="dp-b" data-dep="ok" disabled>Enregistrer</button></div>`);
  }
  const majAjout = () => { const m = E.querySelector("#dp-mt"), ok = E.querySelector('[data-dep="ok"]'), r = E.querySelector("#dp-rep"); if (!m) return;
    m.textContent = (F.s || "0") + " €"; m.classList.toggle("vide", !F.s); ok.disabled = !(bonMontant() && F.cat); if (r) r.classList.toggle("on", F.rep); };
  /* la photo du ticket, réduite (1400 px, JPEG) pour rester légère */
  const reduit = f => new Promise((ok, ko) => { const u = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const k = Math.min(1, 1400 / Math.max(im.width, im.height)), c = document.createElement("canvas"); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : ko(new Error("photo")), "image/jpeg", .8); };
    im.onerror = () => { URL.revokeObjectURL(u); ko(new Error("photo")); }; im.src = u; });
  async function enregistre(b) {
    const m = bonMontant(); if (!m || !F.cat) return;
    if (!pro()) { ferme(); return LP_PRO.ouvre(); }
    b.disabled = true; b.textContent = "Un instant…";
    try {
      const ligne = { jour: iso(F.jour), montant: m, categorie: F.cat, chaque_mois: F.rep };
      const { data, error } = await sb.from("depenses").insert(ligne).select().single(); if (error) throw error;
      if (F.photo) try { const ch = S.user.id + "/" + data.id + ".jpg";
        const r = await sb.storage.from("depenses").upload(ch, F.photo, { contentType: F.photo.type || "image/jpeg", upsert: true }); if (r.error) throw r.error;
        const u = await sb.from("depenses").update({ photo: ch }).eq("id", data.id); if (u.error) throw u.error; data.photo = ch; } catch (x) { console.error(x); dit("Dépense notée, mais la photo n’est pas passée"); }
      (D.liste = D.liste || []).unshift(data); trie();
      rouvreBilan(); if (!F.photo || data.photo) dit(F.rep ? "C’est noté, chaque mois ✓" : "C’est noté ✓");
      try { rendu(); } catch (x) {}
    } catch (x) { b.disabled = false; b.textContent = "Enregistrer"; oups(x); }
  }

  /* ---------- voir / arrêter / supprimer une dépense ---------- */
  async function feuilleVoir(id) {
    const d = (D.liste || []).find(x => String(x.id) === String(id)); if (!d) return; const c = cat(d.categorie), j = jourDe(d.jour);
    const m0 = moisDe(new Date()), fini = d.fin && jourDe(d.fin) < moisDe(m0, 1);
    const sous = d.chaque_mois ? `Tous les mois, depuis ${MOIS[j.getMonth()]} ${j.getFullYear()}${fini ? " · dernier mois : " + MOIS[jourDe(d.fin).getMonth()] : ""}` : jourTexte(j);
    /* 07/12 (Marie : « si elle clique sur mes dépenses du mois, ça demande si elle veut supprimer, par exemple Matériel ») :
       toucher une dépense = LA question « Supprimer Matériel ? » tout de suite ; un seul toucher sur « Supprimer » (la question est la confirmation) */
    ouvre(`<div class="dp-feu"><h3>Supprimer ${c[1].toLowerCase() === "autre" ? "cette dépense" : "« " + c[1] + " »"} ?</h3>
      <div class="dp-q"><span class="dp-ic" aria-hidden="true">${c[2]}</span><div><b>${c[1]}</b><span>${d.note ? esc(d.note) + " · " : ""}${sous}</span></div><em>− ${eu2(+d.montant)}</em></div>
      <div id="dp-img">${d.photo ? '<div class="dp-vide">Photo du ticket…</div>' : ""}</div>
      <button class="dp-b rouge" data-dep-sup="${esc(d.id)}" data-sur="1">${d.chaque_mois ? "Oui, la supprimer de tous les mois" : "Oui, supprimer"}</button>
      ${d.chaque_mois && !fini ? `<button class="dp-b clair" data-dep-stop="${esc(d.id)}">Non, juste l’arrêter après ce mois-ci</button>` : ""}
      <button class="dp-b clair" data-dep="retour">Non, la garder</button></div>`);
    if (d.photo) try { const { data } = await sb.storage.from("depenses").createSignedUrl(d.photo, 600); const z = E.querySelector("#dp-img");
      if (z) z.innerHTML = data && data.signedUrl ? `<img class="dp-img" src="${esc(data.signedUrl)}" alt="Photo du ticket">` : ""; } catch (x) { console.warn(x); }
  }
  async function arrete(id, b) {
    const d = (D.liste || []).find(x => String(x.id) === String(id)); if (!d) return; b.disabled = true;
    const fin = iso(new Date(moisDe(new Date(), 1) - 864e5)); /* dernier jour du mois : ce mois-ci reste compté */
    try { const { error } = await sb.from("depenses").update({ fin }).eq("id", id); if (error) throw error; d.fin = fin; rouvreBilan(); dit("D’accord : comptée jusqu’à la fin du mois"); try { rendu(); } catch (x) {} }
    catch (x) { b.disabled = false; oups(x); }
  }
  async function supprime(id, b) {
    if (b.dataset.sur !== "1") { b.dataset.sur = "1"; b.textContent = "Touche encore pour supprimer"; return; }
    const d = (D.liste || []).find(x => String(x.id) === String(id)); b.disabled = true;
    try { const { error } = await sb.from("depenses").delete().eq("id", id); if (error) throw error;
      if (d && d.photo) try { await sb.storage.from("depenses").remove([d.photo]); } catch (x) {}
      D.liste = (D.liste || []).filter(x => String(x.id) !== String(id)); rouvreBilan(); dit("Dépense supprimée"); try { rendu(); } catch (x) {}
    } catch (x) { b.disabled = false; oups(x); }
  }

  /* ---------- les touches ---------- */
  document.addEventListener("click", e => { const t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('[data-su="bilan"]')) { setTimeout(complete, 0); if (pro()) lis().then(() => complete()); return; }
    const a = t.closest("[data-dep],[data-dep-cat],[data-dep-t],[data-dep-voir],[data-dep-sup],[data-dep-stop],[data-dep-taux]"); if (!a) return;
    e.stopPropagation(); e.preventDefault();
    const k = a.dataset.dep;
    if (k === "pro") { ferme(); return LP_PRO.ouvre(); }
    if (k === "ajoute") return pro() ? feuilleAjout() : (ferme(), LP_PRO.ouvre());
    if (k === "ok") return enregistre(a);
    if (k === "retour") return rouvreBilan();
    if (k === "taux") return feuilleTaux();
    if (k === "det") { D.det = !D.det; return complete(); }
    if (k === "vl") { ecrit("loginail-urssaf-vl", vl() ? "" : "1"); try { rendu(); } catch (x) {} return feuilleTaux(); }
    if (k === "rep") { F.rep = !F.rep; F.repTouche = true; return majAjout(); }
    if (a.dataset.depTaux != null) { ecrit("loginail-urssaf-taux", a.dataset.depTaux); try { rendu(); } catch (x) {} return feuilleTaux(); }
    if (a.dataset.depCat) { F.cat = a.dataset.depCat; if (!F.repTouche) F.rep = F.cat === "loyer"; /* le loyer revient chaque mois */
      E.querySelectorAll("[data-dep-cat]").forEach(x => x.classList.toggle("on", x === a)); return majAjout(); }
    if (a.dataset.depT != null) { const c = a.dataset.depT;
      if (c === "⌫") F.s = F.s.slice(0, -1); else if (c === ",") { if (!F.s.includes(",")) F.s = (F.s || "0") + ","; }
      else if (!(F.s.includes(",") && F.s.split(",")[1].length >= 2) && F.s.replace(",", "").length < 6) F.s = F.s === "0" ? c : F.s + c;
      return majAjout(); }
    if (a.dataset.depVoir) return feuilleVoir(a.dataset.depVoir);
    if (a.dataset.depStop) return arrete(a.dataset.depStop, a);
    if (a.dataset.depSup) return supprime(a.dataset.depSup, a);
  }, true);
  document.addEventListener("change", async e => { const t = e.target;
    if (t.id === "dp-j" && t.value) { const j = jourDe(t.value); if (j > new Date()) return; F.jour = j; const s = E.querySelector("#dp-jt"); if (s) s.textContent = "📅 " + jourTexte(j); }
    if (t.id === "dp-f" && t.files && t.files[0]) { const s = E.querySelector("#dp-pt"), l = E.querySelector("#dp-ph"), f = t.files[0];
      try { F.photo = await reduit(f); } catch (x) { F.photo = f.size < 8e6 ? f : null; } /* réduction impossible : la photo telle quelle si elle n'est pas trop lourde */
      if (F.photo) { if (s) s.textContent = "📷 Ticket ✓"; if (l) l.classList.add("ok"); } else dit("Cette photo ne passe pas, essaies-en une autre"); }
  }, true);

  /* ---------- Accueil (D173) : « Mon bilan › » seul, là où était « Ma caisse » ----------
     02/12 : « Ma caisse » a quitté l'Accueil le 01/12 (accueil-0112.js) ; comme prévu dans A-INTEGRER, le lien reste seul,
     juste avant « Mes dispos » (sinon tout en bas). Ce fichier est chargé après accueil-0112.js. */
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!S.user) return h;
    try {
      if (pro() && D.liste === null && !D.charge) lis().then(() => { try { rendu(); } catch (x) {} });
      const f = document.createElement("div"); f.innerHTML = h; if (f.querySelector(".dp-acc")) return h;
      const sous = pro() ? (D.liste === null ? "Ce qu’il te reste pour toi" : "Pour toi ce mois-ci : " + eu(bilan(moisDe(new Date())).reste)) : "Ce que tu as gagné ce mois-ci";
      const lien = `<div class="dp-acc" data-su="bilan" role="button"><div><b>Mon bilan</b><span>${sous}</span></div><i aria-hidden="true">›</i></div>`;
      let fin = f.querySelector(".dsp-ouvre"); while (fin && fin.parentNode !== f) fin = fin.parentNode;
      if (fin) fin.insertAdjacentHTML("beforebegin", lien); else f.insertAdjacentHTML("beforeend", lien);
      return f.innerHTML;
    } catch (e) { console.error(e); return h; } };
})();
