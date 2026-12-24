/* ===== 21/12 (Marie) : « Nouvelle prestation » propose pendant qu'on tape =====
   « si j'écris PO, il faudrait qu'en bas ça me propose pose américaine ; si je tape gel, gel X, gel remplissage »,
   « on peut avoir des propositions préfaites ».
   Sous le nom : champ vide = « Les plus demandées » ; dès une lettre = les prestations qui collent (début d'un mot, sans accents).
   Un toucher = le nom, la durée (et « par ongle » pour une option) se remplissent, puis le prix s'ouvre : il ne reste que lui.
   Ce qu'elle a déjà dans sa liste n'est pas proposé. Nouvelle option = la liste des options déjà écrites (LOGI_PRESTA.PRETS). */
(function () {
  const LP = window.LOGI_PRESTA;
  if (!LP) return;
  /* [nom, minutes] : les plus demandées d'abord (l'ordre sert aussi au tri des propositions) */
  /* 25/12 (Marie : « c'est ce qu'on fait le plus ») : ses 6 en tête, écrites comme dans « Tes prestations » des premiers pas (premiers-pas-guide.js, COURANTES) */
  const PRESTAS = [["Extension Gel-X (américaine)", 90], ["Extension capsule gel", 90], ["Remplissage gel", 60], ["Dépose/repose Gel-X", 105], ["Semi-permanent", 45], ["Dépose gel", 30],
    ["Gainage gel", 60], ["BIAB", 60], ["Manucure", 45], ["Manucure russe", 60], ["Manucure + semi-permanent", 60],
    ["Semi-permanent pieds", 45], ["Beauté des mains", 30], ["Beauté des pieds", 60], ["Pédicure + semi-permanent", 60], ["Pose gel pieds", 60],
    ["Pose gel", 90], ["Pose américaine", 90], ["Pose Gel X", 90], ["Pose capsules gel", 120], ["Semi-permanent mains", 45], ["Pose chablon", 120], ["Pose polygel", 90], ["Remplissage polygel", 90], ["Pose acrylique", 120], ["Remplissage acrylique", 90],
    ["Pose résine", 120], ["Remplissage résine", 90], ["Pose vernis", 30], ["Soin des mains", 30],
    ["Dépose semi-permanent", 15], ["Dépose capsules", 30], ["Dépose acrylique", 30]].map(([nom, duree]) => ({ nom, duree }));
  const MAX = 6;
  const st = document.createElement("style");
  st.textContent = `#E .ps-sug{margin:10px 0 0}#E .ps-sug[hidden]{display:none}
#E .ps-sug .ps-t{font-size:12px;color:var(--v-doux,#776D64);margin:0 0 6px 2px;text-align:left}
#E .ps-sug .ps-l{display:flex;flex-wrap:wrap;gap:7px}
#E .ps-sug button{height:38px;padding:0 14px;border:1px solid rgba(30,28,27,.12);border-radius:99px;background:#fff;color:inherit;font:inherit;font-size:14px;font-weight:400;line-height:1;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,background .1s}
#E .ps-sug button:active{transform:scale(.96);background:var(--v-rose,#F5E6E4)}
#E .ps-sug button b{font-weight:600}`;
  document.head.appendChild(st);

  const plat = s => LP.plat ? LP.plat(s) : String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const esc = s => LP.esc(s);
  const dejaLa = () => {
    let l = [];
    try { if (typeof S !== "undefined" && S) l = (S.site && S.site.donnees && S.site.donnees.prestations) || S.prestations || []; } catch (e) {}
    /* 24/12 : « + Une autre » : celle qu'elle vient d'enregistrer (dans le téléphone, pas encore relue) n'est plus proposée */
    try { l = l.concat((JSON.parse(localStorage.getItem("loginail-brouillon")) || {}).prestations || []); } catch (e) {}
    /* « Nail art (par ongle) » compte pour « Nail art » (la règle des options déjà écrites) */
    return new Set(l.flatMap(p => [plat(p && p.nom), plat((LP.pretDe(p && p.nom) || {}).nom)]).filter(Boolean));
  };
  const catalogue = fam => fam === "plus" ? LP.PRETS.map(x => ({ nom: x.nom, duree: x.duree, parOngle: x.parOngle })) : PRESTAS;
  /* chaque mot tapé doit commencer un mot du nom (« po » → Pose…, « gel rem » → Remplissage gel) ; 3 lettres ou plus : aussi au milieu (« gel » → Polygel) */
  function cherche(q, fam, deja) {
    const d = deja || dejaLa(), L = catalogue(fam).filter(x => !d.has(plat(x.nom)));
    const qw = plat(q).split(" ").filter(Boolean);
    if (!qw.length) return L.slice(0, MAX).map(x => ({ x, mots: [] }));
    const r = [];
    L.forEach((x, k) => {
      const nw = plat(x.nom).split(" ");
      if (nw.join(" ") === qw.join(" ")) return;   /* déjà écrit en entier */
      let ok = true, score = 0;
      qw.forEach(w => { if (nw.some(n => n.startsWith(w))) return; if (w.length >= 3 && nw.some(n => n.includes(w))) { score += 50; return; } ok = false; });
      if (!ok) return;
      if (!plat(x.nom).startsWith(qw[0])) score += 20;
      r.push({ x, mots: qw, s: score + k });
    });
    return r.sort((a, b) => a.s - b.s).slice(0, MAX);
  }
  /* le début de chaque mot qui colle, en gras */
  const gras = (nom, mots) => !mots.length ? esc(nom) : nom.split(" ").map(m => {
    const p = plat(m), w = mots.filter(x => p.startsWith(x)).sort((a, b) => b.length - a.length)[0];
    return w ? `<b>${esc(m.slice(0, w.length))}</b>${esc(m.slice(w.length))}` : esc(m);
  }).join(" ");

  /* 22/12 (Marie, retour de Lylian : « pour ajouter les prestations à la main, je veux qu'on fasse comme dans Réglages […] à peine j'appuie sur un M,
     ça propose manucure, manucure russe ») : les mêmes propositions pour la fenêtre « Tes prestations » des premiers pas et de la création du site
     (premiers-pas-guide.js). deja = les noms (à plat) à ne pas proposer. */
  LP.suggere = (q, fam, deja) => cherche(q, fam, deja).map(({ x, mots }) => ({ nom: x.nom, duree: x.duree, parOngle: x.parOngle, html: gras(x.nom, mots) }));
  LP.catalogue = catalogue;   /* 23/12 : la dictée des prestations (presta-dicte.js) reprend les mêmes noms et les mêmes durées */
  LP.suggeree = (nom, fam) => catalogue(fam).find(y => y.nom === nom) || null;
  const famDe = fc => { const b = fc.querySelector("[data-cs-fam].on"); return b ? b.dataset.csFam : "presta"; };
  function dessine(fc) {
    const box = fc.querySelector(".ps-sug"), inp = fc.querySelector("[data-cs-nom]");
    if (!box || !inp) return;
    const q = inp.value, r = cherche(q, famDe(fc));
    box.hidden = !r.length;
    box.querySelector(".ps-t").hidden = !!q.trim();
    box.querySelector(".ps-l").innerHTML = r.map(({ x, mots }) => `<button type="button" data-ps-nom="${esc(x.nom)}" aria-label="${esc(x.nom)}">${gras(x.nom, mots)}</button>`).join("");
  }
  function installe() {
    const ok = document.querySelector('#E .fc [data-cs-ok="presta"][data-i="-1"]');
    if (!ok) return;
    const fc = ok.closest(".fc"), inp = fc && fc.querySelector("[data-cs-nom]");
    if (!inp || fc.querySelector(".ps-sug")) return;
    const ap = inp.closest(".cs-nl") || inp.closest(".form");
    ap.insertAdjacentHTML("afterend", `<div class="ps-sug" aria-label="Propositions"><div class="ps-t">Les plus demandées</div><div class="ps-l"></div></div>`);
    dessine(fc);
  }
  let rf = 0;
  new MutationObserver(() => { if (!rf) rf = requestAnimationFrame(() => { rf = 0; installe(); }); }).observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener("input", e => { const t = e.target; if (t.matches && t.matches("[data-cs-nom]")) { const fc = t.closest(".fc"); if (fc) dessine(fc); } });
  /* un toucher : nom + durée (+ par ongle), puis le prix */
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-ps-nom]"); if (!b) return;
    const fc = b.closest(".fc"), inp = fc && fc.querySelector("[data-cs-nom]"); if (!inp) return;
    const x = catalogue(famDe(fc)).find(y => y.nom === b.dataset.psNom); if (!x) return;
    inp.value = x.nom;
    inp.dispatchEvent(new Event("input", { bubbles: true }));
    /* une option de 5 ou 10 min : sa durée n'est pas dans les ronds, on l'ajoute à sa place (comme une fiche déjà écrite) */
    let d = fc.querySelector(`[data-cs-d="${x.duree}"]`);
    const ronds = [...fc.querySelectorAll("[data-cs-d]")];
    if (!d && ronds.length) {
      d = ronds[0].cloneNode(false); d.classList.remove("on"); d.dataset.csD = x.duree; d.textContent = LP.duree(x.duree);
      const apres = ronds.find(r => +r.dataset.csD > x.duree); apres ? apres.before(d) : ronds[ronds.length - 1].after(d);
    }
    if (d && !d.classList.contains("on")) d.click();
    const o = fc.querySelector("[data-cs-ongle]"); if (o && !o.hidden && x.parOngle != null && o.classList.contains("on") !== !!x.parOngle) o.click();
    const px = fc.querySelector("[data-cs-prix]");
    if (px && !px.closest("[hidden]")) { px.focus(); try { px.select(); } catch (er) {} }
  });
})();
