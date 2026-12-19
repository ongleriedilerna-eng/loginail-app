/* ===== 03/12 (Marie : « on peut voir les trois étapes », « faut une croix qu'elle puisse enlever », « mettre la story », « Oui, code-la ») :
   « TES 3 PREMIERS PAS », la carte bleue en haut de l'Accueil d'une pro qui commence.
   03/12 soir (Marie : « les premiers pas, ça devrait être mettre ses clientes », « une fille qui a déjà des clientes dans le planning, comment elle va faire ») :
   1 · Importe tes clientes (fait dès qu'elle a une vraie cliente) · 2 · Note tes rendez-vous déjà prévus (fait dès qu'elle a un vrai rendez-vous)
   · 3 · Crée ton site (fait dès qu'elle a un site). « Je n'en ai pas encore » passe les étapes 1 et 2 pour celle qui démarre.
   La croix : en haut à droite, « enfoncée » (on voit qu'on peut appuyer).
   Les 3 étapes se voient tout de suite ; celle du moment a son bouton, les finies ont une coche verte.
   Une croix pour l'enlever. À 3 sur 3 : « Bravo », puis la carte ne revient plus.
   18/12 (Marie : « il dit : quelle prestation ? », « d'abord ses prestations, ensuite ses clientes, ensuite les rendez-vous », « la création de site, on ne la met pas ») :
   1 · Note tes prestations (fait dès qu'elle en a une) · 2 · Importe tes clientes · 3 · Note tes rendez-vous déjà prévus. Le site n'est plus un des 3 pas (il reste dans Mon site).
   Les « Je n'en ai pas encore » gardent leurs noms pas1 (clientes) et pas2 (rendez-vous), déjà gardés dans les comptes.
   Gardé dans son compte (user_metadata.premiers_pas) + sur ce téléphone. Remplace la carte « ÉTAPE 1 · Ton site t'attend » (creer-site.js).
   19/12 (D345, Marie : « il faut la guider », « Oui, code tout ») : les 3 pas se font dans le GUIDE plein écran (premiers-pas-guide.js).
   La carte devient petite et blanche : « Tes premiers pas · N sur 3 », la barre des 3 étapes, l'étape du moment et « Reprendre »
   (toute la carte se touche). La croix reste (03/12). Plus de « Bravo » sur l'Accueil quand le guide a montré « Tout est prêt ». */
