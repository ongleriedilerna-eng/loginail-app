/* ===== 11/12 (Marie : « Quand on modifie un rdv les prestations faut qu'on change comment c'est foutu j'aime pas ») =====
   « Modifier le rendez-vous » : avant, toutes les prestations en grosses cases mélangées (poses, déposes, petits plus), sans prix.
   2 versions à choisir (?mp=a ou ?mp=b ; B par défaut) :
   A · comme « Nouveau rendez-vous » : « La prestation » (les vraies prestations en cases, durée · prix), puis « Et avec ça ? » (petits plus en pilules).
   B · comme la fenêtre du rendez-vous : une carte blanche avec ce qui est pris (nom, durée, prix, − pour enlever),
       puis « + Ajouter une prestation » qui déplie la liste (prestations, puis petits plus ; recherche s'il y en a beaucoup).
   Le choix passe toujours par data-rvp (rdv.js) : prix, durée et Enregistrer ne changent pas. */
(function () {
  const LP = window.LOGI_PRESTA; if (!LP || !LP.estPlus || typeof prestasDispo !== "function") return;
  let V = "b"; try { const q = new URLSearchParams(location.search).get("mp"); if (q) sessionStorage.setItem("loginail-mp", q); V = sessionStorage.getItem("loginail-mp") === "a" ? "a" : "b"; } catch (e) {}
  const P = () => prestasDispo(), px = p => p.prix == null || p.prix === "" ? "" : euros(+p.prix), dur = p => duree(p.duree || 60);
  const st = document.createElement("style");
  st.textContent = `
#E .fc .mp{text-align:left}
#E .fc .mp-lab{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:2px 2px 8px;font-size:12.5px;color:var(--gris,#8A847E)}
#E .fc .mp-lab b{font-weight:500;font-size:15px;color:var(--v-fonce,#1E1C1B)}
#E .fc .mp-lab+.mp-lab{margin-top:16px}
/* A */
#E .fc .mp-cases{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#E .fc .mp-ca{display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-width:0;min-height:68px;box-sizing:border-box;margin:0;padding:11px 12px;border:1px solid rgba(30,28,27,.1);border-radius:18px;background:#fff;color:inherit;font:inherit;text-align:left;transition:background-color .16s,color .16s,transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .fc .mp-ca b{font-weight:400;font-size:14.5px;line-height:1.2;overflow-wrap:anywhere}
#E .fc .mp-ca small{font-size:12px;color:var(--gris,#8A847E)}
#E .fc .mp-pl{display:flex;flex-wrap:wrap;gap:8px;margin-top:0}
#E .fc .mp-pi{display:inline-flex;align-items:baseline;gap:6px;height:40px;box-sizing:border-box;align-items:center;margin:0;padding:0 14px;border:1px solid rgba(30,28,27,.1);border-radius:999px;background:#fff;color:inherit;font:inherit;font-size:14px;white-space:nowrap;transition:background-color .16s,color .16s,transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .fc .mp-pi small{font-size:12px;color:var(--gris,#8A847E)}
#E .fc :is(.mp-ca,.mp-pi):active{transform:scale(.96)}
#E .fc :is(.mp-ca,.mp-pi).on{background:var(--v-acc,#2F4C7A);border-color:transparent;color:#fff}
#E .fc :is(.mp-ca,.mp-pi).on small{color:rgba(255,255,255,.75)}
/* B */
#E .fc .mp-carte{border-radius:18px;background:#fff;border:1px solid rgba(30,28,27,.1);overflow:hidden}
#E .fc .mp-l{display:flex;align-items:center;gap:10px;min-height:56px;padding:6px 8px 6px 16px;box-sizing:border-box;border-bottom:1px solid rgba(30,28,27,.07);animation:mpin .22s ease-out}
#E .fc .mp-l>span{flex:1;min-width:0}
#E .fc .mp-l b{display:block;font-weight:500;font-size:15.5px;line-height:1.2;overflow-wrap:anywhere}
#E .fc .mp-l small{display:block;margin-top:2px;font-size:12.5px;color:var(--gris,#8A847E)}
#E .fc .mp-l em{flex:none;font-style:normal;font-size:15px}
#E .fc .mp-x{flex:none;width:36px;height:36px;display:grid;place-items:center;margin:0;padding:0;border:0;border-radius:50%;background:rgba(30,28,27,.06);color:inherit;font:inherit;font-size:20px;line-height:1;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .fc .mp-x:active{transform:scale(.88)}
#E .fc .mp-aj{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin:0;padding:0 16px;border:0;background:none;color:var(--v-acc,#2F4C7A);font:inherit;font-size:15px;font-weight:500;text-align:left;-webkit-tap-highlight-color:transparent}
#E .fc .mp-aj i{font-style:normal;font-size:20px;line-height:1;font-weight:400;transition:transform .25s cubic-bezier(.22,1,.36,1)}
#E .fc .mp-carte.ouvert .mp-aj i{transform:rotate(45deg)}
#E .fc .mp-aj:active{background:rgba(30,28,27,.04)}
#E .fc .mp-dep{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s cubic-bezier(.22,1,.36,1)}
#E .fc .mp-carte.ouvert .mp-dep{grid-template-rows:1fr}
#E .fc .mp-dep>div{min-height:0;overflow:hidden}
#E .fc .mp-cherche{display:block;width:calc(100% - 24px);box-sizing:border-box;margin:2px 12px 6px;height:40px;padding:0 14px;border:0;border-radius:12px;background:rgba(30,28,27,.05);font:inherit;font-size:16px;color:inherit;outline:none}
#E .fc .mp-g{margin:10px 16px 2px;font-size:12px;color:var(--gris,#8A847E)}
#E .fc .mp-r{display:flex;align-items:center;gap:10px;width:100%;min-height:50px;margin:0;padding:4px 12px 4px 16px;box-sizing:border-box;border:0;border-top:1px solid rgba(30,28,27,.06);background:none;color:inherit;font:inherit;text-align:left;-webkit-tap-highlight-color:transparent}
#E .fc .mp-r:active{background:rgba(30,28,27,.05)}
#E .fc .mp-r>span{flex:1;min-width:0}
#E .fc .mp-r b{display:block;font-weight:400;font-size:15px;line-height:1.2}
#E .fc .mp-r small{display:block;font-size:12px;color:var(--gris,#8A847E)}
#E .fc .mp-r em{flex:none;font-style:normal;font-size:14px;color:var(--gris,#8A847E)}
#E .fc .mp-r i{flex:none;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:var(--v-acc,#2F4C7A);color:#fff;font-style:normal;font-size:18px;line-height:1}
#E .fc .mp-vide{padding:14px 16px;font-size:13px;color:var(--gris,#8A847E)}
@keyframes mpin{from{opacity:0;transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){#E .fc .mp-dep{transition:none}#E .fc .mp-l{animation:none}}`;
  document.head.appendChild(st);

  let SEL = [], OUVERT = false, Q = "";
  const sans = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const familles = () => { const l = P().map((p, i) => [p, i]); return { pr: l.filter(([p]) => !LP.estPlus(p)), pl: l.filter(([p]) => LP.estPlus(p)) }; };

  const htmlA = () => { const { pr, pl } = familles();
    return `<div class="mp-lab"><b>La prestation</b><span>une ou plusieurs</span></div>
      <div class="mp-cases">${pr.map(([p, i]) => `<button type="button" class="mp-ca${SEL.includes(i) ? " on" : ""}" data-rvp="${i}"><b>${esc(p.nom)}</b><small>${[dur(p), px(p)].filter(Boolean).join(" · ")}</small></button>`).join("")}</div>`
      + (pl.length ? `<div class="mp-lab" style="margin-top:16px"><b>Et avec ça ?</b><span>touche pour ajouter</span></div>
      <div class="mp-pl">${pl.map(([p, i]) => `<button type="button" class="mp-pi${SEL.includes(i) ? " on" : ""}" data-rvp="${i}">${esc(p.nom)}${px(p) ? `<small>${px(p)}</small>` : ""}</button>`).join("")}</div>` : ""); };

  const lignesB = () => { const { pr, pl } = familles(), q = sans(Q).trim(), ok = ([p, i]) => !SEL.includes(i) && (!q || sans(p.nom).includes(q));
    const r = ([p, i]) => `<button type="button" class="mp-r" data-rvp="${i}"><span><b>${esc(p.nom)}</b><small>${dur(p)}</small></span><em>${px(p)}</em><i aria-hidden="true">+</i></button>`;
    const a = pr.filter(ok), b = pl.filter(ok);
    return (a.length ? (b.length ? `<div class="mp-g">Prestations</div>` : "") + a.map(r).join("") : "") + (b.length ? `<div class="mp-g">Petits plus</div>` + b.map(r).join("") : "")
      + (!a.length && !b.length ? `<div class="mp-vide">${q ? "Rien à ce nom" : "Tout est déjà pris"}</div>` : ""); };
  const htmlB = () => { const l = P();
    return `<div class="mp-carte${OUVERT ? " ouvert" : ""}">${SEL.map(i => l[i] ? `<div class="mp-l"><span><b>${esc(l[i].nom)}</b><small>${dur(l[i])}</small></span><em>${px(l[i])}</em><button type="button" class="mp-x" data-rvp="${i}" aria-label="Enlever ${esc(l[i].nom)}">−</button></div>` : "").join("")}
      <button type="button" class="mp-aj" aria-expanded="${OUVERT}"><i aria-hidden="true">+</i><span>${OUVERT && SEL.length ? "Fermer la liste" : SEL.length ? "Ajouter une prestation" : "Choisir la prestation"}</span></button>
      <div class="mp-dep"><div>${l.length > 8 ? `<input class="mp-cherche" type="search" placeholder="Chercher" autocomplete="off" enterkeyhint="search" value="${esc(Q)}">` : ""}<div class="mp-rs">${lignesB()}</div></div></div></div>`; };
  const rend = z => { z.innerHTML = V === "a" ? htmlA() : htmlB(); };

  /* la feuille Modifier s'ouvre : on remplace la grille de cases */
  new MutationObserver(() => { const c = document.querySelector(".fc .chips:not([data-mp])"); if (!c || !c.querySelector("[data-rvp]")) return;
    SEL = [...c.querySelectorAll("[data-rvp].on")].map(b => +b.dataset.rvp); OUVERT = !SEL.length; Q = "";
    const lab = c.previousElementSibling; if (lab && lab.classList.contains("lab2")) lab.remove();
    const z = document.createElement("div"); z.className = "mp mp-" + V; z.dataset.mp = "1"; c.replaceWith(z); rend(z);
    const h = z.previousElementSibling; if (V === "b" && !(h && h.id === "rv-cl")) {}
    z.insertAdjacentHTML("beforebegin", V === "b" ? `<div class="lab2">Prestations</div>` : "");
    /* sur un petit téléphone, le titre se coupait en « rendez- / vous » */
    const h3 = document.querySelector(".fc h3"); if (h3 && h3.textContent.trim() === "Modifier le rendez-vous") h3.innerHTML = 'Modifier le <span style="white-space:nowrap">rendez-vous</span>'; }).observe(document.body, { childList: true, subtree: true });

  /* avant rdv.js (window passe avant document) : on suit le même choix, puis on redessine une fois le clic fini */
  addEventListener("click", e => { const t = e.target.closest && e.target.closest(".fc .mp [data-rvp], .fc .mp .mp-aj"); if (!t) return;
    const z = t.closest(".mp");
    if (t.classList.contains("mp-aj")) { OUVERT = !OUVERT; const c = z.querySelector(".mp-carte"); c.classList.toggle("ouvert", OUVERT); t.setAttribute("aria-expanded", OUVERT); if (SEL.length) t.querySelector("span").textContent = OUVERT ? "Fermer la liste" : "Ajouter une prestation"; return; }
    const i = +t.dataset.rvp, k = SEL.indexOf(i); if (k >= 0) SEL.splice(k, 1); else SEL.push(i);
    if (V === "b") { if (k < 0) { OUVERT = false; Q = ""; } else if (!SEL.length) OUVERT = true; setTimeout(() => rend(z), 0); } }, true);
  addEventListener("input", e => { if (!e.target.classList || !e.target.classList.contains("mp-cherche")) return; Q = e.target.value; const r = e.target.closest(".mp").querySelector(".mp-rs"); if (r) r.innerHTML = lignesB(); }, true);
})();
