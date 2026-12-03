/* ===== 03/12 (Marie : « on peut voir les trois étapes », « faut une croix qu'elle puisse enlever », « mettre la story », « Oui, code-la ») :
   « TES 3 PREMIERS PAS », la carte bleue en haut de l'Accueil d'une pro qui commence.
   1 · Crée ton site (fait dès qu'elle a un site) · 2 · Mets ton lien sur Insta (Copier mon lien → Ouvrir Instagram) · 3 · Partage tes dispos en story.
   Les 3 étapes se voient tout de suite ; celle du moment a son bouton, les finies ont une coche verte.
   Une croix pour l'enlever. À 3 sur 3 : « Bravo », puis la carte ne revient plus.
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
  const etat = () => { const o = lit(); return [!!S.site, !!o.lien, !!o.story]; };
  const montre = () => { if (!S.user) return false; const o = lit(); if (o.ferme) return false;
    if (bravoIci) return true; if (o.fini) return false; return !S.site || neuf(); };

  const OK = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const X = '<button class="pp-x" data-pp="ferme" aria-label="Enlever"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  const P = [
    ["Crée ton site", "1 minute, rien à écrire.", `<button class="pp-b" data-go="si">Créer mon site</button>`, "Ton site est prêt"],
    ["Mets ton lien sur Insta", "Tes clientes réservent depuis ta bio, même la nuit.", `<button class="pp-b" data-pp="copie">Copier mon lien</button><div class="pp-ok">Copié. Colle-le dans « Liens » de ton profil.</div>`, "Ton lien est dans ta bio"],
    ["Partage tes dispos en story", "Un toucher : l’image de tes heures libres est prête.", `<button class="pp-b" data-dsp="ouvre" data-pp-story>Partager en story</button>`, "Ta story est partagée"]];
  const carte = () => {
    const f = etat(), n = f.filter(Boolean).length;
    if (n === 3) { if (!lit().fini) { bravoIci = true; note("fini"); }
      return `<div class="pp pp-bravo" data-pp-carte><div class="pp-h"><h3>Bravo !</h3>${X}</div><div class="pp-bar"><i style="width:100%"></i></div>
        <p class="pp-fin">Ton site est en ligne, ton lien est dans ta bio, ta story est partie. Les réservations peuvent arriver.</p></div>`; }
    const act = f.indexOf(false);
    return `<div class="pp" data-pp-carte><div class="pp-h"><h3>Tes 3 premiers pas</h3><span>${n} sur 3</span>${X}</div><div class="pp-bar"><i style="width:${n / 3 * 100}%"></i></div>
      ${P.map(([t, s, b, fini], i) => `<div class="pp-p${f[i] ? " fait" : i === act ? " act" : ""}"><div class="pp-n">${f[i] ? OK : i + 1}</div><div class="pp-c"><b>${f[i] ? fini : t}</b>${i === act ? `<p>${s}</p>${b}` : ""}</div></div>`).join("")}</div>`; };

  const st = document.createElement("style");
  st.textContent = `
#E .pp{margin:14px 0 6px;border-radius:26px;background:linear-gradient(160deg,#E6F1FB,#C9DFF4);color:#1F2B40;padding:18px 18px 8px;box-shadow:0 22px 40px -26px rgba(31,43,64,.55);text-align:left}
#E .pp-h{display:flex;align-items:baseline;gap:10px}
#E .pp h3{white-space:nowrap;font:400 22px/1.05 LoginailTitre,Jost,sans-serif;margin:0;color:#1F2B40}
#E .pp-h span{font-size:12.5px;color:#2F4C7A;white-space:nowrap;margin-left:auto}
#E .pp-x{flex:none;align-self:center;width:30px;height:30px;margin:-4px -6px 0 auto;border:0;border-radius:50%;background:rgba(255,255,255,.65);color:#2F4C7A;display:grid;place-items:center;cursor:pointer;transition:transform .1s}
#E .pp-h span+.pp-x{margin-left:2px}
#E .pp-x:active{transform:scale(.92)}
#E .pp.part{animation:pppart .28s cubic-bezier(.4,0,1,1) forwards}
@keyframes pppart{to{opacity:0;transform:scale(.96)}}
#E .pp-bar{height:5px;border-radius:9px;background:rgba(47,76,122,.15);margin:10px 0 6px;overflow:hidden}
#E .pp-bar i{display:block;height:100%;border-radius:9px;background:#2F4C7A;transition:width .5s cubic-bezier(.2,.8,.2,1)}
#E .pp-p{display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid rgba(47,76,122,.12)}
#E .pp-bar+.pp-p{border-top:0}
#E .pp-n{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 13px Jost,sans-serif;background:rgba(255,255,255,.7);color:#2F4C7A}
#E .pp-p.act .pp-n{background:#2F4C7A;color:#fff}
#E .pp-p.fait .pp-n{background:#fff;color:#2E7D4F}
#E .pp-c{flex:1;min-width:0;padding-top:4px}
#E .pp-c b{display:block;font:500 15.5px/1.25 Jost,sans-serif;color:#1F2B40}
#E .pp-p:not(.act):not(.fait) .pp-c b{color:#6E7A8E;font-weight:400}
#E .pp-p.fait .pp-c b{color:#3B4A63;font-weight:400}
#E .pp-c p{font-size:13px;line-height:1.35;margin:3px 0 10px;color:#3B4A63}
#E .pp-b{border:0;border-radius:99px;background:#2F4C7A;color:#fff;font:500 14px Jost,sans-serif;padding:10px 16px;cursor:pointer;white-space:nowrap;transition:transform .1s}
#E .pp-b:active{transform:scale(.97)}
#E .pp-ok{max-height:0;overflow:hidden;opacity:0;font-size:12px;line-height:1.3;color:#2F4C7A;transition:opacity .3s,max-height .3s,margin .3s}
#E .pp.cp .pp-ok{max-height:40px;opacity:1;margin-top:8px}
#E .pp-bravo{padding-bottom:16px}
#E .pp-bravo .pp-bar i{background:#2E7D4F}
#E .pp-fin{font-size:13.5px;line-height:1.4;margin:6px 0 0;color:#3B4A63}
@media (max-width:350px){#E .pp h3{font-size:18px}#E .pp-h span{display:none}#E .pp-x{margin-left:auto}#E .pp{padding:16px 14px 6px}#E .pp-bravo{padding-bottom:14px}}
@media (prefers-reduced-motion:reduce){#E .pp.part{animation:none;opacity:0}#E .pp-bar i{transition:none}}`;
  document.head.appendChild(st);

  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!montre()) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const t = f.querySelector(".tete") || f.querySelector("h1") && f.querySelector("h1").parentElement;
    if (t) t.insertAdjacentHTML("afterend", carte()); else f.insertAdjacentHTML("afterbegin", carte());
    return f.innerHTML; };

  /* étape 3 : le bouton ouvre « Partager mes dispos » (dispos.js) ; on la coche au passage */
  addEventListener("click", e => { if (e.target.closest && e.target.closest("[data-pp-story]")) note("story"); }, true);
  addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-pp]"); if (!b) return;
    const c = b.closest("[data-pp-carte]");
    if (b.dataset.pp === "ferme") { note("ferme"); bravoIci = false;
      const h = c.offsetHeight; c.style.height = h + "px"; c.classList.add("part");
      setTimeout(() => { c.style.transition = "height .28s cubic-bezier(.2,.8,.2,1),margin .28s,padding .28s"; c.style.overflow = "hidden"; c.style.height = "0px"; c.style.margin = "0"; c.style.padding = "0"; }, 240);
      setTimeout(() => rendu(), 560); return; }
    if (b.dataset.pp === "copie") { const l = lienDuSite(S.site);
      try { navigator.clipboard.writeText(l).catch(() => {}); } catch (x) {}
      c.classList.add("cp"); b.textContent = "Ouvrir Instagram"; b.dataset.pp = "insta"; return; }
    if (b.dataset.pp === "insta") { note("lien"); window.open("https://www.instagram.com/accounts/edit/", "_blank"); rendu(); } });
})();