(function () {
  const uid = () => (S.user && S.user.id) || "";
  const cle = () => "loginail-premiers-pas-" + uid();
  const lit = () => { let o = {}; try { o = JSON.parse(localStorage.getItem(cle()) || "{}"); } catch (e) {}
    return Object.assign({}, (S.user && S.user.user_metadata && S.user.user_metadata.premiers_pas) || {}, o); };
  const note = (k) => { const o = lit(); if (o[k]) return; o[k] = 1;
    try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {}
    if (window.SB_DEMO || !S.user) return;
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { premiers_pas: o });
    try { sb.auth.updateUser({ data: { premiers_pas: o } }).catch(() => {}); } catch (e) {} };
  const neuf = () => { const c = S.user && S.user.created_at; return !c || Date.now() - new Date(c).getTime() < 30 * 864e5; };
  let bravoIci = false;
  const vraies = l => (l || []).some(x => !x.exemple);
  const nPresta = () => { try { return (typeof prestasDispo === "function" ? prestasDispo() : S.prestations || []).length; } catch (e) { return 0; } };
  /* 19/12 soir : + Tes horaires (2e étape) */
  const horOk = () => { const b = (typeof brouillon === "function" && brouillon()) || {}; return (b.horaires || (S.site && S.site.donnees && S.site.donnees.horaires) || []).some(Boolean); };
  const etat = () => { const o = lit(); return [nPresta() > 0, horOk(), vraies(S.clientes) || !!o.pas1, vraies((S.tous || []).concat(S.rdv || [])) || !!o.pas2]; };
  const montre = () => { if (!S.user) return false; const o = lit(); if (o.ferme) return false;
    if (bravoIci) return true; if (o.fini) return false; return !S.site || neuf(); };

  const OK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const X = '<button class="pp-x" data-pp="ferme" aria-label="Enlever"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const PASSE = k => `<button class="pp-pas" data-pp="${k}">Je n’en ai pas encore</button>`;
  const P = [
    ["Note tes prestations", "Tes poses, remplissages, prix et durées. Tes rendez-vous les reprennent tout seuls.", `<button class="pp-b" data-a="prestas">Ajouter mes prestations</button>`, "Tes prestations sont là"],
    ["Importe tes clientes", "Depuis tes contacts, un fichier ou à la main. Rien à retaper.", `<button class="pp-b" data-s5="plusieurs">Importer mes clientes</button>${PASSE("pas1")}`, "Tes clientes sont là"],
    ["Note tes rendez-vous déjà prévus", "Ceux de ton ancien agenda : tout est au même endroit, les rappels SMS partent tout seuls.", `<button class="pp-b" data-a="recopie">Dicter mes rendez-vous</button>${PASSE("pas2")}`, "Tes rendez-vous sont là"]];
  const ICO = ['<path d="M10 3h4v4h-4z"/><path d="M8.5 7h7l1.5 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9z"/><path d="M7 13h10"/>',
    '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 5.2a3.3 3.3 0 0 1 0 6.6M18 14.8c1.9.6 3.1 2.3 3.5 5.2"/>',
    '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>'];
  const COURT = ["Tes prestations", "Tes horaires", "Tes clientes", "Tes rendez-vous"], N = COURT.length;
  const carte = () => {
    const f = etat(), n = f.filter(Boolean).length;
    if (n === N) { if (!lit().fini) { bravoIci = true; note("fini"); }
      return `<div class="pp pp-bravo" data-pp-carte><div class="pp-h"><h3>Bravo !</h3>${X}</div><div class="pp-bar">${"<i class=\"ok\"></i>".repeat(N)}</div>
        <p class="pp-fin">Tes prestations, tes horaires, ta clientèle et ton planning sont prêts. Tout se passe ici maintenant.</p></div>`; }
    const act = f.indexOf(false);
    return `<div class="pp" data-pp-carte data-pp="reprend" role="button" tabindex="0" onclick=""><div class="pp-h"><h3>Tes premiers pas</h3><span>${n} sur ${N}</span>${X}</div>
      <div class="pp-bar">${f.map(x => `<i${x ? ' class="ok"' : ""}></i>`).join("")}</div>
      <div class="pp-suite"><span class="pp-ico"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICO[act]}</svg></span>
      <div class="pp-t"><b>${COURT[act]}</b><small>Étape ${act + 1} sur ${N}</small></div><span class="pp-rep">Reprendre</span></div></div>`; };

  const st = document.createElement("style");
  st.textContent = `
#E .pp{position:relative;margin:14px 0 6px;border-radius:24px;background:#fff;color:#1C2B4B;padding:18px;box-shadow:0 1px 0 #E3E9F1,0 14px 34px -26px rgba(28,43,75,.35);text-align:left;cursor:pointer;transition:transform .12s;-webkit-tap-highlight-color:transparent}
#E .pp:not(.pp-bravo):active{transform:scale(.98)}
#E .pp-h{display:flex;align-items:baseline;gap:10px;padding-right:36px}
#E .pp h3{white-space:nowrap;font:700 18px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;margin:0;color:#1C2B4B}
#E .pp-h span{font-size:14px;color:#5B6478;white-space:nowrap;margin-left:auto}
#E .pp-x{position:absolute;top:12px;right:12px;width:30px;height:30px;border:0;border-radius:50%;background:#F3F6FA;color:#5B6478;display:grid;place-items:center;cursor:pointer;transition:transform .1s}
#E .pp-x:active{transform:scale(.92)}
#E .pp.part{animation:pppart .28s cubic-bezier(.4,0,1,1) forwards}
@keyframes pppart{to{opacity:0;transform:scale(.96)}}
#E .pp-bar{display:flex;gap:5px;margin:12px 0 14px}
#E .pp-bar i{flex:1;height:5px;border-radius:5px;background:#E3EAF3}
#E .pp-bar i.ok{background:#1C2B4B}
#E .pp-suite{display:flex;align-items:center;gap:12px}
#E .pp-ico{width:40px;height:40px;flex:none;border-radius:12px;background:#EEF6FD;display:grid;place-items:center;color:#2F4C7A}
#E .pp-t{flex:1;min-width:0}
#E .pp-t b{display:block;font:500 16px/1.25 Jost,sans-serif;color:#1C2B4B}
#E .pp-t small{display:block;font-size:13.5px;color:#5B6478;margin-top:1px}
#E .pp-rep{flex:none;height:40px;line-height:40px;padding:0 18px;border-radius:20px;background:#1C2B4B;color:#fff;font:500 15px Jost,sans-serif}
#E .pp-bravo{cursor:default}
#E .pp-bravo .pp-bar{margin-bottom:8px}
#E .pp-fin{font-size:14px;line-height:1.4;margin:0;color:#3B4A63}
/* l'Accueil harmonisé (egal-accueil.js) teint toute la barre : ici, les 3 morceaux (fait = bleu nuit) */
html.v9 body #E#E .vue[data-p="acc"] .pp:not(.pp-bravo){padding:16px!important}
html.v9 body #E#E .vue[data-p="acc"] .pp-bar{background:none!important;height:auto!important;overflow:visible!important}
html.v9 body #E#E .vue[data-p="acc"] .pp-bar i{background:var(--n9-past,#E3EAF3)!important;width:auto!important}
html.v9 body #E#E .vue[data-p="acc"] .pp-bar i.ok{background:var(--n9-nuit,#1C2B4B)!important}
#E .pp-rep{display:grid;place-items:center;line-height:1}
@media (max-width:360px){#E .pp-ico{display:none}#E .pp-rep{padding:0 14px}#E .pp{padding:16px 14px}}
@media (prefers-reduced-motion:reduce){#E .pp.part{animation:none;opacity:0}}`;
  document.head.appendChild(st);

  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!montre()) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const t = f.querySelector(".tete") || f.querySelector("h1") && f.querySelector("h1").parentElement;
    if (t) t.insertAdjacentHTML("afterend", carte()); else f.insertAdjacentHTML("afterbegin", carte());
    return f.innerHTML; };

  addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-pp]"); if (!b) return;
    const c = b.closest("[data-pp-carte]");
    if (b.dataset.pp === "ferme") { note("ferme"); bravoIci = false;
      const h = c.offsetHeight; c.style.height = h + "px"; c.classList.add("part");
      setTimeout(() => { c.style.transition = "height .28s cubic-bezier(.2,.8,.2,1),margin .28s,padding .28s"; c.style.overflow = "hidden"; c.style.height = "0px"; c.style.margin = "0"; c.style.padding = "0"; }, 240);
      setTimeout(() => rendu(), 560); return; }
    if (b.dataset.pp === "reprend") { if (window.__ppGuide) window.__ppGuide.ouvre(); return; }
    if (b.dataset.pp === "pas1" || b.dataset.pp === "pas2") { note(b.dataset.pp); rendu(); } });
  /* pour le guide (premiers-pas-guide.js) */
  window.__pp = { etat, note, lit, montre, fini: () => { note("fini"); bravoIci = false; } };
})();
