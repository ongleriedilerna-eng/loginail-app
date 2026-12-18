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
   Gardé dans son compte (user_metadata.premiers_pas) + sur ce téléphone. Remplace la carte « ÉTAPE 1 · Ton site t'attend » (creer-site.js). */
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
  const etat = () => { const o = lit(); return [nPresta() > 0, vraies(S.clientes) || !!o.pas1, vraies((S.tous || []).concat(S.rdv || [])) || !!o.pas2]; };
  const montre = () => { if (!S.user) return false; const o = lit(); if (o.ferme) return false;
    if (bravoIci) return true; if (o.fini) return false; return !S.site || neuf(); };

  const OK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const X = '<button class="pp-x" data-pp="ferme" aria-label="Enlever"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const PASSE = k => `<button class="pp-pas" data-pp="${k}">Je n’en ai pas encore</button>`;
  const P = [
    ["Note tes prestations", "Tes poses, remplissages, prix et durées. Tes rendez-vous les reprennent tout seuls.", `<button class="pp-b" data-a="prestas">Ajouter mes prestations</button>`, "Tes prestations sont là"],
    ["Importe tes clientes", "Depuis tes contacts, un fichier ou à la main. Rien à retaper.", `<button class="pp-b" data-s5="plusieurs">Importer mes clientes</button>${PASSE("pas1")}`, "Tes clientes sont là"],
    ["Note tes rendez-vous déjà prévus", "Ceux de ton ancien agenda : tout est au même endroit, les rappels SMS partent tout seuls.", `<button class="pp-b" data-a="recopie">Dicter mes rendez-vous</button>${PASSE("pas2")}`, "Tes rendez-vous sont là"]];
  const carte = () => {
    const f = etat(), n = f.filter(Boolean).length;
    if (n === 3) { if (!lit().fini) { bravoIci = true; note("fini"); }
      return `<div class="pp pp-bravo" data-pp-carte><div class="pp-h"><h3>Bravo !</h3>${X}</div><div class="pp-bar"><i style="width:100%"></i></div>
        <p class="pp-fin">Tes prestations, ta clientèle et ton planning sont prêts. Tout se passe ici maintenant.</p></div>`; }
    const act = f.indexOf(false);
    return `<div class="pp" data-pp-carte><div class="pp-h"><h3>Tes 3 premiers pas</h3><span>${n} sur 3</span>${X}</div><div class="pp-bar"><i style="width:${n / 3 * 100}%"></i></div>
      ${P.map(([t, s, b, fini], i) => `<div class="pp-p${f[i] ? " fait" : i === act ? " act" : ""}"><div class="pp-n">${f[i] ? OK : i + 1}</div><div class="pp-c"><b>${f[i] ? fini : t}</b>${i === act ? `<p>${s}</p>${b}` : ""}</div></div>`).join("")}</div>`; };

  const st = document.createElement("style");
  st.textContent = `
#E .pp{position:relative;margin:14px 0 6px;border-radius:26px;background:linear-gradient(160deg,var(--n9-past,#E6F1FB),var(--n9-ciel,#C9DFF4));color:var(--n9-nuit,#1F2B40);padding:18px 18px 8px;box-shadow:0 22px 40px -26px rgba(31,43,64,.55);text-align:left}
#E .pp-h{display:flex;align-items:baseline;gap:10px;padding-right:34px}
#E .pp h3{white-space:nowrap;font:400 22px/1.05 LoginailTitre,Jost,sans-serif;margin:0;color:var(--n9-nuit,#1F2B40)}
#E .pp-h span{font-size:12.5px;color:var(--n9-bleu,#2F4C7A);white-space:nowrap;margin-left:auto}
#E .pp-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border:0;border-radius:50%;background:rgba(47,76,122,.10);color:var(--n9-bleu,#2F4C7A);display:grid;place-items:center;cursor:pointer;box-shadow:inset 0 2px 4px rgba(31,43,64,.28),inset 0 -1px 0 rgba(255,255,255,.75);transition:transform .1s,box-shadow .1s}
#E .pp-x:active{transform:scale(.92);box-shadow:inset 0 3px 6px rgba(31,43,64,.38)}
#E .pp.part{animation:pppart .28s cubic-bezier(.4,0,1,1) forwards}
@keyframes pppart{to{opacity:0;transform:scale(.96)}}
#E .pp-bar{height:5px;border-radius:9px;background:rgba(47,76,122,.15);margin:10px 0 6px;overflow:hidden}
#E .pp-bar i{display:block;height:100%;border-radius:9px;background:var(--n9-bleu,#2F4C7A);transition:width .5s cubic-bezier(.2,.8,.2,1)}
#E .pp-p{display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid rgba(47,76,122,.12)}
#E .pp-bar+.pp-p{border-top:0}
#E .pp-n{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 13px Jost,sans-serif;background:rgba(255,255,255,.7);color:var(--n9-bleu,#2F4C7A)}
#E .pp-p.act .pp-n{background:var(--n9-bleu,#2F4C7A);color:#fff}
#E .pp-p.fait .pp-n{background:#fff;color:#2E7D4F}
#E .pp-c{flex:1;min-width:0;padding-top:4px}
#E .pp-c b{display:block;font:500 15.5px/1.25 Jost,sans-serif;color:var(--n9-nuit,#1F2B40)}
#E .pp-p:not(.act):not(.fait) .pp-c b{color:var(--n9-gris,#6E7A8E);font-weight:400}
#E .pp-p.fait .pp-c b{color:#3B4A63;font-weight:400}
#E .pp-c p{font-size:13px;line-height:1.35;margin:3px 0 10px;color:#3B4A63}
#E .pp-b{border:0;border-radius:99px;background:var(--n9-bleu,#2F4C7A);color:#fff;font:500 14px Jost,sans-serif;padding:10px 16px;cursor:pointer;white-space:nowrap;transition:transform .1s}
#E .pp-b:active{transform:scale(.97)}
#E .pp-pas{display:block;border:0;background:none;padding:10px 2px 2px;font:400 13px Jost,sans-serif;color:var(--n9-bleu,#2F4C7A);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .pp-bravo{padding-bottom:16px}
#E .pp-bravo .pp-bar i{background:#2E7D4F}
#E .pp-fin{font-size:13.5px;line-height:1.4;margin:6px 0 0;color:#3B4A63}
@media (max-width:350px){#E .pp h3{font-size:18px}#E .pp-h span{display:none}#E .pp{padding:16px 14px 6px}#E .pp-bravo{padding-bottom:14px}}
@media (prefers-reduced-motion:reduce){#E .pp.part{animation:none;opacity:0}#E .pp-bar i{transition:none}}`;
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
    if (b.dataset.pp === "pas1" || b.dataset.pp === "pas2") { note(b.dataset.pp); rendu(); } });
})();
